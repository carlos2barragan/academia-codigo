---
id: l-cafe-conteo
grupo: fundamentos
min: 5
titulo: Organiza la comanda de Cocina
resumen: Cuenta las bebidas repetidas sin crear una variable distinta por sabor.
practica:
objetivos:
- Usar get con un valor por defecto.
- Comprobar un recuento con la longitud de la lista.
clave:
- Cada clave identifica una bebida y su valor indica cuántas faltan por preparar.
- El segundo argumento de get indica qué devolver si falta la clave.
- La suma de los contadores debe coincidir con la cantidad de bebidas procesadas.
---
En la caja importa el dinero. En Cocina importa cuántas bebidas preparar. Esta vez cada elemento de la lista representa **una unidad**. Dos tés aparecen dos veces.

## Sigue los datos
| Turno | Bebida | Antes | Después |
| --- | --- | --- | --- |
| 1 | té | 0 | 1 |
| 2 | café | 0 | 1 |
| 3 | té | 1 | 2 |

## Prueba el ejemplo
~~~
cuenta = {}
for bebida in ["té", "café", "té"]:
    cuenta[bebida] = cuenta.get(bebida, 0) + 1
print(cuenta)
~~~

## Tu turno
Agrega otro café y un cacao. Predice el diccionario antes de ejecutar el bucle. ¿Cómo detectarías que se perdió una bebida?

## Comprueba tu respuesta
Debes obtener dos tés, dos cafés y un cacao. Comprueba que sum(cuenta.values()) dé cinco. Esta prueba detecta una unidad perdida, pero también conviene revisar cada sabor porque dos cantidades equivocadas podrían compensarse.
