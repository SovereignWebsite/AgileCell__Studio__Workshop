// Streaming tonight: deterministic player. Every frame is a pure function of t (seconds).
// window.film.seek(t) draws frame t; window.filmReady is true once every capture is decoded.
// The captures are browser screenshots of https://data.promptugal.news/streaming/, kept outside git.
(() => {
'use strict';
const F = window.FILM;
const params = new URLSearchParams(location.search);
const EXPORT = params.has('export');
const CAPTURES = params.get('captures') || 'file:///tmp/claude-0/s/288200242928/scratchpad/streaming-tonight/captures/';
const DUR = F.duration;

// ---------- maths ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  lin: u => u,
  io: u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2,
  out: u => 1 - Math.pow(1 - u, 3),
  out5: u => 1 - Math.pow(1 - u, 5),
  in: u => u * u * u,
  back: u => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); }
};
// Keyframes: [[t, value | [values], ease?], ...]; the ease applies on the way into that key.
function key(t, frames) {
  if (t <= frames[0][0]) return frames[0][1];
  for (let i = 0; i < frames.length - 1; i++) {
    const [t0, v0] = frames[i], [t1, v1, ez] = frames[i + 1];
    if (t >= t0 && t < t1) {
      const u = (ez || E.io)((t - t0) / (t1 - t0));
      return Array.isArray(v0) ? v0.map((v, j) => lerp(v, v1[j], u)) : lerp(v0, v1, u);
    }
  }
  return frames[frames.length - 1][1];
}
const $ = id => document.getElementById(id);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const C = { netflix: '#e5323b', disney: '#3b78f0', prime: '#19b3ea', apple: '#b8bec7', teal: '#3fd6cc', ink: '#f4f1e8', navy: '#0a1022' };
const RIB = [C.netflix, C.disney, C.prime, C.apple];

// ---------- the phone and its screen ----------
const SW = 640, SH = 1387, TOPBAR = 46, K = SW / 430;   // film px per page CSS px
const IMAGES = ['top', 'lists-gb', 'svc-gb-2', 'svc-gb-3', 'svc-gb-4', 'lists-pt', 'details-closed', 'details-open',
  'explore', 'explore-filtered', 'pivot', 'sql-before', 'sql-preset'];
const layers = {};
const screen = $('screen');
for (const id of IMAGES) {
  const wrap = el('div', 'layer');
  const img = new Image();
  img.src = CAPTURES + id + '.jpg';
  img.alt = '';
  wrap.appendChild(img);
  wrap.style.opacity = 0;
  screen.appendChild(wrap);
  layers[id] = { wrap, img };
}
const tapEl = el('div', 'tap', '<i></i><b></b>');
screen.appendChild(tapEl);

// Phone camera: [cx, cy, scale, rotX, rotY, rotZ]
const PHONE = [
  [0, [540, 2950, 1, 22, -16, 0]],
  [4.55, [540, 2950, 1, 22, -16, 0]],
  [5.8, [540, 1215, 1.12, 6, -10, 0], E.out5],
  [9.0, [540, 1215, 1.12, 4, -4, 0]],
  [13.25, [540, 1215, 1.12, 4, 5, 0]],
  [15.2, [540, 1215, 1.12, 3, 2, 0]],
  [15.75, [570, 1330, 1.5, 0, 0, 0], E.out],
  [19.8, [570, 1300, 1.6, 0, -2, 0]],
  [19.8, [540, 1215, 1.12, 4, 9, 0]],
  [22.6, [540, 1215, 1.12, 4, -3, 0]],
  [24.4, [540, 1215, 1.12, 3, -6, 0]],
  [26.4, [530, 1225, 1.15, 3, -6, 0]],
  [31.6, [540, 1215, 1.15, 3, 5, 0]],
  [31.6, [600, 1420, .82, 16, -20, -4]],
  [35.4, [560, 1390, .8, 13, -11, -3]],
  [35.4, [540, 2950, .7, 20, 0, 0]],
  [41, [540, 2950, .7, 20, 0, 0]]
];

