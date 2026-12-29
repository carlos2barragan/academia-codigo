// "Mueve la llama": los niveles se pueden ganar, los fallos se explican y el intérprete hace lo mismo que Python.
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const motor = require('../public/llama-motor');
const llama = require('../src/servidor/llama');
const aventura = require('../src/servidor/aventura');
const { LESSONS } = require('../src/servidor/catalogo');

const NIVELES = [...llama.NIVELES.values()];
const nivel = (n) => NIVELES[n - 1];
const solucion = (n) => n.solucion.python.join('\n');
const falla = (n, codigo) => motor.simula(nivel(n), codigo).error;
const HOY = new Date(2027, 0, 10, 12);
const python = [['py', ['-3']], ['python3', []], ['python', []]].find(([cmd, pre]) => {
  try { execFileSync(cmd, [...pre, '-c', ''], { stdio: 'ignore' }); return true; } catch { return false; }
});

test('llama: el laberinto tiene los 10 niveles pedidos, con datos completos', () => {
  assert.deepEqual(NIVELES.map((n) => n.concepto.split(' ')[0]), ['Secuencias', 'Secuencias', 'Variables', 'Decisiones', 'Decisiones', 'Bucles', 'Bucles', 'Bucles', 'Funciones', 'Funciones']);
  const lecciones = new Set(LESSONS.lecciones.map((l) => l.id));
  for (const n of NIVELES) {
    assert.ok(lecciones.has(n.leccion), n.id);
    assert.equal(n.explica.length, 2, n.id);
    assert.ok(n.pistas.length >= 2 && n.objetivo && n.inicial.python, n.id);
    for (const o of n.ordenes) assert.ok(motor.ORDENES.includes(o.replace(/\(.*/, '')), o);
    for (const m of n.mapas) {
      const todo = m.filas.join('');
      assert.equal(new Set(m.filas.map((f) => f.length)).size, 1, `${n.id}: filas del mismo ancho`);
      assert.match(todo, /^[#.AMo]+$/);
      assert.equal(todo.split('A').length, 2); assert.equal(todo.split('M').length, 2);
      assert.ok(motor.DIRECCIONES.includes(m.direccion));
      // Todo el borde es pared: la llama no puede salir del mapa.
      assert.match(m.filas[0] + m.filas.at(-1) + m.filas.map((f) => f[0] + f.at(-1)).join(''), /^#+$/);
    }
  }
});

for (const n of NIVELES) {
  test(`llama: ${n.id} se gana con su solución, con 3 estrellas, y no con el código inicial`, () => {
    const r = motor.simula(n, solucion(n));
    assert.equal(r.error, null);
    assert.equal(r.mapas.length, n.mapas.length);
    assert.equal(motor.estrellas(n, { lineas: r.lineas, pistas: 0 }), 3);
    for (const m of r.mapas) assert.ok(m.pasos.length <= 60, 'la animación no se hace larga');
    assert.equal(motor.simula(n, n.inicial.python.join('\n')).ok, false);
  });
}

test('llama: un fallo dice la línea y la causa, y la llama se queda donde ocurrió', () => {
  const r = motor.simula(nivel(1), 'avanzar()\navanzar()\navanzar()\ngirar_derecha()');
  assert.deepEqual(r.error, { linea: 3, texto: 'La llama chocó: hay una pared al este.', tipo: 'choque' });
  const { x, y, accion } = r.mapas[0].pasos.at(-1);
  assert.deepEqual([x, y, accion], [3, 1, 'choca']);
  assert.match(falla(1, 'avanzar()').texto, /no está en la fragua/);
  assert.match(falla(2, solucion(nivel(2)).replace('recoger()\n', '')).texto, /falta 1 brasa/);
  assert.match(falla(2, 'recoger()').texto, /no hay ninguna brasa/);
  assert.match(falla(1, 'avansar()').texto, /¿Querías escribir `avanzar\(\)`\?/);
  assert.match(falla(1, 'hay_pared()').texto, /no está disponible/);
  assert.match(falla(1, 'avanzar').texto, /paréntesis/);
  assert.match(falla(1, 'if True\n    avanzar()').texto, /dos puntos/);
  assert.match(falla(1, 'if True:\navanzar()').texto, /cuatro espacios/);
  assert.match(falla(3, 'avanzar(4)\ngirar_derecha()\navanzar(3)\ngirar_derecha()\navanzar(2)\ngirar_derecha()\navanzar(1)').texto, /practica las variables/);
});

test('llama: los bucles infinitos y los programas enormes se detienen enseguida', () => {
  const inicio = Date.now();
  for (const codigo of ['while True:\n    girar_derecha()', 'while True:\n    pass', 'def f():\n    f()\nf()', 'def f():\n    f() + f()\nf()', 'for i in range(999999999):\n    pass', 'avanzar('.repeat(400), `x = 1${' + 1'.repeat(900)}\nwhile x:\n    x = x * x`]) assert.ok(falla(8, codigo), codigo.slice(0, 30));
  assert.equal(falla(8, 'while True:\n    girar_derecha()').tipo, 'infinito');
  assert.ok(falla(8, 'avanzar()\n'.repeat(1000)));
  assert.ok(Date.now() - inicio < 1000);
});

test('llama: el código del jugador nunca llega a JavaScript', () => {
  for (const codigo of ['constructor()', '__proto__', 'x = constructor', 'toString()', 'x.y', 'import os', 'eval(1)', 'process', 'avanzar()()', 'x = [1]']) assert.ok(falla(1, codigo), codigo);
  assert.equal(motor.simula(nivel(1), 'avanzar()', 'constructor').ok, false);
  assert.match(motor.simula(nivel(1), 'Avanzar();', 'csharp').error.texto, /todavía no está disponible/);
});

// El mismo programa en Python de verdad, con las cinco órdenes imitadas, debe dejar el mismo rastro.
const COMPARA = `
import json, sys
sys.stdin.reconfigure(encoding="utf-8")
def corre(codigo, filas, dir):
    m = {"d": dir}; brasas = set()
    for y, f in enumerate(filas):
        for x, c in enumerate(f):
            if c == "A": m["x"], m["y"] = x, y
            if c == "M": meta = (x, y)
            if c == "o": brasas.add((x, y))
    rastro = []
    foto = lambda: rastro.append([m["x"], m["y"], m["d"], len(brasas)])
    def delante():
        dx, dy = [(0, -1), (1, 0), (0, 1), (-1, 0)][m["d"]]
        return m["x"] + dx, m["y"] + dy
    def hay_pared():
        x, y = delante(); return filas[y][x] == "#"
    def avanzar(pasos=1):
        for _ in range(pasos):
            if hay_pared(): raise Exception("pared")
            m["x"], m["y"] = delante(); foto()
    def gira(n):
        m["d"] = (m["d"] + n) % 4; foto()
    def recoger():
        brasas.remove((m["x"], m["y"])); foto()
    g = dict(avanzar=avanzar, hay_pared=hay_pared, recoger=recoger, girar_izquierda=lambda: gira(3), girar_derecha=lambda: gira(1))
    suyas = set(g)
    try: exec(codigo, g); bien = True
    except Exception: bien = False
    return [bien, rastro, {k: v for k, v in g.items() if k not in suyas and isinstance(v, (int, float))}]
print(json.dumps([corre(*x) for x in json.load(sys.stdin)]))
`;
const PROGRAMAS = [
  'x = 7 // 2\ny = -7 // 2\nz = -7 % 3\nw = 7 % -3\nq = 2 + 3 * 4 - 1\nr = (2 + 3) * 4',
  'a = 1 < 2 < 3\nb = 3 > 2 > 2\nc = not 1 == 2\nd = not True and False\ne = 0 or 5\nf = 3 and 0',
  't = 0\nfor i in range(2, 9, 3):\n    t += i\nfor j in range(5, 0, -2):\n    t += j * 10',
  't = 0\nfor i in range(5):\n    if i == 1:\n        continue\n    if i == 3:\n        break\n    t += i',
  'x = 5\ndef f(x):\n    x = x + 1\n    return x * 2\ny = f(x)',
  'def f():\n    y = y + 1\ny = 1\nf()',
  'def f(n):\n    if n <= 1:\n        return 1\n    return n * f(n - 1)\nr = f(5)',
  'def f(n):\n    for i in range(9):\n        while True:\n            if i == n:\n                return i\n            break\nr = f(4)',
  'n = 0\nwhile n < 10:\n    n += 1\n    if n % 2 == 0:\n        continue\n    elif n > 6:\n        break\n    else:\n        girar_derecha()',
  'if hay_pared():\n    x = 1\nelif not hay_pared() and 2 > 1:\n    x = 2\nelse:\n    x = 3',
  'for i in range(0):\n    avanzar()\nx = 1 == True\ny = True + 2',
  'x = 1\nif x:  # comentario\n    x -= 3\n\n    x *= 2\ny = -x',
  'avanzar()\nx = 1\navanzar()\navanzar()\nx = 2',
  'x = 6 / 4\ny = 1.5 * 2 == 3',
  'def f():\n    pass\nf()\nf(1)', 'x = 1 / 0', 'x = z',
  'def uno():\n    girar_izquierda()\n    girar_izquierda()\ndef dos():\n    uno()\n    uno()\ndos()\nfor i in range(3): \n    dos()',
];
test('llama: el intérprete coincide con Python en las soluciones y en casos difíciles', { skip: !python && 'no hay Python' }, () => {
  const casos = [...NIVELES.map((n) => [n, solucion(n)]), ...PROGRAMAS.map((p) => [nivel(8), p])].flatMap(([n, codigo]) => n.mapas.map((m) => ({ n, codigo, m })));
  const [cmd, pre] = python;
  const reales = JSON.parse(execFileSync(cmd, [...pre, '-c', COMPARA], { input: JSON.stringify(casos.map(({ codigo, m }) => [codigo, m.filas, motor.DIRECCIONES.indexOf(m.direccion)])), encoding: 'utf8' }));
  casos.forEach(({ n, codigo, m }, i) => {
    const r = motor.simula({ ...n, mapas: [m], exige: null }, codigo).mapas[0];
    const [bien, rastro, variables] = reales[i];
    const nuestro = r.pasos.filter((p) => ['avanza', 'izquierda', 'derecha', 'recoge'].includes(p.accion)).map((p) => [p.x, p.y, p.dir, p.brasas.length]);
    assert.deepEqual(nuestro, rastro, codigo);
    assert.equal(!r.error || r.error.tipo === 'final', bien, codigo);
    assert.deepEqual(r.cajas, variables, codigo);
  });
});

test('llama: el servidor comprueba el programa, guarda la mejor marca y programa el repaso', () => {
  const db = { aventura: { estrellas: { cajas: { toca: 2 } }, palabras: {} } };
  const n = nivel(6);
  const juega = (codigo, pistas, fecha = HOY) => llama.anotar(db, { nivel: n.id, codigo, pistas }, fecha);
  assert.equal(juega('avanzar()', 0).ok, false);
  assert.equal(db.aventura.llama, undefined, 'fallar no guarda ni castiga');
  const largo = `${'avanzar()\n'.repeat(6)}girar_derecha()\n${'avanzar()\n'.repeat(4)}`;
  assert.equal(juega(largo, 2).estrellas, 1);
  assert.equal(db.aventura.llama[n.id].toca, '2027-01-11');
  assert.equal(juega(largo, 0).estrellas, 2);
  assert.equal(juega(solucion(n), 0).estrellas, 3);
  assert.equal(db.aventura.llama[n.id].toca, '2027-01-11', 'repetir el mismo día no aleja el repaso');
  assert.deepEqual(llama.vista(db, '2027-01-11').repaso, [n.id]);
  assert.equal(juega(largo, 0, new Date(2027, 0, 11, 12)).estrellas, 2);
  assert.deepEqual(db.aventura.llama[n.id], { estrellas: 3, caja: 1, toca: '2027-01-12' });
  assert.deepEqual(db.aventura.estrellas, { cajas: { toca: 2 } }, 'lo demás de Aventura no cambia');
  assert.equal(aventura.vista(db).mundos.length, 10);
  assert.ok(!JSON.stringify(llama.vista(db)).includes('solucion'));
  for (const malo of [{}, { nivel: 'x', codigo: '', pistas: 0 }, { nivel: '__proto__', codigo: '', pistas: 0 }, { nivel: n.id, codigo: 5, pistas: 0 }, { nivel: n.id, codigo: 'x', pistas: -1 }, { nivel: n.id, codigo: 'x' }]) assert.equal(llama.anotar(db, malo), null);
});
