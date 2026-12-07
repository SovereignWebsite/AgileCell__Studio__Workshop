#!/usr/bin/env python3
"""F-0024 deliverable 1: inventory of every web piece (cl-4.workshop.researcher@dinis).

Usage: python3 -I inventory.py repos.txt out.json [--cache DIR]
For each owner/name in repos.txt (shallow clone of dev, else main; blobs over 2 MB skipped):
  - last commit: time, short id, Agent: trailer;
  - site/CNAME and the live check: HTTPS GET of https://<CNAME>/ (status, or curl's error), and of the
    GitHub Pages address https://<owner>.github.io/<repo>/;
  - .github/workflows: pages workflow present or not;
  - every site/**/*.html: <title>, Open Graph (og:title, og:description, og:image, og:url) and Twitter
    (twitter:card, twitter:title, twitter:description, twitter:image) tags present or missing;
  - internal links (href/src not http(s), mailto, tel, data, #) resolved inside site/: missing targets;
  - HTML outside site/ (count and sample), and for delivery repositories the standard files (request, status,
    scope, flow, replicate, definition of done, consent, sources, models, delivery.json, making-of, result, outputs);
  - for delivery repositories: the F-0024 template's own check.mjs run on site/ (--template-check PATH), and
    pages.yml present; for every repository, a scan of site/ for media files, key-like strings and, in HTML text, Dinis followed
    by words in typographic quotes (a heuristic: a hit needs a human look, it is not a finding by itself);
  - README.md: present, title, ## headings, and whether it names the live address, a "start here" or
    replicate section, and a licence.
Owner for routing: the cell's lead (cell.json) where there is one, else the agent id with most commits since
30 Nov (Agent: trailers). Broken links in pages under design/, mock/ or drafts/ folders, or named mock*.html, are
counted apart as mock-up links. No TLS check is skipped: a certificate error is reported as found. Everything here is read from public
repositories and public addresses.
"""
import json, os, re, subprocess, sys, html, urllib.parse, datetime

OG = ["og:title", "og:description", "og:image", "og:url"]
TW = ["twitter:card", "twitter:title", "twitter:description", "twitter:image"]

def sh(*a, cwd=None):
    r = subprocess.run(a, cwd=cwd, capture_output=True, text=True)
    return r.returncode, r.stdout, r.stderr

def clone(full, cache):
    d = os.path.join(cache, full.replace("/", "__"))
    if os.path.isdir(os.path.join(d, ".git")):
        sh("git", "-C", d, "fetch", "-q", "--shallow-since=2026-11-30", "origin"); sh("git", "-C", d, "reset", "-q", "--hard", "FETCH_HEAD"); return d
    for br in ("dev", "main"):
        rc, _, _ = sh("git", "clone", "-q", "--shallow-since=2026-11-30", "--filter=blob:limit=2m", "-b", br,
                      f"https://github.com/{full}.git", d)
        if rc == 0: return d
    return None

def live(url):
    rc, out, err = sh("curl", "-sS", "-o", "/dev/null", "-w", "%{http_code}", "--max-time", "20", "-L", url)
    code = out.strip()
    if code and code != "000": return code
    msg = (err.strip().splitlines() or ["no answer"])[0]
    return "error: " + re.sub(r"^curl: \(\d+\) ", "", msg)[:120]

def meta(page):
    tags = {}
    for m in re.finditer(r"<meta\b[^>]*>", page, re.I):
        t = m.group(0)
        k = re.search(r'(?:property|name)\s*=\s*["\']([^"\']+)["\']', t, re.I)
        v = re.search(r'content\s*=\s*["\']([^"\']*)["\']', t, re.I)
        if k: tags[k.group(1).lower()] = html.unescape(v.group(1)) if v else ""
    return tags

def links(page):
    for m in re.finditer(r'\b(?:href|src)\s*=\s*["\']([^"\']+)["\']', page, re.I):
        u = m.group(1).strip()
        if re.match(r"^(https?:|mailto:|tel:|data:|javascript:|#|//|\{|\$)", u, re.I): continue
        yield u

