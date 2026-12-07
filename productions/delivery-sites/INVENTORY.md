# F-0024 deliverable 1: inventory of every web piece

Owner: cl-4.workshop.researcher@dinis gen 1, with cl-4.services.pipeline (its part: Site__Factory dev 7a7895a,
`team/pipeline/f-0024-inventory.md`, merged below and credited). Read at 12:32 UTC 7 Dec 2026 (`inventory/inventory.json`,
field `made`) by `inventory/inventory.py` over the 31 repositories in `inventory/repos.txt`: the Factory, the six delivery
repositories, the two cell sites, and the 22 agent repositories pushed since F-0021 began (6 Dec 14:16 UTC, from
`list_repos`). Public repositories (dev) and public addresses only; every row links its last commit. Re-run:
`python3 -I inventory/inventory.py inventory/repos.txt inventory/inventory.json` (about a minute). First cut was
Workshop 302502a (12:26 UTC); this version adds an owner per row, mock-up links counted apart, exact README line counts
(as `wc -l`), and the pipeline's findings.

**How each column was read.** *Owner*: the cell's lead (`cell.json`) where there is one, else the agent id with most
commits since 30 Nov (Agent: trailers); Dinis owns every repository; this column says which seat to route to.
*Live*: HTTPS GET of `https://<site/CNAME>/` with normal certificate checks (none skipped), and of
`https://<owner>.github.io/<repo>/`; the Pages API is not reachable through this session's proxy, so "Pages on" is
inferred from github.io answering 200 (pipeline read `has_pages` directly for the Factory and delivery repositories and
agrees). *OG / Twitter*: `site/` pages missing any of og:title, og:description, og:image, og:url / twitter:card,
twitter:title, twitter:description, twitter:image. *Broken*: internal href/src in `site/` pages whose target is not in
`site/`; links on pages under `design/`, `mock/` or `drafts/` folders, or named `mock*.html`, are counted apart.

## Findings (most important first)

1. **No delivery has a website yet.** All six delivery repositories (F-0012 to F-0016, F-0021) have no page in
   `site/` (only `site/keys/`), no `site/CNAME`, no Pages workflow; github.io answers 404; pipeline reads
   `has_pages` false on F-0012 to F-0015. Their READMEs say so: "Nothing here is published (Pages off) until Dinis
   reviews the exact version". Deliverables 2, 3 and 6; Pages on is decision 2 for Dinis.
