// La guía "Cómo se hace" de cada reto: un plan paso a paso, un dibujo del concepto, un modelo de código, trucos y trampas típicas.
// Se arma con lo que el reto ya sabe de sí mismo (qué comprueba y cómo arreglarlo), así cada reto nuevo la trae sola.
// Un reto puede traer c.aprende = { idea, ejemplo: { titulo, codigo, pasos } } y afinarla con c.guia = { dibujo: { titulo, arte }, modelo: { titulo, codigo }, tips: [...] }.
const { langOf } = require('./catalogo');
const { dibujoYModelo } = require('./guia_dibujos');

// Trucos (atajos que ahorran tiempo) y trampas (errores típicos), por ruta o por lenguaje.
const POR_TEMA = {
  git: {
    trucos: [
      'Ejecuta git status antes y después de cada comando: te dice en qué estado está todo.',
      'git log --oneline --graph te enseña la historia en corto, con las ramas dibujadas.',
      'Cada comando tiene ayuda: git <comando> --help.',
    ],
    trampas: [
      'git add prepara los cambios y git commit los guarda: sin add, el commit no incluye lo que cambiaste.',
      'Antes de cambiar de rama, guarda tu trabajo (commit o git stash) para no mezclar cambios.',
      'No reescribas la historia (rebase, --force) de una rama que otras personas ya usan.',
    ],
  },
  python: {
    trucos: [
      'Pon un print() justo antes de la línea que falla para ver qué valor tiene cada variable.',
      'Resuelve primero a mano un caso pequeño en papel; luego traduce esos pasos a código.',
      'Usa nombres que digan qué guardan (total, nombres_validos), no x ni tmp.',
    ],
    trampas: [
      'La sangría es parte del código: lo que va dentro de un if, for o def lleva 4 espacios más.',
      'print() muestra un valor y return lo devuelve. Si el reto pide devolver, usa return.',
      'range(n) va de 0 a n-1: el último número no entra.',
    ],
  },
  java: {
    trucos: [
      'Escribe primero la firma del método (tipo de retorno, nombre y parámetros) y después el cuerpo.',
      'Usa System.out.println para ver valores intermedios mientras pruebas.',
      'Las colecciones llevan su tipo: List<String>, Map<String, Integer>.',
    ],
    trampas: [
      'Compara textos con .equals(), no con ==.',
      'Cada instrucción termina en punto y coma.',
      'La división entre dos int descarta los decimales: 7 / 2 da 3.',
    ],
  },
  javascript: {
    trucos: [
      'Abre la consola del navegador (F12) y prueba cada línea suelta antes de meterla en tu código.',
      'console.log(variable) es tu mejor amigo: mira qué valor tiene cada cosa en cada momento.',
      'Usa const por defecto y let solo si el valor tiene que cambiar.',
    ],
    trampas: [
      'Compara con === (no con ==): == convierte tipos y "5" == 5 da true.',
      'Una función async devuelve una promesa: para usar su resultado necesitas await.',
      'En React no cambies el estado a mano (lista.push): crea uno nuevo y pásalo a su setter.',
    ],
  },
  sql: {
    trucos: [
      'Piensa en este orden: FROM (de qué tabla), WHERE (qué filas), GROUP BY y al final SELECT (qué columnas).',
      'Prueba la consulta por partes: primero sin agrupar, mira las filas y después agrupa.',
      'Pon alias cortos a las tablas: FROM pedidos p JOIN clientes c ON ...',
    ],
    trampas: [
      'Con NULL no se usa =: se escribe IS NULL o IS NOT NULL.',
      'Toda columna del SELECT que no sea una agregación (COUNT, SUM...) debe ir en el GROUP BY.',
      'WHERE filtra filas antes de agrupar; HAVING filtra grupos después.',
    ],
  },
  terminal: {
    trucos: [
      'Empieza por pwd y ls: casi todos los errores son estar en otra carpeta.',
      'En una terminal de verdad, Tab completa los nombres y la flecha arriba repite la orden anterior.',
      'Antes de borrar con un comodín, míralo con ls: ls *.tmp y luego rm *.tmp.',
    ],
    trampas: [
      'rm no tiene papelera: lo borrado no vuelve.',
      '> vacía el archivo antes de escribir y >> añade al final. No los confundas.',
      'Linux distingue mayúsculas: Fotos y fotos son dos carpetas distintas.',
    ],
  },
  bash: {
    trucos: [
      'Prueba cada comando suelto antes de unirlos con | o &&.',
      'comando --help (o man comando) te muestra sus opciones.',
      'Con && el segundo comando solo se ejecuta si el primero salió bien.',
    ],
    trampas: [
      'Pon las variables entre comillas ("$archivo"): un espacio en el nombre lo rompe todo.',
      'Al asignar no hay espacios alrededor del =: nombre=valor.',
      'rm no tiene papelera: revisa la ruta antes de borrar.',
    ],
  },
  yaml: {
    trucos: [
      'Parte de un ejemplo oficial y cambia solo los valores.',
      'Cada nivel de anidación son 2 espacios: alinea los hijos justo debajo del padre.',
      'Una lista empieza con "- " y un mapa es "clave: valor".',
    ],
    trampas: [
      'Nunca uses tabuladores: solo espacios.',
      'Falta el espacio tras los dos puntos: "image:nginx" no vale, es "image: nginx".',
      'Valores como yes, no, on o 08 se pueden leer como otra cosa: ponlos entre comillas.',
    ],
  },
  dockerfile: {
    trucos: [
      'Ordena de lo que menos cambia a lo que más: primero las dependencias y al final tu código, así la caché trabaja por ti.',
      'Parte de una imagen oficial pequeña (slim o alpine).',
      'Une los RUN relacionados con && para tener menos capas.',
    ],
    trampas: [
      'COPY . . lo copia todo: usa .dockerignore para dejar fuera .env y .git.',
      'Borrar algo en un RUN posterior no reduce la imagen: la capa anterior sigue ahí.',
      'No guardes contraseñas en ENV ni dentro de la imagen.',
    ],
  },
  hcl: {
    trucos: [
      'terraform fmt ordena el formato y terraform validate encuentra errores antes de aplicar.',
      'Un recurso es: resource "tipo" "nombre" { ... }.',
      'Usa variables y outputs en vez de repetir valores.',
    ],
    trampas: [
      'Los textos van con comillas dobles, nunca simples.',
      'Lee siempre terraform plan antes de terraform apply.',
      'No subas el archivo de estado ni secretos al repositorio.',
    ],
  },
  json: {
    trucos: ['Valida el archivo con un formateador (por ejemplo python -m json.tool) antes de entregarlo.'],
    trampas: ['Claves y textos van con comillas dobles.', 'No hay coma después del último elemento.', 'JSON no admite comentarios.'],
  },
  markdown: {
    trucos: [
      'Empieza con un esquema de títulos (##) y luego rellena cada sección.',
      'Da números concretos (usuarios, latencia, coste): lo vago no convence.',
      'En cada decisión, di qué alternativa descartaste y por qué.',
    ],
    trampas: [
      'Responder sin decir qué compromisos (trade-offs) aceptas.',
      'Soltar palabras clave sin explicar cómo se aplican a este caso.',
      'Olvidar qué pasa cuando algo falla.',
    ],
  },
  html: {
    trucos: [
      'Escribe primero la estructura sin estilos: si se entiende así, el CSS solo la mejora.',
      'Mira la vista previa después de cada cambio, y pruébala también en ancho de móvil.',
      'En el navegador, F12 te deja ver y tocar el HTML y el CSS de cualquier página.',
    ],
    trampas: [
      'Una etiqueta sin cerrar descoloca todo lo que viene después.',
      'Sin la línea del viewport, el móvil enseña la página diminuta.',
      'El título más grande es un h1, y solo uno: no uses h1 a h6 por su tamaño.',
    ],
  },
  css: {
    trucos: [
      'Cambia una propiedad cada vez y mira qué pasa.',
      'Para saber qué ocupa una caja, ponle un borde de color un momento.',
      'Usa clases (.tarjeta) mejor que ids (#tarjeta): se reutilizan.',
    ],
    trampas: [
      'Cada declaración termina en punto y coma: si falta una, se pierde también la siguiente.',
      'Las medidas llevan unidad: 16px o 1rem. Solo el 0 va sin ella.',
      'Si un estilo no se aplica, casi siempre gana otro selector más específico.',
    ],
  },
  php: {
    trucos: [
      'En WordPress, busca siempre primero la función en developer.wordpress.org: casi todo ya existe.',
      'Activa WP_DEBUG en tu copia local para ver los errores en pantalla.',
      'Ponles un prefijo tuyo a tus funciones (miweb_estilos) para no chocar con otros plugins.',
    ],
    trampas: [
      'Las variables llevan $ y cada instrucción termina en punto y coma.',
      'Todo lo que se imprime se escapa: esc_html, esc_attr o esc_url.',
      'No edites el tema padre ni un plugin ajeno: la siguiente actualización borra tus cambios.',
    ],
  },
  csharp: {
    trucos: [
      'dotnet watch run vuelve a arrancar el programa cada vez que guardas.',
      'Empieza por la firma del método: qué recibe y qué devuelve.',
      'Usa var cuando el tipo se vea claro a la derecha.',
    ],
    trampas: [
      'Los nombres de clases, métodos y propiedades empiezan en mayúscula.',
      '7 / 2 da 3: la división entre enteros descarta los decimales. Usa 2.0 o decimal.',
      'Un método async se espera con await; si lo olvidas, sigues sin el resultado.',
    ],
  },
  typescript: {
    trucos: [
      'Lee el error del compilador de abajo arriba: la última línea suele decir qué tipo esperaba.',
      'Escribe el tipo de lo que recibe y devuelve una función; el resto lo deduce solo.',
      'Describe la forma de tus datos con interface o type antes de usarlos.',
    ],
    trampas: [
      'any apaga las comprobaciones: evítalo.',
      'Los tipos desaparecen al ejecutar: los datos de una API hay que validarlos igual.',
      'Un valor que puede ser undefined hay que comprobarlo antes de usarlo.',
    ],
  },
  texto: {
    trucos: ['Escribe una línea por elemento, igual que en el enunciado.', 'Marca en el enunciado cada punto a medida que lo cubres.'],
    trampas: ['Un nombre mal escrito cuenta como otra cosa: copia los nombres exactos.', 'No añadas cosas que el enunciado no pide.'],
  },
};

