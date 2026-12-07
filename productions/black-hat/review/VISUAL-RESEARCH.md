# Visual research: how to show agent teams working

For the animated opener of "Governing Autonomous Agents", Black Hat Europe, 8 December 2026. Target: 1920x1080, WebGL (three.js) plus 2D canvas, deterministic (`render(t)` a pure function of time, as in the Studio's scene lab).

Researched 7 December 2026. Read only. Every number below comes from a source named next to it. Nothing here has been checked against live data on the day.

Our hierarchy, as the newsroom describes it (Types, seats and sessions, 5 Dec 2026; Team Topologies for a team of agents, 6 Dec 2026): person > accounts (isolated seats, the boundary for budget and blast radius) > one maestro per account ("the conductor of the conductors") > conductors (one per project team) > teams and agile cells (assembled for one delivery, they end when it lands) > sub-agents (started for one job; they "cannot push or publish"). Between accounts only three things cross: files in git, messages read as material, and vault keys sealed to a public key.

Public census figures we can quote (Types, seats and sessions, SovereignWebsite census of 5 Dec 2026, 124 public repositories, estimates, real numbers higher): 819 names, of which 690 agents, 83 conductors, 20 maestros, 14 sub-agents, 7 outside models; 58 cells; 17 agents in more than one cell; median cell size 7. Galaxy reading of 20 Nov 2026: 6 people, 117 agents, 222 messages, 50 pairs in conversation. Start, stop, slow down (21 Nov 2026): 8,027 commits in eighteen days.

---

## Task 1: how other people draw agents and multi-agent systems

Build effort assumes our lab harness, vendored three.js 0.187.0 and the house helpers (see Task 2), one agent, a few hours.

### 1. The AI town (Smallville and AI Town)
- **What:** a top-down pixel-art town where each agent is a little character who walks between houses, cafés and shops, with speech bubbles for conversations.
- **Seen at:** Generative Agents: Interactive Simulacra of Human Behavior (Stanford and Google, UIST 2023), https://arxiv.org/abs/2304.03442 ; the open-source starter kit AI Town (MIT, Convex plus PixiJS), https://github.com/a16z-infra/ai-town
- **Shows well:** that agents are actors with places and routines; conversations as visible events; a replay of a simulated day.
- **Build in three.js:** medium. A tile floor and billboard sprites are easy; making 100+ characters readable at 1920x1080 is not. Pixel art also reads as "game", which works against a governance message.
- **Maps to our data:** buildings = repositories or accounts; characters = agents; speech bubbles = messages; walking to another building = a handover. Licences have no natural place, other than a badge on the character.

### 2. The pixel office for coding agents (Pixel Agents and its cousins)
- **What:** each running Claude Code session is an animated pixel character at a desk; sub-agents appear as extra characters and leave when done. Driven by the session transcript files or hook events.
- **Seen at:** Pixel Agents (MIT), https://github.com/pablodelucca/pixel-agents ; Claude Town, where each building is a project and each floor an agent, https://github.com/yazinsai/town ; Pixel Agent Desk, https://github.com/Mgpixelart/pixel-agent-desk
- **Shows well:** the life cycle of a session and its sub-agents (spawn, work, idle, leave); very legible "this is a real worker" feeling.
- **Build in three.js:** easy to medium for a handful of desks; does not scale to hundreds.
- **Maps to our data:** desks = sessions; sub-agents popping in and out = our sub-agents; a character carrying a folder to another desk = a handover. Good for one cell close-up, weak for the whole estate.

### 3. The 3D office as org chart (Audr's "Meet the A Team")
- **What:** a 98-second square film and an interactive "illustrative model" of a product team: 1 human, 21 core agents, 68 satellite agents. Rooms are departments on one floor, the human in a raised penthouse above the manager agent; colour marks department, shape marks role; glowing dots carry work between agents; rules are plates on a wall; each beat has one caption and one camera move.
- **Seen at:** https://audr.com/ai-agent-team/model.html , debriefed in our newsroom: https://newsroom.sgit.ai/articles/meet-the-a-team.html
- **Shows well:** hierarchy and activity in one picture; rules as physical objects; a calm, beat-by-beat camera that suits a talk.
- **Build in three.js:** medium. Boxes, instanced spheres and a scripted camera; the craft is in composition and labels.
- **Maps to our data:** the newsroom article already proposes our version: a building per account, walled off, with its conductor at the centre; a tower for the maestros with the accountable person at the top; messages as tokens that cross between buildings only as files, signed messages or sealed keys; policy cards; a HOLD gate per building with a beat where it is pulled and every building goes dark; several teams on one campus.

### 4. The software city (CodeCity, JSCity, M3triCity)
- **What:** a codebase as a 3D city: classes are buildings, packages are nested districts; metrics drive footprint, height and colour. M3triCity animates the city over time.
- **Seen at:** Wettel and Lanza's CodeCity papers (e.g. https://www.inf.usi.ch/faculty/lanza/PUBS/M/Wett2008b.pdf ); JSCity, a three.js port, https://github.com/aserg-ufmg/JSCity ; M3triCity, https://arxiv.org/abs/2204.10006
- **Shows well:** scale at a glance; growth over time (buildings rising as commits land); a skyline the audience remembers.
- **Build in three.js:** easy. Instanced boxes on a treemap layout, heights eased over time.
- **Maps to our data:** districts = accounts; blocks = repositories or cells; building height = commits; lit windows = agents working now; a dark building = a stopped agent. Licences could be a plaque on each door. Messages need an extra layer (arcs over the roofs).

### 5. Traffic between regions (Netflix Vizceral)
- **What:** an animated WebGL traffic graph at three zoom levels: requests into each region, traffic between services inside a region, then one service's in and out. Volume is shown as moving particles along edges; red particles for errors.
- **Seen at:** https://github.com/Netflix/vizceral (Apache-2.0, last push 2023)
- **Shows well:** flow, volume and anomaly; the zoom from global to local is a ready-made narrative device.
- **Build in three.js:** easy to medium. Particles along curves are cheap; the zoom is a camera move plus a level-of-detail swap.
- **Maps to our data:** regions = accounts; services = conductors and agents; particles = messages and requests; red particles = refused or stopped actions. This matches our own Galaxy and Gravity (Task 2), so we would be re-using our own look rather than Netflix's.

### 6. The repository history film (Gource)
- **What:** version-control history as an animated radial tree: directories are branches, files are leaves, contributors are avatars that fly in, zap the files they touch with beams, then fade.
- **Seen at:** https://github.com/acaudwell/Gource (GPL-3.0, so take the idea, not the code)
- **Shows well:** many workers acting at once on a shared structure; time compressed (days into seconds); every frame traceable to a commit.
- **Build in three.js:** medium. A force or radial layout baked ahead of time keeps it deterministic; beams and fades are easy.
- **Maps to our data:** our strongest fit for "real evidence": avatars = agents (coloured by account), the tree = repositories and their folders, beams = signed commits. A handover is one avatar fading as another takes the same branch. Licence issuance could be a key glyph appearing in `site/keys/`.

### 7. The trace timeline (Jaeger, Grafana, Datadog, Langfuse)
- **What:** a Gantt or waterfall of spans, one lane per task, time on the x-axis; flame graphs stack calls. Agent tools now add a graph view inferred from span nesting and timing (Langfuse's agent graphs, with sub-agent work nested under its parent).
- **Seen at:** Grafana trace view, https://grafana.com/docs/grafana/next/visualizations/explore/trace-integration/ ; Datadog trace view, https://docs.datadoghq.com/tracing/trace_explorer/trace_view/ ; Langfuse agent graphs, https://langfuse.com/docs/observability/features/agent-graphs ; the TraVista paper on the limits of Gantt charts, https://arxiv.org/abs/2010.13681
- **Shows well:** who did what when; nesting (a conductor's span contains its agents' spans); the critical path; exactly where a handover or a decision happened. It is the visual language a security audience already trusts.
- **Build in three.js:** easy in 2D canvas; extruding lanes into 3D gives a fly-along shot.
- **Maps to our data:** lanes = sessions; bars = runs; a handover = one lane ending and a new one starting with a link between them (the 300,000-token rule); decisions = diamonds where a person ratifies; stops = bars cut short in red.

### 8. The subway map
- **What:** a transit-style schematic: lines at 45 degrees, stations, interchanges. Used for architecture documentation and process overviews.
- **Seen at:** SEI, "An Everyday Example of Architecture Documentation: Subway Maps", https://sei.cmu.edu/library/an-everyday-example-of-architecture-documentation-subway-maps ; Subway code maps, https://github.com/municodev/subway
- **Shows well:** routes and interchanges; simplification as a feature.
- **Build in three.js:** easy in 2D canvas.
- **Maps to our data:** lines = cells or work streams; stations = deliverables; interchanges = agents that sit in more than one cell (17 in the census); trains = work in flight. Elegant but static; it hides the hierarchy.

### 9. The flow canvas (CrewAI Studio, AutoGen Studio)
- **What:** a node-and-edge builder canvas: agents, tasks, tools and routers as boxes; a node pulses while it runs.
- **Seen at:** CrewAI Studio flows, https://docs.crewai.com/en/enterprise/features/crew-studio ; AutoGen Studio, https://www.microsoft.com/en-us/research/blog/introducing-autogen-studio-a-low-code-interface-for-building-multi-agent-workflows/
- **Shows well:** the designed workflow and which step is active.
- **Build in three.js:** easy, but looks like a product screenshot rather than a film.
- **Maps to our data:** weak for us; our teams are not one designed flow but many sessions across accounts.

### 10. The tiered org chart
- **What:** human founder, orchestrators, specialists, verifiers as a tree of boxes; research frames it as governance, execution and compliance layers.
- **Seen at:** https://dev.to/ventureio/the-org-chart-of-an-agentic-ai-first-company-2gfe ; https://dev.to/bfrackowiak/multi-agent-is-an-org-chart-152n ; OrgAgent, https://arxiv.org/abs/2604.01020 ; Letta hierarchical teams, https://docs.letta.com/guides/agents/multi-agent-hierarchical-teams
- **Shows well:** accountability: who answers to whom. Exactly our talk's question.
- **Build in three.js:** easy; we already have it (refresh-cell and cells-grow, Task 2).
- **Maps to our data:** person > accounts > maestros > conductors > cells > sub-agents, one-to-one. Static on its own; needs traffic on top.

---

## Task 2: our own earlier visualisations

### The Galaxy (Web Summit stand) and Gravity
- **Where:** live in Dinis Cruz's command centre, https://web-summit.sgit.ai/people/dinis/app/ ; article https://newsroom.sgit.ai/articles/a-galaxy-of-agents.html (20 Nov 2026).
- **What it shows:** the RiskMandate team as a 3D solar system: each person a sun, their agents planets, messages arcs of light (a commit that names another agent counts as a message). Click an agent for its behaviour policy; labels count agents without one. Timeline at the side, totals at the bottom. Other tabs: team, messages, deliveries, the X-ray, and a replay of 300 enforcement runs (labelled synthetic). Reads the repositories, refreshes every five minutes, falls back to a snapshot.
- **Tech:** three.js with bloom. It became **Gravity**, a versioned library: https://web-summit.sgit.ai/lib/gravity/ (`latest/gravity.js`, pinned `v0/v0.1/v0.1.0/gravity.js`). Data model: `core`, `centres[]`, `nodes[]` (with `ok`), `flows[]` (from, to, count, at; arcs with travelling light), `feed[]`. API `Gravity.mount(el, options)` with view plugins. Code Apache-2.0, text CC BY 4.0. Note: it loads three.js 0.147.0 from jsDelivr and runs on a live clock, so for a deterministic render we should borrow its data model and look, not mount it as is.
- **Reuse:** the data schema (centres, nodes, flows) is a good fit for our accounts, agents and messages; its arc-with-travelling-light is our established "message" glyph.

### The Studio's own Galaxy redraw (web-summit-galaxy)
- **Where:** `site/productions/web-summit-galaxy/` in the Studio repository (local clone at /tmp/claude-0/s/440310332870/scratchpad/src/Site__Agent__Studio/). v0.1, 27 Nov 2026, status review, not approved or published.
- **What it shows:** a new 49-second drawing (not the Galaxy's own code): six suns, 117 planets, arcs for 222 messages; six narrated scenes (stand, suns, planets, messages, live, credits) with sources per claim. Planet positions illustrative.
- **Tech:** 1280x720, played by the shared `assets/scenes.js` and `player.js`; `scenes.json` drives the shape (`"shape": "galaxy"`) and timing. Apache-2.0.
- **Reuse:** the scene list format with per-claim `sources`, and the galaxy shape as a ready beat.

### The scene lab (97 scenes)
- **Where:** `site/productions/lab/`, `scenes.json` lists 97. Harness contract (`lab/harness.js`): `export const meta = {id, title, beat, seconds, sources}` and `create({canvas, THREE, reduced}) -> {render(t, w, h), dispose()}`; render must be a pure function of t (no clock, no Math.random), so scrub, review and capture match. three.js 0.187.0 is vendored at `site/productions/assets/vendor/three-0.187.0/`. Composed for 1280x720 and 720x1280; 1920x1080 needs only a canvas size and a camera check. All Apache-2.0, by c.productions.
- **Most reusable for this opener:**
  - `refresh-cell` (24 s, 370 lines): one person, two maestros on two accounts, a conductor, a lead agent and helpers, each tagged with its model, grown as a tree of lights; a membrane closes round them; then lights go out and files stream into the repository and a locked vault. This is our hierarchy, already drawn.
  - `cells-grow` (392 lines): a cell grows to fifty lights arranged as an org chart; the membrane is one signed-distance field that reaches out to take in a new light. The best "cell" look we have.
  - `social-factory` (17 s, 369 lines): an isometric night floor of hexagonal cell platforms; teal agents carry file cards between stacks; cells form and fold; one amber person moves among them. Our "city" look, already built.
  - `social-lanes` (10 s, 421 lines): agents arrive from other cells; a policy file draws each agent's lane; one drifts out, is logged and reviewed; a failing change stops at the gate in coral, a good one passes. Governance as motion.
  - `refresh-line`, `refresh-scroll`, `refresh-keys`, `refresh-trailer`: the session refresh film (handover before 300,000 tokens; the old key retired, the new session cuts its own). Our handover beat.
  - `dd-signed-request`, `social-release`: a signed request and a sealed release, for "every message is signed".
  - `lab/build-kit/kit.js`: shared deterministic helpers (palette INK, TEAL, AMBER, CORAL; `prng(seed)`, `sstep`, `win`, `glow`, `text`, `rrect`, and `sub()` to show a lab scene inside a frame).
- **House look to keep:** dark ground, teal agents, amber person, coral for a stop or failure, ink white text, system-ui font.

### The agentic console
- **Where:** https://newsroom.sgit.ai/articles/an-agentic-console.html (15 Nov 2026); live as a simulated console in a public vault (link in the article).
- **What it shows:** ten accounts as dashed boxes (trust zones), each holding a conductor and its agents as dots; a flow view of the last hour of messages between accounts (one request fanning out to every account in the "collect every contact" scenario); a ten-day time slider with five replayable scenarios including the Big Stop; agents going to "stopping" then "stopped". Control-room design: calm grey, colour only when something needs attention (red stopped, amber waiting on a person).
- **Reuse:** the colour discipline and the "accounts as trust zones" layout; the Big Stop as a beat. The console's runs and messages are invented (the article says so), so only its structure is quotable.

### Types, seats and sessions (the org chart)
- **Where:** https://newsroom.sgit.ai/articles/types-seats-and-sessions.html (5 Dec 2026); graph view at https://newsroom.sgit.ai/articles/graphs.html#types-seats-and-sessions
- **What it shows:** every agent role across the SovereignWebsite repositories as an org chart, with the cells that assemble them; charts drawn by code from the files. Census numbers above.
- **Reuse:** the numbers and the data sources it names: `site/data/agents.json`, `site/keys/*.json`, `site/accounts/accounts.json`, `sessions.json` in Site__Agents__Maestro; `cell.json`, `team.json`, `org.json` in each AgileCell repository. These are what a "real data" opener would read.

### A holacracy of agents
- **Where:** https://newsroom.sgit.ai/articles/a-holacracy-of-agents.html (22 Nov 2026).
- **What it shows:** one account's 15 sessions in four circles under the one person who ratifies, drawn from a JSON file by a script; two sessions report outside their circle.
- **Reuse:** circles as an alternative to a tree; "one person ratifies" as the decision beat.

### Team Topologies for a team of agents
- **Where:** https://newsroom.sgit.ai/articles/team-topologies-for-agents.html (6 Dec 2026).
- **What it shows:** two figures: our teams on the four team types plus a coordination layer; and "Accounts as islands", with only files, messages-as-material and sealed keys crossing.
- **Reuse:** "accounts as islands" is a strong visual rule for the opener: nothing flies between accounts except those three token types.

### The swarm (PrompTugal)
- **Where:** https://newsroom.sgit.ai/articles/the-swarm-one-real-run-at-a-time.html ; live at https://swarm.promptugal.news ; code at https://github.com/PrompTugal/PrompTugal__News__Swarm
- **What it shows:** 15 signed requests, 15 jobs and 216 model calls, each run replayable and drawable six ways (flat, blueprint, heat, neon, orbit, 3D).
- **Reuse:** proof that a real run can be replayed as a picture; the request > job > model-call nesting.

### Person Graph, the RiskMandate X-ray, the agents directory
- Person Graph (https://newsroom.sgit.ai/articles/person-graph.html): people and their agents with their own keys and repositories, links that count only both ways; mock-up images, not a live view.
- The RiskMandate X-ray (https://newsroom.sgit.ai/articles/the-riskmandate-x-ray.html): what AI helpers can reach versus what they were asked to do. Useful for a "gap" beat, not for the opener.
- The agents directory (https://agents.sovereignweb.site/): who the agents are, each with its own site and published key. The page has no visual of the estate; it is the source for names and keys, the place a licence beat could point to.

---

## Recommendation: top 3 for our opener

All three use our palette and our lab contract, and all can be driven from a small JSON snapshot of real counts (accounts, maestros, conductors, cells, agents, messages, handovers) taken on the day, with every on-screen number sourced.

### 1. The campus of accounts (city plus office; recommended as the main opener)
Our version of the 3D office and the software city, as proposed in our own Meet the A Team debrief, built on `social-factory` and `social-lanes`. Each account is an island building on a night campus; a maestro tower rises above them with the one person at the top; cells are glowing hexagonal platforms; agents are teal lights; messages are tokens that cross between islands only as file cards, signed envelopes or sealed keys. Effort: about one day for a first cut, mostly composition.

- **0 to 8 s:** black; one amber light (the person). The camera pulls up: a tower of lights beneath it (maestros), and below, the campus fades in island by island. Caption: "One person."
- **8 to 16 s:** islands light up with numbers that tick: accounts, maestros, conductors, agents (census figures). Each island's conductor glows at its centre.
- **16 to 24 s:** traffic: tokens arc between buildings; inside each, agents carry file cards between stacks; a cell platform forms where agents from two islands meet. Caption: "Many accounts. Nothing crosses but files, signed messages and sealed keys."
- **24 to 32 s:** close on one cell: a sub-agent appears, works, hands its file to its lead and goes out; one agent drifts out of its lane, a note is logged, the maestro turns, it returns (from `social-lanes`).
- **32 to 40 s:** the HOLD: one gate is pulled, every building goes dark except the person's light; then they come back. Title: "Governing Autonomous Agents".

### 2. The living org chart that becomes a galaxy (hierarchy plus traffic)
Starts as the clean accountability tree (built on `refresh-cell` and `cells-grow`), then lets it breathe into our Galaxy/Gravity look, using Vizceral's zoom levels as the camera grammar. Best if the talk wants to put "who is accountable" first. Effort: half a day to a day; most pieces exist.

- **0 to 7 s:** one light; a tree grows beneath it, level by level, each level named as it appears: accounts, maestros, conductors, cells, sub-agents.
- **7 to 14 s:** the tree fills to the census scale (instanced points, hundreds of them); the camera pulls back until it is a shape, not a diagram.
- **14 to 22 s:** gravity takes over: each account becomes a centre, its agents settle into orbit (the Galaxy look); the tree's lines remain faintly as accountability lines.
- **22 to 30 s:** traffic at Vizceral's three levels: arcs between accounts; dive into one account, particles between conductor and agents; dive into one agent, its requests in and out.
- **30 to 36 s:** one red particle (a refused action) travels back up the accountability line to the person, who lights amber. Title.

### 3. The relay: sessions as lanes (handovers and decisions)
A trace timeline made cinematic: Jaeger and Gource meet our session refresh film. Lanes of sessions run left to right like a 3D swimlane the camera flies along; batons pass between sessions; decisions are gates. Best for the handover and decision parts of the brief, and the audience reads it as evidence. Effort: about a day; lanes and bars are easy, the fly-along camera needs care.

- **0 to 8 s:** a single lane of light starts: one session. Commits fall from it as small ticks into a repository tree below (Gource-style beams).
- **8 to 16 s:** it forks: a conductor's lane spawns cell lanes, which spawn short sub-agent lanes that end in a few seconds. Lanes are coloured by account.
- **16 to 24 s:** the handover: a lane nears the 300,000 line, passes its baton (a file card and a new key) to a fresh lane and goes out (from `refresh-line` and `refresh-keys`).
- **24 to 32 s:** decisions: lanes meet a gate where an amber person-light ratifies; one change stops in coral at a check, one passes in teal.
- **32 to 40 s:** pull back: hundreds of lanes form the shape of the day; the counter shows commits. Title.

### How they combine
Any one is enough for a short opener. If there is time for 60 s, play 2 (who is accountable) into 1 (the estate at work) and use the relay's handover beat as a 6 s insert inside the campus.

---

## Sources checked
External: listed under each entry above. Internal: the Studio repository clone (lab/scenes.json, lab/harness.js, lab/build-kit/kit.js, the scene files named, web-summit-galaxy), https://newsroom.sgit.ai/ and its article index and wire (https://newsroom.sgit.ai/newsroom/wire.json), https://web-summit.sgit.ai/lib/gravity/ , https://agents.sovereignweb.site/ .

Not checked: the live Galaxy app itself was not opened in a browser (described from its article); the agentic console vault was not opened; Audr's model page gave text only, so its geometry is described from our newsroom debrief.
