---
id: l-cafe-total
grupo: fundamentos
min: 5
titulo: Calcula la cuenta de una cafetería
resumen: Combina un menú y una lista de pedidos para calcular el total en pesos.
practica:
objetivos:
- Consultar precios por nombre.
- Acumular subtotales sin perder las líneas anteriores.
clave:
- El diccionario relaciona cada bebida con su precio unitario.
- Multiplica el precio por la cantidad para calcular el importe de una línea.
- Inicializa el total antes del bucle para conservar las sumas anteriores.
---
Dos cafés y un té cuestan $11.000. Haz la cuenta en papel y sigue después el valor de **total** en cada vuelta. Usamos pesos enteros y suponemos que todas las bebidas existen en el menú.

## Sigue los datos
| Bebida | Cantidad | Importe | Total acumulado |
| --- | --- | --- | --- |
| Café | 2 | $8.000 | $8.000 |
| Té | 1 | $3.000 | $11.000 |

## Prueba el ejemplo
~~~
precios = {"café": 4000, "té": 3000}
pedido = [("café", 2), ("té", 1)]
total = 0
for bebida, n in pedido:
    total += precios[bebida] * n
print(total)
~~~

## Tu turno
Cambia la cantidad de té a 2 y luego prueba una lista vacía. ¿Qué imprime cada versión?

## Comprueba tu respuesta
Con dos tés obtienes $14.000. Sin bebidas obtienes cero porque el bucle no da ninguna vuelta. Si una bebida no existe, la consulta directa produce KeyError. En una caja real, pide corregir el pedido antes de cobrar.
