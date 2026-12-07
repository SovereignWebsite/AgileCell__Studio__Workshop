#!/usr/bin/env python3
"""F-0024 deliverable 5 data (management views, cl-4.webgl): per delivery, three layers from our real git data.
cl-4.workshop.researcher@dinis.

Usage: python3 -I management-views.py <timeline.json from extract-timeline.py --paths> <out.json>
         [--delivery F-0021] [--from 2026-12-06T14:16:00Z] [--to ...] [--account cl-4]
Layers:
  blast     for each commit by an agent of the account in the window: the repository, how many files, the folders it
            touched (to five levels), and which other agents committed to those same directories in the 24 hours
            before it (whose work a change can affect);
  comms     who messaged whom: cross-account maestro letters (outboxes), F-0021 feedback (Dinis to the owner), and
            phase moves (agent to the Factory board);
  decisions signed decision records in the window: requested_by, decided_by, recorded_by, checked_by, on Dinis's behalf;
plus nodes (agents, repositories) and edges rolled up for a graph. No commit subjects and no file names: folders to
five levels only. Agent ids as in Agent: trailers; ids of owners other than Dinis are already masked by the extractor.
"""
import json, sys, re, collections, datetime as D
a = sys.argv
src, out = a[1], a[2]
opt = lambda k, d: a[a.index(k) + 1] if k in a else d
DELIV, T0, T1, ACC = opt("--delivery", "F-0021"), opt("--from", "2026-12-06T14:16:00Z"), opt("--to", "9"), opt("--account", "cl-4")
r = json.load(open(src))
ev = [e for e in r["events"] if T0 <= e["t"] <= T1]
P = lambda t: D.datetime.fromisoformat(t.replace("Z", "+00:00"))
def dirs(paths):
    """Each file's folder, cut to five levels (productions/black-hat/final, site/factory/dinis-cruz/cl-4/services), or (root)."""
    out = set()
    for p in paths:
        parts = p.split("/")[:-1]
        out.add("/".join(parts[:5]) if parts else "(root)")
    return sorted(out)
def who(x):
    """One name per maestro: 'account-b.maestro' and 'b-maestro' -> 'b.maestro'; 'cl-4-maestro' -> 'cl-4.maestro'."""
    if not x: return x
    x = re.sub(r"^account-", "", x)
    return re.sub(r"^((?:cl-\d+)|[a-z])-maestro$", r"\1.maestro", x)
commits = []
for e in ev:
    if e["kind"] != "commit" or not (e.get("from") or "").startswith(ACC): continue
    ps = e.get("paths") or []
    commits.append({"t": e["t"], "agent": e["from"], "repo": e["repo"], "ref": e["ref"], "files_n": e.get("n_paths"),
                    "dirs": dirs(ps), "delivery": bool(re.search(r"black-hat|F-0021|f-0021", " ".join(ps) + e["repo"]))
                    if DELIV == "F-0021" else None, "session": e.get("session")})
by_dir = collections.defaultdict(list)                      # (repo, dir) -> [(time, agent)]
for c in commits:
    for d in c["dirs"]: by_dir[(c["repo"], d)].append((P(c["t"]), c["agent"]))
blast = []
for c in commits:
    t = P(c["t"]); others = set()
    for d in c["dirs"]:
        for (tt, ag) in by_dir[(c["repo"], d)]:
            if ag != c["agent"] and t - D.timedelta(hours=24) <= tt < t: others.add(ag)
    blast.append({"ref": c["ref"], "t": c["t"], "agent": c["agent"], "repo": c["repo"], "files_n": c["files_n"],
                  "dirs": c["dirs"], "agents_also_in_dirs_24h": sorted(others)})
comms = []
for e in ev:
    k = e["kind"]
    if k == "message":
        comms.append({"t": e["t"], "from": who(e["from"]), "to": who(e["to"]), "kind": "letter", "repo": e["repo"], "ref": e.get("ref")})
    elif k in ("feedback",) and e.get("request") == DELIV:
        comms.append({"t": e["t"], "from": e["from"], "to": e.get("to"), "kind": "feedback", "repo": e["repo"], "ref": e.get("ref")})
    elif k == "phase" and e.get("request") == DELIV:
        comms.append({"t": e["t"], "from": e["from"], "to": "Factory board", "kind": "phase " + str(e.get("phase")), "repo": e["repo"], "ref": e.get("ref")})
decisions = [{"t": e["t"], "requested_by": e.get("from"), "decided_by": e.get("decided_by"), "recorded_by": e.get("to"),
              "checked_by": e.get("checked_by"), "on_dinis_behalf": e.get("on_dinis_behalf"), "kind": e.get("decision_kind"),
              "status": e.get("status"), "repo": e["repo"], "ref": e.get("ref")} for e in ev if e["kind"] == "decision"]
ag = collections.OrderedDict()
for c in commits:
    g = ag.setdefault(c["agent"], {"id": c["agent"], "account": c["agent"].split(".")[0], "seat": c["agent"].split("@")[0].split(".", 1)[-1],
                                   "first": c["t"], "last": c["t"], "commits": 0, "delivery_commits": 0, "repos": set()})
    g["last"] = c["t"]; g["commits"] += 1; g["delivery_commits"] += bool(c["delivery"]); g["repos"].add(c["repo"])
for g in ag.values(): g["repos"] = sorted(g["repos"])
rp = collections.defaultdict(lambda: {"commits": 0, "agents": set()})
for c in commits: rp[c["repo"]]["commits"] += 1; rp[c["repo"]]["agents"].add(c["agent"])
edges = collections.Counter()
for c in commits: edges[(c["agent"], c["repo"], "commit")] += 1
for b in blast:
    for o in b["agents_also_in_dirs_24h"]: edges[(b["agent"], o, "shared-dirs")] += 1
for m in comms: edges[(m["from"] or "?", m["to"] or "?", m["kind"].split(" ")[0])] += 1
for d in decisions:
    if d["requested_by"]: edges[(d["requested_by"], d["decided_by"] or "?", "asks-decision")] += 1
    edges[(d["decided_by"] or "?", d["recorded_by"] or "?", "decision")] += 1
res = {"delivery": DELIV, "window": {"from": T0, "to": ev[-1]["t"] if ev else None}, "account": ACC,
       "made_by": "cl-4.workshop.researcher@dinis, productions/black-hat/research/tools/management-views.py",
       "from_timeline": r.get("generated_at"), "sources": r.get("sources"),
       "counts": {"commits": len(commits), "delivery_commits": sum(bool(c["delivery"]) for c in commits), "agents": len(ag),
                  "repos": len(rp), "comms": len(comms), "decisions": len(decisions), "edges": len(edges)},
       "nodes": {"agents": list(ag.values()), "repos": [{"id": k, "commits": v["commits"], "agents": sorted(v["agents"])} for k, v in sorted(rp.items())]},
       "commits": commits, "blast": blast, "comms": comms, "decisions": decisions,
       "edges": [{"from": f, "to": t, "kind": k, "weight": w} for (f, t, k), w in edges.most_common()]}
json.dump(res, open(out, "w"), indent=0, ensure_ascii=False)
print(json.dumps(res["counts"]), file=sys.stderr)
