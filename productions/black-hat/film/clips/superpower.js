// Clip 2: Regulation is Europe's superpower, and now it can scale.
// Every line on screen is from regulation-is-europes-superpower and traced in ../../CLAIMS.md (clip 2).
CLIP('superpower', {
  title: "Regulation is Europe's superpower",
  kicker: 'GOVERNING AUTONOMOUS AGENTS · REGULATION',
  draft: 'draft v0.2',
  duration: 66,
  accent: '#d81ebf',
  draw(g, t, H) {
    const { C, text, card, pill, line, glow, icon, win, seg, out, ease, smooth, lerp, clamp, rng } = H;

    // ---------- A: the Brussels effect (0 - 9.5) ----------
    {
      const T0 = 0, T1 = 9.5, a = win(t, .1, T1);
      if (a > 0) {
        const cx = 1340, cy = 560;
        // rings travel outwards from one rule
        for (let k = 0; k < 4; k++) {
          const p = ((t - .8 - k * 1.1) / 4.4); if (p < 0 || p > 1) continue;
          g.save(); g.globalAlpha = a * (1 - p) * .9; g.strokeStyle = C.magenta; g.lineWidth = 3;
          g.beginPath(); g.arc(cx, cy, 60 + p * 520, 0, 7); g.stroke(); g.restore();
        }
        // the world's markets, lighting as the rule reaches them
        const r = rng(5);
        for (let i = 0; i < 70; i++) {
          const an = r() * 6.283, d = 140 + r() * 400, x = cx + Math.cos(an) * d * 1.1, y = cy + Math.sin(an) * d * .8;
          const reached = seg(t, .8 + (d - 60) / 520 * 4.4, 1.2 + (d - 60) / 520 * 4.4);
          g.globalAlpha = a * (.35 + .65 * reached); g.fillStyle = reached > .5 ? C.magenta : '#3a3a5a';
          g.beginPath(); g.arc(x, y, 7 + 3 * reached, 0, 7); g.fill();
        }
        g.globalAlpha = 1;
        glow(cx, cy, 160, 'rgba(216,30,191,.8)', a);
        icon('doc', cx, cy, 70, '#fff', a);
        text('ONE EU RULE', cx, cy + 92, { size: 24, face: 'm', weight: 600, align: 'center', color: C.text, alpha: a });
        text('Regulation is', 160, 400, { size: 80, weight: 800, face: 'd', alpha: win(t, .5, T1), rise: 24 });
        text("Europe's *superpower*", 160, 495, { size: 80, weight: 800, face: 'd', acc: C.magenta, alpha: win(t, .9, T1), rise: 24 });
        text('When the EU writes a rule, much of the world ends up following it.', 160, 600, { size: 36, weight: 500, maxW: 760, alpha: win(t, 2.4, T1), rise: 12 });
        text('The Brussels effect, named by Anu Bradford (2020)', 160, 750, { size: 24, face: 'm', weight: 500, color: C.mute, alpha: win(t, 4, T1) });
      }
    }

    // ---------- B: the cost of applying it (9.5 - 20) ----------
    {
      const T0 = 9.5, T1 = 20, a = win(t, T0, T1);
      if (a > 0) {
        text('Its weakness: the *cost of applying it*', 160, 200, { size: 62, weight: 800, face: 'd', acc: C.amber, alpha: win(t, T0 + .1, T1), rise: 20 });
        // three flat documents
        const laws = ['NIS2', 'Cyber Resilience Act', 'AI Act'];
        laws.forEach((l, i) => {
          const at = T0 + .5 + i * .35, la = Math.min(a, win(t, at, T1)), dy = (1 - out(seg(t, at, at + .5))) * -40;
          card(160, 290 + i * 120 + dy, 420, 96, { alpha: la, fill: 'rgba(255,191,71,.08)', stroke: C.amber, lw: 3, r: 8 });
          icon('doc', 205, 338 + i * 120 + dy, 40, C.amber, la);
          text(l, 245, 350 + i * 120 + dy, { size: 32, weight: 800, face: 'd', color: C.text, alpha: la });
        });
        text('published once, flat,', 160, 700, { size: 32, weight: 600, alpha: win(t, T0 + 1.8, T1) });
        text('the same for everyone', 160, 742, { size: 32, weight: 600, alpha: win(t, T0 + 1.8, T1) });
        // companies, each working it out alone
        const firms = ['a bank', 'a company', 'a company', 'a company', 'a company', 'a five-person software firm', 'a company', 'a company'];
        firms.forEach((f, i) => {
          const x = 760 + (i % 4) * 280, y = 330 + Math.floor(i / 4) * 230, at = T0 + 2.2 + i * .18;
          const fa = Math.min(a, win(t, at, T1));
          line(580, 430, x, y + 60, { color: 'rgba(255,191,71,.55)', lw: 3, k: out(seg(t, at, at + .5)), alpha: fa });
          card(x, y, 250, 180, { alpha: fa });
          icon('q', x + 125, y + 60, 50, C.amber, fa * (.6 + .4 * Math.sin(t * 2.4 + i)));
          text(f, x + 125, y + 136, { size: 26, weight: 600, align: 'center', maxW: 230, lh: 1.1, alpha: fa });
        });
        text('Every company works out alone what applies, and then proves it.', 760, 860, { size: 30, weight: 600, maxW: 1100, alpha: win(t, T0 + 4.4, T1) });
        const da = win(t, T0 + 5.6, T1);
        text('around *100* tech-focused laws · over *270* regulators in digital networks', 760, 930, { size: 24, face: 'm', weight: 500, acc: C.amber, color: C.mute, alpha: da });
        text("Draghi report, September 2024, as reported by Legal Dive", 760, 972, { size: 22, face: 'm', weight: 500, color: C.mute, alpha: da * .8 });
      }
    }

    // ---------- C: never scaled, now can (20 - 26.5) ----------
    {
      const T0 = 20, T1 = 26.5, a = win(t, T0, T1);
      if (a > 0) {
        text('That work is a *non-functional requirement*.', 960, 420, { size: 64, weight: 800, face: 'd', align: 'center', acc: C.tealhi, alpha: win(t, T0 + .2, T1), rise: 20 });
        text('And non-functional requirements never scaled.', 960, 520, { size: 48, weight: 600, align: 'center', color: C.mute, alpha: win(t, T0 + 1.4, T1), rise: 16 });
        const na = win(t, T0 + 3.0, T1), s = 1 + Math.sin(clamp((t - T0 - 3) / .5) * Math.PI) * .06;
        g.save(); g.translate(960, 690); g.scale(s, s);
        text('Now they can.', 0, 0, { size: 110, weight: 800, face: 'd', align: 'center', color: C.magenta, alpha: na });
        g.restore();
        glow(960, 660, 400, 'rgba(216,30,191,.35)', na * (1 - seg(t, T0 + 3.4, T0 + 5)));
      }
    }

    // ---------- D: a cell that carries a requirement (26.5 - 38.5) ----------
    {
      const T0 = 26.5, T1 = 38.5, a = win(t, T0, T1);
      if (a > 0) {
        text('An *Agile Cell* can carry a requirement', 160, 200, { size: 62, weight: 800, face: 'd', acc: C.magenta, alpha: win(t, T0 + .1, T1), rise: 20 });
        // the cell
        const cx = 420, cy = 610, R = 250, ck = out(seg(t, T0 + .5, T0 + 1.5));
        g.save(); g.globalAlpha = a * ck; g.strokeStyle = C.magenta; g.lineWidth = 4; g.fillStyle = 'rgba(216,30,191,.08)';
        g.beginPath(); for (let i = 0; i < 6; i++) { const an = Math.PI / 6 + i * Math.PI / 3; g[i ? 'lineTo' : 'moveTo'](cx + Math.cos(an) * R * ck, cy + Math.sin(an) * R * ck); } g.closePath(); g.fill(); g.stroke(); g.restore();
        const parts = [['one job', -1, -1], ['a behaviour policy', 1, -1], ['a person who owns it', -1, 1], ['evidence, left as it works', 1, 1]];
        parts.forEach(([p, sx, sy], i) => {
          const pa = Math.min(a, win(t, T0 + 1.3 + i * .35, T1));
          text(p, cx + sx * 0, cy - 66 + i * 50, { size: 27, weight: 600, align: 'center', color: i === 2 ? C.amber : C.text, alpha: pa });
        });
        // the CRA reporting cell, as a pipeline
        text("A SKETCH · THE CYBER RESILIENCE ACT'S VULNERABILITY REPORTING", 760, 330, { size: 22, face: 'm', weight: 600, color: C.mute, alpha: win(t, T0 + 2.6, T1) });
        const steps = [
          ['eye', 'watch advisories against the product\'s components'],
          ['graph', "follow the graph from the CRA's article to the product"],
          ['doc', 'draft the early warning, the notification, the final report'],
          ['clock', 'run the clocks'],
          ['person', 'a person approves and sends: a one-way door'],
        ];
        steps.forEach(([ic, s], i) => {
          const at = T0 + 3.0 + i * .9, sa = Math.min(a, win(t, at, T1)), y = 380 + i * 104;
          const last = i === 4;
          card(760, y, 1000, 84, { alpha: sa, stroke: last ? C.amber : C.line, bar: last ? C.amber : C.magenta });
          icon(ic, 810, y + 42, 38, last ? C.amber : C.text, sa);
          text(s, 860, y + 52, { size: 28, weight: last ? 700 : 500, maxW: 760, alpha: sa });
          icon('sign', 1715, y + 42, 32, C.mint, Math.min(sa, win(t, at + .4, T1)) * (last ? 0 : 1));
        });
        text('each step a signed commit', 1760, 930, { size: 26, face: 'm', weight: 500, color: C.mint, align: 'right', alpha: win(t, T0 + 6, T1) });
        text('Reporting obligations since 11 September 2026 · in full from 11 December 2027 · we have not built this cell', 160, 990, { size: 24, face: 'm', weight: 500, color: C.mute, alpha: win(t, T0 + 6.5, T1) });
      }
    }

    // ---------- E: the law as a fractal semantic graph (38.5 - 50.5) ----------
    {
      const T0 = 38.5, T1 = 50.5, a = win(t, T0, T1);
      if (a > 0) {
        text('The law as a *fractal semantic graph*', 160, 200, { size: 62, weight: 800, face: 'd', acc: C.tealhi, alpha: win(t, T0 + .1, T1), rise: 20 });
        // altitudes, from a directive down to a line of code
        const alt = ['a directive', 'a national law', 'a standard', 'a company policy', 'a control', 'a line of code'];
        alt.forEach((n, i) => {
          const at = T0 + .5 + i * .3, na = Math.min(a, win(t, at, T1)), y = 300 + i * 105;
          if (i) line(380, y - 105 + 34, 380, y - 34, { color: C.tealhi, lw: 3, k: out(seg(t, at, at + .4)), alpha: na });
          card(200, y - 32, 360, 64, { alpha: na, r: 32, stroke: C.tealhi });
          text(n, 380, y + 10, { size: 26, weight: 600, align: 'center', alpha: na });
        });
        text('down · up · across · since', 380, 960, { size: 24, face: 'm', weight: 600, color: C.tealhi, align: 'center', alpha: win(t, T0 + 2.5, T1) });
        // the overlap: one control, three laws
        const oa = win(t, T0 + 3.2, T1);
        const cx = 1250, cy = 640;
        const tgt = [['NIS2', 'risk-management measures', 1250, 340], ['CRA', 'secure development requirements', 1640, 800], ['your policy', 'the company\'s own rule', 840, 800]];
        tgt.forEach(([n, s, x, y], i) => {
          const at = T0 + 4.0 + i * .5, ta = Math.min(a, win(t, at, T1));
          line(cx, cy, x, y, { color: C.magenta, lw: 4, k: out(seg(t, at, at + .6)), alpha: ta });
          card(x - 220, y - 55, 440, 110, { alpha: ta, stroke: C.magenta });
          text(n, x, y - 8, { size: 32, weight: 800, face: 'd', align: 'center', alpha: ta });
          text(s, x, y + 32, { size: 22, weight: 500, color: C.mute, align: 'center', alpha: ta });
        });
        line(560, 300 + 4 * 105, cx - 180, cy, { color: C.tealhi, lw: 3, dash: [10, 10], k: out(seg(t, T0 + 3.2, T0 + 4.0)), alpha: oa });
        glow(cx, cy, 200, 'rgba(216,30,191,.5)', oa);
        card(cx - 180, cy - 60, 360, 120, { alpha: oa, fill: '#1a0b1c', stroke: '#fff', lw: 3 });
        text('signed commits with a', cx, cy - 8, { size: 26, weight: 700, align: 'center', alpha: oa });
        text('required review', cx, cy + 26, { size: 26, weight: 700, align: 'center', alpha: oa });
        text('One node, three edges, *one piece of evidence*.', 1250, 990, { size: 34, weight: 700, align: 'center', acc: C.magenta, alpha: win(t, T0 + 6.2, T1) });
        const na = win(t, T0 + 7, T1);
        card(1440, 118, 360, 132, { alpha: na, stroke: C.tealhi, r: 16 });
        H.odo('1,523', 1470, 196, { size: 64, weight: 800, face: 'd', color: C.tealhi, alpha: na }, seg(t, T0 + 7, T0 + 7.8));
        text('nodes in our AI Act graph', 1470, 234, { size: 24, weight: 600, color: C.mute, alpha: na });
      }
    }

    // ---------- F: the agents need rules too (50.5 - 56) ----------
    {
      const T0 = 50.5, T1 = 56, a = win(t, T0, T1);
      if (a > 0) {
        text('And the agents need rules too.', 960, 380, { size: 66, weight: 800, face: 'd', align: 'center', alpha: win(t, T0 + .1, T1), rise: 20 });
        const l = win(t, T0 + 1.2, T1), r = win(t, T0 + 2.0, T1);
        card(360, 480, 560, 230, { alpha: l, bar: C.mint });
        text('BEFORE', 410, 550, { size: 26, face: 'm', weight: 600, color: C.mint, alpha: l });
        text('an Agent Behaviour Policy', 410, 610, { size: 34, weight: 700, face: 'd', maxW: 480, alpha: l });
        card(1000, 480, 560, 230, { alpha: r, bar: C.coral });
        text('AFTER', 1050, 550, { size: 26, face: 'm', weight: 600, color: C.coral, alpha: r });
        text('the classification of incidents', 1050, 610, { size: 34, weight: 700, face: 'd', maxW: 480, alpha: r });
        text('A European approach could ask for both.', 960, 820, { size: 36, weight: 600, align: 'center', color: C.mute, alpha: win(t, T0 + 2.8, T1) });
      }
    }

    // ---------- G: end card (56 - 60) ----------
    {
      const a = win(t, 56, 66.4);
      if (a > 0) {
        glow(960, 470, 650, 'rgba(216,30,191,.25)', a);
        text("Regulation is Europe's superpower.", 960, 440, { size: 80, weight: 800, face: 'd', align: 'center', alpha: a, rise: 20 });
        text('Now it can *scale*.', 960, 540, { size: 80, weight: 800, face: 'd', align: 'center', acc: C.magenta, alpha: win(t, 56.5, 66.4), rise: 20 });
        text("newsroom.sgit.ai · regulation is europe's superpower", 960, 720, { size: 26, face: 'm', weight: 500, color: C.tealhi, align: 'center', alpha: win(t, 57, 66.4) });
      }
    }
  },
});
