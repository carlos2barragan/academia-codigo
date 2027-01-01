// Cabeceras de public/caja.htm, la página donde corre el JavaScript y el HTML del editor. Las usan el servidor y la versión
// publicada. "sandbox" sin allow-same-origin le quita el origen: ese código no llega a la sesión, al progreso ni a la API.
const CAJA = '/caja.htm';
const CSP_CAJA = ['sandbox allow-scripts allow-modals allow-forms', "default-src 'none'", "script-src 'unsafe-inline' 'unsafe-eval' blob:", 'worker-src blob:',
  "style-src 'unsafe-inline'", 'img-src data: blob:', 'media-src data: blob:', 'font-src data:', "base-uri 'none'", "form-action 'none'", "frame-ancestors 'self'"].join('; ');

module.exports = { CAJA, CSP_CAJA };
