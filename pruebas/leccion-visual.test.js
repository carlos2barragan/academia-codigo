// LecciónVisual: the engine and the data of every registered visual lesson.
const test = require('node:test');
const assert = require('node:assert/strict');
const { estadoEn, corregir, corregirPython, llamadasDe, rutasYaml, hojaHtml, avance, dibujo } = require('../public/leccion-visual');
const LECCIONES = { ...require('../public/visual-docker'), ...require('../public/visual-fundamentos'), ...require('../public/visual-fundamentos-2'),
  ...require('../public/visual-lista'), ...require('../public/visual-sql') };
const { ejecutar } = require('../src/ejecutores/runner');
const retosDe = (l) => [...l.modulos.map((m) => m.reto), l.proyecto?.reto].filter(Boolean);
const { LESSONS } = require('../src/servidor/catalogo');

const demo = {
  pasos: [
    { poner: { a: { clase: 'imagen', texto: 'web', fila: 0 } }, foco: ['a'] },
    { poner: { b: { clase: 'contenedor', texto: 'web1', fila: 1, estado: 'corriendo' } }, flechas: [{ de: 'a', a: 'b' }] },
    { poner: { b: { estado: 'parado' } } },
    { quitar: ['b'] },
  ],
};

test('el estado del diagrama se acumula paso a paso y se puede volver atrás', () => {
  assert.deepEqual([...estadoEn(demo, 0).piezas.keys()], ['a']);
  assert.equal(estadoEn(demo, 1).piezas.get('b').estado, 'corriendo');
  const parado = estadoEn(demo, 2);
  assert.equal(parado.piezas.get('b').estado, 'parado');
  assert.equal(parado.piezas.get('b').texto, 'web1');
  assert.equal(parado.flechas.length, 1);
  assert.equal(estadoEn(demo, 3).flechas.length, 0, 'una flecha sin destino desaparece');
  assert.equal(estadoEn(demo, 1).piezas.get('b').estado, 'corriendo', 'volver atrás no arrastra el futuro');
});

test('YAML: lee rutas con cualquier sangría válida y rechaza la inválida', () => {
  const ok = 'services:\n    web:\n        build: . # aquí\n        ports: ["8080:80"]\nvolumes:\n    datos:\n';
  assert.deepEqual(rutasYaml(ok).rutas, ['services=', 'services.web=', 'services.web.build=.', 'services.web.ports=8080:80', 'volumes=', 'volumes.datos=']);
  assert.deepEqual(rutasYaml('ports:\n  - "8080:80"\n').rutas, ['ports=', 'ports=8080:80']);
  assert.match(rutasYaml('services:\n\tweb:').error, /espacios/);
  assert.match(rutasYaml('services:\n  web:\n    build: .\n      ports:').error, /línea 4/);
  assert.match(rutasYaml('services:\n    web:\n  db:').error, /línea 3/);
});

