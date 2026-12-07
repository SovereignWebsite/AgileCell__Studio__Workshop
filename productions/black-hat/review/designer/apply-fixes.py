import sys
D=sys.argv[1]
miss=[]
def sub(path, old, new):
    p=D+'/'+path; s=open(p).read()
    if old not in s: miss.append((path, old[:70])); return
    open(p,'w').write(s.replace(old,new,1))
# engine: honest counter
sub('engine.js', "  // ---------- shapes ----------", r"""  // Honest counter (designer fix G1): the number is always its final value; it rises into view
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

  // ---------- shapes ----------""")
sub('engine.js', "const H = { W, H: Hh, C,", "const H = { odo, W, H: Hh, C,")

G='clips/governing.js'
sub(G, "text('what its keys and tools can do', cx + 200, cy - 150, { size: 22,","text('what its keys and tools can do', cx + 200, cy - 150, { size: 28,")
sub(G, "text('what it was asked', cx - 120, cy + 100, { size: 22,","text('what it was asked', cx - 120, cy + 100, { size: 26,")
sub(G, "text('the gap is where the risk lives', cx + 170, cy + 190, { size: 28, weight: 700, color: C.text, align: 'center', alpha: Math.min(a, gk) });",
"""card(cx + 60, cy + 40, 340, 104, { alpha: Math.min(a, gk), fill: 'rgba(0,0,0,.78)', stroke: C.magenta, r: 14 });
        text('the gap is where\\nthe risk lives', cx + 230, cy + 84, { size: 32, weight: 800, face: 'd', color: C.text, align: 'center', lh: 1.1, alpha: Math.min(a, gk) });""")
sub(G, "text(sub, x + 30, 452, { size: 22, weight: 500, color: C.mute, maxW: 190, alpha: da });","text(sub, x + 30, 452, { size: 26, weight: 500, color: C.mute, maxW: 200, lh: 1.15, alpha: da });")
sub(G, "text(f, 610, y, { size: 24, weight: 600, alpha: fa });","text(f, 610, y + 2, { size: 28, weight: 600, alpha: fa });")

P='clips/superpower.js'
sub(P, "card(160, 290 + i * 120 + dy, 420, 96, { alpha: la, fill: '#e9ecf3', stroke: '#c5cbe0', r: 8 });","card(160, 290 + i * 120 + dy, 420, 96, { alpha: la, fill: 'rgba(255,191,71,.08)', stroke: C.amber, lw: 3, r: 8 });")
sub(P, "icon('doc', 205, 338 + i * 120 + dy, 40, '#2a2f4a', la);","icon('doc', 205, 338 + i * 120 + dy, 40, C.amber, la);")
sub(P, "text(l, 245, 350 + i * 120 + dy, { size: 32, weight: 800, face: 'd', color: '#141a33', alpha: la });","text(l, 245, 350 + i * 120 + dy, { size: 32, weight: 800, face: 'd', color: C.text, alpha: la });")
sub(P, "line(580, 430, x, y + 60, { color: 'rgba(255,191,71,.25)', lw: 2,","line(580, 430, x, y + 60, { color: 'rgba(255,191,71,.55)', lw: 3,")
sub(P, "text(f, x + 125, y + 140, { size: 22, weight: 600, align: 'center', maxW: 220, alpha: fa });","text(f, x + 125, y + 136, { size: 26, weight: 600, align: 'center', maxW: 230, lh: 1.1, alpha: fa });")
sub(P, 'text("Draghi report, September 2024, as reported by Legal Dive", 760, 972, { size: 20,','text("Draghi report, September 2024, as reported by Legal Dive", 760, 972, { size: 22,')
sub(P, "const cx = 420, cy = 590, R = 210,","const cx = 420, cy = 610, R = 250,")
sub(P, "text(p, cx + sx * 0, cy - 75 + i * 52, { size: 28,","text(p, cx + sx * 0, cy - 66 + i * 50, { size: 27,")
sub(P, "{ size: 21, face: 'm', weight: 500, color: C.mute, alpha: win(t, T0 + 6.5, T1) });","{ size: 24, face: 'm', weight: 500, color: C.mute, alpha: win(t, T0 + 6.5, T1) });")
sub(P, "text('each step a signed commit', 1760, 930, { size: 22,","text('each step a signed commit', 1760, 930, { size: 26,")
sub(P, "        glow(cx, cy, 200, 'rgba(216,30,191,.5)', oa);","""        line(560, 300 + 4 * 105, cx - 180, cy, { color: C.tealhi, lw: 3, dash: [10, 10], k: out(seg(t, T0 + 3.2, T0 + 4.0)), alpha: oa });
        glow(cx, cy, 200, 'rgba(216,30,191,.5)', oa);""")
