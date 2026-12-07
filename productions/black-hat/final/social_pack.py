#!/usr/bin/env python3
"""A zip of the F-0021 videos for the social team: each clip in landscape and portrait,
a thumbnail, and one README with what each video is, its length, its sound, the AI
disclosure to post with it, a draft post built only from the deck's own lines, and
sha256 for every file.

  python3 social_pack.py --dist DIST --media DIR --portrait DIR --out PACK.zip

DIST is a built deck folder (filled-in text, stills); DIR holds the videos the deck plays;
--portrait holds portrait.py's output. Media stay outside git.
"""
import argparse, hashlib, html, json, re, subprocess, zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ap = argparse.ArgumentParser()
ap.add_argument('--dist', required=True)
ap.add_argument('--media', required=True)
ap.add_argument('--portrait', required=True)
ap.add_argument('--out', required=True)
A = ap.parse_args()
dist, media, portrait = Path(A.dist), Path(A.media), Path(A.portrait)
cfg = json.loads((HERE / 'slots.json').read_text())
built = (dist / 'deck.html').read_text()


def strip(x):
    return html.unescape(re.sub(r'<[^>]+>', '', x)).strip()


ledes = {}
for b in re.findall(r'<section class="s clip"[^>]*>(.*?)</section>', built, re.S):
    h, l = re.search(r'<h1>(.*?)</h1>', b, re.S), re.search(r'<p class="lede">(.*?)</p>', b, re.S)
    if h and l:
        ledes[strip(h.group(1))] = strip(l.group(1))

title = [s for s in cfg['slides'] if s['kind'] == 'title'][0]
speakers = [p for s in cfg['slides'] if s['kind'] == 'speakers' for p in s['people']]
SESSION = title['link'][1]
WHEN = title['meta'][1]  # meta: event, date and time, room
BY = ' and '.join(p[0] for p in speakers)


def sha(p):
    return hashlib.sha256(Path(p).read_bytes()).hexdigest()


def secs(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)],
                                capture_output=True, text=True, check=True).stdout)


def slug(t):
    return re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')


files, sections, n = [], [], 0
for sl in cfg['slides']:
    if sl['kind'] != 'clip':
        continue
    n += 1
    play = sl.get('alt_file') if sl.get('play') == 'narrated' and sl.get('alt_file') else sl['file']
    head = sl.get('headline', sl['title'])
    lede = ledes.get(head, sl.get('sub', ''))
    hook = lede if '{' in sl.get('hook', '{') else sl['hook']
    d = sl.get('disclosure', '')
    voice = sl.get('play') == 'narrated'
    music = 'music: AI music' in d or 'plays with music' in d
    sound = ' and '.join(x for x in ['narration, an AI voice (ElevenLabs)' if voice else '',
                                     'music, AI-generated (Suno)' if music else ''] if x) or 'silent'
    disc = '. '.join(['Made by AI agents'] + (['AI voice (ElevenLabs)'] if voice else []) + (['AI music (Suno)'] if music else [])) + '.'
    base = f'{n:02d}-{slug(head)}'
    land, port, thumb = media / play, portrait / play.replace('.mp4', '-portrait.mp4'), dist / 'stills' / f"{sl['id']}.jpg"
    entry = [(land, f'landscape/{base}-landscape.mp4'), (port, f'portrait/{base}-portrait.mp4'), (thumb, f'thumbnails/{base}.jpg')]
    files += entry
    end = lambda x: x if x[-1:] in '.?!' else x + '.'
    post = (f'{end(hook)} {end(lede)}' if hook != lede else end(lede)).strip()
    sections.append(f'''## {n}. {head}

{sl.get('kick', '')}. {lede}

| | |
|---|---|
| Landscape, 1920 x 1080 | `{entry[0][1]}` |
| Portrait, 1080 x 1920 | `{entry[1][1]}` (the whole clip across the middle, title above, line below) |
| Thumbnail | `{entry[2][1]}` |
| Length | {secs(land):.0f} s |
| Sound | {sound} |
| Made by | AI agents: {sl.get('owner', '').split(' (')[0]} |

**Disclosure to post with it:** {disc}

**Draft post** (only the deck's own words; edit freely, keep the disclosure):

> {post}
>
> From "{cfg['title']}" by {BY}, Black Hat Europe 2026, AI Security Summit, {WHEN}.
> {SESSION}
>
> {disc}
''')

readme = f'''# {cfg['title']}: videos for social

Six short videos from the talk "{cfg['title']}" by {BY}, Black Hat Europe 2026, AI Security Summit, {WHEN}, {title['meta'][2]}. Session page: {SESSION}

Each video comes in landscape (1920 x 1080, for LinkedIn, X and YouTube) and portrait (1080 x 1920, for Reels, Shorts and TikTok), with a thumbnail. In the portrait versions, text keeps out of the top 230 px and the bottom 330 px, where the apps put their buttons. All are H.264 MP4, 30 fps, with AAC sound where there is sound.

**Every video was made by AI agents**, and the narration and music are AI-generated. Post each with its disclosure line below. The numbers in the videos come from the agents' own repositories, as of the date shown on screen; each is sourced in the talk's claims file (CLAIMS.md in the AgileCell__Studio__Workshop repository).

Deck version {cfg['version']}. File hashes are at the end.

{chr(10).join(sections)}
## SHA-256

| File | SHA-256 |
|---|---|
''' + ''.join(f'| `{a}` | `{sha(p)}` |\n' for p, a in files)

out = Path(A.out)
with zipfile.ZipFile(out, 'w', zipfile.ZIP_STORED) as z:
    stem = out.stem
    zi = zipfile.ZipInfo(f'{stem}/README.md', date_time=(2026, 12, 8, 14, 30, 0))
    z.writestr(zi, readme)
    for p, a in files:
        zi = zipfile.ZipInfo(f'{stem}/{a}', date_time=(2026, 12, 8, 14, 30, 0))
        with open(p, 'rb') as f:
            z.writestr(zi, f.read())
(out.parent / 'README-social.md').write_text(readme)
print('wrote', out, len(files), 'files')
