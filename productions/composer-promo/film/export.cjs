// Export one part frame by frame from its own player, then encode H.264 MP4 with the composer's own track under it.
// Needs Node 22, Playwright (Chromium) and ffmpeg (libx264, AAC).
//   node export.cjs --part a --audio <track.wav> <out.mp4> [--assets file:///.../assets/] [--jobs 4] [--scale 0.6667]
//   node export.cjs --part a --stills 1,4.5,... <outDir>          (PNG stills for checking)
// The audio is cut from the same start and duration as the part's audio data (audio-<part>.js), with short fades.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { pathToFileURL } = require('url');

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf('--' + name); return i >= 0 ? args.splice(i, 2)[1] : dflt; };
const part = opt('part', 'a');
const stills = opt('stills', null);
const assets = opt('assets', null);
const audio = opt('audio', null);
const jobs = +opt('jobs', 4);
const scale = +opt('scale', 1);
const out = path.resolve(args[0] || `composer-promo-${part}.mp4`);
const player = pathToFileURL(path.join(__dirname, 'index.html')).href + `?export=1&part=${part}` + (assets ? '&assets=' + encodeURIComponent(assets) : '');
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, 'timeline.js'), 'utf8'), sandbox);
vm.runInNewContext(fs.readFileSync(path.join(__dirname, `audio-${part}.js`), 'utf8'), sandbox);
const P = sandbox.window.PARTS[part], AD = sandbox.window['AUDIO_' + part];
const [W, H] = P.size;

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: scale });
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
        await page.screenshot({ path: path.join(out, `${part}-${t.toFixed(2).padStart(5, '0')}.png`) });
      }
      console.log('stills written to', out);
      return;
    }
    if (!audio) throw new Error('--audio <track.wav> is needed (his published track, kept outside git)');
    const fps = P.fps, total = Math.round(P.duration * fps);
    const work = fs.mkdtempSync(path.join(path.dirname(out), '.frames-'));
    console.log(`Rendering part ${part}: ${total} frames at ${fps} fps, ${W * scale}x${H * scale}, ${jobs} pages, into ${work}`);
    let done = 0;
    await Promise.all(Array.from({ length: jobs }, async (_, j) => {
      const page = await openPage(browser);
      for (let n = j; n < total; n += jobs) {
        await page.evaluate(t => window.film.seek(t), n / fps);
        await page.screenshot({ path: path.join(work, `${String(n).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 93 });
        if (++done % 150 === 0) console.log(`  ${done}/${total}`);
      }
      await page.close();
    }));
    const secs = total / fps;
    execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y',
      '-framerate', String(fps), '-i', path.join(work, '%05d.jpg'),
      '-ss', String(AD.start), '-t', String(secs), '-i', audio,
      '-map', '0:v:0', '-map', '1:a:0', '-t', String(secs),
      '-af', `afade=t=in:st=0:d=0.6,afade=t=out:st=${(secs - 1.2).toFixed(2)}:d=1.2,aresample=48000`,
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
      '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2:out_color_matrix=bt709:out_range=tv,setsar=1',
      '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
      '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], { stdio: 'inherit' });
    fs.rmSync(work, { recursive: true, force: true });
    console.log('Wrote', out);
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
