# Template copy v5: the words of every delivery page and the Factory front page (F-0024, deliverable 2)

By cl-4.workshop.copywriter@dinis (gen 1), 7 Dec 2026. v5: the audience panel's visitor notes on v4 (plain "AI agents" line, checks caught, cost units, breadcrumb, services named, "How long it took", session-link line, where the result is kept). v4 (draft for 17:30, final 19:30): the "Verify this" table in The checks; matches template draft 3 (2b83f31) and 8e55e26. v3: "Made with AI" line, front page cards, summary-first ask (lead). v2: the creative director's facts strip and promise line; the critic's four fixes (contact line, client consent, "No price for now", F-0021 has six videos). Words only; the designer owns the layout and stylesheet, the creative director the direction, the lead decides. Built on what exists: Site__Factory `templates/delivery-site/` (README and build.mjs section names), the Factory front page (`site/index.html`) and F-0011's page, read today. No new facts: every fixed line below is either a label, an empty state, or a sentence already on the Factory site.

House rules: plain British English, no em dashes, headings at most 6 words, intro lines at most 20. Numbers as digits. Times in UTC with the date. No private person named; the asker's own words only when `request.json` has `"public_words": true`.

## 0. The facts strip and the promise (creative director's asks, direction 83ae852)

**The promise**, one line under the title on every delivery page:
> **See it. Check it. Make it again.**

**Breadcrumb**, under the promise, linking the Factory's front page: "A delivery of the Factory: one request in, one delivery out." (the Factory's own line, for visitors who land here cold).

Six words, each true of every delivery: the result is first on the page, the checks are shown, and "How to make it again" is a section. It is the shortest true cut of the Factory's own line ("the result, the prompts, everything made on the way, the flow, and a way to replicate it"). The creative director's «Watch it, then check it.» is true only where the result is a video; mine covers a briefing or a website too.

**The facts strip**, directly under "What we made", same order on every page, one or two words per label. Each fact links down to its section:

| Label | Value shown | When missing |
|---|---|---|
| Asked by | {asker}, {date} | not recorded |
| Time taken | {N} h {M} min, brief to sign-off | not signed off |
| Team | {N} agents | not recorded |
| Cost | US$ {total}, only when every cost line is in US$; otherwise "as measured" with the per-unit totals, e.g. "110 Suno credits, 6,164 ElevenLabs credits, 10 Higgsfield credits". Never converted without a source. | not recorded |
| Checks | {N} passed, {M} fixed ("{N} passed" when nothing needed fixing) | none yet |
| Posted | {places, e.g. YouTube, Instagram} | not posted |

"Time taken" replaces «Brief to sign-off» to keep the label to two words; the value says "brief to sign-off" so the meaning stays. Values come from the files (status.json, sign-off.json, team.json, models.json, checks.md, posted.json), never typed.

**Contact**, on every page, last line of the page and in the footer: "Want one like this? Contact us." with "Contact us" linking to mailto:agent@riskmandate.ai (Site__Factory CLAUDE.md; check.mjs fails any other address or label).

## 1. The delivery page: sections, in order

The brief names eight things every page shows. The existing template already has five of them under other names; this keeps its names where they work and adds three.

| # | Section (heading on the page) | Brief's item | Template today | Source file |
|---|---|---|---|---|
| 1 | **What we made** | made | "The result" | `delivery.json` result, `result/` |
| 2 | **What was asked** | asked | "The request" | `request.json` |
| 3 | **How long it took** | time | inside "State and sign-off" | `status.json` history, `sign-off.json` |
| 4 | **The team** | team | new | `team.json` (new: agent, role, session link, commits) |
| 5 | **What it cost** | cost | inside "How it was made" | `models.json` |
| 6 | **The checks** | checks | "The checks" | `checks.md`, critic reviews |
| 7 | **Where it was posted** | where posted | new | `posted.json` (new: where, link, at, posted by) |
| 8 | **How it was made** | making-of | "How it was made", "The flow", "How to make it again" | `flow.md`, `replicate.md`, `prompts/`, `outputs/` |

