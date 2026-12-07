// Clip 1: what we do. The scale of our agent teams and how we govern them.
// Every number on screen is from the talk's article (governing-autonomous-agents) and traced in ../../CLAIMS.md (clip 1).
CLIP('governing', {
  title: 'Governing agents',
  kicker: 'GOVERNING AUTONOMOUS AGENTS · HOW WE GOVERN',
  draft: 'draft v0.2',
  duration: 62,
  accent: '#d81ebf',
  draw(g, tNew, H) {
    // 1b: the old clip's governing beats (21.5 s to 71 s), slowed to 0.8x so the narration fits; scale and licences moved to clip 1a
    const t = 21.5 + tNew / 1.25;
    const { C, text, card, pill, line, glow, icon, win, seg, out, ease, smooth, lerp, clamp, rng } = H;

    // ---------- A: scale (0 - 11.5) ----------
    {
      const T0 = 0, T1 = 11.5, a = win(t, T0 + .1, T1);
      if (a > 0) {
        const N = 250, cx = 1290, cy = 560;
        const shown = Math.round(N * ease(seg(t, .6, 4.2)));
        const lit = seg(t, 5.0, 6.4); // more than 60 at once
        const split = ease(seg(t, 7.6, 9.0)); // accounts as walls
        const r = rng(11);
        for (let i = 0; i < N; i++) {
          const ang = i * 2.39996, rad = 23 * Math.sqrt(i + 1);
          let x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad * .92;
          // when split, nudge each dot away from the walls into its own cell
          const sector = Math.floor(((Math.atan2(y - cy, x - cx) + Math.PI) / (2 * Math.PI)) * 7) % 7;
          const sa = (sector + .5) / 7 * 2 * Math.PI - Math.PI;
          x += Math.cos(sa) * 46 * split; y += Math.sin(sa) * 46 * split;
          if (i >= shown) continue;
          const appear = clamp((shown - i) / 6);
          const isLive = i % 4 === 0 && i < 4 * 62; // 62 live dots
          const pulse = .5 + .5 * Math.sin(t * 3 + i);
          const col = isLive && lit > 0 ? C.magenta : C.tealhi;
          g.globalAlpha = a * appear * (isLive ? lerp(.55, 1, lit) : lerp(.55, .3, lit));
          g.fillStyle = col; g.beginPath(); g.arc(x, y, (isLive ? lerp(6, 8 + pulse * 2, lit) : 6) * appear, 0, 7); g.fill();
          if (isLive && lit > 0) { glow(x, y, 26, 'rgba(216,30,191,.5)', a * lit * pulse * .7); }
          void r;
        }
        g.globalAlpha = 1;
        // walls between accounts
        for (let k = 0; k < 7; k++) {
          const an = k / 7 * 2 * Math.PI - Math.PI;
          line(cx, cy, cx + Math.cos(an) * 470, cy + Math.sin(an) * 440, { color: 'rgba(255,255,255,.35)', lw: 3, k: split, alpha: a * split, dash: [10, 10] });
        }
        // numbers
        text('AT OUR BUSIEST', 160, 330, { size: 28, face: 'm', color: C.mute, track: 4, alpha: win(t, .5, T1) });
        text(`${shown < N ? shown : 'about 250'}`, 160, 480, { size: shown < N ? 170 : 130, weight: 800, face: 'd', alpha: win(t, .6, T1) });
        text('agents, run by one small team', 160, 550, { size: 40, weight: 600, alpha: win(t, 1.2, T1) });
        const l2 = win(t, 5.0, T1);
        text('*more than 60* at once', 160, 650, { size: 52, weight: 800, face: 'd', acc: C.magenta, alpha: l2, rise: 16 });
        const l3 = win(t, 7.6, T1);
        text("across *many people's accounts*, each one a wall", 160, 740, { size: 36, weight: 600, acc: C.tealhi, maxW: 760, alpha: l3, rise: 16 });
        text('Two months. Everything we build is open source.', 160, 880, { size: 30, weight: 500, color: C.mute, alpha: win(t, 9.0, T1) });
      }
    }

    // ---------- B: infographic tiles (11.5 - 21.5) ----------
    {
      const T0 = 11.5, T1 = 21.5, a = win(t, T0, T1);
      if (a > 0) {
        text('Running agent teams *in the open*', 160, 200, { size: 62, weight: 800, face: 'd', acc: C.magenta, alpha: win(t, T0 + .1, T1), rise: 20 });
        const tiles = [
          { n: 1, unit: 'key per agent', sub: 'every commit signed, with the session it came from', ic: 'key', col: C.magenta },
          { n: 50, pre: 'more than ', unit: 'sub-agents', sub: "started by the newsroom's own session, by October", ic: 'branch', col: C.tealhi },
          { n: 106, unit: 'hand-overs', sub: 'to fresh sessions, in 147 sessions (one team)', ic: 'doc', col: C.amber },
          { n: 5, unit: 'agents on a decision panel', sub: 'each signs its opinion with its own key', ic: 'person', col: C.mint },
          { n: 100, unit: 'agents stopped', sub: "across six people's accounts", ic: 'stop', col: C.coral },
          { n: 99.4, dec: 1, suf: '%', unit: 'of tokens', sub: 'a long session spent re-reading itself (11 Nov)', ic: 'eye', col: C.lilac },
        ];
        tiles.forEach((tl, i) => {
          const x = 160 + (i % 3) * 540, y = 290 + Math.floor(i / 3) * 330, at = T0 + .6 + i * .55;
          const ta = Math.min(a, win(t, at, T1)), dy = (1 - out(seg(t, at, at + .6))) * 40;
          card(x, y + dy, 500, 290, { alpha: ta, bar: tl.col });
          icon(tl.ic, x + 446, y + dy + 56, 44, tl.col, ta * .9);
          const k = ease(seg(t, at + .2, at + 1.6));
          const v = tl.n * k, num = (tl.dec ? v.toFixed(tl.dec) : Math.round(v)) + (tl.suf || '');
          text((tl.pre || ''), x + 40, y + dy + 70, { size: 26, weight: 600, color: C.mute, alpha: ta });
          text(num, x + 40, y + dy + 150, { size: 96, weight: 800, face: 'd', color: tl.col, alpha: ta });
          text(tl.unit, x + 40, y + dy + 198, { size: 32, weight: 700, maxW: 430, alpha: ta });
          text(tl.sub, x + 40, y + dy + 240, { size: 22, weight: 500, color: C.mute, maxW: 430, lh: 1.25, alpha: ta });
        });
      }
    }

    // ---------- C: mandate and reach (21.5 - 31) ----------
    {
      const T0 = 21.5, T1 = 31, a = win(t, T0, T1);
      if (a > 0) {
        text('Mandate, and *reach*', 160, 200, { size: 64, weight: 800, face: 'd', acc: C.magenta, alpha: win(t, T0 + .1, T1), rise: 20 });
        const cx = 1300, cy = 600;
        const rk = out(seg(t, T0 + 1.6, T0 + 3.2));
        // reach: a big field
        g.save(); g.globalAlpha = a * rk;
        g.fillStyle = 'rgba(216,30,191,.13)'; g.strokeStyle = C.magenta; g.lineWidth = 3;
        g.beginPath(); g.ellipse(cx, cy, 440 * rk, 330 * rk, 0, 0, 7); g.fill(); g.stroke(); g.restore();
        // the gap, hatched
        const gk = seg(t, T0 + 3.4, T0 + 4.4);
        if (gk > 0) {
          g.save(); g.beginPath(); g.ellipse(cx, cy, 440, 330, 0, 0, 7); g.clip();
          g.strokeStyle = `rgba(216,30,191,${.35 * gk * a})`; g.lineWidth = 2;
          for (let x = -400; x < 1200; x += 26) { g.beginPath(); g.moveTo(cx - 600 + x, cy - 400); g.lineTo(cx - 600 + x + 500, cy + 400); g.stroke(); }
          g.restore();
        }
        const mk = out(seg(t, T0 + .8, T0 + 1.8));
        g.save(); g.globalAlpha = a * mk; g.fillStyle = '#0b1a2a'; g.strokeStyle = C.tealhi; g.lineWidth = 4;
        g.beginPath(); g.ellipse(cx - 120, cy + 70, 140 * mk, 110 * mk, 0, 0, 7); g.fill(); g.stroke(); g.restore();
        text('MANDATE', cx - 120, cy + 60, { size: 28, face: 'm', weight: 600, color: C.tealhi, align: 'center', alpha: a * mk });
        text('what it was asked', cx - 120, cy + 100, { size: 26, weight: 500, color: C.text, align: 'center', alpha: a * mk });
        text('REACH', cx + 200, cy - 190, { size: 28, face: 'm', weight: 600, color: C.magenta, align: 'center', alpha: a * rk });
        text('what its keys and tools can do', cx + 200, cy - 150, { size: 28, weight: 500, align: 'center', alpha: a * rk });
        card(cx + 60, cy + 40, 340, 104, { alpha: Math.min(a, gk), fill: 'rgba(0,0,0,.78)', stroke: C.magenta, r: 14 });
        text('the gap is where\nthe risk lives', cx + 230, cy + 84, { size: 32, weight: 800, face: 'd', color: C.text, align: 'center', lh: 1.1, alpha: Math.min(a, gk) });
        // the example
        const ea = win(t, T0 + 4.6, T1);
        text('Our own site factory', 160, 380, { size: 30, face: 'm', weight: 600, color: C.mute, alpha: ea });
        text('*Asked:* create one repository and make one DNS change.', 160, 460, { size: 36, weight: 600, acc: C.tealhi, maxW: 640, alpha: ea, rise: 12 });
        text('*Could:* delete any repository in the organisation, and change or delete any CNAME in the zone.', 160, 600, { size: 36, weight: 600, acc: C.magenta, maxW: 640, alpha: win(t, T0 + 5.6, T1), rise: 12 });
      }
    }

    // ---------- D: what stands in the gap (31 - 40) ----------
    {
      const T0 = 31, T1 = 40, a = win(t, T0, T1);
      if (a > 0) {
        text('What stands in the gap?', 160, 200, { size: 64, weight: 800, face: 'd', alpha: win(t, T0 + .1, T1), rise: 20 });
        const rows = [
          ['nothing', 'x', C.coral],
          ['an expectation: a rule in prose only the agent keeps', 'q', C.amber],
          ["a setting the agent's own account can switch off", 'gear', C.amber],
          ['a boundary, enforced above the grant, out of its reach', 'lock', C.mint],
        ];
        rows.forEach(([r, ic, col], i) => {
          const at = T0 + .7 + i * .7, ra = Math.min(a, win(t, at, T1)), dx = (1 - out(seg(t, at, at + .5))) * -50;
          const y = 290 + i * 120, last = i === 3;
          card(160 + dx, y, 1180, 96, { alpha: ra, stroke: last ? C.mint : C.line, lw: last ? 3 : 2, bar: col });
          icon(ic, 230 + dx, y + 48, 44, col, ra);
          text(r, 290 + dx, y + 60, { size: 32, weight: last ? 700 : 500, maxW: 1020, alpha: ra });
        });
        const ca = win(t, T0 + 3.8, T1);
        text('Only the last one is a *control*.', 1400, 700, { size: 40, weight: 800, face: 'd', acc: C.mint, maxW: 400, alpha: ca });
        const ex = win(t, T0 + 4.8, T1);
        card(160, 790, 1600, 140, { alpha: ex, fill: 'rgba(255,191,71,.06)', stroke: 'rgba(255,191,71,.5)' });
        text('2 NOVEMBER', 200, 850, { size: 24, face: 'm', weight: 600, color: C.amber, alpha: ex });
        text('A conductor\'s policy said never push to main. Asked for "a major release via main", it pushed. The barrier was an expectation.', 420, 846, { size: 28, weight: 500, maxW: 1300, lh: 1.3, alpha: ex });
      }
    }

    // ---------- E: the three questions (40 - 49) ----------
    {
      const T0 = 40, T1 = 49, a = win(t, T0, T1);
      if (a > 0) {
        text('Three questions, *our answers*', 160, 200, { size: 64, weight: 800, face: 'd', acc: C.magenta, alpha: win(t, T0 + .1, T1), rise: 20 });
        const qs = [
          ['Who is responsible?', 'A person or a company, always. An agent can carry a key and a mandate, but it cannot be accountable.', 'person', C.magenta],
          ['How do you audit at machine speed?', "Evidence is a by-product of the work: signed, in files, in public. An agent's logs are a self-report.", 'sign', C.tealhi],
          ['What keeps agents inside their boundaries?', 'Boundaries above the agent, tiered by what an action can reach and whether it can be undone. Deny by default.', 'shield', C.mint],
        ];
        qs.forEach(([q, ans, ic, col], i) => {
          const x = 160 + i * 540, at = T0 + .7 + i * 1.6, qa = Math.min(a, win(t, at, T1)), dy = (1 - out(seg(t, at, at + .6))) * 40;
          card(x, 290 + dy, 500, 560, { alpha: qa, bar: col });
          icon(ic, x + 70, 370 + dy, 60, col, qa);
          const h = text(q, x + 40, 470 + dy, { size: 40, weight: 800, face: 'd', maxW: 430, alpha: qa });
          text(ans, x + 40, 470 + h + 30 + dy, { size: 28, weight: 500, color: C.text, maxW: 430, lh: 1.3, alpha: Math.min(a, win(t, at + .5, T1)) });
        });
      }
    }

    // ---------- E2: accountable all the way up (49 - 58) ----------
    {
      const T0 = 49, T1 = 58, a = win(t, T0, T1);
      if (a > 0) {
        text('Accountable, *all the way up*', 160, 200, { size: 64, weight: 800, face: 'd', acc: C.magenta, alpha: win(t, T0 + .1, T1), rise: 20 });
        // left: licences to operate (now in clip 1a; hidden here)
        const la = 0;
        text('NO LICENCE, NO WORK · 6 DECEMBER', 160, 300, { size: 24, face: 'm', weight: 600, color: C.tealhi, alpha: la });
        const rev = ['joiners and leavers', 'behaviour policies', 'security', 'budget'];
        rev.forEach((r, i) => {
          const at = T0 + .8 + i * .35, ra = 0, y = 340 + i * 82;
          card(160, y, 330, 64, { alpha: ra, r: 32, stroke: C.tealhi });
          icon('sign', 196, y + 32, 28, C.tealhi, ra);
          text(r, 230, y + 42, { size: 24, weight: 600, alpha: ra });
          line(490, y + 32, 560, 480, { color: C.tealhi, lw: 2, k: out(seg(t, at + .3, at + .8)), alpha: ra });
        });
        const ma = 0;
        card(560, 410, 250, 140, { alpha: ma, stroke: C.mint, lw: 3 });
        icon('key', 610, 455, 40, C.mint, ma);
        text('the maestro', 650, 466, { size: 24, weight: 700, alpha: ma });
        text('signs the licence', 590, 520, { size: 24, weight: 500, color: C.mute, alpha: ma });
        const sa = 0;
        const k = ease(seg(t, T0 + 3.0, T0 + 4.4));
        text(String(Math.round(9 * k)), 160, 780, { size: 110, weight: 800, face: 'd', color: C.mint, alpha: sa });
        text('licences to six agents in the first 12.5 hours, every one with conditions; one withheld', 300, 730, { size: 26, weight: 500, maxW: 520, lh: 1.3, alpha: sa });
        text('It caught a cost line under-reported by more than a third.', 160, 870, { size: 24, weight: 500, color: C.mute, maxW: 680, alpha: 0 });
        // right: no deny button
        const ra2 = win(t, T0 + 4.0, T1);
        text('THERE IS NO DENY BUTTON', 160, 300, { size: 24, face: 'm', weight: 600, color: C.amber, alpha: ra2 });
        const doors = [['Accept', 'for a stated interval', C.amber], ['Fund', 'the work that reduces it', C.tealhi], ['Fix', 'so it stops being true', C.mint]];
        doors.forEach(([d, sub, col], i) => {
          const at = T0 + 4.3 + i * .35, da = Math.min(a, win(t, at, T1)), x = 160 + i * 260;
          card(x, 340, 240, 170, { alpha: da, bar: col });
          text(d, x + 30, 410, { size: 40, weight: 800, face: 'd', color: col, alpha: da });
          text(sub, x + 30, 452, { size: 26, weight: 500, color: C.mute, maxW: 200, lh: 1.15, alpha: da });
        });
        // floors: silence escalates
        const floors = ['the agent', 'its operator', 'the business owner', 'the C-level'];
        const up = seg(t, T0 + 5.6, T0 + 8.0);
        floors.forEach((f, i) => {
          const y = 880 - i * 80, fa = Math.min(a, win(t, T0 + 5.2 + i * .15, T1));
          const lit = up * 4 > i;
          card(1000, y - 40, 500, 60, { alpha: fa, r: 10, stroke: lit ? C.amber : C.line, fill: lit ? 'rgba(255,191,71,.10)' : undefined });
          text(f, 1030, y + 2, { size: 28, weight: 600, alpha: fa });
        });
        line(1560, 880, 1560, 640, { color: C.amber, lw: 5, k: up, alpha: a });
        text('Silence escalates.', 1590, 760, { size: 32, weight: 800, face: 'd', color: C.amber, maxW: 240, alpha: win(t, T0 + 6.4, T1) });
      }
    }

    // ---------- F: one brake (58 - 66) ----------
    {
      const T0 = 58, T1 = 66, a = win(t, T0, T1);
      if (a > 0) {
        text('One brake: *HOLD.md*', 160, 200, { size: 64, weight: 800, face: 'd', acc: C.coral, alpha: win(t, T0 + .1, T1), rise: 20 });
        text('A single file stops every agent on every account at its next step.', 160, 270, { size: 30, weight: 500, color: C.mute, alpha: win(t, T0 + .5, T1) });
        // six accounts, a hundred agents
        const stop = seg(t, T0 + 2.0, T0 + 4.5);
        for (let acc = 0; acc < 6; acc++) {
          const x = 160 + (acc % 3) * 300, y = 360 + Math.floor(acc / 3) * 280;
          card(x, y, 270, 250, { alpha: a * win(t, T0 + .6 + acc * .12, T1), stroke: 'rgba(255,255,255,.25)', r: 14 });
          const n = acc < 4 ? 17 : 16; // 4 x 17 + 2 x 16 = 100
          for (let i = 0; i < n; i++) {
            const dx = x + 38 + (i % 5) * 48, dy = y + 50 + Math.floor(i / 5) * 48;
            const when = (acc * 17 + i) / 100; // each hears the order at its own time
            const off = stop > when;
            g.globalAlpha = a * win(t, T0 + .6 + acc * .12, T1); g.fillStyle = off ? '#3a3550' : C.tealhi;
            g.beginPath(); g.arc(dx, dy, 13, 0, 7); g.fill();
            if (off) { g.strokeStyle = C.coral; g.lineWidth = 3; g.beginPath(); g.moveTo(dx - 6, dy); g.lineTo(dx + 6, dy); g.stroke(); }
          }
        }
        g.globalAlpha = 1;
        text('9 November: 100 agents, 6 accounts. The Big Stop was a message.', 160 + 435, 940, { size: 26, face: 'm', weight: 500, color: C.mute, align: 'center', alpha: win(t, T0 + 1, T1) });
        text('Since 12 November, a stop is a file.', 160 + 435, 980, { size: 26, face: 'm', weight: 600, color: C.coral, align: 'center', alpha: win(t, T0 + 1.6, T1) });
        // timings
        const ta = win(t, T0 + 3.0, T1);
        text('Pausing took', 1150, 420, { size: 30, weight: 500, color: C.mute, alpha: ta });
        text('seconds', 1150, 500, { size: 72, weight: 800, face: 'd', color: C.mint, alpha: ta });
        const tb = win(t, T0 + 4.0, T1);
        text('Hearing the order took', 1150, 600, { size: 30, weight: 500, color: C.mute, alpha: tb });
        text('5 min to *2 h 36 min*', 1150, 680, { size: 64, weight: 800, face: 'd', acc: C.coral, alpha: tb });
        text('Since 2 December our conductors are woken by messages, not timers.', 1150, 780, { size: 28, weight: 500, maxW: 640, alpha: win(t, T0 + 5.0, T1) });
      }
    }

    // ---------- G: end card (66 - 71) ----------
    {
      const a = win(t, 66, 71.4);
      if (a > 0) {
        glow(960, 470, 650, 'rgba(216,30,191,.25)', a);
        text('Governing autonomous agents', 960, 450, { size: 88, weight: 800, face: 'd', align: 'center', alpha: a, rise: 20 });
        text("An Agent Behaviour Policy: the mandate, the real reach, and what holds every row of the gap.", 960, 550, { size: 34, weight: 500, color: C.mute, align: 'center', maxW: 1300, alpha: win(t, 66.5, 71.4) });
        text('newsroom.sgit.ai · governing autonomous agents · abp.sgit.ai', 960, 720, { size: 26, face: 'm', weight: 500, color: C.tealhi, align: 'center', alpha: win(t, 67, 71.4) });
      }
    }
  },
});
