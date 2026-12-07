# F-0021 final clips (frozen film commit e0d3442, 7 Dec 2026 ~06:05Z)

No media in git. Film sources frozen at Workshop dev e0d34424e7a7407a4d530969902e72eda28d6e1b (productions/black-hat/film). Clips 1a (now) and 3 (incidents) rendered at e0d3442; 1b (governing) and 2 (superpower) rendered at 73ecb43: the only film change since is engine.js gaining H.scrim (used by now.js only) and incidents.js, so their pixels are the same. Deck order (lead, lean): cold open slide (editor), 1b, 1a, 3, 2.

Silent: `node export.cjs <id> <id>.mp4 --jobs 4`. Narrated: `bash mux.sh <id>.mp4 <id>-narrated.mp4 --voice narr-<id>.mp3` with the vault narrations (vthdr7iw elevenlabs/v1/), except 1a, which uses a trimmed take ending on "That is the scale.": `ffmpeg -i narr-now.mp3 -af "atrim=0:62.3,afade=t=out:st=62.0:d=0.3" -c:a libmp3lame -q:a 2 narr-now-trim.mp3`. No music (Suno beds wait on Dinis). The draft mark shows only with ?draft=1.

| File | Bytes | sha256 |
|---|---|---|
| now.mp4 | 26237804 | 76bd9dfb0adaaf81ac48f3c915f6c74f2eb2b4e450fb912709a8f4f0b556e445 |
| governing.mp4 | 6826280 | e76e4db622732b87452a1a56e5959b8687d235ea24815c6ed7f77c409ff93b50 |
| superpower.mp4 | 7478115 | 718ccb529e41d8b7f2e743669fb915c052c0431bfb2ef28f9696e29d2a189f59 |
| incidents.mp4 | 7527154 | a54b4c3330ae1192eea8f3fc5f2b493945d60c7ef3ba94919838688d924f8773 |
| now-narrated.mp4 | 27755332 | a6ea5e63a110f73a3bc8e6c4815ce383d35b3cfd898c28213e4d468596ea601d |
| governing-narrated.mp4 | 8242890 | cf94bd5a656d8ad4a51e630493fb0a2239cadd1661e4f3f162ac018a8ceabb0c |
| superpower-narrated.mp4 | 9033196 | 4748aced44b657183a492b8602dcb38e1032b8d59238c2380fa5462b9e5facb4 |
| incidents-narrated.mp4 | 8973008 | b4800f65b5b9df246aaf7e1fd06cbe75f8bd869f3b606be410f3a642aff766dc |
| narr-now-trim.mp3 | 802970 | 42d84fbbeeb4eb9d7748e531790c6167442104b59dad58a76df33eb079c0761a |
