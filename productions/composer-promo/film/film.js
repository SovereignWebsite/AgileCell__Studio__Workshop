// F-0022 composer promo: deterministic player for both parts. Every frame is a pure function of t (seconds).
// index.html?part=a|b[&assets=file:///.../][&export=1]. window.film.seek(t) draws frame t;
// window.filmReady is true once the audio data and every image are loaded (window.filmError otherwise).
// Original design: a five-line staff in gold that moves with his music (per-frame bands from analyse.py),
// notes rising from the staff on the music's onsets, his own images framed and graded around it.
(() => {
'use strict';
const params = new URLSearchParams(location.search);
const PART = params.get('part') === 'b' ? 'b' : 'a';
const P = window.PARTS[PART];
const ASSETS = params.get('assets') || 'file:///tmp/claude-0/s/526652856235/scratchpad/cp/assets/';
const [W, H] = P.size, FPS = P.fps, DUR = P.duration;
const PORTRAIT = H > W;
const EXPORT = params.has('export');
const U = Math.min(W, H) / 1080;          // unit: 1 at 1080 on the short side

// ---------- maths ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const io = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
const out3 = u => 1 - Math.pow(1 - u, 3);
const out5 = u => 1 - Math.pow(1 - u, 5);
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const $ = id => document.getElementById(id);

const C = { ink: '#07080c', ink2: '#14111c', gold: '#d8b46a', gold2: '#f3dca3', ivory: '#f5efe2', dim: 'rgba(245,239,226,.72)' };

// ---------- stage ----------
const stage = $('stage');
stage.style.width = W + 'px'; stage.style.height = H + 'px';
stage.classList.add(PORTRAIT ? 'portrait' : 'landscape');
const cv = $('cv'); cv.width = W; cv.height = H;
const g = cv.getContext('2d');
const capsEl = $('captions');
document.title = 'Composer promo: ' + P.title;

function fit() {
  const s = Math.min(innerWidth / W, (innerHeight - (EXPORT ? 0 : 56)) / H);
  stage.style.transform = `scale(${s})`;
  $('viewport').style.width = W * s + 'px'; $('viewport').style.height = H * s + 'px';
}
if (!EXPORT) { addEventListener('resize', fit); fit(); }
else { $('viewport').style.width = W + 'px'; $('viewport').style.height = H + 'px'; }

// ---------- loading ----------
const imgs = {};
const names = new Set(['studio-desk-bw-900.jpg']);
for (const s of P.shots) { if (s.img) names.add(s.img); (s.imgs || []).forEach(n => names.add(n)); }
function loadImg(n) {
  return new Promise((res, rej) => {
    const im = new Image();
    im.onload = () => (im.decode ? im.decode() : Promise.resolve()).then(() => res(im), () => res(im));
    im.onerror = () => rej(new Error('image did not load: ' + n));
    im.src = ASSETS + n;
    imgs[n] = im;
  });
}
let A = null;   // audio data
function loadAudio() {
  // The data is inlined by the page (audio-a.js / audio-b.js) so file:// pages need no fetch.
  A = window['AUDIO_' + PART];
  if (!A) throw new Error('audio data missing for part ' + PART);
}

// ---------- audio lookups (per frame, interpolated) ----------
function at(arr, t) {
  const f = clamp(t * A.fps, 0, arr.length - 1), i = Math.floor(f), u = f - i;
  const a = arr[i], b = arr[Math.min(arr.length - 1, i + 1)];
  return Array.isArray(a) ? a.map((v, k) => lerp(v, b[k], u)) : lerp(a, b, u);
}
const level = t => at(A.level, t);
const bands = t => at(A.bands, t);

// ---------- background ----------
let noise = null;
function makeNoise() {
  noise = document.createElement('canvas'); noise.width = noise.height = 256;
  const c = noise.getContext('2d'), d = c.createImageData(256, 256);
  for (let i = 0; i < 256 * 256; i++) { const v = hash(i * 0.37) * 255; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; }
  c.putImageData(d, 0, 0);
}
function background(t) {
  const gr = g.createRadialGradient(W * .5, H * .42, 0, W * .5, H * .5, Math.max(W, H) * .75);
  gr.addColorStop(0, '#1b1624'); gr.addColorStop(.55, C.ink2); gr.addColorStop(1, C.ink);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
}
function grain(t) {
  const f = Math.floor(t * FPS);
  g.save(); g.globalAlpha = .045; g.globalCompositeOperation = 'overlay';
  const ox = Math.floor(hash(f) * 256), oy = Math.floor(hash(f + 9.1) * 256);
  for (let y = -oy; y < H; y += 256) for (let x = -ox; x < W; x += 256) g.drawImage(noise, x, y);
  g.restore();
}
function vignette(a = .55) {
  const gr = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .35, W / 2, H / 2, Math.max(W, H) * .72);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, `rgba(0,0,0,${a})`);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
}

