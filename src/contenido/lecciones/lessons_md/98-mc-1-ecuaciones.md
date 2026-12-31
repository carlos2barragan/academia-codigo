---
id: l-mc-ecuaciones
grupo: matematicas
min: 16
titulo: Precálculo 1: ecuaciones, rectas y parábolas
resumen: Despejar una x, escribir la recta que pasa por dos puntos y resolver una ecuación con x al cuadrado.
practica: mc-1
objetivos:
- Despejar una incógnita sin perder el equilibrio.
- Encontrar la recta que pasa por dos puntos y el cruce de dos rectas.
- Resolver una ecuación de segundo grado con la fórmula.
clave:
- Lo que haces a un lado del igual, hazlo al otro.
- La pendiente es cuánto sube y dividido entre cuánto avanza x.
- El discriminante b² − 4ac dice si hay dos soluciones, una o ninguna real.
- No se puede dividir entre 0: mira ese caso antes de dividir.
---
## Una ecuación es una balanza
En un plato hay 2 bolsas iguales y 3 manzanas. En el otro, 11 manzanas. La balanza está quieta. ¿Cuántas manzanas lleva cada bolsa?

Llamamos **x** a lo que no sabemos:

~~~
2x + 3 = 11      2x quiere decir 2 por x
2x     = 8       quito 3 de los dos lados
 x     = 4       divido los dos lados entre 2
~~~

Compruebo: 2 · 4 + 3 = 11. El punto **·** significa "por".

En el texto, la coma separa los decimales y el punto, los miles: 1,5 y 2.000. En Python es distinto: 1,5 se escribe 1.5 y 2.000 se escribe 2000.

La regla es una: **lo que haces a un lado, hazlo al otro**.

## Funciones y rectas
Una **función** recibe un número y devuelve otro, como en Python. **f(x) = 2x + 3** se lee "f de x". Entonces f(4) = 11.

Si dibujas todos los puntos (x, f(x)), sale una línea recta. Toda recta que no sea vertical se escribe así:

**y = m · x + b**

- **m** es la **pendiente**: cuánto sube y cuando x avanza 1.
- **b** es la altura en x = 0.

Un taxi cobra 5.000 al subir y 2.000 por kilómetro: y = 2.000x + 5.000.

## La recta que pasa por dos puntos
Tienes (1, 2) y (3, 8).

~~~
m = cuánto sube / cuánto avanza = (8 - 2) / (3 - 1) = 3
b = y - m * x = 2 - 3 * 1 = -1
~~~

La recta es y = 3x − 1. Compruebo con el otro punto: 3 · 3 − 1 = 8.

Si los dos puntos tienen la misma x, la recta es **vertical**. Habría que dividir entre 0 y eso no se puede: no tiene pendiente.

## Dónde se cruzan dos rectas
En el cruce, las dos tienen la misma x y la misma y. Iguálalas:

~~~
y = 3x - 1      y = x + 5
3x - 1 = x + 5
2x = 6
x = 3           y = 3 + 5 = 8
~~~

Dos rectas con la misma pendiente son **paralelas**: no se cruzan, o son la misma.

## Ecuaciones con x al cuadrado
**x²** es x · x. Una ecuación de segundo grado se escribe:

**a · x² + b · x + c = 0**, con a distinto de 0.

Su dibujo es una **parábola**, como el camino de un balón. Las soluciones son los sitios donde toca el suelo (y = 0).

Se calculan en dos pasos:

1. El **discriminante**: D = b² − 4ac. Pegar letras también es multiplicar: 4ac es 4 · a · c.
2. Las soluciones: x = (−b ± √D) / (2a).

**√** es la raíz cuadrada: √25 = 5, porque 5 · 5 = 25. **±** quiere decir "haz la cuenta dos veces, una con más y otra con menos".

| Discriminante | Soluciones reales |
| --- | --- |
| mayor que 0 | dos |
| igual a 0 | una |
| menor que 0 | ninguna: ningún número real por sí mismo da negativo |

En Python se escribe **math.sqrt(D)**, después de **import math**. No escribas / 2 * a: divide entre 2 y después multiplica por a. Hacen falta los paréntesis: / (2 * a).

## Ejemplo resuelto a mano
**Resuelve x² − 5x + 6 = 0.**

1. a = 1, b = −5, c = 6.
2. Menos por menos da más: (−5)² = (−5) · (−5) = 25. Entonces D = (−5)² − 4 · 1 · 6 = 25 − 24 = **1**. Es mayor que 0: hay dos.
3. √1 = 1.
4. x = (5 + 1) / 2 = **3** y x = (5 − 1) / 2 = **2**.
5. Compruebo el 2: 4 − 10 + 6 = 0. Y el 3: 9 − 15 + 6 = 0.

## Ejercicios
1. Despeja x en 4x − 7 = 13.
2. ¿Qué recta pasa por (0, 4) y (2, 0)?
3. ¿Dónde se cruzan y = 2x + 1 e y = −x + 7?
4. Resuelve x² − 4x + 4 = 0.
5. ¿Cuántas soluciones reales tiene x² + x + 1 = 0?

## Solución de los ejercicios
1. 4x = 20, así que x = **5**.
2. m = (0 − 4) / (2 − 0) = −2 y b = 4: **y = −2x + 4**.
3. 2x + 1 = −x + 7, 3x = 6: x = 2, y = 5. Es **(2, 5)**.
4. D = 16 − 16 = 0. Hay una: x = 4 / 2 = **2**.
5. D = 1 − 4 = −3: **ninguna**.
