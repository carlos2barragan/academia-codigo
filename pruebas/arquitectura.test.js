const test = require('node:test');
const assert = require('node:assert/strict');
const { estilos, mostrarArquitectura } = require('../public/arquitectura.js');

test('each style pairs a concrete decision with a reason to reconsider it', () => {
  for (const estilo of estilos) {
    const main = { querySelector: () => ({}) };
    mostrarArquitectura(main, estilo.id);
    assert.match(main.innerHTML, /¿Por qué elegir este diseño\?/);
    assert.ok(main.innerHTML.includes(estilo.motivo));
    assert.ok(main.innerHTML.includes(estilo.alternativa));
    assert.ok(main.innerHTML.includes(estilo.limite));
  }
});

test('arquitectura: cada estilo guía un pedido de principio a fin y permite volver', () => {
  assert.ok(estilos.length >= 5);
  const elementos = {};
  const main = { querySelector: selector => elementos[selector] ??= {} };
  for (const estilo of estilos) {
    mostrarArquitectura(main, estilo.id);
    assert.ok(main.innerHTML.includes(estilo.nombre));
    const anterior = elementos['.arq-atras'], siguiente = elementos['.arq-avanza'];
    assert.equal(anterior.disabled, true);
    for (const [nombre, texto] of estilo.pasos) {
      assert.ok(elementos['.arq-plano'].innerHTML.includes(nombre));
      assert.ok(elementos['.arq-paso'].innerHTML.includes(texto));
      siguiente.onclick();
    }
    assert.ok(elementos['.arq-paso'].innerHTML.includes(estilo.pasos[0][1]));
    siguiente.onclick();
    anterior.onclick();
    assert.equal(anterior.disabled, true);
  }
});

test('cada paso explica su defensa y cada diseño propone un incidente', () => {
  for (const estilo of estilos) {
    const elementos = {};
    const main = { querySelector: s => elementos[s] ??= {} };
    mostrarArquitectura(main, estilo.id);
    assert.match(main.innerHTML, /Reto de seguridad/);
    for (const [nombre,,, , defensa] of estilo.pasos) {
      assert.ok(defensa?.length > 35, nombre);
      assert.ok(elementos['.arq-paso'].innerHTML.includes(defensa));
      assert.match(elementos['.arq-plano'].innerHTML, /aria-pressed="true"/);
      elementos['.arq-avanza'].onclick();
    }
    elementos['.arq-plano'].onclick({target:{closest:()=>({dataset:{paso:'2'}})}});
    assert.ok(elementos['.arq-paso'].innerHTML.includes(estilo.pasos[2][1]));
  }
});

function openLab(id) {
  const nodes = {};
  const querySelector = key => nodes[key] ??= { dataset: {}, focus() {} };
  const main = { querySelector };
  mostrarArquitectura(main, id);
  return { main, get: querySelector };
}

test('nine shop designs link each diagram node to a grounded source line', () => {
  assert.deepEqual(new Set(estilos.map(s => s.id)), new Set([
    'modular','capas','hexagonal','servicios','eventos','mvc','clean','serverless','cqrs'
  ]));
  for (const style of estilos) {
    const { main, get } = openLab(style.id);
    const { files, question, target, explanation, error, fix } = style.lab;
    assert.equal(new Set(files.map(f => f[0])).size, style.pasos.length);
    assert.ok(files[target] && question && explanation && error && fix);
    for (const [i, [path, why, code, line]] of files.entries()) {
      assert.match(path, /\//);
      assert.ok(why.length > 35 && code.split('\n')[line - 1]?.trim(), path);
      assert.ok(main.innerHTML.includes('data-file="' + i + '"'));
      get('.arq-tree').onclick({ target: { closest: () => ({dataset: {file: String(i)}}) } });
      assert.equal(get('.arq-path').textContent, path);
      assert.equal(get('.arq-why').textContent, why);
      assert.ok(get('.arq-source').innerHTML.includes('<mark>'));
      assert.ok(get('.arq-paso').innerHTML.includes(style.pasos[i][1]));
    }
  }
});

test('practice gives feedback and recall hides the solution until comparison', () => {
  const { get } = openLab('hexagonal');
  const { target, explanation, files } = estilos.find(s => s.id === 'hexagonal').lab;
  const choose = i => get('.arq-choices').onclick({target:{closest:()=>({dataset:{choice:String(i)}})}});
  choose((target + 1) % files.length);
  assert.match(get('.arq-feedback').textContent, /Intenta/);
  choose(target);
  assert.ok(get('.arq-feedback').textContent.includes(explanation));
  get('.mode-blurting').onclick();
  assert.equal(get('.arq-reference').hidden, true);
  get('.arq-memory').value = '<img> ' + files[0][0];
  get('.arq-check').onclick();
  assert.equal(get('.arq-solution').hidden, false);
  assert.ok(get('.arq-solution').textContent.includes(files[1][0]));
  get('.mode-diagrama').onclick();
  assert.equal(get('.arq-reference').hidden, false);
  assert.ok(get('.arq-memory').value.startsWith('<img>'));
});

test('rebuild the project by assigning every file to its folder', () => {
  for (const style of estilos) {
    const { get } = openLab(style.id);
    const folders = style.lab.files.map(([path]) => path.slice(0, path.lastIndexOf('/')));
    folders.forEach((folder, i) => { get('.folder-' + i).value = folder; });
    get('.folder-0').value = '';
    get('.arq-build').onclick();
    assert.match(get('.arq-result').textContent, /Revisa/);
    get('.folder-0').value = folders[0];
    get('.arq-build').onclick();
    assert.match(get('.arq-result').textContent, /Proyecto completo/);
  }
});
