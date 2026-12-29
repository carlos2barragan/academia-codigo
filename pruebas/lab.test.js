const test = require('node:test');
const assert = require('node:assert/strict');
const { simulate, samples, bugs, check, nextPause } = require('../public/lab');

test('editable Python traces preserve each loop state, even across blank lines', () => {
  const code = 'total = 0\n\nfor numero in [2, 4, 6]:\n    total = total + numero\n\nprint(total)';
  const frames = simulate('python', code);
  assert.deepEqual(frames.filter(s => s.line === 1 || s.line === 4).map(s => [s.env.numero, s.env.total]),
    [[undefined, 0], [2, 2], [4, 6], [6, 12]]);
  assert.equal(frames.at(-1).out, '12');
  assert.equal(simulate('python', code.replace('4, 6', '5, 9')).at(-1).out, '16');
  assert.equal(frames[nextPause(frames, 0, [4])].env.total, 2);
  assert.equal(nextPause(frames, 0, []), frames.length - 1);
});

test('references have stable identities and snapshots cannot change retroactively', () => {
  const frames = simulate('python', 'items = [5, 6]\nalias = items\nalias[0] = 9\ncaja = {"uds": items[0]}\nprint(caja["uds"])');
  assert.equal(frames.at(-1).out, '9');
  assert.equal(frames.at(-1).refs.items, frames.at(-1).refs.alias);
  assert.deepEqual(frames[1].env.items, [5, 6]);
  assert.deepEqual(frames[2].env.items, [9, 6]);
});

test('recursive calls enter and leave frames', () => {
  const frames = simulate('python', samples.factorial.code);
  assert.ok(frames.some(s => s.stack.length >= 4));
  assert.equal(frames.at(-1).out, '24');
  assert.equal(frames.at(-1).stack.length, 1);
});

test('SQL filters real rows, HTTP models a local lookup without network calls', () => {
  assert.equal(simulate('sql', 'SELECT id FROM pedidos WHERE total > 40').at(-1).out, 'id\n3');
  assert.match(simulate('http', 'GET /pedidos/2').at(-1).out, /200 OK/);
  assert.match(simulate('http', 'GET /pedidos/99').at(-1).out, /404/);
});

test('unsupported operations fail locally and trace work is bounded', () => {
  for (const code of ['import os', 'while True:\n  print(1)', 'print(globalThis)', 'x = [0]\nx[0] = x',
    'for i in range(900000):\n  print(i)', 'def f(x):\n  return f(x)\nprint(f(1))']) {
    assert.ok(simulate('python', code).at(-1).error, code);
  }
  assert.ok(simulate('sql', 'DROP TABLE pedidos').at(-1).error);
  assert.ok(simulate('http', 'GET https://example.org').at(-1).error);
});

test('every debugging task starts broken and passes with a tested correction', () => {
  const fixes = ['print(precio)', 'precio * cantidad', 'len(datos) - 1', '>= 30', 'suma = suma + n',
    'vista = contador', 'return x * 2', 'precio - descuento'];
  assert.equal(bugs.length, 8);
  for (const [i, task] of bugs.entries()) {
    assert.equal(check(task, task.code).ok, false, task.name);
    const fixed = task.code.replace(task.wrong, fixes[i]);
    assert.equal(check(task, fixed).ok, true, task.name);
    assert.equal(check(task, 'print(0)').ok, false);
  }
});
