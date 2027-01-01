// Servidor sin dependencias: HTTP y rutas de la API. La lógica vive en config, datos, cuentas, limites,
// progreso y calificar; importar este archivo no arranca nada (para poder probarlo).
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { PORT, HOST, EN_RED, SIN_RED, INVITACION, AUTO_STOP_MIN, API_KEY, MODEL, PUBLIC } = require('./config'); // el primero: carga .env
const { OLD_PROGRESS, ArchivoDanado, readDb, writeDb, hacerCopia } = require('./datos');
const cuentas = require('./cuentas');
const { bloqueado, anotarFallo, olvidarFallos, limitador, limitadorPor, crearCupos } = require('./limites');
const { CHALLENGES, langOf } = require('./catalogo');
const GUIDE = require('../contenido/lecciones/guide');
const { RECORRIDO } = require('../contenido/retos/recorrido');
const progreso = require('./progreso');
const ninos = require('./ninos');
const aventura = require('./aventura');
const llama = require('./llama');
const recordatorio = require('./recordatorio');
const movil = require('./movil');
const { grade } = require('./calificar');
const entrevistas = require('./entrevistas');
const local = require('./modelo_local');
const { CSP_CAJA } = require('./caja');
const dura = require('./entrevista_dura');
const hablado = require('./ingles_hablado');
const perfilLaboral = require('./perfil_laboral');
const { opinar } = require('./entrevista_ia');
const { casoPorId } = require('../contenido/entrevistas');
const { retos: PREGUNTAS } = require('../../public/trabajo');
const { ejecutar, correrPruebas, limpiarTemporales } = require('../ejecutores/runner');
const { PASS } = require('./rubrica');

const MAX_CUERPO = 60_000;
const MAX_CODIGO = 20_000;
const puedeRegistrar = limitador(10, 10 * 60_000); // 10 cuentas nuevas cada 10 minutos
// 30 contraseñas mal por minuto, entre todos los usuarios. El ordenador y la red llevan cuentas separadas:
// quien pruebe claves desde la red no le cierra la puerta al dueño en su propio equipo.
const puedeFallar = { pc: limitador(30, 60_000), red: limitador(30, 60_000) };
// Límite general por minuto. Abrir la app pide unos 130 archivos, así que por dirección es mucho más alto.
const puedePedir = { cuenta: limitadorPor(300, 60_000), direccion: limitadorPor(3000, 60_000) };
const puedeAvisar = limitador(5, 60_000); // "Probar" el recordatorio: 5 por minuto
const correcciones = crearCupos(4, 2); // 4 correcciones a la vez en total y 2 por usuario
const charlas = crearCupos(2, 1); // hablar con el modelo local: atiende de a pocos
const ejecuciones = crearCupos(2, 1); // "Ejecutar" va aparte: experimentar nunca deja sin sitio a una corrección

const MIME = {
  '.htm': 'text/html; charset=utf-8', '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json',
};

// Solo se ejecutan los scripts de la propia app. Si algún día se escapara mal un texto, esto lo frena.
const CSP = ["default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  'font-src https://fonts.gstatic.com', "img-src 'self' data:", "connect-src 'self'", "object-src 'none'", "base-uri 'none'",
  "form-action 'self'", "frame-ancestors 'none'"].join('; ');

// Nadie más puede usar sus archivos ni saber desde qué página se sale; el micrófono es para «Decirlo».
// Sin HSTS: aquí se sirve por HTTP. La versión publicada sí lo lleva (scripts/construir-iphone.js).
const SEGURIDAD = {
  'x-content-type-options': 'nosniff', 'x-frame-options': 'DENY', 'referrer-policy': 'no-referrer', 'cross-origin-resource-policy': 'same-origin',
  'permissions-policy': 'camera=(), geolocation=(), payment=(), usb=(), microphone=(self)',
};

function send(res, code, body, type = 'application/json; charset=utf-8', extra = {}) {
  res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store', ...SEGURIDAD, ...extra });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

// Error de la petición (no de Forja): se contesta con su código y sin llenar la consola.
class ErrorPeticion extends Error {
  constructor(mensaje = 'Petición inválida.', status = 400) { super(mensaje); this.status = status; }
}

// Solo se aceptan peticiones dirigidas a este ordenador por su nombre (evita el "DNS rebinding"),
// y los POST tienen que ser JSON y venir de la propia app (evita que otra web los mande por ti).
// En red (HOST definido) se añaden HOST y los nombres de FORJA_HOSTS (separados por comas). La lista se comprueba siempre.
const conPuerto = (h) => (/:\d+$/.test(h) ? h : `${h}:${PORT}`).toLowerCase();
const HOSTS_VALIDOS = new Set([`localhost:${PORT}`, `127.0.0.1:${PORT}`, `[::1]:${PORT}`,
  ...(EN_RED && !['0.0.0.0', '::'].includes(HOST) ? [conPuerto(HOST.includes(':') && !HOST.startsWith('[') ? `[${HOST}]` : HOST)] : []),
  ...(process.env.FORJA_HOSTS || '').split(',').map((h) => h.trim()).filter(Boolean).map(conPuerto)]);
const hostValido = (h) => HOSTS_VALIDOS.has(h) || movil.hostValido(h);
function peticionSegura(req) {
  const host = (req.headers.host || '').toLowerCase();
  if (!hostValido(host)) return 'Dirección no permitida';
  if (req.method === 'POST') {
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) return 'Se esperaba JSON';
    // Los navegadores siempre dicen de dónde viene un POST.
    const origin = req.headers.origin;
    if (!origin) return 'Origen no permitido';
    try { if (!hostValido(new URL(origin).host.toLowerCase())) return 'Origen no permitido'; } catch { return 'Origen no permitido'; }
  }
  return null;
}

