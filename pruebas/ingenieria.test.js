// "Ingeniería de Software": la Parte 6, su página y las trampas que sus retos no deben aprobar.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { CHALLENGES, TRACKS } = require('../src/servidor/catalogo');
const { RECORRIDO } = require('../src/contenido/retos/recorrido');
const progreso = require('../src/servidor/progreso');
const { grade } = require('../src/servidor/calificar');
const { PASS } = require('../src/servidor/rubrica');
const TESTS = require('../src/contenido/pruebas/tests');
const LESSONS = require('../src/contenido/lecciones/lessons');
const { MODULOS, pasosDe, siguiente, pintar } = require('../public/ingenieria');

// [ruta, retos]: los módulos listos, en el orden de la carrera. Todos llevan 6 lecciones y un parcial.
const LISTOS = [['discretas', 9], ['algoritmos', 8], ['computador', 8], ['matematicas', 8], ['basesredes', 8], ['requisitos', 8]];
const deRuta = (id) => ({ retos: CHALLENGES.filter((c) => c.track === id), lecciones: LESSONS.lecciones.filter((l) => l.grupo === id) });
const { retos, lecciones } = deRuta('discretas');
const leer = (f) => fs.readFileSync(path.join(__dirname, '..', 'public', f), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const ver = (db) => ({ rutas: progreso.stateView(db).tracks, lecciones: progreso.lessonsView(db).lecciones });
const nuevo = () => ({ attempts: {}, lessons: {} });

for (const [ruta, cuantos] of LISTOS) test(`el módulo ${ruta} está completo: lecciones, retos con pruebas y recorrido, y un parcial`, () => {
  const { retos, lecciones } = deRuta(ruta);
  assert.equal(TRACKS.find((t) => t.id === ruta).part, 6);
  assert.equal(retos.length, cuantos);
  assert.equal(lecciones.length, 7);
  for (const r of retos) {
    assert.ok(TESTS[r.id], `${r.id} sin pruebas`);
    assert.ok(RECORRIDO[r.id], `${r.id} sin recorrido`);
    assert.equal(lecciones.filter((l) => l.practica.includes(r.id)).length, 1, `${r.id}: una lección`);
  }
  for (const l of lecciones.slice(0, 6)) {
    for (const parte of ['## Ejemplo resuelto a mano', '## Ejercicios', '## Solución de los ejercicios']) assert.ok(l.cuerpo.includes(parte), `${l.id}: ${parte}`);
  }
  assert.equal(lecciones[6].cuerpo.match(/^## Pregunta \d/gm).length, 5);
  assert.equal(lecciones[6].cuerpo.match(/^## Solución \d/gm).length, 5);
});

test('la Parte 6 está abierta desde el principio, suma al rango y no toca la Parte 2', () => {
  const db = nuevo();
  assert.equal(progreso.statusOf(db, retos[0]), 'open');
  assert.equal(progreso.lockReason(db, retos[1]), 'prev');
  db.attempts['md-1'] = { best: 10, count: 1 };
  assert.equal(progreso.totalXp(db), 10);
  assert.equal(progreso.statusOf(db, retos[1]), 'open');
  assert.equal(progreso.part2State(db).total, CHALLENGES.filter((c) => (TRACKS.find((t) => t.id === c.track).part || 1) === 1).length);
  assert.equal(progreso.part2State(db).done, 0);
});

test('la página ordena los módulos, cuenta el avance y lleva a lo siguiente pendiente', () => {
  const db = nuevo();
  let v = ver(db);
  let html = pintar(v.lecciones, v.rutas, esc);
  assert.equal(MODULOS.length, 6);
  assert.deepEqual(MODULOS.filter((m) => m.ruta).map((m) => m.ruta), LISTOS.map(([r]) => r));
  assert.equal((html.match(/Próximamente/g) || []).length, 6 - LISTOS.length);
  assert.match(html, /<a class="btn primary" href="#\/leccion\/l-md-logica">Empezar<\/a>/);
  assert.match(html, /0 de 16/);

  db.lessons['l-md-logica'] = true;
  v = ver(db);
  html = pintar(v.lecciones, v.rutas, esc);
  assert.match(html, /href="#\/aprende\/md-1">Continuar<\/a>/);
  assert.match(html, /1 de 16/);

  const terminar = (ruta) => { const m = deRuta(ruta); for (const l of m.lecciones) db.lessons[l.id] = true; for (const r of m.retos) db.attempts[r.id] = { best: 10, count: 1 }; };
  terminar('discretas');
  v = ver(db);
  assert.equal(siguiente(v.lecciones, v.rutas).id, 'l-ea-bigo'); // al acabar un módulo, sigue el próximo
  for (const [ruta] of LISTOS) terminar(ruta);
  const fin = { attempts: { ...db.attempts }, lessons: db.lessons };
  v = ver(fin);
  assert.equal(siguiente(v.lecciones, v.rutas), undefined);
  assert.match(pintar(v.lecciones, v.rutas, esc), /Terminaste todo lo que hay por ahora/);
  assert.equal(pasosDe(MODULOS[0], v.lecciones, v.rutas).length, 16);
});

test('la sección está en el menú, en el mapa y en la página principal', () => {
  assert.match(leer('espacio.js'), /\['ingenieria','Ingeniería de Software',/);
  assert.match(leer('index.html'), /<script src="\/ingenieria\.js"><\/script>/);
  assert.match(leer('app.js'), /Parte 6: Ingeniería de Software/);
});

// Errores típicos: parecen bien y no lo están. No pueden aprobar.
const FALLOS = {
  'md-1': (s) => s.replace('(not p) or q', 'p and q'),
  'md-2': (s) => s.replace('repeat=n', 'repeat=2'),
  'md-3': (s) => s.replace('return sin_repetir(a + b)', 'return a + b'),
  'md-4': (s) => s.replace('if y == y2 and', 'if y == y2 and x != z and'),
  'md-5': (s) => s.replace('set(f) != set(dominio) or ', ''),
  'md-6': (s) => s.replaceAll('//', '/'),
  'md-7': (s) => s.replace('hasta + 1)', 'hasta)'),
  'md-8': (s) => s.replace('        vecinos[b].append(a)\n', ''),
  'md-9': (s) => s.replace('a in grupo and b in grupo', '(a, b) == tuple(grupo)'),
  'ea-1': (s) => s.replace('vistos = set()', 'vistos = []').replace('vistos.add', 'vistos.append'),
  'ea-2': (s) => s.replace('a[i] <= b[j]', 'a[i] < b[j]'),
  'ea-3': (s) => s.replace('            siguiente = actual.siguiente\n            actual.siguiente = anterior', '            actual.siguiente = anterior\n            siguiente = actual.siguiente'),
  'ea-4': (s) => s.replace('        if self.primero is None:\n            self.ultimo = None\n', ''),
  'ea-5': (s) => s.replace('self._cubo(clave).append((clave, valor))', 'self.cubos[hash(clave) % (len(self.cubos) // 2)].append((clave, valor))'),
  'ea-6': (s) => s.replace('return contiene(raiz.izq if valor < raiz.valor else raiz.der, valor)', 'return contiene(raiz.izq, valor) or contiene(raiz.der, valor)'),
  'ea-7': (s) => s.replaceAll('cola.popleft()', 'cola.pop()'),
  'ea-8': (s) => s.replace('            if visitar(previa):\n                return True\n', '            return visitar(previa)\n'),
  'co-1': (s) => s.replace('if texto[0] == "1":', 'if False:'),
  'co-2': (s) => s.replace('memoria = list(memoria)\n    a = 0', 'a = 0').replace('            pc = dato\n        elif operacion == "SI_CERO"', '            pc += dato\n        elif operacion == "SI_CERO"'),
  'co-3': (s) => s.replace('linea = bloque % lineas', 'linea = direccion % lineas'),
  'co-4': (s) => s.replace('return set(heap) - vivos', 'return {o for o, n in flechas(pila, heap).items() if n == 0}'),
  'co-5': (s) => s.replace('        entran()\n        if falta[nombre]:\n            cola.append(nombre)\n        else:\n            fin[nombre] = reloj\n', '        if falta[nombre]:\n            cola.append(nombre)\n        else:\n            fin[nombre] = reloj\n        entran()\n'),
  'co-6': (s) => s.replace('l + t for l, t in zip(libres, tiene[puede])', 'l + t + n for l, t, n in zip(libres, tiene[puede], necesita[puede])'),
  'co-7': (s) => s.replace('    if pagina not in tabla:\n        return None\n', '    if not tabla.get(pagina):\n        return None\n').replace('(necesita + tam - 1) // tam', 'necesita // tam + 1'),
  'co-8': (s) => s.replace('            ram.remove(pagina)\n', '            continue\n'),
  'rd-1': (s) => s.replace('if p in del_texto', 'if p in texto.lower()'),
  'rd-1 ': (s) => s.replace('t <= limite', 't < limite'),
  'rd-1  ': (s) => s.replace('bien * 100 >= porcentaje * len(tiempos)', 'sum(tiempos) / len(tiempos) <= limite'),
  'rd-2': (s) => s.replace('probados.update(seguir(caso, hechos, sucesos)[1])', 'probados.update(sucesos)'),
  'rd-2 ': (s) => s.replace('list(sucesos)', 'sucesos'),
  'rd-3': (s) => s.replace('self._tiquetes = []', 'pass').replace('class Viaje:\n', 'class Viaje:\n    _tiquetes = []\n\n'),
  'rd-3 ': (s) => s.replace('t.valor for t in self._tiquetes', 'self.precio for t in self._tiquetes'),
  'rd-3  ': (s) => s.replaceAll('self._puestos', 'self.puestos'),
  'rd-4': (s) => s.replace('elif not pila or pila[-1][0] != a:', 'elif not pila:'),
  'rd-4 ': (s) => s.replace('        if de != turno:\n            return posicion\n', ''),
  'rd-5': (s) => s.replace('fin not in alcanza(flechas, p)', 'not any(p in c for c in caminos(flechas, inicio, fin))'),
  'rd-5 ': (s) => s.replace('if p in llegan and', 'if'),
  'rd-6': (s) => s.replace('varianza += sigma ** 2', 'varianza += sigma').replace('math.sqrt(varianza)', 'varianza'),
  'rd-6 ': (s) => s.replace('math.ceil(', 'round('),
  'rd-6  ': (s) => s.replace('velocidades[-3:]', 'velocidades'),
  'rd-7': (s) => s.replace('puede_acabar[previa] = min(puede_acabar[previa], puede_acabar[nombre] - dias)', 'puede_acabar[previa] = puede_acabar[nombre] - dias'),
  'rd-7 ': (s) => s.replace('return {nombre: puede_acabar[nombre] - pronto[nombre][1] for nombre in tareas}', 'return {n: min([pronto[o][0] for o in tareas if n in tareas[o][1]], default=final) - pronto[n][1] for n in tareas}'),
  'rd-8  ': (s) => s.replace('all(e in planeados for e in r[3])', '(not r[3] or any(e in planeados for e in r[3]))'),
  'rd-8': (s) => s.replace('r[2] <= quedan and ', ''),
  'rd-8 ': (s) => s.replace('faltan = list(requisitos)', 'faltan = sorted(requisitos, key=lambda r: r[1])').replace('elegido = min(sirven, key=lambda r: r[1])', 'elegido = sirven[0]').replace('            quedan -=', '            break\n            quedan -='),
  'br-1': (s) => s.replace('distintas = set(parejas)', 'distintas = parejas'),
  'br-2': (s) => s.replace('PRIMARY KEY (alumno_id, curso_id)', 'PRIMARY KEY (alumno_id, curso_id, fecha)'),
  'br-2 ': (s) => s.replace('profesor_id INTEGER NOT NULL REFERENCES profesores(id)', 'profesor_id INTEGER NOT NULL'),
  'br-3': (s) => s.replace('                cambio = True\n', ''),
  'br-3 ': (s) => s.replace(' and derecha not in en_alguna_clave', ''),
  'br-3  ': (s) => s.replace('lo_decide_todo = cierre(izquierda, deps) == set(columnas)', 'lo_decide_todo = set(izquierda) in claves(columnas, deps)'),
  'br-5  ': (s) => s.replace('range(len(trozos))', 'range(len(trozos) - 1, -1, -1)'),
  'br-6 ': (s) => s.replace('        self.guardados = {}\n', '').replace('class Receptor:\n', 'class Receptor:\n    guardados = {}\n\n'),
  'br-4': (s) => s.replace('bits > mejor and ', ''),
  'br-4 ': (s) => s.replace('        bits = int(bits)\n', '').replace('mejor = None, -1', 'mejor = None, ""').replaceAll('red(ip, bits)', 'red(ip, int(bits))').replace('red(base, bits)', 'red(base, int(bits))'),
  'br-5': (s) => s.replace('if tipo == "NS":', 'if tipo:'),
  'br-5 ': (s) => s.replace('ahora < caduca', 'ahora <= caduca'),
  'br-6': (s) => s.replace('while len(self.texto) in', 'if len(self.texto) in'),
  'br-7': (s) => s.replace('range(6)', 'range(5)'),
  'br-7 ': (s) => s.replace('{nombre_del_sitio(url)}{texto}', '{partir_url(url)[1]}{texto}'),
  'br-8': (s) => s.replace('        self.caduca = {}\n        self.abiertas = set()\n', '').replace('class Navegador:\n', 'class Navegador:\n    caduca = {}\n    abiertas = set()\n\n'),
  'br-8 ': (s) => s.replace('sitio = partir(url)\n        esquema, host, _ = sitio', 'esquema, host, _ = partir(url)\n        sitio = host'),
  'mc-1': (s) => s.replaceAll('/ (2 * a)', '/ 2 * a'),
  'mc-2': (s) => s.replace('math.radians(grados)', 'grados'),
  'mc-2 ': (s) => s.replace('meta - 0.000001', 'meta'),
  'mc-3 ': (s) => s.replace('if f(medio) == 0:', 'if False:'),
  'mc-6 ': (s) => s.replace('coseno = punto(u, v) / (largo(u) * largo(v))', 'return abs(math.degrees(math.atan2(u[1], u[0]) - math.atan2(v[1], v[0])))'),
  'mc-8 ': (s) => s.replace('any(fila[-1] != 0 for fila in m[pivotes:])', 'm[-1][-1] != 0'),
  'mc-8  ': (s) => s.replace('    for c in range(n):', '    for c in range(n):\n        fila_del_pivote = c').replace('range(pivotes, n)', 'range(c, n)').replace('m[pivotes], m[elegida] = m[elegida], m[pivotes]', 'm[c], m[elegida] = m[elegida], m[c]').replace('pivote = m[pivotes][c]', 'pivote = m[c][c]').replace('m[pivotes] = [x / pivote for x in m[pivotes]]', 'm[c] = [x / pivote for x in m[c]]').replace('if f != pivotes:', 'if f != c:').replace('zip(m[f], m[pivotes])', 'zip(m[f], m[c])').replace('for fila in m[pivotes:]', 'for fila in m if not any(fila[:-1])'),
  'mc-3': (s) => s.replace('valor_cercano is None', 'not valor_cercano'),
  'mc-4': (s) => s.replace('enumerate(p)][1:]', 'enumerate(p)]'),
  'mc-5': (s) => s.replace('x - paso *', 'x + paso *'),
  'mc-6': (s) => s.replace('max(-1, min(1, coseno))', 'coseno'),
  'mc-7': (s) => s.replace('-math.sin(angulo)], [math.sin(angulo)', 'math.sin(angulo)], [-math.sin(angulo)'),
  'mc-8': (s) => s.replace('if m[f][c] != 0), None)', 'if f == pivotes and m[f][c] != 0), None)'),
  'ea-8 ': (s) => s.replace('        en_curso.remove(materia)\n', '').replace('        if materia in terminadas:\n            return False\n', ''),
};
test('los errores típicos no aprueban', async () => {
  await Promise.all(Object.entries(FALLOS).map(async ([id, cambia]) => {
    const c = CHALLENGES.find((x) => x.id === id.trim()), code = cambia(c.solution);
    assert.notEqual(code, c.solution, `${id}: el cambio no toca la solución`);
    assert.ok((await grade(c, code, { localOnly: true })).score < PASS, `${id} aprueba con el error`);
  }));
});

test('lo que el enunciado prohíbe no aprueba aunque dé el resultado', async () => {
  const con = async (id, code) => (await grade(CHALLENGES.find((x) => x.id === id), code, { localOnly: true })).score;
  const math = 'import math\n\ndef factorial(n):\n    return math.factorial(n)\n\ndef permutaciones(n, k):\n    return math.perm(n, k)\n\ndef combinaciones(n, k):\n    return math.comb(n, k)\n';
  assert.ok(await con('md-6', math) < PASS);
  assert.ok(await con('ea-2', 'def mezclar(a, b):\n    return sorted(a + b)\n\ndef ordenar(lista):\n    return sorted(lista)\n') < PASS);
  assert.ok(await con('ea-2', 'o = sorted\ndef mezclar(a, b):\n    return o(a + b)\n\ndef ordenar(lista):\n    return o(lista)\n') < PASS, 'con otro nombre');
  const de = (id) => CHALLENGES.find((x) => x.id === id).solution;
  const md3 = de('md-3');
  assert.ok(await con('ea-4', de('ea-4').replace('self.cuantos = 0', 'self.cuantos = 0\n        self.datos = []')) < PASS, 'lista escondida');
  assert.ok(await con('ea-5', de('ea-5').replace('self.cuantas = 0', 'self.cuantas = 0\n        self.d = {"": 0}')) < PASS, 'diccionario escondido');
  assert.ok(await con('ea-8', `${de('ea-8')}\n_antes = semestres\ndef semestres(r):\n    s = _antes(r)\n    r.clear()\n    return s\n`) < PASS, 'vacía la carrera');
  // Un ayudante que empieza por _ es código del estudiante como otro cualquiera.
  assert.ok(await con('ea-2', de('ea-2').replace(/def ordenar[\s\S]*/, 'def _o(l):\n    return sorted(l)\n\ndef ordenar(lista):\n    return _o(lista)\n')) < PASS, '_o con sorted');
  assert.ok(await con('md-3', md3.replace('sin_repetir(a + b)', '_u(a + b)') + '\n\ndef _u(l):\n    return list(set(l))\n') < PASS, '_u con set');
  assert.ok(await con('md-6', 'import math as _m\n' + de('md-6').replace(/def factorial\(n\):[\s\S]*?(?=\ndef )/, 'def factorial(n):\n    return _m.factorial(n)\n\n')) < PASS, '_m es math');
  const co1 = de('co-1'), bits = /    texto = ""\n[\s\S]*?return texto\n/;
  for (const f of ['bin(n)[2:].zfill(b)', 'f"{n:0{b}b}"']) assert.ok(await con('co-1', `def _aux(n, b):\n    return ${f}\n\n${co1.replace(bits, '    return _aux(resto, bits)\n')}`) < PASS, f);
  assert.ok(await con('co-1', 'entero = int\n' + co1.replace(/    for bit in texto:\n.*\n/, '    total = entero(texto, 2)\n')) < PASS, 'int con otro nombre');
  assert.equal(await con('co-1', 'def _aux(n):\n    return {"b": n % 2}["b"]\n\n' + co1.replace('str(resto % 2)', 'str(_aux(resto))')), 10);
  const co8 = de('co-8'), usos = 'def fallos_lru(paginas, marcos):\n    ram, n, f = [], {}, 0\n    for p in paginas:\n        n[p] = n.get(p, 0) + 1\n        if p not in ram:\n            f += 1\n            if len(ram) == marcos:\n                ram.remove(min(ram, key=n.get))\n            ram.append(p)\n    return f\n\n\n';
  assert.ok(await con('co-8', co8.replace(/def fallos_lru[\s\S]*(?=def anomalia)/, usos)) < PASS, 'cuenta usos');
  assert.ok(await con('co-8', co8.replace('> fallos_fifo(paginas, marcos - 1)', '> fallos_lru(paginas, marcos)')) < PASS, 'compara con LRU');
  // Nombrar lo prohibido en un texto no es usarlo, ni llamar igual a una función propia.
  assert.equal(await con('md-3', md3.replace(/(def union\(a, b\):\r?\n)/, '$1    "Como set(a) | set(b), pero a mano"\n')), 10);
  assert.ok(await con('ea-2', de('ea-2').replaceAll('mezclar', 'merge') + '\n\nmezclar = merge\n') >= PASS);
  assert.ok(await con('md-6', de('md-6').replace('def factorial(n):', 'import math as m\ndef otra(n):\n    return m.pi\n\ndef factorial(n):')) < PASS, 'math con otro nombre');
  assert.equal(await con('ea-2', de('ea-2').replace('    salida = []\n', '    "Como sorted(a + b), pero a mano"\n    salida = []\n')), 10);
  assert.equal(await con('ea-4', de('ea-4').replace('        nuevo = Nodo(valor)\n', '        "Como lista.append(x)"\n        nuevo = Nodo(valor)\n')), 10);
  assert.equal(await con('ea-5', `${de('ea-5')}\n    def __repr__(self):\n        return "Tabla con {} parejas".format(self.cuantas)\n`), 10);
  for (const truco of ['list(dict.fromkeys(a + b)) and list(set(a + b))', '[*{*a, *b}]', 'list({x for x in a + b})']) assert.ok(await con('md-3', md3.replace('sin_repetir(a + b)', truco)) < PASS, truco);
  // Escapar también lo tuyo no es lo que se pide.
  const ai = CHALLENGES.find((x) => x.id === 'ai-20').solution;
  assert.ok(await con('ai-20', ai.replace('{texto}', '{texto.replace("<", "&lt;")}')) < PASS);
});

test('los dos retos de prompts van después del primero y piden las partes', async () => {
  const ia = CHALLENGES.filter((c) => c.track === 'iabase').map((c) => c.id);
  assert.deepEqual(ia.slice(0, 4), ['ai-1', 'ai-19', 'ai-20', 'ai-2']);
  const c = CHALLENGES.find((x) => x.id === 'ai-19');
  const nota = async (s) => (await grade(c, s, { localOnly: true })).score;
  assert.equal(await nota(c.solution), 10);
  assert.ok(await nota(c.solution.replace(/<limites>[\s\S]*<\/limites>/, '<limites>\nPuedes ofrecer descuentos si se queja.\n</limites>')) < 10, 'permite descuentos');
  assert.ok(await nota(c.solution.replace(/<\/?[a-z]+>\n/g, '')) < PASS, 'sin etiquetas');
});

test('un error de sintaxis en SQL se explica con el mensaje de la base de datos', async () => {
  const r = await grade(CHALLENGES.find((c) => c.id === 'br-2'), 'CREATE TABLE profesores (\n  id INTEGER PRIMARY KEY,\n);', { localOnly: true });
  assert.match(r.runError, /^Error de SQL: near "\)": syntax error/);
});

test('cada reto trae su propia guía, y los modelos en Python funcionan tal cual', async () => {
  const { guiaDe } = require('../src/servidor/guia_reto');
  const { ejecutar } = require('../src/ejecutores/runner');
  const suyos = CHALLENGES.filter((c) => LISTOS.some(([r]) => r === c.track));
  assert.equal(new Set(suyos.map((c) => guiaDe(c).modelo.codigo)).size, suyos.length, 'hay modelos repetidos');
  await Promise.all(suyos.map(async (c) => {
    const g = guiaDe(c);
    assert.equal(g.trampas.length, 3, c.id);
    assert.ok(!c.solution.includes(g.modelo.codigo.trim()), `${c.id}: el modelo es la solución`);
    if (c.id === 'br-2') return; // es SQL
    const r = await ejecutar(g.modelo.codigo);
    assert.ok(!r.error && !r.unavailable && r.salida, `${c.id}: ${JSON.stringify(r).slice(0, 300)}`);
  }));
});

// En Windows suele estar solo `py`; en otros sistemas, `python3` o `python`.
const { spawnSync } = require('node:child_process');
const python = [['py', ['-3']], ['python3', []], ['python', []]].find(([cmd, pre]) => spawnSync(cmd, [...pre, '-c', '0']).status === 0) || ['python', []];

test('ingeniería muestra el primer desacuerdo sin repetir llamadas', () => {
  const script = `
calls = []
def implica(a, b):
    calls.append((a,b))
    return False
def check(name, f):
    try:
        f()
    except Exception as e:
        print(str(e)[:80])
        print(calls)
        raise SystemExit
` + TESTS['md-1'].code;
  const r = spawnSync(python[0], [...python[1], '-X', 'utf8', '-c', script], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /Esperado: True.*Obtenido: False\s+\[\(True, True\)\]/);
});

test('los dibujos reservan una columna por símbolo y el código móvil se ajusta', () => {
  const src = leer('lessons-ui.js');
  const bloque = new Function('esc', src.slice(src.indexOf('function bloqueLectura'), src.indexOf('function lessonBody')) + ';return bloqueLectura')(esc);
  assert.match(bloque('◆ △ ▷'), /class="dibujo".*<span>◆<\/span> <span>△<\/span> <span>▷<\/span>/);
  assert.equal(bloque('print(1 < 2)'), '<pre><code>print(1 &lt; 2)</code></pre>');
  assert.match(leer('styles.css'), /pre:not\(\.dibujo\)[^{]*\{[^}]*white-space: pre-wrap/);
});

test('una diferencia al final de dos listas largas sigue visible en 80 caracteres', () => {
  const script = require('../src/contenido/pruebas/comparaciones')(`
try:
    _forja_igual([0] * 40 + [12], [0] * 40 + [15])
except AssertionError as error:
    print(str(error)[:80])
`).code;
  const r = spawnSync(python[0], [...python[1], '-X', 'utf8', '-c', script], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /Esperado: .*15\] · Obtenido: .*12\]/);
});
