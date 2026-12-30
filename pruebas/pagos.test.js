// La opción "Pagos y Google": pasarelas de pago, entrar con Google y microservicios.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { CHALLENGES, TRACKS, langOf } = require('../src/servidor/catalogo');
const { RECORRIDO } = require('../src/contenido/retos/recorrido');
const { PASS, aplicarRubrica, notaDe } = require('../src/servidor/rubrica');
const TESTS = require('../src/contenido/pruebas/tests');
const LESSONS = require('../src/contenido/lecciones/lessons');

const retos = CHALLENGES.filter((c) => c.track === 'pagos');
const lecciones = LESSONS.lecciones.filter((l) => l.grupo === 'pagos');
const leer = (f) => fs.readFileSync(path.join(__dirname, '..', 'public', f), 'utf8');
const nota = (id, cambia) => {
  const c = CHALLENGES.find((x) => x.id === id);
  const code = cambia(c.solution);
  assert.notEqual(code, c.solution, `${id}: el cambio no toca la solución`);
  return notaDe(aplicarRubrica(c.checks, langOf(c), code).fraccion);
};

test('la ruta enseña front y back de pagos, Google y microservicios, abierta desde el principio', () => {
  assert.equal(TRACKS.find((t) => t.id === 'pagos').part, 5);
  assert.deepEqual([1, 2, 3, 4].map((n) => retos.filter((c) => c.level === n).length), [3, 2, 4, 3]);
  assert.equal(lecciones.length, 6);
  for (const r of retos) {
    assert.ok(RECORRIDO[r.id], `${r.id} sin video`);
    assert.ok(r.aprende?.idea && r.aprende.ejemplo.codigo, `${r.id} sin explicación`);
    assert.equal(lecciones.filter((l) => l.practica.includes(r.id)).length, 1, `${r.id}: una lección`);
    if (langOf(r) === 'python') assert.ok(TESTS[r.id], `${r.id} sin pruebas`);
  }
});

const basesPrimero = (s) => {
  const ini = s.indexOf('  db-usuarios:\n'), fin = s.indexOf('volumes:\n  datos-usuarios');
  return `services:\n${s.slice(ini, fin)}${s.slice('services:\n'.length, ini)}${s.slice(fin)}`;
};

