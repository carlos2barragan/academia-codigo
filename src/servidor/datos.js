// Archivos de datos: lectura segura, escritura atómica, progreso por usuario y copias de seguridad.
const fs = require('node:fs');
const path = require('node:path');
const { DATA_DIR } = require('./config');

const OLD_PROGRESS = path.join(DATA_DIR, 'progress.json'); // progreso de antes de las cuentas
const USERS_FILE = path.join(DATA_DIR, 'usuarios.json');
const SESSIONS_FILE = path.join(DATA_DIR, 'sesiones.json');
const COPIAS_DIR = path.join(DATA_DIR, 'copias');
const COPIAS_MAX = 7;
const progressFile = (usuario) => path.join(DATA_DIR, 'progreso', `${usuario}.json`);

// Si el archivo no existe se usa `fallback`. Si existe pero está roto, se lanza un error en vez de
// devolver {}: así nunca se sobrescriben las cuentas o el progreso con un archivo vacío.
// (Las sesiones sí se pueden perder sin daño: con `tolerante`, un archivo roto cuenta como vacío.)
function readJson(file, fallback, tolerante = false) {
  let texto;
  try { texto = fs.readFileSync(file, 'utf8'); } catch (e) { if (e.code === 'ENOENT') return fallback; throw e; }
  try { return JSON.parse(texto); } catch {
    if (tolerante) return fallback;
    throw new ArchivoDanado(`El archivo ${path.relative(DATA_DIR, file)} de ${DATA_DIR} está dañado. Puedes restaurarlo desde ${path.basename(file)}.bak, en la misma carpeta, o desde ${COPIAS_DIR}.`);
  }
}

class ArchivoDanado extends Error {}

// En Windows, el antivirus o el indexador pueden tener el archivo abierto un instante: se reintenta.
function renombrar(de, a, intentos = 5) {
  for (let i = 1; ; i++) {
    try { return fs.renameSync(de, a); } catch (e) {
      if (i >= intentos || !['EPERM', 'EBUSY', 'EACCES'].includes(e.code)) throw e;
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50 * i);
    }
  }
}

// Escritura atómica: se escribe en un temporal, se fuerza al disco y se renombra, así nunca queda un
// archivo a medias aunque se vaya la luz. Con `copia`, la versión anterior queda en <archivo>.bak.
function writeJson(file, data, { copia = true } = {}) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  try {
    const fd = fs.openSync(tmp, 'w');
    try { fs.writeSync(fd, JSON.stringify(data, null, 2)); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
    if (copia && fs.existsSync(file)) fs.copyFileSync(file, `${file}.bak`);
    renombrar(tmp, file);
  } catch (e) {
    fs.rmSync(tmp, { force: true });
    throw e;
  }
}

const readSesiones = () => readJson(SESSIONS_FILE, {}, true);
const writeSesiones = (sesiones) => writeJson(SESSIONS_FILE, sesiones, { copia: false });

function readDb(usuario) {
  const db = readJson(progressFile(usuario), {});
  db.attempts = db.attempts || {};
  return db;
}
const writeDb = (usuario, db) => writeJson(progressFile(usuario), db);

// Copia cuentas y progreso en data/copias/<fecha>/ (sin sesiones: no hacen falta y dan acceso).
// `forzar` hace una copia aunque ya exista la de hoy. Se guardan las últimas COPIAS_MAX.
function hacerCopia({ forzar = false } = {}) {
  if (!fs.existsSync(USERS_FILE)) return null;
  const ahora = new Date();
  const dia = ahora.toLocaleDateString('sv');
  const nombre = forzar ? `${dia}_${ahora.toLocaleTimeString('sv').replaceAll(':', '-')}` : dia;
  const destino = path.join(COPIAS_DIR, nombre);
  if (!forzar && fs.existsSync(destino)) return null;
  fs.mkdirSync(destino, { recursive: true });
  fs.copyFileSync(USERS_FILE, path.join(destino, 'usuarios.json'));
  const progreso = path.dirname(progressFile('x'));
  if (fs.existsSync(progreso)) {
    fs.cpSync(progreso, path.join(destino, 'progreso'), { recursive: true, filter: (f) => !/\.(bak|tmp)$/.test(f) });
  }
  const antiguas = fs.readdirSync(COPIAS_DIR).sort().slice(0, -COPIAS_MAX);
  for (const vieja of antiguas) fs.rmSync(path.join(COPIAS_DIR, vieja), { recursive: true, force: true });
  return destino;
}

module.exports = {
  OLD_PROGRESS, USERS_FILE, progressFile, ArchivoDanado,
  readJson, writeJson, readSesiones, writeSesiones, readDb, writeDb, hacerCopia,
};
