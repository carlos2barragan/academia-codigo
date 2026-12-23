// La aventura del código: estrellas y repaso de piezas de código, en db.aventura.
const { MUNDOS, JUEGOS, PIEZAS } = require('../contenido/aventura/mundos');
const { crearMapa } = require('./mapa_juegos');

module.exports = crearMapa('aventura', MUNDOS, JUEGOS, PIEZAS);
