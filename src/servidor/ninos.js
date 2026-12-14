// Inglés para niños: estrellas por minijuego y repaso de palabras. Todo se guarda en db.ninos.
const { MUNDOS, JUEGOS, PALABRAS } = require('../contenido/ninos/mundos');

// Cada acierto aleja el siguiente repaso de la palabra (en días); un fallo la trae de vuelta hoy.
const ESPERAS = [1, 3, 7, 14, 30];
const dia = (d) => d.toLocaleDateString('sv'); // AAAA-MM-DD en hora local
function diaMas(n, desde = new Date()) {
  const d = new Date(desde);
  d.setDate(d.getDate() + n);
  return dia(d);
}

const pendientes = (db, hoy = dia(new Date())) => Object.entries(db.ninos?.palabras || {})
  .filter(([id, p]) => PALABRAS.has(id) && p.toca <= hoy)
  .map(([id]) => id);

function vista(db) {
  const estrellas = db.ninos?.estrellas || {};
  return {
    mundos: MUNDOS.map((m) => ({ ...m, estrellas: estrellas[m.id] || {} })),
    juegos: JUEGOS,
    repaso: pendientes(db),
  };
}

const estrellasDe = (fallos) => (fallos === 0 ? 3 : fallos <= 2 ? 2 : 1);

// Anota una partida. `mundo` es el id de un mundo, o "repaso" para mezclar palabras de varios.
// Devuelve las estrellas ganadas (0 en el repaso), o null si la petición no es válida.
function anotar(db, { mundo, juego, aciertos, fallos } = {}, ahora = new Date()) {
  const esRepaso = mundo === 'repaso';
  if (!esRepaso && !MUNDOS.some((m) => m.id === mundo)) return null;
  if (!JUEGOS.includes(juego) || !Array.isArray(aciertos) || !Array.isArray(fallos)) return null;
  const valida = (id) => typeof id === 'string' && PALABRAS.has(id) && (esRepaso || id.startsWith(`${mundo}:`));
  if (![...aciertos, ...fallos].every(valida)) return null;
  const mal = new Set(fallos);
  const bien = new Set(aciertos.filter((id) => !mal.has(id))); // si falló una vez, cuenta como fallo
  if (!bien.size && !mal.size) return null;

  db.ninos = db.ninos || {};
  const palabras = (db.ninos.palabras = db.ninos.palabras || {});
  for (const id of mal) palabras[id] = { caja: 0, toca: dia(ahora) };
  for (const id of bien) {
    const antes = palabras[id];
    // Acertar antes de tiempo no adelanta la palabra: el repaso vale porque pasan días.
    if (antes && antes.toca > dia(ahora)) continue;
    const caja = antes ? Math.min(antes.caja + 1, ESPERAS.length) : 1;
    palabras[id] = { caja, toca: diaMas(ESPERAS[caja - 1], ahora) };
  }
  if (esRepaso) return 0;
  const ganadas = estrellasDe(mal.size);
  const estrellas = (db.ninos.estrellas = db.ninos.estrellas || {});
  estrellas[mundo] = estrellas[mundo] || {};
  estrellas[mundo][juego] = Math.max(estrellas[mundo][juego] || 0, ganadas);
  return ganadas;
}

module.exports = { vista, anotar, pendientes, estrellasDe };
