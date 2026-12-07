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
                        '-vf', 'scale=1280:-2', '-q:v', '3', str(out / 'stills' / f"{s['id']}.jpg")], check=True)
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
        call = "fetch('data.json').then(r => r.json())"
        if call in page_txt:
            page_txt = page_txt.replace(call, 'Promise.resolve(' + data_txt.strip() + ')')
            (out / 'media' / f"{s['id']}-live.html").write_text(page_txt)
            a['live'] = f"media/{s['id']}-live.html"
        else:
            print(f"  warning: {s['live']} no longer loads data.json the way build.py expects; live copy skipped")
    assets.append(a)
    s['_asset'] = a
(out / 'assets.json').write_text(json.dumps({'version': cfg['version'], 'assets': assets}, indent=1) + '\n')


def data_uri(p, mime):
    return f'data:{mime};base64,' + base64.b64encode(Path(p).read_bytes()).decode()


def bullets(items, cls=''):
    return ''.join(f'<li class="{cls}">{E(b)}</li>' for b in items)


def slide_html(s, n, inline):
    k = s['kind']
    if k == 'title':
        return f'''<section class="s title"><h1>{E(s['headline'])}</h1><div class="rule"></div>
<p class="lede">{'<br>'.join(E(b) for b in s['body'])}</p><p class="who">{E(cfg['presenter'])}</p><p class="when">{' · '.join(E(m) for m in s['meta'])}</p></section>'''
    if k == 'section':
        return f'''<section class="s section"><div class="kick">{E(s['kick'])}</div><h1>{E(s['headline'])}</h1><div class="rule"></div><p class="lede">{E(s['sub'])}</p></section>'''
    if k == 'text':
        pend = ''.join(f'<div class="pending small-p">PENDING: {E(x)}</div>' for x in s.get('pending', []))
        q = f'<p class="q">For the room: {E(s["question"])}</p>' if s.get('question') else ''
        return f'''<section class="s text"><div class="kick">{E(s['kick'])}</div><h2>{E(s['headline'])}</h2><div class="rule"></div>
<ul>{bullets(s['bullets'])}</ul>{pend}{q}</section>'''
    if k == 'close':
        links = ''.join(f'<li><a href="{E(u)}">{E(t)}</a></li>' for t, u in s['links'])
        return f'''<section class="s close"><h1>{E(s['headline'])}</h1><div class="rule"></div><p class="who">{E(cfg['presenter'])}</p>
<ul class="links">{links}</ul><p class="small">{E(s['disclosure'])}</p></section>'''
    if k == 'quote':
        sub = f'<p class="sub">{E(s["sub"])}</p>' if s.get('sub') else ''
        return f'''<section class="s quote"><blockquote>{E(s['text'])}</blockquote>{sub}<p class="src">{E(s['source'])}</p></section>'''
    if k == 'making-of':
        if not s.get('lines'):
            return f'''<section class="s pending-slide"><div class="kick">Making of</div><h2>{E(s['title'])}</h2>
<div class="pending">PENDING: the making-of page, from {E(s['owner'])}</div></section>'''
        t, u = s['link']
        return f'''<section class="s text"><div class="kick">Making of</div><h2>{E(s['title'])}</h2><div class="rule"></div>
<ul>{bullets(s['lines'])}</ul><p class="src"><a href="{E(u)}">{E(t)}</a></p></section>'''
    a = s['_asset']
    head = f'''<div class="kick">Clip {E(s['id'])}</div><h2>{E(s['title'])}</h2>'''
    live = f' · <a href="{E(a["live"])}">open it live (offline, in the browser)</a>' if a.get('live') and not inline else ''
    if not a['present']:
        lv = f'<p class="meta">{live[3:]}</p>' if live else ''
        return f'''<section class="s clip">{head}<div class="frame pending">PENDING: {E(s['file'])} from {E(s['owner'])}<br><span>{E(s['hook'])}</span></div>{lv}</section>'''
    vsrc = data_uri(out / 'media' / s['file'], 'video/mp4') if inline else f"media/{s['file']}"
    poster = data_uri(out / 'stills' / f"{s['id']}.jpg", 'image/jpeg') if inline else f"stills/{s['id']}.jpg"
    rel = cfg['links'].get('release')
    online = f' · <a href="{E(rel)}">online copy</a>' if rel else ''
    link = f'<a href="media/{E(s["file"])}">{E(s["file"])}</a>' if not inline else E(s['file'])
    if a.get('alt') and not inline:
        link += f' · <a href="media/{E(a["alt"]["file"])}">narrated version</a>'
    return f'''<section class="s clip">{head}<div class="frame"><video controls preload="metadata" playsinline poster="{poster}" src="{vsrc}"></video>
<img class="still" alt="Still from clip {E(s['id'])}: {E(s['title'])}" src="{poster}"></div>
<p class="meta">{a['seconds']:.0f} s · {link}{live}{online}</p></section>'''


