const test = require('node:test');
const assert = require('node:assert/strict');
const { seleccionar, retos } = require('../public/trabajo.js');

test('el simulacro conserva los cuatro casos originales y ofrece Python, SQL y NoSQL', () => {
  assert.equal(retos[0].titulo, 'Dos precios, un presupuesto');
  assert.equal(retos[3].titulo, 'Un descuento invisible');
  for (const tema of ['Python', 'SQL', 'NoSQL']) {
    for (const nivel of ['Inicial', 'Intermedio', 'Avanzado']) {
      const grupo = seleccionar(tema, nivel);
      assert.ok(grupo.length, tema + ' ' + nivel);
      assert.ok(grupo.every(r => r.tema === tema && r.nivel === nivel));
    }
  }
});

test('la práctica mixta respeta el límite, sin duplicar ni alterar el banco', () => {
  const antes = [...retos];
  const muestra = seleccionar('', '', 10);
  assert.equal(new Set(muestra).size, 10);
  assert.deepEqual(retos, antes);
  assert.equal(seleccionar('', '').length, retos.length);
  assert.deepEqual(seleccionar('Tema inexistente', ''), []);
});
