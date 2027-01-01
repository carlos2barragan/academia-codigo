// Construye la app para el iPhone que funciona sin el ordenador: node scripts/construir-iphone.js
// Deja en dist/iphone una carpeta de archivos sueltos, lista para subir a Cloudflare Pages. No publica nada.
// Con --probar, además la sirve en este ordenador para verla: http://localhost:4600
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const { CAJA, CSP_CAJA } = require('../src/servidor/caja');

const RAIZ = path.join(__dirname, '..');
const DESTINO = path.join(RAIZ, 'dist', 'iphone');
const DESCARGAS = path.join(RAIZ, 'dist', 'descargas');
const lee = (f, como = 'utf8') => fs.readFileSync(path.join(RAIZ, f), como);
const posix = (f) => f.split(path.sep).join('/');

// ── Pyodide: Python oficial para el navegador. Se comprueba con la huella publicada en npm. ──
const PYODIDE = { version: '314.0.8', sha512: '74Wq1kXOC+CCEzAfxuRAO701nAcCMLjf8NrwvWpu8S41dVMXwXmLQ05dYB+F4e46AdnGo0oq7YHSVUpHsoarLQ==' };
const DE_PYODIDE = ['pyodide.mjs', 'pyodide.asm.mjs', 'pyodide.asm.wasm', 'pyodide-lock.json', 'python_stdlib.zip'];
async function pyodide() {
  const nombre = `pyodide-${PYODIDE.version}`;
  const dir = path.join(DESCARGAS, nombre), tgz = `${dir}.tgz`;
  const huella = (b) => crypto.createHash('sha512').update(b).digest('base64');
  fs.mkdirSync(DESCARGAS, { recursive: true });
  if (!fs.existsSync(tgz) || huella(fs.readFileSync(tgz)) !== PYODIDE.sha512) {
    console.log('Descargando Python para el navegador (unos 14 MB)…');
    const r = await fetch(`https://registry.npmjs.org/pyodide/-/${nombre}.tgz`);
    if (!r.ok) throw new Error(`No se pudo descargar Pyodide (${r.status}).`);
    const b = Buffer.from(await r.arrayBuffer());
    if (huella(b) !== PYODIDE.sha512) throw new Error('El archivo de Pyodide no es el esperado: no se usa.');
    fs.writeFileSync(tgz, b);
  }
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  execFileSync('tar', ['-xzf', `${nombre}.tgz`, '-C', nombre], { cwd: DESCARGAS });
  return path.join(dir, 'package');
}

// ── El motor: junta en un archivo los módulos del servidor, cambiando los que dependen del ordenador. ──
const CAMBIOS = {
  'src/servidor/config.js': 'iphone/adaptadores/config.js', 'src/servidor/datos.js': 'iphone/adaptadores/datos.js',
  'src/servidor/cuentas.js': 'iphone/adaptadores/cuentas.js', 'src/servidor/movil.js': 'iphone/adaptadores/movil.js',
  'src/servidor/recordatorio.js': 'iphone/adaptadores/recordatorio.js', 'src/ejecutores/runner.js': 'iphone/adaptadores/runner.js',
};
const DE_NODE = /^node:(fs|path|crypto|http|child_process)$/;

// Lo poco de Node que usan esos módulos. `node:fs` solo ve los textos de las lecciones incluidos en el motor.
const ENTORNO = `
const partes = (p) => { const r = []; for (const x of p.split('/')) { if (x === '..') r.pop(); else if (x && x !== '.') r.push(x); } return '/' + r.join('/'); };
const nodePath = { sep: '/', join: (...p) => partes(p.join('/')), normalize: partes, dirname: (p) => partes(p + '/..'), basename: (p) => p.split('/').pop(), extname: (p) => (p.match(/[^/.](\\.[^./]*)$/) || ['', ''])[1] };
const noExiste = (p) => Object.assign(new Error('No existe ' + p), { code: 'ENOENT' });
const NODE = {
  'node:path': nodePath,
  'node:fs': {
    existsSync: (p) => p in TEXTOS || Object.keys(TEXTOS).some((t) => t.startsWith(p + '/')),
    readFileSync: (p) => { if (!(p in TEXTOS)) throw noExiste(p); return TEXTOS[p]; },
    readdirSync: (d) => Object.keys(TEXTOS).filter((t) => nodePath.dirname(t) === d).map(nodePath.basename),
  },
  'node:crypto': { randomUUID: () => crypto.randomUUID() }, 'node:http': {}, 'node:child_process': {},
};
const proceso = { env: {}, platform: 'iphone' };
const Bufer = { isBuffer: () => false, concat: (l) => l.join('') };
const reloj = (f, ms) => { const id = setTimeout(f, ms); return { unref: () => id }; };
const cargados = {};
function usar(id) {
  if (NODE[id]) return NODE[id];
  if (!cargados[id]) {
    const m = cargados[id] = { exports: {} };
    MODULOS[id].call(m.exports, m, m.exports, (r) => usar(ENLACES[id][r]), '/' + id.slice(0, id.lastIndexOf('/')), proceso, Bufer, id.startsWith('src/servidor/') ? reloj : setTimeout);
  }
  return cargados[id].exports;
}`;

