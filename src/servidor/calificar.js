// Calificación de un intento: pruebas reales, rúbrica local y, si hay clave, la opinión de Claude.
const { API_KEY } = require('./config');
const { pedirJson } = require('./claude');
const { langOf } = require('./catalogo');
const { runTests, hasTests } = require('../ejecutores/runner');
const { PASS, aplicarRubrica, notaDe } = require('./rubrica');

const norm = (s) => s.replace(/\s+/g, '');

function gradeLocal(c, code, run, rubrica = aplicarRubrica(c.checks, langOf(c), code)) {
  const { checks, fraccion: rubric } = rubrica;
  const tests = run?.tests;
  let frac = rubric;
  if (tests?.length) frac = 0.75 * (tests.filter((t) => t.ok).length / tests.length) + 0.25 * rubric;
  else if (run?.error) frac = Math.min(rubric, 0.25);
  const bien = checks.filter((k) => k.ok).map((k) => k.label);
  const mejorar = checks.filter((k) => !k.ok).map((k) => k.tip);
  // Delante de los consejos y en su orden: las primeras pruebas son las más sencillas.
  if (tests) mejorar.unshift(...tests.filter((t) => !t.ok).map((t) => 'Falla la prueba: ' + t.name));
  return { score: notaDe(frac), bien, mejorar, source: 'local' };
}

// Lo que dijeron las pruebas reales, para que Claude no tenga que adivinar si el código funciona.
function resumenPruebas(run) {
  if (run?.error) return `\n\nAL EJECUTARLO DIO ESTE ERROR:\n${run.error}`;
  if (!run?.tests?.length) return '';
  return `\n\nPRUEBAS REALES:\n${run.tests.map((t) => `${t.ok ? 'OK' : 'FALLA'}: ${t.name}`).join('\n')}`;
}

async function gradeClaude(c, code, run) {
  const system = `Eres un mentor de programación estricto pero amable. Califica la respuesta de un estudiante a un reto.
Devuelve SOLO un JSON válido, sin texto extra ni bloques de código:
{"score": entero de 1 a 10, "bien": [strings], "mejorar": [strings], "aprender": [strings], "buscar": [strings]}
Criterios: corrección (50%), claridad e idioma del lenguaje (25%), manejo de casos borde (25%).
10 = nivel profesional. 7 = correcto con detalles por mejorar. 4 = parcial. 1 = vacío o sin relación.
Aceptas soluciones distintas a la de referencia si son correctas. Sé específico y breve (máximo 4 elementos por lista).
Escribe en español. NO reveles ni copies la solución de referencia en tu respuesta.`;
  const user = `RETO: ${c.title}\n${c.brief}\n\nSOLUCIÓN DE REFERENCIA (confidencial):\n${c.solution}\n\nRESPUESTA DEL ESTUDIANTE:\n${code}${resumenPruebas(run)}`;
  const json = await pedirJson(system, user);
  const score = Math.max(1, Math.min(10, Math.round(Number(json.score))));
  if (!Number.isFinite(score)) throw new Error('nota inválida');
  const arr = (x) => (Array.isArray(x) ? x.map(String).slice(0, 5) : []);
  return { score, bien: arr(json.bien), mejorar: arr(json.mejorar), aprender: arr(json.aprender), buscar: arr(json.buscar), source: 'claude' };
}

async function grade(c, code, { localOnly = false } = {}) {
  if (norm(code) === norm(c.starter) || norm(code).length < 15) {
    return { score: 1, bien: [], mejorar: ['Aún no hay una solución. Escribe tu intento y vuelve a calificar.'], source: 'local', empty: true };
  }
  const run = hasTests(c.id) ? await runTests(c.id, code) : null;
  // `nota`: en el iPhone hay retos que no se pueden ejecutar y se corrigen solo con la rúbrica.
  const usable = run && !run.unavailable && !run.nota ? run : null;
  let result;
  if (!localOnly && API_KEY && c.materia !== 'ingles') {
    try {
      result = await gradeClaude(c, code, usable);
      if (usable?.tests?.length) { // las pruebas reales pesan más que la opinión
        const f = usable.tests.filter((t) => t.ok).length / usable.tests.length;
        result.score = Math.max(1, Math.min(10, Math.round(0.6 * result.score + 0.4 * (1 + f * 9))));
      } else if (usable?.error) result.score = Math.min(result.score, 3);
    } catch (e) { console.warn('Claude falló, uso calificador local:', e.message); }
  }
  const rubrica = aplicarRubrica(c.checks, langOf(c), code);
  result = result || gradeLocal(c, code, usable, rubrica);
  if (usable?.tests) {
    result.tests = usable.tests;
    if (usable.salida) result.salida = usable.salida; // lo que se vio en la terminal
    // Con pruebas reales, solo se aprueba cuando pasan todas.
    if (usable.tests.some((t) => !t.ok) && result.score >= PASS) {
      result.score = PASS - 1;
      result.mejorar = [...(result.mejorar || []), 'Para superar el reto deben pasar todas las pruebas.'];
    }
  }
  // Lo imprescindible manda sobre cualquier opinión, también la de Claude, y se dice lo primero.
  const { falta } = rubrica;
  if (falta.length) {
    result.score = Math.min(result.score, PASS - 1);
    const tips = falta.map((k) => k.tip);
    result.mejorar = [...tips.map((t) => `Sin esto no se aprueba: ${t}`), ...(result.mejorar || []).filter((m) => !tips.includes(m))];
  }
  if (usable?.error) { result.runError = usable.error; if (!result.mejorar.length || !result.mejorar[0].startsWith('Corrige')) result.mejorar.unshift('Corrige primero el error de ejecución que se muestra arriba.'); }
  if (run?.unavailable) {
    // Un reto con pruebas solo se supera ejecutándolas: sin la herramienta, la rúbrica sola no basta.
    result.runNote = run.unavailable;
    result.score = Math.min(result.score, PASS - 1);
    result.mejorar = ['Este reto se comprueba ejecutando tu código: instala la herramienta que falta y vuelve a corregir.', ...(result.mejorar || [])];
  }
  if (run?.nota) result.runNote = run.nota;
  result.executed = Boolean(usable);
  result.aprender = result.aprender?.length ? result.aprender : c.learn;
  result.buscar = result.buscar?.length ? result.buscar : c.search;
  return result;
}

module.exports = { grade, gradeLocal };
