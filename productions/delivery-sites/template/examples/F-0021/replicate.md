# How to make it again

The clips are code: each frame is drawn from its time alone, so a commit renders to the same video. `film/export.cjs` renders a clip; `film/mux.sh` adds the narration. The editor's `final/rc.sh` rebuilds the whole package from a film commit: clips silent and narrated, the deck, a one-file deck, the PDF and a zip. Media never goes in git; it is listed with its SHA-256 in `final/MANIFEST.md` and kept in the delivery's vault.

Source: [final/README.md](https://github.com/SovereignWebsite/AgileCell__Studio__Workshop/blob/dev/productions/black-hat/final/README.md).
