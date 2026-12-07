"""Assemble the F-0021 final deck: one HTML deck that plays offline, every clip embedded and linked, plus a PDF fallback.

Usage (from this folder):
  python3 build.py --media <dir with the clip MP4s> --out <dist dir, outside git> [--inline] [--pdf] [--zip]

Reads slots.json (the slide order, clip slots, quotes). For each clip slot whose file is in --media it copies the MP4 to
<out>/media/, takes a poster still at 30% of its length, and records size, SHA-256 and length. A slot whose file is not
there yet renders as a visible PENDING card, so the deck always builds. Outputs:
  <out>/deck.html          the deck; videos at media/<file>, posters at stills/<id>.jpg (send the whole folder)
  <out>/deck-single.html   with --inline: one file, videos and stills inside as data: URIs (large; plays offline)
  <out>/deck.pdf           with --pdf: one page per slide, stills and links in place of video
  <out>/assets.json        what was found, for MANIFEST.md
  <out>.zip                with --zip: the folder, ready to hand to Dinis
Media never goes into git (RELEASES.md): --out should be outside the repository, e.g. the scratchpad.
"""
import argparse, base64, hashlib, html, json, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ap = argparse.ArgumentParser()
ap.add_argument('--media', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--inline', action='store_true')
ap.add_argument('--pdf', action='store_true')
ap.add_argument('--zip', action='store_true')
ap.add_argument('--po', default=None, help='a Production Office clone, so the close slide counts its F-0021 commits too')
ap.add_argument('--assets', default=None, help='folder outside git with the background images named in slots.json (from the vault)')
ap.add_argument('--manifest', action='store_true', help='rewrite the clip table in MANIFEST.md from slots.json and what was measured')
A = ap.parse_args()
media, out = Path(A.media), Path(A.out)
if HERE in out.resolve().parents or out.resolve() == HERE:
    sys.exit('build.py: --out must be outside git (media never goes into the repository)')
cfg = json.loads((HERE / 'slots.json').read_text())
(out / 'media').mkdir(parents=True, exist_ok=True)
(out / 'stills').mkdir(parents=True, exist_ok=True)
E = html.escape


def sha256(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for b in iter(lambda: f.read(1 << 20), b''):
            h.update(b)
    return h.hexdigest()


def probe(p):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=codec_type,width,height',
                        '-of', 'json', str(p)], capture_output=True, text=True, check=True)
    j = json.loads(r.stdout)
    v = next((s for s in j['streams'] if s['codec_type'] == 'video'), {})
    return float(j['format']['duration']), v.get('width'), v.get('height'), any(s['codec_type'] == 'audio' for s in j['streams'])


assets = []
for s in cfg['slides']:
    if s['kind'] != 'clip':
        continue
    src = media / s['file']
    a = {'id': s['id'], 'file': s['file'], 'title': s['title'], 'present': src.is_file()}
    if a['present']:
        dur, w, h, audio = probe(src)
        shutil.copy2(src, out / 'media' / s['file'])
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{dur * 0.3:.2f}', '-i', str(src), '-frames:v', '1',
                        '-vf', 'scale=1920:-2', '-q:v', '3', str(out / 'stills' / f"{s['id']}.jpg")], check=True)
        a.update(size=src.stat().st_size, sha256=sha256(src), seconds=round(dur, 1), width=w, height=h, audio=audio)
    alt = media / s['alt_file'] if s.get('alt_file') else None
    if alt and alt.is_file():
        dur2, _, _, audio2 = probe(alt)
        shutil.copy2(alt, out / 'media' / s['alt_file'])
        a['alt'] = {'file': s['alt_file'], 'size': alt.stat().st_size, 'sha256': sha256(alt), 'seconds': round(dur2, 1), 'audio': audio2}
    if s.get('live'):
        src_html = (HERE / s['live']).resolve()
        page_txt = src_html.read_text()
        data_txt = (src_html.parent / 'data.json').read_text()
        _d = json.loads(data_txt)  # the slide's numbers come from the same data the film draws
        for key in ('sub', 'hook'):
            if s.get(key):
                s[key] = s[key].replace('{commits}', f"{len(_d['commits']):,}").replace('{repos}', str(len(_d['repos'])))
        if '__FC_DATA' in page_txt:
            page_txt = page_txt.replace('<script>', '<script>window.__FC_DATA=' + data_txt.strip() + ';</script><script>', 1)
            (out / 'media' / f"{s['id']}-live.html").write_text(page_txt)
            a['live'] = f"media/{s['id']}-live.html"
        else:
            print(f"  warning: {s['live']} has no window.__FC_DATA hook; live copy skipped")
    assets.append(a)
    s['_asset'] = a
