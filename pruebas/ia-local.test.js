// Entrevista dura e inglés hablado: se prueba el servidor de verdad contra un Ollama de mentira.
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { elegirModelo } = require('../src/servidor/modelo_local');
const dura = require('../src/servidor/entrevista_dura');
const hablado = require('../src/servidor/ingles_hablado');
const { siguientePaso, reloj } = require('../public/entrevista-dura');
const { junta, vozLocal } = require('../public/charla-voz');
const { sinRepetir } = require('../public/ingles-hablado');

const RAIZ = path.join(__dirname, '..');
const puerto = 4750 + (process.pid % 200);

test('elige un modelo instalado que sepa conversar', () => {
  const m = (name, ...capabilities) => ({ name, capabilities });
  assert.equal(elegirModelo([m('otro:7b', 'completion'), m('qwen3.5:9b', 'completion')], ''), 'qwen3.5:9b');
  assert.equal(elegirModelo([m('nomic:latest', 'embedding'), m('otro:7b', 'completion')], ''), 'otro:7b');
  assert.equal(elegirModelo([m('mio:latest', 'completion'), m('qwen3.5:9b', 'completion')], 'mio'), 'mio:latest');
  assert.equal(elegirModelo([m('qwen3.5:9b', 'completion')], 'no-esta'), null);
});

test('la entrevista dura prepara preguntas distintas y rechaza datos raros', () => {
  const p = dura.preparar({ tema: '', nivel: 1, cantidad: 8 });
  assert.equal(p.length, 8);
  assert.equal(new Set(p.map((x) => x.caso)).size, 8);
  assert.ok(p.every((x) => x.pregunta && x.contexto && x.idioma === 'es'));
  assert.ok(dura.preparar({ tema: 'ingles', nivel: 1, cantidad: 3 }).every((x) => x.idioma === 'en'));
  for (const malo of [{ tema: 'constructor' }, { nivel: 9 }, { nivel: '1' }, { cantidad: 100 }]) assert.equal(dura.preparar({ tema: '', nivel: 1, cantidad: 3, ...malo }), null);
  const d = (...t) => ({ caso: 'api-lenta', turno: 'sintoma', dialogo: t.map((texto, i) => ({ de: i % 2 ? 'jefe' : 'yo', texto })) });
  assert.ok(dura.leerRonda(d('a', 'b', 'c')));
  for (const malo of [d(), d('a', 'b'), d('a', 'b', 'c', 'd', 'e', 'f', 'g'), d('x'.repeat(1501)), { ...d('a'), caso: 'nada' }, null]) assert.equal(dura.leerRonda(malo), null);
});

test('una cita solo vale si el candidato la dijo', () => {
  const dicho = 'Yo reiniciaría el servidor, y le pondría más memoria.';
  assert.ok(dura.esCita('reiniciaria el servidor y le pondria', dicho));
  assert.ok(!dura.esCita('miraría las métricas antes de tocar', dicho));
  assert.ok(!dura.esCita('el servidor', dicho));
});

test('la llamada ataca dos veces cada pregunta y termina en el veredicto', () => {
  const con = (n) => ({ dialogo: Array.from({ length: n }, () => ({ de: 'jefe' })) });
  const paso = (i, n) => siguientePaso({ rondas: [con(n), con(n)], i, replicas: 2, preguntas: 2 });
  assert.deepEqual([paso(0, 0), paso(0, 1), paso(0, 2), paso(1, 2)], ['apretar', 'apretar', 'pregunta', 'veredicto']);
  assert.equal(reloj(75), '1:15');
  assert.equal(junta(10, ' hola ', '', 'que tal todo'), 'hola que t');
});

test('prefiere transcribir la voz dentro del ordenador', async () => {
  const R = (estados) => ({ available: async ({ langs, processLocally }) => { assert.equal(processLocally, true); return estados[langs[0]] || 'unavailable'; } });
  assert.deepEqual(await vozLocal('es', R({ 'es-CO': 'downloadable', 'es-ES': 'available' })), { estado: 'si', lang: 'es-ES' });
  assert.deepEqual(await vozLocal('es', R({ 'es-CO': 'downloadable' })), { estado: 'bajar', lang: 'es-CO' });
  assert.deepEqual(await vozLocal('en', R({})), { estado: 'no' });
  assert.deepEqual(await vozLocal('en', {}), { estado: 'no' });
});

test('solo se corrige lo que se dijo y de verdad cambia', () => {
  const c = (dijiste, mejor, porque = 'x') => ({ dijiste, mejor, porque });
  const buenas = hablado.correccionesBuenas([c('I am agree', 'I agree'), c('I am agree', 'I do agree'), c('nunca lo dije', 'x'), c('very useful', 'Very useful!'), null], 'and I am agree it is very useful');
  assert.deepEqual(buenas, [{ dijiste: 'I am agree', mejor: 'I agree', porque: 'x' }]);
  assert.equal(sinRepetir([c('a', 'b'), c('A', 'b')]).length, 1);
});

