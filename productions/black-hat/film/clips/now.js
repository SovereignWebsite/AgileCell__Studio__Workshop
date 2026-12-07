// Clip 1a: what we are doing right now. One light per name in our public repositories (819), regrouping as the census
// does: a galaxy, the kinds of agent, 58 cells, the long tail of role types, more roles, seats and sessions, a licence.
// Numbers from types-seats-and-sessions, more-roles-not-fewer, governing-autonomous-agents and the-first-licences-to-operate,
// traced in ../../CLAIMS.md (clip 1a). WebGL layer: positions are a pure function of t (seeded, no clock).
CLIP('now', {
  title: 'What we are doing right now',
  kicker: 'GOVERNING AUTONOMOUS AGENTS · WHAT WE DO NOW',
  draft: 'draft v0.2',
  duration: 78,
  accent: '#d81ebf',
  gl(THREE, renderer, H) {
    const { clamp, lerp, ease, smooth, seg, rng } = H;
    // kinds, in census order: [count, colour, size]
    const KINDS = [
      ['agents', 690, [0.50, 0.70, 0.88], 7],
      ['conductors', 83, [0.85, 0.12, 0.75], 10],
      ['maestros', 20, [1.0, 1.0, 1.0], 13],
      ['sub-agents', 14, [0.37, 0.94, 0.77], 8],
      ['outside models', 7, [0.77, 0.55, 1.0], 9],
      ['panel members', 5, [1.0, 0.75, 0.28], 11],
    ];
    const N = KINDS.reduce((n, k) => n + k[1], 0) + 1; // + the person
    const kind = new Int16Array(N), r = rng(1234);
    let i = 1; KINDS.forEach((k, ki) => { for (let j = 0; j < k[1]; j++) kind[i++] = ki; });
    kind[0] = -1;
    const P = (n) => new Float32Array(n * 3);
    // ---------- layouts (pixels in the z=0 plane map 1:1 to the screen; y up) ----------
    const GAL = P(N), CEN = P(N), CELL = P(N), TAIL = P(N), FIELD = P(N), SEAT = P(N);
    const set = (A, k, x, y, z = 0) => { A[k * 3] = x; A[k * 3 + 1] = y; A[k * 3 + 2] = z; };
    // galaxy: the person at the centre, maestros close, conductors in a ring, agents along four arms, the rest scattered
    for (let k = 0; k < N; k++) {
      const kd = kind[k];
      if (kd < 0) { set(GAL, k, 0, 0, 0); continue; }
      let rad, an, y;
      if (kd === 2) { rad = 70 + r() * 50; an = r() * 6.283; y = (r() - .5) * 30; }
      else if (kd === 1) { rad = 150 + r() * 90; an = r() * 6.283; y = (r() - .5) * 40; }
      else if (kd === 0) { const arm = k % 4, u = r(); rad = 200 + u * 420; an = arm * Math.PI / 2 + u * 2.6 + (r() - .5) * .5; y = (r() - .5) * 50 * (1 - u * .5); }
      else { rad = 300 + r() * 380; an = r() * 6.283; y = (r() - .5) * 120; }
      set(GAL, k, Math.cos(an) * rad, y, Math.sin(an) * rad);
    }
    // census: one packed disc per kind, area by count, along the screen; the person hides at the far left
    const discs = [[-520, 0], [-60, 60], [150, 60], [300, 60], [420, 60], [530, 60]];
    const counters = new Int16Array(KINDS.length);
    for (let k = 0; k < N; k++) {
      const kd = kind[k]; if (kd < 0) { set(CEN, k, -900, -480); continue; }
      const j = counters[kd]++, ang = j * 2.39996, rr = 9 * Math.sqrt(j + .5) * (kd === 0 ? 1.15 : 1.25);
      set(CEN, k, discs[kd][0] + Math.cos(ang) * rr, discs[kd][1] + Math.sin(ang) * rr - 40);
    }
    // cells: 58 rings in a grid; members drawn from all kinds; sizes from 3 to 13, most near 7
    const CELLS = 58, cols = 15, sizes = [];
    for (let c = 0; c < CELLS; c++) sizes.push(c < 15 ? 1 : Math.max(3, Math.min(13, Math.round(7 + (r() - .5) * 6 + (c % 11 === 0 ? 5 : 0)))));
    const cellC = []; for (let c = 0; c < CELLS; c++) cellC.push([-780 + (c % cols) * 112, 230 - Math.floor(c / cols) * 150]);
    const order = Array.from({ length: N }, (_, k) => k).sort((a, b) => (kind[a] - kind[b]) || 0);
    let ptr = 0; const inCell = new Int16Array(N).fill(-1);
    // spread members: take every few points so each cell mixes kinds
    const pool = Array.from({ length: N - 1 }, (_, k) => k + 1); for (let a = pool.length - 1; a > 0; a--) { const b = Math.floor(r() * (a + 1)); [pool[a], pool[b]] = [pool[b], pool[a]]; }
    for (let c = 0; c < CELLS; c++) for (let m = 0; m < sizes[c]; m++) { const k = pool[ptr++]; inCell[k] = c; const an = m / sizes[c] * 6.283 + c; const rr = sizes[c] === 1 ? 0 : 30; set(CELL, k, cellC[c][0] + Math.cos(an) * rr, cellC[c][1] + Math.sin(an) * rr); }
    // the field: everything not placed drifts far back, dim
    for (let k = 0; k < N; k++) { const an = r() * 6.283, rr = 500 + r() * 700; set(FIELD, k, Math.cos(an) * rr * 1.4, Math.sin(an) * rr * .7, -600 - r() * 900); }
    for (let k = 0; k < N; k++) if (inCell[k] < 0) { CELL[k * 3] = FIELD[k * 3]; CELL[k * 3 + 1] = FIELD[k * 3 + 1]; CELL[k * 3 + 2] = FIELD[k * 3 + 2]; }
    // long tail: 252 role types as columns; 155 hold exactly one agent; the top 10 hold about a third
    const TYPES = 252, heights = [];
    for (let c = 0; c < TYPES; c++) heights.push(c < 10 ? Math.round(52 - c * 3.6) : c < 97 ? Math.max(2, Math.round(9 - (c - 10) * 0.085)) : 1);
    let q = 0; const colW = 1500 / TYPES;
    for (let c = 0; c < TYPES && q < N; c++) for (let h = 0; h < heights[c] && q < N; h++, q++) set(TAIL, pool[q % pool.length], -760 + c * colW, -300 + h * 11);
    const tailUsed = q;
    for (let k = 0; k < N; k++) { let used = false; for (let z = 0; z < tailUsed; z++) if (pool[z] === k) { used = true; break; } if (!used) { TAIL[k * 3] = FIELD[k * 3]; TAIL[k * 3 + 1] = FIELD[k * 3 + 1]; TAIL[k * 3 + 2] = FIELD[k * 3 + 2]; } }
    // seat: one seat, eleven sessions stacked as rings (drawn by the overlay); the points go back to a slow galaxy, far
    for (let k = 0; k < N; k++) { SEAT[k * 3] = GAL[k * 3] * 1.3; SEAT[k * 3 + 1] = GAL[k * 3 + 1] - 120; SEAT[k * 3 + 2] = GAL[k * 3 + 2] * 1.3 - 900; }
    // ---------- timeline of layouts ----------
    // [time, layout, rotation weight (1 = spinning galaxy in 3D)]
    const KEYS = [[0, GAL, 1], [13.5, GAL, 1], [15.5, CEN, 0], [23.5, CEN, 0], [25.5, CELL, 0], [33.5, CELL, 0], [35.5, TAIL, 0], [42.5, TAIL, 0], [44.5, SEAT, 1], [78, SEAT, 1]];
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 3), col = new Float32Array(N * 3), size = new Float32Array(N), alpha = new Float32Array(N);
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(size, 1));
    geo.setAttribute('alpha', new THREE.BufferAttribute(alpha, 1));
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute float size; attribute float alpha; attribute vec3 color; varying vec3 vC; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * (2015.0 / -mv.z); vC = color; vA = alpha; gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; float core = smoothstep(0.22, 0.0, d); float glow = exp(-d*d*16.0); gl_FragColor = vec4(vC * (core*1.2 + glow*0.7), vA * (core + glow*0.8)); }',
    });
    const scene = new THREE.Scene();
    scene.add(new THREE.Points(geo, mat));
    // links: person to maestros, maestros to conductors (galaxy); agents shared between cells (cells)
    const linkPairs = [];
    for (let k = 1; k < N; k++) if (kind[k] === 2) linkPairs.push([0, k]);
    const conds = [], maes = []; for (let k = 1; k < N; k++) { if (kind[k] === 1) conds.push(k); if (kind[k] === 2) maes.push(k); }
    conds.forEach((c, j) => linkPairs.push([maes[j % maes.length], c]));
    const orgLinks = linkPairs.length;
    for (let s = 0; s < 17; s++) { const a = 15 + Math.floor(r() * 43), b = 15 + Math.floor(r() * 43); const ka = pool.findIndex((k) => inCell[k] === a), kb = pool.findIndex((k) => inCell[k] === b); if (ka >= 0 && kb >= 0 && a !== b) linkPairs.push([pool[ka], pool[kb]]); }
    const lpos = new Float32Array(linkPairs.length * 6), lgeo = new THREE.BufferGeometry();
    lgeo.setAttribute('position', new THREE.BufferAttribute(lpos, 3));
    const lmat = new THREE.LineBasicMaterial({ color: 0xd81ebf, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const lines = new THREE.LineSegments(lgeo, lmat); scene.add(lines);
    const camera = new THREE.PerspectiveCamera(30, 16 / 9, 1, 8000); camera.position.set(0, 0, 2015);
    const born = new Float32Array(N); for (let k = 0; k < N; k++) born[k] = k === 0 ? 0.3 : 3.2 + (kind[k] === 2 ? 0 : kind[k] === 1 ? .8 : 1.6) + r() * 6.5;
    const delay = new Float32Array(N); for (let k = 0; k < N; k++) delay[k] = r() * .9;
    const rot = (x, y, z, a, tilt) => { const c = Math.cos(a), s = Math.sin(a); const X = x * c - z * s, Z = x * s + z * c; const ct = Math.cos(tilt), st = Math.sin(tilt); return [X, y * ct - Z * st, y * st + Z * ct]; };
    return {
      render(t) {
        let kI = 0; while (kI < KEYS.length - 2 && t >= KEYS[kI + 1][0]) kI++;
        const [t0, A, ra] = KEYS[kI], [t1, B, rb] = KEYS[kI + 1];
        const angle = t * 0.11, tilt = 0.42;
        for (let k = 0; k < N; k++) {
          const kk = clamp((t - t0 - delay[k] * (t1 - t0 > 3 ? 0 : 1)) / Math.max(.001, t1 - t0 - .9));
          const e = A === B ? 0 : ease(kk);
          let a = [A[k * 3], A[k * 3 + 1], A[k * 3 + 2]], b = [B[k * 3], B[k * 3 + 1], B[k * 3 + 2]];
          if (ra) a = rot(a[0], a[1], a[2], angle, tilt);
          if (rb) b = rot(b[0], b[1], b[2], angle, tilt);
          pos[k * 3] = lerp(a[0], b[0], e); pos[k * 3 + 1] = lerp(a[1], b[1], e); pos[k * 3 + 2] = lerp(a[2], b[2], e);
          const kd = kind[k], c = kd < 0 ? [1, .85, .55] : KINDS[kd][2];
          col[k * 3] = c[0]; col[k * 3 + 1] = c[1]; col[k * 3 + 2] = c[2];
          const appear = smooth((t - born[k]) / .8);
          let al = appear;
          // focus: dim what the current layout does not use
          const far = pos[k * 3 + 2] < -400 ? .25 : 1;
          al *= far;
          if (t > 64) al *= lerp(1, .45, smooth((t - 64) / 2));
          alpha[k] = al;
          size[k] = (kd < 0 ? 26 : KINDS[kd][3]) * (kd < 0 ? 1 + .15 * Math.sin(t * 2) : 1);
        }
        geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true; geo.attributes.size.needsUpdate = true; geo.attributes.alpha.needsUpdate = true;
        for (let L = 0; L < linkPairs.length; L++) { const [a, b] = linkPairs[L]; for (let d = 0; d < 3; d++) { lpos[L * 6 + d] = pos[a * 3 + d]; lpos[L * 6 + 3 + d] = pos[b * 3 + d]; } }
        lgeo.attributes.position.needsUpdate = true;
        // org links in the galaxy, cell links among the cells (by draw range)
        const orgA = smooth((t - 5) / 2) * (1 - smooth((t - 12.5) / 1.5)), cellA = smooth((t - 28) / 1.5) * (1 - smooth((t - 33.5) / 1));
        if (orgA > cellA) { lgeo.setDrawRange(0, orgLinks * 2); lmat.opacity = .28 * orgA; lmat.color.setRGB(.85, .12, .75); }
        else { lgeo.setDrawRange(orgLinks * 2, (linkPairs.length - orgLinks) * 2); lmat.opacity = .7 * cellA; lmat.color.setRGB(1, .75, .28); }
        // camera: a slow push in, then frontal for the flat charts
        camera.position.z = 2015 + (1 - smooth(t / 14)) * 500;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      },
    };
  },
  draw(g, t, H) {
    const { C, text, card, pill, line, glow, icon, win, seg, out, ease, smooth, lerp, clamp, rr } = H;
    const X = (x) => 960 + x, Y = (y) => 540 - y;

    // A: one person, many accounts, a galaxy (0 - 13.5)
    {
      const a = win(t, .2, 13.8);
      text('One person.', 120, 200, { size: 64, weight: 800, face: 'd', alpha: win(t, .4, 13.8), rise: 20 });
      text('Six Claude accounts. Agents on every one.', 120, 260, { size: 34, weight: 600, color: C.mute, alpha: win(t, 1.6, 13.8) });
      const k = ease(seg(t, 3.2, 11)), n = Math.round(819 * k);
      text(String(n), 1800, 860, { size: 150, weight: 800, face: 'd', align: 'right', alpha: win(t, 3.2, 13.8) });
      text('names in our public repositories', 1800, 920, { size: 30, weight: 600, align: 'right', alpha: win(t, 3.6, 13.8) });
      const legend = [['690 agents', C.tealhi], ['83 conductors', C.magenta], ['20 maestros', '#ffffff'], ['14 sub-agents', C.mint], ['7 outside models', C.lilac], ['5 panel members', C.amber]];
      legend.forEach(([s, c], i) => {
        const la = Math.min(a, win(t, 6 + i * .5, 13.8));
        g.save(); g.globalAlpha = la; g.fillStyle = c; g.beginPath(); g.arc(134, 820 + i * 38, 9, 0, 7); g.fill(); g.restore();
        text(s, 156, 829 + i * 38, { size: 26, weight: 600, alpha: la });
      });
    }
    // B: the census (13.5 - 24.5)
    {
      const T0 = 14.5, T1 = 24.5, a = win(t, T0, T1);
      if (a > 0) {
        text('The census, *5 December 2026*', 120, 170, { size: 56, weight: 800, face: 'd', acc: C.magenta, alpha: win(t, T0, T1), rise: 20 });
        text('An agent read every public repository it could reach, citing a file for every number.', 120, 228, { size: 28, weight: 500, color: C.mute, alpha: win(t, T0 + .4, T1) });
        const labs = [['690', 'agents', -520, C.tealhi], ['83', 'conductors', -60, C.magenta], ['20', 'maestros', 150, '#fff'], ['14', 'sub-agents', 300, C.mint], ['7', 'outside', 420, C.lilac], ['5', 'panel', 530, C.amber]];
        labs.forEach(([n, s, x, c], i) => {
          const la = Math.min(a, win(t, T0 + 1.6 + i * .2, T1));
          text(n, X(x), Y(-250), { size: i ? 40 : 72, weight: 800, face: 'd', color: c, align: 'center', alpha: la });
          text(s, X(x), Y(-290), { size: 22, weight: 600, align: 'center', alpha: la });
        });
        const stats = [['124', 'public repositories read'], ['798', 'agent entries'], ['~390', 'seats'], ['~250', 'role types']];
        stats.forEach(([n, s], i) => {
          const sa = Math.min(a, win(t, T0 + 3.4 + i * .5, T1)), x = 1240 + (i % 2) * 300, y = 380 + Math.floor(i / 2) * 150;
          text(n, x, y, { size: 64, weight: 800, face: 'd', color: C.text, alpha: sa });
          text(s, x, y + 40, { size: 22, weight: 600, color: C.mute, alpha: sa });
        });
      }
    }
    // C: 58 cells (24.5 - 34.5)
    {
      const T0 = 25.5, T1 = 34.5, a = win(t, T0, T1);
      if (a > 0) {
        text('*58* agile cells', 120, 150, { size: 60, weight: 800, face: 'd', acc: C.amber, alpha: win(t, T0, T1), rise: 20 });
        text('A small team of people and agents, formed for a piece of work and ended after it.', 120, 206, { size: 28, weight: 500, color: C.mute, maxW: 1500, alpha: win(t, T0 + .4, T1) });
        const fa = win(t, T0 + 2.5, T1);
        text('median *7* members', 120, 930, { size: 34, weight: 700, acc: C.amber, alpha: fa });
        text('film cells lasted *one or two days*', 560, 930, { size: 34, weight: 700, acc: C.amber, alpha: win(t, T0 + 3.2, T1) });
        text('*17* agents sit in more than one cell', 1150, 930, { size: 34, weight: 700, acc: C.amber, alpha: win(t, T0 + 3.9, T1) });
      }
    }
    // D: the long tail of role types (34.5 - 43.5)
    {
      const T0 = 35.5, T1 = 43.5, a = win(t, T0, T1);
      if (a > 0) {
        text('About *250* role types', 120, 170, { size: 60, weight: 800, face: 'd', acc: C.tealhi, alpha: win(t, T0, T1), rise: 20 });
        text('More roles, not fewer: each a narrow job one agent does well.', 120, 226, { size: 28, weight: 500, color: C.mute, alpha: win(t, T0 + .4, T1) });
        const ba = win(t, T0 + 2.2, T1);
        text('the top 10 hold *32%*', X(-700), Y(330), { size: 32, weight: 700, acc: C.magenta, alpha: ba });
        text('*155* role types (62%) are held by exactly one agent', X(-60), Y(-10), { size: 32, weight: 700, acc: C.magenta, alpha: win(t, T0 + 3, T1), maxW: 760 });
        text('Shape drawn from the census counts; one light per agent.', 120, 1000, { size: 20, face: 'm', weight: 500, color: C.mute, alpha: win(t, T0 + 3.5, T1) });
        const pa = win(t, T0 + 4.2, T1);
        card(1240, 300, 560, 150, { alpha: pa, bar: C.amber });
        text('PrompTugal.news, 17 days', 1280, 350, { size: 24, face: 'm', weight: 600, color: C.amber, alpha: pa });
        text('*19* to *49* kinds of agent', 1280, 410, { size: 40, weight: 800, face: 'd', acc: C.amber, alpha: pa });
      }
    }
    // E: types, seats and sessions (43.5 - 55)
    {
      const T0 = 44.5, T1 = 55, a = win(t, T0, T1);
      if (a > 0) {
        text('Types, *seats* and *sessions*', 120, 170, { size: 60, weight: 800, face: 'd', acc: C.mint, alpha: win(t, T0, T1), rise: 20 });
        const rows = [['TYPE', 'keeper', 'what kind of work'], ['SEAT', 'cl-8.crm.keeper', 'who holds the job, on which account'], ['SESSION', 'cl-8.crm.keeper-4', 'which conversation fills it today']];
        rows.forEach(([k, v, s], i) => {
          const ra = Math.min(a, win(t, T0 + .6 + i * .5, T1)), y = 280 + i * 120;
          card(120, y, 780, 100, { alpha: ra, bar: C.mint });
          text(k, 160, y + 60, { size: 24, face: 'm', weight: 600, color: C.mint, alpha: ra });
          text(v, 330, y + 48, { size: 34, face: 'm', weight: 600, alpha: ra });
          text(s, 330, y + 82, { size: 22, weight: 500, color: C.mute, alpha: ra });
        });
        // one seat, eleven sessions
        const sa = win(t, T0 + 2.4, T1);
        const cx = 1380, cy = 450;
        for (let s = 0; s < 11; s++) {
          const k = smooth(seg(t, T0 + 2.6 + s * .25, T0 + 3.0 + s * .25));
          g.save(); g.globalAlpha = sa * k; g.strokeStyle = s === 10 ? C.mint : 'rgba(255,255,255,.35)'; g.lineWidth = s === 10 ? 5 : 2;
          g.beginPath(); g.arc(cx, cy, 40 + s * 18, 0, 7); g.stroke(); g.restore();
        }
        text('one seat, *11* sessions', cx, cy + 290, { size: 34, weight: 800, face: 'd', align: 'center', acc: C.mint, alpha: sa });
        text('the decisions seat on our core account: 10 keys retired, never deleted', cx, cy + 330, { size: 22, weight: 500, color: C.mute, align: 'center', maxW: 600, alpha: sa });
        const ra2 = win(t, T0 + 5, T1);
        text('Recycled before *300,000* tokens: the seat lives in its repository, not in a conversation.', 120, 700, { size: 30, weight: 600, acc: C.mint, maxW: 820, alpha: ra2 });
        text('193 sessions on one account (30 Nov): 116 past 300k, 39 past 600k', 120, 820, { size: 24, face: 'm', weight: 500, color: C.mute, maxW: 840, alpha: win(t, T0 + 6, T1) });
      }
    }
    // F: licences to operate (55 - 70)
    {
      const T0 = 55, T1 = 70.5, a = win(t, T0, T1);
      if (a > 0) {
        text('No licence, *no work*', 120, 170, { size: 64, weight: 800, face: 'd', acc: C.mint, alpha: win(t, T0, T1), rise: 20 });
        text('Since 6 December, a new agent session stays offline until other agents have reviewed it and the maestro has signed.', 120, 228, { size: 28, weight: 500, color: C.mute, maxW: 1600, alpha: win(t, T0 + .4, T1) });
        // the new agent in the middle, four reviewers orbiting, each signing in turn
        const cx = 700, cy = 600;
        const rev = [['joiners and leavers', C.tealhi], ['behaviour policies', C.magenta], ['security', C.amber], ['budget', C.lilac]];
        const lit = Math.floor(clamp((t - T0 - 1.8) / .9, 0, 4.99));
        rev.forEach(([n, c], i) => {
          const an = -Math.PI / 2 + i * Math.PI / 2 + (t - T0) * .15, x = cx + Math.cos(an) * 250, y = cy + Math.sin(an) * 190;
          const ra = Math.min(a, win(t, T0 + 1 + i * .2, T1)), signed = t > T0 + 1.8 + i * .9;
          line(cx, cy, x, y, { color: signed ? c : 'rgba(255,255,255,.15)', lw: signed ? 3 : 2, alpha: ra });
          g.save(); g.globalAlpha = ra; g.fillStyle = c; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); g.restore();
          if (signed) glow(x, y, 60, 'rgba(255,255,255,.5)', ra * (1 - seg(t, T0 + 1.8 + i * .9, T0 + 2.6 + i * .9)));
          text(n, x, y + 46, { size: 22, weight: 600, align: 'center', alpha: ra });
          if (signed) icon('sign', x + 30, y - 26, 26, c, ra);
        });
        const lic = t > T0 + 5.6;
        const ag = win(t, T0 + .8, T1);
        g.save(); g.globalAlpha = ag; g.fillStyle = lic ? C.mint : '#3a3550'; g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.fill(); g.restore();
        if (lic) { glow(cx, cy, 160, 'rgba(95,240,196,.6)', ag * (1 - seg(t, T0 + 5.6, T0 + 7))); icon('key', cx, cy, 34, '#062', ag); }
        text(lic ? 'LICENSED · the maestro signed last' : 'offline: awaiting four reviews', cx, cy + 260, { size: 24, face: 'm', weight: 600, color: lic ? C.mint : C.mute, align: 'center', alpha: ag });
        // the numbers
        const na = win(t, T0 + 6.4, T1), k = ease(seg(t, T0 + 6.4, T0 + 8));
        text(String(Math.round(9 * k)), 1180, 520, { size: 140, weight: 800, face: 'd', color: C.mint, alpha: na });
        text('licences to six agents, in the first 12.5 hours', 1330, 470, { size: 30, weight: 600, maxW: 480, alpha: na });
        text('every one with conditions · one withheld', 1330, 540, { size: 26, weight: 500, color: C.mute, maxW: 480, alpha: na });
        const ca = win(t, T0 + 8.4, T1);
        card(1180, 640, 620, 210, { alpha: ca, bar: C.amber });
        text('IT CAUGHT', 1220, 690, { size: 22, face: 'm', weight: 600, color: C.amber, alpha: ca });
        text('a cost line under-reported by more than a third · an agent past its recycle point · a shared environment with more access than it needs', 1220, 735, { size: 26, weight: 500, maxW: 550, lh: 1.3, alpha: ca });
        text('Each review a signed JSON file in a signed commit; the licence, one more.', 120, 1000, { size: 22, face: 'm', weight: 500, color: C.mute, alpha: win(t, T0 + 9.5, T1) });
      }
    }
    // G: end (70.5 - 78)
    {
      const a = win(t, 70.5, 78.4);
      if (a > 0) {
        glow(960, 470, 650, 'rgba(216,30,191,.25)', a);
        text('A name, a key, a policy.', 960, 420, { size: 80, weight: 800, face: 'd', align: 'center', alpha: a, rise: 20 });
        text('And now, *a licence to operate*.', 960, 520, { size: 64, weight: 800, face: 'd', align: 'center', acc: C.mint, alpha: win(t, 71.2, 78.4), rise: 20 });
        text('newsroom.sgit.ai · types, seats and sessions · the first licences to operate', 960, 700, { size: 26, face: 'm', weight: 500, color: C.tealhi, align: 'center', alpha: win(t, 72, 78.4) });
      }
    }
  },
});
