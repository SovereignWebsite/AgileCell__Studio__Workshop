"""Rebuild the F-0021 deck (final/slots.json, the editor's 17 slides) on the Black Hat Europe 2026 SUMMITS speaker template.

Usage: python3 build_summits.py --template EUR26-Speaker_Template_SUMMITS.pptx --media <dir> --out deck.pptx
                                [--photo dinis-cruz.jpg] [--posters <dir>]
--media holds the clip files named as in slots.json (alt_file, the narrated one, is used when present, else file).
A clip whose file is missing gets a still card (its poster if --posters has <id>.png, else the title) and a note, so the
deck always builds. The template keeps its own cover slide (slide 1); its 17 example slides are dropped and every slide
here is made from the template's layouts, so fonts, colours, the black hat footer logo and slide numbers come from it.
The template is 10.5 MB and stays outside git. Words come from slots.json only: no new facts.
"""
import argparse, copy, json
from pathlib import Path
from pptx import Presentation
from pptx.util import Emu, Pt

ap = argparse.ArgumentParser()
ap.add_argument('--template', required=True)
ap.add_argument('--media', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--slots', default=str(Path(__file__).resolve().parent.parent / 'final' / 'slots.json'))
ap.add_argument('--photo', default=None, help='speaker photo for the first speaker')
ap.add_argument('--posters', default=None, help='dir with <clip id>.png posters')
A = ap.parse_args()

slots = json.load(open(A.slots))
media, posters = Path(A.media), Path(A.posters) if A.posters else None
prs = Presentation(A.template)
W, H = prs.slide_width, prs.slide_height
L = {l.name: l for l in prs.slide_layouts}

# drop the template's example slides, keep its cover (slide 1)
ids = prs.slides._sldIdLst
for sid in list(ids)[1:]:
    prs.part.drop_rel(sid.rId)
    ids.remove(sid)


def ph(slide, idx):
    for p in slide.placeholders:
        if p.placeholder_format.idx == idx:
            return p
    return None


def number(slide, layout):
    """Copy the layout's slide-number placeholder onto the slide, so the template's numbering shows."""
    for p in layout.placeholders:
        if p.placeholder_format.type == 13:  # SLIDE_NUMBER
            el = copy.deepcopy(p._element)
            slide.shapes._spTree.append(el)
            return


def fill(p, lines, size=None, bold_first=False):
    """lines: str or list of str / (text, url). One paragraph each; keeps the placeholder's own styles."""
    if isinstance(lines, str):
        lines = [lines]
    tf = p.text_frame
    tf.clear()
    for i, ln in enumerate(lines):
        text, url = (ln if isinstance(ln, (list, tuple)) else (ln, None))
        para = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        r = para.add_run()
        r.text = text
        if size:
            r.font.size = Pt(size)
        if bold_first and i == 0:
            r.font.bold = True
        if url:
            r.hyperlink.address = url


def drop(slide, idx):
    p = ph(slide, idx)
    if p is not None:
        p._element.getparent().remove(p._element)


def notes(slide, *parts):
    t = '\n\n'.join(x for x in parts if x)
    if t:
        slide.notes_slide.notes_text_frame.text = t


def add(layout_name):
    lay = L[layout_name]
    s = prs.slides.add_slide(lay)
    number(s, lay)
    return s


def key_text(statement, support, layout='Key Text'):
    s = add(layout)
    fill(ph(s, 13), statement)
    if support:
        fill(ph(s, 14), support, size=22)
    else:
        drop(s, 14)
    return s


missing = []
for n, sl in enumerate(slots['slides'], 1):
    k = sl['kind']
    prov = sl.get('provenance', '')
    if k == 'quote':
        sup = [x for x in (sl.get('pre'), sl.get('sub'), sl.get('source')) if x]
        s = key_text(sl['text'], sup, 'Key Text Large')
        notes(s, prov)
    elif k == 'title':
        s = add('Title Slide 2')
        fill(ph(s, 0), sl['headline'])
        fill(ph(s, 1), sl['body'] + sl.get('meta', []) + ([tuple(sl['link'])] if sl.get('link') else []))
        notes(s, prov)
    elif k == 'speakers':
        s = add('Team x2')
        fill(ph(s, 0), sl.get('kick', 'Speakers'))
        people = sl['people']
        for (pic, txt), person in zip(((25, 32), (33, 34)), people):
            name, role, url = person
            fill(ph(s, txt), [(name, url), role], bold_first=True)
            if pic == 25 and A.photo and Path(A.photo).exists():
                ph(s, pic).insert_picture(A.photo)
            else:
                drop(s, pic)
        notes(s, prov)
    elif k == 'text':
        if n == 4:  # the session's three questions: a list slide
            s = add('Title and Content')
            fill(ph(s, 0), sl['headline'])
            fill(ph(s, 1), sl['bullets'], size=32)
        else:       # discussion slides: the question is the key statement
            s = key_text(sl['headline'], [sl.get('kick', '')] + sl['bullets'])
        notes(s, sl.get('kick', ''), prov)
    elif k == 'clip':
        s = add('Blank')
        want = [f for f in (sl.get('alt_file'), sl.get('file')) if f]
        video = next((media / f for f in want if (media / f).exists()), None)
        poster = posters / f"{sl['id']}.png" if posters and (posters / f"{sl['id']}.png").exists() else None
        if video and poster:
            s.shapes.add_movie(str(video), 0, 0, W, H, poster_frame_image=str(poster), mime_type='video/mp4')
        elif poster:
            s.shapes.add_picture(str(poster), 0, 0, W, H)
            missing.append(f"{sl['id']} ({want[0]})")
        else:
            tb = s.shapes.add_textbox(Emu(int(W * .06)), Emu(int(H * .4)), Emu(int(W * .88)), Emu(int(H * .2)))
            fill(tb, [sl.get('title', sl['id']), f"[video: {want[0]}]"], size=40)
            missing.append(f"{sl['id']} ({want[0]})")
        notes(s, f"Clip {sl['id']}: {sl.get('title', '')}. {sl.get('hook', '')}", sl.get('credits', ''),
              f"Disclosure: {sl.get('disclosure', '')}", '' if video else f'VIDEO MISSING at build: {want}')
    elif k == 'making-of':
        s = add('Title and Content')
        fill(ph(s, 0), sl['title'])
        fill(ph(s, 1), sl['lines'] + ([tuple(sl['link'])] if sl.get('link') else []), size=28)
        notes(s, prov)
    elif k == 'close':
        s = add('Title Slide 2')
        fill(ph(s, 0), sl['headline'])
        fill(ph(s, 1), [tuple(x) for x in sl['links']], size=20)
        notes(s, sl.get('disclosure', ''))
    else:
        raise SystemExit(f'unknown slide kind {k}')

prs.save(A.out)
print('wrote', A.out, len(prs.slides), 'slides', '; missing video:', ', '.join(missing) if missing else 'none')
