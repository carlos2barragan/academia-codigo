// Ejecuta el código del estudiante contra pruebas reales (Python, SQL, Java, C#, Git, terminal e inglés).
// Python, SQL, Java y C# corren dentro de un AppContainer de Windows (lanzador_contenedor.py): es el sistema
// operativo quien les niega la red y los archivos de fuera de la carpeta del ejercicio, y un Job Object
// limita memoria y procesos. Por encima, una segunda capa: jaula_python.py y la política de Java.
require('../servidor/config'); // carga .env antes de leer JDK_HOME
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const TESTS = require('../contenido/pruebas/tests');
const { runEnglish } = require('./runner_ingles');
const { run, envSeguro, tidy, sinRuta } = require('./runner_util');
const { runCSharp } = require('./runner_csharp');
const { errorPython, PY_EJEMPLOS, leerEjecucion, SQL_SETUP } = require('./comun');

const JDK = process.env.JDK_HOME || path.join(os.homedir(), 'tools', 'jdk-21');
const JAULA_PY = fs.readFileSync(path.join(__dirname, 'jaula_python.py'), 'utf8');

const hasTests = (id) => Boolean(TESTS[id]);
// Marca aleatoria en cada ejecución: el código del estudiante no puede imprimir resultados falsos.
const nuevaMarca = () => `@@${crypto.randomBytes(12).toString('hex')}@@`;

// Los resultados van en la ÚNICA línea con la marca. Si aparece dos veces, alguien la copió: no vale nada.
function leerResultados(stdout, marca) {
  const i = stdout.indexOf(marca);
  if (i === -1 || stdout.lastIndexOf(marca) !== i) return null;
  try { return JSON.parse(stdout.slice(i + marca.length).split(/\r?\n/)[0]).map(([name, ok]) => ({ name: String(name), ok: ok === true })); } catch { return null; }
}

// ── Python ────────────────────────────────────────────────
// Se busca una sola vez el python.exe real (sin el lanzador py), para que la jaula se aplique a él.
let pythonPromesa = null;
const pythonExe = () => (pythonPromesa ??= (async () => {
  for (const [cmd, pre] of [['py', ['-3']], ['python', []], ['python3', []]]) {
    const r = await run(cmd, [...pre, '-c', 'import sys; print(sys.executable if sys.version_info >= (3, 8) else "")'], { env: envSeguro() });
    const exe = r.stdout.trim();
    if (!r.err && exe) return exe;
  }
  return null;
})());

const LANZADOR = path.join(__dirname, 'lanzador_contenedor.py');
const FALLO_JAULA = 97, TIEMPO_AGOTADO = 124; // códigos de salida del lanzador
const SIN_JAULA = 'No se pudo preparar el aislamiento de Windows para ejecutar tu código, así que no se ejecutó. '
  + 'Cierra Forja, ejecuta "npm run preparar-jaula" en la carpeta de Forja y vuelve a abrirla.';

// Ejecuta un programa del estudiante dentro del AppContainer. El lanzador corre con el Python de confianza
// (-I: sin rutas ni variables del usuario) y corta por tiempo un poco antes que run().
async function enContenedor(programa, args, { dir, megas, input = '', env, estricto = false }) {
  const py = await pythonExe();
  if (!py) return { unavailable: 'No encuentro Python 3, que Forja necesita para aislar los ejercicios. Instálalo y reinicia el servidor.' };
  const r = await run(py, ['-I', LANZADOR, dir, String(megas), '14', ...(estricto ? ['--estricto'] : []), '--', programa, ...args], { cwd: dir, input, env });
  if (r.err?.code === FALLO_JAULA || r.stderr.includes('@@FORJA_JAULA@@')) return { unavailable: SIN_JAULA };
  if (r.err?.code === TIEMPO_AGOTADO) r.timedOut = true;
  // Un error de Windows al arrancar (0xC0000…) sin ninguna salida: el contenedor no pudo leer la instalación
  // de Python o del JDK. Falta el permiso de solo lectura que da preparar-jaula.
  const cod = r.err?.code;
  if (typeof cod === 'number' && (cod >>> 0) >= 0xC0000000 && !r.stdout.trim() && !r.stderr.trim()) return { unavailable: SIN_JAULA };
  return { r };
}

