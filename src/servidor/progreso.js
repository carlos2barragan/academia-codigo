// Reglas del progreso: qué reto está abierto, XP, rangos, misiones del día, racha y lo que ve el navegador.
const GUIDE = require('../contenido/lecciones/guide');
const { API_KEY } = require('./config');
const { TRACKS, CHALLENGES, LESSONS, langOf } = require('./catalogo');
const { RECORRIDO, TRAZAS, METAS } = require('../contenido/retos/recorrido');
const { hasTests } = require('../ejecutores/runner');
const { PASS } = require('./rubrica');
const { guiaDe } = require('./guia_reto');
const ninos = require('./ninos');

const byTrack = (t) => CHALLENGES.filter((c) => c.track === t);
const best = (db, id) => db.attempts[id]?.best || 0;
const partOf = (trackId) => TRACKS.find((t) => t.id === trackId)?.part || 1;

// Se calcula una vez por progreso leído (statusOf lo pide para cada reto). Abrir la Parte 2 queda guardado
// en el progreso: añadir retos nuevos a la Parte 1 no vuelve a cerrársela a quien ya estaba dentro.
const P1 = CHALLENGES.filter((c) => partOf(c.track) === 1);
const part2Cache = new WeakMap();
function part2State(db) {
  if (!part2Cache.has(db)) {
    const done = P1.filter((c) => best(db, c.id) >= PASS).length;
    if (done === P1.length) db.part2Abierta = true;
    part2Cache.set(db, { unlocked: Boolean(db.part2Abierta), done, total: P1.length });
  }
  return part2Cache.get(db);
}

function statusOf(db, c) {
  if (best(db, c.id) >= PASS) return 'done';
  if (db.attempts[c.id]?.count) return 'open'; // si ya lo intentaste, sigue abierto aunque se añadan retos antes
  if (partOf(c.track) === 2 && !part2State(db).unlocked) return 'locked';
  const list = byTrack(c.track);
  const i = list.indexOf(c);
  return i === 0 || best(db, list[i - 1].id) >= PASS ? 'open' : 'locked';
}

function lockReason(db, c) {
  if (statusOf(db, c) !== 'locked') return null;
  return partOf(c.track) === 2 && !part2State(db).unlocked ? 'part' : 'prev';
}

// El inglés (parte 3) no suma al rango de programación.
const CODE_CHALLENGES = CHALLENGES.filter((c) => partOf(c.track) !== 3);

function totalXp(db) {
  return CODE_CHALLENGES.reduce((sum, c) => sum + best(db, c.id), 0);
}

function rankOf(xp) {
  let idx = 0;
  GUIDE.stages.forEach((s, i) => { if (xp >= s.xp) idx = i; });
  const next = GUIDE.stages[idx + 1] || null;
  return { name: GUIDE.stages[idx].name, index: idx, next: next && { name: next.name, xp: next.xp } };
}

const lessonById = (id) => LESSONS.lecciones.find((l) => l.id === id);
const lessonRead = (db, id) => Boolean(db.lessons?.[id]);

// ── Misiones del día y racha ──────────────────────────────
const dayKey = (d = new Date()) => d.toLocaleDateString('sv'); // AAAA-MM-DD en hora local

