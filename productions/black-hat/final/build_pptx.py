#!/usr/bin/env python3
"""PowerPoint copy of the F-0021 deck, with every video embedded.

Reads slots.json for the slides, and a built deck folder (build.py --out DIST, with
--po so the close slide carries the verified count) for the media, the stills and the
filled-in text. Clip slides are one full-slide video each; the poster is the HTML
deck's own title card for that clip (a 1920x1080 screenshot, made with shot1080.cjs
or any browser), so the slide looks the same until it plays. Text slides are native
PowerPoint text on the same backgrounds, so they can be edited.

  python3 build_pptx.py --dist DIST --posters DIR --out deck.pptx [--swap viz=FILE]

--swap replaces one clip's video, for example the Factory City cut with music.
Media stay outside git; the .pptx is a release asset, never committed.
"""
import argparse, html, json, re, subprocess
from pathlib import Path
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Emu, Pt

HERE = Path(__file__).resolve().parent
ap = argparse.ArgumentParser()
ap.add_argument('--dist', required=True)
ap.add_argument('--posters', required=True, help='folder with slideN.png, N the deck slide number')
ap.add_argument('--out', required=True)
ap.add_argument('--swap', action='append', default=[], help='clip id=video file')
ap.add_argument('--stills', action='store_true', help='posters only, no videos: a small file for checking an app opens the deck')
ap.add_argument('--card-frame', metavar='DIR', help='re-encode each video into DIR with its title card as frame one (audio shifted one frame), because Keynote shows a video\'s first frame, not the poster')
ap.add_argument('--notes', action='store_true', help='add speaker notes (credits, provenance); off by default because Keynote will not open python-pptx notes')
ap.add_argument('--no-spacing', action='store_true', help='leave out the letter spacing on the small headings')
ap.add_argument('--music', default='', help='disclosure for a swapped-in video with music, added to the close slide')
A = ap.parse_args()
dist, posters = Path(A.dist), Path(A.posters)
swap = dict(x.split('=', 1) for x in A.swap)
cfg = json.loads((HERE / 'slots.json').read_text())
built = (dist / 'deck.html').read_text()

# Text that build.py fills in at build time, taken from the built page.
sections = re.findall(r'<section class="s ([a-z-]+)"[^>]*>(.*?)</section>', built, re.S)
def strip(x):
    return html.unescape(re.sub(r'<[^>]+>', '', x)).strip()
close_html = [b for k, b in sections if k == 'close'][0]
DISCLOSURE = strip(re.search(r'<p class="small">(.*?)</p>', close_html, re.S).group(1))
if A.music:
    DISCLOSURE = DISCLOSURE.rstrip('.') + '; ' + A.music + '.'
ledes = {}
for k, b in sections:
    if k == 'clip':
        h = re.search(r'<h1>(.*?)</h1>', b, re.S)
        l = re.search(r'<p class="lede">(.*?)</p>', b, re.S)
        if h and l:
            ledes[strip(h.group(1))] = strip(l.group(1))

from urllib.parse import quote
def U(u):  # percent-encode what a URI may not carry raw, e.g. the [] in the session page's track[]=
    return quote(u, safe=":/?#&=%.-_~+,;@!$'()*")


PX = 6350  # EMU per CSS pixel on a 1920x1080 page at 13.333 x 7.5 in
def px(v): return Emu(int(v * PX))
def fpt(v): return Pt(v * 0.5)  # a CSS pixel is half a point here
FG, MUTE, MAG, KICK, LINK = (RGBColor(0xff, 0xff, 0xff), RGBColor(0xc4, 0xc4, 0xd6), RGBColor(0xd8, 0x1e, 0xbf),
                             RGBColor(0x7f, 0xb2, 0xe0), RGBColor(0x7f, 0xb2, 0xe0))

prs = Presentation()
prs.slide_width, prs.slide_height = px(1920), px(1080)
BLANK = prs.slide_layouts[6]


def new_slide(bg):
    s = prs.slides.add_slide(BLANK)
    s.shapes.add_picture(str(dist / 'stills' / f'bg-{bg}.jpg'), 0, 0, px(1920), px(1080))
    return s


