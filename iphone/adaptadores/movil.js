// Abrir Forja a la red de casa es cosa del ordenador.
module.exports = { hostValido: () => false, esLocal: () => true, activo: () => false, empezar() {}, apagar() {}, vista: () => ({ activo: false, direcciones: [], nombre: '' }) };
