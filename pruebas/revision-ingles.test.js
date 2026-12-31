const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const revisar = require('../public/revision-ingles');

const examples = [
  ['I have 21 years old', 'I am 21 years old'],
  ['I have hungry', 'I am hungry'],
  ['I am agree', 'I agree'],
  ['She is agree', 'She agrees'],
  ['I’m not agree', 'I disagree'],
  ['He have a ticket', 'He has a ticket'],
  ['She don’t know', 'She doesn’t know'],
  ['They was late', 'They were late'],
  ['I are here', 'I am here'],
  ['He go to work', 'He goes to work'],
  ['Did you went', 'Did you go'],
  ['I did not saw', 'I did not see'],
  ['She doesn’t likes', 'She doesn’t like'],
  ['I can to help', 'I can help'],
  ['She must goes', 'She must go'],
  ['I want learn', 'I want to learn'],
  ['I enjoy to read', 'I enjoy reading'],
  ['I look forward to hear from you', 'I look forward to hearing from you'],
  ['I am interested on the project', 'I am interested in the project'],
  ['It depends of', 'It depends on'],
  ['listen music', 'listen to music'],
  ['married with my colleague', 'married to my colleague'],
  ['discuss about the results', 'discuss the results'],
  ['explain me the problem', 'explain the problem to me'],
  ['say me the truth', 'tell me the truth'],
  ['people is', 'people are'],
  ['many money', 'much money'],
  ['an advice', 'a piece of advice'],
  ['informations', 'information'],
  ['luggages', 'luggage'],
  ['make a mistake', null],
  ['do a mistake', 'make a mistake'],
  ['make my homework', 'do my homework'],
  ['take a decision', null],
  ['more better', 'better'],
  ['more easier', 'easier'],
  ['the most fastest', 'the fastest'],
  ['I am boring in class', null],
  ['I assisted to a conference', 'I attended a conference'],
  ['I am sensible to loud noises', 'I am sensitive to loud noises'],
  ['I have been here since three years', 'I have been here for three years'],
  ['I have lived here for 2020', 'I have lived here since 2020'],
  ['despite of the delay', 'despite the delay'],
  ['according to me', 'in my view'],
  ['in the other hand', 'on the other hand'],
  ['on the contrary of', 'contrary to'],
];

test('oral and written feedback gives a specific alternative without changing the rest', () => {
  for (const [text, expected] of examples) {
    for (const oral of [true, false]) {
      const result = revisar(text, { oral, nivel: 'C1' });
      if (!expected) {
        assert.deepEqual(result, [], text);
        continue;
      }
      assert.equal(result.length, 1, text);
      const [item] = result;
      assert.ok(text.includes(item.original), text);
      assert.equal(text.replace(item.original, item.sugerencia), expected, text);
      assert.ok(item.explicacion.length > 25, text);
      assert.deepEqual(revisar(expected, { oral, nivel: 'C1' }), [], expected);
    }
  }
});

test('valid lookalikes and reported speech are left alone', () => {
  for (const s of [
    'She is agreeable. Those people are here. I have three years of experience.',
    'They assisted a visitor. They were married with two children.',
    'The number of people is increasing. A group of people is waiting.',
    'I recommend that he go to work. It is vital that she have a say.',
    'It depends, of course, on the budget. Can I use this can to help?',
    'I am actually happy. I have been here since three years ago.',
    'I work for 2020 Media. The case for 2020 is strong.',
    'She said, “I would like to go.” I’m looking forward to it.',
    'I look forward to hearing from you. It is better than before.',
    'Tell me more about your work. He is married to my colleague.',
    'I insist that he have a ticket. How many money orders did you send?',
    'This is the best decision I have ever made.',
    'The book is about how to make my homework easier.',
  ]) assert.deepEqual(revisar(s, { nivel: 'C1' }), [], s);
});

test('recognition never reports spelling, typography or punctuation as learner errors', () => {
  const text = 'i think teh train is late , but i am agree';
  const items = revisar(text);
  assert.ok(items.some(x => x.sugerencia === 'I'));
  assert.ok(items.some(x => x.sugerencia === 'the'));
  assert.ok(items.some(x => x.sugerencia === ','));
  assert.equal(revisar(text, { oral: true }).length, 1);
  assert.equal(revisar('i recieved teh adress , yesterday', { oral: true }).length, 0);
});

test('browser export is offline, preserves match order and handles empty input', () => {
  const window = {};
  vm.runInNewContext(fs.readFileSync(require.resolve('../public/revision-ingles'), 'utf8'), {window});
  assert.equal(window.revisarIngles('').length, 0);
  const input = 'I did a mistake. I am agree. She have a ticket.';
  const result = window.revisarIngles(input);
  assert.equal(JSON.stringify(result), JSON.stringify(revisar(input)));
  assert.equal(result.length, 3);
  assert.deepEqual(Array.from(result, x => input.indexOf(x.original)), [2, 17, 29]);
});
