# Turn a stretch of one of the composer's published tracks into per-frame numbers the player reads,
# so every frame is a pure function of t and the picture moves with his music.
# Run: python3 analyse.py <track.wav> <start_s> <duration_s> <out: audio-a.js> [fps]
# Out: a .js file that sets window.AUDIO_<part> (part from the file name, audio-a.js) to {start, duration, fps, level[], bands[][12], onset[], peaks[]} (values 0..1, 3 decimals).
import sys, json, subprocess
import numpy as np
src, start, dur, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
fps = int(sys.argv[5]) if len(sys.argv) > 5 else 30
SR = 22050
raw = subprocess.run(['ffmpeg', '-v', 'quiet', '-ss', str(start), '-t', str(dur), '-i', src,
                      '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
a = np.frombuffer(raw, np.int16).astype(np.float64) / 32768
N = int(round(dur * fps)); W = 4096; hop = SR / fps
win = np.hanning(W)
edges = np.geomspace(40, 10000, 13)
freqs = np.fft.rfftfreq(W, 1 / SR)
idx = [(freqs >= edges[i]) & (freqs < edges[i + 1]) for i in range(12)]
level, bands, flux = [], [], []
prev = None
for n in range(N):
    c = int(n * hop); seg = a[max(0, c - W // 2): c + W // 2]
    seg = np.pad(seg, (0, W - len(seg)))
    mag = np.abs(np.fft.rfft(seg * win))
    level.append(np.sqrt(np.mean(seg ** 2)))
    b = np.array([np.sqrt(np.mean(mag[m] ** 2)) for m in idx])
    bands.append(b)
    lm = np.log1p(mag * 10)
    flux.append(0 if prev is None else np.sum(np.maximum(0, lm - prev)))
    prev = lm
level = np.array(level); bands = np.array(bands); flux = np.array(flux)
def norm(x, p=98):
    hi = np.percentile(x, p) or 1
    return np.clip(x / hi, 0, 1)
def smooth(x, att=0.6, rel=0.12):
    y = np.zeros_like(x); v = 0
    for i, s in enumerate(x):
        v += (s - v) * (att if s > v else rel); y[i] = v
    return y
L = smooth(norm(20 * np.log10(level + 1e-6) - 20 * np.log10(level + 1e-6).min()))
B = np.stack([smooth(norm(np.log1p(bands[:, k] * 50))) for k in range(12)], 1)
O = norm(flux - np.convolve(flux, np.ones(15) / 15, 'same'))
peaks = [i for i in range(2, N - 2) if O[i] > 0.55 and O[i] == O[i - 2:i + 3].max()]
r = lambda x: [round(float(v), 3) for v in x]
data = json.dumps({'start': start, 'duration': dur, 'fps': fps,
           'level': r(L), 'bands': [r(row) for row in B], 'onset': r(O), 'peaks': [round(p / fps, 3) for p in peaks]},
          separators=(',', ':'))
part = out.rsplit('-', 1)[-1].split('.')[0]
open(out, 'w').write(f'window.AUDIO_{part}=' + data + ';\n')
print(out, N, 'frames,', len(peaks), 'peaks')
