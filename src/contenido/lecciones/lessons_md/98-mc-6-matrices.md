---
id: l-mc-matrices
grupo: matematicas
min: 20
titulo: Matrices y sistemas de ecuaciones
resumen: Multiplicar tablas de números, girar puntos con una matriz y resolver varias ecuaciones a la vez con el método de Gauss.
practica: mc-7
objetivos:
- Multiplicar dos matrices y saber cuándo se puede.
- Girar un punto con una matriz.
- Resolver un sistema con Gauss y reconocer cuándo no hay una solución única.
clave:
- Cada casilla del producto es fila de la primera por columna de la segunda.
- A · B no suele ser igual que B · A.
- Restar a una fila un múltiplo de otra no cambia las soluciones.
- 0 = 5 es "no hay solución". 0 = 0 es una ecuación que sobraba.
---
## Una tabla de números
Una **matriz** es una tabla con filas y columnas. Esta es de 2 × 3: 2 filas y 3 columnas. El signo **×** se lee "por".

~~~
1  2  3
4  5  6
~~~

En Python es una lista de filas: [[1, 2, 3], [4, 5, 6]]. La casilla de la fila f, columna c es A[f][c]. Python cuenta desde 0.

**Transponer** es cambiar filas por columnas. La de arriba queda [[1, 4], [2, 5], [3, 6]].

## Multiplicar: fila por columna
Compras 2 panes y 3 jugos. El pan cuesta 5 y el jugo, 4. Pagas 2 · 5 + 3 · 4 = 22. Es un [producto punto](#/leccion/l-mc-vectores).

Multiplicar matrices es hacer eso muchas veces: cada **fila** de la primera por cada **columna** de la segunda.

~~~
1 2     5 6     1*5 + 2*7   1*6 + 2*8     19 22
3 4  ·  7 8  =  3*5 + 4*7   3*6 + 4*8  =  43 50
~~~

Reglas:

- Las **columnas** de la primera tienen que ser tantas como las **filas** de la segunda.
- Una de 2 × 3 por una de 3 × 4 da una de **2 × 4**.
- El orden importa: A · B no suele dar lo mismo que B · A.

La matriz **identidad** tiene unos en la diagonal y ceros en lo demás. Multiplicar por ella no cambia nada, como el 1 en los números.

## Una matriz mueve puntos
Escribe el punto como una columna. Esta matriz lo gira un ángulo alrededor del (0, 0), en sentido contrario a las agujas del reloj:

~~~
cos  -sen
sen   cos
~~~

Con 90 grados, cos = 0 y sen = 1. El punto (2, 1):

~~~
0 -1     2     0*2 - 1*1     -1
1  0  ·  1  =  1*2 + 0*1  =   2
~~~

Queda en **(−1, 2)**. Así giran los dibujos en un juego. Las tarjetas gráficas hacen millones de estas cuentas a la vez, y las redes neuronales también son multiplicaciones de matrices.

## Un sistema de ecuaciones
Dos cafés y un pan cuestan 11. Un café y un pan cuestan 7. ¿Cuánto cuesta cada cosa?

~~~
2x + y = 11
 x + y = 7
~~~

Resta la segunda a la primera: x = 4. Entonces y = 3.

Se guarda como una matriz con los números y una columna más con los resultados:

~~~
2 1 | 11
1 1 |  7
~~~

## El método de Gauss
Puedes hacer tres cosas sin cambiar las soluciones:

1. **Cambiar dos filas** de sitio.
2. **Multiplicar o dividir** una fila entera por un número que no sea 0.
3. **Restar** a una fila un múltiplo de otra.

El plan, columna por columna:

1. Entre las filas que **todavía no tienen pivote**, busca una que no tenga 0 en esa columna. Ese número es el **pivote**. Sube la fila a la primera sin pivote. Si no hay ninguna, pasa a la columna siguiente y quédate en la misma fila.
2. Divide la fila entre el pivote, para que quede un 1.
3. Resta esa fila a todas las demás, multiplicada por lo que haga falta, para que en esa columna solo quede ese 1.

Al final, la columna de la derecha es la solución. Hacerlo con todas las filas, las de arriba también, se llama **Gauss-Jordan**.

## No siempre hay una solución
Dos ecuaciones son dos rectas. Hay tres casos:

| Las rectas | Soluciones | Cómo se ve en Gauss |
| --- | --- | --- |
| se cruzan | una | un pivote en cada columna |
| son paralelas | ninguna | una fila 0 0 con un resultado distinto de 0 |
| son la misma | infinitas | falta un pivote y la fila queda 0 0 con 0 |

La fila 0 0 con 5 dice "0 = 5": imposible. La fila 0 0 con 0 dice "0 = 0": es verdad, pero no enseña nada nuevo.

Con tres ecuaciones pueden salir las dos cosas a la vez. Mira **todas** las filas sin pivote: con una sola que diga 0 = 5, no hay solución.

Mira este, en el que falta un pivote en medio:

~~~
1  1  1 | 6        1  1  1 | 6        1  1  0 | 4
1  1  2 | 8   →    0  0  1 | 2   →    0  0  1 | 2
2  2  3 | 14       0  0  1 | 2        0  0  0 | 0
~~~

En la segunda columna, las filas 2 y 3 tienen 0: no hay pivote. Paso a la tercera columna, pero sigo en la fila 2. Al final hay 2 pivotes para 3 incógnitas y la última fila dice 0 = 0: **infinitas** soluciones.

## Los decimales engañan
En un computador, 0.1 + 0.2 no da 0.3 exacto. En Gauss, un número que debería ser 0 puede quedar en 0,00000000000000005 y parecer un pivote.

En Python lo evitas con **Fraction**, que guarda la fracción exacta:

~~~
from fractions import Fraction
Fraction(1, 3) * 3 == 1      # True, sin redondeos
~~~

## Ejemplo resuelto a mano
**Resuelve:**

~~~
x  + y + z = 6
2x + y - z = 1
x  - y + z = 2
~~~

~~~
1  1  1 |  6
2  1 -1 |  1
1 -1  1 |  2
~~~

1. Columna 1. El pivote es 1. Fila 2 menos 2 veces la fila 1; fila 3 menos la fila 1:

~~~
1  1  1 |   6
0 -1 -3 | -11
0 -2  0 |  -4
~~~

2. Columna 2. Divido la fila 2 entre −1. Fila 1 menos la fila 2; fila 3 más 2 veces la fila 2:

~~~
1  0 -2 |  -5
0  1  3 |  11
0  0  6 |  18
~~~

3. Columna 3. Divido la fila 3 entre 6. Fila 1 más 2 veces la fila 3; fila 2 menos 3 veces la fila 3:

~~~
1  0  0 |  1
0  1  0 |  2
0  0  1 |  3
~~~

**x = 1, y = 2, z = 3.** Compruebo la segunda: 2 + 2 − 3 = 1.

## Ejercicios
1. Multiplica [[1, 0], [2, 1]] por [[3, 1], [1, 1]].
2. ¿Se puede multiplicar una de 2 × 3 por una de 2 × 3?
3. Gira (3, 0) 90 grados.
4. Resuelve x + 2y = 8, 3x − y = 3.
5. ¿Cuántas soluciones tiene x + y = 2, 2x + 2y = 4?

## Solución de los ejercicios
1. **[[3, 1], [7, 3]]**.
2. **No**: la primera tiene 3 columnas y la segunda, 2 filas.
3. **(0, 3)**.
4. Fila 2 menos 3 veces la fila 1: −7y = −21, y = **3**. Entonces x = 8 − 6 = **2**.
5. **Infinitas**: la segunda es el doble de la primera.
