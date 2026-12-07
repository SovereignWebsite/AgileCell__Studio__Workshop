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
import argparse, html, json, re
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
ap.add_argument('--plain', action='store_true', help='leave out the theme link colour, letter spacing and speaker notes (for an app that rejects them)')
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
from pptx.opc.constants import RELATIONSHIP_TYPE as RT
if not A.plain:
  _theme = prs.slide_masters[0].part.part_related_by(RT.THEME)
  _theme._blob = re.sub(rb'(<a:(?:hlink|folHlink)>\s*<a:srgbClr val=")[0-9A-Fa-f]{6}', rb'\g<1>7FB2E0', _theme.blob)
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
    if spacing and not A.plain:
        f._element.set('spc', str(spacing))
    if url:
        r.hyperlink.address = U(url)
        f.underline = True
    if align is not None:
        p.alignment = align
    p.space_after = fpt(space_after)
    return p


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
    if A.plain:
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
    tf = box(s, 200, y, 1520, body)
    for i, b in enumerate(items):
        t, u = (b, None) if isinstance(b, str) else b
        p = para(tf, '• ', 46, MAG, first=(i == 0), space_after=24)
        r = p.add_run()
        r.text = t
        r.font.name, r.font.size, r.font.color.rgb = 'Arial', fpt(46), (LINK if u else FG)
        if u:
            r.hyperlink.address = U(u)
            r.font.underline = True
    y += body
    if src:
        tf = box(s, 200, y + 20, 1520, 50)
        para(tf, src[0], 32, LINK, url=src[1], first=True)
    return s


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
        tf = box(s, 200, y, 1520, 400)
        para(tf, ' '.join(sl['body']), 48, MUTE, first=True, space_after=50)
        para(tf, ' · '.join(sl['meta']), 32, MUTE, space_after=30)
        if sl.get('link'):
            para(tf, sl['link'][0], 32, LINK, url=sl['link'][1])
    elif k == 'speakers':
        s = new_slide('text')
        y = (1080 - (60 + 78 + len(sl['people']) * 220)) / 2
        tf = box(s, 200, y, 1520, 50)
        para(tf, sl['kick'].upper(), 32, KICK, first=True, spacing=480)
        rule(s, 200, y + 60)
        for i, (name, role, url) in enumerate(sl['people']):
            tb = s.shapes.add_textbox(px(200), px(y + 138 + i * 220), px(1520), px(110))
            tb.click_action.hyperlink.address = U(url)  # a shape link keeps the name white
            tf = tb.text_frame
            tf.word_wrap = True
            tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
            para(tf, name, 88, FG, bold=True, first=True)
            tf = box(s, 200, y + 138 + i * 220 + 112, 1520, 60)
            para(tf, role, 44, MUTE, first=True)
    elif k == 'text':
        text_slide(sl['kick'], sl['headline'], sl['bullets'])
    elif k == 'making-of':
        text_slide('Making of', sl['title'], sl['lines'], src=sl['link'])
    elif k == 'close':
        s = new_slide('text')
        tf = box(s, 200, 160, 1520, 120)
        para(tf, sl['headline'], 104, FG, bold=True, first=True)
        rule(s, 200, 300)
        tf = box(s, 200, 358, 1520, 640)
        para(tf, ' and '.join(p[0] for x in cfg['slides'] if x['kind'] == 'speakers' for p in x['people']) or cfg['presenter'], 52, FG, first=True, space_after=24)
        for t, u in sl['links']:
            para(tf, t, 40, LINK, url=u, space_after=16)
        p = para(tf, DISCLOSURE, 32, MUTE)
        p.space_before = fpt(40)
    elif k == 'clip':
        play = sl.get('alt_file') if sl.get('play') == 'narrated' and sl.get('alt_file') else sl['file']
        video = Path(swap.get(sl['id'], dist / 'media' / play))
        poster = posters / f'slide{n}.png'
        s = prs.slides.add_slide(BLANK)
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