// What the screen shows at t: a list of layers drawn bottom to top.
// Each: { id, s: scroll in page CSS px, op, dx, dy (film px), blur, reveal (page CSS px from the top, or null) }
function screenAt(t) {
  const L = (id, s, o = {}) => Object.assign({ id, s, op: 1, dx: 0, dy: 0, blur: 0, reveal: null }, o);
  if (t < 9.0) return [L('top', key(t, [[5.8, 0], [8.8, 120]]))];
  if (t < 11.0) return [L('lists-gb', key(t, [[9.0, 30], [10.95, 1020]]))];
  // Whip cuts through the other three services in the United Kingdom.
  const whips = [[11.0, 'svc-gb-2'], [11.75, 'svc-gb-3'], [12.5, 'svc-gb-4'], [13.6, 'lists-pt']];
  if (t < 15.2) {
    let i = whips.length - 1;
    while (i > 0 && t < whips[i][0]) i--;
    const [t0, id] = whips[i];
    const prev = i === 0 ? L('lists-gb', 1020) : L(whips[i - 1][1], 240);
    const cur = L(id, id === 'lists-pt' ? key(t, [[13.6, 0], [15.2, 560]]) : 240 * E.out(seg(t, t0, t0 + .75)));
    if (id === 'lists-pt') return [cur];        // the spin hides this cut
    const u = E.io(seg(t, t0, t0 + .22));
    if (u >= 1) return [cur];
    prev.dy = -SH * u; prev.blur = 10 * Math.sin(u * Math.PI);
    cur.dy = SH * (1 - u); cur.blur = prev.blur;
    return [prev, cur];
  }
  if (t < 19.8) {
    const s = key(t, [[16.9, 0], [19.6, 80]]);
    const out = [L('details-closed', s)];
    if (t >= 16.7) out.push(L('details-open', s, { dy: 15 * K, reveal: 315 + 470 * E.out(seg(t, 16.7, 17.15)) }));
    return out;
  }
  if (t < 26.4) {
    const s = key(t, [[19.8, 120], [21.45, 120], [22.45, 990]]);
    const out = [L('explore', s), L('explore', s)];
    out[1] = L('explore-filtered', s, { op: seg(t, 21.12, 21.3) - seg(t, 22.6, 22.85) });
    if (t >= 24.4) {
      const u = E.io(seg(t, 24.4, 24.72));
      out[0].dx = out[1].dx = -SW * u;
      out.push(L('pivot', key(t, [[24.4, 170], [26.4, 330]]), { dx: SW * (1 - u) }));
    }
    return out.filter(l => l.op > 0);
  }
  if (t < 31.6) {
    const s = key(t, [[26.4, 60], [31.6, 95]]);
    const u = E.io(seg(t, 26.4, 26.7));
    const out = [];
    if (u < 1) out.push(L('pivot', 330, { dy: -SH * u }));
    out.push(L('sql-before', s, { dy: SH * (1 - u) }));
    if (t >= 28.05) out.push(L('sql-preset', s, { reveal: 400 + 500 * E.out(seg(t, 28.05, 28.5)) }));
    return out;
  }
  return [L('top', 0)];
}

const TAPS = [
  { t: 16.55, id: 'details-closed', x: 80, y: 341 },
  { t: 21.0, id: 'explore', x: 228, y: 323 },
  { t: 27.9, id: 'sql-before', x: 109, y: 237 }
];

