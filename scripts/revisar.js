// Revisión automática del proyecto. La usan el pre-commit (.githooks/pre-commit) y los agentes revisores.
//   node scripts/revisar.js            revisión rápida (unos segundos)
//   node scripts/revisar.js --staged   igual, pero los secretos y archivos prohibidos se miran en lo que vas a commitear
//   node scripts/revisar.js --todo     además ejecuta las pruebas reales de cada reto (alrededor de un minuto)
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const STAGED = process.argv.includes('--staged');
const TODO = process.argv.includes('--todo');
const errores = [];
const avisos = [];
const paso = (nombre) => process.stdout.write(`· ${nombre}\n`);
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 20_000_000 });

// ── 1. Sintaxis de todo el JavaScript ─────────────────────
paso('Sintaxis de JavaScript');
const archivosJs = (dir) => fs.readdirSync(path.join(ROOT, dir)).filter((f) => f.endsWith('.js')).map((f) => path.join(dir, f));
for (const rel of [...archivosJs('.'), ...archivosJs('public'), ...archivosJs('scripts')]) {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  try { new vm.Script(`(function (exports, require, module, __filename, __dirname) {\n${src}\n})`, { filename: rel }); } catch (e) { errores.push(`${rel}: error de sintaxis: ${e.message}`); }
}

// ── 2. Retos, lecciones y enlaces entre ellos ─────────────
paso('Retos, lecciones y enlaces');
let TRACKS = [], CHALLENGES = [], LESSONS = { lecciones: [] }, TESTS = {};
try {
  ({ TRACKS, CHALLENGES } = require(path.join(ROOT, 'challenges')));
  LESSONS = require(path.join(ROOT, 'lessons'));
  TESTS = require(path.join(ROOT, 'tests'));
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
// Misma fórmula que gradeLocal en server.js: nota = 1 + 9 * (peso cumplido / peso total).
paso('Rúbricas de los retos');
const notaRubrica = (c, code) => {
  const total = c.checks.reduce((s, k) => s + (k[3] || 1), 0);
  const hecho = c.checks.filter((k) => k[0].test(code)).reduce((s, k) => s + (k[3] || 1), 0);
  return Math.round(1 + (9 * hecho) / total);
};
for (const c of CHALLENGES) {
  if (!c.checks?.length) continue;
  const sol = notaRubrica(c, c.solution);
  if (sol < 7) errores.push(`${c.id}: la solución de referencia solo saca ${sol} en la rúbrica`);
  if (!TESTS[c.id] && notaRubrica(c, c.starter) >= 7) errores.push(`${c.id}: el código inicial ya aprueba la rúbrica`);
}

// ── 4. Archivos que nunca deben subirse ───────────────────
paso(STAGED ? 'Archivos prohibidos en el commit' : 'Archivos prohibidos en el repositorio');
const PROHIBIDOS = [/^\.env$/, /^data\//, /\.tfstate(\.|$)/, /(^|\/)node_modules\//, /\.(pem|key|p12)$/];
let archivos = [];
try { archivos = (STAGED ? git('diff', '--cached', '--name-only', '--diff-filter=ACMR') : git('ls-files')).split('\n').filter(Boolean); } catch { avisos.push('No se pudo usar git: me salto las comprobaciones de archivos y secretos'); }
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
      const abs = path.join(ROOT, f);
      if (!fs.existsSync(abs) || fs.statSync(abs).size > 2_000_000 || /\.(png|ico|jpg|gif|woff2?)$/.test(f)) continue;
      buscarSecretos(fs.readFileSync(abs, 'utf8'), f);
    }
  }
} catch { /* sin git: ya avisado arriba */ }

// ── 6. (Opcional) Pruebas reales de cada reto ─────────────
async function pruebasReales() {
  const { runTests } = require(path.join(ROOT, 'runner'));
  const conPruebas = CHALLENGES.filter((c) => TESTS[c.id]);
  paso(`Pruebas reales de ${conPruebas.length} retos (paciencia)`);
  let sinEntorno = 0;
  for (const c of conPruebas) {
    const sol = await runTests(c.id, c.solution);
    if (sol?.unavailable) { sinEntorno++; continue; }
    if (sol?.error) { errores.push(`${c.id}: la solución da error: ${sol.error.split('\n')[0]}`); continue; }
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