(out / 'assets.json').write_text(json.dumps({'version': cfg['version'], 'assets': assets}, indent=1) + '\n')


def data_uri(p, mime):
    return f'data:{mime};base64,' + base64.b64encode(Path(p).read_bytes()).decode()


# Backgrounds (AI images, Higgsfield): scaled to 1920 wide JPEGs in stills/.
BG = {}
for key, spec in cfg.get('backgrounds', {}).items():
    if key == 'provenance' or not A.assets:
        continue
    src = Path(A.assets) / spec['file']
    if not src.is_file() or sha256(src) != spec['sha256']:
        sys.exit(f"build.py: background {spec['file']} missing from --assets or its sha256 differs from slots.json")
    dst = out / 'stills' / f'bg-{key}.jpg'
    shutil.copy2(src, dst)
    BG[key] = dst


def bg_style(key, inline):
    if key not in BG:
        return ''
    url = data_uri(BG[key], 'image/jpeg') if inline else f'stills/{BG[key].name}'
    return f' style="background-image:url({url})"'


# The verified-commit count for the close slide, from recount.sh, at build time.
_rc = subprocess.run(['bash', str(HERE / 'recount.sh')] + ([A.po] if A.po else []), capture_output=True, text=True)
_first = (_rc.stdout.splitlines() or [''])[0]
import re
_m = re.match(r'C=(\d+) G=(\d+) S=(\d+) T=(.+)$', _first)
if _m and int(_m.group(1)) > 0 and _m.group(1) == _m.group(2):
    VERIFIED = f"{_m.group(2)} of {_m.group(1)}, to {_m.group(4)} UTC"
else:
    VERIFIED = None
    print('  warning: recount.sh did not verify every commit; the close slide drops the verified claim:', _first, _rc.stderr[-300:])
print('  recount:', _first, '(Workshop and Production Office)' if A.po else '(Workshop only)')
for _s in cfg['slides']:
    if _s['kind'] == 'close' and '{VERIFIED}' in _s.get('disclosure', ''):
        scope = "every commit in this deck's folders, in both cells," if A.po else "every commit in this deck's Workshop folder"
        _s['disclosure'] = (_s['disclosure'].replace('every commit for this deck', scope).replace('{VERIFIED}', VERIFIED) if VERIFIED else
                            _s['disclosure'].replace(', every commit for this deck signed and verified ({VERIFIED})', ''))


def bullets(items):  # an item is text, or [text, url] for a linked line
    return ''.join(f'<li><a href="{E(b[1])}">{E(b[0])}</a></li>' if isinstance(b, list) else f'<li>{E(b)}</li>' for b in items)


# The close slide names the speakers from the speakers slide, or the presenter if there is none.
SPEAKERS = ' and '.join(p[0] for s in cfg['slides'] if s['kind'] == 'speakers' for p in s['people']) or cfg['presenter']


