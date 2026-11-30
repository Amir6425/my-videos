const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 900, height: 200 }, deviceScaleFactor: 2 });
  await p.goto('file://' + process.argv[2]); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1200);
  console.log(await p.evaluate(() => document.fonts.check('600 38px Montserrat')));
  await p.locator('#wm').screenshot({ path: process.argv[3], omitBackground: true }); await b.close(); })();
