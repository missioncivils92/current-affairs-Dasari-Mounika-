const { chromium } = require('playwright');
(async () => {
  const [,, html, out, label] = process.argv;  // label: optional footer text, e.g. 'Week 50, 2026'
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + html, { waitUntil: 'load' });
  await p.pdf({ path: out, format: 'A4', printBackground: true, displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate: '<div style="font-size:7pt;width:100%;text-align:center;color:#888;font-family:DejaVu Sans">Decode UPSC with Mounika' + (label ? ' · ' + label : '') + ' · Page <span class="pageNumber"></span> of <span class="totalPages"></span></div>',
    margin: { top: '14mm', bottom: '16mm', left: '13mm', right: '13mm' } });
  await b.close();
})();
