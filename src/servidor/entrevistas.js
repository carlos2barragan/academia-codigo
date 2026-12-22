// Entrevistas técnicas adaptativas: elige la pregunta, evalúa, decide la siguiente y prepara lo que ve el navegador.
// La respuesta correcta nunca sale del servidor antes de contestar (en la entrevista real, antes del informe).
// La sesión vive en db.entrevistas.activa, así que se puede retomar; las funciones solo modifican `db`.
const crypto = require('node:crypto');
const { CASOS, TEMAS, MODOS, NIVELES, IDEAS, casoPorId, turnoDe } = require('../contenido/entrevistas');
const { COMPETENCIAS, evaluar, puntuar, exigidasDe, medirIdeas } = require('./evaluador');
const { anotar, porReforzar, vistaPerfil, media } = require('./perfil_laboral');

const DURACIONES = [4, 8, 12];
const MAX_RESPUESTA = 4000;
const MAX_HISTORIAL = 100;
const SUBE = 70, BAJA = 35;

const activa = (db) => {
  const s = db.entrevistas?.activa;
  // Si el contenido cambió y la sesión apunta a algo que ya no existe, se descarta.
  return s && [s.actual, ...s.hechas].every((p) => !p || turnoDe(p.caso, p.turno)) ? s : null;
};
const conPistas = (s) => s.modo !== 'real';
const claveDe = (p, idea) => `${p.caso}/${p.turno}/${idea}`;
const ideaDe = (p, id) => IDEAS.get(claveDe(p, id));

// ── Elegir preguntas ──────────────────────────────────────
const encaja = (t, nivel) => t.desde <= nivel;

function casosDe(modo, tema, nivel) {
  const pide = MODOS[modo].pide;
  return CASOS.filter((c) => c.modos.includes(pide) && (!tema || c.tema === tema) && (tema === 'ingles' || modo === 'ingles' || c.idioma !== 'en')
    && c.turnos.some((t) => encaja(t, nivel)));
}

// Primero los casos menos practicados; entre iguales, al azar.
function siguienteCaso(db, s, azar) {
  const veces = {};
  for (const r of db.entrevistas?.registro || []) if (r.caso) veces[r.caso] = (veces[r.caso] || 0) + 1;
  const ultimoTema = s.casos.length ? casoPorId.get(s.casos.at(-1)).tema : '';
  const libres = casosDe(s.modo, s.tema, s.nivel).filter((c) => !s.casos.includes(c.id))
    .map((c) => ({ c, orden: (veces[c.id] || 0) + (c.tema === ultimoTema ? 1 : 0) + azar() * 0.9 }))
    .sort((a, b) => a.orden - b.orden);
  return libres[0]?.c || null;
}

function abrirCaso(db, s, azar) {
  const caso = siguienteCaso(db, s, azar);
  if (!caso) return null;
  s.casos.push(caso.id);
  return { caso: caso.id, turno: caso.turnos.find((t) => encaja(t, s.nivel)).id, tipo: 'base' };
}

function ramaDe(p, evaluacion) { return evaluacion.rama === undefined ? null : turnoDe(p.caso, p.turno).ramas?.[evaluacion.rama]; }

// Después de una respuesta: insistir en lo que faltó, seguir la historia por donde fue el estudiante o cambiar de caso.
function elegirSiguiente(db, s, p, ev, azar) {
  if (s.modo === 'refuerzo') return s.cola.length ? { ...s.cola.shift(), tipo: 'refuerzo' } : null;
  const caso = casoPorId.get(p.caso);
  const rama = p.tipo === 'base' ? ramaDe(p, ev) : null;
  const replica = rama?.replica;
  if (p.tipo === 'base' && ev.falta.length && !rama?.va && ev.puntaje < 75) {
    return { caso: p.caso, turno: p.turno, tipo: 'sigue', idea: ev.falta[0], ...(ev.pregunta ? { texto: ev.pregunta } : {}), ...(replica ? { replica } : {}) };
  }
  const i = caso.turnos.findIndex((t) => t.id === p.turno);
  const destino = (rama?.va && caso.turnos.find((t) => t.id === rama.va && encaja(t, s.nivel)))
    || caso.turnos.slice(i + 1).find((t) => encaja(t, s.nivel));
  if (destino) return { caso: p.caso, turno: destino.id, tipo: 'base', ...(replica ? { replica } : {}) };
  return abrirCaso(db, s, azar);
}