function readBody(req, res) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    const alRecibir = (d) => {
      size += d.length;
      if (size <= MAX_CUERPO) { chunks.push(d); return; }
      // Cuerpo abusivo: se responde y se descarta lo que siga llegando. Cortar la conexión de golpe haría
      // que el navegador viera "no se pudo conectar" en vez del mensaje. Si sigue enviando, se corta a los 2 s.
      req.off('data', alRecibir);
      req.resume();
      send(res, 413, { error: 'El contenido es demasiado grande.' }, undefined, { connection: 'close' });
      setTimeout(() => req.destroy(), 2000).unref();
      reject(new ErrorPeticion('El contenido es demasiado grande.', 413));
    };
    req.on('data', alRecibir);
    req.on('end', () => {
      let datos;
      try { datos = JSON.parse(Buffer.concat(chunks).toString() || '{}'); } catch { return reject(new ErrorPeticion()); }
      // Solo objetos: null, listas o números no son una petición válida.
      if (!datos || typeof datos !== 'object' || Array.isArray(datos)) return reject(new ErrorPeticion());
      resolve(datos);
    });
    req.on('error', () => reject(new ErrorPeticion('Conexión interrumpida')));
  });
}

const frenar = (res) => send(res, 429, { error: 'Demasiadas peticiones. Espera un minuto y vuelve a probar.' }, undefined, { 'retry-after': '60' });

async function registrar(res, usuario, clave, invitacion) {
  if (!cuentas.usuarioDisponible(usuario)) return send(res, 400, { error: 'Ese nombre de usuario no está disponible. Elige otro.' });
  const conInvitacion = Boolean(INVITACION) && cuentas.igualSeguro(String(invitacion || ''), INVITACION);
  // En red: si hay código de invitación, hace falta siempre (así nadie se adelanta al crear la primera cuenta).
  // Sin código, solo se puede crear la primera. crearUsuario lo vuelve a comprobar justo antes de escribir.
  if (EN_RED && INVITACION && !conInvitacion) return send(res, 403, { error: 'El código de invitación no es correcto.' });
  const cerrado = { error: 'En este Forja no se pueden crear más cuentas.' };
  if (EN_RED && !conInvitacion && cuentas.hayCuentas()) return send(res, 403, cerrado);
  if (!puedeRegistrar()) return send(res, 429, { error: 'Se han creado demasiadas cuentas seguidas. Espera unos minutos.' });
  const migrado = await cuentas.crearUsuario(usuario, clave, { soloPrimera: EN_RED && !conInvitacion });
  if (migrado === 'cerrado') return send(res, 403, cerrado);
  if (migrado === null) return send(res, 409, { error: 'Ese usuario ya existe. Elige otro o entra con él.' });
  return send(res, 200, { usuario, migrado }, undefined, { 'set-cookie': cuentas.cookieSesion(cuentas.nuevaSesion(usuario)) });
}

async function entrar(res, usuario, clave, origen) {
  const quien = `${origen}:${usuario}`;
  if (bloqueado(quien)) return send(res, 429, { error: 'Demasiados intentos. Espera 30 segundos y vuelve a probar.' });
  // El intento se apunta antes de comprobar la clave, que tarda: si no, muchos a la vez pasarían todos.
  if (!puedeFallar[origen]()) return send(res, 429, { error: 'Demasiados intentos. Espera un minuto y vuelve a probar.' });
  anotarFallo(quien);
  if (!(await cuentas.claveCorrecta(usuario, clave))) {
    return send(res, 401, { error: 'Usuario o contraseña incorrectos.' });
  }
  puedeFallar[origen].devolver();
  olvidarFallos(quien);
  const movil = origen === 'red';
  return send(res, 200, { usuario, migrado: false }, undefined, { 'set-cookie': cuentas.cookieSesion(cuentas.nuevaSesion(usuario, movil), movil) });
}

// "Ejecutar": probar el código sin corregirlo. No guarda nada.
// Con "libre" no hay reto: es el código de una lección visual, con las expresiones que quiere ver evaluadas.
async function probar(res, usuario, { id, code, explorar, libre, ejemplos }) {
  if (libre === true) {
    const validos = Array.isArray(ejemplos) && ejemplos.length <= 12 && ejemplos.every((e) => typeof e === 'string' && e.length <= 200);
    if (typeof code !== 'string' || !validos) return send(res, 400, { error: 'Datos inválidos' });
    if (code.length > MAX_CODIGO) return send(res, 413, { error: `Tu código es demasiado largo (el máximo son ${MAX_CODIGO} caracteres).` });
    return ejecutarUno(res, usuario, code, ejemplos);
  }
  const c = CHALLENGES.find((x) => x.id === id);
  if (!c || typeof code !== 'string' || langOf(c) !== 'python') return send(res, 400, { error: 'Datos inválidos' });
  if (code.length > MAX_CODIGO) return send(res, 413, { error: `Tu código es demasiado largo (el máximo son ${MAX_CODIGO} caracteres).` });
  if (explorar !== true && progreso.statusOf(readDb(usuario), c) === 'locked') return send(res, 403, { error: 'Reto bloqueado' });
  return ejecutarUno(res, usuario, code, c.ejemplos || []);
}

