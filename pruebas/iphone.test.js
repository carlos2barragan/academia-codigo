// La app del iPhone sin ordenador: el motor (con el almacén del navegador simulado), Python y lo que se publica.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { pathToFileURL } = require('node:url');
const { spawn } = require('node:child_process');
const { motor } = require('../scripts/construir-iphone');
const { CHALLENGES } = require('../src/servidor/catalogo');
const TESTS = require('../src/contenido/pruebas/tests');

const [PALABRA] = require('../src/contenido/ninos/mundos').PALABRAS.keys();
const RAIZ = path.join(__dirname, '..');
const codigo = motor();
const reto = (id) => CHALLENGES.find((c) => c.id === id);

// IndexedDB mínimo: un almacén que sobrevive a "cerrar la app" y que puede fallar al escribir.
function almacen(guardado = new Map()) {
  const luego = (o, f, r) => { setTimeout(() => { o.result = r; o[f]?.(); }, 0); return o; };
  const indice = { falla: false, guardado };
  const bd = {
    createObjectStore() {},
    transaction: () => {
      const tx = {}, nuevos = [];
      setTimeout(() => { if (indice.falla) { tx.error = new Error('sin espacio'); tx.onabort?.(); } else { for (const [k, v] of nuevos) guardado.set(k, structuredClone(v)); tx.oncomplete?.(); } }, 1);
      tx.objectStore = () => ({ get: (k) => luego({}, 'onsuccess', structuredClone(guardado.get(k))), put: (v, k) => { nuevos.push([k, v]); } });
      return tx;
    },
  };
  indice.open = () => luego({}, 'onsuccess', bd);
  return indice;
}

function abrirApp(indexedDB = almacen()) {
  const consola = { ...console, error() {}, warn() {} };
  const w = { fetch: () => { throw new Error('la app no debe salir a internet'); } };
  const mundo = { window: w, location: { href: 'https://forja.test/', origin: 'https://forja.test' }, indexedDB, console: consola, crypto, structuredClone, Response, URL, setTimeout, clearTimeout, queueMicrotask };
  vm.runInNewContext(codigo, mundo);
  const pide = async (ruta, cuerpo) => {
    const r = await w.fetch(ruta, cuerpo && { method: 'POST', body: JSON.stringify(cuerpo) });
    return { status: r.status, ...(await r.json()) };
  };
  return { pide, forja: w.forjaMovil, indexedDB };
}

