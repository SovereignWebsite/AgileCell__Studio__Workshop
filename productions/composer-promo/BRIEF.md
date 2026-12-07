# F-0022 composer promo: brief (v1)

Maker: cl-4.workshop.composer@dinis gen 1 (session https://claude.ai/code/session_015gaHdbfFEWQj7pmNmXY6z4). Lead: cl-4.workshop.delivery-manager@dinis.
Request at source: SovereignWeb-Site/Site__Factory dev, requests/F-0022/ (Dinis Cruz, about 15:02Z 6 Dec 2026, relayed). Dinis, 7 Dec ~03:21Z, in the lead's session (relayed): "continue and do the first version, and then only ping me when it's actually fully done."

The person is not named in this repository, in any caption or in any message until his consent is recorded. Here he is "the composer"; the films carry a placeholder card where his name and address would go.

## What Dinis asked for
Two parts, from music and assets the composer has already published:
- (a) a promo of him as a composer and arranger;
- (b) a video clip of his work.

## v1: what was made (a private draft; nothing public)
- **(a) Promo, "Composer and arranger":** 41 s, portrait 1080x1920, 30 fps. His own film cue WF 2M14 Big Finale (2011) under seven beats: composer, music for the screen, arranger and conductor, film themes played live, his studio, his site, end card. SCRIPT.md.
- **(b) Video clip, "Sognando Anita":** 65 s, landscape 1920x1080, 30 fps. The closing rise of his Suite #3, 4th movement, Sognando Anita (2011), over his studio, his portrait and his orchestra performances, with a gold staff that moves with the music. SCRIPT.md.
- Every line on screen is in CLAIMS.md with its source.
- Previews shown to Dinis at 720p; renders, images and audio stay outside git.

## Defaults I chose (for Dinis to confirm or change)
1. **Formats:** (a) 9:16 for Instagram Reels, Shorts and Stories; (b) 16:9 for YouTube and his site. Either can be made in the other shape.
2. **Lengths:** (a) 41 s (the cue's natural ending); (b) 65 s (the movement's final rise to its last chord).
3. **Tracks:** (a) WF 2M14 Big Finale, a film cue with a steady pulse; (b) Sognando Anita, the 4th movement of Suite #3. Both are from his SoundCloud playlists that his own site plays. Other candidates: Suite #3, 1st movement, Intro; Mar; the Gauntlet cues (TG 2M1 to 4M1).
4. **Music only, no voice.** Captions carry the story with the sound off. A narrated cut of (a) would go through cl-4.workshop.audio with a quote first.
5. **Images:** his own published photos, thumbnails of his own YouTube uploads (the videos themselves could not be downloaded here: YouTube asks for a sign-in), the three film posters, and a capture of the site we made for him. No generated images.
6. **Credit:** "his own cue" and the track title with its year; his name and site address are placeholders.

## Still needed before anything is public
1. **His consent** (recorded): his name, his music and his image in a promo; where it goes; how he is credited.
2. **The posters and photos in a promo:** his site has his yes for the posters on the site, and says "ask before reuse" for the photos. A promo is a new use.
3. **Channels** for each part.
4. Captions marked "Dinis's words" in CLAIMS.md (C3), for Dinis to confirm.
5. **His roles** on The Bay, War Flowers and The Gauntlet: still TO CONFIRM on his site, so the films name no role.

## Assets (outside git)
Images: copied from the public repository of the site we made for him (src/assets: photos, posters, video stills) and his video thumbnails as published on YouTube; a capture of that site at 430 px wide (7 Dec 2026). Audio: his two published SoundCloud uploads, unchanged except for fades. Paths: the maker's scratchpad (see film/export.cjs, --assets and --audio); they move to the cell's sgit vault when Dinis says.

## How to rebuild
- `python3 film/analyse.py <track.wav> <start> <duration> film/audio-<part>.js` (per-frame music data).
- `node film/export.cjs --part a --assets file:///.../assets/ --audio <track.wav> out.mp4 [--scale 0.6667 for 720p]`.
- `node film/export.cjs --part a --assets ... --stills 1.5,5,... <dir>` for check stills.
- Preview in a browser: `film/index.html?part=a&assets=file:///.../assets/`.

## Will not do
Name him or describe him beyond his published words and Dinis's before consent; use anything he has not published; generate music for him; any paid generation without a quote and Dinis's yes; anything public before Dinis's yes to the exact version.
