// Revisión automática del proyecto. La usan el pre-commit (.githooks/pre-commit) y los agentes revisores.
//   node scripts/revisar.js            revisión rápida (unos segundos)
//   node scripts/revisar.js --staged   igual, pero revisa exactamente lo que vas a commitear (el índice de Git, no el disco)
//   node scripts/revisar.js --todo     además ejecuta las pruebas reales de cada reto (alrededor de un minuto)
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

const REPO = path.join(__dirname, '..');
const STAGED = process.argv.includes('--staged');
const TODO = process.argv.includes('--todo');
const errores = [];
const avisos = [];
const paso = (nombre) => process.stdout.write(`· ${nombre}\n`);
const git = (...args) => execFileSync('git', args, { cwd: REPO, encoding: 'utf8', maxBuffer: 20_000_000 });

// Con --staged se revisa una copia del índice: así un archivo sin añadir o una versión a medias no pasan
// por buenos solo porque en el disco estén bien.
function copiaDelIndice() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'forja-indice-'));
  process.on('exit', () => fs.rmSync(dir, { recursive: true, force: true }));
  git('checkout-index', '--all', `--prefix=${dir.replaceAll('\\', '/')}/`);
  return dir;
}
const ROOT = STAGED ? copiaDelIndice() : REPO;

