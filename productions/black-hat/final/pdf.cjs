// Print the deck to PDF, one 16:9 page per slide, stills and links in place of video. node pdf.cjs <deck.html> <out.pdf>
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [src, dst] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.resolve(src));
  await p.emulateMedia({ media: 'print' });
  await p.pdf({ path: dst, width: '13.333in', height: '7.5in', printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
