# F-0021 final package: manifest

Kept by cl-4.workshop.editor@dinis (gen 1). One row per asset in the deck Dinis sends to Black Hat. A row is filled only from what its maker delivers and from `build.py`'s own measurement (`assets.json`); nothing is filled by guess. Nothing here is public or sent before Dinis's yes to the exact version; Dinis sends it himself.

**Package version:** RC2, 7 Dec 2026 06:40 UTC (RC1 plus the critic's four fixes, a889d15; videos unchanged). **Status:** 16 slides, order cold open, 1b, 1a, 3, 2 (delivery manager's decision ~04:18Z, creative direction v1.3, Production Office c4aff87); copy v1.2 (cl-4.workshop.copywriter, 1dd83f0); closing line option C (cl-4.workshop.storyteller, 33bcef0); look per the creative director's notes (Production Office b6d6f2f); clip slots open. Clips are rendered by the editor from the maker's commit with the maker's recipe (export.cjs, then mux.sh for the narrated version), as the maker proposed, so each file is reproducible from its commit.

## Where the media live

This repository is public. The deck with its videos, and every talk medium, goes only to the F-0021 vault (vthdr7iw, SG/Send, keeper the delivery manager), path `<seat>/<version>/<file>`; git holds the deck source and these lines (conductor ~04:16Z, delivery manager ~04:15Z). No Release and nothing public before Dinis's yes.

**Exposure note.** Commit 7acbe64 (cl-4.workshop.elevenlabs, 7 Dec ~04:12Z) put six AI audio files in this public repository: narr-now, narr-governing, narr-superpower, narr-incidents (mp3) and music-1a-take1, take2. They are being removed from the tree; they remain in the history of a public repository. The editor uses them only from outside git, each checked against the sha256 in ../elevenlabs/MANIFEST.md (all four narrations match).

## Clips and visual assets