// ---------- floating panels (crops of the same captures) ----------
const PANELS = [
  { id: 'tmdb', img: 'top', crop: [8, 486, 422, 652], s: 2.2, cx: 540, cy: 1330, a: 7.0, b: 9.0 },
  { id: 'chart', img: 'explore', crop: [8, 1392, 422, 1528], s: 2.3, cx: 540, cy: 1360, a: 22.9, b: 24.35 },
  { id: 'sql', img: 'sql-preset', crop: [8, 418, 422, 792], s: 2.05, cx: 540, cy: 1290, a: 28.75, b: 31.45 },
  { id: 'version', img: 'header-hd', crop: [4, 8, 426, 164], s: 2.25, cx: 540, cy: 660, a: 31.95, b: 35.25,
    marks: [{ t: 32.6, x0: 15, x1: 139, y: 158.5 }, { t: 33.2, x0: 154, x1: 386, y: 158.5 }] }
];
const panelsEl = $('panels');
for (const p of PANELS) {
  const [x0, y0, x1, y1] = p.crop;
  p.w = (x1 - x0) * p.s; p.h = (y1 - y0) * p.s;
  const d = el('div', 'panel');
  d.style.width = p.w + 'px'; d.style.height = p.h + 'px';
  d.style.left = (p.cx - p.w / 2) + 'px'; d.style.top = (p.cy - p.h / 2) + 'px';
  const img = new Image();
  img.src = CAPTURES + p.img + '.jpg'; img.alt = '';
  img.style.width = (430 * p.s) + 'px';
  img.style.left = (-x0 * p.s) + 'px'; img.style.top = (-y0 * p.s) + 'px';
  d.appendChild(img);
  p.markEls = (p.marks || []).map(m => {
    const e = el('div', 'mark');
    e.style.left = ((m.x0 - x0) * p.s) + 'px'; e.style.width = ((m.x1 - m.x0) * p.s) + 'px';
    e.style.top = ((m.y - y0) * p.s) + 'px';
    d.appendChild(e); return e;
  });
  d.style.opacity = 0;
  panelsEl.appendChild(d);
  p.el = d; p.imgEl = img;
}

// ---------- chips (our labels on the footage) ----------
const CHIPS = [
  { a: 7.1, b: 9.0, x: 90, y: 1060, text: 'Credited on the page', dot: C.teal },
  { a: 9.15, b: 11.0, x: 130, y: 440, text: 'UK &middot; Netflix', dot: C.netflix },
  { a: 11.0, b: 11.75, x: 130, y: 440, text: 'UK &middot; Disney+', dot: C.disney },
  { a: 11.75, b: 12.5, x: 130, y: 440, text: 'UK &middot; Prime Video', dot: C.prime },
  { a: 12.5, b: 13.3, x: 130, y: 440, text: 'UK &middot; Apple TV+', dot: C.apple },
  { a: 13.75, b: 15.1, x: 130, y: 440, text: 'Portugal &middot; Netflix', dot: C.netflix },
  { a: 21.35, b: 22.6, x: 130, y: 440, text: 'Service: one picked', dot: C.netflix },
  { a: 22.75, b: 24.3, x: 130, y: 440, text: 'Service: all four', dot: C.teal }
];
const chipsEl = $('chips');
for (const c of CHIPS) {
  c.el = el('div', 'chip', `<span class="dot" style="background:${c.dot}"></span>${c.text}`);
  c.el.style.left = c.x + 'px'; c.el.style.top = c.y + 'px'; c.el.style.borderColor = c.dot; c.el.style.opacity = 0;
  chipsEl.appendChild(c.el);
}

// ---------- captions ----------
const capsEl = $('captions');
const norm = w => w.replace(/[^\w+-]/g, '').toLowerCase();
for (const c of F.captions) {
  const d = el('div', 'cap');
  const main = el('div', 'main');
  const hl = (c.hl || []).map(norm);
  c.words = c.main.split(' ').map((w, i, a) => {
    const s = el('span', 'w' + (hl.includes(norm(w)) ? ' hl' : ''));
    s.textContent = w + (i < a.length - 1 ? ' ' : '');
    main.appendChild(s); return s;
  });
  d.appendChild(main);
  if (c.sub) { c.subEl = el('div', 'sub'); c.subEl.textContent = c.sub; d.appendChild(c.subEl); }
  d.style.opacity = 0;
  capsEl.appendChild(d);
  c.el = d;
}

