// Ejecuta el código del estudiante contra pruebas reales (Python y Java).
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFile } = require('node:child_process');
const TESTS = require('./tests');
const { runGit } = require('./runner_git');
const { runEnglish } = require('./runner_ingles');

const TIMEOUT = 15000;
const JDK = process.env.JDK_HOME || path.join(os.homedir(), 'tools', 'jdk-21');

const PY_PRELUDE = `
import json as _json
_R = []
def check(nombre, fn):
    try:
        ok = bool(fn())
    except BaseException as e:
        ok = False
        nombre = f"{nombre} ({type(e).__name__}: {str(e)[:80]})"
    _R.append([nombre, ok])
`;
const PY_EPILOGUE = `\nprint("@@R@@" + _json.dumps(_R, ensure_ascii=False))\n`;

const JAVA_TEST = (body) => `
import java.util.*;
import java.util.concurrent.*;
public class Test {
    static void check(String n, Callable<Boolean> f) {
        boolean ok = false; String m = n;
        try { ok = f.call(); } catch (Throwable t) { m = n + " (" + t.getClass().getSimpleName() + ")"; }
        System.out.println("@@T|" + m.replace("|", "/") + "|" + ok);
    }
    static boolean lanza(Runnable r) {
        try { r.run(); } catch (IllegalArgumentException e) { return true; } catch (Throwable t) { return false; }
        return false;
    }
    public static void main(String[] args) throws Exception {
${body}
    }
}
`;

const run = (cmd, args, opts) => new Promise((resolve) => {
  execFile(cmd, args, { timeout: TIMEOUT, maxBuffer: 2_000_000, windowsHide: true, ...opts }, (err, stdout, stderr) => {
    resolve({ err, stdout: String(stdout || ''), stderr: String(stderr || ''), timedOut: !!err && err.killed });
  });
});

// El código del estudiante no debe ver las claves del servidor (ANTHROPIC_API_KEY y similares).
const SECRETO = /KEY|TOKEN|SECRET|PASSWORD|CLAVE/i;
const envSeguro = (extra = {}) => ({ ...Object.fromEntries(Object.entries(process.env).filter(([k]) => !SECRETO.test(k))), ...extra });

const tidy = (s) => s.trim().split(/\r?\n/).slice(0, 8).join('\n').slice(0, 700);
const hasTests = (id) => Boolean(TESTS[id]);

async function pythonCmd() {
  for (const c of [['py', ['-3.12']], ['py', ['-3']], ['python', []], ['python3', []]]) {
    const r = await run(c[0], [...c[1], '--version']);
    if (!r.err) return c;
  }
  return null;
}

async function runPython(code, test, dir) {
  const py = await pythonCmd();
  if (!py) return { unavailable: 'No encuentro Python. Instálalo y reinicia el servidor.' };
  const file = path.join(dir, 'solucion.py');
  fs.writeFileSync(file, `${PY_PRELUDE}\n${code}\n\n${test}\n${PY_EPILOGUE}`, 'utf8');
  const r = await run(py[0], [...py[1], '-X', 'utf8', file], { cwd: dir, env: envSeguro({ PYTHONIOENCODING: 'utf-8' }) });
  if (r.timedOut) return { error: 'Tu código tardó más de 15 segundos. ¿Hay un bucle infinito o una espera sin fin?' };
  const m = r.stdout.match(/@@R@@(.*)/);
  if (!m) return { error: tidy(r.stderr) || 'Tu código no terminó correctamente.' };
  return { tests: JSON.parse(m[1]).map(([name, ok]) => ({ name, ok })) };
}

const SQL_SETUP = `
import sqlite3
_db = sqlite3.connect(":memory:")
_db.executescript("""
CREATE TABLE deptos(id INTEGER PRIMARY KEY, nombre TEXT);
CREATE TABLE empleados(id INTEGER PRIMARY KEY, nombre TEXT, depto_id INTEGER, sueldo REAL, jefe_id INTEGER);
INSERT INTO deptos VALUES (1,'Ventas'),(2,'Ingeniería'),(3,'RRHH'),(4,'Legal');
INSERT INTO empleados VALUES (1,'Ana',2,5000,NULL),(2,'Luis',2,4000,1),(3,'Eva',1,3000,1),(4,'Pedro',1,3500,3),(5,'Sara',3,2800,1),(6,'Tomás',2,4500,1);
""")
_sql = open("consulta.sql", encoding="utf-8").read()
def _falla_sql(e):
    print("@@SQLERR@@" + str(e))
    raise SystemExit(0)
def consulta():
    try:
        cur = _db.cursor()
        cur.execute(_sql)
        return [tuple(round(v, 2) if isinstance(v, float) else v for v in f) for f in cur.fetchall()]
    except Exception as e:
        _falla_sql(e)
def script():
    try:
        _db.executescript(_sql)
    except Exception as e:
        _falla_sql(e)
`;

