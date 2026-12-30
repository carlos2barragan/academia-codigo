---
id: l-ea-hash
grupo: algoritmos
min: 15
titulo: Tablas hash: cómo encuentra tan rápido un diccionario
resumen: La función hash, los cubos, los choques y por qué la tabla tiene que crecer.
practica: ea-5
objetivos:
- Calcular en qué cubo cae una clave.
- Resolver choques guardando varias parejas en el mismo cubo.
- Explicar por qué buscar es O(1) de media y O(n) en el peor caso.
clave:
- La función hash convierte la clave en un número, y el resto de dividir da el cubo.
- Dos claves pueden caer en el mismo cubo: se llama colisión.
- En el cubo se guarda la clave además del valor, para saber cuál es cuál.
- Si la tabla se llena, se duplican los cubos y se recoloca todo.
---
## La idea: los casilleros del correo
Una oficina tiene 8 casilleros. Para guardar una carta calculas un número con el nombre, y ese número dice el casillero. Al ir a buscarla haces la misma cuenta y vas directo. No revisas todos.

Así funciona un diccionario de Python por dentro. Se llama **tabla hash**, y cada casillero es un **cubo**.

## Dos pasos: hash y resto
1. La **función hash** convierte la clave en un número entero. En Python: **hash(clave)**.
2. **%** da el **resto** de una división. 17 % 8 = 1, porque 17 = 2 · 8 + 1.

**cubo = hash(clave) % número de cubos**

El resto de dividir entre 8 siempre va de 0 a 7, así que siempre cae en un cubo que existe.

Una función hash tiene que cumplir dos cosas:

- La misma clave da **siempre** el mismo número.
- Reparte bien: claves distintas deberían caer en cubos distintos casi siempre.

En Python, el hash de un entero pequeño es el mismo número: hash(17) = 17. El de un texto cambia cada vez que abres Python, pero no mientras el programa corre.

## Choques: dos claves en el mismo cubo
17 % 8 = 1 y 25 % 8 = 1. Es una **colisión**.

No se puede evitar: hay muchas más claves posibles que cubos. Es el **principio del palomar**: si metes 9 palomas en 8 huecos, en alguno hay dos.

La solución más sencilla es que cada cubo sea una **lista de parejas** (clave, valor):

~~~
cubo 0:  []
cubo 1:  [(17, "Ana"), (25, "Beto")]
cubo 2:  []
...
~~~

Los diccionarios de Python resuelven los choques de otra forma: buscan otro hueco libre en la misma tabla. La idea de la función hash es la misma.

Por eso se guarda también la **clave**. Sin ella no sabrías si "Ana" es del 17 o del 25.

## Las tres operaciones
- **Poner:** calcula el cubo. Si la clave ya está, cambia su valor. Si no, añade la pareja. Una tupla no se puede modificar: para cambiar el valor se pone **otra pareja** en su sitio, cubo[i] = (clave, valor).
- **Obtener:** calcula el cubo y busca solo dentro de él.
- **Quitar:** calcula el cubo y saca la pareja.

## Cuando se llena
Con 1.000 parejas en 8 cubos hay unas 125 en cada uno. Buscar vuelve a ser lento.

El **factor de carga** mide lo llena que está:

**factor de carga = parejas / cubos**

Cuando pasa de un límite, se crea una tabla con el **doble** de cubos y se **recoloca todo**. No vale copiar los cubos tal cual, porque el resto cambia: 25 % 8 = 1, pero 25 % 16 = 9.

Recolocar cuesta O(n), pero pasa muy pocas veces. Repartido entre todas las inserciones, cada una sigue costando **O(1) de media**.

## Lo que cuesta
| | De media | Peor caso |
| --- | --- | --- |
| Poner, obtener y quitar | O(1) | O(n) |

El peor caso es que todas las claves caigan en el mismo cubo. Entonces es una lista normal.

## Ejemplo resuelto a mano
**Tabla de 5 cubos. Guarda las claves 12, 7, 20 y 3.**

1. 12 % 5 = 2 → cubo 2.
2. 7 % 5 = 2 → cubo 2. **Choca** con el 12: van los dos en la lista.
3. 20 % 5 = 0 → cubo 0.
4. 3 % 5 = 3 → cubo 3.

Los cubos 1 y 4 quedan vacíos. Factor de carga: 4 / 5 = **0,8**.

Para buscar el 7 vas al cubo 2 y miras el 12 y luego el 7: **2 comparaciones**.

## Ejercicios
1. ¿En qué cubo cae la clave 38 con 8 cubos?
2. Con 10 cubos, ¿cuáles de estas chocan: 14, 31, 24, 40?
3. Hay 12 parejas en 16 cubos. ¿Cuál es el factor de carga?
4. Pasas de 8 a 16 cubos. ¿Dónde estaba y dónde queda la clave 29?
5. Una función hash devuelve siempre 1. ¿Funciona la tabla? ¿Cuánto cuesta buscar?

## Solución de los ejercicios
1. 38 = 4 · 8 + 6: cubo **6**.
2. **14 y 24**: las dos van al cubo 4.
3. 12 / 16 = **0,75**.
4. 29 % 8 = **5** y 29 % 16 = **13**.
5. **Funciona**, pero todo cae en el mismo cubo: buscar cuesta **O(n)**.
