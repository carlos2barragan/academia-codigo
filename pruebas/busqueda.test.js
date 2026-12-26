const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync(require.resolve('../public/lessons-ui.js'), 'utf8');

test('short sections preserve the introduction, code and a per-account bookmark', () => {
  const saved = new Map();
  const ctx = {window:{forjaEN:true}, localStorage:{
    getItem:k => saved.get(k), setItem:(k,v) => saved.set(k,v)
  }};
  const render = vm.runInNewContext(source + '\nreadingSteps', ctx);
  const body = '<p>Intro</p><h2>A</h2><pre>1</pre><h2>B</h2><p>2</p>';
  assert.match(render(body,'ana','test'), /^<p>Intro<\/p><details open/);
  ctx.saveReadingStep('ana','test',1);
  assert.match(render(body,'ana','test'), /<pre>1<\/pre><\/details><details open/);
  assert.match(render(body,'bob','test'), /^<p>Intro<\/p><details open/);
  assert.equal(render('<p>Short</p>','ana','test'), '<p>Short</p>');
});

async function catalog(en = false) {
  const lessons = [
    { id: 'a', titulo: 'Cafetería', resumen: 'Suma de ventas', leida: true },
    { id: 'b', titulo: 'Precios', resumen: 'Venta sin impuestos', leida: false },
  ].map(l => ({ ...l, grupo: 'py', min: 5 }));
  const rows = lessons.map(l => ({ textContent: l.titulo + ' ' + l.resumen, classList: { contains: () => l.leida } }));
  const group = { querySelector: () => ({ textContent: 'Python' }), querySelectorAll: () => rows };
  const input = { value: '', focus() {} }, clear = {}, unread = {}, status = {};
  const elements = { '.buscar-clase input': input, '.limpiar-clase': clear, '.solo-pendientes': unread, '.resultado-busqueda': status };
  const main = { querySelector: key => elements[key] || {}, querySelectorAll: () => [group] };
  const context = {
    main, document: {}, nav() {}, esc: String,
    window: { forjaEN: en, estudio: { guia: '', plan() {} }, mostrarFundamentosWeb() {} },
    api: async () => ({ lecciones: lessons, grupos: [{ id: 'py', nombre: 'Python' }] }),
  };
  await vm.runInNewContext(source + '\nlessonsPage()', context);
  return { input, clear, unread, status, main, rows, group };
}

test('Lesson search combines group, summary and accent-insensitive title in any order', async () => {
  const { input, clear, rows, status, group } = await catalog();
  input.value = 'ventas  PYTHON cafe';
  input.oninput();
  assert.deepEqual(rows.map(r => r.hidden), [false, true]);
  assert.match(status.textContent, /1 clase encontrada/);
  input.value = 'missing';
  input.oninput();
  assert.equal(group.hidden, true);
  assert.match(status.textContent, /Prueba/);
  clear.onclick();
  assert.equal(input.value, '');
  assert.deepEqual(rows.map(r => r.hidden), [false, false]);
});

test('Read progress remains visible and the pending filter uses actual lesson status', async () => {
  const { input, unread, rows, main, status } = await catalog(true);
  assert.match(main.innerHTML, /1 of 2 lessons read/);
  assert.match(main.innerHTML, /href="#\/leccion\/b"/);
  unread.checked = true;
  unread.onchange();
  assert.deepEqual(rows.map(r => r.hidden), [true, false]);
  assert.match(status.textContent, /1 lesson found/);
  input.value = 'Cafetería';
  input.oninput();
  assert.deepEqual(rows.map(r => r.hidden), [true, true]);
  unread.checked = false;
  unread.onchange();
  assert.deepEqual(rows.map(r => r.hidden), [false, true]);
});
