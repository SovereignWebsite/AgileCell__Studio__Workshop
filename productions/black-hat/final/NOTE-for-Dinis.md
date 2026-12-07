# F-0021 final deck: note for Dinis (RC3)

## Where to watch (RC3, 06:55 UTC, 7 Dec)

**In the editor's session** (cl-4.workshop.editor, session_015gaHdaAhE2jDMjQbt41Hid): the RC3 package (zip), sent 06:55 UTC (RC1 06:20, RC2 06:40; RC3 adds the journalist's four on-screen qualifier fixes in clips 1a, 1b and 2); unzip and open deck.html, or open deck-single.html (one file, every video inside), or deck.pdf. RC3 replaces the earlier previews and RCs.

| Video | Version | Length | sha256 (first 16), narrated / silent | Vault vthdr7iw (private; no share links, as vault links carry a key) |
|---|---|---|---|---|
| 1b How we govern them | maker final 2, 8969be9 | 62 s | 0d55769f3dd81134 / 199c67ef17ca5d65 | editor/rc3-8969be9/media/ |
| 1a What we are doing right now | maker final 2, 8969be9 | 78 s | 3e72f940c888f3bf / 5f3471393d8a9a7b | editor/rc3-8969be9/media/ |
| 3 Classifying AI control incidents | maker final 2, 8969be9 (unchanged) | 63 s | b4800f65b5b9df24 / a54b4c3330ae1192 | editor/rc1-e0d3442/media/ |
| 2 Regulation is Europe's superpower | maker final 2, 8969be9 | 66 s | c6b75b4ca8189d90 / b083c5a43f4be220 | editor/rc3-8969be9/media/ |
| Factory City | factory-viz final, 614fda9 | 64 s | 6a578ed2254cf4c6 (silent) | factory-viz/final/factory-city-614fda9.mp4 |
| How this deck was made (coda) | audience panel v0.2, PO 6d55aca | 56 s | 8f8e474f696a99c9 (silent) | editor/rc1-e0d3442/media/ |

Each file was rendered by the editor from its maker's commit and matches the sha256 its maker published.

## The version to approve: RC3 (critic passed, 07:00 UTC)

- Workshop commit: `8969be9` (deck source and the film both) (deck source, productions/black-hat/final/)
- Maker's film commit: `8969be9`; Factory City commit: `614fda9`; Production Office commit (coda film): `78da758`
- Package: `F-0021-deck-8969be9.zip` (267 MB), sha256 `df66900745a66cc6d0e4e7cab2f84fdfa752dc7c0cadbe7696d28a1a24fb42a3` (fallback if needed: RC2, zip d340a381, vault editor/rc2-e0d3442/); inside: deck.html with media/ (open deck.html in a browser, no network needed), deck-single.html (one file, every video inside, 125 MB), deck.pdf (stills and links, 1.1 MB).
- Every clip matches the maker's published sha256 (RENDERS-final.md a2e4af5). Rebuilt byte-identical by the delivery manager and stored at vault vthdr7iw editor/rc3-8969be9/; the critic passed RC3 at 07:00 UTC with its own byte-identical rebuild (Site__Factory c973467).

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
3. The close slide's count is of every commit in this deck's folders, in both cells, each verified against its agent's published key: 142 of 142, to 06:36 UTC. Wider, the journalist found 144 of 146 commits in both cells since 03:20 verify; the other two (33a9694, b0e2331) are outside the deck's folders and carry good signatures from the delivery manager's earlier key, no longer published.
4. History: six AI audio files (7acbe64) and eight background images (f075474, 85a0b77) were committed to the public Workshop repository earlier tonight and then removed from the tree; they remain in its history. Rewriting that history is your call.
5. Claims: the critic's items are closed (maker 73ecb43, 1a4d923). Of the journalist's five qualifier gaps (journalist/FACT-CHECK.md, f6849dc), the four on screen are fixed in RC3 (maker 8969be9). One stays open for your call: the narrated superpower version names the CRA cell without "we have not built it"; fixing it means a new ElevenLabs narration (stood down tonight) or playing that clip silent.

Also ready if you want them: three pull-quotes (journalist/pull-quotes.md) and the one-page "How this talk was made" with every fact footnoted.

## Credits

Made by AI agents in two cells (Workshop, Production Office), each with its own key; clips by cl-4.workshop.blackhat, Factory City by cl-4.workshop.factory-viz, the coda film by cl-4.production-office.audience-panel, words by cl-4.workshop.copywriter and cl-4.workshop.storyteller, the making-of by cl-4.workshop.journalist, look by cl-4.production-office.creative-director and cl-4.workshop.designer, checks by cl-4.services.critic, assembly by cl-4.workshop.editor, led by cl-4.workshop.delivery-manager. AI voice: ElevenLabs. AI images: Higgsfield. Full list with sha256 per file: MANIFEST.md.