def box(s, x, y, w, h, anchor=MSO_ANCHOR.TOP):
    tb = s.shapes.add_textbox(px(x), px(y), px(w), px(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    tf.vertical_anchor = anchor
    return tf


def para(tf, text, size, color=FG, bold=False, url=None, align=None, space_after=0, first=False, spacing=None):
    p = tf.paragraphs[0] if first else tf.add_paragraph()
    r = p.add_run()
    r.text = text
    f = r.font
    f.name, f.size, f.bold, f.color.rgb = 'Arial', fpt(size), bold, color
    if spacing and not A.no_spacing:
        f._element.set('spc', str(spacing))
    if url:
        f.underline = True
    if align is not None:
        p.alignment = align
    p.space_after = fpt(space_after)
    return p


def link_box(s, x, y, w, text, size, url, color=None, underline=True, bold=False, h=None):
    """A text box that is itself the link. Links live on shapes, never on runs, so the theme
    is left alone (Keynote would not open the deck with an edited theme link colour) and the
    text keeps its own colour."""
    tb = s.shapes.add_textbox(px(x), px(y), px(w), px(h or size * 1.25))
    tb.click_action.hyperlink.address = U(url)
    tf = tb.text_frame
    tf.word_wrap = True
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    p = para(tf, text, size, color or LINK, bold=bold, first=True)
    p.runs[0].font.underline = underline
    return tb


def rule(s, x, y):
    r = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, px(x), px(y), px(240), px(8))
    r.fill.solid()
    r.fill.fore_color.rgb = MAG
    r.line.fill.background()


def lines(text, size, width, bold=False):  # a rough wrap estimate for Arial
    per = width / (size * (0.56 if bold else 0.5))
    words, n, cur = text.split(), 1, 0
    for w in words:
        if cur and cur + 1 + len(w) > per:
            n, cur = n + 1, len(w)
        else:
            cur += (1 if cur else 0) + len(w)
    return n


def notes(s, *parts):
    if not A.notes:
        return
    s.notes_slide.notes_text_frame.text = '\n'.join(p for p in parts if p)


def text_slide(kick, headline, items, src=None, bg='text'):
    s = new_slide(bg)
    hl = lines(headline, 80, 1520, True)
    body = sum(lines(b if isinstance(b, str) else b[0], 46, 1470) * 62 + 24 for b in items)
    total = 32 + 28 + hl * 96 + 20 + 78 + body + (70 if src else 0)
    y = max(100, (1080 - total) / 2)
    tf = box(s, 200, y, 1520, 60)
    para(tf, kick.upper(), 32, KICK, first=True, spacing=480)
    y += 60
    tf = box(s, 200, y, 1520, hl * 96)
    para(tf, headline, 80, FG, bold=True, first=True)
    y += hl * 96 + 20
    rule(s, 200, y)
    y += 58
    for b in items:  # one box per bullet, so a linked bullet can be its own link
        t, u = (b, None) if isinstance(b, str) else b
        hb = lines(t, 46, 1470) * 62
        tf = box(s, 200, y, 40, 62)
        para(tf, '•', 46, MAG, first=True)
        if u:
            link_box(s, 250, y, 1470, t, 46, u, h=hb)
        else:
            tf = box(s, 250, y, 1470, hb)
            para(tf, t, 46, FG, first=True)
        y += hb + 24
    if src:
        link_box(s, 200, y + 20, 1520, src[0], 32, src[1])
    return s


def card_first(video, poster, outdir):
    """The same video with the poster as its first frame, one frame long; the audio moves by
    the same one frame, so picture and sound stay in step."""
    outdir.mkdir(parents=True, exist_ok=True)
    out = outdir / video.name
    fps = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=r_frame_rate',
                          '-of', 'csv=p=0', str(video)], capture_output=True, text=True, check=True).stdout.strip()
    num, den = map(int, fps.split('/'))
    ms = round(1000 * den / num)
    has_audio = bool(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index',
                                     '-of', 'csv=p=0', str(video)], capture_output=True, text=True).stdout.strip())
    fc = (f'[1:v]scale=1920:1080,format=yuv420p,fps={fps},trim=end_frame=1,setsar=1[c];'
          f'[0:v]format=yuv420p,setsar=1[v];[c][v]concat=n=2:v=1:a=0[vo]')
    cmd = ['ffmpeg', '-v', 'error', '-y', '-i', str(video), '-loop', '1', '-framerate', fps, '-t', '1', '-i', str(poster)]
    if has_audio:
        fc += f';[0:a]adelay={ms}:all=1[ao]'
        amap = ['-map', '[ao]', '-c:a', 'aac', '-b:a', '192k']
    else:
        amap = []
    subprocess.run(cmd + ['-filter_complex', fc, '-map', '[vo]'] + amap +
                   ['-c:v', 'libx264', '-crf', '18', '-preset', 'slow', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
                    '-movflags', '+faststart', str(out)], check=True)
    return out


