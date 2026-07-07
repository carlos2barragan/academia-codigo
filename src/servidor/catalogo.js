// El catálogo completo: rutas, retos y lecciones, ya enlazados entre sí.
const { TRACKS, CHALLENGES } = require('../contenido/retos/challenges');
const LESSONS = require('../contenido/lecciones/lessons');
const { RECORRIDO } = require('../contenido/retos/recorrido');

// Las llamadas de ejemplo que enseña "Ejecutar".
for (const c of CHALLENGES) if (RECORRIDO[c.id]) c.ejemplos = RECORRIDO[c.id].ejemplos;

// Una lección "practica" los retos que lista: así cada reto sabe a qué lección pertenece.
// Si varias lecciones practican el mismo reto, se queda con la primera.
for (const l of LESSONS.lecciones) for (const id of l.practica) {
  const c = CHALLENGES.find((x) => x.id === id);
  if (c && !c.lesson) c.lesson = l.id;
}

const langOf = (c) => c.lang || TRACKS.find((t) => t.id === c.track)?.lang;

module.exports = { TRACKS, CHALLENGES, LESSONS, langOf };
