---
id: l-est-grafos-diseno
grupo: estructuras
min: 12
titulo: Grafos, Dijkstra y tu primer diseño de sistema
resumen: Representar redes con listas de adyacencia, camino mínimo con una cola de prioridad y cómo estructurar un documento de diseño.
practica: est-5, est-6
clave:
- Un grafo son nodos y aristas; una lista de adyacencia guarda para cada nodo sus vecinos y pesos.
- Dijkstra siempre expande el nodo pendiente más cercano usando un heap; falla con pesos negativos.
- Un diseño de sistema sigue un orden: requisitos, estimaciones, API, datos, arquitectura, cuellos de botella.
- Toda decisión de diseño es un compromiso: escríbelo y explica qué sacrificas.
---
## Grafos
Un **grafo** son **nodos** conectados por **aristas**. Mapas, redes sociales, dependencias entre paquetes, rutas de vuelos: todo es un grafo. Las aristas pueden tener **peso** (distancia, coste).

La forma más común de guardarlo es la **lista de adyacencia**:

~~~
grafo = {
    "A": [("B", 4), ("C", 1)],
    "B": [("D", 1)],
    "C": [("B", 2), ("D", 5)],
    "D": [],
}
~~~

Lee: de `A` se puede ir a `B` con coste 4 y a `C` con coste 1.

## Camino más corto: Dijkstra
Para hallar el coste mínimo desde un origen a todos los demás (con pesos **no negativos**):

1. Pon la distancia del origen en 0 y la del resto en infinito.
2. Toma siempre el nodo pendiente **con menor distancia conocida**. Eso lo da una **cola de prioridad** (`heapq` en Python).
3. Para cada vecino, calcula `distancia_actual + peso`. Si es menor que la conocida, **actualízala** y encola el vecino. A esto se le llama *relajar* una arista.
4. Repite hasta vaciar la cola.

~~~
import heapq

def dijkstra(grafo, origen):
    dist = {origen: 0}
    cola = [(0, origen)]
    while cola:
        d, nodo = heapq.heappop(cola)
        if d > dist.get(nodo, float("inf")):
            continue                     # entrada vieja: ya hay un camino mejor
        for vecino, peso in grafo[nodo]:
            nueva = d + peso
            if nueva < dist.get(vecino, float("inf")):
                dist[vecino] = nueva
                heapq.heappush(cola, (nueva, vecino))
    return dist
~~~

Puntos finos: `heapq` no permite "actualizar" una entrada, por eso se inserta una nueva y se **ignoran** las viejas al sacarlas. Complejidad: O((V + E) log V). Si hay pesos negativos, Dijkstra da respuestas incorrectas; se usa Bellman-Ford. Piensa también en nodos inalcanzables y en un grafo con un único nodo.

## De problema a diseño
Un reto de diseño no se contesta con un dibujo de cajas. Se contesta con **un orden**:

| Paso | Pregunta |
| --- | --- |
| 1. Requisitos | ¿Qué hace el sistema? ¿Qué cualidades debe tener (latencia, disponibilidad)? |
| 2. Estimaciones | ¿Cuántas peticiones por segundo? ¿Cuántos datos al año? |
| 3. API | ¿Qué operaciones expone y con qué entradas y salidas? |
| 4. Modelo de datos | ¿Qué se guarda y en qué tipo de base? ¿Cómo se consulta? |
| 5. Arquitectura | ¿Qué componentes hay y cómo hablan? |
| 6. Cuellos de botella | ¿Qué se rompe primero al crecer y cómo se mitiga? |

### Aplicado a un acortador de URLs
- **Estimación**: si la lectura es 100 veces más frecuente que la escritura, necesitas optimizar lecturas: caché.
- **Código corto**: base62 (`a-zA-Z0-9`) de siete caracteres da unos 3,5 billones de combinaciones. Opciones: contador con codificación base62, o hash truncado (cuidado con colisiones).
- **Datos**: tabla `codigo → url_larga`, accesible por clave: encaja un almacén clave-valor.
- **Cuellos de botella**: caché de las URLs populares, base de datos con particionado, contar clics de forma asíncrona.

### Conceptos que conviene conocer
- **CAP**: en una red con fallos, eliges entre consistencia y disponibilidad.
- **Consistencia eventual**: las réplicas acaban coincidiendo, pero no al instante.
- **Particionado (sharding)** y **réplicas**: repartir datos y copiar para leer más rápido o aguantar fallos.

La señal de un buen diseño no es usar muchas tecnologías, sino **justificar cada decisión y nombrar lo que sacrificas**.