sub(P, "card(x - 200, y - 55, 400, 110, { alpha: ta, stroke: C.magenta });","card(x - 220, y - 55, 440, 110, { alpha: ta, stroke: C.magenta });")
sub(P, "text(s, x, y + 30, { size: 20, weight: 500, color: C.mute, align: 'center', alpha: ta });","text(s, x, y + 32, { size: 22, weight: 500, color: C.mute, align: 'center', alpha: ta });")
sub(P, "        pill('our AI Act graph: 1,523 nodes', 1580, 250, { size: 22, color: C.tealhi, alpha: win(t, T0 + 7, T1), align: 'center' });","""        const na = win(t, T0 + 7, T1);
        card(1440, 118, 360, 132, { alpha: na, stroke: C.tealhi, r: 16 });
        H.odo('1,523', 1470, 196, { size: 64, weight: 800, face: 'd', color: C.tealhi, alpha: na }, seg(t, T0 + 7, T0 + 7.8));
        text('nodes in our AI Act graph', 1470, 234, { size: 24, weight: 600, color: C.mute, alpha: na });""")

I='clips/incidents.js'
sub(I, "card(1150, 470, 500, 360, { alpha: ba * pk, stroke: C.mint, r: 18 });","card(1150, 470, 600, 360, { alpha: ba * pk, stroke: C.mint, r: 18 });")
sub(I, "text(levels[i][1], cx + Math.cos(am) * (R + 62), cy + Math.sin(am) * (R + 62) + 8, { size: 22,","text(levels[i][1], cx + Math.cos(am) * (R + 80), cy + Math.sin(am) * (R + 70) + 8, { size: 24,")