for (const [id, l] of Object.entries(LECCIONES)) {
  test(`${id}: existe como lección y cumple la estructura`, () => {
    assert.ok(LESSONS.lecciones.some((x) => x.id === id));
    assert.ok(l.titulo && l.gancho);
    assert.ok(l.modulos.length >= 1 && l.modulos.length <= 5);
    assert.equal(new Set(l.modulos.map((m) => m.id)).size, l.modulos.length);
    l.modulos.forEach((m, i) => {
      const frases = m.explicacion.split(/[.!?](?:\s|$)/).filter((x) => x.trim()).length;
      assert.ok(frases <= 3, `${m.id}: ${frases} frases`);
      assert.ok(m.clave && m.error.mensaje && m.error.causa && m.error.solucion && m.hoja.length, m.id);
      if (l.modulos.length > 1) assert.equal(m.reto.tipo, i % 2 ? 'arregla' : 'escribe', `${m.id}: los retos se alternan`);
    });
  });

  test(`${id}: cada paso apunta a líneas y piezas que existen`, () => {
    for (const m of l.modulos) {
      const usadas = new Set();
      m.pasos.forEach((p, n) => {
        const bloque = m.codigo[p.bloque || 0];
        const lineas = bloque.texto.split('\n');
        for (const x of [p.linea].flat()) { assert.ok(lineas[x - 1]?.trim(), `${m.id} paso ${n + 1}: línea ${x}`); usadas.add(`${p.bloque || 0}:${x}`); }
        assert.ok(p.explicacion, `${m.id} paso ${n + 1}`);
        const { piezas } = estadoEn(m, n);
        for (const f of p.flechas || []) assert.ok(piezas.has(f.de) && piezas.has(f.a), `${m.id} paso ${n + 1}: ${f.de}→${f.a}`);
        for (const f of p.foco || []) assert.ok(piezas.has(f), `${m.id} paso ${n + 1}: foco ${f}`);
        for (const [k, z] of piezas) assert.ok(z.cubre || (z.clase && z.texto && z.fila >= 0), `${m.id}: pieza ${k}`);
      });
      assert.ok(m.pasos.some((p) => p.salida), `${m.id}: sin salida`);
      assert.ok(usadas.size >= 3, m.id);
    }
  });

  test(`${id}: las piezas no se pisan ni se salen del dibujo`, () => {
    for (const m of l.modulos) m.pasos.forEach((_, n) => {
      const { cajas, ancho, alto } = dibujo(m, n);
      for (const [k, c] of cajas) if (c.cubre) assert.ok(c.y >= 30, `${m.id} paso ${n + 1}: el marco ${k} pisa el rótulo`);
      const sueltas = [...cajas].filter(([, c]) => !c.cubre);
      sueltas.forEach(([a, c], i) => {
        assert.ok(c.x >= 0 && c.y >= 0 && c.x + c.w <= ancho && c.y + c.h <= alto, `${m.id} paso ${n + 1}: ${a}`);
        for (const [b, d] of sueltas.slice(i + 1)) {
          assert.ok(c.x + c.w <= d.x || d.x + d.w <= c.x || c.y + c.h <= d.y || d.y + d.h <= c.y, `${m.id} paso ${n + 1}: ${a} pisa ${b}`);
        }
      });
    });
  });

  test(`${id}: los textos caben en sus piezas`, () => {
    for (const m of l.modulos) m.pasos.forEach((_, n) => {
      const { cajas, piezas } = dibujo(m, n);
      for (const [k, z] of piezas) {
        if (z.cubre) continue;
        const libre = cajas.get(k).w - (z.clase === 'casilla' ? 4 : ['dato', 'proceso', 'capa'].includes(z.clase) ? 18 : 46);
        assert.ok(z.texto.length * 8.8 <= libre && (z.sub || '').length * 6.9 <= libre, `${m.id} paso ${n + 1}: "${z.texto}" / "${z.sub}"`);
      }
    });
  });

  const enPython = l.modulos.filter((m) => m.codigo[0].lenguaje === 'python' && !m.simulado);
  const retosPython = retosDe(l).filter((r) => r.lenguaje === 'python');
  if (process.platform === 'win32' && enPython.length + retosPython.length) {
    test(`${id}: el Python hace lo que dice la lección, ejecutado de verdad`, async () => {
      for (const m of enPython) {
        const r = await ejecutar(m.codigo[0].texto);
        assert.equal(r.error, undefined, m.id);
        assert.equal(r.salida, m.pasos.map((p) => p.salida).filter(Boolean).join('\n'), m.id);
        if (/^\S*Error/.test(m.error.mensaje)) assert.ok((await ejecutar(m.error.malo)).error?.includes(m.error.mensaje), `${m.id}: ${m.error.mensaje}`);
        assert.equal((await ejecutar(m.error.codigo)).error, undefined, `${m.id}: el arreglo falla`);
      }
      for (const r of retosPython) {
        const corre = async (codigo) => corregirPython(r, codigo, await ejecutar(codigo, llamadasDe(r)));
        const bien = await corre(r.solucion);
        assert.ok(bien.ok, `${r.archivo}: ${bien.aviso}`);
        const mal = await corre(r.inicial || '');
        assert.equal(mal.ok, false, r.archivo);
        assert.ok(mal.aviso && mal.terminal && r.pista);
        assert.equal(mal.pruebas.length, r.pruebas.length);
      }
    });
  }

  test(`${id}: cada solución aprueba, lo inicial no, y todo fallo se explica`, () => {
    for (const r of retosDe(l).filter((x) => x.lenguaje !== 'python')) {
      const bien = corregir(r, r.solucion);
      assert.ok(bien.ok, `${r.enunciado}: ${bien.aviso}`);
      assert.equal(bien.terminal, r.salida);
      const mal = corregir(r, r.inicial || '');
      assert.equal(mal.ok, false, r.enunciado);
      assert.ok(mal.aviso && mal.terminal);
      assert.ok(r.pista);
      assert.equal(mal.pruebas.length, r.pruebas.length);
    }
  });

  test(`${id}: el quiz tiene 3 o 5 preguntas, una respuesta correcta y explica todas`, () => {
    assert.ok([3, 5].includes(l.quiz.length));
    for (const q of l.quiz) {
      assert.equal(q.opciones.filter((o) => o.ok).length, 1, q.pregunta);
      assert.ok(q.opciones.every((o) => o.texto && o.porque), q.pregunta);
    }
    assert.ok(new Set(l.quiz.map((q) => q.opciones.findIndex((o) => o.ok))).size > 1, 'la correcta no está siempre en el mismo sitio');
  });

  test(`${id}: la hoja descargable trae todos los comandos, escapados`, () => {
    const html = hojaHtml(l);
    assert.match(html, /^<!doctype html>/);
    const filas = l.modulos.flatMap((m) => m.hoja);
    assert.equal(html.match(/<tr><td>/g).length, filas.length);
    assert.doesNotMatch(html, /<carpeta>|<script/);
  });
}

