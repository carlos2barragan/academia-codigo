// Evalúa una respuesta libre de entrevista sin IA: busca las ideas del caso en el texto, tanto por su término
// técnico como explicadas con palabras corrientes. No entiende matices; por eso cada idea que falta se enseña
// con su explicación y el estudiante puede reclamarla ("lo dije con otras palabras").
const COMPETENCIAS = {
  logica: 'Razonamiento lógico', tecnico: 'Conocimiento técnico', problemas: 'Resolución de problemas',
  comunicacion: 'Comunicación profesional', criterio: 'Criterio de ingeniería', justificar: 'Justificación de decisiones',
};

const normalizar = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();

// Las señales se escriben sin tildes y en minúsculas. Empiezan en límite de palabra: "log" no aparece en "catalogo".
const memoria = new Map();
function patron(senales, condicional) {
  const clave = `${condicional} ${senales}`;
  if (!memoria.has(clave)) {
    // En una entrevista se contesta en condicional: «guardar la copia» también vale como «guardaría la copia».
    // En los errores no se amplía: «tampoco escalaría el servidor» descarta la mala idea, no la propone.
    const conCondicional = !condicional ? senales : senales.replace(/([a-z]{2}[aei]r) (?=\S)/g, '$1(?:ia|iamos)? ');
    memoria.set(clave, new RegExp(`(?<![a-z0-9])(?:${conCondicional})`, 'g'));
  }
  return memoria.get(clave);
}

// "No usaría caché" no cuenta como proponer caché; "no hay índice" sí habla del índice.
const RECHAZA = /\b(?:no|nunca|jamas|wouldn't|would not|don't|never) (?:lo |la |se |me )?(?:usaria|haria|pondria|revisaria|miraria|necesito|necesitamos|hace falta|usar|use|do|add|need|check)\b[^.,;]{0,25}$/;
const NIEGA = /\b(?:no|nunca|jamas|evit\w*|sin|not|never|avoid\w*|don't|won't|en vez de|en lugar de|instead of|rather than)\b[^.,;:]{0,45}$/;
function aparece(texto, senales, descarta) {
  if (!senales) return false;
  for (const m of texto.matchAll(patron(senales, descarta !== NIEGA))) if (!descarta.test(texto.slice(0, m.index))) return true;
  return false;
}

// Lo copiado del enunciado (seis palabras seguidas o más) no cuenta como idea del estudiante.
function sinCopia(texto, pregunta) {
  const fuente = ` ${normalizar(pregunta)} `;
  const p = texto.split(' ');
  const copiada = new Set();
  for (let i = 0; i + 6 <= p.length; i++) {
    if (fuente.includes(` ${p.slice(i, i + 6).join(' ')} `)) for (let j = i; j < i + 6; j++) copiada.add(j);
  }
  return p.map((w, i) => (copiada.has(i) ? '…' : w)).join(' ');
}

