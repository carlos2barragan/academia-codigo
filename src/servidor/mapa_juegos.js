// Mapas con mundos y minijuegos: estrellas por juego y repaso de lo fallado.
// Lo usan el inglés para niños (db.ninos) y la aventura del código (db.aventura).

// Cada acierto aleja el siguiente repaso de la palabra (en días); un fallo la trae de vuelta hoy.
const ESPERAS = [1, 3, 7, 14, 30];
const dia = (d) => d.toLocaleDateString('sv'); // AAAA-MM-DD en hora local
function diaMas(n, desde = new Date()) {
  const d = new Date(desde);
  d.setDate(d.getDate() + n);
  return dia(d);
}

const estrellasDe = (fallos) => (fallos === 0 ? 3 : fallos <= 2 ? 2 : 1);

// `clave`: dónde se guarda en el progreso. `contenido`: los mundos. `piezas`: Map con todo lo que se puede repasar, por id.
function crearMapa(clave, contenido, juegos, piezas) {
  const pendientes = (db, hoy = dia(new Date())) => Object.entries(db[clave]?.palabras || {})
    .filter(([id, p]) => piezas.has(id) && p.toca <= hoy)
    .map(([id]) => id);

  function vista(db) {
    const estrellas = db[clave]?.estrellas || {};
    return {
      mundos: contenido.map((m) => ({ ...m, estrellas: estrellas[m.id] || {} })),
      juegos,
      repaso: pendientes(db),
    };
  }

  // Anota una partida. `mundo` es el id de un mundo, o "repaso" para mezclar palabras de varios.
  // Devuelve las estrellas ganadas (0 en el repaso), o null si la petición no es válida.
  function anotar(db, { mundo, juego, aciertos, fallos } = {}, ahora = new Date()) {
    const esRepaso = mundo === 'repaso';
    if (!esRepaso && !contenido.some((m) => m.id === mundo)) return null;
    if (!juegos.includes(juego) || !Array.isArray(aciertos) || !Array.isArray(fallos)) return null;
    const valida = (id) => typeof id === 'string' && piezas.has(id) && (esRepaso || id.startsWith(`${mundo}:`));
    if (![...aciertos, ...fallos].every(valida)) return null;
    const mal = new Set(fallos);
    const bien = new Set(aciertos.filter((id) => !mal.has(id))); // si falló una vez, cuenta como fallo
    if (!bien.size && !mal.size) return null;

    db[clave] = db[clave] || {};
    const palabras = (db[clave].palabras = db[clave].palabras || {});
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
    const estrellas = (db[clave].estrellas = db[clave].estrellas || {});
    estrellas[mundo] = estrellas[mundo] || {};
    estrellas[mundo][juego] = Math.max(estrellas[mundo][juego] || 0, ganadas);
    return ganadas;
  }

  return { vista, anotar, pendientes };
}

module.exports = { crearMapa, estrellasDe, ESPERAS, dia, diaMas };
