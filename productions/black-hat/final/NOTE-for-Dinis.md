# F-0021 final deck: note for Dinis (draft; filled at the release candidate)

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
