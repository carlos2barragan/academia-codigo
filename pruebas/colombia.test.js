const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { SECCIONES, PREGUNTAS } = require('../public/colombia-datos');
const { buscar, ronda } = require('../public/colombia');
const { existe } = require('../public/rutas');

test('cada ficha de Colombia está completa y no se repite en su sección', () => {
  assert.equal(new Set(SECCIONES.map((s) => s.id)).size, SECCIONES.length);
  for (const s of SECCIONES) {
    assert.ok(s.nombre && s.resumen && s.grupo && s.id !== 'juego', s.id);
    assert.equal(new Set(s.fichas.map((f) => f[0])).size, s.fichas.length, s.id);
    for (const f of s.fichas) assert.ok(f.length === 3 && f.every((x) => x.trim() === x && x.length > 2), f[0]);
    assert.ok(existe(`colombia/${s.id}`));
  }
  assert.equal(SECCIONES.find((s) => s.id === 'departamentos').fichas.length, 32);
  assert.ok(existe('colombia') && existe('colombia/juego'));
});

test('el buscador ignora las tildes y pone primero los nombres', () => {
  assert.equal(buscar(SECCIONES, 'garcia marquez')[0].f[0], 'Gabriel García Márquez');
  assert.ok(buscar(SECCIONES, 'BOYACA').length > 3);
  assert.deepEqual(buscar(SECCIONES, '  '), []);
  assert.deepEqual(buscar(SECCIONES, 'zzzz'), []);
});

test('el juego baraja preguntas distintas y siempre incluye la respuesta buena', () => {
  for (const [p, o, porque] of PREGUNTAS) assert.ok(new Set(o).size === 4 && porque, p);
  const r = ronda(PREGUNTAS, 8);
  assert.equal(new Set(r.map((x) => x.pregunta)).size, 8);
  for (const x of r) assert.ok(x.opciones.length === 4 && x.opciones.includes(x.buena));
});

test('se llega a Colombia desde Mundos y desde el menú', () => {
  assert.ok(require('../public/mundos').MUNDOS.some(([id]) => id === 'colombia'));
  const html = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8');
  assert.match(html, /<a href="#\/colombia" data-nav="colombia">/);
});
