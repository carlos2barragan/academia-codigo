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

// Solo en el audio: conservar el código original para los subtítulos y el reintento local.
const LECTURA_TECNICA = {
  'C#': 'ce sharp', 'C++': 'ce más más', SQL: 'ese cu ele', AWS: 'a doble u ese',
  HTML: 'hache te eme ele', CSS: 'ce ese ese', HTTP: 'hache te te pe',
  HTTPS: 'hache te te pe ese', URL: 'u erre ele', CPU: 'ce pe u', JS: 'jota ese',
  '>=': 'mayor o igual que', '<=': 'menor o igual que', '!=': 'distinto de',
  '==': 'igual a', '===': 'estrictamente igual a', '!==': 'estrictamente distinto de',
};

function lecturaTecnica(texto) {
  return texto
    .replace(/(?<![\p{L}\p{N}_])(?:C#|C\+\+|[A-Z]{2,5})(?![\p{L}\p{N}_])/gu,
      (sigla) => LECTURA_TECNICA[sigla] ?? sigla)
    .replace(/(?<![!<>=])[ \t]*(===|!==|>=|<=|!=|==)(?![=>])[ \t]*/g,
      (_, signo) => ' ' + LECTURA_TECNICA[signo] + ' ');
}

// `alTerminar` se llama cuando la frase acaba de sonar (o no se pudo decir); no cuando se corta con otra.
let ultima = null;
function decir(texto, idioma = 'en', rate = 0.9, soloLocales = false, alTerminar = () => {}) {
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(idioma === 'es' ? lecturaTecnica(texto) : texto);
  const voz = elegirVoz(speechSynthesis.getVoices(), idioma, soloLocales);
  if (voz) u.voice = voz;
  u.lang = voz?.lang || (idioma === 'es' ? 'es-ES' : 'en-US');
  u.rate = rate;
  // Sin internet la voz natural falla: se repite con una de las instaladas.
  u.onerror = (e) => {
    if (u !== ultima || ['canceled', 'interrupted'].includes(e.error)) return;
    if (!soloLocales && e.error !== 'not-allowed') decir(texto, idioma, rate, true, alTerminar);
    else alTerminar();
  };
  u.onend = () => { if (u === ultima) alTerminar(); };
  ultima = u; // guardarla también evita que Chrome la descarte antes de avisar que terminó
  speechSynthesis.speak(u);
}

// ── Palabras en inglés dentro de un texto en español ─────
// La voz en español las leería "a la española": van con la voz en inglés. La lista sale de las frases en inglés de
// los videos; una palabra nueva que no esté aquí la lee la voz en español.
const EN_INGLES = new Set([
  '\'cause \'em \'express\' able about above accent accept actually adapts add added address adds advance advice affect ',
  'afraid after afternoon again ages ago agree agreed ahead airport alarm album all allowed almost along already also ',
  'although always am an ana and another answer any anyone anything api apologize apologized apple application appreciate ',
  'apps architect are aren\'t arguing arm arrive arrived arrives asia ask asked assist at ate attach attached attend ',
  'attended attention aunt available avoid baby back bag bags bakeries bakery baking ball bank barked basketball bath ',
  'bathroom be bea beach bead beans because becomes bed been before began begin beginning begun behind believe best ',
  'better big bigger biggest bike bilbao bill bit bite blocked blue boat book booking bookshop bookstore bored boring ',
  'born borrow boss both bought box boxes boy branch bread break breakfast breaking breaks bright broke broken brother ',
  'brothers brought brown browser browsers bug build built bullet buses business busy but button buttons buy by bye ',
  'c\'mere cable cache cake cakes calendar call called calm came can can\'t cannot cans car card cards care career ',
  'careful carry cars cart case cash cat catch cats cause ceiling centre certain chair chairs challenge chance change ',
  'changed changes charge cheap check checked checking checks chess children chile choose chore chosen cinema city class ',
  'classmate classmates clean cleaned cleaning clear client clock close closed closes closest closing cloud club coat ',
  'code coffee cold colleague college colors comes comfortable comma command committee company compared complained ',
  'completely complicated computer concern concert config confirm congratulations constipated contact contract cook ',
  'cooked cooking copy correct cost costs could coulda count course court cousin cousins coworker crashed crashes ',
  'creative crying cuppa currently cusco dad dana dance dark data database date day days dead deadline dear deceive ',
  'decided decides decision default delay delete demo dentist depends deploy deprecated design designer desk desktop ',
  'detail details dictionary did didn\'t different dinner disagree disagreed dishes disk do docker docs doctor document ',
  'documentation does doesn\'t dog dogs doing don\'t done door doubts dough down download drawing dreams drink drive ',
  'driver drives driving drought duplicate earlier early easy eat eaten eating eats ed edge eggs eight else emails ',
  'embarrassed empty ends english enjoy enjoyed enough enter entrance euros eva evening event ever every everyone example ',
  'excel excited excuse exhausted exist expectations expected expensive experience expired explain extra extremely eyes ',
  'fails fair fall family fancy far farm fast faster father feat feedback fell field file files fill filled film filter ',
  'find fine finish finished first fish fit five fix fixed fixes fixing flat flies floor flowers flown fly flying folder ',
  'follow following foot footer for forget form formed fortune forty forward found framework free freeze freezes french ',
  'friday fridays fridge friend from fruit fuel full fun future garden gave geography german get gets getting gift gimme ',
  'girl github give glass glasses go goes going gone gonna good got gotcha gotta grandma graphic grateful great grew ',
  'group grow grown guide guy gym had hafta haircut half hand handle happen happens happy hard hardest hate hates have ',
  'haven\'t he\'s head headache headphones hear heard hearing heavy height hello help helped helps her here hesitate hi ',
  'him hint his history holiday holidays home homework horse hospital hot hotel hour hours house how however hugo hungry ',
  'hurts i i\'d i\'ll i\'m i\'ve ice if image images improve in incidentally increase infinitely information ing inside ',
  'install instead interested interesting interrupt interview into introduce invite inviting invoice invoices ironing is ',
  'isn\'t isolate issue issues it it\'s italian ivan jacket japan japanese job joe join joke journey js juice july june ',
  'just keep key keys kind kitchen kite kneading knee knew knife know known knows lamp landing laptop last late later ',
  'laughed law lead learn learned learning leave left leg lemonade lent leo let let\'s letter level library lift light ',
  'lights like likes lima line list listen listening listens little live lived lives living loadapp loads local locally ',
  'locked log logic login logs long look looked looking looks loop lopez lose lost lot lots lotta loud louder love loved ',
  'low lucia lucy luis lunch machine mad made madrid main maintain maintained make man manage manager managing many map ',
  'marathons marco mark marketing married marta match max maximum may maybe mean meanwhile measure meat mechero medicine ',
  'meet meeting memory menu merge merged message messages met mia mic might migration milk mind mine minimum minutes ',
  'missed missing mistake mistakes mobile module moment monday mondays money month monthly months moon more morning ',
  'mother move moved movie mr ms much mum museum music must musta mute my myself name near nearest need needs neighbours ',
  'nervous network never new news next nice night nine nit nobody node noise noisy noon normally not note notes nothing ',
  'now nowadays npm number nurse odd of off offer office offline often old omar once one open opened opens opinion ',
  'opposite option optional options or orange order orders organized other ought our out output outside over overall page ',
  'pages paid painfully painted painting paints panel paper parents park part party pass passed passport password past ',
  'patch path patience paul pay payments pays pdf peace pear pedro pen pencil people percent performance perhaps peru ',
  'phone phoned photo photobox photos phrasal pia pick picnic piece pilot pip pizza planned plants plate play playing ',
  'plays please pleased pleasure point police pool port position possible postpone pr practise preferred pregnant present ',
  'pressure pretty prevent previous price printer printing prioritize problem problems product profile proud public ',
  'publish purse push pushed put python quality quarter query question questions queue quick quickly quiet quito race ',
  'radio rain rained raining raise ran rang range rather read reading readme reads ready realize realized really receive ',
  'recharge red reduced refactor refrigerator refund regards registration release remove removed removes rename repair ',
  'repaired repeat repeated reply report reproduce request requests required requirements reschedule response responsible ',
  'rest restart restarted restaurant restaurants restroom result results returns review rewrite rice ridden ride right ',
  'ring ringing road role roll rolled rome room rough run running runs sad said salary salt sam sample saturday saturdays ',
  'save saved saw say says schedule school screen screenshot script scroll search second seconds secret security see ',
  'seeing seen sell sells send sending senior sensitive sent series server set settings several share she she\'s shoe ',
  'shoes shop shopapi shopping short should show shower shows shut siblings sign signing signup silent similarity ',
  'simplify since sings sister sisters sit site situation six size skipped sky sleep sleeping sleepy slice slides slow ',
  'slower slowly small smaller smoke snow snowed snowing so socks sofia sold solve solved solving some someone something ',
  'song soon sorry sorta sound sounds space speak speaking speaks speech speed spell spill spilled split spoke spoken ',
  'spring sql src stand start started starts startup station stay stayed stays steal step steps still stole stolen stop ',
  'stopped store story straight street strength strengths strong struggle stuck student students studied studies study ',
  'studying subject such suits sum summer sunday sundays sunny supplier support sure surname swim swimming swims switch ',
  'sync system systems table take takes talking tall taller task tasks taught taxi tea teacher team teammate teamwork ',
  'tear teas teeth tell ten tennis tenth test tested tester testing tests text th than thank thanks that that\'s the them ',
  'theme then there these they things think thirsty thirty this though thought thoughts three throw thrown thursday ',
  'ticket tiger time tired tissues title to today toilet told tom tomorrow tonight too took tool toothache town trade ',
  'traffic train trained trainee training trains travel tray tried trip trousers true truly truth try trying tryna ',
  'tuesday turn turned turning turns tv twenty twice two type typical typo umbrella unavailable uncle under understand ',
  'undone unit university unless until up update updated urgent us used useful user uses usually variable vegetable ',
  'version very video visit visited visiting volunteer wait waited waiter waiting wake wakes walk walking walks wall ',
  'wallet wanna want wanted wants warning was wash washes watch watched water waved way we we\'re weak weakness wear ',
  'weather website wednesday week weekend weekends weeks welcome well went were what whatcha when where where\'s whether ',
  'which while white who who\'s whose why wide will win window windy winner wipe wishes with woke woman won won\'t word ',
  'work workaround worked working works world would woulda write writing written wrong wrote year years yes yesterday yet ',
  'you young your yours yourself zero zoe zones zoo ',
  'bring broken daughter declare exit forgot four hurry hurt mice most ours reservation spoon success taken teen those tip wearing ',
].join('').split(' ').filter(Boolean));
// Existen en los dos idiomas: solo cuentan como inglés si van pegadas a otra palabra en inglés.
const AMBIGUAS = new Set('a he me no has on as come use son pie idea error favor plan bus link chat internet audio app email online sensible'.split(' '));

// Parte un texto en trozos { idioma, texto } que, juntos, son el texto exacto.
function partes(texto) {
  const palabras = [...texto.matchAll(/[\p{L}\p{N}']+/gu)].map((m) => ({ ini: m.index, fin: m.index + m[0].length, w: m[0].toLowerCase() }));
  if (!palabras.length) return [{ idioma: 'es', texto }];
  const pegadas = (a, b) => /^[\s,'"«»]*$/.test(texto.slice(a.fin, b.ini));
  for (const p of palabras) p.en = EN_INGLES.has(p.w);
  // De derecha a izquierda: "a new job" necesita saber antes que "new" es inglés.
  for (let i = palabras.length - 1; i >= 0; i--) {
    const p = palabras[i], antes = palabras[i - 1], despues = palabras[i + 1];
    if (!AMBIGUAS.has(p.w)) continue;
    const trasIngles = Boolean(antes) && pegadas(antes, p) && EN_INGLES.has(antes.w);
    const sigueIngles = Boolean(despues) && pegadas(p, despues) && despues.en;
    const cierra = !despues || !pegadas(p, despues);
    // "a" es además la preposición más usada del español: delante de una palabra en inglés solo cuenta al empezar.
    const empieza = !antes || !pegadas(antes, p);
    p.en = (sigueIngles && (p.w !== 'a' || trasIngles || empieza)) || (trasIngles && cierra);
  }
  const trozos = [];
  palabras.forEach((p, i) => {
    const idioma = p.en ? 'en' : 'es';
    if (trozos.at(-1)?.idioma !== idioma) trozos.push({ idioma, desde: i ? p.ini : 0 });
  });
  return trozos.map((t, i) => ({ idioma: t.idioma, texto: texto.slice(t.desde, trozos[i + 1]?.desde) }));
}

// Dice un texto en español cambiando a la voz en inglés en las palabras inglesas.
function decirMezclado(texto, rate, alTerminar = () => {}) {
  const [primera, ...resto] = partes(texto);
  const seguir = (p, quedan) => decir(p.texto, p.idioma, rate, false,
    quedan.length ? () => seguir(quedan[0], quedan.slice(1)) : alTerminar);
  seguir(primera, resto);
}

// Calla la voz: tampoco sigue con los trozos que faltaban.
function silenciar() {
  ultima = null;
  speechSynthesis.cancel();
}

if (typeof window !== 'undefined') window.speechSynthesis?.getVoices(); // la lista carga aparte: se pide al empezar
if (typeof module !== 'undefined') module.exports = { elegirVoz, partes };
