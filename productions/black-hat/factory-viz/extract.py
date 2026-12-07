# Extract real activity for the factory visualisation: Agent: trailers from git logs, Factory requests and phase handovers.
import json, os, re, subprocess, sys, glob, datetime as dt
S = sys.argv[1]; OUT = sys.argv[2]; SINCE = '2026-11-27'
GIT = os.path.join(S, 'git'); FAC = os.path.join(S, 'src/Site__Factory')
EXCLUDE = re.compile(r'angelo', re.I)   # another person's account: no consent record, left out
def account(a):
    m = re.match(r'cl-(\d+)\.', a)
    if m: return 'cl-' + m.group(1)
    m = re.search(r'@account-([a-g])\.', a) or re.match(r'([a-g])\.', a) or re.search(r'\.([a-g])(?=[-@.]|$)', a.split('@')[0]) or re.search(r'\(account-([a-g])\)', a)
    if m: return 'acct-' + m.group(1)
    return 'acct-c' if a.startswith('c.') else 'other'
def area(a):
    n = a.split('@')[0].split(' ')[0]; n = re.sub(r'^cl-\d+\.', '', n); n = re.sub(r'^[a-g]\.', '', n); n = re.sub(r'\.[a-g]$', '', n)
    return n.split('.')[0].split('-gen')[0]
def norm(a):
    a = a.strip().split(' ')[0]
    a = re.sub(r'-gen\d+@', '@', a); a = re.sub(r'(conductor)-\d+@', r'\1@', a)
    return a
commits = []; agents = {}; repos = []
for d in sorted(glob.glob(GIT + '/*.git')):
    repo = os.path.basename(d)[:-4]
    out = subprocess.run(['git', '-C', d, 'log', '--all', '--since=' + SINCE, '--format=%H%x09%cI%x09%(trailers:key=Agent,valueonly,separator=|)%x09%G?%x09%s'], capture_output=True, text=True).stdout
    seen = set(); n0 = len(commits)
    for line in out.splitlines():
        p = line.split('\t')
        if len(p) < 5 or p[0] in seen: continue
        seen.add(p[0]); ag = p[2].split('|')[0].strip()
        if not ag or EXCLUDE.search(ag): continue
        ag = norm(ag)
        t = int(dt.datetime.fromisoformat(p[1]).timestamp())
        subj = p[4]; fm = re.findall(r'F-00\d\d', subj)
        if repo not in repos: repos.append(repo)
        agents.setdefault(ag, 0); agents[ag] += 1
        commits.append([t, repos.index(repo), ag, p[0][:7], fm[0] if fm else ''])
commits.sort()
names = sorted(agents, key=lambda a: -agents[a]); idx = {a: i for i, a in enumerate(names)}
A = [{'id': a, 'account': account(a), 'area': area(a), 'n': agents[a]} for a in names]
C = [[c[0], c[1], idx[c[2]], c[3], c[4]] for c in commits]
# Factory requests and their phase handovers
R = []
for f in sorted(glob.glob(FAC + '/requests/F-00*/')):
    rid = os.path.basename(f.rstrip('/'))
    try: st = json.load(open(f + 'status.json'))
    except Exception: st = {}
    try: rq = json.load(open(f + 'request.json'))
    except Exception: rq = {}
    title = rq.get('title') or rq.get('name') or st.get('title') or ''
    ph = []
    for h in st.get('phase_history', []):
        at = h.get('at', '')
        try: t = int(dt.datetime.fromisoformat(at.replace('Z', '+00:00')).timestamp())
        except Exception: continue
        by = norm(re.sub(r' gen \d+.*', '', h.get('by', '') or '')).strip()
        if EXCLUDE.search(by): by = ''
        ph.append({'phase': h.get('phase'), 't': t, 'by': by})
    R.append({'id': rid, 'title': title[:90], 'state': st.get('state', ''), 'phase': st.get('phase'), 'phase_name': st.get('phase_name', ''), 'who': norm(st.get('who', '') or ''), 'history': ph})
json.dump({'made': dt.datetime.utcnow().strftime('%Y-%m-%dT%H:%MZ'), 'since': SINCE, 'repos': repos, 'agents': A, 'commits': C, 'requests': R}, open(OUT, 'w'), separators=(',', ':'))
print(len(repos), 'repos', len(A), 'agents', len(C), 'commits', len(R), 'requests', sum(len(r['history']) for r in R), 'phase steps')
from collections import Counter
print(Counter(a['account'] for a in A)); print(Counter(c[2] for c in C if 0) )
print([ (r['id'], r['title'][:40], len(r['history'])) for r in R])
# messages between accounts: notes added to Site__Agent__Maestro outbox/ and asks/ folders (file name says to whom)
M = []
md = os.path.join(GIT, 'Site__Agent__Maestro.git')
out = subprocess.run(['git', '-C', md, 'log', '--all', '--since=' + SINCE, '--diff-filter=A', '--name-only', '--format=@@%cI'], capture_output=True, text=True).stdout
t = 0; seenf = set()
def acc_of(tok):
    m = re.match(r'cl-(\d+)', tok)
    if m: return 'cl-' + m.group(1)
    m = re.match(r'(?:account-)?([a-g])(?:-|$)', tok)
    if m: return 'acct-' + m.group(1)
    return None
for line in out.splitlines():
    if line.startswith('@@'): t = int(dt.datetime.fromisoformat(line[2:]).timestamp()); continue
    m = re.match(r'site/factory/dinis-cruz/([^/]+)/(outbox|asks)/[^/]*__to-([^_]+)__', line)
    if not m or line in seenf: continue
    seenf.add(line)
    src = acc_of(m.group(1)); dsts = [acc_of(x) for x in re.split(r'-and-', m.group(3))]
    for d in dsts:
        if src and d and d != src: M.append([t, src, d, m.group(2)])
M.sort()
d0 = json.load(open(OUT)); d0['messages'] = M; json.dump(d0, open(OUT, 'w'), separators=(',', ':'))
print(len(M), 'messages', M[:5])
# decisions: from the researcher's flows.json (Site__Agent__Decisions records, Dinis's owner folder only)
FL = os.environ.get('FLOWS')
if FL and os.path.exists(FL):
    ev = json.load(open(FL))['events']; DEC = []
    for e in ev:
        if e.get('kind') != 'decision' or not e.get('to'): continue
        t = int(dt.datetime.fromisoformat(e['t'].replace('Z', '+00:00')).timestamp())
        DEC.append([t, norm(e['to']), 1 if e.get('decided_by') == 'Dinis Cruz' else 0])
    DEC.sort(); d0 = json.load(open(OUT)); d0['decisions'] = DEC; json.dump(d0, open(OUT, 'w'), separators=(',', ':'))
    print(len(DEC), 'decisions', sum(x[2] for x in DEC), 'by Dinis')
