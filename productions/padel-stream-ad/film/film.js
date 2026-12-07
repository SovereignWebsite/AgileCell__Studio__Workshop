// Watch it back: deterministic player for the Rocks Lane padel stream ad (draft v0.1).
// Every frame is a pure function of t (seconds): window.film.seek(t) draws frame t.
// window.filmReady is true once both captures are decoded. The captures are screenshots of the real
// MATCHi TV pages with every video frame and thumbnail blurred (capture.js); they stay outside git.
// Facts on screen: ../CLAIMS.md. The court is our own canvas drawing.
(() => {
'use strict';
const params = new URLSearchParams(location.search);
const EXPORT = params.has('export');
const CAPTURES = params.get('captures') || 'file:///tmp/claude-0/s/380936765061/scratchpad/padel/captures/';
const DUR = 35, FPS = 30, W = 1080, H = 1920;

// ---------- maths ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  io: u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2,
  out: u => 1 - Math.pow(1 - u, 3),
  out5: u => 1 - Math.pow(1 - u, 5),
  back: u => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); }
};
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
// fade window: in over [a, a+fi], out over [b-fo, b]
const win = (t, a, b, fi = .45, fo = .4) => Math.min(seg(t, a, a + fi), 1 - seg(t, b - fo, b));
const $ = id => document.getElementById(id);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

