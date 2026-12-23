// Inglés para niños: estrellas y repaso de palabras, en db.ninos.
const { MUNDOS, JUEGOS, PALABRAS } = require('../contenido/ninos/mundos');
const { crearMapa, estrellasDe } = require('./mapa_juegos');

module.exports = { ...crearMapa('ninos', MUNDOS, JUEGOS, PALABRAS), estrellasDe };
