// La opción "Pagos y Google": pasarelas de pago, entrar con Google y microservicios.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { CHALLENGES, TRACKS, langOf } = require('../src/servidor/catalogo');
const { RECORRIDO } = require('../src/contenido/retos/recorrido');
const { aplicarRubrica, notaDe } = require('../src/servidor/rubrica');
const TESTS = require('../src/contenido/pruebas/tests');
const LESSONS = require('../src/contenido/lecciones/lessons');

const retos = CHALLENGES.filter((c) => c.track === 'pagos');
const lecciones = LESSONS.lecciones.filter((l) => l.grupo === 'pagos');
const leer = (f) => fs.readFileSync(path.join(__dirname, '..', 'public', f), 'utf8');
const nota = (id, cambia) => {
  const c = CHALLENGES.find((x) => x.id === id);
  const code = cambia(c.solution);
  assert.notEqual(code, c.solution, `${id}: el cambio no toca la solución`);
  return notaDe(aplicarRubrica(c.checks, langOf(c), code).fraccion);
};

test('la ruta enseña front y back de pagos, Google y microservicios, abierta desde el principio', () => {
  assert.equal(TRACKS.find((t) => t.id === 'pagos').part, 5);
  assert.deepEqual([1, 2, 3, 4].map((n) => retos.filter((c) => c.level === n).length), [3, 2, 4, 3]);
  assert.equal(lecciones.length, 6);
  for (const r of retos) {
    assert.ok(RECORRIDO[r.id], `${r.id} sin video`);
    assert.ok(r.aprende?.idea && r.aprende.ejemplo.codigo, `${r.id} sin explicación`);
    assert.equal(lecciones.filter((l) => l.practica.includes(r.id)).length, 1, `${r.id}: una lección`);
    if (langOf(r) === 'python') assert.ok(TESTS[r.id], `${r.id} sin pruebas`);
  }
});

test('la rúbrica no da un 10 si se rompe la seguridad', () => {
  assert.ok(nota('pg-1', (s) => s.replace('cantidad: p.cantidad', 'cantidad: p.cantidad, precio: p.precio')) < 10, 'el navegador no manda el precio');
  assert.ok(nota('pg-3', (s) => s.replace('unit_amount: total', 'unit_amount: req.body.total')) < 10, 'el importe no sale del navegador');
  assert.ok(nota('pg-9', (s) => s.replace(/, audience: [^}]+/, ' ')) < 10, 'hay que comprobar para qué app es el token');
  assert.ok(nota('pg-9', (s) => s.replace('datos.sub', 'datos.email')) < 10, 'la cuenta se busca por sub');
  assert.ok(nota('pg-12', (s) => s.replace('    image: postgres:16\n', '    image: postgres:16\n    ports:\n      - "5432:5432"\n')) < 10, 'las bases no se publican');
});

test('está en el menú, y su página lleva a todas las lecciones y retos', () => {
  const menu = leer('espacio.js').match(/const destinations = \[([\s\S]*?)\n {2}\];/)[1];
  assert.match(menu, /\['pagos','Pagos y Google'/);
  assert.match(leer('index.html'), /src="\/pagos\.js"/);
  assert.match(leer('app.js'), /h === 'pagos'/);
  const { PASOS, siguiente, pintar } = require('../public/pagos');
  assert.deepEqual(PASOS.flatMap((p) => p.lecciones.map((l) => l[0])).sort(), lecciones.map((l) => l.id).sort());
  const ruta = (hechos) => [{ id: 'pagos', challenges: retos.map((c) => ({ ...c, status: hechos.includes(c.id) ? 'done' : 'locked' })) }];
  assert.equal(siguiente(ruta([])).id, 'pg-1');
  assert.equal(siguiente(ruta(['pg-1'])).id, 'pg-2');
  assert.equal(siguiente(ruta(retos.map((c) => c.id))), undefined);
  const html = pintar(ruta(['pg-1']), (s) => s);
  for (const l of lecciones) assert.ok(html.includes(`#/leccion/${l.id}"`), l.id);
  for (const r of retos) assert.ok(html.includes(`#/aprende/${r.id}"`), r.id);
});