// Cada cambio rompe la seguridad o el cobro, aunque el resto esté perfecto: no se puede aprobar.
const INSEGURO = {
  'pg-1': [
    ['manda el precio', (s) => s.replace('cantidad: p.cantidad', 'cantidad: p.cantidad, precio: p.precio')],
    ['manda el producto entero', (s) => s.replace('{ id: p.id, cantidad: p.cantidad }', '{ ...p, id: p.id, cantidad: p.cantidad }')],
    ['copia el producto entero', (s) => s.replace('({ id: p.id, cantidad: p.cantidad })', 'Object.assign({ id: p.id, cantidad: p.cantidad }, p)')],
    ['manda también el carrito', (s) => s.replace('{ productos }', '{ productos, carrito }')],
    ['no espera la respuesta', (s) => s.replace('await respuesta.json()', 'respuesta.json()')],
    ['usa la dirección de la respuesta y no la de sus datos', (s) => s.replace('datos.url', 'respuesta.url')],
  ],
  'pg-3': [
    ['cobra lo que diga el navegador', (s) => s.replace('unit_amount: total', 'unit_amount: req.body.total')],
    ['el total sale del navegador', (s) => s.replace('calcularCobro(req.body.productos)', 'req.body.total')],
    ['acepta un precio de req.body con llaves', (s) => s.replace('  const total =', '  const { precio } = req.body;\n  let total =')],
    ['escribe la clave en una constante', (s) => s.replace('const stripe', "const CLAVE = 'sk_live_prueba';\nconst stripe").replace('Stripe(process.env.STRIPE_CLAVE)', 'Stripe(CLAVE || process.env.STRIPE_CLAVE)')],
    ['cobra cien veces más', (s) => s.replace('unit_amount: total', 'unit_amount: total * 100')],
    ['cobra lo del navegador con otro nombre', (s) => s.replace('  const total =', '  const cliente = req.body;\n  const total =').replace('unit_amount: total', 'unit_amount: cliente.total')],
    ['escribe la clave en el código', (s) => s.replace('process.env.STRIPE_CLAVE', "'clave-escrita'")],
    ['no devuelve la página de pago', (s) => s.replace('url: sesion.url', 'url: GRACIAS')],
  ],
  'pg-9': [
    ['no mira para qué app es el token', (s) => s.replace(/, audience: [^}]+/, ' ')],
    ['da por verificado cualquier correo', (s) => s.replace('datos.email_verified', 'true')],
    ['reconoce la cuenta por el correo', (s) => s.replace('datos.sub', 'datos.email')],
    ['se fía del correo que manda el navegador', (s) => s.replace('datos.email,', 'req.body.correo,')],
    ['saca el correo de req.body con llaves', (s) => s.replace('  let datos;', '  const { credential, correo } = req.body;\n  let datos;').replace('correo: datos.email', 'correo')],
    ['deja vacío regenerate, en una línea', (s) => s.replace(/ {2}req\.session\.regenerate[\s\S]*$/, '  req.session.regenerate((error) => { if (error) console.error(error); });\n  req.session.usuarioId = usuario.id;\n  res.json({ nombre: usuario.nombre });\n});\n')],
    ['guarda la sesión fuera de regenerate', (s) => s.replace('    req.session.usuarioId = usuario.id;\n', '').replace(/\}\);\n$/, '  req.session.usuarioId = usuario.id;\n});\n')],
    ['no crea una sesión nueva', (s) => s.replace(/ {2}req\.session\.regenerate[\s\S]*$/, '  req.session.usuarioId = usuario.id;\n  res.json({ nombre: usuario.nombre });\n});\n')],
  ],
  'pg-12': [
    ['publica una base', (s) => s.replace('    image: postgres:16\n', '    image: postgres:16\n    ports:\n      - "5432:5432"\n')],
    ['publica una base escrita antes del gateway', (s) => basesPrimero(s).replace('    image: postgres:16\n', '    image: postgres:16\n    ports:\n      - "5432:5432"\n')],
    ['publica dos puertos', (s) => s.replace('      - "8080:8080"\n', '      - "8080:8080"\n      - "5432:5432"\n')],
    ['publica pagos en vez del gateway', (s) => s.replace('    ports:\n      - "8080:8080"\n', '').replace('    build: ./pagos\n', '    build: ./pagos\n    ports:\n      - "8080:8080"\n')],
  ],
};

for (const [id, cambios] of Object.entries(INSEGURO)) {
  for (const [que, cambia] of cambios) {
    test(`${id} no aprueba si ${que}`, () => assert.ok(nota(id, cambia) < PASS, `nota ${nota(id, cambia)}`));
  }
}

test('pg-12 no da un 10 si las contraseñas se ven o se comparten', () => {
  assert.ok(nota('pg-12', (s) => s.replace('    env_file: usuarios.env\n', '    env_file:\n      - usuarios.env\n      - pagos.env\n')) < 10);
  assert.ok(nota('pg-12', (s) => s.replace('    env_file: db-pagos.env\n', '    env_file: db-pagos.env\n    environment:\n      POSTGRES_PASSWORD: hola123\n')) < 10);
});

test('los retos de cuentas no aprueban un azar malo ni un código reversible', () => {
  for (const [id, a, b] of [['sg-5', 'secrets.token_bytes(16)', 'bytes(random.randrange(256) for _ in range(16))'], ['sg-5', 'hmac.compare_digest(derivar(clave.encode(), sal), huella)', 'derivar(clave.encode(), sal) == huella'],
    ['sg-7', 'secrets.token_urlsafe(32)', '"".join(random.choice("abc") for _ in range(43))'], ['sg-7', 'hashlib.sha256(codigo.encode()).hexdigest()', 'base64.b64encode(codigo.encode())']]) {
    assert.ok(nota(id, (s) => s.replace(a, b)) < PASS, `${id}: ${b}`);
  }
});

