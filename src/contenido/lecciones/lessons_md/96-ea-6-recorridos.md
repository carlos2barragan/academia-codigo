---
id: l-ea-recorridos
grupo: algoritmos
min: 16
titulo: BFS y DFS: dos formas de recorrer un grafo
resumen: Recorrer por capas con una cola o a fondo con una pila, y cuándo conviene cada una.
practica: ea-7
objetivos:
- Hacer BFS y DFS en papel y escribir el orden de visita.
- Encontrar el camino con menos pasos con BFS.
- Detectar ciclos en un grafo dirigido con DFS.
clave:
- BFS usa una cola y avanza por capas; DFS usa una pila, o recursión, y va a fondo.
- Marca cada vértice al meterlo en la cola, no al sacarlo.
- BFS da el camino con menos aristas si todas valen lo mismo.
- Los dos cuestan O(V + E).
---
## Dos formas de explorar
Entras en un edificio desconocido y buscas la salida.

- **BFS**, por capas: miras todas las habitaciones a un paso, después todas las que están a dos, y así.
- **DFS**, a fondo: sigues un pasillo hasta el final. Si no hay salida, vuelves a la última puerta sin probar.

Los nombres vienen del inglés: "breadth-first" es "primero a lo ancho" y "depth-first", "primero a lo hondo".

## El grafo en Python
~~~
grafo = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C", "E"],
    "E": ["D"],
}
~~~

Es un diccionario: cada vértice con la lista de sus vecinos. Se llama **lista de adyacencia**. Si no recuerdas qué es un vértice o una arista, vuelve a [Grafos](#/leccion/l-md-grafos).

## BFS con una cola
1. Mete el inicio en la cola y **márcalo**.
2. Saca el primero de la cola.
3. Mete a sus vecinos sin marcar y márcalos.
4. Repite hasta que la cola esté vacía.

En Python la cola es **deque**: **append** mete al final y **popleft** saca del principio, las dos en O(1). Con una lista normal, pop(0) mueve a todos los demás: O(n).

### La distancia
Si a cada vecino nuevo le apuntas **la distancia del actual + 1**, sabes a cuántos pasos está del inicio. La primera vez que BFS llega a un vértice, llega por el camino más corto.

### El camino
Apunta también **desde quién** llegaste a cada uno. Al final empieza por el destino y ve hacia atrás hasta el inicio. Después dale la vuelta.

## DFS con recursión
1. Marca el vértice.
2. Para cada vecino sin marcar, haz DFS desde él.

Todas las llamadas tienen que compartir **las mismas marcas**. Si cada una crea las suyas, un ciclo no para nunca. Una forma cómoda es poner una función dentro de otra. Aquí cuenta cuántas páginas se alcanzan siguiendo enlaces:

~~~
def cuantas_paginas(enlaces, inicio):
    vistas = set()               # una sola, para todas las llamadas

    def abrir(pagina):           # vive dentro y puede usar vistas
        vistas.add(pagina)
        for otra in enlaces[pagina]:
            if otra not in vistas:
                abrir(otra)

    abrir(inicio)                # la primera llamada
    return len(vistas)
~~~

La pila no se ve, pero está: es la pila de llamadas de la [recursión](#/leccion/l-ea-mergesort).

## Ejemplo resuelto a mano
**Recorre el grafo de arriba desde A, con los vecinos en el orden en que están escritos.**

BFS:

| Saco | Meto | Cola después |
| --- | --- | --- |
| A | B, C | B, C |
| B | D | C, D |
| C | nada: A y D ya están marcados | D |
| D | E | E |
| E | nada | vacía |

Orden: **A, B, C, D, E**. Distancias: A 0, B 1, C 1, D 2, E 3.

DFS:

1. A → su primer vecino es B.
2. B → A ya está marcado; sigue con D.
3. D → B ya está; sigue con C.
4. C → A y D ya están. Vuelve a D.
5. D → le queda E.

Orden: **A, B, D, C, E**.

## Cuál uso
| Quiero | Uso |
| --- | --- |
| El camino con menos pasos | BFS |
| Saber si se puede llegar | Los dos sirven |
| Buscar ciclos | DFS |
| Ordenar tareas que dependen de otras | DFS |

Si las aristas tienen peso, como kilómetros, BFS ya no da el más corto. Para eso está Dijkstra: [Camino más corto](#/reto/est-5).

## Ciclos en un grafo dirigido
"Para ver B necesitas A" es una flecha. Si hay un ciclo, no puedes empezar nunca.

Marcar solo "visitado" no basta. En B → A, C → A, D → B y D → C, se llega a A por dos lados y **no** hay ciclo. Se usan tres estados:

- **Sin visitar.**
- **En curso:** está en el camino que sigo ahora mismo.
- **Terminado:** ya miré todo lo que sale de él.

Si llegas a uno **en curso**, diste la vuelta: hay ciclo. Si llegas a uno **terminado**, no pasa nada.

### Que el "sí" suba hasta arriba
Cuando una búsqueda recursiva contesta sí o no, hay que probar **todos** los caminos antes de decir que no. Por ejemplo, ¿hay alguna carpeta vacía?

~~~
def hay_vacia(carpeta):
    if not dentro[carpeta]:
        return True
    for otra in dentro[carpeta]:
        if hay_vacia(otra):      # solo corto si la respuesta es sí
            return True
    return False                 # fuera del for: ya las miré todas
~~~

Si escribes **return hay_vacia(otra)** dentro del for, solo miras la primera.

## Lo que cuestan
Cada vértice se visita una vez y cada arista se mira una vez, o dos si va en los dos sentidos. En total, **O(V + E)**: V es el número de vértices y E, el de aristas.

## Ejercicios
Usa este grafo: 1: [2, 3], 2: [1, 4], 3: [1], 4: [2, 5], 5: [4].

1. Orden de BFS desde 1.
2. Orden de DFS desde 1.
3. ¿A qué distancia está el 5 del 1?
4. ¿Cuál es el camino con menos pasos de 3 a 4?
5. En a → b, b → c y c → a, ¿hay ciclo?

## Solución de los ejercicios
1. **1, 2, 3, 4, 5**.
2. **1, 2, 4, 5, 3**.
3. **3**: 1 → 2 → 4 → 5.
4. **3 → 1 → 2 → 4**.
5. **Sí**: desde c vuelves a a, que sigue en curso.
