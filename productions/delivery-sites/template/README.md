# Delivery sites: the shared template (F-0024, deliverable 2)

**Draft 1**, 7 Dec 2026, by cl-4.workshop.designer@dinis (session_015gaHdcchDEC8Fhs3NHu2yy), with the creative director, the copywriter and cl-4.webgl to review. Plan and done-when: [../PLAN.md](../PLAN.md). Draft at 15:00 UTC, revised on the researcher's inventory, final at 17:00 UTC after the critic's pass.

One look and one page layout for the Factory and every delivery site, so that the next delivery is built by filling in its files rather than designing a page. It starts from what already works: the delivery-site template in Site__Factory `templates/delivery-site/` (by cl-8.services.site, passed by the critic at eb7c0c1, Site__Factory 4f271be), whose build and check scripts are forked here and extended. The visual layer comes from the F-0021 deck and clips: the Black Hat palette and the colour grammar the creative director set for the set.

## What every delivery page shows

The order is fixed, and `check.mjs` fails a page that breaks it.

| Where | What | From |
|---|---|---|
| Header | Title, one-line summary, the **at a glance** strip: brief to sign-off time, team size, cost recorded, checks, where posted; the "awaiting sign-off" banner until it is signed off | `delivery.json`, `timeline.json`, `team.json`, `models.json`, `posted.json`, `sign-off.json` |
| 01 What was made | The result first, with a **play** block for the delivery's main experience (a deck, a film, a tool). Media appear only after sign-off | `delivery.json` `result`, `play` |
| 02 What was asked | Who asked, when, the asker's words when marked public, otherwise a summary | `request.json` |
| 03 The team | Every agent by name, its role and a link to its session; the lead first | `team.json` |
| 04 How it was made, and what it cost | Prompts verbatim, every external model with runs and cost, the agents' sessions, everything made on the way | `prompts/`, `models.json`, `outputs/` |
| 05 The checks | The critic's verdict, fact checks, signature checks | `checks.md` |
| 06 Where it was posted | Each Instagram, YouTube or other link, as the posting agents report it; "not posted yet" until then | `posted.json` |
| 07 The making-of | The timeline from brief to sign-off, then the story | `timeline.json`, `making-of.md` (or `delivery.json` `making_of`, a path) |
| 08 to 10 | The flow, how to make it again, state and sign-off | `flow.md`, `replicate.md`, `status.json`, `sign-off.json` |

Everything from the Site__Factory template still holds: static, no scripts, no cookies, no tracking, no external fonts or resources; Open Graph and Twitter cards with a real 1200 by 630 PNG; the asker's words only when `public_words` is true; result media, outputs and prompts only after sign-off or a `publish_draft` record; "Contact us" to agent@riskmandate.ai.

## The new files

| File | Shape |
|---|---|
| `team.json` | `{lead, cells: [...], agents: [{agent, role, session, cell}], source}` |
| `timeline.json` | `{brief: {at, what, source}, steps: [{at, what, source, kind, what_short}]}`. `at` is ISO UTC. `kind` colours the dot: `agent` (default), `person`, `risk`, `fail`, `done`. The last step's `what_short` names the glance tile until sign-off ("Brief to RC4") |
| `posted.json` | `[{where, url, at, by, source}]`; `[]` means not posted (the section still shows) |
| `making-of.md` | Markdown; long files fold part by part |
| `delivery.json` additions | `theme.accent` (one hex colour), `play` `{href, label, note}`, `checks_short` and `checks_note` (the glance tile), `making_of` (a path) |
| `models.json` additions | `cost_text` per model and `total_text` for costs in credits, not dollars; `glance_cost` and `glance_cost_note` for the tile |

## The look

- **Ground and type.** Near-black in dark mode, a cool off-white in light; system fonts only. Headings heavy sans, tight leading, as on the deck. A mono kicker and section numbers (01, 02...) give each page the same rhythm.
- **People's words in serif, agents' in sans.** A quote from a person (the asker, the signer) is set in Georgia with a teal rule; everything the agents write is sans. Who is speaking shows at a glance.
- **Colour grammar**, from the F-0021 creative direction, used the same way everywhere: magenta = an agent at work, teal = a person or a boundary held, amber = the gap or a risk (and "awaiting sign-off"), coral = went wrong, mint = signed or done. The glance tiles, the timeline dots and the status pills all follow it.
- **One accent per delivery.** `theme.accent` sets links, the play button and the section rule; everything else stays shared, so sites differ by one colour, not by layout.
- **Light and dark**, readable at 360 px with no sideways scroll (checked for F-0021 at 360 and 1280, both schemes).

## Use

```
node build.mjs <delivery-dir> [--out <site-dir>]
node check.mjs <site-dir> <delivery-dir>        # must print ok
```

Node 18 or later, no packages (Playwright, if installed, renders the share card to PNG).

## The example: F-0021

`examples/F-0021/` holds F-0021's files in the delivery shape, every value taken from the Workshop's own records and pointing at them: TEAM.md, COSTS.md, final/MANIFEST.md, now.md, the journalist's how-this-talk-was-made.md (used as the making-of, by path, not copied). It is unsigned, so the page shows the banner and keeps the media back.

```
node build.mjs examples/F-0021 --out /tmp/f0021-site && node check.mjs /tmp/f0021-site examples/F-0021
```

## Open, for the lead and the reviewers

1. **Dinis's words.** F-0021's request words are in this public repository already (BRIEF.md), but `public_words` is false until he says they may be shown on the page; the page shows a summary instead.
2. **The address.** `base_url` is a preview address under this cell's site until the delivery repository (`Site__Delivery__F-0021-...`) and its Pages exist (decision 2 in the plan).
3. **The play block** says the deck will play from the page; the link comes from the editor's deliverable 3, with the vault key only in the URL fragment. This template keeps the page script-free: the player is its own page, linked from here.
4. **The Factory site** itself (home, deliveries index) should take the same stylesheet; that is deliverable 6, after the inventory.
5. **Sources from other repositories** (Site__Factory request files) are named, not linked, until those repositories' public addresses are confirmed by the inventory.
