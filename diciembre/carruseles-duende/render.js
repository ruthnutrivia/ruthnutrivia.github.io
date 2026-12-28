const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file://' + __dirname + '/duende.html', { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const els = await p.$$('.s');
  for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: __dirname + `/duende-0${i + 1}.png` });
  await b.close();
})();
