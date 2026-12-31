---
id: l-co-cpu
grupo: computador
min: 15
titulo: La CPU: traer, entender y ejecutar
resumen: Qué hace el procesador en cada instrucción, qué es un registro y cómo un bucle se convierte en saltos.
practica: co-2
objetivos:
- Explicar los tres pasos del ciclo de instrucción.
- Seguir a mano un programa de instrucciones simples.
- Convertir un bucle en saltos.
clave:
- El ciclo es siempre igual: traer, entender y ejecutar.
- El contador de programa dice qué instrucción toca.
- Un salto solo cambia el contador de programa.
- Un if y un bucle son saltos.
---
## La idea: un cocinero muy obediente
Un cocinero sigue una receta. Lee un paso, entiende qué le piden, lo hace y pasa al siguiente. No sabe qué plato está haciendo.

La **CPU** (el procesador) es ese cocinero. Solo sabe hacer cosas muy pequeñas: traer un número, sumar, guardar, saltar a otro paso. Pero hace miles de millones por segundo.

## Las piezas
| Pieza | Qué es |
| --- | --- |
| Memoria | casillas numeradas; cada una guarda un número |
| Registro | una casilla dentro de la CPU: hay pocas y son rapidísimas |
| Contador de programa (PC) | un registro que dice qué instrucción toca |
| ALU | la parte que suma, resta y compara |

El número de una casilla es su **dirección**. No confundas la dirección (dónde) con el contenido (qué hay).

## El ciclo de instrucción
1. **Traer:** lee la instrucción que señala el PC y avanza el PC a la siguiente.
2. **Entender:** mira qué operación es y con qué dato.
3. **Ejecutar:** la hace.

Y vuelve a empezar hasta que alguien diga "alto".

El **reloj** marca el ritmo. 3 GHz son 3.000 millones de golpes por segundo.

## Nuestra CPU de juguete
Tiene un solo registro de trabajo, **A** (el acumulador). El programa es una lista de instrucciones, numeradas desde 0.

| Instrucción | Qué hace |
| --- | --- |
| PON n | A pasa a valer n |
| LEE d | copia en A lo que hay en la casilla d |
| GUARDA d | copia A en la casilla d |
| SUMA d | suma a A lo que hay en la casilla d |
| RESTA d | resta a A lo que hay en la casilla d |
| SALTA i | la próxima instrucción es la i |
| SI_CERO i | si A vale 0, la próxima es la i; si no, sigue |
| ALTO | termina |

Las CPU reales tienen más registros y más instrucciones, pero la idea es la misma.

## De Python a instrucciones
~~~
c = a + b          LEE 0        # a está en la casilla 0
                   SUMA 1       # b está en la casilla 1
                   GUARDA 2     # c está en la casilla 2
~~~

Una línea tuya son varias instrucciones. Esto importará mucho con los [hilos](#/leccion/l-co-procesos).

## Un bucle son dos saltos
Uno sale cuando se acaba. El otro vuelve arriba.

~~~
0  LEE 0          # A = lo que falta
1  SI_CERO 5      # ¿ya no falta nada? sal
2  RESTA 1        # la casilla 1 guarda un 1
3  GUARDA 0
4  SALTA 0        # otra vuelta
5  ALTO
~~~

Es una cuenta atrás. En Python sería:

~~~
while n != 0:
    n = n - 1
~~~

## Ejemplo resuelto a mano
**¿Qué deja este programa? La memoria empieza así: casilla 0 = 3, casilla 1 = 0, casilla 2 = 1.**

~~~
0  LEE 0
1  SI_CERO 8
2  SUMA 1
3  GUARDA 1
4  LEE 0
5  RESTA 2
6  GUARDA 0
7  SALTA 0
8  ALTO
~~~

Apunto las casillas 0 y 1 al final de cada vuelta:

| Vuelta | Casilla 1 (total) | Casilla 0 (falta) |
| --- | --- | --- |
| 1 | 3 | 2 |
| 2 | 5 | 1 |
| 3 | 6 | 0 |

En la cuarta, LEE 0 pone A = 0 y SI_CERO salta a ALTO. La casilla 1 vale **6**: es 3 + 2 + 1.

¿Cuántas instrucciones ejecutó? 3 vueltas de 8, más LEE, SI_CERO y ALTO: **27**.

## Ejercicios
1. A vale 4 y la casilla 4 guarda un 9. ¿Cuánto vale A después de SUMA 4?
2. ¿Qué registro cambia SALTA?
3. Escribe un programa que ponga en la casilla 1 el **doble** de la casilla 0.
4. En el ejemplo, ¿cuántas instrucciones se ejecutan si la casilla 0 empieza en 10?
5. ¿Qué pasa si en el ejemplo la casilla 2 guarda un 0?

## Solución de los ejercicios
1. 4 + 9 = **13**. El 4 de la instrucción es una dirección, no un número para sumar.
2. El **contador de programa**.
3. LEE 0, SUMA 0, GUARDA 1, ALTO.
4. 10 · 8 + 3 = **83**. El punto **·** significa "por".
5. Resta 0, nunca llega a cero y **no termina**: es un bucle infinito.
