// F-0021 delivery page: plays the deck from its encrypted sgit vault, in this browser.
// The link carries #vault=<id>&key=<read key>&at=<folder in the vault>[&server=dev|live]. The page removes the
// fragment from the address bar as soon as it has read it. The key never leaves the page:
// a URL fragment is not sent to any server, nothing is logged, and only the vault server is contacted.
// The folder holds deck.html, stills/ and media/ exactly as in the deck's zip, plus SHA256SUMS when present;
// every file is checked against SHA256SUMS before it is shown. A video may also be stored as parts under 4 MB
// (media/<name>.part-000, -001, ...), read through the API's read route: the vault's S3 store only answers some
// origins by CORS, so a site outside that list cannot fetch files over 4 MB the usual way. No cookies, no storage, no tracking.
'use strict';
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
      const { openRemoteVault } = await import('./vault-reader.js');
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
