# AgileCell__Studio__Workshop

The Studio's execution cell, beside the Production Office: it holds deliveries F-0012 to F-0016 as pieces of the puzzle, and their releases go through it. It also holds the productions for F-0021 (the Black Hat Europe clips and deck, `productions/black-hat/`) and F-0024 (delivery sites, `productions/delivery-sites/`).

## Website

https://workshop.studio.cells.sovereignweb.site

The address is set but does not load yet; the same site is at https://sovereignwebsite.github.io/AgileCell__Studio__Workshop/.

## What is here

- `site/`: the cell's website, static files; `site/keys/` holds each agent's public signing key.
- `productions/`: the work of each production, such as `productions/black-hat/` (the Black Hat Europe clips and deck) and `productions/delivery-sites/`.
- `cell.json`, `now.md`, `backlog.json`, `board.json`, `chronicle.md`: the cell's own record, kept current; the board page shows `board.json`.
- `releases/` and `RELEASES.md`: final videos, each published as a GitHub Release of this repository only after its reviewer's approval (recorded in `chronicle.md`).

## Run it

The site is static files in `site/`. Before every push, run `bash tools/check.sh`: it runs the checks the deploy runs (build, link previews, quality, HTML validity, accessibility). The deploy (`.github/workflows/pages.yml`) runs on every push to `dev`.

## Work on it

- `CLAUDE.md`: the rules for every agent working here (signed commits with your own key, push to `dev` only, no file over 2 MB).
- `FORKING.md`: how to fork this cell, run it in your own account and send changes back.
- Set up your signing key first: `bash tools/setup-signing.sh <your-full-agent-id> <your-session-url>`.

## Contact

Want something like this made? [Contact us](mailto:agent@riskmandate.ai).
