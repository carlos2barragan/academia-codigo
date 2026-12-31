const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { escenas, seguir } = require('../public/escenas-libres');

test('cada nivel tiene al menos tres situaciones con tres turnos bilingües', () => {
  const window = {};
  runInNewContext(readFileSync(require.resolve('../public/escenas-libres'), 'utf8'), { window });
  assert.equal(new Set(escenas.map(e => e.id)).size, escenas.length);
  for (const nivel of ['A1', 'A2', 'B1', 'B2', 'C1']) {
    assert.ok(escenas.filter(e => e.nivel === nivel).length >= 3, nivel);
  }
  for (const [i, e] of escenas.entries()) {
    assert.match(e.id, /^[a-z0-9-]+$/);
    assert.ok(e.titulo && e.meta && e.modelo);
    const texto = '<img src=x> xyzzy';
    const respuestas = [texto, texto, texto];
    for (let n = 0; n <= 3; n++) {
      const historial = respuestas.slice(0, n);
      const frase = n ? seguir(e, historial) : e.inicio;
      if (n === 3) assert.equal(frase, null);
      else {
        assert.equal(frase.length, 2);
        for (const s of frase) assert.ok(s.trim() && !s.includes(texto) && !/[<>]/.test(s), e.id);
      }
      const web = window.dialogoLibre;
      assert.deepEqual(JSON.parse(JSON.stringify(n ? web.seguir(web.escenas[i], historial) : web.escenas[i].inicio)), frase);
    }
  }
});

test('la conversación cambia según la última respuesta, incluso con dictado y puntuación', () => {
  const cafe = escenas.find(e => e.id === 'cafe');
  assert.match(seguir(cafe, ['A COFFEE, please.'])[0], /milk/i);
  assert.match(seguir(cafe, ['Tea, please.'])[0], /lemon/i);
  assert.notDeepEqual(seguir(cafe, ['A tea', 'To go']), seguir(cafe, ['A tea', 'For here']));
  for (const e of escenas) {
    assert.notDeepEqual(seguir(e, [e.modelo]), seguir(e, ['xyzzy']), e.id);
  }
});
