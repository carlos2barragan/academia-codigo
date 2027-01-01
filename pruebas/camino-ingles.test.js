// El camino de inglés por niveles (A1 a C1) y la ruta "Del B2 al C1".
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { NIVELES, camino, siguiente } = require('../public/camino-ingles');
const { CHALLENGES, TRACKS } = require('../src/servidor/catalogo');
const { RECORRIDO } = require('../src/contenido/retos/recorrido');
const LESSONS = require('../src/contenido/lecciones/lessons');

const rutas = (hechos = [], tocados = []) => TRACKS.map((t) => ({ ...t, challenges: CHALLENGES.filter((c) => c.track === t.id)
  .map((c) => ({ id: c.id, title: c.title, level: c.level, status: hechos.includes(c.id) ? 'done' : 'open', attempts: tocados.includes(c.id) || hechos.includes(c.id) ? 1 : 0 })) }));
const ids = (nivel) => camino(rutas()).find((n) => n.nivel === nivel).retos.map((r) => r.id);

test('todos los retos de inglés están en un nivel, una sola vez, y hay de A1 a C1', () => {
  assert.deepEqual(NIVELES.map((n) => n.nivel), ['A1–A2', 'B1', 'B2', 'C1']);
  const todos = camino(rutas()).flatMap((n) => n.retos.map((r) => r.id));
  assert.deepEqual([...todos].sort(), CHALLENGES.filter((c) => c.materia === 'ingles').map((c) => c.id).sort());
  for (const n of NIVELES) assert.ok(ids(n.nivel).length >= 5, n.nivel);
});

test('B2 y C1 terminan con su prueba de nivel', () => {
  assert.equal(ids('B2').at(-1), 'ing-avanzado-5');
  assert.equal(ids('C1').at(-1), 'ing-avanzado-10');
});

test('el botón sigue en el nivel donde estás practicando', () => {
  assert.equal(siguiente(rutas()).nivel, 'A1–A2');
  const b2 = siguiente(rutas(['ing-avanzado-1']));
  assert.equal(b2.nivel, 'B2');
  assert.notEqual(b2.reto.id, 'ing-avanzado-1');
  assert.equal(siguiente(rutas(ids('B2'))).nivel, 'C1', 'al terminar un nivel se pasa al siguiente');
  assert.equal(siguiente(rutas(ids('C1'))).nivel, 'A1–A2', 'terminado el C1, vuelve a lo que quede pendiente');
  assert.equal(siguiente(rutas(CHALLENGES.map((c) => c.id))), null);
});

test('la ruta del B2 al C1 tiene veinte lecciones y veintidós retos con su recorrido', () => {
  const lecciones = LESSONS.lecciones.filter((l) => l.grupo === 'en-avanzado');
  assert.equal(lecciones.length, 20);
  const retos = CHALLENGES.filter((c) => c.track === 'ing-avanzado');
  assert.equal(retos.length, 22);
  for (const r of retos) {
    assert.ok(RECORRIDO[r.id], r.id);
    assert.ok(lecciones.some((l) => l.practica.includes(r.id)), `${r.id} sin lección`);
  }
});

test('el inglés para niños está en el menú principal y en la página de inglés', () => {
  const leer = (f) => fs.readFileSync(path.join(__dirname, '..', 'public', f), 'utf8');
  const menu = leer('espacio.js').match(/const destinations = \[([\s\S]*?)\n {2}\];/)[1];
  assert.match(menu, /\['ninos','Inglés para niños'/);
  assert.match(leer('camino-ingles.js'), /href="#\/ninos"/);
});

test('cada nivel ofrece práctica oral y el inicio incluye las 26 letras', () => {
  const { pintar } = require('../public/camino-ingles');
  const { letras, turnos } = require('../public/oral-ingles');
  const window = {};
  require('node:vm').runInNewContext(fs.readFileSync(require.resolve('../public/taller-ingles'), 'utf8'), { window });
  const html = pintar(rutas(), s => s);
  assert.equal(letras.map(l => l[0]).join(''), 'ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  assert.ok(letras.every(l => l.length === 4 && l.every(Boolean)));
  for (const nivel of ['a1', 'a2', 'b1', 'b2', 'c1']) {
    assert.ok(html.includes('#/ingles/oral-' + nivel));
    const escenas = window.tallerIngles.filter(l => l.grupo === nivel.toUpperCase());
    assert.equal(escenas.length, 5);
    for (const escena of escenas) {
      const pasos = turnos(escena);
      assert.equal(pasos.length, 2);
      assert.deepEqual(pasos.flatMap(p => [p.pregunta, p.respuesta]), Array.from(escena.ejemplo));
    }
  }
});

test('la página de inglés: ejercicio rápido, escalera con el avance real y la lista de cada nivel', () => {
  const { pintar, responder, RAPIDO } = require('../public/camino-ingles');
  assert.deepEqual(RAPIDO.opciones.filter((o) => responder(o).bien), ['is']);
  for (const o of RAPIDO.opciones) assert.ok(responder(o).texto.length > 10, 'el resultado se dice también con texto');
  const html = pintar(rutas(ids('B1').slice(0, 3)), (s) => s);
  for (const n of camino(rutas(ids('B1').slice(0, 3)))) {
    assert.ok(html.includes(`<b>${n.nivel}</b><small>${n.hechos} de ${n.retos.length}</small>`), n.nivel);
    for (const r of n.retos) assert.ok(html.includes(`href="#/aprende/${r.id}"`), r.id);
  }
  assert.equal(html.match(/btn primary/g).length, 1, 'un solo botón principal');
  assert.match(html, /href="#\/reto\/ing-avanzado-5">prueba de B2/);
  assert.match(html, /href="#\/reto\/ing-avanzado-10">prueba de C1/);
});