test('una respuesta rara no deja la corrección pensando', () => {
  const c = retos.find((r) => r.id === 'pg-12');
  const raro = c.solution.replace(/ {4}ports:\n.*\n/, `${' '.repeat(8)}\n`.repeat(2000));
  const antes = Date.now();
  aplicarRubrica(c.checks, 'yaml', raro.slice(0, 20000));
  assert.ok(Date.now() - antes < 2000);
});

test('la opinión de Claude no aprueba lo que rompe la seguridad', async (t) => {
  const cambiados = ['../src/servidor/config', '../src/servidor/claude', '../src/servidor/calificar'].map((r) => require.resolve(r));
  const previos = cambiados.map((id) => require.cache[id]);
  t.after(() => cambiados.forEach((id, i) => { if (previos[i]) require.cache[id] = previos[i]; else delete require.cache[id]; }));
  const poner = (ruta, exports) => { const id = require.resolve(ruta); require.cache[id] = { id, filename: id, loaded: true, exports }; };
  poner('../src/servidor/config', { ...require('../src/servidor/config'), API_KEY: 'de-prueba' });
  poner('../src/servidor/claude', { pedirJson: async () => ({ score: 10, bien: [], mejorar: [] }) });
  delete require.cache[require.resolve('../src/servidor/calificar')];
  const { grade } = require('../src/servidor/calificar');
  const c = retos.find((r) => r.id === 'pg-9');
  assert.equal((await grade(c, c.solution)).score, 10);
  const r = await grade(c, c.solution.replace('datos.sub', 'datos.email'));
  assert.equal(r.source, 'claude', 'ha usado la opinión de prueba');
  assert.equal(r.score, PASS - 1);
  assert.match(r.mejorar[0], /^Sin esto no se aprueba: googleId/);
});

// Otras formas correctas de escribir lo mismo: siguen valiendo un 10.
const IGUAL_DE_BIEN = {
  'pg-1': [
    (s) => s.replace('const datos = await respuesta.json();\n    window.location.href = datos.url;', 'window.location.replace((await respuesta.json()).url);'),
    (s) => s.replace('No pudimos abrir el pago.', 'No pudimos ver el precio, espera.'),
    (s) => s.replace('window.location.href = datos.url;', 'const destino = datos.url;\n    window.location.href = destino;'),
    (s) => s.replace("if (!respuesta.ok) throw new Error('No se pudo crear el pago');", "if (respuesta.ok === false) throw new Error('No se pudo');"),
  ],
  'pg-3': [
    (s) => s.replace('const total = calcularCobro(req.body.productos);', 'const { productos } = req.body;\n  const total = calcularCobro(productos);'),
    (s) => s.replace('const stripe = new Stripe(process.env.STRIPE_CLAVE);', 'const clave = process.env.STRIPE_CLAVE;\nconst stripe = new Stripe(clave);'),
    (s) => s.replace('unit_amount: total', 'unit_amount: pedido.total'),
    (s) => s.replace('res.json(', 'res.status(201).json('),
    (s) => s.replace('{ url: sesion.url }', '{ pedido: pedido.id, url: sesion.url }'),
    (s) => s.replace(/ {2}const total = .*\n/, '').replace('{ total, estado', '{ total: calcularCobro(req.body.productos), estado').replace('unit_amount: total', 'unit_amount: pedido.total'),

    (s) => s.replace('req.body.productos', 'req.body?.productos'),
    (s) => s.replace('const total = calcularCobro(req.body.productos)', 'const carrito = req.body.productos;\n  const total = calcularCobro(carrito)'),
  ],
  'pg-9': [
    (s) => s.replace('const google = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);', 'const CLIENTE = process.env.GOOGLE_CLIENT_ID;\nconst google = new OAuth2Client(CLIENTE);').replace('audience: process.env.GOOGLE_CLIENT_ID', 'audience: CLIENTE'),
    (s) => s.replace("return res.status(401).json({ error: 'No pudimos comprobar tu cuenta de Google' });", "res.status(401).json({ error: 'No' });\n    return;"),
    (s) => s.replace('  const usuario = await', '  const { sub: googleId } = datos;\n  const usuario = await').replace('googleId: datos.sub', 'googleId'),
    (s) => s.replace("return res.status(500).json({ error: 'No se pudo iniciar la sesión' });", "return res.status(500).json({\n      error: 'No se pudo',\n    });"),
    (s) => s.replace('datos = ticket.getPayload()', 'datos = ticket.getPayload()').replace('{ idToken: req.body.credential,', '{\n      idToken: req.body.credential,'),
  ],
  'pg-12': [
    (s) => s.replace('  gateway:\n', '  gateway: # la única puerta\n'),
    (s) => s.replace('  datos-usuarios:\n', '  datos-usuarios: {}\n'),
    basesPrimero,
    (s) => s.replace('      - db-pagos\n', '      db-pagos:\n        condition: service_started\n'),
  ],
};

