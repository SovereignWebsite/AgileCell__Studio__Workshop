import sys
D=sys.argv[1]; miss=[]
def sub(path, old, new):
    p=D+'/'+path; s=open(p).read()
    if old not in s: miss.append((path, old[:70])); return
    open(p,'w').write(s.replace(old,new,1))
# engine: a feathered dark scrim, so text stays readable over the WebGL field
sub('engine.js', "  // ---------- shapes ----------", r"""  // Scrim (designer review 2): a soft, feathered dark patch under a text block that sits on moving points.
  function scrim(x, y, w, h, a = 1, strength = .92) {
    if (a <= 0.001) return;
    g.save(); g.globalAlpha = a * strength; g.filter = 'blur(18px)'; g.fillStyle = '#000';
    g.fillRect(x, y, w, h); g.fillRect(x + 20, y + 20, w - 40, h - 40); g.restore();
  }

  // ---------- shapes ----------""")
sub('engine.js', "const H = { odo,", "const H = { scrim, odo,")
N='clips/now.js'
sub(N, "      text('One person.', 120, 200, { size: 64, weight: 800, face: 'd', alpha: win(t, .4, 13.8), rise: 20 });",
"""      H.scrim(90, 120, 960, 180, a); H.scrim(100, 720, 420, 300, win(t, 6, 13.8)); H.scrim(1120, 720, 720, 230, win(t, 3.2, 13.8));
      text('One person.', 120, 200, { size: 64, weight: 800, face: 'd', alpha: win(t, .4, 13.8), rise: 20 });""")
sub(N, "        H.odo('9', 1180, 520,", "        H.scrim(1150, 380, 700, 230, na);\n        H.odo('9', 1180, 520,")
I='clips/incidents.js'
sub(I, "text(s2, x + 30, 475, { size: 22, weight: 500, maxW: 220, alpha: wa });","text(s2, x + 30, 472, { size: 25, weight: 600, maxW: 230, lh: 1.1, alpha: wa });")
print('MISSED', miss)
