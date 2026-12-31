const lecturas = require('../lecturas_c1');

function recorrido(l, index) {
  const vocab = l.glosario;
  const titulos = ['Busca la idea central', 'Reconoce los matices', 'Relaciona indicios', 'El error más común'];
  const pautas = [
    'Antes de traducir, di quién habla, qué ocurre y qué cambia.',
    'Cambia la expresión por otra más tajante. ¿Se conserva el tono?',
    'Localiza otra oración que confirme o contradiga tu lectura.',
    'Que una opción repita palabras del texto no garantiza que respete su sentido.',
  ];
  const video = vocab.map(([en, es, ejemplo], i) => ({
    titulo: titulos[i], codigo: ejemplo,
    subtitulos: [en + ' · ' + es, pautas[i]],
  }));
  const opciones = [0, 1, 2].map(i => vocab[(index + i) % 3]);
  const objetivo = vocab[(index * 2) % 3];
  return {
    corto: l.titulo, min: 12, ejemplos: [], video,
    traza: {
      codigo: vocab.map(x => x[2]).join('\n'),
      titulo: 'Expresiones en otro contexto', rotulo: 'Vocabulario',
      pasos: vocab.map(([en, es], i) => ({
        l: i + 1, m: [['Expresión', en], ['Sentido', es]], nota: pautas[i],
      })).concat([{ l: null, m: [], nota: l.foco }]),
    },
    quiz: {
      pregunta: 'En este contexto, ¿qué significa “' + objetivo[0] + '”? ' + objetivo[2],
      opciones: opciones.map(x => x[1]), correcta: opciones.indexOf(objetivo),
      porque: opciones.map(x => x === objetivo ? 'Sí. ' + objetivo[2] : 'Ese sentido corresponde a “' + x[0] + '”.'),
    },
    guiado: {
      enunciado: 'Recupera las expresiones en inglés sin mirar el glosario.',
      codigo: vocab.map(([, es]) => es + ' → ___').join('\n'),
      huecos: vocab.map(([en]) => ({ ok: [en], pista: 'Empieza por ' + en[0] + ' y tiene ' + en.split(' ').length + ' palabra(s).' })),
    },
  };
}

module.exports = Object.fromEntries(lecturas.map((l, i) => ['ing-c1-' + l.id, recorrido(l, i)]));
