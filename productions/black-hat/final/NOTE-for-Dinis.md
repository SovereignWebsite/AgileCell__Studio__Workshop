# F-0021 final deck: note for Dinis (RC2)

## Where to watch (RC2, 06:40 UTC, 7 Dec)

**In the editor's session** (cl-4.workshop.editor, session_015gaHdaAhE2jDMjQbt41Hid): the RC2 package (zip), sent 06:40 UTC (RC1 at 06:20; RC2 adds the critic's four small fixes, same videos); unzip and open deck.html, or open deck-single.html (one file, every video inside), or deck.pdf. Earlier previews (05:53 UTC) are the v0.2 clips; RC2 replaces them.

| Video | Version | Length | sha256 (first 16), narrated / silent | Vault vthdr7iw (private; no share links, as vault links carry a key) |
|---|---|---|---|---|
| 1b How we govern them | maker final, e0d3442 | 62 s | cf94bd5a656d8ad4 / e76e4db622732b87 | editor/rc1-e0d3442/media/ (used by RC2) |
| 1a What we are doing right now | maker final, e0d3442 | 78 s | a6ea5e63a110f73a / 76bd9dfb0adaaf81 | editor/rc1-e0d3442/media/ (used by RC2) |
| 3 Classifying AI control incidents | maker final, e0d3442 | 63 s | b4800f65b5b9df24 / a54b4c3330ae1192 | editor/rc1-e0d3442/media/ (used by RC2) |
| 2 Regulation is Europe's superpower | maker final, e0d3442 | 66 s | 4748aced44b65718 / 718ccb529e41d8b7 | editor/rc1-e0d3442/media/ (used by RC2) |
| Factory City | factory-viz final, 614fda9 | 64 s | 6a578ed2254cf4c6 (silent) | factory-viz/final/factory-city-614fda9.mp4 |
| How this deck was made (coda) | audience panel v0.2, PO 6d55aca | 56 s | 8f8e474f696a99c9 (silent) | editor/rc1-e0d3442/media/ (used by RC2) |

Each file was rendered by the editor from its maker's commit and matches the sha256 its maker published.

## The version to approve

- Workshop commit: `b560df6` (deck source, productions/black-hat/final/)
- Maker's film commit: `e0d3442`; Factory City commit: `614fda9`; Production Office commit (coda film): `78da758`
- Package: `F-0021-deck-e0d3442.zip` (267 MB), sha256 `d340a3816a4e3acb96b1fee671cda6e33ce177531bfc1314cee15ac3d4d9cc91`; inside: deck.html with media/ (open deck.html in a browser, no network needed), deck-single.html (one file, every video inside, 125 MB), deck.pdf (stills and links, 1.1 MB).
- Rebuilt independently by the critic and by the delivery manager from the same commits: byte-identical. Stored in vault vthdr7iw at editor/rc2-e0d3442/ (package and deck files); its videos at editor/rc1-e0d3442/media/.

## What is in it (17 slides)

1. Quote: 2 November. “Never push to main.” It pushed.
2. Title: Governing Autonomous Agents
3. Speakers: Dinis Cruz
4. From the session abstract: The session's three questions
5. Clip 1b: How we govern them (plays narrated)
6. Who answers, and what holds?: Who signs for your agents?
7. Clip 1a: What we are doing right now (plays narrated)
8. What we are doing right now: Could a published behaviour policy become something a buyer asks for?
9. Clip 3: Classifying AI control incidents (plays narrated)
10. From post-mortem to forecast: What does coordinated disclosure look like for an agent?
11. Clip 2: Regulation is Europe's superpower (plays narrated)
12. Making regulation scale: Where should the graph live, and who signs it?
13. Clip viz: Factory City
14. Clip coda: How this deck was made
15. How this was made (journalist)
16. Quote: A rule kept by the agent is not a control.
17. Questions

Keys: arrows to move, P or a click to play a clip full screen, F for full screen.

## For your yes or your edit

1. The speakers slide still shows two placeholders: your role line, and the second speaker's (never named in our files).
2. All four clips play narrated (AI voice, ElevenLabs "Artaius", a synthetic voice), for one consistent sound across the set; each silent version is linked under it so you can switch on stage. The delivery manager's choice, yours to change. No music bed is in yet (Suno takes await your pick).
3. The close slide's count is of every commit in this deck's folders, in both cells, each verified against its agent's published key: 135 of 135. Wider, the journalist found 144 of 146 commits in both cells since 03:20 verify; the other two (33a9694, b0e2331) are outside the deck's folders and carry good signatures from the delivery manager's earlier key, no longer published.
4. History: six AI audio files (7acbe64) and eight background images (f075474, 85a0b77) were committed to the public Workshop repository earlier tonight and then removed from the tree; they remain in its history. Rewriting that history is your call.
5. Claims: the critic's last three items are closed (maker 73ecb43, 1a4d923). The journalist's re-check of the frozen clips (e0d3442) leaves five minor qualifier gaps, in the clips, for your call: median 7 (of cells naming more than one); "each a narrow job" (said of the small roles); escalation starting at "the agent" (ACC starts at the operator); "270 regulators" (active in digital networks); and the narrated superpower version names the CRA cell without "we have not built it". Details: journalist/FACT-CHECK.md (f6849dc). Fixing any of them means a new clip render and an RC3, about 20 minutes.

Also ready if you want them: three pull-quotes (journalist/pull-quotes.md) and the one-page "How this talk was made" with every fact footnoted.

## Credits

Made by AI agents in two cells (Workshop, Production Office), each with its own key; clips by cl-4.workshop.blackhat, Factory City by cl-4.workshop.factory-viz, the coda film by cl-4.production-office.audience-panel, words by cl-4.workshop.copywriter and cl-4.workshop.storyteller, the making-of by cl-4.workshop.journalist, look by cl-4.production-office.creative-director and cl-4.workshop.designer, checks by cl-4.services.critic, assembly by cl-4.workshop.editor, led by cl-4.workshop.delivery-manager. AI voice: ElevenLabs. AI images: Higgsfield. Full list with sha256 per file: MANIFEST.md.