for (const [id, cambios] of Object.entries(IGUAL_DE_BIEN)) {
  test(`${id} acepta otras formas correctas`, () => {
    cambios.forEach((cambia, i) => assert.equal(nota(id, cambia), 10, `variante ${i + 1}`));
  });
}

test('está en el menú, y su página lleva a todas las lecciones y retos', () => {
  const menu = leer('espacio.js').match(/const destinations = \[([\s\S]*?)\n {2}\];/)[1];
  assert.match(menu, /\['pagos','Pagos y Google'/);
  // Cada meta de la bienvenida y cada separador nombran una sección que existe.
  const espacio = leer('espacio.js');
  const secciones = [...menu.matchAll(/\['(\w+)','/g)].map((m) => m[1]);
  const claves = (nombre) => [...espacio.match(new RegExp(`const ${nombre} = \\{([\\s\\S]*?)\\};`))[1].matchAll(/(\w+):'([^']+)'/g)].map((m) => [m[1], m[2]]);
  const iconos = Object.fromEntries(claves('iconoDe'));
  for (const [meta] of claves('goals')) assert.ok(secciones.includes(iconos[meta]), `la meta ${meta} no tiene dibujo`);
  for (const s of espacio.match(/\(\[([^\]]+)\]\.includes\(id\) \? '<hr>'/)[1].matchAll(/'(\w+)'/g)) assert.ok(secciones.includes(s[1]), s[1]);
  assert.match(leer('index.html'), /src="\/pagos\.js"/);
  assert.match(leer('app.js'), /h === 'pagos'/);
  const { PASOS, siguiente, pintar } = require('../public/pagos');
  assert.deepEqual(PASOS.flatMap((p) => p.lecciones.map((l) => l[0])).sort(), lecciones.map((l) => l.id).sort());
  const ruta = (hechos) => [{ id: 'pagos', challenges: retos.map((c) => ({ ...c, status: hechos.includes(c.id) ? 'done' : 'locked' })) }];
  assert.equal(siguiente(ruta([])).id, 'pg-1');
  assert.equal(siguiente(ruta(['pg-1'])).id, 'pg-2');
  assert.equal(siguiente(ruta(retos.map((c) => c.id))), undefined);
  assert.match(pintar(ruta([]), String), />Empezar</);
  assert.match(pintar(ruta(['pg-2']), String), />Continuar</, 'ya hizo uno, aunque no el primero');
  assert.match(pintar(ruta(retos.map((c) => c.id)), String), /Terminaste todos los retos/);
  const segundo = pintar(ruta(['pg-1', 'pg-2', 'pg-3', 'pg-4']), String);
  assert.match(segundo, /<details open><summary><b>2\./, 'abre el paso que toca');
  assert.match(segundo, /1 de 2/);
  const trampa = ruta([]);
  trampa[0].challenges[0].title = '<img>';
  assert.ok(!pintar(trampa, (s) => s.replaceAll('<', '&lt;')).includes('<img>'), 'los títulos se escapan');
  const html = pintar(ruta(['pg-1']), (s) => s);
  for (const l of lecciones) assert.ok(html.includes(`#/leccion/${l.id}"`), l.id);
  for (const r of retos) assert.ok(html.includes(`#/aprende/${r.id}"`), r.id);
});
