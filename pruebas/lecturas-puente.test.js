const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('las ocho lecturas progresan de A1 a B2 en el navegador y en Node', () => {
  const items = require('../public/lecturas-puente');
  const window = {};
  vm.runInNewContext(fs.readFileSync(require.resolve('../public/lecturas-puente'), 'utf8'), { window });
  assert.deepEqual(JSON.parse(JSON.stringify(window.lecturasPuente)), items);
  assert.deepEqual(items.map(i => i.nivel), ['A1','A1','A2','A2','B1','B1','B2','B2']);
  let anterior = 0;
  for (const [i, item] of items.entries()) {
    assert.equal(item.id, 'puente-' + (i + 1));
    const texto = item.texto.join(' ');
    const palabras = texto.split(/\s+/).length;
    assert.ok(palabras >= 55 && palabras <= 200 && palabras > anterior, item.id + ' ' + palabras);
    anterior = palabras;
    assert.equal(item.glosario.length, 4);
    for (const [frase, es, ejemplo] of item.glosario) {
      assert.ok(texto.toLowerCase().includes(frase.toLowerCase()), frase);
      assert.ok(es && ejemplo.toLowerCase().includes(frase.toLowerCase()), ejemplo);
    }
    assert.equal(item.preguntas.length, 5);
    assert.equal(new Set(item.preguntas.map(p => p[2])).size, 3);
    for (const [pregunta, opciones, indice, razon] of item.preguntas) {
      assert.equal(opciones.length, 3);
      assert.equal(new Set(opciones).size, 3);
      assert.ok(pregunta && opciones[indice] && razon);
    }
    assert.ok(item.foco && item.oral && item.modelo && item.escrito && item.titulo);
    assert.equal(item.criterios.length, 3);
    const [min,max] = item.escrito.match(/\d+/g).map(Number);
    const n = item.modelo.split(/\s+/).length;
    assert.ok(n >= min && n <= max, item.id + ' modelo ' + n);
  }
});
