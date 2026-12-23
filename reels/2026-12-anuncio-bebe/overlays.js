// Genera los PNG transparentes (1080x1920) del anuncio «¿Y para cuándo esperas el bebé?»
// Estilo de Ruth: serif crema, palabra clave en MAYÚSCULAS, sin tarjetas, sombra suave.
const { chromium } = require('playwright');
const fs = require('fs');
const OFF = 0.30; // recorte inicial del clip original
// [inicio, fin] en segundos del clip original
const subs = [
  [3.39, 4.70, 'Si te lo han preguntado'],
  [4.70, 6.00, 'sin estar <b>EMBARAZADA</b>,'],
  [6.00, 7.45, 'este vídeo es para ti'],
  [7.70, 10.15, 'Esa hinchazón que va a más con las horas'],
  [10.15, 11.20, 'no es <b>NORMAL</b>,'],
  [11.20, 12.60, 'ni es <b>CULPA</b> tuya'],
  [12.60, 15.05, 'Y comer cada vez <b>MENOS</b> no la arregla'],
  [15.05, 17.35, 'Muchas veces solo te deja más cansada'],
  [17.35, 18.40, 'y con más <b>HAMBRE</b>'],
  [18.40, 20.15, 'Lo que sí ayuda es entender'],
  [20.15, 21.85, 'qué le pasa a tu <b>DIGESTIÓN</b>'],
  [21.85, 23.60, 'Y eso se puede <b>TRABAJAR</b>'],
  [23.60, 25.20, '<b>SÍGUEME</b> y te cuento'],
  [25.20, 26.75, 'cómo lo hago en consulta'],
];
const CSS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=Inter:wght@500;600&display=swap');
*{margin:0;padding:0} body{width:1080px;height:1920px;background:transparent;position:relative}
.sub{position:absolute;left:60px;right:60px;top:1250px;text-align:center;font-family:'Playfair Display',serif;font-weight:600;font-size:76px;line-height:1.08;color:#fff4c7;
 transform:scaleX(.86);text-shadow:0 0 3px rgba(0,0,0,.85),0 3px 10px rgba(0,0,0,.6),0 6px 26px rgba(0,0,0,.45)}
.sub b{font-weight:700}
.hook{position:absolute;left:40px;right:40px;top:200px;text-align:center;font-family:'Playfair Display',serif;font-weight:600;color:#fff4c7;line-height:1.02;
 transform:scaleX(.84);text-shadow:0 0 3px rgba(0,0,0,.7),0 4px 14px rgba(0,0,0,.55),0 8px 30px rgba(0,0,0,.4)}
.sticker{position:absolute;font-size:130px;filter:drop-shadow(0 6px 14px rgba(0,0,0,.35))}
.pill{position:absolute;left:0;right:0;top:1490px;text-align:center}
.pill span{display:inline-block;background:#f2dcd6;color:#5b4033;font-family:Inter,sans-serif;font-weight:600;font-size:40px;padding:18px 40px;border-radius:60px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.pill b{color:#b05e51}`;
const pages = [];
pages.push({ f: 'hook.png', a: 0.30, z: 3.39, html: `<div class="hook"><div style="font-size:104px">¿Y para cuándo</div><div style="font-size:104px">esperas el <b style="font-weight:700">BEBÉ?</b></div></div>` });
subs.forEach(([a, z, t], i) => pages.push({ f: `sub-${String(i).padStart(2, '0')}.png`, a, z, html: `<div class="sub">${t}</div>` }));
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const pg of pages) {
    await p.setContent(`<html><head><style>${CSS}</style></head><body>${pg.html}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: 'ov/' + pg.f, omitBackground: true });
  }
  fs.writeFileSync('ov/plan.json', JSON.stringify(pages.map(({ f, a, z }) => ({ f, a: +(a - OFF).toFixed(2), z: +(z - OFF).toFixed(2) }))));
  await b.close();
})();
