// Lección visual de índices (el formato está explicado en leccion-visual.js).
// Los planes son los de SQLite, comprobados. El SQL de los retos se revisa con reglas, no se ejecuta.
(() => {
  'use strict';
  const enNode = typeof module !== 'undefined';
  const { dato, proceso, casillas, pregunta } = (enNode ? require('./leccion-visual') : window.LeccionVisual).piezas;
  const sql = (texto) => [{ archivo: 'consulta.sql', lenguaje: 'sql', texto }];
  // Cambia el estado de varias casillas a la vez: pinta('t', [0, 1], 'apagado').
  const pinta = (id, cuales, estado) => Object.fromEntries(cuales.map((i) => [id + i, { estado }]));
  const TODAS = [0, 1, 2, 3, 4, 5, 6, 7];
  const tabla = (id, texto, n) => ({ cubre: Array.from({ length: n }, (_, i) => id + i), texto });

  const indices = {
    lectura: true, columna: 'Código', archivo: 'indices-sql', titulo: 'Índices: encontrar sin leer toda la tabla',
    gancho: 'La misma consulta: 11 ms o 0,003 ms. Solo cambia una línea.',
    intro: 'Lo medimos en SQLite con 200.000 clientes. Vas a ver qué hace la base por dentro, a elegir bien las columnas y a comprobar que funciona.',
    modulos: [
      {
        id: 'buscar', titulo: 'Buscar con índice y sin él', corto: 'Buscar', marco: 'Buscamos el código 42', simulado: true,
        explicacion: 'Sin índice, la base lee todas las filas, como quien hojea un libro entero para encontrar una palabra. Un índice es otra lista, **ordenada**, que dice en qué fila está cada valor. Como está en orden, cada mirada descarta la mitad.',
        clave: 'Con orden, encontrar un valor entre ocho cuesta 3 miradas. Entre un millón, unas 20.',
        codigo: sql(`SELECT nombre FROM productos
  WHERE codigo = 42;

CREATE INDEX idx_productos_codigo
  ON productos (codigo);

SELECT nombre FROM productos
  WHERE codigo = 42;`),
        pasos: [
          { linea: 1, explicacion: 'La tabla guarda los productos según llegaron. Los códigos no tienen ningún orden.', poner: { ...casillas('t', [17, 88, 5, 63, 42, 91, 30, 76], 0.3, TODAS.map((i) => 'f' + (i + 1))), tab: tabla('t', 'tabla productos: código y fila', 8), n: dato('filas miradas', 0, 2.9) }, foco: ['tab'] },
          { linea: 2, explicacion: 'La base mira fila por fila. El 42 está en la quinta, pero sigue hasta el final: podría haber otro 42.', poner: { ...pinta('t', TODAS, 'apagado'), t4: { estado: 'bien' }, n: { texto: '8 de 8', estado: 'mal' } }, foco: ['t4', 'n'], salida: 'SCAN productos' },
          { linea: [4, 5], explicacion: 'El índice copia los códigos **en orden** y apunta la fila de cada uno.', poner: { ...pinta('t', TODAS, ''), ...casillas('x', [5, 17, 30, 42, 63, 76, 88, 91], 1.6, ['f3', 'f1', 'f7', 'f5', 'f4', 'f8', 'f2', 'f6']), ind: tabla('x', 'índice: ordenado', 8), n: { texto: '0', estado: '' } }, foco: ['ind'] },
          { linea: [7, 8], explicacion: 'Primera mirada, por el medio: 63. El 42 es menor, así que la mitad derecha queda descartada.', poner: { ...pinta('x', [5, 6, 7], 'apagado'), x4: { estado: 'ahora' }, n: { texto: '1' } }, foco: ['x4'] },
          { linea: [7, 8], explicacion: 'Segunda mirada: 30. El 42 es mayor, y solo queda un hueco posible.', poner: { ...pinta('x', [0, 1, 4], 'apagado'), x2: { estado: 'ahora' }, n: { texto: '2' } }, foco: ['x2'] },
          { linea: [7, 8], explicacion: 'Tercera mirada: ahí está el 42. El índice dice "fila 5" y la base va directa.', poner: { x2: { estado: 'apagado' }, x3: { estado: 'bien' }, t4: { estado: 'bien' }, n: { texto: '3', estado: 'bien' } }, flechas: [{ de: 'x3', a: 't4', fluye: true }], foco: ['x3', 't4'], salida: 'SEARCH productos USING INDEX idx_productos_codigo (codigo=?)' },
        ],
        error: {
          malo: 'CREATE INDEX idx_productos_codigo\n  ON productos (codgo);', mensaje: 'no such column: codgo',
          causa: 'el nombre de la columna está mal escrito. El índice solo puede ordenar columnas que existan.', solucion: 'escribe la columna igual que en la tabla:', codigo: 'CREATE INDEX idx_productos_codigo\n  ON productos (codigo);',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'sql', archivo: 'libros.sql',
          enunciado: "La biblioteca busca así: `SELECT titulo FROM libros WHERE isbn = '978-3'`. Crea el índice `idx_libros_isbn` que le conviene.",
          inicial: 'CREATE INDEX ', pista: 'La forma es `CREATE INDEX nombre ON tabla (columna);`',
          solucion: 'CREATE INDEX idx_libros_isbn\n  ON libros (isbn);', salida: 'SEARCH libros USING INDEX idx_libros_isbn (isbn=?)', logro: 'La consulta no cambia y ahora va directa.',
          pruebas: [
            { texto: 'Crea `idx_libros_isbn`', patron: /create (unique )?index (if not exists )?idx_libros_isbn\b/i, aviso: 'Empieza por `CREATE INDEX idx_libros_isbn`.', terminal: 'near ";": syntax error' },
            { texto: 'Sobre la tabla `libros`', patron: /\son libros\b/i, aviso: 'Falta decir la tabla: `ON libros`.', terminal: 'near ";": syntax error' },
            { texto: 'Con la columna del `WHERE`', patron: /libros ?\( ?isbn ?\)/i, aviso: 'La columna es la del `WHERE`: `(isbn)`.', terminal: 'SCAN libros' },
          ],
        },
        hoja: [['CREATE INDEX nombre ON tabla (columna)', 'Crea un índice.', 'CREATE INDEX idx_libros_isbn ON libros (isbn);'], ['CREATE UNIQUE INDEX', 'Además, prohíbe repetir el valor.', 'CREATE UNIQUE INDEX u ON clientes (email);'], ['DROP INDEX nombre', 'Lo borra. Los datos no se tocan.', 'DROP INDEX idx_libros_isbn;']],
      },
      {
        id: 'orden', titulo: 'Dos columnas: el orden importa', corto: 'El orden', marco: 'Las citas de una clínica', simulado: true,
        explicacion: 'Un índice puede llevar varias columnas. Ordena por la primera y, cuando empatan, por la segunda. Es como una agenda: por apellido y, dentro de cada apellido, por nombre.',
        clave: 'Primero la columna que filtras con `=`; después, la del rango o la del `ORDER BY`.',
        codigo: sql(`CREATE INDEX idx_citas_medico_dia
  ON citas (medico_id, dia);

SELECT * FROM citas WHERE medico_id = 7;

SELECT * FROM citas
  WHERE medico_id = 7 AND dia >= '2026-06-01';

SELECT * FROM citas
  WHERE dia >= '2026-06-01';`),
        pasos: [
          { linea: [1, 2], explicacion: 'Arriba, el médico; debajo, el mes de la cita. Las tres del médico 7 están juntas y sus meses, en orden.', poner: { ...casillas('x', ['m6', 'm7', 'm7', 'm7', 'm8', 'm9'], 0.3, ['abr', 'feb', 'jun', 'sep', 'ene', 'jul']), ind: tabla('x', 'índice (medico_id, dia)', 6) }, foco: ['ind'] },
          { linea: 4, explicacion: 'Por médico: salta al primer 7 y para al llegar al 8. Una sola zona seguida.', poner: { ...pinta('x', [0, 4, 5], 'apagado'), ...pinta('x', [1, 2, 3], 'bien'), plan: proceso('SEARCH', 'solo la zona del médico 7', 1.5, 0, 1, 'bien') }, foco: ['plan'], salida: 'SEARCH citas USING INDEX idx_citas_medico_dia (medico_id=?)' },
          { linea: [6, 7], explicacion: 'Médico y día: dentro de la zona del 7, los meses están ordenados. Empieza en junio.', poner: { x1: { estado: 'apagado' }, plan: { sub: 'aún menos filas' } }, foco: ['x2', 'x3'], salida: 'SEARCH citas USING INDEX idx_citas_medico_dia (medico_id=? AND dia>?)' },
          { linea: [9, 10], explicacion: 'Solo por día: junio, septiembre y julio están repartidos. No hay una zona a la que saltar, así que lee todo.', poner: { ...pinta('x', [0, 1, 4], 'apagado'), ...pinta('x', [2, 3, 5], 'ahora'), plan: { texto: 'SCAN', sub: 'lee la tabla entera', estado: 'mal' } }, foco: ['x2', 'x3', 'x5', 'plan'], salida: 'SCAN citas' },
        ],
        error: {
          malo: "CREATE INDEX idx_citas_medico_dia ON citas (medico_id, dia);\nSELECT * FROM citas WHERE dia >= '2026-06-01';", mensaje: 'Hay un índice que incluye dia, pero el plan dice SCAN citas.',
          causa: 'el índice empieza por `medico_id`, y esta consulta no lo menciona.', solucion: 'si esa consulta importa, dale un índice que empiece por `dia`:', codigo: 'CREATE INDEX idx_citas_dia ON citas (dia);',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'sql', archivo: 'tareas.sql',
          enunciado: "La app muestra las tareas pendientes, de la más antigua a la más nueva: `WHERE estado = 'pendiente' ORDER BY creada`. Este índice obliga a recorrerlo entero. Corrígelo.",
          inicial: 'CREATE INDEX idx_tareas\n  ON tareas (creada, estado);', pista: '¿Cuál de las dos se filtra con `=`? Esa va delante.',
          solucion: 'CREATE INDEX idx_tareas\n  ON tareas (estado, creada);', salida: 'SEARCH tareas USING INDEX idx_tareas (estado=?)', logro: 'Las pendientes están juntas y ya salen ordenadas.',
          pruebas: [
            { texto: 'Un índice sobre `tareas`', patron: /create index \w+\s+on tareas/i, aviso: 'Mantén `CREATE INDEX idx_tareas ON tareas`.', terminal: 'near ";": syntax error' },
            { texto: 'Primero lo que filtra con `=`', patron: /tareas ?\( ?estado\b/i, aviso: 'Pon delante `estado`: es la que se filtra con `=`.', terminal: 'SCAN tareas USING INDEX idx_tareas' },
            { texto: 'Después lo que ordena', patron: /\( ?estado ?, ?creada( asc)? ?\)/i, aviso: 'Añade `creada` detrás de `estado`, para no tener que ordenar aparte.', terminal: 'USE TEMP B-TREE FOR ORDER BY' },
          ],
        },
        hoja: [['ON tabla (a, b)', 'Sirve para buscar por a, o por a y b. No para buscar solo por b.', 'CREATE INDEX i ON citas (medico_id, dia);']],
      },
      {
        id: 'explain', titulo: 'EXPLAIN: pregúntale a la base', corto: 'EXPLAIN', marco: 'El plan de la consulta', simulado: true,
        explicacion: 'No adivines si se usa el índice: la base te lo dice. Pon `EXPLAIN QUERY PLAN` delante de la consulta y te cuenta el camino que elegiría, sin ejecutarla. Es como mirar la ruta en el mapa antes de salir.',
        clave: '`SCAN` lee todo. `SEARCH` va directo.',
        codigo: sql(`EXPLAIN QUERY PLAN
SELECT nombre FROM clientes WHERE telefono = '3001234';

CREATE INDEX idx_clientes_telefono ON clientes (telefono);

EXPLAIN QUERY PLAN
SELECT nombre FROM clientes WHERE telefono = '3001234';

EXPLAIN QUERY PLAN
SELECT nombre FROM clientes WHERE telefono LIKE '%1234';`),
        pasos: [
          { linea: [1, 2], explicacion: 'Antes de tocar nada, mira el plan. `SCAN` significa que lee los 200.000 clientes.', poner: { con: dato('consulta', "telefono = '3001234'", 0), plan: proceso('SCAN clientes', '200.000 filas', 1.2, 0, 1, 'mal') }, flechas: [{ de: 'con', a: 'plan', fluye: true }], foco: ['plan'], salida: 'SCAN clientes' },
          { linea: 4, explicacion: 'Un cambio, solo uno: el índice en la columna del `WHERE`.', poner: { ix: dato('índice', 'telefono → fila', 2.4) }, foco: ['ix'] },
          { linea: [6, 7], explicacion: 'Pregunta otra vez. `SEARCH ... USING INDEX`: ahora va directo.', poner: { plan: { texto: 'SEARCH clientes', sub: 'solo las que coinciden', estado: 'bien' } }, flechas: [{ de: 'con', a: 'plan', fluye: true }, { de: 'ix', a: 'plan' }], foco: ['plan'], salida: 'SEARCH clientes USING INDEX idx_clientes_telefono (telefono=?)' },
          { linea: [9, 10], explicacion: 'Buscar "lo que **termina** en 1234" vuelve a leer todo. El índice está ordenado por el principio, no por el final.', poner: { con: { texto: "LIKE '%1234'" }, ix: { estado: 'apagado' }, plan: { texto: 'SCAN clientes', sub: 'el índice no ayuda', estado: 'mal' } }, flechas: [{ de: 'con', a: 'plan', fluye: true }], foco: ['con', 'plan'], salida: 'SCAN clientes' },
        ],
        error: {
          malo: "SELECT nombre FROM clientes\n  WHERE lower(email) = 'ana@correo.com';", mensaje: 'Hay un índice en email y el plan sigue diciendo SCAN clientes.',
          causa: 'el índice guarda `email`, no `lower(email)`. Una función sobre la columna lo deja sin usar.', solucion: 'guarda el correo en minúsculas y compara la columna sola:', codigo: "SELECT nombre FROM clientes\n  WHERE email = 'ana@correo.com';",
        },
        reto: {
          tipo: 'escribe', lenguaje: 'sql', archivo: 'plan.sql',
          enunciado: "Pide a SQLite el plan de esta consulta, sin ejecutarla: `SELECT titulo FROM libros WHERE isbn = '978-3'`.",
          inicial: "SELECT titulo FROM libros WHERE isbn = '978-3';", pista: 'Son tres palabras delante de la consulta.',
          solucion: "EXPLAIN QUERY PLAN\nSELECT titulo FROM libros WHERE isbn = '978-3';", salida: 'SEARCH libros USING INDEX idx_libros_isbn (isbn=?)', logro: 'Ya puedes demostrar que tu índice se usa.',
          pruebas: [
            { texto: 'Pide el plan', patron: /^explain query plan\b/i, aviso: 'Empieza por `EXPLAIN QUERY PLAN`.', terminal: 'La consulta se ejecutó, pero no enseñó su plan.', trampas: [{ patron: /^explain (analyze )?select/i, aviso: 'En SQLite falta `QUERY PLAN`. `EXPLAIN ANALYZE` es de PostgreSQL.', terminal: 'Una lista larga de instrucciones internas.' }] },
            { texto: 'Conserva la consulta', patron: /select titulo from libros\s+where isbn ?= ?'978-3'/i, aviso: "Deja la consulta igual: `SELECT titulo FROM libros WHERE isbn = '978-3'`.", terminal: 'El plan es de otra consulta.' },
          ],
        },
        hoja: [['EXPLAIN QUERY PLAN consulta', 'El plan en SQLite, sin ejecutarla.', 'EXPLAIN QUERY PLAN SELECT * FROM libros;'], ['EXPLAIN ANALYZE consulta', 'El plan y el tiempo en PostgreSQL. Sí la ejecuta.', 'EXPLAIN ANALYZE SELECT * FROM libros;']],
      },
      {
        id: 'coste', titulo: 'Cuándo un índice estorba', corto: 'El coste', marco: 'Guardar un producto', simulado: true,
        explicacion: 'Cada índice es otra lista que hay que mantener en orden. Al guardar una fila, la base escribe en la tabla y también en **cada** índice. Son como copias de una agenda: consultas cualquiera, pero un número nuevo hay que apuntarlo en todas.',
        clave: 'Un índice se gana su sitio con una consulta real. Si ninguna lo usa, bórralo.',
        codigo: sql(`INSERT INTO productos (codigo, nombre, precio)
  VALUES (42, 'Lámpara', 90);

CREATE INDEX idx_codigo ON productos (codigo);
CREATE INDEX idx_nombre ON productos (nombre);
CREATE INDEX idx_precio ON productos (precio);

INSERT INTO productos (codigo, nombre, precio)
  VALUES (43, 'Silla', 120);
DROP INDEX idx_precio;`),
        pasos: [
          { linea: [1, 2], explicacion: 'Sin índices, guardar un producto es una sola escritura.', poner: { nuevo: dato('producto nuevo', 'Lámpara', 0), tab: proceso('tabla', 'productos', 1.2), n: dato('escrituras', 1, 3.4, 0, 1, 'bien') }, flechas: [{ de: 'nuevo', a: 'tab', fluye: true }], foco: ['tab', 'n'], salida: 'Insertar 200.000 filas: 0,16 s' },
          { linea: [4, 5, 6], explicacion: 'Tres índices, tres listas más que mantener al día.', poner: { a: proceso('código', 'índice', 2.3, 0, 3), b: proceso('nombre', 'índice', 2.3, 1, 3), c: proceso('precio', 'índice', 2.3, 2, 3) }, flechas: [], foco: ['a', 'b', 'c'] },
          { linea: [8, 9], explicacion: 'Ahora cada producto son cuatro escrituras. Con cinco índices, en nuestra prueba tardó unas 8 veces más.', poner: { nuevo: { texto: 'Silla' }, n: { texto: '4', estado: 'mal' } }, flechas: [{ de: 'nuevo', a: 'tab', fluye: true }, { de: 'tab', a: 'a', fluye: true }, { de: 'tab', a: 'b', fluye: true }, { de: 'tab', a: 'c', fluye: true }], foco: ['n'], salida: 'Con 5 índices: 1,33 s' },
          { linea: 10, explicacion: 'Nadie busca por precio: ese índice sobra. Borrarlo no toca los productos.', quitar: ['c'], poner: { n: { texto: '3', estado: '' } }, flechas: [{ de: 'tab', a: 'a' }, { de: 'tab', a: 'b' }], foco: ['n'] },
        ],
        error: {
          malo: 'CREATE UNIQUE INDEX idx_clientes_email\n  ON clientes (email);', mensaje: 'UNIQUE constraint failed: clientes.email',
          causa: 'la tabla ya tiene correos repetidos, y un índice único no los admite.', solucion: 'encuentra los repetidos, decide con cuál te quedas y vuelve a crear el índice:', codigo: 'SELECT email, COUNT(*) FROM clientes\n  GROUP BY email HAVING COUNT(*) > 1;',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'sql', archivo: 'citas.sql',
          enunciado: "La app solo hace dos consultas: `WHERE medico_id = 7` y `WHERE medico_id = 7 AND dia >= '2026-06-01'`. Deja **solo** los índices que hacen falta.",
          inicial: 'CREATE INDEX idx_medico ON citas (medico_id);\nCREATE INDEX idx_medico_dia ON citas (medico_id, dia);\nCREATE INDEX idx_notas ON citas (notas);',
          pista: 'Repasa el módulo anterior: ¿qué consultas atiende ya `(medico_id, dia)`?',
          solucion: 'CREATE INDEX idx_medico_dia ON citas (medico_id, dia);', salida: 'SEARCH citas USING INDEX idx_medico_dia (medico_id=?)\nSEARCH citas USING INDEX idx_medico_dia (medico_id=? AND dia>?)', logro: 'Un índice atiende las dos consultas.',
          pruebas: [
            { texto: 'Conserva `(medico_id, dia)`', patron: /citas ?\( ?medico_id ?, ?dia ?\)/i, aviso: 'Falta el índice `(medico_id, dia)`: es el que atiende la segunda consulta.', terminal: "La segunda consulta lee todas las citas del médico." },
            { texto: 'Quita el de `notas`', patron: /^(?![\s\S]*\(\s*notas)/i, aviso: 'Ninguna consulta busca por `notas`.', terminal: 'idx_notas: 0 usos, y se actualiza en cada cita.' },
            { texto: 'Quita el que ya está incluido', patron: /^(?![\s\S]*\(\s*medico_id\s*\))/i, aviso: '`(medico_id, dia)` empieza por `medico_id`: ya sirve para la primera consulta.', terminal: 'idx_medico: repetido.' },
          ],
        },
        hoja: [['PRIMARY KEY y UNIQUE', 'Ya se buscan rápido: no crees otro índice igual.', 'email TEXT UNIQUE']],
      },
    ],
    quiz: [
      pregunta('Una tabla de un millón de filas no tiene índice en `email`. ¿Qué hace `WHERE email = …`?', 1, [['Va directa: es una sola fila', 'Para ir directa necesita saber dónde está.'], ['Lee el millón de filas', 'Sin índice no sabe dónde buscar ni si hay más de una.'], ['Da un error', 'Funciona, solo que lento.']]),
      pregunta('Tienes un índice `(ciudad, edad)`. ¿Qué consulta **no** puede saltar con él?', 2, [["`WHERE ciudad = 'Cali'`", 'Sí puede: ciudad va primero.'], ["`WHERE ciudad = 'Cali' AND edad > 30`", 'Es justo para lo que sirve.'], ['`WHERE edad > 30`', 'Las edades están repartidas dentro de cada ciudad.']]),
      pregunta('Has creado un índice. ¿Cómo sabes que la consulta lo usa?', 0, [['Miro su plan con EXPLAIN', 'La base dice qué camino elige.'], ['Si no dio error, lo usa', 'Puede existir y no usarse nunca.'], ['Lo usa siempre', 'La base decide en cada consulta.']]),
    ],
  };

  const datos = { 'l-sql-indices': indices };
  if (enNode) module.exports = datos;
  else window.leccionesVisuales = { ...window.leccionesVisuales, ...datos };
})();
