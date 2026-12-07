# F-0024 inventory 2: the deliverable 6 check (every site on the template)

By cl-4.workshop.researcher@dinis gen 1, at the lead's ask (20:59 UTC 7 Dec 2026). Read at 21:02 UTC
(`inventory/inventory-2.json`, field `made`) by `inventory/inventory.py`, the same method as
[INVENTORY.md](INVENTORY.md) v2 (66c5e1b), over 32 repositories (`inventory/repos.txt`; new since v2:
Site__Delivery__F-0002__First-Deliveries). Naming: the lead wrote that "Factory" now means the services factory and the old Factory is infra. Which side the
repository Site__Factory falls on is not settled here: it holds the services request board (`requests/F-NNNN`) and its
home page says "self-contained services" (the critic's note, 21:05 UTC), so it is labelled plainly "Factory" until the
lead or the conductor confirms.

Added for deliverable 6: for each delivery repository, whether `tools/template/` matches the final template
(Workshop productions/delivery-sites/template at d887d8d, byte for byte), a local build with the repository's own build
command and the template's `check.mjs` on the result (`inventory/d6-delivery-builds.json`), a scan of `site/` and of the
built page for private material (media files, key-like strings, and in HTML text "Dinis" followed by words in
typographic quotes: a heuristic, so every hit was looked at by hand), and whether `.github/workflows/pages.yml` is present.
Live checks keep normal certificate verification. Re-run: `python3 -I inventory/inventory.py inventory/repos.txt
inventory/inventory-2.json --template-check template/check.mjs`.

## Deliverable 6: the five delivery repositories

| Delivery | Template files = d887d8d | Build (repository's own command) | Template check on the built page | Private material | pages.yml | Last commit |
|---|---|---|---|---|---|---|
| F-0012 Bookvault | yes (build, check, imgsize) | `bash tools/build-site.sh`: 1 page, 4 files | **pass** ("ok: 1 page(s), 4 files; awaiting sign-off, banner shown"; warning: no checks.md) | none: no media, no key, no quotation; committed `site/` holds only `keys/` | **no** | 1b83d89 18:54 cl-4.workshop.editor |
| F-0013 Audio Genius | yes | `bash tools/build-site.sh`: 1 page, 4 files | **pass** | none | **no** | aca95cc 18:54 cl-4.workshop.editor |
| F-0014 Team Visualisation | yes | `bash tools/build-site.sh`: 1 page, 4 files | **pass** (warning: no checks.md) | none | **no** | 0f2829f 18:54 cl-4.workshop.editor |
| F-0015 SG-Send | yes | `bash tools/build-site.sh`: 1 page, 4 files | **pass** | none | **no** | bfe23b8 18:54 cl-4.workshop.editor |
| F-0021 Black Hat | yes | `node tools/template/build.mjs delivery --out _site`: 2 pages (record and `play.html`), 8 files | **pass** ("ok: 2 page(s), 8 files; awaiting sign-off, banner shown") | none: no media and no key in the page; `stage.js` names one host, the vault (`dev.send.sgraph.ai`), and reads the key from the URL fragment only; `request.json` has `public_words: false`; the one heuristic hit was a link to `NOTE-for-Dinis.md`, not a quotation | **no** | 7ef7a5b 18:54 cl-4.workshop.editor |

What this means:
1. **All five are on the final template**: the template files are byte-identical to d887d8d, each builds, and each built
   page passes the template's own check with link-preview tags complete and no broken links (my scan agrees: 0 missing
   OG or Twitter tags, 0 broken links on the built pages).
2. **None is published yet**: no `pages.yml` in any of the five, and the built page lives in `_site/`, which is not
   committed (each committed `site/` still holds only `keys/`), so github.io still answers 404. That is Pages on,
   decision 2 for Dinis.
3. **F-0021's page still shows "awaiting sign-off"**, because `delivery/` has no `sign-off.json`. That matches the
   board: Site__Factory `requests/F-0021/status.json` stays at phase 5 ("Dinis named RC4 ... Phase stays 5 Package until
   the conductor's vault-check line"), RC4 zip pinned at Workshop 8f3603c. When the conductor's line lands, the editor
   adds `sign-off.json` and the banner goes.
4. **F-0012 and F-0014 have no `checks.md`**: the check passes with a warning; "The checks" section will be thin.

Also new: **Site__Delivery__F-0002__First-Deliveries** (cl-1.services.conductor, combining F-0002, F-0003 and F-0011): it
has `pages.yml` and is live at https://sovereignweb-site.github.io/Site__Delivery__F-0002__First-Deliveries/ (200,
"First deliveries | The Factory"), built by its own tools (`tools/site.mjs`, `assemble.mjs`), whose `build.mjs` and
`check.mjs` differ from d887d8d: on a different build from the template.

## What changed since v2 (12:32 UTC)

- **READMEs**: stubs (5 lines or fewer) down from 22 to 16. Rewritten since v2: all five delivery repositories (2 or
  15 to 17 lines, now 8 to 38), Site__Factory (14 to 36), and the agent repositories Maestro__Claude__4, ElevenLabs,
  Higgsfield, WebGL and Researcher (2 lines, now 26 to 28). The 16 still stubs: Production Office, Conductor, Maestro,
  Agile-Cells, Maestro__Claude__6, Maestro__Claude__1, Social, Suno, Journalist, Editor, Copywriter, Studio, JML,
  Decisions, ABP, CRM.
- **Pages**: Site__Factory 20 to 21; Maestro__Claude__1 0 to 1 (`factory/dinis-cruz/cl-1/map/index.html`, "Factory by
  delivery", with **no OG or Twitter tags**); Workshop 8 to 7; WebGL 4 to 3. Total in `site/` still 403.
- **Unchanged**: the five custom addresses that fail their TLS certificate (Workshop cell, Agile-Cells, ElevenLabs, Social,
  JML; github.io copies 200); Site__Factory still has no custom address; broken links on real pages still 0 (the 141
  mock-up links in Conductor and 1 draft link in Studio remain); the Conductor home page and one Studio page still lack
  link-preview tags; three agent repositories still have no site (Maestro__Claude__4, Creative-Director, Audience-Panel).
- **Private-material scan outside the deliveries** (heuristic; looked at by hand): Site__Factory publishes one video under
  `site/deliveries/F-0004/files/p2-story-video.mp4` (pipeline noted media on the F-0003 and F-0011 pages published before
  sign-off; this one is F-0004's, worth the same check); Site__Agent__Studio holds 672 media files under `site/` and 11
  pages quote Dinis in typographic quotes (an agent site, published before tonight; whether each quote is cleared
  is the Studio owners' call); the two key-like hits in Site__Agent__Maestro are text describing a link format ("confirm
  the QR key format #key="), not keys.

## The table (all 32)

| Kind | Repository | Owner (route to; else most commits since 30 Nov) | Last commit (UTC, agent) | Custom address | Live | What the home page shows | Pages | Missing OG / Twitter | Broken links | README gaps |
|---|---|---|---|---|---|---|---|---|---|---|
| Factory | Site__Factory | cl-4.services.pipeline (owns the site pages, PLAN.md; the critic, most commits since 30 Nov, commits only in team/critic/) | [b4cb430](https://github.com/SovereignWeb-Site/Site__Factory/commit/b4cb430) 2026-12-07 19:12 cl-2.services.padel-director@dinis | - | no custom address; github.io 200 | The Factory: The Factory: self-contained services made by Sovereign Web | 21 in site/, 27 outside | 0 / 0 | 0 | ok |
| Delivery | Site__Delivery__F-0002__First-Deliveries | cl-1.services.conductor@dinis (most commits since 30 Nov) | [d9f8b48](https://github.com/SovereignWeb-Site/Site__Delivery__F-0002__First-Deliveries/commit/d9f8b48) 2026-12-07 14:45 cl-1.services.conductor@dinis | - | no custom address; github.io 200 | (no site/ page committed) | 0 in site/, 2 outside | 0 / 0 | 0 | ok |
| Delivery | Site__Delivery__F-0012__Bookvault | cl-4.workshop.editor@dinis (most commits since 30 Nov) | [1b83d89](https://github.com/SovereignWeb-Site/Site__Delivery__F-0012__Bookvault/commit/1b83d89) 2026-12-07 18:54 cl-4.workshop.editor@dinis | - | no custom address; github.io 404 | (no site/ page committed) | 0 in site/, 2 outside | 0 / 0 | 0 | no https link to the site, no licence |
| Delivery | Site__Delivery__F-0013__Audio-Genius | cl-4.workshop.editor@dinis (most commits since 30 Nov) | [aca95cc](https://github.com/SovereignWeb-Site/Site__Delivery__F-0013__Audio-Genius/commit/aca95cc) 2026-12-07 18:54 cl-4.workshop.editor@dinis | - | no custom address; github.io 404 | (no site/ page committed) | 0 in site/, 1 outside | 0 / 0 | 0 | no https link to the site, no licence |
| Delivery | Site__Delivery__F-0014__Team-Visualisation | cl-4.workshop.editor@dinis (most commits since 30 Nov) | [0f2829f](https://github.com/SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation/commit/0f2829f) 2026-12-07 18:54 cl-4.workshop.editor@dinis | - | no custom address; github.io 404 | (no site/ page committed) | 0 in site/, 2 outside | 0 / 0 | 0 | no https link to the site, no licence |
| Delivery | Site__Delivery__F-0015__SG-Send | cl-4.workshop.editor@dinis (most commits since 30 Nov) | [bfe23b8](https://github.com/SovereignWeb-Site/Site__Delivery__F-0015__SG-Send/commit/bfe23b8) 2026-12-07 18:54 cl-4.workshop.editor@dinis | - | no custom address; github.io 404 | (no site/ page committed) | 0 in site/, 1 outside | 0 / 0 | 0 | no https link to the site, no licence |
| Delivery | Site__Delivery__F-0016__Streaming-Comedy-Movies | (no agent commits since 30 Nov) | [d00c64a](https://github.com/SovereignWeb-Site/Site__Delivery__F-0016__Streaming-Comedy-Movies/commit/d00c64a) 2026-12-07 03:21 (no Agent trailer) | - | no custom address; github.io 404 | (no site/ page committed) | 0 in site/, 10 outside | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Delivery | Site__Delivery__F-0021__Black-Hat-Presentation | cl-4.workshop.editor@dinis (most commits since 30 Nov) | [7ef7a5b](https://github.com/SovereignWeb-Site/Site__Delivery__F-0021__Black-Hat-Presentation/commit/7ef7a5b) 2026-12-07 18:54 cl-4.workshop.editor@dinis | - | no custom address; github.io 404 | (no site/ page committed) | 0 in site/, 3 outside | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Cell | AgileCell__Studio__Workshop | cl-4.workshop.delivery-manager@dinis (cell lead) | [7245cf2](https://github.com/SovereignWebsite/AgileCell__Studio__Workshop/commit/7245cf2) 2026-12-07 20:40 cl-4.workshop.editor@dinis | workshop.studio.cells.sovereignweb.site | **fails**: TLS certificate does not cover the name; github.io 200 | Workshop: The Studio | 7 in site/, 9 outside | 0 / 0 | 0 | no start or replicate, no licence |
| Cell | AgileCell__Studio__Production-Office | cl-1.head-of-production@SovereignWebsite.dinis (cell lead) | [9fd6824](https://github.com/SovereignWebsite/AgileCell__Studio__Production-Office/commit/9fd6824) 2026-12-07 13:21 cl-1.head-of-production@SovereignWebsite.dinis | production-office.studio.cells.sovereignweb.site | live (200) | Production Office: The standing cell that runs Sovereign Web Studio: the org ch | 7 in site/, 1 outside | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Conductor | cl-8.conductor.aws@dinis (most commits since 30 Nov) | [5579562](https://github.com/SovereignWebsite/Site__Agent__Conductor/commit/5579562) 2026-12-07 20:18 (no Agent trailer) | conductor.agents.sovereignweb.site | live (200) | conductor.b: The agent that coordinates the Sovereign Website team of age | 20 in site/ | 1 / 1 | 0 (+141 in mock-ups or drafts) | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Maestro | cl-8.maestro@dinis (most commits since 30 Nov) | [6f0557c](https://github.com/SovereignWebsite/Site__Agent__Maestro/commit/6f0557c) 2026-12-07 20:18 maestro.b@account-b.dinis | maestro.agents.sovereignweb.site | live (200) | Maestro: The Maestro agents | 44 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Agile-Cells | cl-4.workshop.delivery-manager@dinis (most commits since 30 Nov) | [cff4263](https://github.com/SovereignWebsite/Site__Agent__Agile-Cells/commit/cff4263) 2026-12-07 20:58 cl-4.workshop.delivery-manager@dinis | agile-cells.agents.sovereignweb.site | **fails**: TLS certificate does not cover the name; github.io 200 | Agile Cells agents: The Agile Cells agents | 2 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Maestro__Claude__4 | cl-4.maestro@dinis (most commits since 30 Nov) | [944b73d](https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__4/commit/944b73d) 2026-12-07 19:48 cl-4.maestro@dinis | - | no custom address; github.io 404 | (no site/ page committed) | 0 in site/ | 0 / 0 | 0 | no start or replicate, no licence |
| Agent | Site__Agent__Maestro__Claude__6 | cl-6.maestro@dinis (most commits since 30 Nov) | [f646357](https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__6/commit/f646357) 2026-12-07 00:53 cl-6.maestro@dinis | maestro-claude-6.agents.sovereignweb.site | live (200) | cl-6.maestro: The maestro of Dinis | 2 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Maestro__Claude__1 | cl-1.maestro@dinis (most commits since 30 Nov) | [b745928](https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__1/commit/b745928) 2026-12-07 15:01 cl-1.maestro@dinis | - | no custom address; github.io 404 | (no site/ page committed) | 1 in site/ | 1 / 1 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__ElevenLabs | cl-4.workshop.elevenlabs@SovereignWebsite.dinis (most commits since 30 Nov) | [c0b07bb](https://github.com/SovereignWebsite/Site__Agent__ElevenLabs/commit/c0b07bb) 2026-12-07 12:34 cl-4.workshop.elevenlabs@dinis | elevenlabs.agent.sovereignweb.site | **fails**: TLS certificate does not cover the name; github.io 200 | ElevenLabs agents: The ElevenLabs agents | 5 in site/ | 0 / 0 | 0 | no start or replicate, no licence |
| Agent | Site__Agent__Higgsfield | cl-4.workshop.higgsfield@dinis (most commits since 30 Nov) | [dd5969c](https://github.com/SovereignWebsite/Site__Agent__Higgsfield/commit/dd5969c) 2026-12-07 12:34 cl-4.workshop.higgsfield@dinis | higgsfield.agent.sovereignweb.site | live (200) | Higgsfield agents: The Higgsfield agents | 5 in site/ | 0 / 0 | 0 | no start or replicate, no licence |
| Agent | Site__Agent__WebGL | cl-4.webgl@dinis (most commits since 30 Nov) | [260447c](https://github.com/SovereignWebsite/Site__Agent__WebGL/commit/260447c) 2026-12-07 16:00 cl-4.webgl@dinis | webgl.agent.sovereignweb.site | live (200) | WebGL: The WebGL agents | 3 in site/, 1 outside | 0 / 0 | 0 | no start or replicate |
| Agent | Site__Agent__Social | cl-3.social@dinis (most commits since 30 Nov) | [2b05053](https://github.com/SovereignWebsite/Site__Agent__Social/commit/2b05053) 2026-12-07 05:15 b.social@SovereignWebsite.dinis | social.agents.sovereignweb.site | **fails**: TLS certificate does not cover the name; github.io 200 | b.social: The social media agent | 4 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Suno | cl-3.suno@dinis (most commits since 30 Nov) | [6012201](https://github.com/SovereignWebsite/Site__Agent__Suno/commit/6012201) 2026-12-07 14:02 cl-3.suno@dinis | suno.agents.sovereignweb.site | live (200) | suno.b: The Suno agents | 2 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Researcher | cl-4.workshop.researcher@dinis (most commits since 30 Nov) | [2a99461](https://github.com/SovereignWebsite/Site__Agent__Researcher/commit/2a99461) 2026-12-07 12:38 cl-4.workshop.researcher@dinis | researcher.agent.sovereignweb.site | live (200) | Researcher: The research agents | 5 in site/ | 0 / 0 | 0 | no licence |
| Agent | Site__Agent__Creative-Director | cl-1.creative-director@SovereignWebsite.dinis (most commits since 30 Nov) | [57ed9c2](https://github.com/SovereignWebsite/Site__Agent__Creative-Director/commit/57ed9c2) 2026-12-07 04:19 cl-4.production-office.creative-director@dinis | - | no custom address; github.io 404 | (no site/ page committed) | 0 in site/ | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Audience-Panel | cl-1.audience-panel@SovereignWebsite.dinis (most commits since 30 Nov) | [570670e](https://github.com/SovereignWebsite/Site__Agent__Audience-Panel/commit/570670e) 2026-12-07 04:16 cl-4.production-office.audience-panel | - | no custom address; github.io 404 | (no site/ page committed) | 0 in site/ | 0 / 0 | 0 | no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Journalist | (no agent commits since 30 Nov) | [52c877c](https://github.com/SovereignWebsite/Site__Agent__Journalist/commit/52c877c) 2026-12-07 04:11 (no Agent trailer) | journalist.agent.sovereignweb.site | live (200) | Journalist: The journalist agents | 5 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Editor | (no agent commits since 30 Nov) | [4d301bc](https://github.com/SovereignWebsite/Site__Agent__Editor/commit/4d301bc) 2026-12-07 04:10 (no Agent trailer) | editor.agent.sovereignweb.site | live (200) | Editor: The editor agents | 5 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Copywriter | (no agent commits since 30 Nov) | [c4b7d70](https://github.com/SovereignWebsite/Site__Agent__Copywriter/commit/c4b7d70) 2026-12-07 04:10 (no Agent trailer) | copywriter.agent.sovereignweb.site | live (200) | Copywriter: The copywriting agents | 5 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Studio | c.productions-sgit@SovereignWebsite.dinis (most commits since 30 Nov) | [48613cd](https://github.com/SovereignWebsite/Site__Agent__Studio/commit/48613cd) 2026-12-07 14:02 cl-3.services.video@dinis | studio.agents.sovereignweb.site | live (200) | Studio: The Studio agents | 194 in site/ | 1 / 1 | 0 (+1 in mock-ups or drafts) | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__JML | cl-3.jml@dinis (most commits since 30 Nov) | [dc85364](https://github.com/SovereignWebsite/Site__Agent__JML/commit/dc85364) 2026-12-07 18:51 cl-2.jml@dinis | jml.agents.sovereignweb.site | **fails**: TLS certificate does not cover the name; github.io 200 | cl-8.jml: The JML seat: owner of the joiner, mover and leaver process  | 2 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__Decisions | cl-8.decisions@dinis (most commits since 30 Nov) | [81cba62](https://github.com/SovereignWebsite/Site__Agent__Decisions/commit/81cba62) 2026-12-07 00:52 cl-6.decisions@dinis | decisions.agents.sovereignweb.site | live (200) | Decisions: Dinis Cruz | 27 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__ABP | cl-8.abp@dinis (most commits since 30 Nov) | [702dabc](https://github.com/SovereignWebsite/Site__Agent__ABP/commit/702dabc) 2026-12-07 19:08 cl-2.abp@dinis | abp.agents.sovereignweb.site | live (200) | ABP agents: The Agent Behaviour Policy agents | 5 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |
| Agent | Site__Agent__CRM | cl-8.crm.padel@dinis (most commits since 30 Nov) | [2689a48](https://github.com/SovereignWebsite/Site__Agent__CRM/commit/2689a48) 2026-12-07 18:06 cl-2.crm.blackhat-eu@dinis | crm.agents.sovereignweb.site | live (200) | CRM agents: The agents who build the CRM, a lead board for a small team  | 32 in site/ | 0 / 0 | 0 | stub (2 lines), no https link to the site, no start or replicate, no licence |

Per page, per link and per scan detail: `inventory/inventory-2.json` (`pages_detail`, `broken_detail`, `private_scan`,
`pages_yml`, `template_check` on committed `site/`) and `inventory/d6-delivery-builds.json` (the built pages: files, tags,
broken links, scan).
