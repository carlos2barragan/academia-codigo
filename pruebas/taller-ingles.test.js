const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

test('English workshops cover A1 to C1 with translated dialogues, practice and feedback', () => {
  const window = {};
  vm.runInNewContext(fs.readFileSync(require.resolve('../public/taller-ingles.js'), 'utf8'), { window });
  const lessons = Array.from(window.tallerIngles);
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
  assert.deepEqual([...new Set(lessons.map(l => l.grupo))], levels);
  assert.equal(new Set(lessons.map(l => l.id)).size, lessons.length);
  for (const level of levels) {
    const units = lessons.filter(l => l.grupo === level);
    assert.ok(units.length >= 5, level);
    assert.equal(new Set(units.map(l => l.correcta)).size, 3, level);
  }
  for (const l of lessons) {
    assert.match(l.id, /^[a-z0-9-]+$/);
    for (const field of ['titulo', 'idea', 'pregunta', 'razon', 'practica', 'modelo']) {
      assert.ok(l[field]?.trim(), l.id + ' ' + field);
    }
    assert.match(l.modelo, /.+ → .+/);
    assert.ok(l.ejemplo.length >= 4 && l.palabras.length >= 8, l.id);
    for (const pair of [...l.ejemplo, ...l.palabras]) {
      assert.equal(pair.length, 2, l.id);
      assert.ok(pair.every(text => text.trim()), l.id);
    }
    assert.equal(new Set(l.palabras.map(p => p[0])).size, l.palabras.length);
    assert.equal(l.opciones.length, 3);
    assert.equal(new Set(l.opciones).size, 3);
    assert.ok(l.opciones.every(option => option.trim()));
    assert.ok(Number.isInteger(l.correcta) && l.opciones[l.correcta], l.id);
  }
});
