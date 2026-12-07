// Black Hat clips: one deterministic canvas player. Every pixel is a function of t alone.
// A clip registers with CLIP(id, { title, kicker, duration, draw(g, t, H) }); index.html?clip=<id> plays it.
(function () {
  'use strict';
  const W = 1920, Hh = 1080;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const ease = (x) => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const out = (x) => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const win = (t, a, b, f = .45) => Math.min(smooth((t - a) / f), smooth((b - t) / f));
  // seeded random, so particles are the same on every render
  const rng = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

  const C = {
    ink: '#000000', ink2: '#07060d', panel: '#0d0c16', line: '#2c2a44', mute: '#9a98b4', text: '#ffffff',
    magenta: '#d81ebf', teal: '#4b7caa', tealhi: '#7fb2e0',
    mint: '#5ff0c4', amber: '#ffbf47', coral: '#ff5c8a', lilac: '#c58cff', sky: '#7fb2e0',
  };
  const FONT = { d: '"Inter Display", Inter, "DejaVu Sans", sans-serif', t: 'Inter, "DejaVu Sans", sans-serif', m: '"JetBrains Mono", "DejaVu Sans Mono", monospace' };

  const canvas = document.getElementById('c');
  const g = canvas.getContext('2d');

  // ---------- text ----------
  // Rich text: words wrapped in *stars* are drawn in the accent colour.
  function font(o) { return `${o.weight || 600} ${o.size || 40}px ${FONT[o.face || 't']}`; }
  function tokens(str) {
    const out = []; let acc = false;
    for (const part of str.split(/(\*)/)) { if (part === '*') { acc = !acc; continue; } for (const w of part.split(/(\s+)/)) if (w) out.push({ w, acc }); }
    return out;
  }
  function layout(str, o) {
    g.font = font(o); g.letterSpacing = (o.track || 0) + 'px';
    const lines = []; let line = [], width = 0;
    for (const tk of tokens(str)) {
      if (tk.w === '\n') { lines.push(line); line = []; width = 0; continue; }
      const tw = g.measureText(tk.w).width;
      if (/^\s+$/.test(tk.w)) { if (line.length) { line.push({ ...tk, tw }); width += tw; } continue; }
      if (o.maxW && width + tw > o.maxW && line.length) { while (line.length && /^\s+$/.test(line[line.length - 1].w)) line.pop(); lines.push(line); line = []; width = 0; }
      line.push({ ...tk, tw }); width += tw;
    }
    if (line.length) lines.push(line);
    return lines.map((l) => ({ l, w: l.reduce((n, x) => n + x.tw, 0) }));
  }
  // text(str, x, y, o): o = { size, weight, face, color, acc, align, alpha, maxW, lh, rise }
  function text(str, x, y, o = {}) {
    const a = o.alpha == null ? 1 : o.alpha; if (a <= 0.001) return 0;
    const lines = layout(str, o), lh = (o.lh || 1.18) * (o.size || 40);
    g.save(); g.globalAlpha *= a; g.font = font(o); g.textBaseline = 'alphabetic';
    if (o.track) g.letterSpacing = o.track + 'px';
    const dy = (o.rise || 0) * (1 - a);
    lines.forEach((L, i) => {
      let cx = o.align === 'center' ? x - L.w / 2 : o.align === 'right' ? x - L.w : x;
      for (const tk of L.l) { g.fillStyle = tk.acc ? (o.acc || C.mint) : (o.color || C.text); g.fillText(tk.w, cx, y + i * lh + dy); cx += tk.tw; }
    });
    g.restore(); g.letterSpacing = '0px';
    return lines.length * lh;
  }
  function measure(str, o) { return Math.max(...layout(str, o).map((L) => L.w)); }

  // Honest counter (designer fix G1): the number is always its final value; it rises into view
  // behind a mask instead of counting up, so no paused or exported frame shows a wrong figure.
  // Leave the counting to a chart beside it. k: 0 hidden, 1 fully shown.
  function odo(str, x, y, o = {}, k = 1) {
    const a = o.alpha == null ? 1 : o.alpha; if (a <= 0.001 || k <= 0) return;
    if (k >= 1) { text(str, x, y, o); return; }
    const size = o.size || 40, e = 1 - Math.pow(1 - k, 3);
    g.save(); g.beginPath(); g.rect(0, y - size * 1.05, W, size * 1.35); g.clip();
    text(str, x, y + (1 - e) * size * 1.1, { ...o, alpha: a * clamp(k * 2) });
    g.restore();
  }

  // Scrim (designer review 2): a soft, feathered dark patch under a text block that sits on moving points.
  function scrim(x, y, w, h, a = 1, strength = .92) {
    if (a <= 0.001) return;
    g.save(); g.globalAlpha = a * strength; g.filter = 'blur(18px)'; g.fillStyle = '#000';
    g.fillRect(x, y, w, h); g.fillRect(x + 20, y + 20, w - 40, h - 40); g.restore();
  }

  // ---------- shapes ----------
  function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function card(x, y, w, h, o = {}) {
    const a = o.alpha == null ? 1 : o.alpha; if (a <= 0.001) return;
    g.save(); g.globalAlpha *= a;
    rr(x, y, w, h, o.r || 18);
    g.fillStyle = o.fill || 'rgba(13,12,22,.9)'; g.fill();
    g.lineWidth = o.lw || 2; g.strokeStyle = o.stroke || C.line; g.stroke();
    if (o.bar) { g.save(); rr(x, y, w, h, o.r || 18); g.clip(); g.fillStyle = o.bar; g.fillRect(x, y, 8, h); g.restore(); }
    g.restore();
  }
  function pill(str, x, y, o = {}) {
    const size = o.size || 26; g.font = font({ size, weight: o.weight || 600, face: o.face || 'm' });
    const w = g.measureText(str).width + size * 1.2, h = size * 1.75;
    const a = o.alpha == null ? 1 : o.alpha; if (a <= 0.001) return w;
    const x0 = o.align === 'center' ? x - w / 2 : x;
    g.save(); g.globalAlpha *= a; rr(x0, y - h / 2, w, h, h / 2);
    g.fillStyle = o.fill || 'transparent'; g.fill(); g.lineWidth = 2; g.strokeStyle = o.color || C.mint; g.stroke();
    g.fillStyle = o.tcolor || o.color || C.mint; g.textBaseline = 'middle'; g.fillText(str, x0 + size * .6, y + 1); g.restore();
    return w;
  }
  function line(x1, y1, x2, y2, o = {}) {
    g.save(); g.globalAlpha *= (o.alpha == null ? 1 : o.alpha); g.strokeStyle = o.color || C.line; g.lineWidth = o.lw || 3; g.lineCap = 'round';
    if (o.dash) g.setLineDash(o.dash);
    const k = o.k == null ? 1 : o.k;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(lerp(x1, x2, k), lerp(y1, y2, k)); g.stroke(); g.restore();
  }
  function glow(x, y, r, color, a) {
    if (a <= 0.001) return;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, color); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.save(); g.globalAlpha *= a; g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore();
  }
  // Icons drawn as paths, so meaning never rests on colour alone.
  function icon(name, x, y, s, color, a = 1) {
    if (a <= 0.001) return;
    g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s / 24, s / 24); g.translate(-12, -12);
    g.strokeStyle = color; g.fillStyle = color; g.lineWidth = 2.2; g.lineCap = 'round'; g.lineJoin = 'round';
    const P = (d) => { const p = new Path2D(d); g.stroke(p); };
    switch (name) {
      case 'person': g.beginPath(); g.arc(12, 7, 4, 0, 7); g.fill(); g.fill(new Path2D('M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5z')); break;
      case 'key': g.beginPath(); g.arc(7.5, 12, 4.5, 0, 7); g.stroke(); P('M12 12h9.5M18 12v3.5M21 12v2.5'); break;
      case 'doc': P('M6 3h8l4 4v14H6z'); P('M14 3v4h4M9 12h6M9 16h6'); break;
      case 'check': g.beginPath(); g.arc(12, 12, 9, 0, 7); g.stroke(); P('M7.5 12.5l3 3 6-6.5'); break;
      case 'x': P('M8 3h8l5 5v8l-5 5H8l-5-5V8z'); P('M9 9l6 6M15 9l-6 6'); break;
      case 'warn': P('M12 3l10 18H2z'); P('M12 10v5'); g.beginPath(); g.arc(12, 18, .9, 0, 7); g.fill(); break;
      case 'q': g.setLineDash([3, 2.4]); g.beginPath(); g.arc(12, 12, 9, 0, 7); g.stroke(); g.setLineDash([]); P('M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.8.4-1.1.9-1.1 1.8'); g.beginPath(); g.arc(12, 17, .7, 0, 7); g.fill(); break;
      case 'shield': P('M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6z'); break;
      case 'lock': g.strokeRect(5, 10.5, 14, 10); P('M8 10.5V7.5a4 4 0 0 1 8 0v3'); break;
      case 'stop': P('M8 3h8l5 5v8l-5 5H8l-5-5V8z'); P('M8 12h8'); break;
      case 'branch': g.beginPath(); g.arc(6, 5, 2.2, 0, 7); g.stroke(); g.beginPath(); g.arc(6, 19, 2.2, 0, 7); g.stroke(); g.beginPath(); g.arc(18, 8, 2.2, 0, 7); g.stroke(); P('M6 7.2v9.6M18 10.2c0 4-6 3-11 7'); break;
      case 'eye': P('M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z'); g.beginPath(); g.arc(12, 12, 2.6, 0, 7); g.stroke(); break;
      case 'gear': g.beginPath(); g.arc(12, 12, 3.2, 0, 7); g.stroke(); for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; line(12 + Math.cos(an) * 6, 12 + Math.sin(an) * 6, 12 + Math.cos(an) * 9, 12 + Math.sin(an) * 9, { color, lw: 2.4 }); } g.beginPath(); g.arc(12, 12, 6.2, 0, 7); g.stroke(); break;
      case 'clock': g.beginPath(); g.arc(12, 12, 9, 0, 7); g.stroke(); P('M12 7v5l3.5 2'); break;
      case 'sign': P('M4 17c3-6 5 2 8-3s4-4 8 1'); P('M4 21h16'); break;
      case 'cell': for (let i = 0; i < 6; i++) { const an = Math.PI / 6 + i * Math.PI / 3, an2 = an + Math.PI / 3; P(`M${12 + Math.cos(an) * 9} ${12 + Math.sin(an) * 9}L${12 + Math.cos(an2) * 9} ${12 + Math.sin(an2) * 9}`); } g.beginPath(); g.arc(12, 12, 2.5, 0, 7); g.fill(); break;
      case 'graph': g.beginPath(); g.arc(5, 6, 2.2, 0, 7); g.arc; g.stroke(); g.beginPath(); g.arc(19, 6, 2.2, 0, 7); g.stroke(); g.beginPath(); g.arc(12, 18, 2.2, 0, 7); g.stroke(); P('M7 7l3.8 9M17 7l-3.8 9M7.2 6h9.6'); break;
    }
    g.restore();
  }

  // ---------- background and chrome ----------
  const dots = (() => { const r = rng(7), a = []; for (let i = 0; i < 140; i++) a.push([r() * W, r() * Hh, .6 + r() * 1.8, r() * 6.28, .15 + r() * .35]); return a; })();
  // Black, with magenta light from above and a teal floor: the palette of the Black Hat Europe template, drawn here.
  function background(t, tint, overlay) {
    if (!overlay) { g.fillStyle = '#000'; g.fillRect(0, 0, W, Hh); }
    const sway = Math.sin(t * .23) * 40;
    glow(W * .82 + sway, -120, 900, 'rgba(216,30,191,.30)', 1);
    glow(W * .30 - sway, -260, 700, 'rgba(216,30,191,.14)', 1);
    glow(W * .5, Hh + 380, 1100, 'rgba(75,124,170,.32)', 1);
    if (tint) glow(W * .1, Hh * .4, 700, tint, 1);
    // organic strands, like the template's lattice, as thin animated curves
    g.save(); g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 7; i++) {
      const ph = i * 1.7 + t * .12, y0 = -40 + i * 22;
      g.strokeStyle = `rgba(216,30,191,${.07 + .03 * Math.sin(ph)})`; g.lineWidth = 2 + (i % 3);
      g.beginPath(); g.moveTo(W * .45, y0);
      g.bezierCurveTo(W * .6, y0 + 140 + 40 * Math.sin(ph), W * .78, y0 - 60 + 50 * Math.cos(ph * 1.3), W + 40, y0 + 120 + 30 * Math.sin(ph * .7));
      g.stroke();
    }
    g.restore();
    if (!overlay) for (const [x, y, r, ph, a] of dots) {
      const yy = (y - t * 9 * r + Hh * 4) % Hh;
      g.globalAlpha = a * .7 * (.6 + .4 * Math.sin(ph + t * .9)); g.fillStyle = '#d9b8ff'; g.beginPath(); g.arc(x, yy, r * .8, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
    // bottom band, as on the template's content slides
    const gb = g.createLinearGradient(0, Hh - 90, 0, Hh); gb.addColorStop(0, 'rgba(75,124,170,0)'); gb.addColorStop(1, 'rgba(75,124,170,.35)');
    g.fillStyle = gb; g.fillRect(0, Hh - 90, W, 90);
  }
  function chrome(clip, t) {
    const a = smooth(t / .8) * smooth((clip.duration - .6 - t) / .6);
    text(clip.kicker, 96, 92, { size: 24, weight: 600, face: 'm', color: C.mute, track: 3, alpha: a * .9 });
    if (clip.draft && /[?&]draft=1/.test(location.search)) text(clip.draft, W - 96, 92, { size: 22, weight: 500, face: 'm', color: C.mute, align: 'right', alpha: a * .7 });
    g.save(); g.globalAlpha = .9; g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(96, Hh - 54, W - 192, 4);
    g.fillStyle = clip.accent || C.magenta; g.fillRect(96, Hh - 54, (W - 192) * clamp(t / clip.duration), 4); g.restore();
  }

  // ---------- player ----------
  const CLIPS = {};
  window.CLIP = (id, def) => { CLIPS[id] = def; };
  const H = { scrim, odo, W, H: Hh, C, clamp, lerp, smooth, ease, out, seg, win, rng, text, measure, rr, card, pill, line, glow, icon, g: () => g, font };
  window.H = H;

  let clip = null, cur = 0;
  let glr = null;
  function draw(t) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    if (glr) { g.clearRect(0, 0, W, Hh); glr.render(t); background(t, clip.tint, true); } else background(t, clip.tint);
    clip.draw(g, t, H);
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    chrome(clip, t);
  }
  window.seek = (t) => { cur = clamp(t, 0, clip.duration); draw(cur); return cur; };

  window.filmReady = (async () => {
    const id = new URLSearchParams(location.search).get('clip') || 'incidents';
    await new Promise((r) => { const s = document.createElement('script'); s.src = `clips/${id}.js`; s.onload = r; s.onerror = r; document.head.appendChild(s); });
    clip = CLIPS[id]; if (!clip) throw new Error('no clip ' + id);
    document.title = clip.title;
    await Promise.all(['700 64px "Inter Display"', '800 64px "Inter Display"', '600 40px Inter', '500 40px Inter', '600 24px "JetBrains Mono"', '500 24px "JetBrains Mono"'].map((f) => document.fonts.load(f).catch(() => 0)));
    canvas.width = W; canvas.height = Hh;
    if (clip.gl && window.THREE) {
      const glc = document.getElementById('gl'); glc.style.display = 'block'; glc.width = W; glc.height = Hh;
      const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true });
      renderer.setPixelRatio(1); renderer.setSize(W, Hh, false); renderer.setClearColor(0x000000, 1);
      glr = clip.gl(THREE, renderer, H);
    }
    window.seek(0);
    // interactive controls when not exporting
    if (!/export=1/.test(location.search)) {
      const ctl = document.getElementById('controls'); ctl.hidden = false;
      const scrub = document.getElementById('scrub'), tc = document.getElementById('tc'), play = document.getElementById('play');
      scrub.max = clip.duration;
      let playing = false, t0 = 0, s0 = 0;
      const tick = (now) => { if (!playing) return; const t = s0 + (now - t0) / 1000; if (t >= clip.duration) { playing = false; play.textContent = 'Play'; } window.seek(t); scrub.value = cur; tc.textContent = cur.toFixed(1) + ' s'; if (playing) requestAnimationFrame(tick); };
      play.onclick = () => { playing = !playing; play.textContent = playing ? 'Pause' : 'Play'; if (playing) { if (cur >= clip.duration) cur = 0; t0 = performance.now(); s0 = cur; requestAnimationFrame(tick); } };
      scrub.oninput = () => { playing = false; play.textContent = 'Play'; window.seek(+scrub.value); tc.textContent = cur.toFixed(1) + ' s'; };
    }
    return { duration: clip.duration, id, title: clip.title, webgl: !!glr };
  })();
})();
