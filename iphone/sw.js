// Guarda Forja en el iPhone para usarla sin internet. El script de construcción rellena la versión y las listas.
const VERSION = '__VERSION__';
const APP = `forja-app-${VERSION}`;
const PYTHON = '__PYTHON__';
const FUENTES = 'forja-fuentes';
const ARCHIVOS = __ARCHIVOS__;
const ARCHIVOS_PYTHON = __ARCHIVOS_PYTHON__;

const descargar = async (cache, lista) => (await caches.open(cache)).addAll(lista.map((u) => new Request(u, { cache: 'reload' })));

self.addEventListener('install', (e) => e.waitUntil(descargar(APP, ARCHIVOS)));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const c of await caches.keys()) if (c.startsWith('forja-') && ![APP, PYTHON, FUENTES].includes(c)) await caches.delete(c);
  await self.clients.claim();
})()));

// Python pesa más: se descarga aparte, cuando la app ya funciona, y no se repite en cada versión de Forja.
async function guardarPython() {
  const c = await caches.open(PYTHON);
  const faltan = [];
  for (const u of ARCHIVOS_PYTHON) if (!(await c.match(u))) faltan.push(u);
  if (faltan.length) await descargar(PYTHON, faltan);
}
self.addEventListener('message', (e) => {
  if (e.data === 'activar') self.skipWaiting();
  if (e.data === 'python') e.waitUntil(guardarPython().then(() => e.ports[0]?.postMessage({ ok: true }), () => e.ports[0]?.postMessage({ ok: false })));
});

async function fuente(req) {
  const c = await caches.open(FUENTES);
  const guardada = await c.match(req);
  if (guardada) return guardada;
  const r = await fetch(req);
  if (r.ok || r.type === 'opaque') await c.put(req, r.clone());
  return r;
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (['fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.hostname)) return e.respondWith(fuente(e.request).catch(() => Response.error()));
  if (url.origin !== location.origin) return;
  const clave = e.request.mode === 'navigate' ? '/' : url.pathname;
  e.respondWith((async () => (await (await caches.open(APP)).match(clave)) || (await (await caches.open(PYTHON)).match(clave)) || fetch(e.request))());
});
