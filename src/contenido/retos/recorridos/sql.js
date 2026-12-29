// El recorrido "Mira → Entiende → Practica guiado" de la ruta de SQL (sql-1 a sql-8).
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

  'sql-4': {
    corto: 'Agrupar con GROUP BY',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: hacer montones',
        codigo: `-- titulo | genero   | precio
-- Momo   | fantasia |     12
-- Hobbit | fantasia |     18
-- Emma   | novela   |      9
-- Dune   | ficcion  |     25

SELECT genero, COUNT(*)
FROM libros
GROUP BY genero;
-- fantasia 2, ficcion 1, novela 1`,
        subtitulos: [
          'Imagina que haces montones de libros: uno por cada género.',
          'GROUP BY genero hace los montones.',
          'COUNT o SUM trabajan montón por montón: sale una fila por grupo.',
        ],
      },
      {
        titulo: 'WHERE filtra filas, HAVING filtra montones',
        codigo: `SELECT genero, SUM(precio) AS total
FROM libros
WHERE precio > 10          -- antes: quita libros
GROUP BY genero
HAVING SUM(precio) > 26    -- después: quita montones
ORDER BY total DESC;

-- fantasia | 30`,
        subtitulos: [
          'WHERE mira cada libro, antes de hacer los montones.',
          'HAVING mira cada montón ya hecho, con su total.',
          'ORDER BY va al final y puede usar el nombre que pusiste con AS.',
        ],
      },
      {
        titulo: 'Agrupar después de un JOIN',
        codigo: `SELECT a.nombre, SUM(l.paginas) AS paginas
FROM libros l
JOIN autores a ON a.id = l.autor_id
GROUP BY a.id, a.nombre;

-- Austen | 700    (libros de 450 y 250)
-- Ende   | 800    (libros de 300 y 500)`,
        subtitulos: [
          'Primero JOIN une las tablas y después GROUP BY hace los montones.',
          'Se agrupa por la clave, a.id: dos autores podrían llamarse igual.',
          'Se añade a.nombre porque lo quieres ver: lo que enseñas sin resumir va en GROUP BY.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `SELECT genero, COUNT(*)
FROM libros
WHERE COUNT(*) > 1        -- mal: error
GROUP BY genero;

SELECT genero, COUNT(*)
FROM libros
GROUP BY genero
HAVING COUNT(*) > 1;      -- bien`,
        subtitulos: [
          'El error más común: poner COUNT dentro de WHERE. La consulta falla.',
          'WHERE actúa antes de agrupar: todavía no sabe cuántos hay en cada montón.',
          'Las condiciones sobre totales van en HAVING, después de GROUP BY.',
        ],
      },
    ],
    traza: {
      titulo: 'El orden en que trabaja la base de datos',
      codigo: `SELECT genero, SUM(precio) AS total
FROM libros
GROUP BY genero
HAVING SUM(precio) >= 20
ORDER BY total DESC;`,
      pasos: [
        { l: 2, m: [['filas', '6 libros']], nota: 'Abre la tabla libros.' },
        { l: 3, m: [['fantasia', '12, 18'], ['novela', '9, 11'], ['ficcion', '25'], ['cocina', '15']], nota: 'GROUP BY hace un montón por cada género.' },
        { l: 4, m: [['fantasia', '30'], ['novela', '20'], ['ficcion', '25']], nota: 'HAVING suma cada montón y quita cocina, que solo llega a 15.' },
        { l: 1, m: [['columnas', 'genero, total'], ['fantasia', '30'], ['novela', '20'], ['ficcion', '25']], nota: 'SELECT enseña el género y su suma, con el nombre total.' },
        { l: 5, m: [['filas', 'fantasia 30, ficcion 25, novela 20']], nota: 'Ordena los totales de mayor a menor.' },
        { l: null, m: [['filas', '3']], s: 'fantasia | 30\nficcion  | 25\nnovela   | 20', nota: 'Una fila por cada montón que pasó el filtro.' },
      ],
    },
    quiz: {
      pregunta: '¿Cómo te quedas solo con los géneros que tienen al menos 3 libros?',
      opciones: ['WHERE COUNT(*) >= 3', 'HAVING COUNT(*) >= 3', 'ORDER BY COUNT(*) >= 3'],
      correcta: 1,
      porque: [
        'WHERE filtra filas antes de agrupar y no admite COUNT.',
        'Eso es. HAVING filtra grupos ya formados.',
        'ORDER BY solo ordena: no quita ninguna fila.',
      ],
    },
    guiado: {
      enunciado: 'En **ventas**(vendedor, importe), muestra cada vendedor con **al menos 2 ventas** y la suma de sus importes, de mayor a menor.',
      codigo: `SELECT vendedor, ___(importe) AS total
FROM ventas
GROUP ___ vendedor
___ COUNT(*) >= 2
ORDER BY total ___;`,
      huecos: [
        { ok: ['SUM', 'sum', 'Sum'], pista: 'La función que suma.' },
        { ok: ['BY', 'by', 'By'], pista: 'GROUP va con la misma palabra que ORDER.' },
        { ok: ['HAVING', 'having', 'Having'], pista: 'El filtro para los grupos, no para las filas.' },
        { ok: ['DESC', 'desc', 'Desc'], pista: 'De mayor a menor.' },
      ],
    },
  },

  'sql-5': {
    corto: 'LEFT JOIN y los ceros',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: pasar lista',
        codigo: `-- autores        -- libros
-- 1 Ende         -- Momo  (autor 1)
-- 2 Austen       -- Emma  (autor 2)
-- 3 Borges       -- (ninguno es de Borges)

-- JOIN:       Ende, Austen
-- LEFT JOIN:  Ende, Austen, Borges`,
        subtitulos: [
          'Pasar lista es nombrar a todos, aunque alguno no haya traído nada.',
          'JOIN solo deja a los que tienen pareja: Borges desaparece.',
          'LEFT JOIN conserva a todos los de la tabla de la izquierda.',
        ],
      },
      {
        titulo: 'LEFT JOIN rellena con NULL',
        codigo: `SELECT a.nombre, l.titulo
FROM autores a
LEFT JOIN libros l ON l.autor_id = a.id;

-- Ende   | Momo
-- Austen | Emma
-- Borges | NULL`,
        subtitulos: [
          'La tabla de la izquierda es la que va en FROM: se conserva entera.',
          'Si una fila no encuentra pareja, las columnas de la otra tabla salen NULL.',
          'Por eso se empieza por la tabla que no quieres perder.',
        ],
      },
      {
        titulo: 'Contar, incluidos los ceros',
        codigo: `SELECT a.nombre AS autor, COUNT(l.id) AS libros
FROM autores a
LEFT JOIN libros l ON l.autor_id = a.id
GROUP BY a.id, a.nombre;

-- Austen | 1
-- Borges | 0
-- Ende   | 1`,
        subtitulos: [
          'GROUP BY hace un montón por autor.',
          'COUNT(l.id) cuenta cuántos libros de verdad hay en cada montón.',
          'En el montón de Borges solo hay un NULL, así que da 0.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `SELECT a.nombre, COUNT(*)     -- mal: Borges sale con 1
SELECT a.nombre, COUNT(l.id)  -- bien: Borges sale con 0

FROM libros l                 -- mal: conserva los libros
LEFT JOIN autores a ON a.id = l.autor_id

FROM autores a                -- bien: conserva los autores
LEFT JOIN libros l ON l.autor_id = a.id`,
        subtitulos: [
          'El error más común: usar COUNT(*). Cuenta filas, y Borges tiene una (llena de NULL).',
          'COUNT(columna) salta los NULL.',
          'Otro clásico: poner las tablas al revés. A la izquierda va la que quieres entera.',
        ],
      },
    ],
    traza: {
      titulo: 'Sigue a la sala vacía',
      codigo: `SELECT s.nombre, COUNT(r.id) AS reservas
FROM salas s
LEFT JOIN reservas r ON r.sala_id = s.id
GROUP BY s.id, s.nombre;`,
      pasos: [
        { l: 2, m: [['salas', 'Azul, Roja, Verde']], nota: 'La tabla de la izquierda es salas: ninguna se va a perder.' },
        { l: 3, m: [['filas', 'Azul-r1, Azul-r2, Roja-NULL, Verde-r3']], nota: 'Une cada sala con sus reservas. Roja no tiene, así que su pareja es NULL.' },
        { l: 4, m: [['Azul', 'r1, r2'], ['Roja', 'NULL'], ['Verde', 'r3']], nota: 'Un montón por cada sala.' },
        { l: 1, m: [['Azul', '2'], ['Roja', '0'], ['Verde', '1']], nota: 'COUNT(r.id) no cuenta el NULL: Roja da 0.' },
        { l: null, m: [['filas', '3']], s: 'Azul  | 2\nRoja  | 0\nVerde | 1', nota: 'Las tres salas aparecen, también la vacía.' },
      ],
    },
    quiz: {
      pregunta: 'Un grupo tiene una sola fila y en ella r.id es NULL. ¿Qué dan COUNT(*) y COUNT(r.id)?',
      opciones: ['COUNT(*) = 0 y COUNT(r.id) = 0', 'COUNT(*) = 1 y COUNT(r.id) = 0', 'COUNT(*) = 1 y COUNT(r.id) = 1'],
      correcta: 1,
      porque: [
        'La fila existe, aunque tenga un NULL: COUNT(*) la cuenta.',
        'Eso es. COUNT(*) cuenta la fila; COUNT(r.id) salta el NULL.',
        'COUNT(columna) no cuenta los NULL.',
      ],
    },
    guiado: {
      enunciado: 'Tablas **categorias**(id, nombre) y **productos**(id, nombre, categoria_id). Muestra **todas** las categorías con cuántos productos tienen, aunque sean 0, por nombre.',
      codigo: `SELECT c.nombre AS categoria, COUNT(___) AS cuantos
FROM categorias c
___ JOIN productos p ON p.categoria_id = c.id
___ BY c.id, c.nombre
ORDER BY c.nombre;`,
      huecos: [
        { ok: ['p.id', 'p.categoria_id', 'p.nombre'], pista: 'Cuenta una columna de productos (con su apodo p), no el asterisco.' },
        { ok: ['LEFT', 'left', 'Left', 'LEFT OUTER', 'left outer'], pista: 'La palabra que conserva toda la tabla de la izquierda.' },
        { ok: ['GROUP', 'group', 'Group'], pista: 'La palabra que, junto con BY, hace los montones.' },
      ],
    },
  },

  'sql-6': {
    corto: 'Subconsultas',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una consulta dentro de otra',
        codigo: `-- Páginas: 300, 500, 450, 250  (media: 375)

SELECT titulo
FROM libros
WHERE paginas > (SELECT AVG(paginas) FROM libros);

-- salen los libros de 500 y 450 páginas`,
        subtitulos: [
          'Para saber quién pasa de la media, primero hay que calcular la media.',
          'La consulta entre paréntesis es una subconsulta: calcula ese número.',
          'La de fuera lo usa para filtrar.',
          'No se puede escribir WHERE paginas > AVG(paginas): da error.',
        ],
      },
      {
        titulo: 'La media de SU grupo',
        codigo: `SELECT l.titulo
FROM libros l
WHERE l.paginas > (
  SELECT AVG(x.paginas)
  FROM libros x
  WHERE x.genero = l.genero   -- solo los de su género
);
-- fantasia: 300 y 500, media 400
-- novela:   450 y 250, media 350`,
        subtitulos: [
          'Ahora cada libro se compara con la media de su propio género.',
          'La misma tabla sale dos veces, con dos apodos: l (fuera) y x (dentro).',
          'x.genero = l.genero las une: es una subconsulta correlacionada.',
          'Piénsalo así: para cada libro de fuera se calcula la media de dentro.',
        ],
      },
      {
        titulo: 'Otra forma: la función de ventana',
        codigo: `SELECT titulo, paginas,
       AVG(paginas) OVER (PARTITION BY genero) AS media
FROM libros;

-- Momo          | 300 | 400.0
-- Interminable  | 500 | 400.0
-- Emma          | 450 | 350.0
-- Persuasión    | 250 | 350.0`,
        subtitulos: [
          'OVER (PARTITION BY genero) calcula la media de cada género sin juntar filas.',
          'Cada libro conserva su fila y ve al lado la media de su grupo.',
          'Para filtrar con ella hay que meterla en otra consulta: WHERE no la admite.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `WHERE l.paginas > (SELECT AVG(paginas) FROM libros)
-- mal: es la media de TODA la tabla

WHERE l.paginas > (
  SELECT AVG(x.paginas)
  FROM libros x
  WHERE x.genero = l.genero)   -- bien: la de su género`,
        subtitulos: [
          'El error más común: olvidar la condición de dentro y comparar con la media de todo.',
          'No da ningún error: devuelve filas que parecen razonables, pero están mal.',
          'Comprueba a mano un par de filas antes de darlo por bueno.',
        ],
      },
    ],
    traza: {
      titulo: 'Fila por fila',
      codigo: `SELECT p.titulo
FROM peliculas p
WHERE p.minutos > (
  SELECT AVG(x.minutos)
  FROM peliculas x
  WHERE x.genero = p.genero
);`,
      pasos: [
        { l: 2, m: [['animación', 'Coco 105, Up 95'], ['terror', 'Alien 117, It 135']], nota: 'La consulta de fuera va a mirar las películas una a una.' },
        { l: 6, m: [['fila de fuera', 'Coco (animación, 105)'], ['dentro mira', 'Coco 105, Up 95']], nota: 'Para Coco, la subconsulta solo mira las de animación.' },
        { l: 4, m: [['fila de fuera', 'Coco (105)'], ['media', '100']], nota: 'La media de su género es (105 + 95) / 2.' },
        { l: 3, m: [['105 > 100', 'sí'], ['elegidas', 'Coco']], nota: 'Coco pasa. Con Up (95 > 100) no se cumple.' },
        { l: 6, m: [['fila de fuera', 'Alien (terror, 117)'], ['dentro mira', 'Alien 117, It 135']], nota: 'Al cambiar de género, la media se calcula con otras filas.' },
        { l: 4, m: [['media', '126'], ['elegidas', 'Coco, It']], nota: 'Media de terror: 126. Alien (117) no pasa; It (135) sí.' },
        { l: null, m: [['filas', '2']], s: 'Coco\nIt', nota: 'Cada película se comparó con las de su género.' },
      ],
    },
    quiz: {
      pregunta: 'Una categoría tiene precios 10, 20 y 60. ¿Cuántos de sus productos están por encima de la media de la categoría?',
      opciones: ['2', '1', '0'],
      correcta: 1,
      porque: [
        'La media es 30, no 15: 20 queda por debajo.',
        'Eso es. La media es 30 y solo 60 la supera.',
        '60 sí está por encima de la media, que es 30.',
      ],
    },
    guiado: {
      enunciado: 'En **productos**(nombre, categoria, precio), muestra el nombre de los que cuestan **menos** que la media de **su** categoría.',
      codigo: `SELECT p.nombre
FROM productos p
WHERE p.precio ___ (
  SELECT ___(q.precio)
  FROM productos q
  WHERE q.categoria = ___
);`,
      huecos: [
        { ok: ['<'], pista: 'El símbolo de "menor que".' },
        { ok: ['AVG', 'avg', 'Avg'], pista: 'La función del promedio.' },
        { ok: ['p.categoria'], pista: 'La categoría del producto de fuera, con su apodo p.' },
      ],
    },
  },

  'sql-7': {
    corto: 'Tu primer índice',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el índice de un libro',
        codigo: `SELECT titulo FROM libros WHERE isbn = '978-3';

libros (sin orden)        índice de isbn (ordenado)
fila 1   978-7            978-1  ->  fila 3
fila 2   978-3            978-3  ->  fila 2
fila 3   978-1            978-7  ->  fila 1`,
        subtitulos: [
          'Sin índice, la base mira todas las filas: no sabe dónde está el libro.',
          'El índice es otra lista, ordenada, que apunta a cada fila.',
          'Como está ordenada, salta al sitio en vez de leerla entera.',
        ],
      },
      {
        titulo: 'Se crea con una línea',
        codigo: `CREATE INDEX idx_libros_genero ON libros (genero);
--           nombre               tabla  columna

-- la consulta no cambia:
SELECT titulo FROM libros WHERE genero = 'novela';`,
        subtitulos: [
          'Un nombre que explique qué es: idx, la tabla y la columna.',
          'La columna es la que aparece en el WHERE.',
          'Se crea una vez. La base lo mantiene al día y decide cuándo usarlo.',
        ],
      },
      {
        titulo: 'UNIQUE: rápido y sin repetidos',
        codigo: `CREATE UNIQUE INDEX idx_libros_isbn ON libros (isbn);

INSERT INTO libros (titulo, isbn) VALUES ('Copia', '978-3');
-- UNIQUE constraint failed: libros.isbn`,
        subtitulos: [
          'Con UNIQUE, el índice cumple dos trabajos: acelera y prohíbe repetir.',
          'La regla vive en la base: se cumple aunque tu código falle o lleguen dos peticiones a la vez.',
          'Úsalo cuando el valor identifica algo: un ISBN, una matrícula, un documento.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `CREATE INDEX idx_a ON libros (titulo);
CREATE INDEX idx_b ON libros (genero);
CREATE INDEX idx_c ON libros (paginas);
-- "por si acaso"

EXPLAIN QUERY PLAN SELECT titulo FROM libros WHERE isbn = '978-3';
-- SCAN libros`,
        subtitulos: [
          'El error más común: crear índices por si acaso, y ninguno en la columna que se busca.',
          'Cada uno ocupa espacio y se actualiza en cada INSERT.',
          'Parte de la consulta: mira su WHERE, crea ese índice y compruébalo con EXPLAIN QUERY PLAN.',
        ],
      },
    ],
    traza: {
      titulo: 'La misma consulta, antes y después',
      ayuda: 'La tabla coches tiene 20 000 filas.',
      rotulo: 'Qué hace la base',
      codigo: `SELECT modelo FROM coches WHERE matricula = 'KLM42';
CREATE UNIQUE INDEX idx_coches_matricula ON coches (matricula);
SELECT modelo FROM coches WHERE matricula = 'KLM42';
INSERT INTO coches (modelo, matricula) VALUES ('Otro', 'KLM42');`,
      pasos: [
        { l: 1, m: [['plan', 'SCAN coches'], ['filas leídas', '20 000']], nota: 'Sin índice lee la tabla entera, aunque encuentre el coche al principio: podría haber otro igual.' },
        { l: 2, m: [['índice', 'matrícula → fila'], ['repetidos', 'prohibidos']], nota: 'Ordena las matrículas una vez y guarda dónde está cada una.' },
        { l: 3, m: [['plan', 'SEARCH ... USING INDEX'], ['filas leídas', '1']], s: 'Twingo', nota: 'La consulta es idéntica. Ahora va directa.' },
        { l: 4, m: [['resultado', 'rechazado']], s: 'UNIQUE constraint failed: coches.matricula', nota: 'La matrícula ya existe: la base no guarda la segunda.' },
      ],
    },
    quiz: {
      pregunta: 'La consulta lenta es SELECT * FROM facturas WHERE numero = 88. ¿Qué índice la acelera?',
      opciones: ['Uno en facturas (id)', 'Uno en facturas (numero)', 'Uno en cada columna de facturas'],
      correcta: 1,
      porque: [
        'La consulta no busca por id, y además la clave primaria ya se busca rápido.',
        'Eso es: el índice va en la columna que filtra el WHERE.',
        'Uno de ellos serviría, pero los demás solo frenarían las escrituras.',
      ],
    },
    guiado: {
      enunciado: 'En **alumnos**(id, nombre, documento), consigue que buscar por **documento** sea rápido y que no se pueda repetir.',
      codigo: `CREATE ___ INDEX idx_alumnos_documento
ON ___ (___);`,
      huecos: [
        { ok: ['UNIQUE', 'unique', 'Unique'], pista: 'La palabra que prohíbe los repetidos.' },
        { ok: ['alumnos'], pista: 'La tabla.' },
        { ok: ['documento'], pista: 'La columna por la que se busca.' },
      ],
    },
  },

  'sql-8': {
    corto: 'Que use el índice',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el índice guarda la columna tal cual',
        codigo: `índice de dia (ordenado)
2024-12-30 09:00
2025-01-02 10:15
2025-07-19 16:40
2026-01-01 08:00

WHERE strftime('%Y', dia) = '2025'   -- ¿dónde está "2025"?`,
        subtitulos: [
          'El índice tiene los días ordenados, no los años.',
          'Al pasar la columna por una función, la base ya no puede usar ese orden.',
          'Lee todas las filas y calcula la función en cada una.',
        ],
      },
      {
        titulo: 'Deja la columna sola: usa un rango',
        codigo: `-- las citas de 2025
SELECT id, paciente
FROM citas
WHERE dia >= '2025-01-01'
  AND dia < '2026-01-01';

-- SEARCH citas USING INDEX (dia>? AND dia<?)`,
        subtitulos: [
          'Un año es un rango: tiene un principio y un final.',
          'La columna queda sola a la izquierda. Los valores, a la derecha.',
          'La base salta al principio, lee en orden y para al llegar al final.',
        ],
      },
      {
        titulo: 'Por qué "menor que" el día siguiente',
        codigo: `'2025-12-31 18:30' > '2025-12-31'    -- verdadero

dia <= '2025-12-31'     deja fuera las 18:30
dia <  '2026-01-01'     las incluye`,
        subtitulos: [
          'La columna guarda día y hora. Un día sin hora vale como su primer instante.',
          'Por eso <= con el último día pierde casi todo ese día.',
          'Con < y el primer día del periodo siguiente no se pierde nada, tenga el mes 28 días o 31.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `WHERE dia BETWEEN '2025-01-01' AND '2025-12-31'

-- rápida, usa el índice...
-- ...y le faltan las citas del 31 de diciembre`,
        subtitulos: [
          'El error más común: arreglar la velocidad y romper el resultado.',
          'No sale ningún error: solo faltan filas.',
          'Cuando reescribas una consulta, compara cuántas filas daba antes y cuántas da ahora.',
        ],
      },
    ],
    traza: {
      titulo: 'De leer todo a ir directo',
      ayuda: 'La tabla ventas tiene 12 000 filas y un índice en dia. Buscamos el 5 de junio.',
      rotulo: 'Qué hace la base',
      codigo: `SELECT id FROM ventas
WHERE date(dia) = '2025-06-05';
SELECT id FROM ventas
WHERE dia >= '2025-06-05'
  AND dia < '2025-06-06';`,
      pasos: [
        { l: 2, m: [['plan', 'SCAN ventas'], ['filas leídas', '12 000']], nota: 'date(dia) se calcula en cada fila: el índice no sirve.' },
        { l: 4, m: [['salta a', '2025-06-05 00:00']], nota: 'Con la columna sola, el índice dice dónde empieza el día.' },
        { l: 5, m: [['para en', '2025-06-06'], ['plan', 'SEARCH ventas USING INDEX']], nota: 'Lee en orden y se detiene al llegar al día siguiente.' },
        { l: null, m: [['filas', 'las mismas'], ['filas leídas', 'solo las de ese día']], nota: 'Mismo resultado y mucho menos trabajo.' },
      ],
    },
    quiz: {
      pregunta: 'Hay un índice en precio. ¿Qué filtro puede usarlo?',
      opciones: ['WHERE precio * 2 > 100', 'WHERE abs(precio) > 50', 'WHERE precio > 100 / 2'],
      correcta: 2,
      porque: [
        'La columna está dentro de una cuenta: hay que calcularla en cada fila.',
        'abs() envuelve la columna, así que el orden del índice ya no sirve.',
        'Eso es: precio está solo. La cuenta se hace una vez, al otro lado.',
      ],
    },
    guiado: {
      enunciado: 'En **mensajes**(id, enviado), con índice en **enviado** (día y hora), trae los de **febrero de 2026** usando el índice.',
      codigo: `SELECT id
FROM mensajes
WHERE enviado ___ '2026-02-01'
  AND enviado ___ '___';`,
      huecos: [
        { ok: ['>='], pista: 'El 1 de febrero entra: mayor o igual.' },
        { ok: ['<'], pista: 'El límite final no entra.' },
        { ok: ['2026-03-01'], pista: 'El primer día del mes siguiente.' },
      ],
    },
  },
};
