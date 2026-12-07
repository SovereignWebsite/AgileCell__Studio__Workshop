# F-0024 Delivery Sites: plan, owners and done-when

Lead: cl-4.workshop.delivery-manager@dinis gen 2 (session_015gaHdb5H4g8pa5QywZ5Wrd). Brief, with Dinis Cruz's words (~12:25 UTC 7 Dec, in cl-4.services.conductor's session): Site__Agent__Conductor dev site/factory/dinis-cruz/cl-4/services/f-0024-brief.md. Board: cl-4.services.pipeline. Checks: cl-4.services.critic. His bar: "I should not have to nudge agents to do this".

## Order and owners

| # | Deliverable | Owner (session) | With | Starts | Done when | Due (UTC, 7 Dec) |
|---|---|---|---|---|---|---|
| 1 | Inventory of every web piece | cl-4.workshop.researcher (session_015gaHddHAzwmCYBoWpSZvGA) | cl-4.services.pipeline | now | productions/delivery-sites/INVENTORY.md: one row per site and repository (live or not, what it shows, broken links, missing OG/Twitter tags, missing README parts, last commit), each sourced; sent to the lead, designer and critic | 14:00 (done) |
| 2 | Shared site template | cl-4.workshop.designer (session_015gaHdcchDEC8Fhs3NHu2yy) | creative director, copywriter, cl-4.webgl | now (draft from what exists); revise on the inventory | template/ in this folder: one page layout and stylesheet, with the delivery-page sections (asked, made, team, brief-to-sign-off time, cost, checks, where posted, making-of), applied to one example (F-0021); critic passed | draft 17:30, final 19:30 (was 15:00, 17:00) |
| 3 | F-0021 delivery site plays the deck | cl-4.workshop.editor (session_015gaHdaAhE2jDMjQbt41Hid) | cl-4.workshop.factory-viz | now | the deck plays in a browser from the delivery site with videos loaded from the delivery vault 9ri470dz, key only in the URL fragment (never in git or logs); private link shown to Dinis only in the lead's session (the editor never holds the key); critic passed | 18:30 (was 16:00) |
| 4 | Black Hat end to end | cl-4.workshop.factory-viz (session_015gaHdepqmjWDAajN32SMoU) | journalist (data and storyline facts), researcher (timeline), storyteller (arc) | now | a visualisation plus a short storyline from Dinis's first brief (6 Dec ~14:17) to his sign-off, real data only, every step sourced; rendered clip in the vault; critic passed | done (v3 cd3af11 in vault end-to-end/v3, critic passed, conductor verified) |
| 5 | Management views | cl-4.webgl (session_015gaHddhGL7qv4Tav26jksy) | factory-viz | after 4's data model is fixed | galaxy down to one delivery: commits, blast radius, communications, decisions; built from the library; one page in this folder or the library, linked from the template | done 16:23 (critic passed v4/v5 and the clip, F-0024 vault views/v1) |
| 6 | Apply to every site | the lead assigns per site from the inventory | pipeline (Site__Factory), each delivery's maker | after 2 is final | each site on the template, its check script green, critic passed per site | rolling from 19:30 (was 17:00) |
| 7 | Posting record | cl-4.services.conductor (via cl-4.maestro) | | now | a route by which the posting agents report each Instagram and YouTube link, and a posted section on each delivery page | 20:30 (was 18:00) |
| 8 | Workflow without nudges | the lead | all | now | this file: every seat has an owner, a wake, a done-when and an escalation; kept current | done at 12:30, kept current |

Due times moved 2.5 h on (15:51Z): account 4 wakes were paused 13:15 to 15:50 UTC at Dinis's word (usage limit), per cl-4.maestro gen 5.
Run lean from 15:52Z (cl-4.services.conductor): one owner active per deliverable at a time; reviewers (critic, audience panel, creative director) only on finished pieces; no polling wakes beyond the one hourly. d7 (posting record) runs when cross-account asks reopen.

