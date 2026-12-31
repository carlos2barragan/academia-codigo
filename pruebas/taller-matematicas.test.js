const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function cargar() {
  const window = {};
  const archivo = path.resolve(__dirname, '../public/taller-matematicas.js');
  vm.runInNewContext(fs.readFileSync(archivo, 'utf8'), { window });
  return window.tallerMatematicas;
}

test('cada taller de matemáticas permite estudiar, decidir y practicar con solución', () => {
  const temas = cargar();
  const ids = new Set();
  const grupos = new Set();
  for (const tema of temas) {
    assert.match(tema.id, /^[a-z0-9-]+$/);
    assert.ok(!ids.has(tema.id), tema.id);
    ids.add(tema.id);
    grupos.add(tema.grupo);
    for (const texto of [tema.titulo, tema.grupo, tema.idea, ...tema.ejemplo, tema.pregunta,
      ...tema.opciones, tema.razon, tema.practica, tema.modelo]) {
      assert.ok(typeof texto === 'string' && texto.trim(), tema.id);
    }
    assert.ok(tema.ejemplo.length >= 3, tema.id);
    assert.equal(tema.opciones.length, 3);
    assert.equal(new Set(tema.opciones).size, 3);
    assert.ok([0, 1, 2].includes(tema.correcta));
  }
  assert.equal(grupos.size, 6);
  assert.equal(ids.size, 24);
});

test('las respuestas de los talleres concuerdan con cálculos independientes', () => {
  const temas = cargar();
  const resultados = {
    tasa: 720 / 60, capacidad: Math.floor((100 - 12) / 8),
    crecimiento: 200 * 1.2 * 0.8, divisiones: Math.ceil(Math.log2(70)),
    limite: 3 + 3, derivada: 2 * 4 + 3, cadena: 2 * (3 * 2 + 1) * 3,
    minimo: 10 / 2, integral: 3 * 4 + 4 ** 2, promedio: (4 + 10) / 2,
    trapecios: (2 + 6) / 2 + (6 + 4) / 2, gradiente: 4 - 0.25 * 2 * (4 - 2),
    norma: Math.hypot(6, 8), producto: 3 * 2 - 1 * 4,
    matriz: 2 * 5 + 3 * 7, sistema: 20 - 12,
    probabilidad: Math.round((1 - 0.8 ** 2) * 100), condicionada: 8 / 20 * 100,
    esperanza: 0.75 * 4 + 0.25 * 20, dispersion: ((2 - 4) ** 2 + (6 - 4) ** 2) / 2,
    percentil: [1, 2, 3, 4, 50][Math.ceil(5 * 0.8) - 1],
    biseccion: 16 / 2 ** 3, interpolacion: 20 + (50 - 20) / 3,
    error: Math.round(Math.abs(78 - 80) / 80 * 1000) / 10,
  };
  for (const { id, opciones, correcta } of temas) {
    assert.ok(Object.hasOwn(resultados, id), id);
    assert.equal(Number(opciones[correcta].replace(',', '.')), resultados[id], id);
  }
});
