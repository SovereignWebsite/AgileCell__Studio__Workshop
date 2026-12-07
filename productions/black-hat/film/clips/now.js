// Clip 1a: what we are doing right now. One light per name in our public repositories (819), regrouping as the census
// does: a galaxy, the kinds of agent, 58 cells, the long tail of role types, more roles, seats and sessions, a licence.
// Numbers from types-seats-and-sessions, more-roles-not-fewer, governing-autonomous-agents and the-first-licences-to-operate,
// traced in ../../CLAIMS.md (clip 1a). WebGL layer: positions are a pure function of t (seeded, no clock).
// Purely visual additions that claim nothing: glow halos, nebula haze, cell membranes, soft arcs, depth fog.
CLIP('now', {
  title: 'What we are doing right now',
  kicker: 'GOVERNING AUTONOMOUS AGENTS · WHAT WE DO NOW',
  draft: 'draft v0.2',
  duration: 78,
  accent: '#d81ebf',
  gl(THREE, renderer, H) {
    const { clamp, lerp, ease, out, smooth, seg, rng } = H;
    // kinds, in census order: [name, count, colour, sprite size in px at z=0]
    const KINDS = [
      ['agents', 690, [0.50, 0.70, 0.88], 20],
      ['conductors', 83, [0.85, 0.12, 0.75], 28],
      ['maestros', 20, [1.0, 1.0, 1.0], 34],
      ['sub-agents', 14, [0.37, 0.94, 0.77], 24],
      ['outside models', 7, [0.77, 0.55, 1.0], 26],
      ['panel members', 5, [1.0, 0.75, 0.28], 28],
    ];
    const N = KINDS.reduce((n, k) => n + k[1], 0) + 1; // + the person
    const kind = new Int16Array(N), r = rng(1234);
    let i = 1; KINDS.forEach((k, ki) => { for (let j = 0; j < k[1]; j++) kind[i++] = ki; });
    kind[0] = -1;
    const P = (n) => new Float32Array(n * 3);
    const set = (A, k, x, y, z = 0) => { A[k * 3] = x; A[k * 3 + 1] = y; A[k * 3 + 2] = z; };
    const shuffle = (a) => { for (let x = a.length - 1; x > 0; x--) { const y = Math.floor(r() * (x + 1)); [a[x], a[y]] = [a[y], a[x]]; } return a; };
    const TILT = 0.5;
    const rot = (x, y, z, a, tilt) => { const c = Math.cos(a), s = Math.sin(a); const X = x * c - z * s, Z = x * s + z * c; const ct = Math.cos(tilt), st = Math.sin(tilt); return [X, y * ct - Z * st, y * st + Z * ct]; };
    const spin = (t) => 0.35 + t * 0.055;

    // ---------- galaxy (galactic plane is x,z; y is thickness) ----------
    const GAL = P(N);
    for (let k = 0; k < N; k++) {
      const kd = kind[k];
      if (kd < 0) { set(GAL, k, 0, 0, 0); continue; }
      let rad, an, y;
      if (kd === 2) { rad = 80 + r() * 90; an = r() * 6.283; y = (r() - .5) * 40; }
      else if (kd === 1) { rad = 170 + r() * 190; an = r() * 6.283; y = (r() - .5) * 60; }
      else if (kd === 0) { const arm = k % 4, u = Math.pow(r(), 0.8); rad = 240 + u * 1000; an = arm * Math.PI / 2 + u * 3.0 + (r() - .5) * (.35 + u * .5); y = (r() - .5) * 90 * (1 - u * .6); }
      else { rad = 380 + r() * 820; an = r() * 6.283; y = (r() - .5) * 160; }
      set(GAL, k, Math.cos(an) * rad, y, Math.sin(an) * rad);
    }
    // ---------- census: one packed disc per kind, area by count ----------
    const DISC = [[-580, 10.5], [-140, 12], [70, 12], [200, 12], [318, 12], [425, 12]];
    const CEN = P(N), counters = new Int16Array(KINDS.length);
    for (let k = 0; k < N; k++) {
      const kd = kind[k]; if (kd < 0) { set(CEN, k, 0, 0, -1500); continue; }
      const j = counters[kd]++, ang = j * 2.39996, rr = DISC[kd][1] * Math.sqrt(j + .5);
      set(CEN, k, DISC[kd][0] + Math.cos(ang) * rr, Math.sin(ang) * rr);
    }
    // ---------- the far field: whatever a layout does not use waits deep behind, dim ----------
    const FIELD = P(N);
    for (let k = 0; k < N; k++) { const an = r() * 6.283, rr = 400 + r() * 1300; set(FIELD, k, Math.cos(an) * rr * 1.5, Math.sin(an) * rr * .8, -900 - r() * 1600); }
    // ---------- cells: 58 membranes; sizes 3 to 13 with median 7 (sorted 29th and 30th are both 7) ----------
    const CELLS = 58, sizes = [];
    [[3, 4], [4, 5], [5, 7], [6, 8], [7, 9], [8, 7], [9, 6], [10, 4], [11, 3], [12, 3], [13, 2]].forEach(([s, n]) => { for (let x = 0; x < n; x++) sizes.push(s); });
    shuffle(sizes);
    const cellC = [], cellR = [], cellCol = [];
    const PAL = [[0.50, 0.70, 0.88], [0.85, 0.12, 0.75], [0.37, 0.94, 0.77], [1.0, 0.75, 0.28], [0.77, 0.55, 1.0], [0.29, 0.49, 0.67]];
    for (let c = 0, slot = 0; c < CELLS; slot++) {
      const row = Math.floor(slot / 12), col = slot % 12;
      if ((row === 0 && col === 0) || (row === 4 && col === 11)) continue; // 60 slots, 58 cells
      const x = -800 + col * 140 + (row % 2) * 70 + (r() - .5) * 36, y = 245 - row * 124 + (r() - .5) * 26;
      cellC.push([x, y]); cellR.push(16 + 7 * Math.sqrt(sizes[c])); cellCol.push(PAL[c % 7 === 3 ? 1 : c % 5 === 2 ? 2 : c % 11 === 4 ? 3 : c % 13 === 6 ? 4 : c % 3 === 0 ? 5 : 0]);
      c++;
    }
    const pool = shuffle(Array.from({ length: N - 1 }, (_, k) => k + 1));
    const inCell = new Int16Array(N).fill(-1), slotIn = new Int16Array(N), cellBorn = new Float32Array(CELLS);
    let ptr = 0;
    for (let c = 0; c < CELLS; c++) { cellBorn[c] = 24.4 + r() * 1.6; for (let m = 0; m < sizes[c]; m++) { const k = pool[ptr++]; inCell[k] = c; slotIn[k] = m; } }
    const cellW = Float32Array.from({ length: CELLS }, () => (r() < .5 ? -1 : 1) * (.18 + r() * .25));
    const cellPos = (k, t, o) => {
      const c = inCell[k]; if (c < 0) { o[0] = FIELD[k * 3]; o[1] = FIELD[k * 3 + 1]; o[2] = FIELD[k * 3 + 2]; return; }
      const m = slotIn[k], n = sizes[c], rr = cellR[c] * .62 * Math.sqrt((m + .5) / n), an = m * 2.39996 + t * cellW[c];
      o[0] = cellC[c][0] + Math.cos(an) * rr; o[1] = cellC[c][1] + Math.sin(an) * rr; o[2] = 0;
    };
    // ---------- long tail: 252 role types; top 10 hold 32% of 798 entries; 155 hold exactly one ----------
    const top = [44, 36, 31, 27, 24, 22, 20, 19, 17, 15]; // 255 = 32% of 798
    const MID = 87, midSum = 798 - 255 - 155, wts = [], heights = top.slice();
    for (let j = 0; j < MID; j++) wts.push(Math.exp(-j / 15));
    const wsum = wts.reduce((a, b) => a + b, 0), extra = midSum - 2 * MID;
    const raw = wts.map((w) => w / wsum * extra), mid = raw.map(Math.floor);
    let left = extra - mid.reduce((a, b) => a + b, 0);
    raw.map((x, j) => [x - Math.floor(x), j]).sort((a, b) => b[0] - a[0]).slice(0, left).forEach(([, j]) => mid[j]++);
    mid.forEach((h) => heights.push(h + 2));
    for (let j = 0; j < 155; j++) heights.push(1);
    const TYPES = heights.length; // 252
    const TX0 = -840, TCW = 1680 / (TYPES - 1), TY0 = -398, TSTEP = 13.2;
    const TAIL = P(N), inTail = new Uint8Array(N);
    let q = 0;
    for (let c = 0; c < TYPES; c++) for (let h = 0; h < heights[c]; h++, q++) { const k = pool[q]; inTail[k] = 1; set(TAIL, k, TX0 + c * TCW, TY0 + h * TSTEP); }
    for (let k = 0; k < N; k++) if (!inTail[k]) set(TAIL, k, FIELD[k * 3], FIELD[k * 3 + 1], FIELD[k * 3 + 2]);
    // ---------- layouts as functions of t ----------
    const L = {
      gal: (k, t, o) => { const v = rot(GAL[k * 3], GAL[k * 3 + 1], GAL[k * 3 + 2], spin(t), TILT); o[0] = v[0]; o[1] = v[1]; o[2] = v[2]; },
      seat: (k, t, o) => { const v = rot(GAL[k * 3] * 1.25, GAL[k * 3 + 1], GAL[k * 3 + 2] * 1.25, spin(t), TILT + .12); o[0] = v[0] + 260; o[1] = v[1] - 80; o[2] = v[2] - 1300; },
      cen: (k, t, o) => { o[0] = CEN[k * 3] + Math.sin(t * .9 + k) * 1.2; o[1] = CEN[k * 3 + 1] + Math.cos(t * .8 + k * 1.3) * 1.2; o[2] = CEN[k * 3 + 2]; },
      cell: cellPos,
      tail: (k, t, o) => { o[0] = TAIL[k * 3]; o[1] = TAIL[k * 3 + 1] + (inTail[k] ? Math.sin(t * 1.3 + k) * .8 : 0); o[2] = TAIL[k * 3 + 2]; },
    };
    const SIZEK = { gal: 1, seat: .9, cen: .62, cell: 1.05, tail: .72 };
    const KEYS = [[0, 'gal'], [13.2, 'gal'], [16, 'cen'], [23.2, 'cen'], [26, 'cell'], [33.2, 'cell'], [36, 'tail'], [42.4, 'tail'], [45.2, 'seat'], [78, 'seat']];

    // ---------- shaders ----------
    const VERT = 'attribute float size; attribute float alpha; attribute vec3 color; varying vec3 vC; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); float dist = -mv.z; gl_PointSize = size * (2015.0 / dist); float fog = clamp(1.0 - (dist - 2700.0) / 2600.0, 0.16, 1.0); vC = color; vA = alpha * fog; gl_Position = projectionMatrix * mv; }';
    const mk = (frag) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, vertexShader: VERT, fragmentShader: frag });
    const STAR = 'varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard; float core = exp(-d*d*36.0); float glow = exp(-d*d*6.0) * 0.42 + exp(-d*d*2.0) * 0.12; vec3 c = vC * (core * 1.5 + glow) + vec3(core * core * 0.7); gl_FragColor = vec4(c, vA); }';
    const SOFT = 'varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard; float g = exp(-d*d*4.5) * (1.0 - d); gl_FragColor = vec4(vC * g, vA); }';
    const RING = 'varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard; float ring = exp(-pow((d - 0.84) / 0.03, 2.0)); float halo = exp(-pow((d - 0.84) / 0.11, 2.0)) * 0.32; float fill = smoothstep(0.86, 0.0, d) * 0.09 + smoothstep(0.86, 0.6, d) * 0.08; gl_FragColor = vec4(vC * (ring * 0.95 + halo + fill), vA); }';
    const pointsLayer = (n, frag) => {
      const geo = new THREE.BufferGeometry(), a = { pos: P(n), col: P(n), size: new Float32Array(n), alpha: new Float32Array(n) };
      geo.setAttribute('position', new THREE.BufferAttribute(a.pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(a.col, 3));
      geo.setAttribute('size', new THREE.BufferAttribute(a.size, 1)); geo.setAttribute('alpha', new THREE.BufferAttribute(a.alpha, 1));
      const pts = new THREE.Points(geo, mk(frag)); pts.frustumCulled = false;
      a.done = () => { for (const key of ['position', 'color', 'size', 'alpha']) geo.attributes[key].needsUpdate = true; };
      a.obj = pts; return a;
    };
    const scene = new THREE.Scene();
    // nebula haze for the galaxy (decorative), drawn first
    const NH = 90, haze = pointsLayer(NH, SOFT), hazeBase = P(NH), hazeA = new Float32Array(NH);
    for (let h = 0; h < NH; h++) {
      if (h === 0) { set(hazeBase, h, 0, 0, 0); haze.size[h] = 900; hazeA[h] = .55; set(haze.col, h, .95, .35, .85); continue; }
      if (h === 1) { set(hazeBase, h, 0, 0, 0); haze.size[h] = 380; hazeA[h] = .6; set(haze.col, h, 1, .85, .95); continue; }
      const arm = h % 4, u = .05 + r() * .95, rad = 200 + u * 1000, an = arm * Math.PI / 2 + u * 3.0 + (r() - .5) * .4;
      set(hazeBase, h, Math.cos(an) * rad, (r() - .5) * 60, Math.sin(an) * rad);
      haze.size[h] = 220 + r() * 380; hazeA[h] = .08 + r() * .08;
      const c = h % 3 === 0 ? [.85, .12, .75] : h % 3 === 1 ? [.29, .49, .67] : [.5, .7, .88]; set(haze.col, h, c[0], c[1], c[2]);
    }
    scene.add(haze.obj);
    // six account orbits round the person (decorative, for "six Claude accounts")
    const ORB = 6, OSEG = 120, opos = new Float32Array(ORB * OSEG * 6), ocol = new Float32Array(ORB * OSEG * 6), ogeo = new THREE.BufferGeometry();
    ogeo.setAttribute('position', new THREE.BufferAttribute(opos, 3)); ogeo.setAttribute('color', new THREE.BufferAttribute(ocol, 3));
    const orbits = new THREE.LineSegments(ogeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }));
    orbits.frustumCulled = false; scene.add(orbits);
    // cell membranes
    const mem = pointsLayer(CELLS, RING); scene.add(mem.obj);
    for (let c = 0; c < CELLS; c++) { set(mem.pos, c, cellC[c][0], cellC[c][1], 0); set(mem.col, c, cellCol[c][0], cellCol[c][1], cellCol[c][2]); }
    // soft arcs between neighbouring cells, for the 17 agents that sit in more than one cell
    const ARCS = 17, AS = 28, arcPairs = [];
    const used = new Set();
    while (arcPairs.length < ARCS) {
      const a = Math.floor(r() * CELLS); let best = -1, bd = 1e9;
      for (let b = 0; b < CELLS; b++) { if (b === a) continue; const d = Math.hypot(cellC[a][0] - cellC[b][0], cellC[a][1] - cellC[b][1]); const dd = d + r() * 140; if (d > 120 && dd < bd) { bd = dd; best = b; } }
      const key = Math.min(a, best) + ':' + Math.max(a, best); if (used.has(key)) continue; used.add(key); arcPairs.push([a, best]);
    }
    const apos = new Float32Array(ARCS * AS * 2 * 3), acol = new Float32Array(ARCS * AS * 2 * 3), aidx = [];
    for (let s = 0; s < ARCS; s++) for (let j = 0; j < AS - 1; j++) { const b = (s * AS + j) * 2; aidx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    const ageo = new THREE.BufferGeometry(); ageo.setAttribute('position', new THREE.BufferAttribute(apos, 3)); ageo.setAttribute('color', new THREE.BufferAttribute(acol, 3)); ageo.setIndex(aidx);
    const arcMesh = new THREE.Mesh(ageo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide }));
    arcMesh.frustumCulled = false; scene.add(arcMesh);
    const arcPt = []; // sampled once: [x, y, nx, ny]
    arcPairs.forEach(([a, b], s) => {
      const [ax, ay] = cellC[a], [bx, by] = cellC[b], dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy), px = -dy / len, py = dx / len, bow = (s % 2 ? 1 : -1) * len * .28;
      const t0 = (cellR[a] + 2) / len, t1 = 1 - (cellR[b] + 2) / len, pts = [];
      for (let j = 0; j < AS; j++) { const u = lerp(t0, t1, j / (AS - 1)), bw = 4 * u * (1 - u) * bow; pts.push([ax + dx * u + px * bw, ay + dy * u + py * bw]); }
      pts.forEach((p, j) => { const pa = pts[Math.max(0, j - 1)], pb = pts[Math.min(AS - 1, j + 1)], tx = pb[0] - pa[0], ty = pb[1] - pa[1], tl = Math.hypot(tx, ty) || 1; arcPt.push([p[0], p[1], -ty / tl, tx / tl]); });
    });
    // the org links (person to maestros, maestros to conductors) in the galaxy
    const linkPairs = [], conds = [], maes = [];
    for (let k = 1; k < N; k++) { if (kind[k] === 1) conds.push(k); if (kind[k] === 2) maes.push(k); }
    maes.forEach((m) => linkPairs.push([0, m])); conds.forEach((c, j) => linkPairs.push([maes[j % maes.length], c]));
    const lpos = new Float32Array(linkPairs.length * 6), lcol = new Float32Array(linkPairs.length * 6), lgeo = new THREE.BufferGeometry();
    lgeo.setAttribute('position', new THREE.BufferAttribute(lpos, 3)); lgeo.setAttribute('color', new THREE.BufferAttribute(lcol, 3));
    const lines = new THREE.LineSegments(lgeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }));
    lines.frustumCulled = false; scene.add(lines);
    // the names, on top
    const S = pointsLayer(N, STAR); scene.add(S.obj);
    for (let k = 0; k < N; k++) { const c = kind[k] < 0 ? [1, .88, .62] : KINDS[kind[k]][2]; set(S.col, k, c[0], c[1], c[2]); }

    // ---------- timing ----------
    // births follow the on-screen counter (819 * ease over 3.2 to 11 s): maestros first, then conductors, then the rest
    const invEase = (y) => y < .5 ? Math.cbrt(y / 4) : 1 - Math.cbrt(2 * (1 - y)) / 2;
    const birthOrder = [...maes, ...conds, ...shuffle(Array.from({ length: N - 1 }, (_, k) => k + 1).filter((k) => kind[k] !== 1 && kind[k] !== 2))];
    const born = new Float32Array(N); born[0] = 0.15;
    birthOrder.forEach((k, j) => { born[k] = 3.2 + 7.8 * invEase((j + 1) / (N - 1)); });
    const delay = new Float32Array(N), swirl = new Float32Array(N), lift = new Float32Array(N), twinkle = new Float32Array(N);
    for (let k = 0; k < N; k++) { delay[k] = r(); swirl[k] = (r() - .5) * .9; lift[k] = 150 + r() * 450; twinkle[k] = r() * 6.283; }
    const camera = new THREE.PerspectiveCamera(30, 16 / 9, 1, 12000);
    const A = [0, 0, 0], B = [0, 0, 0];
    return {
      render(t) {
        let kI = 0; while (kI < KEYS.length - 2 && t >= KEYS[kI + 1][0]) kI++;
        const [t0, la] = KEYS[kI], [t1, lb] = KEYS[kI + 1], D = t1 - t0, moving = la !== lb;
        const galW = 1 - smooth((t - 13.2) / 2.4), seatW = smooth((t - 43) / 2.2) * (t > 64 ? lerp(1, .55, smooth((t - 64) / 2)) : 1);
        for (let k = 0; k < N; k++) {
          L[la](k, t, A);
          let e = 0, x, y, z;
          if (moving) {
            e = ease(clamp((t - t0 - delay[k] * 1.1) / (D - 1.1)));
            L[lb](k, t, B);
            const dx = B[0] - A[0], dy = B[1] - A[1], bump = Math.sin(Math.PI * e);
            x = lerp(A[0], B[0], e) - dy * swirl[k] * bump; y = lerp(A[1], B[1], e) + dx * swirl[k] * bump; z = lerp(A[2], B[2], e) + lift[k] * bump;
          } else { x = A[0]; y = A[1]; z = A[2]; }
          // births: each name flies out of the person to its place in the galaxy
          let al = 1;
          if (t < born[k] + 1.8) { const f = out(seg(t, born[k], born[k] + 1.8)); x *= f; y *= f; z *= f; al = smooth((t - born[k]) / .35); }
          // whatever a layout does not use waits far back; keep it dim
          const inA = la === 'cell' ? inCell[k] >= 0 : la === 'tail' ? inTail[k] > 0 : true, inB = lb === 'cell' ? inCell[k] >= 0 : lb === 'tail' ? inTail[k] > 0 : true;
          al *= lerp(inA ? 1 : .32, inB ? 1 : .32, e);
          if (k === 0) al *= Math.max(galW, seatW * .8);
          else if (lb === 'seat' || la === 'seat') al *= lerp(la === 'seat' ? .62 : 1, .62, la === 'seat' ? 1 : e) * (t > 64 ? lerp(1, .55, smooth((t - 64) / 2)) : 1);
          al *= .85 + .15 * Math.sin(t * 2.1 + twinkle[k]);
          S.pos[k * 3] = x; S.pos[k * 3 + 1] = y; S.pos[k * 3 + 2] = z; S.alpha[k] = al;
          const kd = kind[k], sk = lerp(SIZEK[la], SIZEK[lb], e);
          S.size[k] = kd < 0 ? 80 * (1 + .12 * Math.sin(t * 2.2)) : KINDS[kd][3] * sk;
        }
        S.done();
        // nebula haze and the person's glow
        const hazeK = Math.max(galW * smooth((t - .2) / 2.5), seatW * .6);
        for (let h = 0; h < NH; h++) {
          const bx = hazeBase[h * 3], by = hazeBase[h * 3 + 1], bz = hazeBase[h * 3 + 2];
          const v = t < 30 ? rot(bx, by, bz, spin(t), TILT) : rot(bx * 1.25, by, bz * 1.25, spin(t), TILT + .12);
          if (t >= 30) { v[0] += 260; v[1] -= 80; v[2] -= 1300; }
          set(haze.pos, h, v[0], v[1], v[2]);
          const grow = h < 2 ? 1 : smooth((t - 3 - (h % 9) * .6) / 3);
          haze.alpha[h] = hazeA[h] * hazeK * grow * (h < 2 ? .85 + .15 * Math.sin(t * 2.2) : 1);
        }
        haze.done();
        // six account orbits, appearing with the subtitle
        for (let o = 0; o < ORB; o++) {
          const rad = 105 + o * 52, ap = smooth((t - 1.5 - o * .22) / .7) * (1 - smooth((t - 9) / 3)), cc = o % 2 ? [.85, .12, .75] : [.5, .7, .88];
          for (let s = 0; s < OSEG; s++) {
            const a0 = s / OSEG * 6.283, a1 = (s + 1) / OSEG * 6.283, draw = s / OSEG < smooth((t - 1.5 - o * .22) / 1.2) ? 1 : 0;
            const p0 = rot(Math.cos(a0) * rad, 0, Math.sin(a0) * rad, spin(t) + o, TILT), p1 = rot(Math.cos(a1) * rad, 0, Math.sin(a1) * rad, spin(t) + o, TILT);
            const b = (o * OSEG + s) * 6, br = .35 * ap * draw * (.55 + .45 * Math.cos(a0 * 1 - t * 1.5 + o));
            opos.set(p0, b); opos.set(p1, b + 3);
            for (let d = 0; d < 3; d++) { ocol[b + d] = cc[d] * br; ocol[b + 3 + d] = cc[d] * br; }
          }
        }
        ogeo.attributes.position.needsUpdate = true; ogeo.attributes.color.needsUpdate = true;
        // org links
        const orgA = smooth((t - 4.5) / 2) * (1 - smooth((t - 12.4) / 1.4));
        for (let l = 0; l < linkPairs.length; l++) {
          const [a, b] = linkPairs[l];
          for (let d = 0; d < 3; d++) { lpos[l * 6 + d] = S.pos[a * 3 + d]; lpos[l * 6 + 3 + d] = S.pos[b * 3 + d]; }
          const ka = a === 0 ? .9 : .45;
          lcol[l * 6] = .85 * orgA * ka; lcol[l * 6 + 1] = .12 * orgA * ka; lcol[l * 6 + 2] = .75 * orgA * ka;
          lcol[l * 6 + 3] = .85 * orgA * .3; lcol[l * 6 + 4] = .12 * orgA * .3; lcol[l * 6 + 5] = .75 * orgA * .3;
        }
        lgeo.attributes.position.needsUpdate = true; lgeo.attributes.color.needsUpdate = true;
        // membranes: inflate as members arrive, breathe, then dissolve
        const memOut = 1 - smooth((t - 33.2) / 1.4);
        for (let c = 0; c < CELLS; c++) {
          const g = smooth((t - cellB(c)) / 1.1) * memOut;
          mem.size[c] = (cellR[c] * 2 / .84) * (0.4 + .6 * out(g)) * (1 + .03 * Math.sin(t * 1.7 + c));
          mem.alpha[c] = g * .95;
        }
        mem.done();
        // arcs: grow one after another, a soft band with a bright core
        const arcIn = (s) => smooth((t - 28 - s * .16) / 1.1), arcOut = 1 - smooth((t - 32.8) / 1.2);
        for (let s = 0; s < ARCS; s++) {
          const grow = arcIn(s);
          for (let j = 0; j < AS; j++) {
            const [px, py, nx, ny] = arcPt[s * AS + j], u = j / (AS - 1), w = 7;
            const b = (s * AS + j) * 6, vis = (u <= grow ? 1 : 0) * arcOut * Math.pow(Math.sin(Math.PI * (.04 + .92 * u)), .5), pulse = .8 + .2 * Math.sin(u * 9 - t * 3 + s);
            apos[b] = px + nx * w; apos[b + 1] = py + ny * w; apos[b + 2] = 0; apos[b + 3] = px - nx * w; apos[b + 4] = py - ny * w; apos[b + 5] = 0;
            const br = .75 * vis * pulse;
            acol[b] = br; acol[b + 1] = .75 * br; acol[b + 2] = .28 * br; acol[b + 3] = br; acol[b + 4] = .75 * br; acol[b + 5] = .28 * br;
          }
        }
        ageo.attributes.position.needsUpdate = true; ageo.attributes.color.needsUpdate = true;
        // camera: starts close on the person, pulls back as the galaxy fills, then frontal at 1:1 for the charts
        const pull = ease(seg(t, .5, 12)), cz = lerp(lerp(1150, 2350, pull), 2015, smooth((t - 13.2) / 2.6));
        const drift = galW + seatW;
        camera.position.set(Math.sin(t * .13) * 90 * drift, Math.cos(t * .11) * 50 * drift, cz);
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      },
    };
    function cellB(c) { return cellBorn[c]; }
  },
  draw(g, t, H) {
    const { C, text, card, line, glow, icon, win, seg, ease, smooth, clamp } = H;
    const X = (x) => 960 + x, Y = (y) => 540 - y;

    // A: one person, many accounts, a galaxy (0 - 13.5)
    {
      const a = win(t, .2, 13.8);
      H.scrim(90, 120, 960, 180, a); H.scrim(100, 720, 420, 300, win(t, 6, 13.8)); H.scrim(1120, 720, 720, 230, win(t, 3.2, 13.8));
      text('One person.', 120, 200, { size: 64, weight: 800, face: 'd', alpha: win(t, .4, 13.8), rise: 20 });
      text('Six Claude accounts. Agents on every one.', 120, 260, { size: 34, weight: 600, color: C.mute, alpha: win(t, 1.6, 13.8) });
      H.odo('819', 1800, 860, { size: 150, weight: 800, face: 'd', align: 'right', alpha: win(t, 3.2, 13.8) }, seg(t, 3.2, 4.2));
      text("names across our team's public repositories", 1800, 920, { size: 30, weight: 600, align: 'right', alpha: win(t, 3.6, 13.8) });
      const legend = [['690 agents', C.tealhi], ['83 conductors', C.magenta], ['20 maestros', '#ffffff'], ['14 sub-agents', C.mint], ['7 outside models', C.lilac], ['5 panel members', C.amber]];
      legend.forEach(([s, c], i) => {
        const la = Math.min(a, win(t, 6 + i * .5, 13.8));
        g.save(); g.globalAlpha = la; g.fillStyle = c; g.beginPath(); g.arc(134, 790 + i * 38, 9, 0, 7); g.fill(); g.restore();
        text(s, 156, 799 + i * 38, { size: 26, weight: 600, alpha: la });
      });
    }
    // B: the census (13.5 - 24.5)
    {
      const T0 = 14.5, T1 = 24.2, a = win(t, T0, T1);
      if (a > 0) {
        text('The census, *5 December 2026*', 120, 170, { size: 56, weight: 800, face: 'd', acc: C.magenta, alpha: win(t, T0, T1), rise: 20 });
        text('An agent read every public repository it could reach, citing a file for every number.', 120, 228, { size: 28, weight: 500, color: C.mute, alpha: win(t, T0 + .4, T1) });
        // under each disc (x and radius match the WebGL census layout)
        const labs = [['690', 'agents', -580, 276, C.tealhi], ['83', 'conductors', -140, 109, C.magenta], ['20', 'maestros', 70, 54, '#fff'], ['14', 'sub-agents', 200, 45, C.mint], ['7', 'outside', 318, 32, C.lilac], ['5', 'panel', 425, 27, C.amber]];
        labs.forEach(([n, s, x, rad, c], i) => {
          const la = Math.min(a, win(t, T0 + 1.6 + i * .2, T1)), y = i >= 2 ? 650 : 540 + rad + (i ? 56 : 66);
          text(n, X(x), y, { size: i ? 40 : 72, weight: 800, face: 'd', color: c, align: 'center', alpha: la });
          text(s, X(x), y + (i ? 32 : 38), { size: 22, weight: 600, align: 'center', alpha: la });
        });
        const stats = [['124', 'public repositories read'], ['798', 'agent entries'], ['~390', 'seats'], ['~250', 'role types']];
        g.save(); g.globalAlpha = a * .6; g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(1440, 300, 2, 520); g.restore();
        stats.forEach(([n, s], i) => {
          const sa = Math.min(a, win(t, T0 + 3.4 + i * .5, T1)), x = 1480, y = 360 + i * 135;
          text(n, x, y, { size: 60, weight: 800, face: 'd', color: C.text, alpha: sa });
          text(s, x, y + 38, { size: 22, weight: 600, color: C.mute, alpha: sa });
        });
      }
    }
    // C: 58 cells (24.5 - 34.5)
    {
      const T0 = 25.5, T1 = 34.5, a = win(t, T0, T1);
      if (a > 0) {
        text('*58* agile cells', 120, 170, { size: 60, weight: 800, face: 'd', acc: C.amber, alpha: win(t, T0, T1), rise: 20 });
        text('A small team of people and agents, formed for a piece of work and ended after it.', 120, 228, { size: 28, weight: 500, color: C.mute, maxW: 1500, alpha: win(t, T0 + .4, T1) });
        const fa = win(t, T0 + 2.5, T1);
        text('median *7* members', 120, 950, { size: 34, weight: 700, acc: C.amber, alpha: fa });
        text('of cells naming more than one', 120, 988, { size: 24, weight: 500, color: C.mute, alpha: fa });
        text('film cells lasted *one or two days*', 560, 950, { size: 34, weight: 700, acc: C.amber, alpha: win(t, T0 + 3.2, T1) });
        text('*17* agents sit in more than one cell', 1150, 950, { size: 34, weight: 700, acc: C.amber, alpha: win(t, T0 + 3.9, T1) });
      }
    }
    // D: the long tail of role types (34.5 - 43.5)
    {
      const T0 = 35.5, T1 = 43.3, a = win(t, T0, T1);
      if (a > 0) {
        text('About *250* role types', 120, 170, { size: 60, weight: 800, face: 'd', acc: C.tealhi, alpha: win(t, T0, T1), rise: 20 });
        text('More roles, not fewer: focused agents, each with one job.', 120, 226, { size: 28, weight: 500, color: C.mute, alpha: win(t, T0 + .4, T1) });
        // chart geometry matches the WebGL layout: columns from screen x 120 to 1800, base at screen y 938
        const cw = 1680 / 251, colX = (c) => 120 + c * cw;
        const ba = win(t, T0 + 2.2, T1);
        line(colX(0) - 6, 954, 1806, 954, { color: 'rgba(255,255,255,.22)', lw: 2, alpha: a });
        // the top 10 bracket
        line(colX(0) - 4, 352, colX(9) + 4, 352, { color: C.magenta, lw: 3, alpha: ba, k: ease(seg(t, T0 + 2.2, T0 + 2.8)) });
        line(colX(9) + 4, 352, colX(9) + 40, 380, { color: C.magenta, lw: 2, alpha: ba });
        text('the top 10 hold *32%*', colX(9) + 52, 392, { size: 32, weight: 700, acc: C.magenta, alpha: ba });
        // the 155 singles bracket
        const sa = win(t, T0 + 3, T1);
        line(colX(97) - 3, 912, colX(251) + 3, 912, { color: C.magenta, lw: 3, alpha: sa, k: ease(seg(t, T0 + 3, T0 + 3.8)) });
        line(colX(97) - 3, 912, colX(97) - 3, 924, { color: C.magenta, lw: 3, alpha: sa });
        line(colX(251) + 3, 912, colX(251) + 3, 924, { color: C.magenta, lw: 3, alpha: sa });
        text('*155* role types (62%) are held by exactly one agent', colX(97), 890, { size: 32, weight: 700, acc: C.magenta, alpha: sa });
        text('Shape drawn from the census counts; one light per agent.', 120, 1000, { size: 22, face: 'm', weight: 500, color: C.mute, alpha: win(t, T0 + 3.5, T1) });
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
          text(s, 330, y + 84, { size: 24, weight: 500, color: C.mute, alpha: ra });
        });
        // one seat, eleven sessions
        const sa = win(t, T0 + 2.4, T1);
        const cx = 1380, cy = 450;
        g.save(); g.globalAlpha = sa * .75; const bg = g.createRadialGradient(cx, cy, 0, cx, cy, 260); bg.addColorStop(0, 'rgba(0,0,0,.85)'); bg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = bg; g.fillRect(cx - 260, cy - 260, 520, 520); g.restore();
        for (let s = 0; s < 11; s++) {
          const k = smooth(seg(t, T0 + 2.6 + s * .25, T0 + 3.0 + s * .25));
          g.save(); g.globalAlpha = sa * k; g.strokeStyle = s === 10 ? C.mint : 'rgba(255,255,255,.35)'; g.lineWidth = s === 10 ? 5 : 2;
          g.beginPath(); g.arc(cx, cy, 40 + s * 18, 0, 7); g.stroke(); g.restore();
        }
        text('one seat, *11* sessions', cx, cy + 290, { size: 34, weight: 800, face: 'd', align: 'center', acc: C.mint, alpha: sa });
        text('the decisions seat on our core account: 10 keys retired, never deleted', cx, cy + 330, { size: 26, weight: 500, color: C.mute, align: 'center', maxW: 640, alpha: sa });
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
        text('6 December, one account, one night: a new agent session stays offline until other agents have reviewed it and the maestro has signed.', 120, 228, { size: 28, weight: 500, color: C.mute, maxW: 1600, alpha: win(t, T0 + .4, T1) });
        // the new agent in the middle, four reviewers orbiting, each signing in turn
        const cx = 700, cy = 600;
        const rev = [['joiners and leavers', C.tealhi], ['behaviour policies', C.magenta], ['security', C.amber], ['budget', C.lilac]];
        rev.forEach(([n, c], i) => {
          const an = -Math.PI / 2 + i * Math.PI / 2 + (t - T0) * .15, x = cx + Math.cos(an) * 250, y = cy + Math.sin(an) * 190;
          const ra = Math.min(a, win(t, T0 + 1 + i * .2, T1)), signed = t > T0 + 1.8 + i * .9;
          line(cx, cy, x, y, { color: signed ? c : 'rgba(255,255,255,.15)', lw: signed ? 3 : 2, alpha: ra });
          g.save(); g.globalAlpha = ra; g.fillStyle = c; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); g.restore();
          if (signed) glow(x, y, 60, 'rgba(255,255,255,.5)', ra * (1 - seg(t, T0 + 1.8 + i * .9, T0 + 2.6 + i * .9)));
          text(n, x, Math.sin(an) < -.3 ? y - 34 : y + 50, { size: 26, weight: 600, align: 'center', alpha: ra });
          if (signed) icon('sign', x + 30, y - 26, 26, c, ra);
        });
        const lic = t > T0 + 5.6;
        const ag = win(t, T0 + .8, T1);
        g.save(); g.globalAlpha = ag; g.fillStyle = lic ? C.mint : '#3a3550'; g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.fill(); g.restore();
        if (lic) { glow(cx, cy, 160, 'rgba(95,240,196,.6)', ag * (1 - seg(t, T0 + 5.6, T0 + 7))); icon('key', cx, cy, 34, '#062', ag); }
        text(lic ? 'LICENSED · the maestro signed last' : 'offline: awaiting four reviews', cx, cy + 300, { size: 24, face: 'm', weight: 600, color: lic ? C.mint : C.mute, align: 'center', alpha: ag });
        // the numbers
        const na = win(t, T0 + 6.4, T1), k = ease(seg(t, T0 + 6.4, T0 + 8));
        H.scrim(1150, 380, 700, 230, na);
        H.odo('9', 1180, 520, { size: 140, weight: 800, face: 'd', color: C.mint, alpha: na }, k);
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
        text('And now, *licences to operate*.', 960, 520, { size: 64, weight: 800, face: 'd', align: 'center', acc: C.mint, alpha: win(t, 71.2, 78.4), rise: 20 });
        text('newsroom.sgit.ai · types, seats and sessions · the first licences to operate', 960, 700, { size: 26, face: 'm', weight: 500, color: C.tealhi, align: 'center', alpha: win(t, 72, 78.4) });
      }
    }
  },
});
