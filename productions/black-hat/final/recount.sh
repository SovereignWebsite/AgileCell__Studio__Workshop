#!/usr/bin/env bash
# Count the F-0021 commits and the agents who signed them, for the close slide (review/storyteller/closing-line.md).
# Usage, from anywhere in this repository:
#   bash productions/black-hat/final/recount.sh [<Production-Office clone> [<its commit>]]
# Counts every commit under productions/black-hat/ in this repository (up to HEAD) and, when a Production Office clone
# is given, in that one too (up to <its commit>, default its HEAD). Each repository's commits are verified against its
# own site/keys/*.json with ssh-keygen (forced: some containers point gpg.ssh.program at another signer, which makes
# every check fail silently). First line: C=<commits> G=<verified> S=<distinct agents> T=<time of newest commit, UTC>.
# T comes from the commits, not the clock, so two runs at the same commits print the same line.
set -euo pipefail
WS="$(git rev-parse --show-toplevel)"; PO="${1:-}"; POC="${2:-HEAD}"
t=$(mktemp -d); trap 'rm -rf "$t"' EXIT
count() {  # <repo> <rev>
  python3 -c "import json,glob,sys
for f in glob.glob(sys.argv[1]+'/site/keys/*.json'):
    k=json.load(open(f))
    if k.get('ssh'): print(k['agent'], k['ssh'])" "$1" > "$t/signers"
  git -C "$1" -c gpg.ssh.program=ssh-keygen -c gpg.ssh.allowedSignersFile="$t/signers" \
    log "$2" --format='%h %G? %ct %(trailers:key=Agent,valueonly,separator=)' -- productions/black-hat | sed "s#^#$(basename "$1") #"
}
{ count "$WS" "${WS_REV:-HEAD}"; [ -n "$PO" ] && count "$PO" "$POC"; } > "$t/log"
C=$(grep -c . "$t/log" || true); G=$(awk '$3=="G"' "$t/log" | grep -c . || true)
S=$(awk '{print $5}' "$t/log" | grep . | sort -u | wc -l)
T=$(awk '{print $4}' "$t/log" | sort -n | tail -1); T=$(date -u -d "@$T" '+%d %b %Y %H:%M')
echo "C=$C G=$G S=$S T=$T"
awk '{print $5}' "$t/log" | grep . | sort | uniq -c | sort -rn
awk '$3!="G"{print "NOT VERIFIED:", $0}' "$t/log"
