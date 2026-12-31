// Pruebas de la API de verdad: arrancan server.js en otro puerto con una carpeta de datos temporal.
const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');

const SERVIDOR = path.join(__dirname, '..', 'src', 'servidor', 'server.js');
let puertoLibre = 3300 + (process.pid % 500);

async function conServidor(env, fn) {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'forja-prueba-'));
  const port = puertoLibre++;
  // ANTHROPIC_API_KEY vacía: estas pruebas no deben llamar a Claude aunque haya una en .env.
  const hijo = spawn(process.execPath, [SERVIDOR], { env: { ...process.env, PORT: String(port), FORJA_DATA: data, ANTHROPIC_API_KEY: ' ', ...env }, stdio: 'ignore' });
  const base = `http://127.0.0.1:${port}`;
  try {
    for (let i = 0; ; i++) {
      try { if ((await fetch(`${base}/api/ping`)).ok) break; } catch { /* aún arrancando */ }
      if (i > 100) throw new Error('El servidor no arrancó');
      await new Promise((r) => setTimeout(r, 100));
    }
    await fn({ base, port, data });
  } finally {
    hijo.kill();
    await new Promise((r) => hijo.on('exit', r));
    fs.rmSync(data, { recursive: true, force: true, maxRetries: 3 });
  }
}

const post = (base, ruta, cuerpo, cookie = '') => fetch(base + ruta, {
  method: 'POST',
  headers: { 'content-type': 'application/json', origin: base, ...(cookie ? { cookie } : {}) },
  body: JSON.stringify(cuerpo),
});
const registrar = (base, usuario, extra = {}) => post(base, '/api/auth/registro', { usuario, clave: 'clave-de-prueba', ...extra });
const cookieDe = (res) => res.headers.get('set-cookie').split(';')[0];

test('registro, entrada y nombres que chocan con JavaScript', async () => {
  await conServidor({}, async ({ base }) => {
    assert.equal((await registrar(base, 'ana')).status, 200);
    assert.equal((await registrar(base, 'ana')).status, 409);
    assert.equal((await post(base, '/api/auth/entrar', { usuario: 'ana', clave: 'clave-de-prueba' })).status, 200);
    assert.equal((await post(base, '/api/auth/entrar', { usuario: 'ana', clave: 'otra-clave' })).status, 401);
    for (const nombre of ['constructor', '__proto__', 'con', 'nul']) {
      assert.equal((await registrar(base, nombre)).status, 400, `registro de ${nombre}`);
      assert.equal((await post(base, '/api/auth/entrar', { usuario: nombre, clave: 'clave-de-prueba' })).status, 401, `entrar como ${nombre}`);
    }
  });
});

test('niños: hace falta cuenta, y una partida válida se guarda', async () => {
  await conServidor({}, async ({ base }) => {
    assert.equal((await fetch(`${base}/api/ninos`)).status, 401);
    const cookie = cookieDe(await registrar(base, 'nina'));
    const partida = { mundo: 'animales', juego: 'toca', aciertos: ['animales:dog'], fallos: ['animales:cat'] };
    const res = await post(base, '/api/ninos/partida', partida, cookie);
    assert.equal(res.status, 200);
    assert.equal((await res.json()).estrellas, 2);
    const vista = await (await fetch(`${base}/api/ninos`, { headers: { cookie } })).json();
    assert.equal(vista.mundos[0].estrellas.toca, 2);
    assert.deepEqual(vista.repaso, ['animales:cat']);
    assert.equal((await post(base, '/api/ninos/partida', { ...partida, mundo: 'marte' }, cookie)).status, 400);
  });
});

