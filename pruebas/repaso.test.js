const test = require('node:test');
const assert = require('node:assert/strict');
const { lecciones } = require('../src/contenido/lecciones/lessons');
const { tarjetas, fragmentos, montar } = require('../public/repaso');

test('cada lección permite recuperar tres ideas y reconstruirlas sin perder texto', () => {
  for (const l of lecciones) {
    const ronda = tarjetas(l);
    assert.equal(ronda.length, 3, l.id);
    assert.equal(new Set(ronda.map(t => t.fin)).size, 3, l.id);
    for (const t of ronda) {
      assert.ok(t.inicio && t.fin && l.clave.includes(t.inicio + ' ' + t.fin), l.id);
      const piezas = fragmentos(t);
      assert.ok(piezas.length >= 3);
      assert.equal(piezas.join(' '), t.inicio + ' ' + t.fin);
    }
  }
});

test('el repaso conserva la primera nota y permite corregir un error', () => {
  const root = { querySelector: () => ({ focus() {} }) };
  const click = jugada => root.onclick({ target: { closest: () => ({ dataset: { jugada } }) } });
  const elegir = texto => {
    const opciones = [...root.innerHTML.matchAll(/data-jugada="(\d+)">([^<]+)/g)];
    click(opciones.find(m => m[2] === texto)[1]);
  };
  montar(root, { clave: ['uno dos tres cuatro', 'cinco seis siete ocho', 'nueve diez once doce'] }, s => s);
  click('quiz');
  const final = () => root.innerHTML.includes('uno dos …') ? 'tres cuatro' :
    root.innerHTML.includes('cinco seis …') ? 'siete ocho' : 'once doce';
  const error = final();
  elegir(error === 'tres cuatro' ? 'siete ocho' : 'tres cuatro');
  click('siguiente');
  for (let i = 0; i < 2; i++) { elegir(final()); click('siguiente'); }
  assert.match(root.innerHTML, /2\/3/);
  click('repetir');
  elegir(error);
  click('siguiente');
  assert.match(root.innerHTML, /2\/3/);
  assert.doesNotMatch(root.innerHTML, /Practicar solo/);
  click('orden');
  click('0');
  click('borrar');
  assert.match(root.innerHTML, /Tu frase/);
  click('salir');
  click('pares');
  click('inicio0');
  click('0');
  assert.match(root.innerHTML, /Continuar/);
});
