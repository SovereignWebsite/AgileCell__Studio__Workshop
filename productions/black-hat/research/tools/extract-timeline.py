#!/usr/bin/env python3
"""One timeline of our agents, requests and messages, from our own public git repositories.

Usage:  python3 -I extract-timeline.py [--repos repos.txt] [--cache DIR] [--since 2026-11-20] [--out timeline.json] [--subjects] [--paths]

Reads, for each repository (owner/name, one per line; default: the list in DEFAULT_REPOS below):
  1. every commit on dev (else main): time, Agent: and Claude-Session: trailers, whether it carries a signature
     (a gpgsig header; this script does not verify it: CI's signer check does that), files touched count;
  2. Site__Factory team/pipeline/board.json: each item's owner, conductor, phase_history and feedback;
  3. requests/*/status.json in any repository: history (state changes), phase_history and feedback;
  4. outbox files in Site__Agent__Maestro site/factory/<owner>/<account>/outbox/<date>__to-<who>__<slug>.md:
     one cross-account message each (from the account folder, to the name in the file name, timed by the commit that
     added the file);
  5. signed decision records (Site__Agent__Decisions site/factory/<owner>/<account>/records/*.json): requested_by ->
     recorded_by, with decided_by, kind and status, and whether a .sig file sits beside it (not verified);
  6. now.md files: lines that start "- YYYY-MM-DD HH:MMZ:" become events, with any agent ids found in the line.
Writes JSON: {generated_at, sources, agents{id: {...}}, events[{t, kind, from, to, repo, ref, ...}]}, events sorted by time.

Privacy (CLAUDE.md: never name a private person without consent): commit subjects, outbox slugs and decision texts are
left out (outbox and decision events point to the commit that added the file, ref_dir and a ref_id hash, not the file name)
unless --subjects is given; agent ids whose owner part is not in OWNERS_CLEARED are replaced by "owner-N". Check the
output before it goes into anything public.
Clones are bare and blobless (git clone --bare --filter=blob:none) in --cache, so a second run only fetches.
"""
import argparse, json, os, re, subprocess, sys, datetime, collections, hashlib

DEFAULT_REPOS = """SovereignWebsite/AgileCell__Studio__Workshop
SovereignWebsite/AgileCell__Studio__Production-Office
SovereignWebsite/Site__Agent__Conductor
SovereignWebsite/Site__Agent__Maestro
SovereignWebsite/Site__Agent__Agile-Cells
SovereignWebsite/Site__Agent__Decisions
SovereignWeb-Site/Site__Factory
SovereignWeb-Site/Site__Delivery__F-0012__Bookvault
SovereignWeb-Site/Site__Delivery__F-0013__Audio-Genius
SovereignWeb-Site/Site__Delivery__F-0014__Team-Visualisation
SovereignWeb-Site/Site__Delivery__F-0015__SG-Send
SovereignWeb-Site/Site__Delivery__F-0016__Streaming-Comedy-Movies
SovereignWeb-Site/Site__Delivery__F-0021__Black-Hat-Presentation
SovereignWebsite/SovereignWebsite__IaC""".split()
OWNERS_CLEARED = {"dinis"}          # owner parts of agent ids that may be shown as they are
AGENT_RE = re.compile(r"\b([a-z0-9]+(?:[.-][a-z0-9]+)+@[A-Za-z0-9.-]+)")
_masks = {}

def mask(agent):
    """Keep the agent id when its owner (the part after @, last dotted word) is cleared; else hide the owner."""
    if not agent: return agent
    agent = agent.strip().split()[0].rstrip(".,;:)")
    name, _, owner = agent.partition("@")
    who = owner.split(".")[-1].lower() if owner else ""
    if not owner or who in OWNERS_CLEARED: return agent
    _masks.setdefault(who, f"owner-{len(_masks) + 2}")
    return f"{name.split('.')[0]}.(masked)@{_masks[who]}"

def git(repo_dir, *a, check=True):
    r = subprocess.run(["git", "-C", repo_dir, *a], capture_output=True, text=True)
    if check and r.returncode: raise RuntimeError(r.stderr.strip()[:300])
    return r.stdout

def fetch(full, cache):
    d = os.path.join(cache, full.replace("/", "__") + ".git")
    if not os.path.isdir(d):
        for br in ("dev", "main"):
            r = subprocess.run(["git", "clone", "-q", "--bare", "--filter=blob:none", "--single-branch", "-b", br,
                                f"https://github.com/{full}.git", d], capture_output=True, text=True)
            if r.returncode == 0: return d, br
        return None, None
    br = git(d, "symbolic-ref", "--short", "HEAD").strip()
    subprocess.run(["git", "-C", d, "fetch", "-q", "origin", f"+{br}:{br}"], capture_output=True)
    return d, br

