// The browser uses the same texts for the listening and writing workshop.
const relatos = require('../../../public/lecturas-relatos');
const debates = require('../../../public/lecturas-debates');
module.exports = relatos.flatMap((relato, i) => [relato, debates[i]]);
