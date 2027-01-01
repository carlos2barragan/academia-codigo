// Configuración en el iPhone: sin .env, sin red y sin clave de Claude.
module.exports = {
  ROOT: '/', PUBLIC: '/public', DATA_DIR: '/data', PORT: 3000, HOST: '127.0.0.1', EN_RED: false, INVITACION: '',
  AUTO_STOP_MIN: 0, API_KEY: '', MODEL: '', OLLAMA: '', MODELO_LOCAL: '', SESSION_DAYS: 30,
  SIN_RED: true, // nada llega de fuera: no hay peticiones que limitar
};
