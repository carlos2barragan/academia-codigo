// El recorrido "Mira → Entiende → Practica guiado" de la ruta de SQL (sql-1 a sql-6).
// Los ejemplos usan otras tablas (libros, mascotas, salas...), nunca las del reto. Forma: ver FORMATO.md.

module.exports = {
  'sql-1': {
    corto: 'Filtrar y ordenar',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: hacerle preguntas a una tabla',
        codigo: `-- Tabla libros
-- titulo | precio | paginas
-- Dune   |     25 |     600
-- Momo   |     12 |     300
-- Emma   |      9 |     450

SELECT titulo, precio
FROM libros;`,
        subtitulos: [
          'Una tabla es como una hoja de cálculo: columnas con nombre y una fila por cada cosa.',
          'SELECT dice qué columnas quieres ver. FROM dice de qué tabla.',
          'Esta consulta devuelve el título y el precio de todos los libros.',
          'Las líneas que empiezan por -- son comentarios: la base de datos las ignora.',
        ],
      },
      {
        titulo: 'WHERE: solo las filas que cumplen',
        codigo: `SELECT titulo, precio
FROM libros
WHERE precio < 20;

-- Momo | 12
-- Emma |  9`,
        subtitulos: [
          'WHERE es el filtro: revisa fila por fila y deja pasar las que cumplen.',
          'Puedes comparar con >, <, >=, <=, = y <> (distinto).',
          'Un número va sin comillas; un texto, entre comillas simples.',
          'Dune cuesta 25, así que se queda fuera.',
        ],
      },
      {
        titulo: 'ORDER BY: poner en orden',
        codigo: `SELECT titulo, paginas
FROM libros
ORDER BY paginas;        -- de menor a mayor
-- Momo 300, Emma 450, Dune 600

SELECT titulo, paginas
FROM libros
ORDER BY paginas DESC;   -- de mayor a menor
-- Dune 600, Emma 450, Momo 300`,
        subtitulos: [
          'Sin ORDER BY la base de datos no promete ningún orden.',
          'ORDER BY columna ordena de menor a mayor.',
          'Con DESC detrás, va de mayor a menor.',
          'Se escribe siempre en este orden: SELECT, FROM, WHERE, ORDER BY.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `SELECT titulo FROM libros
ORDER BY precio
WHERE precio < 20;       -- mal: error de sintaxis

SELECT titulo FROM libros
WHERE precio < 20
ORDER BY precio;         -- bien

-- Con los datos vacíos (NULL):
-- WHERE precio = NULL      mal: no devuelve nada
-- WHERE precio IS NULL     bien`,
        subtitulos: [
          'El error más común: escribir ORDER BY antes que WHERE. La consulta falla.',
          'Primero se filtra y luego se ordena lo que queda.',
          'NULL significa "no se sabe". Nada es igual a NULL: se pregunta con IS NULL.',
        ],
      },
    ],
    traza: {
      titulo: 'Léelo como lo lee la base de datos',
      codigo: `SELECT titulo, paginas
FROM libros
WHERE paginas > 350
ORDER BY paginas DESC;`,
      pasos: [
        { l: 2, m: [['tabla', 'libros'], ['filas', 'Emma 450, Momo 300, Dune 600, Persuasión 250']], nota: 'Aunque SELECT se escribe primero, la base de datos empieza por FROM: abre la tabla.' },
        { l: 3, m: [['filas', 'Emma 450, Dune 600']], nota: 'WHERE pregunta a cada fila: ¿tiene más de 350 páginas? Momo y Persuasión se quedan fuera.' },
        { l: 1, m: [['columnas', 'titulo, paginas'], ['filas', 'Emma 450, Dune 600']], nota: 'Ahora SELECT elige qué columnas se ven.' },
        { l: 4, m: [['columnas', 'titulo, paginas'], ['filas', 'Dune 600, Emma 450']], nota: 'Al final se ordena: DESC pone primero el número más grande.' },
        { l: null, m: [['filas', '2']], s: 'Dune | 600\nEmma | 450', nota: 'Ese es el resultado.' },
      ],
    },
    quiz: {
      pregunta: 'Precios: Dune 25, Momo 12, Emma 9. ¿Qué devuelve SELECT titulo FROM libros WHERE precio >= 12 ORDER BY precio DESC?',
      opciones: ['Dune, Momo', 'Momo, Dune', 'Solo Dune'],
      correcta: 0,
      porque: [
        'Eso es. >= incluye el 12, y DESC pone primero el más caro.',
        'Ese sería el orden sin DESC, de menor a mayor.',
        'Momo también entra: >= significa "mayor o igual", y cuesta justo 12.',
      ],
    },
    guiado: {
      enunciado: 'La tabla **mascotas** tiene **nombre** y **edad**. Muestra las que tienen **más de 5 años**, de la mayor a la menor.',
      codigo: `___ nombre, edad
FROM mascotas
___ edad > 5
ORDER ___ edad ___;`,
      huecos: [
        { ok: ['SELECT', 'select', 'Select'], pista: 'La palabra que elige qué columnas ver.' },
        { ok: ['WHERE', 'where', 'Where'], pista: 'La palabra que filtra las filas.' },
        { ok: ['BY', 'by', 'By'], pista: 'ORDER va siempre acompañado de otra palabra de dos letras.' },
        { ok: ['DESC', 'desc', 'Desc'], pista: 'Cuatro letras para ir de mayor a menor.' },
      ],
    },
  },

  'sql-2': {
    corto: 'Contar y promediar',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: resumir muchas filas en una',
        codigo: `-- Tabla libros
-- titulo | precio
-- Dune   |     25
-- Momo   |     12
-- Emma   |      9

SELECT COUNT(*) FROM libros;   -- 3`,
        subtitulos: [
          'A veces no quieres la lista, quieres un resumen: ¿cuántos hay?, ¿cuánto suman?',
          'Las funciones de agregación juntan muchas filas en un solo valor.',
          'COUNT(*) cuenta las filas de la tabla.',
        ],
      },
      {
        titulo: 'Las cinco que usarás siempre',
        codigo: `SELECT COUNT(*)    FROM libros;  -- 3      cuántos
SELECT SUM(precio) FROM libros;  -- 46     la suma
SELECT AVG(precio) FROM libros;  -- 15.33  el promedio
SELECT MIN(precio) FROM libros;  -- 9      el menor
SELECT MAX(precio) FROM libros;  -- 25     el mayor`,
        subtitulos: [
          'Entre paréntesis va la columna que quieres resumir.',
          'SUM suma y AVG calcula el promedio (la media).',
          'MIN y MAX dan el valor más pequeño y el más grande.',
        ],
      },
      {
        titulo: 'Varias a la vez, y con nombre',
        codigo: `SELECT MIN(precio) AS barato,
       MAX(precio) AS caro
FROM libros;

-- barato | caro
--      9 |   25`,
        subtitulos: [
          'Separando con comas pides varios resúmenes en la misma consulta.',
          'El resultado es una sola fila, con una columna por cada resumen.',
          'AS pone nombre a la columna para que el resultado se entienda.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `SELECT titulo, AVG(precio)
FROM libros;       -- ¿de qué libro sería ese título?

-- La columna nota tiene: 8, NULL, 9
SELECT COUNT(*),      -- 3
       COUNT(nota)    -- 2
FROM resenas;`,
        subtitulos: [
          'El error más común: mezclar una columna normal con un resumen.',
          'PostgreSQL da error; SQLite no protesta, pero ese título no significa nada.',
          'COUNT(*) cuenta filas. COUNT(nota) solo las que tienen nota.',
          'AVG también ignora los NULL: no los cuenta como cero.',
        ],
      },
    ],
    traza: {
      titulo: 'De cuatro filas a una',
      codigo: `SELECT COUNT(*) AS cuantos,
       SUM(precio) AS total,
       AVG(precio) AS media
FROM libros;`,
      pasos: [
        { l: 4, m: [['filas', '4'], ['precios', '25, 12, 9, 18']], nota: 'Primero abre la tabla libros: tiene cuatro filas.' },
        { l: 1, m: [['precios', '25, 12, 9, 18'], ['cuantos', '4']], nota: 'COUNT(*) cuenta las filas.' },
        { l: 2, m: [['cuantos', '4'], ['total', '64']], nota: 'SUM(precio) suma 25 + 12 + 9 + 18.' },
        { l: 3, m: [['cuantos', '4'], ['total', '64'], ['media', '16.0']], nota: 'AVG(precio) es la suma dividida entre cuántos: 64 / 4.' },
        { l: null, m: [['filas', '1']], s: 'cuantos | total | media\n      4 |    64 |  16.0', nota: 'Muchas filas se convirtieron en una sola.' },
      ],
    },
    quiz: {
      pregunta: 'La columna nota tiene tres filas: 10, NULL y 6. ¿Qué devuelve AVG(nota)?',
      opciones: ['8.0', '5.33', '16'],
      correcta: 0,
      porque: [
        'Eso es. AVG ignora el NULL: (10 + 6) / 2 = 8.0.',
        'Eso sería dividir entre 3, como si el NULL fuera un cero. AVG no lo cuenta.',
        '16 es la suma, que es lo que daría SUM.',
      ],
    },
    guiado: {
      enunciado: 'De la tabla **peliculas**(titulo, minutos), saca en una sola fila **cuántas** hay y la **media** de minutos.',
      codigo: `SELECT ___(*) AS cuantas,
       ___(minutos) ___ media
___ peliculas;`,
      huecos: [
        { ok: ['COUNT', 'count', 'Count'], pista: 'La función que cuenta.' },
        { ok: ['AVG', 'avg', 'Avg'], pista: 'La función del promedio, tres letras (de average).' },
        { ok: ['AS', 'as', 'As'], pista: 'La palabra que pone nombre a una columna.' },
        { ok: ['FROM', 'from', 'From'], pista: 'La palabra que dice de qué tabla sale.' },
      ],
    },
  },

  'sql-3': {
    corto: 'Unir tablas con JOIN',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: dos listas que se señalan',
        codigo: `-- autores            -- libros
-- id | nombre        -- titulo | autor_id
--  1 | Herbert       -- Dune   |        1
--  2 | Ende          -- Momo   |        2`,
        subtitulos: [
          'Para no repetir el nombre del autor en cada libro, se guarda aparte, una vez.',
          'Cada autor tiene un número propio, su id: es la clave primaria.',
          'Cada libro apunta a su autor con autor_id: es la clave foránea.',
          'JOIN vuelve a juntar las dos piezas.',
        ],
      },
      {
        titulo: 'JOIN ... ON',
        codigo: `SELECT libros.titulo, autores.nombre
FROM libros
JOIN autores ON autores.id = libros.autor_id;

-- Dune | Herbert
-- Momo | Ende`,
        subtitulos: [
          'JOIN dice qué otra tabla quieres juntar.',
          'ON dice cómo emparejar: el id del autor igual al autor_id del libro.',
          'tabla.columna aclara de qué tabla es cada dato.',
        ],
      },
      {
        titulo: 'Apodos cortos y orden',
        codigo: `SELECT l.titulo, a.nombre AS autor
FROM libros l
JOIN autores a ON a.id = l.autor_id
ORDER BY l.titulo;`,
        subtitulos: [
          '"FROM libros l" significa: en esta consulta, a libros la llamo l.',
          'l.titulo es la columna titulo de la tabla l: así no hay dudas.',
          'AS autor pone nombre a la columna del resultado.',
          'Al final puedes ordenar por cualquier columna de las dos tablas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `SELECT titulo, nombre
FROM libros
JOIN autores;                  -- mal: sin ON, todo con todo

JOIN autores ON autores.id = libros.id        -- mal
JOIN autores ON autores.id = libros.autor_id  -- bien`,
        subtitulos: [
          'El error más común: olvidar ON. Con 4 libros y 3 autores salen 12 filas mezcladas.',
          'Otro clásico: unir id con id. Se une la clave foránea con la clave primaria.',
          'Si las dos tablas tienen una columna con el mismo nombre, di de cuál es: l.nombre o a.nombre.',
        ],
      },
    ],
    traza: {
      titulo: 'Mira cómo se emparejan las filas',
      codigo: `SELECT m.nombre, d.nombre AS dueno
FROM mascotas m
JOIN duenos d ON d.id = m.dueno_id
ORDER BY m.nombre;`,
      pasos: [
        { l: 2, m: [['mascotas', 'Toby (2), Luna (1), Kira (2)']], nota: 'Empieza por la tabla mascotas. El número es su dueno_id.' },
        { l: 3, m: [['duenos', '1 Rosa, 2 Iván'], ['parejas', 'Toby-Iván, Luna-Rosa, Kira-Iván']], nota: 'A cada mascota le busca el dueño cuyo id coincide con su dueno_id.' },
        { l: 1, m: [['columnas', 'nombre, dueno'], ['parejas', 'Toby-Iván, Luna-Rosa, Kira-Iván']], nota: 'Las dos tablas tienen "nombre": por eso se escribe m.nombre y d.nombre.' },
        { l: 4, m: [['filas', 'Kira-Iván, Luna-Rosa, Toby-Iván']], nota: 'Ordena por el nombre de la mascota.' },
        { l: null, m: [['filas', '3']], s: 'Kira | Iván\nLuna | Rosa\nToby | Iván', nota: 'Iván aparece dos veces porque tiene dos mascotas.' },
      ],
    },
    quiz: {
      pregunta: 'Un libro tiene autor_id = 9 y no existe el autor 9. Con JOIN, ¿qué pasa con ese libro?',
      opciones: ['Sale con el autor vacío', 'No sale en el resultado', 'La consulta da error'],
      correcta: 1,
      porque: [
        'Eso lo hace LEFT JOIN, que verás más adelante.',
        'Exacto: JOIN (también llamado INNER JOIN) solo deja las parejas que coinciden.',
        'No es un error: no encuentra pareja y la fila no aparece.',
      ],
    },
    guiado: {
      enunciado: 'Tablas **clientes**(id, nombre) y **pedidos**(id, producto, cliente_id). Muestra cada producto con el nombre de quien lo pidió, ordenado por producto.',
      codigo: `SELECT p.producto, c.nombre AS cliente
FROM pedidos p
___ clientes c ___ c.id = p.___
___ BY p.producto;`,
      huecos: [
        { ok: ['JOIN', 'join', 'Join', 'INNER JOIN', 'inner join'], pista: 'La palabra que junta otra tabla.' },
        { ok: ['ON', 'on', 'On'], pista: 'La palabra de dos letras que dice cómo emparejar.' },
        { ok: ['cliente_id'], pista: 'La columna de pedidos que apunta al cliente.' },
        { ok: ['ORDER', 'order', 'Order'], pista: 'La primera palabra para ordenar.' },
      ],
    },
  },
};