const INGLES = {
  trucos: [
    'Busca la pista de tiempo: yesterday o ago → pasado; since, for, already o yet → present perfect; tomorrow o next → futuro.',
    'Mira el sujeto: con he, she o it en presente, el verbo lleva -s.',
    'Lee la frase entera en voz alta con tu respuesta: si suena rara, revísala.',
  ],
  trampas: {
    'ing-base': [
      'No traduzcas palabra por palabra: "tengo veinte años" es "I am twenty".',
      'Después de do, does o did el verbo va en su forma base: "did you go", no "did you went".',
      'El sujeto siempre se escribe: "It is raining", nunca "Is raining".',
    ],
    'ing-manual': [
      'Hambre, sed, frío, prisa y edad van con to be: "I am hungry", no "I have hungry".',
      'El adjetivo va delante del nombre y sin plural: "black shoes", no "shoes blacks".',
      'Después de do, does o did el verbo va en su forma base: "Did you see it?", no "Did you saw it?".',
    ],
    'ing-gram': [
      'Con yesterday, last week o ago no va present perfect: va pasado simple.',
      'Nunca pongas will en la parte del if: "If it rains, I will stay".',
      'Después de can, must o should el verbo va sin to: "you should go".',
    ],
    'ing-vocab': [
      'Falsos amigos: actually = en realidad (no "actualmente"); embarrassed = avergonzado.',
      'Aprende la preposición junto a la palabra: depend on, interested in, good at.',
      'La partícula cambia el significado: look for (buscar) no es look after (cuidar).',
    ],
    'ing-trabajo': [
      '"I am agree" no existe: es "I agree".',
      'Suaviza las peticiones: "Could you...?" suena mejor que "Send me...".',
      'Después de "look forward to" va -ing: "I look forward to hearing from you".',
    ],
    'ing-sonido': [
      '-ed no siempre suena "ed": worked suena "workt" y played, "playd".',
      'No añadas una e antes de s + consonante: es school, no "eschool".',
      'their, there y they\'re suenan igual: elige por el significado, no por el oído.',
    ],
  },
};