// ---------- the staff ----------
// Five lines across the frame; each bends with a few bands of the music. reveal: 0..1 drawn from the left.
function staff(t, cy, gap, opts = {}) {
  const { reveal = 1, alpha = 1, amp = 1, x0 = -20, x1 = W + 20 } = opts;
  const B = bands(t), L = level(t);
  const xe = lerp(x0, x1, reveal);
  const steps = 120;
  for (let k = 0; k < 5; k++) {
    const y0 = cy + (k - 2) * gap;
    const e = (B[k * 2] + B[k * 2 + 1]) / 2;
    for (const [lw, la, col] of [[9 * U, .07, C.gold], [3.5 * U, .22, C.gold], [1.6 * U, .95, C.gold2]]) {
      g.beginPath();
      for (let i = 0; i <= steps; i++) {
        const x = lerp(x0, xe, i / steps);
        const nx = x / W;
        const env = Math.sin(Math.PI * clamp(nx * 1.05 - .025)) ** .8;
        const y = y0 + env * amp * U * (
          e * 26 * Math.sin(nx * (7 + k) + t * (1.3 + k * .21) + k) +
          L * 14 * Math.sin(nx * 17 - t * 2.4 + k * 1.7) +
          6 * Math.sin(nx * 3 + t * .5 + k * .9));
        i ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.strokeStyle = col; g.globalAlpha = alpha * la; g.lineWidth = lw; g.stroke();
    }
  }
  g.globalAlpha = 1;
  // the pen: a bright point at the drawing edge while revealing
  if (reveal < 1 && reveal > 0) {
    const gr = g.createRadialGradient(xe, cy, 0, xe, cy, 60 * U);
    gr.addColorStop(0, 'rgba(255,240,200,.9)'); gr.addColorStop(1, 'rgba(255,240,200,0)');
    g.fillStyle = gr; g.fillRect(xe - 60 * U, cy - 60 * U, 120 * U, 120 * U);
  }
}
// Notes rising off the staff at the music's onsets (A.peaks), seeded so every frame is repeatable.
function notes(t, cy, gap, alpha = 1, spread = 1) {
  g.save();
  for (let p = 0; p < A.peaks.length; p++) {
    const t0 = A.peaks[p];
    if (t0 > t || t - t0 > 3.2) continue;
    const age = (t - t0) / 3.2;
    for (let i = 0; i < 4; i++) {
      const h1 = hash(p * 13 + i), h2 = hash(p * 7 + i * 3 + 1), h3 = hash(p * 3 + i * 11 + 2);
      const x = W * (.08 + .84 * h1);
      const y = cy + (Math.floor(h2 * 9) - 4) * gap / 2 - out3(age) * (180 + 260 * h3) * U * spread;
      const a = alpha * (1 - age) * (age < .08 ? age / .08 : 1);
      const r = (5 + 5 * h3) * U;
      g.globalAlpha = a * .25; g.fillStyle = C.gold;
      g.beginPath(); g.arc(x, y, r * 3.2, 0, 7); g.fill();
      g.globalAlpha = a; g.fillStyle = C.gold2;
      g.beginPath(); g.ellipse(x, y, r * 1.25, r, -.35, 0, 7); g.fill();
      if (h2 > .45) { g.strokeStyle = C.gold2; g.lineWidth = 1.6 * U; g.beginPath(); g.moveTo(x + r * 1.15, y); g.lineTo(x + r * 1.15, y - r * 6); g.stroke(); }
    }
  }
  g.restore();
}

// ---------- images ----------
// Draw img (optional source crop [x,y,w,h] in 0..1) to cover rect, zoom z about focus (fx,fy).
function cover(im, rx, ry, rw, rh, z = 1, fx = .5, fy = .5, crop) {
  let sx = 0, sy = 0, sw = im.naturalWidth, sh = im.naturalHeight;
  if (crop) { sx = crop[0] * sw; sy = crop[1] * sh; sw = crop[2] * sw; sh = crop[3] * sh; }
  const s = Math.max(rw / sw, rh / sh) * z;
  const vw = rw / s, vh = rh / s;
  const cx = clamp(sx + fx * sw, sx + vw / 2, sx + sw - vw / 2), cy = clamp(sy + fy * sh, sy + vh / 2, sy + sh - vh / 2);
  g.drawImage(im, cx - vw / 2, cy - vh / 2, vw, vh, rx, ry, rw, rh);
}
function rr(x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function framed(draw, x, y, w, h, r = 18 * U, alpha = 1) {
  g.save(); g.globalAlpha = alpha;
  g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 50 * U; g.shadowOffsetY = 20 * U;
  rr(x, y, w, h, r); g.fillStyle = '#000'; g.fill();
  g.shadowColor = 'transparent';
  rr(x, y, w, h, r); g.clip(); draw(); g.restore();
  g.save(); g.globalAlpha = alpha * .8; rr(x + .5, y + .5, w - 1, h - 1, r); g.strokeStyle = C.gold; g.lineWidth = 2 * U; g.stroke(); g.restore();
}
function grade(x, y, w, h, top = .0, bottom = .55) {
  const gr = g.createLinearGradient(0, y, 0, y + h);
  gr.addColorStop(0, `rgba(7,8,12,${top})`); gr.addColorStop(.55, 'rgba(7,8,12,0)'); gr.addColorStop(1, `rgba(7,8,12,${bottom})`);
  g.fillStyle = gr; g.fillRect(x, y, w, h);
}

// ---------- shots ----------
function shotAlpha(s, t, fade = .45) { return Math.min(seg(t, s.a - .001, s.a + fade), 1 - seg(t, s.b - fade, s.b + .001)); }
function shotU(s, t) { return seg(t, s.a, s.b); }

const draw = {
  intro(s, t) {
    const u = seg(t, s.a + .15, s.b - .3);
    const cy = PORTRAIT ? H * .5 : H * .5;
    staff(t, cy, (PORTRAIT ? 34 : 30) * U, { reveal: out3(u), amp: .6 });
  },
  full(s, t) {
    const u = shotU(s, t), a = shotAlpha(s, t);
    g.save(); g.globalAlpha = a;
    cover(imgs[s.img], 0, 0, W, H, lerp(s.z[0], s.z[1], u), s.fx, s.fy, s.crop);
    grade(0, 0, W, H, .35, .85);
    g.restore();
  },
  panel(s, t) {
    const u = shotU(s, t), a = shotAlpha(s, t);
    const im = imgs[s.img];
    const ar = (im.naturalWidth * (s.crop ? s.crop[2] : 1)) / (im.naturalHeight * (s.crop ? s.crop[3] : 1));
    let w = W * .86, h = w / ar;
    if (h > H * .62) { h = H * .62; w = h * ar; }
    const x = (W - w) / 2, y = H * .40 - h / 2 + (1 - out5(seg(t, s.a, s.a + .8))) * 80 * U;
    framed(() => { cover(im, x, y, w, h, lerp(s.z[0], s.z[1], u), s.fx, s.fy, s.crop); grade(x, y, w, h, 0, .3); }, x, y, w, h, 18 * U, a);
  },
  posters(s, t) {
    const a = shotAlpha(s, t);
    const pw = W * .33, ph = pw * 1.48;
    s.imgs.forEach((name, i) => {
      const d = out5(seg(t, s.a + .1 + i * .6, s.a + 1.1 + i * .6));
      const ang = (i - 1) * .16 * d, cx = W / 2 + (i - 1) * W * .25 * d, cy = H * .40 + Math.abs(i - 1) * 50 * U * d + (1 - d) * 300 * U;
      g.save(); g.translate(cx, cy); g.rotate(ang);
      const drift = (t - s.a) * 4 * U * (i - 1);
      framed(() => cover(imgs[name], -pw / 2 + drift, -ph / 2, pw, ph, 1.02), -pw / 2 + drift, -ph / 2, pw, ph, 12 * U, a * d);
      g.restore();
    });
  },
  stack(s, t) {
    const a = shotAlpha(s, t);
    const w = W * .64, h = w * 9 / 16, gap = 30 * U, total = 3 * h + 2 * gap, y0 = H * .355 - total / 2;
    s.imgs.forEach((name, i) => {
      const d = out5(seg(t, s.a + i * .6, s.a + .9 + i * .6));
      const x = (W - w) / 2 + (1 - d) * (i % 2 ? 1 : -1) * W * .7, y = y0 + i * (h + gap);
      framed(() => { cover(imgs[name], x, y, w, h, 1.04 + .05 * shotU(s, t)); }, x, y, w, h, 14 * U, a * d);
    });
  },
  phone(s, t) {
    const a = shotAlpha(s, t), u = shotU(s, t);
    const pw = 520 * U, ph = 1075 * U, x = (W - pw) / 2, y = H * .37 - ph / 2 + (1 - out5(seg(t, s.a, s.a + .9))) * 200 * U;
    const im = imgs[s.img], bez = 22 * U;
    g.save(); g.globalAlpha = a;
    g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 70 * U; g.shadowOffsetY = 30 * U;
    rr(x, y, pw, ph, 78 * U); g.fillStyle = '#0d0d10'; g.fill(); g.shadowColor = 'transparent';
    g.strokeStyle = 'rgba(216,180,106,.7)'; g.lineWidth = 2.5 * U; g.stroke();
    const sx = x + bez, sy = y + bez, sw = pw - 2 * bez, sh = ph - 2 * bez;
    rr(sx, sy, sw, sh, 58 * U); g.save(); g.clip();
    const k = sw / im.naturalWidth;
    const scroll = lerp(s.scroll[0], s.scroll[1], io(seg(t, s.a + .7, s.b - .3)));
    g.drawImage(im, 0, scroll, im.naturalWidth, sh / k, sx, sy, sw, sh);
    g.restore();
    rr(x + pw / 2 - 70 * U, sy + 14 * U, 140 * U, 36 * U, 18 * U); g.fillStyle = '#000'; g.fill();
    g.restore();
  },
  end(s, t) {
    const u = seg(t, s.a, s.a + 1.2);
    staff(t, H * (PORTRAIT ? .5 : .5), (PORTRAIT ? 30 : 26) * U, { alpha: out3(u) * .9, amp: .5 });
  },
  bg(s, t) {
    const u = shotU(s, t), a = shotAlpha(s, t, .9);
    g.save(); g.globalAlpha = a * .62;
    cover(imgs[s.img], 0, 0, W, H, lerp(s.z[0], s.z[1], u), s.fx, s.fy, s.crop);
    g.restore();
  },
  bgside(s, t) {
    const u = shotU(s, t), a = shotAlpha(s, t, .9);
    const w = W * .46;
    g.save(); g.globalAlpha = a * .8;
    cover(imgs[s.img], W - w, 0, w, H, lerp(s.z[0], s.z[1], u), s.fx, s.fy);
    const gr = g.createLinearGradient(W - w, 0, W - w + w * .5, 0);
    gr.addColorStop(0, C.ink2); gr.addColorStop(1, 'rgba(20,17,28,0)');
    g.fillStyle = gr; g.fillRect(W - w - 1, 0, w * .5 + 1, H);
    g.restore();
  }
};

// ---------- HTML layers: captions, credit, end card ----------
const capNodes = P.captions.map(c => {
  const n = document.createElement('div');
  if (c.kicker) { n.className = 'cap kicker'; n.textContent = c.kicker; }
  else if (c.title) { n.className = 'cap title'; n.innerHTML = `<b></b><span></span>`; n.firstChild.textContent = c.title; n.lastChild.textContent = c.sub; }
  else if (c.lower) { n.className = 'cap lower'; n.textContent = c.lower; }
  else { n.className = 'cap main'; n.innerHTML = `<b></b><span></span>`; n.firstChild.textContent = c.main; n.lastChild.textContent = c.sub; }
  capsEl.appendChild(n); return n;
});
const credit = $('credit');
if (P.credit) credit.textContent = P.credit.text;
const endEl = $('endcard');
endEl.innerHTML = '<div class="name"><span>[ his name ]</span><small>shown once he consents</small></div><div class="role"></div><div class="line"></div><div class="addr">[ his site address, with his consent ]</div>';
endEl.querySelector('.role').textContent = P.end.role;
endEl.querySelector('.line').textContent = P.end.line;
const endShot = P.shots.find(s => s.kind === 'end');

function layers(t) {
  P.captions.forEach((c, i) => {
    const n = capNodes[i];
    const a = Math.min(seg(t, c.a, c.a + .5), 1 - seg(t, c.b - .4, c.b));
    n.style.opacity = a.toFixed(3);
    n.style.transform = `translateY(${((1 - out3(seg(t, c.a, c.a + .6))) * 30).toFixed(1)}px)`;
  });
  if (P.credit) credit.style.opacity = Math.min(seg(t, P.credit.a, P.credit.a + .5), 1 - seg(t, P.credit.b - .5, P.credit.b)).toFixed(3);
  const e = seg(t, endShot.a + .3, endShot.a + 1.3);
  endEl.style.opacity = (e * (1 - seg(t, DUR - .5, DUR))).toFixed(3);
  endEl.style.transform = `translateY(${((1 - out3(e)) * 24).toFixed(1)}px)`;
}

// ---------- frame ----------
function frame(t) {
  t = clamp(t, 0, DUR - 1e-6);
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  background(t);
  const live = P.shots.filter(s => t >= s.a - .001 && t <= s.b + .001);
  // landscape: the staff sits over the pictures; portrait: it sits under the panels, at the caption line
  if (!PORTRAIT) {
    for (const s of live) draw[s.kind](s, t);
    vignette(.6);
    const inIntroOrEnd = live.some(s => s.kind === 'intro' || s.kind === 'end');
    if (!inIntroOrEnd) {
      const a = Math.min(seg(t, 5.6, 6.6), 1 - seg(t, 59.3, 60.2));
      staff(t, H * .5, 30 * U, { alpha: .85 * a, amp: 1.1 });
      notes(t, H * .5, 30 * U, a);
    } else {
      notes(t, H * .5, 30 * U, .8);
    }
  } else {
    const back = live.filter(s => s.kind === 'full');
    for (const s of back) draw[s.kind](s, t);
    const inIntroOrEnd = live.some(s => s.kind === 'intro' || s.kind === 'end');
    if (!inIntroOrEnd) {
      const a = Math.min(seg(t, 2.4, 3.2), 1 - seg(t, 34.8, 35.6));
      staff(t, H * .885, 20 * U, { alpha: .5 * a, amp: .8 });
    }
    for (const s of live) if (s.kind !== 'full') draw[s.kind](s, t);
    notes(t, H * (inIntroOrEnd ? .5 : .885), 20 * U, .9, inIntroOrEnd ? 1 : .6);
    vignette(.45);
  }
  // fade from and to black
  const fb = Math.max(1 - seg(t, 0, .6), seg(t, DUR - .6, DUR));
  if (fb > 0) { g.fillStyle = `rgba(0,0,0,${fb})`; g.fillRect(0, 0, W, H); }
  grain(t);
  layers(t);
  $('clock').textContent = t.toFixed(2);
}

// ---------- controls (preview only) ----------
let playing = false, t0 = 0, tStart = 0, cur = 0;
function tick(now) {
  if (!playing) return;
  cur = tStart + (now - t0) / 1000;
  if (cur >= DUR) { cur = DUR; playing = false; $('play').textContent = 'Play'; }
  frame(cur); $('scrub').value = cur;
  requestAnimationFrame(tick);
}
async function start() {
  try {
    loadAudio(); makeNoise();
    await Promise.all([...names].map(loadImg));
    await document.fonts.ready;
    frame(0);
    window.film = { seek: t => frame(t), duration: DUR, fps: FPS, size: P.size, part: PART };
    window.filmReady = true;
    if (!EXPORT) {
      const c = $('controls'); c.hidden = false;
      $('scrub').max = DUR;
      $('scrub').addEventListener('input', e => { playing = false; $('play').textContent = 'Play'; cur = +e.target.value; frame(cur); });
      $('play').addEventListener('click', () => {
        playing = !playing; $('play').textContent = playing ? 'Pause' : 'Play';
        if (playing) { if (cur >= DUR) cur = 0; tStart = cur; t0 = performance.now(); requestAnimationFrame(tick); }
      });
    }
  } catch (e) { window.filmError = String(e && e.message || e); console.error(e); }
}
start();
})();
