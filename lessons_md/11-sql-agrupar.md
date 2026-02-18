---
id: l-sql-agrupar
grupo: sql
min: 11
titulo: Agrupar, LEFT JOIN y subconsultas
resumen: GROUP BY y HAVING, no perder filas con LEFT JOIN y comparar contra un promedio con subconsultas.
practica: sql-4, sql-5, sql-6
clave:
- WHERE filtra filas antes de agrupar; HAVING filtra grupos después.
- Para conservar filas sin pareja usa LEFT JOIN y cuenta una columna de la tabla derecha, no COUNT(*).
- Una subconsulta correlacionada se evalúa en relación con cada fila de la consulta externa.
- Agrupa por la clave (id), no solo por el nombre: dos cosas distintas pueden llamarse igual.
---
Seguimos con las tablas `libros(id, titulo, autor_id, precio, paginas)` y `autores(id, nombre, pais)`.

## GROUP BY: un resumen por grupo
~~~
SELECT autor_id, COUNT(*) AS cantidad, AVG(precio) AS precio_medio
FROM libros
GROUP BY autor_id;
~~~

`GROUP BY` agrupa las filas con el mismo valor y la agregación se calcula **por grupo**. Regla de oro: en el `SELECT`, toda columna que no sea una agregación debe estar en el `GROUP BY`.

## WHERE contra HAVING
Se ejecutan en momentos distintos. El orden lógico real de una consulta es:

~~~
FROM / JOIN  →  WHERE  →  GROUP BY  →  HAVING  →  SELECT  →  ORDER BY
~~~

- `WHERE` filtra **filas** antes de agrupar. No puede usar agregaciones.
- `HAVING` filtra **grupos** después de agrupar. Aquí sí puedes usar `COUNT`, `SUM`, etc.

~~~
SELECT autor_id, COUNT(*) AS cantidad
FROM libros
WHERE precio > 10            -- primero descarta libros baratos
GROUP BY autor_id
HAVING COUNT(*) >= 3          -- luego, solo autores con 3 o más
ORDER BY cantidad DESC;
~~~

Consecuencia de ese orden: no puedes usar un alias del `SELECT` dentro de `WHERE`, porque todavía no existe.

## LEFT JOIN: no perder filas
Un `JOIN` normal descarta los autores sin libros. Si quieres **todos los autores**, también los que tienen 0 libros, usa `LEFT JOIN`: conserva todas las filas de la tabla de la izquierda y, donde no hay pareja, rellena con `NULL`.

~~~
SELECT a.nombre, COUNT(l.id) AS libros
FROM autores a
LEFT JOIN libros l ON l.autor_id = a.id
GROUP BY a.id, a.nombre;
~~~

Fíjate en dos detalles importantes:

- Se cuenta `COUNT(l.id)`, no `COUNT(*)`. Un autor sin libros produce **una** fila con `l.id` nulo: `COUNT(*)` diría 1, `COUNT(l.id)` dice 0, que es lo correcto.
- Se agrupa por `a.id` además del nombre, por si dos autores se llaman igual.

| Tipo | Conserva |
| --- | --- |
| `INNER JOIN` | Solo las filas con pareja en ambas |
| `LEFT JOIN` | Todas las de la izquierda |
| `RIGHT JOIN` | Todas las de la derecha |
| `FULL JOIN` | Todas las de ambas |

## Subconsultas
Una consulta dentro de otra. La más simple devuelve un valor:

~~~
SELECT titulo
FROM libros
WHERE precio > (SELECT AVG(precio) FROM libros);
~~~

### Subconsulta correlacionada
Cuando la comparación depende de **la fila actual**, la subconsulta se relaciona con la externa:

~~~
SELECT l.titulo
FROM libros l
WHERE l.precio > (
  SELECT AVG(l2.precio)
  FROM libros l2
  WHERE l2.autor_id = l.autor_id   -- depende de la fila externa
);
~~~

Lee: "libros más caros que el promedio **de su propio autor**". La subconsulta se evalúa en relación con cada fila de fuera. Hay alternativas modernas (CTE con `WITH`, funciones de ventana) que verás en la Parte 2.

## Cómo razonar una consulta difícil
1. ¿Qué **una fila** del resultado representa? (un autor, un libro, un grupo)
2. ¿De qué tabla sale cada columna? Eso decide los `JOIN`.
3. ¿Hay que no perder filas? `LEFT JOIN`.
4. ¿Resumes? `GROUP BY`. ¿Filtras el resumen? `HAVING`.
5. ¿Comparas contra un valor calculado? Subconsulta.