// Barajado con semilla: el mismo día da siempre las mismas misiones.
function seeded(arr, seedText) {
  let h = 2166136261;
  for (const ch of seedText) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Una lección sin leer y dos retos: el siguiente de dos rutas distintas o, si no quedan, un repaso.
// El primer reto es siempre el siguiente de la ruta más temprana (Python paso a paso mientras no se
// termine); el segundo sale, por sorteo del día, de las dos rutas siguientes, primero las ya empezadas.
function pickDaily(db, hoy) {
  const items = [];
  const leccion = LESSONS.lecciones.find((l) => !l.grupo.startsWith('en-') && !lessonRead(db, l.id));
  if (leccion) items.push({ tipo: 'leccion', id: leccion.id });
  const empezada = (c) => byTrack(c.track).some((x) => db.attempts[x.id]);
  const frontera = TRACKS.filter((t) => partOf(t.id) < 3)
    .map((t) => byTrack(t.id).find((c) => statusOf(db, c) === 'open')).filter(Boolean);
  let [primero, ...resto] = frontera;
  const retos = primero ? [primero] : [];
  // Mientras no se llegue a los bucles de Python paso a paso, el segundo reto no pide programar (Git, Docker…).
  const pbHechos = byTrack('pybase').filter((c) => statusOf(db, c) === 'done').length;
  if (primero?.track === 'pybase' && pbHechos < 14) {
    const sinCodigo = resto.filter((c) => !['python', 'java'].includes(TRACKS.find((t) => t.id === c.track).lang));
    if (sinCodigo.length) resto = sinCodigo;
  }
  resto.sort((a, b) => empezada(b) - empezada(a));
  retos.push(...seeded(resto.slice(0, 2), hoy).slice(0, 1));
  const misiones = retos.map((c) => ({ tipo: 'reto', id: c.id }));
  if (misiones.length < 2) {
    const repasos = seeded(CODE_CHALLENGES.filter((c) => statusOf(db, c) === 'done' && best(db, c.id) < 10), hoy);
    misiones.push(...repasos.slice(0, 2 - misiones.length).map((c) => ({ tipo: 'reto', id: c.id, repaso: true })));
  }
  const ingles = misionIngles(db, hoy);
  return [...items, ...misiones, ...(ingles ? [ingles] : [])];
}

// Una misión más de inglés, solo para quien ya lo practica: primero las palabras que tocan repasar;
// si no hay, el reto abierto de una ruta empezada o uno superado sin el 10.
function misionIngles(db, hoy) {
  if (ninos.pendientes(db, hoy).length) return { tipo: 'palabras', id: 'repaso-palabras' };
  const ingles = TRACKS.filter((t) => partOf(t.id) === 3 && byTrack(t.id).some((c) => db.attempts[c.id]));
  const abiertos = ingles.map((t) => byTrack(t.id).find((c) => statusOf(db, c) === 'open')).filter(Boolean);
  const reto = seeded(abiertos, hoy)[0];
  if (reto) return { tipo: 'reto', id: reto.id };
  const repaso = seeded(ingles.flatMap((t) => byTrack(t.id)).filter((c) => statusOf(db, c) === 'done' && best(db, c.id) < 10), hoy)[0];
  return repaso ? { tipo: 'reto', id: repaso.id, repaso: true } : null;
}

// Reescribir de memoria: el último reto de código superado antes de hoy que aún no has vuelto a escribir sin mirar.
// Intentarlo cierra el paso de hoy; si no salió, vuelve al día siguiente.
const superadoEl = (a) => a.superado || (a.last?.at ? dayKey(new Date(a.last.at)) : '');
function deMemoria(db, hoy = dayKey()) {
  const intentados = CODE_CHALLENGES.map((c) => [c, db.attempts[c.id]]).filter(([, a]) => a?.best >= PASS);
  const deHoy = intentados.find(([, a]) => a.memoriaDia === hoy);
  if (deHoy) return { id: deHoy[0].id, titulo: deHoy[0].title, hecho: true };
  const [sig] = intentados.filter(([, a]) => !a.memoria && superadoEl(a) && superadoEl(a) < hoy)
    .sort(([, a], [, b]) => superadoEl(b).localeCompare(superadoEl(a)));
  return sig ? { id: sig[0].id, titulo: sig[0].title, hecho: false } : null;
}

// Devuelve true si ha creado las misiones de hoy (hay que guardar).
function ensureDaily(db) {
  const hoy = dayKey();
  if (db.daily?.date === hoy) return false;
  db.daily = { date: hoy, items: pickDaily(db, hoy), done: [] };
  return true;
}

function markActivity(db, id) {
  db.days = db.days || {};
  db.days[dayKey()] = (db.days[dayKey()] || 0) + 1;
  if (id && db.daily?.items.some((x) => x.id === id) && !db.daily.done.includes(id)) db.daily.done.push(id);
}

function dailyView(db) {
  const days = db.days || {};
  const cur = new Date();
  if (!days[dayKey(cur)]) cur.setDate(cur.getDate() - 1); // la racha sigue viva hasta que acabe el día
  let racha = 0;
  while (days[dayKey(cur)]) { racha++; cur.setDate(cur.getDate() - 1); }
  const semana = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - 6 + i);
    return { dia: 'DLMXJVS'[d.getDay()], on: Boolean(days[dayKey(d)]), hoy: i === 6 };
  });
  const misiones = (db.daily?.items || []).map((x) => {
    const done = db.daily.done.includes(x.id);
    if (x.tipo === 'leccion') {
      const l = lessonById(x.id);
      return l && { tipo: 'leccion', id: l.id, titulo: l.titulo, min: l.min, done };
    }
    if (x.tipo === 'palabras') return { tipo: 'palabras', id: x.id, titulo: 'Repasa tus palabras en inglés', done };
    const c = CHALLENGES.find((y) => y.id === x.id);
    const t = c && TRACKS.find((y) => y.id === c.track);
    return c && { tipo: 'reto', id: c.id, titulo: c.title, ruta: t.name, track: t.id, color: t.color, repaso: Boolean(x.repaso), done };
  }).filter(Boolean);
  return { racha, hoyHecho: Boolean(days[dayKey()]), semana, misiones, memoria: deMemoria(db) };
}

// ── Lo que ve el navegador ────────────────────────────────
function stateView(db) {
  const xp = totalXp(db);
  return {
    xp, maxXp: CODE_CHALLENGES.length * 10, pass: PASS, rank: rankOf(xp), part2: part2State(db), grader: API_KEY ? 'claude' : 'local',
    hoy: dailyView(db),
    tracks: TRACKS.map((t) => ({
      ...t,
      challenges: byTrack(t.id).map((c) => ({
        id: c.id, title: c.title, level: c.level,
        status: statusOf(db, c), lock: lockReason(db, c), best: best(db, c.id), attempts: db.attempts[c.id]?.count || 0,
      })),
    })),
  };
}