test('entrevistas: hace falta cuenta, se guarda al contestar y otra ventana no la pisa', async () => {
  await conServidor({}, async ({ base }) => {
    assert.equal((await fetch(`${base}/api/entrevistas`)).status, 401);
    const cookie = cookieDe(await registrar(base, 'eva'));
    let turno; // como la página: cada paso dice qué pregunta tenía delante
    const paso = async (ruta, cuerpo) => { const r = await post(base, `/api/entrevistas/${ruta}`, { turno, ...cuerpo }, cookie); const j = await r.json(); turno = j.sesion?.turno || turno; return { status: r.status, ...j }; };
    const ver = async () => (await fetch(`${base}/api/entrevistas`, { headers: { cookie } })).json();
    assert.equal((await ver()).iaDisponible, false);
    for (const malo of [{ modo: 'constructor' }, { modo: 'real', tema: '__proto__' }, { modo: 'real', nivel: 9 }, { modo: 'real', nivel: 0, duracion: 999 }]) assert.equal((await paso('empezar', { nivel: 0, duracion: 4, ...malo })).status, 400);
    // El caso se elige al azar: se repite hasta que toca el de la API lenta. Sin contestar, no queda nada guardado.
    let sesion;
    for (let i = 0; i < 60 && !/200 milisegundos/.test(sesion?.actual.pregunta); i++) {
      if (sesion) await paso('terminar', { sesion: sesion.id });
      ({ sesion } = await paso('empezar', { modo: 'aprendizaje', tema: 'rendimiento', nivel: 0, duracion: 4, ia: true }));
    }
    assert.match(sesion.actual.pregunta, /200 milisegundos/);
    assert.equal(sesion.ia, false); // sin clave no se puede activar Claude
    assert.equal((await paso('continuar', { sesion: sesion.id })).status, 400);
    assert.equal((await paso('responder', { sesion: sesion.id, respuesta: '  ' })).status, 400);
    assert.equal((await paso('responder', { sesion: sesion.id, respuesta: 'x'.repeat(4001) })).status, 413);
    assert.equal((await paso('responder', { sesion: 'otra', respuesta: 'hola' })).status, 409);
    assert.equal((await paso('pista', { sesion: sesion.id })).sesion.actual.pistas.length, 1);
    const r = await paso('responder', { sesion: sesion.id, respuesta: 'Creo que el servidor está saturado por demasiadas solicitudes.' });
    assert.equal(r.sesion.fase, 'evaluacion');
    assert.equal((await paso('responder', { sesion: sesion.id, respuesta: 'otra vez' })).status, 409);
    assert.match((await paso('continuar', { sesion: sesion.id })).sesion.actual.pregunta, /CPU está al 15 %/);
    const v = await ver();
    assert.equal(v.perfil.respuestas, 1);
    assert.equal(v.sesion.hechas, 1); // se puede retomar
    assert.equal((await paso('terminar', { sesion: sesion.id })).sesion.fase, 'fin');
    assert.equal((await ver()).historial.length, 1);
    assert.equal((await paso('cerrar', { sesion: sesion.id })).sesion, null);
    assert.equal((await paso('pregunta', { titulo: 'Última venta', indice: 7 })).status, 400);
    assert.equal((await paso('pregunta', { titulo: 'Última venta', indice: 1 })).status, 200);
    assert.deepEqual((await ver()).perfil.preguntasFalladas, ['Última venta']);
    await paso('pregunta', { titulo: 'Última venta', indice: 0 });
    assert.deepEqual((await ver()).perfil.preguntasFalladas, []);
    assert.equal((await paso('inventada', {})).status, 404);
  });
});

test('recordatorio: cada cuenta guarda el suyo y hace falta sesión', async () => {
  await conServidor({}, async ({ base }) => {
    assert.equal((await fetch(`${base}/api/recordatorio`)).status, 401);
    assert.equal((await post(base, '/api/recordatorio/probar', {})).status, 401);
    const [ana, leo] = [cookieDe(await registrar(base, 'ana')), cookieDe(await registrar(base, 'leo'))];
    const ver = async (cookie) => (await fetch(`${base}/api/recordatorio`, { headers: { cookie } })).json();
    assert.equal((await post(base, '/api/recordatorio', { activo: true, hora: '99:00' }, ana)).status, 400);
    assert.equal((await post(base, '/api/recordatorio', { activo: true, hora: '19:30' }, ana)).status, 200);
    const { activo, hora } = await ver(ana);
    assert.deepEqual([activo, hora], [true, '19:30']);
    assert.equal((await ver(leo)).activo, false);
  });
});

