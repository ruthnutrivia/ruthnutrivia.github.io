// Carruseles con la plantilla de Ruth (carrusel «Libertad Digestiva», 15 nov):
// portada con foto oscurecida, contenido en crema con tarjetas blancas e iconos,
// diapositiva de impacto en terracota y cierre en verde salvia.
// Uso: node diciembre/generar-carruseles.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const foto = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(DIR, 'fotos', f)).toString('base64');

// **negrita**, *cursiva terracota*, \n salto
const fmt = s => s
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/\*(.+?)\*/g, '<em>$1</em>')
  .replace(/\n/g, '<br>');

const carruseles = [
  {
    carpeta: '2026-12-23-mitos-sibo',
    slides: [
      { tipo: 'portada', foto: 'IMG_7763b.jpg', pos: 'center 25%', abajo: true, partido: true, bajo: true, pill: 'SIBO', pre: 'Lo que más se oye…', titulo: '4 mitos del SIBO *que te frenan*', sub: 'Y lo que de verdad pasa.' },
      { tipo: 'frase', kicker: 'Mito 1', titulo: '«Solo se cura con *antibióticos*»', cita: 'El antibiótico es una herramienta, no la única. Y sea cual sea el tratamiento, si no se trabaja la causa (digestión, movimiento intestinal, hábitos), es fácil que vuelva.' },
      { tipo: 'frase', kicker: 'Mito 2', titulo: '«Tendrás que comer arroz y pollo *para siempre*»', cita: 'Las dietas restrictivas son temporales. El objetivo es reintroducir alimentos poco a poco y volver a comer variado.' },
      { tipo: 'frase', kicker: 'Mito 3', titulo: '«Si quitas el gluten, *se arregla*»', cita: 'El gluten no es la causa del SIBO. Quitarlo sin motivo solo suma restricciones (salvo celiaquía o sensibilidad diagnosticada).' },
      { tipo: 'frase', kicker: 'Mito 4', titulo: '«Si vuelve, es que *no tiene solución*»', cita: 'Si vuelve, es que hay algo por trabajar. Cuando se encuentra qué lo provoca y se trabaja, se puede mejorar.' },
      { tipo: 'cierre', titulo: '¿Te habían dicho alguno de estos?', texto: 'Cuéntamelo en comentarios 👇', boton: ['Si quieres saber más sobre el SIBO,', 'SÍGUEME'] },
    ],
  },
  {
    carpeta: '2026-12-15-aperitivos-fodmap',
    slides: [
      { tipo: 'portada', foto: 'IMG_9790.jpg', pos: 'center 25%', abajo: true, deco: true, pill: 'Navidad sin hinchazón', pre: 'Para picar sin acabar hinchada', titulo: '6 aperitivos de Navidad *bajos en FODMAP*', sub: 'Fáciles y para toda la familia.' },
      { tipo: 'tarjetas', kicker: 'Del mar', titulo: 'Para *empezar*', icono: 'num', tarjetas: [
        ['Langostinos con salsa de yogur', 'Yogur sin lactosa, limón y eneldo. Sin ajo ni cebolla.'],
        ['Pulpo a la gallega', 'Patata, pimentón y aceite de oliva. Así de sencillo.'],
        ['Salmón ahumado sobre pepino', 'Con un poco de queso crema sin lactosa y cebollino.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Para picar', titulo: 'Y tres *más*', icono: 'num', inicio: 4, tarjetas: [
        ['Brochetas de queso curado', 'Con tomate cherry y aceitunas.'],
        ['Huevos rellenos de atún', 'Con mayonesa y pimiento rojo. Sin cebolla.'],
        ['Endivias con queso azul y nueces', 'Crujientes, rápidas y quedan preciosas.'],
      ] },
      { tipo: 'frase', kicker: 'Mi truco', titulo: 'Sabor a ajo *sin ajo*', cita: 'Dora el ajo en aceite y retíralo: el aceite coge el sabor, pero no los FODMAP. Y usa la parte verde de la cebolleta.' },
      { tipo: 'cierre', titulo: '¿Cuál vas a preparar tú?', texto: 'Guárdalo para tus cenas de estas fiestas.', boton: ['Guárdalo y', 'SÍGUEME'] },
    ],
  },
  {
    carpeta: '2026-11-27-lo-sano-que-te-hincha',
    slides: [
      { tipo: 'portada', foto: 'IMG_5318.jpg', pos: 'center 30%', abajo: true, partido: true, bajo: true, pill: 'Hinchazón y SIBO', pre: 'Lo hacías por cuidarte…', titulo: 'Lo «sano» que te está hinchando', sub: 'No todo lo sano le sienta bien a tu tripa.' },
      { tipo: 'tarjetas', kicker: '¿Te suena?', titulo: 'Batido verde, ensalada gigante, *kéfir…*', icono: '→', tarjetas: [
        ['Comes «sano» cada día', 'Verdura, fruta, fermentados… todo lo que se supone que hay que comer.'],
        ['Haces todo lo «correcto»', 'Has leído, te has informado y lo aplicas.'],
        ['Y aun así acabas hinchada', 'No es dejadez ni falta de esfuerzo.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Lo que nadie te cuenta', titulo: 'Alimentos con buena fama que *pueden hincharte*', icono: 'num', tarjetas: [
        ['Mucha verdura cruda', 'Ensaladas grandes y verdura cruda a diario: más trabajo para una tripa sensible.'],
        ['Fermentados', 'Kéfir, chucrut o kombucha no sientan bien a todas cuando hay SIBO.'],
        ['Legumbres en cantidad', 'Son ricas en fibra que fermenta en el intestino.'],
      ] },
      { tipo: 'impacto', pill: 'Ojo', grande: 'No', titulo: 'significa que sean malos', texto: 'Ni que tengas que quitarlos para siempre.', cursiva: 'Depende de cómo y de cuándo.' },
      { tipo: 'tarjetas', kicker: 'La clave', titulo: 'Depende de *3 cosas*', icono: 'num', tarjetas: [
        ['Cuándo los tomas', 'No es lo mismo en la comida que en la cena.'],
        ['Cuánto tomas', 'La cantidad que tolera tu intestino ahora.'],
        ['En qué momento estás tú', 'Con síntomas activos o ya más estable.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Por eso', titulo: 'Copiar lo «sano» de otra persona *no te funciona*', icono: '✓', tarjetas: [
        ['Tu plan se ajusta a tu intestino', 'No a una lista sacada de internet.'],
        ['A tus síntomas de ahora', 'Y va cambiando contigo.'],
        ['Y a tu día a día real', 'Trabajo, horarios, comidas fuera.'],
      ] },
      { tipo: 'cierre', titulo: '¿Quieres dejar de hacer lo «correcto» que no te funciona?', texto: 'Guárdalo y sígueme: te enseño a entender tu digestión.', boton: ['Guárdalo y', 'SÍGUEME'] },
    ],
  },
  {
    carpeta: '2026-12-01-sibo-5-senales',
    slides: [
      { tipo: 'portada', foto: 'IMG_6186.jpg', pos: 'center 20%', abajo: true, deco: true, pill: 'SIBO', pre: 'Antes de que lleguen las comidas de Navidad…', titulo: '5 señales que no debes normalizar', sub: '¿Cuántas te pasan a ti? 🎄' },
      { tipo: 'tarjetas', kicker: 'Señales del SIBO', titulo: 'Lo que tu tripa *te está diciendo*', icono: 'num', tarjetas: [
        ['Te hinchas a lo largo del día', 'Por la mañana bien; por la tarde, el pantalón ya aprieta.'],
        ['Gases y eructos frecuentes', 'Aunque comas poco y despacio.'],
        ['Cansancio aunque duermas', 'Te levantas con la misma energía con la que te acostaste.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Señales del SIBO', titulo: 'Y dos más que *casi nadie relaciona*', icono: 'num', inicio: 4, tarjetas: [
        ['Te sientan mal alimentos que antes tolerabas', 'Legumbres, cebolla, fruta… y la lista crece.'],
        ['Tu tránsito va a días', 'Estreñimiento unos días, diarrea otros.'],
      ] },
      { tipo: 'impacto', pill: 'Si te reconoces', grande: '3', titulo: 'o más señales', texto: 'No lo normalices.', cursiva: 'Tiene diagnóstico y tiene tratamiento.' },
      { tipo: 'tarjetas', kicker: 'Qué puedes hacer', titulo: 'Tu primer *paso*', icono: '✓', tarjetas: [
        ['Apunta tus síntomas', 'Qué notas, cuándo aparece y qué habías comido.'],
        ['Consulta con un profesional', 'Una dietista especializada te ayuda a entender qué hay detrás de tus síntomas.'],
        ['No quites alimentos por tu cuenta', 'Cuantos más quitas sin criterio, más miedo a comer.'],
      ] },
      { tipo: 'cierre', titulo: '¿Cuántas te pasan a ti?', texto: 'Cuéntamelo en comentarios y guárdalo para no olvidarlo.', boton: ['Comenta tu', 'NÚMERO'] },
    ],
  },
  {
    carpeta: '2026-12-05-3-claves-navidad',
    slides: [
      { tipo: 'portada', foto: 'IMG_9299.jpg', pos: 'center 35%', nota: true, pill: 'Navidad sin hinchazón', pre: 'Disfruta sin miedo a comer', titulo: '3 claves para no acabar *hinchada*', sub: 'Lo que hago con mis pacientes.' },
      { tipo: 'tarjetas', kicker: 'Esto es para ti', titulo: '¿Ya piensas en *cómo vas a acabar*?', icono: '→', tarjetas: [
        ['Hinchada después de la cena', 'Desabrochándote el botón a escondidas.'],
        ['Con gases y sin poder moverte', 'Mientras los demás siguen en la sobremesa.'],
        ['Contando las horas', 'Para llegar a casa y ponerte cómoda.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Las 3 claves', titulo: 'Así llegas a la cena *sin miedo*', icono: 'num', tarjetas: [
        ['No llegues en ayunas', 'Saltarte comidas para «compensar» hace que comas rápido y más cantidad.'],
        ['Despacio y raciones pequeñas', 'Sírvete un poco de lo que más te apetezca en vez de picar de todo.'],
        ['Un paseo después de comer', '10 o 15 minutos ayudan a tu digestión más que el sofá.'],
      ] },
      { tipo: 'frase', kicker: 'Recuerda', titulo: 'No se trata de comer *menos*', cita: 'Se trata de que tu intestino funcione mejor. Y eso se puede trabajar.' },
      { tipo: 'cierre', titulo: '¿Quieres la guía completa para estas fiestas?', texto: 'Qué pedir, cómo organizar el día de la comida y qué hacer al día siguiente.', boton: ['Comenta la palabra', '«NAVIDAD»'] },
    ],
  },
  {
    carpeta: '2026-12-08-menu-navidad',
    slides: [
      { tipo: 'portada', foto: 'IMG_9299.jpg', pos: 'center 35%', nota: true, pill: 'Navidad sin hinchazón', pre: 'Guárdalo para estas fiestas', titulo: 'Qué comer en Navidad si te *hinchas*', sub: 'Plato a plato, del aperitivo al turrón.' },
      { tipo: 'menu', kicker: 'Aperitivos', titulo: 'Para *picar*', mejor: 'Langostinos y gambas cocidos o a la plancha, jamón, un poco de queso curado.', cuidado: 'Canapés y volovanes de pan u hojaldre, patés, salsa rosa o alioli, croquetas.', truco: 'Sírvete en un plato pequeño en vez de picar de las bandejas.' },
      { tipo: 'menu', kicker: 'Principales', titulo: 'El plato *fuerte*', mejor: 'Pescado al horno, pavo o pollo asado, cordero o cochinillo en ración pequeña con patata.', cuidado: 'Rellenos con castañas, ciruelas y cebolla, salsas con nata, canelones con mucha bechamel.', truco: 'Pide la salsa aparte y no repitas plato hasta pasados unos minutos.' },
      { tipo: 'menu', kicker: 'Dulces', titulo: 'El *turrón*', mejor: 'Uno o dos dulces que te encanten: un trozo de turrón, un polvorón, unas mandarinas.', cuidado: 'La bandeja a mano toda la sobremesa. Y ojo: los «sin azúcar» con maltitol o sorbitol suelen hinchar más.', truco: '¿Te apetece turrón? Un trozo pequeño, despacio y disfrutándolo.' },
      { tipo: 'menu', kicker: 'Bebida', titulo: 'Para *brindar*', mejor: 'Agua sin gas, una copa de vino, una infusión al final.', cuidado: 'Cava, sidra y refrescos en cantidad: el gas hincha. Mezclar bebidas.', truco: 'Brinda con tu copa de cava, y luego alterna con agua sin gas.' },
      { tipo: 'cierre', titulo: '¿Quieres la guía completa para estas fiestas?', texto: 'Qué hacer antes, durante y el día después, y 3 infusiones para la sobremesa.', boton: ['Comenta la palabra', '«NAVIDAD»'] },
    ],
  },
  {
    carpeta: '2026-12-18-por-que-te-hinchas-en-navidad',
    slides: [
      { tipo: 'portada', foto: 'IMG_9786.jpg', pos: 'center 30%', abajo: true, partido: true, bajo: true, pill: 'Navidad sin hinchazón', pre: 'No es solo lo que comes', titulo: 'Por qué en Navidad te *hinchas más*', sub: 'Aunque no comas tanto.' },
      { tipo: 'tarjetas', kicker: 'Lo que cambia esos días', titulo: 'Tu rutina *se rompe*', icono: 'num', tarjetas: [
        ['Cenas a las 11 de la noche', 'Te acuestas con el estómago lleno y la digestión se hace mucho más pesada.'],
        ['Horas sentada en la sobremesa', 'Sin moverte, tu intestino va más lento y el gas se acumula.'],
        ['Comidas que no terminan nunca', 'Picas durante horas y tu digestión no descansa entre una cosa y otra.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Y además', titulo: 'Se suman *más cosas*', icono: 'num', inicio: 4, tarjetas: [
        ['Más gas en el vaso', 'Cava, sidra y refrescos: burbujas que acaban en tu barriga.'],
        ['Duermes peor', 'Trasnochar y el alcohol alteran tu descanso, y tu digestión lo nota al día siguiente.'],
        ['El estrés de las fiestas', 'Compras, prisas, reuniones… Tu intestino y tu cerebro están conectados.'],
      ] },
      { tipo: 'frase', kicker: 'Recuerda', titulo: 'No es solo *lo que comes*', cita: 'Es cuándo, cómo y en qué momento estás. Y eso también se puede cuidar estos días.' },
      { tipo: 'cierre', titulo: '¿Quieres llegar a Nochebuena tranquila?', texto: 'Estos días te cuento lo que hago yo para no acabar hinchada.', boton: ['Sígueme en', '@ruthjimenez.nutrivia'] },
    ],
  },
  {
    carpeta: '2026-12-14-caso-lidia',
    slides: [
      { tipo: 'portada', foto: 'IMG_6186.jpg', pos: 'center 20%', abajo: true, pill: 'Caso real', pre: '«Pero si con esta lista no puedo comer de nada»', titulo: 'De una lista de prohibidos a volver a comer', sub: 'El caso de Lidia.' },
      { tipo: 'tarjetas', kicker: 'El punto de partida', titulo: 'A Lidia le diagnostican *SIBO*', icono: '→', tarjetas: [
        ['Le dan una dieta baja en FODMAP', 'Y una lista de alimentos que no sabe cómo llevar a su día a día.'],
        ['Su lista «segura» es cada vez más corta', 'Y el miedo a comer, cada vez más grande.'],
        ['Cada comida se convierte en un examen', 'En casa, en el trabajo y fuera.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Cómo lo trabajamos', titulo: 'Juntas, *paso a paso*', icono: 'num', tarjetas: [
        ['Entender qué pasaba de verdad', 'Su digestión, su tránsito y su día a día.'],
        ['Adaptar la dieta a su vida real', 'No a una lista sacada de internet.'],
        ['Reintroducir alimentos poco a poco', 'Porque la dieta baja en FODMAP es temporal, no para siempre.'],
      ] },
      { tipo: 'frase', kicker: 'Recuerda', titulo: 'La dieta baja en FODMAP *no es para siempre*', cita: 'Es una herramienta temporal. Lo importante viene después: volver a comer variado.' },
      { tipo: 'cierre', titulo: '¿Te reconoces en su historia?', texto: 'Miramos tu caso juntas en una llamada gratuita.', boton: ['Escríbeme la palabra', '«VALORACIÓN»'] },
    ],
  },
  {
    carpeta: '2026-12-19-preguntas-programa',
    slides: [
      { tipo: 'portada', foto: 'IMG_6777.jpg', pos: 'center 25%', abajo: true, pill: 'Libertad Digestiva', pre: 'Antes de empezar', titulo: 'Lo que me preguntáis antes de entrar', sub: 'Respondo a tus dudas.' },
      { tipo: 'tarjetas', kicker: 'Tus dudas', titulo: '«¿Y si ya lo he *probado todo*?»', icono: '→', tarjetas: [
        ['No empezamos por otra dieta', 'Empezamos por entender por qué lo anterior no te funcionó.'],
        ['¿Tendré que dejar de comer fuera?', 'No. Aprendes a elegir en restaurantes y comidas familiares.'],
        ['¿Sirve si no tengo diagnóstico de SIBO?', 'Sí. Trabajamos hinchazón, gases y digestiones pesadas.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Tus dudas', titulo: '«¿Cuánto *tiempo* necesito?»', icono: '✓', tarjetas: [
        ['Se adapta a tu horario', 'El plan se ajusta a tu trabajo y a tu vida, no al revés.'],
        ['No estás sola entre sesiones', 'Acompañamiento diario por WhatsApp.'],
        ['¿Y si vuelven los síntomas al terminar?', 'Te vas con un plan para saber qué hacer.'],
      ] },
      { tipo: 'cierre', titulo: '¿Tienes otra duda?', texto: 'Escríbeme y te respondo por privado.', boton: ['Escríbeme la palabra', '«ENERO»'] },
    ],
  },
  {
    carpeta: '2026-12-23-plazas-enero',
    slides: [
      { tipo: 'portada', foto: 'IMG_6782.jpg', pos: 'center 25%', abajo: true, partido: true, bajo: true, pill: 'Plazas abiertas', pre: 'Grupo de enero', titulo: 'Libertad Digestiva', sub: 'Para mujeres con hinchazón o SIBO.' },
      { tipo: 'tarjetas', kicker: 'Para quién es', titulo: 'Este programa es *para ti si…*', icono: '→', tarjetas: [
        ['Llevas tiempo con hinchazón, gases o digestiones pesadas', 'Y condicionan tu día a día.'],
        ['Ya has probado dietas, suplementos o antibióticos', 'Y no ha funcionado.'],
        ['Quieres volver a disfrutar de la comida', 'Sin seguir eliminando alimentos uno tras otro.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Qué incluye', titulo: 'Dentro *encontrarás:*', icono: '✓', tarjetas: [
        ['3 meses de acompañamiento 1 a 1', 'Sesiones conmigo para entender qué le pasa a tu digestión.'],
        ['Menús y plantillas personalizados', 'Adaptados a tus gustos y a tu día a día.'],
        ['Acompañamiento diario por WhatsApp', 'Para que nunca te sientas sola en el proceso.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Bonus · solo hasta hoy', titulo: 'Si reservas *hoy*, te llevas:', icono: '🎁', tarjetas: [
        ['Guía de bebidas antiinflamatorias', 'Recetas sencillas para cuidar tu digestión cada día.'],
        ['Guía de alimentos FODMAP', 'Qué tomar, en qué cantidad y cambios fáciles.'],
        ['Guía para comer fuera de casa', 'Restaurantes y celebraciones sin miedo.'],
      ] },
      { tipo: 'impacto', pill: 'Plazas limitadas', grande: '5', titulo: 'plazas para enero', texto: 'Cuando se llenen, se cierra.', cursiva: 'No hay lista de espera.' },
      { tipo: 'cierre', titulo: '¿Quieres empezar en enero?', texto: 'Te cuento todo por privado.', boton: ['Escríbeme la palabra', '«ENERO»'] },
    ],
  },
  {
    carpeta: '2026-12-09-menu-semana',
    slides: [
      { tipo: 'portada', foto: 'IMG_9786-zoom.jpg', pos: 'center 0%', abajo: true, partido: true, bajo: true, pill: 'Menú de la semana', pre: 'Te dejo mi menú…', titulo: '5 comidas para no llegar *hinchada* a Navidad', sub: 'Guárdalo para tu próxima compra 📌' },
      { tipo: 'tarjetas', kicker: 'Lunes', titulo: 'Arroz con pollo y *calabacín*', icono: '→', tarjetas: [
        ['Ingredientes', 'Arroz, pechuga de pollo, calabacín, pimentón dulce y aceite de oliva.'],
        ['Cómo', 'Saltea el pollo y el calabacín a dados y mézclalos con el arroz cocido.'],
        ['Por qué ayuda', 'Plato completo y suave. Lo dejas hecho el domingo.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Martes', titulo: 'Salmón al horno con patata y *judías verdes*', icono: '→', tarjetas: [
        ['Ingredientes', 'Salmón, patata, judías verdes, limón y aceite de oliva.'],
        ['Cómo', 'Todo junto al horno, 20 minutos a 200 °C.'],
        ['Por qué ayuda', 'Omega-3 y verdura cocinada, que se tolera mejor que la cruda.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Miércoles', titulo: 'Bol de quinoa con *huevo*', icono: '→', tarjetas: [
        ['Ingredientes', 'Quinoa, huevo duro, zanahoria rallada, espinacas baby y aceitunas.'],
        ['Cómo', 'Cuece la quinoa y el huevo la noche antes y monta el bol en el táper.'],
        ['Por qué ayuda', 'Rápido, se come frío y es perfecto para la oficina.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Jueves', titulo: 'Merluza con arroz y *zanahoria*', icono: '→', tarjetas: [
        ['Ingredientes', 'Merluza, arroz, zanahoria, perejil y aceite de oliva.'],
        ['Cómo', 'Merluza a la plancha y zanahoria salteada en la misma sartén.'],
        ['Por qué ayuda', 'Muy digestivo, ideal los días que notas la tripa más sensible.'],
      ] },
      { tipo: 'tarjetas', kicker: 'Viernes', titulo: 'Tortilla de patata *sin cebolla*', icono: '→', tarjetas: [
        ['Ingredientes', 'Huevos, patata, canónigos, tomate y aceite de oliva.'],
        ['Cómo', 'Tortilla de patata de siempre, sin cebolla, con ensalada al lado.'],
        ['Por qué ayuda', 'Para terminar la semana con algo que apetece 😄'],
      ] },
      { tipo: 'tarjetas', kicker: 'Mis trucos', titulo: 'Para que te sienten *mejor*', icono: 'num', tarjetas: [
        ['Cocina el domingo', 'Deja preparadas 2 o 3 comidas y te olvidas entre semana.'],
        ['Verdura mejor cocinada', 'Salteada, al horno o al vapor se digiere mejor que cruda.'],
        ['Come despacio', 'Aunque sea en la oficina: 20 minutos sin pantallas.'],
      ] },
      { tipo: 'cierre', titulo: '¿Quieres tu menú adaptado a ti?', texto: 'Es una guía general: cada intestino es distinto. Guárdalo para tu próxima compra 📌', boton: ['Escríbeme la palabra', '«MENÚ»'] },
    ],
  },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,600;0,8..60,700;1,8..60,400;1,8..60,500&family=Inter:wght@300;400;500;600&display=swap');
* { box-sizing: border-box; margin: 0; padding: 0; }
body { width: 1080px; height: 1350px; overflow: hidden; }
.s { width: 1080px; height: 1350px; position: relative; overflow: hidden; }
.serif { font-family: 'Source Serif 4', serif; }
em { font-family: 'Source Serif 4', serif; font-style: italic; font-weight: 400; color: #b05e51; }
.handle { position: absolute; bottom: 58px; left: 0; right: 0; text-align: center; font-family: Inter, sans-serif; font-size: 27px; letter-spacing: .14em; }
.flecha { position: absolute; bottom: 48px; right: 80px; font-family: Inter, sans-serif; font-size: 48px; }
.pill { display: inline-block; font-family: Inter, sans-serif; font-weight: 600; font-size: 28px; letter-spacing: .24em; text-transform: uppercase;
        background: #f4ece2; color: #b05e51; padding: 16px 34px; border-radius: 40px; }

/* portada */
.portada img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.portada .velo { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(42,30,24,.72) 0%, rgba(42,30,24,.55) 55%, rgba(42,30,24,.70) 100%); }
.portada .txt { position: absolute; left: 90px; right: 90px; top: 120px; color: #f4ece2; }
.portada .pre { font-family: 'Source Serif 4', serif; font-style: italic; font-size: 62px; margin-top: 46px; line-height: 1.15; }
.portada h1 { font-family: 'Source Serif 4', serif; font-weight: 700; font-size: 118px; line-height: 1.02; color: #ecc5b7; margin-top: 30px; }
.portada .raya { width: 90px; height: 3px; background: #f4ece2; margin: 56px 0 34px; opacity: .85; }
.portada .sub { font-family: Inter, sans-serif; font-weight: 300; font-size: 40px; line-height: 1.45; max-width: 760px; }
.portada .handle, .portada .flecha { color: #f4ece2; }
.portada .velo.arriba { background: linear-gradient(180deg, rgba(42,30,24,.82) 0%, rgba(42,30,24,.6) 40%, rgba(42,30,24,.08) 70%, rgba(42,30,24,.35) 100%); }
.portada img.claro { filter: brightness(1.25); }
.portada .velo.nota { background: linear-gradient(180deg, rgba(42,30,24,.75) 0%, rgba(42,30,24,.35) 30%, rgba(42,30,24,.05) 55%, rgba(42,30,24,.35) 100%); }
.tnota { position: absolute; left: 0; top: 590px; width: 680px; background: rgba(246,239,230,.98); border-radius: 0 34px 34px 0; padding: 50px 52px 54px 90px; box-shadow: 0 20px 50px rgba(0,0,0,.35); }
.tnota h1 { font-family: 'Source Serif 4', serif; font-weight: 700; font-size: 84px; line-height: 1.05; color: #5b4033; }
.tnota .raya { width: 80px; height: 3px; background: #d48b80; margin: 34px 0 22px; }
.tnota .sub { font-family: Inter, sans-serif; font-weight: 300; font-size: 36px; color: #6e5649; }
.portada .txt.abajo { top: auto; bottom: 140px; }
.portada .txt.alto { bottom: 230px; }
.portada .txt.alto h1 { margin-top: 0; }
.portada .velo.partido { background: linear-gradient(180deg, rgba(42,30,24,.78) 0%, rgba(42,30,24,.35) 25%, rgba(42,30,24,.2) 40%, rgba(42,30,24,.8) 62%, rgba(42,30,24,.88) 100%); }
.portada .velo.abajo { background: linear-gradient(180deg, rgba(42,30,24,.15) 0%, rgba(42,30,24,.25) 35%, rgba(42,30,24,.80) 62%, rgba(42,30,24,.88) 100%); }

/* contenido */
.cont { background: #f3ede4; color: #5b4033; padding: 90px 100px 150px; display: flex; flex-direction: column; justify-content: center; }
.kicker { font-family: Inter, sans-serif; font-weight: 600; font-size: 29px; letter-spacing: .24em; text-transform: uppercase; color: #b05e51; }
.cont h2 { font-family: 'Source Serif 4', serif; font-weight: 700; font-size: 82px; line-height: 1.1; margin-top: 24px; }
.cont h2 em { font-weight: 400; }
.tarjetas { margin-top: 56px; display: flex; flex-direction: column; gap: 26px; }
.tj { background: #fff; border-radius: 30px; padding: 36px 40px 36px 40px; display: flex; gap: 30px; align-items: flex-start; box-shadow: 0 2px 10px rgba(91,64,51,.05); }
.ic { flex: 0 0 64px; height: 64px; border-radius: 50%; background: #f2dcd6; color: #b05e51; display: flex; align-items: center; justify-content: center;
      font-family: 'Source Serif 4', serif; font-size: 34px; font-weight: 600; margin-top: 2px; }
.ic.verde { background: #dfe7e2; color: #4f6b67; }
.tj h3 { font-family: Inter, sans-serif; font-weight: 600; font-size: 38px; line-height: 1.25; color: #5b4033; }
.tj p { font-family: Inter, sans-serif; font-weight: 300; font-size: 33px; line-height: 1.5; color: #6e5649; margin-top: 8px; }
.cont .handle { color: #a39187; } .cont .flecha { color: #b05e51; }

/* frase */
.frase { text-align: center; align-items: center; }
.frase h2 { font-size: 92px; }
.frase .comillas { font-family: 'Source Serif 4', serif; font-size: 300px; line-height: .6; color: #ecc5b7; height: 130px; }
.frase .cita { margin-top: 70px; width: 100%; background: #f0ded7; border-left: 12px solid #d48b80; border-radius: 0 34px 34px 0; padding: 46px 54px;
  text-align: left; font-family: 'Source Serif 4', serif; font-style: italic; font-size: 50px; line-height: 1.4; color: #5b4033; }
/* impacto */
.impacto { background: #b05e51; color: #f4ece2; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 0 90px 60px; }
.circ { position: absolute; border-radius: 50%; background: rgba(255,255,255,.1); }
.impacto .bola { width: 400px; height: 400px; border-radius: 50%; background: #f4ece2; color: #b05e51; display: flex; align-items: center; justify-content: center;
                 font-family: 'Source Serif 4', serif; font-weight: 700; font-size: 230px; margin-top: 50px; box-shadow: 0 18px 40px rgba(0,0,0,.12); }
.impacto h2 { font-family: 'Source Serif 4', serif; font-weight: 700; font-size: 92px; line-height: 1.08; margin-top: 50px; }
.impacto p { font-family: Inter, sans-serif; font-weight: 300; font-size: 42px; margin-top: 30px; opacity: .92; }
.impacto .cur { font-family: 'Source Serif 4', serif; font-style: italic; font-size: 50px; margin-top: 16px; }
.impacto .handle, .impacto .flecha { color: #f4ece2; }

/* cierre */
.cierre { background: #627e7a; color: #fff; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 0 100px 60px; }
.cierre h2 { font-family: 'Source Serif 4', serif; font-weight: 700; font-size: 92px; line-height: 1.1; }
.cierre p { font-family: Inter, sans-serif; font-weight: 300; font-size: 42px; line-height: 1.5; margin-top: 40px; opacity: .95; }
.boton { margin-top: 60px; background: #f2dcd6; color: #5b4033; border-radius: 90px; padding: 36px 80px; font-family: Inter, sans-serif; font-size: 40px; line-height: 1.35; }
.boton b { display: block; color: #b05e51; font-weight: 700; font-size: 44px; }
.cierre .handle { color: rgba(255,255,255,.85); }
`;

function slideHTML(s) {
  if (s.tipo === 'portada' && s.nota) {
    return `<div class="s portada"><img src="${foto(s.foto)}" style="object-position:${s.pos}"><div class="velo nota"></div>
      <div class="txt"><span class="pill">${s.pill}</span><div class="pre">${s.pre}</div></div>
      <div class="tnota"><h1>${fmt(s.titulo)}</h1><div class="raya"></div><div class="sub">${s.sub}</div></div>
      <div class="handle">@ruthjimenez.nutrivia</div><div class="flecha">→</div></div>`;
  }
  if (s.tipo === 'portada') {
    return `<div class="s portada"><img class="${s.arriba ? 'claro' : ''}" src="${foto(s.foto)}" style="object-position:${s.pos}"><div class="velo${s.partido ? ' partido' : (s.abajo ? ' abajo' : '')}${s.arriba ? ' arriba' : ''}"></div>
      ${s.partido ? `<div class="txt"><span class="pill">${s.pill}</span><div class="pre">${s.pre}</div></div>` : ''}
      <div class="txt${s.abajo ? ' abajo' : ''}${s.partido && !s.bajo ? ' alto' : ''}">${s.partido ? '' : `<span class="pill">${s.pill}</span><div class="pre">${s.pre}</div>`}<h1>${fmt(s.titulo)}</h1>${s.sub ? `<div class="raya"></div><div class="sub">${s.sub}</div>` : ''}</div>
      ${s.deco ? fs.readFileSync(path.join(DIR, 'deco-navidad.svg'), 'utf8') : ''}<div class="handle">@ruthjimenez.nutrivia</div><div class="flecha">→</div></div>`;
  }
  if (s.tipo === 'tarjetas') {
    const ini = s.inicio || 1;
    const tj = s.tarjetas.map(([t, d], i) => {
      const ic = s.icono === 'num' ? ini + i : s.icono;
      return `<div class="tj"><div class="ic">${ic}</div><div><h3>${t}</h3><p>${d}</p></div></div>`;
    }).join('');
    return `<div class="s cont"><div class="kicker">${s.kicker}</div><h2>${fmt(s.titulo)}</h2><div class="tarjetas">${tj}</div>
      <div class="handle">@ruthjimenez.nutrivia</div><div class="flecha">→</div></div>`;
  }
  if (s.tipo === 'menu') {
    return `<div class="s cont"><div class="kicker">${s.kicker}</div><h2>${fmt(s.titulo)}</h2><div class="tarjetas">
      <div class="tj"><div class="ic verde">✓</div><div><h3>Mejor opción</h3><p>${s.mejor}</p></div></div>
      <div class="tj"><div class="ic">!</div><div><h3>Con cuidado</h3><p>${s.cuidado}</p></div></div>
      <div class="tj"><div class="ic">✦</div><div><h3>Mi truco</h3><p>${s.truco}</p></div></div></div>
      <div class="handle">@ruthjimenez.nutrivia</div><div class="flecha">→</div></div>`;
  }
  if (s.tipo === 'frase') {
    return `<div class="s cont frase"><div class="comillas">“</div><div class="kicker">${s.kicker}</div><h2>${fmt(s.titulo)}</h2>
      <div class="cita">${s.cita}</div>
      <div class="handle">@ruthjimenez.nutrivia</div><div class="flecha">→</div></div>`;
  }
  if (s.tipo === 'impacto') {
    return `<div class="s impacto"><div class="circ" style="width:620px;height:620px;right:-220px;top:-240px"></div><div class="circ" style="width:360px;height:360px;left:-160px;bottom:-120px"></div>
      <span class="pill" style="position:relative">${s.pill}</span><div class="bola">${s.grande}</div><h2>${s.titulo}</h2><p>${s.texto}</p><div class="cur">${s.cursiva}</div>
      <div class="handle">@ruthjimenez.nutrivia</div><div class="flecha">→</div></div>`;
  }
  return `<div class="s cierre"><div class="circ" style="width:460px;height:460px;left:-200px;top:-220px"></div><div class="circ" style="width:520px;height:520px;right:-200px;bottom:-260px"></div>
    <h2 style="position:relative">${s.titulo}</h2><p style="position:relative">${s.texto}</p><div class="boton" style="position:relative">${s.boton[0]}<b>${s.boton[1]}</b></div>
    <div class="handle">@ruthjimenez.nutrivia</div></div>`;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (const c of carruseles) {
    if (process.env.SOLO && c.carpeta !== process.env.SOLO) continue;
    const out = path.join(DIR, 'carruseles', c.carpeta);
    fs.rmSync(out, { recursive: true, force: true });
    fs.mkdirSync(out, { recursive: true });
    const corto = c.carpeta.replace(/^2026-/, '');
    for (let k = 0; k < c.slides.length; k++) {
      await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${slideHTML(c.slides[k])}</body></html>`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(out, `${corto}-${String(k + 1).padStart(2, '0')}.png`) });
    }
    console.log('OK', c.carpeta, c.slides.length, 'diapositivas');
  }
  await browser.close();
})();
