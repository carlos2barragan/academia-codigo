---
id: l-sen-datos
grupo: sis
min: 14
titulo: SQL avanzado: ventanas, CTE recursivos, índices y transacciones
resumen: Funciones de ventana, jerarquías, cómo piensa un índice, atomicidad con ACID y cómo diagnosticar una consulta lenta.
practica: datos-1, datos-2, datos-3, datos-4, datos-5
clave:
- Una función de ventana calcula sobre un grupo sin colapsar las filas; ROW_NUMBER() con PARTITION BY da el top-N por grupo.
- Un CTE recursivo recorre jerarquías: caso base, UNION ALL, paso recursivo.
- En un índice compuesto importa el orden: igualdades primero, luego el rango u orden.
- Una transacción es todo o nada; ante un error haz rollback.
- Ante una consulta lenta: confirma, mide con EXPLAIN y cambia una cosa a la vez.
---
Se asume que ya dominas JOIN y GROUP BY (lecciones de SQL de la Parte 1).

## Funciones de ventana
`GROUP BY` **colapsa** las filas de cada grupo. Una función de ventana calcula sobre un grupo **sin colapsarlas**: sigues viendo cada fila, con un valor extra.

~~~
SELECT nombre, depto, sueldo,
       ROW_NUMBER() OVER (PARTITION BY depto ORDER BY sueldo DESC) AS puesto
FROM empleados;
~~~

- `PARTITION BY` define los grupos (como `GROUP BY` pero sin colapsar).
- `ORDER BY` dentro de `OVER` define el orden dentro de cada grupo.
- `ROW_NUMBER()` numera 1, 2, 3... sin empates; `RANK()` repite el número en empates y salta; `DENSE_RANK()` repite sin saltar.
- También: `LAG` / `LEAD` (fila anterior/siguiente), `SUM(...) OVER (...)` para acumulados.

**Top-N por grupo** ("el que más gana de cada departamento"): numera dentro de una subconsulta o CTE y filtra después, porque no puedes usar la ventana directamente en `WHERE`.

~~~
WITH r AS (
  SELECT nombre, depto,
         ROW_NUMBER() OVER (PARTITION BY depto ORDER BY sueldo DESC) AS n
  FROM empleados
)
SELECT depto, nombre FROM r WHERE n = 1 ORDER BY depto;
~~~

Si quieres incluir a todos los empatados en primer lugar, usa `RANK()` en vez de `ROW_NUMBER()`.

## CTE recursivos: jerarquías
Una tabla donde cada fila apunta a su "padre" (`jefe_id`) forma un árbol. Para recorrerlo, un CTE recursivo:

~~~
WITH RECURSIVE cadena(id, nombre, jefe_id, nivel) AS (
  SELECT id, nombre, jefe_id, 0 FROM empleados WHERE nombre = 'Ana'   -- caso base
  UNION ALL
  SELECT e.id, e.nombre, e.jefe_id, c.nivel + 1                       -- paso recursivo
  FROM empleados e JOIN cadena c ON e.id = c.jefe_id
)
SELECT nombre FROM cadena WHERE nivel > 0 ORDER BY nivel;
~~~

Tres partes: el **caso base**, `UNION ALL` y el **paso recursivo**, que se repite hasta no devolver filas nuevas. Cuidado con ciclos (A es jefe de B y B de A): un contador de nivel y un tope los detecta.

## Índices: cómo piensa la base de datos
Si es tu primera vez con ellos, empieza por [Índices: encontrar sin leer toda la tabla](#/leccion/l-sql-indices).

Sin índice, buscar una fila obliga a leer **toda la tabla** (*full scan*). Un índice B-tree es como el índice de un libro: ordenado, permite saltar al punto.

Reglas para un **índice compuesto** `(a, b, c)`:
- Sirve para filtros por `a`, o por `a` y `b`, o por los tres (regla de la **columna más a la izquierda**). No sirve de mucho para filtrar solo por `b`.
- Pon primero las columnas con **igualdad** (`=`), después la de **rango** (`>=`) u orden.
- Si el índice ya contiene el orden que pide el `ORDER BY`, evitas ordenar aparte.
- Un índice **cubriente** incluye todas las columnas que necesita la consulta, y ni toca la tabla.

~~~
CREATE INDEX idx_pedidos_cliente_fecha ON pedidos (cliente_id, fecha);
~~~

Coste: cada índice ocupa espacio y ralentiza las escrituras. No indexes todo; indexa lo que consultas. Verifica con `EXPLAIN` que lo usa (busca `SEARCH ... USING INDEX` en lugar de `SCAN`).

## Transacciones y ACID
Una **transacción** agrupa varias operaciones como una sola: o todas ocurren, o ninguna.

| Letra | Garantía |
| --- | --- |
| **A**tomicidad | Todo o nada |
| **C**onsistencia | Las reglas (CHECK, claves) siempre se cumplen |
| **I**slamiento | Las transacciones simultáneas no se estorban |
| **D**urabilidad | Lo confirmado sobrevive a un fallo |

Patrón para una transferencia entre cuentas:

~~~
try:
    db.execute("UPDATE cuentas SET saldo = saldo - ? WHERE id = ?", (monto, origen))
    db.execute("UPDATE cuentas SET saldo = saldo + ? WHERE id = ?", (monto, destino))
    db.commit()
except Exception:
    db.rollback()       # deshace todo, incluso la primera resta
    raise
~~~

Valida **antes** (monto positivo) y deja que las restricciones de la base (`CHECK(saldo >= 0)`) sean la última defensa. Existen niveles de aislamiento (*read committed*, *repeatable read*, *serializable*) con anomalías distintas: lecturas sucias, no repetibles, fantasmas.

## Diagnosticar una consulta lenta
Una guía ordenada, sin saltar a conclusiones:

1. **Confirma y acota**: ¿desde cuándo? ¿cuál consulta? ¿para todos o algunos parámetros? Mira métricas y el log de consultas lentas.
2. **¿Qué cambió?** Despliegues, volumen de datos, estadísticas, configuración.
3. **Mira el plan** con `EXPLAIN (ANALYZE)`: ¿hace full scan? ¿el optimizador estima mal las filas?
4. **Índices**: ¿existe el adecuado? ¿se está usando? Estadísticas desactualizadas (`ANALYZE`) engañan al optimizador.
5. **Bloqueos y contención**: ¿hay transacciones largas esperando locks?
6. **Volumen y recursos**: la tabla creció, la memoria se agotó, el disco está lento.
7. **Cambia una cosa a la vez**, mide, y ten un plan de vuelta atrás.
8. **Prevén**: alertas por latencia, revisiones de plan en pruebas, mantenimiento programado.
