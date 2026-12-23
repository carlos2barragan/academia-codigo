const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { programa } = require('../public/fundamentos-web.js');

test('el ejemplo copiable empieza en cero, suma y vuelve a cero', () => {
  const salida = { textContent: programa.match(/<output>(\d+)<\/output>/)[1] };
  const sumar = {}, limpiar = {};
  const nodos = { output: salida, '#sumar': sumar, '#limpiar': limpiar };
  vm.runInNewContext(programa.match(/<script>([\s\S]+)<\/script>/)[1], {
    document: { querySelector: selector => nodos[selector] }
  });
  assert.equal(salida.textContent, '0');
  sumar.onclick();
  sumar.onclick();
  assert.equal(Number(salida.textContent), 2);
  limpiar.onclick();
  assert.equal(Number(salida.textContent), 0);
});