const DICTADO = [
  { t: 'Escucha la frase entera', d: 'Pulsa Oír sin escribir nada. Quédate con la idea: quién hace qué.' },
  { t: 'Escribe lo seguro', d: 'Vuelve a oírla y escribe primero el sujeto y el verbo, que son las palabras que más se oyen.' },
  { t: 'Rellena con Lento', d: 'Pulsa Lento para las palabras pequeñas (a, the, to, of). Si no las oyes, deduce cuál pide la gramática.' },
  { t: 'Comprueba leyendo', d: 'Escucha una última vez mientras lees lo que escribiste, palabra por palabra.' },
  { t: 'Repítela en voz alta', d: 'Tras corregir, pulsa Decirlo y repite la frase: lo que dices bien lo entiendes mejor.' },
];

const PASOS_INGLES = [
  { t: 'Mira qué te piden', d: 'Si la línea tiene ___, escribe solo lo que falta. Si dice "Traduce:" o está en español, escribe la frase entera en inglés.' },
  { t: 'Busca la pista', d: 'Las palabras de tiempo (yesterday, every day, since, tomorrow) y lo que va entre paréntesis te dicen qué forma usar.' },
  { t: 'Comprueba el orden', d: 'Sujeto + verbo + complemento. En preguntas: auxiliar + sujeto + verbo ("Do you like...?").' },
  { t: 'Corrige y apunta', d: 'La corrección te dice qué línea falla. Apunta esa frase bien escrita en tu cuaderno de errores.' },
  { t: 'Escucha y repite', d: 'Después del primer intento, pulsa Oír en cada frase correcta y repítela con Decirlo.' },
];