// Dos respuestas buenas seguidas (o una completa con ideas de un nivel superior) suben el nivel; dos flojas seguidas lo bajan.
function adaptar(s, { puntaje, bien, falta }, exigidas) {
  if (s.modo === 'refuerzo') return;
  s.racha = puntaje >= SUBE ? Math.max(0, s.racha) + 1 : puntaje <= BAJA ? Math.min(0, s.racha) - 1 : 0;
  if (s.nivel < 2 && (s.racha >= 2 || (!falta.length && bien.length > exigidas))) { s.nivel += 1; s.racha = 0; }
  else if (s.nivel > 0 && s.racha <= -2) { s.nivel -= 1; s.racha = 0; }
}

// ── Sesión ────────────────────────────────────────────────
function empezar(db, { modo, tema = '', nivel = 0, duracion = 8, ia = false } = {}, azar = Math.random) {
  const refuerzo = modo === 'refuerzo';
  const abierta = activa(db);
  if (abierta && abierta.fase !== 'fin') return { error: 'Ya tienes una entrevista abierta. Recarga la página para seguirla o terminarla.' };
  if (!refuerzo && (typeof modo !== 'string' || !Object.hasOwn(MODOS, modo))) return { error: 'Elige un modo de entrenamiento.' };
  if (tema !== '' && !Object.hasOwn(TEMAS, tema)) return { error: 'Ese tema no existe.' };
  if (![0, 1, 2].includes(nivel) || !DURACIONES.includes(duracion)) return { error: 'Datos inválidos' };
  const s = { id: crypto.randomUUID(), modo, tema, nivelInicial: nivel, nivel, ia: ia === true, max: duracion, casos: [], racha: 0, hechas: [], fase: 'pregunta', inicio: new Date().toISOString() };
  if (refuerzo) {
    s.cola = porReforzar(db, { tema }).slice(0, duracion).map(({ clave }) => { const [caso, turno, idea] = clave.split('/'); return { caso, turno, idea }; });
    if (!s.cola.length) return { error: 'No tienes nada pendiente de reforzar. Haz una entrevista y aquí aparecerá lo que falles.' };
    s.max = s.cola.length;
    s.actual = { ...s.cola.shift(), tipo: 'refuerzo' };
  } else s.actual = abrirCaso(db, s, azar);
  if (!s.actual) return { error: 'No hay casos de ese tema en este modo y nivel. Prueba otro tema o «Todos los temas».' };
  Object.assign(s.actual, { pistas: 0, intento: 1 });
  db.entrevistas = db.entrevistas || {};
  db.entrevistas.activa = s;
  return { s };
}

// Lo que hay que evaluar: todas las ideas del turno, o solo una si es una repregunta o un refuerzo.
function guion(p) {
  const t = turnoDe(p.caso, p.turno);
  const caso = casoPorId.get(p.caso);
  if (p.tipo === 'base') return { tipo: t.tipo, ideas: t.ideas || [], errores: t.errores || [], ramas: t.ramas || [], pregunta: t.pregunta, idioma: caso.idioma };
  const idea = ideaDe(p, p.idea);
  return { ideas: [{ ...idea, nivel: 0 }], errores: t.errores, ramas: [], pregunta: p.texto || idea.repregunta, idioma: caso.idioma };
}

// Una hipótesis razonable (rama válida) vale algo aunque falte comprobarla.
const HIPOTESIS = 40;
function sumarHipotesis(g, ev) {
  if (ev.rama === undefined || g.ramas[ev.rama].descartada || ev.errores.length) return;
  ev.puntaje = Math.max(ev.puntaje, HIPOTESIS);
  ev.dims.logica = Math.max(ev.dims.logica ?? 0, HIPOTESIS);
}