async function ejecutarUno(res, usuario, code, ejemplos) {
  if (!ejecuciones.tomar(usuario)) return send(res, 429, { error: 'Todavía se está ejecutando lo anterior. Espera a que termine y vuelve a probar.' });
  try { return send(res, 200, await ejecutar(code, ejemplos)); } finally { ejecuciones.soltar(usuario); }
}

// Partida de un minijuego (inglés para niños o aventura del código): guarda estrellas y lo que toca repasar.
async function partida(res, usuario, cuerpo, mapa = ninos) {
  const db = readDb(usuario);
  progreso.ensureDaily(db); // antes de anotar: las misiones de hoy no cambian por lo que se acaba de jugar
  const estrellas = mapa.anotar(db, cuerpo);
  if (estrellas === null) return send(res, 400, { error: 'Datos inválidos' });
  progreso.markActivity(db, mapa === ninos && cuerpo.mundo === 'repaso' ? 'repaso-palabras' : null);
  writeDb(usuario, db);
  return send(res, 200, { estrellas, ...mapa.vista(db) });
}

// Nivel de "Mueve la llama": el servidor vuelve a ejecutar el programa en el intérprete del juego antes de dar las estrellas.
async function partidaLlama(res, usuario, cuerpo) {
  const db = readDb(usuario);
  progreso.ensureDaily(db);
  const resultado = llama.anotar(db, cuerpo);
  if (!resultado) return send(res, 400, { error: 'Datos inválidos' });
  if (!resultado.ok) return send(res, 422, { error: resultado.error });
  progreso.markActivity(db, null);
  writeDb(usuario, db);
  return send(res, 200, { ...resultado, ...llama.vista(db) });
}

// En examen y de memoria se empieza en blanco: sin tu código, sin pistas y sin solución.
function studentView(db, challenge, exam, memoria = false) {
  const view = { ...progreso.challengeView(db, challenge), memoria };
  if (!exam && !memoria) return view;
  return { ...view, solution:null, solutionUnlocked:false, checks:[], hints:[], guia:null,
    last:null, voz:null, code:challenge.starter, lesson:null };
}

async function corregir(res, usuario, { id, code, explorar, examen, memoria }) {
  const c = CHALLENGES.find((x) => x.id === id);
  if (!c || typeof code !== 'string') return send(res, 400, { error: 'Datos inválidos' });
  if (code.length > MAX_CODIGO) return send(res, 413, { error: `Tu código es demasiado largo (el máximo son ${MAX_CODIGO} caracteres).` });
  const placement = progreso.statusOf(readDb(usuario), c) === 'locked';
  if (placement && explorar !== true) return send(res, 403, { error: 'Reto bloqueado' });
  if (!correcciones.tomar(usuario)) return send(res, 429, { error: 'Ya hay varias correcciones en marcha. Espera a que terminen y vuelve a probar.' });
  let result;
  const exam = examen === true;
  try { result = await grade(c, code, {localOnly:exam}); } finally { correcciones.soltar(usuario); }
  if (exam) result = {score:result.score, source:result.source, empty:result.empty};
  // Se vuelve a leer después de corregir: mientras corregía pudo guardarse otra cosa (otra pestaña, una lección).
  const db = readDb(usuario);
  const superado = result.score >= PASS;
  const deMemoria = memoria === true && !exam && db.attempts[c.id]?.best >= PASS;
  // Sin un intento real no se guarda nada: "Empezar de nuevo" y corregir no borra tu último código ni tu nota.
  // An unsuccessful placement attempt grants neither progress nor solution access.
  if (result.empty || (placement && !superado)) {
    return send(res, 200, { result, challenge: studentView(db, c, exam, deMemoria), state: { ...progreso.stateView(db), usuario } });
  }
  const a = db.attempts[c.id] || { best: 0, count: 0, unlocked: false };
  a.count += 1;
  a.best = Math.max(a.best, result.score);
  const ultimo = { ...result, at: new Date().toISOString() };
  if (superado) a.superado ||= progreso.dayKey();
  if (deMemoria) {
    a.memoriaDia = progreso.dayKey();
    if (superado) a.memoria = a.memoriaDia;
  }
  // Un intento fallido de memoria no pisa el código con el que lo superaste.
  if (!deMemoria || superado) { a.code = code; a.last = ultimo; }
  if (result.score >= 3) a.unlocked = true; // un intento real desbloquea la solución
  db.attempts[c.id] = a;
  progreso.part2State(db); // antes de guardar: si este reto abre la Parte 2, queda anotado
  progreso.ensureDaily(db);
  progreso.markActivity(db, superado ? c.id : null); // cualquier intento real cuenta para la racha
  writeDb(usuario, db);
  return send(res, 200, { result: ultimo, challenge: studentView(db, c, exam, deMemoria && !superado), state: { ...progreso.stateView(db), usuario } });
}

// ── Entrevistas técnicas ──
const contextoDe = (id) => { const c = casoPorId.get(id); return `${c.titulo}. ${c.contexto}`; };
const sesionVista = (db) => ({ sesion: entrevistas.vistaSesion(entrevistas.activa(db)) });

