#!/usr/bin/env python3
"""Portrait (1080 x 1920) copies of the F-0021 clips, for social posting.

The clips are drawn at 1920 x 1080 and their scenes use the full width, so nothing is
cropped: each clip plays whole across the middle of a portrait card on the deck's own
background, with its section title above and the slide's line below. Text stays out of
the top 230 px and bottom 330 px, where Reels, Shorts and TikTok put their buttons.

  python3 portrait.py --dist DIST --media DIR --out DIR [--only id,id]

DIST is a built deck folder (build.py --out DIST, for the filled-in text and the
background still); DIR holds the videos the deck plays. Audio is copied unchanged.
Media stay outside git.
"""
import argparse, html, json, re, subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
ap = argparse.ArgumentParser()
ap.add_argument('--dist', required=True)
ap.add_argument('--media', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--only', default='')
A = ap.parse_args()
dist, media, out = Path(A.dist), Path(A.media), Path(A.out)
out.mkdir(parents=True, exist_ok=True)
cfg = json.loads((HERE / 'slots.json').read_text())
built = (dist / 'deck.html').read_text()
E = html.escape


def strip(x):
    return html.unescape(re.sub(r'<[^>]+>', '', x)).strip()


ledes = {}
for b in re.findall(r'<section class="s clip"[^>]*>(.*?)</section>', built, re.S):
    h, l = re.search(r'<h1>(.*?)</h1>', b, re.S), re.search(r'<p class="lede">(.*?)</p>', b, re.S)
    if h and l:
        ledes[strip(h.group(1))] = strip(l.group(1))

VY, VH = 656, 608  # the clip's place on the card: full width, 16:9

CSS = '''*{margin:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:#07060c}
body{font-family:Arial,Helvetica,sans-serif;color:#fff;background:url(BG) center/cover no-repeat}
.top{position:absolute;left:72px;right:72px;bottom:%dpx}
.kick{color:#7fb2e0;text-transform:uppercase;letter-spacing:.15em;font-size:30px;margin-bottom:22px}
h1{font-size:76px;line-height:1.08;font-weight:bold}
.rule{width:180px;height:7px;background:#d81ebf;margin-top:30px}
.hole{position:absolute;left:0;top:%dpx;width:1080px;height:%dpx;background:#000}
.bot{position:absolute;left:72px;right:72px;top:%dpx}
.lede{font-size:40px;line-height:1.3;color:#c4c4d6}
.foot{position:absolute;left:72px;right:72px;bottom:340px;font-size:26px;line-height:1.4;color:#c4c4d6}
.foot b{color:#fff}''' % (1920 - VY + 48, VY, VH, VY + VH + 48)


def disclosure(sl, has_voice, has_music):
    bits = ['Made by AI agents']
    if has_voice:
        bits.append('AI voice (ElevenLabs)')
    if has_music:
        bits.append('AI music (Suno)')
    return '. '.join(bits) + '.'


SHOT = '''const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+process.argv[2]);
await p.waitForTimeout(200);await p.screenshot({path:process.argv[3]});await b.close()})();'''
shot = out / '.shot.cjs'
shot.write_text(SHOT)
bg = (dist / 'stills' / 'bg-text.jpg').resolve()
only = set(filter(None, A.only.split(',')))
for sl in cfg['slides']:
    if sl['kind'] != 'clip' or (only and sl['id'] not in only):
        continue
    play = sl.get('alt_file') if sl.get('play') == 'narrated' and sl.get('alt_file') else sl['file']
    src = media / play
    head = sl.get('headline', sl['title'])
    lede = ledes.get(head, sl.get('sub', ''))
    d = sl.get('disclosure', '')
    voice = sl.get('play') == 'narrated'
    music = 'music: AI music' in d or 'plays with music' in d
    page = f'''<!doctype html><html><head><meta charset="utf-8"><style>{CSS.replace('BG', bg.as_uri())}</style></head><body>
<div class="top"><div class="kick">Governing Autonomous Agents · {E(sl.get('kick', ''))}</div><h1>{E(head)}</h1><div class="rule"></div></div>
<div class="hole"></div><div class="bot"><p class="lede">{E(lede)}</p></div>
<div class="foot"><b>Black Hat Europe 2026, AI Security Summit</b><br>{E(disclosure(sl, voice, music))}</div></body></html>'''
    card_html, card = out / f'.{sl["id"]}-card.html', out / f'{sl["id"]}-card.png'
    card_html.write_text(page)
    subprocess.run(['node', str(shot), str(card_html.resolve()), str(card)], check=True)
    dst = out / play.replace('.mp4', '-portrait.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', '30', '-i', str(card), '-i', str(src),
                    '-filter_complex', f'[1:v]scale=1080:{VH}:flags=lanczos,setsar=1[v];[0:v][v]overlay=0:{VY}:shortest=1,format=yuv420p[o]',
                    '-map', '[o]', '-map', '1:a?', '-c:v', 'libx264', '-crf', '19', '-preset', 'slow', '-profile:v', 'high',
                    '-r', '30', '-c:a', 'copy', '-movflags', '+faststart', str(dst)], check=True)
    card_html.unlink()
    print('wrote', dst.name)
shot.unlink()
