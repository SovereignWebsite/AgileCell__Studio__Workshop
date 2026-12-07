# F-0021 end to end (F-0024 deliverable 4): real data for the film, from Dinis's brief (6 Dec 14:16 UTC) to his
# sign-off words (~12:25 UTC 7 Dec). Reads: git logs (Agent: trailers, commit time, repository) of the bare clones in
# <dir>/git/, and Site__Factory requests/F-0021/status.json in <dir>/src/Site__Factory. Writes e2e.json.
#   python3 extract_e2e.py <dir> e2e.json
import json, os, re, subprocess, sys, glob, datetime as dt
S, OUT = sys.argv[1], sys.argv[2]
T0, T1 = '2026-12-06T14:00:00Z', '2026-12-07T12:40:00Z'
ts = lambda s: int(dt.datetime.fromisoformat(s.replace('Z', '+00:00')).timestamp())
# F-0021 seats only: account cl-4 agents, without the sibling requests' seats (padel F-0023, composer F-0022)
SKIP = re.compile(r'workshop\.(padel|composer)')
def cell(a):
    if '.workshop.' in a: return 'workshop'
    if '.production-office.' in a: return 'office'
    if '.services.' in a: return 'services'
    return 'account'
def norm(a):
    a = a.strip().split(' ')[0]; a = re.sub(r'@.*', '', a); return a.replace('cl-4.', '', 1)
commits, agents, repos = [], {}, []
for d in sorted(glob.glob(S + '/git/*.git')):
    repo = os.path.basename(d)[:-4]
    out = subprocess.run(['git', '-C', d, 'log', '--all', '--since=' + T0, '--until=' + T1, '--format=%H%x09%cI%x09%(trailers:key=Agent,valueonly,separator=|)'], capture_output=True, text=True).stdout
    seen = set()
    for line in out.splitlines():
        h, t, ag = (line.split('\t') + ['', ''])[:3]
        ag = ag.split('|')[0].strip()
        if h in seen or not ag.startswith('cl-4.') or SKIP.search(ag): continue
        seen.add(h); a = norm(ag)
        if repo not in repos: repos.append(repo)
        agents.setdefault(a, {'id': a, 'cell': cell('cl-4.' + a), 'n': 0, 'first': None})
        agents[a]['n'] += 1; t = ts(t)
        agents[a]['first'] = min(agents[a]['first'] or t, t)
        commits.append([t, repos.index(repo), a])
