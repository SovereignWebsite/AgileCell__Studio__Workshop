#!/usr/bin/env python3
"""Turn timeline.json (from extract-timeline.py --paths) into logs for Gource and Logstalgia.

Usage: python3 -I to-gource.py timeline.json [--since 2026-12-06T14:00:00Z] [--until ...] [--prefix-repo]
Writes, next to timeline.json:
  gource.log      timestamp|agent|A or M|repo/path|colour   (Gource custom log; one line per file an agent commit touched,
                  plus one line per message, decision and phase event, as a touch of a "requests/<id>" or "messages/<to>" leaf
                  by the agent who sent it, so handovers show as two agents visiting the same leaf)
  captions.log    timestamp|caption   (Gource --caption-file: request state changes and Dinis's decisions)
  logstalgia.log  timestamp|from|/to/what|code|size|success|colour|||vhost   (one ball per message, decision, phase, feedback)
Colours are by team (workshop, services, maestro, production-office, ...), so each team is one hue. Formats from the Gource and Logstalgia
READMEs (https://github.com/acaudwell/Gource, https://github.com/acaudwell/Logstalgia).
Example render (Gource 0.5x): xvfb-run -a -s "-screen 0 1920x1080x24" gource gource.log --caption-file captions.log -s 6 --hide dirnames,filenames,mouse,progress \\
  --title "Our agents, 6 to 7 Dec 2026" -1920x1080 -o - | ffmpeg -y -r 60 -f image2pipe -vcodec ppm -i - -pix_fmt yuv420p out.mp4
"""
import json, sys, os, re, hashlib, datetime, argparse
ap = argparse.ArgumentParser(); ap.add_argument("timeline"); ap.add_argument("--since", default=""); ap.add_argument("--until", default="9")
a = ap.parse_args()
r = json.load(open(a.timeline)); out = os.path.dirname(os.path.abspath(a.timeline))
PALETTE = ["E6194B", "3CB44B", "FFE119", "4363D8", "F58231", "911EB4", "46F0F0", "F032E6", "BCF60C", "FABEBE", "008080", "E6BEFF"]
def colour(agent):
    """By team: the part after the account (cl-4.workshop.x -> workshop; cl-3.maestro -> maestro), so each team is one hue."""
    parts = (agent or "unknown").split("@")[0].split(".")
    team = parts[1] if len(parts) > 1 and parts[0].startswith(("cl-", "account-")) else parts[0]
    team = team.split("-gen")[0]
    return PALETTE[int(hashlib.md5(team.encode()).hexdigest(), 16) % len(PALETTE)]
def ts(t): return int(datetime.datetime.fromisoformat(t.replace("Z", "+00:00")).timestamp())
def short(agent): return (agent or "unsigned").split("@")[0]
g, caps, lg = [], [], []
for e in r["events"]:
    if not (a.since <= e["t"] <= a.until): continue
    if e.get("t_precision") == "day": continue   # letters dated to the day only: no honest place on a minute clock
    t, who, repo = ts(e["t"]), short(e.get("from")), e["repo"].split("/")[-1]
    k = e["kind"]
    if k == "commit" and e.get("from"):
        for p in e.get("paths", []) or [e.get("ref")]:
            g.append(f"{t}|{who}|M|{repo}/{p}|{colour(e.get('from'))}")
    elif k in ("message", "decision", "phase", "board-phase", "request-state", "feedback", "board-feedback"):
        leaf = f"requests/{e['request']}" if e.get("request") else f"messages/{short(e.get('to'))}"
        if e.get("from"): g.append(f"{t}|{who}|M|{leaf}/{k}|{colour(e.get('from'))}")
        if e.get("to") and "@" in str(e.get("to")): g.append(f"{t + 1}|{short(e['to'])}|M|{leaf}/{k}|{colour(e['to'])}")
        to = short(e.get("to")) if e.get("to") else (e.get("request") or "board")
        code = {"decision": 200, "message": 202, "feedback": 409}.get(k.replace("board-", ""), 201)
        lg.append(f"{t}|{who}|/{to}/{k}|{code}|1000|1|{colour(e.get('from'))}|||{to}")
        if k == "request-state" or (k == "decision" and e.get("decided_by") == "Dinis Cruz"):
            caps.append(f"{t}|{e.get('request') or ''} {e.get('state') or 'decision by Dinis'}".strip())
for name, rows in (("gource.log", g), ("captions.log", caps), ("logstalgia.log", lg)):
    rows.sort(key=lambda x: int(x.split("|")[0]))
    open(os.path.join(out, name), "w").write("\n".join(rows) + "\n")
    print(name, len(rows), file=sys.stderr)
