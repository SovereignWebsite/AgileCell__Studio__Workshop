// stage.js: built by make-stage.sh from vault-reader.js and player.js; edit those, not this file.
'use strict';
(() => {
// vault-reader.js: read files from a remote sgit vault (the SG/Send vault API) in the browser,
// given a vault id and a READ key. Everything is decrypted here with WebCrypto; the key is never
// sent, stored or logged. ES module, no dependencies, no build step. Apache-2.0.
//
// The envelope and object handling follow vaultopen.js from vault.sovereignwebsite.site (Apache-2.0),
// which reads vault zips; the remote read sequence follows the Python client sgit-ai 0.27.0
// (network/api/Vault__API.py, crypto/Vault__Crypto.py, workflow/clone/Step__Clone__Download_Index.py).
//
//   const v = await openRemoteVault({ base, vaultId, readKey });
//   v.head                       -> { commitId, treeId, timestampMs, message, branch, viaIndex }
//   await v.list('deck/')        -> [{ path, size, large, type }]  every file under the prefix, recursively
//   await v.bytes('deck/a.mp4')  -> Uint8Array (decrypted, checked against its content hash)
//   await v.text('deck/x.html')  -> string (UTF-8)
//   await v.blobUrl(path, mime)  -> object URL (revoke it when done)

const enc = new TextEncoder(), dec = new TextDecoder();
const DEFAULT_BASE = 'https://dev.send.sgraph.ai';                // the Python client's default API host (vault.sgraph.ai is the web UI, not the API)
const DEFLATE_MAGIC = [0x00, 0x73, 0x67, 0x7a, 0x31];           // "\0sgz1": envelope v2 (deflated before encryption)
const REF_DOMAIN = 'sg-vault-v1:file-id:ref';
const BRANCH_INDEX_DOMAIN = 'sg-vault-v1:file-id:branch-index';
const MAX_BATCH_OPS = 50;                                        // as the Python client (server hard limit is 100)
const RANGE_PART = 8 * 1024 * 1024;                              // bytes per Range request on a presigned URL
const RANGE_WORKERS = 6;
const RETRY_DELAYS = [1000, 2000, 4000];
const TRANSIENT = new Set([429, 503, 504]);                      // 502 on a read means "too big for the Lambda": go presigned

const hexBytes = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
const toHex = (b) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, '0')).join('');
const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha256hex = async (bytes) => toHex(await crypto.subtle.digest('SHA-256', bytes));

// A read key, with or without its self-identifying prefix and optional ":<vault id>" tail.
// A vault key (which can write) is refused: this reader only ever takes read capability.
function parseReadKey(input) {
  const k = String(input || '').trim();
  if (/^(sgit_private_vault_|sgit_vk1_)/.test(k)) throw new Error('That is a vault key, which can write. Give a read key.');
  const m = k.match(/^(?:sgit_public_read_|sgit_private_read_|sgit_rk1_)?([0-9a-f]{64})(?::[a-z0-9]{4,24})?$/i);
  if (!m) throw new Error('That does not look like an sgit read key.');
  return m[1].toLowerCase();
}

async function inflate(bytes) {                                 // zlib stream (Python zlib.compress)
  const s = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
  return new Uint8Array(await new Response(s).arrayBuffer());
}

