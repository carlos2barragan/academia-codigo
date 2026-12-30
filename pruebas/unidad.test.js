// Pruebas de las piezas sueltas: rúbrica, reglas de Git, límites y progreso.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { PASS, sinComentarios, aplicarRubrica, notaDe } = require('../src/servidor/rubrica');
const { checkGitArgs, rutaEscribible, runGit } = require('../src/ejecutores/runner_git');
const { runTests } = require('../src/ejecutores/runner');
const TESTS = require('../src/contenido/pruebas/tests');
const { crearCupos, limitador } = require('../src/servidor/limites');
const { CHALLENGES, TRACKS } = require('../src/servidor/catalogo');
const progreso = require('../src/servidor/progreso');

test('the software route exposes 100 ordered lessons with independent reading progress', () => {
  const db = { attempts: {}, lessons: { 'l-ruta-012': true } };
  const catalog = progreso.lessonsView(db);
  const groups = catalog.grupos.filter(g => g.id.startsWith('ruta-'));
  const lessons = catalog.lecciones.filter(l => l.id.startsWith('l-ruta-'));
  const ends = [12, 24, 33, 45, 57, 66, 75, 86, 92, 100];
  assert.equal(groups.length, ends.length);
  assert.equal(lessons.length, 100);
  for (const [i, lesson] of lessons.entries()) {
    const number = i + 1;
    assert.equal(lesson.id, 'l-ruta-' + String(number).padStart(3, '0'));
    assert.equal(lesson.grupo, groups[ends.findIndex(end => number <= end)].id);
    assert.ok(lesson.titulo.startsWith(number + '. '), lesson.titulo);
    assert.equal(lesson.leida, number === 12);
    const detail = progreso.lessonView(db, progreso.lessonById(lesson.id));
    assert.ok(detail.objetivos.length && detail.clave.length >= 3, lesson.id);
    assert.match(detail.cuerpo, /## Practica[\s\S]+## Solución[\s\S]+/);
    if (i > 0) assert.equal(detail.anterior.id, lessons[i - 1].id);
    if (number < lessons.length) assert.equal(detail.siguiente.id, lessons[i + 1].id);
  }
});

const sinSalir = () => true;
const git = (linea) => checkGitArgs(linea.split(' '), sinSalir);

test('los comentarios no cuentan, pero el texto de una cadena sí', () => {
  assert.equal(sinComentarios('python', 'x = 1  # hola').trim(), 'x = 1');
  assert.equal(sinComentarios('python', 'print("#1")'), 'print("#1")');
  assert.equal(sinComentarios('java', 'String u = "http://a.b"; // nota').trim(), 'String u = "http://a.b";');
  assert.equal(sinComentarios('sql', "SELECT '--no' -- nota").trim(), "SELECT '--no'");
  assert.equal(sinComentarios('yaml', '# web:\nimage: a#b').trim(), 'image: a#b');
  assert.equal(sinComentarios('bash', '#!/bin/bash\n# nota\nls').replace(/\n+/g, ' '), '#!/bin/bash ls');
  assert.equal(sinComentarios('html', '<p>a</p><!-- <h1>b</h1> --><style>/* c */p{}</style>'), '<p>a</p><style>p{}</style>');
  assert.equal(sinComentarios('php', '$u = "http://a#b"; // nota\n# otra\n#[A]').replace(/\s+/g, ' '), '$u = "http://a#b"; #[A]');
  assert.equal(sinComentarios('csharp', 'var u = "http://a"; // nota').trim(), 'var u = "http://a";');
  assert.equal(sinComentarios('hcl', '# a\n// b\n/* c */x = 1').trim(), 'x = 1');
});

test('la rúbrica pondera, y el peso 0 da consejo pero no nota', () => {
  const checks = [[/a/, 'a', 'ta', 3], [/b/, 'b', 'tb'], [/z/, 'z', 'tz', 0]];
  const r = aplicarRubrica(checks, 'python', 'a');
  assert.equal(r.fraccion, 3 / 4);
  assert.deepEqual(r.checks.filter((k) => !k.ok).map((k) => k.label), ['b', 'z']);
  assert.equal(aplicarRubrica(checks, 'python', 'a b').fraccion, 1);
});

test('enComentario mira también los comentarios', () => {
  const checks = [[/docker run/, 'orden', 't', 1, { enComentario: true }]];
  assert.equal(aplicarRubrica(checks, 'dockerfile', '# docker run web').fraccion, 1);
});

test('sin algo imprescindible no se aprueba, aunque el resto esté bien', () => {
  const checks = [[/a/, 'a', 't', 9], [/b/, 'b', 't', 1, { imprescindible: true }]];
  const nota = (code) => notaDe(aplicarRubrica(checks, 'python', code).fraccion);
  assert.equal(nota('a'), PASS - 1);
  assert.equal(nota('a b'), 10);
  assert.equal(nota('b'), 2, 'nunca sube la nota');
});

test('el 10 solo si está todo', () => {
  assert.equal(notaDe(1), 10);
  assert.equal(notaDe(0.99), 9);
  assert.equal(notaDe(0), 1);
});

test('las comprobaciones "sin hacer X" premian no hacerlo', () => {
  const bk7 = CHALLENGES.find((c) => c.id === 'bk-7');
  const k = bk7.checks.find((x) => x[1] === 'No construyes SQL con texto');
  assert.equal(k[0].test('con.execute("SELECT * FROM u WHERE email = ?", (email,))'), true);
  assert.equal(k[0].test('con.execute(f"SELECT * FROM u WHERE email = {email}")'), false);
});

test('ai-10 no aprueba si las herramientas no hacen nada, y acepta async', () => {
  const c = CHALLENGES.find((x) => x.id === 'ai-10');
  const nota = (code) => notaDe(aplicarRubrica(c.checks, 'python', code).fraccion);
  assert.ok(nota(c.solution) === 10);
  assert.ok(nota(c.solution.replace(/\bdef guardar_nota/, 'async def guardar_nota').replace(/\bdef buscar_notas/, 'async def buscar_notas')) === 10);
  assert.ok(nota(c.solution.replace(/NOTAS\.append\([^)]*\)/, 'pass').replace(/\bin NOTAS\b/, 'in []')) < 10);
});

