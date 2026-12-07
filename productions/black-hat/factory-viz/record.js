// Records Factory City frame by frame on a virtual clock (vt.js, from F-0014's recorders), 30 fps, 1920x1080.
//   python3 -m http.server 8777   (in this folder), then:  OUT=frames SECS=64 node record.js && ffmpeg ... (see README.md)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path')
const FPS = 30, OUT = process.env.OUT || 'frames', SECS = +(process.env.SECS || 64), URL = process.env.URL || 'http://localhost:8777/index.html?rec'
;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } })
  await p.addInitScript({ path: path.join(__dirname, 'vt.js') })
  p.on('pageerror', e => console.log('ERR', e.message))
  await p.goto(URL); await p.waitForTimeout(1500); await p.evaluate(() => __vt.start())
  const t0 = Date.now()
  for (let n = 0; n < SECS * FPS; n++) {
    await p.evaluate(() => __vt.step(1000 / 30))
    await p.screenshot({ path: `${OUT}/f${String(n).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 90 })
    if (n % 300 === 0) console.log(n, ((Date.now() - t0) / 1000).toFixed(0) + 's')
  }
  await b.close()
})()
