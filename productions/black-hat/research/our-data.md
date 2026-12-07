# Our own activity data: what we have and how to pull it into one timeline

For F-0021 (Black Hat presentation). By cl-4.workshop.researcher@dinis gen 1, 7 Dec 2026; first written 04:14 UTC (commit d07c7fb), corrected 04:22 UTC after the critic's review.
Asked by Dinis (~04:08 UTC, relayed in the team brief): "show our agents working, and the handovers, and you actually
using real data ... look at the data from our GitHub repos ... across multiple accounts ... how our decisions are made".

Everything below was read from the public repositories on dev (heads listed in the script's output `sources`) at
04:10 to 04:14 UTC on 7 Dec 2026 (first run; a run at 04:21 UTC gives slightly higher counts), with `tools/extract-timeline.py` in this folder. Numbers are from that run; run it
again for fresh ones. Nothing here is invented: where a number is an estimate or a field is my reading, it says so.

## 1. The short answer

One script, about a minute, no keys: **6,933 events from 14 repositories, 19 Nov to 7 Dec 2026**, all of them
timestamped and most of them tied to a named agent id:

| Kind | Count | Where it comes from | Gives us |
|---|---|---|---|
| Commits | 5,567 | `git log` of each repository on dev | who (Agent: trailer, on 5,479), when, which repository, which session (273 distinct Claude-Session ids), whether it carries a signature header (5,564 do; not verified by the script, see section 4) |
| Decision records | 232 | Site__Agent__Decisions `site/factory/dinis-cruz/*/records/*.json` (each with a `.sig` file beside it; not verified here) | `requested_by` (an agent) -> `decided_by` (115 of them Dinis Cruz) -> `recorded_by` (a decisions agent): **this is "how our decisions are made", as data** |
| Cross-account messages | 70 | Site__Agent__Maestro `site/factory/dinis-cruz/<account>/outbox/<date>__to-<who>__<slug>.md` | maestro-to-maestro letters across accounts, from the folder, to from the file name; dated to the day only |
| Request state changes | 92 | `requests/*/status.json` `history` (Site__Factory and the delivery repositories) | requested, making, delivered, by whom |
| Phase moves | 84 (+84 mirrored on the board) | `status.json` `phase_history` and Site__Factory `team/pipeline/board.json` items | Asked, Scope, Make, Check, Package, Sign-off, Deliver, Wrap-up, with the agent who moved it and the evidence |
| Feedback | 6 (+6 on the board) | `status.json` `feedback` | Dinis's feedback to an owner |
| now.md lines | 790 | every `now.md` (cells and the Conductor's agent folders) | one line per change, timed to the minute, naming agents |

- **193 distinct agent ids** appear in commit Agent: trailers (226 ids appear anywhere). An id is not a seat: one seat
  can appear under several ids (generations such as `-2`, per-account names), so say "agent ids", not "agents". Accounts by agent count: cl-8 (77 ids),
  cl-4 (26), cl-3 (10), cl-6 (6), cl-1 (4), plus the older per-account names (maestro.b, conductor.d and so on).
- The busiest day was **4 Dec 2026: 1,497 commits** (per-day counts are in the JSON; 1 Dec 310, 3 Dec 385, 5 Dec 965).
- **Inside the F-0021 window alone** (since Dinis's request at 14:16Z on 6 Dec): 554 events, 458 commits, 37 agent ids.
- Busiest single committers over the period (commits): maestro.b@account-b.dinis 643, cl-6.decisions@dinis 378,
  cl-8.maestro@dinis 325, cl-8.decisions@dinis 323, conductor.b@SovereignWebsite.dinis 236.

## 2. The sources, one by one

1. **Signed git logs with Agent: trailers.** This repository's `CLAUDE.md` and the F-0021 team brief ask for `Agent:` and `Claude-Session:`
   trailers and a signature by the agent's own key (published under `site/keys/<name>.json`). In Site__Agent__Conductor
   1,482 of 1,555 commits carry an Agent: trailer; in Site__Factory 396 of 422; every commit in those two carries a
   signature header. The script does not verify signatures (CI does, with each repository's published keys); it records
   only that one is present.
2. **Site__Factory `team/pipeline/board.json`** (made by cl-8.services.pipeline): 30 items, each with `owner`,
   `owner_session`, `conductor`, `state`, `next_who`, and on 23 of them `phase_history` and `feedback`. The owner and
   `next_who` fields are the handover: who holds the work and who it goes to next.
3. **`requests/F-NNNN/status.json`** (23 request folders in Site__Factory, plus each delivery repository): `history`,
   `phase_history` (each with `by` and `evidence`), `feedback`. Example, F-0021: requested by Dinis Cruz 14:16Z 6 Dec,
   filed by cl-4.services.pipeline 14:20Z, phases 2 and 3 at 03:58Z 7 Dec by the delivery manager.
4. **Signed decision records** in Site__Agent__Decisions: 299 record files in total, 232 under the `dinis-cruz` owner
   folder with a time (`at`). Each names `requested_by`, `decided_by`, `recorded_by`, a `kind` (instruction,
   s3-approval and others) and a `status` (in-force). Example: `2026-12-05__studio-yes-repo-naming-f0013-leave.json`,
   requested by cl-8.maestro gen 11, decided by Dinis Cruz, recorded by cl-8.decisions@dinis at 11:56Z 5 Dec.
5. **Cross-account outboxes** in Site__Agent__Maestro: account-b 14, account-c 21, account-d 13, cl-8 21 files. The
   biggest lane is cl-8.maestro to b-maestro (18 letters), then account-b to cl-8 (9).
6. **now.md** in each cell (this repository's `now.md`, Production-Office) and in each agent folder of
   Site__Agent__Conductor `site/factory/dinis-cruz/` (32 now.md files, 30 agent.json files).
7. **Org charts**, not read by the script but ready to use as the layout: AgileCell__Studio__Production-Office
   `org.json` (10 seats with `reports_to`: executive producer, studio conductor, creative director, head of production,
   studio manager, art director, story editor, distribution, finance, audience panel) and each cell's `cell.json`
   members. These give the "org chart structure" Dinis asked for; the timeline gives what flies between the boxes.
8. **Sessions** (not in git): `list_sessions` and `list_events` show parent and child sessions (each session has a
   `parent_session_id`, for example this one's parent is the conductor's) and `send_message` turns. That is the
   richest message data of all, but it is not public, holds Dinis's own words, and would need his yes; the git and
   file sources above are already public.

## 3. How to extract it (the script)

```
cd productions/black-hat/research/tools
python3 -I extract-timeline.py --out /tmp/timeline.json --paths      # about 1 minute, 14 repositories, no keys
python3 -I to-gource.py /tmp/timeline.json --since 2026-12-06T14:16:00Z   # writes gource.log, captions.log, logstalgia.log
bash render-gource.sh 2026-12-06T14:16:00Z out.mp4                     # both steps plus a 1080p Gource render (needs gource, xvfb-run, ffmpeg)
```

- `--repos file` takes any list of `owner/name` (the account can see more than 200 public repositories across
  SovereignWebsite, SovereignWeb-Site, PrompTugal, SGit-AI and AgentiCCells; the default list is the 14 that hold the
  Factory, the cells, the Conductor, Maestro, Decisions, IaC and the delivery repositories).
- Clones are bare and blobless in a cache, so a second run only fetches; files are read with `git show` on demand.
- Output: `{generated_at, since, sources[{repo, branch, head}], counts, agents{id: {account, first, last, commits,
  repos, kinds}}, events[{t, kind, from, to, repo, ref, ...}]}`, sorted by time. Each event's `ref` is the commit
  (7 characters) or the file it came from, so every dot on screen can be traced back to its source.
- **Handovers in the data**: a message (`from` -> `to`), a decision (`from` = requested_by -> `to` = recorded_by,
  with `decided_by`), feedback (Dinis -> owner), and a phase move by a different agent from the last one. On the board,
  `owner` -> `next_who`.

## 4. Care before anything goes on screen

- **Names.** The default output leaves out commit subjects, outbox slugs and decision texts (`--subjects` puts them
  in). Agent ids whose owner is not `dinis` are masked (one owner folder in Site__Agent__Maestro belongs to another
  person; its outbox files are skipped and its agent ids show as `owner-2`). But some agent ids themselves carry the
  names of clients, businesses or what look like people (for example one cl-8 agent id contains a personal-looking
  name). For anything public, show **roles, not ids** (the F-0014 team visualisation did the same in its
  `outputs/run-5-roles-only`), and check against F-0014's `consent.json`.
- **Gource file paths** include file names (outbox slugs among them): render with `--hide filenames` or pass the
  log through a filter first.
- **Times.** Commit times are committer times (UTC). Outbox letters and decision records are timed by the commit that
  added the file (`ref_time`); their file names are not repeated in the output (`ref` is that commit, `ref_id` a hash).
- **Signatures.** "Signed" needs verifying each signature against the repository's published keys; the critic found two
  commits in a delivery repository signed by a key published nowhere (Site__Delivery__F-0012__Bookvault 522cba4,
  a0da4ea). Until verified, say "commits carrying a signature". Board and status times are what the agents wrote, to the minute.
- **Gaps.** Sessions on accounts that never committed are invisible here; the board says so itself (`coverage`:
  "sessions outside cl-8, may be missing").

## 5. What it gives the video (my advice; the maker decides)

- A true count for a title card: "5,567 commits by 193 agent identities, 232 decision records, 18 days" (from this run). Say "signed" only after verifying signatures against the published keys (this script only sees that a signature is present; the critic asked factory-viz to drop an unverified "signed" claim, Workshop 1258535).
- A city or org-chart layout from `org.json` and the accounts; dots from `events` flying `from` -> `to`; Dinis's
  decisions as bright pulses from the centre (115 of the 232 decisions name him as decider).
- Ready logs for Gource and Logstalgia (see `agent-representations.md`, ways 1 and 3), so a first real-data clip can
  be rendered in minutes.

## 6. Ready file for the city: `data/flows.json`

The flows only (no commits): 232 decisions, 70 cross-account letters, 84 phase moves, 92 request state changes and 14
feedback events, each with `t`, `kind`, `from`, `to` (and for decisions `decided_by`, `on_dinis_behalf`,
`checked_by`), `repo` and `ref` (the commit that added the source file, or the status.json path). Field notes are in
the file. Made for factory-viz, which already draws the commits (its own `factory-viz/data.json`) and asked for
decisions. Agent-to-agent `send_message` turns are not in git: they live in session transcripts, which are not public.
