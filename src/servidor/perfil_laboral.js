// Fortalezas, debilidades y refuerzo, calculados siempre a partir de respuestas reales (db.entrevistas.registro).
// No se guarda ninguna nota resumida: si se corrige una respuesta, el perfil cambia solo.
const { TEMAS, IDEAS, ERRORES } = require('../contenido/entrevistas');
const { COMPETENCIAS } = require('./evaluador');

const MAX_REGISTRO = 500;
const MINIMO = 3; // con menos respuestas no se afirma que algo sea fortaleza o debilidad
const ESPERAS = [1, 3, 7, 14, 30]; // días hasta el siguiente repaso, como en el repaso de palabras de Niños
const DOMINADA = 3;

const dia = (d) => new Date(d).toLocaleDateString('sv');
function sumarDias(fecha, n) { const d = new Date(fecha); d.setDate(d.getDate() + n); return dia(d); }
const media = (v) => (v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null);

function anotar(db, evento) {
  const e = (db.entrevistas = db.entrevistas || {});
  e.registro = [...(e.registro || []), evento].slice(-MAX_REGISTRO);
}

// Cada idea sube de caja al acertarla otro día y vuelve a cero al fallarla. Con pistas no sube.
function repaso(registro) {
  const cajas = new Map();
  for (const r of registro) {
    for (const k of r.falta || []) {
      const c = cajas.get(k) || { fallos: 0 };
      cajas.set(k, { fallos: c.fallos + 1, caja: 0, toca: dia(r.fecha) });
    }
    if (r.pistas) continue;
    for (const k of r.bien || []) {
      const c = cajas.get(k) || { fallos: 0, caja: 0, toca: dia(r.fecha) };
      if (c.toca > dia(r.fecha)) continue; // acertar antes de tiempo no adelanta
      const caja = Math.min(c.caja + 1, ESPERAS.length);
      cajas.set(k, { ...c, caja, toca: sumarDias(r.fecha, ESPERAS[caja - 1]) });
    }
  }
  return cajas;
}

// Ideas falladas que aún no se dominan. Primero las que tocan hoy y más se han fallado.
function porReforzar(db, { tema = '', hoy = dia(Date.now()) } = {}) {
  return [...repaso(db.entrevistas?.registro || [])]
    .filter(([k, c]) => IDEAS.has(k) && c.fallos && c.caja < DOMINADA && (!tema || IDEAS.get(k).tema === tema))
    .map(([clave, c]) => ({ clave, ...c, tema: IDEAS.get(clave).tema, nombre: IDEAS.get(clave).nombre, hoy: c.toca <= hoy }))
    .sort((a, b) => b.hoy - a.hoy || b.fallos - a.fallos || a.caja - b.caja);
}

function resumen(valores) {
  const recientes = valores.slice(-10), antes = valores.slice(-20, -10);
  return { n: valores.length, media: media(recientes), cambio: antes.length >= MINIMO ? media(recientes) - media(antes) : null };
}

function vistaPerfil(db) {
  const registro = db.entrevistas?.registro || [];
  const competencias = Object.entries(COMPETENCIAS).map(([id, nombre]) => (
    { id, nombre, ...resumen(registro.map((r) => r.dims?.[id]).filter((v) => typeof v === 'number')) }));
  const temas = Object.entries(TEMAS).map(([id, t]) => {
    const suyas = registro.filter((r) => r.tema === id);
    return { id, nombre: t.nombre, lecciones: t.lecciones, ...resumen(suyas.map((r) => r.puntaje)) };
  });
  const con = [...competencias.map((x) => ({ ...x, tipo: 'competencia' })), ...temas.map((x) => ({ ...x, tipo: 'tema' }))].filter((x) => x.n >= MINIMO);
  const veces = new Map();
  for (const r of registro) for (const k of r.errores || []) veces.set(k, (veces.get(k) || 0) + 1);
  const reforzar = porReforzar(db);
  return {
    respuestas: registro.length, minimo: MINIMO, competencias, temas,
    fortalezas: con.filter((x) => x.media >= 75).sort((a, b) => b.media - a.media),
    debilidades: con.filter((x) => x.media < 55).sort((a, b) => a.media - b.media),
    recurrentes: [
      ...[...veces].filter(([k]) => ERRORES.has(k)).map(([k, n]) => ({ tipo: 'error', texto: ERRORES.get(k).correccion, tema: TEMAS[ERRORES.get(k).tema].nombre, n })),
      ...reforzar.filter((i) => i.fallos >= 2).map((i) => ({ tipo: 'idea', texto: i.nombre, tema: TEMAS[i.tema].nombre, n: i.fallos })),
    ].sort((a, b) => b.n - a.n).slice(0, 8),
    reforzar: reforzar.map((i) => ({ clave: i.clave, nombre: i.nombre, tema: TEMAS[i.tema].nombre, fallos: i.fallos, toca: i.toca, hoy: i.hoy })),
    preguntasFalladas: preguntasFalladas(registro),
  };
}

// Preguntas de opción cuyo último intento fue un fallo.
function preguntasFalladas(registro) {
  const ultima = new Map();
  for (const r of registro) if (r.tipo === 'opcion') ultima.set(r.titulo, r.puntaje);
  return [...ultima].filter(([, p]) => p < 100).map(([t]) => t);
}

module.exports = { anotar, porReforzar, vistaPerfil, media, MAX_REGISTRO };
