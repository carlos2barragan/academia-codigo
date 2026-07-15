// El recorrido de aprendizaje ("Mira → Entiende → Practica guiado") de cada reto y las metas de cada módulo.
// El contenido está repartido en recorridos/*.js (un archivo por ruta o grupo de rutas). El formato de cada
// entrada está explicado en recorridos/FORMATO.md y lo comprueba scripts/revisa-recorrido.js.
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.join(__dirname, 'recorridos');

const RECORRIDO = {};
for (const archivo of fs.readdirSync(DIR).filter((f) => f.endsWith('.js')).sort()) {
  for (const [id, r] of Object.entries(require(path.join(DIR, archivo)))) {
    if (RECORRIDO[id]) throw new Error(`recorridos/${archivo}: el reto ${id} ya tiene recorrido en otro archivo`);
    RECORRIDO[id] = r;
  }
}

// Pasos de "Míralo funcionar" ya ejecutados con Python (npm run trazas).
let TRAZAS = {};
try { TRAZAS = require('./trazas.json'); } catch { /* aún sin generar */ }

// La meta de cada módulo (nivel) de una ruta: para qué se está aprendiendo.
const METAS = {
  pybase: {
    1: { texto: 'Construir tu primer programa: una calculadora de propinas.', reto: 'pb-m1' },
    2: { texto: 'Que tu programa decida solo: la taquilla de un cine.', reto: 'pb-m2' },
    3: { texto: 'Trabajar con muchos datos a la vez: el resumen de notas de una clase.', reto: 'pb-m3' },
    4: { texto: 'Entender texto: encontrar la palabra que más se repite.', reto: 'pb-m4' },
  },
};

module.exports = { RECORRIDO, TRAZAS, METAS };
