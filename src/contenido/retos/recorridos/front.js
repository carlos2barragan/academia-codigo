// El recorrido "Mira → Entiende → Practica guiado" de Frontend y Node (fe-1 a fe-14).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.
// Los pasos de la traza se escriben a mano. Ojo con las comillas invertidas y \${ dentro de las plantillas.

module.exports = {
  'fe-1': {
    corto: 'Flechas y plantillas',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: guardar con nombre',
        codigo: `const ciudad = "Quito";    // no cambia
let visitas = 0;           // sí cambia
visitas = visitas + 1;`,
        subtitulos: [
          'Una variable es una caja con una etiqueta.',
          'const es una caja que no se vuelve a llenar. let sí se puede cambiar.',
          'En el trabajo se usa const casi siempre: así nadie la cambia por accidente.',
        ],
      },
      {
        titulo: 'La función flecha',
        codigo: `const doble = (n) => n * 2;
const sumar = (a, b) => a + b;

doble(4);      // 8
sumar(2, 3);   // 5`,
        subtitulos: [
          'Una función es una máquina: le das algo y te devuelve algo.',
          'Entre paréntesis va lo que recibe. Después de =>, lo que devuelve.',
          'Si es una sola expresión sin llaves, se devuelve sola: no hace falta return.',
          'La guardas en una const para llamarla por su nombre.',
        ],
      },
      {
        titulo: 'Plantillas con comillas invertidas',
        codigo: `const animal = "gato";
const frase = \`Tengo un \${animal} en casa\`;
// "Tengo un gato en casa"

const marcador = (equipo) => \`Gana el \${equipo}\`;
marcador("Azul");   // "Gana el Azul"`,
        subtitulos: [
          'Las comillas invertidas crean una plantilla de texto.',
          '\${...} es un hueco: ahí se mete el valor de la variable.',
          'Con una flecha, recibes un dato y devuelves la frase.',
          'Los espacios, comas y puntos del texto salen tal cual.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `const mal = (equipo) => "Gana el \${equipo}";
mal("Azul");    // "Gana el \${equipo}"  tal cual

const mal2 = (equipo) => { \`Gana el \${equipo}\`; };
mal2("Azul");   // undefined: falta return

const bien = (equipo) => \`Gana el \${equipo}\`;`,
        subtitulos: [
          'El error más común: usar comillas normales. El hueco sale escrito, sin valor.',
          'Otro clásico: poner llaves y olvidar return. La función devuelve undefined.',
          'Sin llaves, lo que va tras la flecha se devuelve solo.',
        ],
      },
    ],
    traza: {
      codigo: `const parada = (lugar) => \`Próxima parada: \${lugar}\`;

const aviso = parada("Museo");
console.log(aviso);`,
      pasos: [
        { l: 1, m: [['parada', 'una función']], nota: 'Guarda la función en la constante parada. Todavía no se ejecuta.' },
        { l: 3, m: [['parada', 'una función'], ['lugar', '"Museo"']], nota: 'Llama a la función con "Museo".' },
        { l: 1, m: [['lugar', '"Museo"'], ['devuelve', '"Próxima parada: Museo"']], nota: 'La plantilla mete el valor de lugar en el hueco y lo devuelve.' },
        { l: 3, m: [['aviso', '"Próxima parada: Museo"']], nota: 'Lo devuelto queda guardado en aviso.' },
        { l: 4, m: [['aviso', '"Próxima parada: Museo"']], s: 'Próxima parada: Museo', nota: 'console.log lo enseña en la consola.' },
      ],
    },
    quiz: {
      pregunta: 'Si const x = 5, ¿qué texto crea \`Hay \${x + 1} sillas\`?',
      opciones: ['Hay 6 sillas', 'Hay x + 1 sillas', 'Hay 51 sillas'],
      correcta: 0,
      porque: [
        'Eso es. Dentro del hueco se calcula x + 1 y se mete el resultado.',
        'El hueco no copia las letras: calcula lo que hay dentro.',
        '51 saldría si x fuera el texto "5". Aquí es un número.',
      ],
    },
    guiado: {
      enunciado: 'Completa **anunciar(ciudad)**, una flecha que devuelve "Destino: " seguido de la ciudad.',
      codigo: `___ anunciar = (ciudad) ___ \`Destino: ___{ciudad}\`;`,
      huecos: [
        { ok: ['const'], pista: 'La palabra para guardar algo que no va a cambiar.' },
        { ok: ['=>'], pista: 'La flecha: un igual y un mayor que.' },
        { ok: ['$'], pista: 'El símbolo que va justo antes de la llave en un hueco de plantilla.' },
      ],
      comprueba: 'anunciar("Lima") === "Destino: Lima"',
    },
  },

  'fe-2': {
    corto: 'filter y map',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un colador y una máquina',
        codigo: `const notas = [4, 8, 3, 9];

notas.filter((n) => n >= 5);  // [8, 9]
notas.map((n) => n * 10);     // [40, 80, 30, 90]`,
        subtitulos: [
          'Un array es una lista. Estos métodos reciben una función y la usan con cada elemento.',
          'filter es un colador: deja pasar los que cumplen.',
          'map es una máquina: entra cada elemento y sale transformado.',
        ],
      },
      {
        titulo: 'filter con objetos',
        codigo: `const peliculas = [
  { titulo: "Up", minutos: 96 },
  { titulo: "Dune", minutos: 155 },
];

peliculas.filter((p) => p.minutos > 120);
// [{ titulo: "Dune", minutos: 155 }]`,
        subtitulos: [
          'p es cada película, una detrás de otra.',
          'La función contesta true (se queda) o false (fuera).',
          'filter devuelve los objetos enteros, no solo un dato.',
        ],
      },
      {
        titulo: 'map y la cadena',
        codigo: `const alumnos = [
  { nombre: "Ana", nota: 8 },
  { nombre: "Leo", nota: 3 },
];

alumnos
  .filter((a) => a.nota >= 5)   // se queda Ana
  .map((a) => a.nombre);        // ["Ana"]`,
        subtitulos: [
          'Primero se filtra y al resultado se le aplica map.',
          'map cambia cada objeto por lo que tú digas: aquí, su nombre.',
          'Se escribe en cadena, un paso debajo de otro. No hace falta ningún for.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `alumnos.filter((a) => { a.nota >= 5; });  // []
alumnos.filter((a) => a.nota >= 5);       // bien

function nombres(alumnos) {
  alumnos.map((a) => a.nombre);   // mal: falta return
}`,
        subtitulos: [
          'El error más común: llaves en la flecha sin return. filter no deja pasar a nadie.',
          'Otro: hacer el filter o el map y no devolver el resultado de la función.',
          'No cambian el array original: dan uno nuevo, y hay que usarlo o devolverlo.',
        ],
      },
    ],
    traza: {
      codigo: `const frutas = [
  { nombre: "kiwi", stock: 0 },
  { nombre: "pera", stock: 7 },
  { nombre: "uva", stock: 3 },
];
const hay = frutas
  .filter((f) => f.stock > 0)
  .map((f) => f.nombre);
console.log(hay);`,
      pasos: [
        { l: 1, m: [['frutas', 'kiwi 0, pera 7, uva 3']], nota: 'Una lista de tres frutas con su stock.' },
        { l: 7, m: [['kiwi', '0 > 0 es false'], ['pera', '7 > 0 es true'], ['uva', '3 > 0 es true']], nota: 'filter pregunta a cada fruta si queda stock.' },
        { l: 7, m: [['pasan', 'pera, uva']], nota: 'Sale una lista nueva, solo con las que cumplen.' },
        { l: 8, m: [['hay', '["pera", "uva"]']], nota: 'map cambia cada objeto por su nombre.' },
        { l: 9, m: [['hay', '["pera", "uva"]'], ['frutas', 'sigue igual']], s: "[ 'pera', 'uva' ]", nota: 'El resultado, y el array original sin tocar.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué da [2, 7, 4].filter((n) => n > 3).map((n) => n * 2)?',
      opciones: ['[14, 8]', '[4, 14, 8]', '[7, 4]'],
      correcta: 0,
      porque: [
        'Eso es. Pasan 7 y 4, y map los multiplica por 2.',
        'El 2 no pasa el filtro, así que map ni lo ve.',
        'Esos son los que pasan el filtro; falta el map.',
      ],
    },
    guiado: {
      enunciado: 'Completa **titulosLargos(peliculas)**: devuelve los títulos de las que duran **más de 120** minutos.',
      codigo: `function titulosLargos(peliculas) {
  ___ peliculas
    .___((p) => p.minutos > 120)
    .___((p) => p.titulo);
}`,
      huecos: [
        { ok: ['return'], pista: 'La función tiene que entregar el resultado.' },
        { ok: ['filter'], pista: 'El método que cuela.' },
        { ok: ['map'], pista: 'El método que transforma.' },
      ],
      comprueba: 'JSON.stringify(titulosLargos([{ titulo: "Up", minutos: 96 }, { titulo: "Dune", minutos: 155 }])) === \'["Dune"]\'',
    },
  },

  'fe-3': {
    corto: 'Desestructuración',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una ficha con casillas',
        codigo: `const coche = { marca: "Seat", color: "rojo", puertas: 5 };

coche.marca;     // "Seat"
coche.puertas;   // 5`,
        subtitulos: [
          'Un objeto es una ficha: cada casilla tiene un nombre y un valor.',
          'Con un punto lees una casilla.',
          'La lección de React usa objetos todo el rato.',
        ],
      },
      {
        titulo: 'Sacar varias casillas de golpe',
        codigo: `const coche = { marca: "Seat", color: "rojo", puertas: 5 };

const { marca, color } = coche;

marca;   // "Seat"
color;   // "rojo"`,
        subtitulos: [
          'Las llaves a la izquierda del = sacan propiedades del objeto.',
          'Crea una variable marca y otra color de una vez.',
          'Los nombres deben ser iguales a los del objeto. El orden da igual.',
          'Lo que no pides (puertas) se queda dentro.',
        ],
      },
      {
        titulo: 'Usarlo en una función',
        codigo: `function anuncio(coche) {
  const { marca, color } = coche;
  return \`Vendo \${marca} de color \${color}\`;
}

anuncio({ marca: "Seat", color: "rojo" });
// "Vendo Seat de color rojo"`,
        subtitulos: [
          'La función recibe el objeto entero.',
          'La primera línea saca lo que necesita.',
          'La plantilla arma la frase con esas variables.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `const coche = { marca: "Seat", color: "rojo" };

const { Marca } = coche;   // undefined: M mayúscula
const [ color ] = coche;   // error: eso es para arrays
const { marca } = coche;   // bien`,
        subtitulos: [
          'El error más común: un nombre que no coincide. No avisa, solo da undefined.',
          'Para objetos se usan llaves { }. Los corchetes [ ] son para arrays.',
          'Mayúsculas y minúsculas cuentan.',
        ],
      },
    ],
    traza: {
      codigo: `function cartel(concierto) {
  const { grupo, sala } = concierto;
  return \`Hoy: \${grupo} en \${sala}\`;
}

console.log(cartel({ grupo: "Lunas", sala: "B2", precio: 9 }));`,
      pasos: [
        { l: 6, m: [['concierto', '{ grupo, sala, precio }']], nota: 'Se llama a cartel con un objeto de tres casillas.' },
        { l: 2, m: [['grupo', '"Lunas"'], ['sala', '"B2"']], nota: 'Saca grupo y sala. precio no se pide y se ignora.' },
        { l: 3, m: [['devuelve', '"Hoy: Lunas en B2"']], nota: 'La plantilla mete cada variable en su hueco.' },
        { l: null, m: [['grupo', '"Lunas"'], ['sala', '"B2"']], s: 'Hoy: Lunas en B2', nota: 'console.log enseña lo que devolvió la función.' },
      ],
    },
    quiz: {
      pregunta: 'const { talla, precio } = { precio: 12, color: "azul" };  ¿Cuánto vale talla?',
      opciones: ['12', 'undefined', 'Da un error'],
      correcta: 1,
      porque: [
        'No va por orden: busca la casilla que se llame talla.',
        'Eso es. El objeto no tiene talla, así que queda undefined.',
        'No hay error: simplemente no encuentra la casilla.',
      ],
    },
    guiado: {
      enunciado: 'Completa **envio(pedido)**: con { destino: "Cusco", dias: 3 } devuelve "Llega a Cusco en 3 días".',
      codigo: `function envio(pedido) {
  const ___ destino, dias ___ = pedido;
  return \`Llega a ___{destino} en \${dias} días\`;
}`,
      huecos: [
        { ok: ['{'], pista: 'El símbolo que abre la desestructuración de un objeto.' },
        { ok: ['}'], pista: 'El símbolo que la cierra.' },
        { ok: ['$'], pista: 'Va justo antes de la llave en un hueco de plantilla.' },
      ],
      comprueba: 'envio({ destino: "Cusco", dias: 3 }) === "Llega a Cusco en 3 días"',
    },
  },

  'fe-4': {
    corto: 'async, await y fetch',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: pedir en un restaurante',
        codigo: `const promesa = fetch("/api/menu");

console.log(promesa);   // Promise { <pending> }
// aún no hay datos: solo la promesa de que llegarán`,
        subtitulos: [
          'Pedir datos a un servidor tarda, como pedir un plato.',
          'fetch no te da la comida al momento: te da un ticket. Eso es una promesa.',
          'Mientras llega, JavaScript puede hacer otras cosas.',
        ],
      },
      {
        titulo: 'async y await',
        codigo: `async function verMenu() {
  const res = await fetch("/api/menu");
  const platos = await res.json();
  return platos;
}`,
        subtitulos: [
          'async delante de la función permite usar await dentro.',
          'await significa: espera aquí hasta que llegue.',
          'res es la respuesta. res.json() lee su contenido, y también hay que esperarlo.',
          'Quien llame a verMenu también tiene que usar await.',
        ],
      },
      {
        titulo: 'Comprobar que fue bien',
        codigo: `async function verReceta(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("No encontré la receta");
  }
  return await res.json();
}`,
        subtitulos: [
          'res.ok es true solo si el código de respuesta va del 200 al 299.',
          'fetch no falla solo con un 404 o un 500: tienes que mirarlo tú.',
          '! significa "no": si la respuesta no es correcta...',
          'throw corta la función y lanza un error que se atrapa con try/catch.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `async function mal(url) {
  const res = fetch(url);     // mal: falta await
  if (!res.ok) {              // res.ok es undefined
    throw new Error("Falló"); // salta siempre
  }
}

function mal2(url) {          // mal: falta async
  const res = await fetch(url);   // SyntaxError
}`,
        subtitulos: [
          'El error más común: olvidar await. res es la promesa, no la respuesta.',
          'Como una promesa no tiene ok, parece que todo falla siempre.',
          'await solo se puede usar dentro de una función async.',
        ],
      },
    ],
    traza: {
      codigo: `async function verEquipo(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Sin equipo");
  }
  return await res.json();
}

const equipo = await verEquipo("/api/equipo/3");
console.log(equipo.nombre);`,
      pasos: [
        { l: 9, m: [['url', '"/api/equipo/3"']], nota: 'Se llama a la función y se espera su resultado.' },
        { l: 2, m: [['res', 'respuesta con código 200']], nota: 'fetch pide los datos y await espera la respuesta.' },
        { l: 3, m: [['res.ok', 'true']], nota: 'Como fue bien, no entra en el if y no lanza nada.' },
        { l: 6, m: [['datos', '{ nombre: "Halcones" }']], nota: 'res.json() convierte el texto JSON en un objeto, y se devuelve.' },
        { l: 9, m: [['equipo', '{ nombre: "Halcones" }']], nota: 'El objeto queda guardado en equipo.' },
        { l: 10, m: [['equipo', '{ nombre: "Halcones" }']], s: 'Halcones', nota: 'Con un 404, res.ok sería false y saltaría el throw en la línea 4.' },
      ],
    },
    quiz: {
      pregunta: 'El servidor responde 404. ¿Qué pasa con await fetch(url)?',
      opciones: ['Lanza un error él solo', 'Devuelve la respuesta, con res.ok en false', 'Devuelve undefined'],
      correcta: 1,
      porque: [
        'fetch solo lanza si no pudo hablar con el servidor (sin red, por ejemplo).',
        'Eso es. Por eso hay que mirar res.ok y lanzar el error tú.',
        'Siempre llega una respuesta, con su código.',
      ],
    },
    guiado: {
      enunciado: 'Completa **cargarClima(url)**: pide los datos, lanza "Sin pronóstico" si va mal y devuelve el JSON.',
      codigo: `___ function cargarClima(url) {
  const res = ___ fetch(url);
  if (!res.___) {
    ___ new Error("Sin pronóstico");
  }
  return await res.___();
}`,
      huecos: [
        { ok: ['async'], pista: 'La palabra que permite usar await dentro.' },
        { ok: ['await'], pista: 'La palabra que espera a que llegue la respuesta.' },
        { ok: ['ok'], pista: 'La propiedad de dos letras que dice si fue bien.' },
        { ok: ['throw'], pista: 'La palabra que lanza un error.' },
        { ok: ['json'], pista: 'El método que convierte el contenido en un objeto.' },
      ],
    },
  },

  'fe-5': {
    corto: 'El DOM y los clics',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la página son piezas',
        codigo: `// HTML: <h1 id="titulo">Mi tienda</h1>

const titulo = document.querySelector("#titulo");
titulo.textContent = "Rebajas";   // la página cambia`,
        subtitulos: [
          'El navegador convierte cada etiqueta en un objeto que puedes tocar: el DOM.',
          'document.querySelector busca una pieza. Con # busca por id.',
          'textContent es el texto que se ve. Si lo cambias, cambia la pantalla.',
        ],
      },
      {
        titulo: 'Escuchar un clic',
        codigo: `// HTML: <button id="timbre">Timbre</button>
const timbre = document.querySelector("#timbre");

timbre.addEventListener("click", () => {
  console.log("¡Ding!");
});`,
        subtitulos: [
          'addEventListener es poner el oído: dices qué escuchar y qué hacer.',
          '"click" es el evento. La flecha es lo que se ejecuta.',
          'La función no corre ahora: corre cada vez que alguien pulsa.',
        ],
      },
      {
        titulo: 'Recordar un número',
        codigo: `// HTML: <button id="comer">Comer</button>
//       <span id="galletas">10</span>
const boton = document.querySelector("#comer");
const marcador = document.querySelector("#galletas");
let quedan = 10;

boton.addEventListener("click", () => {
  quedan = quedan - 1;
  marcador.textContent = quedan;
});`,
        subtitulos: [
          'La cuenta se guarda en una variable con let, porque va a cambiar.',
          'Se crea fuera de la función, para que no empiece de nuevo en cada clic.',
          'En cada clic: primero cambias el número y después lo enseñas.',
          'Cambiar la variable no cambia la pantalla: eso lo hace textContent.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `boton.addEventListener("click", () => {
  let quedan = 10;      // mal: vuelve a 10 en cada clic
  quedan = quedan - 1;
  marcador.textContent = quedan;
});

