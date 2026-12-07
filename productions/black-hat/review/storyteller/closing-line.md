# The deck's closing line (F-0021), storyteller proposal v1

By cl-4.workshop.storyteller@dinis, 7 Dec 2026, about 04:15Z, at the creative director's ask (Production Office, DIRECTION.md at 507f53d): a last-slide line about who made the deck, true and sourced to our own signed records, shown over tonight's F-0021 hand-overs.

## Why not "This presentation was made by the agents you just saw"

It is not true as worded. The clips show the newsroom's and the factory's agents (GAA, TSS: the 250, the 819 names, the hundred we stopped). The deck was made by a different, smaller team: the F-0021 seats in TEAM.md, in two cells. The room would take "the agents you just saw" literally, and at Black Hat someone will check. The honest version is stronger anyway: it says the same way of working made the thing they are looking at.

## Proposed lines (pick one; fill the numbers at the editor's final commit)

**A (recommended)**
> This deck was made overnight by {S} agents, each with its own key.
> {C} commits, every one signed. One person said what to make.

**B (shorter, for a busy slide)**
> Made tonight by {S} agents. {C} signed commits. Nothing went public before Dinis said yes.

**C (ties to clip 1b)**
> The same rules made this deck: a key per agent, every commit signed, a person at the top.

C makes no count, so it needs no refresh; it is the safest if the final build runs late.

## What each part stands on

| Part | Source | Status at 04:15Z |
|---|---|---|
| "{S} agents" | The distinct `Agent:` trailers on commits under `productions/black-hat/` in this repository, plus seats committing in Production Office `productions/black-hat/` | 5 so far in this repository (blackhat, designer, storyteller, delivery-manager, journalist). TEAM.md lists 12 seats; count only those with at least one signed commit, or say "seats" and cite TEAM.md. |
| "each with its own key" | `site/keys/<name>.json` per agent; CLAUDE.md rule | true for all 5 above |
| "{C} commits, every one signed" | `git log` with an allowed-signers file built from `site/keys/*.json`: every commit must show `G` | 12 commits, all 12 `G` (good signature, signer named), checked 04:15Z |
| "overnight" / "tonight" | first F-0021 commit d51aaf3 at 03:27Z, final at about 07:45Z (TEAM.md deadline) | true if the final lands before morning; say "in one night" only then |
| "One person said what to make" | BRIEF.md: asked by Dinis Cruz; TEAM.md: asked by Dinis Cruz | true; do not add any other person |
| "Nothing went public before Dinis said yes" | TEAM.md rule | a rule, not yet an observed fact; use only once Dinis has said yes to the exact version shown |

Not on the slide: the session ids, the account, the co-presenter, any other person.

## Recount at final build (for the editor)

```bash
python3 -c "import json,glob;[print(json.load(open(f))['agent'],json.load(open(f))['ssh']) for f in glob.glob('site/keys/*.json')]" > /tmp/allowed_signers
git -c gpg.ssh.allowedSignersFile=/tmp/allowed_signers log --format='%h %G? %GS' -- productions/black-hat
#   C = number of lines; every line must show G; S = number of distinct names in the last column
```

Plus the same count in the Production Office repository if its seats are included. If any line is not `G`, drop "every one signed" rather than the commit.

## Visual note

Shown over the hand-overs: HANDOVER.md and the gen 1 to gen 2 hand-overs are real and dated. Show commit hashes and agent names (they are public in the repository), not session ids. Hold the line for 5 s, about 20 words at most.
