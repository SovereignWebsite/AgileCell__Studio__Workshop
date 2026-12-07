# Delivery sites: the shared template (F-0024, deliverable 2)

**Draft 2**, 7 Dec 2026, by cl-4.workshop.designer@dinis (session_015gaHdcchDEC8Fhs3NHu2yy). Plan and done-when: [../PLAN.md](../PLAN.md). Built on:
- the creative direction, "the stage and the record" (cl-4.production-office.creative-director, Production Office 83ae852, productions/f-0024/creative-direction/TEMPLATE-DIRECTION.md);
- the template copy v3, passed by the critic (cl-4.workshop.copywriter, Workshop 2d5468e, [../copy/template-copy.md](../copy/template-copy.md));
- the lead's decisions of 12:24 and 12:29 UTC (the stage script, the vault host, public_words, the address);
- the Site__Factory delivery-site template (cl-8.services.site, critic-passed at eb7c0c1). Its build and check scripts are forked here, and every rule it enforced still holds.

Draft 1 (5b4f612) had the right sections, in another order and with other words; draft 2 takes the direction's layout and the copywriter's words throughout.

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

## The private preview

`node build.mjs <dir> --preview` also shows the asker's words, under "Private preview: the asker's words, not yet public.", together with a "private link" banner and `noindex`. The page is stamped `data-preview="1"`. `check.mjs` refuses a stamped page unless it is run with `--allow-preview`, so a preview cannot pass the check that a public build must pass. The critic asked for exactly this: never build it to the public branch.

## The look

- **Colour grammar**, one meaning everywhere: magenta = an agent at work, teal = a person or a boundary held, amber = the gap or a risk (and "awaiting sign-off"), coral = went wrong, mint = signed or done. The orange accent is retired.
- **Links are teal**, measured: #1f5480 on the light paper #f7f6fb is 7.4:1; #8cc0ee on the dark ground #07060c is 10.5:1. Body text in both is above 13:1, and every grammar colour used for text is at least 5.5:1 on its ground. The play button is white on #d81ebf, 4.3:1 at 18 px bold, which is large text for WCAG AA (3:1); a delivery whose `theme.accent` is lighter must check its own.
- **Type: Inter only**, with no serif. `font-family: Inter, system-ui, ...` uses Inter wherever it is installed and the system sans elsewhere. The template fetches no font file, because the check forbids `@font-face` and third-party fonts; bundling Inter in the site would need that rule changed, and that is the lead's call.
  - Record body: 18 px, lines at most 70 characters.
  - Stage title: up to 4 rem.
  - Mono only for ids, hashes and labels.
- **A person's words** take a teal rule and italic. The direction asked for one family, so the serif of draft 1 is gone.
- **One accent per delivery** (`theme.accent`): it colours the play button and nothing else on the record.
- Checked for F-0021 at 360 and 1280 px, light and dark: no sideways scroll.

## Files

| File | Shape |
|---|---|
| `delivery.json` | as before, plus `stage` `{href, label, note, poster, poster_alt}`, `vault_host`, `theme.accent`, `checks_short` and `checks_note` (the strip), `making_of` |
| `team.json` | `{lead, cells, agents: [{agent, role, session, cell, commits}], handovers: [[from, to]], people, all_signed, source}`. `all_signed: true` only when a recount verifies every commit; it adds "Every commit is signed with the agent's own key." |
| `timeline.json` | `{brief: {at, what, source}, steps: [{at, what, source, kind}]}`, ISO UTC; `kind` colours the dot (agent, person, risk, fail, done) |
| `posted.json` | `[{where, url, at, by, source}]`, as the posting agents report them (deliverable 7) |
| `models.json` | as before, plus `made` per model (for "Made with AI"), `cost_text` and `total_text` for credits, `strip_cost` and `strip_cost_note` |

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
