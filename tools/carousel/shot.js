const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file://' + __dirname + '/carousel.html'); await p.evaluate(() => document.fonts.ready);
  const s = await p.$$('.slide'); for (let i = 0; i < s.length; i++) await s[i].screenshot({ path: `s${i + 1}.jpg`, type: 'jpeg', quality: 92 });
  await b.close(); })();