n = 0
for sl in cfg['slides']:
    n += 1
    k = sl['kind']
    if k == 'quote':
        s = new_slide(sl.get('bg', 'text'))
        tf = box(s, 160, 100, 1600, 880, MSO_ANCHOR.MIDDLE)
        first = True
        if sl.get('pre'):
            para(tf, sl['pre'], 48, MUTE, align=PP_ALIGN.CENTER, space_after=40, first=True)
            first = False
        para(tf, sl['text'], 112, FG, bold=True, align=PP_ALIGN.CENTER, space_after=50, first=first)
        if sl.get('sub'):
            para(tf, sl['sub'], 52, MUTE, align=PP_ALIGN.CENTER, space_after=50)
        para(tf, sl['source'], 30, MUTE, align=PP_ALIGN.CENTER)
    elif k == 'title':
        s = new_slide('text')
        hl = lines(sl['headline'], 104, 1520, True)
        y = 230 if hl > 1 else 300
        tf = box(s, 200, y, 1520, hl * 125)
        para(tf, sl['headline'], 104, FG, bold=True, first=True)
        y += hl * 125 + 20
        rule(s, 200, y)
        y += 58
        lede = ' '.join(sl['body'])
        tf = box(s, 200, y, 1520, 400)
        para(tf, lede, 48, MUTE, first=True, space_after=50)
        para(tf, ' · '.join(sl['meta']), 32, MUTE, space_after=30)
        if sl.get('link'):
            link_box(s, 200, y + lines(lede, 48, 1520) * 58 + 50 + 40 + 30, 1520, sl['link'][0], 32, sl['link'][1])
    elif k == 'speakers':
        s = new_slide('text')
        y = (1080 - (60 + 78 + len(sl['people']) * 220)) / 2
        tf = box(s, 200, y, 1520, 50)
        para(tf, sl['kick'].upper(), 32, KICK, first=True, spacing=480)
        rule(s, 200, y + 60)
        for i, (name, role, url) in enumerate(sl['people']):
            link_box(s, 200, y + 138 + i * 220, 1520, name, 88, url, color=FG, underline=False, bold=True, h=110)
            tf = box(s, 200, y + 138 + i * 220 + 112, 1520, 60)
            para(tf, role, 44, MUTE, first=True)
    elif k == 'text':
        s = text_slide(sl['kick'], sl['headline'], sl['bullets'])
    elif k == 'making-of':
        s = text_slide('Making of', sl['title'], sl['lines'], src=sl['link'])
    elif k == 'close':
        s = new_slide('text')
        tf = box(s, 200, 160, 1520, 120)
        para(tf, sl['headline'], 104, FG, bold=True, first=True)
        rule(s, 200, 300)
        tf = box(s, 200, 358, 1520, 70)
        para(tf, ' and '.join(p[0] for x in cfg['slides'] if x['kind'] == 'speakers' for p in x['people']) or cfg['presenter'], 52, FG, first=True)
        y = 358 + 66 + 14
        for t_, u in sl['links']:
            link_box(s, 200, y, 1520, t_, 40, u)
            y += 66
        tf = box(s, 200, y + 30, 1520, 200)
        para(tf, DISCLOSURE, 32, MUTE, first=True)
    elif k == 'clip':
        play = sl.get('alt_file') if sl.get('play') == 'narrated' and sl.get('alt_file') else sl['file']
        video = Path(swap.get(sl['id'], dist / 'media' / play))
        poster = posters / f'slide{n}.png'
        s = prs.slides.add_slide(BLANK)
        if A.card_frame and not A.stills:
            video = card_first(video, poster, Path(A.card_frame))
        if A.stills:
            s.shapes.add_picture(str(poster), 0, 0, px(1920), px(1080))
        else:
            s.shapes.add_movie(str(video), 0, 0, px(1920), px(1080), poster_frame_image=str(poster), mime_type='video/mp4')
        notes(s, f"{sl.get('kick', '')}: {sl.get('headline', sl['title'])}", ledes.get(sl.get('headline', sl['title']), ''),
              f'Click the slide to play. Video: {video.name}', f"Credits: {sl.get('credits', '')}",
              f"Disclosure: {sl.get('disclosure', '')}" + (f' Music: {A.music}.' if sl['id'] in swap and A.music else ''))
        continue
    notes(s, sl.get('provenance', ''))

prs.save(A.out)
print('wrote', A.out, n, 'slides')