// Contesta la pregunta actual. Ejecutar código o preguntar a Claude tarda: al terminar se vuelve a leer el progreso
// y se comprueba que la entrevista siga en la misma pregunta (pudo avanzar en otra pestaña).
async function responderEntrevista(res, usuario, { respuesta, sesion, turno }) {
  const s = entrevistas.activa(readDb(usuario));
  if (!s || s.id !== sesion || s.fase !== 'pregunta' || entrevistas.turnoActual(s) !== turno) return send(res, 409, { error: 'Esta entrevista cambió en otra ventana. Recarga la página.' });
  if (typeof respuesta !== 'string' || !respuesta.trim()) return send(res, 400, { error: 'Escribe tu respuesta. Si no lo sabes, dilo y explica cómo lo averiguarías.' });
  const p = s.actual;
  const guion = entrevistas.guion(p);
  const codigo = guion.tipo === 'codigo';
  const maximo = codigo ? MAX_CODIGO : entrevistas.MAX_RESPUESTA;
  if (respuesta.length > maximo) return send(res, 413, { error: `Tu respuesta es demasiado larga (el máximo son ${maximo} caracteres).` });
  const lento = codigo || (s.ia && API_KEY);
  if (lento && !correcciones.tomar(usuario)) return send(res, 429, { error: 'Todavía se está evaluando otra respuesta. Espera a que termine.' });
  let ev;
  try {
    if (codigo) {
      const t = entrevistas.turnoDe(p.caso, p.turno);
      const run = await correrPruebas({ lang: t.lang, code: t.pruebas }, respuesta);
      // Sin la herramienta no se inventa una nota: la pregunta sigue abierta.
      if (run.unavailable) return send(res, 503, { error: run.unavailable });
      ev = entrevistas.evaluarCodigo(run, t, respuesta);
    } else {
      let opinion = null, avisoIa;
      if (s.ia && API_KEY) {
        try { opinion = await opinar(guion, contextoDe(p.caso), respuesta); } catch (e) {
          console.warn('Claude falló, uso el evaluador local:', e.message);
          avisoIa = 'Claude no respondió: esta respuesta se evaluó en local.';
        }
      }
      ev = entrevistas.evaluarTexto(p, respuesta, s.nivel, opinion);
      if (avisoIa) ev.avisoIa = avisoIa;
    }
  } finally { if (lento) correcciones.soltar(usuario); }
  const db = readDb(usuario);
  const ahora = entrevistas.activa(db);
  if (!ahora || ahora.id !== s.id || entrevistas.turnoActual(ahora) !== turno) {
    return send(res, 409, { error: 'Esta entrevista cambió en otra ventana. Recarga la página.' });
  }
  progreso.ensureDaily(db);
  entrevistas.registrar(db, ahora, respuesta, ev);
  progreso.markActivity(db, null);
  writeDb(usuario, db);
  return send(res, 200, sesionVista(db));
}

// "Probar" en la prueba técnica: ejecuta solo las primeras pruebas. No guarda ni puntúa.
async function probarEntrevista(res, usuario, { codigo, sesion, turno }) {
  const s = entrevistas.activa(readDb(usuario));
  const t = s?.fase === 'pregunta' && s.id === sesion && entrevistas.turnoActual(s) === turno && s.actual.tipo === 'base' ? entrevistas.turnoDe(s.actual.caso, s.actual.turno) : null;
  if (t?.tipo !== 'codigo' || typeof codigo !== 'string') return send(res, 400, { error: 'Datos inválidos' });
  if (codigo.length > MAX_CODIGO) return send(res, 413, { error: `Tu código es demasiado largo (el máximo son ${MAX_CODIGO} caracteres).` });
  if (!ejecuciones.tomar(usuario)) return send(res, 429, { error: 'Todavía se está ejecutando lo anterior. Espera a que termine y vuelve a probar.' });
  try {
    const run = await correrPruebas({ lang: t.lang, code: t.pruebas }, codigo);
    return send(res, 200, { error: run.unavailable || run.error, tests: run.tests?.slice(0, t.visibles), ocultas: Math.max(0, (run.tests?.length || 0) - t.visibles) });
  } finally { ejecuciones.soltar(usuario); }
}

// Pasos rápidos de la sesión. Cada uno modifica `db` y devuelve un error o nada.
const PASOS = {
  empezar: (db, s, cuerpo) => entrevistas.empezar(db, { ...cuerpo, ia: cuerpo.ia === true && Boolean(API_KEY) }).error,
  pista: (db, s) => {
    const v = entrevistas.vistaSesion(s).actual;
    if (!v?.quedanPistas) return 'No quedan pistas en esta pregunta.';
    s.actual.pistas += 1;
  },
  continuar: (db, s) => { if (s.fase !== 'evaluacion') return 'Contesta antes la pregunta.'; entrevistas.avanzar(db, s); },
  reintentar: (db, s) => { if (s.fase !== 'evaluacion') return 'Contesta antes la pregunta.'; entrevistas.reintentar(s); },
  terminar: (db, s) => { if (s.fase !== 'fin') entrevistas.terminar(db, s); },
  cerrar: (db, s) => { if (s.fase !== 'fin') return 'La entrevista sigue abierta.'; db.entrevistas.activa = null; },
  reclamar: (db, s, { n, idea }) => {
    if (s.modo === 'real' && s.fase !== 'fin') return 'Datos inválidos';
    if (!Number.isInteger(n) || !entrevistas.reclamar(db, s, n, idea)) return 'Datos inválidos';
  },
};