N='clips/now.js'
# points big enough to read from the back of the room (x1.6), the person x1.3
sub(N, "['agents', 690, [0.50, 0.70, 0.88], 7],","['agents', 690, [0.50, 0.70, 0.88], 11],")
sub(N, "['conductors', 83, [0.85, 0.12, 0.75], 10],","['conductors', 83, [0.85, 0.12, 0.75], 16],")
sub(N, "['maestros', 20, [1.0, 1.0, 1.0], 13],","['maestros', 20, [1.0, 1.0, 1.0], 20],")
sub(N, "['sub-agents', 14, [0.37, 0.94, 0.77], 8],","['sub-agents', 14, [0.37, 0.94, 0.77], 13],")
sub(N, "['outside models', 7, [0.77, 0.55, 1.0], 9],","['outside models', 7, [0.77, 0.55, 1.0], 14],")
sub(N, "['panel members', 5, [1.0, 0.75, 0.28], 11],","['panel members', 5, [1.0, 0.75, 0.28], 18],")
sub(N, "size[k] = (kd < 0 ? 26 : KINDS[kd][3])","size[k] = (kd < 0 ? 34 : KINDS[kd][3]) * (shared.has(k) && t > 27.5 && t < 34.5 ? 1 + .9 * smooth((t - 27.5) / 1.2) : 1)")
# the 17 shared agents: light the agents themselves in amber, not 17 random lines across the screen
sub(N, "    const lpos = new Float32Array(linkPairs.length * 6), lgeo","    const shared = new Set(); for (let L = orgLinks; L < linkPairs.length; L++) { shared.add(linkPairs[L][0]); shared.add(linkPairs[L][1]); }\n    const lpos = new Float32Array(linkPairs.length * 6), lgeo")
sub(N, "const kd = kind[k], c = kd < 0 ? [1, .85, .55] : KINDS[kd][2];","const kd = kind[k], c = kd < 0 ? [1, .85, .55] : (shared.has(k) && t > 27.5 && t < 34.5) ? [1, .75, .28] : KINDS[kd][2];")
sub(N, "lmat.opacity = .7 * cellA; lmat.color.setRGB(1, .75, .28); }","lmat.opacity = .18 * cellA; lmat.color.setRGB(1, .75, .28); }")
# honest counters
sub(N, "const k = ease(seg(t, 3.2, 11)), n = Math.round(819 * k);\n      text(String(n), 1800, 860, { size: 150, weight: 800, face: 'd', align: 'right', alpha: win(t, 3.2, 13.8) });",
"H.odo('819', 1800, 860, { size: 150, weight: 800, face: 'd', align: 'right', alpha: win(t, 3.2, 13.8) }, seg(t, 3.2, 4.2));")
sub(N, "text(String(Math.round(9 * k)), 1180, 520, { size: 140, weight: 800, face: 'd', color: C.mint, alpha: na });","H.odo('9', 1180, 520, { size: 140, weight: 800, face: 'd', color: C.mint, alpha: na }, k);")
# legend clear of the progress bar
sub(N, "g.arc(134, 820 + i * 38, 9, 0, 7); g.fill(); g.restore();\n        text(s, 156, 829 + i * 38,","g.arc(134, 760 + i * 40, 10, 0, 7); g.fill(); g.restore();\n        text(s, 156, 769 + i * 40,")
# 58 cells: title off the kicker, like every other scene
sub(N, "text('*58* agile cells', 120, 150,","text('*58* agile cells', 120, 170,")
sub(N, "text('A small team of people and agents, formed for a piece of work and ended after it.', 120, 206,","text('A small team of people and agents, formed for a piece of work and ended after it.', 120, 228,")
# bug: 'the top 10 hold 32%' sat on top of the subtitle
sub(N, "text('the top 10 hold *32%*', X(-700), Y(330),","text('the top 10 hold *32%*', X(-560), Y(250),")
sub(N, "text('Shape drawn from the census counts; one light per agent.', 120, 1000, { size: 20,","text('Shape drawn from the census counts; one light per agent.', 120, 1000, { size: 22,")
# legibility floor
sub(N, "text(s, x, y + 40, { size: 22, weight: 600, color: C.mute, alpha: sa });","text(s, x, y + 42, { size: 24, weight: 600, color: C.mute, alpha: sa });")
sub(N, "x = 1240 + (i % 2) * 300, y = 380","x = 1200 + (i % 2) * 340, y = 380")
sub(N, "text(s, 330, y + 82, { size: 22, weight: 500, color: C.mute, alpha: ra });","text(s, 330, y + 84, { size: 24, weight: 500, color: C.mute, alpha: ra });")
sub(N, "{ size: 22, weight: 500, color: C.mute, align: 'center', maxW: 600, alpha: sa });","{ size: 26, weight: 500, color: C.mute, align: 'center', maxW: 640, alpha: sa });")
# licence: labels outside the orbit, never on the node or its line
sub(N, "text(n, x, y + 46, { size: 22, weight: 600, align: 'center', alpha: ra });","text(n, x, Math.sin(an) < -.3 ? y - 34 : y + 50, { size: 26, weight: 600, align: 'center', alpha: ra });")
sub(N, "cx, cy + 260, { size: 24, face: 'm', weight: 600, color: lic ? C.mint : C.mute, align: 'center', alpha: ag });","cx, cy + 300, { size: 24, face: 'm', weight: 600, color: lic ? C.mint : C.mute, align: 'center', alpha: ag });")
# E2 in v0.2: licences moved to clip 1a left the left third empty; doors left, floors right
sub(G, "text('THERE IS NO DENY BUTTON', 580, 300,","text('THERE IS NO DENY BUTTON', 160, 300,")
sub(G, "x = 580 + i * 260;","x = 160 + i * 260;")
sub(G, "card(580, y - 40, 500, 60,","card(1000, y - 40, 500, 60,")
sub(G, "text(f, 610, y + 2,","text(f, 1030, y + 2,")
sub(G, "line(1140, 880, 1140, 640,","line(1560, 880, 1560, 640,")
sub(G, "text('Silence escalates.', 1170, 760,","text('Silence escalates.', 1590, 760,")
print('MISSED', miss)
