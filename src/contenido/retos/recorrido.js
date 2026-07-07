// El recorrido de aprendizaje: el contenido de cada reto, sus pasos ya ejecutados y las metas de cada módulo.
const RECORRIDO = { ...require('./recorrido_pybase_a'), ...require('./recorrido_pybase_b') };
let TRAZAS = {};
try { TRAZAS = require('./trazas_pybase.json'); } catch { /* aún sin generar: npm run trazas */ }

// La meta de cada módulo (nivel) de Python paso a paso: para qué se está aprendiendo.
const METAS = {
  1: { texto: 'Construir tu primer programa: una calculadora de propinas.', reto: 'pb-m1' },
  2: { texto: 'Que tu programa decida solo: la taquilla de un cine.', reto: 'pb-m2' },
  3: { texto: 'Trabajar con muchos datos a la vez: el resumen de notas de una clase.', reto: 'pb-m3' },
  4: { texto: 'Entender texto: encontrar la palabra que más se repite.', reto: 'pb-m4' },
};

module.exports = { RECORRIDO, TRAZAS, METAS };
