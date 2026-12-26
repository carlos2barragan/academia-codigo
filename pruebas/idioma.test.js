const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

test('English navigation and lesson prose preserve code and Spanish defaults', async () => {
  const node = (data, protectedText = false) => ({
    nodeType: 3, data, isConnected: true, parentElement: { closest: () => protectedText }
  });
  const nodes = [node(' Inicio '), node('Una lección de prueba'), node('Inicio', true)];
  const document = {documentElement: {}, body: {nodeType: 1, childNodes: nodes, getAttribute: () => null},
    addEventListener() {}, querySelector: () => null};
  const window = {Translator: {availability: async () => 'available',
    create: async () => ({translate: async () => 'A sample lesson'})}};
  const ctx = {window, document, localStorage: {getItem: () => 'en'}, console,
    MutationObserver: class { observe() {} }};
  vm.runInNewContext(fs.readFileSync('public/idioma.js','utf8'), ctx);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(document.documentElement.lang, 'en');
  assert.deepEqual(nodes.map(n => n.data), [' Home ', 'A sample lesson', 'Inicio']);
  ctx.localStorage.getItem = () => null;
  vm.runInNewContext(fs.readFileSync('public/idioma.js','utf8'), ctx);
  assert.equal(document.documentElement.lang, 'es');
  assert.equal(window.forjaEN, false);
});
