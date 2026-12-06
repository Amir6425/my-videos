const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 600, height: 200 }, deviceScaleFactor: 2 });
  await p.goto('file://' + process.argv[2]); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1200);
  console.log('font', await p.evaluate(() => document.fonts.check('800 27px Montserrat')));
  await p.locator('#pad').screenshot({ path: process.argv[3], omitBackground: true }); await b.close(); })();
