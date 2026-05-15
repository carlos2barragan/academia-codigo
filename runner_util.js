// Piezas comunes de los ejecutores: lanzar procesos, entorno limpio y mensajes cortos.
const { execFile } = require('node:child_process');
const path = require('node:path');

const TIMEOUT = 15000;

// Lanza un programa sin bloquear el servidor. `input` se escribe en su entrada y luego se cierra
// (así un input() o un Scanner sin datos terminan en vez de esperar hasta el límite de tiempo).
// En Windows, lanzar un programa falla a veces con EPERM (visto de forma intermitente con Java): se reintenta.
const lanzar = (cmd, args, opts, alTerminar, intentos = 3) => {
  try { return execFile(cmd, args, opts, alTerminar); } catch (e) {
    if (intentos <= 1 || e.code !== 'EPERM') throw e;
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 200);
    return lanzar(cmd, args, opts, alTerminar, intentos - 1);
  }
};

const run = (cmd, args, { input = '', timeout = TIMEOUT, ...opts } = {}) => new Promise((resolve) => {
  const hijo = lanzar(cmd, args, { timeout, maxBuffer: 2_000_000, windowsHide: true, ...opts }, (err, stdout, stderr) => {
    const demasiado = err?.code === 'ERR_CHILD_PROCESS_STDIO_MAXBUFFER';
    resolve({ err, stdout: String(stdout || ''), stderr: String(stderr || ''), demasiado, timedOut: Boolean(err?.killed) && !demasiado });
  });
  hijo.stdin?.on('error', () => { /* el proceso ya terminó */ });
  hijo.stdin?.end(input);
});

// El código del estudiante solo recibe las variables de entorno imprescindibles (lista de permitidas):
// nada de claves del servidor ni de rutas o datos internos.
const ENV_OK = new Set(['PATH', 'PATHEXT', 'SYSTEMROOT', 'SYSTEMDRIVE', 'WINDIR', 'COMSPEC', 'OS', 'PROCESSOR_ARCHITECTURE',
  'NUMBER_OF_PROCESSORS', 'LOCALAPPDATA', 'APPDATA', 'USERPROFILE', 'HOME', 'LANG', 'LC_ALL']);
function envSeguro(extra = {}) {
  const env = {};
  for (const [k, v] of Object.entries(process.env)) if (ENV_OK.has(k.toUpperCase())) env[k] = v;
  return { ...env, ...extra };
}

const tidy = (s) => String(s).trim().split(/\r?\n/).slice(0, 8).join('\n').slice(0, 700);
// Para trazas de error, lo útil está al final.
const tidyFinal = (s) => String(s).trim().split(/\r?\n/).slice(-8).join('\n').slice(-700);

// Quita de un mensaje la carpeta temporal del ejercicio.
const sinRuta = (s, dir) => s.split(dir + path.sep).join('').split(dir).join('');

module.exports = { run, envSeguro, tidy, tidyFinal, sinRuta };
