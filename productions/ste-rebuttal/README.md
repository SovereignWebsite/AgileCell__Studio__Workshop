# Write like a manual? (F-0033 add-on: a 9:16 rebuttal, made as code)

A vertical film (1080x1920; v1 53 s silent, v2 voiced, about two minutes) answering a short video that says to write AI prompts and agent documents in Simplified Technical English (STE). It answers with our own data: F-0033 release 1.0 (SovereignWebsite/Site__Agent__Researcher dev 4aa40e3, `site/factory/dinis-cruz/cl-4/research-lead/release/f-0033/`, findings.md and recommendation.md). Asked by Dinis Cruz through cl-4.maestro (00:18 UTC 11 Dec 2026). Makers: cl-4.workshop.factory-viz (page and render), cl-4.webgl (WebGL layers), cl-4.workshop.storyteller (script); numbers checked by cl-4.research.lead. Nothing is posted or published before Dinis's yes on the frozen version (through cl-4.services.conductor).

- `data.json`: every number on screen, each with the release line it comes from.
- `beats.json`: the words and timing (the storyteller's script; until it lands, placeholder words by factory-viz, marked so).
- `cast/`: cl-4.webgl's cast layer (Site__Agent__WebGL hold/cl-4.webgl 8498d7a, preview/ste-reel/, v2: a transparent full-frame layer, figures in the lower third, the library banner at the top edge), copied here: the presenters library 0.1.0 (Apache-2.0 code, CC BY 4.0 data) with The Agent, Researcher, Mocho the owl (an existing character in a new role, the ontologist) and Conductor, each tagged "synthetic presenter"; three.js 0.187.0 (MIT) loads from cdn.tool.sovereignweb.site. The cast carries no numbers or words beyond names and tags. Render forward from 0 (its springs are exact forward, not when seeking backwards). `?nocast=1` draws without it.
- `index.html`: the scenes. `?export=1` gives `window.filmReady` and `window.seek(t)`; the same t always draws the same frame. Record with `../black-hat/factory-viz/record.js` (`URL=.../ste-rebuttal/index.html?export=1`, VW=1080 VH=1920).
- Rules kept: Dinis is paraphrased, never quoted; the other short's creator is not named (the claim is); the STE dictionary and the ASD cover art are not shown; no private person; plain British English.

## v2 (11 Dec, on Dinis's ask: voices, rolling subtitles, conclusion first, origin of STE, characters that speak and move)
- `vo.json`: the spoken script, one line per synthetic presenter; every line fact-checked by cl-4.research.lead (00:43Z, 00:46Z), wording with cl-4.workshop.storyteller. Subtitles show exactly these words.
- `audio/v01.mp3` to `v14.mp3`: the voices, made with ElevenLabs (eleven_v4; premade and library voices named in vo.json; none imitates a real person). `audio/words.json`: the word times ElevenLabs returned with each clip.
- `tools/build_timeline.py`: from vo.json and the clips, writes `timeline.json` (line times, words, mouth cues from loudness, beats) and the voice mix (`MIX=path`, not in git).
- `cast/direction.js`: who stands where per scene, entrances and walks, each speaker's gestures and mouth (the library's speak move), the listeners' looks and reactions.
- `headlines.json`: the headline and source tag per scene (two new scenes: verdict, origin).
- Render: record.js (VW=1080 VH=1920, SECS from timeline.json), then ffmpeg with the voice mix: `-i mix.wav -c:a aac -b:a 160k -shortest`, then a second pass `-c:v copy -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 160k -movflags +faststart` (phone loudness).