test('entrevistas: ni la entrevista real adelanta notas ni otra pestaña contesta la pregunta equivocada', async () => {
  await conServidor({}, async ({ base }) => {
    const cookie = cookieDe(await registrar(base, 'ines'));
    const paso = async (ruta, cuerpo) => { const r = await post(base, `/api/entrevistas/${ruta}`, cuerpo, cookie); return { status: r.status, ...(await r.json()) }; };
    const ver = async () => (await fetch(`${base}/api/entrevistas`, { headers: { cookie } })).json();
    const { sesion } = await paso('empezar', { modo: 'real', tema: 'rendimiento', nivel: 0, duracion: 4 });
    const envio = { sesion: sesion.id, turno: sesion.turno, respuesta: 'Miraría los registros y las métricas para tener datos' };
    const dobles = await Promise.all([paso('responder', envio), paso('responder', envio)]);
    assert.deepEqual(dobles.map((r) => r.status).sort(), [200, 409]);
    assert.equal((await paso('responder', { ...envio, turno: undefined })).status, 409);
    const v = await ver();
    assert.equal(v.sesion.hechas, 1);
    assert.equal(v.perfil.respuestas, 0);
    assert.deepEqual(v.perfil.reforzar, []);
    assert.equal((await paso('empezar', { modo: 'aprendizaje', nivel: 0, duracion: 4 })).status, 400); // no pisa la abierta
    assert.equal((await paso('empezar', { modo: ['real'], nivel: 0, duracion: 4 })).status, 400);
    await paso('terminar', { sesion: sesion.id });
    assert.equal((await ver()).perfil.respuestas, 1);
  });
});

test('entrevistas: la prueba técnica ejecuta el código de verdad', { skip: process.platform !== 'win32' }, async () => {
  await conServidor({}, async ({ base }) => {
    const cookie = cookieDe(await registrar(base, 'leo'));
    const paso = async (ruta, cuerpo) => (await post(base, `/api/entrevistas/${ruta}`, cuerpo, cookie)).json();
    const { sesion } = await paso('empezar', { modo: 'prueba', tema: 'datos', nivel: 0, duracion: 4 });
    const mala = 'SELECT d.nombre, COUNT(*) AS n FROM deptos d JOIN empleados e ON e.depto_id = d.id GROUP BY d.id ORDER BY n DESC, d.nombre';
    const { id, turno } = sesion;
    const probado = await paso('probar', { sesion: id, turno, codigo: mala });
    assert.deepEqual(probado.tests.map((t) => t.ok), [true]);
    assert.equal(probado.ocultas, 4);
    const { evaluacion } = (await paso('responder', { sesion: id, turno, respuesta: mala })).sesion.conversacion[0];
    assert.ok(evaluacion.puntaje > 0 && evaluacion.puntaje < 100);
    assert.match(evaluacion.modelo.codigo, /LEFT JOIN/);
  });
});

test('en red y sin invitación, los registros simultáneos solo crean una cuenta', async () => {
  await conServidor({ HOST: '127.0.0.1' }, async ({ base }) => {
    const res = await Promise.all(['uno', 'dos', 'tres', 'cuatro'].map((u) => registrar(base, u)));
    const estados = res.map((r) => r.status).sort();
    assert.deepEqual(estados, [200, 403, 403, 403]);
  });
});

test('en red con invitación, se pide siempre, también para la primera cuenta', async () => {
  await conServidor({ HOST: '127.0.0.1', FORJA_INVITACION: 'codigo-de-prueba' }, async ({ base }) => {
    assert.equal((await (await fetch(`${base}/api/auth/me`)).json()).invitacion, true);
    assert.equal((await registrar(base, 'ana')).status, 403);
    assert.equal((await registrar(base, 'ana', { invitacion: 'mal' })).status, 403);
    assert.equal((await registrar(base, 'ana', { invitacion: 'codigo-de-prueba' })).status, 200);
    assert.equal((await registrar(base, 'luis', { invitacion: 'codigo-de-prueba' })).status, 200);
  });
});

test('los POST sin origen, de otro origen o sin JSON se rechazan', async () => {
  await conServidor({}, async ({ base }) => {
    const intento = (headers) => fetch(`${base}/api/auth/salir`, { method: 'POST', headers, body: '{}' });
    assert.equal((await intento({ 'content-type': 'application/json' })).status, 403);
    assert.equal((await intento({ 'content-type': 'application/json', origin: 'http://evil.example' })).status, 403);
    assert.equal((await intento({ 'content-type': 'text/plain', origin: base })).status, 403);
  });
});

test('un cuerpo demasiado grande recibe un 413 con su mensaje', async () => {
  await conServidor({}, async ({ port }) => {
    const respuesta = await new Promise((resolve, reject) => {
      const req = http.request({ port, host: '127.0.0.1', path: '/api/auth/entrar', method: 'POST', headers: { 'content-type': 'application/json', origin: `http://127.0.0.1:${port}` } }, (res) => {
        let texto = '';
        res.on('data', (d) => { texto += d; });
        res.on('end', () => resolve({ status: res.statusCode, texto }));
      });
      req.on('error', reject);
      req.end(Buffer.alloc(5_000_000, 'x'));
    });
    assert.equal(respuesta.status, 413);
    assert.match(respuesta.texto, /demasiado grande/);
  });
});

