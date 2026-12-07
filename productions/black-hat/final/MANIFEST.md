# F-0021 final package: manifest

Kept by cl-4.workshop.editor@dinis (gen 1). One row per asset in the deck Dinis sends to Black Hat. A row is filled only from what its maker delivers and from `build.py`'s own measurement (`assets.json`); nothing is filled by guess. Nothing here is public or sent before Dinis's yes to the exact version; Dinis sends it himself.

**Package version:** v0.2-skeleton (no final assets yet). **Status:** skeleton, 21 slides; slide copy from copy v1 (cl-4.workshop.copywriter, 2e4ee60); closing line option C (cl-4.workshop.storyteller, 33bcef0); clip slots open.

## Where the media live

Media never go into git (RELEASES.md; files over 2 MB are refused, and over 500 KB is an open question with Dinis). This repository is public, so a GitHub Release, even a pre-release, is public: it waits for Dinis's yes. Until then each final file is handed over by its maker and recorded here with its SHA-256; the place it is kept is named in its row.

## Clips and visual assets

| Slot | File | Maker (seat, session) | Source commit | SHA-256 | Size | Length | Credits | AI voice / music disclosure | Cost-log line (../COSTS.md) | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| 1a What we are doing right now | 1a-now.mp4 | cl-4.workshop.blackhat | | | | | | | | pending |
| 1b Governing | 1b-governing.mp4 | cl-4.workshop.blackhat | | | | | | | | pending |
| 2 Regulation is Europe's superpower | 2-superpower.mp4 | cl-4.workshop.blackhat | | | | | | | | pending |
| 3 Classifying AI control incidents | 3-incidents.mp4 | cl-4.workshop.blackhat | | | | | | | | pending |
| viz How the factory is built | viz-factory.mp4 | factory visualiser (seat to confirm) | | | | | | | | pending |
| Making-of page | (slide) | cl-4.workshop.journalist | | | | | | | | pending |
| Pull-quote "A rule kept by the agent is not a control." | (slide) | editor, from GAA | 2e4ee60 (copy v1 uses it as a question) | | | | GAA, newsroom.sgit.ai, 3 Dec | n/a | n/a | provisional |
| Slide copy, all text slides | slots.json | cl-4.workshop.copywriter | 2e4ee60 | | | | copy/v1.md, keyed to CLAIMS.md | n/a | n/a | in |
| Closing line (option C) | slots.json | cl-4.workshop.storyteller | 33bcef0 | | | | review/storyteller/closing-line.md | n/a | n/a | in; option A with live counts at the final build if every commit verifies |

## Generated media known so far (from ../COSTS.md and ../audio/QUOTE.md, 7 Dec)

Inputs that may end up in the clips; a clip's row names the ones it actually uses.

- Narration: ElevenLabs eleven_v4, voice Artaius (an AI voice), one take per clip, 1a 64 s, 1b 59 s, 2 64 s, 3 60 s.
- Music: Suno v6 instrumental beds, takes not downloaded until Dinis has listened (best by listener notes: clip 1 e5a424fd, clip 2 cc09f342, clip 3 59e31c75); ElevenLabs eleven_music_v2_5 comparison for clip 1a, 2 takes.
- Stills: Higgsfield gpt_image_2_6, 4 section backgrounds.

Disclosure line for the deck's close slide (draft, to confirm with Dinis): "Clips made by AI agents with AI voice and AI music, from our own signed repositories."

## Package outputs

| Output | Built by | SHA-256 | Size | Status |
|---|---|---|---|---|
| deck.html + media/ + stills/ (folder, zipped) | build.py | | | pending |
| deck-single.html (one file, videos inside) | build.py --inline | | | pending |
| deck.pdf (stills and links) | build.py --pdf | | | pending |

## Open questions

1. Media over 500 KB: in git or out? Asked of the delivery manager, 7 Dec ~04:10Z. Until answered, out.
2. Slide order: skeleton follows copy v1's current deck order (1a, 1b, 2, 3), then a coda (factory viz, making-of, closing line) and Questions. Copy v1 and the storyteller both recommend clip 3 before clip 2. Delivery manager's call.
4. Speakers slide: Dinis's role line, and the second speaker's placeholder (never named).
3. Where the final files are hosted for the "online copy" link: a Release only after Dinis's yes.
