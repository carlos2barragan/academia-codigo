// Forja en el móvil: qué direcciones abre, quién puede entrar y que esté cerrada mientras no se active.
const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const movil = require('../src/servidor/movil');
const { matriz } = require('../public/qr');

test('solo cuenta las direcciones privadas de las interfaces permitidas', () => {
  const d = (address, extra = {}) => ({ address, family: 'IPv4', internal: false, ...extra });
  const interfaces = {
    'Wi-Fi': [d('192.168.1.20'), d('fe80::1', { family: 'IPv6' })],
    Ethernet: [d('8.8.8.8'), d('172.20.0.4')],
    'vEthernet (WSL)': [d('172.28.0.1')],
    'Loopback Pseudo-Interface 1': [d('127.0.0.1', { internal: true })],
  };
  assert.deepEqual(movil.direcciones(interfaces, ['Wi-Fi', 'Ethernet', 'Loopback Pseudo-Interface 1']), ['192.168.1.20', '172.20.0.4']);
  assert.deepEqual(movil.direcciones(interfaces, []), []);
  assert.equal(movil.esLocal('::1') && movil.esLocal('127.0.0.1') && movil.esLocal('::ffff:127.0.0.1'), true);
  assert.equal(movil.esLocal('192.168.1.7') || movil.esLocal(undefined), false);
});

test('en la red de casa: cerrada por defecto; al activarla se entra pero no se crean cuentas; se apaga sola', async (t) => {
  const redes = await movil.conectadas();
  const [ip] = movil.direcciones(os.networkInterfaces(), redes.map((r) => r.interfaz));
  if (!ip) return t.skip('este equipo no es Windows o no tiene red privada');
  const guarda = (ajuste) => fs.writeFileSync(path.join(data, 'movil.json'), JSON.stringify(ajuste));
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'forja-movil-'));
  const port = 3900 + (process.pid % 90);
  const hijo = spawn(process.execPath, [path.join(__dirname, '..', 'src', 'servidor', 'server.js')], { env: { ...process.env, PORT: String(port), FORJA_DATA: data, HOST: '', ANTHROPIC_API_KEY: ' ' }, stdio: 'ignore' });
  const casa = `http://127.0.0.1:${port}`, red = `http://${ip}:${port}`;
  const responde = async (base) => { try { return (await fetch(`${base}/api/ping`, { headers: { connection: 'close' } })).ok; } catch { return false; } };
  const hasta = async (fn) => { for (let i = 0; i < 100; i++) { if (await fn()) return true; await new Promise((r) => setTimeout(r, 100)); } return false; };
  const post = (base, ruta, cuerpo, cookie = '') => fetch(base + ruta, { method: 'POST', headers: { 'content-type': 'application/json', origin: base, cookie }, body: JSON.stringify(cuerpo) });
  try {
    assert.ok(await hasta(() => responde(casa)), 'el servidor arranca');
    assert.equal(await responde(red), false, 'sin activar no se oye desde la red');
    const ana = { usuario: 'ana', clave: 'clave-de-prueba' };
    assert.equal((await post(casa, '/api/auth/registro', ana)).status, 200);

    guarda({ activo: true, redes: ['{otra-red}'] });
    await new Promise((r) => setTimeout(r, 4500));
    assert.equal(await responde(red), false, 'activado en otra red, en esta no se abre');

    guarda({ activo: true, redes: redes.map((r) => r.id) });
    assert.ok(await hasta(() => responde(red)), 'al activarlo se abre sin reiniciar');
    assert.equal((await (await fetch(`${red}/api/auth/me`)).json()).movil, true);
    assert.equal((await post(red, '/api/auth/registro', { ...ana, usuario: 'intruso' })).status, 403);
    assert.equal((await fetch(`${red}/api/state`)).status, 401, 'sin sesión no se ve nada');
    const entra = await post(red, '/api/auth/entrar', ana);
    assert.equal(entra.status, 200);
    assert.match(entra.headers.get('set-cookie'), /Max-Age=604800$/, 'en el móvil la sesión dura 7 días');
    const cookie = entra.headers.get('set-cookie').split(';')[0];
    // 40 intentos a la vez con la clave buena al final: el límite los frena, y el dueño sigue entrando en su equipo.
    const intentos = await Promise.all(Array.from({ length: 40 }, (_, i) => post(red, '/api/auth/entrar', { ...ana, clave: i === 39 ? ana.clave : `mala-${i}-clave` })));
    assert.equal(intentos.filter((r) => r.status === 401).length, 5);
    assert.equal(intentos.filter((r) => r.status === 429).length, 35);
    assert.equal((await post(casa, '/api/auth/entrar', ana)).status, 200);
    const vista = await (await fetch(`${red}/api/movil`, { headers: { cookie } })).json();
    assert.ok(vista.activo && vista.direcciones.includes(red));

    assert.equal((await post(casa, '/api/movil', { activo: true }, cookie)).status, 400, 'desde la página no se activa');
    // Solo se apaga desde el ordenador: otra cuenta de la red no puede dejar sin acceso a nadie.
    assert.equal(vista.local, false);
    assert.equal((await post(red, '/api/movil', { activo: false }, cookie)).status, 403);
    assert.ok(await responde(red), 'sigue abierto');
    assert.equal((await post(casa, '/api/movil', { activo: false }, cookie)).status, 200);
    assert.ok(await hasta(async () => !(await responde(red))), 'al apagarlo se cierra');
    assert.ok(await responde(casa), 'en el ordenador sigue funcionando');
  } finally {
    hijo.kill();
    await new Promise((r) => hijo.on('exit', r));
    fs.rmSync(data, { recursive: true, force: true, maxRetries: 3 });
  }
});