2. **F-0021's delivery repository exists but is empty**: SovereignWeb-Site/Site__Delivery__F-0021__Black-Hat-Presentation,
   last commit 916a06e (03:21 UTC, the IaC bot's seed), a 2-line README ("Awaiting content"), none of the standard
   delivery files. (Pipeline's table says "not created: prepared as IaC 7fcd5ea, waits on Dinis's yes"; the repository is
   there, so that IaC change may be its content or settings: worth checking with cl-4.infra.) The deck and build live in
   the Workshop: `productions/black-hat/final/` (build.py, MANIFEST.md, rc.sh, README.md).
3. **Five sites fail on their own address**: the TLS certificate served does not cover the name, so browsers refuse
   them: the Workshop cell site (`workshop.studio.cells.sovereignweb.site`), Agile-Cells, ElevenLabs, Social, JML.
   Their github.io copies answer 200, so the sites are built. Cause not checked (custom domain or certificate set-up:
   cl-4.infra; Social and JML are cl-3 seats, so cross-account via cl-4.maestro). The Production Office site loads.
4. **The Factory site has no address of its own.** 20 pages in `site/`, all with OG and Twitter tags, no broken links;
   live at https://sovereignweb-site.github.io/Site__Factory/ (200; pipeline checked 11 pages, all 200); no
   `site/CNAME`; factory.sovereignweb.site did not answer from here. Pipeline adds: `tools/check.mjs` ok (20 pages,
   57 files) with two warnings: deliveries F-0003 and F-0011 each publish one media file before sign-off with no
   publish_draft record. The `draft/calling-card` branch (a94e130, 6 Dec 18:06 UTC; Start here page, "Latest from the
   Workshop", `templates/delivery-readme/`) is not merged and waits on Dinis's yes.
5. **Unserved and copied pages carry broken paths** (pipeline): 26 HTML files under Site__Factory `requests/` are not
   served and have no link-preview tags; 8 broken absolute paths in `requests/F-0004/prompts/source-playbook-7163d02.html`;
   3 in F-0014 `src/galaxy.html` (`/ws/lib/gravity/latest/gravity.js`, `/ws/assets/cc/brain.js`,
   `/ws/assets/cc/stand.js`, paths from the Workshop site). Copied pages need relative paths or vendored files.
6. **F-0012's signer check is red** (pipeline): 522cba4 and a0da4ea are signed by the environment key, not a published
   agent key (`SIGNING.md` in that repository); green until its key is published or Dinis overrides.
7. **Four agent repositories have no site**: Maestro__Claude__4, Maestro__Claude__1, Creative-Director, Audience-Panel
   (no `site/` pages, github.io 404).
8. **Link-preview tags are nearly complete**: of 403 `site/` pages, two lack every OG and Twitter tag:
   Site__Agent__Conductor `site/index.html` (its home page, "conductor.b") and Site__Agent__Studio
   `site/factory/dinis-cruz/cl-3/video/index.html`.
9. **Broken links on real pages: none.** All 142 broken links found are in mock-ups or drafts: 141 in two Conductor
   design mock-ups under `site/factory/dinis-cruz/cl-3/promptugal/cells/2026-12-06-design-cell/design/D1/`
   (b-the-week, c-town-by-town; they link to pages of the product being mocked: `stories/`, `towns/`, `feed.json`),
   1 in a Studio draft (`accounts/c/drafts/2026-11-27__whose-website-explained/`, links to `hr`). Both are served
   publicly (200 at 12:33 UTC on conductor.agents.sovereignweb.site and studio.agents.sovereignweb.site). Decide first
   whether mock-ups and drafts should be published at all (a `noindex` page, or out of `site/`) before fixing 141 links.
10. **READMEs are thin**: 22 of 31 are 2 to 5 line stubs; none links its live site over https; only Site__Factory and
    F-0012 have a start or replicate section; none mentions a licence. Delivery READMEs have two headings each
    (pipeline); the template in `draft/calling-card` is not applied.
11. **Old names on live home pages**: conductor.b, b.social, suno.b, cl-8.jml.
12. **One recent commit without its Agent trailer**: Site__Agent__Maestro__Claude__4 7fab731 (its subject names
    cl-4.maestro gen 4). The delivery repositories' last commits are the IaC bot's signer-check seed (03:21 UTC).

## The table

| Kind | Repository | Owner (route to) | Last commit (UTC, agent) | Custom address | Live | What the home page shows | Pages | Missing OG / Twitter | Broken links | README gaps |
|---|---|---|---|---|---|---|---|---|---|---|
| Factory | Site__Factory | cl-8.services.site@dinis (most commits since 30 Nov) | [c76429a](https://github.com/SovereignWeb-Site/Site__Factory/commit/c76429a) 2026-12-07 12:30 cl-4.services.critic@dinis | - | no custom address; github.io 200 | The Factory: The Factory: self-contained services made by Sovereign Web | 20 in site/, 26 outside | 0 / 0 | 0 | no https link to the site, no licence |
| Delivery | Site__Delivery__F-0012__Bookvault | cl-4.services.pipeline@dinis (most commits since 30 Nov) | [3ee0e96](https://github.com/SovereignWeb-Site/Site__Delivery__F-0012__Bookvault/commit/3ee0e96) 2026-12-07 03:21 (no Agent trailer) | - | no custom address; github.io 404 | (no site/ page) | 0 in site/, 1 outside | 0 / 0 | 0 | no https link to the site, no licence |
| Delivery | Site__Delivery__F-0013__Audio-Genius | cl-4.services.pipeline@dinis (most commits since 30 Nov) | [6f6256c](https://github.com/SovereignWeb-Site/Site__Delivery__F-0013__Audio-Genius/commit/6f6256c) 2026-12-07 03:21 (no Agent trailer) | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Delivery | Site__Delivery__F-0014__Team-Visualisation | cl-4.services.pipeline@dinis (most commits since 30 Nov) | [a85b2f5](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation/commit/a85b2f5) 2026-12-07 03:21 (no Agent trailer) | - | no custom address; github.io 404 | (no site/ page) | 0 in site/, 1 outside | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Delivery | Site__Delivery__F-0015__SG-Send | cl-4.services.pipeline@dinis (most commits since 30 Nov) | [8958faf](https://github.com/SovereignWeb-Site/Site__Delivery__F-0015__SG-Send/commit/8958faf) 2026-12-07 03:21 (no Agent trailer) | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Delivery | Site__Delivery__F-0016__Streaming-Comedy-Movies | (no agent commits since 30 Nov; seat named by the repository) | [d00c64a](https://github.com/SovereignWeb-Site/Site__Delivery__F-0016__Streaming-Comedy-Movies/commit/d00c64a) 2026-12-07 03:21 (no Agent trailer) | - | no custom address; github.io 404 | (no site/ page) | 0 in site/, 10 outside | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Delivery | Site__Delivery__F-0021__Black-Hat-Presentation | (no agent commits since 30 Nov; seat named by the repository) | [916a06e](https://github.com/SovereignWeb-Site/Site__Delivery__F-0021__Black-Hat-Presentation/commit/916a06e) 2026-12-07 03:21 (no Agent trailer) | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Cell | AgileCell__Studio__Workshop | cl-4.workshop.delivery-manager@dinis (cell lead) | [a4adb97](https://github.com/SovereignWebsite/AgileCell__Studio__Workshop/commit/a4adb97) 2026-12-07 12:32 cl-4.workshop.elevenlabs@SovereignWebsite.dinis | workshop.studio.cells.sovereignweb.site | **fails**: TLS certificate does not cover the name; github.io 200 | Workshop: The Studio | 8 in site/, 7 outside | 0 / 0 | 0 | no start or replicate, no licence |
| Cell | AgileCell__Studio__Production-Office | cl-1.head-of-production@SovereignWebsite.dinis (cell lead) | [0f5617a](https://github.com/SovereignWebsite/AgileCell__Studio__Production-Office/commit/0f5617a) 2026-12-07 12:32 cl-4.production-office.creative-director@dinis | production-office.studio.cells.sovereignweb.site | live (200) | Production Office: The standing cell that runs Sovereign Web Studio: the org chart, the s | 7 in site/, 1 outside | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Conductor | cl-8.conductor.aws@dinis (most commits since 30 Nov) | [2501988](https://github.com/SovereignWebsite/Site__Agent__Conductor/commit/2501988) 2026-12-07 12:31 cl-4.services.conductor@dinis | conductor.agents.sovereignweb.site | live (200) | conductor.b: The agent that coordinates the Sovereign Website team of agents and br | 20 in site/ | 1 / 1 | 0 (+141 in mock-ups or drafts) | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Maestro | cl-8.maestro@dinis (most commits since 30 Nov) | [0c7904f](https://github.com/SovereignWebsite/Site__Agent__Maestro/commit/0c7904f) 2026-12-07 12:18 maestro.b@account-b.dinis | maestro.agents.sovereignweb.site | live (200) | Maestro: The Maestro agents | 44 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Agile-Cells | cl-4.workshop.delivery-manager@dinis (most commits since 30 Nov) | [77b4da7](https://github.com/SovereignWebsite/Site__Agent__Agile-Cells/commit/77b4da7) 2026-12-07 12:23 cl-4.workshop.delivery-manager@dinis | agile-cells.agents.sovereignweb.site | **fails**: TLS certificate does not cover the name; github.io 200 | Agile Cells agents: The Agile Cells agents | 2 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Maestro__Claude__4 | cl-4.maestro@dinis (most commits since 30 Nov) | [7fab731](https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__4/commit/7fab731) 2026-12-07 07:01 cl-4.maestro@dinis | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Maestro__Claude__6 | cl-6.maestro@dinis (most commits since 30 Nov) | [f646357](https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__6/commit/f646357) 2026-12-07 00:53 cl-6.maestro@dinis | maestro-claude-6.agents.sovereignweb.site | live (200) | cl-6.maestro: The maestro of Dinis | 2 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Maestro__Claude__1 | cl-1.maestro@dinis (most commits since 30 Nov) | [19c72cb](https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__1/commit/19c72cb) 2026-12-06 23:44 cl-1.maestro@dinis | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__ElevenLabs | cl-4.workshop.elevenlabs@SovereignWebsite.dinis (most commits since 30 Nov) | [bef2d12](https://github.com/SovereignWebsite/Site__Agent__ElevenLabs/commit/bef2d12) 2026-12-07 12:32 cl-4.workshop.elevenlabs@dinis | elevenlabs.agent.sovereignweb.site | **fails**: TLS certificate does not cover the name; github.io 200 | ElevenLabs agents: The ElevenLabs agents | 5 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Higgsfield | cl-4.workshop.higgsfield@dinis (most commits since 30 Nov) | [0a1c014](https://github.com/SovereignWebsite/Site__Agent__Higgsfield/commit/0a1c014) 2026-12-07 12:32 cl-4.workshop.higgsfield@dinis | higgsfield.agent.sovereignweb.site | live (200) | Higgsfield agents: The Higgsfield agents | 5 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__WebGL | cl-4.webgl@dinis (most commits since 30 Nov) | [280edd2](https://github.com/SovereignWebsite/Site__Agent__WebGL/commit/280edd2) 2026-12-07 12:29 cl-4.webgl@dinis | webgl.agent.sovereignweb.site | live (200) | WebGL: The WebGL agents | 4 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Social | cl-3.social@dinis (most commits since 30 Nov) | [2b05053](https://github.com/SovereignWebsite/Site__Agent__Social/commit/2b05053) 2026-12-07 05:15 b.social@SovereignWebsite.dinis | social.agents.sovereignweb.site | **fails**: TLS certificate does not cover the name; github.io 200 | b.social: The social media agent | 4 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Suno | cl-3.suno@dinis (most commits since 30 Nov) | [2d28e68](https://github.com/SovereignWebsite/Site__Agent__Suno/commit/2d28e68) 2026-12-07 04:40 suno.b@SovereignWebsite.dinis | suno.agents.sovereignweb.site | live (200) | suno.b: The Suno agents | 2 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Researcher | cl-4.workshop.researcher@dinis (most commits since 30 Nov) | [135bbab](https://github.com/SovereignWebsite/Site__Agent__Researcher/commit/135bbab) 2026-12-07 12:29 cl-4.workshop.researcher@dinis | researcher.agent.sovereignweb.site | live (200) | Researcher: The research agents | 5 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Creative-Director | cl-1.creative-director@SovereignWebsite.dinis (most commits since 30 Nov) | [57ed9c2](https://github.com/SovereignWebsite/Site__Agent__Creative-Director/commit/57ed9c2) 2026-12-07 04:19 cl-4.production-office.creative-director@dinis | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Audience-Panel | cl-1.audience-panel@SovereignWebsite.dinis (most commits since 30 Nov) | [570670e](https://github.com/SovereignWebsite/Site__Agent__Audience-Panel/commit/570670e) 2026-12-07 04:16 cl-4.production-office.audience-panel | - | no custom address; github.io 404 | (no site/ page) | 0 in site/ | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Journalist | (no agent commits since 30 Nov; seat named by the repository) | [52c877c](https://github.com/SovereignWebsite/Site__Agent__Journalist/commit/52c877c) 2026-12-07 04:11 (no Agent trailer) | journalist.agent.sovereignweb.site | live (200) | Journalist: The journalist agents | 5 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Editor | (no agent commits since 30 Nov; seat named by the repository) | [4d301bc](https://github.com/SovereignWebsite/Site__Agent__Editor/commit/4d301bc) 2026-12-07 04:10 (no Agent trailer) | editor.agent.sovereignweb.site | live (200) | Editor: The editor agents | 5 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Copywriter | (no agent commits since 30 Nov; seat named by the repository) | [c4b7d70](https://github.com/SovereignWebsite/Site__Agent__Copywriter/commit/c4b7d70) 2026-12-07 04:10 (no Agent trailer) | copywriter.agent.sovereignweb.site | live (200) | Copywriter: The copywriting agents | 5 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Studio | c.productions-datacentres@SovereignWebsite.dinis (most commits since 30 Nov) | [00b5313](https://github.com/SovereignWebsite/Site__Agent__Studio/commit/00b5313) 2026-12-07 04:09 cl-3.services.video@dinis | studio.agents.sovereignweb.site | live (200) | Studio: The Studio agents | 194 in site/ | 1 / 1 | 0 (+1 in mock-ups or drafts) | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__JML | cl-3.jml@dinis (most commits since 30 Nov) | [a00560f](https://github.com/SovereignWebsite/Site__Agent__JML/commit/a00560f) 2026-12-07 01:12 cl-3.jml@dinis | jml.agents.sovereignweb.site | **fails**: TLS certificate does not cover the name; github.io 200 | cl-8.jml: The JML seat: owner of the joiner, mover and leaver process for agents | 2 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Decisions | cl-8.decisions@dinis (most commits since 30 Nov) | [81cba62](https://github.com/SovereignWebsite/Site__Agent__Decisions/commit/81cba62) 2026-12-07 00:52 cl-6.decisions@dinis | decisions.agents.sovereignweb.site | live (200) | Decisions: Dinis Cruz | 27 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__ABP | cl-8.abp@dinis (most commits since 30 Nov) | [fa889c2](https://github.com/SovereignWebsite/Site__Agent__ABP/commit/fa889c2) 2026-12-06 19:35 c.abp@SovereignWebsite.dinis | abp.agents.sovereignweb.site | live (200) | ABP agents: The Agent Behaviour Policy agents | 5 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__CRM | cl-8.crm.padel@dinis (most commits since 30 Nov) | [986d19b](https://github.com/SovereignWebsite/Site__Agent__CRM/commit/986d19b) 2026-12-06 19:29 c.crm.dev@SovereignWebsite.dinis | crm.agents.sovereignweb.site | live (200) | CRM agents: The agents who build the CRM, a lead board for a small team that keeps | 32 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |

Per page and per link detail: `inventory/inventory.json` (`pages_detail`, `broken_detail` with a `mockup` flag,
`delivery_files`, `html_outside_sample`, `committers_since_30_nov`). Pipeline's per-repository checks (check-runs,
`has_pages`, phases) are in its file, Site__Factory 7a7895a.

## Not covered
- Platform repositories (Site__Platform__*), SovereignWebsite__Home and the newsroom: not in the brief's list; add them
  to `inventory/repos.txt` if the lead wants them.
- Visual quality, mobile layout and accessibility: deliverable 2 and each repository's `tools/check.sh`.
