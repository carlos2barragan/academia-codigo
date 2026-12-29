// Las cartas salen del texto de cada lección: no pueden perder contenido ni preguntar algo que no esté escrito.
const test = require('node:test');
const assert = require('node:assert/strict');
const { lecciones } = require('../src/contenido/lecciones/lessons');
const { cortar, preguntasDe, baraja, minutos, montar } = require('../public/cartas');

const limpio = (s) => s.replace(/\s+/g, ' ').trim();

test('ninguna lección pierde texto ni orden al cortarla en cartas', () => {
  for (const l of lecciones) {
    const cartas = cortar(l.cuerpo);
    let titulo = '';
    const unido = cartas.map((c) => {
      const cabecera = c.titulo && c.titulo !== titulo ? `## ${c.titulo}\n` : '';
      titulo = c.titulo;
      return cabecera + c.texto;
    }).join('\n');
    assert.equal(limpio(unido), limpio(l.cuerpo), l.id);
    for (const c of cartas) assert.equal((c.texto.match(/^~~~/gm) || []).length % 2, 0, `${l.id}: bloque de código partido`);
  }
});

test('un título dentro de un bloque de código no abre otra carta', () => {
  const cartas = cortar('## Uno\n~~~\n## comentario\n\nx = 1\n~~~\n## Dos\nFin.');
  assert.deepEqual(cartas.map((c) => c.titulo), ['Uno', 'Dos']);
  assert.match(cartas[0].texto, /## comentario\n\nx = 1/);
});

test('las cartas son cortas: un texto largo se reparte', () => {
  const parrafo = Array(40).fill('palabra').join(' ') + '.';
  const lista = Array.from({ length: 10 }, () => '- ' + Array(12).fill('dato').join(' ')).join('\n');
  assert.equal(cortar(`## A\n${parrafo}\n\n${parrafo}`).length, 2);
  assert.ok(cortar(`## A\n${lista}`).length >= 2);
});

test('cada pregunta tiene tres opciones distintas y su respuesta está escrita en la lección', () => {
  let conPregunta = 0;
  for (const l of lecciones) {
    const cartas = baraja(l);
    const preguntas = cartas.filter((c) => c.tipo === 'pregunta');
    if (preguntas.length) conPregunta++;
    for (const p of preguntas) {
      assert.equal(p.opciones.length, 3, l.id);
      assert.equal(new Set(p.opciones.map((o) => o.toLowerCase())).size, 3, l.id);
      assert.ok(p.opciones.includes(p.respuesta), l.id);
      const fuente = l.cuerpo + '\n' + l.clave.join('\n');
      assert.ok(fuente.includes(p.respuesta), `${l.id}: ${p.respuesta}`);
    }
    assert.deepEqual(baraja(l), cartas, `${l.id}: la baraja cambia y no se podría continuar`);
    assert.ok(minutos(cartas) >= 1);
  }
  assert.equal(conPregunta, lecciones.length);
});

test('las tablas y los comentarios del código se convierten en preguntas', () => {
  const tabla = preguntasDe({ titulo: 'T', texto: '| Opción | Qué hace |\n| --- | --- |\n| `-i` | Ignora mayúsculas |\n| `-n` | Pone el número |\n| `-c` | Cuenta las líneas |' }, []);
  assert.equal(tabla[0].respuesta.length > 0, true);
  assert.match(tabla[0].enunciado, /Qué hace/);
  const codigo = preguntasDe({ titulo: 'C', texto: '~~~\ncat a.txt   # todo el contenido\nhead a.txt  # las primeras líneas\ntail a.txt  # las últimas líneas\n~~~' }, []);
  assert.ok(['todo el contenido', 'las primeras líneas', 'las últimas líneas'].includes(codigo[0].respuesta));
});

function pantalla(opciones = {}) {
  const nodo = { style: { setProperty() {} }, focus() {}, getBoundingClientRect: () => ({ top: 200 }), scrollIntoView() {} };
  const root = { innerHTML: '', querySelector: () => nodo };
  const guardado = [], fin = [];
  const l = lecciones.find((x) => x.id === 'l-term-buscar');
  const pulsa = (accion) => root.onclick({ target: { closest: () => ({ dataset: { carta: accion } }) } });
  montar(root, l, { pinta: (s) => s, esc: (s) => s, inline: (s) => s, mascota: '', lee: () => opciones.leido ?? null,
    guarda: (v) => guardado.push(v), termina: async () => { fin.push(l.id); if (opciones.falla) throw new Error('sin red'); }, final: () => '<a>Reto</a>' });
  return { root, l, pulsa, guardado, fin, cartas: baraja(l) };
}

test('se avanza carta a carta, una pregunta fallada vuelve una vez y al final se marca leída', async () => {
  const { root, pulsa, cartas, guardado, fin } = pantalla();
  assert.match(root.innerHTML, /Empezar/);
  pulsa('sigue');
  let fallada = null;
  for (const c of cartas) {
    if (c.tipo === 'pregunta') {
      assert.doesNotMatch(root.innerHTML, /data-carta="sigue"/, 'no se puede saltar sin responder');
      const mala = !fallada && c.opciones.findIndex((o) => o !== c.respuesta);
      if (mala !== false) { fallada = c; pulsa('op' + mala); assert.match(root.innerHTML, /Casi/); }
      else { pulsa('op' + c.opciones.indexOf(c.respuesta)); assert.match(root.innerHTML, /¡Eso es!/); }
    }
    pulsa('sigue');
  }
  assert.match(root.innerHTML, /Otra vez/);
  pulsa('op' + fallada.opciones.indexOf(fallada.respuesta));
  assert.equal(fin.length, 0);
  await pulsa('sigue');
  assert.equal(fin.length, 1);
  assert.match(root.innerHTML, /Reto/);
  assert.equal(guardado.at(-1), '0', 'al terminar, la próxima vez empieza de cero');
});

test('decir «no lo sé» enseña la respuesta sin tratarlo como un error', () => {
  const { root, pulsa, cartas } = pantalla();
  pulsa('sigue');
  for (let n = 0; cartas[n].tipo !== 'pregunta'; n++) pulsa('sigue');
  pulsa('nose');
  assert.match(root.innerHTML, /Es la marcada en verde\. Te la pregunto otra vez/);
  assert.doesNotMatch(root.innerHTML, /Casi/);
});

test('se continúa donde se dejó y un dato guardado roto empieza de cero', () => {
  assert.match(pantalla({ leido: '3' }).root.innerHTML, /Seguir en la carta 3/);
  for (const roto of ['999', '-2', 'x', '1.5', 'null']) assert.match(pantalla({ leido: roto }).root.innerHTML, /Empezar/);
});

test('si no se puede guardar el final, se avisa y se puede reintentar', async () => {
  const { root, pulsa, cartas, fin } = pantalla({ falla: true });
  pulsa('sigue');
  for (const c of cartas) {
    if (c.tipo === 'pregunta') pulsa('op' + c.opciones.indexOf(c.respuesta));
    await pulsa('sigue');
  }
  assert.match(root.innerHTML, /sin red/);
  await pulsa('termina');
  assert.equal(fin.length, 2);
});