// ---------- hook and promise type ----------
const typeEl = $('type');
function letters(text, cls, size, top) {
  const d = el('div', 'hook ' + cls);
  d.style.fontSize = size + 'px'; d.style.top = top + 'px'; d.style.lineHeight = 1;
  const ls = [...text].map(ch => { const s = el('span', 'l'); s.textContent = ch === ' ' ? ' ' : ch; d.appendChild(s); return s; });
  typeEl.appendChild(d);
  return { d, ls };
}
const hook1 = letters("What's on", 'h1', 168, 600);
const hook2 = letters('tonight?', 'h2', 214, 790);
hook2.ls[hook2.ls.length - 1].style.color = C.teal;

const pill = (name, col) => `<span class="pill" style="color:${col};background:${col}29"><span>${name}</span></span>`;
const rows = [
  { top: 300, a: 2.25, html: `<span class="big">4</span><span class="word">services</span><div class="pills">${pill('Netflix', C.netflix)}${pill('Disney+', C.disney)}${pill('Prime Video', C.prime)}${pill('Apple TV+', C.apple)}</div>` },
  { top: 860, a: 3.05, html: `<span class="big">2</span><span class="word">countries</span><div class="pills">${pill('United Kingdom', C.ink)}${pill('Portugal', C.ink)}</div>` },
  { top: 1300, a: 3.85, html: `<span class="big">1</span><span class="word">page</span><div class="pills">${pill('data.promptugal.news/streaming', C.teal)}</div>` }
];
for (const r of rows) {
  r.el = el('div', 'row', r.html); r.el.style.top = r.top + 'px'; r.el.style.opacity = 0;
  r.head = [...r.el.querySelectorAll('.big, .word')];
  r.pills = [...r.el.querySelectorAll('.pill')];
  typeEl.appendChild(r.el);
}

// ---------- end card ----------
const endEl = $('endcard');
const END = [
  { cls: 'ask', top: 430, a: 35.75, html: "What's on tonight?" },
  { cls: 'addr', top: 640, a: 36.05, html: 'data.promptugal.news<br><span class="path">/streaming</span>' },
  { cls: 'brand', top: 930, a: 36.45, html: 'PrompTugal.news Data' },
  { cls: 'credit', top: 1070, a: 36.85, html: 'Data: TMDB and JustWatch,<br>as shown on PrompTugal.news' },
  { cls: 'made', top: 1250, a: 37.15, html: 'Film made by AI agents &middot; draft ' + F.version }
];
for (const e of END) { e.el = el('div', 'end ' + e.cls, e.html); e.el.style.top = e.top + 'px'; e.el.style.opacity = 0; endEl.appendChild(e.el); }

// ---------- canvases ----------
const bg = $('bg').getContext('2d');
const fx = $('fx').getContext('2d');
// Seeded grain, so every render is identical.
const grain = document.createElement('canvas'); grain.width = grain.height = 256;
{
  const g = grain.getContext('2d'), id = g.createImageData(256, 256);
  let s = 1234567;
  for (let i = 0; i < id.data.length; i += 4) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const v = s % 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255;
  }
  g.putImageData(id, 0, 0);
}
const grainPattern = bg.createPattern(grain, 'repeat');

function drawBG(t) {
  const g = bg.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, '#0a1022'); g.addColorStop(1, '#141d3d');
  bg.globalCompositeOperation = 'source-over'; bg.globalAlpha = 1;
  bg.fillStyle = g; bg.fillRect(0, 0, 1080, 1920);
  bg.globalCompositeOperation = 'lighter';
  const endBoost = seg(t, 35.4, 36.4);
  for (let i = 0; i < 4; i++) {
    const ph = t * .22 + i * Math.PI / 2;
    const x = 540 + 420 * Math.cos(ph), y = 960 + 760 * Math.sin(ph * .8 + i);
    const r = bg.createRadialGradient(x, y, 0, x, y, 760);
    const a = .17 + .06 * endBoost;
    r.addColorStop(0, hexA(RIB[i], a)); r.addColorStop(1, hexA(RIB[i], 0));
    bg.fillStyle = r; bg.fillRect(0, 0, 1080, 1920);
  }
  bg.globalCompositeOperation = 'source-over';
  // Vignette
  const v = bg.createRadialGradient(540, 960, 500, 540, 960, 1250);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)');
  bg.fillStyle = v; bg.fillRect(0, 0, 1080, 1920);
  // Grain
  const f = Math.round(t * F.fps);
  bg.save(); bg.globalAlpha = .045; bg.translate(-(f * 37) % 256, -(f * 91) % 256);
  bg.fillStyle = grainPattern; bg.fillRect(0, 0, 1080 + 256, 1920 + 256); bg.restore();
}
function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}

