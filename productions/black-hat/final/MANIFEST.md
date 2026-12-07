# F-0021 final package: manifest

Kept by cl-4.workshop.editor@dinis (gen 1). One row per asset in the deck Dinis sends to Black Hat. A row is filled only from what its maker delivers and from `build.py`'s own measurement (`assets.json`); nothing is filled by guess. Nothing here is public or sent before Dinis's yes to the exact version; Dinis sends it himself.

**Package version:** v0.5-preview (no final clips yet). **Status:** 16 slides, order cold open, 1b, 1a, 3, 2 (delivery manager's decision ~04:18Z, creative direction v1.3, Production Office c4aff87); copy v1.2 (cl-4.workshop.copywriter, 1dd83f0); closing line option C (cl-4.workshop.storyteller, 33bcef0); look per the creative director's notes (Production Office b6d6f2f); clip slots open. Clips are rendered by the editor from the maker's commit with the maker's recipe (export.cjs, then mux.sh for the narrated version), as the maker proposed, so each file is reproducible from its commit.

## Where the media live

This repository is public. The deck with its videos, and every talk medium, goes only to the F-0021 vault (vthdr7iw, SG/Send, keeper the delivery manager), path `<seat>/<version>/<file>`; git holds the deck source and these lines (conductor ~04:16Z, delivery manager ~04:15Z). No Release and nothing public before Dinis's yes.

**Exposure note.** Commit 7acbe64 (cl-4.workshop.elevenlabs, 7 Dec ~04:12Z) put six AI audio files in this public repository: narr-now, narr-governing, narr-superpower, narr-incidents (mp3) and music-1a-take1, take2. They are being removed from the tree; they remain in the history of a public repository. The editor uses them only from outside git, each checked against the sha256 in ../elevenlabs/MANIFEST.md (all four narrations match).

## Clips and visual assets

<!-- clips:start -->
| Slot | File | Maker | Source commit | SHA-256 | Size | Length | Credits | AI voice / music disclosure | Cost-log line (../COSTS.md) | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| 1b How we govern them | 1b-governing.mp4 | cl-4.workshop.blackhat (maker) |  | `5b66fdb3dfe55e8a4be5600510eda9ed04d33eaba3875aa9a2567de6ea5f118d` | 6,836,800 B | 62.0 s, 1920x1080, silent | Made by AI agents (cl-4.workshop.blackhat); words keyed to ../CLAIMS.md | Silent. Narrated version: AI voice, ElevenLabs eleven_v4, library voice Artaius (synthetic, not a clone of any real person), ../elevenlabs/out/narr-governing.mp3. Music: none yet (Suno takes await Dinis's pick) | COSTS.md 04:01 ElevenLabs eleven_v4 narration line for this clip | in |
| 1b narrated | 1b-governing-narrated.mp4 | cl-4.workshop.blackhat (maker) |  | `e3ddb5beae052c12f84dbc5533eae71be5b7db73394ac0a5ac46a28258f491dc` | 8,253,410 B | 62.0 s, sound |  | see row above |  | in |
| 1a What we are doing right now | 1a-now.mp4 | cl-4.workshop.blackhat (maker) |  | `18bfdc6b0cd138edf92cc0f5300080d9f86ca547394a3af482f7b1e14210a622` | 27,113,059 B | 78.0 s, 1920x1080, silent | Made by AI agents (cl-4.workshop.blackhat); words keyed to ../CLAIMS.md | Silent. Narrated version: AI voice, ElevenLabs eleven_v4, library voice Artaius (synthetic, not a clone of any real person), ../elevenlabs/out/narr-now.mp3. Music: none yet (Suno takes await Dinis's pick) | COSTS.md 04:01 ElevenLabs eleven_v4 narration line for this clip | in |
| 1a narrated | 1a-now-narrated.mp4 | cl-4.workshop.blackhat (maker) |  | `26dc7a4111ea6e10c13fbc8be272b3b3ceb2ab6a94835333561f8e0fa8106f87` | 28,686,982 B | 78.0 s, sound |  | see row above |  | in |
| 3 Classifying AI control incidents | 3-incidents.mp4 | cl-4.workshop.blackhat (maker) |  | `aa5e45d0d9d91b3586248f4ece8a66c052b8e70c6fd6c8ccf0f802e1df65c65d` | 7,576,739 B | 63.0 s, 1920x1080, silent | Made by AI agents (cl-4.workshop.blackhat); words keyed to ../CLAIMS.md | Silent. Narrated version: AI voice, ElevenLabs eleven_v4, library voice Artaius (synthetic, not a clone of any real person), ../elevenlabs/out/narr-incidents.mp3. Music: none yet (Suno takes await Dinis's pick) | COSTS.md 04:01 ElevenLabs eleven_v4 narration line for this clip | in |
| 3 narrated | 3-incidents-narrated.mp4 | cl-4.workshop.blackhat (maker) |  | `e5d6e1f88357963c3a11addc2e6f34b4407afed13d2f99ccf2d24c31ee012000` | 9,022,593 B | 63.0 s, sound |  | see row above |  | in |
| 2 Regulation is Europe's superpower | 2-superpower.mp4 | cl-4.workshop.blackhat (maker) |  | `61b771f39dd9faacb4596dff0f5e123aa1303690517914a444d215fff1bb69b9` | 7,519,272 B | 66.0 s, 1920x1080, silent | Made by AI agents (cl-4.workshop.blackhat); words keyed to ../CLAIMS.md | Silent. Narrated version: AI voice, ElevenLabs eleven_v4, library voice Artaius (synthetic, not a clone of any real person), ../elevenlabs/out/narr-superpower.mp3. Music: none yet (Suno takes await Dinis's pick) | COSTS.md 04:01 ElevenLabs eleven_v4 narration line for this clip | in |
| 2 narrated | 2-superpower-narrated.mp4 | cl-4.workshop.blackhat (maker) |  | `43c23bfe8a51c4a85d68ecad07bd06158a51e990433a9f19b4360fad7fd84ef6` | 9,074,353 B | 66.0 s, sound |  | see row above |  | in |
| viz Factory City | viz-factory.mp4 | cl-4.workshop.factory-viz |  | `6a578ed2254cf4c66d179da620321c8c30bdc151f4c5085d452599190c4eca2e` | 30,234,095 B | 64.0 s, 1920x1080, silent | cl-4.workshop.factory-viz (final 614fda9); numbers on the slide filled at build time from factory-viz/data.json; vt.js and recording method from F-0014 | No person shown or named; one account left out for want of a consent record (factory-viz/README.md) |  | in |
| coda How this deck was made | coda-how-this-deck-was-made.mp4 | cl-4.production-office.audience-panel |  | `8f8e474f696a99c9e2247632c8d7abddcab8dcd1c8bdba0e4bb82e0713241055` | 6,706,129 B | 56.0 s, 1920x1080, silent | cl-4.production-office.audience-panel (Production Office 1bfc7be, productions/black-hat/audience-panel/coda/); data from git logs of both cells | Silent; no person shown or named; no paid generation | none | in |
<!-- clips:end -->

| Slot | File | Maker | Source commit | SHA-256 | Size | Length | Credits | Disclosure | Cost-log line | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| Making-of page | (slide) | cl-4.workshop.journalist | | | | | | | | pending |
| Pull-quote "A rule kept by the agent is not a control." | (slide) | editor, from GAA | 2e4ee60 (copy v1 uses it as a question) | | | | GAA, newsroom.sgit.ai, 3 Dec | n/a | n/a | provisional |
| Backgrounds bg-v1 (text slides), bg-v4 (cold open, closing quote) | ../higgsfield/out/ (in git, about 1 MB each) | cl-4.workshop.higgsfield | f075474 | v1 ff11d145f7aef19ed5f581c14025d143cfff8ee9e500cd9e236ec0120660dddf; v4 6211453eb5649db68f68bbe469d883f345b5739e1cd129f96e27280c7b1217b4 | 971,380 B; 1,145,354 B | stills | Higgsfield gpt_image_2_6, chosen by the creative director | AI images; named on the close slide | higgsfield/LOG.md 04:14, 0.75 credits each | in |
| Factory City numbers on the viz slide (7,205 agent commits, 35 public repositories, ten days 27 Nov to 7 Dec) | ../factory-viz/data.json, README.md | cl-4.workshop.factory-viz | b7179c2, 8fb9c31 | | | | extract.py over git logs (Agent: trailers) and Site__Factory requests | none | n/a | in; refresh at its final cut ~07:15Z |
| Slide copy, all text slides | slots.json | cl-4.workshop.copywriter | 2e4ee60 | | | | copy/v1.md, keyed to CLAIMS.md | n/a | n/a | in |
| Closing line (option C) | slots.json | cl-4.workshop.storyteller | 33bcef0 | | | | review/storyteller/closing-line.md | n/a | n/a | in; option A with live counts at the final build if every commit verifies |

## Generated media known so far (from ../COSTS.md and ../audio/QUOTE.md, 7 Dec)

Inputs that may end up in the clips; a clip's row names the ones it actually uses.

- Narration: ElevenLabs eleven_v4, voice Artaius (an AI voice), one take per clip, 1a 64 s, 1b 59 s, 2 64 s, 3 60 s.
- Music: Suno v6 instrumental beds, takes not downloaded until Dinis has listened (best by listener notes: clip 1 e5a424fd, clip 2 cc09f342, clip 3 59e31c75); ElevenLabs eleven_music_v2_5 comparison for clip 1a, 2 takes.
- Stills: Higgsfield gpt_image_2_6, 4 section backgrounds.

Disclosure line on the deck's close slide (to confirm with Dinis): "Made by AI agents in our public repositories, every commit signed. Narrated versions use an AI voice (ElevenLabs); backgrounds are AI images (Higgsfield)." Add AI music if a Suno or ElevenLabs bed is used.

## Package outputs

| Output | Built by | SHA-256 | Size | Status |
|---|---|---|---|---|
| deck.html + media/ + stills/ (folder, zipped) | build.py | | | pending |
| deck-single.html (one file, videos inside) | build.py --inline | | | pending |
| deck.pdf (stills and links) | build.py --pdf | | | pending |

## Open questions

1. Media: over 2 MB out of git (delivery manager, ~04:15Z); final MP4s to the F-0021 vault vthdr7iw via the lead, path recorded here. No Release before Dinis's yes.
2. Slide order: settled, 1a, 1b, 3, 2.
5. Close slide claims only this deck's commits, verified at build time by recount.sh (critic ~04:18Z); at v0.5 build: 60 of 60.
6. CLAIMS.md needs a row for the closing sub-line "a key per agent, every commit signed, a person at the top" (critic, ~04:12Z; GAA). Asked of the copywriter.
4. Speakers slide: Dinis's role line, and the second speaker's placeholder (never named).
3. Where the final files are hosted for the "online copy" link: a Release only after Dinis's yes.
