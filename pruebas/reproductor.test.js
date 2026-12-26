// El reproductor de lecciones con voz, con un navegador de mentira: reloj y voz avanzan a mano.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const VIDEO = [
  { titulo: 'Uno', codigo: 'I am a nurse.  # soy enfermera', subtitulos: ['primera frase', 'segunda frase'] },
  { titulo: 'Dos', codigo: 'He is busy.    # está ocupado', subtitulos: ['tercera frase'] },
];

function montar() {
  const elemento = (datos = {}) => {
    const oyentes = {};
    return {
      dataset: datos, textContent: '', innerHTML: '', value: 0, hidden: false, isConnected: true,
      addEventListener: (tipo, f) => { oyentes[tipo] = f; },
      setAttribute() {},
      lanza(tipo) { oyentes[tipo]({ currentTarget: this, target: this }); },
    };
  };
  const nodos = new Map();
  const capitulos = VIDEO.map((_, i) => elemento({ cap: String(i) }));
  const caja = elemento();
  caja.querySelector = (s) => nodos.get(s) || nodos.set(s, elemento()).get(s);
  caja.querySelectorAll = () => capitulos;

  const voz = { dichas: [], cortes: 0, terminar: null };
  const ingles = [];
  let ahora = 0, cuadro = null;
  const ctx = {
    window: { speechSynthesis: true },
    speechSynthesis: { cancel: () => { voz.cortes++; voz.terminar = null; } },
    decir: (texto, idioma, rate, _locales, alTerminar) => { ctx.speechSynthesis.cancel(); voz.dichas.push({ texto, idioma, rate }); voz.terminar = alTerminar; },
    speak: (texto, rate) => ingles.push({ texto, rate }),
    decirMezclado: (texto, rate, alTerminar) => ctx.decir(texto, 'es', rate, false, alTerminar),
    silenciar: () => ctx.speechSynthesis.cancel(),
    performance: { now: () => ahora },
    requestAnimationFrame: (f) => { cuadro = f; },
    reduceMotion: () => false, pintaCodigo: (c) => c, esc: (s) => s, addEventListener() {},
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'public', 'recorrido.js'), 'utf8'), ctx);
  ctx.reproductor(caja, VIDEO, 'inglés');

  const q = (s) => caja.querySelector(s);
  return {
    html: caja.innerHTML, voz, ingles, q, capitulos,
    pulsa: (m) => q(`[data-m="${m}"]`).lanza('click'),
    // Avanza el reloj de la pantalla en pasos de 0,1 s.
    pasan(segundos) {
      for (let i = 0; i < segundos * 10 && cuadro; i++) { ahora += 100; const f = cuadro; cuadro = null; f(ahora); }
    },
    subtitulo: () => q('.subtitulo').textContent,
  };
}
const textos = (r) => r.voz.dichas.map((d) => d.texto);

test('reproductor: el subtítulo no cambia hasta que la voz termina de decirlo', () => {
  const r = montar();
  r.pulsa('voz'); r.pulsa('play'); r.pasan(8);
  assert.equal(r.subtitulo(), 'primera frase');
  assert.deepEqual(textos(r), ['primera frase']);
  r.voz.terminar(); r.pasan(0.5);
  assert.equal(r.subtitulo(), 'segunda frase');
  assert.deepEqual(textos(r), ['primera frase', 'segunda frase']);
});

test('reproductor: sin voz el reloj sigue a su ritmo', () => {
  const r = montar();
  r.pulsa('play'); r.pasan(3);
  assert.equal(r.subtitulo(), 'segunda frase');
  assert.equal(r.voz.dichas.length, 0);
});

test('reproductor: pausar calla la voz y al seguir repite el subtítulo actual', () => {
  const r = montar();
  r.pulsa('voz'); r.pulsa('play'); r.pasan(1);
  const antes = r.voz.cortes;
  r.pulsa('play');
  assert.ok(r.voz.cortes > antes);
  r.pulsa('play'); r.pasan(0.2);
  assert.deepEqual(textos(r), ['primera frase', 'primera frase']);
});

test('reproductor: mover la barra o pulsar un capítulo corta y dice el subtítulo de ese punto', () => {
  const r = montar();
  r.pulsa('voz'); r.pulsa('play'); r.pasan(0.5);
  const barra = r.q('input[type="range"]');
  const antes = r.voz.cortes;
  barra.value = 3; barra.lanza('input');
  assert.ok(r.voz.cortes > antes);
  r.pasan(0.3);
  assert.equal(r.voz.dichas.length, 1, 'mientras se arrastra no habla');
  barra.value = 3; barra.lanza('change'); r.pasan(0.2);
  assert.equal(textos(r).at(-1), 'segunda frase');
  r.capitulos[1].lanza('click'); r.pasan(0.2);
  assert.equal(textos(r).at(-1), 'tercera frase');
});

test('reproductor: la velocidad se aplica a la voz al momento, y también a "Oír en inglés"', () => {
  const r = montar();
  r.pulsa('voz'); r.pulsa('play'); r.pasan(0.5);
  r.pulsa('vel'); r.pasan(0.2);
  assert.deepEqual(r.voz.dichas.map((d) => [d.texto, d.idioma, d.rate]), [['primera frase', 'es', 1], ['primera frase', 'es', 1.5]]);
  r.pulsa('oir');
  assert.equal(r.ingles.length, 1);
  assert.equal(r.ingles[0].texto, 'I am a nurse.');
  assert.ok(Math.abs(r.ingles[0].rate - 1.35) < 1e-9);
});

test('reproductor: si la voz nunca avisa de que terminó, el video no se queda parado', () => {
  const r = montar();
  r.pulsa('voz'); r.pulsa('play'); r.pasan(40);
  assert.notEqual(r.subtitulo(), 'primera frase');
});

test('reproductor: muestra el guion completo y repite el capítulo actual', () => {
  const r = montar();
  assert.match(r.html, /Transcripción/);
  assert.match(r.html, /segunda frase/);
  r.capitulos[1].lanza('click');
  r.pasan(2);
  r.pulsa('play');
  r.pulsa('repetir');
  assert.equal(r.subtitulo(), 'tercera frase');
  assert.equal(r.q('.codigo-anim').innerHTML, '');
  r.pasan(1);
  assert.ok(r.q('.codigo-anim').innerHTML.length > 0);
});

test('las nuevas clases de Python incluyen ejemplos, vídeo y repaso', () => {
  const { lecciones } = require('../src/contenido/lecciones/lessons');
  const videos = require('../public/clases-python');
  assert.equal(Object.keys(videos).length, 3);
  for (const [id, caps] of Object.entries(videos)) {
    const l = lecciones.find(x => x.id === id);
    assert.ok(l.clave.length >= 3 && l.cuerpo.includes('~~~'));
    assert.equal(caps.length, 4);
    for (const c of caps) assert.ok(c.codigo && c.titulo && c.subtitulos.length >= 2);
  }
});