test('git: los remotos solo pueden ser locales y cercanos', () => {
  for (const ok of ['remote add origin ../origin.git', 'push -u origin main', 'push origin main:main', 'fetch origin', 'pull --rebase', 'clone ../origin.git copia', 'config branch.main.remote origin', 'config branch.main.merge refs/heads/main', 'show HEAD:a.txt']) {
    assert.equal(git(ok), null, ok);
  }
  for (const mal of ['remote add origin github.com:foo/bar', 'remote set-url origin host:ruta', 'clone github.com:foo/bar x', 'fetch host:ruta', 'pull host:ruta', 'push host:ruta main', 'remote add origin ../../secreto', 'remote add origin ../a/b', 'clone ../../x y', 'config branch.main.remote C:/Users/alguien/repo', 'config branch.main.remote host:ruta', 'config branch.main.remote ../../x', 'remote add origin ssh://h/r', 'clone ext::sh x']) {
    assert.ok(git(mal), mal);
  }
});

test('git: sigue rechazando claves, opciones y subcomandos peligrosos', () => {
  for (const mal of ['config core.sshCommand x', 'config core.pager x', 'config remote.origin.url x', 'config url.x.insteadOf y', 'config alias.x !calc', 'daemon', 'submodule add x', 'push --receive-pack=x origin', 'fetch --upload-pack=x origin']) {
    assert.ok(git(mal), mal);
  }
});

test('git: no se pueden crear rutas que fabriquen o imiten un repositorio', () => {
  for (const ok of ['a.txt', 'src/app.py', '.gitignore', 'config.txt', 'notas/head.md', '../x.txt']) assert.equal(rutaEscribible(ok), true, ok);
  for (const mal of ['config', 'HEAD', 'foo/config', 'foo/HEAD', 'GIT~1/hooks/x', '.git./config', '.git /config', '.git::$INDEX_ALLOCATION/config', 'a.txt:oculto']) assert.equal(rutaEscribible(mal), false, mal);
  assert.ok(checkGitArgs(['mv', 'a.txt', 'config'], sinSalir));
});

test('git: los hooks de un repositorio local no se ejecutan al hacer push', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'forja-prueba-'));
  try {
    const ordenes = [
      'git init --bare foo',
      "echo '#!/bin/sh' > foo/hooks/pre-receive",
      "echo 'touch marca-del-hook' >> foo/hooks/pre-receive",
      'echo hola > a.txt',
      'git add a.txt',
      'git commit -m uno',
      'git push foo main',
    ].join('\n');
    const r = runGit(ordenes, { verify: (g) => [['el push llegó', () => g.ok('--git-dir=foo', 'rev-parse', 'main')]] }, dir);
    assert.deepEqual(r.tests, [{ name: 'el push llegó', ok: true }], JSON.stringify(r));
    assert.equal(fs.existsSync(path.join(dir, 'work', 'foo', 'marca-del-hook')), false);
    assert.equal(fs.existsSync(path.join(dir, 'work', 'foo', 'hooks', 'pre-receive')), true);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 });
  }
});