// ---------- the court (our own drawing): four 10 m x 20 m padel courts, numbered 7 to 10 ----------
const cv = $('court'), g = cv.getContext('2d');
const COURTS = [{ n: 7, x: -18 }, { n: 8, x: -6 }, { n: 9, x: 6 }, { n: 10, x: 18 }];
const LIT = [5.3, 5.9, 6.5, 7.1];          // when each court lights in the overhead shot
// camera: [Tx, Ty, Tz, distance, pitch deg, yaw deg]
const CAM = [
  [0, [-6, 9, 1, 21, 13, -24]],
  [4.4, [-6, 10, 1, 23, 16, 8]],
  [7.0, [0, 10, 0, 82, 88.5, 0], E.io],
  [9.0, [0, 10, 0, 85, 88.5, 0]],
  [11.0, [-6, 10, 1, 30, 22, -30], E.io],
  [30.5, [-6, 10, 1, 30, 20, 30], u => u],
  [35, [-6, 10, 1, 27, 17, 40], u => u]
];
let cam;
function setCam(t) {
  const [tx, ty, tz, d, pd, yd] = key(t, CAM);
  const p = pd * Math.PI / 180, y = yd * Math.PI / 180;
  const eye = [tx + d * Math.cos(p) * Math.sin(y), ty - d * Math.cos(p) * Math.cos(y), tz + d * Math.sin(p)];
  const f = norm([tx - eye[0], ty - eye[1], tz - eye[2]]);
  let r = norm(cross(f, [0, 0, 1]));
  const u = cross(r, f);
  cam = { eye, f, r, u, F: 1500 };
}
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function P(x, y, z) {
  const v = [x - cam.eye[0], y - cam.eye[1], z - cam.eye[2]];
  const zc = Math.max(.1, dot(v, cam.f));
  return [W / 2 + cam.F * dot(v, cam.r) / zc, H * .5 - cam.F * dot(v, cam.u) / zc, zc];
}
function poly(pts, fill, stroke, lw) {
  g.beginPath();
  pts.forEach(([x, y, z], i) => { const q = P(x, y, z); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); });
  g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 2; g.stroke(); }
}
function line(a, b, color, lw) {
  const p = P(...a), q = P(...b);
  g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.strokeStyle = color; g.lineWidth = lw; g.stroke();
}
function drawCourt(c, lit, t) {
  const x0 = c.x - 5, x1 = c.x + 5;
  const glow = lit;
  // surround and surface
  poly([[x0 - .6, -.6, 0], [x1 + .6, -.6, 0], [x1 + .6, 20.6, 0], [x0 - .6, 20.6, 0]], `rgba(10,22,44,${.9})`);
  const s = lerp(.35, 1, glow);
  poly([[x0, 0, 0], [x1, 0, 0], [x1, 20, 0], [x0, 20, 0]], `rgb(${Math.round(24 + 23 * s)},${Math.round(52 + 59 * s)},${Math.round(110 + 114 * s)})`);
  const lc = `rgba(255,255,255,${lerp(.35, .95, glow)})`;
  const lw = Math.max(1.5, 6 * cam.F / 1500 * (30 / Math.max(20, dot([c.x - cam.eye[0], 10 - cam.eye[1], -cam.eye[2]], cam.f))));
  poly([[x0, 0, 0], [x1, 0, 0], [x1, 20, 0], [x0, 20, 0]], null, lc, lw);
  line([x0, 3.05, 0], [x1, 3.05, 0], lc, lw); line([x0, 16.95, 0], [x1, 16.95, 0], lc, lw);
  line([c.x, 3.05, 0], [c.x, 16.95, 0], lc, lw);
  // glass: back walls (4 m) and the side glass at each end (4 m long, 3 m high), then mesh frame
  const gl = `rgba(150,220,255,${lerp(.05, .12, glow)})`, ge = `rgba(190,235,255,${lerp(.25, .6, glow)})`;
  for (const y of [0, 20]) {
    poly([[x0, y, 0], [x1, y, 0], [x1, y, 4], [x0, y, 4]], gl, ge, 2);
    const yy = y === 0 ? 4 : 16;
    poly([[x0, y, 0], [x0, yy, 0], [x0, yy, 3], [x0, y, 3]], gl, ge, 1.5);
    poly([[x1, y, 0], [x1, yy, 0], [x1, yy, 3], [x1, y, 3]], gl, ge, 1.5);
  }
  line([x0, 4, 3], [x0, 16, 3], `rgba(190,235,255,${lerp(.12, .3, glow)})`, 1.5);
  line([x1, 4, 3], [x1, 16, 3], `rgba(190,235,255,${lerp(.12, .3, glow)})`, 1.5);
  // net
  poly([[x0 - .3, 10, 0], [x1 + .3, 10, 0], [x1 + .3, 10, .88], [x0 - .3, 10, .88]], 'rgba(10,15,25,.55)', `rgba(255,255,255,${lerp(.4, .9, glow)})`, 2);
}
function drawLabel(c, a) {
  if (a <= 0) return;
  const q = P(c.x, 10, 0);
  g.save(); g.globalAlpha = a;
  g.fillStyle = '#d7f25a'; g.font = '800 64px Inter, Helvetica Neue, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18;
  g.fillText(String(c.n), q[0], q[1] - 120);
  g.restore();
}
// the ball: piecewise flight on court 8, 0 to 4.4 s
const BALL = [
  { t0: .2, t1: 1.6, a: [-8.5, 2, 1.1], b: [-4, 15.5, 0], h: 2.4 },
  { t0: 1.6, t1: 2.3, a: [-4, 15.5, 0], b: [-3.6, 20, 2.1], h: .5 },
  { t0: 2.3, t1: 3.3, a: [-3.6, 20, 2.1], b: [-5.2, 13.5, .9], h: .6 },
  { t0: 3.3, t1: 4.6, a: [-5.2, 13.5, .9], b: [-7.5, 3, 0], h: 2.0 }
];
function ballAt(t) {
  for (const s of BALL) if (t >= s.t0 && t <= s.t1) {
    const u = (t - s.t0) / (s.t1 - s.t0);
    return [lerp(s.a[0], s.b[0], u), lerp(s.a[1], s.b[1], u), lerp(s.a[2], s.b[2], u) + 4 * s.h * u * (1 - u)];
  }
  return null;
}
function drawBall(t) {
  if (t < .2 || t > 4.6) return;
  for (let k = 14; k >= 0; k--) {
    const tt = t - k * .025; const b = ballAt(tt); if (!b) continue;
    const q = P(...b), r = Math.max(3, 0.09 * cam.F / q[2] * (1 - k / 18));
    g.beginPath(); g.arc(q[0], q[1], r * (k ? 1 : 1.35), 0, 7);
    g.fillStyle = k ? `rgba(215,242,90,${.35 * (1 - k / 15)})` : '#e6ff6a'; g.fill();
    if (!k) { g.shadowColor = '#d7f25a'; g.shadowBlur = 30; g.fill(); g.shadowBlur = 0;
      const s = P(b[0], b[1], 0); g.beginPath(); g.ellipse(s[0], s[1], r * 1.4, r * .5, 0, 0, 7); g.fillStyle = 'rgba(0,0,0,.35)'; g.fill(); }
  }
}
function drawScene(t) {
  setCam(t);
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#050b17'); bg.addColorStop(.55, '#0a1730'); bg.addColorStop(1, '#050b17');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // floodlight haze
  for (const [x, y] of [[-10, -3], [10, -3], [-10, 23], [10, 23]]) {
    const q = P(x - 6, y, 9); const rad = Math.min(900, 1800 / q[2] * 30);
    const rg = g.createRadialGradient(q[0], q[1], 0, q[0], q[1], rad);
    rg.addColorStop(0, 'rgba(200,225,255,.06)'); rg.addColorStop(1, 'rgba(200,225,255,0)');
    g.fillStyle = rg; g.fillRect(q[0] - rad, q[1] - rad, rad * 2, rad * 2);
  }
  // far courts first
  const order = COURTS.map((c, i) => ({ c, i, d: dot([c.x - cam.eye[0], 10 - cam.eye[1], -cam.eye[2]], cam.f) })).sort((a, b) => b.d - a.d);
  for (const { c, i } of order) {
    let lit = c.n === 8 ? 1 : .15;                         // court 8 (the linked stream) is lit from the start
    if (t > 4.4) lit = Math.max(c.n === 8 && t < 5 ? 1 - seg(t, 4.4, 5) * .85 : .15, E.out(seg(t, LIT[i], LIT[i] + .5)));
    if (t >= LIT[i] + .5) lit = 1;
    drawCourt(c, lit, t);
  }
  drawBall(t);
  for (let i = 0; i < 4; i++) drawLabel(COURTS[i], seg(t, LIT[i], LIT[i] + .4) * (1 - seg(t, 9.2, 10)));
  // dim behind the phone and cards
  const dim = .66 * seg(t, 9, 10) + .2 * seg(t, 30.5, 31.5);
  if (dim > 0) { g.fillStyle = `rgba(4,9,20,${dim})`; g.fillRect(0, 0, W, H); }
}

