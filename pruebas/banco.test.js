const test = require('node:test');
const assert = require('node:assert/strict');
const banco = require('../public/banco.js');

test('el banco permite estudiar por tema y nivel', () => {
  for (const tema of ['Python','SQL','NoSQL','JavaScript','Git','Pruebas','Docker','Nube','Estructuras de datos']) {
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
