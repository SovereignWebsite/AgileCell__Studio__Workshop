// Deterministic export: Playwright seeks a clip frame by frame, ffmpeg encodes H.264 at 1920 x 1080.
// Usage: node export.cjs <clip> [out.mp4] [--fps 30] [--jobs 4]
// Needs Node 22, the playwright package with its Chromium, and ffmpeg with libx264. Output is silent.
const { mkdtempSync, rmSync, readdirSync } = require('node:fs');
const { join, resolve } = require('node:path');
const { tmpdir } = require('node:os');
const { pathToFileURL } = require('node:url');
const { spawnSync } = require('node:child_process');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const pos = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const clip = pos[0] || 'incidents', FPS = +opt('fps', 30), JOBS = +opt('jobs', 4);
const url = pathToFileURL(join(__dirname, 'index.html')).href + '?export=1&clip=' + clip;

async function open(browser) {
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', (e) => console.error('page error:', e.message));
  await p.goto(url);
  const info = await p.evaluate(() => window.filmReady);
  return { p, info };
}

(async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  try {
    const out = resolve(pos[1] || `${clip}.mp4`);
    const probe = await open(browser); const dur = probe.info.duration; await probe.p.close();
    const total = Math.round(dur * FPS), per = Math.ceil(total / JOBS);
    const work = mkdtempSync(join(tmpdir(), 'bh-')); const t0 = Date.now();
    await Promise.all(Array.from({ length: JOBS }, async (_, j) => {
      const a = j * per, b = Math.min(total, a + per); if (a >= b) return;
      const { p } = await open(browser);
      for (let n = a; n < b; n++) {
        await p.evaluate((t) => window.seek(t), n / FPS);
        await p.locator('#stage').screenshot({ path: join(work, String(n).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 92 });
      }
      await p.close();
    }));
    console.log(clip, 'frames:', readdirSync(work).length, `${((Date.now() - t0) / 1000).toFixed(0)} s`);
    const r = spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(work, '%05d.jpg'),
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-movflags', '+faststart', out], { stdio: 'inherit' });
    if (r.status !== 0) throw new Error('ffmpeg failed');
    rmSync(work, { recursive: true, force: true });
    console.log('wrote', out);
  } finally { await browser.close(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
