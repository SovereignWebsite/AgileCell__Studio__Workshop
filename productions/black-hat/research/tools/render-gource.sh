#!/usr/bin/env bash
# Render a Gource clip of our agents from our real repositories (no keys, about 2 to 3 minutes in all).
# Usage: bash render-gource.sh <since, e.g. 2026-12-06T14:16:00Z> <out.mp4> [seconds-per-day, default 8]
# Needs: python3, git, gource (apt-get install -y gource), xvfb-run, ffmpeg. Output stays outside git (CLAUDE.md: 2 MB limit).
set -euo pipefail
SINCE="${1:?since}"; OUT="${2:?out.mp4}"; SPD="${3:-8}"; HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="${TMPDIR:-/tmp}/our-timeline"; mkdir -p "$WORK"
python3 -I "$HERE/extract-timeline.py" --paths --since "${SINCE:0:10}" --cache "$WORK/cache" --out "$WORK/timeline.json"
python3 -I "$HERE/to-gource.py" "$WORK/timeline.json" --since "$SINCE"
xvfb-run -a -s "-screen 0 1920x1080x24" gource "$WORK/gource.log" --caption-file "$WORK/captions.log" --caption-size 28 \
  --caption-duration 3 -1920x1080 -s "$SPD" --auto-skip-seconds 0.3 --hide dirnames,filenames,mouse,progress --user-scale 1.6 \
  --font-size 22 --title "Our agents at work, from our real git commits" --date-format "%d %b %H:%M UTC" --stop-at-end \
  --output-framerate 30 -o - | ffmpeg -loglevel error -y -r 30 -f image2pipe -vcodec ppm -i - -pix_fmt yuv420p -crf 22 "$OUT"
echo "wrote $OUT"
