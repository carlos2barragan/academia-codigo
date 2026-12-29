// La hoja de respuestas de inglés: una casilla por frase, que escribe en el mismo texto que se corrige.
const test = require('node:test');
const assert = require('node:assert/strict');
const { leerHoja, ponerRespuesta } = require('../public/hoja-ingles');
const { runEnglish } = require('../src/ejecutores/runner_ingles');
const { challenges, tests } = require('../src/contenido/retos/challenges_ingles');

test('la hoja lee todas las frases de cada reto, sin la flecha y con la casilla vacía', () => {
  for (const c of challenges) {
    const filas = leerHoja(c.starter);
    assert.equal(filas.length, tests[c.id].items.length, c.id);
    assert.ok(filas.every((f) => f.q && !f.q.includes('=>') && f.a === ''), c.id);
  }
});

test('rellenar las casillas con la solución aprueba todos los retos', () => {
  for (const c of challenges) {
    const texto = leerHoja(c.solution).reduce((t, f) => ponerRespuesta(t, f.n, f.a), c.starter);
    assert.deepEqual(runEnglish(texto, tests[c.id]).tests.filter((x) => !x.ok), [], c.id);
  }
});

test('cambiar una respuesta no toca las demás, y no se cuela otra línea ni otra flecha', () => {
  let t = ponerRespuesta('# nota\n1) a ___  =>\n2) b ___  => dos\n', 1, 'uno');
  assert.deepEqual(leerHoja(t).map((f) => f.a), ['uno', 'dos']);
  t = ponerRespuesta(t, 1, 'x\n2) => y');
  assert.deepEqual(leerHoja(t).map((f) => f.a), ['x 2) y', 'dos']);
  assert.match(t, /^# nota\n/);
  assert.equal(leerHoja(ponerRespuesta(t, 2, ''))[1].a, '');
});

test('la lista no se marca con la hoja vacía y sí con una respuesta', () => {
  for (const c of challenges) {
    const [regla] = c.checks[0];
    assert.equal(regla.test(c.starter), false, c.id);
    assert.equal(regla.test(ponerRespuesta(c.starter, 1, 'x')), true, c.id);
  }
});
