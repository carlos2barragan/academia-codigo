const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

function mount(storage = new Map()) {
  const elements = {};
  function element(id) {
    return elements[id] ||= {
      classList: { toggle() {} }, children: [], replaceChildren(...items) { this.children = items; }, style: {}, setAttribute() {}, focus() {}, querySelector: element,
      offsetWidth: 300, offsetHeight: 300, setPointerCapture() {},
      addEventListener(type, fn) { this[type] = fn; },
    };
  }

  // Los elementos del historial se anidan: su texto es el suyo y el de los que llevan dentro.
  const nuevo = () => {
    const hijos = [];
    let texto = '';
    return { append(...x) { hijos.push(...x); }, set textContent(t) { texto = t; }, get textContent() { return [texto, ...hijos.map((h) => h.textContent)].join('\n'); } };
  };

  const profile = element('#user .who-name');
  profile.textContent = 'ana';
  let refresh;
  vm.runInNewContext(fs.readFileSync(require.resolve('../public/notas.js'), 'utf8'), {
    document: { querySelector: element, createElement: (tag) => (tag === 'aside' ? element(tag) : nuevo()), body: { append() {} } },
    window: { innerWidth: 800, innerHeight: 600, addEventListener() {} },
    MutationObserver: class { constructor(fn) { refresh = fn; } observe() {} },
    localStorage: { getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v) }
  });
  const toggle = element('#abrir-notas');
  const note = element('aside');
  const editor = element('textarea');
  return { element, toggle, note, editor, profile, refresh };
}

test('Notas guarda texto plano por usuario y se mantiene dentro de la pantalla', () => {
  const { element, toggle, note, editor, profile, refresh } = mount();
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

for (const action of ['.finish', '.new-note']) {
  test('Blurting conserva el repaso con ' + action, () => {
    const storage = new Map([['forja:ana:notas-personales', 'Código']]);
    const { element, editor } = mount(storage);
    assert.equal(editor.value, 'Código');
    element('.topic').value = 'Variables';
    element('.recall').click();
    assert.equal(editor.hidden, true);
    element('.answer').value = 'Mi recuerdo';
    element('.answer').input();
    const next = mount(storage).element;
    assert.equal(next('textarea').hidden, true);
    next('.compare').click();
    assert.equal(next('textarea').hidden, false);
    next('.correction').value = 'Faltó el tipo';
    next(action).click();
    assert.equal(next('textarea').value, '');
    next('.new-note').click();
    const reload = mount(storage).element;
    assert.equal(reload('textarea').value, '');
    assert.equal(reload('.history').children.length, 1);
    for (const value of ['Variables', 'Código', 'Mi recuerdo', 'Faltó el tipo'])
      assert.ok(reload('.history').children[0].textContent.includes(value));
  });
}
