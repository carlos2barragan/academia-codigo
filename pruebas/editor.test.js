// El editor: archivos, teclas, página montada y, contra un servidor de verdad, Python y SQL dentro de la jaula.
const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { TIPOS, INICIO, fallaNombre, leerProyecto, programaPython, programaSql, montarPagina, tecla } = require('../public/editor');
const { existe } = require('../public/rutas');

const RAIZ = path.join(__dirname, '..');
// Aplica la tecla y enseña el cursor como | (o la selección entre dos).
const pulsa = (k, t, opciones = {}) => {
  const a = t.indexOf('|'), limpio = t.replace('|', ''), c = limpio.indexOf('|'), b = c < 0 ? a : c, texto = limpio.replace('|', '');
  const r = tecla(k, texto, a, b, opciones);
  if (!r) return null;
  const sale = texto.slice(0, r.ini) + r.pone + texto.slice(r.fin);
  return r.sel[0] === r.sel[1] ? `${sale.slice(0, r.sel[0])}|${sale.slice(r.sel[0])}` : sale;
};

test('los nombres de archivo se comprueban', () => {
  const a = { 'main.py': '' };
  for (const n of ['prueba.py', 'año_2.sql', 'mi-pagina.html']) assert.equal(fallaNombre(n, a), '', n);
  for (const n of ['', 'x', '../x.py', 'a/b.py', 'a.exe', '.py', 'a b.py', 'x.constructor']) assert.match(fallaNombre(n, a), /extensión/, n);
  assert.match(fallaNombre('MAIN.py', a), /Ya hay/);
  assert.equal(fallaNombre('main.py', a, 'main.py'), '');
  assert.match(fallaNombre('z.py', Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`a${i}.py`, '']))), /hasta 30/);
  for (const n of INICIO.pestanas) assert.ok(n in INICIO.archivos, n);
  assert.ok(existe('editor') && !existe('editor/x'));
});

test('un proyecto dañado se abre con lo que valga', () => {
  assert.equal(leerProyecto(null), null);
  assert.equal(leerProyecto({ archivos: { 'a."><img src=x>': 'x' } }), null);
  assert.deepEqual(leerProyecto({ archivos: { 'a.py': 'x', 'b.js': 7 }, pestanas: 5, abierto: 'no.py' }), { archivos: { 'a.py': 'x' }, pestanas: [], abierto: 'a.py' });
  assert.deepEqual(leerProyecto(INICIO), { archivos: INICIO.archivos, pestanas: INICIO.pestanas, abierto: 'main.py' });
});

test('las teclas sangran, cierran pares y comentan', () => {
  const py = { tipo: TIPOS.py }, js = { tipo: TIPOS.js };
  assert.equal(pulsa('Enter', 'for x in y:|', py), 'for x in y:\n    |');
  assert.equal(pulsa('Enter', '    x = 1|', py), '    x = 1\n    |');
  assert.equal(pulsa('Enter', 'if (a) {|}', js), 'if (a) {\n  |\n}');
  assert.equal(pulsa('Tab', 'a|', py), 'a    |');
  assert.equal(pulsa('Tab', '|a\nb|', js), '  a\n  b');
  assert.equal(pulsa('Tab', '    a|', { ...py, mayus: true }), 'a|');
  assert.equal(pulsa('(', 'print|', py), 'print(|)');
  assert.equal(pulsa(')', 'print(|)', py), 'print()|');
  assert.equal(pulsa('"', '|hola|', js), '"hola"');
  assert.equal(pulsa("'", 'don|', js), null);
  assert.equal(pulsa('Backspace', '(|)', js), '|');
  assert.equal(pulsa('comentar', '|a\n  b|', py), '# a\n  # b');
  assert.equal(pulsa('comentar', '|# a\n  # b|', py), 'a\n  b');
  assert.equal(pulsa('(', 'hola |', { tipo: TIPOS.txt }), null);
});

