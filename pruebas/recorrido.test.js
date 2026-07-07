// El recorrido de aprendizaje, comprobado con Python de verdad: lo que explica tiene que ser lo que pasa.
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { RECORRIDO, TRAZAS } = require('../src/contenido/retos/recorrido');
const { generar } = require('../scripts/genera-trazas');
const { CHALLENGES } = require('../src/servidor/catalogo');

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const python = (programa) => execFileSync(process.platform === 'win32' ? 'py' : 'python3', ['-I', '-X', 'utf8', '-'], { input: programa, encoding: 'utf8' });

test('recorrido: cada reto tiene sus 4 capítulos, su pregunta y su práctica completa', () => {
  for (const [id, r] of Object.entries(RECORRIDO)) {
    const reto = CHALLENGES.find((c) => c.id === id);
    assert.ok(reto, `${id}: no existe el reto`);
    assert.ok(r.corto && r.min > 0, `${id}: falta nombre o minutos`);
    assert.ok(r.ejemplos.length >= 1, `${id}: sin llamadas de ejemplo`);
    assert.equal(r.video.length, 4, `${id}: son 4 capítulos`);
    for (const cap of r.video) assert.ok(cap.titulo && cap.codigo && cap.subtitulos.length >= 2, `${id}: capítulo incompleto`);
    assert.equal(r.video[3].titulo, 'El error más común', `${id}: el último capítulo`);
    assert.equal(r.quiz.opciones.length, 3, `${id}: la pregunta lleva 3 opciones`);
    assert.equal(r.quiz.porque.length, 3, `${id}: cada opción explica por qué`);
    assert.equal(r.guiado.codigo.split('___').length - 1, r.guiado.huecos.length, `${id}: huecos sin respuesta`);
    const todo = [...r.video.map((v) => v.codigo), r.traza.codigo, r.guiado.codigo].map(norm).join(' | ');
    assert.ok(!todo.includes(norm(reto.solution)), `${id}: el recorrido enseña la solución del reto`);
  }
});

test('recorrido: los pasos guardados son los que da Python (si falla: npm run trazas)', () => {
  assert.deepEqual(TRAZAS, generar());
});

test('recorrido: cada paso tiene explicación', () => {
  for (const [id, r] of Object.entries(RECORRIDO)) {
    for (const p of TRAZAS[id]) assert.ok(r.traza.notas[p.l ?? 'fin'], `${id}: falta la nota de la línea ${p.l ?? 'fin'}`);
  }
});

test('recorrido: la respuesta marcada como correcta es la que da Python', () => {
  for (const [id, r] of Object.entries(RECORRIDO)) {
    if (!r.quiz.expr) continue;
    const salida = python(`import io, contextlib\nwith contextlib.redirect_stdout(io.StringIO()):\n    exec(${JSON.stringify(r.traza.codigo)})\nprint([(${r.quiz.expr}) == (o) for o in [${r.quiz.opciones.join(', ')}]])`);
    const iguales = salida.trim().slice(1, -1).split(', ').map((x) => x === 'True');
    assert.deepEqual(iguales, [0, 1, 2].map((i) => i === r.quiz.correcta), `${id}: quiz`);
  }
});

test('recorrido: la práctica rellena con la primera respuesta hace lo que promete', () => {
  for (const [id, r] of Object.entries(RECORRIDO)) {
    let i = 0;
    const lleno = r.guiado.codigo.replace(/___/g, () => r.guiado.huecos[i++].ok[0]);
    assert.equal(python(`${lleno}\nprint(bool(${r.guiado.comprueba}))`).trim().split(/\r?\n/).pop(), 'True', `${id}: práctica guiada`);
  }
});