test('la página lleva CSP y sin sesión la API no contesta', async () => {
  await conServidor({}, async ({ base }) => {
    const pagina = await fetch(`${base}/`);
    assert.match(pagina.headers.get('content-security-policy'), /script-src 'self'/);
    assert.equal((await fetch(`${base}/api/state`)).status, 401);
    const error = await fetch(`${base}/admin`, { headers: { accept: 'text/html,*/*' } });
    assert.equal(error.status, 404);
    assert.match(await error.text(), /Esta página no existe/);
    assert.ok(error.headers.get('content-security-policy'));
    assert.equal(await (await fetch(`${base}/admin`)).text(), 'No encontrado');
    for (const rara of ['//admin', '//admin/app.js', '//', '/index.html::$DATA']) assert.equal((await fetch(base + rara)).status, 404, rara);
    assert.equal((await fetch(`${base}/..%2fserver.js`)).status, 404);
  });
});

test('las peticiones dirigidas a otro nombre se rechazan (DNS rebinding)', async () => {
  await conServidor({}, async ({ port }) => {
    const status = await new Promise((resolve, reject) => {
      http.get({ port, host: '127.0.0.1', path: '/', headers: { host: 'evil.example' } }, (res) => { res.resume(); resolve(res.statusCode); }).on('error', reject);
    });
    assert.equal(status, 403);
  });
});

test('un envío vacío no borra el último código ni la nota; uno real sí queda', async () => {
  await conServidor({}, async ({ base, data }) => {
    const cookie = cookieDe(await registrar(base, 'ana'));
    const { tracks } = await (await fetch(`${base}/api/state`, { headers: { cookie } })).json();
    const id = tracks[0].challenges[0].id;
    const reto = await (await fetch(`${base}/api/challenge/${id}`, { headers: { cookie } })).json();
    const codigo = '# un intento real pero flojo, con bastante texto\nprint("hola")\n';
    assert.equal((await post(base, '/api/submit', { id, code: codigo }, cookie)).status, 200);
    const vacio = await post(base, '/api/submit', { id, code: reto.starter }, cookie);
    assert.equal((await vacio.json()).result.empty, true);
    const guardado = JSON.parse(fs.readFileSync(path.join(data, 'progreso', 'ana.json'), 'utf8'));
    assert.equal(guardado.attempts[id].code, codigo);
    assert.equal(guardado.attempts[id].count, 1);
  });
});

test('un archivo de cuentas dañado da un error claro y no se sobrescribe', async () => {
  await conServidor({}, async ({ base, data }) => {
    await registrar(base, 'ana');
    const archivo = path.join(data, 'usuarios.json');
    fs.writeFileSync(archivo, '{ roto');
    const res = await registrar(base, 'luis');
    assert.equal(res.status, 500);
    assert.match((await res.json()).error, /dañado/);
    assert.equal(fs.readFileSync(archivo, 'utf8'), '{ roto');
  });
});

test('arrancar hace la copia del día sin sesiones', async () => {
  const { hacerCopia } = (() => {
    process.env.FORJA_DATA = fs.mkdtempSync(path.join(os.tmpdir(), 'forja-prueba-'));
    return require('../src/servidor/datos');
  })();
  const data = process.env.FORJA_DATA;
  try {
    assert.equal(hacerCopia(), null); // sin cuentas, nada que copiar
    fs.writeFileSync(path.join(data, 'usuarios.json'), '{}');
    fs.writeFileSync(path.join(data, 'sesiones.json'), '{}');
    const destino = hacerCopia();
    assert.ok(fs.existsSync(path.join(destino, 'usuarios.json')));
    assert.ok(!fs.existsSync(path.join(destino, 'sesiones.json')));
    assert.equal(hacerCopia(), null); // la de hoy ya existe
  } finally {
    fs.rmSync(data, { recursive: true, force: true });
  }
});

