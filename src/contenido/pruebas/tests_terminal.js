// Pruebas de la ruta de la terminal. Se ejecutan en una terminal simulada (ver terminal_simulada.js).
// `disco` son los archivos de partida, desde la carpeta personal. `v` deja mirar cómo quedó todo al final.
const terminal = (t) => ({ lang: 'terminal', ...t });
const L = (...l) => l.join('\n') + '\n';
const LOG = L(
  '09:00 inicio del servidor', '09:01 usuario marta entra', '09:03 pago aceptado', '09:04 Error de conexión con el banco',
  '09:05 reintento', '09:06 pago aceptado', '09:10 usuario leo entra', '09:12 ERROR: pago rechazado',
  '09:15 usuario leo sale', '09:20 copia terminada', '09:30 usuario marta sale', '09:31 servidor en espera',
);
const VENTAS = [['teclado', 7], ['ratón', 4], ['monitor', 9], ['cable', 2], ['funda', 6]];
// Mezcladas: ninguna queda junto a otra igual por casualidad, así que hay que ordenar antes de contar.
const VENTAS_CSV = L(...Array.from({ length: 9 }, (_, i) => VENTAS.filter(([, n]) => i < n).map(([p]) => `2026-03-0${i + 1},${p},${i % 2 ? 'Quito' : 'Lima'}`)).flat());
const DESCARGAS = {
  'descargas/factura.pdf': 'factura', 'descargas/a.tmp': 'x', 'descargas/notas.tmp.txt': 'importante', 'descargas/musica/tema.mp3': 'la la',
  'descargas/musica/b.tmp': 'x', 'descargas/musica/disco 2/c.tmp': 'x', 'descargas/vieja/algo.txt': 'viejo', 'descargas/vieja/mas/otro.txt': 'viejo',
};
const linea = (v, l) => v.salida.split('\n').includes(l);

