// Cuentas, límites y cabeceras contra un servidor de verdad con datos temporales.
const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { limitadorPor } = require('../src/servidor/limites');

const RAIZ = path.join(__dirname, '..');
let puerto = 4300 + (process.pid % 400);
const CLAVE = 'clave-de-prueba';

async function conServidor(fn, preparar = () => {}) {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'forja-seguridad-'));
  preparar(data);
  const port = puerto++;
  const hijo = spawn(process.execPath, [path.join(RAIZ, 'src', 'servidor', 'server.js')], { env: { ...process.env, PORT: String(port), FORJA_DATA: data, HOST: '', ANTHROPIC_API_KEY: ' ' }, stdio: 'ignore' });
  const base = `http://127.0.0.1:${port}`;
  try {
    for (let i = 0; ; i++) {
      try { if ((await fetch(`${base}/api/ping`)).ok) break; } catch { /* aún arrancando */ }
      if (i > 100) throw new Error('El servidor no arrancó');
      await new Promise((r) => setTimeout(r, 100));
    }
    const post = (ruta, cuerpo) => fetch(base + ruta, { method: 'POST', headers: { 'content-type': 'application/json', origin: base }, body: JSON.stringify(cuerpo) });
    await fn({ base, data, post, usuarios: () => JSON.parse(fs.readFileSync(path.join(data, 'usuarios.json'), 'utf8')) });
  } finally {
    hijo.kill();
    await new Promise((r) => hijo.on('exit', r));
    fs.rmSync(data, { recursive: true, force: true, maxRetries: 3 });
  }
}
const cookieDe = (r) => r.headers.get('set-cookie').split(';')[0];

// Una cuenta como las de antes: scrypt con el coste por defecto de Node y una clave corta.
const SAL = 'aa'.repeat(16);
const antigua = (clave) => ({ sal: SAL, hash: crypto.scryptSync(clave, SAL, 64).toString('hex'), creado: '2026-01-01T00:00:00.000Z' });

test('una contraseña nueva necesita 10 caracteres', async () => {
  await conServidor(async ({ post, usuarios }) => {
    const corta = await post('/api/auth/registro', { usuario: 'ana', clave: '123456789' });
    assert.equal(corta.status, 400);
    assert.equal((await corta.json()).error, 'La contraseña debe tener de 10 a 200 caracteres.');
    assert.equal((await post('/api/auth/registro', { usuario: 'ana', clave: '1234567890' })).status, 200);
    assert.deepEqual(usuarios().ana.coste, { N: 65536, r: 8, p: 2 });
  });
});

test('una cuenta antigua entra con su clave corta y su hash se refuerza sin cambiar lo demás', async () => {
  await conServidor(async ({ post, usuarios }) => {
    const antes = usuarios();
    assert.equal((await post('/api/auth/entrar', { usuario: 'vieja', clave: 'mala-mala' })).status, 401);
    assert.deepEqual(usuarios(), antes, 'una clave mala no cambia nada');
    assert.equal((await post('/api/auth/entrar', { usuario: 'vieja', clave: 'corta1' })).status, 200);
    const { vieja, otra } = usuarios();
    assert.deepEqual(vieja.coste, { N: 65536, r: 8, p: 2 });
    assert.notEqual(vieja.hash, antes.vieja.hash);
    assert.notEqual(vieja.sal, antes.vieja.sal);
    assert.equal(vieja.creado, antes.vieja.creado);
    assert.deepEqual(otra, antes.otra);
    assert.equal((await post('/api/auth/entrar', { usuario: 'vieja', clave: 'corta1' })).status, 200, 'sigue entrando después');
    assert.equal((await post('/api/auth/entrar', { usuario: 'vieja', clave: 'corta2' })).status, 401);
  }, (data) => fs.writeFileSync(path.join(data, 'usuarios.json'), JSON.stringify({ vieja: antigua('corta1'), otra: antigua('otra-1') })));
});

test('un coste dañado en el archivo no deja fuera a la cuenta', async () => {
  const costes = { vacio: {}, parcial: { N: 16384 }, texto: 'x', enorme: { N: 2 ** 40, r: 8, p: 1 } };
  await conServidor(async ({ post, usuarios }) => {
    for (const usuario of Object.keys(costes)) {
      assert.equal((await post('/api/auth/entrar', { usuario, clave: 'corta1' })).status, 200, usuario);
      assert.deepEqual(usuarios()[usuario].coste, { N: 65536, r: 8, p: 2 }, usuario);
    }
  }, (data) => fs.writeFileSync(path.join(data, 'usuarios.json'), JSON.stringify(Object.fromEntries(Object.entries(costes).map(([u, coste]) => [u, { ...antigua('corta1'), coste }])))));
});

test('limitadorPor: cada clave lleva su cuenta y se renueva al pasar la ventana', () => {
  let ahora = 0;
  const puede = limitadorPor(2, 1000, () => ahora);
  assert.deepEqual([puede('a'), puede('a'), puede('a'), puede('b')], [true, true, false, true]);
  ahora = 1000;
  assert.equal(puede('a'), true);
});

test('demasiadas peticiones de una cuenta reciben 429 y no cortan a otra', async () => {
  await conServidor(async ({ base, post }) => {
    const [ana, luis] = [cookieDe(await post('/api/auth/registro', { usuario: 'ana', clave: CLAVE })), cookieDe(await post('/api/auth/registro', { usuario: 'luis', clave: CLAVE }))];
    const pide = (cookie) => fetch(`${base}/api/recordatorio`, { headers: { cookie } });
    const estados = [];
    for (let i = 0; i < 7; i++) estados.push(...await Promise.all(Array.from({ length: 50 }, () => pide(ana).then((r) => r.status))));
    assert.equal(estados.filter((s) => s === 200).length, 300);
    assert.equal(estados.filter((s) => s === 429).length, 50);
    const frenada = await pide(ana);
    assert.equal(frenada.headers.get('retry-after'), '60');
    assert.match((await frenada.json()).error, /Demasiadas peticiones/);
    assert.equal((await pide(luis)).status, 200);
    assert.equal((await fetch(`${base}/api/ping`)).status, 200);
  });
});

test('todas las respuestas llevan las cabeceras de seguridad', async () => {
  await conServidor(async ({ base }) => {
    for (const ruta of ['/', '/app.js', '/api/state', '/no-existe']) {
      const { headers } = await fetch(base + ruta);
      assert.equal(headers.get('referrer-policy'), 'no-referrer', ruta);
      assert.equal(headers.get('permissions-policy'), 'camera=(), geolocation=(), payment=(), usb=(), microphone=(self)', ruta);
      assert.equal(headers.get('cross-origin-resource-policy'), 'same-origin', ruta);
      assert.equal(headers.get('x-content-type-options'), 'nosniff', ruta);
    }
  });
});
