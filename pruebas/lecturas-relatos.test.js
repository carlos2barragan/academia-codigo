const test = require('node:test');
const assert = require('node:assert/strict');
const count = text => text.trim().split(/\s+/).length;

test('each C1 narrative gives learners evidence, contextual language and a model within the word limit', () => {
  const items = require('../public/lecturas-relatos');
  assert.equal(items.length, 6);
  assert.equal(new Set(items.map(l => l.titulo)).size, 6);
  items.forEach((l, index) => {
    assert.equal(l.id, 'relato-' + (index + 1));
    assert.equal(l.nivel, 'C1');
    const text = l.texto.join(' ');
    assert.ok(count(text) >= 260 && count(text) <= 340, l.id);
    assert.equal(l.glosario.length, 4);
    for (const [term, meaning, example] of l.glosario) {
      assert.ok(text.includes(term) && meaning && example && !text.includes(example), term);
    }
    assert.equal(l.preguntas.length, 5);
    assert.equal(new Set(l.preguntas.map(q => q[2])).size, 3);
    for (const [question, answers, index, explanation] of l.preguntas) {
      assert.ok(question && answers.length === 3 && new Set(answers).size === 3);
      assert.ok(answers[index] && explanation.length > 45);
    }
    assert.match(l.oral, /segundos|minutos/);
    assert.match(l.escrito, /80 a 110 palabras/);
    assert.ok(count(l.modelo) >= 80 && count(l.modelo) <= 110, l.id);
    assert.equal(l.criterios.length, 3);
    assert.ok(l.foco.length > 80);
  });
});