test('de memoria: empieza en blanco, no pisa tu código y solo vale con un reto superado', async () => {
  await conServidor({}, async ({ base }) => {
    const cookie = cookieDe(await registrar(base, 'memo'));
    const reto = require('../src/servidor/catalogo').CHALLENGES.find((x) => x.id === 'pr-2');
    const ver = (q) => fetch(`${base}/api/challenge/pr-2?explorar=1&${q}`, { headers: { cookie } }).then((r) => r.json());
    const enviar = (code, memoria) => post(base, '/api/submit', { id: 'pr-2', code, explorar: true, memoria }, cookie).then((r) => r.json());
    assert.equal((await ver('memoria=1')).memoria, false, 'sin superarlo se abre normal');
    assert.equal((await enviar(reto.solution, false)).challenge.status, 'done');
    const vista = await ver('memoria=1');
    assert.equal(vista.memoria, true);
    assert.equal(vista.code, reto.starter);
    assert.equal(vista.solution, null);
    assert.deepEqual([vista.hints, vista.checks, vista.last], [[], [], null]);
    const mal = await enviar('# Un intento de memoria que no llega', true);
    assert.ok(mal.result.score < 7);
    assert.equal(mal.challenge.solution, null, 'fallar no enseña la solución');
    assert.equal((await ver('')).code, reto.solution, 'tu código bueno sigue guardado');
    assert.equal((await ver('')).best, vista.best);
    const bien = await enviar(reto.solution, true);
    assert.equal(bien.challenge.solution, reto.solution, 'al lograrlo vuelve la vista normal');
  });
});

test('an independent assessment preserves grading, failed attempts cannot claim mastery', async () => {
  await conServidor({}, async ({ base }) => {
    const cookie = cookieDe(await registrar(base,'demuestra'));
    const id = 'pr-2';
    const challenge = require('../src/servidor/catalogo').CHALLENGES.find(x=>x.id===id);
    const attempt = code => post(base,'/api/submit',{id,code,explorar:true,examen:true},cookie).then(r=>r.json());
    const failed = await attempt('# Sin documentación suficiente');
    assert.equal(failed.challenge.status,'locked');
    assert.equal(failed.challenge.solution,null);
    assert.equal(failed.challenge.attempts,0);
    const passed = await attempt(challenge.solution);
    assert.equal(passed.result.source,'local');
    assert.equal(passed.challenge.status,'done');
    assert.equal(passed.challenge.attempts,1);
    assert.equal(passed.challenge.solution,null);
    assert.equal(passed.challenge.solutionUnlocked,false);
    assert.equal(passed.challenge.hints.length,0);
  });
});

test('exploration opens a locked exercise explicitly without revealing its solution or inventing a score', async () => {
  await conServidor({}, async ({ base }) => {
    const route = '/api/challenge/pb-2';
    assert.equal((await fetch(base + route + '?explorar=1')).status, 401);
    const cookie = cookieDe(await registrar(base, 'explora'));
    const get = url => fetch(base + url, { headers: { cookie } });
    assert.equal((await get(route)).status, 403);
    const view = await (await get(route + '?explorar=1')).json();
    assert.equal(view.id, 'pb-2');
    assert.equal(view.solution, null);
    assert.equal(view.attempts, 0);
    assert.equal((await get('/api/recorrido/pb-2?explorar=1')).status, 200);
    assert.equal((await post(base, '/api/run', {id:'pb-2', code:'print(1)'}, cookie)).status, 403);
    assert.equal((await post(base, '/api/submit', {id:'pb-2', code:'print(1)'}, cookie)).status, 403);
    assert.equal((await get(route)).status, 403);
  });
});

test('ejecutar: corre el código, muestra lo impreso y no cuenta como intento', async () => {
  await conServidor({}, async ({ base }) => {
    const sinSesion = await post(base, '/api/run', { id: 'pb-1', code: 'print(1)' });
    assert.equal(sinSesion.status, 401);
    const cookie = cookieDe(await registrar(base, 'ejecuta'));
    const r = await (await post(base, '/api/run', { id: 'pb-1', code: 'def saludo(n):\n    return "Hola, " + n\nprint("probando")' }, cookie)).json();
    if (process.platform === 'win32') {
      assert.match(r.salida, /probando/, r.error);
      assert.deepEqual(r.llamadas.map((l) => l.valor), ["'Hola, Ana'", "'Hola, Luis'"]);
    }
    const reto = await (await fetch(`${base}/api/challenge/pb-1`, { headers: { cookie } })).json();
    assert.equal(reto.attempts, 0);
    assert.equal(reto.solution, null);
    assert.equal((await post(base, '/api/run', { id: 'pb-2', code: 'print(1)' }, cookie)).status, 403);
    assert.equal((await post(base, '/api/run', { id: 'pb-1', code: 'x'.repeat(20_001) }, cookie)).status, 413);
    assert.equal((await post(base, '/api/run', { id: 'pb-1' }, cookie)).status, 400);
    // Lecciones visuales: código sin reto, con las mismas protecciones.
    const libre = (cuerpo, c = cookie) => post(base, '/api/run', { libre: true, ...cuerpo }, c);
    assert.equal((await libre({ code: 'x = 2', ejemplos: [] }, '')).status, 401);
    for (const cuerpo of [{ ejemplos: [] }, { code: 'x = 2' }, { code: 'x = 2', ejemplos: [1] }, { code: 'x = 2', ejemplos: Array(13).fill('x') }, { code: 'x = 2', ejemplos: ['x'.repeat(201)] }]) {
      assert.equal((await libre(cuerpo)).status, 400, JSON.stringify(cuerpo).slice(0, 60));
    }
    assert.equal((await libre({ code: 'x'.repeat(20_001), ejemplos: [] })).status, 413);
    if (process.platform === 'win32') {
      const l = await (await libre({ code: 'x = 2\nprint("sí")', ejemplos: ['x * 21'] })).json();
      assert.equal(l.salida, 'sí');
      assert.equal(l.llamadas[0].valor, '42');
    }
  });
});