function band(ctx, xc, w, col, alpha = 1) {
  const gr = ctx.createLinearGradient(xc - w / 2, 0, xc + w / 2, 0);
  gr.addColorStop(0, hexA(col, 0)); gr.addColorStop(.12, hexA(col, alpha)); gr.addColorStop(.88, hexA(col, alpha)); gr.addColorStop(1, hexA(col, 0));
  ctx.fillStyle = gr; ctx.fillRect(xc - w / 2, -1500, w, 3000);
}
function drawFX(t) {
  fx.clearRect(0, 0, 1080, 1920);
  fx.save(); fx.translate(540, 960); fx.rotate(-.35);
  // Hook: four light streaks race across.
  if (t < 1.4) {
    for (let i = 0; i < 4; i++) {
      const u = E.out(seg(t, .02 + i * .07, .75 + i * .07));
      if (u <= 0 || u >= 1) continue;
      const x = lerp(-1700, 1700, u);
      fx.globalAlpha = Math.sin(u * Math.PI) * .75;
      fx.save(); fx.translate(0, (i - 1.5) * 190); fx.scale(1, .08);
      band(fx, x, 900, RIB[i]); fx.restore();
    }
    fx.globalAlpha = 1;
  }
  // Ribbon wipes.
  for (const mid of F.wipes) {
    const p = seg(t, mid - .45, mid + .45);
    if (p <= 0 || p >= 1) continue;
    for (let i = 0; i < 4; i++) {
      const u = E.io(clamp(p * 1.36 - i * .12));
      band(fx, lerp(-1950, 1950, u), 1320, RIB[i]);
    }
  }
  fx.restore();
  // Hook glow behind "tonight?"
  if (t < 2.4) {
    const a = .5 * E.out(seg(t, .55, 1.0)) * (1 - seg(t, 1.9, 2.35));
    const g = fx.createRadialGradient(540, 860, 0, 540, 860, 620);
    g.addColorStop(0, hexA(C.teal, a * .55)); g.addColorStop(.5, hexA(C.disney, a * .25)); g.addColorStop(1, hexA(C.navy, 0));
    fx.globalCompositeOperation = 'destination-over'; fx.fillStyle = g; fx.fillRect(0, 0, 1080, 1920); fx.globalCompositeOperation = 'source-over';
  }
  // End card: four coloured bars under the address.
  if (t > 36.2) {
    for (let i = 0; i < 4; i++) {
      const u = E.out(seg(t, 36.25 + i * .08, 36.85 + i * .08));
      fx.fillStyle = RIB[i];
      const w = 200 * u, x = 540 - 430 + i * 220;
      fx.fillRect(x, 862, w, 14);
    }
  }
}