async function openRemoteVault({ base = DEFAULT_BASE, vaultId, readKey, branch = 'current', fetch: fetchFn } = {}) {
  const doFetch = fetchFn || globalThis.fetch.bind(globalThis);
  base = String(base || DEFAULT_BASE).replace(/\/+$/, '');
  if (!/^[a-z0-9]{4,24}$/.test(vaultId || '')) throw new Error('That is not a vault id (4 to 24 lowercase letters and digits).');
  const keyBytes = hexBytes(parseReadKey(readKey));
  const aes = await crypto.subtle.importKey('raw', keyBytes, 'AES-GCM', false, ['decrypt']);
  const hmac = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  keyBytes.fill(0);
  const fileId = async (domain) => toHex(await crypto.subtle.sign('HMAC', hmac, enc.encode(domain))).slice(0, 12);

  // ---------- envelope: [magic] iv(12) + AES-256-GCM(plaintext or deflate(plaintext)) ----------
  const gcm = async (d) => new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.subarray(0, 12) }, aes, d.subarray(12)));
  async function decrypt(data) {
    if (data.length > 17 && DEFLATE_MAGIC.every((x, i) => data[i] === x)) {
      let packed = null;
      try { packed = await gcm(data.subarray(5)); } catch (_) { /* a v1 object whose iv starts with the magic */ }
      if (packed) return inflate(packed);
    }
    return gcm(data);
  }
  const meta = async (s) => (s ? dec.decode(await decrypt(b64(s))) : null);

  // ---------- HTTP ----------
  const api = (path) => `${base}/api/vault/${path}/${vaultId}`;
  const enc1 = (fid) => encodeURIComponent(fid);
  // No credentials, no redirects (as the Python client: a redirect means the wrong base URL), no
  // extra headers on GETs (so they stay simple CORS requests). A thrown fetch (offline, or a CORS
  // refusal, which the browser reports the same way) is retried once.
  async function http(url, init = {}) {
    for (let i = 0; ; i++) {
      let res;
      try { res = await doFetch(url, { credentials: 'omit', redirect: 'error', ...init }); } catch (e) {
        if (i < 1) { await sleep(RETRY_DELAYS[0]); continue; }
        throw Object.assign(new Error('Could not reach ' + new URL(url).host + ' (offline, a redirect, or the host does not allow this page by CORS).'), { network: true });
      }
      if (TRANSIENT.has(res.status) && i < RETRY_DELAYS.length) { await sleep(RETRY_DELAYS[i]); continue; }
      return res;
    }
  }
  const httpError = (what, res) => Object.assign(new Error(`${what}: HTTP ${res.status}`), { status: res.status });

  // POST /api/vault/batch/{vault}: {operations:[{op:'read',file_id}]} -> {results:[{file_id,status,data(b64)}]}
  // Returns Map fid -> Uint8Array | null (absent); throws on 403 or a failed request.
  async function batchRead(fids) {
    const out = new Map();
    for (let i = 0; i < fids.length; i += MAX_BATCH_OPS) {
      const chunk = fids.slice(i, i + MAX_BATCH_OPS);
      const res = await http(api('batch'), { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ operations: chunk.map((file_id) => ({ op: 'read', file_id })) }) });
      if (res.status === 502 && chunk.length > 1) {                 // over the Lambda limit: one at a time
        for (const fid of chunk) out.set(fid, await readObjectRaw(fid).catch(() => null));
        continue;
      }
      if (!res.ok) throw httpError('Reading the vault failed', res);
      if (!(res.headers.get('Content-Type') || '').includes('json')) throw new Error(base + ' does not answer as a vault API.');
      const asked = new Set(chunk);
      for (const r of (await res.json()).results || []) {
        if (!asked.has(r.file_id)) continue;
        if (r.status === 'ok' && r.data) out.set(r.file_id, b64(r.data));
        else if (r.status === 'forbidden' || r.status === '403') throw new Error('The vault server refused access to this vault (403).');
        else out.set(r.file_id, null);
      }
      for (const fid of chunk) if (!out.has(fid)) out.set(fid, null);
    }
    return out;
  }

  // GET /api/vault/read/{vault}/{fid}: the raw ciphertext. A 502 (too big for the Lambda) goes presigned.
  async function readObjectRaw(fid) {
    const res = await http(`${api('read')}/${enc1(fid)}`);
    if (res.ok) return new Uint8Array(await res.arrayBuffer());
    if (res.status === 502) return readPresigned(fid, true);
    if (res.status === 404) throw new Error('An object of this vault is missing on the server.');
    throw httpError('Reading the vault failed', res);
  }

  // A large blob, as Vault__API.read_large: GET /api/vault/presigned/read-url/{vault}/{fid} -> {url, expires_in};
  // then the bytes from that URL in parallel Range requests. A server with no presigned route
  // (`sgit serve`, a disk or memory backend: 400 "S3 storage mode required", or 404/501) is read
  // through the ordinary read route, which on such a server has no size limit.
  async function readPresigned(fid, noFallback) {
    const res = await http(`${api('presigned/read-url')}/${enc1(fid)}`);
    if (!res.ok) {
      if (noFallback) throw httpError('A large file could not be read', res);
      return readObjectRaw(fid);
    }
    const info = await res.json();
    const url = info.url || info.presigned_url;
    if (!url) { if (noFallback) throw new Error('The server gave no address for a large file.'); return readObjectRaw(fid); }
    checkPresignedUrl(url);
    try { return await fetchRanged(url); } catch (e) {
      // The S3 bucket answers CORS only for the origins on its allowlist. When this page's origin is
      // not on it the browser refuses the response; the read route is then the only way left, and on
      // the Lambda-backed API it fails for objects over about 4.7 MB (HTTP 502).
      if (!e.network || noFallback) throw e;
      const res2 = await http(`${api('read')}/${enc1(fid)}`);
      if (res2.ok) return new Uint8Array(await res2.arrayBuffer());
      throw new Error(`A large file could not be read: its S3 address refused this page (CORS: ${globalThis.location ? location.origin : "this origin"} is not on the bucket's allowlist) and the API read route answered HTTP ${res2.status}.`);
    }
  }
  function checkPresignedUrl(url) {                           // https anywhere; http only to loopback or this server's own http host
    const u = new URL(url), own = new URL(base);
    if (u.protocol === 'https:') return;
    if (u.protocol === 'http:' && (['127.0.0.1', 'localhost', '[::1]'].includes(u.hostname) || (own.protocol === 'http:' && u.hostname === own.hostname))) return;
    throw new Error('Refusing a large-file address that is not https.');
  }
  async function fetchRanged(url) {
    const get = async (start, end) => {
      const res = await http(url, { headers: { Range: `bytes=${start}-${end}` } });
      if (!res.ok) throw httpError('Downloading a large file failed', res);
      const m = (res.headers.get('Content-Range') || '').match(/bytes \d+-\d+\/(\d+)/);
      return { data: new Uint8Array(await res.arrayBuffer()), partial: res.status === 206, total: m ? Number(m[1]) : null };
    };
    const first = await get(0, RANGE_PART - 1);
    if (!first.partial) return first.data;                          // the host sent everything
    if (first.total === null) {                                     // 206, Content-Range not exposed by CORS (S3 exposes only ETag):
      if (first.data.length < RANGE_PART) return first.data;        // the rest in one open-ended range
      const res = await http(url, { headers: { Range: `bytes=${RANGE_PART}-` } });
      if (res.status === 416) return first.data;                     // the file was exactly one part
      if (!res.ok) throw httpError('Downloading a large file failed', res);
      const rest = new Uint8Array(await res.arrayBuffer());
      if (res.status === 200) return rest;                           // the host ignored the range and sent it all
      const out = new Uint8Array(first.data.length + rest.length);
      out.set(first.data, 0); out.set(rest, first.data.length);
      return out;
    }
    const total = first.total;
    if (total <= first.data.length) return first.data.subarray(0, total);
    if (first.data.length !== RANGE_PART) throw new Error('A large file arrived short.');
    const out = new Uint8Array(total);
    out.set(first.data, 0);
    const starts = [];
    for (let s = RANGE_PART; s < total; s += RANGE_PART) starts.push(s);
    let next = 0;
    const worker = async () => {
      while (next < starts.length) {
        const s = starts[next++], e = Math.min(s + RANGE_PART, total) - 1;
        let part = null;
        for (let attempt = 0; attempt < 2 && !part; attempt++) {
          try { const r = await get(s, e); if (r.data.length === e - s + 1) part = r.data; } catch (err) { if (attempt) throw err; }
        }
        if (!part) throw new Error('A large file arrived short.');
        out.set(part, s);
      }
    };
    await Promise.all(Array.from({ length: Math.min(RANGE_WORKERS, starts.length) }, worker));
    return out;
  }

  // Every object id is a content address: obj-cas-imm-<first 12 or 32 hex of sha256(ciphertext)>.
  async function verified(objId, data) {
    const want = objId.replace(/^obj-cas-imm-/, '');
    if (!/^[0-9a-f]{12}([0-9a-f]{20})?$/.test(want)) throw new Error('A malformed object id in this vault.');
    if ((await sha256hex(data)).slice(0, want.length) !== want) throw new Error('The server sent bytes that do not match their id.');
    return data;
  }
  const objCache = new Map();                                      // object id -> Promise<decrypted JSON> (commits, trees)
  async function jsonObjects(ids) {                                // one batch for every id not yet asked for
    const missing = [...new Set(ids)].filter((id) => !objCache.has(id));
    if (missing.length) {
      const got = batchRead(missing.map((id) => 'bare/data/' + id));
      for (const id of missing) objCache.set(id, got.then(async (m) => {
        const d = m.get('bare/data/' + id);
        if (!d) throw new Error('An object of this vault is missing on the server.');
        return JSON.parse(dec.decode(await decrypt(await verified(id, d))));
      }));
    }
    return Promise.all(ids.map((id) => objCache.get(id)));
  }

  // ---------- the head: as `sgit clone` with a read key (Workflow__Clone__ReadOnly) ----------
  // 1. idx-pid-muw-<hmac(read key, branch-index domain)> under bare/indexes/: the branch index.
  //    Present: the branch named `branch` ('current') gives head_ref_id. Present but unreadable: refuse.
  //    Absent: single-branch fallback, the named ref ref-pid-muw-<hmac(read key, ref domain)>.
  // 2. bare/refs/<ref id> decrypts to {"commit_id": ...}; 3. the commit gives tree_id.
  const indexFid = 'bare/indexes/idx-pid-muw-' + await fileId(`${BRANCH_INDEX_DOMAIN}:${vaultId}`);
  const namedRefId = 'ref-pid-muw-' + await fileId(`${REF_DOMAIN}:${vaultId}`);
  const first = await batchRead([indexFid, 'bare/refs/' + namedRefId]);
  let refId = namedRefId, viaIndex = false;
  if (first.get(indexFid)) {
    let index;
    try { index = JSON.parse(dec.decode(await decrypt(first.get(indexFid)))); } catch (_) {
      throw new Error('This key does not open this vault (its branch index cannot be read with it).');
    }
    const features = (index.features || []).map(String);
    if (features.includes('packs')) throw new Error('This is a pack vault (objects stored as packs): this reader does not read those.');
    const b = (index.branches || []).find((x) => x.name === branch);
    if (b && b.head_ref_id) { refId = b.head_ref_id; viaIndex = true; }
    else if (branch !== 'current') throw new Error(`This vault has no branch named ${branch}.`);
  } else if (branch !== 'current') throw new Error('This vault has no branch index, so only its main branch can be read.');
  let refData = refId === namedRefId ? first.get('bare/refs/' + namedRefId) : (await batchRead(['bare/refs/' + refId])).get('bare/refs/' + refId);
  if (!refData) throw new Error('Nothing to read: the vault id or key is wrong, or nothing has been pushed to this vault.');
  let ref;
  try { ref = JSON.parse(dec.decode(await decrypt(refData))); } catch (_) { throw new Error('This key does not open this vault.'); }
  if (!ref.commit_id) throw new Error('The vault has no commits.');
  const [commit] = await jsonObjects([ref.commit_id]);
  const head = { commitId: ref.commit_id, treeId: commit.tree_id, timestampMs: commit.timestamp_ms, branch, viaIndex,
    message: await meta(commit.message_enc).catch(() => null) };

  // ---------- trees, walked lazily and cached ----------
  const dirCache = new Map();                                      // tree id -> Promise<[{name, dir, treeId, blobId, ...}]>
  function readDir(treeId) {
    if (!dirCache.has(treeId)) dirCache.set(treeId, jsonObjects([treeId]).then(async ([t]) => {
      const out = [];
      for (const e of t.entries || []) {
        const name = await meta(e.name_enc);
        if (!name || name.includes('/') || name === '.' || name === '..') continue;
        if (e.tree_id) out.push({ name, dir: true, treeId: e.tree_id });
        else if (e.blob_id) out.push({ name, dir: false, blobId: e.blob_id, large: !!e.large, enc: e });
      }
      return out;
    }));
    return dirCache.get(treeId);
  }
  async function fileMeta(f) {
    if (!f.info) {
      const e = f.enc;
      const [size, hash, type] = await Promise.all([meta(e.size_enc), meta(e.content_hash_enc), meta(e.content_type_enc)]);
      f.info = { size: size === null ? null : Number(size), hash, type };
    }
    return f.info;
  }
  async function find(path) {
    const parts = String(path).replace(/^\/+/, '').split('/');
    let treeId = head.treeId;
    for (let i = 0; i < parts.length; i++) {
      const hit = (await readDir(treeId)).find((x) => x.name === parts[i]);
      if (!hit) return null;
      if (i === parts.length - 1) return hit;
      if (!hit.dir) return null;
      treeId = hit.treeId;
    }
    return null;
  }

  // Every file under prefix (recursively), paths from the vault root. A prefix ending in "/" names a
  // folder; otherwise it matches paths that start with it.
  async function list(prefix = '') {
    prefix = String(prefix).replace(/^\/+/, '');
    const cut = prefix.lastIndexOf('/');
    const dirPath = cut >= 0 ? prefix.slice(0, cut) : '';
    let treeId = head.treeId;
    if (dirPath) {
      const d = await find(dirPath);
      if (!d || !d.dir) return [];
      treeId = d.treeId;
    }
    const out = [];
    const walk = async (id, at) => {
      const entries = await readDir(id);
      await jsonObjects(entries.filter((e) => e.dir && (at + e.name + '/').startsWith(prefix.slice(0, (at + e.name + '/').length))).map((e) => e.treeId));
      await Promise.all(entries.map(async (e) => {
        const p = at + e.name;
        if (e.dir) { if ((p + '/').startsWith(prefix) || prefix.startsWith(p + '/')) await walk(e.treeId, p + '/'); }
        else if (p.startsWith(prefix)) { const m = await fileMeta(e); out.push({ path: p, size: m.size, large: e.large, type: m.type }); }
      }));
    };
    await walk(treeId, dirPath ? dirPath + '/' : '');
    return out.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  }

  async function bytes(path) {
    const f = await find(path);
    if (!f || f.dir) throw new Error(`${path} is not in this vault.`);
    const fid = 'bare/data/' + f.blobId;
    const raw = await verified(f.blobId, f.large ? await readPresigned(fid) : await readObjectRaw(fid));
    const plain = await decrypt(raw);
    const m = await fileMeta(f);
    if (m.hash && (await sha256hex(plain)).slice(0, m.hash.length) !== m.hash) throw new Error(`${path} does not match its content hash.`);
    return plain;
  }
  const text = async (path) => dec.decode(await bytes(path));
  async function blobUrl(path, mime) {
    const f = await find(path);
    const type = mime || (f && !f.dir && (await fileMeta(f)).type) || 'application/octet-stream';
    return URL.createObjectURL(new Blob([await bytes(path)], { type }));
  }

  return { head, list, bytes, text, blobUrl };
}
// F-0021 delivery page: plays the deck from its encrypted sgit vault, in this browser.
// The link carries #vault=<id>&key=<read key>&at=<folder in the vault>[&server=dev|live]. The page removes the
// fragment from the address bar as soon as it has read it. The key never leaves the page:
// a URL fragment is not sent to any server, nothing is logged, and only the vault server is contacted.
// The folder holds deck.html, stills/ and media/ exactly as in the deck's zip, plus SHA256SUMS when present;
// every file is checked against SHA256SUMS before it is shown. A video may also be stored as parts under 4 MB
// (media/<name>.part-000, -001, ...), read through the API's read route: the vault's S3 store only answers some
// origins by CORS, so a site outside that list cannot fetch files over 4 MB the usual way. No cookies, no storage, no tracking.

