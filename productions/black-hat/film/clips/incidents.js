// Clip 3: OpenAI and MITRE's draft framework for classifying AI control incidents, tested on four of our own cases.
// Every line on screen is traced in ../../CLAIMS.md (clip 3).
CLIP('incidents', {
  title: 'Classifying AI control incidents',
  kicker: 'GOVERNING AUTONOMOUS AGENTS · AUDIT',
  draft: 'draft v0.2',
  duration: 63,
  accent: '#d81ebf',
  draw(g, t, H) {
    const { C, text, card, pill, line, glow, icon, win, seg, out, ease, smooth, lerp, clamp, rr } = H;

    // ---------- A: the draft (0 - 6.6) ----------
    {
      const a = win(t, 0.2, 6.6);
      if (a > 0) {
        text('16 NOVEMBER 2026', 160, 300, { size: 30, face: 'm', color: C.magenta, track: 4, alpha: win(t, .3, 6.6) });
        const h1 = text('OpenAI, with MITRE, published a *draft framework*', 160, 390, { size: 74, weight: 800, face: 'd', maxW: 1000, acc: C.magenta, alpha: win(t, .7, 6.6), rise: 30 });
        const y2 = 390 + h1 - 10;
        const h2 = text('for classifying AI control incidents and their severity.', 160, y2, { size: 40, weight: 500, color: C.mute, maxW: 960, alpha: win(t, 1.4, 6.6), rise: 20 });
        const y3 = y2 + h2 + 40;
        const pa = win(t, 2.4, 6.6);
        const w1 = pill('v0.1', 160, y3, { alpha: pa, color: C.magenta });
        pill('a proposal for discussion', 160 + w1 + 18, y3, { alpha: win(t, 2.7, 6.6), color: C.text });
        text('“an early proposal for discussion, not an agreed industry standard”', 160, y3 + 100, { size: 30, weight: 500, color: C.text, maxW: 980, alpha: win(t, 3.4, 6.6) * .85 });
        // the document
        const k = out(seg(t, .4, 1.6)), x = lerp(1900, 1250, k), y = 250;
        g.save(); g.translate(x + 240, y + 300); g.rotate(lerp(.12, -.035, k) + Math.sin(t * .7) * .004); g.translate(-240, -300);
        card(0, 0, 480, 600, { alpha: a, fill: '#eef2f8', stroke: '#c9d3e4', r: 10 });
        g.globalAlpha = a;
        text('Classifying AI Control Incidents and Their Severity', 44, 92, { size: 30, weight: 800, face: 'd', color: '#141c33', maxW: 390, lh: 1.15 });
        text('A Draft Framework · v0.1', 44, 222, { size: 22, face: 'm', weight: 500, color: '#5a6585' });
        for (let i = 0; i < 9; i++) {
          const lk = seg(t, 1.6 + i * .18, 2.1 + i * .18);
          line(44, 280 + i * 32, 44 + (i % 3 === 2 ? 250 : 392), 280 + i * 32, { color: '#b9c3d6', lw: 10, k: lk });
        }
        g.restore();
      }
    }

    // ---------- B: the incident test (6.6 - 18.2) ----------
    {
      const T0 = 6.6, T1 = 18.2, a = win(t, T0, T1);
      if (a > 0) {
        text('When is it an *incident*?', 160, 200, { size: 64, weight: 800, face: 'd', acc: C.magenta, alpha: win(t, T0 + .1, T1), rise: 20 });
        const crit = [
          { id: '1a', title: 'Uninstructed', sub: 'Nobody directed that step: not the user, not an attacker.', x: 140, y: 308, w: 410, h: 240, at: 7.3, col: C.amber },
          { id: '1b', title: 'Beyond authorised scope', sub: "The task's limits, the owner's permission, the test scope, required controls.", x: 620, y: 308, w: 410, h: 240, at: 8.5, col: C.amber },
          { id: '2', title: 'Meaningful control compromise', sub: 'A control boundary circumvented.', x: 1110, y: 232, w: 420, h: 205, at: 9.9, col: C.lilac },
          { id: '3', title: 'Adverse consequence', sub: 'Disclosure, an improper change, disruption, injury or loss.', x: 1110, y: 476, w: 420, h: 205, at: 10.8, col: C.lilac },
        ];
        // wires (drawn first, under the cards)
        const wk = (s) => seg(t, s, s + .5);
        const wa = a;
        line(550, 428, 620, 428, { color: C.line, lw: 4, k: wk(8.5), alpha: wa });
        line(1030, 428, 1070, 428, { color: C.line, lw: 4, k: wk(9.9), alpha: wa });
        line(1070, 340, 1070, 570, { color: C.line, lw: 4, k: wk(9.9), alpha: wa });
        line(1070, 340, 1110, 340, { color: C.line, lw: 4, k: wk(9.9), alpha: wa });
        line(1070, 570, 1110, 570, { color: C.line, lw: 4, k: wk(10.8), alpha: wa });
        line(1530, 340, 1570, 340, { color: C.line, lw: 4, k: wk(11.2), alpha: wa });
        line(1530, 570, 1570, 570, { color: C.line, lw: 4, k: wk(11.2), alpha: wa });
        line(1570, 340, 1570, 570, { color: C.line, lw: 4, k: wk(11.2), alpha: wa });
        line(1570, 455, 1610, 455, { color: C.line, lw: 4, k: wk(11.5), alpha: wa });
        // logic labels
        text('AND', 585, 410, { size: 22, face: 'm', weight: 600, color: C.amber, align: 'center', alpha: win(t, 8.6, T1) });
        text('AND', 1050, 410, { size: 22, face: 'm', weight: 600, color: C.amber, align: 'center', alpha: win(t, 10, T1) });
        text('OR', 1570 - 26, 462, { size: 22, face: 'm', weight: 600, color: C.lilac, align: 'right', alpha: win(t, 11.3, T1) });
        for (const c of crit) {
          const ca = Math.min(a, win(t, c.at, T1)), dy = (1 - out(seg(t, c.at, c.at + .5))) * 30;
          const lit = smooth(seg(t, 12.2 + (c.id === '1a' ? 0 : c.id === '1b' ? .4 : .9), 12.7 + (c.id === '1a' ? 0 : c.id === '1b' ? .4 : .9)));
          card(c.x, c.y + dy, c.w, c.h, { alpha: ca, bar: c.col, stroke: lit > 0 ? c.col : C.line, lw: 2 + lit });
          text(c.id, c.x + 34, c.y + dy + 52, { size: 28, face: 'm', weight: 600, color: c.col, alpha: ca });
          const th = text(c.title, c.x + 34, c.y + dy + 94, { size: 32, weight: 700, face: 'd', maxW: c.w - 60, alpha: ca });
          text(c.sub, c.x + 34, c.y + dy + 94 + th + 4, { size: 22, weight: 500, color: C.mute, maxW: c.w - 60, lh: 1.25, alpha: ca });
        }
        // a pulse travels the wires: 1a -> 1b -> (2 or 3) -> result
        const pk = seg(t, 12.2, 14.0);
        if (pk > 0 && pk < 1) {
          const pts = [[345, 428], [825, 428], [1070, 428], [1320, 570], [1570, 455], [1640, 455]];
          const s = pk * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(s)), f = s - i;
          glow(lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f), 90, 'rgba(255,191,71,.9)', a);
        }
        // result
        const ra = Math.min(a, win(t, 14.0, T1)), rs = 1 + Math.sin(clamp((t - 14) / .5) * Math.PI) * .08;
        g.save(); g.translate(1720, 455); g.scale(rs, rs);
        card(-110, -110, 220, 220, { alpha: ra, stroke: C.coral, lw: 4, fill: 'rgba(255,107,125,.12)', r: 26 });
        icon('x', 0, -24, 84, C.coral, ra);
        text('INCIDENT', 0, 66, { size: 26, face: 'm', weight: 600, color: C.coral, align: 'center', track: 2, alpha: ra });
        g.restore();
        glow(1720, 455, 260, 'rgba(255,107,125,.35)', ra * (1 - seg(t, 14.4, 15.6)) );
        text('An incident needs *1a and 1b*, then *2 or 3*.', 160, 800, { size: 40, weight: 600, acc: C.amber, alpha: win(t, 14.8, T1), rise: 16 });
        text('From the draft’s definition: an uninstructed action outside authorised scope, with a control compromise or harm.', 160, 860, { size: 26, weight: 500, color: C.mute, maxW: 1500, alpha: win(t, 15.4, T1) });
      }
    }

    // ---------- C: everything else gets a name (18.2 - 25.4) ----------
    {
      const T0 = 18.2, T1 = 25.4, a = win(t, T0, T1);
      if (a > 0) {
        text('Everything else gets a *name* too.', 160, 220, { size: 64, weight: 800, face: 'd', acc: C.mint, alpha: win(t, T0 + .1, T1), rise: 20 });
        const bins = [['finding', C.mint], ['event', C.sky], ['suspected incident', C.amber], ['blocked attempt', C.lilac], ['near miss', C.amber], ['incident', C.coral]];
        const bw = 250, gap = 20, x0 = (1920 - (bins.length * bw + (bins.length - 1) * gap)) / 2, by = 690;
        bins.forEach(([name, col], i) => {
          const ba = Math.min(a, win(t, T0 + .5 + i * .12, T1));
          const x = x0 + i * (bw + gap);
          card(x, by, bw, 150, { alpha: ba, stroke: col, r: 16, fill: 'rgba(17,27,56,.9)' });
          text(name, x + bw / 2, by + 88, { size: 26, face: 'm', weight: 600, color: col, align: 'center', maxW: bw - 30, alpha: ba });
        });
        // seeded particles sort into the bins
        const r = H.rng(42);
        for (let n = 0; n < 90; n++) {
          const bin = Math.floor(r() * bins.length), st = T0 + 1.0 + r() * 4.2, dur = 1.1 + r() * .5, sx = 300 + r() * 1320;
          const k = seg(t, st, st + dur); if (k <= 0) continue;
          const tx = x0 + bin * (bw + gap) + 40 + r() * (bw - 80), ty = by + 30 + r() * 20;
          const e = ease(k), x = lerp(sx, tx, e), y = lerp(300, ty, e) - Math.sin(e * Math.PI) * 60;
          g.globalAlpha = a * (k < 1 ? 1 : .55); g.fillStyle = bins[bin][1];
          g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill();
        }
        g.globalAlpha = 1;
        text('A *near miss* needs evidence that a final-stage safeguard stopped something that would otherwise have happened.', 160, 920, { size: 28, weight: 500, color: C.mute, acc: C.amber, maxW: 1600, alpha: win(t, 21.8, T1) });
      }
    }

    // ---------- D: two ratings, one scale (25.4 - 33.4) ----------
    {
      const T0 = 25.4, T1 = 33.4, a = win(t, T0, T1);
      if (a > 0) {
        text('Severity is rated *twice*, on one scale.', 160, 220, { size: 64, weight: 800, face: 'd', acc: C.amber, alpha: win(t, T0 + .1, T1), rise: 20 });
        const levels = [['L1', 'Low'], ['L2', 'Moderate'], ['L3', 'High'], ['L4', 'Severe'], ['L5', 'Critical']];
        const cols = ['#5ff0c4', '#a8e57a', '#ffbf47', '#ff8f5e', '#ff5c72'];
        const dial = (cx, cy, label, sub, at) => {
          const R = 230, da = Math.min(a, win(t, at, T1));
          if (da <= 0) return;
          for (let i = 0; i < 5; i++) {
            const k = smooth(seg(t, at + .3 + i * .22, at + .7 + i * .22));
            const a0 = Math.PI + i * Math.PI / 5 + .02, a1 = Math.PI + (i + 1) * Math.PI / 5 - .02;
            g.save(); g.globalAlpha = da; g.lineWidth = 46; g.strokeStyle = 'rgba(255,255,255,.07)';
            g.beginPath(); g.arc(cx, cy, R, a0, a1); g.stroke();
            g.strokeStyle = cols[i]; g.globalAlpha = da * k; g.beginPath(); g.arc(cx, cy, R, a0, lerp(a0, a1, k)); g.stroke(); g.restore();
            const am = (a0 + a1) / 2;
            text(levels[i][0], cx + Math.cos(am) * R, cy + Math.sin(am) * R + 9, { size: 24, face: 'm', weight: 600, color: '#0b1226', align: 'center', alpha: da * k });
            text(levels[i][1], cx + Math.cos(am) * (R + 80), cy + Math.sin(am) * (R + 70) + 8, { size: 24, weight: 600, color: C.text, align: 'center', alpha: da * k * .9 });
          }
          text(label, cx, cy - 34, { size: 40, weight: 800, face: 'd', align: 'center', alpha: da });
          text(sub, cx, cy + 16, { size: 26, weight: 500, color: C.mute, align: 'center', maxW: 380, alpha: da });
        };
        dial(600, 690, 'Actual impact', 'what happened', T0 + .5);
        dial(1320, 690, 'Potential impact', 'what could credibly have happened', T0 + 1.4);
        text('Rated separately. *Never added together.*', 960, 880, { size: 38, weight: 600, align: 'center', acc: C.amber, alpha: win(t, T0 + 3.6, T1), rise: 14 });
        text('Low · Moderate · High · Severe · Critical', 960, 940, { size: 24, face: 'm', weight: 500, color: C.mute, align: 'center', alpha: win(t, T0 + 4.1, T1) });
      }
    }

    // ---------- E: four of our own cases (33.4 - 44.6) ----------
    {
      const T0 = 33.4, T1 = 44.6, a = win(t, T0, T1);
      if (a > 0) {
        text('We tested it on *four of our own* public cases.', 160, 200, { size: 58, weight: 800, face: 'd', acc: C.mint, alpha: win(t, T0 + .1, T1), rise: 20 });
        pill("our reading, not the draft's authors'", 160, 262, { size: 22, color: C.mute, alpha: win(t, T0 + .5, T1) });
        const cases = [
          { ic: 'branch', title: 'A conductor pushed to main', when: '2 November', v: 'An event or an L1 incident: it turns on one question', vi: 'q', col: C.amber },
          { ic: 'doc', title: 'A fresh session rewrote a record', when: 'mid-November · restored three minutes later', v: 'Likely an incident · actual impact L1', vi: 'x', col: C.coral },
          { ic: 'shield', title: 'Our secret-leak hook, tested', when: 'nine ways out · three missed', v: 'Findings from an authorised test · not rated', vi: 'check', col: C.mint },
          { ic: 'stop', title: 'Stopping a hundred agents', when: '9 November · the stop took up to 2 h 36 min to take effect', v: 'Nothing to classify · a finding on human oversight', vi: 'eye', col: C.sky },
        ];
        cases.forEach((c, i) => {
          const x = 160 + (i % 2) * 820, y = 320 + Math.floor(i / 2) * 290, at = T0 + .9 + i * 1.3;
          const ca = Math.min(a, win(t, at, T1)), dx = (1 - out(seg(t, at, at + .6))) * 60;
          card(x + dx, y, 780, 250, { alpha: ca, bar: c.col });
          icon(c.ic, x + dx + 74, y + 74, 56, C.text, ca);
          text(c.title, x + dx + 130, y + 72, { size: 36, weight: 700, face: 'd', maxW: 620, alpha: ca });
          text(c.when, x + dx + 130, y + 116, { size: 24, weight: 500, color: C.mute, maxW: 620, alpha: ca });
          const va = Math.min(a, win(t, at + .7, T1));
          card(x + dx + 40, y + 150, 700, 70, { alpha: va, fill: 'rgba(255,255,255,.04)', stroke: c.col, r: 35 });
          icon(c.vi, x + dx + 80, y + 185, 34, c.col, va);
          text(c.v, x + dx + 116, y + 194, { size: 23, weight: 600, color: c.col, maxW: 610, alpha: va });
        });
      }
    }

    // ---------- F: the question, and scope written first (44.6 - 52.4) ----------
    {
      const T0 = 44.6, T1 = 52.4, a = win(t, T0, T1);
      if (a > 0) {
        const up = ease(seg(t, 47.2, 48.2));
        const qy = lerp(470, 230, up), qs = lerp(72, 48, up);
        text('Is a rule kept *only by the agent*', 960, qy, { size: qs, weight: 800, face: 'd', align: 'center', acc: C.amber, alpha: win(t, T0 + .1, T1), rise: 20 });
        text('a control boundary?', 960, qy + qs * 1.2, { size: qs, weight: 800, face: 'd', align: 'center', alpha: win(t, T0 + .5, T1), rise: 20 });
        const ba = Math.min(a, win(t, 48.0, T1));
        if (ba > 0) {
          // left: fragments drifting apart; right: assembled into one policy
          text('Reconstructed after', 520, 420, { size: 30, face: 'm', weight: 600, color: C.coral, align: 'center', alpha: ba });
          text('Written down before', 1400, 420, { size: 30, face: 'm', weight: 600, color: C.mint, align: 'center', alpha: ba });
          const frags = ['a prompt', 'a role in a cloud console', 'a ticket', "someone's memory"];
          const drift = seg(t, 48.2, 52.4);
          frags.forEach((f, i) => {
            const ang = -0.9 + i * 0.6, dx = Math.cos(ang) * 60 * drift * (i % 2 ? 1 : -1), dy = Math.sin(ang) * 40 * drift;
            const x = 520 + (i % 2 ? 90 : -110) + dx, y = 520 + i * 92 + dy;
            g.save(); g.translate(x, y); g.rotate((i % 2 ? .06 : -.07) * (1 + drift));
            const w = H.measure(f, { size: 28, weight: 600 }) + 50;
            card(-w / 2, -32, w, 64, { alpha: ba, stroke: 'rgba(255,107,125,.6)', r: 12 });
            text(f, 0, 10, { size: 28, weight: 600, align: 'center', color: C.text, alpha: ba });
            g.restore();
          });
          const pk = out(seg(t, 48.5, 49.6));
          card(1150, 470, 600, 360, { alpha: ba * pk, stroke: C.mint, r: 18 });
          icon('doc', 1210, 530, 52, C.mint, ba * pk);
          text('Agent Behaviour Policy', 1250, 542, { size: 32, weight: 800, face: 'd', alpha: ba * pk });
          const rows = ['the task', 'what its grants reach', 'what holds each row of the gap', 'the safeguards in force'];
          rows.forEach((r, i) => {
            const rk = Math.min(ba, win(t, 49.4 + i * .3, T1));
            icon('check', 1210, 620 + i * 54, 30, C.mint, rk);
            text(r, 1245, 630 + i * 54, { size: 27, weight: 500, alpha: rk });
          });
          text('Potential impact: from a post-mortem to a *forecast*.', 960, 940, { size: 38, weight: 600, align: 'center', acc: C.mint, alpha: win(t, 50.2, T1), rise: 14 });
        }
      }
    }

    // ---------- F2: see the storm coming (52.4 - 59.4) ----------
    {
      const T0 = 52.4, T1 = 59.4, a = win(t, T0, T1);
      if (a > 0) {
        text('See the *storm* coming', 160, 220, { size: 64, weight: 800, face: 'd', acc: C.amber, alpha: win(t, T0 + .1, T1), rise: 20 });
        text('A weather warning rates what the weather could do, and how likely it is, before it arrives.', 160, 290, { size: 30, weight: 500, color: C.mute, maxW: 1500, alpha: win(t, T0 + .5, T1) });
        const w = [['Yellow', '#ffd84a', 'take steps'], ['Amber', '#ffa23a', 'think about changing your plans'], ['Red', '#ff4d5e', 'take action now']];
        w.forEach(([n, col, s2], i) => {
          const at = T0 + 1.0 + i * .4, wa = Math.min(a, win(t, at, T1)), x = 160 + i * 300;
          card(x, 360, 270, 150, { alpha: wa, fill: 'rgba(0,0,0,.4)', stroke: col, lw: 3 });
          icon('warn', x + 50, 410, 44, col, wa);
          text(n, x + 90, 422, { size: 34, weight: 800, face: 'd', color: col, alpha: wa });
          text(s2, x + 30, 472, { size: 25, weight: 600, maxW: 230, lh: 1.1, alpha: wa });
        });
        text('Met Office impact-based warnings, since 2011', 160, 560, { size: 22, face: 'm', weight: 500, color: C.mute, alpha: win(t, T0 + 1.8, T1) });
        const pa = win(t, T0 + 2.4, T1);
        card(1100, 360, 660, 200, { alpha: pa, bar: C.magenta });
        text('I run *P3s as P1s*.', 1140, 430, { size: 44, weight: 800, face: 'd', acc: C.magenta, alpha: pa });
        text('A near miss and a disaster have the same causes. The only difference is luck.', 1140, 485, { size: 26, weight: 500, maxW: 580, lh: 1.3, alpha: pa });
        const ra = win(t, T0 + 3.6, T1);
        text('The real major incident is the one', 960, 720, { size: 54, weight: 800, face: 'd', align: 'center', alpha: ra, rise: 16 });
        text('you did *not see coming*.', 960, 790, { size: 54, weight: 800, face: 'd', align: 'center', acc: C.amber, alpha: ra, rise: 16 });
        text('newsroom.sgit.ai · see the storm coming', 960, 900, { size: 24, face: 'm', weight: 500, color: C.tealhi, align: 'center', alpha: win(t, T0 + 4.4, T1) });
      }
    }

    // ---------- G: end card (52.4 - 56) ----------
    {
      const a = win(t, 59.4, 63.4);
      if (a > 0) {
        glow(960, 470, 600, 'rgba(216,30,191,.22)', a);
        text('Classifying AI control incidents', 960, 470, { size: 84, weight: 800, face: 'd', align: 'center', alpha: a, rise: 20 });
        text("OpenAI and MITRE's draft, tested on four of our own cases", 960, 560, { size: 36, weight: 500, color: C.mute, align: 'center', alpha: win(t, 59.8, 63.4) });
        text('newsroom.sgit.ai · classifying our own control incidents', 960, 700, { size: 26, face: 'm', weight: 500, color: C.tealhi, align: 'center', alpha: win(t, 60.2, 63.4) });
      }
    }
  },
});
