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

  'fe-6': {
    corto: 'Componentes y props',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: piezas de construcción',
        codigo: `export default function Aviso() {
  return <p>Cerrado por vacaciones</p>;
}

// Se usa como una etiqueta:  <Aviso />`,
        subtitulos: [
          'En React la pantalla se arma con piezas, como un juego de bloques.',
          'Cada pieza es una función con nombre en Mayúscula: un componente.',
          'Devuelve JSX: algo que parece HTML, escrito dentro de JavaScript.',
        ],
      },
      {
        titulo: 'Props: los datos que le pasas',
        codigo: `export default function Entrada({ pelicula, sala }) {
  return <p>{pelicula} en la sala {sala}</p>;
}

// <Entrada pelicula="Coco" sala={4} />`,
        subtitulos: [
          'Las props son los datos que le das a la pieza al usarla.',
          '{ pelicula, sala } las saca del objeto: desestructuración.',
          'En el JSX, las llaves meten el valor de una variable.',
          'Los textos se pasan entre comillas; los números, entre llaves.',
        ],
      },
      {
        titulo: 'Varias líneas y className',
        codigo: `export default function Mascota({ nombre, comida }) {
  return (
    <section className="mascota">
      <h3>{nombre}</h3>
      <p>Come {comida}</p>
    </section>
  );
}`,
        subtitulos: [
          'Si el JSX ocupa varias líneas, va entre paréntesis.',
          'Solo puede haber una etiqueta padre; las demás van dentro.',
          'La clase de CSS se escribe className, no class.',
          'export default deja que otros archivos usen el componente.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `<h3>nombre</h3>          // mal: pinta "nombre"
<h3>{nombre}</h3>        // bien

<p class="ficha">        // mal en JSX
<p className="ficha">    // bien

function mascota() {}    // mal: en minúscula`,
        subtitulos: [
          'El error más común: olvidar las llaves y ver la palabra en vez del valor.',
          'En JSX se escribe className; con class React se queja.',
          'Un componente empieza en Mayúscula; en minúscula React lo toma por HTML.',
        ],
      },
    ],
    traza: {
      codigo: `function Billete({ destino, asiento }) {
  return (
    <div className="billete">
      <h2>{destino}</h2>
      <p>Asiento {asiento}</p>
    </div>
  );
}

<Billete destino="Cali" asiento={12} />`,
      pasos: [
        { l: 10, m: [['destino', '"Cali"'], ['asiento', '12']], nota: 'Alguien usa Billete y le pasa dos props.' },
        { l: 1, m: [['destino', '"Cali"'], ['asiento', '12']], nota: 'React llama a la función; las llaves sacan las dos props.' },
        { l: 4, m: [['h2', 'Cali']], nota: '{destino} se cambia por su valor.' },
        { l: 5, m: [['h2', 'Cali'], ['p', 'Asiento 12']], nota: 'El texto normal sale igual y {asiento} se cambia por 12.' },
        { l: null, m: [['div', 'clase billete']], s: 'Cali\nAsiento 12', nota: 'Eso es lo que se ve en la página.' },
      ],
    },
    quiz: {
      pregunta: 'Usas <Billete destino="Lima" /> y dentro pone <h2>destino</h2>, sin llaves. ¿Qué se ve?',
      opciones: ['Lima', 'destino', 'Nada'],
      correcta: 1,
      porque: [
        'Para ver el valor hacen falta las llaves: {destino}.',
        'Eso es. Sin llaves es texto normal.',
        'El texto se pinta; lo que no se pinta es el valor de la variable.',
      ],
    },
    guiado: {
      enunciado: 'Crea **Libro**: recibe titulo y autor y los pinta dentro de un div con la clase "libro".',
      codigo: `export ___ function Libro({ titulo, ___ }) {
  return (
    <div ___="libro">
      <h3>___titulo}</h3>
      <p>Escrito por {autor}</p>
    </div>
  );
}`,
      huecos: [
        { ok: ['default'], pista: 'La palabra que acompaña a export para la pieza principal del archivo.' },
        { ok: ['autor'], pista: 'La segunda prop, la que se usa en el párrafo.' },
        { ok: ['className'], pista: 'Así se escribe la clase de CSS en JSX.' },
        { ok: ['{'], pista: 'El símbolo que abre un hueco de JavaScript en JSX.' },
      ],
    },
  },

  'fe-7': {
    corto: 'Estado con useState',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un componente con memoria',
        codigo: `// Esto no se ve en pantalla
let likes = 0;
likes = likes + 1;

// Esto sí: estado
const [likes, setLikes] = useState(0);`,
        subtitulos: [
          'El estado es la memoria del componente: lo que cambia mientras lo usas.',
          'Una variable normal cambia, pero React no se entera y no vuelve a pintar.',
          'Con useState, React sí se entera.',
        ],
      },
      {
        titulo: 'useState te da dos cosas',
        codigo: `import { useState } from "react";

const [vidas, setVidas] = useState(3);

// vidas      el valor de ahora
// setVidas   la función para cambiarlo
// 3          el valor del principio`,
        subtitulos: [
          'Primero se importa useState desde "react".',
          'Los corchetes sacan dos cosas: el valor y la función que lo cambia.',
          'Por costumbre se llaman cosa y setCosa.',
          'Lo que va en useState(...) es el valor inicial.',
        ],
      },
      {
        titulo: 'Un botón que cambia el estado',
        codigo: `export default function Vidas() {
  const [vidas, setVidas] = useState(3);
  return (
    <div>
      <p>{vidas}</p>
      <button onClick={() => setVidas(vidas - 1)}>
        Perder una
      </button>
    </div>
  );
}`,
        subtitulos: [
          '{vidas} enseña el valor actual dentro del párrafo.',
          'onClick recibe una función: lo que pasa al pulsar.',
          'setVidas guarda el valor nuevo y React vuelve a pintar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `<button onClick={setVidas(vidas - 1)}>        // mal
<button onClick={() => setVidas(vidas - 1)}>  // bien

vidas = vidas - 1;     // mal: es const, da error
setVidas(vidas - 1);   // bien`,
        subtitulos: [
          'El error más común: llamar al setter directamente en onClick.',
          'Se ejecuta al pintar, vuelve a pintar y así sin fin: React corta con un error.',
          'Pásale una función: () => ...',
          'Nunca cambies el valor a mano: usa siempre el setter.',
        ],
      },
    ],
    traza: {
      codigo: `import { useState } from "react";

export default function Vasos() {
  const [vasos, setVasos] = useState(0);
  return (
    <div>
      <p>{vasos} vasos de agua</p>
      <button onClick={() => setVasos(vasos + 2)}>Dos más</button>
    </div>
  );
}`,
      pasos: [
        { l: 4, m: [['vasos', '0']], nota: 'Primer pintado: el estado empieza en 0.' },
        { l: 7, m: [['vasos', '0']], s: '0 vasos de agua', nota: 'El párrafo enseña el valor.' },
        { l: 8, m: [['vasos', '0'], ['clic', 'setVasos(2)']], s: '0 vasos de agua', nota: 'Pulsas el botón: se llama a setVasos con 0 + 2.' },
        { l: 4, m: [['vasos', '2']], s: '0 vasos de agua', nota: 'React vuelve a ejecutar la función. Ahora useState entrega 2.' },
        { l: 7, m: [['vasos', '2']], s: '2 vasos de agua', nota: 'La pantalla se actualiza sola.' },
      ],
    },
    quiz: {
      pregunta: 'Un estado empieza con useState(10) y el botón hace setN(n - 1). Tras 2 clics, ¿qué se ve?',
      opciones: ['10', '8', '9'],
      correcta: 1,
      porque: [
        'El setter guarda el valor y React vuelve a pintar: la pantalla cambia.',
        'Eso es: 10, 9, 8.',
        '9 sería después de un solo clic.',
      ],
    },
    guiado: {
      enunciado: 'Crea **Volumen**: empieza en 5 y cada clic en "Bajar" resta 1.',
      codigo: `import { ___ } from "react";

export default function Volumen() {
  const [nivel, ___] = useState(___);
  return (
    <div>
      <p>{nivel}</p>
      <button ___={() => setNivel(nivel - 1)}>Bajar</button>
    </div>
  );
}`,
      huecos: [
        { ok: ['useState'], pista: 'La función de React para guardar estado.' },
        { ok: ['setNivel'], pista: 'La que cambia nivel: set y el nombre con mayúscula.' },
        { ok: ['5'], pista: 'El valor con el que empieza.' },
        { ok: ['onClick'], pista: 'El evento del clic, con C mayúscula.' },
      ],
    },
  },

  'fe-8': {
    corto: 'Listas con map y key',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un molde que se repite',
        codigo: `const frutas = ["kiwi", "pera"];

frutas.map((f) => <li>{f}</li>);
// [<li>kiwi</li>, <li>pera</li>]`,
        subtitulos: [
          'Tienes una lista de datos y quieres una línea en pantalla por cada uno.',
          'map convierte cada dato en un trozo de JSX.',
          'React sabe pintar el array de elementos que sale.',
        ],
      },
      {
        titulo: 'map dentro del JSX',
        codigo: `export default function Invitados({ personas }) {
  return (
    <ol>
      {personas.map((p) => (
        <li key={p.dni}>{p.nombre}</li>
      ))}
    </ol>
  );
}`,
        subtitulos: [
          'Las llaves abren JavaScript en mitad del JSX.',
          '(p) => ( ... ) devuelve el JSX sin escribir return.',
          'p es cada elemento del array: pintas lo que quieras de él.',
          'La etiqueta de la lista va fuera del map; los <li>, dentro.',
        ],
      },
      {
        titulo: 'key: el carné de cada elemento',
        codigo: `const personas = [
  { dni: "A1", nombre: "Ana" },
  { dni: "B2", nombre: "Leo" },
];

<li key={p.dni}>{p.nombre}</li>`,
        subtitulos: [
          'key es un nombre único para cada elemento de la lista.',
          'Con ella React sabe cuál se añadió, se movió o se borró.',
          'Usa el identificador de tus datos: algo que no cambie.',
          'La key no se ve en pantalla.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `{personas.map((p) => {
  <li key={p.dni}>{p.nombre}</li>   // mal: falta return
})}

