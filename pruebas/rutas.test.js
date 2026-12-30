// Páginas de error: lo que no existe lo dice, en la web, en la app instalada y en las direcciones internas.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { existe, RUTAS } = require('../public/rutas');
const { CABECERAS } = require('../scripts/construir-iphone');

const RAIZ = path.join(__dirname, '..');
const leer = (f) => fs.readFileSync(path.join(RAIZ, f), 'utf8');

test('las direcciones internas que existen se reconocen', () => {
  for (const h of ['', 'dia', 'ingenieria', 'pagos', 'leccion/l-md-logica', 'reto/md-1', 'nivel', 'lista/entrega-2', 'ninos', 'ninos/animales/cuento', 'aventura/llama/n1', 'recursos/ideas']) assert.ok(existe(h), h);
});

test('hay un desafío final por cada etapa de la ruta', () => {
  const { stages } = require('../public/ruta-personal');
  stages.forEach((_, i) => assert.ok(existe(`jefe/${i + 1}`)));
  assert.ok(!existe(`jefe/${stages.length + 1}`));
});

test('las que no existen, no', () => {
  for (const h of ['admin', 'loquesea', 'dia/otra', 'pagos/x', 'leccion', 'leccion/', 'reto/a/b', 'lista/entrega-x', 'ninos/a/hackear', 'constructor', '__proto__', 'toString', '../data', 'leccion/<img>', 'dia?x=1', 'nivel/0', 'nivel/99', 'jefe/99']) assert.ok(!existe(h), h);
});

test('todos los enlaces internos escritos en Forja existen', () => {
  const archivos = [...fs.readdirSync(path.join(RAIZ, 'public')).filter((f) => /\.(js|html)$/.test(f)).map((f) => `public/${f}`),
    ...fs.readdirSync(path.join(RAIZ, 'src/contenido'), { recursive: true }).filter((f) => /\.(js|md)$/.test(f)).map((f) => `src/contenido/${f}`)];
  let vistos = 0;
  for (const f of archivos) {
    for (const [, h] of leer(f).matchAll(/["'(]#\/([\w/-]+)["')]/g)) { vistos++; assert.ok(existe(h.replace(/\/$/, '/1')), `${f}: #/${h}`); }
  }
  assert.ok(vistos > 100);
  const menu = leer('public/espacio.js').match(/const destinations = \[([\s\S]*?)\n {2}\];/)[1];
  for (const [, id] of menu.matchAll(/^ {4}\['(\w+)'/gm)) if (!['apuntes', 'ajustes'].includes(id)) assert.ok(id in RUTAS, id);
});

test('los enlaces de las lecciones se pintan y llevan a algo que existe', () => {
  const lecciones = require('../src/contenido/lecciones/lessons').lecciones, { CHALLENGES } = require('../src/servidor/catalogo');
  const ids = { leccion: new Set(lecciones.map((l) => l.id)), reto: new Set(CHALLENGES.map((c) => c.id)) };
  const mundo = { esc: (s) => s };
  vm.runInNewContext(`${leer('public/lessons-ui.js').match(/^const inlineMd[\s\S]*?;$/m)[0]} this.f = inlineMd;`, mundo);
  for (const l of lecciones) {
    for (const [enlace, h] of l.cuerpo.matchAll(/\[[^\]\n]+\]\(#\/([^)]*)\)/g)) {
      assert.match(mundo.f(enlace), /^<a href="#\//, `${l.id}: ${enlace}`);
      const [tipo, id] = h.split('/');
      assert.ok(existe(h) && (!ids[tipo] || ids[tipo].has(id)), `${l.id}: ${enlace}`);
    }
  }
  assert.doesNotMatch(mundo.f('[x](javascript:alert(1)) [y](https://otra.test)'), /<a/);
});

test('la app instalada contesta 404 en vez de enseñar la portada', async () => {
  const oye = {};
  const guardado = { '/': 'portada', '/app.js': 'app' };
  const mundo = { self: { addEventListener: (n, f) => { oye[n] = f; } }, URL, Request, Response, location: { origin: 'https://f.test' }, fetch: async () => 'red',
    caches: { open: async () => ({ match: async (k) => guardado[k] }) } };
  vm.runInNewContext(leer('iphone/sw.js').replace('__ARCHIVOS__', '["/","/app.js"]').replace('__ARCHIVOS_PYTHON__', '[]')
    .replace('__NO_EXISTE__', () => JSON.stringify(leer('public/404.html'))).replace('__CABECERAS__', JSON.stringify(CABECERAS)), mundo);
  const pide = async (ruta, mode = 'navigate') => {
    let r;
    oye.fetch({ request: { url: `https://f.test${ruta}`, method: 'GET', mode }, respondWith: (x) => { r = x; } });
    return r;
  };
  assert.equal(await pide('/'), 'portada');
  assert.equal(await pide('/?x=1'), 'portada');
  assert.equal(await pide('/index.html'), 'portada');
  assert.equal(await pide('/app.js', 'no-cors'), 'app');
  assert.equal(await pide('/api/algo', 'cors'), 'red');
  for (const ruta of ['/admin', '/.env', '/wp-login.php', '/a/b']) {
    const r = await pide(ruta);
    assert.equal(r.status, 404, ruta);
    assert.match(await r.text(), /Esta página no existe/);
    for (const [k, v] of Object.entries(CABECERAS)) assert.equal(r.headers.get(k), v, k);
  }
});

test('la página de error no lleva scripts dentro ni pide nada de fuera', () => {
  const html = leer('public/404.html');
  assert.doesNotMatch(html, /<script>|https?:\/\/|\son\w+=/);
  assert.match(html, /<a href="\/">/);
});
