const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

function lessons() {
  const window = {};
  const script = fs.readFileSync(path.join(__dirname, '../public/taller-ingenieria.js'), 'utf8');
  vm.runInNewContext(script, { window });
  return window.tallerIngenieria;
}

test('cada materia de ampliación ofrece dos casos distintos con práctica guiada', () => {
  const course = lessons();
  const subjects = Object.groupBy(course, lesson => lesson.grupo);
  assert.ok(Object.keys(subjects).length >= 12);
  for (const [name, units] of Object.entries(subjects)) {
    assert.ok(name.trim() && units.length >= 2, name);
    assert.equal(new Set(units.map(unit => unit.titulo)).size, units.length);
  }
  assert.equal(new Set(course.map(unit => unit.id)).size, course.length);
  for (const unit of course) {
    assert.match(unit.id, /^[a-z]+(?:-[a-z0-9]+)*$/);
    assert.ok(unit.ejemplo.length >= 3, unit.id);
    for (const value of [unit.idea, ...unit.ejemplo, unit.practica, unit.modelo]) {
      assert.ok(value.trim().length > 20, unit.id);
    }
  }
});

test('cada decisión tiene tres alternativas, una respuesta válida y una explicación', () => {
  const course = lessons();
  assert.equal(new Set(course.map(unit => unit.pregunta)).size, course.length);
  assert.equal(new Set(course.map(unit => unit.correcta)).size, 3);
  for (const unit of course) {
    assert.match(unit.pregunta, /¿.+\?$/, unit.id);
    assert.equal(unit.opciones.length, 3);
    assert.equal(new Set(unit.opciones.map(value => value.trim())).size, 3);
    assert.ok(Number.isInteger(unit.correcta) && unit.opciones[unit.correcta]?.trim(), unit.id);
    assert.ok(unit.razon.trim().length > 40, unit.id);
  }
});