test('el código QR tiene el tamaño y las marcas del estándar', () => {
  const m = matriz('http://192.168.1.20:3000');
  assert.equal(m.length, 25); // versión 2
  assert.ok(m.every((fila) => fila.length === 25));
  // Las tres esquinas y el módulo que siempre va oscuro.
  for (const [y, x] of [[0, 0], [0, 18], [18, 0]]) assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map((i) => Number(m[y + 1][x + i])), [1, 0, 0, 0, 0, 0, 1]);
  assert.equal(Boolean(m[17][8]), true);
  assert.throws(() => matriz('x'.repeat(200)));
});

test('el teclado del móvil: comillas y guiones de imprenta se cambian por los de programar', () => {
  const { arreglaTecla, teclasDe } = require('../public/movil');
  assert.deepEqual(arreglaTecla('print(“', 7), { texto: 'print("', cursor: 7 });
  assert.deepEqual(arreglaTecla('a —b', 3), { texto: 'a --b', cursor: 4 });
  assert.equal(arreglaTecla('print("', 7), null);
  assert.equal(arreglaTecla('“ya estaba” y sigo', 18), null, 'solo se toca lo que se acaba de escribir');
  for (const lang of ['python', 'html', 'csharp', 'php']) assert.equal(new Set(teclasDe(lang)).size, teclasDe(lang).length);
  assert.equal(teclasDe('html')[0], '<');
});

test('la vista previa: los enlaces internos se quedan dentro y los externos no la borran', () => {
  const { enlacesDePrevia: p } = require('../public/movil');
  assert.equal(p('<a class="b" href="#contacto">Ir</a>'), '<a class="b" href="about:srcdoc#contacto">Ir</a>');
  assert.equal(p("<a href='https://a.b'>x</a>"), "<a target=\"_blank\" href='https://a.b'>x</a>");
  assert.equal(p('<article data-href="#x"><a>sin destino</a></article>'), '<article data-href="#x"><a>sin destino</a></article>');
});

test('movil.ps1: ninguna variable pisa un parámetro (PowerShell no distingue mayúsculas)', () => {
  const ps = fs.readFileSync(path.join(__dirname, '..', 'app', 'movil.ps1'), 'utf8');
  const parametros = ps.match(/^param\((.*)\)\r?$/m)[1].match(/\$(\w+)/g).map((p) => p.toLowerCase());
  const permitidas = ['$puerto']; // se cambia a propósito por el de .env
  for (const [, v] of ps.matchAll(/^\s*(\$\w+)\s*\+?=/gm)) assert.ok(!parametros.includes(v.toLowerCase()) || permitidas.includes(v.toLowerCase()), v);
});
