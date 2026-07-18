// El recorrido de aprendizaje, comprobado: todos los retos lo tienen y lo que explica es lo que pasa.
const test = require('node:test');
const assert = require('node:assert/strict');
const { RECORRIDO, TRAZAS, METAS } = require('../src/contenido/retos/recorrido');
const { generar } = require('../scripts/genera-trazas');
const { revisa } = require('../scripts/revisa-recorrido');
const catalogo = require('../src/servidor/catalogo');

test('recorrido: todos los retos de todas las rutas tienen su video', () => {
  assert.deepEqual(catalogo.CHALLENGES.filter((c) => !RECORRIDO[c.id]).map((c) => c.id), []);
});

test('recorrido: 4 capítulos, pregunta y práctica completas, sin enseñar la solución y comprobadas', () => {
  assert.deepEqual(revisa(RECORRIDO, catalogo), []);
});

test('recorrido: los pasos guardados son los que da Python (si falla: npm run trazas)', () => {
  assert.deepEqual(TRAZAS, generar());
});

test('recorrido: cada paso tiene explicación', () => {
  for (const [id, r] of Object.entries(RECORRIDO)) {
    if (r.traza.pasos) continue;
    for (const p of TRAZAS[id]) assert.ok(r.traza.notas[p.l ?? 'fin'], `${id}: falta la nota de la línea ${p.l ?? 'fin'}`);
  }
});

test('recorrido: cada meta de módulo apunta a un reto de su ruta', () => {
  for (const [track, niveles] of Object.entries(METAS)) {
    for (const meta of Object.values(niveles)) assert.ok(catalogo.CHALLENGES.some((c) => c.id === meta.reto && c.track === track), meta.reto);
  }
});

test('recorrido: la página de cada reto se puede armar y dice su nivel', () => {
  const { recorridoView } = require('../src/servidor/progreso');
  for (const c of catalogo.CHALLENGES) {
    const v = recorridoView({ attempts: {} }, c);
    assert.ok(v.nivel && v.traza.pasos.length >= 3, `${c.id}: nivel "${v.nivel}", ${v.traza.pasos.length} pasos`);
  }
});