module.exports = {
  'term-1': terminal({
    disco: { 'proyectos/tienda/leeme.txt': 'La tienda\n', 'proyectos/tienda/precios.csv': 'teclado,30\n', 'proyectos/tienda/.env.ejemplo': 'CLAVE=\n', 'proyectos/blog/': null, 'fotos/': null },
    verify: (v) => [
      ['terminas dentro de proyectos/tienda', () => v.carpeta === '~/proyectos/tienda'],
      ['se ve la ruta completa', () => linea(v, '/home/ana/proyectos/tienda')],
      ['se ven los archivos, también el oculto', () => ['.env.ejemplo', 'leeme.txt', 'precios.csv'].every((n) => v.salida.includes(n))],
      ['se ven los detalles', () => /^-rw-r--r-- .*leeme\.txt$/m.test(v.salida)],
    ],
  }),
  'term-2': terminal({
    verify: (v) => [
      ['existen las carpetas web, web/css y web/img/iconos', () => ['web', 'web/css', 'web/img/iconos'].every(v.esCarpeta)],
      ['web/index.html existe y está vacío', () => v.lee('web/index.html') === ''],
      ['web/css/estilos.css existe y está vacío', () => v.lee('web/css/estilos.css') === ''],
      ['no hay nada de más', () => v.hay('.').join() === 'web' && v.hay('web').join() === 'css,img,index.html'],
    ],
  }),
  'term-3': terminal({
    disco: { 'informe.txt': 'Ventas de marzo\n', 'borrador.txt': 'Idea nueva\n', 'fotos/playa.jpg': 'mar', 'fotos/viaje/monte.jpg': 'monte' },
    verify: (v) => [
      ['informe.txt está en copias', () => v.lee('copias/informe.txt') === 'Ventas de marzo\n'],
      ['la carpeta fotos está entera en copias', () => v.lee('copias/fotos/playa.jpg') === 'mar' && v.lee('copias/fotos/viaje/monte.jpg') === 'monte'],
      ['los originales siguen en su sitio', () => v.existe('informe.txt') && v.existe('fotos/viaje/monte.jpg')],
      ['borrador.txt ahora se llama propuesta.txt', () => v.lee('propuesta.txt') === 'Idea nueva\n' && !v.existe('borrador.txt')],
    ],
  }),
  'term-4': terminal({
    disco: { 'registro.log': LOG },
    verify: (v) => [
      ['se ve cuántas líneas tiene (12)', () => /^\s*12( registro\.log)?$/m.test(v.salida)],
      ['se ven las 3 primeras', () => LOG.split('\n').slice(0, 3).every((l) => linea(v, l))],
      ['se ven las 2 últimas', () => LOG.split('\n').slice(10, 12).every((l) => linea(v, l))],
      ['no se muestra el archivo entero', () => LOG.split('\n').slice(3, 10).every((l) => !v.salida.includes(l))],
    ],
  }),
  'term-5': terminal({
    disco: {
      'registro.log': LOG, 'src/carrito.js': 'const total = calcularTotal(lineas);\n', 'src/util/precios.js': 'function calcularTotal(l) {}\n', 'src/util/fechas.js': 'function hoy() {}\n', 'src/leeme.md': 'La tienda\n',
    },
    verify: (v) => [
      ['salen las dos líneas de error, con su número', () => linea(v, '4:09:04 Error de conexión con el banco') && linea(v, '8:09:12 ERROR: pago rechazado')],
      ['no salen líneas sin error', () => !v.salida.includes('inicio del servidor')],
      ['sale cuántas líneas hablan de pago (3)', () => /^\s*3$/m.test(v.salida)],
      ['salen los dos archivos con calcularTotal, solo por su nombre', () => /^(\.\/)?src\/carrito\.js$/m.test(v.salida) && /^(\.\/)?src\/util\/precios\.js$/m.test(v.salida)],
    ],
  }),
  'term-6': terminal({
    disco: DESCARGAS,
    verify: (v) => [
      ['se muestra la lista de archivos .tmp antes de borrarlos', () => ['a.tmp', 'musica/b.tmp', 'musica/disco 2/c.tmp'].every((n) => v.salida.includes(n))],
      ['no queda ningún .tmp', () => !['a.tmp', 'musica/b.tmp', 'musica/disco 2/c.tmp'].some((n) => v.existe(`descargas/${n}`))],
      ['la carpeta vieja ya no está', () => !v.existe('descargas/vieja')],
      ['lo demás sigue igual, también notas.tmp.txt', () => ['factura.pdf', 'notas.tmp.txt', 'musica/tema.mp3'].every((n) => v.lee(`descargas/${n}`) === DESCARGAS[`descargas/${n}`])],
    ],
  }),
  'term-7': terminal({
    disco: { 'enero.txt': 'luz 40\nagua 20\n', 'febrero.txt': 'luz 38\ngas 15\n', 'diario.txt': 'Lunes: empezar\n' },
    verify: (v) => [
      ['gastos.txt tiene enero y después febrero', () => v.lee('gastos.txt') === 'luz 40\nagua 20\nluz 38\ngas 15\n'],
      ['diario.txt conserva lo que tenía y suma la línea nueva', () => v.lee('diario.txt') === 'Lunes: empezar\nGastos revisados\n'],
      ['aviso.txt tiene solo su línea', () => v.lee('aviso.txt') === 'Falta marzo\n'],
      ['enero.txt y febrero.txt no cambian', () => v.lee('enero.txt') === 'luz 40\nagua 20\n' && v.lee('febrero.txt') === 'luz 38\ngas 15\n'],
    ],
  }),
  'term-8': terminal({
    disco: { 'ventas.csv': VENTAS_CSV },
    verify: (v) => {
      const top = (v.lee('top.txt') || '').trim().split('\n').map((l) => l.trim().replace(/\s+/g, ' '));
      return [
        ['top.txt existe', () => v.existe('top.txt')],
        ['tiene 3 líneas', () => top.length === 3],
        ['son los más vendidos, de más a menos, con su cuenta', () => top.join() === '9 monitor,7 teclado,6 funda'],
        ['ventas.csv no cambia', () => v.lee('ventas.csv') === VENTAS_CSV],
      ];
    },
  }),
  'term-9': terminal({
    disco: { 'publicar.sh': '#!/usr/bin/env bash\necho "Publicado en la web"\n', 'clave.env': 'CLAVE=no-la-enseñes\n' },
    verify: (v) => [
      ['publicar.sh se puede ejecutar', () => (Number.parseInt(v.modo('publicar.sh'), 8) & 0o100) !== 0],
      ['el script se ha ejecutado', () => linea(v, 'Publicado en la web') && v.uso('./publicar.sh')],
      ['clave.env solo la lee y escribe su dueño (600)', () => v.modo('clave.env') === '600'],
      ['publicar.sh no lo puede cambiar cualquiera', () => (Number.parseInt(v.modo('publicar.sh'), 8) & 0o022) === 0],
    ],
  }),
  'term-10': terminal({
    disco: { 'clientes.txt': L('Marta', 'Leo', 'Inés', 'Omar', 'Sara', 'Hugo', 'Noa') },
    verify: (v) => [
      ['existe una carpeta llamada "Informe de marzo"', () => v.esCarpeta('Informe de marzo')],
      ['no se crearon carpetas sueltas', () => v.hay('.').join() === 'Informe de marzo,clientes.txt'],
      ['resumen.txt dice "Clientes: 7"', () => v.lee('Informe de marzo/resumen.txt') === 'Clientes: 7\n'],
      ['las líneas las cuenta la terminal', () => v.uso('wc') || v.uso('grep')],
    ],
  }),
  'term-11': terminal({
    disco: { 'notas/lunes.txt': 'correr\n', 'notas/martes.txt': '', 'notas/lista de compra.txt': 'pan\n', 'notas/viernes.txt': '', 'notas/foto.png': 'png' },
    verify: (v) => [
      ['respaldo tiene las notas con contenido, también la de los espacios', () => v.lee('respaldo/lunes.txt') === 'correr\n' && v.lee('respaldo/lista de compra.txt') === 'pan\n'],
      ['respaldo no tiene nada más', () => v.hay('respaldo').length === 2],
      ['avisa de las dos notas vacías', () => /^Vacío: .*martes\.txt$/m.test(v.salida) && /^Vacío: .*viernes\.txt$/m.test(v.salida)],
      ['no avisa de las que tienen contenido', () => !/Vacío: .*(lunes|compra)/.test(v.salida)],
      ['las notas originales siguen en su sitio', () => v.hay('notas').length === 5],
    ],
  }),
};
