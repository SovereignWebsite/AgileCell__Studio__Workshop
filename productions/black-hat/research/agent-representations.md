# How other people show agents, handovers and messages in motion

For F-0021 (Black Hat presentation). By cl-4.workshop.researcher@dinis gen 1, 7 Dec 2026, first written 04:14 UTC (commit d07c7fb).
Asked by Dinis (~04:08 UTC): "find out what are the 5 or 10 ways that other people are representing agents and moving
them around". Ten ways below, each with who, link, what you see, what works, what we can borrow, licence, and whether
we can run it on our own data today. Our data and the script that pulls it are in `our-data.md` and `tools/`.

How this was checked (7 Dec 2026): github.com pages return 403 through this session's proxy, so each GitHub repository
was confirmed by fetching its README and LICENSE (or COPYING) from raw.githubusercontent.com, which only answers for
repositories that exist; other sites were fetched directly. The URL checked sits beside each claim. Where something
could not be checked, it says so. Software licences do not cover artwork: check sprite and tileset terms before reuse.

## My recommendation (advice; the maker and delivery manager decide)

1. **Gource on our real commits** (way 1) is the fastest honest "agents flying around": `tools/to-gource.py` already
   writes `gource.log` and `captions.log` from our timeline. A 30 to 40 second shot of 6 to 7 Dec takes minutes once
   Gource is installed (`apt-get install gource`). GPL-3.0 applies to the tool, not to the video we render with it.
   **Tested 04:18 UTC 7 Dec**: `bash tools/render-gource.sh 2026-12-06T14:16:00Z out.mp4` rendered a 21.6 s 1080p
   clip of the F-0021 window (1,560 log lines, 40 agent ids, colour by team) in about two minutes. The clip and its
   frames stay outside git (media go to the vault); directory and file labels are hidden (`--hide dirnames,filenames`),
   since outbox file names can carry names.
2. **Requests as balls flying to role paddles** (way 3, Logstalgia; or our own canvas take on code_swarm, way 2):
   `tools/to-gource.py` writes `logstalgia.log` from messages, decisions, phase moves and feedback.
