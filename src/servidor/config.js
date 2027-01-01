// Configuración de Forja. Se carga antes que nada: así .env vale también para los módulos
// que leen variables de entorno al arrancar (por ejemplo JDK_HOME en runner.js).
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..', '..');

function loadEnv(archivo = path.join(ROOT, '.env')) {
  try {
    const raw = fs.readFileSync(archivo, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  } catch { /* sin .env */ }
}
loadEnv();

module.exports = {
  ROOT,
  PUBLIC: path.join(ROOT, 'public'),
  DATA_DIR: process.env.FORJA_DATA ? path.resolve(process.env.FORJA_DATA) : path.join(ROOT, 'data'),
  PORT: Number(process.env.PORT) || 3000,
  // Solo escucha en este ordenador: los retos ejecutan código, así que nadie de la red debe poder llamar a la API.
  HOST: process.env.HOST || '127.0.0.1',
  EN_RED: Boolean(process.env.HOST),
  SIN_RED: false, // solo la app del iPhone, que lleva el servidor dentro (iphone/adaptadores/config.js)
  // En red (HOST definido), crear cuentas pide este código de invitación. Sin él, solo se puede crear la primera.
  INVITACION: process.env.FORJA_INVITACION || '',
  // Si lo arranca la app (abrir-forja.ps1), se apaga solo tras estos minutos sin uso.
  AUTO_STOP_MIN: Number(process.env.FORJA_AUTO_STOP) || 0,
  API_KEY: (process.env.ANTHROPIC_API_KEY || '').trim(),
  MODEL: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5',
  // Modelo local para la entrevista dura. Sin MODELO_LOCAL se elige uno de los instalados.
  OLLAMA: process.env.FORJA_OLLAMA || 'http://127.0.0.1:11434',
  MODELO_LOCAL: (process.env.FORJA_MODELO_LOCAL || '').trim(),
  SESSION_DAYS: 30,
  SESSION_DAYS_MOVIL: 7, // por la red de casa, sin cifrar: una sesión robada dura menos
};
