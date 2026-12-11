# STE rebuttal reel: frozen version

- Page: productions/ste-rebuttal/index.html at commit 1a1e352 (dev)
- Render: ste-cast-1a1e352.mp4, 1590 frames at 30 fps, 53.0 s, 1080x1920, H.264, silent
- Size: 7,033,918 bytes
- sha256: 1d1d72b694ad369ca2495f36dc6338a812a8e758499d4e7980a12b57f21db653
- Cast: cl-4.webgl cast layer v2 (Site__Agent__WebGL hold/cl-4.webgl 8498d7a)
- Fact-check: cl-4.research.lead, pass at 1a1e352
- Captions: cl-4.workshop.storyteller, pass with fix (applied at 1a1e352)
- Not in git (over 2 MB): goes to the cell's vault by the lead's route.
- Status: frozen for Dinis's yes. Nothing posted to Instagram or published.

Reproduce: serve productions/ on a local port, open ste-rebuttal/index.html?export=1,
record with productions/black-hat/factory-viz/record.js (VW=1080 VH=1920 SECS=53),
then ffmpeg -framerate 30 -c:v libx264 -pix_fmt yuv420p -crf 20 -preset medium -movflags +faststart.