// ---------- phone with the captures ----------
const CSSW = 430, SCRW = 604, K = SCRW / CSSW;         // screen px per page CSS px
const screen = $('screen'), phone = $('phone'), ring = $('ring');
const shots = {};
let pending = 0;
for (const id of ['watch', 'channel']) {
  const wrap = el('div', 'layer'); const img = new Image(); img.alt = '';
  pending++;
  img.onload = () => { if (--pending === 0) ready(); };
  img.onerror = () => { window.filmError = 'capture missing: ' + img.src; };
  img.src = CAPTURES + id + '.jpg';
  if (id === 'watch') wrap.style.clipPath = `inset(0 0 calc(100% - ${805 * 604 / 430}px) 0)`;   // hide the unrelated 'Watch more' list
  wrap.appendChild(img); screen.appendChild(wrap); shots[id] = wrap;
}
function drawPhone(t) {
  const a = win(t, 9, 21.2, .6, .5);
  phone.style.opacity = a;
  if (a <= 0) return;
  const enter = E.out5(seg(t, 9, 10)), leave = E.io(seg(t, 20.7, 21.2));
  const ty = lerp(1300, 120, enter) + lerp(0, -1400, leave);
  const rot = lerp(14, 0, enter) + key(t, [[10, 0], [15, 2.5], [21, -2.5]]);
  phone.style.transform = `translateY(${ty}px) perspective(2400px) rotateY(${rot}deg) rotateX(${lerp(18, 3, enter)}deg)`;
  // watch page 9 to 15.2, channel page from 15
  const wa = 1 - seg(t, 15, 15.5), ca = seg(t, 15, 15.5);
  shots.watch.style.opacity = wa; shots.channel.style.opacity = ca;
  const wy = key(t, [[9, 0], [11.2, 0], [12.4, -330]]);
  shots.watch.style.transform = `translateY(${wy}px)`;
  const cy = key(t, [[15, 0], [16.2, 0], [20.6, -2350 * K]]);
  shots.channel.style.transform = `translateY(${cy}px)`;
  // ring: stream title, date and time (CSS y 610 to 700 on the watch page)
  const ra = win(t, 12.5, 15.1, .35, .3);
  ring.style.opacity = ra;
  if (ra > 0) {
    const s = lerp(1.12, 1, E.out(seg(t, 12.5, 12.9)));
    Object.assign(ring.style, { left: 6 * K + 'px', width: (CSSW - 12) * K + 'px', top: 606 * K + wy + 'px', height: 96 * K + 'px', transform: `scale(${s})` });
  }
}