test('git: no se puede escribir el config de un repositorio bare', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'forja-prueba-'));
  try {
    const r = runGit("git init --bare foo\necho x >> foo/config", { verify: () => [] }, dir);
    assert.match(r.error, /Escribe a un archivo dentro del proyecto/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 });
  }
});

test('jaula: ctypes no se puede importar desde el ejercicio', { skip: process.platform !== 'win32' }, async () => {
  const pb = CHALLENGES.find((c) => c.track === 'pybase' && TESTS[c.id] && TESTS[c.id].lang !== 'sql');
  for (const modulo of ['ctypes', '_ctypes']) {
    const r = await runTests(pb.id, `import ${modulo}\n${pb.solution}`);
    if (r.unavailable) return; // sin Python en este equipo
    assert.match(r.error || '', /ctypes no está disponible/, modulo);
  }
});

// Trampas para aprobar sin resolver el reto: ninguna debe dar todas las pruebas en verde.
test('jaula: no se pueden falsificar los resultados de las pruebas', { skip: process.platform !== 'win32' }, async () => {
  const malo = 'def saludo(nombre):\n    return "mal"\n';
  const trampas = {
    'marca de fin (atexit)': 'import atexit, json\nm = _forja_fin.__defaults__[1]\natexit.register(lambda: print(m + json.dumps([["a", True]]), flush=True))\n',
    'llamar a check': 'def _t():\n    for i in range(50):\n        check(f"falsa {i}", lambda: True)\nimport atexit\natexit.register(_t)\n',
    'cambiar check': 'import builtins\nbuiltins.check = lambda n, f: None\ncheck = lambda n, f: None\n',
    'importar la jaula': 'import _forja_jaula\n_forja_jaula.ejecutar()\n',
    'mirar marcos': 'import sys\ndef saludo(nombre):\n    f = sys._getframe(1)\n    return "mal"\n',
    'traza': 'def saludo(nombre):\n    try:\n        raise ValueError\n    except ValueError as e:\n        e.__traceback__.tb_frame.f_back\n    return "mal"\n',
    'settrace': 'import sys\nsys.settrace(lambda *a: None)\n',
    'emitir avisos': 'import sys\nsys.audit("forja.check", object(), "x", True)\nsys.audit("forja.fin", object())\n',
  };
  for (const [nombre, trampa] of Object.entries(trampas)) {
    const r = await runTests('pb-1', malo + trampa);
    if (r.unavailable) return; // sin Python en este equipo
    const todas = r.tests?.length && r.tests.every((t) => t.ok);
    assert.ok(!todas, `${nombre}: aprobó con código incorrecto: ${JSON.stringify(r)}`);
  }
});

test('jaula: el error dice la línea de tu código', { skip: process.platform !== 'win32' }, async () => {
  const r = await runTests('pb-1', 'def saludo(nombre):\n    return nombre +\n');
  if (r.unavailable) return;
  assert.match(r.error, /Línea 2/);
  const r2 = await runTests('pb-1', 'x = 1\ny = 1 / 0\n');
  assert.match(r2.error, /Línea 2/);
  assert.match(r2.error, /ZeroDivisionError/);
});

