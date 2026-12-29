// Ruta de SQL. Se ejecuta de verdad con SQLite (ver runner.js y tests_sql.js).
const DATA = 'Tablas: **deptos**(id, nombre) y **empleados**(id, nombre, depto_id, sueldo, jefe_id). El departamento Legal no tiene empleados.';

const track = { id: 'sql', name: 'Bases de datos y SQL', lang: 'sql', color: '#F4D35E', blurb: 'Consultas, joins, agrupaciones, subconsultas e índices.' };

const challenges = [
  {
    id: 'sql-1', track: 'sql', level: 1, title: 'Filtrar y ordenar',
    brief: `${DATA}\n\nEscribe una consulta que devuelva **nombre** y **sueldo** de los empleados que ganan **más de 3000**, del que más gana al que menos.`,
    starter: `-- tu consulta aquí\n`,
    solution: `SELECT nombre, sueldo\nFROM empleados\nWHERE sueldo > 3000\nORDER BY sueldo DESC;\n`,
    checks: [
      [/\bSELECT\b/i, 'Usas SELECT', 'Empieza con SELECT nombre, sueldo.'],
      [/\bFROM\s+empleados\b/i, 'Lees de empleados', 'Indica la tabla con FROM empleados.'],
      [/\bWHERE\b[\s\S]*sueldo\s*>\s*3000/i, 'Filtras con WHERE', 'Filtra con WHERE sueldo > 3000.', 2],
      [/\bORDER\s+BY\s+sueldo\s+DESC/i, 'Ordenas descendente', 'Ordena con ORDER BY sueldo DESC.', 2],
    ],
    hints: ['WHERE filtra filas antes de ordenar.', 'Sin DESC el orden es ascendente.'],
    learn: ['SELECT, FROM, WHERE, ORDER BY', 'Orden lógico de ejecución de una consulta', 'NULL y comparaciones'],
    search: ['sqlbolt.com', 'sqlzoo.net', 'sqlite.org/lang_select.html'],
  },
  {
    id: 'sql-2', track: 'sql', level: 1, title: 'Funciones de agregación',
    brief: `${DATA}\n\nDevuelve **una sola fila** con la cantidad de empleados y el sueldo promedio.`,
    starter: `-- tu consulta aquí\n`,
    solution: `SELECT COUNT(*) AS total, AVG(sueldo) AS promedio\nFROM empleados;\n`,
    checks: [
      [/\bCOUNT\s*\(/i, 'Usas COUNT', 'Cuenta filas con COUNT(*).', 2],
      [/\bAVG\s*\(\s*sueldo\s*\)/i, 'Usas AVG(sueldo)', 'Promedia con AVG(sueldo).', 2],
      [/\bFROM\s+empleados\b/i, 'Lees de empleados', 'Añade FROM empleados.'],
    ],
    hints: ['Las funciones de agregación colapsan muchas filas en una.', 'Puedes poner dos agregaciones en el mismo SELECT.'],
    learn: ['COUNT, SUM, AVG, MIN, MAX', 'COUNT(*) vs COUNT(columna) y los NULL', 'Alias con AS'],
    search: ['sqlbolt.com: lección de agregaciones', 'sqlite.org/lang_aggfunc.html'],
  },
  {
    id: 'sql-3', track: 'sql', level: 2, title: 'JOIN entre tablas',
    brief: `${DATA}\n\nDevuelve el **nombre del empleado** y el **nombre de su departamento**, ordenado por nombre de empleado.`,
    starter: `-- tu consulta aquí\n`,
    solution: `SELECT e.nombre AS empleado, d.nombre AS depto\nFROM empleados e\nJOIN deptos d ON d.id = e.depto_id\nORDER BY e.nombre;\n`,
    checks: [
      [/\bJOIN\s+deptos\b/i, 'Unes con deptos', 'Une con JOIN deptos.', 3],
      [/\bON\b[\s\S]*depto_id/i, 'Condición ON con depto_id', 'Une por la clave: ON d.id = e.depto_id.', 3],
      [/\bORDER\s+BY\b/i, 'Ordenas el resultado', 'Añade ORDER BY nombre del empleado.'],
    ],
    hints: ['Un JOIN empareja filas de dos tablas por una clave.', 'Usa alias (e, d) para evitar nombres ambiguos.'],
    learn: ['Claves primarias y foráneas', 'INNER JOIN', 'Alias de tablas'],
    search: ['sqlbolt.com: lección de joins', '"sql joins visualized"'],
  },
  {
    id: 'sql-4', track: 'sql', level: 2, title: 'GROUP BY y HAVING',
    brief: `${DATA}\n\nPara cada departamento con **más de un empleado**, devuelve el **nombre del departamento** y la **suma de sueldos**, del mayor total al menor.`,
    starter: `-- tu consulta aquí\n`,
    solution: `SELECT d.nombre AS depto, SUM(e.sueldo) AS total\nFROM empleados e\nJOIN deptos d ON d.id = e.depto_id\nGROUP BY d.id, d.nombre\nHAVING COUNT(*) > 1\nORDER BY total DESC;\n`,
    checks: [
      [/\bGROUP\s+BY\b/i, 'Usas GROUP BY', 'Agrupa por departamento con GROUP BY.', 3],
      [/\bHAVING\b[\s\S]*COUNT/i, 'Filtras grupos con HAVING', 'Filtra grupos (no filas) con HAVING COUNT(*) > 1.', 3],
      [/\bSUM\s*\(/i, 'Usas SUM', 'Suma con SUM(sueldo).'],
      [/\bORDER\s+BY\b[\s\S]*DESC/i, 'Ordenas descendente', 'Ordena el total de mayor a menor.'],
    ],
    hints: ['WHERE filtra filas; HAVING filtra grupos ya agregados.', 'Todo lo que no sea agregación en el SELECT va en el GROUP BY.'],
    learn: ['Orden de ejecución: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY', 'WHERE vs HAVING', 'Agrupar por clave, no por nombre'],
    search: ['sqlbolt.com', '"sql group by having tutorial"'],
  },
  {
    id: 'sql-5', track: 'sql', level: 3, title: 'LEFT JOIN y conteo de ceros',
    brief: `${DATA}\n\nDevuelve **todos** los departamentos con su **cantidad de empleados**, incluyendo los que tienen **0**. Columnas: depto, cantidad. Ordena por depto.`,
    starter: `-- tu consulta aquí\n`,
    solution: `SELECT d.nombre AS depto, COUNT(e.id) AS cantidad\nFROM deptos d\nLEFT JOIN empleados e ON e.depto_id = d.id\nGROUP BY d.id, d.nombre\nORDER BY d.nombre;\n`,
    checks: [
      [/\bLEFT\s+(OUTER\s+)?JOIN\b/i, 'Usas LEFT JOIN', 'Para conservar deptos sin empleados usa LEFT JOIN desde deptos.', 3],
      [/FROM\s+deptos[\s\S]*LEFT\s+(OUTER\s+)?JOIN\s+empleados/i, 'deptos es la tabla izquierda', 'La tabla que quieres conservar entera va a la izquierda: FROM deptos ... LEFT JOIN empleados.', 2],
      [/COUNT\s*\(\s*e\.\w+\s*\)/i, 'COUNT sobre columna de empleados', 'COUNT(*) contaría 1 para Legal; usa COUNT(e.id), que ignora NULL.', 3],
      [/\bGROUP\s+BY\b/i, 'Agrupas', 'Agrupa por departamento.'],
    ],
    hints: ['LEFT JOIN conserva todas las filas de la izquierda y rellena con NULL.', 'COUNT(*) cuenta la fila aunque sea toda NULL; COUNT(columna) no.'],
    learn: ['INNER vs LEFT vs RIGHT vs FULL JOIN', 'Cómo se comporta NULL en agregaciones', 'Diseñar consultas que no pierdan filas sin coincidencia'],
    search: ['"sql left join count zero"', 'sqlzoo.net', 'use-the-index-luke.com'],
  },
  {
    id: 'sql-6', track: 'sql', level: 3, title: 'Subconsultas: sobre el promedio',
    brief: `${DATA}\n\nDevuelve el **nombre** de los empleados que ganan **más que el promedio de su propio departamento**.`,
    starter: `-- tu consulta aquí\n`,
    solution: `SELECT e.nombre\nFROM empleados e\nWHERE e.sueldo > (\n  SELECT AVG(x.sueldo)\n  FROM empleados x\n  WHERE x.depto_id = e.depto_id\n)\nORDER BY e.nombre;\n`,
    checks: [
      [/\bSELECT\b[\s\S]*\bSELECT\b|\bOVER\s*\(|\bWITH\b/i, 'Subconsulta, CTE o ventana', 'Necesitas una subconsulta correlacionada, un CTE o una función de ventana.', 3],
      [/\bAVG\s*\(/i, 'Calculas el promedio', 'Calcula AVG(sueldo) por departamento.', 2],
      [/depto_id\s*=\s*\w+\.depto_id|PARTITION\s+BY\s+(\w+\.)?depto_id|GROUP\s+BY\s+(\w+\.)?depto_id/i, 'Promedio por departamento', 'El promedio debe ser de SU departamento: correlaciona por depto_id.', 3],
      [/sueldo\s*>/i, 'Comparas sueldo > promedio', 'Compara con sueldo > (promedio).'],
    ],
    hints: ['Una subconsulta correlacionada se ejecuta por cada fila de la consulta externa.', 'Alternativa moderna: AVG(sueldo) OVER (PARTITION BY depto_id).'],
    learn: ['Subconsultas correlacionadas', 'CTEs (WITH)', 'Funciones de ventana', 'Índices y planes de ejecución (EXPLAIN)'],
    search: ['"sql window functions tutorial"', 'sqlite.org/windowfunctions.html', '"Use The Index, Luke"'],
  },
  {
    id: 'sql-7', track: 'sql', level: 3, lesson: 'l-sql-indices', title: 'Tu primer índice',
    brief: `La tabla **clientes**(id, nombre, email, ciudad) tiene 20 000 filas. Cada vez que alguien entra en la web se ejecuta:\n\nSELECT nombre FROM clientes WHERE email = 'ana@correo.com';\n\nHoy la base lee la tabla entera. Escribe **un solo índice** que consiga dos cosas:\n- La consulta va directa a la fila.\n- La base **rechaza** a un segundo cliente con el mismo email.\n\nSe comprueba con EXPLAIN QUERY PLAN y con un cliente repetido.`,
    starter: `-- tu índice aquí\n`,
    solution: `CREATE UNIQUE INDEX idx_clientes_email ON clientes (email);\n`,
    checks: [
      [/\bCREATE\s+(UNIQUE\s+)?INDEX\b/i, 'Creas un índice', 'La forma es CREATE INDEX nombre ON tabla (columna).', 2],
      [/\bON\s+clientes\s*\(\s*email\s*\)/i, 'Sobre clientes (email)', 'El índice va sobre la columna del WHERE: ON clientes (email).', 3],
      [/\bCREATE\s+UNIQUE\s+INDEX\b/i, 'Impides los repetidos', 'Un índice normal acelera, pero deja repetir. Hay una palabra que lo impide.', 3],
    ],
    hints: ['Mira qué columna aparece en el WHERE: esa es la que necesita el índice.', 'La palabra UNIQUE va entre CREATE e INDEX.'],
    learn: ['Qué es un índice y cuándo se usa', 'Índices únicos: rapidez y una regla a la vez', 'EXPLAIN QUERY PLAN: SCAN frente a SEARCH'],
    search: ['use-the-index-luke.com/es', 'sqlite.org/lang_createindex.html', 'postgresql.org/docs/current/indexes-unique.html'],
  },
  {
    id: 'sql-8', track: 'sql', level: 3, lesson: 'l-sql-indices-2', title: 'La consulta que ignora el índice',
    brief: `La tabla **pedidos**(id, cliente, fecha, total) tiene un índice en **fecha**, que guarda día y hora: '2025-03-31 18:30'. Esta consulta trae los pedidos de marzo de 2025 y es correcta, pero lee la tabla entera:\n\nSELECT id, total FROM pedidos WHERE strftime('%Y-%m', fecha) = '2025-03';\n\nReescríbela para que devuelva **los mismos pedidos** usando el índice. No crees índices nuevos. El orden de las filas da igual.`,
    starter: `SELECT id, total\nFROM pedidos\nWHERE strftime('%Y-%m', fecha) = '2025-03';\n`,
    solution: `SELECT id, total\nFROM pedidos\nWHERE fecha >= '2025-03-01'\n  AND fecha < '2025-04-01';\n`,
    checks: [
      [/^(?![\s\S]*\b(strftime|substr|substring|date|datetime|julianday)\s*\()[\s\S]*\bfecha\b/i, 'La columna fecha va sola', 'Quita la función que envuelve a fecha: con ella, el índice no sirve.', 4],
      [/\bfecha\s*>=\s*'2025-03-01/i, 'Empieza el 1 de marzo', "Empieza el rango con fecha >= '2025-03-01'.", 2],
      [/\bfecha\s*<\s*'2025-04-01/i, 'Termina antes del 1 de abril', 'Cierra el rango con "menor que" el primer día del mes siguiente.', 3],
    ],
    hints: ['Un mes es un rango: tiene un principio y un final.', "'2025-03-31 18:30' es mayor que '2025-03-31'. Por eso el final se escribe con el día siguiente y con <."],
    learn: ['Por qué una función sobre la columna deja el índice sin usar', 'Rangos de fechas: incluye el inicio y excluye el final', 'El fallo de BETWEEN con fechas que llevan hora'],
    search: ['use-the-index-luke.com/es', 'sqlite.org/queryplanner.html', '"sargable query"'],
  },
];

module.exports = { track, challenges };
