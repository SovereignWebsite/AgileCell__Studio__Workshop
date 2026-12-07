"""Build the Black Hat Europe 2026 session deck (F-0021) as a .pptx with the three clips embedded.

Usage: python3 build_deck.py --assets <template assets dir> --clips <dir with governing.mp4, superpower.mp4, incidents.mp4>
                              --stills <dir with poster PNGs> --out deck.pptx [--photo <speaker photo>]
The template backgrounds are the Black Hat Europe 2025 ones from the-cyber-boardroom/Presentation__BlackHat-EU__Dec-2025
(presentation_blackhat_eu_dec_2025__slides/v0/v0.1/v0.1.0/assets/blackhat), until the 2026 template is supplied.
Every fact in the notes is from the newsroom.sgit.ai articles named in ../CLAIMS.md. The co-presenter is never named.
"""
import argparse
from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.dml import MSO_LINE_DASH_STYLE

MAGENTA = RGBColor(0xD8, 0x1E, 0xBF)
TEAL = RGBColor(0x4B, 0x7C, 0xAA)
TEALHI = RGBColor(0x7F, 0xB2, 0xE0)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
MUTE = RGBColor(0xB4, 0xB4, 0xC8)
AMBER = RGBColor(0xFF, 0xBF, 0x47)
W, H = Inches(13.333), Inches(7.5)

ap = argparse.ArgumentParser()
ap.add_argument('--assets', required=True)
ap.add_argument('--clips', required=True)
ap.add_argument('--stills', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--photo', default=None)
ap.add_argument('--hf', default=None, help='dir with bg-1..4.png section backgrounds (Higgsfield stills)')
ap.add_argument('--logos', action='store_true', help='draw the logo placeholder boxes (off: the brief allows no logos or event branding)')
ap.add_argument('--suffix', default='', help='clip file suffix, e.g. -narrated')
A = ap.parse_args()
assets, clips, stills = Path(A.assets), Path(A.clips), Path(A.stills)

prs = Presentation()
prs.slide_width, prs.slide_height = W, H
BLANK = prs.slide_layouts[6]


def slide(bg):
    s = prs.slides.add_slide(BLANK)
    s.shapes.add_picture(str(assets / bg), 0, 0, W, H)
    return s


def tb(s, x, y, w, h, text, size=18, bold=False, color=WHITE, align=PP_ALIGN.LEFT, upper=False, anchor=MSO_ANCHOR.TOP, italic=False):
    box = s.shapes.add_textbox(x, y, w, h)
    tf = box.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    tf.margin_left = tf.margin_right = Inches(0.05)
    lines = text if isinstance(text, list) else [text]
    for i, ln in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        if len(lines) > 1: p.space_after = Pt(10)
        r = p.add_run()
        r.text = ln.upper() if upper else ln
        f = r.font
        f.name = 'Arial'; f.size = Pt(size); f.bold = bold; f.italic = italic; f.color.rgb = color
    return box


def rule(s, x, y, w, color=MAGENTA, h=Pt(2)):
    r = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, x, y, w, h)
    r.fill.solid(); r.fill.fore_color.rgb = color; r.line.fill.background()
    return r


def notes(s, text):
    s.notes_slide.notes_text_frame.text = text


def placeholder(s, x, y, w, h, label):
    r = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, x, y, w, h)
    r.fill.solid(); r.fill.fore_color.rgb = RGBColor(0x12, 0x12, 0x1E)
    r.line.color.rgb = TEAL; r.line.dash_style = MSO_LINE_DASH_STYLE.DASH
    tf = r.text_frame; tf.word_wrap = True
    p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
    run = p.add_run(); run.text = label
    run.font.name = 'Arial'; run.font.size = Pt(14); run.font.color.rgb = MUTE
    return r


def logo_spot(s):
    if not A.logos: return  # designer: no logo boxes in the shown deck (BRIEF: no logos or event branding)
    placeholder(s, W - Inches(1.75), H - Inches(0.75), Inches(1.4), Inches(0.5), '2026 logo')


