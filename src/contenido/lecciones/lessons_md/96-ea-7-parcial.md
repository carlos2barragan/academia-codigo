---
id: l-ea-parcial
grupo: algoritmos
min: 50
titulo: Mini parcial de estructuras y algoritmos
resumen: Cinco preguntas de papel, como en la universidad, con la solución explicada, y un reto final sobre materias y requisitos.
practica: ea-8
objetivos:
- Resolver sin mirar las lecciones.
- Dibujar cada estructura paso a paso.
- Saber qué tema te conviene repasar.
clave:
- Dibuja la estructura después de cada operación.
- Cuenta los pasos antes de decir el Big O.
- Comprueba un BST leyéndolo en orden: tiene que salir ordenado.
- En BFS y DFS, escribe qué vértices están marcados.
---
## Cómo hacerlo
- Papel, lápiz y **45 minutos**. Sin lecciones ni Python.
- Son 5 preguntas de **1 punto**. Se aprueba con 3, como en el parcial anterior.
- Escribe todos los pasos. Después abre las soluciones y ponte la nota.
- Al final, haz el reto de código. No es parte de la nota.

## Pregunta 1: Big O
¿Cuántos pasos dan, en función de n, y cuál es su Big O?

~~~
a)  for i in range(n):
        for j in range(3):
            paso()

b)  for i in range(n):
        for j in range(n):
            paso()
    for i in range(n):
        paso()
~~~

c) Un algoritmo O(n²) tarda 2 segundos con n = 1.000. ¿Cuánto tardará, más o menos, con n = 3.000?

## Pregunta 2: mergesort y listas enlazadas
a) Ordena [7, 2, 9, 4] con mergesort. Dibuja cómo se parte y cómo se mezcla. En la **última** mezcla, ¿cuántas comparaciones haces?

b) Invierte la lista enlazada 4 → 7 → 1 → None. Escribe cómo queda la flecha que cambia en cada vuelta y cuál es el primero al final.

## Pregunta 3: tabla hash
Una tabla tiene 7 cubos y usa cubo = clave % 7. Cada cubo es una lista. Inserta 10, 24, 15, 3 y 22, en ese orden.

a) Dibuja la tabla. b) ¿Cuál es el factor de carga? c) ¿Cuántas comparaciones haces para encontrar el 3?

## Pregunta 4: árbol binario de búsqueda
Inserta 50, 30, 70, 20, 40, 60, 80 y 35, en ese orden.

a) Dibuja el árbol. b) Escribe el recorrido en orden y el preorden. c) ¿Cuántos niveles tiene? d) ¿Con qué nodos comparas para encontrar el 35?

## Pregunta 5: BFS y DFS
Grafo: A: [B, C], B: [A, D], C: [A, D, E], D: [B, C, F], E: [C], F: [D].

Desde A, y con los vecinos en ese orden: a) escribe el orden de BFS; b) el de DFS; c) la distancia de A a F.

## Solución 1
a) n · 3 = **3n** pasos. Es **O(n)**. (0,35 puntos)

b) n² + n pasos. Es **O(n²)**. (0,35 puntos)

c) n es 3 veces mayor y 3² = 9. Unos 2 · 9 = **18 segundos**. (0,3 puntos)

## Solución 2
a) Se parte en [7, 2] y [9, 4], y después en trozos de uno. Se mezclan en **[2, 7]** y **[4, 9]**. (0,3 puntos)

Última mezcla: 2 contra 4 sale 2; 7 contra 4 sale 4; 7 contra 9 sale 7; queda el 9. Resultado: **[2, 4, 7, 9]** (0,15 puntos) con **3 comparaciones** (0,15 puntos).

b) Vuelta 1: 4 → None. Vuelta 2: 7 → 4. Vuelta 3: 1 → 7. El primero es el **1**: 1 → 7 → 4 → None. (0,4 puntos)

## Solución 3
a) 10 % 7 = 3, 24 % 7 = 3, 15 % 7 = 1, 3 % 7 = 3 y 22 % 7 = 1.

- Cubo 1: 15, 22
- Cubo 3: 10, 24, 3
- Los demás, vacíos. (0,5 puntos)

b) 5 / 7 ≈ **0,71** (≈ se lee "más o menos"). (0,25 puntos)

c) En el cubo 3 miras 10, 24 y 3: **3 comparaciones**. (0,25 puntos)

## Solución 4
~~~
            50
         /      \
       30        70
      /  \      /  \
    20    40  60    80
         /
       35
~~~

a) El dibujo vale 0,4 puntos.

b) En orden: **20, 30, 35, 40, 50, 60, 70, 80**. Preorden: **50, 30, 20, 40, 35, 70, 60, 80**. (0,3 puntos)

c) **4** niveles. (0,15 puntos)

d) **50, 30, 40 y 35**. (0,15 puntos)

## Solución 5
a) **A, B, C, D, E, F**. (0,35 puntos)

b) **A, B, D, C, E, F**. Desde D vas a C, porque está antes que F. De C pasas a E. Al volver a D te queda F. (0,35 puntos)

c) **3**: A → B → D → F. (0,3 puntos)

## Qué repasar
| Si fallaste | Vuelve a |
| --- | --- |
| La 1 | [Big O](#/leccion/l-ea-bigo) |
| La 2 | [Recursión y mergesort](#/leccion/l-ea-mergesort) y [Listas enlazadas](#/leccion/l-ea-enlazadas) |
| La 3 | [Tablas hash](#/leccion/l-ea-hash) |
| La 4 | [Árbol binario de búsqueda](#/leccion/l-ea-arboles) |
| La 5 | [BFS y DFS](#/leccion/l-ea-recorridos) |
