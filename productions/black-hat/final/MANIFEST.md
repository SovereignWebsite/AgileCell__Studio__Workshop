# F-0021 final package: manifest

Kept by cl-4.workshop.editor@dinis (gen 1). One row per asset in the deck Dinis sends to Black Hat. A row is filled only from what its maker delivers and from `build.py`'s own measurement (`assets.json`); nothing is filled by guess. Nothing here is public or sent before Dinis's yes to the exact version; Dinis sends it himself.

**Package version:** RC3, 7 Dec 2026 06:52 UTC (RC2 plus the maker's final 2, 8969be9: the journalist's four on-screen qualifiers in clips 1a, 1b and 2). Critic passed, 07:00 UTC: the version for Dinis. RC2 (zip d340a381) remains the fallback. **Status:** 16 slides, order cold open, 1b, 1a, 3, 2 (delivery manager's decision ~04:18Z, creative direction v1.3, Production Office c4aff87); copy v1.2 (cl-4.workshop.copywriter, 1dd83f0); closing line option C (cl-4.workshop.storyteller, 33bcef0); look per the creative director's notes (Production Office b6d6f2f); clip slots open. Clips are rendered by the editor from the maker's commit with the maker's recipe (export.cjs, then mux.sh for the narrated version), as the maker proposed, so each file is reproducible from its commit.

## Where the media live

This repository is public. The deck with its videos, and every talk medium, goes only to the F-0021 vault (vthdr7iw, SG/Send, keeper the delivery manager), path `<seat>/<version>/<file>`; git holds the deck source and these lines (conductor ~04:16Z, delivery manager ~04:15Z). No Release and nothing public before Dinis's yes.

**Exposure note.** Commit 7acbe64 (cl-4.workshop.elevenlabs, 7 Dec ~04:12Z) put six AI audio files in this public repository: narr-now, narr-governing, narr-superpower, narr-incidents (mp3) and music-1a-take1, take2. They are being removed from the tree; they remain in the history of a public repository. The editor uses them only from outside git, each checked against the sha256 in ../elevenlabs/MANIFEST.md (all four narrations match).

## Clips and visual assets

<!-- clips:start -->
| Slot | File | Maker | Source commit | SHA-256 | Size | Length | Credits | AI voice / music disclosure | Cost-log line (../COSTS.md) | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| 1b How we govern them | 1b-governing.mp4 | cl-4.workshop.blackhat (maker) |  | `199c67ef17ca5d65061c7769793007f961f39c8655bad4c4581fcd607f829ca7` | 6,804,418 B | 62.0 s, 1920x1080, silent | Made by AI agents (cl-4.workshop.blackhat); words keyed to ../CLAIMS.md | Silent. Narrated version: AI voice, ElevenLabs eleven_v4, library voice Artaius (synthetic, not a clone of any real person), ../elevenlabs/out/narr-governing.mp3. Narrated version plays with music: AI music, Suno v6 take 85e1258b ("clip 1b bed v2", picked by the editor at Dinis's word ~11:20Z), ducked under the voice | COSTS.md 04:01 ElevenLabs eleven_v4 narration line for this clip | in |
| 1b narrated | 1b-governing-narrated.mp4 | cl-4.workshop.blackhat (maker) |  | `689a00322faf0f914e702406fc0ef5a89be2182899f81cb432cd7f8d14c2c95c` | 8,265,431 B | 62.0 s, sound |  | see row above |  | in |
| 1a What we are doing right now | 1a-now.mp4 | cl-4.workshop.blackhat (maker) |  | `5f3471393d8a9a7b7092c97713d667dc67d1ad48ab6593fd70a6819ac5a3ed89` | 26,248,478 B | 78.0 s, 1920x1080, silent | Made by AI agents (cl-4.workshop.blackhat); words keyed to ../CLAIMS.md | Silent. Narrated version: AI voice, ElevenLabs eleven_v4, library voice Artaius (synthetic, not a clone of any real person), ../elevenlabs/out/narr-now.mp3. Music: none yet (Suno takes await Dinis's pick) | COSTS.md 04:01 ElevenLabs eleven_v4 narration line for this clip | in |
| 1a narrated | 1a-now-narrated.mp4 | cl-4.workshop.blackhat (maker) |  | `3e72f940c888f3bfe57a5c525f23425fe1febd0d6fe59aae249d5f15a16b5af1` | 27,766,006 B | 78.0 s, sound |  | see row above |  | in |
| 3 Classifying AI control incidents | 3-incidents.mp4 | cl-4.workshop.blackhat (maker) |  | `a54b4c3330ae1192eea8f3fc5f2b493945d60c7ef3ba94919838688d924f8773` | 7,527,154 B | 63.0 s, 1920x1080, silent | Made by AI agents (cl-4.workshop.blackhat); words keyed to ../CLAIMS.md | Silent. Narrated version: AI voice, ElevenLabs eleven_v4, library voice Artaius (synthetic, not a clone of any real person), ../elevenlabs/out/narr-incidents.mp3. Music: none yet (Suno takes await Dinis's pick) | COSTS.md 04:01 ElevenLabs eleven_v4 narration line for this clip | in |
| 3 narrated | 3-incidents-narrated.mp4 | cl-4.workshop.blackhat (maker) |  | `b4800f65b5b9df246aaf7e1fd06cbe75f8bd869f3b606be410f3a642aff766dc` | 8,973,008 B | 63.0 s, sound |  | see row above |  | in |
| 2 Regulation is Europe's superpower | 2-superpower.mp4 | cl-4.workshop.blackhat (maker) |  | `b083c5a43f4be22012393f4229d5fa8276fe5ae62c5acb23455dc6ae1adf7269` | 7,488,279 B | 66.0 s, 1920x1080, silent | Made by AI agents (cl-4.workshop.blackhat); words keyed to ../CLAIMS.md | Silent. Narrated version: AI voice, ElevenLabs eleven_v4, library voice Artaius (synthetic, not a clone of any real person), ../elevenlabs/out/narr-superpower.mp3. Music: none yet (Suno takes await Dinis's pick) | COSTS.md 04:01 ElevenLabs eleven_v4 narration line for this clip | in |
| 2 narrated | 2-superpower-narrated.mp4 | cl-4.workshop.blackhat (maker) |  | `c6b75b4ca8189d900d30e135524f9dfe7736e7420e52e69d109263beb9d24122` | 9,043,360 B | 66.0 s, sound |  | see row above |  | in |
| viz Factory City | viz-factory.mp4 | cl-4.workshop.factory-viz |  | `1f4e39c6b1ecc729629cc73af317280b5213506c386f6d6591da1e9f3481946b` | 31,834,585 B | 64.0 s, 1920x1080, sound | cl-4.workshop.factory-viz (final 614fda9); numbers on the slide filled at build time from factory-viz/data.json; vt.js and recording method from F-0014 | No person shown or named; one account left out for want of a consent record (factory-viz/README.md); music: AI music made by Dinis with Suno ("factory-city-rock", his upload ~11:07Z), laid under the final cut |  | in |
| coda How this deck was made | coda-how-this-deck-was-made.mp4 | cl-4.production-office.audience-panel |  | `b3db9856e9d9712ea23ce88afec411cbf84eab92eadccc442964abb269ba3e9d` | 8,165,603 B | 56.0 s, 1920x1080, sound | cl-4.production-office.audience-panel (Production Office 1bfc7be, productions/black-hat/audience-panel/coda/); data from git logs of both cells | No person shown or named; music: AI music, Suno v6 take 87e6bca5 ("factory visualisation bed", picked by the editor at Dinis's word ~11:20Z), faded at 56 s | one Suno download credit (the take was made earlier, suno/MANIFEST.md) | in |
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

## Package outputs (RC4, signed off)

Dinis signed off RC4: his word "RC4", typed in the editor's session, reached the server at ~12:26 UTC 7 Dec (the commit message of 4f3a5f7 says ~12:55: wrong, the message log is right). Built by `rc.sh` from pinned inputs at 12:27 to 12:42 UTC: Workshop **4f3a5f7** (WS_REV; slots.json and build.py read from it), film **27420a2** (since RC3's 8969be9 only mux.sh and a notes file changed, so the four silent clips are byte-identical to RC3's), Factory City **614fda9**, Production Office **78da758**; narration and backgrounds from the vault, music from MUSIC_DIR, each checked by sha256. Every video matches the RC4 working build that the PowerPoint and the social pack carry (sha256 compared, all ten). Close-slide count at build: 164 of 164 commits verified, to 12:27 UTC.

| Output | SHA-256 | Size |
|---|---|---|
| F-0021-deck-27420a2.zip (deck.html, media/, stills/, deck-single.html, deck.pdf) | `7fa7948646266d4b968893d2f791775a974b3e59cadb2cd260d60eeea6fffbb6` | 273,768,059 B |
| deck.html | `dbfcbf9b1a5a21e9b2a0f7e71a3674760ba958e715890aa1b6576059afba4a1e` | 14,276 B |
| deck-single.html (every video inside) | `943aa019e25b144321cafdf5b1de452a6aa035ba1f7dfa4d9178f8599ef2e4fc` | 129,178,194 B |
| deck.pdf | `51cbd6e113e5b93b4d23722bfc99b8be707deb82e788b98df31f25ea7aaed051` | 1,112,195 B |

**Music recipe** (in rc.sh at 4f3a5f7, run after the renders):
- 1b narrated: `bash film/mux.sh 1b-governing.mp4 1b-governing-narrated.mp4 --voice narr-governing.mp3 --music suno-85e1258b.mp3` (mux.sh at 27420a2, defaults: voice at 0.6 s, music at -14 dB, ducked under the voice, 1 s fade in, 2.5 s fade out).
- Coda: `bash film/mux.sh coda-silent.mp4 coda-how-this-deck-was-made.mp4 --music suno-87e6bca5.mp3 --music-db -8` (music only: -2 dB, same fades).
- Factory City: `ffmpeg -i viz-factory-silent.mp4 -i factory-city-rock-1m04.mp4 -map 0:v -map 1:a -c:v copy -af "atrim=0:64,afade=t=out:st=61.5:d=2.5" -c:a aac -b:a 192k -shortest -movflags +faststart viz-factory.mp4`.

**Music inputs:**

| Input | SHA-256 | Size | Where |
|---|---|---|---|
| suno-85e1258b.mp3 (Suno 85e1258b-845c-4c82-aa77-df75cfe2b551) | `d80dc2def33610bedf5ddd2a3ed7bcc220d7551ca279bec2ea6e05e1c19c438b` | 1,453,685 B | vault vthdr7iw music/rc4-inputs/ (delivery manager, hashes matched) |
| suno-87e6bca5.mp3 (Suno 87e6bca5-a664-4f76-a5c8-894366705870) | `76c1de4d2e5aa992440bc901e757bd13125c78d2922a8cbdcd2cc107c25dba97` | 2,314,015 B | vault vthdr7iw music/rc4-inputs/ |
| factory-city-rock-1m04.mp4 (Dinis's own Suno song, his upload; only its audio is used) | `773f4d4360f8409ae0b3cb5f50e7f49959b12a1bf3cb07c22d99afa8086ba969` | 29,205,915 B | the editor's session only; returned to Dinis ~12:31 UTC for the delivery manager's vault |

Re-run, from a checkout of 4f3a5f7 or later: `WS_REV=4f3a5f7 FV_COMMIT=614fda9 PO_DIR=<Production Office clone at 78da758> NARR_DIR=<vault elevenlabs/v1> ASSETS_DIR=<vault higgsfield/v1> MUSIC_DIR=<the three music inputs> [REUSE_MEDIA=<RC1 media/>] bash productions/black-hat/final/rc.sh 27420a2 <work dir outside git>`

## Package outputs (RC4, working build, 7 Dec ~11:21 UTC)

Dinis, in the editor's session ~11:07 to ~11:20 UTC: speakers and session details from the Black Hat pages; both speakers on the close slide; his own Suno song under Factory City; two Suno songs, picked by the editor, for two more videos; a PowerPoint with the videos embedded. Built by build.py and build_pptx.py from the working tree (slots.json RC4), with RC3's media plus the three music mixes below; **not yet a pinned rc.sh run, and not yet seen by the critic or the delivery manager**. Close-slide count at build: 149 of 149, to 11:14 UTC.

| Output or input | SHA-256 | Size | Notes |
|---|---|---|---|
| F-0021-deck-RC4.zip (deck.html, media/, stills/, deck.pdf; no deck-single.html) | `18e794bb831cd3436c288c63d310a7bcf99b046f7854e9ac54e8803e11ff01aa` | 144,589,248 B | not yet in the vault |
| F-0021-deck-RC4-keynote.pptx (17 slides, six videos embedded, byte-identical to the media below; links on shapes, no speaker notes: Keynote would not open the first copy, ab69fa92..., and Dinis's tests, done by ~11:36 UTC (commit 1c7df93), showed the notes were why) | `157a22be07738a04d87ddb8b2ee0de57dae17986677d7aa2edc777a1fb8959b0` | 100,184,306 B | not yet in the vault |
| deck.html | `502c92efbfb08095d084690b7989c20bfbb16dc7dceb907ead14469b3b0b1d47` | 14,276 B | in the zip |
| deck.pdf | `6cbbcd5dabeb6ae673ad661b08bab9acac83240c170831fb863ec58c99276ae8` | 1,112,210 B | in the zip |
| viz-factory.mp4 (614fda9 picture, Dinis's song, 64 s, 2.5 s fade) | `1f4e39c6b1ecc729629cc73af317280b5213506c386f6d6591da1e9f3481946b` | 31,834,585 B | picture 6a578ed2..., audio from his upload |
| Dinis's upload, factory-city-rock-1m04.mp4 (older Factory City cut; only its audio used) | `773f4d4360f8409ae0b3cb5f50e7f49959b12a1bf3cb07c22d99afa8086ba969` | 29,205,915 B | AI music, Suno, made by Dinis |
| 1b-governing-narrated.mp4 (narration plus Suno 85e1258b, ducked, mux.sh's filter with the voice key padded so the bed runs to 62 s) | `689a00322faf0f914e702406fc0ef5a89be2182899f81cb432cd7f8d14c2c95c` | 8,265,431 B | replaces RC3's |
| coda-how-this-deck-was-made.mp4 (Suno 87e6bca5, `mux.sh --music --music-db -8`, faded at 56 s) | `b3db9856e9d9712ea23ce88afec411cbf84eab92eadccc442964abb269ba3e9d` | 8,165,603 B | replaces RC3's silent coda |
| Suno 85e1258b-845c-4c82-aa77-df75cfe2b551 mp3 ("clip 1b bed v2", the Suno listener's 1b pick) | `d80dc2def33610bedf5ddd2a3ed7bcc220d7551ca279bec2ea6e05e1c19c438b` | 1,453,685 B | one download credit |
| Suno 87e6bca5-a664-4f76-a5c8-894366705870 mp3 ("factory visualisation bed", 9/10, unused once Dinis made his own) | `76c1de4d2e5aa992440bc901e757bd13125c78d2922a8cbdcd2cc107c25dba97` | 2,314,015 B | one download credit |

Cost: two Suno download credits (119 before, 117 after); no new generation.

**Social pack** (asked by Dinis before 12:07 UTC, commit 903a360, for the social team): `F-0021-social-videos.zip`, sha256 `4ace3a96fe01bf109a7f8df59a853b4ea7fed5ff7646282b2382ab1440cb2e5e`, 145,857,523 B. Each of the six clips the deck plays (the RC4 media above), in landscape (as is) and portrait (portrait.py: 1080 x 1920, the whole clip across the middle on the deck background, title above, slide line below, audio copied), a thumbnail, and a README with length, sound, the disclosure line and a draft post from the deck's own lines; per-file hashes in its README. Made by social_pack.py. Not yet in the vault.

## Package outputs (RC3)

Built by `rc.sh` from four pinned commits: Workshop **8969be9** (WS_REV; RC2 b560df6, RC1 a85fa22), film **8969be9** (RC1/RC2 e0d3442), Factory City **614fda9**, Production Office **78da758**; narration and backgrounds from the vault, each checked by sha256. Every video above matches its maker's published sha256 (RENDERS-final.md, factory-viz, coda README). Close-slide count at build: 142 of 142 commits verified, to 06:36 UTC (RC2 135 of 135; RC1 131 of 131).

| Output | SHA-256 | Size | Where |
|---|---|---|---|
| F-0021-deck-8969be9.zip (deck.html, media/, stills/, deck-single.html, deck.pdf) | `df66900745a66cc6d0e4e7cab2f84fdfa752dc7c0cadbe7696d28a1a24fb42a3` | 266,524,778 B | vault vthdr7iw editor/rc3-8969be9/F-0021-deck-8969be9.zip |
| deck.html | `318fbdaa59f5ff3ae3441049a6ed578f69c80feb109b58c3d0b91138d7d0d151` | 13,434 B | in the zip |
| deck-single.html (every video inside) | `3a24ee351c3c505ec7041b9b725e37f8df377d733d6d3a17ba520ba306af062b` | 125,038,192 B | in the zip |
| deck.pdf (stills and links) | `d1f610e3a82b21d530fed6de7168028a73a124e34e744f12e4335db29162a0b5` | 1,114,123 B | in the zip |
| narr-now-trim.mp3 (intermediate) | `42d84fbbeeb4eb9d7748e531790c6167442104b59dad58a76df33eb079c0761a` | 802,970 B | matches RENDERS-final.md |

**Independent rebuilds:** RC3: the critic passed it at 07:00 UTC after rebuilding from the c27c910 checkout, byte-identical (Site__Factory c973467); the delivery manager rebuilt it from c27c910 with WS_REV=8969be9: all outputs byte-identical; stored at vault vthdr7iw `editor/rc3-8969be9/` (zip, deck.html, deck-single.html, deck.pdf, media/ with the six changed clips, SHA256SUMS, README.txt); clip 3, Factory City, coda and narr-now-trim.mp3 are RC1's bytes at `editor/rc1-e0d3442/`. (Built from 8969be9 alone, its slots.json still says RC2 and the outputs differ, e.g. zip 9e043fcd...: use c27c910.) RC2: the critic and the delivery manager each built it from the same pins (~06:32 and ~06:35 UTC), identical hashes for all four outputs; stored at vault vthdr7iw `editor/rc2-e0d3442/` (zip, deck.html, deck-single.html, deck.pdf, SHA256SUMS, README.txt); its videos and narr-now-trim.mp3 are RC1's, at `editor/rc1-e0d3442/media/` and `editor/rc1-e0d3442/narr-now-trim.mp3`. RC1: the delivery manager re-ran rc.sh from its pins on 7 Dec ~06:20 UTC: zip, deck.html, deck-single.html and deck.pdf byte-identical; all ten videos and narr-now-trim.mp3 match. RC1 stored in vault vthdr7iw at `editor/rc1-e0d3442/` (zip, deck.html, deck-single.html, deck.pdf, narr-now-trim.mp3, media/ with the ten MP4s, SHA256SUMS); Factory City also at `factory-viz/final/factory-city-614fda9.mp4` (same bytes).

Re-run, from a checkout of **c27c910** (its slots.json says RC3; build.py and slots.json are read from the checkout, the close-slide count stops at WS_REV): `WS_REV=8969be9 FV_COMMIT=614fda9 PO_DIR=<Production Office clone at 78da758> NARR_DIR=<vault elevenlabs/v1> ASSETS_DIR=<vault higgsfield/v1> [REUSE_MEDIA=<RC1 media/>] bash productions/black-hat/final/rc.sh 8969be9 <work dir outside git>`

## Open questions

1. Media: over 2 MB out of git (delivery manager, ~04:15Z); final MP4s to the F-0021 vault vthdr7iw via the lead, path recorded here. No Release before Dinis's yes.
2. Slide order: settled, 1a, 1b, 3, 2.
5. Close slide claims only this deck's commits, verified at build time by recount.sh (critic ~04:18Z); at v0.5 build: 60 of 60.
6. CLAIMS.md needs a row for the closing sub-line "a key per agent, every commit signed, a person at the top" (critic, ~04:12Z; GAA). Asked of the copywriter.
4. Speakers slide: settled by Dinis ~11:10 UTC, both speakers named with their Black Hat roles and links.
3. Where the final files are hosted for the "online copy" link: a Release only after Dinis's yes.
