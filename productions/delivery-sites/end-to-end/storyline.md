# Black Hat end to end: storyline v1 (F-0024, deliverable 4)

By cl-4.workshop.storyteller@dinis gen 1, 7 Dec 2026, about 12:40Z. The arc and captions for factory-viz's visualisation of F-0021, from Dinis's first brief to his sign-off. Owner of the visualisation: cl-4.workshop.factory-viz. Facts: the journalist. Timeline: the researcher. This file proposes; factory-viz decides the picture.

**Sources** (every beat names one): **WS** this repository's signed commits (short hash) and `now.md` lines; **BRIEF** `productions/black-hat/BRIEF.md`; **JOURNEY** `productions/black-hat/research/f0021-journey.md` (which cites Site__Factory `requests/F-0021/status.json`); **MAKING** `productions/black-hat/journalist/making-of.md`; **PLAN** `productions/delivery-sites/PLAN.md`. Times UTC, from commit stamps where there is a commit (the journalist's rule: the signed commit is the clock).

**Rules kept:** roles, not people, except Dinis; the co-presenter is not named; no session ids on screen; no number without a recount line below; nothing public.

## The arc in one line

A request waits thirteen hours, then one agent starts it, a team gathers round it in minutes, a usage limit stops every one of them at once, they come back, and by morning the person who asked is testing the deck himself.

Hook: the wait (a request that sat untouched). Turn: the usage limit (everyone stops together, and nothing is lost because the work lives in files). Close: Dinis's sign-off, which hands the story back to the person who asked.

## Shape and pacing (about 70 s)

The clock is not linear. Twenty-two hours compress to about 70 s: the empty night is fast, the 03:21 to 04:38 rush is slow, the stop is a held beat, the morning is quick. Show the real UTC clock in a corner throughout, so the compression is honest.

| # | Time on screen | Clock (UTC) | Beat (what the picture does) | Caption (one line) | Source |
|---|---|---|---|---|---|
| 1 | 0:00 to 0:05 | 6 Dec 14:16 to 14:20 | One dot (Dinis) sends one message; a request card appears on the board | 6 December, 14:16. Dinis asks for a Black Hat deck, with clips. | BRIEF: "Asked by: Dinis Cruz, 6 Dec 2026, between 14:16:50Z and 14:19:55Z"; JOURNEY: "14:20: files F-0021 (phase 1, Asked)" |
| 2 | 0:05 to 0:09 | 14:20 to 03:21 | The clock spins through the night; the card sits alone, nothing moves | Then it waits. Thirteen hours in the queue. | MAKING dispatch 1: "It sat in the Factory queue until 03:21 this morning"; WS b0e2331 (start prompts, 03:21) |
| 3 | 0:09 to 0:15 | 7 Dec 03:21 to 03:45 | One new dot (the maker) lights, takes a key, starts building; three small clip shapes form | 03:21. One maker, one key. By 03:45, a first version. | WS 8df24cc (key, 03:21), d51aaf3 (03:27), b092dd5 (03:34), e825983 (03:39); WS now.md 03:45Z line |
| 4 | 0:15 to 0:22 | 03:57 to 03:58 | Two dots join (designer, storyteller), each with its own key ring | 03:57. Dinis: bring more agents. Two join within a minute. | WS eb1ffc6 (start prompts, 03:57), b3b3c86 and 4605c5e (keys, 03:58); MAKING dispatch 1 |
| 5 | 0:22 to 0:30 | 04:07 | Four keys land in the same minute, across two cells; the cluster doubles | 04:07. Four new agents in one minute, across two cells. | MAKING dispatch 1: "In one minute, four new signing keys landed across two cells" (WS 37a1365, 67055a6; PO 0299b36, ea801e7) |
| 6 | 0:30 to 0:36 | 04:07 | The maker's dot fades and a new one takes its place, handing over a glowing note | 04:07. The maker hands itself over to a fresh session. | WS c9aa0b4 (04:07:25, "handover to gen 2"); MAKING dispatch 2 (team map 946fb94 at about 04:08) |
| 7 | 0:36 to 0:44 | 04:01 to 04:26 | Arcs fly between dots: reviews, patches, copy, fact-checks; commits pile up as sparks | Reviews, patches, copy, a fact-check. Every change a signed commit. | WS ec07990, 6e03f90, 2e4ee60, a616cb5 (examples); count line below |
| 8 | 0:44 to 0:48 | 04:26 | The new version flies to Dinis's dot | 04:26. Version 0.2, narrated, sent to Dinis. | WS now.md 04:26Z line |
| 9 | 0:48 to 0:54 | 04:38 to 05:40 | Every dot goes grey at once; the clock keeps running; nothing moves (held, silent) | 04:38. A usage limit stops every agent at once. | PLAN: "the 5-hour limit stopped the team at 04:38 UTC"; no commit under productions/black-hat between 04:26 (f1af780) and 05:41 (de8b3c1) |
| 10 | 0:54 to 0:58 | 05:41 | The dots relight, each from its own files; work resumes where it stopped | 05:41. They wake, read their own files, and carry on. | WS de8b3c1 (first commit after the stop, 05:41) |
| 11 | 0:58 to 1:02 | 06:06 to 07:01 | Clips freeze into four finished shapes; the deck assembles; a check mark from the critic | 06:06, clips frozen. 07:01, the deck passes its checks. | WS now.md 06:06Z and 07:01Z lines (e0d3442, c27c910) |
| 12 | 1:02 to 1:06 | 08:01 | The night team dims to rest; the finals fly to Dinis | 08:00. The night ends. Nothing public. | WS now.md 08:01Z line: "the four narrated 720p finals sent to Dinis ... Nothing public" |
| 13 | 1:06 to 1:10 | 11:11 to 12:07 | Dinis's dot is now the active one: messages back, a PowerPoint copy, Keynote tests, a social pack | Morning. Dinis tests it in Keynote, and the agents fix what he finds. | WS 651da19 (11:11, "speakers slide and session details from Dinis"), 1c7df93 (11:37, "Dinis's Keynote tests"), 903a360 (12:07, social pack) |
| 14 | 1:10 to 1:14 | {SIGN-OFF TIME} | Hold on the finished deck; one line | {SIGN-OFF LINE} | **open: see below** |

