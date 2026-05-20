// Hace una copia de seguridad de cuentas y progreso en data/copias/. Uso: npm run copia
const { hacerCopia } = require('../src/servidor/datos');

const destino = hacerCopia({ forzar: true });
console.log(destino ? `Copia guardada en ${destino}` : 'Todavía no hay cuentas: no hay nada que copiar.');
