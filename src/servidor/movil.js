// Forja en el móvil: además de este ordenador, escucha en su dirección de la red de casa (Wi-Fi o cable).
// Está apagado hasta que se activa con "Forja en el iPhone.bat", que guarda data/movil.json con la red de ese momento:
// en otra Wi-Fi (un café, un hotel) no escucha. Solo usa direcciones privadas, y desde el móvil se puede entrar con una cuenta que ya exista, pero no crear cuentas nuevas.
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { execFile } = require('node:child_process');
const { ROOT, PORT, DATA_DIR, EN_RED } = require('./config');

const ARCHIVO = path.join(DATA_DIR, 'movil.json');
const REVISAR_MS = 2000;
const POWERSHELL = path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');

const esPrivada = (ip) => /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip);
const esLocal = (ip) => /^(::ffff:)?127\./.test(ip || '') || ip === '::1';

// Las direcciones privadas de este ordenador en las interfaces indicadas (o en todas).
function direcciones(interfaces = os.networkInterfaces(), nombres = null) {
  return Object.entries(interfaces).filter(([nombre]) => !nombres || nombres.includes(nombre))
    .flatMap(([, lista]) => lista || [])
    .filter((d) => d.family === 'IPv4' && !d.internal && esPrivada(d.address))
    .map((d) => d.address);
}

// Las redes con salida a las que está conectado: [{ id, interfaz }]. Las máquinas virtuales no tienen puerta de enlace.
function conectadas() {
  if (process.platform !== 'win32') return Promise.resolve([]);
  return new Promise((listo) => {
    execFile(POWERSHELL, ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', path.join(ROOT, 'app', 'redes.ps1')], { windowsHide: true, timeout: 20_000 }, (e, salida) => {
      try { listo(e ? [] : JSON.parse(salida)); } catch { listo([]); }
    });
  });
}

function ajuste() {
  if (EN_RED) return null; // con HOST definido ya se eligió a mano dónde escuchar
  try {
    const a = JSON.parse(fs.readFileSync(ARCHIVO, 'utf8').replace(/^\uFEFF/, ''));
    return a.activo === true && Array.isArray(a.redes) ? a : null;
  } catch { return null; }
}
const activo = () => ajuste() !== null;

const abiertos = new Map(); // dirección → servidor que escucha en ella
const nombreLocal = () => `${os.hostname().toLowerCase()}.local`;

// Los nombres por los que puede llegar el móvil, además de los de siempre.
function hostValido(host) {
  return abiertos.size > 0 && (host === `${nombreLocal()}:${PORT}` || [...abiertos.keys()].some((ip) => host === `${ip}:${PORT}`));
}

function escuchar(atender, lista) {
  const quiere = new Set(lista);
  for (const [ip, s] of abiertos) if (!quiere.has(ip)) { abiertos.delete(ip); s.close(); s.closeAllConnections(); }
  for (const ip of quiere) {
    if (abiertos.has(ip)) continue;
    const s = http.createServer(atender);
    abiertos.set(ip, s);
    s.on('error', (e) => { if (abiertos.get(ip) === s) abiertos.delete(ip); console.warn(`No se pudo abrir Forja para el móvil en ${ip}: ${e.message}`); });
    s.listen(PORT, ip);
  }
}

// Preguntar a Windows por la red tarda un segundo: solo se hace si cambió algo (el ajuste, las direcciones) o si el
// equipo estuvo suspendido, porque pudo despertar en otra Wi-Fi con la misma dirección. Mientras se pregunta, está cerrado.
// Además se repasa cada minuto sin cerrar, y cada 15 s si la red no es de las autorizadas: al despertar, Windows
// tarda en reconocerla.
let vistoAntes = '', ultima = 0, turno = 0, preguntado = 0, permitido = false;
async function revisar(atender) {
  const a = ajuste(), ahora = Date.now();
  const foto = a ? JSON.stringify([a.redes, direcciones()]) : '';
  const suspendido = ahora - ultima > REVISAR_MS * 5;
  ultima = ahora;
  const cambio = foto !== vistoAntes || (a && suspendido);
  if (!cambio && !(a && ahora - preguntado > (permitido ? 60_000 : 15_000))) return;
  preguntado = ahora;
  vistoAntes = foto;
  const mio = ++turno;
  if (cambio) escuchar(atender, []);
  if (!a) return;
  const redes = await conectadas();
  if (mio !== turno) return; // mientras tanto cambió otra vez
  const permitidas = redes.filter((r) => a.redes.includes(r.id)).map((r) => r.interfaz);
  permitido = permitidas.length > 0;
  escuchar(atender, direcciones(os.networkInterfaces(), permitidas));
}

function empezar(atender) {
  if (EN_RED) return;
  revisar(atender);
  setInterval(() => revisar(atender), REVISAR_MS).unref();
}

function apagar(atender) {
  fs.writeFileSync(ARCHIVO, JSON.stringify({ activo: false }));
  // Se cierra después de contestar: quien lo pide puede estar usando una de esas conexiones.
  setTimeout(() => revisar(atender), 200).unref();
}

const vista = () => ({
  activo: activo(),
  direcciones: [...abiertos.keys()].map((ip) => `http://${ip}:${PORT}`),
  nombre: `http://${nombreLocal()}:${PORT}`,
});

module.exports = { direcciones, conectadas, esLocal, hostValido, activo, empezar, apagar, vista };
