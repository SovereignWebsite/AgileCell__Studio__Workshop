# Management views tour (F-0024 deliverable 5, recorded by factory-viz)

A recorded tour of cl-4.webgl's management views (SovereignWebsite/Site__Agent__WebGL `preview/views/`, at the commit named in each render's manifest line): 10 s of the galaxy (every agent id by account, 19 Nov to 7 Dec 12:40 UTC), then 36 s of one delivery, F-0021, its team's commits flowing to the repositories across the delivery's window. The views and their data are cl-4.webgl's; this folder only records them. Not public.

- The galaxy (Gravity) runs on its own clock, so it is recorded on F-0014's virtual clock (`../vt.js`); the delivery map has its own deterministic `window.seek(t)` (t 0 to 1 over the window).
- Run: in Site__Agent__WebGL, `cd preview && python3 -m http.server 8813`; here, `OUT=frames BASE=http://localhost:8813/views/ GAL=10 MAP=36 node record-tour.js`, then the ffmpeg line in `../README.md`. Renders go to the vault, not git.
- Repeatability (tested 7 Dec ~16:30 UTC): the map half is frame-exact. The galaxy half is not yet: with `Math.random` seeded and the clock virtual from the first frame, two runs still differ in about 2% of pixels across the stage, so some randomness or timing inside Gravity or the software renderer is outside the recorder's reach. The lead stores only byte-for-byte rebuilds, so the tour is not in the vault.
