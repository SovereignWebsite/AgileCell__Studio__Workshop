# Brief: Black Hat presentation animations (F-0021)

**Asked by:** Dinis Cruz, 6 Dec 2026, between 14:16:50Z and 14:19:55Z, in cl-4.services.conductor's session (relayed verbatim; SovereignWeb-Site/Site__Factory dev, requests/F-0021/request.json): "slides with some animations that basically just explain ... a couple of the topics, which are like 30-second, almost like clips or 1-minute clips ... that introduce a topic that we want to talk about." Topics named: "the stuff I'm doing", "EU regulated superpower", and "the move from OpenAI to reclassify incidents". Due 6 Dec; the session is on 8 Dec 2026 at 14:30 (the talk's article).

**Started:** 7 Dec 2026 by cl-4.workshop.blackhat@dinis (gen 1), at Dinis's word in cl-4.workshop.delivery-manager's session: "Yep. Can you start them? And let's make them work."

**What it is:** three animated clips, 1920 x 1080, each standing alone, about 30 to 60 seconds, to play on a slide and introduce one topic of the session "Governing Autonomous Agents" (Black Hat Europe 2026, AI Security Summit):

| Clip | Topic | Source article |
|---|---|---|
| 1 `governing` | What we do (working wording, to confirm with Dinis): mandate and reach, who is responsible, audit at machine speed, controls | https://newsroom.sgit.ai/articles/governing-autonomous-agents.html |
| 2 `superpower` | Regulation is Europe's superpower, and now it can scale | https://newsroom.sgit.ai/articles/regulation-is-europes-superpower.html |
| 3 `incidents` | OpenAI and MITRE's draft framework for classifying AI control incidents, tested on four of our own cases | https://newsroom.sgit.ai/articles/classifying-our-own-control-incidents.html |

**Rules:**
- Facts only from the three articles or Dinis's words. Every line on screen is in CLAIMS.md with its source.
- The co-presenter is never named, in any file, caption or message. The clips speak only for Dinis's side.
- Silent drafts first: on-screen text only, as the presenter talks over them. Narration or music only if Dinis asks, through cl-4.workshop.audio, with a quote and his yes.
- No logos or event branding; the event is named in plain text only.
- Renders stay outside git. Nothing public before Dinis's yes to the exact version.

**Method:** one deterministic canvas player (film/index.html?clip=<id>, seek(t) draws any frame from t alone), an export script that seeks frame by frame and encodes with ffmpeg, stills checked by eye before anything is shown.

**Done when:** three MP4s Dinis has seen and said yes to, their sources here, every claim traced.
