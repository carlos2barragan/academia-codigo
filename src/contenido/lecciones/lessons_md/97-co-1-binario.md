---
id: l-co-binario
grupo: computador
min: 16
titulo: Binario y complemento a dos: contar con interruptores
resumen: Cómo se guarda un número con ceros y unos, cómo se escribe uno negativo y qué pasa cuando no cabe.
practica: co-1
objetivos:
- Pasar un número de decimal a binario y al revés.
- Escribir y leer negativos en complemento a dos.
- Saber cuándo una suma se desborda.
clave:
- Con n bits hay 2ⁿ combinaciones.
- En complemento a dos, el primer bit pesa en negativo.
- Para cambiar el signo: invierte todos los bits y suma 1.
- Si los dos sumandos tienen el mismo primer bit y el resultado tiene el otro, hubo desbordamiento.
---
## Por qué ceros y unos
Un computador está hecho de miles de millones de interruptores. Cada uno está apagado (**0**) o encendido (**1**). Eso es un **bit**. Un **byte** son 8 bits.

Con 1 bit hay 2 combinaciones. Con 2 bits hay 4: 00, 01, 10 y 11. Cada bit que añades **duplica** las combinaciones. Con n bits hay **2ⁿ**, que se lee "2 elevado a n": el 2 multiplicado por sí mismo n veces.

Con 8 bits son 2⁸ = **256**.

## De binario a decimal
Cada posición pesa el doble que la de su derecha.

| Peso | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bits | 0 | 0 | 1 | 0 | 1 | 1 | 0 | 1 |

Suma los pesos que tienen un 1: 32 + 8 + 4 + 1 = **45**.

## De decimal a binario
Divide entre 2 una y otra vez. Apunta el **resto** (lo que sobra) y lee los restos de abajo arriba.

~~~
45 / 2 = 22   sobra 1   ↑
22 / 2 = 11   sobra 0   |
11 / 2 = 5    sobra 1   |
 5 / 2 = 2    sobra 1   |   se lee hacia arriba:
 2 / 2 = 1    sobra 0   |   101101
 1 / 2 = 0    sobra 1   |
~~~

En Python, el resto es **45 % 2** y la mitad entera es **45 // 2**. Para llenar 8 bits, pon ceros delante: 00101101.

El hexadecimal es una forma corta de escribir lo mismo, de 4 en 4 bits. Está en [Sistemas numéricos](#/leccion/l-ruta-005).

## Los negativos
No hay un interruptor con el signo "−". Se usa un truco: **el primer bit pesa en negativo**. Se llama **complemento a dos**.

| Peso | −128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Bits | 1 | 1 | 0 | 1 | 0 | 0 | 1 | 1 |

−128 + 64 + 16 + 2 + 1 = **−45**.

Si el primer bit es 1, el número es negativo. Si es 0, es cero o positivo.

## Cambiar el signo
1. Escribe el número en positivo.
2. Invierte todos los bits: los 0 pasan a 1 y los 1 a 0.
3. Suma 1.

~~~
 45     00101101
invierte 11010010
suma 1   11010011   = -45
~~~

Hay otra forma, muy cómoda en código: súmale 2ⁿ. Con 8 bits, −45 + 256 = 211, y 211 en binario es 11010011. En Python lo hace el resto: **-45 % 256** da 211.

## Hasta dónde llega
Con 8 bits vas de **−128 a 127**. Hay un negativo más, porque el 0 ocupa un sitio del lado positivo.

Con n bits vas de −2ⁿ⁻¹ a 2ⁿ⁻¹ − 1. El exponente n − 1 quiere decir "un bit menos".

## Cuando no cabe: desbordamiento
Un cuentakilómetros de 3 cifras pasa de 999 a 000. Aquí pasa algo parecido: 127 + 1 da **−128**.

~~~
  01111111    127
+ 00000001      1
  10000000   -128
~~~

Se llama **desbordamiento** (overflow). ¿Cómo se nota? Mira el **primer bit**. Si los dos sumandos lo tienen igual y el resultado lo tiene distinto, se desbordó. Por ejemplo, −128 + −128 da **0**. Si los sumandos lo tienen distinto, nunca se desborda.

En Python un entero crece todo lo que haga falta, así que no lo verás. En otros sitios, sí. Un **int** de Java o de C# tiene 32 bits y da la vuelta sin avisar. Bases de datos como PostgreSQL o SQL Server prefieren dar un error.

## Ejemplo resuelto a mano
**Calcula 100 + 50 con 8 bits.**

1. 100 = 64 + 32 + 4 → 01100100.
2. 50 = 32 + 16 + 2 → 00110010.
3. La suma es 10010110.
4. El primer bit es 1: −128 + 16 + 4 + 2 = **−106**.
5. Dos positivos dieron un negativo: **hubo desbordamiento**.
6. Compruebo: 150 − 256 = −106.

## Ejercicios
1. Escribe 77 con 8 bits.
2. Escribe −20 con 8 bits en complemento a dos.
3. ¿Qué número es 11110110, en complemento a dos?
4. ¿Cuánto da 90 + 60 con 8 bits? ¿Se desborda?
5. ¿De qué número a qué número llegas con 4 bits?

## Solución de los ejercicios
1. 64 + 8 + 4 + 1 → **01001101**.
2. 20 es 00010100. Invertido, 11101011. Más 1: **11101100**.
3. −128 + 64 + 32 + 16 + 4 + 2 = **−10**.
4. 150 no cabe: 150 − 256 = **−106**. Sí se desborda.
5. De **−8 a 7**.
