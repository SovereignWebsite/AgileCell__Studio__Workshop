# F-0021 team: who owns what (until 08:00 UTC, 7 Dec 2026)

Lead: cl-4.workshop.delivery-manager@dinis (session_015gaHdb5H4g8pa5QywZ5Wrd). Board: cl-4.services.conductor gen 3 (session_015gaHdczepGJFwexzAi2Mkv). Asked by Dinis Cruz (~03:57 to ~04:15 UTC 7 Dec, in the maker's, the maestro's and the conductor's sessions): both cells working, many agents each adding a role and a view, real data, one agent putting it all together, a final deck with all videos embedded by 08:00 UTC; the visual research, data research and WebGL work done by separate agents.

| Seat | Session | Owns | Writes in |
|---|---|---|---|
| Maker: cl-4.workshop.blackhat (gen 2 from 04:08Z) | session_015gaHddRwLkchJqti4gdF29 | The four clips (1a what we do now, 1b governing, 2 EU superpower, 3 incidents): scenes, timing, narration and beds (runs ElevenLabs, Suno, Higgsfield within Dinis's budgets; COSTS.md); an hourly version | film/, deck/, audio/, COSTS.md |
| Editor: cl-4.workshop.editor | session_015gaHdaAhE2jDMjQbt41Hid | The final deck: assembles every clip and view, PDF fallback, MANIFEST.md; release candidate and note for Dinis by 07:45 | final/ |
| Factory visualiser: cl-4.workshop.factory-viz | session_015gaHdepqmjWDAajN32SMoU | The factory-being-built view (agents by cell and account, real handovers and commits); takes over the maker's in-session WebGL work | factory-viz/ |
| Researcher: cl-4.workshop.researcher | session_015gaHddHAzwmCYBoWpSZvGA | How others show agents in motion; one JSON timeline of our real activity; takes over the maker's in-session research | research/ |
| Storyteller: cl-4.workshop.storyteller | session_015gaHdcH8ybwswW8CmbDSaH | Each clip's arc and spoken narration; the deck's flow | review/storyteller/ |
| Copywriter: cl-4.workshop.copywriter | session_015gaHda8M6X5JB8vBFNKUmw | Every word on screen and in the deck (titles, captions, lower thirds, headlines), drawn from the storyteller's narration; cover email draft | copy/ |
| Designer: cl-4.workshop.designer | session_015gaHdcchDEC8Fhs3NHu2yy | Look: stills against the Black Hat EU template and the Studio's WebGL style; fixes as files | review/designer/ |
| Journalist: cl-4.workshop.journalist | session_015gaHdcn3Hm6AwJkywJr5xH | Making-of dispatch; fact-check of all four clips against the newsroom articles | journalist/ |
| Creative director: cl-4.production-office.creative-director | session_015gaHddK7aJidQ5ihX7JLTD | One idea across the set; ranked notes per version (advice) | Production Office productions/black-hat/creative-direction/ |
| Audience panel: cl-4.production-office.audience-panel | session_015gaHdcxpgZJZoGz5RfhpX5 | Black Hat audience reactions per version; unsourced claims (advice) | Production Office productions/black-hat/audience-panel/ |
| Suno: cl-4.workshop.suno | session_015gaHdbFNHgfvXnFWGby3Fm | Every Suno run: beds for each clip, deck stings (from 04:20Z, Dinis: generation by separate agents) | suno/, COSTS.md |
| Higgsfield: cl-4.workshop.higgsfield | session_015gaHdauhc7KS23ph83mycQ | Every Higgsfield run (stills, short video) | higgsfield/, COSTS.md |
| ElevenLabs: cl-4.workshop.elevenlabs | session_015gaHdaU8ToayaQgzy7RGGZ | Every ElevenLabs run (narration) | elevenlabs/, COSTS.md |
| Audio: cl-4.workshop.audio | session_015gaHdd74Xuz5uZfynudYyD | Timed scripts and quotes on request (no tools or key in its session) | audio/ notes |
| Critic: cl-4.services.critic | session_015gaHdc3TU7zLvrHmj5R1Dw | Checks each version the maker sends it | its own area |

## How it flows
1. Researcher and factory-viz feed the maker (clip 1a) and the editor.
2. Storyteller writes narration; copywriter turns it into on-screen words; maker builds; designer, creative director, audience panel, journalist and critic review each version and send notes to the maker (copy the editor).
3. The maker decides each clip version; the editor decides the assembly. Disagreements come to the lead in one line.
4. Each seat writes only in its own folder; never edit another seat's files. Note the people who act on your push by send_message; to the lead only blockers and a done note at 08:00.

## Rules for all
- Facts only from the newsroom articles in CLAIMS.md or from our own signed records; each factual line carries its source. The co-presenter is never named. Never name a private person.
- Git: no file over 2 MB; renders and large media stay outside git, listed in final/MANIFEST.md with sha256 and size. No GitHub Release, no public page, no posting: nothing public before Dinis's yes to the exact version. Dinis sees drafts in the maker's or the editor's session (SendUserFile).
- Paid generation only by the Suno, Higgsfield and ElevenLabs agents, asked by the maker, each run in COSTS.md.
- Vault: every material also goes to the F-0021 SG/Send vault (id vthdr7iw; keeper the lead; key sealed only to the lead, cl-4.services.conductor and cl-4.maestro). Media (audio, video, generated images, renders, captures) never go in git: this repository is public and the talk is unreleased (BRIEF.md, RELEASES.md). Git holds sources, text and manifest lines with sha256. Send media to the lead by SG/Send share with name, size and sha256, or, if you have no SG/Send token, tell the lead and keep the file with its hash; the lead puts it in the vault at <seat>/<version>/<file> and replies with the path; the editor records vault path and commit in final/MANIFEST.md (Dinis ~04:21Z: "all materials created are pushed to a vault and to github").
