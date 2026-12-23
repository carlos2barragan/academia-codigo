// La voz de las lecciones de inglés: qué trozos lee la voz en inglés y cómo se encadenan.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { partes } = require('../public/voz');

test('voz: lee siglas, lenguajes y comparaciones en español, también sin conexión', () => {
  const dichas = [];
  const local = { name: 'Sabina', lang: 'es-MX', localService: true };
  const natural = { name: 'Salome Online (Natural)', lang: 'es-CO', localService: false };
  const ctx = {
    SpeechSynthesisUtterance: function (text) { this.text = text; },
    speechSynthesis: { speak: (u) => dichas.push(u), cancel() {}, getVoices: () => [local, natural] },
  };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'voz.js'), 'utf8'), ctx);
  const frase = 'En C# y C++ revisa si total >= 10. Usa SQL y AWS.';
  ctx.decir(frase, 'es', 0.85);
  assert.equal(dichas[0].text, 'En ce sharp y ce más más revisa si total mayor o igual que 10. Usa ese cu ele y a doble u ese.');
  assert.equal(dichas[0].voice, natural);
  dichas[0].onerror({ error: 'network' });
  assert.equal(dichas[1].text, dichas[0].text);
  assert.equal(dichas[1].voice, local);
  assert.equal(dichas[1].rate, 0.85);
  ctx.decir(frase, 'en');
  assert.equal(dichas[2].text, frase);
});

const enIngles = (frase) => partes(frase).filter((p) => p.idioma === 'en').map((p) => p.texto.replace(/[^\p{L}']+$/u, ''));

test('voz: las palabras en inglés de un subtítulo van con la voz en inglés', () => {
  assert.deepEqual(enIngles('En inglés, ser y estar son el mismo verbo: to be.'), ['to be']);
  assert.deepEqual(enIngles('I va con am. He, she, it y una sola persona o cosa van con is.'), ['I', 'am. He, she, it', 'is']);
  assert.deepEqual(enIngles('You, we, they y varias personas o cosas van con are.'), ['You, we, they', 'are']);
  assert.deepEqual(enIngles('from dice de dónde es alguien: from Peru, de Perú.'), ['from', 'from Peru']);
  assert.deepEqual(enIngles('Para negar, pon not detrás de am, is o are.'), ['not', 'am, is', 'are']);
});

test('voz: "he", "a", "no" o "me" en una frase española se quedan en español', () => {
  for (const frase of ['No adivines el tiempo: busca la pista en la frase.', 'El error más común va a salir aquí.', 'A veces se pierde el principio.', 'Si me dices que no, he terminado.']) {
    assert.deepEqual(enIngles(frase), [], frase);
  }
});

test('voz: los trozos juntos son exactamente el subtítulo', () => {
  const frase = 'Para preguntar: Did + sujeto + verbo base.';
  assert.equal(partes(frase).map((p) => p.texto).join(''), frase);
});

test('voz: los trozos suenan uno tras otro, y al silenciar no sigue ninguno', () => {
  const dichas = [];
  const ctx = {
    SpeechSynthesisUtterance: function (text) { this.text = text; },
    speechSynthesis: { speak: (u) => dichas.push(u), cancel() {}, getVoices: () => [] },
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'voz.js'), 'utf8'), ctx);

  let fin = 0;
  ctx.decirMezclado('I va con am.', 1, () => fin++);
  assert.equal(dichas.length, 1);
  while (dichas.length < 3) dichas.at(-1).onend();
  assert.equal(fin, 0);
  dichas.at(-1).onend();
  assert.equal(fin, 1);
  assert.deepEqual(dichas.map((u) => u.lang), ['en-US', 'es-ES', 'en-US']);

  ctx.decirMezclado('I va con am.', 1, () => fin++);
  ctx.silenciar();
  dichas.at(-1).onend(); // algunos navegadores avisan "terminó" también al cortar
  assert.equal(dichas.length, 4);
  assert.equal(fin, 1);
});