// solucion.py solo arranca la jaula; ella ejecuta alumno.py (el código del estudiante) y luego pruebas.py.
const PY_ARRANQUE = 'from _forja_jaula import ejecutar\nejecutar()\n';

async function correrPython(dir, alumno, pruebas, flags = []) {
  // La jaula usa funciones de Windows. Sin jaula no se ejecuta nada: mejor decirlo claro.
  if (process.platform !== 'win32') return { unavailable: 'Los retos de Python y SQL solo se pueden ejecutar en Windows por ahora.' };
  const py = await pythonExe();
  if (!py) return { unavailable: 'No encuentro Python 3. Instálalo y reinicia el servidor.' };
  fs.writeFileSync(path.join(dir, '_forja_jaula.py'), JAULA_PY, 'utf8');
  fs.writeFileSync(path.join(dir, 'solucion.py'), PY_ARRANQUE, 'utf8');
  fs.writeFileSync(path.join(dir, 'alumno.py'), alumno, 'utf8');
  fs.writeFileSync(path.join(dir, 'pruebas.py'), pruebas, 'utf8');
  const marca = nuevaMarca();
  const x = await enContenedor(py, ['-E', '-s', '-X', 'utf8', ...flags, 'solucion.py'],
    { dir, megas: 512, input: marca + '\n', env: envSeguro({ PYTHONIOENCODING: 'utf-8', TEMP: dir, TMP: dir }) });
  if (x.unavailable) return x;
  return { r: x.r, tests: leerResultados(x.r.stdout, marca) };
}

async function runPython(code, test, dir) {
  const x = await correrPython(dir, code, test);
  if (x.unavailable) return x;
  if (x.r.timedOut || x.r.demasiado || !x.tests) return { error: errorPython(x.r, dir) };
  return { tests: x.tests };
}

// ── Ejecutar (experimentar sin corregir) ───────────────────
async function ejecutar(code, ejemplos = []) {
  const dir = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), 'forja-')));
  try {
    // -u: sin búfer, para que lo impreso no se pierda al terminar el proceso.
    const x = await correrPython(dir, code, ejemplos.length ? PY_EJEMPLOS(ejemplos) : '', ['-u']);
    if (x.unavailable) return { error: x.unavailable };
    const r = leerEjecucion(x.r.stdout, ejemplos);
    if (x.r.timedOut || x.r.demasiado || !x.tests) return { ...r, error: errorPython(x.r, dir) };
    // Lo escrito en la salida de errores (avisos, print(file=sys.stderr)) también se enseña.
    const avisos = sinRuta(x.r.stderr, dir).trim();
    return { ...r, salida: [r.salida, avisos].filter(Boolean).join('\n').slice(0, 4000) };
  } catch (e) {
    return { error: 'No se pudo ejecutar: ' + e.message };
  } finally {
    fs.rm(dir, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 }, () => {});
  }
}

// ── SQL (con SQLite desde Python) ─────────────────────────
async function runSql(code, test, dir) {
  fs.writeFileSync(path.join(dir, 'consulta.sql'), code, 'utf8');
  const x = await correrPython(dir, '', `${SQL_SETUP}\n${test}\n`);
  if (x.unavailable) return x;
  if (x.r.timedOut) return { error: 'Tu consulta tardó demasiado.' };
  const e = x.r.stdout.match(/@@SQLERR@@(.*)/);
  if (e) return { error: 'Error de SQL: ' + e[1].trim() };
  if (!x.tests) return { error: errorPython(x.r, dir) };
  return { tests: x.tests };
}

