---
id: l-sql-indices-2
grupo: sql
min: 9
titulo: Por qué la base no usa tu índice
resumen: Creaste el índice y la consulta sigue lenta. Las cinco causas más comunes y cómo arreglar cada una.
practica: sql-8
objetivos:
- Reconocer las consultas que dejan un índice sin usar.
- Reescribir un filtro de fechas para que use el índice.
- Seguir un orden para arreglar una consulta lenta.
clave:
- Si envuelves la columna en una función, el índice de esa columna deja de servir.
- Para filtrar un mes, usa un rango: desde el primer día y antes del primer día del mes siguiente.
- Una búsqueda que empieza por % no puede usar un índice normal.
- En una tabla pequeña, o si pides casi todas las filas, leerla entera es lo correcto.
---
Creas el índice, vuelves a medir y nada cambia. Casi siempre la causa está en **cómo está escrita la consulta**.

## Causa 1: una función sobre la columna
~~~
-- hay un índice en email, pero aquí no sirve
SELECT nombre FROM clientes WHERE lower(email) = 'ana@correo.com';
~~~

El índice guarda `email`, no `lower(email)`. Para la base son valores distintos, así que lee toda la tabla y calcula la función en cada fila.

Dos arreglos:
- Guarda el correo ya en minúsculas y compara la columna sola.
- Crea el índice sobre la misma expresión: `CREATE INDEX idx_clientes_email_min ON clientes (lower(email));`

## Causa 2: fechas con función
Es el caso más frecuente en el trabajo: "las citas de 2026".

~~~
-- lee toda la tabla
WHERE strftime('%Y', dia) = '2026'

-- salta directo con un índice en dia
WHERE dia >= '2026-01-01' AND dia < '2027-01-01'
~~~

Deja la columna sola a un lado y pon el cálculo al otro. Fíjate en el final: **menor que** el primer día del periodo siguiente.

## Por qué no BETWEEN con el último día
Si la columna guarda también la hora, `'2026-12-31 18:30'` es mayor que `'2026-12-31'`.

~~~
WHERE dia BETWEEN '2026-01-01' AND '2026-12-31'
-- pierde casi todo el 31 de diciembre
~~~

No da ningún error: solo faltan filas. Con `<` y el día siguiente no pasa.

## Causa 3: LIKE que empieza por %
~~~
WHERE nombre LIKE '%ana%'
~~~

Es como buscar en una agenda los apellidos que **contienen** "ana": el orden no te ayuda. Para buscar dentro de un texto existen los índices de texto completo: FTS5 en SQLite y `tsvector` o `pg_trgm` en PostgreSQL.

## Causa 4: la columna no va primero
Un índice `(medico_id, dia)` no sirve para saltar a `WHERE dia = '2026-06-01'`. Si esa consulta es importante, necesita su propio índice, que empiece por `dia`.

## Causa 5: la base tiene razón
Si la tabla tiene 50 filas, o la consulta pide casi todas, leerla entera cuesta menos que ir y volver del índice. Ver `SCAN` ahí no es un problema.

Por eso se prueba con una cantidad de datos parecida a la real.

## Leer el plan en cada base

| Base de datos | Cómo lo pides | Lee todo | Usa el índice |
| --- | --- | --- | --- |
| SQLite | `EXPLAIN QUERY PLAN` | `SCAN` | `SEARCH ... USING INDEX` |
| PostgreSQL | `EXPLAIN ANALYZE` | `Seq Scan` | `Index Scan` |

`EXPLAIN ANALYZE` **ejecuta** la consulta de verdad. No lo pruebes con un `DELETE` en producción.

## Qué hacer con una consulta lenta
1. Busca cuál es: mira los logs o mide cada consulta.
2. Mira su plan y anota el tiempo.
3. Comprueba si la columna del `WHERE` está sola y tiene índice.
4. Cambia **una** cosa.
5. Mide otra vez. Si no mejora, deshazlo.

En PostgreSQL, sobre una tabla en uso, crea el índice con `CREATE INDEX CONCURRENTLY`. Tarda más, pero no bloquea las escrituras.

## Dónde mirar cuando dudes
- [Use The Index, Luke](#/recursos/sql) explica cada caso con dibujos, y está en español.
- La documentación de tu base de datos: busca "indexes" y "explain".
