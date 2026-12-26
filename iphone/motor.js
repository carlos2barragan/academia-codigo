// El motor de Forja en el iPhone. Es el mismo servidor del ordenador (src/servidor/server.js), que aquí no escucha en
// ningún puerto: las peticiones a /api/ que hace la app se le pasan directamente, sin salir del teléfono.
const { atender } = require('../src/servidor/server');
const datos = require('../src/servidor/datos');
const { preparar } = require('../src/ejecutores/runner');

const JSON_UTF8 = { 'content-type': 'application/json; charset=utf-8' };
const respuesta = (status, cuerpo) => new Response(JSON.stringify(cuerpo), { status, headers: JSON_UTF8 });

// Una petición y una respuesta con lo que usa el servidor de las de Node.
function llamar(metodo, ruta, cuerpo) {
  return new Promise((listo) => {
    const oyentes = {};
    const req = {
      method: metodo, url: ruta, socket: { remoteAddress: '127.0.0.1' },
      headers: { host: 'localhost:3000', origin: 'http://localhost:3000', 'content-type': 'application/json' },
      on(que, f) { oyentes[que] = f; return req; }, off(que) { delete oyentes[que]; return req; }, resume() {}, destroy() {},
    };
    const res = {
      headersSent: false, status: 200, cabeceras: {},
      writeHead(status, cabeceras) { res.status = status; res.cabeceras = cabeceras; res.headersSent = true; },
      end(texto) { listo(new Response(texto, { status: res.status, headers: { 'content-type': res.cabeceras['content-type'] } })); },
    };
    atender(req, res);
    // El servidor pide el cuerpo después de leer la ruta; se le entrega cuando ya está escuchando.
    queueMicrotask(function entregar() {
      if (oyentes.end) { oyentes.data?.(cuerpo); oyentes.end?.(); } else if (!res.headersSent && metodo === 'POST') setTimeout(entregar, 0);
    });
  });
}

async function api(ruta, opciones = {}) {
  try {
    await datos.cargar();
    const r = await llamar((opciones.method || 'GET').toUpperCase(), ruta, String(opciones.body || ''));
    await datos.pendiente();
    return r;
  } catch (e) {
    console.error(e);
    return respuesta(500, { error: 'No se pudo leer o guardar en este iPhone. Comprueba que tiene espacio libre y vuelve a abrir Forja.' });
  }
}

const deVerdad = window.fetch.bind(window);
window.fetch = (que, opciones) => {
  const url = new URL(typeof que === 'string' ? que : que.url, location.href);
  return url.origin === location.origin && url.pathname.startsWith('/api/') ? api(url.pathname + url.search, opciones) : deVerdad(que, opciones);
};

const esObjeto = (x) => Boolean(x) && typeof x === 'object' && !Array.isArray(x);
window.forjaMovil = {
  prepararPython: preparar,
  // Acepta el archivo que descarga el ordenador (/api/progreso) o el que guarda esta misma app.
  async importar(texto) {
    let a;
    try { a = JSON.parse(texto); } catch { a = null; }
    if (!esObjeto(a) || a.forja !== 'progreso' || !esObjeto(a.progreso) || !esObjeto(a.progreso.attempts) || !Object.values(a.progreso.attempts).every(esObjeto)) {
      throw new Error('Ese archivo no es un progreso de Forja. Se llama «forja-progreso» y termina en .json.');
    }
    const usuario = /^[a-z0-9_-]{3,20}$/.test(a.usuario) ? a.usuario : 'estudiante';
    await datos.cargar();
    await datos.pendiente();
    await datos.importar(usuario, a.progreso);
  },
};