const retoResumen = (db, id) => {
  const c = CHALLENGES.find((x) => x.id === id);
  return { id, title: c.title, status: statusOf(db, c), best: best(db, id) };
};

function lessonsView(db) {
  return {
    grupos: LESSONS.grupos,
    lecciones: LESSONS.lecciones.map((l) => ({
      id: l.id, grupo: l.grupo, min: l.min, titulo: l.titulo, resumen: l.resumen, leida: lessonRead(db, l.id),
      retos: l.practica.map((id) => retoResumen(db, id)),
    })),
  };
}

function lessonView(db, l) {
  const i = LESSONS.lecciones.indexOf(l);
  const brief = (x) => x && { id: x.id, titulo: x.titulo };
  return {
    ...l, leida: lessonRead(db, l.id),
    retos: l.practica.map((id) => retoResumen(db, id)),
    anterior: brief(LESSONS.lecciones[i - 1]), siguiente: brief(LESSONS.lecciones[i + 1]),
  };
}

// "Mira → Entiende → Practica guiado" de un reto, con "Tu camino": las lecciones de su módulo y la meta.
// Los mismos nombres que usa el mapa (app.js) para las rutas sin niveles propios.
const NIVELES = { 1: 'Fácil', 2: 'Medio', 3: 'Difícil', 4: 'Semi-senior', 5: 'Senior', 6: 'Staff' };

function recorridoView(db, c) {
  const r = RECORRIDO[c.id];
  const t = TRACKS.find((x) => x.id === c.track);
  const meta = METAS[c.track]?.[c.level];
  const delModulo = byTrack(c.track).filter((x) => x.level === c.level && RECORRIDO[x.id]);
  const retoMeta = meta && byTrack(c.track).find((x) => x.id === meta.reto);
  return {
    id: c.id, titulo: c.title, corto: r.corto, ruta: t.name, nivel: (t.levels || NIVELES)[c.level], modulo: c.level,
    lang: r.lang || langOf(c), video: r.video, quiz: r.quiz, guiado: r.guiado,
    // En Python los pasos salen de ejecutar el ejemplo; en lo demás vienen escritos en el recorrido.
    traza: r.traza.pasos ? r.traza : { codigo: r.traza.codigo, notas: r.traza.notas, pasos: TRAZAS[c.id] || [] },
    lecciones: delModulo.map((x) => ({ id: x.id, corto: RECORRIDO[x.id].corto, min: RECORRIDO[x.id].min, hecho: statusOf(db, x) === 'done', abierto: statusOf(db, x) !== 'locked' })),
    meta: meta ? { texto: meta.texto, reto: retoMeta ? { id: retoMeta.id, hecho: statusOf(db, retoMeta) === 'done', abierto: statusOf(db, retoMeta) !== 'locked' } : null } : null,
  };
}

function challengeView(db, c) {
  const a = db.attempts[c.id];
  const unlocked = !!a?.unlocked;
  const lesson = c.lesson && lessonById(c.lesson);
  return {
    lesson: lesson ? { id: lesson.id, titulo: lesson.titulo, min: lesson.min, clave: lesson.clave, leida: lessonRead(db, lesson.id) } : null,
    id: c.id, track: c.track, level: c.level, title: c.title, brief: c.brief, starter: c.starter, hints: c.hints, learn: c.learn || [],
    lang: langOf(c),
    status: statusOf(db, c), best: best(db, c.id), attempts: a?.count || 0, runnable: hasTests(c.id),
    code: a?.code || c.starter, last: a?.last || null,
    solution: unlocked ? c.solution : null, solutionUnlocked: unlocked,
    guia: guiaDe(c),
    ejecutable: langOf(c) === 'python',
    recorrido: Boolean(RECORRIDO[c.id]),
    recorridoSiguiente: Boolean(RECORRIDO[byTrack(c.track)[byTrack(c.track).indexOf(c) + 1]?.id]),
    // Las comprobaciones que dan nota, para que la lista de la pantalla se marque mientras escribes.
    checks: c.checks.filter((k) => (k[3] ?? 1) > 0).map(([re, label]) => ({ src: re.source, flags: re.flags, label })),
    // Inglés: las frases para oír y repetir. Las que son la respuesta se dan solo tras el primer intento, como la solución.
    voz: c.voz ? c.voz.filter((v) => v.libre || unlocked).map(({ n, texto }) => ({ n, texto })) : null,
    dictado: Boolean(c.dictado),
    vozBloqueada: c.voz ? c.voz.some((v) => !v.libre) && !unlocked : false,
    next: byTrack(c.track)[byTrack(c.track).indexOf(c) + 1]?.id || null,
  };
}

module.exports = {
  part2State, statusOf, lockReason, totalXp, rankOf, lessonById, lessonRead, seeded, pickDaily, ensureDaily, deMemoria, dayKey,
  markActivity, dailyView, stateView, lessonsView, lessonView, challengeView, recorridoView,
};