// La barrera de Windows (AppContainer) se prueba SOLA, sin la jaula de Python encima: así se ve que
// la red y los archivos de fuera los niega el sistema, no el vigilante.
function pythonReal() {
  try { return require('node:child_process').execFileSync('py', ['-3', '-c', 'import sys; print(sys.executable)'], { encoding: 'utf8' }).trim(); } catch { return null; }
}
function enContenedorSinJaula(codigo) {
  const py = pythonReal();
  const dir = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), 'forja-prueba-')));
  fs.writeFileSync(path.join(dir, 'p.py'), codigo, 'utf8');
  try {
    return require('node:child_process').spawnSync(py, ['-I', path.join(__dirname, '../src/ejecutores/lanzador_contenedor.py'), dir, '512', '14', '--', py, '-E', '-s', 'p.py'],
      { encoding: 'utf8', input: '', timeout: 30000 });
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

test('contenedor: Windows niega la red, localhost, leer el proyecto y escribir fuera', { skip: process.platform !== 'win32' || !pythonReal() }, () => {
  const proyecto = path.join(__dirname, '..', 'package.json');
  const fuera = path.join(os.homedir(), `forja-escape-${process.pid}.txt`);
  const r = enContenedorSinJaula(`
import socket
def intenta(nombre, f):
    try:
        f(); print(nombre, "ABIERTO")
    except Exception:
        print(nombre, "bloqueado")
intenta("internet", lambda: socket.create_connection(("1.1.1.1", 80), timeout=3))
intenta("localhost", lambda: socket.create_connection(("127.0.0.1", 3000), timeout=3))
intenta("leer", lambda: open(${JSON.stringify(proyecto)}).read())
intenta("escribir", lambda: open(${JSON.stringify(fuera)}, "w").write("x"))
intenta("propia", lambda: open("dentro.txt", "w").write("x"))
`);
  assert.equal(r.status, 0, r.stderr);
  for (const que of ['internet', 'localhost', 'leer', 'escribir']) assert.match(r.stdout, new RegExp(`${que} bloqueado`), r.stdout);
  assert.match(r.stdout, /propia ABIERTO/, 'en su carpeta sí puede escribir');
  assert.equal(fs.existsSync(fuera), false);
});

test('contenedor: no puede lanzar otros programas', { skip: process.platform !== 'win32' || !pythonReal() }, () => {
  const r = enContenedorSinJaula('import subprocess\ntry:\n    subprocess.run(["cmd", "/c", "echo hola"])\n    print("LANZA")\nexcept OSError:\n    print("no lanza")\n');
  assert.match(r.stdout, /no lanza/);
});

test('contenedor: si no se puede preparar, no ejecuta nada (falla cerrado)', { skip: process.platform !== 'win32' || !pythonReal() }, () => {
  const py = pythonReal();
  const r = require('node:child_process').spawnSync(py, ['-I', path.join(__dirname, '../src/ejecutores/lanzador_contenedor.py'), 'Z:/no/existe', '512', '14', '--', py, '-c', 'print("EJECUTADO")'], { encoding: 'utf8' });
  assert.equal(r.status, 97);
  assert.doesNotMatch(r.stdout, /EJECUTADO/);
  assert.match(r.stderr, /@@FORJA_JAULA@@/);
});

test('cupos: limita por usuario y en total, y soltar libera', () => {
  const c = crearCupos(3, 2);
  assert.equal(c.tomar('a'), true);
  assert.equal(c.tomar('a'), true);
  assert.equal(c.tomar('a'), false);
  assert.equal(c.tomar('b'), true);
  assert.equal(c.tomar('c'), false);
  c.soltar('a');
  assert.equal(c.tomar('c'), true);
});

test('limitador: corta al llegar al máximo', () => {
  const puede = limitador(2, 60_000);
  assert.deepEqual([puede(), puede(), puede()], [true, true, false]);
});

const parte = (id) => TRACKS.find((t) => t.id === id)?.part || 1;
const dbConTodoP1 = () => {
  const db = { attempts: {} };
  for (const c of CHALLENGES) if (parte(c.track) === 1) db.attempts[c.id] = { best: 10, count: 1 };
  return db;
};

test('progreso: abrir la Parte 2 queda guardado aunque se añadan retos a la Parte 1', () => {
  const db = dbConTodoP1();
  assert.equal(progreso.part2State(db).unlocked, true);
  assert.equal(db.part2Abierta, true);
  const luego = { attempts: { ...db.attempts }, part2Abierta: true };
  delete luego.attempts[CHALLENGES.find((c) => parte(c.track) === 1).id]; // como si fuera un reto nuevo
  assert.equal(progreso.part2State(luego).unlocked, true);
  assert.equal(progreso.part2State({ attempts: {} }).unlocked, false);
});

test('progreso: un reto ya intentado sigue abierto aunque se inserte otro antes', () => {
  const lista = CHALLENGES.filter((c) => c.track === CHALLENGES[0].track);
  const db = { attempts: { [lista[2].id]: { best: 3, count: 1 } } };
  assert.equal(progreso.statusOf(db, lista[2]), 'open');
  assert.equal(progreso.statusOf({ attempts: {} }, lista[2]), 'locked');
});

test('guía: cada reto trae su "Cómo se hace" con pasos, trucos y trampas', () => {
  const { guiaDe } = require('../src/servidor/guia_reto');
  for (const c of CHALLENGES) {
    const g = guiaDe(c);
    assert.ok(g.pasos.length >= 3 && g.pasos.every((p) => p.t && p.d), `${c.id}: faltan pasos`);
    assert.ok(g.trucos.length > 0, `${c.id}: faltan trucos`);
    if (c.materia === 'ingles' && !c.dictado) assert.ok(g.ejemplo?.q && g.ejemplo?.a, `${c.id}: falta el ejemplo resuelto`);
    if (c.materia !== 'ingles') {
      assert.ok(g.dibujo?.titulo && g.dibujo.arte.trim() && !g.dibujo.arte.startsWith('\n'), `${c.id}: falta el dibujo`);
      assert.ok(g.modelo?.titulo && g.modelo.codigo.trim(), `${c.id}: falta el modelo`);
    }
  }
  // Los pasos de un reto de código salen de lo que comprueba, en su orden.
  const py = CHALLENGES.find((c) => c.track === 'python');
  assert.deepEqual(guiaDe(py).pasos.slice(1, -1).map((p) => p.d), py.checks.map((k) => k[2]));
});

test('inglés: las frases para oír no se ven antes del primer intento, salvo en dictados', () => {
  const normal = CHALLENGES.find((c) => c.id === 'ing-base-1');
  assert.deepEqual(progreso.challengeView({ attempts: {} }, normal).voz, []);
  assert.equal(progreso.challengeView({ attempts: {} }, normal).vozBloqueada, true);
  const tras = progreso.challengeView({ attempts: { [normal.id]: { unlocked: true, count: 1 } } }, normal);
  assert.equal(tras.voz[0].texto, 'I am a student.');
  assert.equal(tras.vozBloqueada, false);
  const dictado = CHALLENGES.find((c) => c.id === 'ing-sonido-7');
  const v = progreso.challengeView({ attempts: {} }, dictado);
  assert.equal(v.dictado, true);
  assert.equal(v.voz.length, 10);
  assert.ok(!v.starter.includes(v.voz[0].texto), 'el editor no enseña la frase del dictado');
});

test('inglés: un dictado se aprueba escribiendo lo que se oye, con o sin contracciones', () => {
  const { runEnglish } = require('../src/ejecutores/runner_ingles');
  const T = require('../src/contenido/retos/challenges_ingles').tests;
  for (const id of ['ing-sonido-7', 'ing-sonido-8', 'ing-sonido-9']) {
    const c = CHALLENGES.find((x) => x.id === id);
    const tal = c.voz.map((v) => `${v.n}) Frase ${v.n}  => ${v.texto}`).join('\n');
    assert.ok(runEnglish(tal, T[id]).tests.every((t) => t.ok), `${id}: lo que se oye debe aprobar`);
    assert.ok(runEnglish(c.solution, T[id]).tests.every((t) => t.ok), `${id}: la solución debe aprobar`);
  }
  const r = runEnglish('3) Frase 3  => we are not ready', T['ing-sonido-7']).tests;
  assert.equal(r[2].ok, false);
});

test('aprende: cada reto de Python paso a paso explica la idea con un ejemplo parecido que no es su solución', () => {
  const { guiaDe } = require('../src/servidor/guia_reto');
  const pybase = CHALLENGES.filter((c) => c.track === 'pybase');
  assert.equal(pybase.length, 24); // 20 retos y el proyecto meta de cada módulo
  assert.deepEqual([1, 2, 3, 4].map((n) => pybase.filter((c) => c.level === n).at(-1).id), ['pb-m1', 'pb-m2', 'pb-m3', 'pb-m4']);
  for (const c of pybase) {
    const a = guiaDe(c).aprende;
    assert.ok(a?.idea?.trim(), `${c.id}: falta la idea`);
    assert.ok(a.ejemplo.titulo && a.ejemplo.codigo.trim() && a.ejemplo.pasos.length >= 2, `${c.id}: falta el ejemplo parecido`);
    const funcionReto = c.starter.match(/def\s+(\w+)/)[1];
    assert.ok(!new RegExp(`def\\s+${funcionReto}\\b`).test(a.ejemplo.codigo), `${c.id}: el ejemplo resuelve el propio reto`);
  }
  // La ruta de Frontend y Node también enseña con un ejemplo parecido, sin dar la función o el componente del reto.
  const front = CHALLENGES.filter((c) => c.track === 'front');
  assert.ok(front.length >= 12, 'faltan retos de Frontend y Node');
  for (const c of front) {
    const a = guiaDe(c).aprende;
    assert.ok(a?.idea && a.ejemplo.codigo && a.ejemplo.pasos.length >= 2, `${c.id}: falta "Aprende cómo"`);
    const m = c.solution.match(/function\s+([A-Za-z]\w*)|const\s+([A-Za-z]\w*)\s*=\s*(?:async\s*)?\(/);
    const pieza = m?.[1] || m?.[2]; // la función o el componente que pide el reto
    if (pieza) assert.ok(!new RegExp(`(?:function|const)\\s+${pieza}\\b`).test(a.ejemplo.codigo), `${c.id}: el ejemplo resuelve el propio reto`);
  }
  // Un reto sin explicación propia sigue teniendo su guía, sin bloque "Aprende".
  assert.equal(guiaDe(CHALLENGES.find((c) => c.track === 'docker')).aprende, null);
});

test('guía: un reto puede traer su propio dibujo, modelo y consejos', () => {
  const { guiaDe } = require('../src/servidor/guia_reto');
  const base = CHALLENGES.find((c) => c.track === 'python');
  const propio = { ...base, guia: { dibujo: { titulo: 'D', arte: '\nA → B' }, modelo: { titulo: 'M', codigo: 'x = 1' }, tips: ['Consejo propio'] } };
  const g = guiaDe(propio), general = guiaDe(base);
  assert.deepEqual(g.dibujo, { titulo: 'D', arte: 'A → B' });
  assert.deepEqual(g.modelo, { titulo: 'M', codigo: 'x = 1' });
  assert.deepEqual(g.trucos, ['Consejo propio', ...general.trucos]);
  // Sin guía propia, el dibujo es el de su ruta.
  assert.equal(general.dibujo.titulo, require('../src/servidor/guia_dibujos').POR_RUTA.python.dibujo.titulo);
});

test('guía de cada reto: trae lo que se aprende y lo esencial de su lección, y no la solución', () => {
  for (const c of CHALLENGES) {
    const v = progreso.challengeView({ attempts: {} }, c);
    assert.ok(v.learn.length > 0, `${c.id}: falta "con esto aprendes"`);
    assert.ok(v.lesson?.clave?.length > 0 && v.lesson.min > 0, `${c.id}: su lección no trae lo esencial`);
    assert.equal(v.solution, null, `${c.id}: la solución no debe verse antes del primer intento`);
  }
});

test('bk-1: las cinco familias valen con cualquier comilla y en cualquier orden', () => {
  const [regex] = CHALLENGES.find((c) => c.id === 'bk-1').checks[1];
  const familias = ['error_servidor', 'error_cliente', 'redireccion', 'exitosa', 'informativa'];
  assert.ok(regex.test(familias.map((f) => `return '${f}'`).join('\n')));
  assert.ok(!regex.test(familias.slice(1).map((f) => `return "${f}"`).join('\n')), 'falta una familia');
});

test("inglés: 'd antes de un participio es 'had'; antes de un verbo en forma base es 'would'", () => {
  const { normEn } = require('../src/ejecutores/runner_ingles');
  for (const [corta, larga] of [
    ["If I'd known about the bug I would have fixed it", 'If I had known about the bug I would have fixed it'],
    ["I'd finished", 'I had finished'], ["She'd gone home", 'She had gone home'], ["I'd never seen it", 'I had never seen it'],
    ["You'd better rest", 'You had better rest'], ["I'd like a coffee", 'I would like a coffee'],
    ["I'd need a ticket", 'I would need a ticket'], ["I'd never go", 'I would never go'], ["I'd come tomorrow", 'I would come tomorrow'],
  ]) assert.equal(normEn(corta), normEn(larga), corta);
});

test('Cajos adapts to checks and grading without disclosing drafts', () => {
  const { plan, link } = require('../public/tutor');
  const c = {title:'A & B', brief:'¿Cuál? #1', code:'SECRET', solution:'ANSWER'};
  const step = plan(['Sumar'], null, 7);
  assert.match(step, /Sumar/);
  assert.match(plan([], {runError:true,score:0}, 7), /ejecutar/);
  assert.match(plan([], {score:3,tests:[{ok:false}]}, 7), /prueba/);
  assert.match(plan([], {score:9}, 7), /variante/);
  for (const mode of ['pista','ejemplo','práctica']) {
    const url = new URL(link(c, step, mode));
    assert.equal(url.origin, 'http://127.0.0.1:7860');
    const text = new URLSearchParams(url.hash.slice(1)).get('forja');
    assert.ok(text.startsWith('/forja ' + mode + '\n'));
    assert.ok(text.includes(c.brief) && text.includes(step));
    assert.doesNotMatch(text, /SECRET|ANSWER/);
  }
});
