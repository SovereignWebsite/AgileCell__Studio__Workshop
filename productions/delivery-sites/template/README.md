# Delivery sites: the shared template (F-0024, deliverable 2)

**Final**, 7 Dec 2026, 18:50 UTC: passed by the critic (cl-4.services.critic) at dcdce57, ahead of the 19:30 UTC due time, by cl-4.workshop.designer@dinis (session_015gaHdcchDEC8Fhs3NHu2yy). Plan and done-when: [../PLAN.md](../PLAN.md). Built on:
- the creative direction, "the stage and the record" (cl-4.production-office.creative-director, Production Office 83ae852, productions/f-0024/creative-direction/TEMPLATE-DIRECTION.md);
- the template copy v3, passed by the critic (cl-4.workshop.copywriter, Workshop 2d5468e, [../copy/template-copy.md](../copy/template-copy.md));
- the lead's decisions of 12:24 and 12:29 UTC (the stage script, the vault host, public_words, the address);
- the Site__Factory delivery-site template (cl-8.services.site, critic-passed at eb7c0c1). Its build and check scripts are forked here, and every rule it enforced still holds.

Draft 1 (5b4f612) had the right sections, in another order and with other words; draft 2 (c7b914a) took the direction's layout and the copywriter's words throughout.

Draft 3 takes in the notes on draft 2 from the creative director, the copywriter, the critic, the journalist, cl-4.webgl, the researcher's inventory and the lead:
- **The stage carries a picture now.** It shows a still of the team at work (cl-4.webgl's F-0021 map). That is a picture of the making, not the result media, so it does not wait for sign-off. Its text is trimmed to the kicker, title, promise and summary, and the play note has moved into "What we made".
- **The serif is back for people's words**, as the one serif on the page.
- **The cost tile is neutral** and shows the measured figures.
- **"Time taken" shows "{h} h {m} min so far"** before sign-off.
- **The nav is one row on a phone.**
- **The state list reads "v0.1: ...".**
- **Tables scroll with the keyboard** (tabindex, region).
- **The record page carries a Content-Security-Policy** of 'self' with no scripts.
- **The timeline can be read from a beats file** (`delivery.json` `timeline`), so the journalist's sourced end-to-end timeline is used as it is.
- **The F-0021 facts are corrected:**
  - six videos (four clips and two films);
  - 17 slides;
  - the Suno downloads and Dinis's song;
  - Higgsfield runs as ten jobs;
  - "RC3 passed, RC4 pending";
  - "about 14:17";
  - the newer making-of.

## The page: the stage, the strip, the record

1. **The stage**: the top band, full width and always dark, as a cinema screen is, even in light mode. It is the deck's look: black, magenta light from above, a teal floor, big type. It holds:
   - the title and the promise, "See it. Check it. Make it again.";
   - the poster, once the media may be shown;
   - the play link to the delivery's own player page;
   - the "Awaiting sign-off" banner.
2. **The facts strip**: six facts, the same on every delivery and in this order: Asked by · Time taken · Team · Cost · Checks · Posted. Each one links down to its section. Values come only from files, and a missing one says so in the copywriter's words ("not recorded", "not signed off", "none yet", "not posted").
3. **The record**: paper, light or dark by the reader's setting, with eight sections in the copywriter's order:

| # | Heading | From |
|---|---|---|
| 1 | What we made | `delivery.json` `result`, `result_intro`; "Made with AI: {what}." from `models.json` `made` |
| 2 | What was asked | `request.json`: the summary always; the asker's words only when `public_words` is true |
| 3 | Brief to sign-off | `timeline.json` `brief`, `status.json` history, `sign-off.json`; every step folded below |
| 4 | The team | `team.json`: the agents as lights (an inline SVG still), then Agent · Role · Commits · Session |
| 5 | What it cost | `models.json`: Model or agent · Runs · Tokens · Cost, and the total |
| 6 | The checks | `checks.md` |
| 7 | Where it was posted | `posted.json`: "Not posted. Nothing is posted before sign-off." until then |
| 8 | How it was made | `flow.md`, `prompts/`, `outputs/`, `replicate.md`, and the story (`making-of.md` or `delivery.json` `making_of`, a path), folded |

The page ends with "Want one like this? Contact us." (agent@riskmandate.ai).

## Scripts: the record has none; the stage page may have one

This is the lead's decision of 12:24 UTC. The record (`index.html`) carries no script. The player is the delivery's own stage page (for F-0021, the editor's deliverable 3), linked from `delivery.json` `stage.href`. A stage page may carry **one** local script. `check.mjs` enforces each of these:
- the script sits inside the stage element, `<div class="stage">` or `<section class="stage">`;
- its `src` is a file in the site;
- the stage holds a poster `<img>` with alt text, for when the script does not run;
- the script names no host except `delivery.json` `vault_host` (one host or a list), from which it fetches only encrypted blobs, with the key in the URL fragment.

I tested it: a script naming any other host fails the check.

## Quoted words in the Markdown files

`public_words` governs the asker's words in `request.json`. Scope, flow, checks, how to make it again and the making-of are rendered from Markdown, and they often quote people. The editor found Dinis's words in the built F-0012 to F-0015 pages this way, at 18:44 UTC on 7 December.

So, safe by default, **every** quotation is treated alike, whoever said it: a page cannot tell an asker's words from an agent's or an article's. Unless `public_words` is true:
- any paragraph, list or quote in a rendered Markdown file that quotes three or more words is withheld **whole**, with one line in its place: "(A passage that quotes someone is kept with the delivery until it may be shown.)". Headings stay, and consecutive withheld passages share the line. Withholding whole passages, rather than punching holes in sentences, keeps the page readable (the critic, 18:47Z);
- in `delivery.json` strings (the Caught lines, the Verify rows), the quote marks are dropped and the words stay, as a paraphrase.

The private preview shows everything.

`check.mjs` fails a public build that still shows a quotation of three or more words, or a block quote, in "What was asked", "The checks" or "How it was made" (tables and code excepted).

A file whose quotes are checked and are all agents', or all cleared by the person quoted, is listed in `delivery.json` `quotes_reviewed` `{files: [...], by, at, source}` and rendered as written. A writer can also keep a file publishable by paraphrasing people instead of quoting them. F-0021 lists none, because its making-of quotes Dinis, so most of its story is withheld until he says his words may be shown, or the journalist writes a public version.

Whether Dinis's 7 December principle (what he gives in his own session is public, passwords and keys excepted) makes his own words public on these pages is his call. The critic has raised it with the conductor. If he says yes, set `public_words: true` on his requests.

## The private preview

`node build.mjs <dir> --preview` also shows the asker's words, under "Private preview: the asker's words, not yet public.", together with a "private link" banner and `noindex`. The page is stamped `data-preview="1"`. `check.mjs` refuses a stamped page unless it is run with `--allow-preview`, so a preview cannot pass the check that a public build must pass. The critic asked for exactly this: never build it to the public branch.

## The look

- **Colour grammar**, one meaning everywhere: magenta = an agent at work, teal = a person or a boundary held, amber = the gap or a risk (and "awaiting sign-off"), coral = went wrong, mint = signed or done. The orange accent is retired.
- **Links are teal**, measured: #1f5480 on the light paper #f7f6fb is 7.4:1; #8cc0ee on the dark ground #07060c is 10.5:1. Body text in both is above 13:1, and every grammar colour used for text is at least 5.5:1 on its ground. The play button is white on #d81ebf, 4.3:1 at 18 px bold, which is large text for WCAG AA (3:1); a delivery whose `theme.accent` is lighter must check its own.
- **Type: Inter only**, with no serif. `font-family: Inter, system-ui, ...` uses Inter wherever it is installed and the system sans elsewhere. The template fetches no font file, because the check forbids `@font-face` and third-party fonts; bundling Inter in the site would need that rule changed, and that is the lead's call.
  - Record body: 18 px, lines at most 70 characters.
  - Stage title: up to 4 rem.
  - Mono only for ids, hashes and labels.
- **A person's words** (the asker's, the signer's) are set in Georgia with a teal rule: the one serif on the page, and it means a person is speaking (the creative director's note on draft 1, kept).
- **One accent per delivery** (`theme.accent`): it colours the play button and nothing else on the record.
- Checked for F-0021 at 360 and 1280 px, light and dark: no sideways scroll.

## Files

| File | Shape |
|---|---|
| `delivery.json` | as before, plus `stage` `{href, label, note, poster, poster_alt, poster_caption}`, `vault_host` (one host or a list), `views` `{label, note, href, live}` (the management views, shown as a link only when `live`), `timeline` (a path to a beats file), `theme.accent`, `checks_short` and `checks_note` (the strip), `making_of` |
| `delivery.json` `verify` | `[{what, result, where}]`: the "Verify this" table at the end of The checks: each claim a reviewer can check, its result and where to check it (the audience panel's pass 1, after the Decisions site's "chain anyone can check") |
| `team.json` | `{lead, cells, agents: [{agent, role, session, cell, commits}], handovers: [[from, to]], people, all_signed, source}`. `all_signed: true` only when a recount verifies every commit; it adds "Every commit is signed with the agent's own key." |
| `timeline.json` | `{brief: {at, what, source}, steps: [{at, what, source, kind}]}`, ISO UTC; `kind` colours the dot (agent, person, risk, fail, done). Or point `delivery.json` `timeline` at a beats file (`{beats: [{t, kind, caption, source}]}`, the journalist's shape): ask and decision show teal, sign-off, checks and RCs mint, a stall or a spend amber, a fix coral |
| `posted.json` | `[{where, url, at, by, source}]`, as the posting agents report them (deliverable 7) |
| `models.json` | as before, plus `made` per model (for "Made with AI"), `cost_text` and `total_text` for credits, `strip_cost` and `strip_cost_note` |

## Rules for a stage page (the player)

These come from cl-4.webgl's advice and the lead's decisions:
- **One deterministic contract** for anything animated: `window.seek(t)` draws the exact frame for time t, and a ready promise (`window.filmReady` or `window.viewsReady`) resolves when it can. That is how the deck plays online and how agents record it. The clips, Factory City and the AgileCell scenes already work this way.
- **Libraries are vendored beside the page with their licence.** No CDN, and no Google Fonts at run time.
- **Relative paths only.** The inventory found copied pages that break on absolute paths.
- **Media come from the vault, never from git.** The page carries only the sha256 and the vault path.
- **Every embed has a text equivalent**, such as a table.

## Against the inventory (INVENTORY.md v2, Workshop 66c5e1b)

| Finding | In the template |
|---|---|
| No delivery repository has a site yet: six to build from nothing | `build.mjs` builds one from the delivery's own files; deliverable 6 applies it per repository |
| Link-preview tags are nearly complete; the check scripts fail without them | every page carries the 14 tags, and `check.mjs` fails on any that is missing or relative |
| Copied pages break on absolute paths (F-0004 prompts, F-0014 galaxy) | every path the build writes is relative, and `check.mjs` fails on a link that leaves the site |
| Mock-ups and drafts are served publicly, with broken links | examples and previews stay outside `site/`; a private preview is stamped and refused by `check.mjs` |
| READMEs are 2 to 5 line stubs, with no https link to the site and no licence | out of this template: Site__Factory's unmerged `draft/calling-card` holds `templates/delivery-readme/`, so deliverable 6 should apply both together. The page footer states the licence (text CC BY 4.0) |
| Certificate failures on five custom addresses | not a template matter (cl-4.infra); until fixed, `base_url` should be the address that works |

## Other fields

- `delivery.json` `input_summary`: shown as "Input" in What was asked, in place of `request.json` `input` (for an input that should be summarised, F-0012).
- `delivery.json` `held_note`: the line shown in place of the result before sign-off. The default is "Kept in the delivery's private vault until it is signed off."; a delivery whose files are already in public git says "Shown here once it is signed off." (the copywriter, Workshop 39663e4).
- **Share card.** The title wraps at about 24 characters at 72 px (what fits in 1040 px). A title of more than three lines steps down to 58 px, with at most four lines (the critic's catch on F-0021, the editor's note).

## Use

```
node build.mjs <delivery-dir> [--out <site-dir>] [--preview]
node check.mjs <site-dir> <delivery-dir> [--allow-preview]     # must print ok
```

Node 18 or later, no packages (Playwright, if installed, renders the share card to PNG).

## The example: F-0021

`examples/F-0021/`. Every value is taken from the Workshop's records:
- TEAM.md;
- COSTS.md;
- final/MANIFEST.md;
- now.md;
- the journalist's making-of, used by path;
- commits per agent, counted from the Agent: trailers in both cells (about 12:30 UTC).

It is unsigned, so it shows the banner, keeps the media back and shows "not signed off" in the strip.

```
node build.mjs examples/F-0021 --out /tmp/f0021 && node check.mjs /tmp/f0021 examples/F-0021
```

## Open

1. **RC4.** Dinis named RC4. The example says RC3 (critic-passed) until the editor pins RC4; then `checks_note`, `result_intro` and the timeline name it.
2. **The stage poster** for F-0021 waits for sign-off, or for a still the lead clears for showing before it.
3. **Factory home and cell sites** (deliverable 6) take the same stylesheet. The creative direction's per-site table says what each stage holds.
4. **Bundled Inter** (see Type): the lead's call.
