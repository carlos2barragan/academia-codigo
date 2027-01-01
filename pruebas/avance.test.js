// Cuánto falta para cada meta (Estadísticas).
const test = require('node:test');
const assert = require('node:assert/strict');
const { METAS, metas, semanas, plazo, ritmoValido, pintar } = require('../public/avance');
const { camino } = require('../public/camino-ingles');
const { TRACKS } = require('../src/servidor/catalogo');
const { stateView } = require('../src/servidor/progreso');

const ver = (db = { attempts: {} }) => { const { tracks } = stateView(db); return metas(tracks, camino(tracks)); };
const meta = (lista, id) => lista.find((m) => m.id === id);

test('cada ruta cuenta para una meta y solo una; el inglés va por niveles', () => {
  const usadas = METAS.flatMap((m) => (m.areas || []).flatMap(([, ids]) => ids));
  assert.equal(new Set(usadas).size, usadas.length);
  assert.deepEqual([...usadas].sort(), TRACKS.filter((t) => t.part !== 3).map((t) => t.id).sort());
});

test('sin empezar todo está en 0; con un reto aprobado baja lo que falta y cambia el siguiente', () => {
  const antes = ver(), id = meta(antes, 'junior').sigue.id;
  for (const m of antes) assert.deepEqual([m.hechos, m.porcentaje, m.faltan], [0, 0, m.total]);
  const despues = meta(ver({ attempts: { [id]: { best: 100, count: 1 } } }), 'junior');
  assert.equal(despues.hechos, 1);
  assert.equal(despues.faltan, despues.total - 1);
  assert.notEqual(despues.sigue.id, id);
  assert.equal(despues.partes.reduce((n, p) => n + p.total, 0), despues.total);
});

test('un intento suspendido no cuenta y el 100 solo llega al terminar', () => {
  const { tracks } = stateView({ attempts: {} });
  assert.equal(meta(ver({ attempts: { [tracks[0].challenges[0].id]: { best: 1, count: 3 } } }), 'junior').hechos, 0);
  const todos = tracks.flatMap((t) => t.challenges);
  for (const r of todos) r.status = 'done';
  assert.ok(metas(tracks, camino(tracks)).every((m) => m.porcentaje === 100 && m.sigue === null));
  tracks.find((t) => t.id === 'pybase').challenges[0].status = 'open';
  assert.equal(meta(metas(tracks, camino(tracks)), 'junior').porcentaje, 99);
});

test('el plazo sale del ritmo elegido y un ritmo raro guardado vuelve a 5', () => {
  assert.equal(semanas(11, 5), 3);
  assert.equal(plazo(0, 5), 'Meta completa');
  assert.equal(plazo(2, 5), 'Cerca de 1 semana');
  assert.equal(plazo(11, 5), 'Cerca de 3 semanas');
  assert.deepEqual([ritmoValido(10), ritmoValido(0), ritmoValido('x')], [10, 5, 5]);
});

test('la página escapa los títulos, marca el ritmo y avisa de lo que no mide', () => {
  const html = pintar(ver(), 5, (s) => `[${s}]`);
  assert.match(html, /Seguir: \[/);
  assert.match(html, /data-ritmo="5" aria-pressed="true"/);
  assert.match(html, /Un C1 se confirma con un examen oficial/);
  assert.match(html, /Se abre al terminar la Parte 1/);
});
