// Deterministic export: Playwright seeks the film frame by frame, FFmpeg encodes H.264.
// Usage:
//   node export.cjs [out.mp4] [--fps 30] [--jobs 4] [--from 0] [--to 85]
//   node export.cjs --stills 2,15,30 [--outdir dir]     (PNG stills at those seconds)
// Needs Node 22, the playwright package with its Chromium, and ffmpeg with libx264.
// Output is silent; narration and score are added later, only with the producer's yes.
const { mkdtempSync, mkdirSync, rmSync, readdirSync } = require('node:fs');
const { join, resolve } = require('node:path');
const { tmpdir } = require('node:os');
const { pathToFileURL } = require('node:url');
const { spawnSync } = require('node:child_process');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : dflt; };
const positional = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const FPS = +opt('fps', 30), JOBS = +opt('jobs', 4);
const page = pathToFileURL(join(__dirname, 'index.html')).href + '?export=1';
const WIDTH = 540, HEIGHT = 960, SCALE = 2; // CSS layout at 540 x 960, captured at 1080 x 1920

async function open(browser) {
  const ctx = await browser.newContext({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: SCALE });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => console.error('page error:', e.message));
  await p.goto(page);
  const info = await p.evaluate(() => window.filmReady);
  if (!info.webgl) throw new Error('WebGL is unavailable; refusing to export a blank set');
  return { ctx, p, info };
}

async function main() {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  try {
    const stills = opt('stills', null);
    if (stills) {
      const outdir = resolve(opt('outdir', join(process.cwd(), 'stills')));
      mkdirSync(outdir, { recursive: true });
      const { p } = await open(browser);
      for (const s of stills.split(',').map(Number)) {
        await p.evaluate((t) => window.seek(t), s);
        const f = join(outdir, `t${String(s.toFixed(1)).padStart(5, '0')}.png`);
        await p.locator('#stage').screenshot({ path: f });
        console.log(f);
      }
      return;
    }
    const out = resolve(positional[0] || join(process.cwd(), 'four-modes-one-vault-draft.mp4'));
    const probe = await open(browser);
    const duration = probe.info.duration; await probe.ctx.close();
    const from = +opt('from', 0), to = +opt('to', duration);
    const first = Math.round(from * FPS), last = Math.round(to * FPS); // exclusive
    const work = mkdtempSync(join(tmpdir(), 'fmov-'));
    const t0 = Date.now();
    const per = Math.ceil((last - first) / JOBS);
    await Promise.all(Array.from({ length: JOBS }, async (_, j) => {
      const a = first + j * per, b = Math.min(last, a + per); if (a >= b) return;
      const { ctx, p } = await open(browser);
      for (let n = a; n < b; n++) {
        await p.evaluate((t) => window.seek(t), n / FPS);
        await p.screenshot({ path: join(work, String(n - first).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 93 });
        if (j === 0 && (n - a) % 60 === 0) console.log(`frame ${n - a}/${b - a} (worker 0), ${((Date.now() - t0) / 1000).toFixed(0)} s`);
      }
      await ctx.close();
    }));
    console.log('frames:', readdirSync(work).length);
    const r = spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(work, '%05d.jpg'),
      '-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000', '-shortest',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-r', String(FPS),
      '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', out], { stdio: 'inherit' });
    if (r.status !== 0) throw new Error('ffmpeg failed');
    rmSync(work, { recursive: true, force: true });
    console.log('wrote', out, `in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  } finally { await browser.close(); }
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
