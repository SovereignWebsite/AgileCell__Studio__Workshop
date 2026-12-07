#!/usr/bin/env python3
"""F-0021 end to end, for F-0024 deliverable 4 (factory-viz, journalist). cl-4.workshop.researcher@dinis.

Usage: python3 -I f0021-timeline.py <timeline.json from extract-timeline.py --paths --since 2026-12-06> <out.json>
         [--cache DIR (extract-timeline's clone cache, for seat starts)] [--conductor-now FILE (cl-4/services/now.md)]
Keeps the window from Dinis's brief (6 Dec 14:16 UTC) to now, and:
  - every commit by a cl-4 agent id in that window, with f0021: true when it touches an F-0021 path
    (productions/black-hat/, requests/F-0021/, Site__Delivery__F-0021, f-0021 files) and an `area` read from the path
    (final, film, deck, review, research, audio, copy, factory-viz, journalist, ...); no subjects, no file names;
  - F-0021 phase, state and feedback events, decision records and cross-account letters in the window;
  - the largest quiet gaps in cl-4 commits (the usage-limit stall shows here);
  - seat-start events: the commit that first added an agent's key file site/keys/<name>.json (any cached repository);
  - vault-record events: lines of the conductor's now.md that name a path in vault vthdr7iw (time as written there,
    "~HH:MM UTC, 7 Dec"; path only, no keys; lines that name a vault path without the vault id are not caught);
  - milestones, each with its source (status.json, a commit, or the conductor's now.md).
"""
import json, sys, re, datetime as D, collections
src, out = sys.argv[1], sys.argv[2]
r = json.load(open(src))
START = "2026-12-06T14:16:00Z"
F21 = re.compile(r"(productions/black-hat/|requests/F-0021/|f-0021|F-0021|Black-Hat)")
def area(paths):
    c = collections.Counter()
    for p in paths:
        m = re.match(r"productions/black-hat/([^/]+)", p)
        if m: c[m.group(1).split(".")[0].lower()] += 1
        elif "requests/F-0021" in p: c["factory-request"] += 1
        elif "now.md" in p: c["now"] += 1
        elif "site/keys/" in p: c["key"] += 1
    return c.most_common(1)[0][0] if c else None
ev = []
for e in r["events"]:
    if e["t"] < START: continue
    k = e["kind"]
    if k == "commit":
        a = e.get("from") or ""
        if not a.startswith("cl-4"): continue
        paths = e.get("paths") or []
        f21 = any(F21.search(p) for p in paths) or "F-0021" in e["repo"]
        ev.append({"t": e["t"], "kind": "commit", "agent": a, "repo": e["repo"], "ref": e["ref"], "f0021": f21,
                   "area": area(paths), "n_files": e.get("n_paths"), "session": e.get("session")})
    elif k in ("phase", "request-state", "feedback") and e.get("request") == "F-0021":
        ev.append({kk: vv for kk, vv in e.items() if kk not in ("mentions",)})
    elif k in ("decision", "message"):
        ev.append({kk: vv for kk, vv in e.items() if kk not in ("mentions",)})
