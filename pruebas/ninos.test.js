// Inglés para niños: contenido, estrellas y repaso.
const test = require('node:test');
const assert = require('node:assert/strict');
const { MUNDOS, PALABRAS } = require('../src/contenido/ninos/mundos');
const { vista, anotar, pendientes } = require('../src/servidor/ninos');

const HOY = new Date(2026, 0, 10, 12);
const ids = (n) => MUNDOS[0].palabras.slice(0, n).map((p) => p.id);

test('niños: cada mundo trae palabras completas, sin repetir, y su cuento', () => {
  assert.equal(MUNDOS.length, 10);
  assert.equal(PALABRAS.size, 100);
  for (const m of MUNDOS) {
    assert.equal(m.palabras.length, 10, m.id);
    assert.equal(new Set(m.palabras.map((p) => p.dibujo)).size, 10, `${m.id}: dos palabras con el mismo dibujo`);
    for (const p of m.palabras) {
      assert.ok(p.es && p.dibujo && p.frase, p.id);
      assert.match(p.en, /^[a-z]+$/, `${p.id}: "Arma la palabra" necesita una sola palabra`);
    }
    assert.ok(m.cuento.length >= 5 && m.cuento.every((e) => e.dibujo && e.en && e.es), `${m.id}: cuento`);
  }
});

test('niños: las estrellas dependen de los fallos y se guarda la mejor partida', () => {
  const db = {};
  assert.equal(anotar(db, { mundo: 'animales', juego: 'toca', aciertos: ids(5), fallos: ids(3) }, HOY), 1);
  assert.equal(anotar(db, { mundo: 'animales', juego: 'toca', aciertos: ids(5), fallos: ids(2) }, HOY), 2);
  assert.equal(anotar(db, { mundo: 'animales', juego: 'toca', aciertos: ids(5), fallos: [] }, HOY), 3);
  anotar(db, { mundo: 'animales', juego: 'toca', aciertos: [], fallos: ids(3) }, HOY);
  assert.equal(vista(db).mundos[0].estrellas.toca, 3);
});

test('niños: una palabra fallada vuelve hoy; acertada, días después, y no adelanta antes de tiempo', () => {
  const db = {};
  const [a, b] = ids(2);
  anotar(db, { mundo: 'animales', juego: 'toca', aciertos: [a], fallos: [b] }, HOY);
  assert.deepEqual(pendientes(db, '2026-01-10'), [b]);
  assert.deepEqual(pendientes(db, '2026-01-11').sort(), [a, b].sort());
  anotar(db, { mundo: 'repaso', juego: 'toca', aciertos: [a], fallos: [] }, HOY); // aún no tocaba
  assert.equal(db.ninos.palabras[a].caja, 1);
  anotar(db, { mundo: 'repaso', juego: 'toca', aciertos: [b], fallos: [] }, HOY);
  assert.deepEqual(db.ninos.palabras[b], { caja: 1, toca: '2026-01-11' });
});

test('niños: se rechazan mundos, juegos y palabras que no existen, sin tocar el progreso', () => {
  const db = {};
  for (const mala of [
    { mundo: 'marte', juego: 'toca', aciertos: ids(1), fallos: [] },
    { mundo: 'animales', juego: 'otro', aciertos: ids(1), fallos: [] },
    { mundo: 'colores', juego: 'toca', aciertos: ids(1), fallos: [] },
    { mundo: 'animales', juego: 'toca', aciertos: ['__proto__'], fallos: [] },
    { mundo: 'animales', juego: 'toca', aciertos: [], fallos: [] },
    { mundo: 'animales', juego: 'toca', aciertos: 'dog', fallos: [] },
    undefined,
  ]) assert.equal(anotar(db, mala, HOY), null, JSON.stringify(mala));
  assert.deepEqual(db, {});
});

test('misiones: el inglés solo aparece a quien ya lo practica', () => {
  const { ensureDaily, dailyView } = require('../src/servidor/progreso');
  const misiones = (db) => { ensureDaily(db); return dailyView(db).misiones; };
  const esIngles = (m) => m.tipo === 'palabras' || m.track?.startsWith('ing-');
  assert.ok(!misiones({ attempts: {} }).some(esIngles));
  const palabras = misiones({ attempts: {}, ninos: { palabras: { 'animales:cat': { caja: 0, toca: '2000-01-01' } } } });
  assert.deepEqual(palabras.filter(esIngles).map((m) => m.tipo), ['palabras']);
  const reto = misiones({ attempts: { 'ing-base-1': { best: 4, count: 1 } } }).filter(esIngles);
  assert.deepEqual(reto.map((m) => m.id), ['ing-base-1']);
});

test('voz: se prefiere la natural, con respaldo en una local', () => {
  const { elegirVoz } = require('../public/voz');
  const v = (name, lang, localService = false) => ({ name, lang, localService });
  const voces = [
    v('Microsoft David - English (United States)', 'en-US', true), v('Microsoft Zira - English (United States)', 'en-US', true),
    v('Microsoft Helena - Spanish (Spain)', 'es-ES', true), v('Microsoft Sabina - Spanish (Mexico)', 'es-MX', true),
    v('Microsoft Sonia Online (Natural) - English (United Kingdom)', 'en-GB'), v('Microsoft Ava Online (Natural) - English (United States)', 'en-US'),
    v('Microsoft Salome Online (Natural) - Spanish (Colombia)', 'es-CO'),
  ];
  assert.match(elegirVoz(voces, 'en').name, /Ava Online/);
  assert.match(elegirVoz(voces, 'es').name, /Salome/);
  assert.match(elegirVoz(voces, 'en', true).name, /Zira/); // sin internet
  assert.match(elegirVoz(voces, 'es', true).name, /Sabina/);
  assert.equal(elegirVoz([], 'en'), null);
});