def slide_html(s, inline):
    k = s['kind']
    bg = bg_style(s.get('bg', 'text'), inline)
    if k == 'title':
        return f'''<section class="s title"{bg}><h1>{E(s['headline'])}</h1><div class="rule"></div>
<p class="lede">{'<br>'.join(E(b) for b in s['body'])}</p><p class="when">{' · '.join(E(m) for m in s['meta'])}</p>{f'<p class="when"><a href="{E(s["link"][1])}">{E(s["link"][0])}</a></p>' if s.get('link') else ''}</section>'''
    if k == 'text':
        pend = ''.join(f'<div class="pending small-p">PENDING: {E(x)}</div>' for x in s.get('pending', []))
        return f'''<section class="s text"{bg}><div class="kick">{E(s['kick'])}</div><h2>{E(s['headline'])}</h2><div class="rule"></div>
<ul>{bullets(s['bullets'])}</ul>{pend}</section>'''
    if k == 'speakers':
        ppl = ''.join(f'<div class="person"><a class="pname" href="{E(u)}">{E(n)}</a><div class="prole">{E(r)}</div></div>' for n, r, u in s['people'])
        return f'''<section class="s speakers"{bg}><div class="kick">{E(s['kick'])}</div><div class="rule"></div>{ppl}</section>'''
    if k == 'close':
        links = ''.join(f'<li><a href="{E(u)}">{E(t)}</a></li>' for t, u in s['links'])
        return f'''<section class="s close"{bg}><h1>{E(s['headline'])}</h1><div class="rule"></div><p class="who">{E(SPEAKERS)}</p>
<ul class="links">{links}</ul><p class="small">{E(s['disclosure'])}</p></section>'''
    if k == 'quote':
        sub = f'<p class="sub">{E(s["sub"])}</p>' if s.get('sub') else ''
        pre = f'<p class="pre">{E(s["pre"])}</p>' if s.get('pre') else ''
        return f'''<section class="s quote"{bg}>{pre}<blockquote>{E(s['text'])}</blockquote>{sub}<p class="src">{E(s['source'])}</p></section>'''
    if k == 'making-of':
        t, u = s['link']
        return f'''<section class="s text"{bg}><div class="kick">Making of</div><h2>{E(s['title'])}</h2><div class="rule"></div>
<ul>{bullets(s['lines'])}</ul><p class="src"><a href="{E(u)}">{E(t)}</a></p></section>'''
    # clip: full-bleed; the poster carries the section title until it plays
    a = s['_asset']
    over = f'''<div class="over"><div class="kick">{E(s.get('kick', 'Clip ' + s['id']))}</div><h1>{E(s.get('headline', s['title']))}</h1><p class="lede">{E(s.get('sub', ''))}</p>'''
    live = f'<a href="{E(a["live"])}">Open it live</a>' if a.get('live') and not inline else ''
    if not a['present']:
        extra = f'<p class="meta">{live}</p>' if live else ''
        if s.get('poster'):
            pst = out / 'stills' / f"{s['id']}-poster.jpg"
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str((HERE / s['poster']).resolve()), '-q:v', '3', str(pst)], check=True)
            bg = f' style="background-image:url({data_uri(pst, "image/jpeg") if inline else "stills/" + pst.name})"'
        return f'''<section class="s clip"{bg}>{over}<div class="pending small-p">PENDING: {E(s['file'])} from {E(s['owner'])}</div>{extra}</div></section>'''
    play = a['alt']['file'] if s.get('play') == 'narrated' and a.get('alt') else s['file']  # which version the slide plays
    vsrc = data_uri(out / 'media' / play, 'video/mp4') if inline else f"media/{play}"
    poster = data_uri(out / 'stills' / f"{s['id']}.jpg", 'image/jpeg') if inline else f"stills/{s['id']}.jpg"
    links = [f'{a["seconds"]:.0f} s']
    if not inline:
        links.append(f'<a href="media/{E(s["file"])}">{"silent" if not a["audio"] else "clip"}</a>')
        if a.get('alt'):
            links.append(f'<a href="media/{E(a["alt"]["file"])}">narrated</a>')
    if live:
        links.append(live)
    rel = cfg['links'].get('release')
    if rel:
        links.append(f'<a href="{E(rel)}">online copy</a>')
    return f'''<section class="s clip"><video preload="metadata" playsinline poster="{poster}" src="{vsrc}"></video>
<img class="still" alt="Still from {E(s['title'])}" src="{poster}">{over}<p class="meta">▶ click or press P to play · {' · '.join(links)}</p></div></section>'''


