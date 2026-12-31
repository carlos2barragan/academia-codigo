const test = require('node:test');
const assert = require('node:assert/strict');
const muestras = require('../public/acentos');

test('cada escucha tiene una fuente distinta de IDEA, una pregunta y una clave de revisión', () => {
  assert.equal(new Set(muestras.map(m => m[0])).size, 7);
  for (const [slug, lugar, pregunta, respuesta] of muestras) {
    assert.match(slug, /^[a-z-]+-\d+$/);
    assert.ok(lugar && pregunta.length > 15 && respuesta.length > 20);
  }
});