(() => {
  const $ = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.hash.slice(1));
  const vaultId = params.get('vault'), readKey = params.get('key');
  const at = (params.get('at') || '').replace(/^\/+|\/+$/g, '');
  // The API host is pinned: a link cannot point this page at another server.
  const HOSTS = { dev: 'https://dev.send.sgraph.ai', live: 'https://send.sgraph.ai' };
  const base = HOSTS[params.get('server') || 'dev'];
  // Whatever the link holds, a key is kept in memory only: drop the fragment from the address bar and this
  // history entry, so a projected screen, a screenshot or the browser history never shows it.
  if (readKey) history.replaceState(null, '', location.pathname + location.search);
  if (!vaultId || !readKey) return; // no key: the cover and the record stay as they are
  const status0 = document.querySelector('#status');
  if (!base) { status0.textContent = 'This link names a server this page does not use.'; status0.classList.add('bad'); return; }
  const status = $('#status'), bar = $('#progress');
  const say = (t, bad) => { status.textContent = t; status.classList.toggle('bad', !!bad); };
  const MIME = { html: 'text/html', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', mp4: 'video/mp4', pdf: 'application/pdf' };
  const mime = (p) => MIME[p.split('.').pop().toLowerCase()] || 'application/octet-stream';
  const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');

  (async () => {
    try {
      say('Opening the vault...');
      const vault = await openRemoteVault({ base, vaultId, readKey });
      const pre = at ? at + '/' : '';
      const files = await vault.list(pre);
      const has = new Set(files.map((f) => f.path));
      if (!has.has(pre + 'deck.html')) throw new Error('No deck.html at that place in the vault.');
      const sums = new Map();
      if (has.has(pre + 'SHA256SUMS')) {
        for (const line of (await vault.text(pre + 'SHA256SUMS')).split('\n')) {
          const m = line.match(/^([0-9a-f]{64})\s+\*?(.+)$/);
          if (m) sums.set(m[2].replace(/^\.\//, ''), m[1]);
        }
      }
      // Fetch one file, check it against SHA256SUMS when listed there, and return an object URL.
      const partsOf = (rel) => files.map((f) => f.path).filter((p) => p.startsWith(pre + rel + '.part-')).sort();
      const read = async (rel) => {
        const parts = partsOf(rel); // parts first: they avoid the S3 CORS limit
        if (!parts.length) return vault.bytes(pre + rel);
        const chunks = [];
        for (const p of parts) chunks.push(await vault.bytes(p));
        const out = new Uint8Array(chunks.reduce((n, c) => n + c.length, 0));
        let o = 0;
        for (const c of chunks) { out.set(c, o); o += c.length; }
        return out;
      };
      const load = async (rel) => {
        const bytes = await read(rel);
        const want = sums.get(rel) || sums.get(rel.split('/').pop());
        if (want) {
          const got = hex(await crypto.subtle.digest('SHA-256', bytes));
          if (got !== want) throw new Error(rel + ' does not match its SHA-256 in SHA256SUMS.');
        }
        return URL.createObjectURL(new Blob([bytes], { type: mime(rel) }));
      };
      let html = await vault.text(pre + 'deck.html');
      // Stills (backgrounds and posters) first: small, and the deck looks right before any video arrives.
      const stills = files.filter((f) => f.path.startsWith(pre + 'stills/')).map((f) => f.path.slice(pre.length));
      for (const s of stills) {
        const url = await load(s);
        html = html.split(s).join(url);
      }
      // Videos: the page starts at once; each clip's address is set when it has arrived and been checked.
      // Only the versions the slides play are fetched; the deck's links to its other versions are left out here.
      const clips = [...new Set([...html.matchAll(/<video[^>]*? src="(media\/[^"]+\.mp4)"/g)].map((m) => m[1]))];
      html = html.replace(/<video([^>]*?) src="(media\/[^"]+)"/g, '<video$1 data-vsrc="$2"');
      html = html.replace(/ · <a href="media\/[^"]+">[^<]*<\/a>/g, '');
      const hook = `<base target="_blank"><script>addEventListener('message',e=>{if(e.origin!==${JSON.stringify(location.origin)})return;const{rel,url}=e.data||{};
document.querySelectorAll('video[data-vsrc="'+rel+'"]').forEach(v=>{v.src=url;v.removeAttribute('data-vsrc')});
});<\/script>`;
      html = html.replace('<head>', '<head>' + hook);
      const frame = document.createElement('iframe');
      frame.title = 'The deck: Governing Autonomous Agents';
      frame.allow = 'fullscreen; autoplay';
      frame.allowFullscreen = true;
      frame.src = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
      await new Promise((r) => { frame.onload = r; $('#frame').appendChild(frame); });
      $('#cover').hidden = true;
      $('#bar').hidden = false;
      $('#full').onclick = () => (frame.requestFullscreen ? frame.requestFullscreen() : null);
      frame.focus();
      const loaded = $('#loaded');
      let n = 0;
      for (const rel of clips) {
        loaded.textContent = `Videos: ${n} of ${clips.length} loaded`;
        const url = await load(rel);
        frame.contentWindow.postMessage({ rel, url }, location.origin);
        n++;
      }
      loaded.textContent = `Videos: all ${clips.length} loaded${sums.size ? ', each checked against its SHA-256' : ''}`;
    } catch (e) {
      bar.hidden = true;
      $('#cover').hidden = false;
      say('The deck could not be opened: ' + (e && e.message ? e.message : e), true);
    }
  })();
})();
})();
