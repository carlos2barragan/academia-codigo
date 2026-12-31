---
id: l-co-parcial
grupo: computador
min: 50
titulo: Mini parcial: cómo funciona el computador
resumen: Cinco preguntas de papel, como en la universidad, con la solución explicada, y un reto final sobre páginas de memoria.
practica: co-8
objetivos:
- Resolver sin mirar las lecciones.
- Escribir una tabla con cada paso.
- Saber qué tema te conviene repasar.
clave:
- En complemento a dos, mira primero el bit de la izquierda.
- En la caché, calcula el bloque y después la línea.
- En los turnos, escribe la cola después de cada turno.
- En el banquero, suma lo que el proceso tenía, no lo que necesitaba.
---
## Cómo hacerlo
- Papel, lápiz y **45 minutos**. Sin lecciones ni Python.
- Son 5 preguntas de **1 punto**. Se aprueba con 3, como en los parciales anteriores.
- Escribe todos los pasos. Después abre las soluciones y ponte la nota.
- Al final, haz el reto de código. No es parte de la nota.

## Pregunta 1: complemento a dos
Con 8 bits: a) escribe −37; b) ¿qué número es 10110100?; c) calcula 120 + 20 y di si se desborda.

## Pregunta 2: la CPU
La memoria empieza con 4, 6, 0 y 10 en las casillas 0, 1, 2 y 3.

~~~
0  LEE 0
1  SUMA 1
2  GUARDA 2
3  RESTA 3
4  SI_CERO 6
5  PON 9
6  GUARDA 3
7  ALTO
~~~

a) ¿Cómo queda la memoria? b) ¿Cuántas instrucciones se ejecutan? c) ¿Qué registro cambia SI_CERO cuando salta?

## Pregunta 3: la memoria
a) Una caché tiene 4 líneas y bloques de 2 casillas. Cada bloque tiene una sola línea posible. Se piden las direcciones 5, 4, 12, 5 y 6. Di cuáles son aciertos.

b) La caché tarda 2 ns y la RAM 50 ns. Falla 1 de cada 10 veces. ¿Tiempo medio?

c) El stack tiene x, que señala a A. En el heap, A señala a C, B señala a C y C no señala a nadie. ¿Qué es basura?

## Pregunta 4: procesos
P1 llega en 0 y necesita 4. P2 llega en 1 y necesita 2. P3 llega en 2 y necesita 1.

a) Calcula la espera media por orden de llegada. b) Calcúlala por turnos, con quantum 2. Quien llega entra en la cola antes que el que sale. c) Dos hilos del mismo proceso suman 1 a un total sin cerrojo. ¿Qué puede pasar? ¿Por qué no se pisan así dos procesos distintos?

## Pregunta 5: interbloqueos y memoria virtual
a) Libres: (1, 1). ¿Es seguro? Da el orden.

| Proceso | Tiene | Necesita |
| --- | --- | --- |
| P1 | (1, 0) | (2, 1) |
| P2 | (0, 1) | (1, 1) |
| P3 | (2, 0) | (0, 2) |

b) ¿Qué condición del interbloqueo se rompe si todos piden los cerrojos en el mismo orden?

c) Páginas de 1.000 bytes y tabla 0 → 3, 1 → 8. ¿A qué dirección física va la 1.250?

d) Se piden las páginas 7, 0, 1, 2, 0, 3, 0 y hay 3 marcos. ¿Cuántos fallos hay con FIFO y con LRU?

## Solución 1
a) 37 = 00100101. Invertido, 11011010. Más 1: **11011011**. (0,35 puntos)

b) −128 + 32 + 16 + 4 = **−76**. (0,35 puntos)

c) 140 no cabe: 140 − 256 = **−116**. **Se desborda**: dos positivos dieron un negativo. (0,3 puntos)

## Solución 2
a) A vale 4, después 10, y guarda 10 en la casilla 2. Resta 10 y queda 0, así que salta a la 6 y guarda 0 en la casilla 3. Queda **4, 6, 10, 0**. (0,5 puntos)

b) Todas menos PON: **7**. (0,25 puntos)

c) El **contador de programa**. (0,25 puntos)

## Solución 3
a) (0,4 puntos)

| Dirección | Bloque | Línea | Resultado |
| --- | --- | --- | --- |
| 5 | 2 | 2 | fallo |
| 4 | 2 | 2 | **acierto** |
| 12 | 6 | 2 | fallo |
| 5 | 2 | 2 | fallo |
| 6 | 3 | 3 | fallo |

b) 2 + 0,1 · 50 = **7 ns**. (0,3 puntos)

c) Solo **B**. A C se llega desde A. (0,3 puntos)

## Solución 4
a) Terminan en 4, 6 y 7. Esperas 0, 3 y 4: 7 / 3 ≈ **2,33**. (0,35 puntos)

b) P1 de 0 a 2, P2 de 2 a 4, P3 de 4 a 5 y P1 de 5 a 7. Esperas 3, 1 y 2: 6 / 3 = **2**. (0,4 puntos)

c) Los dos leen el mismo valor y **se pierde una suma**: es una condición de carrera. Dos procesos no se pisan porque cada uno tiene **su propia memoria**. (0,25 puntos)

## Solución 5
a) Empieza P2, el único que puede. Libres: (1, 2). Sigue P3. Libres: (3, 2). Acaba P1. **Es seguro: P2, P3, P1**. (0,3 puntos)

b) La **espera en círculo**. (0,2 puntos)

c) Página 1, desplazamiento 250, marco 8: **8.250**. (0,2 puntos)

d) FIFO **6** y LRU **5**. (0,3 puntos)

| Pide | FIFO, de la más antigua a la más nueva | LRU, de la que lleva más sin usarse a la más reciente |
| --- | --- | --- |
| 7 | 7 (fallo) | 7 (fallo) |
| 0 | 7, 0 (fallo) | 7, 0 (fallo) |
| 1 | 7, 0, 1 (fallo) | 7, 0, 1 (fallo) |
| 2 | 0, 1, 2 (fallo) | 0, 1, 2 (fallo) |
| 0 | 0, 1, 2 | 1, 2, 0 |
| 3 | 1, 2, 3 (fallo) | 2, 0, 3 (fallo) |
| 0 | 2, 3, 0 (fallo) | 2, 3, 0 |

## Qué repasar
| Si fallaste | Vuelve a |
| --- | --- |
| La 1 | [Binario y complemento a dos](#/leccion/l-co-binario) |
| La 2 | [La CPU](#/leccion/l-co-cpu) |
| La 3 | [La memoria](#/leccion/l-co-memoria) |
| La 4 | [Procesos, hilos y turnos](#/leccion/l-co-procesos) |
| La 5 | [Interbloqueos](#/leccion/l-co-interbloqueos) y [Memoria virtual](#/leccion/l-co-virtual) |