test('la página lleva dentro sus estilos y scripts, y avisa de lo que falta', () => {
  const { html, faltan } = montarPagina({ 'p.html': '<link rel="stylesheet" href="e.css"><script defer src="./s.js"></script><p>x</p><script src="no.js"></script>', 'e.css': 'a{}', 's.js': 'f("</script>$&")' }, 'p.html');
  assert.equal(html, '<style>a{}</style><p>x</p><script src="no.js"></script><script>f("<\\/script>$&")</script>');
  assert.deepEqual(faltan, ['no.js']);
});

test('ejecuta Python con módulos y datos, y SQL; la página aislada no comparte origen', { skip: process.platform !== 'win32' && 'la jaula de Python es de Windows' }, async () => {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'forja-editor-')), base = `http://127.0.0.1:${5300 + (process.pid % 400)}`;
  const hijo = spawn(process.execPath, [path.join(RAIZ, 'src', 'servidor', 'server.js')], { env: { ...process.env, PORT: new URL(base).port, HOST: '', FORJA_DATA: data, ANTHROPIC_API_KEY: ' ' }, stdio: 'ignore' });
  try {
    for (let i = 0; ; i++) {
      try { if ((await fetch(`${base}/api/ping`)).ok) break; } catch { /* aún arrancando */ }
      if (i > 100) throw new Error('El servidor no arrancó');
      await new Promise((r) => setTimeout(r, 100));
    }
    const caja = await fetch(`${base}/caja.htm`);
    assert.match(caja.headers.get('content-security-policy'), /^sandbox allow-scripts(?!.*allow-same-origin)/);
    assert.equal(caja.headers.get('x-frame-options'), 'SAMEORIGIN');
    assert.equal((await fetch(base)).headers.get('x-frame-options'), 'DENY');
    let cookie = '';
    const post = (ruta, cuerpo) => fetch(base + ruta, { method: 'POST', headers: { 'content-type': 'application/json', origin: base, cookie }, body: JSON.stringify(cuerpo) });
    cookie = (await post('/api/auth/registro', { usuario: 'ana', clave: 'clave-de-prueba' })).headers.get('set-cookie').split(';')[0];
    const corre = async (code) => (await post('/api/run', { libre: true, code, ejemplos: [] })).json();

    const inicio = await corre(programaPython(INICIO.archivos, 'main.py'));
    assert.equal(inicio.salida, 'Hola, Ana\nHola, Luis', inicio.error);
    const datos = { 'a.py': 'n = input("¿Nombre? ")\nprint(open("d.txt", encoding="utf-8").read(), n)\nprint(1 / 0)', 'd.txt': 'ñandú "raro" \\ 😀' };
    const conDatos = await corre(programaPython(datos, 'a.py', ['Eva']));
    assert.equal(conDatos.salida, '¿Nombre? Eva\nñandú "raro" \\ 😀 Eva');
    assert.match(conDatos.error, /File "a\.py", line 3[\s\S]*ZeroDivisionError/);
    assert.match((await corre(programaPython(datos, 'a.py'))).error, /no se puede usar input/);
    const fuera = await corre(programaPython({ 'a.py': `print(open(${JSON.stringify(path.join(RAIZ, 'package.json'))}).read())` }, 'a.py'));
    assert.ok(fuera.error && !/forja|scripts/.test(fuera.salida || ''), 'la jaula sigue puesta');

    const sql = await corre(programaSql(INICIO.archivos['consulta.sql']));
    assert.match(sql.salida, /nombre \| precio\n-+ \| -+\nJugo {3}\| 6000\nCafé {3}\| 4500\n\(2 filas\)/, sql.error);
    assert.match((await corre(programaSql("SELECT 'a;b';\nSELECT * FROM nada"))).salida, /a;b[\s\S]*Error de SQL: no such table: nada/);
  } finally {
    hijo.kill();
    await new Promise((r) => hijo.on('exit', r));
    fs.rmSync(data, { recursive: true, force: true, maxRetries: 3 });
  }
});
