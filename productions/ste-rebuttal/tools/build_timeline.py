#!/usr/bin/env python3
"""build_timeline.py: from vo.json and the spoken clips in audio/ (one per line, <id>.mp3), write timeline.json:
the time of every line, its words (for the rolling subtitles), its mouth cues (for the library's speak move),
the beats (one per run of lines with the same scene) and the total length; and audio/mix.wav, the whole voice track.

Word times come from audio/words.json (returned by ElevenLabs with each clip), else are spread over the clip's speech by letter count; mouth cues come
from loudness at 30 per second (X silent, then B, C, D by level, with E and F for variety on open vowels).
Deterministic: the same clips give the same timeline. Needs ffmpeg. Run from productions/ste-rebuttal/."""
import json, subprocess, sys, array, math, os

RATE = 16000
LEAD, GAP, SCENE_GAP, TAIL = 0.4, 0.25, 0.5, 2.6


def pcm(path, trim=None):
    tr = ['-ss', str(trim[0]), '-to', str(trim[1])] if trim else []
    raw = subprocess.run(['ffmpeg', '-v', 'error', *tr, '-i', path, '-ac', '1', '-ar', str(RATE), '-f', 's16le', '-'],
                         check=True, capture_output=True).stdout
    a = array.array('h'); a.frombytes(raw); return a


def envelope(a, fps=100):
    n = RATE // fps; out = []
    for i in range(0, len(a), n):
        seg = a[i:i + n]
        out.append(math.sqrt(sum(x * x for x in seg) / max(1, len(seg))) / 32768)
    return out


def speech_span(env, fps=100):
    peak = max(env) or 1; th = peak * 0.06
    idx = [i for i, v in enumerate(env) if v > th]
    return (idx[0] / fps, (idx[-1] + 1) / fps) if idx else (0, len(env) / fps)


def mouth_cues(env, dur, fps=30):
    src = 100 // 1; peak = max(env) or 1; cues = []; step = 1 / fps
    n = int(math.ceil(dur * fps))
    for i in range(n):
        lo, hi = int(i * 100 / fps), int((i + 1) * 100 / fps)
        v = max(env[lo:hi] or [0]) / peak
        if v < 0.08: s = 'X'
        elif v < 0.22: s = 'B'
        elif v < 0.45: s = 'C' if i % 5 else 'E'
        elif v < 0.7: s = 'D' if i % 4 else 'F'
        else: s = 'D'
        if cues and cues[-1]['value'] == s: cues[-1]['end'] = round((i + 1) * step, 3)
        else: cues.append({'start': round(i * step, 3), 'end': round((i + 1) * step, 3), 'value': s})
    return cues


def words(text, s0, s1):
    ws = text.split(); w8 = [len(w.strip('.,:;?!')) + 2 + (3 if w[-1] in '.,:;?!' else 0) for w in ws]
    tot = sum(w8); t = s0; out = []
    for w, k in zip(ws, w8):
        d = (s1 - s0) * k / tot; out.append({'w': w, 'start': round(t, 3), 'end': round(t + d, 3)}); t += d
    return out


def main():
    # CUT=reel: a shorter cut of the same recordings (cut-reel.json: lines dropped, lines trimmed at word boundaries)
    cut = os.environ.get('CUT'); C = json.load(open(f'cut-{cut}.json')) if cut else {'drop': [], 'trim': {}}
    vo = json.load(open('vo.json')); t = LEAD; WT = json.load(open('audio/words.json'))['words'] if os.path.exists('audio/words.json') else {}
    lines = []; prev = None; inputs = []; delays = []
    for ln in vo['lines']:
        if ln['id'] in C['drop']: continue
        tm = C['trim'].get(ln['id']); ln = {**ln, 'text': tm['text']} if tm else ln; tr = tm and tm['clip']
        clip = f"audio/{ln['id']}.mp3"
        if not os.path.exists(clip):
            if os.environ.get('SKIP_MISSING'): print('skipping', clip); continue
            sys.exit('missing ' + clip)
        env = envelope(pcm(clip, tr)); dur = len(env) / 100; s0, s1 = speech_span(env)
        if prev is not None: t += SCENE_GAP if ln['scene'] != prev else GAP
        lines.append({**ln, 'at': round(t, 3), 'dur': round(dur, 3), 'words': [{'w': w[0], 'start': round(t + w[1] - (tr[0] if tr else 0), 3), 'end': round(t + min(w[2], tr[1] if tr else 99) - (tr[0] if tr else 0), 3)} for w in WT[ln['id']] if not tr or (w[1] >= tr[0] - 0.01 and w[1] < tr[1])] if ln['id'] in WT else [{**w, 'start': round(t + w['start'], 3), 'end': round(t + w['end'], 3)} for w in words(ln['text'], s0, s1)],
                      'mouth': mouth_cues(env, dur)})
        if tr: assert ' '.join(w['w'] for w in lines[-1]['words']) == ln['text'], (ln['id'], ln['text'])
        inputs += (['-ss', str(tr[0]), '-to', str(tr[1])] if tr else []) + ['-i', clip]; delays.append(int(round(t * 1000)))
        t += dur; prev = ln['scene']
    total = round(t + TAIL, 2)
    beats = []
    for ln in lines:
        if beats and beats[-1]['scene'] == ln['scene']: continue
        beats.append({'scene': ln['scene'], 'at': 0 if not beats else ln['at'] - (SCENE_GAP / 2)})
    for i, b in enumerate(beats):
        b['at'] = round(b['at'], 3); b['len'] = round((beats[i + 1]['at'] if i + 1 < len(beats) else total) - b['at'], 3)
    json.dump({'about': 'Made by tools/build_timeline.py from vo.json and audio/*.mp3. Do not edit by hand.', 'duration': total,
               'beats': beats, 'lines': lines, **({'limits': C['limits']} if 'limits' in C else {})}, open(f'timeline-{cut}.json' if cut else 'timeline.json', 'w'), indent=1)
    f = ''.join(f'[{i}:a]adelay={d}|{d}[a{i}];' for i, d in enumerate(delays)) + ''.join(f'[a{i}]' for i in range(len(delays))) + \
        f'amix=inputs={len(delays)}:normalize=0,apad=whole_dur={total}[out]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', f, '-map', '[out]', '-ac', '2', '-ar', '44100', os.environ.get('MIX', 'audio/mix.wav')], check=True)
    print(f'{len(lines)} lines, {len(beats)} beats, {total} s')


main()
