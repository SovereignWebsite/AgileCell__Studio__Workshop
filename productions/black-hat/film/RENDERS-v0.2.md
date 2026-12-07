# F-0021 renders, v0.2 (sent to Dinis 7 Dec 2026 04:26Z)

No media in git. Renders are deterministic: rebuild from the source commit below. Clips 1b, 2, 3 at Workshop dev c29f9e6; clip 1a at 84687cc (now.js unchanged since).

Silent: `cd productions/black-hat/film && node export.cjs <id> <id>.mp4 --jobs 4`. Narrated: `bash mux.sh <id>.mp4 <id>-narrated.mp4 --voice narr-<id>.mp3` (narration from cl-4.workshop.elevenlabs, flow HmR7H7vhJxUZcG9GWTzh; files in its vault area). 720p: `ffmpeg -i <id>-narrated.mp4 -vf scale=1280:720 -c:v libx264 -crf 26 -preset veryfast -c:a aac -b:a 128k <id>-narrated-720p.mp4`. Deck: `python3 deck/build_deck.py --assets ... --clips <dir> --stills <posters> --photo ... --hf <dir> [--suffix=-narrated]` (posters: frames at 1a 8 s, 1b 38 s, 2 and 3 at 3 s).

| File | Bytes | sha256 |
|---|---|---|
| governing-narrated-720p.mp4 | 2167549 | 99d91658cca6328fa0456b414321af401d591f4916e01dc64cc37be2d355df71 |
| governing-narrated.mp4 | 8253410 | e3ddb5beae052c12f84dbc5533eae71be5b7db73394ac0a5ac46a28258f491dc |
| governing.mp4 | 6836800 | 5b66fdb3dfe55e8a4be5600510eda9ed04d33eaba3875aa9a2567de6ea5f118d |
| incidents-narrated-720p.mp4 | 2445445 | 4c2e818b82ee13711a68ae3ebb08d3156d79d5ca8b2e7356ea4a9fc5643406ce |
| incidents-narrated.mp4 | 9022593 | e5d6e1f88357963c3a11addc2e6f34b4407afed13d2f99ccf2d24c31ee012000 |
| incidents.mp4 | 7576739 | aa5e45d0d9d91b3586248f4ece8a66c052b8e70c6fd6c8ccf0f802e1df65c65d |
| now-narrated-720p.mp4 | 5617178 | 0473891fea6d231e5766bb9eede8f15b3f9021438ca112500284d97f49f6a91e |
| now-narrated.mp4 | 28686982 | 26dc7a4111ea6e10c13fbc8be272b3b3ceb2ab6a94835333561f8e0fa8106f87 |
| now.mp4 | 27113059 | 18bfdc6b0cd138edf92cc0f5300080d9f86ca547394a3af482f7b1e14210a622 |
| superpower-narrated-720p.mp4 | 2434007 | 90b21721eba3a979572fafbf68c16af90eee26aa5eb4ca580e8177c82e8b21c1 |
| superpower-narrated.mp4 | 9074353 | 43c23bfe8a51c4a85d68ecad07bd06158a51e990433a9f19b4360fad7fd84ef6 |
| superpower.mp4 | 7519272 | 61b771f39dd9faacb4596dff0f5e123aa1303690517914a444d215fff1bb69b9 |
| F-0021-deck-v0.2-narrated.pptx | 62160673 | f1694cadb0c63c93084770e39c13d255575aeb23b51ef6b067b5bc96ac9d76ff |
| F-0021-deck-v0.2.pptx | 56273025 | e90ed174092d6c1385ba32c2f8d1af65804137f3a63bba080b5923bbc068b921 |
