// La aventura del código: los programas se ejecutan de verdad para que ninguna animación ni respuesta mienta.
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const { MUNDOS, PIEZAS, LIBROS } = require('../src/contenido/aventura/mundos');
const { LESSONS, CHALLENGES } = require('../src/servidor/catalogo');
const aventura = require('../src/servidor/aventura');
const ninos = require('../src/servidor/ninos');

const HOY = new Date(2026, 0, 10, 12);
const python = [['py', ['-3']], ['python3', []], ['python', []]].find(([cmd, pre]) => {
  try { execFileSync(cmd, [...pre, '-c', ''], { stdio: 'ignore' }); return true; } catch { return false; }
});
// Ejecuta de una vez todos los programas de Python y SQL (son nuestros, no del estudiante) y compila las líneas de "Arma".
const EJECUTOR = `
import ast, contextlib, io, json, sqlite3, sys
sys.stdin.reconfigure(encoding="utf-8")
salidas = []
for lang, codigo, tabla in json.load(sys.stdin):
    if lang == "sql":
        c = sqlite3.connect(":memory:"); c.executescript(tabla)
        salidas.append("\\n".join(str(f[0]) for f in c.execute(codigo)))
    elif lang == "sintaxis":
        ast.parse(codigo + (" pass" if codigo.rstrip().endswith(":") else "")); salidas.append("")
    else:
        s = io.StringIO()
        with contextlib.redirect_stdout(s): exec(codigo, {})
        salidas.append(s.getvalue().rstrip("\\n"))
print(json.dumps(salidas))
`;
function ejecutaJs(codigo) {
  const salida = [];
  vm.runInNewContext(codigo, { console: { log: (...x) => salida.push(x.join(' ')) } });
  return salida.join('\n');
}

test('aventura: mundos completos, piezas distintas y enlaces que existen', () => {
  assert.equal(MUNDOS.length, 10);
  assert.equal(PIEZAS.size, 60);
  const lecciones = new Set(LESSONS.lecciones.map((l) => l.id)), retos = new Set(CHALLENGES.map((c) => c.id));
  for (const m of MUNDOS) {
    assert.ok(lecciones.has(m.enlaces.leccion), m.id);
    if (m.enlaces.reto) assert.ok(retos.has(m.enlaces.reto), m.id);
    for (const campo of ['dibujo', 'hace', 'codigo']) assert.equal(new Set(m.piezas.map((p) => p[campo])).size, 6, `${m.id} ${campo}`);
    for (const juego of ['arma', 'sale']) {
      assert.equal(m[juego].length, 4);
      assert.equal(new Set(m[juego].map((r) => r.pieza)).size, 4, `${m.id} ${juego}: cada ronda practica otra pieza`);
      for (const r of m[juego]) assert.ok(PIEZAS.has(r.pieza), r.pieza);
    }
    for (const r of m.sale) assert.equal(new Set([r.bien, ...r.mal]).size, 4, r.codigo);
    for (const p of m.animacion.pasos) assert.ok(m.animacion.codigo[p.linea - 1]?.trim() && p.texto, m.id);
  }
});

test('aventura: lo que muestran las animaciones y las respuestas es lo que sale al ejecutar', { skip: !python }, () => {
  const casos = MUNDOS.flatMap((m) => [
    ...m.sale.map((r) => [m.lang, r.codigo, r.bien]),
    [m.lang, m.animacion.codigo.join('\n'), m.animacion.pasos.at(-1).sale.join('\n')],
    ...m.arma.map((r) => [{ python: 'sintaxis', sql: 'sql', javascript: 'js-sintaxis' }[m.lang], r.trozos.join(' '), null]),
  ]);
  const js = casos.filter(([l]) => l.startsWith('j')), otros = casos.filter(([l]) => !l.startsWith('j'));
  for (const [l, codigo, espera] of js) l === 'js-sintaxis' ? new vm.Script(codigo) : assert.equal(ejecutaJs(codigo), espera, codigo);
  const salidas = JSON.parse(execFileSync(python[0], [...python[1], '-I', '-c', EJECUTOR], { input: JSON.stringify(otros.map(([l, c]) => [l, c, LIBROS])), encoding: 'utf8', timeout: 20000 }));
  otros.forEach(([, codigo, espera], i) => { if (espera !== null) assert.equal(salidas[i], espera, codigo); });
});

test('aventura: guarda estrellas y repaso sin mezclarse con el inglés de los niños', () => {
  const db = {};
  const ids = MUNDOS[0].piezas.map((p) => p.id);
  assert.equal(aventura.anotar(db, { mundo: 'mensajes', juego: 'sale', aciertos: ids.slice(1), fallos: ids.slice(0, 1) }, HOY), 2);
  assert.equal(aventura.vista(db).mundos[0].estrellas.sale, 2);
  assert.deepEqual(aventura.pendientes(db, '2026-01-10'), [ids[0]]);
  assert.equal(db.ninos, undefined);
  assert.equal(aventura.anotar(db, { mundo: 'mensajes', juego: 'dilo', aciertos: ids, fallos: [] }, HOY), null);
  assert.equal(aventura.anotar(db, { mundo: 'animales', juego: 'toca', aciertos: ['animales:dog'], fallos: [] }, HOY), null);
  assert.equal(ninos.anotar(db, { mundo: 'mensajes', juego: 'toca', aciertos: ids, fallos: [] }, HOY), null);
});
