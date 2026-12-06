// Four modes, one vault: one WebGL set, four stations, deterministic seek(t).
// Everything on screen is a function of t alone: no clocks, no unseeded randomness.
(function () {
  'use strict';
  const F = window.FILM;
  const $ = (id) => document.getElementById(id);

  // ---------- small maths ----------
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const ease = (x) => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  // visible between a and b with fades of f seconds at each end
  const win = (t, a, b, f = .3) => Math.min(smooth((t - a) / f), smooth((b - t) / f));
  const pop = (t, a, f = .35) => { const k = clamp((t - a) / f); return k <= 0 ? 0 : 1 + Math.sin(k * Math.PI) * .18 * (1 - k) + (k < 1 ? (smooth(k) - 1) : 0); };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  // ---------- icons (shape, not colour alone) ----------
  const I = {
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M4 5h16v11H10l-4 4v-4H4z"/></svg>',
    work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3"/></svg>',
    codex: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/></svg>',
    dot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>',
    ring: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6"><circle cx="12" cy="12" r="7.5"/><path d="M12 4.5v3" /></svg>',
    env: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="1.5"/><path d="M2.5 6.5l9.5 7 9.5-7"/><path d="M12 15.2l2.3 1.3v2.6L12 20.4l-2.3-1.3v-2.6z" fill="currentColor" stroke="none"/></svg>',
    key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="7.5" cy="12" r="4.5"/><path d="M12 12h9.5M18 12v3.5M21 12v2.5"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"><path d="M3 7h18v3.2a1.8 1.8 0 0 0 0 3.6V17H3v-3.2a1.8 1.8 0 0 0 0-3.6z"/><path d="M14 7v10" stroke-dasharray="2 2"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z" stroke-width="2"/><path d="M9 9l6 6M15 9l-6 6"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" stroke-width="2"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>',
    q: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9" stroke-dasharray="3 2.4"/><path d="M9.5 9.5a2.6 2.6 0 1 1 3.6 2.4c-.8.4-1.1.9-1.1 1.8"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"><path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
    eyeoff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/><path d="M4 20L20 4"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="7" r="4"/><path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    tablet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><rect x="5" y="2.5" width="14" height="19" rx="2.2"/><circle cx="12" cy="18.3" r=".9" fill="currentColor"/></svg>',
  };
  document.querySelectorAll('#strip li').forEach((li) => { li.querySelector('.ic').innerHTML = I[li.dataset.st]; });

  // ---------- captions: split each narration cue into short chunks ----------
  const captions = [];
  for (const s of F.scenes) for (const [a, b, text] of s.vo) {
    const parts = text.match(/[^.!?]+[.!?]+/g) || [text];
    const chunks = []; let cur = '';
    for (const p of parts.map((x) => x.trim())) {
      if (cur && (cur + ' ' + p).length > 62) { chunks.push(cur); cur = p; } else cur = cur ? cur + ' ' + p : p;
    }
    if (cur) chunks.push(cur);
    const total = chunks.reduce((n, c) => n + c.length, 0);
    let t0 = a;
    for (const c of chunks) { const d = (b - a) * c.length / total; captions.push([t0, t0 + d, c]); t0 += d; }
  }
  const emph = (s) => s.replace(/(401|public key|vault key|access token|Token|private key|signed, encrypted QR|GitHub connector|not in the record yet)/gi, '<b>$1</b>');

  // ---------- renderer and scene ----------
  const canvas = $('gl');
  let renderer = null, webgl = true;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  } catch (e) { webgl = false; }
  const scene = new THREE.Scene();
  const BG = new THREE.Color('#070d1a');
  scene.background = BG;
  scene.fog = new THREE.Fog('#070d1a', 16, 34);
  const camera = new THREE.PerspectiveCamera(50, 9 / 16, .1, 100);
  if (renderer) { renderer.outputEncoding = THREE.sRGBEncoding; renderer.setClearColor(BG); }

  scene.add(new THREE.HemisphereLight('#bcd3ff', '#0a1222', .75));
  const key = new THREE.DirectionalLight('#ffffff', .9); key.position.set(-5, 12, 7); scene.add(key);
  const rim = new THREE.DirectionalLight('#7fd8ff', .35); rim.position.set(6, 6, -9); scene.add(rim);
  const vaultLight = new THREE.PointLight('#5ff0c4', 0, 7, 2); vaultLight.position.set(0, 1.8, 0); scene.add(vaultLight);

  const COL = { mint: new THREE.Color('#5ff0c4'), amber: new THREE.Color('#ffbf47'), coral: new THREE.Color('#ff6b7d'), lilac: new THREE.Color('#b9a6ff'), slate: new THREE.Color('#3a4a66'), pearl: new THREE.Color('#dfe7f2') };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .55, metalness: .1 }, o));

  // Floor: a palette shader (the Studio technique: time, resolution of focus and palette values as uniforms).
  const floorMat = new THREE.ShaderMaterial({
    uniforms: { uA: { value: new THREE.Color('#0c1730') }, uB: { value: new THREE.Color('#123a4a') }, uFocus: { value: new THREE.Vector3(0, 0, 0) }, uT: { value: 0 } },
    vertexShader: 'varying vec2 vP; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vP = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: [
      'uniform vec3 uA; uniform vec3 uB; uniform vec3 uFocus; uniform float uT; varying vec2 vP;',
      'float grid(vec2 p, float s){ vec2 g = abs(fract(p / s - .5) - .5) * s; float d = min(g.x, g.y); return 1.0 - smoothstep(.0, .025 * s, d); }',
      'void main(){',
      '  float r = length(vP);',
      '  vec3 c = mix(uB, uA, smoothstep(.0, 9.0, r));',
      '  float f = exp(-pow(length(vP - uFocus.xy), 2.0) / 5.0) * uFocus.z;',
      '  c += uB * f * .9;',
      '  float g = grid(vP, 1.0) * .10 + grid(vP, 4.0) * .10;',
      '  c += vec3(.55,.75,1.0) * g * (1.0 - smoothstep(6.0, 14.0, r));',
      '  float ring = smoothstep(.06,.0,abs(r - 7.2)) * .18;',
      '  c += vec3(.4,.9,.8) * ring * (.6 + .4 * sin(uT * .8));',
      '  c *= 1.0 - smoothstep(9.0, 18.0, r) * .85;',
      '  gl_FragColor = vec4(c, 1.0);',
      '}'].join('\n'),
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), floorMat);
  floor.rotation.x = -Math.PI / 2; scene.add(floor);

  // Soft contact shadow texture
  const shadowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
  })();
  const blob = (w, d) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = .012; return m; };
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,.9)'); r.addColorStop(.35, 'rgba(255,255,255,.25)'); r.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = r; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
  })();
  const glow = (color, s) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.scale.set(s, s, 1); return sp; };

  function roundRect(w, d, r) {
    const s = new THREE.Shape(); const x = -w / 2, y = -d / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r);
    s.quadraticCurveTo(x + w, y + d, x + w - r, y + d); s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
  }
  function slab(w, h, d, r, mat) {
    const g = new THREE.ExtrudeGeometry(roundRect(w, d, r), { depth: h, bevelEnabled: true, bevelThickness: Math.min(.02, h / 4), bevelSize: Math.min(.02, r / 2), bevelSegments: 2, curveSegments: 6 });
    g.rotateX(-Math.PI / 2); g.translate(0, 0, 0); const m = new THREE.Mesh(g, mat); return m;
  }

  // ---------- the set: four stations around a server plinth ----------
  const ST = {
    chat: { pos: V(0, 0, -4.5), name: 'ChatGPT chat', sub: 'Agent 04', icon: 'chat' },
    work: { pos: V(-3.05, 0, 0), name: 'Work Agent', sub: '', icon: 'work' },
    dot: { pos: V(3.05, 0, 0), name: 'Dot', sub: '', icon: 'dot' },
    codex: { pos: V(0, 0, 4.5), name: 'Codex Agent', sub: '', icon: 'codex' },
  };
  const IPAD = V(3.0, 1.12, 4.35);
  const HOME = V(2.05, 0, 3.15);

  function screenTex(name, icon) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 320; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, '#13233f'); gr.addColorStop(1, '#0a1428'); g.fillStyle = gr; g.fillRect(0, 0, 512, 320);
    g.strokeStyle = 'rgba(95,240,196,.35)'; g.lineWidth = 6; g.strokeRect(10, 10, 492, 300);
    g.fillStyle = 'rgba(190,210,235,.18)'; for (let i = 0; i < 6; i++) g.fillRect(40, 150 + i * 24, 120 + ((i * 97) % 260), 10);
    g.fillStyle = '#eef3fb'; g.font = '700 54px Inter, sans-serif'; g.fillText(name, 40, 105);
    return new THREE.CanvasTexture(c);
  }

  const stations = {};
  for (const [id, s] of Object.entries(ST)) {
    const grp = new THREE.Group(); grp.position.copy(s.pos);
    const inward = V(-s.pos.x, 0, -s.pos.z).normalize();
    grp.rotation.y = Math.atan2(inward.x, inward.z);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.36, .08, 48), std('#111c33', { roughness: .8 }));
    base.position.y = .04; grp.add(base);
    // rim: solid for the three vault modes, dashed for chat (route to confirm)
    const rimMat = new THREE.MeshBasicMaterial({ color: COL.slate.clone() });
    if (id === 'chat') {
      for (let i = 0; i < 18; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.33, .03, 6, 8, Math.PI * 2 / 36), rimMat); r.rotation.x = -Math.PI / 2; r.rotation.z = i * Math.PI * 2 / 18; r.position.y = .09; grp.add(r); }
    } else { const r = new THREE.Mesh(new THREE.TorusGeometry(1.33, .03, 6, 64), rimMat); r.rotation.x = -Math.PI / 2; r.position.y = .09; grp.add(r); }
    const desk = slab(1.5, .07, .72, .1, std('#24324d', { roughness: .5 })); desk.position.set(0, .74, .12); grp.add(desk);
    for (const x of [-.62, .62]) { const leg = new THREE.Mesh(new THREE.BoxGeometry(.06, .72, .5), std('#1a2540')); leg.position.set(x, .38, .12); grp.add(leg); }
    const mon = new THREE.Mesh(new THREE.BoxGeometry(1.06, .64, .05), std('#0e1528'));
    mon.position.set(0, 1.18, .4); grp.add(mon);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(.98, .58), new THREE.MeshBasicMaterial({ map: screenTex(s.name, s.icon) }));
    scr.position.set(0, 1.18, .374); scr.rotation.y = Math.PI; grp.add(scr);
    // avatar shape on the outer side of the desk
    const avMat = std(COL.pearl.clone(), { emissive: new THREE.Color('#000000'), roughness: .35, metalness: .2 });
    let av;
    if (id === 'chat') { av = new THREE.Group(); const b = slab(.62, .16, .42, .12, avMat); b.rotation.x = Math.PI / 2; b.position.y = .21; av.add(b); const tail = new THREE.Mesh(new THREE.ConeGeometry(.09, .2, 3), avMat); tail.position.set(-.16, -.05, .08); tail.rotation.z = .5; av.add(tail); }
    else if (id === 'work') { av = new THREE.Mesh(new THREE.BoxGeometry(.46, .34, .2), avMat); const h = new THREE.Mesh(new THREE.TorusGeometry(.09, .025, 6, 16, Math.PI), avMat); h.position.y = .17; av.add(h); }
    else if (id === 'codex') { av = new THREE.Mesh(new THREE.OctahedronGeometry(.3), avMat); }
    else { av = new THREE.Mesh(new THREE.SphereGeometry(.24, 32, 16), avMat); const ring = new THREE.Mesh(new THREE.TorusGeometry(.36, .02, 6, 48), avMat); ring.rotation.x = Math.PI / 2.4; av.add(ring); }
    av.position.set(0, 1.45, -.45); grp.add(av);
    const avGlow = glow(COL.mint, 1.4); avGlow.position.copy(av.position); avGlow.material.opacity = 0; grp.add(avGlow);
    grp.add(blob(2.2, 1.6));
    const clone = new THREE.Mesh(new THREE.BoxGeometry(.18, .18, .18), std('#9fb3d1', { emissive: COL.mint.clone().multiplyScalar(.0) }));
    clone.position.set(.5, .88, .0); clone.visible = false; grp.add(clone);
    scene.add(grp);
    stations[id] = { grp, rimMat, av, avMat, avGlow, clone, inward, deskTop: s.pos.clone().add(inward.clone().multiplyScalar(-.12)).setY(1.0) };
  }

  // centre: SG/Send server plinth, gate arch, vault body
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(.95, 1.05, .3, 48), std('#18233c', { roughness: .6 })); plinth.position.y = .15; scene.add(plinth);
  const gateRingMat = new THREE.MeshBasicMaterial({ color: COL.slate.clone() });
  const gateRing = new THREE.Mesh(new THREE.TorusGeometry(1.55, .035, 6, 72), gateRingMat); gateRing.rotation.x = -Math.PI / 2; gateRing.position.y = .05; scene.add(gateRing);
  const archMat = new THREE.MeshStandardMaterial({ color: '#3a4a66', emissive: new THREE.Color('#000000'), roughness: .4 });
  const arch = new THREE.Mesh(new THREE.TorusGeometry(.78, .07, 10, 40, Math.PI), archMat); arch.position.set(0, 0, 1.55); scene.add(arch);
  const vault = new THREE.Group(); vault.position.y = .3; scene.add(vault);
  const vaultBody = slab(1.05, 1.0, 1.05, .14, std('#2a3958', { metalness: .55, roughness: .3, emissive: new THREE.Color('#06261d') }));
  vault.add(vaultBody);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.1, 1.05, 1.1)), new THREE.LineBasicMaterial({ color: COL.mint, transparent: true, opacity: .9 }));
  edges.position.y = .52; vault.add(edges);
  const dial = new THREE.Mesh(new THREE.TorusGeometry(.2, .045, 10, 32), std('#5ff0c4', { emissive: COL.mint.clone().multiplyScalar(.6) }));
  dial.position.set(0, .52, .56); vault.add(dial);
  for (const z of [-1, 1]) for (const x of [-1, 1]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .06, 12), std('#5ff0c4')); b.rotation.x = Math.PI / 2; b.position.set(x * .38, .52 + z * .3, .56); vault.add(b); }
  const vaultGlow = glow(COL.mint, 4.2); vaultGlow.position.y = 1.0; scene.add(vaultGlow);
  scene.add(blob(3.2, 3.2));

  // iPad on a lectern next to Dinis's spot
  const lectern = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .9, 12), std('#24324d')); lectern.position.set(IPAD.x, .45, IPAD.z - .08); scene.add(lectern);
  const ipad = new THREE.Group(); ipad.position.copy(IPAD); ipad.rotation.x = -.18; scene.add(ipad);
  const ipadBody = slab(.86, .05, 1.18, .07, std('#0b0f18', { roughness: .3, metalness: .5 })); ipadBody.rotation.x = Math.PI / 2; ipadBody.position.z = -.03; ipad.add(ipadBody);
  const ipadCanvas = document.createElement('canvas'); ipadCanvas.width = 720; ipadCanvas.height = 1000;
  const ipadTex = new THREE.CanvasTexture(ipadCanvas); ipadTex.encoding = THREE.sRGBEncoding; ipadTex.anisotropy = 4;
  const ipadScreen = new THREE.Mesh(new THREE.PlaneGeometry(.78, 1.083), new THREE.MeshBasicMaterial({ map: ipadTex, toneMapped: false }));
  ipadScreen.position.z = .075; ipad.add(ipadScreen);
  { const b = blob(1.2, .9); b.position.set(IPAD.x, .012, IPAD.z); scene.add(b); }

  // Dinis: a simple pawn, the human courier
  const dinis = new THREE.Group();
  const pawnMat = std('#f3ead8', { roughness: .45 });
  const pBody = new THREE.Mesh(new THREE.CylinderGeometry(.16, .3, .9, 24), pawnMat); pBody.position.y = .45; dinis.add(pBody);
  const pHead = new THREE.Mesh(new THREE.SphereGeometry(.19, 24, 16), pawnMat); pHead.position.y = 1.08; dinis.add(pHead);
  dinis.add(blob(.9, .9)); scene.add(dinis);

  // movable items
  function pubCard() {
    const g = new THREE.Group(); const m = std(COL.mint, { emissive: COL.mint.clone().multiplyScalar(.35), roughness: .4 });
    const c = slab(.62, .05, .42, .06, m); g.add(c);
    const r = new THREE.Mesh(new THREE.TorusGeometry(.11, .028, 8, 32), std('#04241b')); r.rotation.x = -Math.PI / 2; r.position.y = .08; g.add(r);
    const gl = glow(COL.mint, 1.1); gl.position.y = .1; g.add(gl); g.userData.glow = gl;
    g.visible = false; scene.add(g); return g;
  }
  function envelope() {
    const g = new THREE.Group(); const m = std(COL.amber, { emissive: COL.amber.clone().multiplyScalar(.28), roughness: .5 });
    const c = new THREE.Mesh(new THREE.BoxGeometry(.66, .07, .44), m); g.add(c);
    const flapG = new THREE.BufferGeometry(); flapG.setAttribute('position', new THREE.Float32BufferAttribute([-.33, 0, 0, .33, 0, 0, 0, 0, .26], 3)); flapG.computeVertexNormals();
    const flapPivot = new THREE.Group(); flapPivot.position.set(0, .037, -.22); g.add(flapPivot);
    const flap = new THREE.Mesh(flapG, new THREE.MeshStandardMaterial({ color: '#e9a52c', side: THREE.DoubleSide, roughness: .5 })); flapPivot.add(flap);
    const seal = new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, .03, 6), std('#7a2e10', { roughness: .6 })); seal.position.set(0, .05, .03); g.add(seal);
    const gl = glow(COL.amber, 1.1); gl.position.y = .1; g.add(gl);
    g.userData = { flapPivot, seal, glow: gl }; g.visible = false; scene.add(g); return g;
  }
  function fileCard(color) {
    const g = new THREE.Group(); const m = std(color, { emissive: new THREE.Color(color).multiplyScalar(.15), roughness: .5 });
    g.add(slab(.36, .03, .46, .04, m)); for (let i = 0; i < 3; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(.22, .012, .03), std('#5a6a86')); l.position.set(0, .045, -.1 + i * .09); g.add(l); }
    g.visible = false; scene.add(g); return g;
  }
  const pubW = pubCard(), pubD = pubCard(), envW = envelope(), envD = envelope(), upd1 = envelope(), upd2 = envelope();
  const bundle = (() => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.BoxGeometry(.5, .32, .38), std('#c9d3e3', { roughness: .6 }))); const band = new THREE.Mesh(new THREE.BoxGeometry(.52, .06, .4), std('#7d8aa3')); g.add(band); g.visible = false; scene.add(g); return g; })();
  const packet = (() => { const g = new THREE.Mesh(new THREE.BoxGeometry(.2, .2, .2), std('#dfe7f2', { emissive: new THREE.Color('#223') })); g.visible = false; scene.add(g); return g; })();
  const packetGlow = glow(COL.pearl, .9); scene.add(packetGlow);
  const ghost = (() => { const g = new THREE.Mesh(new THREE.BoxGeometry(.32, .32, .32), new THREE.MeshStandardMaterial({ color: COL.mint, transparent: true, opacity: .55, emissive: COL.mint.clone().multiplyScalar(.4) })); g.visible = false; scene.add(g); return g; })();
  const protos = [0, 1, 2, 3].map(() => fileCard('#c9d6ea'));
  const files = [fileCard('#dfe7f2'), fileCard('#dfe7f2'), fileCard('#dfe7f2')];
  const pulled = [fileCard('#cfeee3'), fileCard('#cfeee3'), fileCard('#cfeee3')];
  // GitHub connector node next to chat
  const GH = V(-2.1, 0, -5.3);
  const ghNode = (() => { const g = new THREE.Group(); const b = slab(.9, .5, .6, .1, std('#2b3550', { roughness: .5 })); g.add(b); const t = new THREE.Mesh(new THREE.TorusGeometry(.16, .045, 8, 24), std('#dfe7f2')); t.rotation.x = -Math.PI / 2; t.position.y = .56; g.add(t); g.position.copy(GH); g.add(blob(1.3, 1)); g.visible = false; scene.add(g); return g; })();

  // dashed and solid floor links (boxes, so they read at any pixel size)
  function linkLine(a, b, dashed, color) {
    const g = new THREE.Group(); const d = b.clone().sub(a); const len = d.length(); const n = dashed ? Math.floor(len / .32) : 1;
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1 });
    for (let i = 0; i < n; i++) {
      const l = dashed ? .18 : len; const m = new THREE.Mesh(new THREE.BoxGeometry(.07, .02, l), mat);
      const k = dashed ? (i + .5) / n : .5; m.position.copy(a.clone().add(d.clone().multiplyScalar(k))); m.position.y = .06;
      m.rotation.y = Math.atan2(d.x, d.z); g.add(m);
    }
    g.userData.mat = mat; g.visible = false; scene.add(g); return g;
  }
  const chatToVault = linkLine(V(0, 0, -3.15), V(0, 0, -1.7), true, '#b7c3d6');
  const chatToGh = linkLine(V(-1.05, 0, -4.85), V(-1.65, 0, -5.15), false, '#dfe7f2');

  // handoff lanes with chevrons that move in the direction of travel
  function chevronTex(color) {
    const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d');
    g.strokeStyle = color; g.lineWidth = 12; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(12, 84); g.lineTo(32, 44); g.lineTo(52, 84); g.stroke();
    const t = new THREE.CanvasTexture(c); t.wrapT = THREE.RepeatWrapping; t.wrapS = THREE.ClampToEdgeWrapping; return t;
  }
  const lanes = {};
  function lane(name, from, to, color) {
    const d = to.clone().sub(from); const len = d.length();
    const tex = chevronTex(color); tex.repeat.set(1, len / .32);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(.26, len), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0 }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = -Math.atan2(d.x, d.z) + Math.PI;
    m.position.copy(from.clone().add(d.multiplyScalar(.5))); m.position.y = .03;
    // flip texture so chevrons point from -> to
    m.rotation.z = Math.atan2(-(to.x - from.x), -(to.z - from.z)) * -1; // set below precisely
    const ang = Math.atan2(to.x - from.x, to.z - from.z); m.rotation.set(-Math.PI / 2, 0, ang + Math.PI);
    scene.add(m); lanes[name] = { m, tex, from, to, len }; return lanes[name];
  }
  function laneEnds(a, b, side) {
    const d = b.clone().sub(a).setY(0).normalize(); const n = V(d.z, 0, -d.x).multiplyScalar(side * .34);
    return [a.clone().add(d.clone().multiplyScalar(1.55)).add(n), b.clone().sub(d.clone().multiplyScalar(1.55)).add(n)];
  }
  const LW = laneEnds(ST.work.pos, ST.codex.pos, 1), LWa = laneEnds(ST.codex.pos, ST.work.pos, 1);
  const LD = laneEnds(ST.dot.pos, ST.codex.pos, -1), LDa = laneEnds(ST.codex.pos, ST.dot.pos, -1);
  lane('wMint', LW[0], LW[1], '#5ff0c4'); lane('wAmber', LWa[0], LWa[1], '#ffbf47');
  lane('dMint', LD[0], LD[1], '#5ff0c4'); lane('dAmber', LDa[0], LDa[1], '#ffbf47');

  // ---------- Dinis's route (time, x, z): holds where a key repeats ----------
  const NORTH = V(0, 0, -2.35);
  const R = [
    [0, HOME], [24.9, HOME], [27.1, LW[0]], [28.2, LW[0]], [30.8, LW[1]], [33.0, LW[1]], [33.3, LWa[0]], [35.8, LWa[1]],
    [39.4, LWa[1]], [39.9, NORTH], [40.4, LD[0]], [40.6, LD[0]], [41.9, LD[1]], [42.4, LD[1]], [42.6, LDa[0]], [43.9, LDa[1]],
    [44.1, LDa[1]], [44.9, LDa[0]], [45.0, LWa[0]], [45.9, LWa[1]], [46.4, NORTH], [47.0, LDa[1]], [47.6, LDa[1]], [50.5, HOME], [999, HOME],
  ];
  function dinisAt(t) {
    for (let i = 0; i < R.length - 1; i++) {
      const [t0, p0] = R[i], [t1, p1] = R[i + 1];
      if (t >= t0 && t <= t1) { const k = t1 > t0 ? ease((t - t0) / (t1 - t0)) : 1; const moving = !p0.equals(p1); return { p: p0.clone().lerp(p1, k), moving: moving && k > 0 && k < 1, dir: p1.clone().sub(p0) }; }
    }
    return { p: HOME.clone(), moving: false, dir: V(0, 0, 1) };
  }
  const carry = (t) => dinisAt(t).p.add(V(0, 1.55, 0));
  const arc = (a, b, k, h) => a.clone().lerp(b, k).add(V(0, Math.sin(Math.PI * k) * h, 0));

  // ---------- camera poses ----------
  const P = {
    ipadHook: { pos: V(3.0, 1.28, 7.7), look: V(3.0, 1.05, 4.35), fov: 40 },
    overhead: { pos: V(0, 22.5, 4.0), look: V(0, 0, .25), fov: 44 },
    chat: { pos: V(2.9, 4.4, -.4), look: V(-.4, .7, -4.6), fov: 46 },
    codex: { pos: V(3.4, 3.5, 8.6), look: V(-.2, .5, 1.9), fov: 46 },
    recap: { pos: V(0, 10, 11), look: V(0, 0, 0), fov: 50 },
    pull: { pos: V(0, 12.6, 10.2), look: V(0, .2, .2), fov: 50 },
    ipadMid: { pos: V(2.35, 1.45, 7.55), look: V(3.0, 1.05, 4.35), fov: 40 },
    chatNow: { pos: V(2.6, 5.2, -.2), look: V(-.7, .5, -4.2), fov: 50 },
    ipadEnd: { pos: V(3.0, 1.28, 7.6), look: V(3.0, 1.06, 4.35), fov: 40 },
  };
  const CAM = [
    [0, 'ipadHook'], [3.4, 'ipadHook'], [6.0, 'overhead'], [6.6, 'overhead'], [8.2, 'chat'], [10.0, 'chat'], [12.0, 'overhead'], [12.6, 'overhead'],
    [14.0, 'codex'], [24.6, 'codex'], [26.6, 'overhead'], [47.2, 'overhead'], [48.6, 'recap'], [53.4, 'recap'], [54.6, 'pull'],
    [62.0, 'pull'], [62.0, 'ipadMid'], [70.0, 'ipadMid'], [70.0, 'chatNow'], [76.5, 'chatNow'], [76.5, 'ipadEnd'], [999, 'ipadEnd'],
  ];
  function camAt(t) {
    let a = CAM[0], b = CAM[0];
    for (let i = 0; i < CAM.length - 1; i++) if (t >= CAM[i][0] && t <= CAM[i + 1][0]) { a = CAM[i]; b = CAM[i + 1]; break; }
    const k = a[1] === b[1] ? 0 : (b[0] - a[0] <= 0 ? 1 : ease((t - a[0]) / (b[0] - a[0])));
    const A = P[a[1]], B = P[b[1]];
    const pos = A.pos.clone().lerp(B.pos, k), look = A.look.clone().lerp(B.look, k);
    // gentle seeded drift so held shots breathe
    pos.x += Math.sin(t * .37) * .06; pos.y += Math.sin(t * .29 + 1.3) * .05;
    // the end shot pushes in slowly
    if (t > 76.5) pos.lerp(look, seg(t, 76.5, 85) * .14);
    if (t < 3.4) pos.add(pos.clone().sub(look).multiplyScalar(.22 * (1 - ease(seg(t, 0, 3.4)))));
    return { pos, look, fov: lerp(A.fov, B.fov, k) };
  }

  // ---------- iPad screen ----------
  function drawTrailer(g, x, y, w, h, t) {
    const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#1b1446'); gr.addColorStop(.6, '#3a1d5c'); gr.addColorStop(1, '#f08a4b'); g.fillStyle = gr; g.fillRect(x, y, w, h);
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
    g.fillStyle = 'rgba(255,240,210,.9)'; g.beginPath(); g.arc(x + w * .72, y + h * .22, w * .09, 0, 7); g.fill();
    const sx = x + w * (.3 + .25 * Math.sin(t * .9)); const sg = g.createRadialGradient(sx, y + h * .78, 5, sx, y + h * .78, w * .4); sg.addColorStop(0, 'rgba(255,220,150,.55)'); sg.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = sg; g.fillRect(x, y, w, h);
    g.fillStyle = '#120c2a'; const bs = [[.02, .62, .2], [.2, .5, .16], [.34, .58, .2], [.52, .44, .14], [.64, .55, .2], [.82, .5, .18]];
    for (const [bx, by, bw] of bs) { g.beginPath(); g.roundRect ? g.roundRect(x + w * bx, y + h * by, w * bw, h, 8) : g.rect(x + w * bx, y + h * by, w * bw, h); g.fill(); }
    g.fillStyle = 'rgba(255,214,120,.85)'; for (let i = 0; i < 14; i++) { const wx = x + w * (.06 + (i * .137) % .88), wy = y + h * (.66 + ((i * .31) % .25)); g.fillRect(wx, wy, w * .025, h * .02); }
    g.fillStyle = '#fff4e0'; g.textAlign = 'center'; g.font = `italic 800 ${Math.round(w * .11)}px Georgia, "DejaVu Serif", serif`; g.fillText('Tonight,', x + w / 2, y + h * .42); g.fillText('we laugh.', x + w / 2, y + h * .42 + w * .12);
    g.font = `700 ${Math.round(w * .036)}px Inter, sans-serif`; g.fillStyle = 'rgba(255,244,224,.8)'; g.fillText('PLACEHOLDER FRAME', x + w / 2, y + h * .93);
    g.restore();
  }
  function drawIpad(t, mode, k) {
    const g = ipadCanvas.getContext('2d'); const W = 720, H = 1000;
    g.fillStyle = '#0d1424'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#152038'; g.fillRect(0, 0, W, 92);
    g.fillStyle = '#eef3fb'; g.font = '800 34px Inter, sans-serif'; g.textAlign = 'left'; g.fillText('Vault Notebook', 32, 58);
    g.fillStyle = '#5ff0c4'; g.font = '700 22px Inter, sans-serif'; g.textAlign = 'right'; g.fillText('read-only', W - 32, 56);
    const tabs = ['Watch', 'Agent notes', 'History']; const active = mode === 'history' ? 2 : 0;
    g.textAlign = 'left'; g.font = '700 25px Inter, sans-serif';
    let tx = 32; tabs.forEach((s, i) => { const w = g.measureText(s).width + 36; g.fillStyle = i === active ? '#5ff0c4' : 'rgba(190,210,235,.12)'; g.beginPath(); (g.roundRect ? g.roundRect(tx, 114, w, 48, 24) : g.rect(tx, 114, w, 48)); g.fill(); g.fillStyle = i === active ? '#04241b' : '#b7c3d6'; g.fillText(s, tx + 18, 147); tx += w + 12; });
    if (mode === 'history') {
      const rows = [['e2cc07f', 'Merge: rebuilt trailer + sizing fix', 'Codex', '#5ff0c4'], ['7305065', 'UK comedy trailer project', 'Work', '#ffbf47'], ['7b6cda7', "Dot's introduction", 'Dot', '#b9a6ff'], ['5ee011e', 'Code Agent workspace', 'Work', '#ffbf47'], ['bd73f6f', 'Signed Codex identity note', 'Codex', '#5ff0c4'], ['e256383', 'Vault contents initialised', 'Codex', '#5ff0c4']];
      g.strokeStyle = 'rgba(190,210,235,.3)'; g.lineWidth = 4; g.beginPath(); g.moveTo(60, 230); g.lineTo(60, 230 + 5 * 118); g.stroke();
      rows.forEach(([id, msg, who, c], i) => {
        const y = 230 + i * 118; const a = clamp((k * 7) - i); g.globalAlpha = a;
        g.fillStyle = c; g.beginPath(); g.arc(60, y, 14, 0, 7); g.fill();
        g.fillStyle = '#eef3fb'; g.font = '700 28px Inter, sans-serif'; g.fillText(msg, 96, y - 2);
        g.fillStyle = '#b7c3d6'; g.font = '600 23px "DejaVu Sans Mono", monospace'; g.fillText(id, 96, y + 34);
        g.font = '800 22px Inter, sans-serif'; const tw = g.measureText(who).width + 26; g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); (g.roundRect ? g.roundRect(W - 40 - tw, y - 26, tw, 40, 20) : g.rect(W - 40 - tw, y - 26, tw, 40)); g.stroke(); g.fillStyle = c; g.fillText(who, W - 27 - tw, y + 2);
        g.globalAlpha = 1;
      });
      return;
    }
    // player
    const fit = mode === 'clipped' ? 0 : (mode === 'fixing' ? ease(k) : 1);
    const pw = lerp(700, 380, fit), ph = pw * 16 / 9; const px = (W - pw) / 2, py = lerp(196, 188, fit);
    g.save(); g.beginPath(); g.rect(0, 180, W, H - 180); g.clip();
    drawTrailer(g, px, py, pw, ph, t);
    g.restore();
    if (mode === 'clipped' || (mode === 'fixing' && k < .5)) { g.setLineDash([18, 12]); g.strokeStyle = '#ff6b7d'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, H - 6); g.lineTo(W, H - 6); g.stroke(); g.setLineDash([]); }
    if (mode !== 'clipped' && fit > .99) { g.strokeStyle = '#5ff0c4'; g.lineWidth = 6; g.strokeRect(px - 10, py - 10, pw + 20, ph + 92); }
    const ty = py + ph + 28;
    if (ty < H - 40) {
      const prog = ((t * .06) % 1);
      g.fillStyle = 'rgba(190,210,235,.25)'; g.fillRect(px, ty, pw, 8); g.fillStyle = '#5ff0c4'; g.fillRect(px, ty, pw * prog, 8);
      g.fillStyle = '#eef3fb'; g.beginPath(); g.moveTo(px, ty + 28); g.lineTo(px + 26, ty + 42); g.lineTo(px, ty + 56); g.fill();
      g.font = '700 22px Inter, sans-serif'; g.fillStyle = '#b7c3d6'; g.textAlign = 'right'; g.fillText('0:' + String(Math.floor(prog * 64)).padStart(2, '0') + ' / 1:04', px + pw, ty + 50); g.textAlign = 'left';
    }
  }

  // ---------- overlay labels ----------
  const labelsEl = $('labels'); const labs = {};
  function L(id, html, cls) { const d = document.createElement('div'); d.className = 'lab ' + (cls || ''); d.innerHTML = html; labelsEl.appendChild(d); labs[id] = { d, on: false }; return d; }
  const ic = (n) => `<span class="ic">${I[n]}</span>`;
  for (const [id, s] of Object.entries(ST)) L('st-' + id, ic(s.icon) + `<span>${s.name}${s.sub ? ' · ' + s.sub : ''}</span>`, 'station' + (id === 'chat' ? ' dashed' : ''));
  L('dinis', ic('person') + 'Dinis', 'person');
  L('server', ic('box') + '<span>SG/Send server<small>needs an access token</small></span>');
  L('protos', ic('file') + '<span>4 prototypes</span>');
  L('nosgit', ic('x') + '<span>SGit install<small>not established here</small></span>', 'coral');
  L('bundle', ic('box') + '<span>Handover bundle<small>no credentials inside</small></span>');
  L('clone', ic('box') + '<span>New vault<small>local clone</small></span>');
  L('push1', ic('box') + 'Push', '');
  L('vaultok', ic('ok') + '<span>Shared vault<small>on the server</small></span>', 'mint');
  L('fresh', ic('ok') + '<span>Fresh clone<small>reads the files</small></span>', 'mint');
  L('pubW', ic('ring') + "<span>Work's public key<small>travels to Codex</small></span>", 'mint');
  L('envW', ic('env') + '<span>Sealed for Work<small>signed + encrypted QR</small></span>', 'amber');
  L('openW', ic('ok') + "<span>Opened<small>with Work's private key</small></span>", 'solid-mint');
  L('pubD', ic('ring') + "<span>Dot's public key</span>", 'mint');
  L('envD', ic('env') + '<span>Sealed for Dot</span>', 'amber');
  L('openD', ic('ok') + "<span>Opened<small>with Dot's private key</small></span>", 'solid-mint');
  L('upd', ic('env') + '<span>Token update<small>one envelope per session</small></span>', 'amber');
  L('inside', '<span>Inside: vault key + access token<small>contents never shown</small></span>', 'amber dashed');
  L('f1', ic('file') + '<span>Work Agent workspace<small>5ee011e</small></span>');
  L('f2', ic('file') + '<span>UK comedy trailer<small>7305065</small></span>');
  L('f3', ic('file') + '<span>Dot introduction<small>7b6cda7</small></span>');
  L('pulled', ic('ok') + '<span>Codex pulls both<small>work it never wrote</small></span>', 'mint');
  L('gh', ic('link') + '<span>GitHub connector<small>how chat works now</small></span>');
  L('route', ic('q') + '<span>Route into the vault<small>not in the record yet</small></span>', 'dashed');
  L('ipad', ic('tablet') + '<span>iPad · Vault Notebook</span>');

  const tmpV = new THREE.Vector3();
  function place(id, world, alpha, dy = 0, dx = 0) {
    const lab = labs[id]; if (!lab) return;
    if (alpha <= .01 || !world) { if (lab.on) { lab.d.style.opacity = 0; lab.on = false; } return; }
    tmpV.copy(world).project(camera);
    if (tmpV.z > 1) { lab.d.style.opacity = 0; lab.on = false; return; }
    const W = stage.clientWidth, H = stage.clientHeight;
    let x = (tmpV.x + 1) / 2 * W + dx, y = (1 - tmpV.y) / 2 * H + dy;
    // keep labels inside the safe area: under the header, above the caption
    const w = lab.d.offsetWidth, h = lab.d.offsetHeight, rem = W / 27;
    const top = 7.6 * rem + h, bot = H - 7.6 * rem;
    if (y < top - 1.5 * rem || y > bot + 1.5 * rem || x < -w * .2 || x > W + w * .2) { lab.d.style.opacity = 0; lab.on = false; return; }
    x = clamp(x, w / 2 + .8 * rem, W - w / 2 - .8 * rem);
    y = clamp(y, top, bot);
    lab.d.style.transform = `translate(${(x - w / 2).toFixed(1)}px, ${(y - h).toFixed(1)}px) scale(${lerp(.86, 1, alpha).toFixed(3)})`;
    lab.d.style.opacity = alpha.toFixed(3); lab.on = true;
  }
  const stage = $('stage');

  // ---------- panels ----------
  const panels = $('panels');
  panels.innerHTML = `
    <div class="pan modes" id="pModes">
      <div class="lab lilac" id="m4" style="left:50%;top:76.5%;transform:translateX(-50%)">${ic('eyeoff')}<span>No secret on screen<small>keys and tokens are labels only</small></span></div>
    </div>
    <div class="lab lilac" id="illusFix" style="left:1.2rem;top:13.4rem;transform:none">${ic('eyeoff')}<span>Illustrated handoff<small>no real QR code</small></span></div>
    <div class="pan stamp coral" id="p401"><svg viewBox="0 0 100 100"><path d="M30 4h40l26 26v40L70 96H30L4 70V30z" fill="rgba(40,8,14,.92)" stroke="#ff6b7d" stroke-width="4"/></svg><div><div class="big">401</div><div class="sm">Push rejected</div></div></div>
    <div class="pan stamp mint" id="pOK"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="rgba(4,36,27,.92)" stroke="#5ff0c4" stroke-width="4"/></svg><div><div class="big" style="font-size:2.6rem">${'Push'}</div><div class="sm">accepted</div></div></div>
    <div class="pan gates" id="pGates">
      <div class="card key"><div class="ic" style="color:var(--lilac)">${I.key}</div><h3>Vault key</h3><p>Opens the files</p><span class="st" style="color:var(--mint)">${I.ok}Held by Codex</span></div>
      <div class="card tok"><div class="ic" style="color:var(--amber)">${I.ticket}</div><h3>Access token</h3><p>Lets a push in</p><span class="st" id="tokSt" style="color:var(--coral)">${I.x}Rejected</span></div>
    </div>
    <div class="pan recap" id="pRecap">
      <div class="card pk"><div class="ic" style="color:var(--mint)">${I.ring}</div><div><h3>Recipient public key</h3><p>Who can open the envelope</p></div></div>
      <div class="card vk"><div class="ic" style="color:var(--lilac)">${I.key}</div><div><h3>Vault key</h3><p>Opens the vault's files</p></div></div>
      <div class="card tk"><div class="ic" style="color:var(--amber)">${I.ticket}</div><div><h3>SG/Send access token</h3><p>Lets the server accept a push</p></div></div>
    </div>
    <div class="pan merge" id="pMerge">
      <div class="lab coral" id="mg0">${ic('x')}<span>Before<small>player clipped</small></span></div>
      <div class="lab amber" id="mg1">${ic('file')}<span>Work's rebuilt trailer</span></div>
      <div class="lab mint" id="mg2">${ic('codex')}<span>Codex sizing fix</span></div>
      <div class="lab solid-mint" id="mg3">${ic('ok')}<span>Merge e2cc07f<small>both changes kept</small></span></div>
    </div>`;
  const pan = (id) => $(id);
  const setO = (el, a, extra = '') => { el.style.opacity = a.toFixed(3); if (extra !== null) el.style.transform = extra; };

  // ---------- seek ----------
  let lastScene = null;
  function sceneAt(t) { return F.scenes.find((s) => t >= s.start && t < s.end) || F.scenes[F.scenes.length - 1]; }
  const ACTIVE = { hook: ['chat', 'work', 'codex', 'dot'], chat: ['chat'], codex: ['codex'], push: ['codex'], work: ['work', 'codex'], dot: ['dot', 'codex'], recap: [], pull: ['work', 'dot', 'codex'], merge: ['codex', 'work'], chatnow: ['chat'], payoff: ['chat', 'work', 'codex', 'dot'] };
  const PALETTE = { hook: ['#0c1730', '#1d2e55'], chat: ['#0c1730', '#26305e'], codex: ['#0c1730', '#123a4a'], push: ['#0c1730', '#124a3e'], work: ['#0b1730', '#173e48'], dot: ['#0b1730', '#2a2f5e'], recap: ['#0a1428', '#1a2850'], pull: ['#0b1730', '#16484a'], merge: ['#0c1730', '#3b2a4a'], chatnow: ['#0c1730', '#26305e'], payoff: ['#0c1730', '#1d3d55'] };
  const cA = new THREE.Color(), cB = new THREE.Color();

  function seek(t) {
    t = clamp(t, 0, F.duration);
    const s = sceneAt(t);
    // header
    if (s !== lastScene) {
      $('kicker').textContent = s.kicker; $('headline').innerHTML = s.headline;
      document.querySelectorAll('#strip li').forEach((li) => li.classList.toggle('on', ACTIVE[s.id].includes(li.dataset.st)));
      lastScene = s;
    }
    const headIn = Math.min(smooth((t - s.start) / .35), s.id === 'payoff' ? 1 - seg(t, 81.6, 82.2) : 1);
    $('headline').style.opacity = headIn.toFixed(3); $('headline').style.transform = `translateY(${((1 - headIn) * 12).toFixed(1)}px)`;
    $('head').style.opacity = (1 - seg(t, 81.6, 82.2) * .0).toFixed(3);
    // caption
    const cap = captions.find((c) => t >= c[0] && t < c[1] + .25);
    const ct = $('captext'); const text = cap ? cap[2] : '';
    if (ct.dataset.raw !== text) { ct.dataset.raw = text; ct.innerHTML = emph(text); }
    $('caption').style.opacity = (text ? 1 : (t > 82.8 ? 0 : .0)).toString();
    $('bar').style.width = (100 * t / F.duration).toFixed(2) + '%';

    // palette
    const pal = PALETTE[s.id]; const pk = smooth((t - s.start) / 1.2);
    cA.set(pal[0]); cB.set(pal[1]); floorMat.uniforms.uA.value.lerp(cA, 1);
    const prev = PALETTE[(F.scenes[F.scenes.indexOf(s) - 1] || s).id];
    floorMat.uniforms.uB.value.set(prev[1]).lerp(cB, pk);
    floorMat.uniforms.uT.value = t;

    // camera
    const c = camAt(t); camera.position.copy(c.pos); camera.fov = c.fov; camera.lookAt(c.look); camera.updateProjectionMatrix(); camera.updateMatrixWorld();

    // station highlights
    for (const [id, st] of Object.entries(stations)) {
      const on = ACTIVE[s.id].includes(id) && s.id !== 'hook' && s.id !== 'payoff';
      st.rimMat.color.copy(COL.slate).lerp(COL.mint, on ? 1 : 0);
      st.avMat.emissive.copy(COL.mint).multiplyScalar(on ? .45 : 0);
      st.avGlow.material.opacity = on ? .55 : 0;
      st.av.position.y = 1.45 + Math.sin(t * 1.6 + id.length) * .05; st.av.rotation.y = t * .5;
      st.avGlow.position.y = st.av.position.y;
    }
    const focusSt = { chat: 'chat', codex: 'codex', push: 'codex', work: 'work', dot: 'dot', chatnow: 'chat' }[s.id];
    const fp = focusSt ? ST[focusSt].pos : V(0, 0, 0);
    floorMat.uniforms.uFocus.value.set(fp.x, fp.z, focusSt ? 1 : .5);

    // vault: absent until the push is accepted at 24.2
    const vk = ease(seg(t, 24.0, 24.8));
    vault.visible = vk > 0; vault.scale.setScalar(Math.max(.001, vk)); vault.rotation.y = Math.sin(t * .3) * .25;
    vaultGlow.material.opacity = vk * (.35 + .1 * Math.sin(t * 2)); vaultLight.intensity = vk * 1.2;
    // gate states: neutral, coral flash at 401, mint when accepted
    const red = win(t, 15.7, 17.6, .15), green = win(t, 23.9, 26.5, .2);
    gateRingMat.color.copy(COL.slate).lerp(COL.coral, red).lerp(COL.mint, Math.max(green, vk * .6));
    archMat.emissive.copy(COL.coral).multiplyScalar(red * .8).add(COL.mint.clone().multiplyScalar(green * .6));
    archMat.color.copy(COL.slate).lerp(COL.coral, red).lerp(COL.mint, green);

    // chat scene: prototypes, failed install, handover bundle
    const H = ST.chat.pos;
    protos.forEach((p, i) => { const a = win(t, 6.4 + i * .25, 11.2, .3); p.visible = a > 0; p.scale.setScalar(Math.max(.001, a * .62)); p.position.set(H.x - .68 + i * .45, 2.0 + Math.sin(t * 2 + i) * .04 + Math.abs(i - 1.5) * -.06, H.z + .35); p.rotation.set(1.1, 0, (i - 1.5) * .15); });
    const bk = seg(t, 10.0, 12.4); bundle.visible = t > 9.3 && t < 12.9;
    if (bundle.visible) { bundle.position.copy(arc(stations.chat.deskTop.clone().setY(1.2), stations.codex.deskTop.clone().setY(1.2), ease(bk), 3.2)); bundle.scale.setScalar(Math.max(.001, Math.min(seg(t, 9.3, 9.7), 1 - seg(t, 12.4, 12.9)))); bundle.rotation.y = bk * 2; }

    // codex: local clone, push, 401, retry
    const cx = stations.codex; cx.clone.visible = t > 13.0; cx.clone.scale.setScalar(pop(t, 13.0));
    cx.clone.material.emissive.copy(COL.mint).multiplyScalar(win(t, 13.0, 15.0, .2) * .5);
    const from = ST.codex.pos.clone().add(V(0, .95, -.35)), gate = V(0, .75, 1.6);
    let pv = false, pp = null;
    if (t > 14.4 && t < 15.75) { pv = true; pp = from.clone().lerp(gate, ease(seg(t, 14.4, 15.75))); }
    else if (t >= 15.75 && t < 16.9) { pv = true; pp = gate.clone().lerp(from, ease(seg(t, 15.75, 16.9))).add(V(0, Math.sin(Math.PI * seg(t, 15.75, 16.9)) * .7, 0)); }
    else if (t > 23.0 && t < 24.3) { pv = true; pp = from.clone().lerp(V(0, .9, 0), ease(seg(t, 23.0, 24.3))); }
    packet.visible = pv; packetGlow.visible = pv; if (pp) { packet.position.copy(pp); packetGlow.position.copy(pp); packet.rotation.set(t * 2, t * 3, 0); }
    ghost.visible = t > 25.2 && t < 27.6; if (ghost.visible) { const g = ease(seg(t, 25.2, 26.2)); ghost.position.set(0, 1.4 + g * 1.3, .2 + g * .6); ghost.material.opacity = .55 * (1 - seg(t, 27.0, 27.6)); }

    // Dinis
    const d = dinisAt(t); dinis.position.copy(d.p); dinis.position.y = d.moving ? Math.abs(Math.sin(t * 14)) * .06 : 0;
    if (d.dir.lengthSq() > 0) dinis.rotation.y = Math.atan2(d.dir.x, d.dir.z);

    // handoff items
    const deskW = stations.work.deskTop.clone().setY(1.05), deskD = stations.dot.deskTop.clone().setY(1.05), deskC = stations.codex.deskTop.clone().setY(1.05);
    function item(obj, steps) { // steps: [t0, t1, fn(k) -> position] ; visible within overall span
      const a = steps[0][0], b = steps[steps.length - 1][1];
      obj.visible = t >= a && t <= b; if (!obj.visible) return;
      for (const [t0, t1, fn] of steps) if (t >= t0 && t <= t1) { obj.position.copy(fn(seg(t, t0, t1))); break; }
    }
    const appear = (p) => (k) => p.clone().add(V(0, .3 * (1 - k), 0));
    // Work
    item(pubW, [[27.6, 28.2, appear(deskW)], [28.2, 30.8, () => carry(t)], [30.8, 32.3, () => deskC]]);
    pubW.scale.setScalar(Math.max(.001, Math.min(pop(t, 27.6), 1 - seg(t, 31.8, 32.3))));
    item(envW, [[32.0, 33.3, () => deskC.clone().add(V(0, .05, 0))], [33.3, 35.8, () => carry(t)], [35.8, 39.0, () => deskW.clone().add(V(0, seg(t, 36.2, 36.8) * .35, 0))]]);
    envW.scale.setScalar(Math.max(.001, Math.min(pop(t, 32.0), 1 - seg(t, 38.6, 39.0))));
    envW.userData.flapPivot.rotation.x = -seg(t, 36.2, 36.8) * 2.4; envW.userData.seal.visible = t < 36.2;
    envW.userData.seal.scale.setScalar(t < 32.6 ? .001 : pop(t, 32.6, .3));
    // Dot
    item(pubD, [[40.2, 40.6, appear(deskD)], [40.6, 41.9, () => carry(t)], [41.9, 42.4, () => deskC]]);
    pubD.scale.setScalar(Math.max(.001, Math.min(pop(t, 40.2), 1 - seg(t, 42.0, 42.4))));
    item(envD, [[42.15, 42.6, () => deskC.clone().add(V(0, .05, 0))], [42.6, 43.9, () => carry(t)], [43.9, 45.4, () => deskD.clone().add(V(0, seg(t, 44.0, 44.5) * .35, 0))]]);
    envD.scale.setScalar(Math.max(.001, Math.min(pop(t, 42.15), 1 - seg(t, 45.0, 45.4))));
    envD.userData.flapPivot.rotation.x = -seg(t, 44.0, 44.5) * 2.4; envD.userData.seal.visible = t < 44.0;
    envD.userData.seal.scale.setScalar(t < 42.4 ? .001 : pop(t, 42.4, .25));
    // token updates: one envelope per session, both carried by Dinis
    item(upd1, [[44.3, 45.0, () => deskC.clone().add(V(-.18, .05, 0))], [45.0, 45.9, () => carry(t)], [45.9, 47.4, () => deskW.clone().add(V(0, seg(t, 46.0, 46.4) * .35, 0))]]);
    item(upd2, [[44.3, 45.0, () => deskC.clone().add(V(.18, .12, 0))], [45.0, 47.0, () => carry(t).add(V(0, .12, 0))], [47.0, 47.8, () => deskD.clone().add(V(0, seg(t, 47.05, 47.4) * .35, 0))]]);
    upd1.scale.setScalar(Math.max(.001, Math.min(pop(t, 44.3), 1 - seg(t, 47.0, 47.4))));
    upd2.scale.setScalar(Math.max(.001, Math.min(pop(t, 44.45), 1 - seg(t, 47.4, 47.8))));
    upd1.userData.flapPivot.rotation.x = -seg(t, 46.0, 46.4) * 2.4; upd2.userData.flapPivot.rotation.x = -seg(t, 47.05, 47.4) * 2.4;
    upd1.userData.seal.visible = t < 46.0; upd2.userData.seal.visible = t < 47.05;
    for (const e of [pubW, pubD, envW, envD, upd1, upd2]) e.rotation.y = Math.sin(t * 2.2) * .12;

    // lanes: visible during the handoffs, chevrons travel in the direction of the card
    const laneA = { wMint: win(t, 27.5, 39.4, .4), wAmber: win(t, 31.6, 39.4, .4) + win(t, 44.6, 47.4, .3), dMint: win(t, 39.8, 47.4, .4), dAmber: win(t, 42.0, 47.4, .4) };
    for (const [n, l] of Object.entries(lanes)) { l.m.material.opacity = clamp(laneA[n]) * .9; l.m.visible = laneA[n] > 0; l.tex.offset.y = -t * 1.2; }

    // pull: contributions travel into the vault, then Codex pulls them
    const vtop = V(0, 1.6, 0);
    const fly = (o, a, b, t0, t1, h) => { o.visible = t >= t0 && t <= t1 + 1.6 && t < 61.8; if (!o.visible) return; o.position.copy(arc(a, b, ease(seg(t, t0, t1)), h)); o.rotation.set(0, seg(t, t0, t1) * Math.PI, 0); o.scale.setScalar(Math.max(.001, Math.min(pop(t, t0), 1 - seg(t, 61.2, 61.8)))); };
    fly(files[0], deskW, vtop.clone().add(V(-.25, .1, 0)), 54.6, 55.6, 1.2);
    fly(files[1], deskW, vtop.clone().add(V(0, .16, 0)), 55.6, 56.6, 1.4);
    fly(files[2], deskD, vtop.clone().add(V(.25, .22, 0)), 57.0, 58.0, 1.2);
    pulled.forEach((p, i) => fly(p, vtop.clone().add(V((i - 1) * .25, .1 + i * .06, 0)), deskC.clone().add(V((i - 1) * .3, i * .05, 0)), 58.7 + i * .15, 59.9 + i * .15, 1.0));

    // chat now: GitHub connector and the unconfirmed route
    const cn = win(t, 70.4, 77.5, .4); ghNode.visible = cn > 0; ghNode.scale.setScalar(Math.max(.001, cn));
    chatToGh.visible = cn > 0; chatToGh.userData.mat.opacity = cn;
    chatToVault.visible = cn > 0; chatToVault.userData.mat.opacity = cn * (.6 + .4 * Math.sin(t * 4));

    // iPad screen state
    let mode = 'watch', mk = 0;
    if (t >= 62 && t < 65.6) mode = 'clipped';
    else if (t >= 65.6 && t < 67.0) { mode = 'fixing'; mk = seg(t, 65.6, 67.0); }
    else if (t >= 79.6) { mode = 'history'; mk = seg(t, 79.6, 81.4); }
    const camNearIpad = c.pos.distanceTo(IPAD) < 7;
    if (camNearIpad) { drawIpad(t, mode, mk); ipadTex.needsUpdate = true; }

    // ---------- labels ----------
    scene.updateMatrixWorld();
    const SP = (id, y = 2.15) => ST[id].pos.clone().add(stations[id].inward.clone().multiplyScalar(-.45)).setY(y);
    const all = win(t, 5.4, 7.6, .3) + win(t, 11.6, 13.4, .3) + win(t, 26.4, 47.5, .4) + win(t, 54.2, 61.8, .4);
    const stA = { chat: all + win(t, 9.7, 11.8, .3) + win(t, 70.8, 76.4, .3), work: all, dot: all, codex: (all + win(t, 13.2, 17.4, .3) + win(t, 23.6, 26.6, .3)) * (1 - win(t, 31.6, 35.9, .2) - win(t, 41.9, 44.0, .2)) };
    for (const id of Object.keys(stA)) place('st-' + id, SP(id), clamp(stA[id]), 0);
    place('dinis', dinis.position.clone().add(V(0, 1.45, 0)), win(t, 26.4, 47.4, .3), 0);
    place('server', V(0, 1.6, .4), win(t, 13.6, 23.8, .3) * (t > 17.2 && t < 22.6 ? 0 : 1));
    place('protos', H.clone().add(V(0, 2.45, .35)), win(t, 6.8, 9.6, .3));
    place('nosgit', H.clone().add(V(1.2, 1.6, .9)), win(t, 8.6, 11.4, .25));
    place('bundle', bundle.position.clone().add(V(0, .45, 0)), win(t, 10.0, 12.5, .3));
    place('clone', cx.clone.getWorldPosition(new THREE.Vector3()).add(V(0, .35, 0)), win(t, 13.2, 14.35, .2));
    place('push1', pp ? pp.clone().add(V(0, .3, 0)) : null, (pv && (t < 15.7 || t > 23.0)) ? 1 : 0);
    place('vaultok', V(0, 2.2, 0), win(t, 24.4, 25.7, .2));
    place('fresh', ghost.position.clone().add(V(0, .35, 0)), win(t, 25.8, 27.4, .2));
    place('pubW', pubW.position.clone().add(V(0, .35, 0)), win(t, 27.8, 31.7, .25));
    place('envW', envW.position.clone().add(V(0, .35, 0)), win(t, 32.4, 35.9, .25));
    place('inside', envW.position.clone().add(V(0, -.25, 0)), win(t, 32.8, 35.6, .25), 64);
    place('openW', deskW.clone().add(V(0, .7, 0)), win(t, 36.3, 39.2, .25));
    place('pubD', pubD.position.clone().add(V(0, .35, 0)), win(t, 40.3, 42.0, .2));
    place('envD', envD.position.clone().add(V(0, .35, 0)), win(t, 42.5, 43.9, .2));
    place('openD', deskD.clone().add(V(0, .7, 0)), win(t, 44.0, 45.3, .2));
    place('upd', upd2.position.clone().add(V(0, .45, 0)), win(t, 44.6, 47.2, .2));
    { const e = $('illusFix'); e.style.opacity = win(t, 28.0, 47.3, .4).toFixed(3); }
    place('f1', files[0].position.clone().add(V(0, .3, 0)), win(t, 54.7, 56.0, .2), -30);
    place('f2', files[1].position.clone().add(V(0, .3, 0)), win(t, 55.7, 57.3, .2), -30);
    place('f3', files[2].position.clone().add(V(0, .3, 0)), win(t, 57.1, 58.6, .2), -30);
    place('pulled', deskC.clone().add(V(0, .9, 0)), win(t, 59.6, 61.8, .25), -46);
    place('gh', GH.clone().add(V(0, 0, 0)), win(t, 70.8, 76.4, .3), 70);
    place('route', V(0, .6, -2.45), win(t, 72.6, 76.4, .3));
    place('ipad', IPAD.clone().add(V(0, .78, 0)), win(t, 62.3, 65.5, .25));

    // ---------- panels ----------
    const pm = pan('pModes'); setO(pm, win(t, .3, 4.0, .3), null);
    document.querySelectorAll('#strip li').forEach((li, i) => { const k = t < 4.6 ? seg(t, .4 + i * .3, .75 + i * .3) : 1; li.style.opacity = smooth(k).toFixed(3); li.style.transform = `scale(${(t < 4.6 ? pop(t, .4 + i * .3) || .001 : 1).toFixed(3)})`; });
    $('m4').style.opacity = win(t, 2.2, 4.3, .3).toFixed(3);
    const s401 = win(t, 15.75, 17.5, .12); setO(pan('p401'), s401, `translate(-50%,-50%) scale(${(1.5 - .5 * ease(seg(t, 15.75, 16.0))).toFixed(3)}) rotate(-6deg)`);
    const sOK = win(t, 24.0, 25.4, .15); setO(pan('pOK'), sOK, `translate(-50%,-50%) scale(${(1.3 - .3 * ease(seg(t, 24.0, 24.25))).toFixed(3)})`);
    const gA = win(t, 17.5, 23.6, .3); setO(pan('pGates'), gA, `translateY(${((1 - smooth(seg(t, 17.5, 17.9))) * 20).toFixed(1)}px)`);
    const tok = $('tokSt'); const upd = t > 22.7;
    if (tok.dataset.u !== String(upd)) { tok.dataset.u = String(upd); tok.style.color = upd ? 'var(--mint)' : 'var(--coral)'; tok.innerHTML = upd ? I.ok + 'Updated by Dinis' : I.x + 'Rejected'; }
    const rA = win(t, 47.6, 53.9, .35); setO(pan('pRecap'), rA, null);
    pan('pRecap').querySelectorAll('.card').forEach((el, i) => { const k = seg(t, [48.4, 50.1, 51.6][i], [48.8, 50.5, 52.0][i]); el.style.opacity = smooth(k).toFixed(3); el.style.transform = `translateX(${((1 - ease(k)) * -24).toFixed(1)}px)`; });
    $('scrim').style.opacity = (rA * .95).toFixed(3); $('endscrim').style.opacity = (win(t, 81.9, 99, .7) * .93).toFixed(3);
    const mA = win(t, 62.4, 69.9, .3); setO(pan('pMerge'), mA, null);
    $('mg0').style.opacity = win(t, 62.6, 64.3, .2).toFixed(3);
    $('mg1').style.opacity = win(t, 64.4, 66.8, .25).toFixed(3); $('mg2').style.opacity = win(t, 64.9, 66.8, .25).toFixed(3);
    $('mg3').style.opacity = win(t, 66.6, 70, .25).toFixed(3); $('mg3').style.display = t > 66.4 ? '' : 'none';
    $('mg0').style.display = t < 64.3 ? '' : 'none'; $('mg1').style.display = t < 66.9 ? '' : 'none'; $('mg2').style.display = t < 66.9 ? '' : 'none';
    const end = win(t, 82.2, 99, .6); $('endcard').style.opacity = end.toFixed(3); $('endcard').style.transform = `translateY(${((1 - end) * 16).toFixed(1)}px)`;
    $('head').style.opacity = (1 - win(t, 82.0, 99, .4)).toFixed(3);

    if (renderer) renderer.render(scene, camera);
    return { t, scene: s.id, webgl };
  }

  // ---------- sizing ----------
  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (renderer) { renderer.setPixelRatio(window.devicePixelRatio || 1); renderer.setSize(w, h, false); }
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', () => { resize(); seek(cur); });
  let cur = 0;
  resize();
  window.seek = (t) => { cur = t; return seek(t); };
  window.setTime = window.seek;
  window.filmReady = (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { ['Inter', 'Inter Display'].forEach(() => 0); seek(0); return { duration: F.duration, fps: F.fps, webgl }; });

  // ---------- interactive preview (not used by the export) ----------
  if (!/export/.test(location.search)) {
    const ctl = $('controls'); ctl.hidden = false; const btn = $('play'), scrub = $('scrub'), tc = $('tc');
    let playing = false, t0 = 0, base = 0;
    const tick = (now) => { if (!playing) return; const t = base + (now - t0) / 1000; if (t >= F.duration) { playing = false; btn.textContent = 'Play'; } window.seek(Math.min(t, F.duration)); scrub.value = cur; tc.textContent = cur.toFixed(1) + ' s'; requestAnimationFrame(tick); };
    btn.onclick = () => { playing = !playing; btn.textContent = playing ? 'Pause' : 'Play'; if (playing) { base = cur >= F.duration ? 0 : cur; t0 = performance.now(); requestAnimationFrame(tick); } };
    scrub.oninput = () => { playing = false; btn.textContent = 'Play'; window.seek(+scrub.value); tc.textContent = cur.toFixed(1) + ' s'; };
    const q = new URLSearchParams(location.search).get('t'); if (q) window.seek(+q);
  } else document.body.classList.add('export');
})();
