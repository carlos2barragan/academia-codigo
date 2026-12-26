const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const leccion = {
  id: 'l-ejemplo', titulo: 'Compras <h1>', resumen: 'Total del pedido',
  cuerpo: '## Ejemplo\n~~~\nprint("café")\n~~~\n<script>mal()</script>',
  clave: ['Suma todos los importes.', 'Una bebida cuesta cuatro pesos.']
};

function montar(storage = new Map(), usuario = 'ana', l = leccion) {
  const nodos = {};
  const q = selector => nodos[selector] ??= { value: '', checked: false, focus() {} };
  const root = { querySelector: q };
  const archivos = [];
  const contexto = {
    window: {}, state: { usuario }, location: { origin: 'https://forja.test' },
    esc: s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'),
    localStorage: { getItem: k => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v) },
    document: { createElement: () => ({ click() {} }) },
    URL: { createObjectURL: blob => archivos.push(blob), revokeObjectURL() {} },
    setTimeout: fn => fn(), Blob
  };
  vm.createContext(contexto);
  for (const file of ['recorrido', 'lessons-ui', 'cuaderno']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'public', file + '.js'), 'utf8'), contexto);
  }
  contexto.window.montarCuaderno(root, l, contexto.esc);
  return { q, archivos, texto: q('[data-apunte]'), html: root.innerHTML };
}

test('los apuntes conservan la fuente por cuenta y lección, sin tocar el bloc global', () => {
  const storage = new Map([['forja:ana:notas-personales', 'original']]);
  const a = montar(storage);
  assert.match(a.html, /maxlength="4000"/);
  a.texto.value = 'Repasar la suma';
  a.q('[data-citar]').onclick();
  assert.match(a.texto.value, /Repasar la suma[\s\S]*https:\/\/forja.test\/#\/leccion\/l-ejemplo/);
  assert.equal(montar(storage).texto.value, a.texto.value);
  assert.equal(montar(storage, 'luis').texto.value, '');
  assert.equal(montar(storage, 'ana', { ...leccion, id: 'otra' }).texto.value, '');
  assert.equal(storage.get('forja:ana:notas-personales'), 'original');
});

test('la ficha incluye ejercicios y fuente sin depender de scripts ni compartir notas por defecto', async () => {
  const a = montar();
  a.texto.value = 'Privado <img src=x>';
  a.q('[data-ficha]').onclick();
  a.q('[data-incluir]').checked = true;
  a.q('[data-ficha]').onclick();
  a.q('[data-texto]').onclick();
  const [base, personal, txt] = await Promise.all(a.archivos.map(blob => blob.text()));
  assert.match(base, /href="https:\/\/forja.test\/#\/leccion\/l-ejemplo"/);
  assert.match(base, /<details>[\s\S]*Suma todos los importes/);
  assert.match(base, /<pre><code>print/);
  assert.doesNotMatch(base, /Privado|<script|<img|<link /i);
  assert.match(personal, /Privado &lt;img/);
  assert.doesNotMatch(personal, /<img/);
  assert.match(txt, /Privado <img src=x>/);
});

test('si no se puede guardar o la cita no cabe, conserva el texto y explica cómo seguir', () => {
  const a = montar({ get() { throw Error(); }, set() { throw Error(); } });
  a.texto.value = 'x'.repeat(4000);
  a.texto.oninput();
  assert.match(a.q('[role="status"]').textContent, /No se guardó/);
  a.q('[data-citar]').onclick();
  assert.equal(a.texto.value.length, 4000);
  assert.match(a.q('[role="status"]').textContent, /espacio/);
});