async function runSql(code, test, dir) {
  const py = await pythonCmd();
  if (!py) return { unavailable: 'No encuentro Python. Instálalo y reinicia el servidor.' };
  fs.writeFileSync(path.join(dir, 'consulta.sql'), code, 'utf8');
  const guarded = test;
  const file = path.join(dir, 'prueba.py');
  fs.writeFileSync(file, `${PY_PRELUDE}\n${SQL_SETUP}\n${guarded}\n${PY_EPILOGUE}`, 'utf8');
  const r = await run(py[0], [...py[1], '-X', 'utf8', file], { cwd: dir, env: envSeguro({ PYTHONIOENCODING: 'utf-8' }) });
  if (r.timedOut) return { error: 'Tu consulta tardó demasiado.' };
  const e = r.stdout.match(/@@SQLERR@@(.*)/);
  if (e) return { error: 'Error de SQL: ' + e[1].trim() };
  const m = r.stdout.match(/@@R@@(.*)/);
  if (!m) return { error: tidy(r.stderr) || 'La consulta no terminó correctamente.' };
  return { tests: JSON.parse(m[1]).map(([name, ok]) => ({ name, ok })) };
}

async function runJava(code, test, dir) {
  const javac = path.join(JDK, 'bin', process.platform === 'win32' ? 'javac.exe' : 'javac');
  const java = path.join(JDK, 'bin', process.platform === 'win32' ? 'java.exe' : 'java');
  if (!fs.existsSync(javac)) return { unavailable: `No encuentro el JDK en ${JDK}. Define JDK_HOME o instala un JDK.` };
  // Un archivo solo admite una clase pública: las del estudiante pasan a ser de paquete.
  const src = code.replace(/^\s*public\s+(?=(?:final\s+|abstract\s+)?(?:class|interface|record|enum)\b)/gm, '');
  fs.writeFileSync(path.join(dir, 'Solucion.java'), src, 'utf8');
  fs.writeFileSync(path.join(dir, 'Test.java'), JAVA_TEST(test), 'utf8');
  const out = path.join(dir, 'out');
  const c = await run(javac, ['-encoding', 'UTF-8', '-Xlint:none', '-d', out, 'Solucion.java', 'Test.java'], { cwd: dir, env: envSeguro() });
  if (c.err) return { error: 'No compila:\n' + tidy(c.stderr.replace(new RegExp(dir.replace(/[\\/]/g, '[\\\\/]'), 'g'), '')) };
  const r = await run(java, ['-Dfile.encoding=UTF-8', '-cp', out, 'Test'], { cwd: dir, env: envSeguro() });
  if (r.timedOut) return { error: 'Tu código tardó más de 15 segundos. ¿Bucle infinito o hilos que no terminan (falta shutdown)?' };
  const tests = r.stdout.split(/\r?\n/).filter((l) => l.startsWith('@@T|')).map((l) => {
    const p = l.split('|'); return { name: p.slice(1, -1).join('|'), ok: p[p.length - 1] === 'true' };
  });
  if (!tests.length) return { error: tidy(r.stderr) || 'Tu código no produjo resultados.' };
  return { tests };
}

async function runTests(id, code) {
  const t = TESTS[id];
  if (!t) return null;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'forja-'));
  try {
    if (t.lang === 'java') return await runJava(code, t.code, dir);
    if (t.lang === 'sql') return await runSql(code, t.code, dir);
    if (t.lang === 'git') return runGit(code, t, dir);
    if (t.lang === 'english') return runEnglish(code, t);
    return await runPython(code, t.code, dir);
  } catch (e) {
    return { error: 'No se pudo ejecutar: ' + e.message };
  } finally {
    fs.rm(dir, { recursive: true, force: true }, () => {});
  }
}

module.exports = { runTests, hasTests };
