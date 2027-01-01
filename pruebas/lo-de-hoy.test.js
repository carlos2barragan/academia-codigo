// "Lo de hoy": un solo botón con el siguiente paso, y reescribir de memoria el último reto superado.
const test = require('node:test');
const assert = require('node:assert/strict');
const { pasosDeHoy } = require('../public/ruta-personal');
const lista = require('../public/lista');
const { deMemoria } = require('../src/servidor/progreso');

const nombres = (p) => p.map((x) => x.nombre);
const siguiente = (p) => p.find((x) => !x.hecho);

test('durante las cinco semanas sigue el plan: memoria, lección, BusTicket e inglés, dos horas', () => {
  const p = pasosDeHoy({ memoria: { id: 'pb-1', titulo: 'Saluda', hecho: false }, dia: lista.dia(1), hechos: {}, leidas: null, done: [], labels: [] });
  assert.deepEqual(nombres(p), ['De memoria', 'Lección', 'BusTicket', 'Inglés']);
  assert.equal(p.reduce((s, x) => s + x.min, 0), 120);
  assert.equal(siguiente(p).href, 'reto/pb-1/memoria');
  assert.equal(p[1].href, 'leccion/l-net-datos');
});

test('el botón salta lo que ya está hecho y la lección siguiente es la que falta', () => {
  const base = { memoria: null, dia: lista.dia(1), done: [], labels: [] };
  assert.equal(siguiente(pasosDeHoy({ ...base, hechos: {}, leidas: new Set(['l-net-datos']) })).href, 'leccion/l-sql-consultas');
  assert.equal(siguiente(pasosDeHoy({ ...base, hechos: {}, leidas: new Set(['l-net-datos', 'l-sql-consultas']) })).nombre, 'BusTicket');
  assert.equal(siguiente(pasosDeHoy({ ...base, hechos: { '1-0': true, '1-1': true, '1-2': true }, leidas: null })), undefined);
});

test('el domingo toca entrega y simulacro, y los días con entrega guiada llevan a ella', () => {
  const base = { memoria: null, hechos: {}, leidas: null, done: [], labels: [] };
  assert.deepEqual(nombres(pasosDeHoy({ ...base, dia: lista.dia(6) })), ['Entrega', 'Simulacro', 'Inglés']);
  assert.equal(pasosDeHoy({ ...base, dia: lista.dia(14) })[1].href, 'lista/entrega-5');
});

test('fuera de esas fechas usa la rutina de siempre, con el reto de memoria en su lugar', () => {
  const base = { dia: null, hechos: {}, leidas: null, done: [1], labels: [0, 1, 2] };
  const sin = pasosDeHoy({ ...base, memoria: null });
  assert.deepEqual(sin.map((x) => x.hecho), [false, true, false]);
  const con = pasosDeHoy({ ...base, memoria: { id: 'pb-1', titulo: 'Saluda', hecho: true } });
  assert.equal(con.length, 3);
  assert.equal(con[0].nombre, 'De memoria');
  assert.equal(siguiente(con).nombre, 'Programar sin ayuda');
});

test('de memoria: el último reto superado antes de hoy, una sola vez y uno al día', () => {
  const a = (superado, extra) => ({ best: 9, count: 1, superado, ...extra });
  const db = (attempts) => ({ attempts });
  assert.equal(deMemoria(db({}), '2026-12-29'), null);
  assert.equal(deMemoria(db({ 'pb-1': a('2026-12-29') }), '2026-12-29'), null, 'el de hoy espera a mañana');
  assert.equal(deMemoria(db({ 'pb-1': a('2026-12-27'), 'pb-2': a('2026-12-28') }), '2026-12-29').id, 'pb-2');
  assert.equal(deMemoria(db({ 'pb-1': { ...a('2026-12-28'), best: 5 } }), '2026-12-29'), null, 'sin superar no cuenta');
  assert.equal(deMemoria(db({ 'pb-1': a('2026-12-27'), 'pb-2': a('2026-12-28', { memoria: '2026-12-28' }) }), '2026-12-29').id, 'pb-1');
  assert.equal(deMemoria(db({ 'pb-1': a('2026-12-28', { memoriaDia: '2026-12-29' }) }), '2026-12-29').hecho, true, 'intentarlo cierra el paso de hoy');
  assert.equal(deMemoria(db({ 'pb-1': a('2026-12-28', { memoriaDia: '2026-12-29' }) }), '2026-12-30').hecho, false, 'si no salió, vuelve al día siguiente');
  assert.equal(deMemoria(db({ 'pb-1': { best: 9, count: 1, last: { score: 9, at: '2026-11-02T15:00:00.000Z' } } }), '2026-12-29').id, 'pb-1', 'progreso guardado antes de este cambio');
});

test('la llama de Mi día crece con cada paso hecho, hasta entera', () => {
  const { tamano } = require('../public/ruta-personal');
  const alturas = [0, 1, 2, 3, 4].map((n) => tamano(n, 4));
  assert.deepEqual(alturas, [0.5, 0.625, 0.75, 0.875, 1]);
});
