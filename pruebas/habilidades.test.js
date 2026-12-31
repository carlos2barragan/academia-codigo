// "Las 7 habilidades" y la ruta "Revisa el código de la IA".
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { TRACKS, CHALLENGES, LESSONS, langOf } = require('../src/servidor/catalogo');
const { aplicarRubrica, notaDe, PASS } = require('../src/servidor/rubrica');
const { grade } = require('../src/servidor/calificar');
const { HABILIDADES, avanceDe, siguiente, pintar } = require('../public/habilidades');

const leer = (f) => fs.readFileSync(path.join(__dirname, '..', 'public', f), 'utf8');
const reto = (id) => CHALLENGES.find((c) => c.id === id);
const nota = (id, code) => notaDe(aplicarRubrica(reto(id).checks, langOf(reto(id)), code).fraccion);
// El progreso como lo manda el servidor: en cada ruta se abre el primero sin hacer; `cerradas` son de la Parte 2.
const progreso = (hechos = [], cerradas = []) => TRACKS.map((t) => {
  let abierto = !cerradas.includes(t.id);
  return { ...t, challenges: CHALLENGES.filter((c) => c.track === t.id).map((c) => {
    if (hechos.includes(c.id)) return { id: c.id, title: c.title, status: 'done' };
    const status = abierto ? 'open' : 'locked';
    abierto = false;
    return { id: c.id, title: c.title, status };
  }) };
});

test('las 7 habilidades nombran rutas, retos y lecciones que existen, sin repetir ninguno', () => {
  assert.equal(HABILIDADES.length, 7);
  const vistos = [];
  for (const h of HABILIDADES) {
    assert.ok(LESSONS.lecciones.some((l) => l.id === h.leccion[0]), h.leccion[0]);
    for (const [id, solo] of h.rutas) {
      const suyos = CHALLENGES.filter((c) => c.track === id).map((c) => c.id);
      assert.ok(suyos.length, id);
      for (const r of solo || []) assert.ok(suyos.includes(r), `${r} no está en ${id}`);
      vistos.push(...(solo || suyos));
    }
  }
  assert.equal(new Set(vistos).size, vistos.length);
  for (const id of ['rv-1', 'dk-10', 'cl-11']) assert.ok(vistos.includes(id), id);
});

test('el avance cuenta lo hecho y propone el siguiente en orden', () => {
  const algoritmos = HABILIDADES[0];
  assert.equal(avanceDe(algoritmos, progreso()).hechos, 0);
  assert.equal(siguiente(progreso()).reto.id, 'est-1');
  assert.equal(avanceDe(algoritmos, progreso(['est-1', 'ea-1'])).hechos, 2);
  assert.equal(siguiente(progreso(['est-1'])).reto.id, 'est-2');
  const todos = CHALLENGES.map((c) => c.id);
  assert.equal(siguiente(progreso(todos)), null);
  const primera = CHALLENGES.filter((c) => ['estructuras', 'algoritmos'].includes(c.track)).map((c) => c.id);
  assert.equal(siguiente(progreso(primera)).habilidad.titulo, 'SQL y bases de datos');
});

test('la página enseña el avance, explica lo cerrado y escapa los títulos', () => {
  const inicio = pintar(progreso([], ['datos', 'sys', 'ops', 'ia']), String);
  assert.match(inicio, />Empezar</);
  assert.match(inicio, /Se abre con la Parte 2/);
  assert.match(inicio, /Se abre al superar «/, 'las redes esperan a la parte de bases de datos');
  assert.equal(inicio.match(/<details open>/g).length, 1);
  assert.match(pintar(progreso(['est-1']), String), />Continuar</);
  const fin = pintar(progreso(CHALLENGES.map((c) => c.id)), String);
  assert.match(fin, /No te queda ningún reto abierto/);
  assert.match(fin, /Terminada/);
  const trampa = progreso();
  for (const t of trampa) { t.name = '<img>'; for (const c of t.challenges) c.title = '<img>'; }
  assert.ok(!pintar(trampa, (s) => s.replaceAll('<', '&lt;')).includes('<img>'));
});

test('está en el menú y su dirección existe', () => {
  assert.match(leer('espacio.js'), /\['habilidades','Las 7 habilidades'/);
  assert.match(leer('index.html'), /src="\/habilidades\.js"/);
  assert.match(leer('app.js'), /h === 'habilidades'/);
  assert.match(leer('rutas.js'), /habilidades: ''/);
});

test('cada reto nuevo tiene su lección', () => {
  for (const c of CHALLENGES.filter((x) => x.track === 'revisa' || ['dk-10', 'cl-11'].includes(x.id))) {
    assert.ok(LESSONS.lecciones.find((l) => l.id === c.lesson)?.practica.includes(c.id), c.id);
  }
});

// Lo que da sentido a la ruta: el código de la IA parece bueno y no aprueba; el arreglado, sí.
for (const c of CHALLENGES.filter((x) => x.track === 'revisa' || x.id === 'cl-11')) {
  test(`${c.id}: el código inicial no aprueba y la solución saca un 10`, async () => {
    // Con una línea de más: el código inicial tal cual saca un 1 sin llegar a ejecutarse.
    const inicial = await grade(c, `${c.starter}\nlisto = True\n`, { localOnly: true });
    assert.ok(inicial.executed && inicial.tests.some((t) => !t.ok));
    assert.ok(inicial.score < PASS);
    assert.equal((await grade(c, c.solution, { localOnly: true })).score, 10);
  });
}

test('dk-10 acepta variantes correctas y rechaza entregar la imagen de Node', () => {
  const s = reto('dk-10').solution;
  for (const v of [s.replace('package.json package-lock.json', 'package*.json'), s.replaceAll('FROM', 'from').replace(' AS ', ' as '),
    s.replace('/app/dist /usr/share/nginx/html', '/app/dist/ /usr/share/nginx/html/'), s.replaceAll('\n', '\r\n')]) assert.equal(nota('dk-10', v), 10, v);
  assert.ok(nota('dk-10', s.replace(/FROM nginx[\s\S]*/, '')) < PASS, 'una sola etapa');
  assert.ok(nota('dk-10', s.replace('--from=construir ', '')) < PASS, 'copia desde el ordenador');
  assert.ok(nota('dk-10', s.replace('/app/dist /usr', '/app /usr')) < PASS, 'se lleva todo');
});