// ── 1. Sintaxis de todo el JavaScript ─────────────────────
paso('Sintaxis de JavaScript');
const archivosJs = (dir) => (fs.existsSync(path.join(ROOT, dir)) ? fs.readdirSync(path.join(ROOT, dir), { recursive: true }) : []).filter((f) => f.endsWith('.js')).map((f) => path.join(dir, f));
const ignorado = (rel) => { try { git('check-ignore', '-q', rel); return true; } catch { return false; } };
for (const rel of [...archivosJs('src'), ...archivosJs('public'), ...archivosJs('scripts'), ...archivosJs('pruebas')]) {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  // Lo que el código carga (require o archivos junto a él) tiene que venir en el commit.
  const carpeta = path.dirname(rel);
  const usados = [...src.matchAll(/require\(\s*'(\.{1,2}\/[^']+)'\s*\)/g)].map((m) => ({ ruta: path.join(carpeta, m[1]), modulo: true }));
  for (const m of src.matchAll(/path\.join\(\s*__dirname\s*,\s*'([^']+\.\w+)'\s*\)/g)) usados.push({ ruta: path.join(carpeta, m[1]), modulo: false });
  for (const { ruta, modulo } of usados) {
    const existe = (base) => [ruta, `${ruta}.js`, path.join(ruta, 'index.js')].some((r) => fs.existsSync(path.join(base, r)));
    const nombre = ruta.replaceAll('\\', '/');
    if (!existe(ROOT) && !ignorado(nombre) && (modulo || existe(REPO))) {
      errores.push(`${rel} necesita ${nombre}${STAGED ? ', que no está en el commit: añádelo con git add' : ', que no existe'}`);
    }
  }
  try { new vm.Script(`(function (exports, require, module, __filename, __dirname) {\n${src}\n})`, { filename: rel }); } catch (e) { errores.push(`${rel}: error de sintaxis: ${e.message}`); }
}

// ── 2. Retos, lecciones y enlaces entre ellos ─────────────
paso('Retos, lecciones y enlaces');
let TRACKS = [], CHALLENGES = [], LESSONS = { lecciones: [] }, TESTS = {}, langOf = () => undefined, rubrica = {};
try {
  rubrica = require(path.join(ROOT, 'src/servidor/rubrica'));
  ({ TRACKS, CHALLENGES, LESSONS, langOf } = require(path.join(ROOT, 'src/servidor/catalogo')));
  TESTS = require(path.join(ROOT, 'src/contenido/pruebas/tests'));
} catch (e) { errores.push(`No se pudieron cargar los retos o las lecciones: ${e.message}`); }

const repetidos = (lista) => lista.filter((x, i) => lista.indexOf(x) !== i);
for (const id of new Set(repetidos(CHALLENGES.map((c) => c.id)))) errores.push(`Reto con id repetido: ${id}`);
for (const id of new Set(repetidos(LESSONS.lecciones.map((l) => l.id)))) errores.push(`Lección con id repetido: ${id}`);
const idsReto = new Set(CHALLENGES.map((c) => c.id));
const idsLeccion = new Set(LESSONS.lecciones.map((l) => l.id));
const idsRuta = new Set(TRACKS.map((t) => t.id));
for (const l of LESSONS.lecciones) for (const p of l.practica || []) if (!idsReto.has(p)) errores.push(`La lección ${l.id} practica el reto ${p}, que no existe`);
for (const c of CHALLENGES) {
  if (!idsRuta.has(c.track)) errores.push(`El reto ${c.id} es de la ruta ${c.track}, que no existe`);
  if (c.lesson && !idsLeccion.has(c.lesson)) errores.push(`El reto ${c.id} enlaza la lección ${c.lesson}, que no existe`);
  for (const campo of ['title', 'brief', 'starter', 'solution', 'checks']) if (!c[campo]) errores.push(`Al reto ${c.id} le falta "${campo}"`);
}
for (const id of Object.keys(TESTS)) if (!idsReto.has(id)) avisos.push(`Hay pruebas para ${id}, pero ese reto no existe`);

// ── 3. Rúbricas: la solución aprueba y el código inicial no ──
// La misma fórmula que el corrector (rubrica.js), sin contar comentarios.
// También en los retos con pruebas: si falta la herramienta (Python, JDK…), la rúbrica es lo único que queda.
paso('Rúbricas de los retos');
const { PASS, aplicarRubrica, notaDe } = rubrica;
const notaRubrica = (c, code) => notaDe(aplicarRubrica(c.checks, langOf(c), code).fraccion);
const MARCA_COMENTARIO = { python: '# ', bash: '# ', powershell: '# ', yaml: '# ', dockerfile: '# ', hcl: '# ', sql: '-- ', java: '// ', javascript: '// ', typescript: '// ', csharp: '// ', php: '// ' };
for (const c of CHALLENGES) {
  if (!c.checks?.length) continue;
  const sol = notaRubrica(c, c.solution);
  if (sol < PASS) errores.push(`${c.id}: la solución de referencia solo saca ${sol} en la rúbrica`);
  // La solución de referencia tiene que cumplir todo lo que la rúbrica pide (si no, el aviso sale aunque el código sea bueno).
  // Con `g` o `y`, una regex recuerda dónde se quedó y la siguiente corrección daría otro resultado.
  for (const [re, label] of c.checks) if (re.global || re.sticky) errores.push(`${c.id}: quita la opción g o y de "${label}"`);
  for (const k of aplicarRubrica(c.checks, langOf(c), c.solution).checks) if (!k.ok) errores.push(`${c.id}: la solución de referencia no cumple "${k.label}"`);
  const ini = notaRubrica(c, c.starter);
  if (ini >= PASS && TESTS[c.id]?.lang !== 'english') (TESTS[c.id] ? avisos : errores).push(`${c.id}: el código inicial ya saca ${ini} en la rúbrica${TESTS[c.id] ? ' (las pruebas lo frenan, pero la rúbrica es floja)' : ''}`);
  // Sin pruebas reales, la rúbrica es lo único: no se puede aprobar con la solución entera comentada.
  const marca = MARCA_COMENTARIO[langOf(c)];
  if (marca && !TESTS[c.id]) {
    const comentada = notaRubrica(c, c.solution.split('\n').map((l) => marca + l).join('\n'));
    if (comentada >= PASS) errores.push(`${c.id}: con la solución entera comentada se saca ${comentada}`);
  }
  // Un carácter de control dentro de una regex o un texto no se ve en el diff y rompe la comprobación.
  for (const k of c.checks) if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(k[0].source)) errores.push(`${c.id}: la comprobación "${k[1]}" tiene un carácter de control invisible`);
}
for (const [id, t] of Object.entries(TESTS)) if (t.lang !== 'english' && t.lang !== 'git' && t.lang !== 'terminal' && !t.code) errores.push(`Las pruebas de ${id} están vacías`);

// ── 4. Archivos que nunca deben subirse ───────────────────
paso(STAGED ? 'Archivos prohibidos en el commit' : 'Archivos prohibidos en el repositorio');
const PROHIBIDOS = [/(^|\/)\.env(\.(?!example$)[^/]+)?$/, /^data\//, /\.tfstate(\.|$)/, /(^|\/)node_modules\//, /\.(pem|key|p12)$/];
let archivos = [];
try { archivos = (STAGED ? git('diff', '--cached', '--name-only', '--diff-filter=ACMR') : git('ls-files', '--cached', '--others', '--exclude-standard')).split('\n').filter(Boolean); } catch { avisos.push('No se pudo usar git: me salto las comprobaciones de archivos y secretos'); }
for (const f of archivos) if (PROHIBIDOS.some((re) => re.test(f))) errores.push(`No subas ${f}: está prohibido (secretos, datos de usuarios o estado de Terraform)`);

// ── 5. Secretos ───────────────────────────────────────────
paso('Secretos (claves y contraseñas)');
const SECRETOS = [
  [/sk-ant-[A-Za-z0-9_-]{20,}/, 'clave de Anthropic'],
  [/sk-(proj-)?[A-Za-z0-9]{32,}/, 'clave de OpenAI'],
  [/AKIA[0-9A-Z]{16}/, 'clave de acceso de AWS'],
  [/gh[pousr]_[A-Za-z0-9]{36}/, 'token de GitHub'],
  [/xox[abprs]-[A-Za-z0-9-]{10,}/, 'token de Slack'],
  [/\b\d{8,10}:AA[A-Za-z0-9_-]{30,}/, 'token de bot de Telegram'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'clave privada'],
];
const buscarSecretos = (texto, donde) => {
  for (const [re, que] of SECRETOS) if (re.test(texto)) errores.push(`Posible ${que} en ${donde}. Si es real, quítala y cámbiala: borrar el commit no basta`);
};
try {
  if (STAGED) {
    // Solo las líneas añadidas en este commit.
    let actual = '';
    for (const linea of git('diff', '--cached', '-U0', '--no-color').split('\n')) {
      if (linea.startsWith('+++ ')) actual = linea.slice(6);
      else if (linea.startsWith('+') && !linea.startsWith('+++')) buscarSecretos(linea, actual);
    }
  } else {
    for (const f of archivos) {
      const abs = path.join(REPO, f);
      if (!fs.existsSync(abs) || fs.statSync(abs).size > 2_000_000 || /\.(png|ico|jpg|gif|woff2?)$/.test(f)) continue;
      buscarSecretos(fs.readFileSync(abs, 'utf8'), f);
    }
  }
} catch { /* sin git: ya avisado arriba */ }

// ── 6. (Opcional) Pruebas reales de cada reto ─────────────
async function pruebasReales() {
  const { runTests } = require(path.join(REPO, 'src/ejecutores/runner'));
  const conPruebas = CHALLENGES.filter((c) => TESTS[c.id]);
  paso(`Pruebas reales de ${conPruebas.length} retos (paciencia)`);
  let sinEntorno = 0;
  for (const c of conPruebas) {
    const sol = await runTests(c.id, c.solution);
    if (sol?.unavailable) { sinEntorno++; continue; }
    if (sol?.error) { errores.push(`${c.id}: la solución da error: ${sol.error.split('\n')[0]}`); continue; }
    if (!sol.tests?.length) { errores.push(`${c.id}: la solución no devuelve ninguna prueba`); continue; }
    const fallan = sol.tests.filter((t) => !t.ok).map((t) => t.name);
    if (fallan.length) errores.push(`${c.id}: la solución falla ${fallan.length} prueba(s): ${fallan.slice(0, 2).join(' / ')}`);
    const ini = await runTests(c.id, c.starter);
    if (ini?.tests && ini.tests.length && ini.tests.every((t) => t.ok)) errores.push(`${c.id}: el código inicial pasa todas las pruebas`);
  }
  if (sinEntorno) avisos.push(`${sinEntorno} retos no se pudieron ejecutar porque falta su herramienta (Python, JDK o Git)`);
}

(async () => {
  if (TODO) await pruebasReales();
  for (const a of avisos) console.log(`  Aviso: ${a}`);
  if (errores.length) {
    console.log(`\n✗ ${errores.length} problema(s):`);
    for (const e of errores) console.log(`  - ${e}`);
    if (STAGED) console.log('\nArréglalos y vuelve a hacer el commit. (Saltarse la revisión con --no-verify solo si sabes lo que haces.)');
    process.exit(1);
  }
  console.log(`\n✓ Todo bien: ${CHALLENGES.length} retos y ${LESSONS.lecciones.length} lecciones revisados${TODO ? ', con sus pruebas reales' : ''}.`);
})();
