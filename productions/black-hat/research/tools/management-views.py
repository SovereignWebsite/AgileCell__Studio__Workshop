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
plus signoff (time, by, source), board (the delivery's phase, state and feedback steps), commits with sig (a signature
header is present; not verified here) and cross_account (a path under another cl-N account's site/factory/dinis-cruz/cl-N/; paths under the older
account-a..f folders are listed in legacy_account_folders, not flagged, since their mapping to cl-N is not read here),
nodes (agents, repositories) and edges rolled up for a graph. No commit subjects and no file names (the one exception: board and feedback
events point to the request's status.json, a fixed name); folders to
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
        out.add(mask_dir("/".join(parts[:5])) if parts else "(root)")
    return sorted(out)
def mask_dir(d):
    return re.sub(r"(^|/)people/[^/]+", r"\1people/(masked)", d)
def who(x):
    """One name per maestro: 'account-b.maestro' and 'b-maestro' -> 'b.maestro'; 'cl-4-maestro' -> 'cl-4.maestro'."""
    if not x: return x
    x = re.sub(r"^account-", "", x)
    return re.sub(r"^((?:cl-\d+)|[a-z])-maestro$", r"\1.maestro", x)
commits = []
for e in ev:
    if e["kind"] != "commit" or not (e.get("from") or "").startswith(ACC): continue
    ps = e.get("paths") or []
    acct = e["from"].split(".")[0]
    xacc = sorted({m.group(1) for p in ps for m in [re.match(r"site/factory/dinis-cruz/(cl-\d+)/", p)] if m and m.group(1) != acct})
    legacy = sorted({m.group(1) for p in ps for m in [re.match(r"site/factory/dinis-cruz/(account-[a-z])/", p)] if m})
    commits.append({"t": e["t"], "agent": e["from"], "repo": e["repo"], "ref": e["ref"], "sig": bool(e.get("sig_header")),
                    "files_n": e.get("n_paths"), "cross_account": bool(xacc), "other_accounts": xacc, "legacy_account_folders": legacy,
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
                  "cross_account": c["cross_account"], "other_accounts": c["other_accounts"],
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
board = [{"t": e["t"], "kind": {"request-state": "state"}.get(e["kind"], e["kind"]), "phase": e.get("phase"),
          "state": e.get("state"), "by": e.get("from"), "repo": e["repo"], "ref": e.get("ref")}
         for e in ev if e["kind"] in ("phase", "request-state", "feedback") and e.get("request") == DELIV]
SIGNOFF = {"F-0021": {"t": "2026-12-07T12:26:59Z", "t_note": "before 12:26:59 UTC by the server clock (~12:26)",
                      "by": "Dinis Cruz", "what": "named RC4 as the signed version, typed in the editor's session",
                      "recorded_by": "cl-4.services.conductor@dinis", "repo": "SovereignWebsite/Site__Agent__Conductor", "ref": "ced3acf",
                      "board": "Site__Factory status.json phase 6 not yet recorded at the time of this file (pipeline records it after the pinned RC4 hashes)"}}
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
                  "repos": len(rp), "cross_account_commits": sum(c["cross_account"] for c in commits), "comms": len(comms), "decisions": len(decisions), "edges": len(edges)},
       "nodes": {"agents": list(ag.values()), "repos": [{"id": k, "commits": v["commits"], "agents": sorted(v["agents"])} for k, v in sorted(rp.items())]},
       "signoff": SIGNOFF.get(DELIV), "board": board,
       "commits": commits, "blast": blast, "comms": comms, "decisions": decisions,
       "edges": [{"from": f, "to": t, "kind": k, "weight": w} for (f, t, k), w in edges.most_common()]}
json.dump(res, open(out, "w"), indent=0, ensure_ascii=False)
print(json.dumps(res["counts"]), file=sys.stderr)
