---
id: l-cafe-pruebas
grupo: fundamentos
min: 5
titulo: Encuentra el fallo en el límite de compra
resumen: Aprende a diseñar pruebas para detectar pedidos rechazados por error.
practica:
objetivos:
- Distinguir un límite inclusivo de uno exclusivo.
- Elegir casos de prueba dentro y fuera del intervalo.
clave:
- El operador menor o igual incluye el valor del extremo.
- Una prueba de borde compara el resultado esperado con el obtenido en un límite.
- Prueba también los enteros justo fuera del intervalo permitido.
---
La cafetería acepta entre una y diez bebidas. Suponemos que la cantidad ya es un entero. Un cliente pide diez y la caja lo rechaza. Antes de corregir el código, anota qué esperas para cada entrada.

## Sigue los datos
| Cantidad | Resultado esperado | Motivo |
| --- | --- | --- |
| 0 | False | Falta una unidad |
| 1 | True | Mínimo permitido |
| 10 | True | Máximo permitido |
| 11 | False | Supera el máximo |

## Prueba el ejemplo
~~~
def acepta(n):
    return 1 <= n <= 10

for n in [0, 1, 10, 11]:
    print(n, acepta(n))
~~~

## Tu turno
El encargado aumenta el máximo a doce. Escribe primero los cuatro casos de borde y luego modifica la función.

## Comprueba tu respuesta
Prueba 0, 1, 12 y 13. Los resultados siguen siendo False, True, True y False. Conserva además el caso 10 para comprobar que el pedido original se sigue aceptando.