// ---------- captions ----------
const CAPS = [
  { a: .3, b: 4.4, html: '<div class="l">Played at Rocks Lane this weekend?</div>' },
  { a: 4.6, b: 8.9, html: '<div class="l">Courts 7 to 10 were streamed.</div>', low: true },
  { a: 9.6, b: 15, html: '<div class="l" style="font-size:66px">Watch it back<br>on MATCHi TV</div><div class="s">Court 8 · Grade 5 · Sun 6 Dec · 17:00</div>', top: 70 },
  { a: 15.2, b: 20.9, html: '<div class="l" style="font-size:66px">Rocks Lane Chiswick:<br>597 streams</div><div class="xs">as of 7 Dec 2026</div>', top: 70 }
];
const capEl = $('caption');
let capIdx = -1;
function drawCaption(t) {
  const i = CAPS.findIndex(c => t >= c.a && t < c.b);
  if (i !== capIdx) {
    capIdx = i;
    capEl.innerHTML = i >= 0 ? CAPS[i].html : '';
    capEl.className = i >= 0 && CAPS[i].low ? 'low' : '';
    capEl.style.top = i >= 0 && CAPS[i].top ? CAPS[i].top + 'px' : '';
  }
  if (i < 0) { capEl.style.opacity = 0; return; }
  const c = CAPS[i], a = win(t, c.a, c.b, .45, .35);
  capEl.style.opacity = a;
  capEl.style.transform = `translateY(${lerp(30, 0, E.out(seg(t, c.a, c.a + .5)))}px)`;
}