commits.sort()
A = sorted(agents.values(), key=lambda x: (x['cell'], -x['n'])); idx = {a['id']: i for i, a in enumerate(A)}
C = [[c[0], c[1], idx[c[2]]] for c in commits]
st = json.load(open(S + '/src/Site__Factory/requests/F-0021/status.json'))
steps = [{'t': ts(h['at']), 'phase': h['phase'], 'by': norm(h.get('by', ''))} for h in st.get('phase_history', [])]
# milestones: each with its source (a record anyone can open)
SF = 'Site__Factory requests/F-0021/status.json'; CN = 'Site__Agent__Conductor site/factory/dinis-cruz/cl-4/services/now.md'
M = [
 ['2026-12-06T14:16Z', 'Dinis asks for the Black Hat presentation', 'dictated, relayed by the services conductor', SF + ' history'],
 ['2026-12-06T14:20Z', 'F-0021 filed: phase 1, Asked', 'by the pipeline agent', SF + ' phase_history'],
 ['2026-12-06T14:22Z', 'First feedback: the talk\'s article named', 'Dinis, relayed', SF + ' feedback 1'],
 ['2026-12-07T03:27Z', 'The maker starts: brief, player, clip 3', 'Workshop d51aaf3', 'Workshop research/f0021-journey.md'],
 ['2026-12-07T03:39Z', 'Deck v0.1 shown to Dinis', 'Workshop e825983', SF + ' phase_history 3'],
 ['2026-12-07T03:57Z', 'Top priority for the Factory', 'Dinis, in the maestro\'s session', SF + ' feedback 2'],
 ['2026-12-07T04:04Z', 'Both cells, many agents', 'a dozen new seats; their keys land 03:58 to 04:09', SF + ' feedback 3; Workshop productions/black-hat/TEAM.md'],
 ['2026-12-07T04:26Z', 'Usage limit: every agent stops', 'dated by commits: none from 04:26 to 05:41', 'git log of these repositories; ' + CN + ' (~05:43 entry: reported ~04:38 to 05:40)'],
 ['2026-12-07T05:41Z', 'The team wakes and carries on', 'each reads its own files; first commit 05:41', 'git log; ' + CN + ' (~05:43 entry)'],
 ['2026-12-07T06:19Z', 'Critic passes the four final clips', 'byte-identical re-render, OCR clean; RC1 built', SF + ' phase_history 4'],
 ['2026-12-07T06:21Z', 'RC1 stored in the vault', 'vthdr7iw editor/rc1-e0d3442/', SF + ' phase_history 5'],
 ['2026-12-07T06:36Z', 'RC2 stored in the vault', 'vthdr7iw editor/rc2-e0d3442/', SF + ' phase_history 5'],
 ['2026-12-07T07:01Z', 'RC3 stored in the vault', 'vthdr7iw editor/rc3-8969be9/; rebuild byte-identical', SF + ' phase_history 5'],
 ['2026-12-07T07:59Z', 'RC3 delivered for Dinis\'s review', 'critic passed; nothing public', CN + ' (~07:59 entry)'],
 ['2026-12-07T11:21Z', 'RC4: speakers, Dinis\'s song, Keynote', 'built at his word, 11:07 to 11:20', 'Workshop productions/black-hat/final/MANIFEST.md'],
 ['2026-12-07T12:00Z', 'Social pack for the social team', 'six clips, landscape and portrait', 'Workshop productions/black-hat/final/MANIFEST.md'],
 ['2026-12-07T12:25Z', 'In his words: emails sent for final review', 'Dinis, about 12:25, in the services conductor\'s session', CN + ' (~12:25 entry)'],
 ['2026-12-07T12:27Z', 'Dinis names RC4: the signed version', 'his word "RC4", recorded by the services conductor (ced3acf)', CN + ' (RC4 entry), Site__Agent__Conductor ced3acf'],
]
M = [{'t': ts(m[0]), 'title': m[1], 'sub': m[2], 'source': m[3]} for m in M]
# captions: sourced beats (the storyteller's storyteller-beats.json, the journalist's facts), without any marked optional
BEATS = os.environ.get('BEATS'); B = []
if BEATS and os.path.exists(BEATS):
    B = [{'t': ts(b['t']), 'headline': b['headline'], 'subline': b['subline'], 'source': b['source']} for b in json.load(open(BEATS))['beats'] if not b.get('optional')]
# letters into account cl-4 from other accounts' maestros (the researcher's f0021-timeline.json, kind "message":
# notes added to Site__Agent__Maestro outbox and asks folders; no text)
TL = os.environ.get('TIMELINE'); L = []
TO = {'cl-4-infra': 'infra', 'cl-4-services-conductor': 'services.conductor', 'cl-4-maestro': 'maestro', 'cl-4': 'maestro'}
if TL and os.path.exists(TL):
    for e in json.load(open(TL))['events']:
        if e.get('kind') == 'message' and e.get('to') in TO and TO[e['to']] in idx:
            L.append({'t': ts(e['t']), 'from': e.get('from', '').split('.')[0].replace('account-', 'account '), 'to': idx[TO[e['to']]]})
json.dump({'made': dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%MZ'), 'window': [ts(T0), ts(T1)], 'repos': repos, 'agents': A, 'commits': C, 'steps': steps, 'milestones': M, 'beats': B, 'letters': L}, open(OUT, 'w'), separators=(',', ':'))
print(len(L), 'letters into cl-4'); print(len(C), 'commits', len(A), 'agents', len(repos), 'repos', len(steps), 'steps', len(M), 'milestones')
print([(a['id'], a['cell'], a['n']) for a in A])