CSS = '''
:root{--bg:#07060c;--fg:#fff;--mute:#c4c4d6;--mag:#d81ebf;--teal:#4b7caa;--tealhi:#7fb2e0;--amber:#ffbf47}
*{box-sizing:border-box}html,body{margin:0;height:100%;background:#000;color:var(--fg);font-family:Arial,Helvetica,sans-serif}
#stage{position:fixed;inset:0;display:flex;align-items:center;justify-content:center}
.deck{width:1920px;height:1080px;flex:none;position:relative;transform-origin:center}
.s{position:absolute;inset:0;padding:120px 200px;background:var(--bg) center/cover no-repeat;display:none;flex-direction:column;justify-content:center}
.s.on{display:flex}
h1{font-size:104px;line-height:1.08;margin:0 0 30px}h2{font-size:80px;line-height:1.12;margin:0 0 20px}
.kick{color:var(--tealhi);text-transform:uppercase;letter-spacing:.15em;font-size:32px;margin-bottom:28px}
.rule{width:240px;height:8px;background:var(--mag);margin:20px 0 50px}
.lede{font-size:48px;color:var(--mute);max-width:1500px;margin:0 0 40px;line-height:1.3}
.who{font-size:52px;margin:0 0 14px}.when,.src,.small{color:var(--mute);font-size:32px}
.text ul,.close ul{font-size:46px;line-height:1.35;margin:0;padding-left:50px;max-width:1520px}.text li{margin-bottom:24px}
.text li::marker{color:var(--mag)}
.close ul{list-style:none;padding:0;font-size:40px}.close li{margin-bottom:16px}.close .small{max-width:1500px;line-height:1.4;margin-top:40px}
.person{margin:0 0 56px}.pname{font-size:88px;font-weight:bold;color:var(--fg);text-decoration:none}.prole{font-size:44px;color:var(--mute);margin-top:10px}
.quote{align-items:center;text-align:center}
.quote blockquote{font-size:112px;line-height:1.12;margin:0 0 50px;max-width:1600px;font-weight:bold}
.quote .sub{font-size:52px;color:var(--mute);margin:0 0 50px;max-width:1450px;line-height:1.3}.quote .src{font-size:30px}.quote .pre{font-size:48px;color:var(--mute);margin:0 0 40px}
.pending{border:3px dashed var(--teal);color:var(--mute);font-size:32px;padding:18px 28px;margin:16px 0;max-width:1300px;background:rgba(7,6,12,.6)}
.clip{padding:0;justify-content:flex-end;background-color:#000}
.clip video,.clip .still{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}.clip .still{display:none}
.clip .over{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:0 200px 90px;background:linear-gradient(to top,rgba(4,3,8,.94) 0,rgba(4,3,8,.82) 45%,rgba(4,3,8,.6) 100%)}
.clip .over h1{font-size:96px}.clip .over .lede{margin-bottom:24px}
.clip:not([style]) .over{transition:opacity .4s}.clip.playing .over{opacity:0;pointer-events:none}
.meta{color:var(--mute);font-size:30px;margin:10px 0 0}
a{color:var(--tealhi)}
#n{position:fixed;right:16px;bottom:10px;color:#666;font-size:14px}
@media print{@page{size:1920px 1080px;margin:0}html,body{background:var(--bg)}#stage{position:static;display:block}#n{display:none}
.deck{transform:none!important;width:1920px;height:auto}
.s{display:flex!important;position:relative;width:1920px;height:1080px;break-after:page;overflow:hidden;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.clip video{display:none}.clip .still{display:block}.clip .meta{display:none}
.clip .over{background:linear-gradient(to top,rgba(4,3,8,.97) 0,rgba(4,3,8,.92) 55%,rgba(4,3,8,.82) 100%)}
a[href^="http"]::after{content:" (" attr(href) ")";font-size:24px;color:var(--mute);word-break:break-all}}
'''

JS = '''
const S=[...document.querySelectorAll('.s')];let i=0;
function fit(){const d=document.querySelector('.deck');d.style.transform='scale('+Math.min(innerWidth/1920,innerHeight/1080)+')'}
function stop(){S[i].querySelectorAll('video').forEach(v=>v.pause());S[i].classList.remove('playing')}
function go(k){stop();S[i].classList.remove('on');i=Math.max(0,Math.min(S.length-1,k));
S[i].classList.add('on');document.getElementById('n').textContent=(i+1)+' / '+S.length;history.replaceState(null,'','#'+(i+1))}
function toggle(){const v=S[i].querySelector('video');if(!v)return;if(v.paused){v.play();S[i].classList.add('playing')}else{v.pause();S[i].classList.remove('playing')}}
document.querySelectorAll('.clip video').forEach(v=>{v.addEventListener('ended',()=>v.closest('.s').classList.remove('playing'))});
document.querySelectorAll('.clip').forEach(c=>c.addEventListener('click',e=>{if(e.target.closest('a'))return;toggle()}));
addEventListener('keydown',e=>{if(['ArrowRight','PageDown','ArrowDown'].includes(e.key))go(i+1);else if(['ArrowLeft','PageUp','ArrowUp'].includes(e.key))go(i-1);
else if(e.key==='Home')go(0);else if(e.key==='End')go(S.length-1);else if(e.key==='f')document.documentElement.requestFullscreen?.();
else if(e.key==='p'||e.key==='P'||e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}});
addEventListener('resize',fit);addEventListener('hashchange',()=>{const k=(parseInt(location.hash.slice(1))||1)-1;if(k!==i)go(k)});fit();go((parseInt(location.hash.slice(1))||1)-1);
'''