{personas.map((p) => <li>{p.nombre}</li>)}  // falta key

{personas.map((p) => <li key={p.dni}>{p.nombre}</li>)}`,
        subtitulos: [
          'El error más común: llaves en la flecha sin return. La lista sale vacía y sin error.',
          'Sin key, React avisa en la consola.',
          'No pintes el objeto entero ({p}): React da error. Pinta sus campos.',
        ],
      },
    ],
    traza: {
      codigo: `function Compra({ cosas }) {
  return (
    <ul>
      {cosas.map((c) => (
        <li key={c.codigo}>{c.nombre}</li>
      ))}
    </ul>
  );
}
// cosas: [{ codigo: 7, nombre: "Leche" }, { codigo: 9, nombre: "Pan" }]`,
      pasos: [
        { l: 3, m: [['cosas', '2 objetos']], nota: 'Se abre la lista. Dentro irán los elementos.' },
        { l: 4, m: [['cosas', '2 objetos']], nota: 'map va a pasar por cada objeto de cosas.' },
        { l: 5, m: [['c', 'Leche'], ['key', '7']], nota: 'Primera vuelta: un <li> con el nombre y su key.' },
        { l: 5, m: [['c', 'Pan'], ['key', '9']], nota: 'Segunda vuelta: otro <li>.' },
        { l: null, m: [['elementos', '2']], s: '• Leche\n• Pan', nota: 'React pinta los dos. La key no aparece en la pantalla.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál es la mejor key para una lista de pedidos que se puede reordenar?',
      opciones: ['La posición en la lista', 'El id de cada pedido', 'Un número al azar en cada pintado'],
      correcta: 1,
      porque: [
        'Al reordenar, la posición cambia y React confunde unos con otros.',
        'Eso es: es único y siempre es el mismo para el mismo pedido.',
        'Si cambia en cada pintado, React cree que todos son nuevos.',
      ],
    },
    guiado: {
      enunciado: 'Crea **Ranking**: recibe jugadores ([{ id, apodo }]) y pinta una lista numerada con sus apodos.',
      codigo: `export default function Ranking({ jugadores }) {
  return (
    <ol>
      {jugadores.___((j) => (
        <li ___={j.___}>{j.___}</li>
      ))}
    </ol>
  );
}`,
      huecos: [
        { ok: ['map'], pista: 'El método que convierte cada dato en un elemento.' },
        { ok: ['key'], pista: 'El atributo que identifica cada elemento de la lista.' },
        { ok: ['id'], pista: 'El campo único de cada jugador.' },
        { ok: ['apodo'], pista: 'El campo que quieres que se lea.' },
      ],
    },
  },

  'fe-9': {
    corto: 'useEffect y cargar datos',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: primero pintar, luego pedir',
        codigo: `1. Se pinta el componente  ->  "Cargando..."
2. useEffect pide los datos
3. Llegan los datos        ->  se guardan en el estado
4. React vuelve a pintar   ->  la lista`,
        subtitulos: [
          'Los datos tardan, pero la pantalla tiene que enseñar algo ya.',
          'useEffect ejecuta código después de pintar: es el sitio para pedir datos.',
          'Al guardar los datos en el estado, React vuelve a pintar solo.',
        ],
      },
      {
        titulo: 'La forma de useEffect',
        codigo: `useEffect(() => {
  fetch("/api/noticias")
    .then((res) => res.json())
    .then((datos) => setNoticias(datos));
}, []);`,
        subtitulos: [
          'Recibe dos cosas: una función y un array de dependencias.',
          '[] significa: ejecútalo solo una vez, al aparecer.',
          '.then dice qué hacer cuando llegue cada cosa: como await, escrito de otra forma.',
        ],
      },
      {
        titulo: 'Cargando y después la lista',
        codigo: `const [equipos, setEquipos] = useState([]);
// ... aquí va el useEffect
if (equipos.length === 0) {
  return <p>Cargando...</p>;
}
return (
  <ol>
    {equipos.map((e) => <li key={e.sigla}>{e.ciudad}</li>)}
  </ol>
);`,
        subtitulos: [
          'El estado empieza como array vacío: así length es 0 y map no falla.',
          'Mientras está vacío, se pinta el aviso de carga.',
          'Cuando hay datos, el if ya no se cumple y se pinta la lista.',
          'En un proyecto real se guarda además un estado de error.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `useEffect(() => {
  fetch("/api/noticias")
    .then((res) => res.json())
    .then((datos) => setNoticias(datos));
});          // mal: sin [] pide sin parar

