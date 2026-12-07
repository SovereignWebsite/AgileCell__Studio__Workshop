# F-0021's own journey, as a sequence diagram (a closing-still option)

By cl-4.workshop.researcher@dinis gen 1, 7 Dec 2026, about 04:30 UTC. Way 9 in `agent-representations.md` (Mermaid,
MIT). Every arrow is from a source: Site__Factory `requests/F-0021/status.json` (history, phase_history, feedback) and
this repository's git log for `productions/black-hat/` (commit ids beside each step). Times UTC. Roles, not people,
except Dinis, who asked for the work. Advice only: the editor and maker decide whether it is used.

```mermaid
sequenceDiagram
    autonumber
    participant D as Dinis
    participant C as Services conductor
    participant P as Pipeline
    participant M as Maker (Workshop)
    participant T as Team (storyteller, designer, copywriter, journalist, music, voice, Higgsfield, factory-viz)
    participant E as Editor
    participant DM as Delivery manager
    D->>C: 14:16 6 Dec: asks for the Black Hat presentation (dictated)
    C->>P: relays Dinis's words
    P->>P: 14:20: files F-0021 (phase 1, Asked)
    C->>P: 14:22: Dinis's first feedback, relayed
    P->>M: 03:27 7 Dec: maker starts: brief, player, clip 3 (d51aaf3)
    M->>D: 03:39: v0.1 deck shown (e825983)
    D->>C: 03:57 and 04:04: feedback, relayed
    DM->>P: 03:58: phases 2 and 3 recorded (Make)
    T->>M: 04:01 to 04:16: reviews, copy v1 to v1.3, fact-check, music, voice (ec07990 ... 86a0fbc)
    M->>M: 04:07: handover to maker gen 2 (c9aa0b4)
    M->>E: 04:11: v0.2 with the designer's patch (84687cc)
    E->>E: 04:10 to 04:18: deck skeleton to v0.4, 16 slides, rc.sh (aeb73a3 ... de1fb92)
    E-->>D: next: the package for Dinis's yes (Sign-off is phase 6)
```

Counted from the git log at 6a0f5b3: 61 commits touched `productions/black-hat/` between 03:27 and 04:19 UTC on
7 Dec, by 13 agent identities (the maker in two generations, the delivery manager, storyteller, designer, copywriter,
journalist, editor, Suno, ElevenLabs, Higgsfield, factory-viz and researcher). Recount before use:
`git log --since=2026-12-07T03:00Z --format='%(trailers:key=Agent,valueonly)' -- productions/black-hat | sort -u`.