def page(inline):
    body = '\n'.join(slide_html(s, inline) for s in cfg['slides'])
    return f'''<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(cfg['title'])} ({E(cfg['version'])})</title><style>{CSS}</style></head><body>
<div id="stage"><div class="deck">{body}</div></div><div id="n"></div>
<script>{JS}</script></body></html>'''


(out / 'deck.html').write_text(page(False))
if A.inline:
    (out / 'deck-single.html').write_text(page(True))
if A.pdf:
    subprocess.run(['node', str(HERE / 'pdf.cjs'), str(out / 'deck.html'), str(out / 'deck.pdf')], check=True)
    import re as _re  # pin the PDF's dates (same length, so its byte offsets stay valid) for byte-identical rebuilds
    _pdf = (out / 'deck.pdf').read_bytes()
    _pdf = _re.sub(rb"/(CreationDate|ModDate) \(D:\d{14}\+00'00'\)", lambda m: b'/' + m.group(1) + b" (D:20261208143000+00'00')", _pdf)
    (out / 'deck.pdf').write_bytes(_pdf)
if A.zip:  # fixed timestamps and order, so two builds of the same inputs give the same zip
    import zipfile
    with zipfile.ZipFile(f'{out}.zip', 'w', zipfile.ZIP_STORED) as z:
        for f in sorted(p for p in out.rglob('*') if p.is_file()):
            zi = zipfile.ZipInfo(f'{out.name}/{f.relative_to(out).as_posix()}', date_time=(2026, 12, 8, 14, 30, 0))
            zi.external_attr = 0o644 << 16
            with open(f, 'rb') as fh:
                z.writestr(zi, fh.read())
if A.manifest:
    rows = ['| Slot | File | Maker | Source commit | SHA-256 | Size | Length | Credits | AI voice / music disclosure | Cost-log line (../COSTS.md) | Status |',
            '|---|---|---|---|---|---|---|---|---|---|---|']
    for s in cfg['slides']:
        if s['kind'] != 'clip':
            continue
        a = s['_asset']
        got = a['present']
        rows.append('| ' + ' | '.join([
            f"{s['id']} {s['title']}", s['file'], s['owner'], s.get('commit', ''),
            f"`{a['sha256']}`" if got else '', f"{a['size']:,} B" if got else '', f"{a['seconds']} s, {a['width']}x{a['height']}" + (', sound' if a['audio'] else ', silent') if got else '',
            s.get('credits', ''), s.get('disclosure', ''), s.get('cost', ''), s.get('status', 'in' if got else 'pending')]) + ' |')
        if a.get('alt'):
            b = a['alt']
            rows.append('| ' + ' | '.join([f"{s['id']} narrated", b['file'], s['owner'], s.get('commit', ''), f"`{b['sha256']}`", f"{b['size']:,} B",
                f"{b['seconds']} s" + (', sound' if b['audio'] else ', silent'), '', 'see row above', '', s.get('status', 'in')]) + ' |')
    m = (HERE / 'MANIFEST.md').read_text()
    a0, a1 = m.index('<!-- clips:start -->'), m.index('<!-- clips:end -->')
    (HERE / 'MANIFEST.md').write_text(m[:a0] + '<!-- clips:start -->\n' + '\n'.join(rows) + '\n' + m[a1:])
have = sum(a['present'] for a in assets)
print(f"built {cfg['version']}: {have}/{len(assets)} clips present -> {out}")
for a in assets:
    print(f"  {a['id']:4} {'OK ' if a['present'] else '-- '} {a['file']}" + (f"  {a['seconds']} s  {a['size']} B  {a['sha256'][:16]}" if a['present'] else ''))