function guiaDe(c) {
  if (c.materia === 'ingles') {
    return {
      pasos: c.dictado ? DICTADO : PASOS_INGLES,
      ejemplo: c.ejemplo ? { ...c.ejemplo, nota: c.tip } : null,
      // El consejo del reto ya sale en el ejemplo resuelto; en los dictados, que no tienen ejemplo, va con los trucos.
      trucos: c.dictado && c.tip ? [c.tip, ...INGLES.trucos] : INGLES.trucos,
      trampas: INGLES.trampas[c.track] || [],
    };
  }
  const tema = POR_TEMA[c.track] || POR_TEMA[langOf(c)] || POR_TEMA.texto;
  const pasos = [
    { t: 'Entiende el objetivo', d: 'Antes de escribir, di en una frase qué tiene que hacer tu solución y qué debe devolver o mostrar.' },
    // Lo que el reto comprueba, en su orden: es el plan. El consejo explica cómo cumplir cada punto.
    ...c.checks.map(([, t, d, peso]) => ({ t: peso === 0 ? `${t} (recomendado)` : t, d })),
    { t: 'Corrige y ajusta', d: 'Pulsa Corregir: el resultado te dice qué punto o qué prueba falla. Arregla uno cada vez y vuelve a corregir.' },
  ];
  // Los consejos propios del reto (c.guia.tips) van primero: son los más concretos.
  // c.guia.trucos y c.guia.trampas sustituyen a los del tema cuando no vienen al caso.
  const trucos = [...(c.guia?.tips || []), ...(c.guia?.trucos || tema.trucos)];
  // c.aprende (la idea y un ejemplo parecido resuelto) va primero en la pestaña "Aprende cómo".
  return { pasos, ejemplo: null, aprende: c.aprende || null, ...dibujoYModelo(c, langOf(c)), trucos, trampas: c.guia?.trampas || tema.trampas };
}

module.exports = { guiaDe };
