// Única puerta al modelo que corre en este equipo (Ollama). Nada sale a internet. Lo usan la entrevista dura y
// la práctica de inglés hablado.
const { OLLAMA, MODELO_LOCAL } = require('./config');

const PREFERIDOS = ['qwen3.5:9b', 'qwen3.5:4b'];

async function pedir(ruta, cuerpo, ms) {
  const res = await fetch(OLLAMA + ruta, { ...(cuerpo ? { method: 'POST', body: JSON.stringify(cuerpo) } : {}), signal: AbortSignal.timeout(ms) });
  if (!res.ok) throw new Error(`Ollama respondió ${res.status}`);
  return res.json();
}

function elegirModelo(instalados, pedido = MODELO_LOCAL) {
  const nombres = instalados.filter((m) => !m.capabilities || m.capabilities.includes('completion')).map((m) => m.name);
  const busca = (n) => nombres.find((x) => x === n || x === `${n}:latest`);
  if (pedido) return busca(pedido) || null;
  return PREFERIDOS.map(busca).find(Boolean) || nombres[0] || null;
}

async function estado() {
  if (!OLLAMA) return { disponible: false, motivo: 'Para hablar con la IA local necesitas Forja en el ordenador.' };
  let modelos;
  try { modelos = (await pedir('/api/tags', null, 3000)).models || []; } catch {
    return { disponible: false, motivo: 'Ollama no está encendido. Ábrelo desde el menú Inicio de Windows y vuelve a probar. Si no lo tienes, descárgalo de ollama.com.' };
  }
  const modelo = elegirModelo(modelos);
  if (!modelo) return { disponible: false, motivo: MODELO_LOCAL ? `Ollama no tiene el modelo «${MODELO_LOCAL}» que pusiste en FORJA_MODELO_LOCAL.` : 'Ollama no tiene ningún modelo. En una terminal escribe: ollama pull qwen3.5:9b' };
  return { disponible: true, modelo };
}

// La primera vez el modelo tarda en cargar: por eso el límite es amplio.
async function conversar(modelo, messages, { formato, tokens = 220 } = {}) {
  const r = await pedir('/api/chat', { model: modelo, stream: false, think: false, keep_alive: '10m', messages, ...(formato ? { format: formato } : {}),
    options: { num_ctx: 8192, temperature: formato ? 0.1 : 0.7, num_predict: tokens } }, 90_000);
  const texto = String(r.message?.content || '').replace(/<think>[\s\S]*?<\/think>/g, '').trim();
  if (!texto) throw new Error('El modelo no contestó nada');
  return texto;
}

// Deja el modelo cargado mientras lees las instrucciones: la primera réplica ya sale rápida.
// Si ya se está cargando, no se pide otra vez.
const cargando = new Set();
async function calentar(modelo) {
  if (cargando.has(modelo)) return;
  cargando.add(modelo);
  await pedir('/api/generate', { model: modelo, keep_alive: '10m', options: { num_ctx: 8192 } }, 90_000).catch(() => {});
  cargando.delete(modelo);
}

// Para pedirle al modelo un JSON con estos campos, todos obligatorios.
const objeto = (propiedades) => ({ type: 'object', properties: propiedades, required: Object.keys(propiedades) });

module.exports = { elegirModelo, estado, calentar, conversar, objeto };
