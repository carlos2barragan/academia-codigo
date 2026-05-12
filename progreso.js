// Reglas del progreso: qué reto está abierto, XP, rangos, misiones del día, racha y lo que ve el navegador.
const GUIDE = require('./guide');
const { API_KEY } = require('./config');
const { TRACKS, CHALLENGES, LESSONS, langOf } = require('./catalogo');
const { hasTests } = require('./runner');
const { PASS } = require('./rubrica');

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
const CODE_CHALLENGES = CHALLENGES.filter((c) => partOf(c.track) < 3);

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
  return [...items, ...misiones];
}
