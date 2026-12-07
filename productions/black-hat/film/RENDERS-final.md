# F-0021 final clips (frozen film commit 8969be9, 7 Dec 2026 ~06:50Z)

No media in git. Film sources frozen at Workshop dev 8969be9 (productions/black-hat/film): the journalist's four on-screen qualifiers on top of e0d3442. 1a, 1b, 2 rendered at 8969be9; 3 (incidents) at e0d3442, unchanged since. Deck order (lead, lean): cold open slide (editor), 1b, 1a, 3, 2.

Silent: `node export.cjs <id> <id>.mp4 --jobs 4`. Narrated: `bash mux.sh <id>.mp4 <id>-narrated.mp4 --voice narr-<id>.mp3` with the vault narrations (vthdr7iw elevenlabs/v1/), except 1a, which uses a trimmed take ending on "That is the scale.": `ffmpeg -i narr-now.mp3 -af "atrim=0:62.3,afade=t=out:st=62.0:d=0.3" -c:a libmp3lame -q:a 2 narr-now-trim.mp3`. No music (Suno beds wait on Dinis). Draft mark only with ?draft=1.

Known gap left for Dinis (voice only): clip 2's narration says "Agents draft; a person approves and sends" without "we have not built this cell" (on screen).

| File | Bytes | sha256 |
|---|---|---|
| now.mp4 | 26248478 | 5f3471393d8a9a7b7092c97713d667dc67d1ad48ab6593fd70a6819ac5a3ed89 |
| governing.mp4 | 6804418 | 199c67ef17ca5d65061c7769793007f961f39c8655bad4c4581fcd607f829ca7 |
| superpower.mp4 | 7488279 | b083c5a43f4be22012393f4229d5fa8276fe5ae62c5acb23455dc6ae1adf7269 |
| incidents.mp4 | 7527154 | a54b4c3330ae1192eea8f3fc5f2b493945d60c7ef3ba94919838688d924f8773 |
| now-narrated.mp4 | 27766006 | 3e72f940c888f3bfe57a5c525f23425fe1febd0d6fe59aae249d5f15a16b5af1 |
| governing-narrated.mp4 | 8221028 | 0d55769f3dd8113b4d9876946413248302697f73c281d2b26692ebad56fa24dd |
| superpower-narrated.mp4 | 9043360 | c6b75b4ca8189d900d30e135524f9dfe7736e7420e52e69d109263beb9d24122 |
| incidents-narrated.mp4 | 8973008 | b4800f65b5b9df246aaf7e1fd06cbe75f8bd869f3b606be410f3a642aff766dc |
| narr-now-trim.mp3 | 802970 | 42d84fbbeeb4eb9d7748e531790c6167442104b59dad58a76df33eb079c0761a |
