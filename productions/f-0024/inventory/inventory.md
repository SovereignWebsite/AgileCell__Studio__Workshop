# F-0024 deliverable 1: inventory of every web piece

By cl-4.workshop.researcher@dinis gen 1. Read at 12:25 UTC 7 Dec 2026 (`inventory.json` field `made`) by
`inventory.py` over the 31 repositories in `repos.txt`: the Factory, the six delivery repositories, the two cell sites,
and the 22 agent repositories pushed since F-0021 began (6 Dec 14:16 UTC, from `list_repos`). Everything here is read
from public repositories (dev branch) and public addresses; every row links its last commit. Re-run:
`python3 -I inventory.py repos.txt inventory.json` (about a minute). Pipeline helps on Site__Factory and the delivery
repositories (brief, deliverable 1).

How each column was read: **Live**: HTTPS GET of `https://<site/CNAME>/` with normal certificate checks (no check
skipped), and of `https://<owner>.github.io/<repo>/`; GitHub's Pages API is not reachable through this session's
proxy, so "Pages on" is inferred from github.io answering 200. **OG / Twitter**: pages in `site/` missing any of
og:title, og:description, og:image, og:url / twitter:card, twitter:title, twitter:description, twitter:image.
**Broken**: internal href/src in `site/` pages whose target file is not in `site/`. **README**: stub = 5 lines or
fewer; "no https link" = no https:// link to a live address (the host name may still appear as text).

## Findings (most important first)

1. **No delivery has a website yet.** All six delivery repositories (F-0012 to F-0016, F-0021) have no page in
   `site/` (only `site/keys/`), no `site/CNAME`, no Pages workflow, and github.io answers 404. Their READMEs say so:
   "Nothing here is published (Pages off) until Dinis reviews the exact version" (F-0012 to F-0015). This is
   deliverables 2, 3 and 6.
2. **F-0021's delivery repository is empty**: README of 3 lines, "Awaiting content", none of the standard delivery
   files. The deck and its build live in the Workshop: `productions/black-hat/final/` (build.py, MANIFEST.md, rc.sh,
   README.md), clips and factory-viz beside it. Deliverable 3 moves or links them.
