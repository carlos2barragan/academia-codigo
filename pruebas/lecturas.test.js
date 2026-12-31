const test = require('node:test');
const assert = require('node:assert/strict');
const { CHALLENGES } = require('../src/servidor/catalogo');
const { lecciones } = require('../src/contenido/lecciones/lessons');
const { RECORRIDO } = require('../src/contenido/retos/recorrido');
const tests = require('../src/contenido/pruebas/tests');
const { runEnglish } = require('../src/ejecutores/runner_ingles');
const { statusOf } = require('../src/servidor/progreso');

test('las lecturas C1 tienen lección, práctica y corrección antes del examen', () => {
  const c1 = CHALLENGES.filter(c => c.track === 'ing-avanzado' && c.level === 2);
  assert.equal(c1.at(-1).id, 'ing-avanzado-10');
  const nuevos = c1.filter(c => c.id.startsWith('ing-c1-'));
  assert.equal(nuevos.length, 12);
  for (const c of nuevos) {
    const l = lecciones.find(l => l.id === c.lesson);
    assert.ok(l.practica.includes(c.id) && l.cuerpo.includes('#/ingles/leer-'));
    assert.equal(RECORRIDO[c.id].video.length, 4);
    const t = tests[c.id];
    assert.equal(t.items.length, 5);
    assert.ok(runEnglish(c.solution, t).tests.every(x => x.ok), c.id);
    assert.ok(runEnglish(c.starter, t).tests.every(x => !x.ok), c.id);
    assert.ok(runEnglish(c.solution.replace(/=> .+/g, '=> z'), t).tests.every(x => !x.ok));
  }
  const db = { attempts: { 'ing-avanzado-10': { count: 1, best: 10 } } };
  assert.equal(statusOf(db, c1.at(-1)), 'done');
});
