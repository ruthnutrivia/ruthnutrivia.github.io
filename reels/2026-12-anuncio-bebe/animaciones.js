// Genera animaciones ilustradas (1080x1920, 30 fps) con la paleta de Ruth para usar como b-roll.
const { chromium } = require('playwright');
const fs = require('fs');
const FPS = 30;
const C = { crema: '#fff4e6', rosa: '#f2dcd6', terra: '#b05e51', marron: '#4f3a2f', salvia: '#627e7a' };
const ease = t => t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3);
const escenas = {
  // «Muchas veces solo te deja más cansada…» → ilustración: mujer cansada en el sofá
  cansada: { dur: 3.35, bg: C.salvia, svg: t => {
    const br = 1 + 0.012 * Math.sin(t * 2.4);
    const z = i => { const tt = (t * 0.7 + i * 0.45) % 1.35; return `<text x="${330 + i * 40 + tt * 30}" y="${560 - tt * 160}" font-family="Playfair Display" font-weight="700" font-size="${44 + i * 14}" fill="${C.crema}" opacity="${Math.max(0, 1 - tt / 1.35)}">z</text>`; };
    return `
      <rect x="120" y="560" width="840" height="300" rx="70" fill="#e7dccf"/>
      <rect x="120" y="800" width="840" height="200" rx="40" fill="#d9ccbd"/>
      <rect x="80" y="700" width="150" height="320" rx="60" fill="#cfc1b1"/>
      <rect x="850" y="700" width="150" height="320" rx="60" fill="#cfc1b1"/>
      <rect x="170" y="1000" width="40" height="70" rx="10" fill="#8a7563"/><rect x="870" y="1000" width="40" height="70" rx="10" fill="#8a7563"/>
      <ellipse cx="300" cy="760" rx="120" ry="70" fill="${C.rosa}"/>
      <path d="M190 700 C 170 820, 250 900, 330 880 C 300 820, 290 760, 300 700 Z" fill="#3b2a22"/>
      <circle cx="305" cy="725" r="68" fill="#e8b89a"/>
      <path d="M240 700 C 250 640, 340 630, 372 690 C 340 670, 290 668, 250 712 Z" fill="#3b2a22"/>
      <path d="M282 735 q12 8 24 0" stroke="#5b4033" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M322 735 q12 8 24 0" stroke="#5b4033" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M305 770 q10 -4 20 0" stroke="#a5644f" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M360 790 C 400 760, 420 720, 360 690" stroke="#e8b89a" stroke-width="34" fill="none" stroke-linecap="round"/>
      <g transform="translate(600 820) scale(1 ${br}) translate(-600 -820)">
        <path d="M330 790 C 450 730, 650 740, 900 780 L 900 900 L 330 900 Z" fill="${C.terra}"/>
        <path d="M420 765 L 440 900 M540 752 L 555 900 M660 752 L 670 900 M780 762 L 785 900" stroke="${C.rosa}" stroke-opacity=".55" stroke-width="12"/>
      </g>
      ${z(0)}${z(1)}${z(2)}`; } },
  // «Y eso se puede trabajar» → ilustración: Ruth de espaldas pasando consulta
  consulta: { dur: 1.75, bg: C.terra, svg: t => {
    const k = 1 + 0.03 * ease(t / 1.75), nod = 3 * Math.sin(t * 5);
    return `<g transform="translate(540 760) scale(${k}) translate(-540 -760)">
      <rect x="0" y="300" width="1080" height="560" fill="#c27466"/>
      <rect x="640" y="360" width="200" height="150" rx="12" fill="${C.crema}" opacity=".9"/>
      <line x1="740" y1="360" x2="740" y2="510" stroke="#c27466" stroke-width="8"/>
      <g transform="rotate(${nod} 720 600)">
        <path d="M640 560 C 640 480, 800 480, 800 560 L 800 640 L 640 640 Z" fill="#6b4a3a"/>
        <circle cx="720" cy="590" r="62" fill="#f1c7ab"/>
        <path d="M660 575 C 665 520, 775 515, 782 575 C 760 545, 690 545, 660 580 Z" fill="#6b4a3a"/>
        <path d="M698 600 q8 6 16 0 M732 600 q8 6 16 0" stroke="#5b4033" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M704 625 q16 14 32 0" stroke="#a5644f" stroke-width="5" fill="none" stroke-linecap="round"/>
      </g>
      <path d="M600 805 C 600 650, 840 650, 840 805 Z" fill="${C.rosa}"/>
      <rect x="120" y="800" width="840" height="40" rx="12" fill="#ead9c6"/>
      <rect x="150" y="840" width="30" height="260" fill="#cbb79f"/><rect x="900" y="840" width="30" height="260" fill="#cbb79f"/>
      <rect x="400" y="725" width="180" height="78" rx="8" fill="#5b4033"/>
      <rect x="230" y="770" width="80" height="30" rx="6" fill="${C.crema}"/>
      <path d="M840 800 c -10 -60 20 -90 30 -100 c 10 30 25 60 0 100 z" fill="${C.salvia}"/><rect x="835" y="770" width="40" height="32" rx="6" fill="#8a7563"/>
      <path d="M150 1220 C 150 980, 520 980, 520 1220 Z" fill="${C.crema}"/>
      <path d="M250 900 C 230 820, 270 740, 335 740 C 400 740, 440 820, 420 900 C 440 990, 430 1080, 400 1150 L 270 1150 C 240 1080, 230 990, 250 900 Z" fill="#3b2a22"/>
      <path d="M300 760 C 320 750, 350 750, 370 760" stroke="#5a4033" stroke-width="6" fill="none" opacity=".6"/>
      <path d="M290 820 C 300 900, 290 1000, 300 1100 M380 820 C 370 900, 385 1000, 372 1100" stroke="#55402f" stroke-width="5" fill="none" opacity=".5"/>
    </g>`; } },

  // «Esa hinchazón que va a más con las horas» → reloj que avanza de 8:00 a 20:00
  reloj: { dur: 2.45, bg: C.terra, svg: t => {
    const p = ease(t / 2.2), h = 8 + 12 * p, ang = (h % 12) * 30, mins = (h % 1) * 360;
    const hh = String(Math.floor(h)).padStart(2, '0');
    const ticks = Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180; return `<line x1="${540 + 230 * Math.sin(a)}" y1="${700 - 230 * Math.cos(a)}" x2="${540 + 260 * Math.sin(a)}" y2="${700 - 260 * Math.cos(a)}" stroke="${C.crema}" stroke-width="10" stroke-linecap="round"/>`; }).join('');
    const arc = 2 * Math.PI * 300 * p;
    return `<circle cx="540" cy="700" r="300" fill="none" stroke="${C.crema}" stroke-opacity=".18" stroke-width="22"/>
      <circle cx="540" cy="700" r="300" fill="none" stroke="${C.rosa}" stroke-width="22" stroke-linecap="round" stroke-dasharray="${arc} 3000" transform="rotate(-90 540 700)"/>
      ${ticks}
      <line x1="540" y1="700" x2="${540 + 150 * Math.sin(ang * Math.PI / 180)}" y2="${700 - 150 * Math.cos(ang * Math.PI / 180)}" stroke="${C.crema}" stroke-width="18" stroke-linecap="round"/>
      <line x1="540" y1="700" x2="${540 + 215 * Math.sin(mins * Math.PI / 180)}" y2="${700 - 215 * Math.cos(mins * Math.PI / 180)}" stroke="${C.crema}" stroke-width="10" stroke-linecap="round"/>
      <circle cx="540" cy="700" r="20" fill="${C.crema}"/>
      <text x="540" y="290" text-anchor="middle" font-family="Playfair Display" font-weight="700" font-size="120" fill="${C.crema}">${hh}:00</text>`; } },
  // «Muchas veces solo te deja más cansada y con más hambre» → batería de energía que se vacía
  bateria: { dur: 3.35, bg: C.salvia, svg: t => {
    const p = ease(t / 3.0), lvl = 1 - 0.85 * p;
    const col = lvl > 0.4 ? C.crema : C.rosa;
    const h = 620 * lvl;
    return `<rect x="350" y="380" width="380" height="680" rx="50" fill="none" stroke="${C.crema}" stroke-width="22"/>
      <rect x="470" y="330" width="140" height="55" rx="16" fill="${C.crema}"/>
      <rect x="385" y="${1030 - h}" width="310" height="${h}" rx="30" fill="${col}"/>
      <text x="540" y="260" text-anchor="middle" font-family="Playfair Display" font-weight="700" font-size="110" fill="${C.crema}">${Math.round(lvl * 100)}%</text>`; } },
  // «Lo que sí ayuda es entender qué le pasa a tu digestión» → libreta con lo que revisamos
  libreta: { dur: 3.45, bg: C.marron, svg: t => {
    const items = ['Síntomas', 'Horarios', 'Hábitos', 'Alimentación'];
    let out = `<rect x="180" y="260" width="720" height="860" rx="40" fill="${C.crema}"/>
      <rect x="180" y="260" width="720" height="130" rx="40" fill="${C.rosa}"/><rect x="180" y="330" width="720" height="60" fill="${C.rosa}"/>
      <text x="540" y="350" text-anchor="middle" font-family="Playfair Display" font-weight="700" font-size="64" fill="${C.marron}">Tu digestión</text>`;
    items.forEach((it, i) => {
      const a = ease((t - 0.35 - i * 0.6) / 0.35), y = 520 + i * 155;
      out += `<g opacity="${a}"><circle cx="300" cy="${y - 20}" r="40" fill="${C.terra}"/>
        <path d="M282 ${y - 20} l14 15 l26 -30" stroke="${C.crema}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="80" stroke-dashoffset="${80 - 80 * a}"/>
        <text x="370" y="${y}" font-family="Inter" font-weight="600" font-size="58" fill="${C.marron}">${it}</text></g>`;
    });
    return out; } },
  // «Y eso se puede trabajar» → gráfica que sube
  mejora: { dur: 1.75, bg: C.terra, svg: t => {
    const p = ease(t / 1.4);
    const pts = [[200, 1000], [380, 880], [560, 910], [740, 650], [880, 420]];
    let d = `M${pts[0][0]} ${pts[0][1]}`; pts.slice(1).forEach(([x, y]) => d += ` L${x} ${y}`);
    return `<line x1="200" y1="1050" x2="900" y2="1050" stroke="${C.crema}" stroke-opacity=".35" stroke-width="8"/>
      <path d="${d}" fill="none" stroke="${C.crema}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1100" stroke-dashoffset="${1100 - 1100 * p}"/>
      <circle cx="880" cy="420" r="${34 * ease((t - 1.1) / 0.3)}" fill="${C.rosa}"/>`; } },
};
(async () => {
  const b = await chromium.launch(); const page = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@600&display=swap" rel="stylesheet"></head><body style="margin:0"><div id="s"></div></body></html>`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  for (const [name, e] of Object.entries(escenas).filter(([n]) => ['consulta'].includes(n))) {
    const dir = `anim/${name}`; fs.mkdirSync(dir, { recursive: true });
    const n = Math.ceil(e.dur * FPS);
    for (let f = 0; f < n; f++) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="${e.bg}"/>${e.svg(f / FPS)}</svg>`;
      await page.evaluate(h => { document.getElementById('s').innerHTML = h; }, svg);
      await page.screenshot({ path: `${dir}/f${String(f).padStart(4, '0')}.png` });
    }
    console.log(name, n);
  }
  await b.close();
})();