test('estudio: repaso y apuntes por cuenta entre sesiones, con validación', async () => {
  await conServidor({}, async ({ base }) => {
    const ruta = '/api/estudio?cuenta=ana';
    const id = 'l-fund-variables';
    const leer = cookie => fetch(base + '/api/estudio/' + id + '?cuenta=' + (cookie === otra ? 'eva' : 'ana'), { headers: { cookie } }).then(r => r.json());
    const ana = cookieDe(await registrar(base, 'ana'));
    const otra = cookieDe(await registrar(base, 'eva'));
    const sesion = cookieDe(await post(base, '/api/auth/entrar', { usuario: 'ana', clave: 'clave-de-prueba' }));
    assert.equal((await fetch(base + ruta)).status, 401);
    const tarjeta = { nivel: 1, fecha: Date.now() + 86400000 };
    assert.equal((await post(base, ruta, { id, indice: 0, ...tarjeta }, ana)).status, 200);
    assert.equal((await post(base, ruta, { id, apunte: 'Ejemplo', anterior: '' }, sesion)).status, 200);
    assert.equal((await post(base, ruta, { id, apunte: 'Otro', anterior: '' }, ana)).status, 409);
    for (const cambio of [{ indice: 999, ...tarjeta }, { apunte: 'x'.repeat(4001) }, { id: '__proto__' }]) {
      assert.equal((await post(base, ruta, { id, ...cambio }, ana)).status, 400);
    }
    assert.deepEqual(await leer(sesion), { tarjetas: { 0: tarjeta }, apunte: 'Ejemplo' });
    for (const cambio of [{ apunte: 'Nota de Ana', anterior: '' }, { indice: 1, ...tarjeta }]) {
      assert.equal((await post(base, ruta, { id, ...cambio }, otra)).status, 409);
    }
    for (const url of ['/api/estudio', ruta, '/api/estudio/' + id + '?cuenta=ana']) {
      assert.equal((await fetch(base + url, { headers: { cookie: otra } })).status, 409);
    }
    assert.deepEqual(await leer(otra), { tarjetas: {}, apunte: '' });
    const listado = await (await fetch(base + ruta, { headers: { cookie: ana } })).json();
    assert.deepEqual(listado, { [id]: { 0: tarjeta } });
  });
});

test('api: "Mueve la llama" pide sesión, rechaza programas que no ganan y guarda las estrellas', async () => {
  await conServidor({}, async ({ base }) => {
    assert.equal((await fetch(`${base}/api/aventura/llama`)).status, 401);
    const cookie = cookieDe(await registrar(base, 'llamita'));
    const juega = (codigo) => post(base, '/api/aventura/llama', { nivel: 'laberinto-1', codigo, pistas: 0 }, cookie);
    assert.equal((await juega('avanzar()')).status, 422);
    assert.equal((await juega(5)).status, 400);
    const bien = await juega('avanzar()\navanzar()\ngirar_derecha()\navanzar()\navanzar()');
    assert.equal(bien.status, 200);
    assert.equal((await bien.json()).estrellas, 3);
    const vista = await (await fetch(`${base}/api/aventura/llama`, { headers: { cookie } })).json();
    assert.equal(vista.mundos[0].niveles[0].estrellas, 3);
  });
});
