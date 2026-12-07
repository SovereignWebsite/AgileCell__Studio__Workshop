// Capture the real MATCHi TV pages for Rocks Lane Chiswick as browser screenshots (phone width).
// Players are private people: every video frame and stream thumbnail is blurred in the page
// before the screenshot is taken (CSS filter), and the "Tag Players" area is hidden. This script
// records no text from the pages, only clip rectangles and the time of capture. Output stays outside git.
// Run: node capture.js [outDir]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const WATCH = 'https://matchi.tv/watch?s=wnvq2ixj5eo';
const CHANNEL = 'https://matchi.tv/streams/rocks%20lane%20chiswick';
const OUT = path.resolve(process.argv[2] || '/tmp/claude-0/s/380936765061/scratchpad/padel/captures');
const VIEW = { width: 430, height: 932 }, DPR = 2.5;
const PRIVACY_CSS = `
  video, canvas, img:not([src$=".svg"]), [style*="background-image"], .vjs-poster, .vjs-tech { filter: blur(28px) saturate(.7) !important; }
  [class*="banner" i], [id*="holid" i], iframe, ins { visibility: hidden !important; }
`;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const manifest = { viewport: VIEW, deviceScaleFactor: DPR, started: new Date().toISOString(), shots: [] };
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: VIEW, deviceScaleFactor: DPR, locale: 'en-GB', timezoneId: 'Europe/London' });
  async function open(url) {
    const page = await ctx.newPage();
    await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
    await page.addStyleTag({ content: PRIVACY_CSS });
    await page.evaluate(() => { for (const v of document.querySelectorAll('video')) { v.muted = true; v.pause(); } });
    await page.waitForTimeout(2500);
    return page;
  }
  async function shot(page, name, y, h, note) {
    await page.evaluate(() => { for (const v of document.querySelectorAll('video')) v.pause(); });
    const file = path.join(OUT, name + '.jpg');
    await page.screenshot({ path: file, type: 'jpeg', quality: 92, fullPage: true, clip: { x: 0, y, width: VIEW.width, height: h } });
    manifest.shots.push({ name: name + '.jpg', y, h, note, at: new Date().toISOString() });
    console.log('captured', name, y, h);
  }
  let page = await open(WATCH);
  manifest.watch = { url: WATCH, pageHeight: await page.evaluate(() => document.documentElement.scrollHeight) };
  await shot(page, 'watch', 0, 1400, 'Stream page: player (blurred), title, date, time, club, channel');
  await page.close();
  page = await open(CHANNEL);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await page.waitForTimeout(2000);
  await page.addStyleTag({ content: PRIVACY_CSS });
  await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(800);
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  manifest.channel = { url: CHANNEL, pageHeight: H };
  await shot(page, 'channel', 0, Math.min(H, 4200), 'Channel page: followers, streams, recent padel streams (thumbnails blurred)');
  await page.close();
  manifest.finished = new Date().toISOString();
  fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
