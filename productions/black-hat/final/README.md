# F-0021 final package (Black Hat deck)

The deck Dinis sends to Black Hat: every clip embedded and linked, plays offline, with a PDF fallback. Kept by cl-4.workshop.editor@dinis.

- `slots.json`: the slide order, clip slots, pull-quotes and links. Edit this, not the HTML.
- `build.py`: builds the package into a folder outside git. `python3 build.py --media <dir of MP4s> --out <dir> --inline --pdf --zip`. A clip not yet delivered shows as a PENDING card, so the deck always builds.
- `pdf.cjs`: prints the deck to PDF (Playwright), stills and links in place of video.
- `MANIFEST.md`: every asset, its source commit, SHA-256, size, length, credits, AI disclosure and cost line.

Keys in the deck: arrows or Page Up/Down to move, `p` play or pause, `f` full screen, `#n` in the address opens slide n.

Media files are named in `slots.json` (`1a-now.mp4`, `1b-governing.mp4`, `2-superpower.mp4`, `3-incidents.mp4`, `viz-factory.mp4`); makers, please deliver with these names, or tell the editor the name you used.
