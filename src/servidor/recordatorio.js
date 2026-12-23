// Recordatorio diario: una notificación de Windows si a la hora elegida quedan misiones de hoy sin hacer.
// La lanza el servidor, así que llega aunque la ventana de Forja esté cerrada. No usa ningún servicio de internet.
const path = require('node:path');
const { spawn } = require('node:child_process');
const { ROOT, PORT, EN_RED } = require('./config');
const { USERS_FILE, readJson, readDb, writeDb } = require('./datos');
const progreso = require('./progreso');

const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;
const HORA_NORMAL = '18:00';
// En red, el aviso saldría en el equipo del servidor y no en el del estudiante.
const DISPONIBLE = process.platform === 'win32' && !EN_RED;
const dia = (d) => d.toLocaleDateString('sv');

const ajustes = (db) => ({ activo: db.recordatorio?.activo === true, hora: db.recordatorio?.hora || HORA_NORMAL, disponible: DISPONIBLE });

// Devuelve false si los datos no valen. Si la hora de hoy ya pasó, empieza mañana: para verlo ya está "Probar".
function guardar(db, { activo, hora } = {}, ahora = new Date()) {
  if (typeof activo !== 'boolean' || typeof hora !== 'string' || !HORA.test(hora)) return false;
  const pasada = ahora.toTimeString().slice(0, 5) >= hora;
  db.recordatorio = { activo, hora, avisado: pasada ? dia(ahora) : null };
  return true;
}

function mensaje(misiones) {
  const faltan = misiones.filter((m) => !m.done);
  if (!faltan.length) return null;
  return {
    titulo: faltan.length === 1 ? 'Hoy te queda 1 actividad en Forja' : `Hoy te quedan ${faltan.length} actividades en Forja`,
    texto: `${{ leccion: 'Lección', reto: 'Reto', palabras: 'Juego' }[faltan[0].tipo]}: ${faltan[0].titulo}`,
  };
}

// Mira si a esta persona le toca aviso. Lo apunta como dado aunque no quede nada: es uno al día como mucho.
function revisar(db, ahora = new Date()) {
  const { activo, hora } = ajustes(db);
  if (!activo || db.recordatorio.avisado === dia(ahora) || ahora.toTimeString().slice(0, 5) < hora) return null;
  progreso.ensureDaily(db);
  db.recordatorio.avisado = dia(ahora);
  return { aviso: mensaje(progreso.dailyView(db).misiones) };
}

// Los textos van en variables de entorno, nunca dentro del comando.
function notificar({ titulo, texto }) {
  if (!DISPONIBLE) return Promise.resolve(false);
  return new Promise((listo) => {
    const p = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', path.join(ROOT, 'app', 'aviso.ps1')], {
      windowsHide: true, stdio: 'ignore', timeout: 20_000,
      env: { ...process.env, FORJA_AVISO_TITULO: titulo, FORJA_AVISO_TEXTO: texto, FORJA_AVISO_URL: `http://localhost:${PORT}/` },
    });
    p.on('error', () => listo(false));
    p.on('exit', (codigo) => listo(codigo === 0));
  });
}

function revisarTodos(avisar = notificar, ahora = new Date()) {
  for (const usuario of Object.keys(readJson(USERS_FILE, {}))) {
    try {
      const db = readDb(usuario);
      const r = revisar(db, ahora);
      if (!r) continue;
      writeDb(usuario, db); // antes de avisar: si algo falla, no se repite cada minuto
      if (r.aviso) avisar(r.aviso);
    } catch (e) { console.warn('No se pudo revisar un recordatorio:', e.message); }
  }
}

function empezar() {
  if (!DISPONIBLE) return;
  const pasada = () => { try { revisarTodos(); } catch (e) { console.warn('Recordatorios:', e.message); } };
  setTimeout(pasada, 15_000).unref(); // al encender el equipo, da tiempo a que cargue el escritorio
  setInterval(pasada, 60_000).unref();
}

module.exports = { ajustes, guardar, mensaje, revisar, revisarTodos, notificar, empezar, DISPONIBLE };
