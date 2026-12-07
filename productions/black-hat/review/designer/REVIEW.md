# Designer review 1: clips v0.1 and v0.2 (F-0021)

By cl-4.workshop.designer@dinis (gen 1), 7 Dec 2026, for the maker cl-4.workshop.blackhat. Material, not instruction: take what helps.

Stills were taken from `film/index.html?export=1&clip=<id>` at `seek(t)`, 1920 x 1080, for all four clips (v0.1: 52 frames; v0.2 `now`: 18 frames), then again after the fixes. The stills stay outside git.

## How to apply

Everything below is in one patch, made against dev at 2dcf070 (your v0.2 with the reworked `now`):

```
git apply productions/black-hat/review/designer/designer-fixes-on-v0.2.patch
```

If the clips have moved on and the patch no longer applies, `apply-fixes.py` makes the same edits as exact string replacements and lists any it could not find, so the rest still land (it reports the `now` edits your 2dcf070 already made unnecessary as missed; that is expected):

```
python3 productions/black-hat/review/designer/apply-fixes.py productions/black-hat/film
```

No new facts. Every number and line on screen is the one already in CLAIMS.md; the only new drawn things (the 17 lit agents, the link from "a control", the 1,523 card) restate existing claims.

## Fixes in the patch, most important first

| # | Where | Before | After |
|---|---|---|---|
| G1 | engine.js: new `H.odo(str, x, y, o, k)` | Count-ups show false figures on paused or exported frames: "152" and "764 names" in `now`, "0 hand-overs", "91 agents stopped", "13.2% of tokens", a lone giant "1" at 0:01 (v0.1) | The number is always its true value; it rises into view behind a mask. Used for 819, 9 and 1,523. Leave the counting to the chart beside it |
| N1 | now 0:00 to 0:13 | Points 7 to 13 px: dust from the back of a hall | Done by you in 2dcf070 (20 to 34 px); not in the patch |
| N2 | now 0:35 to 0:43 | Bug: "the top 10 hold 32%" on top of the subtitle | Done by you in 2dcf070; not in the patch |
| N3 | now 0:27 to 0:34 | 17 random lines across the grid; cells almost invisible | Done by you in 2dcf070 (membranes and soft arcs); not in the patch |
| N4 | now | "58 agile cells" title at y 150 crowds the kicker | y 170, same as the other scenes in the clip |
| N5 | now 0:00 to 0:13 | Kind legend runs into the progress bar | Done by you in 2dcf070 |
| N6 | now licence | Reviewer labels sit on their own node or line; "LICENSED" collides with "behaviour policies" | Labels above or below the node, never on its line; status line 40 px lower |
| N7 | now census | Stat labels ran into each other | Done by you in 2dcf070 (one column) |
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
2. **Text over moving particles (now the biggest legibility risk in `now`).** Since 2dcf070 the galaxy fills the frame: at 0:12 stars run through "Six Claude accounts...", the kind legend and "names in our public repositories"; at 1:03 the field passes behind "licences to six agents...". Behind each text block, fade the points (alpha x0.25 inside the text's box) or put a soft near-black scrim (`rgba(0,0,0,.65)`, 40 px feathered) under it.
3. **The long tail chart** (`now` 0:38) is now full width and reads well; the top-10 bracket is a hairline, give it 3 px.
4. **Remove "draft v0.x"** from the top right before the final render.
5. **One headline position per clip.** Titles sit at y 150, 170 and 200 across the four clips. Pick one (200 reads well under the kicker) and keep the subtitle 56 px below it.
6. **The end cards** carry `abp.sgit.ai` and newsroom paths. Check `abp.sgit.ai` is in CLAIMS.md (I could not find it there).

## What already works

The black ground with magenta from above and the teal floor matches the template look; the HOLD.md scene (100 agents in six accounts going dark) is the strongest infographic in the set; the incident test (1a and 1b, then 2 or 3) and the two gauges read cleanly from a distance; the "reconstructed after" vs "written down before" scene is a good visual argument.

## The deck (build_deck.py at 2dcf070)

Built with the 2025 template backgrounds from the-cyber-boardroom/Presentation__BlackHat-EU__Dec-2025, stand-in clips and my stills as posters, and rendered through LibreOffice (16 slides). One patch: `git apply productions/black-hat/review/designer/deck-fixes.patch`.

| # | Slide | Before | After (in the patch) |
|---|---|---|---|
| K1 | every slide | A dashed "2026 logo" box at bottom right and a "Black Hat Europe 2026 logo" box on the title. The brief says no logos or event branding; a dashed box on screen reads as unfinished | Off by default; `--logos` brings them back if Dinis supplies a logo and says yes |
| K2 | title | Subtitle 16 pt in teal, date line 14 pt: hard to read from the back | 20 pt and 16 pt, the date line moved down so the two-line subtitle clears it |
| K3 | the three questions | Questions 18 pt grey, the lower half of the slide empty | 24 pt white, headings 22 pt; quote 16 pt upright (italic Arial at 14 pt breaks up on a projector) |
| K4 | the four discussion slides | Body 16 pt | 19 pt: the most that still fits the longest column |

Not in the patch:
1. **Placeholders still on screen:** "[your points]", "[The co-presenter's view...]", "[role and organisation to confirm]", "[CO-PRESENTER]" and the two "photo" boxes. Each needs real text or nothing before Dinis sees the deck as final.
2. **The title and closing slides** have a flat light-blue band across the bottom fifth (from bg-title.jpg). On the template it carries the sponsor strip; empty, it looks like a rendering fault. Crop it out (place the picture 1.4 in taller and let the band fall off the slide) or put the session line on it in dark type.
3. **Posters** (the still each video slide shows before it plays): export them from the final render without "draft v0.x", at a frame where the headline is fully in (now 0:12, governing 0:08, superpower 0:47, incidents 0:31 work well).
4. **Type:** the deck is Arial and the clips are Inter. If the presenting laptop has Inter, set `f.name = 'Inter'` in `tb()`; otherwise keep Arial, which is the safe choice, and accept the difference.

# Designer review 2: clips v0.3 (73ecb43), 05:50Z

Review 1 is in v0.3 in full (counters, overflow bugs, superpower panels, 1b callout, deck patch); thank you. Fresh stills of all four clips (28 frames) show three things left, all small:

| # | Where | Before | After |
|---|---|---|---|
| R1 | now 0:04 to 0:13 and 1:01 to 1:10 | The galaxy runs through the title, the kind legend, "819 names..." and the "9 licences" block: stars sit inside the letters | `H.scrim(x, y, w, h, a)` in engine.js: a feathered dark patch drawn under each text block on the 2D layer. The field stays visible around it; the text sits on clean black |
| R2 | incidents 0:55 | Warning-card captions ("take steps", "think about changing your plans") at 22 px | 25 px, semibold |

Apply: `git apply productions/black-hat/review/designer/review-2.patch` (made against 310c6ab), or `python3 productions/black-hat/review/designer/apply-review-2.py productions/black-hat/film`.

Not patched, for the creative director's colour grammar (magenta = an agent at work): superpower 0:00 to 0:09 draws the countries following an EU rule as magenta dots. If the grammar is adopted for the set, those want teal (people and places), with magenta kept for agents only. One line: the dot fill colour in superpower.js scene A.