const PASOS_DE_PREGUNTA = ['pista', 'continuar', 'reintentar'];

function pasoEntrevista(res, usuario, paso, cuerpo) {
  const db = readDb(usuario);
  const s = entrevistas.activa(db);
  if (paso !== 'empezar' && (!s || s.id !== cuerpo.sesion || (PASOS_DE_PREGUNTA.includes(paso) && entrevistas.turnoActual(s) !== cuerpo.turno))) return send(res, 409, { error: 'Esta entrevista cambió en otra ventana. Recarga la página.' });
  const error = PASOS[paso](db, s, cuerpo);
  if (error) return send(res, 400, { error });
  writeDb(usuario, db);
  return send(res, 200, sesionVista(db));
}

// ── Hablar con el modelo local: entrevista dura e inglés ──
// No se guarda nada: la conversación vive en la página y viaja entera en cada petición.
// `hacer` recibe el modelo y devuelve la respuesta, o null si los datos no valen.
async function conModeloLocal(res, usuario, hacer) {
  const e = await local.estado();
  if (!e.disponible) return send(res, 503, { error: e.motivo });
  if (!charlas.tomar(usuario)) return send(res, 429, { error: 'La IA todavía está contestando. Espera un momento.' });
  try {
    const r = await hacer(e.modelo);
    return r ? send(res, 200, r) : send(res, 400, { error: 'Datos inválidos' });
  } catch (err) {
    console.warn('El modelo local falló:', err.message);
    return send(res, 503, { error: 'El modelo local no contestó. Comprueba que Ollama sigue abierto y vuelve a intentarlo.' });
  } finally { charlas.soltar(usuario); }
}

const ENTREVISTA_DURA = {
  preparar: (modelo, cuerpo) => {
    const preguntas = dura.preparar(cuerpo);
    if (!preguntas?.length) return null;
    local.calentar(modelo);
    return { modelo, replicas: dura.MAX_REPLICAS, preguntas };
  },
  apretar: async (modelo, { ronda, nivel }) => {
    const r = dura.leerRonda(ronda);
    return r && dura.nivelBueno(nivel) ? { texto: await dura.apretar(modelo, r, nivel) } : null;
  },
  veredicto: (modelo, { rondas, nivel }) => {
    const leidas = Array.isArray(rondas) && rondas.length <= Math.max(...dura.PREGUNTAS) ? rondas.map(dura.leerRonda) : [];
    return leidas.length && !leidas.includes(null) && dura.nivelBueno(nivel) ? dura.veredicto(modelo, leidas, nivel) : null;
  },
};
const INGLES_HABLADO = {
  contestar: (modelo, cuerpo) => hablado.contestar(modelo, cuerpo),
  corregir: (modelo, cuerpo) => hablado.corregir(modelo, cuerpo),
  traducir: (modelo, cuerpo) => hablado.traducir(modelo, cuerpo),
  ayuda: (modelo, cuerpo) => hablado.ayuda(modelo, cuerpo),
  resumen: (modelo, cuerpo) => hablado.resumen(modelo, cuerpo),
};

// Respuesta a una pregunta de opción del simulacro: se guarda para el progreso por tema.
const TEMA_PREGUNTA = { Algoritmos: 'algoritmos', 'Estructuras de datos': 'algoritmos', SQL: 'datos', NoSQL: 'datos', 'Diseño de API': 'apis', Git: 'git', Pruebas: 'git', Docker: 'nube', Nube: 'nube', JavaScript: 'web', Python: 'algoritmos', 'Depuración': 'produccion', Agilidad: 'agil' };
function anotarPregunta(res, usuario, { titulo, indice }) {
  const r = PREGUNTAS.find((x) => x.titulo === titulo);
  if (!r || !Number.isInteger(indice) || !(indice in r.opciones)) return send(res, 400, { error: 'Datos inválidos' });
  const db = readDb(usuario);
  const puntaje = indice === r.correcta ? 100 : 0;
  progreso.ensureDaily(db);
  perfilLaboral.anotar(db, { tipo: 'opcion', titulo, fecha: new Date().toISOString(), tema: TEMA_PREGUNTA[r.tema], puntaje, dims: { tecnico: puntaje } });
  progreso.markActivity(db, null);
  writeDb(usuario, db);
  return send(res, 200, { ok: true });
}

const desdeMovil = (req) => !EN_RED && !movil.esLocal(req.socket.remoteAddress);

let ultimoUso = Date.now();