// ---------- render ----------
let current = 0;
function render(t) {
  t = clamp(t, 0, DUR - 1e-6);
  current = t;
  drawBG(t);

  // Phone
  let [cx, cy, sc, rx, ry, rz] = key(t, PHONE);
  ry += 360 * E.io(seg(t, 13.25, 13.95));          // the country spin
  ry += 1.5 * Math.sin(t * 1.3); rx += .8 * Math.sin(t * .9);  // breathing
  const phone = $('phone');
  phone.style.transform = `translate(${cx - 540}px, ${cy - 960.5}px) scale(${sc}) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;
  $('glare').style.backgroundPosition = `${50 + ((ry % 360) + 360) % 360 * .2}% 0`;

  const shown = screenAt(t);
  const byId = {};
  for (const id of IMAGES) layers[id].wrap.style.opacity = 0;
  shown.forEach((l, z) => {
    const w = layers[l.id].wrap;
    byId[l.id] = l;
    w.style.opacity = l.op; w.style.zIndex = z + 1;
    w.style.transform = `translate(${l.dx}px, ${l.dy - l.s * K}px)`;
    w.style.filter = l.blur > .2 ? `blur(${l.blur}px)` : 'none';
    w.style.clipPath = l.reveal == null ? 'none' : `inset(0 0 ${Math.max(0, layers[l.id].img.naturalHeight / 2.5 * K - l.reveal * K)}px 0)`;
  });

  // Tap ripple
  let tap = null;
  for (const tp of TAPS) if (t > tp.t - .25 && t < tp.t + .6 && byId[tp.id]) tap = tp;
  if (tap) {
    const l = byId[tap.id], u = t - tap.t;
    tapEl.style.display = 'block';
    tapEl.style.left = (tap.x * K + l.dx) + 'px';
    tapEl.style.top = (TOPBAR + (tap.y - l.s) * K + l.dy) + 'px';
    const dot = tapEl.querySelector('b'), ring = tapEl.querySelector('i');
    const din = E.back(seg(u, -.25, -.05)), dout = 1 - seg(u, .15, .35);
    dot.style.transform = `scale(${din * (u > 0 && u < .12 ? .82 : 1)})`; dot.style.opacity = dout;
    const ru = seg(u, 0, .55);
    ring.style.transform = `scale(${.4 + 1.5 * E.out(ru)})`; ring.style.opacity = u < 0 ? 0 : 1 - ru;
  } else tapEl.style.display = 'none';

  // Panels
  for (const p of PANELS) {
    const i = E.back(seg(t, p.a, p.a + .45)), o = E.in(seg(t, p.b - .3, p.b));
    const vis = t >= p.a && t <= p.b;
    p.el.style.opacity = vis ? clamp(seg(t, p.a, p.a + .2) - o) : 0;
    if (vis) {
      const drift = Math.sin((t - p.a) * 1.1) * 2;
      p.el.style.transform = `translateY(${(1 - i) * 220 - o * 120}px) translateZ(${200 * i}px) scale(${.7 + .3 * i}) rotateX(${8 - 8 * i + drift}deg) rotateY(${-6 + drift}deg)`;
      p.markEls.forEach((m, j) => { m.style.transform = `scaleX(${E.out(seg(t, p.marks[j].t, p.marks[j].t + .45))})`; });
    }
  }

  // Chips
  for (const c of CHIPS) {
    const vis = t >= c.a && t < c.b;
    c.el.style.opacity = vis ? seg(t, c.a, c.a + .12) * (1 - seg(t, c.b - .12, c.b)) : 0;
    if (vis) c.el.style.transform = `scale(${.6 + .4 * E.back(seg(t, c.a, c.a + .3))})`;
  }

  // Top band behind captions: on while captions show over footage.
  $('band').style.opacity = clamp(seg(t, 5.3, 5.8) - seg(t, 35.2, 35.5));

  // Captions
  for (const c of F.captions) {
    const vis = t >= c.a && t < c.b;
    c.el.style.opacity = vis ? 1 : 0;
    if (!vis) continue;
    const out = seg(t, c.b - .22, c.b);
    c.words.forEach((w, j) => {
      const u = E.out(seg(t, c.a + j * .045, c.a + j * .045 + .34));
      w.style.opacity = u * (1 - out);
      w.style.transform = `translateY(${(1 - u) * 60 - out * 24}px)`;
    });
    if (c.subEl) {
      const u = E.out(seg(t, c.a + .22, c.a + .55));
      c.subEl.style.opacity = u * (1 - out);
      c.subEl.style.transform = `translateY(${(1 - u) * 30}px)`;
    }
  }

  // Hook
  const hookOut = E.in(seg(t, 1.95, 2.3));
  for (const h of [hook1, hook2]) {
    h.d.style.opacity = t < 2.3 ? 1 - hookOut : 0;
    h.d.style.transform = `scale(${1 + hookOut * .7})`;
    h.d.style.filter = hookOut > .01 ? `blur(${hookOut * 14}px)` : 'none';
  }
  const word1 = [0, 0, 0, 0, 0, 0, 1, 1, 1];
  hook1.ls.forEach((s, j) => {
    const a = word1[j] ? .3 : .1;
    const u = E.back(seg(t, a, a + .36));
    s.style.opacity = clamp(seg(t, a, a + .12));
    s.style.transform = `translateY(${(1 - u) * 90}px) scale(${1.3 - .3 * u})`;
  });
  hook2.ls.forEach((s, j) => {
    const a = .55 + j * .04;
    const u = E.back(seg(t, a, a + .4));
    s.style.opacity = clamp(seg(t, a, a + .12));
    s.style.transform = `translateY(${(1 - u) * 160}px) rotate(${(1 - u) * (j % 2 ? 8 : -8)}deg)`;
  });

  // Promise rows
  rows.forEach((r, ri) => {
    const vis = t >= r.a && t < 4.8;
    r.el.style.opacity = vis ? 1 : 0;
    if (!vis) return;
    const out = E.in(seg(t, 4.3 + ri * .06, 4.65 + ri * .06));
    r.el.style.transform = `translateY(${-out * 160}px)`;
    r.el.style.opacity = 1 - out;
    r.head.forEach((h, j) => {
      const u = E.back(seg(t, r.a + j * .08, r.a + j * .08 + .38));
      h.style.display = 'inline-block';
      h.style.opacity = clamp(seg(t, r.a + j * .08, r.a + j * .08 + .1));
      h.style.transform = `translateY(${(1 - u) * 80}px) scale(${1.25 - .25 * u})`;
    });
    r.pills.forEach((p, j) => {
      const a = r.a + .22 + j * .09, u = E.back(seg(t, a, a + .35));
      p.style.opacity = clamp(seg(t, a, a + .1));
      p.style.transform = `translateX(${(1 - u) * 60}px) scale(${.8 + .2 * u})`;
    });
  });

  // End card
  for (const e of END) {
    const u = E.out(seg(t, e.a, e.a + .5));
    e.el.style.opacity = t >= 35.4 ? u : 0;
    e.el.style.transform = `translateY(${(1 - u) * 50}px) scale(${1 + .025 * seg(t, 36.5, 41)})`;
  }

  drawFX(t);
  if (!EXPORT) { $('scrub').value = t; $('clock').textContent = t.toFixed(2); }
}

// ---------- boot ----------
const allImgs = [...document.images];
window.filmReady = false;
window.film = { duration: DUR, fps: F.fps, seek: render, get time() { return current; } };
Promise.all([document.fonts.ready, ...allImgs.map(i => i.decode().catch(e => { throw new Error('capture missing: ' + i.src); }))])
  .then(() => { render(0); window.filmReady = true; })
  .catch(e => { window.filmError = String(e); console.error(e); });

if (EXPORT) {
  document.body.classList.add('export');
} else {
  const ctl = $('controls'); ctl.hidden = false;
  const fit = () => {
    const s = Math.min(innerWidth / 1080, (innerHeight - 50) / 1920);
    const st = $('stage');
    st.style.transform = `scale(${s})`;
    st.style.marginRight = (1080 * s - 1080) + 'px'; st.style.marginBottom = (1920 * s - 1920) + 'px';
  };
  addEventListener('resize', fit); fit();
  let playing = false, t0 = 0, s0 = 0;
  const tick = now => {
    if (!playing) return;
    const t = s0 + (now - t0) / 1000;
    if (t >= DUR) { playing = false; $('play').textContent = 'Play'; render(DUR); return; }
    render(t); requestAnimationFrame(tick);
  };
  $('play').onclick = () => {
    playing = !playing; $('play').textContent = playing ? 'Pause' : 'Play';
    if (playing) { t0 = performance.now(); s0 = current >= DUR - .05 ? 0 : current; requestAnimationFrame(tick); }
  };
  $('scrub').max = DUR;
  $('scrub').oninput = e => { playing = false; $('play').textContent = 'Play'; render(+e.target.value); };
}
})();
