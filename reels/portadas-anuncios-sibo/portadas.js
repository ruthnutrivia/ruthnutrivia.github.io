// Portadas de los anuncios SIBO: fondo blanco con el dibujo del aparato digestivo, título Playfair
// con palabra clave en morado y foto de Ruth recortada (sin fondo) abajo.
const { chromium } = require('playwright');
const p = [
  ['portada-1', 'c1.png', 'El SIBO<br>que <i>VUELVE</i>', '…aunque ya hiciste el tratamiento', 1180],
  ['portada-2', 'c2.png', 'FODMAP no es<br><i>tratar el SIBO</i>', 'Lo que nadie te explica', 1150],
  ['portada-3', 'c3.png', 'SIBO y el eterno<br><i>«empiezo el lunes»</i>', 'El momento perfecto nunca llega', 1150],
];
const html = (img, t, s, h) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,700&display=swap" rel="stylesheet">
<style>html,body{margin:0;width:1080px;height:1920px;background:#fff;font-family:'Playfair Display',serif;overflow:hidden}
.bg{position:absolute;left:0;top:200px;width:1080px}
.t{position:absolute;left:60px;width:960px;top:300px;text-align:center;color:#3b4747}
.h{font-size:104px;line-height:1.05}.h i{color:#8a4f86;font-weight:700}
.s{font-weight:700;font-size:54px;line-height:1.25;margin-top:30px}
.f{position:absolute;bottom:0;left:50%;transform:translateX(-50%);height:${h}px;filter:drop-shadow(0 18px 30px rgba(0,0,0,.12))}
</style></head><body><img class="bg" src="fondo-limpio.png"><div class="t"><div class="h">${t}</div><div class="s">${s}</div></div>
<img class="f" src="${img}"></body></html>`;
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [n, img, t, s, h] of p) {
    require('fs').writeFileSync(`${n}.html`, html(img, t, s, h));
    await pg.goto('file://' + process.cwd() + `/${n}.html`, { waitUntil: 'networkidle' });
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: `${n}.jpg`, type: 'jpeg', quality: 93 });
  }
  await b.close();
})();
