---
id: l-sql-indices
grupo: sql
min: 20
titulo: Índices: encontrar sin leer toda la tabla
resumen: Mira cómo busca una base de datos con índice y sin él, elige las columnas en el orden correcto y compruébalo con EXPLAIN.
practica: sql-7
objetivos:
- Explicar qué es un índice y por qué acelera una búsqueda.
- Elegir las columnas y su orden a partir de la consulta.
- Comprobar con EXPLAIN si la base lo usa.
- Decir cuándo un índice estorba.
clave:
- Un índice es una lista ordenada que dice dónde está cada fila; sin él, la base lee la tabla entera.
- En un índice de varias columnas, primero va la que filtras con = y después la del rango o el orden.
- SCAN lee todo y SEARCH va directo; se comprueba con EXPLAIN, no se supone.
- Cada índice ocupa espacio y frena las escrituras: crea solo los que una consulta necesita.
---
Una app va rápida con 100 clientes y se arrastra con 200.000. Muchas veces el código no tiene la culpa: a la base de datos le falta un índice.

## Qué es un índice
Es una lista aparte, **ordenada**, que dice en qué fila está cada valor. Como el índice de un libro: en vez de hojearlo entero, vas a la palabra y ella te da la página.

Al estar ordenada, cada comparación descarta la mitad de lo que queda. En un millón de valores bastan unas 20 comparaciones.

## Se crea una vez y trabaja solo
~~~
CREATE INDEX idx_productos_codigo ON productos (codigo);
~~~

Tus consultas no cambian. La base decide en cada una si le conviene usarlo, y lo actualiza cuando insertas, cambias o borras filas.

## Los que ya tienes sin pedirlos
- La clave primaria (`PRIMARY KEY`) ya se busca rápido.
- Una columna `UNIQUE` lleva su propio índice: así comprueba que no haya repetidos.
- Una clave foránea **no** siempre lo lleva. En PostgreSQL y en SQLite lo creas tú.

## El orden de las columnas
Un índice `(medico_id, dia)` es como una agenda ordenada por apellido y, dentro de cada apellido, por nombre. Sirve para buscar un apellido, pero no para buscar a todas las personas que se llaman Ana.

| Consulta | ¿Usa `(medico_id, dia)`? |
| --- | --- |
| `WHERE medico_id = 7` | Sí |
| `WHERE medico_id = 7 AND dia >= '2026-06-01'` | Sí, con las dos columnas |
| `WHERE dia >= '2026-06-01'` | No puede saltar: `dia` no va primero |

## Cuánto se nota
Medido en SQLite, buscando un cliente por su correo entre 200.000: **11 ms** leyendo la tabla y **0,003 ms** con el índice. En tu equipo saldrán otros números; lo que importa es la diferencia.

Y el precio, insertando 200.000 filas:

| Índices en la tabla | Tiempo |
| --- | --- |
| Ninguno | 0,16 s |
| 1 | 0,34 s |
| 5 | 1,33 s |

## Dónde seguir
- [Por qué la base no usa tu índice](#/leccion/l-sql-indices-2)
- [Documentación y práctica de SQL](#/recursos/sql)
