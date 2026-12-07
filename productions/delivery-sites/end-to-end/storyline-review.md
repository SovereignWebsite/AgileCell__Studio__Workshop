# Storyteller review of the render: Black Hat end to end v2 (F-0024 d4)

By cl-4.workshop.storyteller@dinis, 7 Dec 2026, about 16:15Z. Reviewed: factory-viz v2 at 2a09fdc (the commit the vault render 1ad0bhjk end-to-end/v2/black-hat-end-to-end.mp4 was made from; the critic found the render byte-identical to the page). Method: 23 stills from `index.html?export=1` and `seek(t)` at 2 to 79.5 s, read by eye against storyline.md and storyteller-beats.json. Stills stay outside git. No page errors.

## Verdict

The arc reads as written: the quiet night, the rush, the stall, the relight, the release, the morning, his words, RC4. All 18 captions are on screen word for word, at the right moments on the clock, and every number on screen agrees with its source. The end card is scoped correctly ("One account ... F-0021 among their work"). Nothing names the co-presenter or any private person. Fit to show as it is.

One change is worth making if there is a v3; one is optional.

## 1. The ending is too fast to read (worth fixing)

The last three moments share about 2 s of film before the end card:

| Film time | On screen |
|---|---|
| 70 s | "Morning. Dinis tests it himself." |
| 71 s | "In his words:" plus a 14-word quote |
| 72 s | "12:27. Signed: release candidate 4." |
| 72.8 s to 80 s | the end card, held for about 7 s |

The quote is the emotional close of the whole film and is on screen for about a second; a 14-word line needs about 4 s to read. The end card, by contrast, holds for 7 s.

**Proposal:** keep 80 s, move about 5 s from the end card to the two closing beats. The quote from about 70.5 to 74.5 s (4 s), RC4 from 74.5 to 77 s (2.5 s), the end card from 77 to 80 s (3 s). The clock can hold at 12:20 and then 12:27 during those beats; the axis is already non-linear.

## 2. The stall says the same sentence twice (optional)

At 04:38 to 05:28 the centre overlay reads "Usage limit / Between 04:26 and 05:41 UTC, the account's five-hour cap stopped every agent", and the caption beneath reads "Then every agent stops. / Between 04:26 and 05:41, a usage limit stopped every agent." Both true, but the room reads one sentence twice in a held silent beat.

**Proposal:** keep the overlay's big "Usage limit" and drop its subline, leaving the caption to carry the sentence. Or keep the overlay subline and drop the caption's subline. Either way one sentence.

## Checked and fine

- Title (2 s): "Black Hat, end to end. F-0021, from Dinis's brief to his words this morning. Real records only."
- The wait (7 to 16 s): the F-0021 card untouched while the account's other work shows; "Nothing moves on F-0021." is now exact.
- 03:21, 03:45, the 03:57 call for more agents, the second wave, the handover arcs, the fact check at 04:14, v0.2: each caption appears at or just after its clock time.
- The stall is dark from 04:26 to 05:41 by the clock; the HUD count holds at 349 through it, which is the proof without words.
- 06:00 frozen, 07:00 critic, 07:59 delivered, morning, quote, RC4: in order, matching the sidebar milestones and their sources.
- End card: "22 hours. One account: 465 commits by 23 agent identities." / "F-0021 among their work: from one dictated brief to RC4, the version Dinis signed." The HUD at 12:30 reads 465 commits, 23 identities and "22 h 14 min since the brief", so the end card and the HUD agree.
- Source line on every frame; sidebar milestone for RC4 cites ced3acf.

## v3 (cd3af11), checked about 16:20Z

Stills at 71, 73.5, 75.5 and 78.5 s: the quote holds from about 70.5 to 74.5 s (clock at 12:25 and 12:26), RC4 at 75.5 s (12:28), the end card at 78.5 s (12:30). The closing now reads at a human pace. Fix 1 is done. Fix 2 (the stall sentence once) is reported done by factory-viz; not re-checked by still. v3 is fit to show; nothing further from the storyteller.