useEffect(async () => { /* ... */ }, []);  // mal`,
        subtitulos: [
          'El error más común: olvidar el []. Cada respuesta repinta y cada pintado vuelve a pedir.',
          'La función de useEffect no puede ser async: usa .then o crea una async dentro.',
          'Otro clásico: useState() sin valor, y length falla porque es undefined.',
        ],
      },
    ],
    traza: {
      codigo: `function Mensajes() {
  const [mensajes, setMensajes] = useState([]);
  useEffect(() => {
    fetch("/api/mensajes")
      .then((res) => res.json())
      .then((datos) => setMensajes(datos));
  }, []);
  if (mensajes.length === 0) return <p>Cargando...</p>;
  return <p>Tienes {mensajes.length} mensajes</p>;
}`,
      pasos: [
        { l: 2, m: [['mensajes', '[]']], nota: 'Primer pintado: el estado es una lista vacía.' },
        { l: 8, m: [['mensajes', '[]']], s: 'Cargando...', nota: 'Como está vacía, se pinta el aviso.' },
        { l: 4, m: [['mensajes', '[]'], ['petición', 'en camino']], s: 'Cargando...', nota: 'Ya pintado, se ejecuta el efecto y pide los datos.' },
        { l: 6, m: [['datos', '3 mensajes']], s: 'Cargando...', nota: 'Llegan los datos y se guardan con setMensajes.' },
        { l: 2, m: [['mensajes', '3 mensajes']], s: 'Cargando...', nota: 'El estado cambió: React vuelve a ejecutar el componente.' },
        { l: 9, m: [['mensajes', '3 mensajes']], s: 'Tienes 3 mensajes', nota: 'El if ya no se cumple. Gracias al [], no vuelve a pedir.' },
      ],
    },
    quiz: {
      pregunta: 'useEffect(() => { ... }, [id]);  ¿Cuándo se ejecuta?',
      opciones: ['Solo la primera vez', 'Al aparecer y cada vez que cambia id', 'Solo cuando tú lo llamas'],
      correcta: 1,
      porque: [
        'Eso sería con [] vacío.',
        'Eso es: las dependencias dicen cuándo repetirlo.',
        'No se llama a mano: React lo ejecuta después de pintar.',
      ],
    },
    guiado: {
      enunciado: 'Crea **Paises**: pide /api/paises una sola vez y pinta sus nombres; mientras, "Cargando...".',
      codigo: `function Paises() {
  const [paises, setPaises] = useState(___);

  ___(() => {
    fetch("/api/paises")
      .then((res) => res.___())
      .then((datos) => ___(datos));
  }, []);

  if (paises.length === 0) return <p>Cargando...</p>;
  return <ul>{paises.map((x) => <li key={x.sigla}>{x.pais}</li>)}</ul>;
}`,
      huecos: [
        { ok: ['[]'], pista: 'El estado empieza como una lista vacía.' },
        { ok: ['useEffect'], pista: 'El hook que ejecuta código después de pintar.' },
        { ok: ['json'], pista: 'El método que convierte la respuesta en un objeto.' },
        { ok: ['setPaises'], pista: 'La función que guarda en el estado paises.' },
      ],
    },
  },

  'fe-10': {
    corto: 'Formularios controlados',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: React sabe lo que escribes',
        codigo: `const [color, setColor] = useState("");

<input
  value={color}
  onChange={(e) => setColor(e.target.value)}
/>`,
        subtitulos: [
          'Un input controlado guarda lo escrito en el estado.',
          'value: el input enseña lo que hay en el estado.',
          'onChange: cada tecla guarda el texto nuevo.',
          'e es el evento; e.target es el input; e.target.value, lo escrito.',
        ],
      },
      {
        titulo: 'Enviar sin recargar',
        codigo: `function aplicar(e) {
  e.preventDefault();   // no recargues la página
  console.log(color);
}

<form onSubmit={aplicar}>
  {/* aquí va el input */}
  <button type="submit">Pintar</button>
</form>`,
        subtitulos: [
          'El formulario se envía al pulsar su botón o la tecla Enter.',
          'Por su cuenta, el navegador recarga la página al enviar.',
          'preventDefault lo evita y tu app sigue como estaba.',
          'onSubmit={aplicar}, sin paréntesis: pasas la función.',
        ],
      },
      {
        titulo: 'Avisar al padre',
        codigo: `export default function Firma({ onFirmar }) {
  const [nombre, setNombre] = useState("");

  function firmar(e) {
    e.preventDefault();
    onFirmar(nombre);
  }
  // ... el formulario
}

// <Firma onFirmar={(n) => console.log(n)} />`,
        subtitulos: [
          'El padre puede pasar una función como prop.',
          'El hijo la llama con el dato: así la información sube.',
          'El hijo no sabe qué hará el padre con ello; solo avisa.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `<input value={color} />       // mal: no deja escribir

function aplicar() {          // mal: sin preventDefault
  onElegir(color);            // la página se recarga
}

<form onSubmit={aplicar()}>   // mal: se llama al pintar`,
        subtitulos: [
          'El error más común: olvidar preventDefault. La página se recarga y se pierde el estado.',
          'value sin onChange deja el campo bloqueado.',
          'Pasa la función sin llamarla.',
        ],
      },
    ],
    traza: {
      codigo: `function Apodo({ onElegir }) {
  const [apodo, setApodo] = useState("");
  function enviar(e) {
    e.preventDefault();
    onElegir(apodo);
  }
  return (
    <form onSubmit={enviar}>
      <input value={apodo} onChange={(e) => setApodo(e.target.value)} />
      <button type="submit">Usar</button>
    </form>
  );
}`,
      pasos: [
        { l: 2, m: [['apodo', '""']], nota: 'El estado empieza como texto vacío.' },
        { l: 9, m: [['apodo', '"N"']], nota: 'Tecleas N: onChange guarda lo escrito y el input lo enseña.' },
        { l: 9, m: [['apodo', '"Neo"']], nota: 'Con cada tecla pasa lo mismo.' },
        { l: 8, m: [['apodo', '"Neo"'], ['evento', 'submit']], nota: 'Pulsas Usar: el formulario se envía y llama a enviar.' },
        { l: 4, m: [['apodo', '"Neo"'], ['recarga', 'evitada']], nota: 'preventDefault frena la recarga del navegador.' },
        { l: 5, m: [['onElegir recibe', '"Neo"']], nota: 'Avisa al padre con el texto.' },
      ],
    },
    quiz: {
      pregunta: 'El input tiene value={texto} pero no tiene onChange. Al teclear, ¿qué pasa?',
      opciones: ['Se escribe con normalidad', 'No cambia lo que se ve', 'Se recarga la página'],
      correcta: 1,
      porque: [
        'React mantiene el input igual que el estado, y el estado no cambia.',
        'Eso es: sin onChange nadie actualiza el estado.',
        'Recargar pasa al enviar un formulario sin preventDefault.',
      ],
    },
    guiado: {
      enunciado: 'Crea **Comentario**: guarda lo escrito y al enviar llama a onPublicar(opinion) sin recargar.',
      codigo: `export default function Comentario({ onPublicar }) {
  const [opinion, setOpinion] = useState("");

  function publicar(e) {
    e.___();
    onPublicar(opinion);
  }

  return (
    <form ___={publicar}>
      <input ___={opinion} onChange={(e) => setOpinion(e.target.___)} />
      <button type="submit">Publicar</button>
    </form>
  );
}`,
      huecos: [
        { ok: ['preventDefault'], pista: 'El método que evita lo que el navegador haría por su cuenta.' },
        { ok: ['onSubmit'], pista: 'El evento de enviar el formulario.' },
        { ok: ['value'], pista: 'El atributo que dice qué enseña el input.' },
        { ok: ['value'], pista: 'La propiedad con lo que hay escrito en el input.' },
      ],
    },
  },

  'fe-11': {
    corto: 'Servidor con Express',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un mostrador',
        codigo: `Navegador:  GET /api/menu        (quiero el menú)
Servidor:   200 {"plato":"sopa"}  (aquí tienes)`,
        subtitulos: [
          'Un servidor es como un mostrador: alguien pide y él responde.',
          'Cada petición tiene un método (GET es "dame") y una dirección.',
          'Node.js ejecuta JavaScript en el servidor; Express te ayuda a atender peticiones.',
        ],
      },
      {
        titulo: 'Crear la app y abrirla',
        codigo: `// Antes, en la terminal:  npm install express
const express = require("express");

const app = express();

app.listen(4000);   // atiende en el puerto 4000`,
        subtitulos: [
          'require("express") trae la librería.',
          'express() crea tu aplicación.',
          'listen la deja esperando peticiones en un puerto: la puerta del servidor.',
        ],
      },
      {
        titulo: 'Una ruta',
        codigo: `app.get("/api/estado", (req, res) => {
  res.json({ activo: true });
});

// http://localhost:4000/api/estado
// {"activo":true}`,
        subtitulos: [
          'app.get dice qué hacer cuando piden esa dirección.',
          'req es lo que llega; res es con lo que respondes.',
          'res.json convierte el objeto en JSON y lo envía.',
          'localhost significa "este mismo ordenador".',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `app.get("/api/estado", (req, res) => {
  return { activo: true };     // mal: nadie responde
});

app.get("api/estado", ...)     // mal: falta la /

// sin app.listen: el programa termina sin atender`,
        subtitulos: [
          'El error más común: devolver el objeto con return. El navegador se queda esperando.',
          'La ruta empieza siempre por /.',
          'Sin listen no hay servidor: el programa se acaba enseguida.',
        ],
      },
    ],
    traza: {
      codigo: `const express = require("express");
const app = express();

app.get("/api/menu", (req, res) => {
  res.json({ plato: "sopa", precio: 5 });
});

app.listen(8080, () => {
  console.log("Abierto en el 8080");
});`,
      pasos: [
        { l: 1, m: [['express', 'la librería']], nota: 'Carga Express, instalado antes con npm.' },
        { l: 2, m: [['app', 'tu servidor']], nota: 'Crea la aplicación.' },
        { l: 4, m: [['rutas', 'GET /api/menu']], nota: 'Apunta la ruta. La función de dentro todavía no se ejecuta.' },
        { l: 8, m: [['rutas', 'GET /api/menu'], ['puerto', '8080']], nota: 'Empieza a escuchar en el puerto 8080.' },
        { l: 9, m: [['puerto', '8080']], s: 'Abierto en el 8080', nota: 'Aviso en la terminal. El programa se queda esperando.' },
        { l: 5, m: [['petición', 'GET /api/menu'], ['código', '200']], s: '{"plato":"sopa","precio":5}', nota: 'Llega una petición: ahora sí se ejecuta la función y responde.' },
      ],
    },
    quiz: {
      pregunta: 'El servidor escucha en el 4000 y tiene app.get("/api/estado", ...). ¿Qué dirección abres?',
      opciones: ['http://localhost:4000/api/estado', 'http://localhost/api/estado:4000', 'http://api/estado:4000'],
      correcta: 0,
      porque: [
        'Eso es: máquina, dos puntos y puerto, y después la ruta.',
        'El puerto va pegado a localhost, no al final.',
        'api no es el nombre de tu ordenador; es parte de la ruta.',
      ],
    },
    guiado: {
      enunciado: 'Crea un servidor que en **GET /api/curso** responda { nombre: "Node" } y escuche en el puerto 5000.',
      codigo: `const express = ___("express");
const app = ___();

app.___("/api/curso", (req, res) => {
  res.___({ nombre: "Node" });
});

app.___(5000);`,
      huecos: [
        { ok: ['require'], pista: 'La función de Node para traer una librería.' },
        { ok: ['express'], pista: 'Llama a lo que acabas de importar.' },
        { ok: ['get'], pista: 'El método para peticiones de tipo "dame".' },
        { ok: ['json'], pista: 'El método de res que envía un objeto.' },
        { ok: ['listen'], pista: 'El método que deja el servidor escuchando.' },
      ],
    },
  },

  'fe-12': {
    corto: 'Parámetros y 404',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un hueco en la dirección',
        codigo: `Ruta:      /api/libros/:id

Petición:  /api/libros/7    ->  req.params.id = "7"
Petición:  /api/libros/42   ->  req.params.id = "42"`,
        subtitulos: [
          'No haces una ruta por cada libro: haces una con un hueco.',
          'Los dos puntos de :id marcan el hueco.',
          'Lo que venga ahí llega en req.params.id, siempre como texto.',
        ],
      },
      {
        titulo: 'Convertir y buscar',
        codigo: `const libros = [{ id: 7, titulo: "Momo" }];

Number("7");                       // 7, número
libros.find((l) => l.id === 7);    // el libro Momo
libros.find((l) => l.id === 99);   // undefined`,
        subtitulos: [
          'Number convierte el texto "7" en el número 7.',
          'find devuelve el primer elemento que cumple la condición.',
          'Si ninguno cumple, devuelve undefined.',
        ],
      },
      {
        titulo: 'Responder 404 si no está',
        codigo: `app.get("/api/libros/:id", (req, res) => {
  const buscado = Number(req.params.id);
  const libro = libros.find((l) => l.id === buscado);
  if (!libro) {
    return res.status(404).json({ error: "No lo tenemos" });
  }
  res.json(libro);
});`,
        subtitulos: [
          'El código de estado dice cómo fue: 200 bien, 404 no existe.',
          '!libro significa "no hay libro".',
          'res.status(404) pone el código y .json envía el mensaje.',
          'return sale de la función: así no respondes dos veces.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `libros.find((l) => l.id === req.params.id);
// mal: 7 === "7" es false

if (!libro) {
  res.status(404).json({ error: "..." });  // falta return
}
res.json(libro);   // intenta responder otra vez`,
        subtitulos: [
          'El error más común: comparar número con texto. Con === nunca son iguales y todo da 404.',
          'Sin return se responde dos veces y Node protesta: las cabeceras ya se enviaron.',
          'Convierte primero y compara después.',
        ],
      },
    ],
    traza: {
      codigo: `const pelis = [{ id: 3, titulo: "Up" }];

app.get("/api/pelis/:id", (req, res) => {
  const buscada = Number(req.params.id);
  const peli = pelis.find((p) => p.id === buscada);
  if (!peli) {
    return res.status(404).json({ error: "No existe" });
  }
  res.json(peli);
});`,
      pasos: [
        { l: 3, m: [['petición', 'GET /api/pelis/3'], ['req.params.id', '"3"']], nota: 'Llega una petición y el 3 cae en el hueco, como texto.' },
        { l: 4, m: [['buscada', '3']], nota: 'Number lo convierte en número.' },
        { l: 5, m: [['peli', '{ id: 3, titulo: "Up" }']], nota: 'find la encuentra.' },
        { l: 9, m: [['código', '200']], s: '{"id":3,"titulo":"Up"}', nota: 'No entra en el if: responde con la película.' },
        { l: 5, m: [['petición', 'GET /api/pelis/8'], ['peli', 'undefined']], nota: 'Otra petición, con un 8: no hay ninguna.' },
        { l: 7, m: [['código', '404']], s: '{"error":"No existe"}', nota: 'Responde 404 y return corta aquí.' },
      ],
    },
    quiz: {
      pregunta: 'Con la ruta /api/salas/:id y la petición /api/salas/15, ¿qué vale req.params.id?',
      opciones: ['El número 15', 'El texto "15"', 'El texto ":id"'],
      correcta: 1,
      porque: [
        'Todo lo que llega en la dirección es texto.',
        'Eso es. Si lo comparas con números, conviértelo.',
        ':id es el nombre del hueco; llega lo que pusieron en él.',
      ],
    },
    guiado: {
      enunciado: 'Con un array **mascotas** ya creado, completa **GET /api/mascotas/:id** con 404 si no existe.',
      codigo: `app.get("/api/mascotas/___", (req, res) => {
  const numero = ___(req.params.id);
  const mascota = mascotas.___((m) => m.id === numero);
  if (!mascota) {
    return res.___(404).json({ error: "No está" });
  }
  res.___(mascota);
});`,
      huecos: [
        { ok: [':id'], pista: 'El hueco de la ruta: dos puntos y su nombre.' },
        { ok: ['Number', 'parseInt'], pista: 'La función que convierte un texto en número.' },
        { ok: ['find'], pista: 'El método que devuelve el primer elemento que cumple.' },
        { ok: ['status'], pista: 'El método que pone el código de estado.' },
        { ok: ['json'], pista: 'El método que envía un objeto como respuesta.' },
      ],
    },
  },

  'fe-13': {
    corto: 'POST y validación',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: entregar un formulario',
        codigo: `GET  /api/notas    ->  dame las notas

POST /api/notas    ->  crea esta nota
Content-Type: application/json
{ "titulo": "Comprar" }      <- el cuerpo`,
        subtitulos: [
          'GET pide cosas; POST envía datos para crear algo.',
          'Los datos viajan en el cuerpo de la petición, casi siempre en JSON.',
          'La cabecera Content-Type avisa de que es JSON.',
        ],
      },
      {
        titulo: 'Leer el cuerpo',
        codigo: `const app = express();
app.use(express.json());   // para leer JSON

app.post("/api/notas", (req, res) => {
  const { titulo } = req.body;   // "Comprar"
  // ...
});`,
        subtitulos: [
          'Express no lee el cuerpo por su cuenta.',
          'app.use(express.json()) se escribe una vez, antes de las rutas.',
          'Después, los datos están en req.body como un objeto.',
        ],
      },
      {
        titulo: 'Validar, guardar y responder 201',
        codigo: `app.post("/api/mensajes", (req, res) => {
  const { autor } = req.body;
  if (!autor || autor.trim().length === 0) {
    return res.status(400).json({ error: "¿Quién eres?" });
  }
  const mensaje = { id: mensajes.length + 1, autor };
  mensajes.push(mensaje);
  res.status(201).json(mensaje);
});`,
        subtitulos: [
          'Nunca te fíes de lo que llega: compruébalo antes de guardar.',
          '|| significa "o". trim quita los espacios de los lados.',
          '400: los datos están mal. 201: creado.',
          'push añade el elemento al final del array.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// Sin app.use(express.json()):
const { autor } = req.body;   // error: es undefined

mensajes.push(mensaje);       // mal: guardar antes
if (!mensaje.autor) { }       // de validar

res.json(mensaje);              // responde 200
res.status(201).json(mensaje);  // mejor: creado`,
        subtitulos: [
          'El error más común: olvidar express.json(). req.body no existe y el servidor da 500.',
          'Valida primero y guarda después.',
          'Al crear algo, responde 201.',
        ],
      },
    ],
    traza: {
      codigo: `app.use(express.json());
const notas = [];

app.post("/api/notas", (req, res) => {
  const { titulo } = req.body;
  if (!titulo) {
    return res.status(400).json({ error: "Sin título" });
  }
  const nota = { id: notas.length + 1, titulo };
  notas.push(nota);
  res.status(201).json(nota);
});`,
      pasos: [
        { l: 5, m: [['req.body', '{ titulo: "Pan" }'], ['titulo', '"Pan"']], nota: 'Llega un POST con JSON y se saca el título.' },
        { l: 6, m: [['titulo', '"Pan"']], nota: 'Hay título: no entra en el if.' },
        { l: 9, m: [['nota', '{ id: 1, titulo: "Pan" }']], nota: 'Crea la nota con el siguiente número.' },
        { l: 10, m: [['notas', '1 nota']], nota: 'La guarda en el array.' },
        { l: 11, m: [['código', '201']], s: '{"id":1,"titulo":"Pan"}', nota: 'Responde "creado" con la nota nueva.' },
        { l: 7, m: [['req.body', '{}'], ['código', '400'], ['notas', '1 nota']], s: '{"error":"Sin título"}', nota: 'Otro POST sin título: responde 400 y no guarda nada.' },
      ],
    },
    quiz: {
      pregunta: 'Alguien envía un POST sin un dato obligatorio. ¿Qué código respondes?',
      opciones: ['201', '400', '404'],
      correcta: 1,
      porque: [
        '201 significa "creado", y no has creado nada.',
        'Eso es: 400 dice que la petición viene mal.',
        '404 es "eso no existe", no "faltan datos".',
      ],
    },
    guiado: {
      enunciado: 'Completa **POST /api/comentarios**: si falta mensaje, 400; si está, guárdalo y responde 201.',
      codigo: `app.use(express.___());
const comentarios = [];

app.post("/api/comentarios", (req, res) => {
  const { mensaje } = req.___;
  if (!mensaje) {
    return res.status(___).json({ error: "Falta el mensaje" });
  }
  const nuevo = { id: comentarios.length + 1, mensaje };
  comentarios.___(nuevo);
  res.status(___).json(nuevo);
});`,
      huecos: [
        { ok: ['json'], pista: 'El formato en que llegan los datos.' },
        { ok: ['body'], pista: 'El "cuerpo" de la petición, en inglés.' },
        { ok: ['400'], pista: 'El código de "tus datos están mal".' },
        { ok: ['push'], pista: 'El método que añade al final de un array.' },
        { ok: ['201'], pista: 'El código de "creado".' },
      ],
    },
  },

  'fe-14': {
    corto: 'package.json',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la ficha del proyecto',
        codigo: `{
  "name": "mi-bot",
  "version": "0.1.0"
}`,
        subtitulos: [
          'package.json es la ficha de tu proyecto de Node: cómo se llama y qué necesita.',
          'Se escribe en JSON: llaves, nombres entre comillas dobles, dos puntos y valor.',
          'Entre un dato y el siguiente va una coma.',
        ],
      },
      {
        titulo: 'scripts: atajos para tus comandos',
        codigo: `{
  "scripts": {
    "start": "node bot.js",
    "dev": "node --watch bot.js",
    "test": "node --test"
  }
}`,
        subtitulos: [
          'Un script es un comando guardado con un nombre corto.',
          'npm start y npm test van directos; los demás con npm run, como npm run dev.',
          '--watch reinicia el programa cada vez que guardas un archivo.',
        ],
      },
      {
        titulo: 'dependencies: lo que necesitas',
        codigo: `{
  "dependencies": {
    "dotenv": "^16.4.5"
  }
}

// npm install   descarga todo en node_modules
// ^16.4.5       vale 16.5.0, pero no 17.0.0`,
        subtitulos: [
          'dependencies es la lista de librerías que tu app necesita para funcionar.',
          'npm install las descarga; node_modules nunca se sube a git.',
          'El ^ permite versiones más nuevas sin cambiar el primer número.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `{
  'name': 'mi-bot',        // mal: comillas simples
  "version": "0.1.0",      // mal: no hay comentarios
  "scripts": {
    "start": "node bot.js",   // mal: coma que sobra
  }
}`,
        subtitulos: [
          'El error más común: una coma de más después del último dato.',
          'En JSON solo valen las comillas dobles y no hay comentarios.',
          'Si el archivo está mal escrito, npm se detiene con un error al leerlo.',
        ],
      },
    ],
    traza: {
      titulo: 'Léelo como lo lee npm',
      codigo: `{
  "name": "recetario",
  "version": "2.0.0",
  "scripts": {
    "start": "node app.js"
  },
  "dependencies": {
    "cors": "^2.8.5"
  }
}`,
      pasos: [
        { l: 2, m: [['nombre', 'recetario']], nota: 'Cómo se llama el proyecto.' },
        { l: 3, m: [['nombre', 'recetario'], ['versión', '2.0.0']], nota: 'La versión, con tres números separados por puntos.' },
        { l: 5, m: [['npm start', 'node app.js']], nota: 'Dentro de scripts: al escribir npm start se ejecuta ese comando.' },
        { l: 8, m: [['npm start', 'node app.js'], ['necesita', 'cors 2.8.5 o más, sin llegar a 3']], nota: 'Dentro de dependencies: lo que npm install tiene que descargar.' },
        { l: null, m: [['nombre', 'recetario'], ['npm start', 'node app.js']], nota: 'Con este archivo, cualquiera instala y arranca el proyecto.' },
      ],
    },
    quiz: {
      pregunta: 'Tienes un script llamado "dev". ¿Cómo lo ejecutas?',
      opciones: ['npm dev', 'npm run dev', 'node dev'],
      correcta: 1,
      porque: [
        'Sin run solo funcionan algunos nombres especiales, como start y test.',
        'Eso es: npm run seguido del nombre del script.',
        'node dev buscaría un archivo llamado dev, no el script.',
      ],
    },
    guiado: {
      enunciado: 'Completa el package.json de **mi-tienda**: arranca con node tienda.js y usa la librería cors.',
      codigo: `{
  "___": "mi-tienda",
  "version": "0.2.0",
  "___": {
    "___": "node tienda.js",
    "dev": "node ___ tienda.js"
  },
  "___": {
    "cors": "^2.8.5"
  }
}`,
      huecos: [
        { ok: ['name'], pista: '"Nombre", en inglés.' },
        { ok: ['scripts'], pista: 'El bloque de atajos de comandos, en plural.' },
        { ok: ['start'], pista: 'El script que se ejecuta con npm start.' },
        { ok: ['--watch'], pista: 'La opción de node que reinicia al guardar (con dos guiones).' },
        { ok: ['dependencies'], pista: 'El bloque de librerías, en inglés y en plural.' },
      ],
    },
  },
};