document.querySelector("comer");   // null: falta la #`,
        subtitulos: [
          'El error más común: crear la variable dentro de la función. Siempre ves 9.',
          'Otro: olvidar la #. Así se busca una etiqueta llamada comer, que no existe.',
          'querySelector devuelve null si no encuentra nada, y usarlo da error.',
        ],
      },
    ],
    traza: {
      codigo: `const boton = document.querySelector("#regar");
const gotas = document.querySelector("#gotas");
let total = 0;

boton.addEventListener("click", () => {
  total = total + 5;
  gotas.textContent = total;
});`,
      pasos: [
        { l: 1, m: [['boton', 'el botón Regar']], nota: 'Busca el botón por su id.' },
        { l: 2, m: [['boton', 'el botón Regar'], ['gotas', 'el span']], nota: 'Busca el sitio donde se enseñará el número.' },
        { l: 3, m: [['total', '0']], nota: 'La memoria de la cuenta, fuera de la función.' },
        { l: 5, m: [['total', '0'], ['escuchando', 'clic']], s: '0', nota: 'Deja puesto el oído. Todavía no suma nada.' },
        { l: 6, m: [['total', '5']], s: '0', nota: 'Primer clic: la variable cambia, pero la pantalla aún no.' },
        { l: 7, m: [['total', '5']], s: '5', nota: 'textContent escribe el número en la página.' },
        { l: 7, m: [['total', '10']], s: '10', nota: 'Segundo clic: se repiten las dos líneas y se ve 10.' },
      ],
    },
    quiz: {
      pregunta: 'Empieza let n = 0 y cada clic hace n = n + 2 y lo enseña. Tras 3 clics, ¿qué se ve?',
      opciones: ['2', '6', '0'],
      correcta: 1,
      porque: [
        'Sería 2 si n volviera a 0 en cada clic, pero está fuera de la función.',
        'Eso es. La variable de fuera recuerda: 2, 4, 6.',
        'La pantalla sí se actualiza, porque se escribe con textContent.',
      ],
    },
    guiado: {
      enunciado: 'Hay un botón con id **votar** y un span con id **votos**. Haz que cada clic sume 10 y lo enseñe.',
      codigo: `const boton = document.___("#votar");
const votos = document.querySelector("___votos");
___ total = 0;

boton.___("click", () => {
  total = total + 10;
  votos.___ = total;
});`,
      huecos: [
        { ok: ['querySelector'], pista: 'El método de document que busca un elemento.' },
        { ok: ['#'], pista: 'El símbolo que significa "busca por id".' },
        { ok: ['let'], pista: 'Para una variable que va a cambiar.' },
        { ok: ['addEventListener'], pista: 'El método que escucha eventos.' },
        { ok: ['textContent'], pista: 'La propiedad con el texto que se ve.' },
      ],
    },
  },
};
