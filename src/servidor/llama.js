// "Mueve la llama": estrellas y repaso de cada nivel, en db.aventura.llama.
// Un mundo nuevo es un archivo de datos más en esta lista; el motor no cambia.
const motor = require('../../public/llama-motor');
const { ESPERAS, dia, diaMas } = require('./mapa_juegos');

const MUNDOS = [require('../contenido/aventura/llama/laberinto.json')];
const NIVELES = new Map(MUNDOS.flatMap((m) => m.niveles).map((n) => [n.id, n]));

function vista(db, hoy = dia(new Date())) {
  const guardado = db.aventura?.llama || {};
  return {
    // La solución no viaja al navegador.
    mundos: MUNDOS.map((m) => ({ ...m, niveles: m.niveles.map(({ solucion, ...n }) => ({ ...n, estrellas: guardado[n.id]?.estrellas || 0 })) })),
    repaso: Object.keys(guardado).filter((id) => NIVELES.has(id) && guardado[id].toca <= hoy),
  };
}

// Devuelve null si la petición no es válida, { ok: false, error } si el programa no gana y { ok: true, ... } si gana.
function anotar(db, { nivel: id, codigo, pistas, lenguaje = 'python' } = {}, ahora = new Date()) {
  const nivel = NIVELES.get(id);
  if (!nivel || typeof codigo !== 'string' || typeof lenguaje !== 'string' || !Number.isInteger(pistas) || pistas < 0) return null;
  const r = motor.simula(nivel, codigo, lenguaje);
  if (!r.ok) return { ok: false, error: r.error.texto };

  const estrellas = motor.estrellas(nivel, { lineas: r.lineas, pistas });
  db.aventura = db.aventura || {};
  const guardado = (db.aventura.llama = db.aventura.llama || {});
  const antes = guardado[id], hoy = dia(ahora);
  let { caja = 0, toca = hoy } = antes || {};
  // Con pistas vuelve mañana. Sin pistas se aleja, pero ganar antes de la fecha no la adelanta.
  if (pistas) { caja = 0; toca = diaMas(1, ahora); } else if (toca <= hoy) { caja = Math.min(caja + 1, ESPERAS.length); toca = diaMas(ESPERAS[caja - 1], ahora); }
  guardado[id] = { estrellas: Math.max(antes?.estrellas || 0, estrellas), caja, toca };
  return { ok: true, estrellas, lineas: r.lineas, sinPistas: !pistas, pocasLineas: r.lineas <= nivel.lineas };
}

module.exports = { MUNDOS, NIVELES, vista, anotar };
