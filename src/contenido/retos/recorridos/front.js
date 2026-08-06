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
};
