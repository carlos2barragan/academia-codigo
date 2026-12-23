const test = require('node:test');
const assert = require('node:assert/strict');
const { readdirSync, readFileSync } = require('node:fs');
const { episodios, reproductor } = require('../public/ingles.js');

test('cada lección de inglés tiene un video y cuatro pares distintos para los juegos', () => {
  const dir = __dirname + '/../src/contenido/lecciones/lessons_md/';
  const archivos = readdirSync(dir).filter(f => f.includes('-en-'));
  assert.equal(archivos.length, 18);
  for (const f of archivos) {
    const id = readFileSync(dir + f, 'utf8').match(/^id: (\S+)/m)[1];
    const { frases, titulo } = episodios[id];
    assert.ok(titulo);
    for (const idioma of ['en', 'es']) {
      const textos = frases.map(f => f[idioma]);
      assert.equal(new Set(textos).size, 4);
      assert.ok(textos.every(t => t && t.split(' ').length >= 2));
    }
  }
});

test('la pausa y los saltos invalidan callbacks anteriores y el final permite repetir', () => {
  const eventos = [];
  const video = reproductor(4, (i, activo, fin) => eventos.push({i, activo, fin}));
  video.play();
  const inicio = eventos.at(-1);
  video.pausa();
  inicio.fin();
  assert.equal(eventos.at(-1).activo, false);
  video.play();
  const anterior = eventos.at(-1);
  video.ir(2);
  anterior.fin();
  assert.equal(eventos.at(-1).i, 2);
  eventos.at(-1).fin();
  assert.equal(eventos.at(-1).i, 3);
  eventos.at(-1).fin();
  assert.equal(eventos.at(-1).activo, false);
  video.play();
  assert.equal(eventos.at(-1).i, 0);
});
