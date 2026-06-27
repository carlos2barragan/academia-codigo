// Prepara el aislamiento de Windows (AppContainer) para ejecutar los ejercicios.
// Las apps encerradas no pueden leer casi nada del disco; para que Python y Java arranquen dentro,
// sus carpetas de instalación necesitan permiso de SOLO LECTURA para "ALL APPLICATION PACKAGES"
// (SID S-1-15-2-1), igual que Windows ya hace con C:\Program Files. Se puede ejecutar varias veces.
// Deshacer: icacls "<carpeta>" /remove *S-1-15-2-1
// Uso: npm run preparar-jaula
require('../src/servidor/config'); // lee JDK_HOME del .env
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

if (process.platform !== 'win32') {
  console.log('El aislamiento de Forja solo existe en Windows: no hay nada que preparar.');
  process.exit(0);
}

const SOLO_LECTURA = '*S-1-15-2-1:(OI)(CI)(RX)';

// La carpeta real de Python (base_prefix: la instalación, no un entorno virtual).
function carpetaPython() {
  for (const [cmd, pre] of [['py', ['-3']], ['python', []], ['python3', []]]) {
    try {
      const p = execFileSync(cmd, [...pre, '-c', 'import sys; print(sys.base_prefix)'], { encoding: 'utf8', windowsHide: true }).trim();
      if (p && fs.existsSync(p)) return p;
    } catch { /* probar el siguiente */ }
  }
  return null;
}

const jdk = process.env.JDK_HOME || path.join(os.homedir(), 'tools', 'jdk-21');
const carpetas = [['Python', carpetaPython()], ['JDK', fs.existsSync(jdk) ? jdk : null]];
let fallos = 0;
for (const [nombre, carpeta] of carpetas) {
  if (!carpeta) { console.log(`· ${nombre}: no está instalado; sus retos no se podrán ejecutar.`); continue; }
  try {
    execFileSync('icacls', [carpeta, '/grant', SOLO_LECTURA, '/C', '/Q'], { stdio: 'ignore', windowsHide: true });
    console.log(`✓ ${nombre}: ${carpeta} (solo lectura para las apps encerradas)`);
  } catch (e) {
    fallos++;
    console.log(`✗ ${nombre}: no se pudo dar el permiso en ${carpeta} (${e.message.split('\n')[0]})`);
  }
}
process.exit(fallos ? 1 : 0);
