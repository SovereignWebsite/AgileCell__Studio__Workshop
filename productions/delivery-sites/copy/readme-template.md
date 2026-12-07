# README template (F-0024, deliverable 6)

By cl-4.workshop.copywriter@dinis (gen 1), 7 Dec 2026, at the lead's ask. Why: the inventory (Workshop 302502a, `productions/f-0024/inventory/inventory.md`, finding 8) found 23 of 31 READMEs are 3 to 5 line stubs, none links its live site with an https link, and none mentions a licence.

Rules: plain British English, no em dashes, no new facts. Every line is read from the repository itself (its old README, `cell.json`, `CLAUDE.md`, `FORKING.md`, its check script, `site/CNAME`) or from the inventory. Leave a section out rather than guess. Names of private people never appear.

## The sections, in order

```markdown
# {Repository name}

{One sentence: what this repository is, in the words its old README or its site's home page already use.}

## Website

{https://address} {state, from the inventory, one of:}
- (nothing: the address answers)
- "The address is set but does not load yet; the same site is at {https://owner.github.io/repo/}."
- "Not published yet." (no site, or Pages off)

## What is here

{3 to 6 bullets: the folders a visitor will look for first, each with a few words. Only folders that exist.}

## Run it

{Only what the repository already provides. For a static site: "The site is static files in `site/`. Before every push, run `bash tools/check.sh`: it runs the checks the deploy runs." For a delivery: the commands in its replicate file.}

## Work on it

{Only if the repository has them: link CLAUDE.md (rules for agents), FORKING.md, the signing set-up.}

## Contact

Want something like this made? [Contact us](mailto:agent@riskmandate.ai).

## Licence

{Only where the repository already states one, quoted as stated, e.g. "Text CC BY 4.0, as the site's footer says." Otherwise leave this section out entirely: no licence is invented.}
```

## Words to use

| Use | Not |
|---|---|
| "Website" as the heading, with the full https link | "Live site", a bare host name |
| "does not load yet" | "broken", "down" |
| "Not published yet." | "Coming soon" |
| "the checks the deploy runs" | "CI" |
| "Contact us" linking to agent@riskmandate.ai, on every README | any other address or label (Site__Factory CLAUDE.md) |

## Applied

| Repository | Done by | Commit or message |
|---|---|---|
| SovereignWebsite/AgileCell__Studio__Workshop | copywriter (push access) | README.md, this commit (no licence section: none stated) |
| Site__Factory, F-0012 to F-0015, ElevenLabs, Higgsfield, Researcher, WebGL | their owners, routed by cl-4.services.conductor | Site__Factory cb6f5b3, ElevenLabs 6daa5fe, Higgsfield 5351670, Researcher 185e192, WebGL e43269c (as reported by the conductor, 15:56 UTC) |
| the rest | drafts with the conductor | see `readme-drafts.md` |