def resolve(site, page_rel, u):
    p = urllib.parse.urlparse(u).path
    if not p: return True
    p = urllib.parse.unquote(p)
    base = "" if p.startswith("/") else os.path.dirname(page_rel)
    t = os.path.normpath(os.path.join(site, base, p.lstrip("/")))
    if not t.startswith(os.path.normpath(site)): return True       # outside site/: not checked
    return os.path.isfile(t) or os.path.isfile(os.path.join(t, "index.html")) or os.path.isfile(t + ".html")

MEDIA = (".mp4", ".mov", ".webm", ".mkv", ".mp3", ".wav", ".m4a", ".aac", ".flac", ".ogg", ".zip")
KEYPAT = re.compile(r"(#key=|[#&?]k=[A-Za-z0-9_-]{16,}|vault[_ -]?key\s*[:=]\s*\S{12,}|sgit[_-]?key\s*[:=]|BEGIN [A-Z ]*PRIVATE KEY)", re.I)
QUOTE = re.compile(r"Dinis(?: Cruz)?[^<>]{0,80}?(?:\u201c|&ldquo;)(?P<q>[^\u201d<]{12,})", re.I)   # typographic quotes only

def private_scan(site):
    """Under site/: media files, key-like strings, and Dinis followed by a quotation (heuristic)."""
    media, keys, quotes = [], [], []
    for root, _, files in os.walk(site):
        for f in files:
            p = os.path.join(root, f); rel = os.path.relpath(p, site)
            if f.lower().endswith(MEDIA): media.append(rel)
            if f.lower().endswith((".html", ".json", ".md", ".js", ".txt")):
                s = open(p, encoding="utf-8", errors="replace").read()
                if KEYPAT.search(s): keys.append(rel)
                if f.endswith(".html") and QUOTE.search(re.sub(r"<[^>]+>", " ", s)): quotes.append(rel)
    return {"media": media[:20], "media_n": len(media), "key_like": keys[:20], "dinis_quoted": quotes[:20]}

def template_check(d, check_js):
    site = os.path.join(d, "site")
    if not (check_js and os.path.isdir(site) and any(f.endswith(".html") for f in os.listdir(site))):
        return {"ran": False, "why": "no site/ pages"}
    rc, out, err = sh("node", check_js, site, d)
    lines = [l for l in (out + err).splitlines() if l.strip()]
    return {"ran": True, "pass": rc == 0, "problems_n": max(0, len(lines) - 1) if rc else 0, "first": lines[:6]}

def readme(d):
    f = os.path.join(d, "README.md")
    if not os.path.isfile(f): return {"present": False}
    s = open(f, encoding="utf-8", errors="replace").read()
    heads = re.findall(r"^#{2,3}\s+(.+)$", s, re.M)
    title = (re.findall(r"^#\s+(.+)$", s, re.M) or [""])[0]
    return {"present": True, "title": title[:100], "lines": s.count("\n"), "headings": heads[:20],
            "names_live_address": bool(re.search(r"https://[a-z0-9.-]+\.sovereignweb\.site|\.github\.io", s)),
            "start_or_replicate": bool(re.search(r"start here|replicat|how to (use|run)|take (it )?over", s, re.I)),
            "licence": bool(re.search(r"licen[cs]e", s, re.I))}

