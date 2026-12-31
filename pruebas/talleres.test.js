const test = require('node:test');
const assert = require('node:assert/strict');
const { existe } = require('../public/rutas');
const fs = require('node:fs');
const leer = file => fs.readFileSync(require.resolve('../public/' + file), 'utf8');

test('los talleres se abren desde cada curso y admiten enlaces a una práctica', () => {
  for (const ruta of ['ingles/comunicacion', 'ingenieria/matematicas', 'ingenieria/materias']) {
    assert.ok(existe(ruta) && existe(ruta + '/primer-caso'), ruta);
    assert.ok(leer(ruta.split('/')[0] + '.js').includes('#/' + ruta));
    assert.ok(!existe(ruta + '/x/y'));
  }
  assert.ok(!existe('ingenieria/inventada'));
  assert.ok(existe('ingles') && existe('ingenieria') && existe('ingles/basico-1'));
});

test('el repaso propone el primer caso sin resolver y conserva los enlaces directos', () => {
  const { elegir } = require('../public/talleres');
  const curso = [{ id: 'uno' }, { id: 'dos' }];
  assert.equal(elegir(curso, new Set(['uno'])), 1);
  assert.equal(elegir(curso, new Set(['uno']), 'uno'), 0);
  assert.equal(elegir(curso, new Set(), 'otro'), -1);
  assert.equal(elegir(curso, new Set(['uno', 'dos'])), 0);
});

test('buscar expresiones funciona en ambos idiomas y sin tildes', () => {
  const { buscar } = require('../public/talleres');
  const pares = [['See you', 'Nos vemos'], ['Coffee', 'Café']];
  assert.deepEqual(buscar(pares,'  CAFE '), [pares[1]]);
  assert.deepEqual(buscar(pares,'you'), [pares[0]]);
  assert.deepEqual(buscar(pares,''), pares);
});