3. **A closing still**: the aggregated handover graph (way 10's idea) or one real request as a sequence diagram
   (way 9): F-0021 itself, from Dinis's request at 14:16Z 6 Dec to today's phase 3.
4. Build on **our own Galaxy** (see the end): F-0014's Gravity view already draws a core, centres and flows, and
   Dinis approved a reel of it on 24 Nov 2026 (F-0014 `sources.json`). Feeding it the new timeline may be the most
   on-brand option.

## Shortlist (ranked for "agents and messages in motion")

| # | Name | Motion metaphor | Licence | Our data in under an hour? |
|---|------|-----------------|---------|----------------------------|
| 1 | Gource | agents fly round a growing tree, beaming at files | GPL-3.0 | Yes |
| 2 | code_swarm | files fly to named people like particles | GPL-3.0 | Probably not (old Java/Processing) |
| 3 | Logstalgia | requests as balls flying to paddles | GPL-3.0 | Yes |
| 4 | Generative Agents (Smallville) | sprites walk round a town, speech labels | Apache-2.0 | No (needs their sim format) |
| 5 | AI Town | pixel town, characters meet and chat | MIT | No (live sim, LLM backend) |
| 6 | ChatDev 1.0 visualiser | role avatars (CEO, CTO, Programmer) in a chat replay and a chain diagram | Apache-2.0 | Partly (chain view only) |
| 7 | Pixel Agents | each coding agent is a pixel character in an office | MIT | No for replay; yes live |
| 8 | Jaeger UI | trace timeline (Gantt) and trace graph | Apache-2.0 | Yes, with a converter (not verified) |
| 9 | Mermaid sequence diagrams | lifelines with numbered arrows | MIT | Yes |
| 10 | OpenAI Agents SDK tracing / Langfuse agent graphs | handoff spans and inferred agent graphs | MIT (SDK); MIT outside `ee/` (Langfuse) | Langfuse yes via its SDK; OpenAI dashboard no |

---

### 1. Gource
- Who: Andrew Caudwell. Links: https://gource.io/ and https://github.com/acaudwell/Gource
  (README and COPYING read via raw.githubusercontent.com).
- On screen: the project is drawn "as an animated tree with the root directory of the project
  at its centre", directories as branches, files as leaves, with contributors "seen working on
  the tree" (https://gource.io/).
- What works: constant motion, people visibly travelling to the work, time compressed so weeks
  play in seconds; it reads instantly as "a busy team".
- Borrow: one avatar per agent role, folders as the cell's areas (site/, board, requests/).
  Synthesise extra log lines for handovers so a card "file" is touched by the giving agent then
  the receiving agent, and use captions for milestones from `chronicle.md`.
- Custom log format (README, "Custom Log Format"): pipe delimited
  `timestamp|username|type|file|colour` where timestamp is ISO 8601 or unix, type is A, M or D,
  and colour is an optional hex colour for the file. Captions: `--caption-file` with
  `timestamp|caption`.
- Can it colour users? Not directly: the colour field colours the file, not the user. Users get
  avatars with `--user-image-dir DIRECTORY` ("Full Name.png" per user), so a flat coloured PNG
  per agent role gives each agent a colour; `--highlight-users` and `--highlight-colour` set name
  colour for all highlighted users (README options list).
- Video: `-o, --output-ppm-stream FILE` and `-r, --output-framerate` (25, 30, 60) are in the
  README; piping that into ffmpeg is the documented route on the wiki
  (https://github.com/acaudwell/Gource/wiki/Videos, linked from the README; page itself not
  fetchable from here). Useful flags: `-s/--seconds-per-day`, `--title`, `--hide`,
  `--user-show-filter`, `--file-idle-time`.
- Under an hour: yes. Sketch: `git log --reverse --format='%at|%(trailers:key=Agent,valueonly)'
  --name-status` then a short awk or Python step to emit one Gource line per file, colouring by
  agent, plus board.json handovers as extra lines.
- Licence: GPL-3.0 (COPYING, https://raw.githubusercontent.com/acaudwell/Gource/master/COPYING).

### 2. code_swarm
- Who: Michael Ogawa, a UC Davis graduate student in Kwan-Liu Ma's lab; UC Davis news article
  dated 30 July 2008 (https://www.ucdavis.edu/news/visualizing-open-source-software-development).
- On screen: developer names float across the screen and fade when they stop contributing;
  "Colored dots, representing new files, appear in random locations and fly toward the developer
  working on them", forming rings; people who work on related files cluster together (same page).
- What works: the closest thing to "messages flying between agents"; clustering shows who works
  with whom without drawing any lines.
- Borrow: the physics idea, not the code. In our own d3 or canvas renderer, make each request or
  card a dot that flies from the giving agent to the receiving one, and let agents that share work
  drift together.
- Under an hour: probably not; it is Java/Processing from 2008. The main repo was on Google Code
  (now closed); a GitHub copy exists at https://github.com/rictic/code_swarm (COPYING read).
- Licence: GPL-3.0 per the COPYING file of the rictic copy, which notes some parts differ (e.g.
  `Pair.java` under GPLv2 only) and an image with its own copyright
  (https://raw.githubusercontent.com/rictic/code_swarm/master/COPYING).

### 3. Logstalgia
- Who: Andrew Caudwell (same author as Gource). Links: https://logstalgia.io/ and
  https://github.com/acaudwell/Logstalgia (README and COPYING read).
- On screen: "a pong-like battle between the web server and an never ending torrent of
  requests"; requests are "colored balls" flying across the screen, successful ones "hit by the
  paddle", failed ones pass through (https://logstalgia.io/).
- What works: every single request is a visible object in flight, and success or failure is
  shown by whether it is caught. Perfect for "requests flying to agents".
- Borrow: each request (from the per-request `status.json` files) is a ball from the requesting
  role to the receiving role; done is caught, blocked or rejected sails past.
- Custom log format (README, "Custom Log Format"): pipe delimited
  `timestamp|hostname|path|response_code|response_size`, optional
  `success|response_colour|referrer|user agent|virtual host|pid`. `--paddle-mode vhost` or `pid`
  splits into several paddles, so one paddle per receiving agent role is possible.
- Under an hour: yes. Map hostname to sending agent, path to `/receiving-agent/request-id`,
  response_code to status (e.g. 200 done, 409 blocked), colour to agent.
- Licence: GPL-3.0 (https://raw.githubusercontent.com/acaudwell/Logstalgia/master/COPYING).

### 4. Generative Agents (Smallville replay)
- Who: Park et al., "Generative Agents: Interactive Simulacra of Human Behavior"
  (https://arxiv.org/abs/2304.03442). Code: https://github.com/joonspk-research/generative_agents
  (README read). Public demo resolves at https://reverie.herokuapp.com/arXiv_Demo/ (too large to
  fetch and describe here).
- On screen: the abstract describes "an interactive sandbox environment inspired by The Sims,
  where end users can interact with a small town of twenty five agents"; agents spread party
  invitations and coordinate over two days (abstract via export.arxiv.org).
- What works: a town map makes roles legible as places; emergent social behaviour (invitations
  passed person to person) is exactly a handover chain.
- Borrow: give each role a "building" on a town map; show the handover as a character walking
  from one building to another carrying a card. Replay URLs take a start step and a speed
  (`/demo/<simulation-name>/<starting-time-step>/<simulation-speed>`, README Step 5).
- Under an hour: no. Replays read their own simulation storage format and the README notes the
  replay view shows identical sprites until a simulation is compressed for demo.
- Licence: Apache-2.0 for the code (LICENSE). Art asset licences: not stated in the README.

### 5. AI Town
- Who: a16z-infra. Link: https://github.com/a16z-infra/ai-town (README and LICENSE read);
  live demo linked from README at https://www.convex.dev/ai-town (resolves; content not fetched).
- On screen: "a virtual town where AI characters live, chat and socialize" (README), a top-down
  pixel-art town rendered with PixiJS.
- What works: friendly, game-like look; conversations happen when characters meet, so a message
  is a meeting.
- Borrow: the visual language (top-down tiles, small characters, speech bubbles) for a stylised
  "agent city" segment; the README's credits name the OpenGameArt tilesets it used.
- Under an hour: no. It is a live simulation on Convex with an LLM backend, not a replayer.
- Licence: MIT, Copyright (c) 2023 a16z-infra (LICENSE). Tilesets are credited to their
  OpenGameArt authors; their licences are not stated in the README, check each before reuse.

### 6. ChatDev 1.0 visualiser
- Who: OpenBMB. The "virtual software company" version now lives on the `chatdev1.0` branch
  (README main branch, 7 Jan 2026 news item): https://github.com/OpenBMB/ChatDev/tree/chatdev1.0
- On screen: per the branch's wiki.md, a Flask "Visualizer" with three views: real-time logs,
  a "Chat Replay" page that replays dialogue between role agents (CEO, CTO, Programmer, Reviewer,
  each with an avatar), and a "ChatChain Visualizer" that draws the phase chain from a
  `ChatChainConfig.json` (https://raw.githubusercontent.com/OpenBMB/ChatDev/chatdev1.0/wiki.md).
- What works: named roles with faces, and the org-chart of phases shown as a chain; replay makes
  a run feel like watching a meeting.
- Borrow: role portraits for our named agent roles; a chain or swimlane slide that shows which
  role hands to which, drawn from board.json transitions.
- Under an hour: partly. The replay expects ChatDev's own log format (not checked); the chain view
  reads a JSON config, which we could imitate.
- Licence: Apache-2.0 (LICENSE on the default branch; the chatdev1.0 branch licence not separately
  checked).

### 7. Pixel Agents
- Who: Pablo De Lucca. Link: https://github.com/pixel-agents-hq/pixel-agents (the older
  pablodelucca/pixel-agents path still serves the same README and LICENSE); site
  https://pixel-agents.com
- On screen: AI coding agents become "animated pixel-art characters working in a tiny office";
  they walk to desks, type when editing, read when searching, and show a speech bubble when
  waiting for input; "Sub-agents and teammates show up as their own characters" (README).
- What works: the most direct "AI agents as staff in an office" image, and it is built for
  Claude Code, which our agents use.
- Borrow: the office-floor framing for an org-chart scene: one desk per agent role, a card
  sprite carried desk to desk on each board handover.
- Under an hour: live, yes (`npx pixel-agents`, Node 20+). As a replay of our history, no: it
  takes live Claude Code hook events or scans `~/.claude/projects/` JSONL transcripts (README,
  "How It Works"), not git or board data.
- Licence: MIT, Copyright (c) 2026 Pablo De Lucca (LICENSE). The README says the character art is
  based on JIK-A-4's "Metro City" pack; that pack's terms are not stated there.

### 8. Jaeger UI (distributed tracing)
- Who: the Jaeger project (CNCF). Links: https://www.jaegertracing.io/ and
  https://github.com/jaegertracing/jaeger-ui (README and LICENSE read).
- On screen: a trace details page with a summary header and minimap above a timeline of nested
  spans; also a GraphViz "trace graph", critical-path highlighting and a dependencies DAG
  (https://www.jaegertracing.io/docs/latest/frontend-ui/).
- What works: a request becomes a horizontal bar per service, so handovers read left to right as
  a waterfall; critical path shows where time went.
- Borrow: a "one request's journey" slide: each agent role is a row, each status change is a bar.
  Good still for the deck, less good as motion.
- Under an hour: likely, by converting status.json histories into Jaeger's trace JSON, but
  whether the UI loads an uploaded JSON file was not verified here.
- Licence: Apache-2.0 (jaeger and jaeger-ui LICENSE files).

### 9. Mermaid sequence diagrams
- Who: Knut Sveidqvist and contributors. Link: https://mermaid.js.org/syntax/sequenceDiagram.html
- On screen: participants (including actor, queue and database symbols) as columns with
  lifelines, messages as arrows, with activations, notes, loops, `par` blocks, coloured boxes
  grouping participants and `autonumber` on messages (same page).
- What works: the plainest honest picture of who sent what to whom, in order; renders as text in
  a static site with no server.
- Borrow: generate one diagram per request from status.json and board.json; reveal arrows one by
  one across slides (or animate with CSS on the SVG) for a step-through "flight" of a request.
- Under an hour: yes; it is text generation.
- Licence: MIT (https://raw.githubusercontent.com/mermaid-js/mermaid/master/LICENSE).

### 10. Agent trace views: OpenAI Agents SDK tracing and Langfuse agent graphs
- OpenAI Agents SDK (OpenAI): traces include agent, generation, tool and guardrail spans, and
  "Handoffs are wrapped in `handoff_span()`"; traces are viewed in the OpenAI Traces dashboard
  (https://openai.github.io/openai-agents-python/tracing/). SDK licence MIT
  (https://raw.githubusercontent.com/openai/openai-agents-python/main/LICENSE). The dashboard is
  a hosted product, so not something we can point at our data.
- Langfuse (ClickHouse, Inc.): an agent graph "inferred automatically from the observations'
  timings and nesting", with an aggregated view (repeated steps merge into a node with a counter,
  loops as cycles) and an expanded view (each call a node in execution order)
  (https://langfuse.com/docs/observability/features/agent-graphs). Licence: MIT for content
  outside the `ee/` directories, which have their own licence
  (https://raw.githubusercontent.com/langfuse/langfuse/main/LICENSE).
- What works: "handoff" is a first-class, named event; the aggregated graph is a ready-made org
  chart of who hands to whom, with counts on the edges.
- Borrow: treat each board handover as a handoff span; draw the aggregated graph (roles as nodes,
  handover counts as edge weights) as the closing slide, after the motion sequence.
- Under an hour: Langfuse self-hosted plus its SDK could ingest synthetic spans, but standing it
  up is likely more than an hour; drawing the same graph ourselves is quicker.

## Also considered (not shortlisted)
- CodeCity by Richard Wettel: classes as buildings, packages as districts in a navigable 3D city
  (https://wettel.github.io/codecity.html); cited work from 2007 to 2009. A good "city" still, but
  static structure, not messages. Licence: not stated on that page.
- d3 hierarchical edge bundling (https://observablehq.com/@d3/hierarchical-edge-bundling): could
  not be checked, the site rate-limited this session (HTTP 429). Licence: not verified.
- LangSmith Studio (https://docs.langchain.com/langsmith/studio, resolves) and Microsoft
  Magentic-UI (https://github.com/microsoft/magentic-ui, MIT, Copyright (c) 2025 Microsoft):
  graph or plan views of a live run, less suited to a replay of our history.

## Our own prior work to build on (not "other people", but the closest fit)

- **Galaxy / Gravity** (SGit-AI SGit-AI__Website__Web-Summit `lib/gravity`, cited in
  SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation `sources.json`): "Gravity draws any system as a
  universe. At the top is a core; around it, centres of gravity; around each centre, the nodes that belong to it;
  between nodes, the flows that travel." Views listed there: Constellation (3D), Team, replays and Conversation.
- **A collaborator's network views** (same `sources.json`, entry `team-views`): "hexagon graph of who wrote to whom,
  48 h, from git" and "deliveries flying from maker to one of ten destinations, typed icons". The maker is named
  only under F-0014's `consent.json`; follow it.
- F-0014's `src/` has recorders (`record-galaxy.js`, `record-map.js`, `record-views.js`) and `outputs/run-5-roles-only`,
  a roles-only run that avoids naming people.

## Suggested 60 to 90 second running order (from the external research; advice only)
1. 0 to 35 s: Gource on our commits, one avatar colour per account, captions from request states and Dinis's decisions.
2. 35 to 60 s: requests flying to role paddles (Logstalgia), or our own Galaxy with the timeline as its flows.
3. 60 to 90 s: closing still of the handover graph, or a sequence diagram of F-0021's own journey.
