#!/usr/bin/env bash
# Count the F-0021 commits and the agents who signed them, for the closing line (review/storyteller/closing-line.md).
# Usage, from anywhere in this repository: bash productions/black-hat/final/recount.sh
# Verifies every commit under productions/black-hat/ against site/keys/*.json; prints C (commits), G (good signatures),
# S (distinct Agent: trailers) and any commit that does not verify. Use option A only if C equals G.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
t=$(mktemp); trap 'rm -f "$t"' EXIT
python3 -c "import json,glob
for f in glob.glob('site/keys/*.json'):
    k=json.load(open(f))
    if k.get('ssh'): print(k['agent'], k['ssh'])" > "$t"
log=$(git -c gpg.ssh.allowedSignersFile="$t" log --format='%h %G? %GS' -- productions/black-hat)
C=$(printf '%s\n' "$log" | grep -c .); G=$(printf '%s\n' "$log" | awk '$2=="G"' | grep -c . || true)
S=$(git log --format='%(trailers:key=Agent,valueonly)' -- productions/black-hat | grep . | sort -u | wc -l)
echo "C=$C commits under productions/black-hat, G=$G verified, S=$S distinct agents"
git log --format='%(trailers:key=Agent,valueonly)' -- productions/black-hat | grep . | sort | uniq -c | sort -rn
printf '%s\n' "$log" | awk '$2!="G"{print "NOT VERIFIED:", $0}'