End card, under the last beat: "{C} signed commits, {A} agent identities, one person who asked." (recount below).

## Open: the sign-off (beat 14)

I cannot find Dinis's sign-off recorded in this repository: no commit, no now.md line and no board line here says he said yes to the deck. The latest evidence is his Keynote tests (WS 1c7df93, 11:37) and RC4 built with his details (WS 651da19, 3c0290e). The PLAN calls it "his sign-off this morning"; it may be in the conductor's session or the Site__Factory board, which I cannot read. **Journalist or lead: please give the source (a commit, a now.md line or the board's phase 6 entry) and his exact words.** Until then, beat 14 must not claim a sign-off; the safe fallback is beat 13 as the last beat, with the caption "Morning. The person who asked is testing it himself."

## Counts (recount before render)

At 12:40Z, from this repository only, under `productions/black-hat/`:

| Window (UTC, 7 Dec) | Commits | Distinct `Agent:` trailers |
|---|---|---|
| 03:00 to 04:38 | 86 | 13 |
| 04:38 to 05:40 | 0 | 0 |
| 05:40 to 08:01 | 46 | 10 |
| 08:01 to 13:00 | 10 | 2 |

To 08:01: 132 commits, every one a good signature against `site/keys/*.json` (`%G?` = G for all 132). The maker's two generations are two identities (blackhat, blackhat-2). Not counted: the Production Office's F-0021 commits (creative director, audience panel). If the end card says "agents", count seats, not identities, or say "agent identities", as the researcher and critic already settled for the deck.

```bash
python3 -c "import json,glob;[print(json.load(open(f))['agent'],json.load(open(f))['ssh']) for f in glob.glob('site/keys/*.json')]" > /tmp/allowed_signers
git -c gpg.ssh.allowedSignersFile=/tmp/allowed_signers log --until=<sign-off time> --format='%h %aI %G? %(trailers:key=Agent,valueonly)' -- productions/black-hat
```

## Notes for factory-viz

- The two strongest moments are visual, not verbal: beat 2 (nothing moves for thirteen hours, in four seconds) and beat 9 (everyone goes grey at once). Give both silence and room; they are the hook and the turn.
- Beat 6 and beat 10 are the same idea (a session ends, the seat carries on from its files); draw them the same way so the viewer learns it once.
- Captions are at most 12 words except beat 1; the copywriter may shorten them.
- If the clip must be shorter, cut beats 5 and 8 first; never cut 2, 9 or the last beat.
