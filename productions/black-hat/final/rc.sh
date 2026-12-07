#!/usr/bin/env bash
# Build a release candidate of the F-0021 package from one commit of the maker's film sources, outside git.
# Usage, from anywhere in this repository:  bash productions/black-hat/final/rc.sh <commit> <work dir outside git> [--skip-render]
# 1. Exports productions/black-hat/film at <commit> into <work>/src-<commit>; narration from NARR_DIR, sha256 checked.
# 2. Renders each clip with the maker's own recipe: node export.cjs <id> (silent), then mux.sh --voice narr-<id>.mp3
#    (narrated, voice at 0.6 s, no music), as the maker set it (message to the editor, 7 Dec ~04:13Z).
# 3. Runs build.py with --inline --pdf --zip --manifest on the results; prints sha256 of every output.
# Env: PO_DIR (a Production Office clone at the RC's commit, so the close slide counts both cells), NARR_DIR (narr-<id>.mp3) and ASSETS_DIR (bg-v1-1920.jpg, bg-v4-1920.jpg), both from the F-0021 vault, sha256 checked.
# MUSIC_DIR (RC4): factory-city-rock-1m04.mp4 (Dinis's upload), suno-85e1258b.mp3, suno-87e6bca5.mp3, sha256 checked; see the music block.
# Factory City renders from FV_COMMIT (Workshop, default HEAD); my render of 6434298 matched factory-viz's sha256.
set -euo pipefail
C="${1:?commit}"; W="$(realpath -m "${2:?work dir}")"; SKIP="${3:-}"
ROOT="$(git rev-parse --show-toplevel)"; FINAL="$ROOT/productions/black-hat/final"
case "$W/" in "$ROOT"/*) echo "rc.sh: work dir must be outside the repository" >&2; exit 1;; esac
# Pin every input to a commit, so a re-run at the same commits gives the same bytes (the close slide's count stops at WS_REV).
export WS_REV=$(git -C "$ROOT" rev-parse --short "${WS_REV:-HEAD}")
[ -n "${PO_DIR:-}" ] && PO_REV=$(git -C "$PO_DIR" rev-parse --short HEAD)
echo "inputs: Workshop $WS_REV, film $C, Factory City ${FV_COMMIT:-$WS_REV}, Production Office ${PO_REV:-none}"
C=$(git -C "$ROOT" rev-parse --short "$C"); SRC="$W/src-$C"
FV=$(git -C "$ROOT" rev-parse --short "${FV_COMMIT:-$WS_REV}"); MEDIA="$W/media"; mkdir -p "$SRC" "$MEDIA"
git -C "$ROOT" archive "$C" productions/black-hat/film | tar -x -C "$SRC"
FILM="$SRC/productions/black-hat/film"
# Narration: NARR_DIR (from the vault; the MP3s are leaving git, conductor ~04:16Z), checked against elevenlabs/MANIFEST.md.
NARR="${NARR_DIR:?set NARR_DIR to the folder holding narr-<id>.mp3 from the F-0021 vault}"
for id in now governing incidents superpower; do
  want=$(grep "out/narr-$id.mp3" "$ROOT/productions/black-hat/elevenlabs/MANIFEST.md" | grep -o "[0-9a-f]\{64\}" | head -1)
  got=$(sha256sum "$NARR/narr-$id.mp3" | cut -c1-64)
  [ "$want" = "$got" ] || { echo "narr-$id.mp3 sha256 $got does not match elevenlabs/MANIFEST.md ($want)" >&2; exit 1; }
done
if [ "$SKIP" != --skip-render ]; then
  for pair in now:1a-now governing:1b-governing incidents:3-incidents superpower:2-superpower; do
    id=${pair%%:*}; f=${pair##*:}
    echo "$(date -u +%T) render $id at $C"
    (cd "$FILM" && node export.cjs "$id" "$MEDIA/$f.mp4" --jobs 4 > "$W/$id.log" 2>&1) || { echo "render $id failed: $W/$id.log" >&2; exit 1; }
    VOICE="$NARR/narr-$id.mp3"
    if [ "$id" = now ]; then  # maker, ~05:57Z: 1a follows 1b now, so its narration ends on "That is the scale."
      ffmpeg -v error -y -i "$VOICE" -af "atrim=0:62.3,afade=t=out:st=62.0:d=0.3" -c:a libmp3lame -q:a 2 "$W/narr-now-trim.mp3"
      VOICE="$W/narr-now-trim.mp3"
    fi
    bash "$FILM/mux.sh" "$MEDIA/$f.mp4" "$MEDIA/$f-narrated.mp4" --voice "$VOICE"
  done
  # Factory City, from factory-viz's folder at FV_COMMIT (default: the Workshop's HEAD), with its own README recipe:
  # http.server on 8777 (record.js expects it), record.js through window.seek(t), ffmpeg (crf 20).
  if [ -n "${REUSE_MEDIA:-}" ]; then  # unchanged pins: reuse Factory City and the coda from an earlier RC, sha256 checked
    want_fv=6a578ed2254cf4c66d179da620321c8c30bdc151f4c5085d452599190c4eca2e; want_coda=8f8e474f696a99c9e2247632c8d7abddcab8dcd1c8bdba0e4bb82e0713241055
    [ "$(sha256sum "$REUSE_MEDIA/viz-factory.mp4" | cut -c1-64)" = "$want_fv" ] && [ "$(sha256sum "$REUSE_MEDIA/coda-how-this-deck-was-made.mp4" | cut -c1-64)" = "$want_coda" ] || { echo "REUSE_MEDIA hashes differ; render instead" >&2; exit 1; }
    cp "$REUSE_MEDIA/viz-factory.mp4" "$REUSE_MEDIA/coda-how-this-deck-was-made.mp4" "$MEDIA/"; echo "reused Factory City and coda from $REUSE_MEDIA (sha256 checked)"
  else
  echo "$(date -u +%T) render Factory City at $FV"
  mkdir -p "$W/src-fv-$FV"; git -C "$ROOT" archive "$FV" productions/black-hat/factory-viz | tar -x -C "$W/src-fv-$FV"
  ( cd "$W/src-fv-$FV/productions/black-hat/factory-viz" && { python3 -m http.server 8777 >/dev/null 2>&1 & echo $! > srv.pid; } && sleep 1 &&
    OUT=frames node record.js > "$W/viz.log" 2>&1 &&
    ffmpeg -v error -y -framerate 30 -i frames/f%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 20 -movflags +faststart "$MEDIA/viz-factory.mp4";
    r=$?; kill "$(cat srv.pid)"; exit $r )
  if [ -n "${PO_DIR:-}" ]; then  # the audience panel's coda film, from the Production Office clone at its commit
    echo "$(date -u +%T) render coda at Production Office $(git -C "$PO_DIR" rev-parse --short HEAD)"
    CODA="$W/src-po-$(git -C "$PO_DIR" rev-parse --short HEAD)"; mkdir -p "$CODA"
    git -C "$PO_DIR" archive HEAD productions/black-hat/audience-panel/coda | tar -x -C "$CODA"
    (cd "$CODA/productions/black-hat/audience-panel/coda" && node render.cjs "file://$PWD/index.html" "$MEDIA/coda-how-this-deck-was-made.mp4" 30 > "$W/coda.log" 2>&1)
  fi
  fi
fi
# RC4 music (Dinis, 7 Dec ~11:07 to ~11:20Z), when MUSIC_DIR is set, every input sha256 checked (MANIFEST.md, RC4):
# his Suno song under Factory City (audio of his upload, 64 s, fade from 61.5 s); Suno 85e1258b under narrated 1b
# (mux.sh --voice --music, the maker's 27420a2 fix keeps the bed to the end); Suno 87e6bca5 under the coda (-8 dB).
if [ -n "${MUSIC_DIR:-}" ]; then
  chk() { [ "$(sha256sum "$1" | cut -c1-64)" = "$2" ] || { echo "$1 sha256 differs from MANIFEST.md" >&2; exit 1; }; }
  SONG="$MUSIC_DIR/factory-city-rock-1m04.mp4"; S1B="$MUSIC_DIR/suno-85e1258b.mp3"; SCODA="$MUSIC_DIR/suno-87e6bca5.mp3"
  chk "$SONG" 773f4d4360f8409ae0b3cb5f50e7f49959b12a1bf3cb07c22d99afa8086ba969
  chk "$S1B" d80dc2def33610bedf5ddd2a3ed7bcc220d7551ca279bec2ea6e05e1c19c438b
  chk "$SCODA" 76c1de4d2e5aa992440bc901e757bd13125c78d2922a8cbdcd2cc107c25dba97
  bash "$FILM/mux.sh" "$MEDIA/1b-governing.mp4" "$MEDIA/1b-governing-narrated.mp4" --voice "$NARR/narr-governing.mp3" --music "$S1B"
  mv "$MEDIA/viz-factory.mp4" "$W/viz-factory-silent.mp4"
  ffmpeg -v error -y -i "$W/viz-factory-silent.mp4" -i "$SONG" -map 0:v -map 1:a -c:v copy -af "atrim=0:64,afade=t=out:st=61.5:d=2.5" \
    -c:a aac -b:a 192k -shortest -movflags +faststart "$MEDIA/viz-factory.mp4"
  mv "$MEDIA/coda-how-this-deck-was-made.mp4" "$W/coda-silent.mp4"
  bash "$FILM/mux.sh" "$W/coda-silent.mp4" "$MEDIA/coda-how-this-deck-was-made.mp4" --music "$SCODA" --music-db -8
  echo "music laid: Factory City, 1b narrated, coda"
fi
for f in "$MEDIA"/*.mp4; do echo "$(sha256sum "$f" | cut -c1-64)  $(stat -c %s "$f")  $(basename "$f")"; done > "$W/media.sha256"
cat "$W/media.sha256"
OUT="$W/F-0021-deck-$C"; rm -rf "$OUT" "$OUT.zip"
MF=""; [ "$SKIP" = --skip-render ] || MF=--manifest   # dry runs leave MANIFEST.md alone
python3 "$FINAL/build.py" --media "$MEDIA" --out "$OUT" --assets "${ASSETS_DIR:?set ASSETS_DIR to the folder with the vault backgrounds}" --inline --pdf --zip $MF ${PO_DIR:+--po "$PO_DIR"}
for f in "$OUT/deck.html" "$OUT/deck-single.html" "$OUT/deck.pdf" "$OUT.zip"; do echo "$(sha256sum "$f" | cut -c1-64)  $(stat -c %s "$f")  $(basename "$f")"; done | tee "$W/package.sha256"
echo "RC from Workshop $WS_REV, film $C, Factory City $FV, Production Office ${PO_REV:-none}: built in $OUT"
