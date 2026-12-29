// La página de recursos, los enlaces de "Dónde buscar" y las lecciones y retos de índices.
const test = require('node:test');
const assert = require('node:assert/strict');
const { secciones, librerias, buscadores, filtra, filtraLibrerias, enlaceDe } = require('../public/recursos');
const { CHALLENGES, LESSONS } = require('../src/servidor/catalogo');
const { runTests } = require('../src/ejecutores/runner');

async function probar(id, codigo) {
  const r = await runTests(id, codigo);
  assert.ok(r?.tests, r?.error || id + ' no tiene pruebas');
  return r.tests;
}

const todos = secciones.flatMap((s) => s.items);

test('cada recurso tiene nombre, explicación, idioma y un enlace https único', () => {
  assert.ok(todos.length >= 40);
  for (const s of secciones) assert.ok(s.id && s.titulo && s.texto && s.items.length >= 3, s.titulo);
  for (const r of todos) {
    assert.ok(r.n && r.d && ['es', 'en'].includes(r.i), r.n);
    assert.equal(new URL(r.u).protocol, 'https:', r.n);
  }
  assert.equal(new Set(todos.map((r) => r.u)).size, todos.length, 'enlaces repetidos');
  for (const f of librerias.filas) {
    assert.equal(f.opciones.length, librerias.lenguajes.length, f.para);
    for (const [n, u] of f.opciones) assert.ok(n && new URL(u).protocol === 'https:', f.para);
  }
});

test('están las cuatro cosas que se buscan: información, librerías, práctica e inspiración, y las bases de datos', () => {
  assert.deepEqual(secciones.map((s) => s.id), ['informacion', 'sql', 'librerias', 'practica', 'inspiracion', 'publicar', 'aprender']);
});

test('el filtro ignora tildes y mayúsculas, y se combina con la sección', () => {
  assert.ok(filtra('INDICES').some((r) => /luke/i.test(r.n)));
  assert.ok(filtra('índices').length === filtra('indices').length);
  assert.ok(filtra('', 'sql').every((r) => r.seccion === 'sql'));
  assert.deepEqual(filtra('zzzz'), []);
  assert.ok(filtra('índices').length >= 3, 'el plural también encuentra "índice"');
  assert.deepEqual(filtraLibrerias('Excel').map((f) => f.para), ['Leer y crear Excel']);
  assert.deepEqual(filtraLibrerias('pytest').map((f) => f.para), ['Pruebas']);
});

test('los buscadores llevan lo escrito dentro del enlace, sin romperlo', () => {
  for (const b of buscadores) {
    const u = b.url('a&b "c" #d');
    assert.equal(new URL(u).protocol, 'https:');
    assert.ok(!/[ "]/.test(u) && u.includes('a%26b') && u.includes('%23d'), b.n);
  }
});

test('cada pista de "Dónde buscar" se puede abrir', () => {
  assert.equal(enlaceDe('sqlite.org/lang_with.html'), 'https://sqlite.org/lang_with.html');
  assert.equal(enlaceDe('killercoda.com (labs gratis)'), 'https://killercoda.com');
  assert.equal(new URL(enlaceDe('docs.python.org: collections')).searchParams.get('q'), 'collections site:docs.python.org');
  assert.equal(new URL(enlaceDe('"sql joins visualized"')).searchParams.get('q'), '"sql joins visualized"');
  assert.equal(new URL(enlaceDe('javascript:alert(1)')).protocol, 'https:');
  assert.equal(new URL(enlaceDe('https://evil.test"><img src=x>')).protocol, 'https:');
  for (const c of CHALLENGES) for (const b of c.search || []) assert.equal(new URL(enlaceDe(b)).protocol, 'https:', b);
});

test('las lecciones de índices están en la ruta de SQL, tras agrupar, y llevan a sus retos', () => {
  const sql = LESSONS.lecciones.filter((l) => l.grupo === 'sql').map((l) => l.id);
  assert.deepEqual(sql, ['l-sql-consultas', 'l-sql-agrupar', 'l-sql-indices', 'l-sql-indices-2']);
  const de = (id) => LESSONS.lecciones.find((l) => l.id === id);
  assert.deepEqual(de('l-sql-indices').practica, ['sql-7']);
  assert.deepEqual(de('l-sql-indices-2').practica, ['sql-8']);
  assert.ok(de('l-buscar'));
});

test('sql-7: pide un índice único y rechaza las respuestas a medias', async () => {
  const pasa = async (codigo) => (await probar('sql-7', codigo)).every((t) => t.ok);
  assert.ok(await pasa('CREATE UNIQUE INDEX u ON clientes(email);'));
  assert.equal(await pasa('CREATE INDEX u ON clientes(email);'), false, 'sin UNIQUE');
  assert.equal(await pasa('CREATE UNIQUE INDEX u ON clientes(id, email);'), false, 'columna equivocada delante');
  assert.equal(await pasa('CREATE UNIQUE INDEX u ON clientes(email); CREATE INDEX n ON clientes(nombre);'), false, 'un índice de más');
});

test('sql-8: exige el mes completo y que se use el índice', async () => {
  const pasa = async (donde) => (await probar('sql-8', `SELECT id, total FROM pedidos WHERE ${donde};`)).every((t) => t.ok);
  assert.ok(await pasa("fecha >= '2025-03-01' AND fecha < '2025-04-01'"));
  assert.equal(await pasa("strftime('%Y-%m', fecha) = '2025-03'"), false, 'correcta, pero lee toda la tabla');
  assert.equal(await pasa("fecha BETWEEN '2025-03-01' AND '2025-03-31'"), false, 'pierde el último día');
  assert.equal(await pasa("fecha >= '2025-03-01'"), false, 'trae meses de más');
});
