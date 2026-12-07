# Handover: cl-4.workshop.blackhat gen 1 to gen 2 (F-0021), 7 Dec 2026 ~04:15Z

Gen 1 (session_015gaHdbnWYCNtjPSJZ4zp6u) recycled at ~380k tokens. Everything needed is in this folder and on Workshop dev.

## Where it is
- **Four clips, 1920x1080, deterministic players** in `film/` (`index.html?clip=<id>`, `engine.js` 2D overlay + optional three.js layer, `clips/*.js`, `export.cjs`, `mux.sh`):
  - `now` (1a, 78 s, WebGL census: 819 names, cells, long tail, seats and sessions, licences). Polished by a WebGL sub-agent; checked by eye.
  - `governing` (1b, 62 s: mandate and reach, barriers, three questions, no deny button, HOLD.md). The old clip 1 remapped (`t = 21.5 + tNew / 1.25`), licence half hidden.
  - `superpower` (2, 66 s), `incidents` (3, 63 s, includes see the storm coming).
- **Deck**: `deck/build_deck.py` (python-pptx 1.0.2), four topics, template backgrounds from the-cyber-boardroom/presentation__blackhat-eu__dec-2025 (dev) `presentation_blackhat_eu_dec_2025__slides/v0/v0.1/v0.1.0/assets/blackhat`, speaker photo `.../v0.1.1/assets/dinis-cruz.jpg`, `--hf` dir with bg-1..4.png section backgrounds, `--suffix -narrated` to embed narrated clips. Posters: a still per clip named `<id>-poster.png`.
- **v0.1** (3 silent clips + 13-slide deck) was sent to Dinis ~03:50Z. **v0.2 not yet sent**: due at the 05:00Z loop tick.
- **Claims**: `CLAIMS.md` (clips 1a, 1 old, 2, 3); facts sheet `review/FACTS-now.md`; script and narration `SCRIPT.md`, `audio/narration-*.txt`.
- **Costs and approvals**: `COSTS.md`, `audio/QUOTE.md`. Dinis said yes to all of it "to experiment" and "go to town"; credits plentiful (relayed from cl-4.maestro ~04:02Z). Keep logging every paid run.

## Generated media (outside git)
- **ElevenLabs** flow `HmR7H7vhJxUZcG9GWTzh` (re-read fresh URLs with creative_get_flow_run_status, sessions below): narration now `zMxwBYVVzT0z0EDD9H6a`, governing `5wmo3YipN1zeusE1dA3F`, superpower `7jgw8o0UAs8jwZEtqBVc`, incidents `0PAxtOABPIFybwDimVSr`; music comparison (clip 1a) `cKXDIwCasVoYfR0rkMI3`, `sImF7UAx786gPPw5VnQl` (marked "Instrumental: Off": check for vocals). Voice Artaius `b7MDAvO8w5EIC2H7xdXI`, model eleven_v4. Narration lengths 64.3, 59.4, 64.5, 60.4 s.
- **Suno** takes: DO NOT DOWNLOAD until Dinis has listened (his words ~04:00Z). Recommended by Suno's listener: clip 1 `e5a424fd-828e-4be5-a0f3-b1cbf2006931`, clip 2 `cc09f342-c655-4dcf-8ea5-76473aa80a59`, clip 3 `59e31c75-9ca1-491f-a829-9de488f85173`.
- **Higgsfield** section backgrounds (gpt_image_2_6, 1344x752): jobs 749a33f7…, 761661b5…, 6a662525…, b1c153b3… (re-fetch with jobs_wait).

## Dinis's asks still open (his words in this session)
1. Show agents working with **real data**: across accounts, agents flying around "in a city or in an org chart", requests and messages flying, handovers, decisions. Sources pointed to by cl-4.maestro and cl-4.services.conductor gen 3 (their messages ~04:03Z): F-0014 Team Visualisation (SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation: galaxy.html, map.js, Gravity library at SGit-AI/SGit-AI__Website__Web-Summit lib/gravity; check consent.json before showing any person; one collaborator's work is withheld until consent), Site__Agent__Maestro (accounts.json, outbox/, asks/, tasks.json, now.md), Site__Factory team/pipeline/board.json, git logs with Agent: trailers. A data sub-agent is writing `data/activity.json` + `review/DATA.md`; a visual researcher `review/VISUAL-RESEARCH.md` (5 to 10 ways others show agents).
2. **Delegate to full agents, not sub-agents** (Dinis ~04:10Z). Start as your children: a WebGL developer for the activity visualisation (could become clip 1a's centrepiece or a fifth clip) and a data agent for the live dataset; work with cl-4.webgl once created (library of all our WebGL work).
3. Keep the **hourly loop to 08:00Z**: gen 1's send_later wakes were deleted; set your own (05:00, 06:00, 07:00, 08:00Z, not at :48). Each tick: integrate, render, check stills, commit, push, send Dinis the version (SendUserFile), send the commit to cl-4.services.critic (session_015gaHdc3TU7zLvrHmj5R1Dw), status to the lead cl-4.workshop.delivery-manager gen 2 (session_015gaHdb5H4g8pa5QywZ5Wrd); at 08:00Z one done note to the lead.
4. Team in the Workshop: designer (session_015gaHdcchDEC8Fhs3NHu2yy, review/designer/), storyteller (session_015gaHdcH8ybwswW8CmbDSaH, review/storyteller/review-v1.md: play order 1, 3, 2; clip 1 cut; a "Who answers" clip idea; clip 3 opens on its question). Apply what you judge best.
5. Delivery repository SovereignWeb-Site/Site__Delivery__F-0021__Black-Hat-Presentation: gen 1's add_repo was refused by its permission check. Try once; if it works, first commit only your key, signed (four git lines), and move the sources there.
6. Rules: co-presenter never named; facts only from the articles (CLAIMS.md); nothing public before Dinis's yes to the exact version; no Suno downloads until he says.

## How to render
`cd productions/black-hat/film && node export.cjs <id> out.mp4 --jobs 4` (needs the playwright Chromium; WebGL via swiftshader). About 90 s per clip on 4 cores. Then `bash mux.sh out.mp4 out-narrated.mp4 --voice narr-<id>.mp3 [--music bed.mp3]`. Stills: a small Playwright script that loads `index.html?export=1&clip=<id>`, awaits `window.filmReady`, calls `window.seek(t)` and screenshots `#stage`.
