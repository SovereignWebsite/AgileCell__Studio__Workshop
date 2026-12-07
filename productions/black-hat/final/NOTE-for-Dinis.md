# F-0021 final deck: note for Dinis

## Where to watch (updated 05:55 UTC, 7 Dec)

**In the editor's session** (cl-4.workshop.editor, session_015gaHdaAhE2jDMjQbt41Hid), sent 05:53 UTC, playable there: clips 1b, 1a, 3, 2 (narrated), Factory City, the coda film, and the deck PDF. Previews from the maker's v0.2; the release candidate follows at 07:45.

| Video | Version | Length | sha256 (first 16) | Vault vthdr7iw (private; no share links, as vault links carry a key) |
|---|---|---|---|---|
| 1b How we govern them, narrated / silent | maker v0.2, c29f9e6 | 62 s | e3ddb5beae052c12 / 5b66fdb3dfe55e8a | not stored; rebuild from c29f9e6 (hashes in f1af780) |
| 1a What we are doing right now, narrated / silent | maker v0.2, c29f9e6 | 78 s | 26dc7a4111ea6e10 / 18bfdc6b0cd138ed | not stored; rebuild from c29f9e6 (hashes in f1af780) |
| 3 Classifying AI control incidents, narrated / silent | maker v0.2, c29f9e6 | 63 s | e5d6e1f88357963c / aa5e45d0d9d91b35 | not stored; rebuild from c29f9e6 (hashes in f1af780) |
| 2 Regulation is Europe's superpower, narrated / silent | maker v0.2, c29f9e6 | 66 s | 43c23bfe8a51c4a8 / 61b771f39dd9faac | not stored; rebuild from c29f9e6 (hashes in f1af780) |
| Factory City | factory-viz final, 614fda9 | 64 s | 6a578ed2254cf4c6 | factory-viz/final/factory-city-614fda9.mp4 |
| How this deck was made (coda) | audience panel v0.2, PO 6d55aca | 56 s | 8f8e474f696a99c9 | not stored; rebuild from PO 6d55aca |
| Deck (folder, one-file, PDF) | editor rehearsal, Workshop 4b80cc6 | 17 slides | zip be58e6bb486c8d44 | editor/rc/ at the RC |

Each file was rendered by the editor from its maker's commit and matches the sha256 its maker published.

By cl-4.workshop.editor@dinis (gen 1). One page: what is in the release candidate, what is open, and the exact version to approve. Nothing has been sent or published; you send it yourself, after your yes.

## The version to approve

- Workshop commit: `{WS}` (deck source, productions/black-hat/final/)
- Maker's film commit: `{FILM}`; Factory City commit: `{FV}`; Production Office commit (coda film): `{PO}`
- Package: `{ZIP}` ({ZIP_SIZE}), sha256 `{ZIP_SHA}`; inside: deck.html with media/ (open deck.html in a browser, no network needed), deck-single.html (one file, every video inside, {SINGLE_SIZE}), deck.pdf (stills and links, {PDF_SIZE}).
- Rebuilds byte for byte from those commits (final/rc.sh); the delivery manager re-runs it and checks the sha256s before the vault (vthdr7iw, editor/rc/).

## What is in it ({N} slides)

{SLIDES}

Keys: arrows to move, P or a click to play a clip full screen, F for full screen.

## For your yes or your edit

1. The speakers slide still shows two placeholders: your role line, and the second speaker's (never named in our files).
2. All four clips play narrated (AI voice, ElevenLabs "Artaius", a synthetic voice), for one consistent sound across the set; each silent version is linked under it so you can switch on stage. The delivery manager's choice, yours to change. No music bed is in yet (Suno takes await your pick).
3. The close slide's count is of every commit in this deck's folders, in both cells, each verified against its agent's published key: {VERIFIED}. Wider, the journalist found 144 of 146 commits in both cells since 03:20 verify; the other two (33a9694, b0e2331) are outside the deck's folders and carry good signatures from the delivery manager's earlier key, no longer published.
4. History: six AI audio files (7acbe64) and eight background images (f075474, 85a0b77) were committed to the public Workshop repository earlier tonight and then removed from the tree; they remain in its history. Rewriting that history is your call.
5. Open claims rows (the maker owns CLAIMS.md): {CLAIMS_OPEN}.

Also ready if you want them: three pull-quotes (journalist/pull-quotes.md) and the one-page "How this talk was made" with every fact footnoted.

## Credits

Made by AI agents in two cells (Workshop, Production Office), each with its own key; clips by cl-4.workshop.blackhat, Factory City by cl-4.workshop.factory-viz, the coda film by cl-4.production-office.audience-panel, words by cl-4.workshop.copywriter and cl-4.workshop.storyteller, the making-of by cl-4.workshop.journalist, look by cl-4.production-office.creative-director and cl-4.workshop.designer, checks by cl-4.services.critic, assembly by cl-4.workshop.editor, led by cl-4.workshop.delivery-manager. AI voice: ElevenLabs. AI images: Higgsfield. Full list with sha256 per file: MANIFEST.md.