// ── Java ──────────────────────────────────────────────────
// La marca llega por la entrada estándar y se guarda en un campo privado: el SecurityManager
// impide leerlo por reflexión. ForjaGuardia prohíbe System.exit; la política, todo lo demás.
const JAVA_TEST = (body) => `
import java.util.*;
import java.util.concurrent.*;
public class Test {
    private static String marca;
    private static final List<String> R = new ArrayList<>();
    static void check(String n, Callable<Boolean> f) {
        boolean ok = false; String m = n;
        try { ok = Boolean.TRUE.equals(f.call()); } catch (Throwable t) { m = n + " (" + t.getClass().getSimpleName() + ")"; }
        synchronized (R) { R.add("[" + q(m) + "," + ok + "]"); }
    }
    private static String q(String s) {
        StringBuilder b = new StringBuilder("\\"");
        for (char c : s.toCharArray()) { if (c == '"' || c == '\\\\') b.append('\\\\'); if (c >= ' ') b.append(c); }
        return b.append('"').toString();
    }
    static boolean lanza(Runnable r) {
        try { r.run(); } catch (IllegalArgumentException e) { return true; } catch (Throwable t) { return false; }
        return false;
    }
    public static void main(String[] args) throws Exception {
        marca = new java.io.BufferedReader(new java.io.InputStreamReader(System.in)).readLine();
${body}
        synchronized (R) { System.out.println(); System.out.println(marca + "[" + String.join(",", R) + "]"); System.out.flush(); }
    }
}
`;
const JAVA_GUARDIA = `public class ForjaGuardia extends SecurityManager {
    @Override public void checkExit(int status) { throw new SecurityException("En los ejercicios no se puede usar System.exit"); }
}
`;
const JAVA_POLITICA = (dir) => `grant {
  permission java.lang.RuntimePermission "modifyThread";
  permission java.lang.RuntimePermission "modifyThreadGroup";
  permission java.util.PropertyPermission "*", "read";
  permission java.io.FilePermission "${dir.replace(/\\/g, '/')}/-", "read,write,delete";
};
`;

async function runJava(code, test, dir) {
  const javac = path.join(JDK, 'bin', process.platform === 'win32' ? 'javac.exe' : 'javac');
  const java = path.join(JDK, 'bin', process.platform === 'win32' ? 'java.exe' : 'java');
  if (!fs.existsSync(javac)) return { unavailable: `No encuentro el JDK en ${JDK}. Define JDK_HOME o instala un JDK.` };
  // Un archivo solo admite una clase pública: las del estudiante pasan a ser de paquete.
  const src = code.replace(/^\s*public\s+(?=(?:final\s+|abstract\s+|sealed\s+|non-sealed\s+|strictfp\s+)*(?:class|interface|record|enum)\b)/gm, '');
  fs.writeFileSync(path.join(dir, 'Solucion.java'), src, 'utf8');
  fs.writeFileSync(path.join(dir, 'Test.java'), JAVA_TEST(test), 'utf8');
  fs.writeFileSync(path.join(dir, 'ForjaGuardia.java'), JAVA_GUARDIA, 'utf8');
  fs.writeFileSync(path.join(dir, 'forja.policy'), JAVA_POLITICA(dir), 'utf8');
  const out = path.join(dir, 'out');
  const envJava = envSeguro({ TEMP: dir, TMP: dir });
  // Compilar también va encerrado: un procesador de anotaciones ejecuta código al compilar (y -proc:none los apaga).
  const xc = await enContenedor(javac, ['-J-XX:-UsePerfData', '-encoding', 'UTF-8', '-Xlint:none', '-nowarn', '-proc:none', '-d', out, 'Solucion.java', 'Test.java', 'ForjaGuardia.java'],
    { dir, megas: 1024, env: envJava });
  if (xc.unavailable) return xc;
  const c = xc.r;
  if (c.timedOut) return { error: 'Java tardó demasiado en compilar. Vuelve a probar: la primera vez puede ir lento.' };
  if (c.err) return { error: 'No compila:\n' + tidy(sinRuta(c.stderr.replace(/^Note: .*$/gm, ''), dir)) };
  const marca = nuevaMarca();
  const xr = await enContenedor(java, ['-Xmx256m', '-XX:-UsePerfData', '-Djava.security.manager=ForjaGuardia', '-Djava.security.policy==forja.policy', '-Dfile.encoding=UTF-8', '-cp', out, 'Test'],
    { dir, megas: 1024, input: marca + '\n', env: envJava });
  if (xr.unavailable) return xr;
  const r = xr.r;
  if (/Security Manager is not supported|SecurityManager.*not allowed/i.test(r.stderr)) {
    return { unavailable: 'Tu JDK es demasiado nuevo para ejecutar Java de forma segura en Forja. Usa un JDK del 17 al 23 (por ejemplo el 21) y defínelo en JDK_HOME.' };
  }
  if (r.timedOut) return { error: 'Tu código tardó más de 15 segundos. ¿Bucle infinito o hilos que no terminan (falta shutdown)?' };
  if (r.demasiado) return { error: 'Tu código escribe demasiado en pantalla (más de 2 MB).' };
  const tests = leerResultados(r.stdout, marca);
  if (!tests) {
    const err = r.stderr.replace(/^WARNING: .*Security Manager.*$/gm, '');
    return { error: /OutOfMemoryError/.test(err) ? 'Tu código usó demasiada memoria (el límite es 256 MB).' : tidy(sinRuta(err, dir)) || 'Tu código no produjo resultados.' };
  }
  return { tests };
}

