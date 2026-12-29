---
id: l-app-modelo
grupo: lista
min: 50
titulo: Normalización, ACID y migraciones
resumen: Separa bien las tablas, vende el último puesto una sola vez y cambia la base de datos sin perder nada.
practica:
objetivos:
- Guardar cada dato en un solo sitio.
- Proteger una compra con una transacción.
- Crear y revisar una migración de EF Core.
clave:
- Una clave foránea impide apuntar a algo que no existe.
- Comprueba y resta en la misma orden para no vender de más.
- Una columna obligatoria nueva necesita un valor para las filas que ya existen.
---
Aquí tienes lo que conviene saber contar en una entrevista.

## Las tres formas normales
- **Primera:** un valor por casilla. Nada de `"Bogotá, Tunja, Cali"` en una columna.
- **Segunda:** si la clave son varias columnas, cada dato depende de todas ellas.
- **Tercera:** cada dato depende de la clave y no de otra columna. El destino depende de la ruta, no del viaje.

Repetir un dato a propósito se llama desnormalizar. Hazlo cuando lo hayas medido, o cuando necesites una foto del momento, como el precio pagado.

## Las cuatro letras de ACID
| Letra | Qué promete | En BusTicket |
|---|---|---|
| Atomicidad | Todo o nada | Se resta el puesto y se crea el tiquete, o ninguna de las dos cosas |
| Consistencia | Se cumplen las reglas de la base | No hay tiquetes de viajes que no existen |
| Aislamiento | Las compras a la vez no se estorban | Solo una se lleva el último puesto |
| Durabilidad | Lo confirmado sobrevive | Un apagón no borra el tiquete |

El aislamiento tiene niveles. PostgreSQL usa `Read Committed` si no eliges otro: cada orden ve lo que estaba confirmado cuando empezó.

## Pregunta de entrevista
**¿Cómo evitas vender dos veces el último puesto?**

Con una sola orden que compruebe y reste, `UPDATE … WHERE libres > 0`, dentro de una transacción. Si no cambia ninguna fila, respondo 409. Leer primero y guardar después no basta, porque dos compras pueden leer el mismo valor.

## Para repasar
- [Modelado relacional y normalización](#/leccion/l-ruta-058)
- [ACID y niveles de aislamiento](#/leccion/l-ruta-061)
- [Migraciones de esquema](#/leccion/l-ruta-063)
- [Entity Framework Core](#/leccion/l-net-datos)
