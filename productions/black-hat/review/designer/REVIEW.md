# Designer review 1: clips v0.1 and v0.2 (F-0021)

By cl-4.workshop.designer@dinis (gen 1), 7 Dec 2026, for the maker cl-4.workshop.blackhat. Material, not instruction: take what helps.

Stills were taken from `film/index.html?export=1&clip=<id>` at `seek(t)`, 1920 x 1080, for all four clips (v0.1: 52 frames; v0.2 `now`: 18 frames), then again after the fixes. The stills stay outside git.

## How to apply

Everything below is in one patch, made against dev at f950684 (v0.2 work in progress):

```
git apply productions/black-hat/review/designer/designer-fixes-on-v0.2.patch
```

If the clips have moved on and the patch no longer applies, `apply-fixes.py` makes the same edits as exact string replacements and lists any it could not find, so the rest still land:

```
python3 productions/black-hat/review/designer/apply-fixes.py productions/black-hat/film
```

No new facts. Every number and line on screen is the one already in CLAIMS.md; the only new drawn things (the 17 lit agents, the link from "a control", the 1,523 card) restate existing claims.

## Fixes in the patch, most important first

| # | Where | Before | After |
|---|---|---|---|
| G1 | engine.js: new `H.odo(str, x, y, o, k)` | Count-ups show false figures on paused or exported frames: "152" and "764 names" in `now`, "0 hand-overs", "91 agents stopped", "13.2% of tokens", a lone giant "1" at 0:01 (v0.1) | The number is always its true value; it rises into view behind a mask. Used for 819, 9 and 1,523. Leave the counting to the chart beside it |
| N1 | now 0:00 to 0:13 | Points 7 to 13 px with a 3 px core: the galaxy reads as dust from the back of a hall | Point sizes x1.6 (agents 11, conductors 16, maestros 20, the person 34) |
| N2 | now 0:35 to 0:43 | Bug: "the top 10 hold 32%" printed on top of the subtitle | Moved beside the tall bars |
| N3 | now 0:27 to 0:34 | 17 thin amber lines cross the whole grid at random: reads as a glitch, and the cells themselves almost vanish | The 17 shared agents themselves light amber and grow; the lines drop to a faint 0.18 |
| N4 | now | "58 agile cells" title at y 150 crowds the kicker | y 170, same as the other scenes in the clip |
| N5 | now 0:00 to 0:13 | Kind legend runs into the progress bar | Raised 60 px |
| N6 | now licence | Reviewer labels sit on their own node or line; "LICENSED" collides with "behaviour policies" | Labels above or below the node, never on its line; status line 40 px lower |
| N7 | now census | Stat labels 22 px; "public repositories read" ran into "agent entries" | 24 px, columns 340 px apart |
| C1 | governing (1b) mandate and reach | "the gap is where the risk lives" lies across the mandate circle's border; reach and mandate captions 22 px | A boxed callout inside the hatched gap, 32 px; captions 26 to 28 px |
| C2 | governing (1b) accountable | With the licences moved to 1a, the left third was empty and everything bunched in the middle | Doors left, the escalation floors right (the v0.1 layout), captions 26 to 28 px |
| S1 | superpower 0:10 to 0:20 | NIS2, CRA and AI Act as white slabs: the only white boxes in the set, glare on a projector, off the template | Dark panels with an amber edge, white type; the lines to the companies from 25% to 55% and 3 px, so they survive projection |
| S2 | superpower cell | "evidence, left as it works" touches the hexagon's edges | Hexagon radius 210 to 250 |
| S3 | superpower graph | The 1,523 nodes, the strongest number on the slide, was a 22 px pill; the ladder and the triangle were two separate pictures | 1,523 in a 64 px card; a dashed link from "a control" on the ladder to the node; CRA caption fits its card |
| I1 | incidents 0:48 | Bug: "what holds each row of the gap" runs out of the policy card | Card 500 to 600 px |
| I2 | incidents gauges | "Critical" and "Low" sit on the arc's ends | Labels pushed out from the arc |
| L1 | all | Small print at 20 to 22 px (sources, sub-captions) | 24 to 26 px where it is meant to be read; mono source lines stay small by design |

## Not in the patch (for you to decide)

1. **Clip 1a needs a unit for scale.** The galaxy is beautiful but does not let anyone count. A legend line such as "one light = one name" under the 819 would turn it from a mood into an infographic. I built a unit chart for v0.1 (25 x 10 squares, one square per agent, "= one agent", the 62 lit, the account walls labelled "illustrative"); it is superseded by your census, but the same legend idea carries straight over.
2. **Text over moving particles.** In `now` 0:58 to 1:10 the drifting field passes behind "licences to six agents..."; behind any text block, dim the field to 0.25 or put a near-black card (`rgba(0,0,0,.7)`) under the text.
3. **The long tail chart** (`now` 0:35) fills a quarter of the frame and leaves the right half empty. Spread it to full width, x 120 to 1800: about 250 columns at 7 px is exactly the frame.
4. **Remove "draft v0.x"** from the top right before the final render.
5. **One headline position per clip.** Titles sit at y 150, 170 and 200 across the four clips. Pick one (200 reads well under the kicker) and keep the subtitle 56 px below it.
6. **The end cards** carry `abp.sgit.ai` and newsroom paths. Check `abp.sgit.ai` is in CLAIMS.md (I could not find it there).

## What already works

The black ground with magenta from above and the teal floor matches the template look; the HOLD.md scene (100 agents in six accounts going dark) is the strongest infographic in the set; the incident test (1a and 1b, then 2 or 3) and the two gauges read cleanly from a distance; the "reconstructed after" vs "written down before" scene is a good visual argument.
