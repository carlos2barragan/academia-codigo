const test = require('node:test');
const assert = require('node:assert/strict');
const { coincide, barajar, opciones, partida } = require('../public/juegos-ingles.js');

test('dictado acepta puntuación, mayúsculas y espacios, conserva palabras', () => {
  assert.ok(coincide("I’m   fine!", "i'm fine"));
  assert.ok(!coincide("I am fine", "I am five"));
});

test('ordenar conserva palabras repetidas y evita el orden inicial', () => {
  const original = ['I', 'do', 'what', 'I', 'like'];
  const mezcla = barajar(original, () => 0.999);
  assert.notDeepEqual(mezcla, original);
  assert.deepEqual(mezcla.slice().sort(), original.slice().sort());
});

test('significado siempre incluye la respuesta junto a dos alternativas', () => {
  const frases = ['uno','dos','tres','cuatro'].map(es => ({ es }));
  const respuestas = opciones(frases, frases[3]);
  assert.equal(new Set(respuestas).size, 3);
  assert.ok(respuestas.includes('cuatro'));
});

test('la partida suma solo el primer intento y se puede reiniciar', () => {
  const juego = partida();
  juego.comprobar(false);
  juego.comprobar(true);
  assert.equal(juego.aciertos, 0);
  juego.siguiente();
  juego.comprobar(true);
  juego.comprobar(true);
  assert.equal(juego.aciertos, 1);
  assert.equal(partida().aciertos, 0);
});
