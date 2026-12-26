const test = require('node:test');
const assert = require('node:assert/strict');
const { programar, ronda, hueco, montarMemoria } = require('../public/memoria');
const { lecciones } = require('../src/contenido/lecciones/lessons');
const dia = 86400000;
const ahora = 100 * dia;

test('las tarjetas vencidas van antes que las nuevas y se limita la sesión a tres', () => {
  const claves = ['A', 'B', 'C', 'D', 'E'];
  const datos = { 0: { fecha: ahora + dia }, 2: { fecha: ahora }, 4: { fecha: ahora - dia } };
  assert.deepEqual(ronda(claves, datos, ahora), [4, 2, 1]);
  assert.deepEqual(ronda(['A'], datos, ahora), []);
});

test('cada idea adapta el intervalo, sin subir de nivel al practicar antes de tiempo', () => {
  let estado;
  for (const [i, dias] of [1, 3, 7, 14, 30, 60, 60].entries()) {
    const fecha = estado?.fecha ?? ahora;
    estado = programar(estado, 'solo', fecha);
    assert.deepEqual(estado, { nivel: Math.min(6, i+1), fecha: fecha + dias * dia });
    assert.deepEqual(programar(estado, 'solo', fecha + 1), estado);
  }
  assert.deepEqual(programar(estado, 'pista', estado.fecha), { nivel: 5, fecha: estado.fecha + 30 * dia });
  assert.deepEqual(programar(estado, 'fallo', ahora), { nivel: 0, fecha: ahora + 600000 });
});

test('cada idea del catálogo tiene una pregunta con contexto en ambos niveles', () => {
  for (const l of lecciones) for (const frase of l.clave) for (const dificil of [true, false]) {
    const {antes, respuesta, despues} = hueco(frase, dificil);
    assert.equal(antes + respuesta + despues, frase);
    assert.match(respuesta, /[\p{L}\p{N}]/u, frase);
    assert.match(antes + despues, /[\p{L}\p{N}]/u, frase);
  }
});

test('la comparación muestra la diferencia y solo guarda el calendario cuando se confirma', async () => {
  const campo = { value: 'cuatro', focus() {} };
  const root = { querySelector: () => campo };
  const registro = {};
  const datos = [];
  const click = accion => root.onclick({target: {closest: () => ({dataset: {mem: accion}})}});
  montarMemoria(root, {id:'l-demo', clave:['Python utiliza sangría.']}, s => s, registro, async (i, estado) => {
    datos.push([i, estado]);
    if (datos.length === 1) throw Error();
  });
  await click('empezar');
  await click('comparar');
  assert.match(root.innerHTML, /primera diferencia está en «cuatro»/);
  assert.match(root.innerHTML, /<mark>/);
  assert.equal(datos.length, 0);
  await click('fallo');
  assert.match(campo.textContent, /guardar/);
  assert.deepEqual(registro, {});
  await click('fallo');
  assert.equal(datos[1][0], 0);
  assert.deepEqual(Object.keys(datos[1][1]).sort(), ['fecha', 'nivel']);
  assert.equal(registro['l-demo'][0].nivel, 0);
  assert.match(root.innerHTML, /10 min/);
});