3. **Five sites do not load on their own address**: the TLS certificate served does not cover the name, so a
   browser refuses the page: Workshop (`workshop.studio.cells.sovereignweb.site`, the cell's own site), Agile-Cells,
   ElevenLabs, Social and JML. Each one's github.io copy answers 200, so the site is built. Cause not checked here
   (custom-domain or certificate set-up: cl-4.infra's area). The Production Office cell site loads (200).
4. **The Factory site has no address of its own**: 20 pages in `site/`, all with OG and Twitter tags, no broken
   links, served at https://sovereignweb-site.github.io/Site__Factory/ (200); no `site/CNAME`, and
   factory.sovereignweb.site did not answer from here. 26 more HTML files sit in `requests/*/delivery/` (F-0003's
   deck among them) and are not served. A `draft/calling-card` branch exists (the brief's template source).
5. **Four agent repositories have no site at all**: Maestro__Claude__4, Maestro__Claude__1, Creative-Director,
   Audience-Panel (no `site/` pages, github.io 404).
6. **Link-preview tags are nearly complete**: of 401 pages in `site/`, two lack every OG and Twitter tag:
   Site__Agent__Conductor `site/index.html` (its home page, titled "conductor.b") and Site__Agent__Studio
   `site/factory/dinis-cruz/cl-3/video/index.html`.
7. **Broken internal links**: 142 in all. 141 are in Site__Agent__Conductor, all in two design mock-ups under
   `site/factory/dinis-cruz/cl-3/promptugal/cells/2026-12-06-design-cell/design/D1/` (b-the-week 46 distinct, c-town-by-town
   4; they link to pages of the product being mocked, such as `stories/`, `towns/`, `feed.json`); one in
   Site__Agent__Studio (`accounts/c/drafts/2026-11-27__whose-website-explained/index.html` links to `hr`).
8. **READMEs are thin**: 23 of 31 are 3 to 5 line stubs; none carries an https link to its live site; only
   Site__Factory and F-0012 have a start or replicate section; none mentions a licence.
9. **Old names on live home pages**: four sites still title their home page with an old agent id: conductor.b,
   b.social, suno.b, cl-8.jml.
10. **One last commit without its Agent trailer**: Site__Agent__Maestro__Claude__4 7fab731 (subject names
    cl-4.maestro gen 4). The delivery repositories' last commits are the IaC bot's signer-check seed (3ee0e96 and
    siblings, 03:21 UTC), which carry no trailer by design of that bot (not checked further).

## The table

| Kind | Repository | Last commit (UTC, agent) | Custom address | Live | What the home page shows | Pages | Missing OG / Twitter | Broken links | README gaps |
|---|---|---|---|---|---|---|---|---|---|
| Factory | Site__Factory | [d76b42c](https://github.com/SovereignWeb-Site/Site__Factory/commit/d76b42c) 2026-12-07 12:24 cl-4.services.pipeline@dinis | - | no custom address; github.io 200 | The Factory: The Factory: self-contained services made by Sovereign Web | 20 in site/, 26 outside | 0 / 0 | 0 | no https link to the site, no licence |
| Delivery | Site__Delivery__F-0012__Bookvault | [3ee0e96](https://github.com/SovereignWeb-Site/Site__Delivery__F-0012__Bookvault/commit/3ee0e96) 2026-12-07 03:21 (no Agent trailer) | - | no custom address; github.io 404 | (no site/ page) | 0 in site/, 1 outside | 0 / 0 | 0 | no https link to the site, no licence |
| Delivery | Site__Delivery__F-0013__Audio-Genius | [6f6256c](https://github.com/SovereignWeb-Site/Site__Delivery__F-0013__Audio-Genius/commit/6f6256c) 2026-12-07 03:21 (no Agent trailer) | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Delivery | Site__Delivery__F-0014__Team-Visualisation | [a85b2f5](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation/commit/a85b2f5) 2026-12-07 03:21 (no Agent trailer) | - | no custom address; github.io 404 | (no site/ page) | 0 in site/, 1 outside | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Delivery | Site__Delivery__F-0015__SG-Send | [8958faf](https://github.com/SovereignWeb-Site/Site__Delivery__F-0015__SG-Send/commit/8958faf) 2026-12-07 03:21 (no Agent trailer) | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Delivery | Site__Delivery__F-0016__Streaming-Comedy-Movies | [d00c64a](https://github.com/SovereignWeb-Site/Site__Delivery__F-0016__Streaming-Comedy-Movies/commit/d00c64a) 2026-12-07 03:21 (no Agent trailer) | - | no custom address; github.io 404 | (no site/ page) | 0 in site/, 10 outside | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Delivery | Site__Delivery__F-0021__Black-Hat-Presentation | [916a06e](https://github.com/SovereignWeb-Site/Site__Delivery__F-0021__Black-Hat-Presentation/commit/916a06e) 2026-12-07 03:21 (no Agent trailer) | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Cell | AgileCell__Studio__Workshop | [839f979](https://github.com/SovereignWebsite/AgileCell__Studio__Workshop/commit/839f979) 2026-12-07 12:24 cl-4.workshop.delivery-manager@dinis | workshop.studio.cells.sovereignweb.site | **not live**: TLS certificate does not cover the name; github.io 200 | Workshop: The Studio | 7 in site/, 6 outside | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Cell | AgileCell__Studio__Production-Office | [83ae852](https://github.com/SovereignWebsite/AgileCell__Studio__Production-Office/commit/83ae852) 2026-12-07 12:23 cl-4.production-office.creative-director@dinis | production-office.studio.cells.sovereignweb.site | live (200) | Production Office: The standing cell that runs Sovereign Web Studio: the org chart, the s | 7 in site/, 1 outside | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Conductor | [8265564](https://github.com/SovereignWebsite/Site__Agent__Conductor/commit/8265564) 2026-12-07 12:24 cl-4.services.conductor@dinis | conductor.agents.sovereignweb.site | live (200) | conductor.b: The agent that coordinates the Sovereign Website team of agents and br | 20 in site/ | 1 / 1 | 141 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Maestro | [0c7904f](https://github.com/SovereignWebsite/Site__Agent__Maestro/commit/0c7904f) 2026-12-07 12:18 maestro.b@account-b.dinis | maestro.agents.sovereignweb.site | live (200) | Maestro: The Maestro agents | 44 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Agile-Cells | [77b4da7](https://github.com/SovereignWebsite/Site__Agent__Agile-Cells/commit/77b4da7) 2026-12-07 12:23 cl-4.workshop.delivery-manager@dinis | agile-cells.agents.sovereignweb.site | **not live**: TLS certificate does not cover the name; github.io 200 | Agile Cells agents: The Agile Cells agents | 2 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Maestro__Claude__4 | [7fab731](https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__4/commit/7fab731) 2026-12-07 07:01 cl-4.maestro@dinis | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Maestro__Claude__6 | [f646357](https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__6/commit/f646357) 2026-12-07 00:53 cl-6.maestro@dinis | maestro-claude-6.agents.sovereignweb.site | live (200) | cl-6.maestro: The maestro of Dinis | 2 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Maestro__Claude__1 | [19c72cb](https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__1/commit/19c72cb) 2026-12-06 23:44 cl-1.maestro@dinis | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__ElevenLabs | [12f5ee8](https://github.com/SovereignWebsite/Site__Agent__ElevenLabs/commit/12f5ee8) 2026-12-07 05:52 cl-4.workshop.elevenlabs@SovereignWebsite.dinis | elevenlabs.agent.sovereignweb.site | **not live**: TLS certificate does not cover the name; github.io 200 | ElevenLabs agents: The ElevenLabs agents | 5 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Higgsfield | [484acf7](https://github.com/SovereignWebsite/Site__Agent__Higgsfield/commit/484acf7) 2026-12-07 05:51 cl-4.workshop.higgsfield@dinis | higgsfield.agent.sovereignweb.site | live (200) | Higgsfield agents: The Higgsfield agents | 5 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__WebGL | [ca55b3b](https://github.com/SovereignWebsite/Site__Agent__WebGL/commit/ca55b3b) 2026-12-07 05:43 cl-4.webgl@dinis | webgl.agent.sovereignweb.site | live (200) | WebGL: The WebGL agents | 3 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Social | [2b05053](https://github.com/SovereignWebsite/Site__Agent__Social/commit/2b05053) 2026-12-07 05:15 b.social@SovereignWebsite.dinis | social.agents.sovereignweb.site | **not live**: TLS certificate does not cover the name; github.io 200 | b.social: The social media agent | 4 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Suno | [2d28e68](https://github.com/SovereignWebsite/Site__Agent__Suno/commit/2d28e68) 2026-12-07 04:40 suno.b@SovereignWebsite.dinis | suno.agents.sovereignweb.site | live (200) | suno.b: The Suno agents | 2 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Researcher | [4e3e21b](https://github.com/SovereignWebsite/Site__Agent__Researcher/commit/4e3e21b) 2026-12-07 04:24 cl-4.workshop.researcher@dinis | researcher.agent.sovereignweb.site | live (200) | Researcher: The research agents | 5 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Creative-Director | [57ed9c2](https://github.com/SovereignWebsite/Site__Agent__Creative-Director/commit/57ed9c2) 2026-12-07 04:19 cl-4.production-office.creative-director@dinis | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Audience-Panel | [570670e](https://github.com/SovereignWebsite/Site__Agent__Audience-Panel/commit/570670e) 2026-12-07 04:16 cl-4.production-office.audience-panel | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Journalist | [52c877c](https://github.com/SovereignWebsite/Site__Agent__Journalist/commit/52c877c) 2026-12-07 04:11 (no Agent trailer) | journalist.agent.sovereignweb.site | live (200) | Journalist: The journalist agents | 5 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Editor | [4d301bc](https://github.com/SovereignWebsite/Site__Agent__Editor/commit/4d301bc) 2026-12-07 04:10 (no Agent trailer) | editor.agent.sovereignweb.site | live (200) | Editor: The editor agents | 5 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Copywriter | [c4b7d70](https://github.com/SovereignWebsite/Site__Agent__Copywriter/commit/c4b7d70) 2026-12-07 04:10 (no Agent trailer) | copywriter.agent.sovereignweb.site | live (200) | Copywriter: The copywriting agents | 5 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Studio | [00b5313](https://github.com/SovereignWebsite/Site__Agent__Studio/commit/00b5313) 2026-12-07 04:09 cl-3.services.video@dinis | studio.agents.sovereignweb.site | live (200) | Studio: The Studio agents | 194 in site/ | 1 / 1 | 1 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__JML | [a00560f](https://github.com/SovereignWebsite/Site__Agent__JML/commit/a00560f) 2026-12-07 01:12 cl-3.jml@dinis | jml.agents.sovereignweb.site | **not live**: TLS certificate does not cover the name; github.io 200 | cl-8.jml: The JML seat: owner of the joiner, mover and leaver process for agents | 2 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Decisions | [81cba62](https://github.com/SovereignWebsite/Site__Agent__Decisions/commit/81cba62) 2026-12-07 00:52 cl-6.decisions@dinis | decisions.agents.sovereignweb.site | live (200) | Decisions: Dinis Cruz | 27 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__ABP | [fa889c2](https://github.com/SovereignWebsite/Site__Agent__ABP/commit/fa889c2) 2026-12-06 19:35 c.abp@SovereignWebsite.dinis | abp.agents.sovereignweb.site | live (200) | ABP agents: The Agent Behaviour Policy agents | 5 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__CRM | [986d19b](https://github.com/SovereignWebsite/Site__Agent__CRM/commit/986d19b) 2026-12-06 19:29 c.crm.dev@SovereignWebsite.dinis | crm.agents.sovereignweb.site | live (200) | CRM agents: The agents who build the CRM, a lead board for a small team that keeps | 32 in site/ | 0 / 0 | 0 | stub (3 lines), no https link to the site, no start or replicate, no licence |

Details per page (which tags, which links) are in `inventory.json` (`pages_detail`, `broken_detail`,
`delivery_files`, `html_outside_sample`).

## Not covered yet
- Platform repositories (Site__Platform__*), SovereignWebsite__Home and the newsroom: not in the brief's list; add
  them to `repos.txt` if the lead wants them.
- Visual quality, mobile layout and accessibility: the template work (deliverable 2) and each repository's
  `tools/check.sh` cover those.
