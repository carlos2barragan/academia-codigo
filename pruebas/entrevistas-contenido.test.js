// El contenido de las entrevistas se comprueba solo: cada respuesta modelo tiene que contener todas sus ideas,
// y copiar la pregunta no puede dar la respuesta por buena. Las soluciones de código se ejecutan de verdad.
const test = require('node:test');
const assert = require('node:assert/strict');
const { CASOS, TEMAS, MODOS, IDEAS } = require('../src/contenido/entrevistas');
const { evaluar } = require('../src/servidor/evaluador');
const { LESSONS } = require('../src/servidor/catalogo');
const { correrPruebas } = require('../src/ejecutores/runner');

const turnos = CASOS.flatMap((c) => c.turnos.map((t) => ({ c, t, clave: `${c.id}/${t.id}` })));
const hablados = turnos.filter(({ t }) => t.tipo !== 'codigo');
const conCodigo = turnos.filter(({ t }) => t.tipo === 'codigo');

test('hay casos de los 14 temas y de los 6 modos, sin ids repetidos', () => {
  assert.equal(Object.keys(TEMAS).length, 14);
  for (const tema of Object.keys(TEMAS)) assert.ok(CASOS.some((c) => c.tema === tema), tema);
  for (const [id, m] of Object.entries(MODOS)) {
    for (const nivel of [0, 1, 2]) assert.ok(CASOS.some((c) => c.modos.includes(m.pide) && c.turnos.some((t) => t.desde <= nivel)), `${id} nivel ${nivel}`);
  }
  assert.equal(new Set(CASOS.map((c) => c.id)).size, CASOS.length);
  assert.equal(new Set(turnos.map((x) => x.clave)).size, turnos.length);
  assert.equal(IDEAS.size, hablados.reduce((n, { t }) => n + t.ideas.length, 0));
});

test('las lecciones recomendadas existen', () => {
  for (const t of Object.values(TEMAS)) for (const l of t.lecciones) assert.ok(LESSONS.lecciones.some((x) => x.id === l), l);
});

test('cada pregunta trae todo lo que se enseña después', () => {
  for (const { t, clave } of turnos) {
    for (const campo of ['pregunta', 'porque', 'ejemplo', 'analogia', 'decir']) assert.ok(t[campo]?.trim(), `${clave} ${campo}`);
    assert.equal(t.pistas.length, 3, clave);
    assert.ok(t.alternativas.length && t.alternativas.every((a) => a.length === 2 && a.every(Boolean)), clave);
  }
  for (const { t, clave } of hablados) {
    assert.ok(t.respuesta && t.ideas.length >= 3, clave);
    assert.ok(t.ideas.some((i) => i.nivel <= t.desde), `${clave}: sin ideas exigibles a su nivel`);
    for (const i of t.ideas) for (const campo of ['nombre', 'tecnico', 'llano', 'porque', 'repregunta']) assert.ok(i[campo], `${clave}/${i.id} ${campo}`);
    for (const r of t.ramas) if (r.va) assert.ok(turnos.some((x) => x.clave === `${clave.split('/')[0]}/${r.va}`), `${clave} → ${r.va}`);
  }
});

test('la respuesta modelo cumple todas las ideas y no cae en ningún error', () => {
  for (const { c, t, clave } of hablados) {
    const e = evaluar({ ...t, idioma: c.idioma }, t.respuesta, 2);
    assert.deepEqual(e.falta, [], clave);
    assert.deepEqual(e.errores, [], clave);
    assert.equal(e.puntaje, 100, clave);
  }
});

test('repetir la pregunta no aprueba', () => {
  for (const { c, t, clave } of hablados) {
    const e = evaluar({ ...t, idioma: c.idioma }, t.pregunta, 2);
    assert.deepEqual(e.bien, [], clave);
  }
});

test('las soluciones de código pasan todas las pruebas y el código inicial no', { skip: process.platform !== 'win32' }, async (prueba) => {
  // Windows a veces no prepara la jaula con muchas ejecuciones a la vez: se repite una sola vez y se avisa.
  const correr = async (t, codigo) => {
    const run = await correrPruebas({ lang: t.lang, code: t.pruebas }, codigo);
    if (!run.unavailable) return run;
    prueba.diagnostic(`Se repite: ${run.unavailable}`);
    return correrPruebas({ lang: t.lang, code: t.pruebas }, codigo);
  };
  // De dos en dos: cada ejecución arranca su propia jaula y los demás archivos de prueba también las usan.
  const pendientes = [...conCodigo];
  const probar = async () => {
    for (let x = pendientes.shift(); x; x = pendientes.shift()) {
      const { t, clave } = x;
      const bien = await correr(t, t.solucion);
      assert.ok(bien.tests?.length > t.visibles && bien.tests.every((r) => r.ok), `${clave}: ${JSON.stringify(bien)}`);
      const mal = await correr(t, t.inicial);
      assert.ok(mal.error || mal.tests?.some((r) => !r.ok), `${clave}: el código inicial aprueba`);
    }
  };
  await Promise.all([probar(), probar()]);
});
