// Ejecuta los ejercicios en el iPhone: Python y SQL en un hilo con Pyodide; el inglés y la terminal simulada van igual que
// en el ordenador. Java, C# y Git necesitan programas de verdad: aquí se corrigen con las reglas, y se dice.
const TESTS = require('../../src/contenido/pruebas/tests');
const { runEnglish } = require('../../src/ejecutores/runner_ingles');
const { runTerminal } = require('../../src/ejecutores/terminal_simulada');
const { errorPython, PY_EJEMPLOS, leerEjecucion, SQL_SETUP } = require('../../src/ejecutores/comun');
const { sinRuta } = require('../../src/ejecutores/runner_util');

const DIR = '/ejercicio';
const TIEMPO = 15_000, TIEMPO_CARGA = 90_000;
const SIN_PYTHON = 'No se pudo preparar Python en este iPhone. La primera vez hace falta internet para descargarlo: conéctate, espera un momento y vuelve a probar.';
const NOTA = {
  java: 'En el iPhone no se puede ejecutar Java: este reto se corrige leyendo tu código con reglas. En el ordenador, Forja sí lo compila y lo prueba.',
  csharp: 'En el iPhone no se puede ejecutar C#: este reto se corrige leyendo tu código con reglas. En el ordenador, Forja sí lo compila y lo prueba.',
  git: 'En el iPhone no se pueden ejecutar órdenes de Git: este reto se corrige leyendo tus órdenes con reglas. En el ordenador, Forja sí las ejecuta.',
};

const hasTests = (id) => Boolean(TESTS[id]);

// Un hilo listo para el siguiente ejercicio. Preparar Python tarda unos segundos: se deja otro cargando al acabar.
let espera = null;
function nuevoHilo() {
  const hilo = new Worker('/python/worker.js', { type: 'module' });
  const listo = new Promise((si, no) => {
    const t = setTimeout(() => no(new Error('tiempo')), TIEMPO_CARGA);
    hilo.onmessage = ({ data }) => { clearTimeout(t); if (data.tipo === 'listo') si(); else no(new Error(data.error)); };
    hilo.onerror = (e) => { clearTimeout(t); no(new Error(e.message || 'hilo')); };
  });
  listo.catch(() => {});
  return { hilo, listo };
}
const preparar = () => { espera ??= nuevoHilo(); return espera.listo; };

let turno = Promise.resolve(); // de uno en uno: cada Python ocupa bastante memoria
const correr = (tarea) => { const r = turno.then(() => correrYa(tarea)); turno = r.catch(() => {}); return r; };
async function correrYa(tarea) {
  preparar();
  const { hilo, listo } = espera;
  espera = null;
  try {
    try { await listo; } catch (e) { console.warn('Python no arrancó:', e.message); return { unavailable: SIN_PYTHON }; }
    return await new Promise((fin) => {
      const nada = { stdout: '', stderr: '', tests: null };
      const t = setTimeout(() => fin({ ...nada, timedOut: true }), TIEMPO);
      const acaba = (r) => { clearTimeout(t); fin(r); };
      hilo.onmessage = ({ data }) => { if (data.tipo === 'fin') acaba(data); else if (data.tipo === 'demasiado') acaba({ ...nada, demasiado: true }); };
      hilo.onerror = (e) => { e.preventDefault?.(); acaba({ ...nada, stderr: 'MemoryError' }); };
      hilo.postMessage(tarea);
    });
  } finally {
    hilo.terminate();
    setTimeout(preparar, 300);
  }
}

async function correrPruebas(t, code) {
  if (t.lang === 'english') return runEnglish(code, t);
  if (t.lang === 'terminal') return runTerminal(code, t);
  if (NOTA[t.lang]) return { nota: NOTA[t.lang] };
  const sql = t.lang === 'sql';
  const r = await correr(sql ? { alumno: '', pruebas: `${SQL_SETUP}\n${t.code}\n`, archivos: { 'consulta.sql': code } } : { alumno: code, pruebas: t.code });
  if (r.unavailable) return r;
  if (sql && r.timedOut) return { error: 'Tu consulta tardó demasiado.' };
  const e = sql && r.stdout.match(/@@SQLERR@@(.*)/);
  if (e) return { error: `Error de SQL: ${e[1].trim()}` };
  return r.tests ? { tests: r.tests } : { error: errorPython(r, DIR) };
}
const runTests = async (id, code) => (TESTS[id] ? correrPruebas(TESTS[id], code) : null);

async function ejecutar(code, ejemplos = []) {
  const x = await correr({ alumno: code, pruebas: ejemplos.length ? PY_EJEMPLOS(ejemplos) : '' });
  if (x.unavailable) return { error: x.unavailable };
  const r = leerEjecucion(x.stdout, ejemplos);
  if (!x.tests) return { ...r, error: errorPython(x, DIR) };
  return { ...r, salida: [r.salida, sinRuta(x.stderr, DIR).trim()].filter(Boolean).join('\n').slice(0, 4000) };
}

module.exports = { runTests, correrPruebas, hasTests, ejecutar, preparar, limpiarTemporales() {} };