test('cada tema de inglés tiene su apertura, y la charla larga empieza siempre en Sam', () => {
  for (const t of hablado.TEMAS_VISTA) assert.ok(t.nombre && /[?.]$/.test(t.facil) && /[?.]$/.test(t.normal), t.id);
  for (const n of [1, 16, 17, 18, 39]) {
    const charla = Array.from({ length: n }, (_, i) => ({ de: i % 2 ? 'yo' : 'sam', texto: String(i) }));
    const r = hablado.recientes(charla);
    assert.equal(r[0].de, 'sam');
    assert.equal(r.at(-1).texto, String(n - 1));
    assert.ok(r.length <= 16);
  }
});

test('el servidor habla con el modelo local y no le cree las notas', async () => {
  const pedidos = [];
  let respuesta = () => 'Eso no basta. ¿Qué dato lo demuestra?', encendido = true;
  const ollama = http.createServer((req, res) => {
    let b = '';
    req.on('data', (d) => { b += d; }).on('end', () => {
      if (!encendido) { res.writeHead(500).end(); return; }
      if (req.url === '/api/tags') { res.end(JSON.stringify({ models: [{ name: 'qwen3.5:9b', capabilities: ['completion'] }] })); return; }
      if (req.url === '/api/generate') { res.end('{}'); return; }
      const p = JSON.parse(b);
      pedidos.push(p);
      res.end(JSON.stringify({ message: { content: respuesta(p) } }));
    });
  });
  await new Promise((r) => ollama.listen(0, '127.0.0.1', r));
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'forja-ia-'));
  const hijo = spawn(process.execPath, [path.join(RAIZ, 'src', 'servidor', 'server.js')], { env: { ...process.env, PORT: String(puerto), FORJA_DATA: data, HOST: '', ANTHROPIC_API_KEY: ' ', FORJA_MODELO_LOCAL: '', FORJA_OLLAMA: `http://127.0.0.1:${ollama.address().port}` }, stdio: 'ignore' });
  const base = `http://127.0.0.1:${puerto}`;
  let cookie = '';
  const post = (ruta, cuerpo) => fetch(base + ruta, { method: 'POST', headers: { 'content-type': 'application/json', origin: base, cookie }, body: JSON.stringify(cuerpo) });
  const get = (ruta) => fetch(base + ruta, { headers: { cookie } });
  try {
    for (let i = 0; ; i++) {
      try { if ((await fetch(`${base}/api/ping`)).ok) break; } catch { /* aún arrancando */ }
      if (i > 100) throw new Error('El servidor no arrancó');
      await new Promise((r) => setTimeout(r, 100));
    }
    assert.equal((await get('/api/entrevista-dura')).status, 401);
    assert.equal((await post('/api/ingles-hablado/traducir', { texto: 'hi' })).status, 401);
    cookie = (await post('/api/auth/registro', { usuario: 'ana', clave: 'clave-de-prueba' })).headers.get('set-cookie').split(';')[0];

    const estado = await (await get('/api/entrevista-dura')).json();
    assert.equal(estado.disponible, true);
    const prep = await (await post('/api/entrevista-dura/preparar', { tema: 'rendimiento', nivel: 1, cantidad: 3 })).json();
    assert.equal(prep.preguntas.length, 3);
    assert.equal((await post('/api/entrevista-dura/preparar', { tema: 'nada', nivel: 1, cantidad: 3 })).status, 400);

    const ronda = { caso: 'api-lenta', turno: 'sintoma', dialogo: [{ de: 'yo', texto: 'Yo reiniciaría el servidor y le pondría más memoria y ya' }] };
    const ataque = await post('/api/entrevista-dura/apretar', { nivel: 1, ronda });
    assert.deepEqual(await ataque.json(), { texto: 'Eso no basta. ¿Qué dato lo demuestra?' });
    assert.match(pedidos.at(-1).messages[0].content, /ERRORES QUE COMETIÓ/);
    assert.equal(pedidos.at(-1).think, false);
    assert.equal((await post('/api/entrevista-dura/apretar', { nivel: 1, ronda: { ...ronda, dialogo: [] } })).status, 400);

    // El modelo regala todas las ideas con citas inventadas: la nota no sube.
    respuesta = (p) => (p.messages[0].content.startsWith('Lees lo que dijo')
      ? JSON.stringify({ dicho: ['medir', 'cambio', 'capas', 'alcance'].map((id) => ({ id, cita: 'primero miraría las métricas del servidor', expresa: true })) })
      : JSON.stringify({ veredicto: 'No me convences.', cita: 'una frase que nadie dijo nunca', motivo: 'x', tarea: 'Practica.' }));
    const v = await (await post('/api/entrevista-dura/veredicto', { nivel: 1, rondas: [ronda] })).json();
    assert.ok(v.puntaje < 55, String(v.puntaje));
    assert.equal(v.decision, 'No pasas');
    assert.equal(v.peor, null);
    assert.equal(v.veredicto, 'No me convences.');
    assert.ok(v.rondas[0].falta.length && v.rondas[0].modelo);

    // Si el modelo devuelve basura, queda la nota de Forja.
    respuesta = () => 'no soy un json';
    const basura = await post('/api/entrevista-dura/veredicto', { nivel: 1, rondas: [ronda] });
    assert.equal(basura.status, 200);
    assert.equal((await basura.json()).veredicto, '');

    respuesta = () => 'Nice! What does it do?';
    const charla = [{ de: 'sam', texto: 'Hi!' }, { de: 'yo', texto: 'I am agree with you' }];
    assert.deepEqual(await (await post('/api/ingles-hablado/contestar', { tema: 'libre', nivel: 'B1', charla })).json(), { texto: 'Nice! What does it do?' });
    assert.equal((await post('/api/ingles-hablado/contestar', { tema: 'libre', nivel: 'Z9', charla })).status, 400);
    assert.equal((await post('/api/ingles-hablado/contestar', { tema: 'libre', nivel: 'B1', charla: charla.slice(0, 1) })).status, 400);
    respuesta = () => JSON.stringify({ errores: [{ dijiste: 'I am agree', mejor: 'I agree', porque: 'Ya es verbo.', tipo: 'gramatica' }, { dijiste: 'with you', mejor: 'with that', porque: 'Suena mejor.', tipo: 'estilo' }] });
    assert.deepEqual(await (await post('/api/ingles-hablado/corregir', { texto: 'I am agree with you' })).json(), { correcciones: [{ dijiste: 'I am agree', mejor: 'I agree', porque: 'Ya es verbo.' }] });
    assert.deepEqual(await (await post('/api/ingles-hablado/corregir', { texto: 'hola no entiendo puedes hablar español' })).json(), { correcciones: [], enEspanol: true });
    // Traducir, ayuda y resumen: contestan con lo suyo y rechazan datos que no valen.
    respuesta = () => JSON.stringify({ traduccion: 'Hola', frases: ['I like it', 'It is fun'], resumen: 'Bien', palabras: [] });
    for (const [paso, bueno, malo] of [['traducir', { texto: 'Hi!' }, { texto: 7 }], ['ayuda', { tema: 'libre', nivel: 'B1', charla: charla.slice(0, 1) }, { tema: 'libre', nivel: 'B1', charla }], ['resumen', { tema: 'libre', nivel: 'B1', charla }, { tema: 'libre', nivel: 'Z9', charla }]]) {
      assert.equal((await post(`/api/ingles-hablado/${paso}`, bueno)).status, 200, paso);
      assert.equal((await post(`/api/ingles-hablado/${paso}`, malo)).status, 400, paso);
    }
    assert.notEqual((await post('/api/ingles-hablado/constructor', {})).status, 200);

    encendido = false;
    const apagado = await (await get('/api/ingles-hablado')).json();
    assert.equal(apagado.disponible, false);
    assert.match(apagado.motivo, /Ollama no está encendido/);
    assert.equal((await post('/api/entrevista-dura/apretar', { nivel: 1, ronda })).status, 503);
  } finally {
    hijo.kill();
    await new Promise((r) => hijo.on('exit', r));
    ollama.close();
    fs.rmSync(data, { recursive: true, force: true, maxRetries: 3 });
  }
});

test('sin tiempo para leer, el veredicto lo decide solo Forja', async () => {
  const antes = global.fetch;
  const pedidos = [];
  global.fetch = async (_, o) => { pedidos.push(JSON.parse(o.body).messages[0].content); return { ok: true, json: async () => ({ message: { content: '{}' } }) }; };
  try {
    const r = dura.leerRonda({ caso: 'api-lenta', turno: 'sintoma', dialogo: [{ de: 'yo', texto: 'Yo reiniciaría el servidor y le pondría más memoria y ya' }] });
    const v = await dura.veredicto('m', [r, r], 1, 0);
    assert.equal(v.rondas.length, 2);
    assert.equal(pedidos.filter((p) => p.startsWith('Lees lo que dijo')).length, 0);
  } finally { global.fetch = antes; }
});
