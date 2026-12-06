// Export the film frame by frame from its own player, then encode H.264 MP4 with FFmpeg.
// Needs Node 22, Playwright (Chromium) and ffmpeg with libx264 and AAC.
// Run:   node export.js <out.mp4> [--captures file:///.../captures/] [--jobs 4] [--from 0 --to 41]
// Stills: node export.js --stills 0.8,3.5,... <outDir>   (PNG frames for checking)
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf('--' + name); return i >= 0 ? args.splice(i, 2)[1] : dflt; };
const stills = opt('stills', null);
const captures = opt('captures', null);
const jobs = +opt('jobs', 4);
const from = opt('from', null), to = opt('to', null);
const out = path.resolve(args[0] || 'streaming-tonight.mp4');
const player = pathToFileURL(path.join(__dirname, 'index.html')).href + '?export=1' + (captures ? '&captures=' + encodeURIComponent(captures) : '');

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.route(/^https?:/, r => { errors.push('network: ' + r.request().url()); r.abort(); });
  await page.goto(player);
  await page.waitForFunction(() => window.filmReady || window.filmError, null, { timeout: 60000 });
  const err = await page.evaluate(() => window.filmError);
  if (err || errors.length) throw new Error('Player failed: ' + (err || errors.join('; ')));
  return page;
}

(async () => {
  const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  try {
    if (stills) {
      fs.mkdirSync(out, { recursive: true });
      const page = await openPage(browser);
      for (const t of stills.split(',').map(Number)) {
        await page.evaluate(t => window.film.seek(t), t);
        await page.screenshot({ path: path.join(out, `still-${t.toFixed(2).padStart(5, '0')}.png`) });
      }
      console.log('stills written to', out);
      return;
    }
    const probe = await openPage(browser);
    const { duration, fps } = await probe.evaluate(() => ({ duration: window.film.duration, fps: window.film.fps }));
    await probe.close();
    const first = from ? Math.round(+from * fps) : 0;
    const last = to ? Math.round(+to * fps) : Math.round(duration * fps);
    const work = fs.mkdtempSync(path.join(path.dirname(out), '.frames-'));
    const total = last - first;
    console.log(`Rendering ${total} frames at ${fps} fps with ${jobs} pages into ${work}`);
    let done = 0;
    await Promise.all(Array.from({ length: jobs }, async (_, j) => {
      const page = await openPage(browser);
      for (let n = first + j; n < last; n += jobs) {
        await page.evaluate(t => window.film.seek(t), n / fps);
        await page.screenshot({ path: path.join(work, `${String(n - first).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 94 });
        if (++done % 150 === 0) console.log(`  ${done}/${total}`);
      }
      await page.close();
    }));
    const secs = total / fps;
    execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y',
      '-framerate', String(fps), '-i', path.join(work, '%05d.jpg'),
      '-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=48000',
      '-map', '0:v:0', '-map', '1:a:0', '-t', String(secs),
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-maxrate', '16M', '-bufsize', '32M', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv,setsar=1',
      '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
      '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', out], { stdio: 'inherit' });
    fs.rmSync(work, { recursive: true, force: true });
    console.log('Wrote', out);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
