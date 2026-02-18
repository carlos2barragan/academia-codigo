---
id: l-sql-consultas
grupo: sql
min: 11
titulo: Consultar una tabla y unir tablas
resumen: SELECT, WHERE, ORDER BY, funciones de agregación, NULL y JOIN para combinar tablas.
practica: sql-1, sql-2, sql-3
clave:
- El orden de escritura es SELECT, FROM, WHERE, ORDER BY, pero la base de datos filtra primero con WHERE.
- NULL no es igual a nada, ni siquiera a NULL: usa IS NULL.
- COUNT(*) cuenta filas; COUNT(columna) ignora los NULL.
- Un JOIN une filas donde coincide la clave foránea con la clave primaria.
---
SQL es el idioma para **preguntarle datos a una base de datos**. No dices *cómo* buscarlos, dices *qué* quieres, y el motor decide cómo.

Usaremos dos tablas de ejemplo (distintas a las de los retos):

~~~
libros(id, titulo, autor_id, precio, paginas)
autores(id, nombre, pais)
~~~

## Lo básico: SELECT, FROM, WHERE
~~~
SELECT titulo, precio
FROM libros
WHERE precio > 20
ORDER BY precio DESC;
~~~

- `SELECT` elige las **columnas** que quieres ver.
- `FROM` dice de qué **tabla**.
- `WHERE` filtra **filas**.
- `ORDER BY` ordena: `ASC` (de menor a mayor, el valor por defecto) o `DESC`.

Operadores útiles en `WHERE`: `=`, `<>` (distinto), `<`, `>`, `<=`, `>=`, `AND`, `OR`, `NOT`, `IN (1, 2, 3)`, `BETWEEN 10 AND 20`, `LIKE 'Don%'` (el `%` es un comodín).

## Las columnas pueden calcularse y renombrarse
~~~
SELECT titulo, precio * 1.21 AS precio_con_iva
FROM libros;
~~~

`AS` pone un **alias**: un nombre para la columna resultante.

## NULL: la ausencia de valor
`NULL` significa "no sé" o "no hay dato". Tiene una regla que sorprende a todos: **cualquier comparación con NULL no es verdadera ni falsa, es desconocida**.

~~~
WHERE paginas = NULL     -- nunca devuelve nada
WHERE paginas IS NULL    -- así sí
WHERE paginas IS NOT NULL
~~~

## Funciones de agregación
Resumen muchas filas en un valor:

| Función | Qué hace |
| --- | --- |
| `COUNT(*)` | Cuenta filas |
| `COUNT(columna)` | Cuenta filas donde esa columna **no es NULL** |
| `SUM(x)`, `AVG(x)` | Suma y promedio (ignoran NULL) |
| `MIN(x)`, `MAX(x)` | Menor y mayor |

~~~
SELECT COUNT(*) AS total, AVG(precio) AS precio_medio
FROM libros;
~~~

Sin `GROUP BY`, una agregación devuelve **una sola fila** con el resumen de toda la tabla.

## Unir tablas con JOIN
Los datos se reparten en tablas para no repetirlos. Cada libro guarda solo el `autor_id`; el nombre vive en `autores`. Para verlos juntos:

~~~
SELECT l.titulo, a.nombre
FROM libros AS l
JOIN autores AS a ON a.id = l.autor_id
ORDER BY l.titulo;
~~~

- `autor_id` es una **clave foránea**: apunta a la **clave primaria** `autores.id`.
- `ON` dice cómo se emparejan las filas.
- Los alias cortos (`l`, `a`) evitan escribir nombres largos y resuelven ambigüedades si dos tablas tienen una columna con el mismo nombre.
- `JOIN` a secas es un `INNER JOIN`: solo salen las filas que **tienen pareja en ambas tablas**. Un libro sin autor, o un autor sin libros, no aparecerían.

## Errores típicos
- Olvidar el `ON` y obtener un producto cartesiano (cada fila con todas las demás).
- Ordenar por una columna y esperar que el orden se mantenga sin `ORDER BY`: sin él, el orden no está garantizado.
- Usar `= NULL` en vez de `IS NULL`.

## Cómo practicar
Mira qué columnas pide el enunciado, qué tablas necesitas y si hay que filtrar, resumir o unir. Escribe la consulta por partes: primero el `FROM`, luego el `WHERE`, al final el `SELECT`.
