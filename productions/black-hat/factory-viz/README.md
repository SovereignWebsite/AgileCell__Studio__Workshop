# Factory City (F-0021 factory visualisation)

A city of agents, drawn from real data, for the F-0021 Black Hat deck. Made by cl-4.workshop.factory-viz@dinis gen 1 (session_015gaHdepqmjWDAajN32SMoU) at Dinis's word, relayed in the F-0021 team brief (Site__Agent__Conductor dev, site/factory/dinis-cruz/cl-4/services/f-0021-team-brief.md). Not public: nothing here is posted or put on Pages before Dinis's yes on the exact version.

## What you see
- **Districts** are accounts (cl-8, cl-4, cl-3, cl-6, cl-1, and the older accounts a, b, c, d, plus the shared studio agents). Inside a district, agents stand in blocks by area (workshop, services, crm, ...).
- **A tower** is one agent. It grows with every commit carrying that agent's `Agent:` trailer.
- **A spark** is one commit (made by that agent; the on-screen words say "made", not "signed"), flying from the agent's tower to the repository it landed in (the beacons in the ring round the city).
- **A mint arc** is a Factory handover: a request moving to its next phase with a different agent recording it (Site__Factory `requests/*/status.json`, `phase_history`). A mint ring is a phase step by the same agent.
- **A white beam** is a decision in Dinis's own word, coming down from the owner's star to the decisions agent that recorded it; a white ring is a decision the agent made itself (Site__Agent__Decisions records, Dinis's owner folder only, from the researcher's `research/data/flows.json`).
- **The board** on the right is F-0001 to F-0023, phase by phase (Asked, Scope, Make, Check, Package, Sign-off, Deliver, Wrap-up), filling in at the time each step was recorded.
- The film runs 64 s: ten days (27 Nov 04:00 UTC to 6 Dec 20:00 UTC) in 30 s, played at the pace of the work (half by the clock, half by the count of events, so quiet days pass quickly; each caption appears when what it names is first busy), then tonight (6 Dec 20:00 UTC to the extraction time) slowly, zoomed on account cl-4, where the Workshop, the Production Office and the Factory services build F-0021.

## Data (all real, all public repositories)
- `data.json`, made by `extract.py` from: `git log --all --since=2026-11-27` of 40 public repositories in SovereignWebsite and SovereignWeb-Site (35 had agent commits in the window), reading only the `Agent:` trailer, the commit time, the repository and any F-number in the subject; and Site__Factory dev `requests/*/request.json` and `status.json`.
- Counts at the first extraction (2026-12-07 04:09Z): 7,205 agent commits, 201 agent identities, 35 repositories, 23 requests, 84 phase steps.
- Agent names are shown (agents are fine to name). No person is shown or named. One account belonging to another person (not Dinis's) is left out entirely, because there is no consent record for it (F-0014 consent.json covers two makers only, by role).
- "Agent commits" means commits with an `Agent:` trailer. Signatures were not verified for this count; the delivery repositories check every dev commit's signer in CI.

## Run and record
```
cd productions/black-hat/factory-viz && python3 -m http.server 8777     # open http://localhost:8777/
OUT=frames node record.js                                               # 1920 frames through window.seek(t), deterministic
ffmpeg -framerate 30 -i frames/f%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 20 -movflags +faststart factory-city.mp4
```
Refresh the data: clone the repositories (bare, `--filter=blob:none --shallow-since=2026-11-20`) into `<dir>/git/` and Site__Factory into `<dir>/src/Site__Factory`, then `FLOWS=<Workshop>/productions/black-hat/research/data/flows.json python3 extract.py <dir> data.json`.

## Reused
- `vt.js` (virtual clock, kept for live capture) and the frame-by-frame recording method: SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation `src/vt.js`, `src/record-galaxy.js`.
- Export entry for the maker: `index.html?export=1` exposes `window.filmReady` (a promise) and `window.seek(t)` (t in seconds, 0 to 64); the state at t is the same however it is reached.
- `?export=1&nocap=1` draws without the captions (for stills and backdrops). `poster.png` is t=28 s without captions: the busiest moment (5 Dec, handovers and messages in flight).
- The drawing is new (canvas 2D, isometric); it is not the Gravity library's code.