def content_title(s, title):
    tb(s, Inches(0.6), Inches(0.35), Inches(12), Inches(0.8), title, size=30, bold=True, upper=True)
    rule(s, 0, Inches(1.15), W, MAGENTA, Pt(1.5))


def section(num, title, subtitle, note):
    hfbg = Path(A.hf) / f'bg-{num}.png' if A.hf else None
    if hfbg and hfbg.exists():
        s = prs.slides.add_slide(BLANK); s.shapes.add_picture(str(hfbg), 0, 0, W, H)
    else:
        s = slide('bg-section-divider.jpg')
    tb(s, Inches(5.6), Inches(2.6), Inches(7.1), Inches(0.5), f'TOPIC {num}', size=16, bold=True, color=MAGENTA, align=PP_ALIGN.RIGHT)
    tb(s, Inches(5.6), Inches(3.0), Inches(7.1), Inches(1.4), title, size=36, bold=True, align=PP_ALIGN.RIGHT, upper=True, anchor=MSO_ANCHOR.BOTTOM)
    rule(s, Inches(8.7), Inches(4.5), Inches(4.0), TEAL)
    tb(s, Inches(5.6), Inches(4.6), Inches(7.1), Inches(0.6), subtitle, size=16, color=TEALHI, align=PP_ALIGN.RIGHT)
    logo_spot(s)
    notes(s, note)


def video(name, note):
    s = prs.slides.add_slide(BLANK)
    bg = s.background.fill; bg.solid(); bg.fore_color.rgb = RGBColor(0, 0, 0)
    mv = s.shapes.add_movie(str(clips / f'{name}{A.suffix}.mp4'), 0, 0, W, H, poster_frame_image=str(stills / f'{name}-poster.png'), mime_type='video/mp4')
    notes(s, note)
    return s


def discuss(title, ours, theirs_prompt, note):
    s = slide('bg-content.jpg')
    content_title(s, title)
    for i, (who, body, col) in enumerate([('Dinis Cruz', ours, MAGENTA), ('Co-presenter', theirs_prompt, TEAL)]):
        x = Inches(0.6 + i * 6.25)
        rule(s, x, Inches(1.55), Pt(3), col, Inches(4.9))
        tb(s, x + Inches(0.2), Inches(1.5), Inches(5.6), Inches(0.5), who, size=18, bold=True, color=col, upper=True)
        tb(s, x + Inches(0.2), Inches(2.1), Inches(5.6), Inches(4.3), body, size=19, color=WHITE)
    logo_spot(s)
    notes(s, note)


# 1. Title
s = slide('bg-title.jpg')
if A.logos: placeholder(s, Inches(0.5), Inches(0.35), Inches(2.0), Inches(0.75), 'Black Hat Europe 2026 logo')
tb(s, Inches(0.5), Inches(3.6), Inches(12.3), Inches(1.0), 'Governing Autonomous Agents', size=40, bold=True, upper=True)
rule(s, Inches(0.5), Inches(4.65), Inches(6.5), TEAL)
tb(s, Inches(0.5), Inches(4.8), Inches(10), Inches(0.5), 'Who is responsible, how to audit at machine speed, and what keeps agents inside their mandate', size=20, color=TEALHI)
tb(s, Inches(0.5), Inches(5.75), Inches(10), Inches(0.5), 'AI Security Summit · 8 December 2026, 14:30 · Victoria 4, Level 3', size=16, color=MUTE)
notes(s, 'Session: "Governing Autonomous Agents", Black Hat Europe, AI Security Summit, 8 December, 14:30, Victoria 4, Level 3 (governing-autonomous-agents).')