function evaluarTexto(p, respuesta, nivel, opinion) {
  const g = guion(p);
  const ev = evaluar(g, respuesta, nivel, opinion);
  if (!ev.noSabe) {
    const rama = g.ramas.findIndex((r) => evaluar({ ideas: [{ id: 'r', nivel: 0, comp: 'logica', tecnico: r.senales }], pregunta: g.pregunta }, respuesta, 0).bien.length);
    if (rama >= 0) ev.rama = rama;
    sumarHipotesis(g, ev);
  }
  if (opinion) { ev.comentario = opinion.comentario; ev.pregunta = opinion.pregunta; ev.ia = true; }
  return ev;
}

// La primera prueba es el caso principal: si falla, o si no se tocó el código inicial, lo que pasa es por casualidad.
function evaluarCodigo(run, turno, codigo) {
  const tests = run.tests || [];
  const bien = tests.filter((t) => t.ok).length;
  const casual = !tests[0]?.ok || (turno && codigo.trim() === turno.inicial.trim());
  const puntaje = !casual ? Math.round((bien / tests.length) * 100) : 0;
  return { puntaje, tests, ...(run.error ? { error: run.error } : {}), bien: [], llanas: [], falta: [], errores: [], consejos: [], dims: { problemas: puntaje, tecnico: puntaje } };
}

// Guarda la respuesta ya evaluada y decide lo siguiente. En la entrevista real se avanza sin enseñar nada.
function registrar(db, s, respuesta, ev, azar = Math.random) {
  const p = s.actual;
  const { pregunta, ...guardada } = ev; // la pregunta de Claude solo sirve para la siguiente
  const hecha = { ...p, respuesta, nivel: s.nivel, ev: guardada };
  if (p.intento > 1) { // reintento: ya vio la solución, así que ni sube nivel ni cuenta en el progreso
    const antes = s.hechas.pop();
    hecha.primero = antes.primero ?? antes.ev.puntaje;
    hecha.evento = antes.evento;
  } else {
    hecha.evento = crypto.randomUUID();
    const clave = (id) => claveDe(p, id);
    anotar(db, { id: hecha.evento, fecha: new Date().toISOString(), sesion: s.id, caso: p.caso, turno: p.turno, tema: casoPorId.get(p.caso).tema, puntaje: ev.puntaje,
      dims: ev.dims, bien: ev.bien.map(clave), falta: ev.falta.map(clave), errores: ev.errores.map(clave), pistas: p.pistas });
    adaptar(s, ev, exigidasDe(guion(p).ideas, s.nivel).length);
    s.siguiente = s.hechas.length + 1 >= s.max ? null : elegirSiguiente(db, s, p, ev, azar);
  }
  s.hechas.push(hecha);
  if (conPistas(s)) s.fase = 'evaluacion';
  else avanzar(db, s);
}

function avanzar(db, s) {
  if (!s.siguiente) return terminar(db, s);
  s.actual = { ...s.siguiente, pistas: 0, intento: 1 };
  s.siguiente = null;
  s.fase = 'pregunta';
}

function reintentar(s) {
  const p = s.hechas.at(-1);
  const { respuesta, nivel, ev, evento, primero, ...pregunta } = p;
  s.actual = { ...pregunta, intento: p.intento + 1 };
  s.fase = 'pregunta';
}

function terminar(db, s) {
  s.fase = 'fin';
  s.actual = null;
  s.siguiente = null;
  if (!s.hechas.length) { db.entrevistas.activa = null; return; }
  const h = (db.entrevistas.historial = (db.entrevistas.historial || []).filter((x) => x.id !== s.id));
  h.push({ id: s.id, fecha: new Date().toISOString(), modo: s.modo, tema: s.tema, nivelInicial: s.nivelInicial, nivel: s.nivel, preguntas: s.hechas.length, puntaje: notaSesion(s) });
  db.entrevistas.historial = h.slice(-MAX_HISTORIAL);
}

const notaSesion = (s) => media(s.hechas.map((h) => h.primero ?? h.ev.puntaje));

