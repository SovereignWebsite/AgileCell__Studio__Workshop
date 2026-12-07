// Tour of cl-4.webgl's management views (F-0024 deliverable 5): the galaxy, then one delivery (F-0021).
// The galaxy (Gravity) runs on its own clock, so it is recorded on F-0014's virtual clock (../vt.js); the delivery map
// has its own deterministic window.seek(t), t 0..1 over the delivery's window. 30 fps, 1920x1080, JPEG frames.
//   (in Site__Agent__WebGL) cd preview && python3 -m http.server 8813
//   OUT=frames BASE=http://localhost:8813/views/ GAL=10 MAP=36 node record-tour.js
const { chromium } = require('playwright'), fs = require('fs'), path = require('path')
const FPS = 30, OUT = process.env.OUT || 'frames', BASE = process.env.BASE || 'http://localhost:8813/views/'
const GAL = +(process.env.GAL || 10), MAP = +(process.env.MAP || 36)
;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  let n = 0; const shot = async p => p.screenshot({ path: `${OUT}/f${String(n++).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 90 })
  // 1. the galaxy, on a virtual clock
  const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 } })
  // a fixed seed for Math.random, so two runs of the galaxy draw the same frames (vt.js fixes the clock)
  await ctx.addInitScript(() => { let s = 20261207; Math.random = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 } })
  await ctx.addInitScript({ path: path.join(__dirname, '..', 'vt.js') })
  const g = await ctx.newPage(); g.on('pageerror', e => console.log('ERR galaxy', e.message.slice(0, 160)))
  await g.goto(BASE + '#stage=galaxy'); await g.evaluate(() => window.viewsReady)
  await g.evaluate(() => __vt.start())   // from here the page sees only virtual time
  for (let i = 0; i < 180; i++) await g.evaluate(() => __vt.step(1000 / 30))   // settle six virtual seconds
  for (let i = 0; i < GAL * FPS; i++) { await g.evaluate(() => __vt.step(1000 / 30)); await shot(g) }
  console.log('galaxy', n)
  // 2. one delivery, by its own seek
  const m = await (await b.newContext({ viewport: { width: 1920, height: 1080 } })).newPage(); m.on('pageerror', e => console.log('ERR map', e.message.slice(0, 160)))
  await m.goto(BASE + '#d=F-0021&stage=map'); await m.evaluate(() => window.viewsReady); await m.waitForTimeout(1500)
  for (let i = 0; i < MAP * FPS; i++) { await m.evaluate(t => window.seek(t), i / (MAP * FPS - 1)); await shot(m) }
  console.log('map', n)
  await b.close()
})()