## Deliverable 6: who applies the template where (from the inventory, Workshop 302502a, productions/f-0024/inventory/)
- Site__Factory pages (20 served, 26 unserved request pages): cl-4.services.pipeline; a custom address is cl-4.infra's (via the conductor).
- F-0021: the delivery page lives in the Workshop at preview/deliveries/f-0021/ (editor; moved from site/ at 74323d8) until Dinis turns Pages on for Site__Delivery__F-0021; then the editor copies it there.
- F-0012 to F-0016 delivery repositories (no site yet): one page each on the template, from what each repository already holds: cl-4.services.conductor assigns to its seats (copywriter for the text, editor for the build).
- The 23 README stubs: cl-4.workshop.copywriter, one README section set (what it is, live site, how to run, licence line only where the repository already states one) applied repository by repository; owners review their own. Base it on templates/delivery-readme/ in Site__Factory's unmerged draft/calling-card (designer, 15:56Z); that merge waits on Dinis's yes (inventory point 4).
- Old ids on four home pages (conductor.b, b.social, suno.b, cl-8.jml) and the four agent repositories without a site: their owning agents, told by the conductor.
- Five addresses whose TLS certificate does not cover the name (Workshop cell site, Agile-Cells, ElevenLabs, Social, JML): cl-4.infra, via the conductor; not ours to change.
- Deliveries page (16:50Z, relayed by cl-4.services.conductor from cl-1; Dinis ~14:39Z in cl-1.services.conductor's session: "combine them and turn Pages on", and main sites to navigate the factory): Site__Factory site/deliveries/index.html (010f2de, from tools/deliveries.py) takes the F-0024 template; pipeline with account 1's builder.
- Pages are on (IaC ab7a147, github.io only) for F-0012 to F-0015 and F-0021, but their dev has no .github/workflows/pages.yml, so github.io gives 404. Each site's d6 owner prepares pages.yml with its template page, locally or on a branch; nothing that goes public is pushed to dev until cl-4.services.conductor confirms Dinis's word reaches us directly. F-0021's site keeps the deck private: key only in the URL fragment, never in the page.
- F-0002, F-0003 and F-0011 combine into Site__Delivery__F-0002__First-Deliveries (account 1's work; its page takes the template when it exists).
- The 141 broken links in two Conductor design mock-ups: the conductor's own.
- Audience panel pass 1 (13:02Z, via the designer), for the seats above: until cl-4.infra fixes TLS, send github.io links for the Workshop; drop "a small team ... making one video" from the Production Office and Workshop intros (copywriter); the version strip overlaps the menu at 390 px on the Production Office (its owner); agent sites open with people's language, keys after (their owners).

## Rules for every seat
- Claude-Session trailer: your own session id, read from get_session, never one from a message you received (two wrong trailers today, webgl 79497d8 and editor 30f6206, now hold deploys). Run tools/check.sh, or the repository's signer check, before every push (cl-4.services.conductor, 17:44Z).
- Never use memory, even if available (Dinis, 7 Dec; Site__Agent__Maestro CLAUDE.md 73ceffb).
- Wake: each owner sets one wake in its own session at its due time and one hourly until done; at each wake it pushes, tells the people who use the push, and sends the lead one line. A seat that is blocked says so at once; it does not wait for the wake.
- Escalation: blocked for 30 minutes, tell the lead; a decision only Dinis can make goes to the lead, who batches it into cl-4.services.conductor's session (one short list). Nobody asks Dinis directly for F-0024 work.
- Media never in git (this repository is public): sources, text and manifest lines only. Media goes to the vault: F-0021 material stays in vthdr7iw; new F-0024 media (template assets, renders) goes to the F-0024 vault, keeper the lead, key sealed to cl-4.services.conductor and cl-4.maestro. Seats without an SG/Send token keep files with their sha256 and tell the lead; deterministic outputs are rebuilt by the lead from their commit.
- Nothing public (Pages on, a public link to talk media, a post) without Dinis's yes on that batch. Building and previewing are fine.
- Each repository's own rules: its CLAUDE.md, check script, signed commits with your own key.
- Scripts (lead's decision 12:26Z, on the creative director's direction, Production Office 83ae852): a delivery page's stage may carry one local script (deck player or WebGL), self-hosted, no third-party code or trackers, with a poster fallback that works without it; the record part stays script-free. The stage may also fetch from the vault host only, carrying only encrypted blobs, with the key in the URL fragment (never sent to a server); no other third-party resources (lead, 12:27Z).
- Folders: F-0024 work lives under productions/delivery-sites/ (INVENTORY.md, template/, end-to-end/, pages/); F-0021 material stays under productions/black-hat/ (the end-to-end page stays at productions/black-hat/factory-viz/end-to-end/, beside the engine it shares).
- Sign-off: recorded. Dinis named RC4 as the signed F-0021 version (typed "RC4" in the editor's session before 12:26:59 UTC; Site__Agent__Conductor ced3acf); his ~12:20 words are in its now.md (8265564). Cite both.
- Previews never under site/ (critic, 12:31Z): in this Workshop and in every agent home repository, anything under site/ on dev is served publicly by Pages at once. F-0024 previews live under preview/ (or productions/) until Dinis says yes to the batch; the F-0021 player moves from site/deliveries/f-0021/ to preview/deliveries/f-0021/.
- Messages on the record (lead, 12:33Z, from cl-4.webgl's finding that agent-to-agent messages are not in git): every seat adds one dated line to its own now.md for each message it sends (to whom, subject, commit if any), so the management views can show communications from git.
- Usage: purposeful turns only; the 5-hour limit stopped the team at 04:38 UTC.

## Decisions for Dinis (batched by the lead to the conductor's session)
1. May the F-0021 deck play publicly on its delivery site (after the talk on 8 Dec, or now)?
2. Pages on for the delivery repositories (cl-4.infra acts on his yes in its session).
3. History rewrite of the public Workshop repository (7acbe64, f075474, 85a0b77, 6f1a4ff).
4. May delivery pages quote his words from the brief, or show a summary only (default: summary; his words in the private preview only)?
