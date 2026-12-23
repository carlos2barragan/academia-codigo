const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

test('Notas guarda texto plano por usuario y se mantiene dentro de la pantalla', () => {
  const elements = {};
  function element(id) {
    return elements[id] ||= {
      style: {}, setAttribute() {}, focus() {}, querySelector: element,
      offsetWidth: 300, offsetHeight: 300, setPointerCapture() {},
      addEventListener(type, fn) { this[type] = fn; },
    };
  }
  const storage = new Map();
  const profile = element('#user .who-name');
  profile.textContent = 'ana';
  let refresh;
  vm.runInNewContext(fs.readFileSync(require.resolve('../public/notas.js'), 'utf8'), {
    document: { querySelector: element, createElement: element, body: { append() {} } },
    window: { innerWidth: 800, innerHeight: 600, addEventListener() {} },
    MutationObserver: class { constructor(fn) { refresh = fn; } observe() {} },
    localStorage: { getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v) }
  });
  const toggle = element('#abrir-notas');
  const note = element('aside');
  const editor = element('textarea');
  toggle.click();
  assert.equal(note.hidden, false);
  editor.value = '<b>apunte</b>\n  código';
  editor.input();
  const handle = element('.notas-mover');
  handle.pointerdown({ button: 0, pointerId: 1, clientX: 10, clientY: 10 });
  handle.pointermove({ pointerId: 1, clientX: -990, clientY: 990 });
  assert.equal(note.style.left, '0px');
  assert.equal(note.style.top, '300px');
  profile.textContent = '';
  refresh();
  assert.equal(note.hidden, true);
  assert.equal(editor.value, '');
  profile.textContent = 'bea';
  refresh();
  toggle.click();
  assert.equal(editor.value, '');
  profile.textContent = 'ana';
  refresh();
  toggle.click();
  assert.equal(editor.value, '<b>apunte</b>\n  código');
});