import os, subprocess
args = sys.argv[3:]
cache = args[args.index("--cache") + 1] if "--cache" in args else None
cnow = args[args.index("--conductor-now") + 1] if "--conductor-now" in args else None
if cache:
    seen = {}
    for d in sorted(os.listdir(cache)):
        g = os.path.join(cache, d)
        if not d.endswith(".git"): continue
        br = subprocess.run(["git", "-C", g, "symbolic-ref", "--short", "HEAD"], capture_output=True, text=True).stdout.strip()
        o = subprocess.run(["git", "-C", g, "log", br, "--since=2026-12-06T14:00Z", "--diff-filter=A", "--name-only",
                            "--format=@%h %cI", "--", "site/keys/*.json"], capture_output=True, text=True).stdout
        cur = None
        for line in o.splitlines():
            if line.startswith("@"): cur = line[1:].split(); continue
            m = re.match(r"site/keys/(cl-4\.[^/]+)\.json$", line.strip())
            if m and cur:
                t = D.datetime.fromisoformat(cur[1]).astimezone(D.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
                repo = d[:-4].replace("__", "/", 1)
                e = {"t": t, "kind": "seat-start", "agent": m.group(1), "repo": repo, "ref": cur[0]}
                seen.setdefault(m.group(1), []).append(e)
    for a, es in seen.items():
        es.sort(key=lambda x: x["t"]); first = es[0]; first["first_key"] = True; ev.append(first)
        ev += [dict(x, first_key=False) for x in es[1:]]
if cnow:
    for line in open(cnow, encoding="utf-8"):
        m = re.match(r"- \*\*~(\d\d):(\d\d) UTC, (\d+) Dec", line)
        if not m: continue
        for path in sorted(set(re.findall(r"vthdr7iw ([a-z0-9][\w./-]*/)", line))):
            ev.append({"t": f"2026-12-{int(m.group(3)):02d}T{m.group(1)}:{m.group(2)}:00Z", "t_precision": "minute, approximate (~)",
                       "kind": "vault-record", "note": "the conductor's line names this vault path (a store, or a check of a stored copy)", "vault": "vthdr7iw", "path": path,
                       "source": "Site__Agent__Conductor site/factory/dinis-cruz/cl-4/services/now.md"})
ev = [e for e in ev if e["t"] >= START]
ev.sort(key=lambda x: x["t"])
cm = [e for e in ev if e["kind"] == "commit"]
ts = [D.datetime.fromisoformat(e["t"].replace("Z", "+00:00")) for e in cm]
gaps = sorted(((b - a).total_seconds() / 60, a, b) for a, b in zip(ts, ts[1:]) if a >= D.datetime(2026, 12, 7, 3, tzinfo=D.timezone.utc))
gaps = [{"from": a.strftime("%Y-%m-%dT%H:%M:%SZ"), "to": b.strftime("%Y-%m-%dT%H:%M:%SZ"), "minutes": round(m)} for m, a, b in gaps[-4:][::-1]]
per_hour = collections.defaultdict(collections.Counter)
for e in cm: per_hour[e["t"][:13] + ":00Z"][e["agent"]] += 1
M = [  # milestones: (time, label, source)
 ("2026-12-06T14:16:00Z", "Dinis's brief: the Black Hat presentation (dictated in cl-4.services.conductor gen 1's session)", "Site__Factory requests/F-0021/status.json history[0]"),
 ("2026-12-06T14:20:00Z", "F-0021 filed by cl-4.services.pipeline (phase 1, Asked)", "status.json phase_history[0]"),
 ("2026-12-07T03:27:12Z", "Maker's first F-0021 commit: brief, player, clip 3 first pass", "AgileCell__Studio__Workshop d51aaf3"),
 ("2026-12-07T03:39:53Z", "v0.1 deck shown to Dinis", "Workshop e825983; status.json phase 3 (03:58Z)"),
 ("2026-12-07T04:08:00Z", "New seats join the team (researcher key 37a1365 at 04:08; designer, storyteller, journalist, editor, copywriter and others 04:00 to 04:12)", "Workshop now.md and site/keys/ commits"),
 ("2026-12-07T04:26:17Z", "Last cl-4 commit before the usage-limit stall (account limit ~04:38, reset ~05:40, per cl-4.services.conductor)", "commit gap in this data; conductor message 05:43 UTC"),
 ("2026-12-07T05:41:00Z", "Work resumes after the reset", "first cl-4 commit after the gap"),
 ("2026-12-07T06:00:52Z", "Final clips frozen at e0d3442", "Workshop 60c6d64"),
 ("2026-12-07T06:14:03Z", "RC1 built and recorded", "Workshop 469090a"),
 ("2026-12-07T06:19:00Z", "Critic passes the four final clips (phase 4, Check); RC1 stored in vault vthdr7iw (phase 5, Package, 06:21)", "status.json phase_history; Site__Factory 320a640"),
 ("2026-12-07T06:33:33Z", "RC2 recorded (critic's RC1 review applied)", "Workshop 7c962df"),
 ("2026-12-07T06:46:26Z", "RC3 recorded", "Workshop c27c910"),
 ("2026-12-07T07:00:49Z", "RC3 passed by the critic: the version for Dinis", "Workshop 0910bc0"),
 ("2026-12-07T07:59:00Z", "RC3 delivered for Dinis's review at the 08:00 deadline", "Site__Agent__Conductor cl-4/services/now.md"),
 ("2026-12-07T11:11:07Z", "RC4: speakers slide and session details from Dinis", "Workshop 651da19"),
 ("2026-12-07T12:26:59Z", "Dinis signs off: \"RC4\" (typed in the editor's session, before 12:26:59 UTC by the server clock)", "Site__Agent__Conductor ced3acf, cl-4/services/now.md"),
]
res = {"made_by": "cl-4.workshop.researcher@dinis, productions/black-hat/research/tools/f0021-timeline.py",
       "from_timeline": r.get("generated_at"), "window": {"from": START, "to": ev[-1]["t"] if ev else None},
       "counts": {"events": len(ev), "cl4_commits": len(cm), "f0021_commits": sum(e["f0021"] for e in cm),
                  "agents": len({e["agent"] for e in cm}), "f0021_agents": len({e["agent"] for e in cm if e["f0021"]}),
                  "repos": len({e["repo"] for e in cm})},
       "milestones": [{"t": t, "label": l, "source": s} for t, l, s in M], "quiet_gaps": gaps,
       "commits_per_hour": {h: dict(c) for h, c in sorted(per_hour.items())}, "events": ev}
json.dump(res, open(out, "w"), indent=0, ensure_ascii=False)
print(json.dumps(res["counts"]), res["quiet_gaps"][:2], file=sys.stderr)
