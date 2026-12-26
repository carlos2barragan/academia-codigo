const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8');
const nav = html.match(/<nav class="nav"[^>]*>([\s\S]*?)<\/nav>/)[1];

test('cada destino conserva su ruta y explica la actividad', () => {
  for (const nombre of ['home', 'aprender', 'aventura', 'ingles', 'guia', 'arquitectura', 'trabajo', 'ninos']) {
    const ruta = nombre === 'home' ? '' : nombre;
    const enlace = nav.match(new RegExp(`<a href="#/${ruta}" data-nav="${nombre}">([\\s\\S]*?)</a>`));
    assert.ok(enlace, nombre);
    assert.match(enlace[1], /<small>[^<]{6,}<\/small>/, nombre);
  }
});

test('la barra móvil mantiene los controles y ofrece la guía primero en Más', () => {
  assert.match(nav, /id="nav-mas" aria-expanded="false" aria-controls="nav-resto"/);
  assert.match(nav, /id="nav-resto">\s*<a href="#\/guia"/);
  assert.equal(nav.match(/id="abrir-notas"/g).length, 1);
  assert.equal(nav.split('<span id="nav-resto">')[0].match(/<svg [^>]*aria-hidden="true"/g)?.length, 5);
});
