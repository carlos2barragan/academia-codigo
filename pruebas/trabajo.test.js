const test = require('node:test');
const assert = require('node:assert/strict');
const { estimar, retos, lenguajes, evaluar } = require('../public/trabajo.js');

test('Amplify calcula minutos y transferencia sin descuentos', () => {
  assert.equal(estimar(100, 20), 4);
  assert.equal(estimar(0, 0), 0);
  assert.equal(estimar(-1, 0), null);
  assert.equal(estimar(1, Infinity), null);
});

test('cada prueba explica la solución y permite reintentar', () => {
  assert.ok(retos.length >= 3);
  for (const reto of retos) {
    assert.equal(reto.opciones.filter((_, i) => evaluar(reto, i)).length, 1);
    assert.ok(evaluar(reto, reto.correcta));
    assert.ok(reto.explicacion && reto.pista);
  }
});

test('los ejemplos tienen una traza con salida verificable', () => {
  assert.ok(lenguajes.length >= 2);
  for (const lenguaje of lenguajes) {
    assert.ok(lenguaje.codigo && lenguaje.pasos.length >= 3);
    assert.equal(lenguaje.pasos.at(-1)[1], lenguaje.salida);
  }
});