test('el motor no lleva datos, claves ni piezas de Windows', () => {
  for (const prohibido of ['iphone/adaptadores/../../data', 'usuarios.json.bak', 'scryptSync', 'AppContainer de Windows (lanzador', os.homedir(), JSON.stringify(os.homedir()).slice(1, -1)]) assert.ok(!codigo.includes(prohibido), prohibido);
  const incluidos = [...codigo.matchAll(/^"([^"\n]+)": function \(module/gm)].map((m) => m[1]);
  assert.ok(incluidos.includes('src/servidor/server.js'));
  for (const f of incluidos) assert.match(f, /^(src|iphone|public)\//);
  for (const f of ['config', 'datos', 'cuentas', 'movil', 'recordatorio']) assert.ok(!incluidos.includes(`src/servidor/${f}.js`), f);
  assert.ok(!incluidos.includes('src/ejecutores/runner.js'));
});

test('corrige sin servidor y el progreso sigue ahí al volver a abrir', async () => {
  const app = abrirApp();
  const antes = await app.pide('/api/state');
  assert.equal(antes.usuario, 'estudiante');
  const r = await app.pide('/api/submit', { id: 'web-1', code: reto('web-1').solution });
  assert.equal(r.result.score, 10);
  const otraVez = abrirApp(almacen(app.indexedDB.guardado));
  assert.equal((await otraVez.pide('/api/challenge/web-1')).best, 10);
  assert.equal((await otraVez.pide('/api/state')).xp, antes.xp + 10);
});

test('están los videos y las prácticas guiadas de todos los retos', async () => {
  const app = abrirApp();
  const { RECORRIDO } = require('../src/contenido/retos/recorrido');
  const ids = Object.keys(RECORRIDO);
  assert.ok(ids.length > 300);
  for (const id of ids) {
    const r = await app.pide(`/api/recorrido/${id}?explorar=1`);
    assert.equal(r.status, 200, id);
    assert.equal(r.video?.length, RECORRIDO[id].video?.length, id);
    assert.equal(r.guiado?.codigo, RECORRIDO[id].guiado?.codigo, id);
  }
});

test('Java y Git se corrigen con reglas y se dice; el código inicial no aprueba', async () => {
  const app = abrirApp();
  for (const id of ['java-1', 'git-1']) {
    const bien = (await app.pide('/api/submit', { id, code: reto(id).solution })).result;
    assert.ok(bien.score >= 7, id);
    assert.equal(bien.executed, false);
    assert.match(bien.runNote, /En el iPhone no se puede/);
    assert.ok((await app.pide('/api/submit', { id, code: `${reto(id).starter}\n# intento` })).result.score < 7, id);
  }
});

test('traer el progreso: solo acepta archivos de Forja y guarda el anterior', async () => {
  const app = abrirApp();
  await app.pide('/api/submit', { id: 'web-1', code: reto('web-1').solution });
  for (const malo of ['', '[]', '{"a":1}', '{"forja":"progreso","progreso":{"attempts":{"web-1":3}}}']) await assert.rejects(app.forja.importar(malo), /no es un progreso de Forja/);
  const attempts = {};
  const hoy = new Date().toLocaleDateString('sv');
  for (const progreso of [{ attempts, ninos: { palabras: { [PALABRA]: null } } }, { attempts: { 'pb-1': { best: '<b>1</b>', count: 1 } } },
    { attempts: { 'pb-1': { best: 1, count: ['<b>1</b>'] } } }, { attempts: { 'pb-1': { best: 1, count: 1, last: { score: 5, tests: {} } } } }]) {
    await assert.rejects(app.forja.importar(JSON.stringify({ forja: 'progreso', progreso })), /dañado/);
    assert.equal((await app.pide('/api/state')).usuario, 'estudiante');
  }
  assert.equal((await app.pide('/api/challenge/web-1')).best, 10);
  // Unas misiones de hoy mal formadas no estropean el resto: se vuelven a elegir.
  for (const items of [{}, [null]]) await app.forja.importar(JSON.stringify({ forja: 'progreso', progreso: { attempts, daily: { date: hoy, items } } }));
  assert.equal((await app.pide('/api/state')).status, 200);
  await app.forja.importar(JSON.stringify({ forja: 'progreso', progreso: { attempts: { 'web-1': { best: 10, count: 1 } } } }));
  await app.forja.importar(JSON.stringify({ forja: 'progreso', version: 1, usuario: 'ana', progreso: { attempts: { 'wp-1': { best: 9, count: 1, unlocked: true } } } }));
  assert.equal((await app.pide('/api/state')).usuario, 'ana');
  assert.equal((await app.pide('/api/challenge/wp-1')).best, 9);
  assert.equal(app.indexedDB.guardado.get('anterior').db.attempts['web-1'].best, 10);
  await app.forja.volver();
  assert.equal((await app.pide('/api/challenge/web-1')).best, 10);
  // Lo que exporta la app se puede volver a traer.
  const copia = await app.pide('/api/progreso');
  await app.forja.importar(JSON.stringify(copia));
});

test('si el teléfono no puede guardar, lo dice', async () => {
  const app = abrirApp();
  app.indexedDB.falla = true;
  const r = await app.pide('/api/submit', { id: 'web-1', code: reto('web-1').solution });
  assert.equal(r.status, 500);
  assert.match(r.error, /guardar en este iPhone/);
});

test('el ordenador descarga solo el progreso de quien ha entrado', async () => {
  const datos = fs.mkdtempSync(path.join(os.tmpdir(), 'forja-iphone-'));
  const puerto = 41000 + (process.pid % 5000);
  const base = `http://localhost:${puerto}`;
  const srv = spawn(process.execPath, ['src/servidor/server.js'], { cwd: RAIZ, env: { ...process.env, PORT: String(puerto), HOST: '', FORJA_DATA: datos, ANTHROPIC_API_KEY: ' ' }, stdio: 'ignore' });
  try {
    for (let i = 0; i < 60; i++) { try { await fetch(`${base}/api/ping`); break; } catch { await new Promise((r) => setTimeout(r, 200)); } }
    assert.equal((await fetch(`${base}/api/progreso`)).status, 401);
    const alta = await fetch(`${base}/api/auth/registro`, { method: 'POST', headers: { 'content-type': 'application/json', origin: base }, body: JSON.stringify({ usuario: 'ana', clave: 'una-clave-larga' }) });
    const r = await fetch(`${base}/api/progreso`, { headers: { cookie: alta.headers.get('set-cookie').split(';')[0] } });
    assert.match(r.headers.get('content-disposition'), /^attachment; filename="forja-progreso-\d{4}-\d\d-\d\d\.json"$/);
    const cuerpo = await r.json();
    assert.deepEqual([cuerpo.forja, cuerpo.usuario, typeof cuerpo.progreso.attempts], ['progreso', 'ana', 'object']);
    assert.doesNotMatch(JSON.stringify(cuerpo), /clave|hash|sal"/);
  } finally {
    srv.kill();
    await new Promise((r) => { srv.on('exit', r); });
    fs.rmSync(datos, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
});

// Necesita Pyodide, que descarga "npm run iphone".
const PYODIDE = path.join(RAIZ, 'dist', 'iphone', 'python', 'pyodide.mjs');
test('Python del iPhone: todas las soluciones de Python y SQL pasan sus pruebas', { skip: !fs.existsSync(PYODIDE) && 'ejecuta antes "npm run iphone"' }, async () => {
  const { SQL_SETUP } = require('../src/ejecutores/comun');
  const fuente = fs.readFileSync(path.join(RAIZ, 'iphone', 'python.worker.js'), 'utf8').match(/const GUION = `([\s\S]*?)`;/)[1];
  const { loadPyodide } = await import(pathToFileURL(PYODIDE));
  const py = await loadPyodide({ jsglobals: {} });
  py.setStdout({ batched() {} }); py.setStderr({ batched() {} });
  const ejecutar = py.runPython(fuente);
  const corre = (alumno, pruebas, archivos = {}) => JSON.parse(ejecutar(alumno, pruebas, JSON.stringify(archivos)));
  const mal = [];
  for (const c of CHALLENGES) {
    const t = TESTS[c.id];
    if (!t || ['english', 'java', 'csharp', 'git', 'terminal'].includes(t.lang)) continue;
    const r = t.lang === 'sql' ? corre('', `${SQL_SETUP}\n${t.code}\n`, { 'consulta.sql': c.solution }) : corre(c.solution, t.code);
    if (!r.tests?.length || !r.tests.every((x) => x.ok)) mal.push(c.id);
  }
  assert.deepEqual(mal, []);
  assert.deepEqual(corre('x = 1', 'check("falla", lambda: x == 2)').tests, [{ name: 'falla', ok: false }]);
  const { traza } = corre('def f(:\n  pass', '');
  assert.match(traza, /SyntaxError/);
  assert.doesNotMatch(traza, /_ejecutar/);
});

test('lo publicado son solo archivos y lleva las cabeceras de seguridad', { skip: !fs.existsSync(path.join(RAIZ, 'dist', 'iphone', 'index.html')) && 'ejecuta antes "npm run iphone"' }, async () => {
  const { CABECERAS, servir } = require('../scripts/construir-iphone');
  assert.match(CABECERAS['Strict-Transport-Security'], /max-age=31536000/);
  assert.equal(CABECERAS['Cross-Origin-Opener-Policy'], 'same-origin');
  assert.equal(CABECERAS['Cross-Origin-Resource-Policy'], 'same-origin');
  for (const p of ['camera', 'geolocation', 'payment', 'usb']) assert.match(CABECERAS['Permissions-Policy'], new RegExp(`\\b${p}=\\(\\)`));
  assert.match(CABECERAS['Permissions-Policy'], /microphone=\(self\)/); // "Decirlo" lo necesita
  const csp = CABECERAS['Content-Security-Policy'];
  assert.doesNotMatch(csp.match(/script-src[^;]*/)[0], /unsafe-inline|'unsafe-eval'|https?:|\*/);
  assert.match(csp, /frame-ancestors 'none'/);
  for (const [k, v] of Object.entries(CABECERAS)) assert.ok(`  ${k}: ${v}`.length < 2000, k); // límite de Cloudflare
  const srv = await servir(0);
  try {
    const r = await fetch(`http://localhost:${srv.address().port}/`);
    for (const k of Object.keys(CABECERAS)) assert.equal(r.headers.get(k), CABECERAS[k], k);
    const caja = await fetch(`http://localhost:${srv.address().port}/caja.htm`);
    assert.match(caja.headers.get('content-security-policy'), /^sandbox allow-scripts(?!.*allow-same-origin)/);
    assert.match(fs.readFileSync(path.join(RAIZ, 'dist', 'iphone', '_headers'), 'utf8'), /\/caja\.htm\n {2}! Content-Security-Policy\n {2}Content-Security-Policy: sandbox /);
  } finally { srv.close(); srv.closeAllConnections(); }
});