test('Docker: los errores típicos reciben su propia explicación', () => {
  const d = LECCIONES['l-docker-5-conceptos'];
  const reto = (id) => d.modulos.find((m) => m.id === id).reto;
  assert.match(corregir(reto('puertos'), 'docker run -d --name tienda -p 80:3000 web').aviso, /al revés/);
  assert.ok(corregir(reto('puertos'), 'docker run --name=tienda \\\n  -p 3000:80 -d web').ok, 'vale otro orden y varias líneas');
  assert.match(corregir(reto('imagenes'), 'docker run web -d --name prueba').aviso, /final/);
  assert.match(corregir(d.proyecto.reto, d.proyecto.reto.solucion.replace('@db:', '@localhost:')).aviso, /localhost/);
  assert.equal(corregir(d.proyecto.reto, d.proyecto.reto.solucion.replace(/\n  db:/, '\n  base:')).ok, false);
});

test('el avance cuenta módulos, quiz y proyecto superados', () => {
  const d = LECCIONES['l-docker-5-conceptos'];
  assert.deepEqual(avance(d, []), { hechos: 0, total: 7 });
  assert.deepEqual(avance(d, ['imagenes', 'quiz', 'no-existe']), { hechos: 2, total: 7 });
});

test('Python: compara valores, salida y código, y explica el fallo', () => {
  const reto = { pruebas: [
    { texto: 'x', expr: 'x', espera: '2', aviso: 'Mira x.' },
    { texto: 'sale', salida: /^2$/m, aviso: 'Falta print.' },
    { texto: 'usa for', patron: /\bfor\b/, aviso: 'Usa for.' },
  ] };
  assert.deepEqual(llamadasDe(reto), ['x']);
  const r = (valor, salida = '') => ({ salida, llamadas: [{ expr: 'x', valor }] });
  assert.match(corregirPython(reto, 'x = 3', r('3')).aviso, /Mira x\. .x. dio .3. y se esperaba .2./);
  assert.equal(corregirPython(reto, 'x = 2', r('2')).aviso, 'Falta print.');
  assert.equal(corregirPython(reto, '# for\nx = 2', r('2', '2')).ok, false, 'un comentario no cuenta como código');
  assert.ok(corregirPython(reto, 'for i in [2]: x = i', r('2', '2')).ok);
  const roto = corregirPython(reto, 'x', { salida: '', error: 'línea 1\nNameError: x' });
  assert.deepEqual(roto.pruebas, [false, false, false]);
  assert.match(roto.aviso, /NameError/);
});

test('la hoja de Fundamentos habla de código, no de comandos', () => {
  assert.match(hojaHtml(LECCIONES['l-fund-variables']), /<th>Código<\/th>/);
  assert.match(hojaHtml(LECCIONES['l-docker-5-conceptos']), /<th>Comando<\/th>/);
});
