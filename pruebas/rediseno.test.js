// Rediseño: los colores base se leen en claro y en oscuro, y la letra es la nueva.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const leer = (f) => fs.readFileSync(path.join(__dirname, '..', 'public', f), 'utf8').replace(/\r\n/g, '\n');
const variables = (css) => Object.fromEntries([...css.matchAll(/(--[\w-]+):\s*(#[0-9a-fA-F]{6})\b/g)].map((m) => [m[1], m[2]]));
const bloque = (css, selector) => css.slice(css.indexOf(selector), css.indexOf('\n}', css.indexOf(selector)));
const OSCURO = variables(bloque(leer('styles.css'), ':root {'));
const CLARO = { ...OSCURO, ...variables(bloque(leer('tema.css'), ':root[data-tema="claro"] {')) };

const luz = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  .reduce((suma, v, i) => suma + v * [0.2126, 0.7152, 0.0722][i], 0);
const contraste = (a, b) => {
  const [alto, bajo] = [luz(a), luz(b)].sort((x, y) => y - x);
  return (alto + 0.05) / (bajo + 0.05);
};

for (const [tema, v] of [['oscuro', OSCURO], ['claro', CLARO]]) {
  test(`tema ${tema}: todo texto de color se lee sobre el fondo y las tarjetas (4.5:1)`, () => {
    for (const texto of ['--texto', '--gris', '--amarillo', '--amarillo-2', '--azul', '--azul-texto', '--rojo-texto', '--pista', '--racha']) {
      for (const fondo of ['--fondo', '--papel', '--papel-2']) {
        const c = contraste(v[texto], v[fondo]);
        assert.ok(c >= 4.5, `${texto} sobre ${fondo}: ${c.toFixed(2)}`);
      }
    }
  });
  test(`tema ${tema}: el texto se lee sobre los botones y los rellenos`, () => {
    for (const [texto, fondo] of [['--boton-texto', '--boton'], ['--boton-texto', '--boton-activo'], ['--texto', '--boton-suave'],
      ['--boton-texto', '--racha-fondo'], ['--negro', '--amarillo'], ['--negro', '--azul'], ['--rojo-texto', '--rojo-claro'],
      ['--texto', '--amarillo-claro'], ['--texto', '--azul-claro']]) {
      const c = contraste(v[texto], v[fondo]);
      assert.ok(c >= 4.5, `${texto} sobre ${fondo}: ${c.toFixed(2)}`);
    }
  });
}

test('los colores pedidos son los pedidos', () => {
  const pedidos = (v) => ['--fondo', '--papel', '--texto', '--gris', '--boton', '--boton-texto'].map((k) => v[k]);
  assert.deepEqual(pedidos(OSCURO), ['#160C2B', '#2A1C4B', '#F6F3FF', '#C1B6E3', '#FFC91F', '#1B1030']);
  assert.deepEqual(pedidos(CLARO), ['#EFEBFF', '#FFFFFF', '#1B1030', '#5B4F78', '#FFC91F', '#1B1030']);
  assert.deepEqual(['--nivel-a', '--nivel-b1', '--nivel-b2', '--nivel-c1'].map((k) => OSCURO[k]), ['#5A31F4', '#C9157A', '#FF5A1F', '#FFC91F']);
});

test('la letra es Gabarito y el código JetBrains Mono, pedidas solo a Google Fonts', () => {
  assert.match(leer('index.html'), /fonts\.googleapis\.com\/css2\?family=Gabarito:wght@400\.\.900&family=JetBrains\+Mono/);
  const css = leer('styles.css');
  assert.match(css, /--font: "Gabarito"/);
  assert.match(css, /--display: "Gabarito"/);
  assert.match(css, /--mono: "JetBrains Mono"/);
});

test('el menú enseña las diez secciones pedidas y Mundos abre las otras diez', () => {
  const js = leer('espacio.js');
  const rail = js.match(/const railIds = \[([^\]]+)\]/)[1].match(/\w+/g);
  const secciones = [...js.match(/const destinations = \[([\s\S]*?)\n {2}\];/)[1].matchAll(/\['(\w+)','([^']+)','([^']+)'\]/g)].map((m) => m.slice(1));
  const titulo = (id) => secciones.find(([s]) => s === id)[1];
  assert.deepEqual(rail.map(titulo), ['Mi día', 'Mi ruta', 'Aprender', 'Practicar', 'Proyectos', 'Repasar', 'Profesor', 'Mundos', 'Apuntes', 'Estadísticas']);
  const { MUNDOS, pintar } = require('../public/mundos');
  assert.deepEqual(MUNDOS.map(([id]) => titulo(id)).sort(), ['Arquitectura', 'Aventura', 'Colombia', 'Empresa virtual', 'Entrevistas', 'Ingeniería de Software',
    'Inglés', 'Inglés para niños', 'Las 7 habilidades', 'Pagos y Google'].sort());
  const html = pintar(secciones);
  const { existe } = require('../public/rutas');
  for (const [id] of MUNDOS) {
    assert.ok(html.includes(`href="#/${id}"`), id);
    assert.ok(existe(id), id);
  }
  assert.ok(!pintar(secciones, { calma: true }).includes('#/aventura'), 'con los juegos ocultos, Aventura no aparece');
  assert.ok(existe('mundos'));
  assert.match(leer('lessons-ui.js'), /href="#\/recursos"/, 'Recursos está dentro de Aprender');
});
