const { chromium } = require('playwright');
const CSS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;1,500&display=swap');
*{margin:0;padding:0} body{width:1080px;height:1920px;background:transparent}
.g{position:absolute;left:0;right:0;top:0;height:900px;background:linear-gradient(180deg,rgba(35,25,18,.42) 0%,rgba(35,25,18,.28) 55%,rgba(35,25,18,0) 100%)}
.t{position:absolute;left:0;right:0;text-align:center;font-family:'Playfair Display',serif;font-weight:500;color:#fff;
   line-height:1.02;transform:scaleX(.8);text-shadow:0 2px 14px rgba(40,25,15,.8),0 0 4px rgba(40,25,15,.6)}`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(`<html><head><style>${CSS}</style></head><body><div class="g"></div>
  <div class="t" style="top:230px;font-size:120px">Nochebuena<br>con SIBO</div>
  <div class="t" style="top:520px;font-size:78px">3 cosas que SÍ<br>te van a ayudar</div>
  <div class="t" style="top:720px;font-size:56px;font-style:italic">(te las dejo en la descripción 👇)</div></body></html>`, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: 'texto.png', omitBackground: true }); await b.close();
})();
