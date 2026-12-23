const test = require('node:test');
const assert = require('node:assert/strict');
const banco = require('../public/banco.js');

test('el banco permite estudiar por tema y nivel', () => {
  for (const tema of ['Python','SQL','NoSQL','JavaScript','Git','Pruebas','Docker','Nube','Estructuras de datos','Agilidad']) {
    for (const nivel of ['Inicial','Intermedio','Avanzado']) {
      const cantidad = banco.filter(r => r.tema === tema && r.nivel === nivel).length;
      assert.ok(cantidad >= (['Python','SQL','NoSQL'].includes(tema) ? 2 : 1), tema + nivel);
    }
  }
});

test('cada pregunta tiene título único, tres alternativas, respuesta, pista y explicación', () => {
  assert.equal(new Set(banco.map(r => r.titulo)).size, banco.length);
  for (const r of banco) {
    assert.equal(r.opciones.length, 3);
    assert.equal(new Set(r.opciones).size, 3);
    assert.ok([0,1,2].includes(r.correcta));
    for (const texto of [r.titulo,r.pregunta,...r.opciones,r.pista,r.explicacion]) assert.ok(texto.trim());
  }
});

test('cada pregunta explica todas sus opciones, da dos pistas, un caso, un error común y un ejemplo', () => {
  const { retos } = require('../public/trabajo.js');
  const extra = require('../public/banco-extra.js');
  assert.deepEqual(Object.keys(extra).sort(), retos.map(r => r.titulo).sort());
  for (const r of retos) {
    assert.equal(r.porque.length, r.opciones.length, r.titulo);
    for (const texto of [...r.porque, r.pista2, r.caso, r.error, r.ejemplo]) assert.ok(texto?.trim(), r.titulo);
  }
});