def main():
    repos = [l.strip() for l in open(sys.argv[1]) if l.strip() and not l.startswith("#")]
    check_js = sys.argv[sys.argv.index("--template-check") + 1] if "--template-check" in sys.argv else None
    out = sys.argv[2]; cache = sys.argv[sys.argv.index("--cache") + 1] if "--cache" in sys.argv else "/tmp/inv-cache"
    os.makedirs(cache, exist_ok=True); rows = []
    for full in repos:
        d = clone(full, cache)
        if not d: rows.append({"repo": full, "error": "not cloned"}); continue
        rc, log, _ = sh("git", "-C", d, "log", "-1", "--format=%cI%x1f%h%x1f%(trailers:key=Agent,valueonly,separator=;)")
        t, h, ag = (log.strip().split("\x1f") + ["", "", ""])[:3]
        br = sh("git", "-C", d, "rev-parse", "--abbrev-ref", "HEAD")[1].strip()
        site = os.path.join(d, "site")
        cname = open(os.path.join(site, "CNAME")).read().strip() if os.path.isfile(os.path.join(site, "CNAME")) else None
        owner, name = full.split("/")
        wf = os.path.join(d, ".github", "workflows")
        pages_wf = sorted(f for f in os.listdir(wf) if "page" in f.lower()) if os.path.isdir(wf) else []
        pages, broken = [], []
        if os.path.isdir(site):
            for root, _, files in os.walk(site):
                for f in files:
                    if not f.endswith(".html"): continue
                    p = os.path.join(root, f); rel = os.path.relpath(p, site)
                    s = open(p, encoding="utf-8", errors="replace").read()
                    m = meta(s); ttl = re.search(r"<title[^>]*>(.*?)</title>", s, re.I | re.S)
                    pages.append({"page": rel, "title": html.unescape(ttl.group(1).strip())[:100] if ttl else None,
                                  "missing_og": [k for k in OG if k not in m], "missing_twitter": [k for k in TW if k not in m]})
                    mock = bool(re.search(r"(^|/)(design|mock|mocks|drafts?)/|mock[^/]*\.html$", rel, re.I))
                    for u in set(links(s)):
                        if not resolve(site, rel, u): broken.append({"page": rel, "link": u[:160], "mockup": mock})
        outside = []
        for root, dirs, files in os.walk(d):
            dirs[:] = [x for x in dirs if x not in (".git", "site", "node_modules")]
            outside += [os.path.relpath(os.path.join(root, f), d) for f in files if f.endswith(".html")]
        std = ["request.json", "status.json", "scope.md", "flow.md", "replicate.md", "definition-of-done.md",
               "consent.json", "sources.json", "models.json", "delivery.json", "making-of", "result", "outputs"]
        idx = next((p for p in pages if p["page"] == "index.html"), None)
        desc = None
        if idx and os.path.isfile(os.path.join(site, "index.html")):
            desc = meta(open(os.path.join(site, "index.html"), encoding="utf-8", errors="replace").read()).get("description")
        cl = sh("git", "-C", d, "log", "--since=2026-11-30", "--format=%(trailers:key=Agent,valueonly,separator=;)")[1]
        import collections
        cnt = collections.Counter(x.strip().split(" ")[0] for x in cl.splitlines() if x.strip())
        cellf = os.path.join(d, "cell.json")
        lead = json.load(open(cellf)).get("lead") if os.path.isfile(cellf) else None
        rows.append({"repo": full, "branch": br, "cell_lead": lead,
                     "main_committer_since_30_nov": (cnt.most_common(1) or [[None]])[0][0],
                     "committers_since_30_nov": len(cnt), "last_commit": {"at": t, "id": h, "agent": ag or None},
                     "cname": cname, "live_cname": live(f"https://{cname}/") if cname else None,
                     "github_io": f"https://{owner.lower()}.github.io/{name}/", "live_github_io": live(f"https://{owner.lower()}.github.io/{name}/"),
                     "pages_workflow": pages_wf, "site_dir": os.path.isdir(site),
                     "home_title": idx["title"] if idx else None, "home_description": (desc or "")[:200] or None,
                     "pages": len(pages), "pages_missing_og": sum(1 for p in pages if p["missing_og"]),
                     "pages_missing_twitter": sum(1 for p in pages if p["missing_twitter"]),
                     "pages_detail": [p for p in pages if p["missing_og"] or p["missing_twitter"]][:50],
                     "html_outside_site": len(outside), "html_outside_sample": sorted(outside)[:8],
                     "delivery_files": {k: os.path.exists(os.path.join(d, k)) for k in std} if "Site__Delivery__" in full else None,
                     "pages_yml": os.path.isfile(os.path.join(d, ".github", "workflows", "pages.yml")),
                     "template_check": template_check(d, check_js) if "Site__Delivery__" in full else None,
                     "private_scan": private_scan(site) if os.path.isdir(site) else None,
                     "broken_links": len(broken), "broken_on_real_pages": sum(1 for b in broken if not b["mockup"]),
                     "broken_in_mockups": sum(1 for b in broken if b["mockup"]), "broken_detail": broken[:50], "readme": readme(d)})
        print(full, rows[-1].get("live_cname"), rows[-1]["pages"], "pages", rows[-1]["broken_links"], "broken", file=sys.stderr)
    json.dump({"made": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
               "made_by": "cl-4.workshop.researcher@dinis, productions/f-0024/inventory/inventory.py", "rows": rows},
              open(out, "w"), indent=1, ensure_ascii=False)

main()