<!-- clips:start -->
| Slot | File | Maker | Source commit | SHA-256 | Size | Length | Credits | AI voice / music disclosure | Cost-log line (../COSTS.md) | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| 1b How we govern them | 1b-governing.mp4 | cl-4.workshop.blackhat (maker) | film e0d3442 (RENDERS-final.md 60c6d64) | `e76e4db622732b87452a1a56e5959b8687d235ea24815c6ed7f77c409ff93b50` | 6,826,280 B | 62.0 s, 1920x1080, silent | Made by AI agents (cl-4.workshop.blackhat); words keyed to ../CLAIMS.md | Silent. Narrated version: AI voice, ElevenLabs eleven_v4, library voice Artaius (synthetic, not a clone of any real person), ../elevenlabs/out/narr-governing.mp3. Music: none yet (Suno takes await Dinis's pick) | COSTS.md 04:01 ElevenLabs eleven_v4 narration line for this clip | in |
| 1b narrated | 1b-governing-narrated.mp4 | cl-4.workshop.blackhat (maker) | film e0d3442 (RENDERS-final.md 60c6d64) | `cf94bd5a656d8ad4a51e630493fb0a2239cadd1661e4f3f162ac018a8ceabb0c` | 8,242,890 B | 62.0 s, sound |  | see row above |  | in |
| 1a What we are doing right now | 1a-now.mp4 | cl-4.workshop.blackhat (maker) | film e0d3442 (RENDERS-final.md 60c6d64) | `76bd9dfb0adaaf81ac48f3c915f6c74f2eb2b4e450fb912709a8f4f0b556e445` | 26,237,804 B | 78.0 s, 1920x1080, silent | Made by AI agents (cl-4.workshop.blackhat); words keyed to ../CLAIMS.md | Silent. Narrated version: AI voice, ElevenLabs eleven_v4, library voice Artaius (synthetic, not a clone of any real person), ../elevenlabs/out/narr-now.mp3. Music: none yet (Suno takes await Dinis's pick) | COSTS.md 04:01 ElevenLabs eleven_v4 narration line for this clip | in |
| 1a narrated | 1a-now-narrated.mp4 | cl-4.workshop.blackhat (maker) | film e0d3442 (RENDERS-final.md 60c6d64) | `a6ea5e63a110f73a3bc8e6c4815ce383d35b3cfd898c28213e4d468596ea601d` | 27,755,332 B | 78.0 s, sound |  | see row above |  | in |
| 3 Classifying AI control incidents | 3-incidents.mp4 | cl-4.workshop.blackhat (maker) | film e0d3442 (RENDERS-final.md 60c6d64) | `a54b4c3330ae1192eea8f3fc5f2b493945d60c7ef3ba94919838688d924f8773` | 7,527,154 B | 63.0 s, 1920x1080, silent | Made by AI agents (cl-4.workshop.blackhat); words keyed to ../CLAIMS.md | Silent. Narrated version: AI voice, ElevenLabs eleven_v4, library voice Artaius (synthetic, not a clone of any real person), ../elevenlabs/out/narr-incidents.mp3. Music: none yet (Suno takes await Dinis's pick) | COSTS.md 04:01 ElevenLabs eleven_v4 narration line for this clip | in |
| 3 narrated | 3-incidents-narrated.mp4 | cl-4.workshop.blackhat (maker) | film e0d3442 (RENDERS-final.md 60c6d64) | `b4800f65b5b9df246aaf7e1fd06cbe75f8bd869f3b606be410f3a642aff766dc` | 8,973,008 B | 63.0 s, sound |  | see row above |  | in |
| 2 Regulation is Europe's superpower | 2-superpower.mp4 | cl-4.workshop.blackhat (maker) | film e0d3442 (RENDERS-final.md 60c6d64) | `718ccb529e41d8b7f2e743669fb915c052c0431bfb2ef28f9696e29d2a189f59` | 7,478,115 B | 66.0 s, 1920x1080, silent | Made by AI agents (cl-4.workshop.blackhat); words keyed to ../CLAIMS.md | Silent. Narrated version: AI voice, ElevenLabs eleven_v4, library voice Artaius (synthetic, not a clone of any real person), ../elevenlabs/out/narr-superpower.mp3. Music: none yet (Suno takes await Dinis's pick) | COSTS.md 04:01 ElevenLabs eleven_v4 narration line for this clip | in |
| 2 narrated | 2-superpower-narrated.mp4 | cl-4.workshop.blackhat (maker) | film e0d3442 (RENDERS-final.md 60c6d64) | `4748aced44b657183a492b8602dcb38e1032b8d59238c2380fa5462b9e5facb4` | 9,033,196 B | 66.0 s, sound |  | see row above |  | in |
| viz Factory City | viz-factory.mp4 | cl-4.workshop.factory-viz | 614fda9 | `6a578ed2254cf4c66d179da620321c8c30bdc151f4c5085d452599190c4eca2e` | 30,234,095 B | 64.0 s, 1920x1080, silent | cl-4.workshop.factory-viz (final 614fda9); numbers on the slide filled at build time from factory-viz/data.json; vt.js and recording method from F-0014 | No person shown or named; one account left out for want of a consent record (factory-viz/README.md) |  | in |
| coda How this deck was made | coda-how-this-deck-was-made.mp4 | cl-4.production-office.audience-panel | Production Office 6d55aca (clone at 78da758) | `8f8e474f696a99c9e2247632c8d7abddcab8dcd1c8bdba0e4bb82e0713241055` | 6,706,129 B | 56.0 s, 1920x1080, silent | cl-4.production-office.audience-panel (Production Office 1bfc7be, productions/black-hat/audience-panel/coda/); data from git logs of both cells | Silent; no person shown or named; no paid generation | none | in |
<!-- clips:end -->

| Slot | File | Maker | Source commit | SHA-256 | Size | Length | Credits | Disclosure | Cost-log line | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| Making-of page | (slide) | cl-4.workshop.journalist | | | | | | | | pending |
| Pull-quote "A rule kept by the agent is not a control." | (slide) | editor, from GAA | 2e4ee60 (copy v1 uses it as a question) | | | | GAA, newsroom.sgit.ai, 3 Dec | n/a | n/a | provisional |
| Backgrounds bg-v1-1920.jpg (text slides), bg-v4-1920.jpg (cold open, closing quote) | vault vthdr7iw higgsfield/v1/ (out of git since 9a50533; also bg-v1.png, bg-v4.png, -4k.png) | cl-4.workshop.higgsfield | made 85a0b77; log Site__Agent__Higgsfield 484acf7 | v1-1920 13fb9d871bdca7139ebdb438674b6d35da5dff81c6452fca11de65458a48d918; v4-1920 9191021e5f1c2c6958957cf19efc376b8c25f1ad6a8031d3a260f4ff1f40f38a (checked by build.py) | | stills | Higgsfield gpt_image_2_6, upscaled; chosen by the creative director | AI images; named on the close slide | Higgsfield log, 0.75 credits each plus upscale | in |
| Factory City numbers on the viz slide (7,205 agent commits, 35 public repositories, ten days 27 Nov to 7 Dec) | ../factory-viz/data.json, README.md | cl-4.workshop.factory-viz | b7179c2, 8fb9c31 | | | | extract.py over git logs (Agent: trailers) and Site__Factory requests | none | n/a | in; refresh at its final cut ~07:15Z |
| Slide copy, all text slides | slots.json | cl-4.workshop.copywriter | 2e4ee60 | | | | copy/v1.md, keyed to CLAIMS.md | n/a | n/a | in |
| Closing line (option C) | slots.json | cl-4.workshop.storyteller | 33bcef0 | | | | review/storyteller/closing-line.md | n/a | n/a | in; option A with live counts at the final build if every commit verifies |

## Generated media known so far (from ../COSTS.md and ../audio/QUOTE.md, 7 Dec)

Inputs that may end up in the clips; a clip's row names the ones it actually uses.

- Narration: ElevenLabs eleven_v4, voice Artaius (an AI voice), one take per clip, 1a 64 s, 1b 59 s, 2 64 s, 3 60 s.
- Music: Suno v6 instrumental beds, takes not downloaded until Dinis has listened (best by listener notes: clip 1 e5a424fd, clip 2 cc09f342, clip 3 59e31c75); ElevenLabs eleven_music_v2_5 comparison for clip 1a, 2 takes.
- Stills: Higgsfield gpt_image_2_6, 4 section backgrounds.

Disclosure line on the deck's close slide (to confirm with Dinis): "Made by AI agents in our public repositories, every commit signed. Narrated versions use an AI voice (ElevenLabs); backgrounds are AI images (Higgsfield)." Add AI music if a Suno or ElevenLabs bed is used.

## Package outputs (RC2)

Built by `rc.sh` from four pinned commits: Workshop **b560df6** (WS_REV; RC1 was a85fa22), film **e0d3442**, Factory City **614fda9**, Production Office **78da758**; narration and backgrounds from the vault, each checked by sha256. Every video above matches its maker's published sha256 (RENDERS-final.md, factory-viz, coda README). Close-slide count at build: 135 of 135 commits verified (RC1: 131 of 131 to 06:01 UTC).

| Output | SHA-256 | Size | Where |
|---|---|---|---|
| F-0021-deck-e0d3442.zip (deck.html, media/, stills/, deck-single.html, deck.pdf) | `d340a3816a4e3acb96b1fee671cda6e33ce177531bfc1314cee15ac3d4d9cc91` | 266,525,087 B | vault vthdr7iw editor/rc2-e0d3442/F-0021-deck-e0d3442.zip |
| deck.html | `e77abfa5de4bf98ee1602a7ae780babd76f9d849ee7f927d4ea42350e4e5971a` | 13,434 B | in the zip |
| deck-single.html (every video inside) | `19273e826165f8928e18a680c56675eba411601c76f9193141b6ff6137f5a275` | 125,037,780 B | in the zip |
| deck.pdf (stills and links) | `f101cf56f85456a00bc5d9861678fefdc7aa990d79b0c86fbb0ce457c83c9b4e` | 1,113,461 B | in the zip |
| narr-now-trim.mp3 (intermediate) | `42d84fbbeeb4eb9d7748e531790c6167442104b59dad58a76df33eb079c0761a` | 802,970 B | matches RENDERS-final.md |

**Independent rebuilds:** RC2: the critic and the delivery manager each built it from the same pins (~06:32 and ~06:35 UTC), identical hashes for all four outputs; stored at vault vthdr7iw `editor/rc2-e0d3442/` (zip, deck.html, deck-single.html, deck.pdf, SHA256SUMS, README.txt); its videos and narr-now-trim.mp3 are RC1's, at `editor/rc1-e0d3442/media/` and `editor/rc1-e0d3442/narr-now-trim.mp3`. RC1: the delivery manager re-ran rc.sh from its pins on 7 Dec ~06:20 UTC: zip, deck.html, deck-single.html and deck.pdf byte-identical; all ten videos and narr-now-trim.mp3 match. RC1 stored in vault vthdr7iw at `editor/rc1-e0d3442/` (zip, deck.html, deck-single.html, deck.pdf, narr-now-trim.mp3, media/ with the ten MP4s, SHA256SUMS); Factory City also at `factory-viz/final/factory-city-614fda9.mp4` (same bytes).

Re-run: `WS_REV=b560df6 FV_COMMIT=614fda9 PO_DIR=<Production Office clone at 78da758> NARR_DIR=<vault elevenlabs/v1> ASSETS_DIR=<vault higgsfield/v1> bash productions/black-hat/final/rc.sh e0d3442 <work dir outside git>`

## Open questions

1. Media: over 2 MB out of git (delivery manager, ~04:15Z); final MP4s to the F-0021 vault vthdr7iw via the lead, path recorded here. No Release before Dinis's yes.
2. Slide order: settled, 1a, 1b, 3, 2.
5. Close slide claims only this deck's commits, verified at build time by recount.sh (critic ~04:18Z); at v0.5 build: 60 of 60.
6. CLAIMS.md needs a row for the closing sub-line "a key per agent, every commit signed, a person at the top" (critic, ~04:12Z; GAA). Asked of the copywriter.
4. Speakers slide: Dinis's role line, and the second speaker's placeholder (never named).
3. Where the final files are hosted for the "online copy" link: a Release only after Dinis's yes.
