// Genera src/contenido/retos/trazas.json ejecutando de verdad cada ejemplo de "Míralo funcionar" de los
// recorridos en Python. Los demás lenguajes traen sus pasos escritos a mano (traza.pasos).
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { RECORRIDO } = require('../src/contenido/retos/recorrido');

const DESTINO = path.join(__dirname, '..', 'src', 'contenido', 'retos', 'trazas.json');
const python = process.platform === 'win32' ? ['py', ['-3']] : ['python3', []];

function trazar(entrada) {
  const salida = execFileSync(python[0], [...python[1], '-I', path.join(__dirname, 'trazar.py')], { input: JSON.stringify(entrada), encoding: 'utf8', maxBuffer: 50_000_000 });
  return JSON.parse(salida);
}

const generar = () => trazar(Object.fromEntries(Object.entries(RECORRIDO).filter(([, r]) => !r.traza.pasos).map(([id, r]) => [id, r.traza.codigo])));

if (require.main === module) {
  const t = generar();
  fs.writeFileSync(DESTINO, JSON.stringify(t) + '\n', 'utf8');
  console.log(`Trazas de ${Object.keys(t).length} ejemplos en ${path.relative(process.cwd(), DESTINO)}`);
}
module.exports = { generar, trazar };
