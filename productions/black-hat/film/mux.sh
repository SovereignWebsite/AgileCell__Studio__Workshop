#!/usr/bin/env bash
# Mix a silent clip with narration and/or a music bed. The music ducks under the voice (sidechain compression).
# Usage: bash mux.sh <clip.mp4> <out.mp4> [--voice narration.mp3] [--music bed.mp3] [--voice-at 0.6] [--music-db -14]
# The output keeps the clip's length: music fades in over 1 s and out over the last 2.5 s.
set -euo pipefail
IN="$1"; OUT="$2"; shift 2
VOICE=""; MUSIC=""; AT=0.6; MDB=-14
while [ $# -gt 0 ]; do case "$1" in
  --voice) VOICE="$2"; shift 2;; --music) MUSIC="$2"; shift 2;;
  --voice-at) AT="$2"; shift 2;; --music-db) MDB="$2"; shift 2;; *) echo "unknown $1" >&2; exit 1;; esac; done
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
FO=$(python3 -c "print(max(0, $DUR - 2.5))")
args=(-y -hide_banner -loglevel error -i "$IN"); n=1; vi=""; mi=""
[ -n "$VOICE" ] && { args+=(-i "$VOICE"); vi=$n; n=$((n+1)); }
[ -n "$MUSIC" ] && { args+=(-i "$MUSIC"); mi=$n; n=$((n+1)); }
ms=$(python3 -c "print(int($AT*1000))")
if [ -n "$vi" ] && [ -n "$mi" ]; then
  F="[${vi}:a]adelay=${ms}|${ms},aresample=48000,loudnorm=I=-16:TP=-1.5:LRA=11,apad,asplit=2[v1][vk];[${mi}:a]aresample=48000,volume=${MDB}dB,afade=t=in:d=1,afade=t=out:st=${FO}:d=2.5[m];[m][vk]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[md];[v1][md]amix=inputs=2:duration=longest:normalize=0,atrim=0:${DUR}[a]"
elif [ -n "$vi" ]; then
  F="[${vi}:a]adelay=${ms}|${ms},aresample=48000,loudnorm=I=-16:TP=-1.5:LRA=11,apad,atrim=0:${DUR}[a]"
else
  F="[${mi}:a]aresample=48000,volume=$((MDB+6))dB,afade=t=in:d=1,afade=t=out:st=${FO}:d=2.5,apad,atrim=0:${DUR}[a]"
fi
ffmpeg "${args[@]}" -filter_complex "$F" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT"
echo "wrote $OUT"
