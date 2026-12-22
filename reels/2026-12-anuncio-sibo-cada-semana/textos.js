// Estilo de Ruth: Playfair Display crema, estrecha, sin recuadros, sombra suave.
const { chromium } = require('playwright');
const CSS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;1,500&display=swap');
*{margin:0;padding:0} body{width:1080px;height:1920px;background:transparent}
.t{position:absolute;left:0;right:0;text-align:center;font-family:'Playfair Display',serif;font-weight:500;color:#fff4c7;
   line-height:1.02;transform:scaleX(.8);text-shadow:0 2px 12px rgba(60,40,25,.55),0 0 3px rgba(60,40,25,.35)}`;
const capas = {
  'titulo': `<div class="t" style="top:120px;font-size:86px">El SIBO que VUELVE<br>una y otra vez</div>`,
  'mensaje': `<div class="t" style="top:1130px;font-size:80px;font-style:italic">«Hice el tratamiento<br>del SIBO y a los 2 meses<br>estaba IGUAL»</div>`,
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [k, html] of Object.entries(capas)) {
    await p.setContent(`<html><head><style>${CSS}</style></head><body>${html}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `${k}.png`, omitBackground: true });
  }
  await b.close();
})();
