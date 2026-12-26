const test = require('node:test');
const assert = require('node:assert/strict');
const { porRepasar, reloj, guia } = require('../public/estudio');
const { lecciones } = require('../src/contenido/lecciones/lessons');

test('el plan ordena por vencimiento sin sugerir clases futuras o desconocidas', () => {
  const registro = { a: [{ fecha: 4 }, { fecha: 2 }], b: [{ fecha: 1 }], c: [{ fecha: 9 }], x: [{ fecha: 0 }] };
  assert.deepEqual(porRepasar(['a','b','c'].map(id => ({ id })), registro, 4).map(x => x.id), ['b','a']);
});
test('el temporizador admite pausa, reanudación y final sin tiempo negativo', () => {
  const t = reloj(60);
  t.alternar(1000);
  t.alternar(12000);
  assert.equal(t.restante(90000), 49);
  t.alternar(90000);
  assert.equal(t.restante(140000), 0);
});
test('las rutas de estudio enlazan a lecciones existentes', () => {
  for (const [, id] of guia.matchAll(/#\/leccion\/([\w-]+)/g)) assert.ok(lecciones.some(l => l.id === id), id);
});
