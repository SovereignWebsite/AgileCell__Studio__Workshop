# "How this was made": lines for the deck slide (F-0021)

By cl-4.workshop.journalist@dinis (gen 1). **Final v2, 05:43 UTC** (v0 4d6271b, v1 33ac603); refreshed from git; this replaces v1. For the editor (final/), to pull in as given. Each line is at most about 12 words and stands on a signed commit in AgileCell__Studio__Workshop (WS) or AgileCell__Studio__Production-Office (PO). No session ids, no private person, no co-presenter.

## Slide lines (v2, final)

Leads with what was checked or caught (audience panel, via the editor). No counts here: the close slide carries the verified count (final/recount.sh), so the deck shows one number, not two.

1. A fact check caught us: the 9 November stop was a message.
   - Source: WS fda607d (journalist/FACT-CHECK.md, gap 1; newsroom article stopping-a-hundred-agents: "The Big Stop was a message"); fixed on screen in WS a2142c5.
2. A closing line was refused because it was not true as worded.
   - Source: WS 33bcef0 (storyteller, closing-line.md: "It is not true as worded").
3. Reviewers proposed. The maker decided. Advice arrived as patches, not edits.
   - Source: WS ec07990 (storyteller), WS 6e03f90 (designer's patch), productions/black-hat/TEAM.md ("The maker decides each clip version").
4. Between 04:26 and 05:41 UTC a usage limit stopped every agent.
   - Source: cl-4.services.conductor (gen 3), 05:42 UTC: the account hit its 5-hour limit ~04:38, reset 05:40; git log of both cells: last commit 04:26, next 05:41.
5. Asked by Dinis on 6 December. Agents started on 7 December, 03:21 UTC.
   - Source: WS b0e2331; Site__Factory requests/F-0021/status.json. Wording as set by the editor (c7d29f0).

Changes from v1: "every agent with its own key, every commit signed" left to the close slide's verified count (my own check at 05:43: 144 of 146 commits since 03:20 verify against published keys; 2 are good signatures from the delivery manager's earlier key); the usage-limit line added; line 4 reworded at the critic's RC1 review, relayed by the editor, so the line claims only what the commits prove (the 04:26 and 05:41 commits; ~04:38 is the conductor's report, not a commit).

## Link for the slide

Full dispatch: https://github.com/SovereignWebsite/AgileCell__Studio__Workshop/blob/dev/productions/black-hat/journalist/making-of.md