async function manejar(req, res) {
  ultimoUso = Date.now();
  try {
    // Dentro del try: una ruta rara no tumba el servidor. Pegada al nombre: "//admin" es una ruta, no otro servidor.
    const url = new URL(req.url.startsWith('/') ? `http://localhost${req.url}` : req.url, 'http://localhost');
    const rechazo = peticionSegura(req);
    if (rechazo) return send(res, 403, { error: rechazo });

    // La app comprueba con esto que el servidor está encendido (y mantiene vivo el apagado automático).
    if (url.pathname === '/api/ping') return send(res, 200, { forja: true });
    if (!SIN_RED && !puedePedir.direccion(req.socket.remoteAddress)) return frenar(res);

    // ── Cuentas ──
    if (url.pathname === '/api/auth/me') {
      const hay = cuentas.hayCuentas();
      return send(res, 200, { usuario: cuentas.usuarioDe(req), hayCuentas: hay, progresoAnterior: fs.existsSync(OLD_PROGRESS), invitacion: EN_RED && (hay || Boolean(INVITACION)), movil: desdeMovil(req) });
    }
    if ((url.pathname === '/api/auth/registro' || url.pathname === '/api/auth/entrar') && req.method === 'POST') {
      const body = await readBody(req, res);
      const usuario = String(body.usuario || '').trim().toLowerCase();
      const clave = String(body.clave || '');
      if (!cuentas.usuarioValido(usuario)) return send(res, 400, { error: 'El usuario debe tener de 3 a 20 letras minúsculas, números, guiones o guiones bajos.' });
      // Las cuentas de antes pueden tener una clave de 6: siguen entrando con ella.
      const minimo = url.pathname === '/api/auth/registro' ? 10 : 6;
      if (clave.length < minimo || clave.length > 200) return send(res, 400, { error: `La contraseña debe tener de ${minimo} a 200 caracteres.` });
      // El móvil entra con una cuenta que ya exista: nadie de la red puede crearse una.
      if (url.pathname === '/api/auth/registro' && desdeMovil(req)) return send(res, 403, { error: 'Crea tu cuenta en el ordenador donde está Forja y luego entra aquí con ella.' });
      return url.pathname === '/api/auth/registro' ? await registrar(res, usuario, clave, body.invitacion) : await entrar(res, usuario, clave, desdeMovil(req) ? 'red' : 'pc');
    }
    if (url.pathname === '/api/auth/salir' && req.method === 'POST') {
      cuentas.cerrarSesion(req);
      return send(res, 200, { ok: true }, undefined, { 'set-cookie': cuentas.cookieBorrada });
    }

    // El resto de la API necesita haber entrado.
    const usuario = url.pathname.startsWith('/api/') ? cuentas.usuarioDe(req) : null;
    if (url.pathname.startsWith('/api/') && !usuario) return send(res, 401, { error: 'Tienes que entrar con tu cuenta.', auth: true });
    if (usuario && !SIN_RED && !puedePedir.cuenta(usuario)) return frenar(res);

    if (url.pathname === '/api/state') {
      const db = readDb(usuario);
      const abiertaAntes = db.part2Abierta;
      progreso.part2State(db);
      if (progreso.ensureDaily(db) || db.part2Abierta !== abiertaAntes) writeDb(usuario, db);
      return send(res, 200, { ...progreso.stateView(db), usuario });
    }
    if (/^\/api\/estudio(?:\/|$)/.test(url.pathname) && url.searchParams.get('cuenta') !== usuario) {
      return send(res, 409, { error: 'La cuenta cambió. Abre de nuevo la clase antes de continuar.' });
    }
    if (url.pathname === '/api/estudio' && req.method === 'GET') {
      return send(res, 200, readDb(usuario).repasos || {});
    }
    const estudio = url.pathname.match(/^\/api\/estudio\/([\w-]+)$/);
    if (estudio && req.method === 'GET') {
      const id = estudio[1];
      if (!progreso.lessonById(id)) return send(res, 404, { error: 'Lección no encontrada' });
      const db = readDb(usuario);
      return send(res, 200, { tarjetas: db.repasos?.[id] || {}, apunte: db.apuntes?.[id] || '' });
    }
    if (url.pathname === '/api/estudio' && req.method === 'POST') {
      const { id, apunte, anterior, indice, nivel, fecha } = await readBody(req, res) || {};
      const leccion = typeof id === 'string' && progreso.lessonById(id);
      if (!leccion || leccion.id !== id) return send(res, 400, { error: 'Lección inválida' });
      const db = readDb(usuario);
      if (apunte !== undefined) {
        if (typeof apunte !== 'string' || apunte.length > 4000 || typeof anterior !== 'string') {
          return send(res, 400, { error: 'El apunte admite hasta 4000 caracteres.' });
        }
        if ((db.apuntes?.[id] || '') !== anterior) {
          return send(res, 409, { error: 'El apunte cambió en otro dispositivo. Consulta la versión guardada antes de combinar los textos.' });
        }
        db.apuntes ??= {};
        db.apuntes[id] = apunte;
      } else {
        if (!Number.isInteger(indice) || indice < 0 || indice >= leccion.clave.length ||
            !Number.isInteger(nivel) || nivel < 0 || nivel > 6 ||
            !Number.isSafeInteger(fecha) || fecha < 0 || fecha > Date.now() + 62 * 86400000) {
          return send(res, 400, { error: 'Revisa la fecha y el nivel de la tarjeta.' });
        }
        db.repasos ??= {};
        db.repasos[id] ??= {};
        db.repasos[id][indice] = { nivel, fecha };
      }
      writeDb(usuario, db);
      return send(res, 200, { ok: true });
    }

    if (url.pathname === '/api/guide') return send(res, 200, GUIDE);
    if (url.pathname === '/api/lessons') return send(res, 200, progreso.lessonsView(readDb(usuario)));

    const lm = url.pathname.match(/^\/api\/lesson\/([\w-]+)$/);
    if (lm) {
      const l = progreso.lessonById(lm[1]);
      if (!l) return send(res, 404, { error: 'Lección no encontrada' });
      return send(res, 200, progreso.lessonView(readDb(usuario), l));
    }

    if (url.pathname === '/api/lesson-read' && req.method === 'POST') {
      const { id, leida } = await readBody(req, res);
      if (!progreso.lessonById(id)) return send(res, 400, { error: 'Datos inválidos' });
      const db = readDb(usuario);
      db.lessons = db.lessons || {};
      progreso.ensureDaily(db);
      if (leida === false) delete db.lessons[id]; else { db.lessons[id] = new Date().toISOString(); progreso.markActivity(db, id); }
      writeDb(usuario, db);
      return send(res, 200, { ok: true, leida: progreso.lessonRead(db, id) });
    }

    const m = url.pathname.match(/^\/api\/challenge\/([\w-]+)$/);
    if (m) {
      const c = CHALLENGES.find((x) => x.id === m[1]);
      if (!c) return send(res, 404, { error: 'Reto no encontrado' });
      const db = readDb(usuario);
      if (url.searchParams.get('explorar') !== '1' && progreso.statusOf(db, c) === 'locked') return send(res, 403, { error: progreso.lockReason(db, c) === 'part' ? 'La Parte 2 (Senior) se abre al superar todos los retos de la Parte 1.' : 'Completa el reto anterior para abrir este.' });
      return send(res, 200, studentView(db, c, url.searchParams.get('examen') === '1',
        url.searchParams.get('memoria') === '1' && db.attempts[c.id]?.best >= PASS));
    }

    const rec = url.pathname.match(/^\/api\/recorrido\/([\w-]+)$/);
    if (rec) {
      const c = CHALLENGES.find((x) => x.id === rec[1]);
      if (!c || !RECORRIDO[c.id]) return send(res, 404, { error: 'Este reto aún no tiene recorrido' });
      const db = readDb(usuario);
      if (url.searchParams.get('explorar') !== '1' && progreso.statusOf(db, c) === 'locked') return send(res, 403, { error: 'Completa el reto anterior para abrir este.' });
      return send(res, 200, progreso.recorridoView(db, c));
    }

    if (url.pathname === '/api/ninos') return send(res, 200, ninos.vista(readDb(usuario)));
    if (url.pathname === '/api/ninos/partida' && req.method === 'POST') return await partida(res, usuario, await readBody(req, res));
    if (url.pathname === '/api/recordatorio/probar' && req.method === 'POST') {
      await readBody(req, res);
      if (!recordatorio.DISPONIBLE) return send(res, 400, { error: 'El recordatorio solo funciona en Windows y en este equipo.' });
      if (!puedeAvisar()) return send(res, 429, { error: 'Espera un minuto antes de volver a probar.' });
      const ok = await recordatorio.notificar({ titulo: 'Así te avisará Forja', texto: 'Si te queda alguna actividad, te lo recordaré a tu hora.' });
      return ok ? send(res, 200, { ok }) : send(res, 502, { error: 'Windows no mostró el aviso. Activa las notificaciones en Configuración → Sistema → Notificaciones.' });
    }
    if (url.pathname === '/api/recordatorio') {
      const cuerpo = req.method === 'POST' ? await readBody(req, res) : null;
      const db = readDb(usuario);
      if (req.method === 'POST') {
        if (!recordatorio.guardar(db, cuerpo)) return send(res, 400, { error: 'Elige una hora válida.' });
        writeDb(usuario, db);
      }
      return send(res, 200, recordatorio.ajustes(db));
    }
    if (url.pathname === '/api/movil') {
      const local = movil.esLocal(req.socket.remoteAddress);
      if (req.method === 'POST') {
        if (!local) return send(res, 403, { error: 'El acceso desde el móvil se apaga en el ordenador donde está Forja.' });
        if ((await readBody(req, res)).activo !== false) return send(res, 400, { error: 'Para activarlo, abre "Forja en el iPhone.bat" en el ordenador.' });
        movil.apagar(atender);
        return send(res, 200, { ok: true });
      }
      return send(res, 200, { ...movil.vista(), local });
    }
    // El progreso de quien pregunta, en un archivo: para llevarlo a la app del iPhone o guardar una copia.
    if (url.pathname === '/api/progreso') {
      const fecha = new Date().toISOString();
      return send(res, 200, { forja: 'progreso', version: 1, usuario, fecha, progreso: readDb(usuario) }, undefined, { 'content-disposition': `attachment; filename="forja-progreso-${fecha.slice(0, 10)}.json"` });
    }
    if (url.pathname === '/api/aventura') return send(res, 200, aventura.vista(readDb(usuario)));
    if (url.pathname === '/api/aventura/llama') {
      if (req.method !== 'POST') return send(res, 200, llama.vista(readDb(usuario)));
      return await partidaLlama(res, usuario, await readBody(req, res));
    }
    if (url.pathname === '/api/aventura/partida' && req.method === 'POST') return await partida(res, usuario, await readBody(req, res), aventura);

    if (url.pathname === '/api/entrevista-dura') return send(res, 200, { ...await local.estado(), cantidades: dura.PREGUNTAS });
    if (url.pathname === '/api/ingles-hablado') {
      const e = await local.estado();
      if (e.disponible) local.calentar(e.modelo);
      return send(res, 200, { ...e, temas: hablado.TEMAS_VISTA, niveles: hablado.NIVELES });
    }
    const ia = req.method === 'POST' && url.pathname.match(/^\/api\/(entrevista-dura|ingles-hablado)\/([a-z]+)$/);
    if (ia) {
      const pasos = ia[1] === 'entrevista-dura' ? ENTREVISTA_DURA : INGLES_HABLADO;
      const cuerpo = await readBody(req, res);
      if (Object.hasOwn(pasos, ia[2])) return await conModeloLocal(res, usuario, async (modelo) => pasos[ia[2]](modelo, cuerpo));
    }
    if (url.pathname === '/api/entrevistas') return send(res, 200, entrevistas.vista(readDb(usuario), Boolean(API_KEY)));
    const en = req.method === 'POST' && url.pathname.match(/^\/api\/entrevistas\/([a-z]+)$/);
    if (en) {
      const cuerpo = await readBody(req, res);
      if (en[1] === 'responder') return await responderEntrevista(res, usuario, cuerpo);
      if (en[1] === 'probar') return await probarEntrevista(res, usuario, cuerpo);
      if (en[1] === 'pregunta') return anotarPregunta(res, usuario, cuerpo);
      if (Object.hasOwn(PASOS, en[1])) return pasoEntrevista(res, usuario, en[1], cuerpo);
    }

    if (url.pathname === '/api/run' && req.method === 'POST') return await probar(res, usuario, await readBody(req, res));

    if (url.pathname === '/api/submit' && req.method === 'POST') return await corregir(res, usuario, await readBody(req, res));

    if (url.pathname.startsWith('/api/')) return send(res, 404, { error: 'No encontrado' });

    // Archivos estáticos
    const rel = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    const file = path.normalize(path.join(PUBLIC, rel));
    if (rel.includes(':') || !file.startsWith(PUBLIC + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      // Una persona ve la página de error; un script o una imagen que falta, solo el aviso.
      if (!/\btext\/html\b/.test(req.headers.accept || '')) return send(res, 404, 'No encontrado', 'text/plain; charset=utf-8');
      return send(res, 404, fs.readFileSync(path.join(PUBLIC, '404.html')), MIME['.html'], { 'content-security-policy': CSP });
    }
    const ext = path.extname(file).toLowerCase();
    if (ext === '.htm') return send(res, 200, fs.readFileSync(file), MIME[ext], { 'content-security-policy': CSP_CAJA, 'x-frame-options': 'SAMEORIGIN' });
    return send(res, 200, fs.readFileSync(file), MIME[ext] || 'application/octet-stream', ext === '.html' ? { 'content-security-policy': CSP } : {});
  } catch (e) {
    if (res.headersSent) return; // ya se respondió (p. ej. 413 por cuerpo grande); no se responde dos veces
    if (e instanceof ErrorPeticion) return send(res, e.status, { error: e.message });
    if (e instanceof TypeError && e.code === 'ERR_INVALID_URL') return send(res, 400, { error: 'Petición inválida.' });
    // El detalle se queda en la consola; al navegador solo le llega un mensaje genérico (o el de un archivo dañado).
    console.error(e);
    send(res, 500, { error: e instanceof ArchivoDanado ? e.message : 'Algo falló en Forja. Inténtalo de nuevo.' });
  }
}
// Red de seguridad: ningún error de una petición puede tumbar el proceso.
const atender = (req, res) => manejar(req, res).catch((e) => {
  console.error(e);
  if (!res.headersSent) send(res, 500, { error: 'Algo falló en Forja. Inténtalo de nuevo.' });
});

function arrancar() {
  const server = http.createServer(atender);
  server.on('error', (e) => {
    console.error(e.code === 'EADDRINUSE' ? `El puerto ${PORT} ya está en uso: ¿Forja ya está abierta en otra ventana?` : e.message);
    process.exit(1);
  });
  server.listen(PORT, HOST, () => {
    console.log(`Forja de código en http://localhost:${PORT}`);
    console.log(API_KEY ? `Calificación: Claude (${MODEL})` : 'Calificación: local por rúbrica (pon ANTHROPIC_API_KEY en .env para calificar con Claude)');
    if (EN_RED) {
      console.warn(`Aviso: escuchando en ${HOST}. Quien tenga una cuenta podrá ejecutar código (dentro de la jaula) en este equipo.`);
      console.warn(`Direcciones aceptadas: ${[...HOSTS_VALIDOS].join(', ')}. Añade otras con FORJA_HOSTS.`);
      console.warn(INVITACION ? 'Las cuentas necesitan el código FORJA_INVITACION.' : 'Solo se puede crear la primera cuenta: define FORJA_INVITACION para invitar a más gente.');
    }
    if (AUTO_STOP_MIN) {
      setInterval(() => { if (!movil.activo() && Date.now() - ultimoUso > AUTO_STOP_MIN * 60_000) process.exit(0); }, 30_000).unref();
    }
    try { hacerCopia(); } catch (e) { console.warn('No se pudo hacer la copia de seguridad de hoy:', e.message); }
    limpiarTemporales();
    recordatorio.empezar();
    movil.empezar(atender);
  });

  // "localhost" en Windows prueba primero la dirección IPv6 (::1). Si nadie escucha ahí, Windows reintenta un par de
  // segundos antes de pasar a 127.0.0.1, así que también se escucha en ::1 (sigue siendo solo este ordenador).
  if (!EN_RED) http.createServer(atender).on('error', () => { /* sin IPv6: basta con 127.0.0.1 */ }).listen(PORT, '::1');
}

if (require.main === module) arrancar();

module.exports = { peticionSegura, arrancar, atender };