const NO_SE = /^(?:pues |la verdad |bueno |honestly,? )?(?:no (?:lo )?(?:se|conozco|recuerdo)|ni idea|no tengo ni? ?idea|paso|i (?:don't|do not) know|no idea|idk|not sure)\b/;
const CAUSA = /\b(?:porque|ya que|para que|para (?:evitar|que|no|poder|reducir|saber|comprobar)|debido a|por eso|asi que|de modo que|puesto que|because|so that|since|in order to|therefore|to avoid)\b/;
const ORDEN = /\b(?:primero|en primer lugar|despues|luego|a continuacion|por ultimo|finalmente|first|then|next|after that|finally)\b/;
const MATIZ = /\b(?:depende|aunque|a cambio|sin embargo|en cambio|desventaja|coste|riesgo|compensa|si no|trade-?offs?|however|although|depends|downside|risk|cost)\b/;
const PRUEBA = /\b(?:medir\w*|mido|mediria|metric\w*|comprob\w*|verific\w*|dato|datos|evidencia|registros?|logs?|prueba\w*|measur\w*|verify|check|evidence|\d+ ?(?:%|ms|segundos|seconds))/;
const ESPANOL = /\b(?:el|la|los|las|que|para|porque|con|una|del|revisaria|primero)\b/g;



function forma(texto, palabras, idioma, acierta) {
  const consejos = [];
  const hay = { causa: CAUSA.test(texto), orden: ORDEN.test(texto), matiz: MATIZ.test(texto), prueba: PRUEBA.test(texto) };
  let comunicacion = 35;
  if (palabras >= 25 && palabras <= 220) comunicacion += 30;
  else if (palabras >= 12 && palabras < 25) comunicacion += 15;
  if (palabras < 25) consejos.push('Desarrolla un poco más: di qué harías, por qué y qué resultado esperas.');
  if (palabras > 220) { comunicacion += 10; consejos.push('Resume: empieza por la conclusión y deja los detalles para cuando te los pidan.'); }
  if (hay.orden) comunicacion += 20; else consejos.push('Ordena los pasos con «primero», «después» y «por último»: se sigue mejor.');
  if (hay.causa) comunicacion += 15;
  let justificar = (hay.causa ? 55 : 10) + (hay.matiz ? 20 : 0) + (hay.prueba ? 25 : 0);
  if (!hay.causa) consejos.push('Añade el porqué de cada decisión, no solo la decisión.');
  if (hay.causa && !hay.matiz) consejos.push('Nombra también el coste o el riesgo de tu propuesta: demuestra criterio.');
  if (!acierta) justificar = Math.min(justificar, 35); // justificar bien algo que no viene al caso no basta
  if (idioma === 'en' && (texto.match(ESPANOL) || []).length > 2) {
    comunicacion = Math.min(comunicacion, 30);
    consejos.unshift('Contesta en inglés, aunque sea con frases cortas: es lo que se evalúa en esta entrevista.');
  }
  return { comunicacion: Math.min(100, comunicacion), justificar: Math.min(100, justificar), consejos: consejos.slice(0, 3) };
}

// Puntuación de 0 a 100 a partir de las ideas exigidas a ese nivel. Las de un nivel superior suman, pero no se exigen.
function puntuar(exigidas, bien, errores) {
  const base = exigidas.length ? exigidas.filter((i) => bien.includes(i.id)).length / exigidas.length : 0;
  const extra = bien.filter((id) => !exigidas.some((i) => i.id === id)).length;
  return Math.max(0, Math.min(100, Math.round(base * 100 + extra * 10 - errores.length * 15)));
}

const exigidasDe = (ideas, nivel) => {
  const lista = ideas.filter((i) => i.nivel <= nivel);
  return lista.length ? lista : ideas.slice(0, 1);
};

function medirIdeas(ideas, bien) {
  const dims = {};
  for (const i of ideas) (dims[i.comp] = dims[i.comp] || []).push(bien.includes(i.id) ? 100 : 0);
  return Object.fromEntries(Object.entries(dims).map(([k, v]) => [k, Math.round(v.reduce((a, b) => a + b, 0) / v.length)]));
}

// `opinion` (opcional) es la lectura de Claude: qué ideas ve cumplidas y cómo valora la forma.
function evaluar({ ideas, errores = [], idioma = 'es', pregunta = '' }, respuesta, nivel, opinion = null) {
  const texto = sinCopia(normalizar(respuesta), pregunta);
  const palabras = texto.split(' ').filter(Boolean).length;
  const exigidas = exigidasDe(ideas, nivel);
  const noSabe = NO_SE.test(texto) && palabras < 14;
  const bien = [], llanas = [];
  if (!noSabe) {
    for (const i of ideas) {
      const tecnica = aparece(texto, i.tecnico, RECHAZA);
      if (opinion ? opinion.cumplidas.includes(i.id) : tecnica || aparece(texto, i.llano, RECHAZA)) {
        bien.push(i.id);
        if (!tecnica) llanas.push(i.id); // la idea está, falta ponerle nombre
      }
    }
  }
  const mal = noSabe ? [] : errores.filter((e) => aparece(texto, e.senales, NIEGA)).map((e) => e.id);
  const falta = exigidas.filter((i) => !bien.includes(i.id)).map((i) => i.id);
  const f = noSabe ? { consejos: [] } : forma(texto, palabras, idioma, bien.length > 0);
  if (opinion?.comunicacion !== undefined) { f.comunicacion = opinion.comunicacion; f.justificar = opinion.justificar; }
  const vistas = ideas.filter((i) => exigidas.includes(i) || bien.includes(i.id));
  const dims = medirIdeas(vistas, bien);
  if (!noSabe) Object.assign(dims, { comunicacion: f.comunicacion, justificar: f.justificar });
  return { puntaje: puntuar(exigidas, bien, mal), bien, llanas, falta, errores: mal, dims, consejos: f.consejos, noSabe, palabras };
}

module.exports = { COMPETENCIAS, normalizar, evaluar, puntuar, exigidasDe, medirIdeas };
