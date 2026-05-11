// Cuentas y sesiones. Las contraseñas se guardan con scrypt y sal propia; las sesiones, como hash
// del token de la cookie.
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { promisify } = require('node:util');
const { SESSION_DAYS } = require('./config');
const { OLD_PROGRESS, USERS_FILE, progressFile, readJson, writeJson, readSesiones, writeSesiones } = require('./datos');

const USUARIO_RE = /^[a-z0-9_-]{3,20}$/;
// Nombres que chocan con propiedades de los objetos de JavaScript o con dispositivos de Windows.
const RESERVADOS = new Set(['constructor', 'prototype', '__proto__', 'con', 'prn', 'aux', 'nul',
  ...Array.from({ length: 9 }, (_, i) => `com${i + 1}`), ...Array.from({ length: 9 }, (_, i) => `lpt${i + 1}`)]);
const usuarioValido = (usuario) => USUARIO_RE.test(usuario);
const usuarioDisponible = (usuario) => usuarioValido(usuario) && !RESERVADOS.has(usuario);

// Solo las cuentas de verdad: usuarios['constructor'] encontraría una propiedad heredada de Object.
const cuentaDe = (usuarios, usuario) => (Object.hasOwn(usuarios, usuario) ? usuarios[usuario] : undefined);
const hayCuentas = () => Object.keys(readJson(USERS_FILE, {})).length > 0;

// scrypt asíncrono: calcular el hash no bloquea el servidor mientras tanto.
const scrypt = promisify(crypto.scrypt);
const hashClave = (clave, sal) => scrypt(clave, sal, 64);
const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');
const igualSeguro = (a, b) => crypto.timingSafeEqual(crypto.createHash('sha256').update(a).digest(), crypto.createHash('sha256').update(b).digest());

// Devuelve null si el usuario ya existe y 'cerrado' si `soloPrimera` y ya hay cuentas. Si la crea,
// devuelve si se le pasó el progreso de antes de las cuentas.
async function crearUsuario(usuario, clave, { soloPrimera = false } = {}) {
  const sal = crypto.randomBytes(16).toString('hex');
  const hash = (await hashClave(clave, sal)).toString('hex');
  // Se lee y se comprueba todo después del await y sin más esperas hasta escribir: así, dos registros
  // simultáneos no pueden pisar una cuenta ni colarse como "la primera".
  const usuarios = readJson(USERS_FILE, {});
  if (cuentaDe(usuarios, usuario)) return null;
  const primero = Object.keys(usuarios).length === 0;
  if (soloPrimera && !primero) return 'cerrado';
  usuarios[usuario] = { sal, hash, creado: new Date().toISOString() };
  writeJson(USERS_FILE, usuarios);
  // La primera cuenta se queda con el progreso que había antes de las cuentas.
  if (primero && fs.existsSync(OLD_PROGRESS) && !fs.existsSync(progressFile(usuario))) {
    fs.mkdirSync(path.dirname(progressFile(usuario)), { recursive: true });
    fs.renameSync(OLD_PROGRESS, progressFile(usuario));
    return true;
  }
  return false;
}

async function claveCorrecta(usuario, clave) {
  const u = cuentaDe(readJson(USERS_FILE, {}), usuario);
  // Sin usuario también se calcula un hash, para no revelar por el tiempo de respuesta qué usuarios existen.
  const calculado = await hashClave(clave, u ? u.sal : 'sin-usuario');
  return Boolean(u) && crypto.timingSafeEqual(calculado, Buffer.from(u.hash, 'hex'));
}

function nuevaSesion(usuario) {
  const token = crypto.randomBytes(32).toString('hex');
  const ahora = Date.now();
  const sesiones = Object.fromEntries(Object.entries(readSesiones()).filter(([, s]) => s.expira > ahora));
  sesiones[hashToken(token)] = { usuario, expira: ahora + SESSION_DAYS * 86_400_000 };
  writeSesiones(sesiones);
  return token;
}

function tokenDe(req) {
  const m = (req.headers.cookie || '').match(/(?:^|;\s*)forja_sesion=([a-f0-9]{64})/);
  return m ? m[1] : null;
}

function usuarioDe(req) {
  const token = tokenDe(req);
  const s = token && readSesiones()[hashToken(token)];
  return s && s.expira > Date.now() && cuentaDe(readJson(USERS_FILE, {}), s.usuario) ? s.usuario : null;
}

function cerrarSesion(req) {
  const token = tokenDe(req);
  if (!token) return;
  const sesiones = readSesiones();
  delete sesiones[hashToken(token)];
  writeSesiones(sesiones);
}

const cookieSesion = (token) => `forja_sesion=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_DAYS * 86_400}`;
const cookieBorrada = 'forja_sesion=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0';

module.exports = {
  usuarioValido, usuarioDisponible, hayCuentas, igualSeguro, crearUsuario, claveCorrecta,
  nuevaSesion, usuarioDe, cerrarSesion, cookieSesion, cookieBorrada,
};
