// Records Factory City frame by frame through its own deterministic seek(t): 30 fps, 1920x1080, JPEG frames.
//   python3 -m http.server 8777   (in this folder), then:  OUT=frames node record.js   (then ffmpeg, see README.md)
// The maker's film/export.cjs can do the same: the entry is index.html?export=1, with window.filmReady and window.seek(t).
const { chromium } = require('playwright'), fs = require('fs')
const FPS = 30, OUT = process.env.OUT || 'frames', URL = process.env.URL || 'http://localhost:8777/index.html?export=1'
;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: +(process.env.VW || 1920), height: +(process.env.VH || 1080) } })
  p.on('pageerror', e => console.log('ERR', e.message))
  await p.goto(URL); await p.evaluate(() => window.filmReady)
  const secs = +(process.env.SECS || await p.evaluate(() => window.duration)), t0 = Date.now()
  for (let n = 0; n < secs * FPS; n++) {
    await p.evaluate(t => window.seek(t), n / FPS)
    await p.screenshot({ path: `${OUT}/f${String(n).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 90 })
    if (n % 300 === 0) console.log(n, ((Date.now() - t0) / 1000).toFixed(0) + 's')
  }
  await b.close()
})()
