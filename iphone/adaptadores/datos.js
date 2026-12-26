// El progreso vive en este iPhone (IndexedDB). El servidor de Forja lee y escribe sin esperas: trabaja con la copia
// en memoria, y el motor no da por buena una petición hasta que lo escrito está guardado (pendiente).
class ArchivoDanado extends Error {}
const NOMBRE = 'estudiante';
let actual = null, guardando = null, enPrueba = false;

const pedir = (p) => new Promise((si, no) => { p.onsuccess = () => si(p.result); p.onerror = () => no(p.error); });
let abierta = null;
const abrir = () => (abierta ??= new Promise((si, no) => {
  const p = indexedDB.open('forja', 1);
  p.onupgradeneeded = () => p.result.createObjectStore('datos');
  p.onsuccess = () => { p.result.onclose = () => { abierta = null; }; si(p.result); };
  p.onerror = () => { abierta = null; no(p.error); };
}));
async function guardar(cambios) {
  const tx = (await abrir()).transaction('datos', 'readwrite');
  const fin = new Promise((si, no) => { tx.oncomplete = si; tx.onerror = tx.onabort = () => no(tx.error); });
  for (const [clave, valor] of Object.entries(cambios)) tx.objectStore('datos').put(valor, clave);
  await fin;
}

// Se lee antes de cada petición (otra pestaña pudo guardar algo). Si no se puede leer, falla: nunca se empieza de cero
// encima de un progreso que existe.
async function cargar() {
  if (guardando || enPrueba) return;
  const leido = await pedir((await abrir()).transaction('datos').objectStore('datos').get('progreso'));
  if (!guardando && !enPrueba) actual = leido || { usuario: NOMBRE, db: {} };
}
const pendiente = () => guardando;

function readDb() {
  const db = structuredClone(actual.db);
  db.attempts = db.attempts || {};
  return db;
}
function writeDb(usuario, db) {
  actual = { usuario: actual.usuario, db: structuredClone(db) };
  if (enPrueba) return;
  const esta = (guardando || Promise.resolve()).catch(() => {}).then(() => guardar({ progreso: actual }));
  guardando = esta;
  esta.catch(() => {}).then(() => { if (guardando === esta) guardando = null; });
}

// Cambia el progreso entero. Primero se prueba en memoria con `funciona` (que abre las páginas con él): si algo
// falla, se deja el que había. El que se cambia queda como "anterior", para poder volver.
async function cambiar(nuevo, funciona) {
  const antes = actual;
  enPrueba = true;
  actual = structuredClone(nuevo);
  try {
    if (!(await funciona())) { actual = antes; return false; }
    actual = structuredClone(nuevo);
    await guardar({ anterior: antes, progreso: nuevo });
    return true;
  } catch (e) { actual = antes; throw e; } finally { enPrueba = false; }
}
const anterior = async () => pedir((await abrir()).transaction('datos').objectStore('datos').get('anterior'));

module.exports = {
  OLD_PROGRESS: '/data/progress.json', USERS_FILE: '/data/usuarios.json', ArchivoDanado,
  readDb, writeDb, hacerCopia: () => null, readJson: (_, vacio) => vacio,
  cargar, pendiente, cambiar, anterior, usuario: () => actual.usuario,
};
