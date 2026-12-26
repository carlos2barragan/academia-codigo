const test = require('node:test');
const assert = require('node:assert/strict');
const { estilos, mostrarArquitectura } = require('../public/arquitectura.js');

test('each style pairs a concrete decision with a reason to reconsider it', () => {
  for (const estilo of estilos) {
    const main = { querySelector: () => ({}) };
    mostrarArquitectura(main, estilo.id);
    assert.match(main.innerHTML, /¿Por qué elegir este diseño\?/);
    assert.ok(main.innerHTML.includes(estilo.motivo));
    assert.ok(main.innerHTML.includes(estilo.alternativa));
    assert.ok(main.innerHTML.includes(estilo.limite));
  }
});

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

test('cada paso explica su defensa y cada diseño propone un incidente', () => {
  for (const estilo of estilos) {
    const elementos = {};
    const main = { querySelector: s => elementos[s] ??= {} };
    mostrarArquitectura(main, estilo.id);
    assert.match(main.innerHTML, /Reto de seguridad/);
    for (const [nombre,,, , defensa] of estilo.pasos) {
      assert.ok(defensa?.length > 35, nombre);
      assert.ok(elementos['.arq-paso'].innerHTML.includes(defensa));
      assert.match(elementos['.arq-plano'].innerHTML, /aria-pressed="true"/);
      elementos['.arq-avanza'].onclick();
    }
    elementos['.arq-plano'].onclick({target:{closest:()=>({dataset:{paso:'2'}})}});
    assert.ok(elementos['.arq-paso'].innerHTML.includes(estilo.pasos[2][1]));
  }
});