// "Lo dije con otras palabras": el evaluador local no entiende matices, así que manda el estudiante.
// La idea deja de contar como fallo, pero tampoco cuenta como acierto demostrado.
function reclamar(db, s, n, idea, azar = Math.random) {
  const h = s.hechas[n];
  if (!h || !h.ev.falta.includes(idea) || h.ev.noSabe) return false;
  const g = guion(h);
  h.ev.falta = h.ev.falta.filter((x) => x !== idea);
  h.ev.reclamadas = [...(h.ev.reclamadas || []), idea];
  const dadas = [...h.ev.bien, ...h.ev.reclamadas];
  h.ev.puntaje = puntuar(exigidasDe(g.ideas, h.nivel), dadas, h.ev.errores);
  const { comunicacion, justificar } = h.ev.dims;
  const vistas = g.ideas.filter((i) => dadas.includes(i.id) || h.ev.falta.includes(i.id));
  h.ev.dims = { ...medirIdeas(vistas, dadas), comunicacion, justificar };
  sumarHipotesis(g, h.ev);
  const evento = h.intento === 1 && db.entrevistas.registro?.find((r) => r.id === h.evento);
  if (evento) Object.assign(evento, { puntaje: h.ev.puntaje, dims: h.ev.dims, falta: h.ev.falta.map((id) => claveDe(h, id)) });
  // Si lo siguiente era insistir en esa misma idea, ya no hace falta.
  if (n === s.hechas.length - 1 && s.siguiente?.tipo === 'sigue' && s.siguiente.idea === idea) s.siguiente = elegirSiguiente(db, s, h, h.ev, azar);
  if (s.fase === 'fin') {
    const x = db.entrevistas.historial.find((y) => y.id === s.id);
    if (x) x.puntaje = notaSesion(s);
  }
  return true;
}

// ── Lo que ve el navegador ────────────────────────────────
function vistaPregunta(s, p) {
  const caso = casoPorId.get(p.caso);
  const t = turnoDe(p.caso, p.turno);
  const g = guion(p);
  const v = { titulo: caso.titulo, tema: TEMAS[caso.tema].nombre, contexto: caso.contexto, idioma: caso.idioma || 'es', tipo: p.tipo, replica: p.replica, pregunta: g.pregunta };
  if (g.tipo === 'codigo') Object.assign(v, { codigo: true, lang: t.lang, inicial: t.inicial });
  if (conPistas(s)) Object.assign(v, { pistas: t.pistas.slice(0, p.pistas), quedanPistas: p.tipo === 'base' ? t.pistas.length - p.pistas : 0 });
  return v;
}

function vistaEvaluacion(h) {
  const t = turnoDe(h.caso, h.turno);
  const g = guion(h);
  const detalle = (id) => { const i = g.ideas.find((x) => x.id === id); return { id, nombre: i.nombre, porque: i.porque, competencia: COMPETENCIAS[i.comp] }; };
  const { ev } = h;
  const rama = h.tipo === 'base' ? ramaDe(h, ev) : null;
  const exigidas = exigidasDe(g.ideas, h.nivel).map((i) => i.id);
  return {
    puntaje: ev.puntaje, primero: h.primero, nivel: NIVELES[h.nivel], noSabe: ev.noSabe, ia: ev.ia, avisoIa: ev.avisoIa, comentario: ev.comentario || rama?.comentario,
    bien: ev.bien.map((id) => ({ ...detalle(id), llana: ev.llanas.includes(id), extra: !exigidas.includes(id) })),
    reclamadas: (ev.reclamadas || []).map(detalle), falta: ev.falta.map(detalle),
    errores: ev.errores.map((id) => g.errores.find((e) => e.id === id).correccion),
    consejos: ev.consejos, tests: ev.tests, error: ev.error,
    competencias: Object.entries(ev.dims).filter(([, v]) => typeof v === 'number').map(([id, valor]) => ({ nombre: COMPETENCIAS[id], valor })),
    modelo: h.tipo === 'base'
      ? { respuesta: t.respuesta, porque: t.porque, alternativas: t.alternativas, ejemplo: t.ejemplo, analogia: t.analogia, codigo: g.tipo === 'codigo' ? t.solucion : t.codigo, decir: t.decir }
      : { respuesta: g.ideas[0].porque, decir: t.decir },
  };
}

