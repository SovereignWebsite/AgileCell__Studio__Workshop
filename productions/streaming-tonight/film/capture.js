// Capture the real page https://data.promptugal.news/streaming/ as browser screenshots.
// Rights: these are pictures of the page as the page shows itself. This script never
// reads or saves the page's text, titles, posters or data: it records only clip
// rectangles (CSS px) and the time of capture. Output stays outside git.
// Run: node capture.js [outDir]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const URL = 'https://data.promptugal.news/streaming/';
const OUT = path.resolve(process.argv[2] || '/tmp/claude-0/s/288200242928/scratchpad/streaming-tonight/captures');
const VIEW = { width: 430, height: 932 };
const DPR = 2.5;               // 430 x 2.5 = 1075 px wide
const W = VIEW.width;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const manifest = { url: URL, viewport: VIEW, deviceScaleFactor: DPR, started: new Date().toISOString(), shots: [] };
  const browser = await chromium.launch();

  async function open(dpr) {
    const page = await browser.newPage({ viewport: VIEW, deviceScaleFactor: dpr });
    await page.goto(URL, { waitUntil: 'networkidle', timeout: 90000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1500);
    return page;
  }
  const yOf = (page, sel, nth = 0) => page.locator(sel).nth(nth).evaluate(e => e.getBoundingClientRect().top + scrollY);
  // anchors: { key: Locator } -> the element's top and height, in CSS px, relative to the clip.
  async function shot(page, name, y, h, note, dpr = DPR, anchors = {}) {
    y = Math.max(0, Math.round(y)); h = Math.round(h);
    const a = {};
    for (const [k, loc] of Object.entries(anchors)) {
      const r = await loc.first().evaluate(e => { const b = e.getBoundingClientRect(); return { top: b.top + scrollY, left: b.left, w: b.width, h: b.height }; });
      a[k] = { y: Math.round(r.top - y), x: Math.round(r.left), w: Math.round(r.w), h: Math.round(r.h) };
    }
    await page.evaluate(y => window.scrollTo(0, y), y);
    await page.waitForTimeout(250);
    const file = path.join(OUT, name + '.jpg');
    await page.screenshot({ path: file, type: 'jpeg', quality: 92, fullPage: true, clip: { x: 0, y, width: W, height: h } });
    manifest.shots.push({ name: name + '.jpg', y, h, width: W, dpr, note, anchors: a, at: new Date().toISOString() });
    console.log('captured', name, y, h);
  }

  // 1. Header close-up at high density, for the version and data-read proof.
  let page = await open(5);
  await shot(page, 'header-hd', 0, 200, 'Site header: version and data-read line', 5, { version: page.locator('text=/Version v/') });
  await page.close();

  page = await open(DPR);
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  manifest.pageHeight = H;
  await shot(page, 'top', 0, 1320, 'Top of page: header, title, intro, TMDB attribution, start of Explore', DPR,
    { version: page.locator('text=/Version v/'), h1: page.locator('h1'), tmdb: page.locator('img[alt*="TMDB" i], img[src*="tmdb" i]'), explore: page.locator('#h-explore') });
  let y = await yOf(page, '#h-explore');
  const charts = await yOf(page, 'h3', 1); // Charts
  const pivot = await yOf(page, 'h3', 2);  // Pivot table
  const exA = () => ({ filter: page.locator('#st-explore h3').nth(0), selects: page.locator('#st-explore select').nth(0), charts: page.locator('#st-explore h3').nth(1), svg1: page.locator('#st-explore svg').nth(0), svg2: page.locator('#st-explore svg').nth(1) });
  await shot(page, 'explore', y - 20, (pivot - 20) - (y - 20), 'Explore: filters, results table, charts', DPR, exA());
  await shot(page, 'pivot', pivot - 20, 1000, 'Explore: pivot table', DPR, { table: page.locator('#st-explore table').nth(1) });
  y = await yOf(page, '#lists');
  await shot(page, 'lists-gb', y - 20, 2000, 'The lists: United Kingdom, Netflix films', DPR, { gb: page.locator('#gb'), first: page.locator('#gb ~ * table, #gb ~ table').first() });
  // Each service's first list in the United Kingdom, then Portugal.
  const svc = ['Disney+: Films', 'Prime Video: Films', 'Apple TV+: Films'];
  for (let i = 0; i < svc.length; i++) {
    y = await page.locator('h3', { hasText: svc[i] }).first().evaluate(e => e.getBoundingClientRect().top + scrollY);
    await shot(page, 'svc-gb-' + (i + 2), y - 20, 1400, 'United Kingdom list header and first rows: ' + svc[i].split(':')[0]);
  }
  y = await yOf(page, '#pt');
  await shot(page, 'lists-pt', y - 20, 1600, 'Portugal: heading and first list');

  // Details: the second title of the first list, closed then open, same clip.
  const summary = page.locator('#gb ~ * summary').nth(1);
  const sy = await summary.evaluate(e => e.getBoundingClientRect().top + scrollY);
  await shot(page, 'details-closed', sy - 330, 1100, 'A list row before Details is opened', DPR, { summary: summary });
  await summary.click();
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1200);
  await page.evaluate(() => Promise.all([...document.images].filter(i => i.closest('details[open]')).map(i => i.decode().catch(() => 0))));
  await shot(page, 'details-open', sy - 330, 1100, 'The same row with Details open', DPR, { summary: summary, body: summary.locator('xpath=..') });
  await summary.click();
  await page.waitForTimeout(400);

  // Filter: Service = Netflix, the charts redraw.
  y = await yOf(page, '#h-explore');
  const sel = page.locator('#st-explore select').nth(1);
  await sel.selectOption({ index: 1 });
  await page.waitForTimeout(1200);
  const pv2 = await yOf(page, 'h3', 2);
  await shot(page, 'explore-filtered', y - 20, (pv2 - 20) - (y - 20), 'Explore after choosing the first service in the Service filter', DPR, exA());
  await sel.selectOption({ index: 0 });
  await page.waitForTimeout(1200);

  // SQL: default state, then a preset query run in the browser.
  const sqlY = await page.locator('h3', { hasText: 'SQL' }).first().evaluate(e => e.getBoundingClientRect().top + scrollY);
  const sqA = () => ({ presets: page.locator('button.st-btn').first(), preset: page.locator('button.st-btn', { hasText: 'UK and Portugal compared' }), sql: page.locator('textarea.st-sql'), run: page.locator('button.st-run') });
  await shot(page, 'sql-before', sqlY - 20, 900, 'SQL: default query, not yet run', DPR, sqA());
  await page.locator('button.st-btn', { hasText: 'UK and Portugal compared' }).click();
  await page.waitForTimeout(400);
  await shot(page, 'sql-preset', sqlY - 20, 900, 'SQL: preset "UK and Portugal compared" clicked (the site runs it at once)', DPR, sqA());
  await page.locator('button.st-run').click();
  await page.waitForTimeout(2500);
  await shot(page, 'sql-result', sqlY - 20, 900, 'SQL: Run pressed, the query run in the browser, with its result', DPR, { ...sqA(), result: page.locator('#st-explore table').last() });

  manifest.finished = new Date().toISOString();
  fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
