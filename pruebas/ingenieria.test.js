// "Ingeniería de Software": la Parte 6, su página y las trampas que sus retos no deben aprobar.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { CHALLENGES, TRACKS } = require('../src/servidor/catalogo');
const { RECORRIDO } = require('../src/contenido/retos/recorrido');
const progreso = require('../src/servidor/progreso');
const { grade } = require('../src/servidor/calificar');
const { PASS } = require('../src/servidor/rubrica');
const TESTS = require('../src/contenido/pruebas/tests');
const LESSONS = require('../src/contenido/lecciones/lessons');
const { MODULOS, pasosDe, siguiente, pintar } = require('../public/ingenieria');

const retos = CHALLENGES.filter((c) => c.track === 'discretas');
const lecciones = LESSONS.lecciones.filter((l) => l.grupo === 'discretas');
const leer = (f) => fs.readFileSync(path.join(__dirname, '..', 'public', f), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const ver = (db) => ({ rutas: progreso.stateView(db).tracks, lecciones: progreso.lessonsView(db).lecciones });
const nuevo = () => ({ attempts: {}, lessons: {} });

test('el módulo 1 está completo: lecciones, retos con pruebas y recorrido, y un parcial', () => {
  assert.equal(TRACKS.find((t) => t.id === 'discretas').part, 6);
  assert.equal(retos.length, 9);
  assert.equal(lecciones.length, 7);
  for (const r of retos) {
    assert.ok(TESTS[r.id], `${r.id} sin pruebas`);
    assert.ok(RECORRIDO[r.id], `${r.id} sin recorrido`);
    assert.equal(lecciones.filter((l) => l.practica.includes(r.id)).length, 1, `${r.id}: una lección`);
  }
  for (const l of lecciones.slice(0, 6)) {
    for (const parte of ['## Ejemplo resuelto a mano', '## Ejercicios', '## Solución de los ejercicios']) assert.ok(l.cuerpo.includes(parte), `${l.id}: ${parte}`);
  }
  assert.equal(lecciones[6].cuerpo.match(/^## Pregunta \d/gm).length, 5);
  assert.equal(lecciones[6].cuerpo.match(/^## Solución \d/gm).length, 5);
});

test('la Parte 6 está abierta desde el principio, suma al rango y no toca la Parte 2', () => {
  const db = nuevo();
  assert.equal(progreso.statusOf(db, retos[0]), 'open');
  assert.equal(progreso.lockReason(db, retos[1]), 'prev');
  db.attempts['md-1'] = { best: 10, count: 1 };
  assert.equal(progreso.totalXp(db), 10);
  assert.equal(progreso.statusOf(db, retos[1]), 'open');
  assert.equal(progreso.part2State(db).total, CHALLENGES.filter((c) => (TRACKS.find((t) => t.id === c.track).part || 1) === 1).length);
  assert.equal(progreso.part2State(db).done, 0);
});

test('la página ordena los módulos, cuenta el avance y lleva a lo siguiente pendiente', () => {
  const db = nuevo();
  let v = ver(db);
  let html = pintar(v.lecciones, v.rutas, esc);
  assert.equal(MODULOS.length, 6);
  assert.equal(html.match(/Próximamente/g).length, 5);
  assert.match(html, /<a class="btn primary" href="#\/leccion\/l-md-logica">Empezar<\/a>/);
  assert.match(html, /0 de 16/);

  db.lessons['l-md-logica'] = true;
  v = ver(db);
  html = pintar(v.lecciones, v.rutas, esc);
  assert.match(html, /href="#\/aprende\/md-1">Continuar<\/a>/);
  assert.match(html, /1 de 16/);

  for (const l of lecciones) db.lessons[l.id] = true;
  for (const r of retos) db.attempts[r.id] = { best: 10, count: 1 };
  const fin = { attempts: { ...db.attempts }, lessons: db.lessons };
  v = ver(fin);
  assert.equal(siguiente(v.lecciones, v.rutas), undefined);
  assert.match(pintar(v.lecciones, v.rutas, esc), /Terminaste todo lo que hay por ahora/);
  assert.equal(pasosDe(MODULOS[0], v.lecciones, v.rutas).length, 16);
});

test('la sección está en el menú, en el mapa y en la página principal', () => {
  assert.match(leer('espacio.js'), /\['ingenieria','Ingeniería de Software',/);
  assert.match(leer('index.html'), /<script src="\/ingenieria\.js"><\/script>/);
  assert.match(leer('app.js'), /Parte 6: Ingeniería de Software/);
});

// Errores típicos: parecen bien y no lo están. No pueden aprobar.
const FALLOS = {
  'md-1': (s) => s.replace('(not p) or q', 'p and q'),
  'md-2': (s) => s.replace('repeat=n', 'repeat=2'),
  'md-3': (s) => s.replace('return sin_repetir(a + b)', 'return a + b'),
  'md-4': (s) => s.replace('if y == y2 and', 'if y == y2 and x != z and'),
  'md-5': (s) => s.replace('set(f) != set(dominio) or ', ''),
  'md-6': (s) => s.replaceAll('//', '/'),
  'md-7': (s) => s.replace('hasta + 1)', 'hasta)'),
  'md-8': (s) => s.replace('        vecinos[b].append(a)\n', ''),
  'md-9': (s) => s.replace('a in grupo and b in grupo', '(a, b) == tuple(grupo)'),
};
test('los errores típicos no aprueban', async () => {
  await Promise.all(Object.entries(FALLOS).map(async ([id, cambia]) => {
    const c = CHALLENGES.find((x) => x.id === id), code = cambia(c.solution);
    assert.notEqual(code, c.solution, `${id}: el cambio no toca la solución`);
    assert.ok((await grade(c, code, { localOnly: true })).score < PASS, `${id} aprueba con el error`);
  }));
});

test('lo que el enunciado prohíbe no aprueba aunque dé el resultado', async () => {
  const con = async (id, code) => (await grade(CHALLENGES.find((x) => x.id === id), code, { localOnly: true })).score;
  const math = 'import math\n\ndef factorial(n):\n    return math.factorial(n)\n\ndef permutaciones(n, k):\n    return math.perm(n, k)\n\ndef combinaciones(n, k):\n    return math.comb(n, k)\n';
  assert.ok(await con('md-6', math) < PASS);
  const md3 = CHALLENGES.find((x) => x.id === 'md-3').solution;
  for (const truco of ['list(dict.fromkeys(a + b)) and list(set(a + b))', '[*{*a, *b}]', 'list({x for x in a + b})']) assert.ok(await con('md-3', md3.replace('sin_repetir(a + b)', truco)) < PASS, truco);
  // Escapar también lo tuyo no es lo que se pide.
  const ai = CHALLENGES.find((x) => x.id === 'ai-20').solution;
  assert.ok(await con('ai-20', ai.replace('{texto}', '{texto.replace("<", "&lt;")}')) < PASS);
});

test('los dos retos de prompts van después del primero y piden las partes', async () => {
  const ia = CHALLENGES.filter((c) => c.track === 'iabase').map((c) => c.id);
  assert.deepEqual(ia.slice(0, 4), ['ai-1', 'ai-19', 'ai-20', 'ai-2']);
  const c = CHALLENGES.find((x) => x.id === 'ai-19');
  const nota = async (s) => (await grade(c, s, { localOnly: true })).score;
  assert.equal(await nota(c.solution), 10);
  assert.ok(await nota(c.solution.replace(/<limites>[\s\S]*<\/limites>/, '<limites>\nPuedes ofrecer descuentos si se queja.\n</limites>')) < 10, 'permite descuentos');
  assert.ok(await nota(c.solution.replace(/<\/?[a-z]+>\n/g, '')) < PASS, 'sin etiquetas');
});