// ── Git ───────────────────────────────────────────────────
// Se ejecuta en otro proceso: así las órdenes de git (que son síncronas) no bloquean el servidor.
async function runGitAparte(id, code, dir) {
  const r = await run(process.execPath, [path.join(__dirname, 'runner_git.js'), id, dir], { input: code, timeout: 90_000, env: envSeguro() });
  if (r.timedOut) return { error: 'Las órdenes tardaron demasiado.' };
  try { return JSON.parse(r.stdout.trim().split(/\r?\n/).pop()); } catch { return { error: 'No se pudieron ejecutar las órdenes de git.' }; }
}

// ── Terminal ──────────────────────────────────────────────
// Un simulador propio (sin programas ni disco reales), en otro proceso para poder cortarlo por tiempo.
async function runTerminalAparte(id, code) {
  const r = await run(process.execPath, ['--max-old-space-size=256', path.join(__dirname, 'terminal_simulada.js'), id], { input: code, timeout: 10_000, env: envSeguro() });
  if (r.timedOut) return { error: 'Tus órdenes tardaron demasiado. Prueba con un patrón de búsqueda más sencillo.' };
  try { return JSON.parse(r.stdout); } catch { return { error: 'No se pudieron ejecutar las órdenes.' }; }
}

const runTests = async (id, code) => (TESTS[id] ? correrPruebas(TESTS[id], code, id) : null);

// `t` es { lang, code }: las pruebas de un reto o las de un ejercicio de entrevista.
async function correrPruebas(t, code, id = '') {
  if (t.lang === 'english') return runEnglish(code, t);
  if (t.lang === 'terminal') return runTerminalAparte(id, code);
  const dir = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), 'forja-')));
  try {
    if (t.lang === 'java') return await runJava(code, t.code, dir);
    if (t.lang === 'csharp') return await runCSharp(code, t, dir, { enContenedor, nuevaMarca, leerResultados });
    if (t.lang === 'sql') return await runSql(code, t.code, dir);
    if (t.lang === 'git') return await runGitAparte(id, code, dir);
    return await runPython(code, t.code, dir);
  } catch (e) {
    return { error: 'No se pudo ejecutar: ' + e.message };
  } finally {
    fs.rm(dir, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 }, () => {});
  }
}

// Borra las carpetas de ejercicios que quedaron de un cierre brusco (de más de un día, para no tocar las de ahora).
function limpiarTemporales() {
  const tmp = os.tmpdir();
  for (const nombre of fs.readdirSync(tmp).filter((n) => n.startsWith('forja-'))) {
    const dir = path.join(tmp, nombre);
    try {
      if (Date.now() - fs.statSync(dir).mtimeMs > 86_400_000) fs.rmSync(dir, { recursive: true, force: true });
    } catch { /* en uso o sin permiso: ya se borrará otro día */ }
  }
}

module.exports = { runTests, correrPruebas, hasTests, ejecutar, limpiarTemporales };
