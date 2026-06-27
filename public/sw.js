// Service worker de la app. Forja necesita su servidor local (los retos se corrigen ahí), así que no guarda nada en caché:
// solo enseña cómo arrancarla cuando el servidor está apagado.
const APAGADA = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Forja está apagada</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#05090b;color:#eafcff;font:400 1.05rem/1.6 "Segoe UI",system-ui,sans-serif;padding:16px;box-sizing:border-box}
main{max-width:460px;padding:28px;border:3px solid #0e3a46;border-radius:28px;background:#0e1a1f;box-shadow:0 4px 0 #0e3a46}
h1{margin:0 0 8px;font-size:1.7rem}button{margin-top:18px;min-height:48px;padding:0 22px;border:3px solid #0e3a46;border-radius:16px;background:#22e5ff;color:#141414;font:700 1rem system-ui;cursor:pointer}</style></head>
<body><main><h1>Forja está apagada</h1><p>Ábrela con el acceso directo <strong>Forja</strong> del escritorio o del menú Inicio (o con iniciar.bat) y pulsa Reintentar.</p>
<button onclick="location.reload()">Reintentar</button></main></body></html>`;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(APAGADA, { headers: { 'content-type': 'text/html; charset=utf-8' } })));
});
