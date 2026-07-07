// Genera src/contenido/retos/trazas_pybase.json ejecutando de verdad cada ejemplo de "Míralo funcionar".
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { RECORRIDO } = require('../src/contenido/retos/recorrido');

const DESTINO = path.join(__dirname, '..', 'src', 'contenido', 'retos', 'trazas_pybase.json');
const python = process.platform === 'win32' ? ['py', ['-3']] : ['python3', []];

function generar() {
  const entrada = Object.fromEntries(Object.entries(RECORRIDO).map(([id, r]) => [id, r.traza.codigo]));
  const salida = execFileSync(python[0], [...python[1], '-I', path.join(__dirname, 'trazar.py')], { input: JSON.stringify(entrada), encoding: 'utf8' });
  return JSON.parse(salida);
}

if (require.main === module) {
  const t = generar();
  fs.writeFileSync(DESTINO, JSON.stringify(t) + '\n', 'utf8');
  console.log(`Trazas de ${Object.keys(t).length} ejemplos en ${path.relative(process.cwd(), DESTINO)}`);
}
module.exports = { generar };