function informe(s) {
  const dims = {};
  for (const h of s.hechas) for (const [k, v] of Object.entries(h.ev.dims)) if (typeof v === 'number') (dims[k] = dims[k] || []).push(v);
  return {
    puntaje: notaSesion(s), nivelInicial: NIVELES[s.nivelInicial], nivel: NIVELES[s.nivel],
    competencias: Object.entries(COMPETENCIAS).filter(([id]) => dims[id]).map(([id, nombre]) => ({ nombre, valor: media(dims[id]) })),
    temas: [...new Set(s.hechas.map((h) => casoPorId.get(h.caso).tema))].map((id) => ({ nombre: TEMAS[id].nombre, lecciones: TEMAS[id].lecciones })),
    corta: s.hechas.length < s.max,
  };
}

// Identifica la pregunta que el usuario tiene delante, para rechazar lo que llega de una pestaña antigua.
const turnoActual = (s) => `${s.hechas.length}-${s.actual?.intento || 0}-${s.fase}`;

function vistaSesion(s) {
  if (!s) return null;
  const seEnsena = s.modo !== 'real' || s.fase === 'fin';
  // Al reintentar, la pregunta anterior (con su solución) se guarda hasta que vuelva a contestar.
  const hechas = s.fase === 'pregunta' && s.actual.intento > 1 ? s.hechas.slice(0, -1) : s.hechas;
  return {
    id: s.id, turno: turnoActual(s), modo: s.modo, modoNombre: s.modo === 'refuerzo' ? 'Refuerzo personal' : MODOS[s.modo].nombre, fase: s.fase, max: s.max, hechas: hechas.length,
    nivel: s.modo === 'real' && s.fase !== 'fin' ? null : NIVELES[s.nivel], // en la entrevista real, el cambio de nivel delataría la nota
    ia: s.ia, intento: s.actual?.intento || 1, sigue: Boolean(s.siguiente),
    conversacion: hechas.map((h) => ({ ...vistaPregunta(s, h), respuesta: h.respuesta, ...(seEnsena ? { evaluacion: vistaEvaluacion(h) } : {}) })),
    actual: s.fase === 'pregunta' ? vistaPregunta(s, s.actual) : null,
    informe: s.fase === 'fin' ? informe(s) : null,
  };
}

// Lo contestado en una entrevista real no aparece en el progreso hasta que termina: sería ver la nota antes.
function perfilVisible(db) {
  const s = activa(db);
  if (s?.modo !== 'real' || s.fase === 'fin') return vistaPerfil(db);
  return vistaPerfil({ ...db, entrevistas: { ...db.entrevistas, registro: (db.entrevistas.registro || []).filter((r) => r.sesion !== s.id) } });
}

function vista(db, iaDisponible) {
  const combina = {};
  for (const modo of Object.keys(MODOS)) combina[modo] = Object.keys(TEMAS).filter((t) => casosDe(modo, t, 2).length && (modo !== 'ingles' || t === 'ingles'));
  return {
    modos: Object.entries(MODOS).map(([id, m]) => ({ id, nombre: m.nombre, detalle: m.detalle, temas: combina[id] })),
    temas: Object.entries(TEMAS).map(([id, t]) => ({ id, nombre: t.nombre })), niveles: NIVELES, duraciones: DURACIONES,
    iaDisponible, perfil: perfilVisible(db), historial: (db.entrevistas?.historial || []).slice(-20).reverse()
      .map((h) => ({ ...h, modo: MODOS[h.modo]?.nombre || 'Refuerzo personal', tema: TEMAS[h.tema]?.nombre || 'Todos los temas', nivelInicial: NIVELES[h.nivelInicial], nivel: NIVELES[h.nivel] })),
    sesion: vistaSesion(activa(db)),
  };
}

module.exports = { turnoActual, activa, empezar, guion, evaluarTexto, evaluarCodigo, registrar, avanzar, reintentar, terminar, reclamar, conPistas, vista, vistaSesion, turnoDe, MAX_RESPUESTA };