// ---------- match cards ----------
const cards = $('cards');
const RECENT = [
  ['Sun', '6 Dec', 'LTA Padel Grade 5', 'Courts 7, 8, 9, 10 · from 17:00'],
  ['Sat', '5 Dec', 'LTA Padel Grade 4', 'Courts 7, 8, 9, 10 · from 17:00'],
  ['Sun', '29 Nov', 'LTA Padel Grade 5', 'Courts 7, 8, 9, 10 · from 17:00']
];
const UPCOMING = [
  ['Sat', '12 Dec', 'LTA Padel Grade 4'],
  ['Sun', '13 Dec', 'LTA Padel Grade 5'],
  ['Sat', '19 Dec', 'LTA Padel Grade 3'],
  ['Sun', '20 Dec', 'LTA Padel Grade 5']
];
const groups = [
  { a: 21.2, b: 26.2, head: 'Recently streamed', foot: 'Stream titles and times from the Rocks Lane Chiswick channel on matchi.tv', rows: RECENT, cls: '' },
  { a: 26.2, b: 30.7, head: 'Coming up at Rocks Lane', foot: 'Tournament dates from the LTA competitions calendar', rows: UPCOMING, cls: 'up' }
];
for (const gr of groups) {
  gr.box = el('div', 'group'); gr.box.style.position = 'absolute'; gr.box.style.left = 0; gr.box.style.right = 0; gr.box.style.top = 0;
  gr.headEl = el('div', 'head', gr.head); gr.box.appendChild(gr.headEl);
  gr.rowEls = gr.rows.map(r => { const c = el('div', 'card ' + gr.cls, `<div class="d">${r[1]}<small>${r[0]}</small></div><div class="e">${r[2]}${r[3] ? `<small>${r[3]}</small>` : ''}</div>`); gr.box.appendChild(c); return c; });
  gr.footEl = el('div', 'foot', gr.foot); gr.box.appendChild(gr.footEl);
  cards.appendChild(gr.box);
}
function drawCards(t) {
  for (const gr of groups) {
    const out = 1 - seg(t, gr.b - .4, gr.b);
    gr.box.style.display = t >= gr.a - .1 && t <= gr.b + .1 ? '' : 'none';
    gr.headEl.style.opacity = seg(t, gr.a, gr.a + .4) * out;
    gr.headEl.style.transform = `translateX(${lerp(-60, 0, E.out(seg(t, gr.a, gr.a + .5)))}px)`;
    gr.rowEls.forEach((c, i) => {
      const s = gr.a + .35 + i * .28;
      c.style.opacity = seg(t, s, s + .35) * out;
      c.style.transform = `translateY(${lerp(80, 0, E.back(seg(t, s, s + .5)))}px) translateX(${lerp(0, -80, E.io(seg(t, gr.b - .4, gr.b)))}px)`;
    });
    gr.footEl.style.opacity = seg(t, gr.a + 1.4, gr.a + 1.8) * out;
  }
}

// ---------- end card ----------
const end = $('endcard');
end.innerHTML = '<div class="big">Watch it<br><em>back.</em></div><div class="url"><b>matchi.tv</b></div><div class="club">search: Rocks Lane Chiswick</div><div class="small">Free to watch, with adverts.<br>Premium: ad-free Full HD, downloads and AI highlights.</div>';
function drawEnd(t) {
  const a = seg(t, 30.8, 31.4);
  end.style.opacity = a;
  end.style.transform = `scale(${lerp(1.06, 1, E.out(seg(t, 30.8, 31.6)))})`;
}

// ---------- seek and playback ----------
function seek(t) {
  t = clamp(t, 0, DUR);
  drawScene(t); drawPhone(t); drawCaption(t); drawCards(t); drawEnd(t);
}
window.film = { seek, duration: DUR, fps: FPS };
function ready() {
  seek(0);
  document.fonts.ready.then(() => { window.filmReady = true; });
}
if (EXPORT) document.body.classList.add('export');
else {
  const st = $('stage'), fit = () => { const s = Math.min(innerWidth / W, (innerHeight - 50) / H); st.style.transform = `scale(${s})`; };
  addEventListener('resize', fit); fit();
  const ctr = $('controls'), scrub = $('scrub'), clock = $('clock'), play = $('play');
  ctr.hidden = false;
  let playing = false, t0 = 0, start = 0;
  const show = t => { seek(t); scrub.value = t; clock.textContent = t.toFixed(2); };
  scrub.oninput = () => { playing = false; play.textContent = 'Play'; show(+scrub.value); };
  play.onclick = () => { playing = !playing; play.textContent = playing ? 'Pause' : 'Play'; t0 = +scrub.value >= DUR ? 0 : +scrub.value; start = performance.now(); if (playing) requestAnimationFrame(tick); };
  function tick(now) { if (!playing) return; const t = t0 + (now - start) / 1000; show(Math.min(t, DUR)); if (t < DUR) requestAnimationFrame(tick); else { playing = false; play.textContent = 'Play'; } }
}
})();