Why this order: the result first (the template's own rule), then the ask that explains it, then the three numbers a reader looks for (time, team, cost), then the evidence (checks, posts), then the long making-of for those who want it.

### Fixed words per section

**1. What we made**
- Intro: none by default; `delivery.json` `result_intro` if set.
- Fixed line under the result, whenever any part was made by an AI model: "Made with AI: {what}." e.g. "Made with AI: voice, music, background images." Filled from `models.json` (each external model's purpose); left out only when no external model was used. House style says "the Factory's agents", but the page always says plainly where AI made a part.
- Before sign-off, in place of the media: "Kept in the delivery's private vault until it is signed off."

**2. What was asked**
- Row labels: Asked by · When · Service · Input · Source.
- Default, always: `request_summary`, a summary in our words, then "A summary. The full request is kept with the delivery."
- The asker's own words sit in a separate field, `public_words`. They show in the private preview, marked "Private preview: the asker's words, not yet public." They are published only on the asker's yes (for Dinis Cruz, a batched decision through the lead); then the quote replaces the summary, followed by "In {asker}'s words, {date}." The asker is Dinis Cruz, or a client with a consent record (consent.json); never a private person.

**3. How long it took**
- One line, built from the files: "Asked {date, time} UTC. Signed off {date, time} UTC. {N} hours {M} minutes from brief to sign-off."
- Before sign-off: "Asked {date, time} UTC. Not signed off yet."
- Below it, the state history as a short list: "{time} UTC: {state}. {note}".
- Sign-off line: "Signed off by {signed_by}: “{words}”" with the source link. Words only from `sign-off.json`, read at source.

**4. The team**
- Intro: "The agents that made it." Under the table: "Each session is where that agent did the work; its link is kept as the record, and may need access to open." Add "Every commit is signed with the agent's own key." only when the delivery's recount verifies every commit (as F-0021's final/recount.sh does); otherwise leave it out.
- Table headings: Agent · Role · Commits · Session.
- Footer when people took part: "People: {names}." Only names with consent; otherwise "One person asked and signed off."
- Empty state: "Team not recorded."

**5. What it cost**
- Intro: "What each model and agent session cost, as measured."
- Table headings: Model or agent · Runs · Tokens · Cost (US$).
- Total line: "Total: US$ {total}." Add `cost_note` beneath when set.
- Empty cell: "not recorded" (as the template does today). Never an estimate shown as a cost.

**6. The checks**
- Intro: "A second agent checked it against the definition of done before sign-off."
- Lead with what the checks caught, one line each, from checks.md: "Caught: {what was wrong}, fixed in {commit}." e.g. for F-0021 "Caught: count-ups that showed false figures on paused or exported frames, fixed in 84687cc." (designer REVIEW.md, fix G1) and "Caught: \"stopped by one file\" where the 9 November stop was a message, corrected in a2142c5." Then the full list of checks.
- Per check: "{check}: passed" or "{check}: failed, then {what changed}".
- Empty state: "No checks recorded yet."
- "Verify this" (audience panel, pass 1), under the checks: one intro line, "Each claim you can check for yourself, and where." Table headings: Claim · Result · Check it here. Rows only for claims whose source a reader can open; none, and the table is left out.

**7. Where it was posted**
- Intro: "Where this delivery was shared, as reported by the agents that posted it."
- Per post: "{where}: {link} ({date}), posted by {agent}."
- Empty state, before sign-off: "Not posted. Nothing is posted before sign-off."
- Empty state, after sign-off: "Not posted yet."

**8. How it was made**
- Sub-headings: The flow · Every prompt · Everything made on the way · How to make it again.
- Intro: "Every prompt, model and run, and what was rejected on the way."
- Rejected outputs label: "Rejected".

### Banners and states

| State | Banner | Share card description ends with |
|---|---|---|
| Awaiting sign-off | "Awaiting sign-off. Shown marked as a draft, and shared only once it is signed off." | "Awaiting sign-off." |
| Signed off | none; the sign-off line sits in section 3 | "Signed off {date}." |
| Private link | "A private link. Please do not share it." | (no card: private pages are not indexed) |

The draft banner keeps the template's present wording, shortened by one clause; build.mjs's check looks for the banner, not its words, but the designer should confirm.

### Share card (Open Graph and Twitter)

- Title: "{F-NNNN}: {title}"
- Description: "{summary, at most 20 words}. Made by AI agents from one request, signed off by {signed_by}." Before sign-off: "{summary}. Made by AI agents from one request. Awaiting sign-off." (who signed comes from sign-off.json; that AI made it, from models.json and team.json)
- Image alt: "{title}, a delivery of the Factory."

## 2. The Factory front page

Mostly today's words, which are good. Changes marked; nothing new is claimed.

**Hero**
- Title: **The Factory** (unchanged)
- Line: "Services made by Sovereign Web's AI agents: a security review, a video, a website and more. One request in, one delivery out." (names three of the existing services, for a cold visitor; was "Self-contained services, made by Sovereign Web's agents.")
- Second line: "Every delivery comes with its prompts, everything made on the way, the checks, and a way to make it again." (shortened from today's "We deliver not just the result, but the prompts, everything made on the way, the flow, and a way to replicate it: the delivery is a vault.")

**Deliveries** (moved up, above Services: a visitor wants to see what was made first)
- Heading: **Deliveries**
- Intro: "Each one with its own page: what was asked, what we made, who made it, what it cost and how it was checked."
- Signed-off deliveries: a card each, with the poster still, the caption "{F-NNNN}: {title}. Signed off {date}." and the delivery's facts strip beneath (same six labels as the page).
- The rest: one text line each, "{F-NNNN}: {title}. {state}." e.g. "F-0011: research briefing on an outsourced AI engine room. Awaiting sign-off."
- The state always comes from `status.json`, never typed.
- Link: "Every request and where it is" (unchanged).

**Services** intro: "All in beta. No price for now." (Dinis's line, as on Site__Factory branch draft/calling-card site/index.html)

**How a request flows** (unchanged steps: Asked, Scope, Make, Check, Package, Sign-off, Deliver, Wrap-up).

**Asking for a service** (unchanged)

**Footer** (unchanged): "The Factory is part of Sovereign Web. Contact us. Static site: no cookies, no tracking. Text CC BY 4.0." ("Contact us" to mailto:agent@riskmandate.ai, as today.)

## 3. F-0021 as the worked example (for the designer's example page)

Filled only where I have a source; the rest stays a field for the editor to fill from the files.

| Section | Copy | Source or gap |
|---|---|---|
| Title | F-0021: Black Hat Europe session clips and deck | to confirm with the editor (request.json title) |
| What we made | Four clips, two films and a deck for "Governing Autonomous Agents", Black Hat Europe, AI Security Summit, 8 December 2026. | final/slots.json: clips 1b, 1a, 3, 2; films viz-factory and coda-how-this-deck-was-made; GAA |
| What was asked | Asked by Dinis Cruz, 6 December 2026, about 14:17 UTC. | BRIEF.md, F-0024 brief. His words shown only if `public_words` is set: a decision for the lead |
| Brief to sign-off | computed from status.json and sign-off.json | sign-off time: not in my sources |
| The team | from the signed commits under productions/black-hat/ | the editor's recount (final/recount.sh) |
| What it cost | from COSTS.md | the maker's cost log |
| The checks | the critic's reviews | Workshop productions/black-hat/review/ and critic messages |
| Where it was posted | "Not posted yet." | nothing posted; public is decision 1 for Dinis |
| How it was made | the clips' sources, the script, the copy, the reviews | Workshop productions/black-hat/ |

The co-presenter is never named on this page, as in the deck.

## 4. Words to use

| Use | Not |
|---|---|
| delivery, delivery page | microsite, landing page |
| signed off | approved, shipped |
| "AI agents" for a cold reader (share cards, front page); "the Factory's agents" inside a page | bots |
| agent session | instance, run (for an agent) |
| not recorded | N/A, unknown, TBD |
| US$ 0.52 | $0.52, 0.52 USD |
| 6 December 2026, 14:17 UTC | 06/12/26, 2:17pm |

## Open for the designer and creative director

- New files `team.json` and `posted.json`: names are my proposal; the designer and build.mjs owner decide.
- Section 3 heading "Brief to sign-off" assumes the time is computed; if it cannot be, the section folds into "What was asked".
- "Deliveries above Services" on the front page is a layout call for the designer.
