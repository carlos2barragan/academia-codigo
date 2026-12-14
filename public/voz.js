// La voz que lee en voz alta. El navegador, si no se le dice nada, suele coger la más robótica:
// aquí se elige la más natural que haya. Edge trae las "Online (Natural)", que necesitan internet.
const VOCES_PREFERIDAS = {
  en: [/Ava Online \(Natural\)/, /Jenny Online \(Natural\)/, /Aria Online \(Natural\)/, /Emma Online \(Natural\)/,
    /\(Natural\).*United States/, /\(Natural\)/, /^Google US English/, /^Google UK English/, /Zira/],
  es: [/Salome Online \(Natural\)/, /Dalia Online \(Natural\)/, /\(Natural\).*(Colombia|Mexico|United States)/, /\(Natural\)/,
    /^Google español/, /Sabina/],
};

// La mejor voz de un idioma ('en' o 'es'); con `soloLocales`, solo las que funcionan sin internet.
function elegirVoz(voces, idioma, soloLocales = false) {
  const puesto = (v) => {
    const i = VOCES_PREFERIDAS[idioma].findIndex((re) => re.test(v.name));
    return i < 0 ? VOCES_PREFERIDAS[idioma].length : i;
  };
  return voces
    .filter((v) => v.lang.toLowerCase().startsWith(idioma) && (!soloLocales || v.localService))
    .sort((a, b) => puesto(a) - puesto(b))[0] || null;
}

function decir(texto, idioma = 'en', rate = 0.9, soloLocales = false) {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texto);
  const voz = elegirVoz(speechSynthesis.getVoices(), idioma, soloLocales);
  if (voz) u.voice = voz;
  u.lang = voz?.lang || (idioma === 'es' ? 'es-ES' : 'en-US');
  u.rate = rate;
  // Sin internet la voz natural falla: se repite con una de las instaladas.
  u.onerror = (e) => { if (!soloLocales && !['canceled', 'interrupted', 'not-allowed'].includes(e.error)) decir(texto, idioma, rate, true); };
  speechSynthesis.speak(u);
}

if (typeof window !== 'undefined') window.speechSynthesis?.getVoices(); // la lista carga aparte: se pide al empezar
if (typeof module !== 'undefined') module.exports = { elegirVoz };