CSS = '''
:root{--bg:#0b0b14;--fg:#fff;--mute:#b4b4c8;--mag:#d81ebf;--teal:#4b7caa;--tealhi:#7fb2e0;--amber:#ffbf47}
*{box-sizing:border-box}html,body{margin:0;height:100%;background:#000;color:var(--fg);font-family:Arial,Helvetica,sans-serif}
#stage{position:fixed;inset:0;display:flex;align-items:center;justify-content:center}
.deck{width:1920px;height:1080px;flex:none;position:relative;transform-origin:center}
.s{position:absolute;inset:0;padding:110px 140px;background:var(--bg);display:none;flex-direction:column;justify-content:center}
.s.on{display:flex}
h1{font-size:110px;margin:0 0 30px}h2{font-size:72px;margin:0 0 30px}
.kick{color:var(--tealhi);text-transform:uppercase;letter-spacing:.15em;font-size:30px;margin-bottom:24px}
.rule{width:220px;height:6px;background:var(--mag);margin:10px 0 40px}
.who{font-size:44px;margin:0 0 10px}.when,.meta,.src,.small{color:var(--mute);font-size:30px}
.clip{justify-content:flex-start;padding-top:44px}.clip h2{font-size:52px;margin-bottom:16px}.clip .kick{margin-bottom:10px}
.frame{width:1440px;height:810px;align-self:center;background:#12121e;position:relative}
.frame video{width:100%;height:100%;display:block;background:#000}.still{display:none}
.pending{border:3px dashed var(--teal);color:var(--mute);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-size:40px;padding:40px}
.pending span{font-size:30px;margin-top:20px;color:var(--tealhi)}
.pending-slide .pending{height:600px}
.lede{font-size:44px;color:var(--mute);max-width:1500px;margin:0 0 40px;line-height:1.3}
.text ul,.close ul{font-size:46px;line-height:1.35;margin:0;padding-left:50px;max-width:1600px}.text li{margin-bottom:22px}
.text li::marker,.close li::marker{color:var(--mag)}
.quote .sub{font-size:48px;color:var(--mute);margin:0 0 50px 72px;max-width:1500px;line-height:1.3}.quote .src{margin-left:72px;font-size:24px}
.q{font-size:36px;color:var(--amber);margin-top:40px}.pending.small-p{font-size:30px;padding:16px 24px;margin:16px 0;align-items:flex-start;max-width:1200px}
.close ul{list-style:none;padding:0;font-size:38px}.close li{margin-bottom:14px}
.meta{margin:18px 0 0;align-self:center}
.quote blockquote{font-size:96px;line-height:1.15;margin:0 0 40px;border-left:12px solid var(--mag);padding-left:60px}
a{color:var(--tealhi)}
#n{position:fixed;right:16px;bottom:10px;color:#666;font-size:14px}
@media print{@page{size:1920px 1080px;margin:0}html,body{background:var(--bg)}#stage{position:static;display:block}#n{display:none}
.deck{transform:none!important;width:1920px;height:auto}
.s{display:flex!important;position:relative;width:1920px;height:1080px;break-after:page;overflow:hidden}
.frame video{display:none}.still{display:block;width:100%;height:100%;object-fit:contain}
a[href^="http"]::after{content:" (" attr(href) ")";font-size:22px;color:var(--mute);word-break:break-all}}
'''

JS = '''
const S=[...document.querySelectorAll('.s')];let i=0;
function fit(){const d=document.querySelector('.deck');d.style.transform='scale('+Math.min(innerWidth/1920,innerHeight/1080)+')'}
function go(k){S[i].classList.remove('on');S[i].querySelectorAll('video').forEach(v=>v.pause());i=Math.max(0,Math.min(S.length-1,k));
S[i].classList.add('on');document.getElementById('n').textContent=(i+1)+' / '+S.length;history.replaceState(null,'','#'+(i+1))}
addEventListener('keydown',e=>{if(['ArrowRight','PageDown','ArrowDown'].includes(e.key))go(i+1);else if(['ArrowLeft','PageUp','ArrowUp'].includes(e.key))go(i-1);
else if(e.key==='Home')go(0);else if(e.key==='End')go(S.length-1);else if(e.key==='f')document.documentElement.requestFullscreen?.();
else if(e.key==='p'){const v=S[i].querySelector('video');if(v)v.paused?v.play():v.pause()}});
addEventListener('resize',fit);addEventListener('hashchange',()=>{const k=(parseInt(location.hash.slice(1))||1)-1;if(k!==i)go(k)});fit();go((parseInt(location.hash.slice(1))||1)-1);
'''


def page(inline):
    body = '\n'.join(slide_html(s, n, inline) for n, s in enumerate(cfg['slides']))
    return f'''<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(cfg['title'])} ({E(cfg['version'])})</title><style>{CSS}</style></head><body>
<div id="stage"><div class="deck">{body}</div></div><div id="n"></div>
<script>{JS}</script></body></html>'''


(out / 'deck.html').write_text(page(False))
if A.inline:
    (out / 'deck-single.html').write_text(page(True))
if A.pdf:
    subprocess.run(['node', str(HERE / 'pdf.cjs'), str(out / 'deck.html'), str(out / 'deck.pdf')], check=True)
if A.zip:
    shutil.make_archive(str(out), 'zip', out.parent, out.name)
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
