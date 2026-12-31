const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const words = text => text.trim().split(/\s+/).length;

test('C1 debates provide the same six readings on mobile and in Node', () => {
  const file = require.resolve('../public/lecturas-debates');
  const items = require(file);
  const window = {};
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window });
  assert.deepEqual(JSON.parse(JSON.stringify(window.lecturasDebates)), items);
  assert.equal(items.length, 6);
  assert.equal(new Set(items.map(item => item.titulo)).size, 6);
  items.forEach((item, i) => {
    assert.equal(item.id, 'debate-' + (i + 1));
    assert.equal(item.nivel, 'C1');
    const text = item.texto.join(' ');
    assert.ok(words(text) >= 260 && words(text) <= 340, item.id + ' words ' + words(text));
    assert.equal(item.glosario.length, 4);
    for (const [phrase, meaning, example] of item.glosario) {
      assert.ok(text.toLowerCase().includes(phrase.toLowerCase()), phrase);
      assert.ok(meaning && example && !text.includes(example), phrase);
    }
  });
});

test('Each debate combines evidence questions and guided oral and written production', () => {
  for (const item of require('../public/lecturas-debates')) {
    assert.equal(item.preguntas.length, 5);
    assert.equal(new Set(item.preguntas.map(q => q[2])).size, 3);
    for (const [question, options, correct, reason] of item.preguntas) {
      assert.ok(question.endsWith('?') && reason.length > 40, question);
      assert.equal(options.length, 3);
      assert.equal(new Set(options).size, 3);
      assert.ok(Number.isInteger(correct) && options[correct]);
    }
    assert.ok(item.foco.length > 80);
    assert.match(item.oral, /\d+ (segundos|minutos)/);
    assert.match(item.escrito, /80.{1,3}110 palabras/);
    assert.ok(words(item.modelo) >= 80 && words(item.modelo) <= 110, item.id + ' model ' + words(item.modelo));
    assert.equal(item.criterios.length, 3);
    assert.ok(item.criterios.every(s => s.length > 20));
  }
});