def iso(t):
    return datetime.datetime.fromisoformat(t.replace("Z", "+00:00")).astimezone(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

def norm_time(s):
    """'2026-12-06T14:16Z' or '2026-12-07 04:10Z' or with seconds -> ISO UTC; None if not a time."""
    m = re.match(r"(\d{4}-\d\d-\d\d)[T ](\d\d:\d\d)(:\d\d)?Z?", s or "")
    return f"{m.group(1)}T{m.group(2)}{m.group(3) or ':00'}Z" if m else None

def commits(d, br, full, since, subjects, paths=False):
    out, cur = [], None
    raw = git(d, "log", br, f"--since={since}", "--format=raw", "--no-renames", *(["--name-only"] if paths else []))
    def close():
        if not cur: return
        msg = "\n".join(cur["msg"]); tr = dict()
        for line in msg.splitlines():
            m = re.match(r"^(Agent|Claude-Session):\s*(.+)$", line.strip())
            if m: tr.setdefault(m.group(1), m.group(2).strip())
        e = {"t": cur["t"], "kind": "commit", "from": mask(tr.get("Agent")), "repo": full, "ref": cur["sha"][:7],
             "sig_header": cur["sig"], "session": (re.search(r"session_[A-Za-z0-9]+", tr.get("Claude-Session", "")) or [None])[0]}
        if subjects: e["summary"] = (msg.strip().splitlines() or [""])[0][:160]
        if paths: e["paths"] = cur["paths"][:40]; e["n_paths"] = len(cur["paths"])
        out.append(e)
    for line in raw.splitlines():
        if line.startswith("commit "):
            close(); cur = {"sha": line.split()[1], "sig": False, "msg": [], "t": None, "paths": []}
        elif cur is not None and line.startswith("committer "):
            p = line.rsplit(" ", 2); ts = int(p[1])
            cur["t"] = datetime.datetime.fromtimestamp(ts, datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
        elif cur is not None and line.startswith("gpgsig"): cur["sig"] = True
        elif cur is not None and line.startswith("    "): cur["msg"].append(line[4:])
        elif cur is not None and paths and line and not re.match(r"^(tree|parent|author|committer|gpgsig|mergetag|encoding) ", line) \
                and not line.startswith(" "): cur["paths"].append(line)
    close()
    return out

def added_in(d, br, path):
    """The commit that added a file: a source reference that does not repeat the file's name (slugs can carry names)."""
    try: out = git(d, "log", br, "--diff-filter=A", "--format=%h %ct", "-1", "--", path).split()
    except RuntimeError: return None, None
    if len(out) < 2: return None, None
    return out[0][:7], datetime.datetime.fromtimestamp(int(out[1]), datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

def safe_ref(d, br, path):
    h, t = added_in(d, br, path)
    return {"ref": h, "ref_time": t, "ref_dir": path.rsplit("/", 1)[0], "ref_id": hashlib.sha1(path.encode()).hexdigest()[:10]}

def show(d, br, path):
    try: return git(d, "show", f"{br}:{path}")
    except RuntimeError: return None

def by_of(s):
    a = AGENT_RE.search(s or "")
    if a: return mask(a.group(1))
    if not s: return None
    if s.strip().startswith("Dinis"): return "Dinis Cruz"
    m = re.match(r"\s*([a-z0-9]+(?:-[a-z0-9]+)*(?:\.[a-z0-9-]+)+)", s)   # "cl-8.maestro gen 11, 11:50Z" -> cl-8.maestro
    if m: return m.group(1)
    return "other"

def status_events(obj, full, path, req):
    ev = []
    for h in obj.get("history", []) or []:
        t = norm_time(h.get("at"))
        if t: ev.append({"t": t, "kind": "request-state", "from": by_of(h.get("by")), "request": req, "state": h.get("state"), "repo": full, "ref": path})
    for h in obj.get("phase_history", []) or []:
        t = norm_time(h.get("at"))
        if t: ev.append({"t": t, "kind": "phase", "from": by_of(h.get("by")), "request": req, "phase": h.get("phase"), "repo": full, "ref": path})
    for h in obj.get("feedback", []) or []:
        t = norm_time(h.get("at"))
        if t: ev.append({"t": t, "kind": "feedback", "from": by_of(h.get("from")), "to": by_of(obj.get("who") or obj.get("owner")), "request": req, "repo": full, "ref": path})
    return ev

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--repos"); ap.add_argument("--cache", default=os.path.expanduser("~/.cache/our-timeline"))
    ap.add_argument("--since", default="2026-11-01"); ap.add_argument("--out", default="timeline.json")
    ap.add_argument("--subjects", action="store_true")
    ap.add_argument("--paths", action="store_true", help="add each commit's file paths (for Gource)")
    a = ap.parse_args()
    repos = [l.strip() for l in open(a.repos)] if a.repos else DEFAULT_REPOS
    repos = [r for r in repos if r and not r.startswith("#")]
    os.makedirs(a.cache, exist_ok=True)
    events, sources = [], []
    for full in repos:
        d, br = fetch(full, a.cache)
        if not d: print("skip (not reachable)", full, file=sys.stderr); continue
        head = git(d, "rev-parse", br).strip()[:7]; sources.append({"repo": full, "branch": br, "head": head})
        cs = commits(d, br, full, a.since, a.subjects, a.paths); events += cs
        files = git(d, "ls-tree", "-r", "--name-only", br).splitlines(); fileset = set(files)
        for p in files:
            if p.endswith("team/pipeline/board.json"):
                b = json.loads(show(d, br, p) or "{}")
                for it in b.get("items", []):
                    obj = {"phase_history": it.get("phase_history"), "feedback": it.get("feedback"), "owner": it.get("owner")}
                    events += [dict(e, kind="board-" + e["kind"], item=it.get("id")) for e in status_events(obj, full, p, it.get("request"))]
            elif re.search(r"(^|/)requests/[^/]+/status\.json$", p):
                try: obj = json.loads(show(d, br, p) or "{}")
                except json.JSONDecodeError: continue
                events += status_events(obj, full, p, obj.get("id") or p.split("/")[-2])
            elif "/outbox/" in p and p.endswith(".md"):
                m = re.match(r".*/factory/([^/]+)/([^/]+)/outbox/(\d{4}-\d\d-\d\d)__to-([^_]+)__(.+)\.md$", p)
                if not m: continue
                if m.group(1).lower().split("-")[0] not in OWNERS_CLEARED: continue   # another owner's folder: left out
                sr = safe_ref(d, br, p)
                # time: the commit that added the letter (to the second); else the file name's day, placed at 12:00Z
                e = {"t": sr["ref_time"] or m.group(3) + "T12:00:00Z", "t_precision": "commit" if sr["ref_time"] else "day",
                     "kind": "message", "from": m.group(2) + ".maestro", "to": m.group(4), "repo": full, **sr}
                if a.subjects: e["summary"] = m.group(5).replace("-", " "); e["path"] = p
                events.append(e)
            elif re.search(r"/factory/([^/]+)/[^/]+/records/[^/]+\.json$", p):
                if p.split("/factory/")[1].split("/")[0].split("-")[0] not in OWNERS_CLEARED: continue
                try: r = json.loads(show(d, br, p) or "{}")
                except json.JSONDecodeError: continue
                t = norm_time(r.get("at"))
                if not t: continue
                e = {"t": t, "kind": "decision", "from": by_of(r.get("requested_by")), "to": by_of(r.get("recorded_by")),
                     "decided_by": by_of(r.get("decided_by")), "on_dinis_behalf": "behalf" in str(r.get("decided_by", "")),
                     "checked_by": by_of((r.get("security") or {}).get("by") if isinstance(r.get("security"), dict) else None),
                     "decision_kind": r.get("kind"), "status": r.get("status"),
                     "sig_file": (p + ".sig") in fileset, "repo": full, **safe_ref(d, br, p)}
                if a.subjects: e["summary"] = str(r.get("item", ""))[:160]; e["path"] = p
                events.append(e)
            elif p.endswith("now.md"):
                txt = show(d, br, p) or ""
                for line in txt.splitlines():
                    m = re.match(r"^- (\d{4}-\d\d-\d\d[ T]\d\d:\d\dZ?):\s*(.*)", line)
                    if not m: continue
                    who = [mask(x) for x in AGENT_RE.findall(m.group(2))]
                    e = {"t": norm_time(m.group(1)), "kind": "now", "from": who[0] if who else None, "mentions": sorted(set(who[1:])), "repo": full, "ref": p}
                    if a.subjects: e["summary"] = m.group(2)[:160]
                    events.append(e)
        print(f"{full}: {len(cs)} commits", file=sys.stderr)
    events = [e for e in events if e.get("t") and e["t"] >= a.since]
    events.sort(key=lambda e: e["t"])
    agents = collections.OrderedDict()
    for e in events:
        for k in ("from", "to"):
            x = e.get(k)
            if not x or "@" not in x: continue
            g = agents.setdefault(x, {"account": x.split(".")[0], "first": e["t"], "last": e["t"], "commits": 0, "repos": set(), "kinds": collections.Counter()})
            g["last"] = e["t"]; g["kinds"][e["kind"]] += 1; g["repos"].add(e["repo"])
            if e["kind"] == "commit" and k == "from": g["commits"] += 1
    for g in agents.values(): g["repos"] = sorted(g["repos"]); g["kinds"] = dict(g["kinds"])
    res = {"generated_at": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"), "since": a.since,
           "sources": sources, "counts": dict(collections.Counter(e["kind"] for e in events)),
           "agents": agents, "events": events}
    json.dump(res, open(a.out, "w"), indent=1, ensure_ascii=False)
    print(f"{len(events)} events, {len(agents)} agents -> {a.out}", file=sys.stderr)

if __name__ == "__main__":
    main()