# 2. Speakers
s = slide('bg-speaker.jpg')
for i, (name, role) in enumerate([('Dinis Cruz', '[role and organisation to confirm]'), ('[Co-presenter]', '[name, role and organisation]')]):
    x = Inches(1.0 + i * 6.0)
    if i == 0 and A.photo:
        s.shapes.add_picture(A.photo, x, Inches(1.6), Inches(2.6), Inches(2.6))
    else:
        placeholder(s, x, Inches(1.6), Inches(2.6), Inches(2.6), 'photo')
    tb(s, x, Inches(4.5), Inches(5), Inches(0.6), name, size=24, bold=True, upper=True)
    rule(s, x, Inches(5.15), Inches(4.5), TEAL)
    tb(s, x, Inches(5.3), Inches(5), Inches(0.8), role, size=14, color=TEALHI)
logo_spot(s)
notes(s, 'Placeholders: the co-presenter adds their own name, role and photo. Dinis to confirm his role line.')

# 3. The three questions
s = slide('bg-content.jpg')
content_title(s, "The session's three questions")
qs = [('Who is responsible', 'when an autonomous agent causes harm?'),
      ('How do you audit', 'decisions made at machine speed?'),
      ('What controls', 'prevent agents from operating outside acceptable boundaries while preserving their autonomous capabilities?')]
for i, (a, b) in enumerate(qs):
    x = Inches(0.6 + i * 4.15)
    rule(s, x, Inches(1.7), Inches(3.8), [MAGENTA, TEAL, AMBER][i], Pt(3))
    tb(s, x, Inches(1.85), Inches(3.8), Inches(0.6), a, size=22, bold=True, upper=True)
    tb(s, x, Inches(2.5), Inches(3.8), Inches(2.6), b, size=24, color=WHITE)
tb(s, Inches(0.6), Inches(5.6), Inches(12), Inches(0.8), 'From the session abstract: agents "now operate with minimal human oversight", and organisations "struggle to govern systems that learn, adapt, and act independently".', size=16, color=MUTE)
logo_spot(s)
notes(s, 'The three questions and the two quotes are from the session abstract, as quoted in governing-autonomous-agents.')

# Topic 1a
section(1, 'What we are doing right now', 'The scale of our agent teams, and licences to operate',
        'Clip 1a follows (78 s). Sources: types-seats-and-sessions, more-roles-not-fewer, the-first-licences-to-operate.')
video('now', 'Clip 1a, 78 s. 819 names in 124 public repositories (census of 5 December 2026): 690 agents, 83 conductors, 20 maestros, '
      '14 sub-agents, 7 outside models, 5 panel members; about 390 seats and about 250 role types (estimates); 58 agile cells, median 7 '
      'members; 155 of 252 role types held by exactly one agent; PrompTugal.news 19 to 49 kinds of agent in 17 days; one seat with 11 '
      'sessions; licences to operate, 6 December, one account, one night: nine licences to six agents in 12.5 hours, one withheld.')
discuss('What we are doing right now',
        ['About 250 agents at our busiest, more than 60 at once, across many accounts.',
         'More roles, not fewer: each a narrow job, each with a person who should be on the other end.',
         'Types, seats and sessions: the seat lives in its repository, so sessions can be recycled.',
         'No licence, no work: four reviews by other agents, then the maestro signs.',
         '[your points]'],
        ["[The co-presenter's view]", '', 'Questions to explore:',
         'Could a published behaviour policy, beside the vendor\'s prompt, become something a buyer asks for?'],
        'Placeholder for the conversation. Left: Dinis. Right: the co-presenter, to fill in.')

# Topic 1b
section(2, 'How we govern them', 'Mandate, reach, and what holds the gap',
        'Clip 1b follows (62 s). Sources: governing-autonomous-agents, accountable-all-the-way-up.')
video('governing', 'Clip 1b, 62 s. Mandate and reach (the site factory example); the four barriers; who is responsible, audit at '
      'machine speed, controls; no deny button (accept, fund, fix; silence escalates); one brake, HOLD.md: 100 agents, 6 accounts, 9 November.')
