---
id: l-app-rendimiento
grupo: lista
min: 45
titulo: N+1 y consultas rápidas
resumen: Descubre por qué una página hace 21 consultas, déjala en una y demuestra la mejora con EXPLAIN.
practica:
objetivos:
- Reconocer y corregir un N+1 en EF Core.
- Filtrar, ordenar y paginar en la base de datos.
- Leer lo básico de un plan de ejecución.
clave:
- Una consulta dentro de un bucle es la señal del N+1.
- ToListAsync va al final, después de filtrar y cortar.
- Un índice acelera lecturas concretas y encarece cada escritura.
---
El rendimiento se demuestra con números. Sigue siempre el mismo orden: medir, cambiar una cosa y volver a medir.

## Cómo ver las consultas
En desarrollo, EF Core escribe en la terminal cada orden que manda a la base. Abre una página y cuenta las líneas `Executed DbCommand`. Si el número crece con la cantidad de elementos, tienes un N+1.

## Select o Include
| | Select | Include |
|---|---|---|
| Trae | Solo las columnas que pides | La entidad relacionada completa |
| Úsalo para | Mostrar datos | Cargar datos que vas a modificar |

Si incluyes varias listas a la vez, las filas se multiplican. `AsSplitQuery()` las separa en varias consultas.

## Pregunta de entrevista
**¿Qué es el problema N+1 y cómo lo detectas?**

Es pedir una lista y luego hacer una consulta más por cada elemento. Lo detecto contando las consultas de una petición en los logs. Lo corrijo con `Select` para traer solo lo necesario, o con `Include` si necesito la entidad.

## Para repasar
- [Índices y planes de ejecución](#/leccion/l-ruta-062)
- [SQL: joins, índices y transacciones](#/leccion/l-ruta-059)
- [ORM o consultas directas](#/leccion/l-ruta-066)
