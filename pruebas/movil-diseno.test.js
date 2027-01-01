// Lo que hace cómoda la versión de móvil: barra al alcance del pulgar, clases plegadas y respuesta a mano.
const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { join } = require('node:path');
const lee = (f) => readFileSync(join(__dirname, '../public', f), 'utf8');
const grupoAbierto = runInNewContext(lee('lessons-ui.js') + '\ngrupoAbierto', { window: {} });

test('en el móvil solo se abre el tema por el que vas', () => {
  const l = (grupo, leida) => ({ grupo, leida });
  assert.equal(grupoAbierto([]), undefined);
  assert.equal(grupoAbierto([l('a', false), l('b', false)]), 'a');
  assert.equal(grupoAbierto([l('a', false), l('b', true), l('b', false)]), 'b');
  assert.equal(grupoAbierto([l('a', true), l('b', false)]), 'b', 'un tema terminado deja paso al siguiente');
  assert.equal(grupoAbierto([l('a', true)]), 'a');
});

test('la barra de abajo usa secciones que existen y abre el menú', () => {
  const js = lee('espacio.js');
  const ids = js.match(/const barraIds = \[([^\]]+)\]/)[1].match(/\w+/g);
  assert.equal(ids.length, 4);
  for (const id of ids) assert.match(js, new RegExp(`\\['${id}','`), id);
  assert.match(js, /id="fp-menu" aria-expanded="false" aria-controls="forja-menu"/);
  assert.match(js, /id="fp-modo-ajustes"/, 'el modo sigue disponible en Ajustes');
});

test('el reto tiene un salto a la zona de respuesta y el dictado se oye junto a cada casilla', () => {
  assert.match(lee('app.js'), /class="btn ir-editor"/);
  assert.match(lee('hoja-ingles.js'), /data-oir="1"/);
});

test('la fila de teclas también se coloca donde no hay .editor (Mueve la llama)', () => {
  assert.match(lee('movil.js'), /if \(editor\) editor\.append\(fila\);\s+else /);
  assert.doesNotMatch(lee('movil.js'), /closest\('\.editor'\)\.append/);
});
