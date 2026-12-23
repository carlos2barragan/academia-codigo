const test = require('node:test');
const assert = require('node:assert/strict');
const { estilos, mostrarArquitectura } = require('../public/arquitectura.js');

test('arquitectura: cada estilo guía un pedido de principio a fin y permite volver', () => {
  assert.ok(estilos.length >= 5);
  const elementos = {};
  const main = { querySelector: selector => elementos[selector] ??= {} };
  for (const estilo of estilos) {
    mostrarArquitectura(main, estilo.id);
    assert.ok(main.innerHTML.includes(estilo.nombre));
    const anterior = elementos['.arq-atras'], siguiente = elementos['.arq-avanza'];
    assert.equal(anterior.disabled, true);
    for (const [nombre, texto] of estilo.pasos) {
      assert.ok(elementos['.arq-plano'].innerHTML.includes(nombre));
      assert.ok(elementos['.arq-paso'].innerHTML.includes(texto));
      siguiente.onclick();
    }
    assert.ok(elementos['.arq-paso'].innerHTML.includes(estilo.pasos[0][1]));
    siguiente.onclick();
    anterior.onclick();
    assert.equal(anterior.disabled, true);
  }
});