function motor() {
  const modulos = new Map(), enlaces = {};
  const resolver = (desde, pedido) => {
    if (DE_NODE.test(pedido)) return pedido;
    if (!pedido.startsWith('.')) throw new Error(`${desde} usa "${pedido}", que no existe en el iPhone.`);
    const base = path.join(RAIZ, path.dirname(desde), pedido);
    const f = [base, `${base}.js`, `${base}.json`, path.join(base, 'index.js')].find((x) => fs.existsSync(x) && fs.statSync(x).isFile());
    if (!f) throw new Error(`${desde} pide ${pedido} y no aparece.`);
    const id = posix(path.relative(RAIZ, f));
    return CAMBIOS[id] || id;
  };
  const visitar = (id) => {
    if (modulos.has(id) || DE_NODE.test(id)) return;
    if (!/^(src|iphone|public)\//.test(id)) throw new Error(`${id} no debería ir en la app.`); // nunca data/ ni .env
    const texto = lee(id);
    modulos.set(id, id.endsWith('.json') ? `module.exports = ${texto}` : texto);
    enlaces[id] = {};
    if (id.endsWith('.json')) return;
    for (const [, r] of texto.matchAll(/\brequire\('([^'\n]+)'\)/g)) {
      // El contenido enseña código con require('express'): solo cuentan los nuestros y los de Node.
      if (!r.startsWith('.') && !DE_NODE.test(r)) continue;
      let real;
      try { real = resolver(id, r); } catch (e) { if (id.startsWith('src/contenido/')) continue; throw e; }
      enlaces[id][r] = real;
      visitar(real);
    }
  };
  visitar('iphone/motor.js');
  const textos = {};
  for (const f of fs.readdirSync(path.join(RAIZ, 'src/contenido'), { recursive: true })) {
    if (/\.md$|trazas\.json$/.test(f)) textos[`/src/contenido/${posix(f)}`] = lee(path.join('src/contenido', f));
  }
  // recorrido.js lee su carpeta y pide cada archivo por una ruta calculada: esos `require` no se ven en el texto.
  const LECTOR = 'src/contenido/retos/recorrido.js', CARPETA = 'src/contenido/retos/recorridos';
  for (const f of fs.readdirSync(path.join(RAIZ, CARPETA)).filter((x) => x.endsWith('.js'))) {
    const id = `${CARPETA}/${f}`;
    visitar(id);
    enlaces[LECTOR][`/${id}`] = id;
    textos[`/${id}`] = ''; // solo para que salga al leer la carpeta: el código ya va en MODULOS
  }
  const cuerpo = [...modulos].map(([id, t]) => `${JSON.stringify(id)}: function (module, exports, require, __dirname, process, Buffer, setTimeout) {\n${t}\n}`).join(',\n');
  return `(() => {\nconst TEXTOS = ${JSON.stringify(textos)};\nconst ENLACES = ${JSON.stringify(enlaces)};\n${ENTORNO}\nconst MODULOS = {\n${cuerpo}\n};\nusar('iphone/motor.js');\n})();\n`;
}

const CSP = ["default-src 'self'", "script-src 'self' 'wasm-unsafe-eval'", "worker-src 'self'", "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  'font-src https://fonts.gstatic.com', "img-src 'self' data:", "connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com",
  "object-src 'none'", "base-uri 'none'", "form-action 'self'", "frame-ancestors 'none'"].join('; ');
const CABECERAS = {
  'Content-Security-Policy': CSP, 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex, nofollow', // que no salga en los buscadores
  'Strict-Transport-Security': 'max-age=31536000', // siempre por HTTPS
  // Ninguna otra web puede abrirla con control sobre ella, ni usar sus archivos.
  'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Resource-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(), geolocation=(), payment=(), usb=(), microphone=(self)', // el micrófono es para «Decirlo»
};
// La página aislada del editor cambia dos: su propia CSP y que Forja pueda enseñarla dentro.
const CABECERAS_CAJA = { 'Content-Security-Policy': CSP_CAJA, 'X-Frame-Options': 'SAMEORIGIN' };

async function construir() {
  const py = await pyodide();
  fs.rmSync(DESTINO, { recursive: true, force: true });
  fs.cpSync(path.join(RAIZ, 'public'), DESTINO, { recursive: true });
  const escribe = (f, t) => { fs.mkdirSync(path.dirname(path.join(DESTINO, f)), { recursive: true }); fs.writeFileSync(path.join(DESTINO, f), t); };
  escribe('motor.js', motor());
  escribe('pagina.js', lee('iphone/pagina.js'));
  const html = lee('public/index.html');
  const nuevo = html.replace('<script src="/vendor/highlight.min.js"></script>', '<script src="/motor.js"></script>\n$&').replace('<script src="/app.js"></script>', '<script src="/pagina.js"></script>\n$&');
  if (!nuevo.includes('/motor.js') || !nuevo.includes('/pagina.js')) throw new Error('public/index.html cambió: no encuentro dónde poner el motor.');
  escribe('index.html', nuevo);
  escribe('_headers', `/*\n${Object.entries(CABECERAS).map(([k, v]) => `  ${k}: ${v}`).join('\n')}\n  ! Access-Control-Allow-Origin\n`
    + `${CAJA}\n${Object.entries(CABECERAS_CAJA).map(([k, v]) => `  ! ${k}\n  ${k}: ${v}`).join('\n')}\n  Content-Type: text/html; charset=utf-8\n`);
  for (const f of DE_PYODIDE) { fs.mkdirSync(path.join(DESTINO, 'python'), { recursive: true }); fs.copyFileSync(path.join(py, f), path.join(DESTINO, 'python', f)); }
  escribe('python/worker.js', lee('iphone/python.worker.js'));

  const todos = fs.readdirSync(DESTINO, { recursive: true }).map(posix).filter((f) => fs.statSync(path.join(DESTINO, f)).isFile()).sort();
  // worker.js es nuestro: va con la app, no con Pyodide, para que una corrección suya llegue con la siguiente versión.
  const dePython = todos.filter((f) => f.startsWith('python/') && f !== 'python/worker.js');
  const deApp = todos.filter((f) => !dePython.includes(f) && !['_headers', '404.html', 'sw.js'].includes(f));
  const huella = crypto.createHash('sha256');
  for (const f of deApp) huella.update(f).update(fs.readFileSync(path.join(DESTINO, f)));
  huella.update(lee('iphone/sw.js')).update(lee('public/404.html'));
  const version = huella.digest('hex').slice(0, 12);
  const url = (f) => (f === 'index.html' ? '/' : `/${f}`); // Cloudflare redirige /index.html a /
  escribe('sw.js', lee('iphone/sw.js').replace('__VERSION__', version).replace('__PYTHON__', `forja-python-${PYODIDE.version}`)
    .replace('__NO_EXISTE__', () => JSON.stringify(lee('public/404.html'))).replace('__CABECERAS__', () => JSON.stringify(CABECERAS))
    .replace('__ARCHIVOS__', JSON.stringify(deApp.map(url))).replace('__ARCHIVOS_PYTHON__', JSON.stringify(dePython.map(url))));
  const megas = [...todos, 'sw.js'].map((f) => fs.statSync(path.join(DESTINO, f)).size / 1048576);
  if (Math.max(...megas) > 25) throw new Error('Cloudflare Pages no admite archivos de más de 25 MB.');
  return { version, archivos: todos.length, megas: megas.reduce((a, b) => a + b, 0) };
}

// Sirve la carpeta como lo haría Cloudflare Pages: mismas cabeceras, "/index.html" redirigido y 404 de verdad.
function servir(puerto) {
  const TIPO = { '.htm': 'text/html; charset=utf-8', '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json', '.zip': 'application/zip' };
  return new Promise((listo) => {
    const s = require('node:http').createServer((req, res) => {
      let ruta;
      try { ruta = path.posix.normalize(decodeURIComponent(new URL(`http://x${req.url}`).pathname)); } catch { ruta = '/_'; } // mal escrita: 404
      if (ruta === '/index.html') return res.writeHead(308, { location: '/' }).end();
      const f = path.join(DESTINO, ruta === '/' ? 'index.html' : ruta);
      const hay = f.startsWith(DESTINO + path.sep) && !ruta.startsWith('/_') && fs.existsSync(f) && fs.statSync(f).isFile();
      const real = hay ? f : path.join(DESTINO, '404.html');
      res.writeHead(hay ? 200 : 404, { 'content-type': TIPO[path.extname(real)] || 'application/octet-stream', 'cache-control': 'public, max-age=0, must-revalidate', ...CABECERAS, ...(ruta === CAJA ? CABECERAS_CAJA : {}) });
      res.end(fs.readFileSync(real));
    }).listen(puerto, '127.0.0.1', () => listo(s));
  });
}

module.exports = { construir, servir, motor, DESTINO, CABECERAS };

if (require.main === module) {
  // Se publica lo que hay en la carpeta, no lo del último commit: mejor avisar.
  const sinGuardar = execFileSync('git', ['status', '--porcelain', '--', 'src', 'public', 'iphone', 'scripts/construir-iphone.js'], { cwd: RAIZ, encoding: 'utf8' }).trim();
  if (sinGuardar) console.warn(`Aviso: hay cambios sin commit que también van en la app:\n${sinGuardar}`);
  construir().then(async (r) => {
    console.log(`✓ App del iPhone en ${DESTINO}\n  Versión ${r.version}, ${r.archivos} archivos, ${r.megas.toFixed(1)} MB`);
    if (process.argv.includes('--probar')) { await servir(4600); console.log('  Pruébala en http://localhost:4600 (Ctrl+C para cerrarla)'); }
  }).catch((e) => { console.error(`✗ ${e.message}`); process.exitCode = 1; });
}
