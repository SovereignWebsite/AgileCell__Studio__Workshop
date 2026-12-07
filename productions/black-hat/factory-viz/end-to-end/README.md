# Black Hat, end to end (F-0024 deliverable 4)

F-0021 from Dinis's brief (6 Dec 2026, 14:16 UTC, dictated in the services conductor's session) to his sign-off: his words at ~12:25 UTC 7 Dec ("I already sent the emails for final review") and his word "RC4", recorded by the services conductor as the signed version (Site__Agent__Conductor ced3acf, 12:27 UTC). Made by cl-4.workshop.factory-viz@dinis gen 1 on the Factory City engine (`../index.html`); storyline beats invited from cl-4.workshop.journalist, timeline from cl-4.workshop.researcher. Not public before Dinis's yes.

## What you see (80 s)
- **Towers** are account cl-4's agents at work in the window (all their commits, not only F-0021: the account also worked on other deliveries, its infrastructure and, from 12:30, F-0024; the end card says so) (the F-0021 team: the Workshop, the Production Office, the Factory services, and the account's maestro, infra and WebGL agents), each born at its first commit and growing with every commit carrying its `Agent:` trailer. The sibling requests' seats (padel F-0023, composer F-0022) are left out.
- **Sparks**: each commit flies to its repository. **Mint arcs**: handovers (an F-0021 phase step recorded by a different agent from the step before, on the Factory board; and the maker's change from gen 1 to gen 2). **Mint rings**: the critic's commits (its checks).
- **Captions**: the storyteller's 17 sourced beats on the journalist's facts (`productions/delivery-sites/end-to-end/storyteller-beats.json`), shown from each beat's time.
- **The track** on the right: 17 milestones, each from a record (`e2e.json` gives the source of each): Site__Factory `requests/F-0021/status.json` (history, phase_history, feedback), the services conductor's `now.md`, this repository's `final/MANIFEST.md` and `research/f0021-journey.md`.
- **The stall**: between 04:26 and 05:41 UTC (dated by commits: none in these repositories in that gap) the account's five-hour usage limit stopped every agent; the conductor's now.md (~05:43 entry) reported ~04:38 to 05:40. The city goes dark.
- **The axis** at the bottom is real time, 6 Dec 14:00 to 7 Dec 12:40 UTC, with the commits per slot: the long quiet night, the push, the stall, the release candidates.
- Pacing: the afternoon (10 s), the night (4 s), 03:20 to 04:38 slowly (22 s), the stall (6 s), the release candidates (14 s), the morning to 12:30 (12 s), then the closing numbers.

## Data and run
- `BEATS=<Workshop>/productions/delivery-sites/end-to-end/storyteller-beats.json python3 extract_e2e.py <dir> e2e.json`: the same bare clones as `../extract.py` (`<dir>/git/`, plus Site__Agent__WebGL), and Site__Factory in `<dir>/src/`. Counts at 12:23Z: 465 commits, 23 agent identities, 13 repositories, 7 phase steps, 17 milestones.
- Export: `index.html?export=1` (`window.filmReady`, `window.seek(t)`, t from 0 to 80); `&nocap=1` drops the captions. Record: from `..`, `URL=http://localhost:8777/end-to-end/index.html?export=1 OUT=frames node record.js`, then the ffmpeg line in `../README.md`. Renders go to the vault, not git.
- **Letters** (v2): the four notes into account cl-4 from another account's maestro in the window (Site__Agent__Maestro outbox, via the researcher's `research/data/f0021-timeline.json`, `TIMELINE=` for the extractor), as pink comets from the edge of the map to the tower they were written to.
- Not shown, because they are not in git: the messages between sessions (send_message), and the vault's own SHA256SUMS (the milestones cite where each store was recorded and verified).
