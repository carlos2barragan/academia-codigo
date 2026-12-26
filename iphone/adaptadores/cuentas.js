// En el iPhone hay una sola persona y nada sale de él: no hace falta contraseña.
const datos = require('../../src/servidor/datos');
module.exports = {
  usuarioDe: () => datos.usuario(), hayCuentas: () => true, cerrarSesion() {}, cookieBorrada: '',
  usuarioValido: () => false, // no se crean cuentas ni se entra con ellas
};