discuss('Who is responsible? How do we audit?',
        ['A person or a company, always: a key per agent, every commit signed.',
         'Evidence is a by-product of the work, not a report written afterwards. An agent\'s logs are a self-report.',
         'Boundaries above the agent, tiered by reach and whether an action can be undone; one brake; people keep the one-way doors.',
         'No licence, no work; no deny button: accept, fund or fix, and silence escalates.',
         '[your points]'],
        ['[The co-presenter\'s view: policy, markets and supply chain]',
         '',
         'Questions from the article to explore:',
         'NIS2 and a workforce that includes agents: where do their agents, and their vendors\' agents, sit?',
         'Could a published behaviour policy, beside the vendor\'s prompt, become something a buyer asks for?'],
        'Placeholder for the conversation. Left: Dinis. Right: the co-presenter, to fill in.')

# Topic 3 (played third, before topic 2; storyteller review v1)
section(3, 'Classifying AI control incidents', "OpenAI and MITRE's draft, tested on our own cases",
        'Clip 3 follows (63 s). Source: classifying-our-own-control-incidents, see-the-storm-coming.')
video('incidents', 'Clip 3, 63 s. OpenAI, with MITRE, published the draft framework v0.1 on 16 November; the incident test '
      '(1a and 1b, then 2 or 3); findings, events, suspected incidents, blocked attempts, near misses; actual and potential impact, L1 Low to '
      'L5 Critical, never added; four of our cases (our reading, not the authors\'); see the storm coming: P3s as P1s.')
discuss('From post-mortem to forecast',
        ['Is a rule kept only by the agent a control boundary?',
         'Write the scope down before, not reconstruct it after: an Agent Behaviour Policy.',
         'The real major incident is the one you did not see coming.',
         '[your points]'],
        ['[The co-presenter\'s view]',
         '',
         'Questions from the article to explore:',
         'Disclosure for agents: what does coordinated disclosure look like for an agent whose reach is bigger than its mandate?'],
        'Placeholder for the conversation. Left: Dinis. Right: the co-presenter, to fill in.')

# Topic 2 (played fourth: its last line calls back to clip 3; storyteller review v1)
section(4, "Regulation is Europe's superpower", 'And now it can scale', 'Clip 2 follows (66 s). Source: regulation-is-europes-superpower.')
video('superpower', "Clip 2, 66 s. The Brussels effect (Anu Bradford, 2020); around 100 tech-focused laws and over 270 regulators "
      '(Draghi report, September 2024, as reported by Legal Dive); the CRA reporting cell is a sketch, not built; CRA reporting obligations since '
      '11 September 2026, in full from 11 December 2027; our AI Act graph has 1,523 nodes.')
discuss('Making regulation scale',
        ['Agile Cells can carry a requirement: one job, a behaviour policy, a person who owns it, the evidence left as it works.',
         'Fractal semantic graphs hold the law at every altitude, with the overlaps as edges.',
         'One control, three laws: one piece of evidence.',
         '[your points]'],
        ['[The co-presenter\'s view]',
         '',
         'Questions from the article to explore:',
         'Where should the graph live, and who signs it?',
         'What counts as evidence? Who owns the one-way doors? How do small companies get this?'],
        'Placeholder for the conversation. Left: Dinis. Right: the co-presenter, to fill in.')

# Close
s = slide('bg-title.jpg')
placeholder(s, Inches(0.5), Inches(0.35), Inches(2.0), Inches(0.75), 'Black Hat Europe 2026 logo')
tb(s, Inches(0.5), Inches(3.6), Inches(9), Inches(1.0), 'Questions', size=40, bold=True, upper=True)
rule(s, Inches(0.5), Inches(4.65), Inches(6.5), TEAL)
tb(s, Inches(0.5), Inches(4.8), Inches(11), Inches(1.2), ['newsroom.sgit.ai · the articles behind each clip', 'abp.sgit.ai · the open Agent Behaviour Policy format'], size=16, color=TEALHI)
notes(s, 'Links from the articles.')

prs.save(A.out)
print('wrote', A.out, len(prs.slides), 'slides')
