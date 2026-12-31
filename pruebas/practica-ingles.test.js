const test = require('node:test');
const assert = require('node:assert/strict');
const { vocesIngles, correcciones, paginas } = require('../public/practica-ingles');

test('el selector solo ofrece las voces inglesas disponibles y mantiene las variantes', () => {
  const uk = { lang: 'en-GB', name: 'UK' };
  const us = { lang: 'en_US', name: 'US' };
  assert.deepEqual(vocesIngles([uk, { lang: 'es-ES' }, us]), [uk, us]);
  assert.deepEqual(vocesIngles([]), []);
});

test('la corrección distingue texto y voz y no certifica frases sin coincidencias', () => {
  const revisar = require('../public/revision-ingles');
  assert.match(correcciones('He go to work.', 'A1', false, revisar), /goes/i);
  assert.match(correcciones('', 'B1', true, revisar), /respuesta/);
  assert.match(correcciones('I enjoy reading.', 'C1', false, revisar), /reglas/);
  assert.doesNotMatch(correcciones('He go <img>', 'A1', true, revisar), /<img>/);
});

test('los ocho capítulos del manual se conectan con lecciones existentes', () => {
  const { lecciones } = require('../src/contenido/lecciones/lessons');
  assert.equal(paginas.length, 8);
  for (const [, , id] of paginas) assert.ok(lecciones.some(l => l.id === id), id);
});
