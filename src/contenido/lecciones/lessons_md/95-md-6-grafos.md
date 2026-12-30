---
id: l-md-grafos
grupo: discretas
min: 14
titulo: Grafos: puntos, conexiones y grados
resumen: Vértices, aristas, grados, caminos, ciclos, árboles y cómo saber si todo está conectado.
practica: md-8
objetivos:
- Calcular el grado de cada vértice.
- Usar la regla de los apretones de manos.
- Decidir si un grafo está conectado y si es un árbol.
clave:
- Un grafo son vértices unidos por aristas.
- La suma de los grados es siempre el doble de las aristas.
- Está conectado si desde un vértice se llega a todos los demás.
- Un árbol está conectado y no tiene ciclos; con n vértices tiene n − 1 aristas.
---
## Vértices y aristas
Un **grafo** tiene **vértices** (los puntos) y **aristas** (las líneas que los unen). Se escribe G = (V, E): V son los vértices y E, del inglés "edges", las aristas.

Cuatro amigos y quién se conoce con quién:

~~~
Ana ---- Beto
 |      /
 |    /
Caro ---- Dani
~~~

- V = {Ana, Beto, Caro, Dani}
- E = {Ana-Beto, Ana-Caro, Beto-Caro, Caro-Dani}

En un grafo **no dirigido**, la línea va en los dos sentidos. En uno **dirigido** tiene flecha, como "sigue a" en una red social.

Cómo se guarda en el código ya está en [Grafos y representaciones](#/leccion/l-ruta-019). Aquí vemos lo que preguntan en matemáticas.

## El grado
El **grado** de un vértice es cuántas aristas llegan a él.

| Vértice | Grado |
| --- | --- |
| Ana | 2 |
| Beto | 2 |
| Caro | 3 |
| Dani | 1 |

Suma: 2 + 2 + 3 + 1 = **8**. Hay 4 aristas, y 8 es el doble.

## La regla de los apretones de manos
**La suma de todos los grados es 2 · |E|**, el doble del número de aristas.

Cada apretón de manos usa dos manos, y cada arista suma 1 en sus dos extremos.

De ahí sale algo curioso: el número de vértices con grado **impar** siempre es **par**. Si alguien te dice que en una fiesta de 5 personas cada una saludó exactamente a 3, es imposible: 5 · 3 = 15, y 15 no es el doble de ningún entero.

## Camino, ciclo y conexión
- **Camino:** ir de un vértice a otro siguiendo aristas. Beto → Caro → Dani.
- **Ciclo:** un camino que vuelve al inicio sin repetir aristas ni vértices. Solo se repite el primero, que también es el último. Ana → Beto → Caro → Ana.
- **Conectado** (o **conexo**): hay camino entre cualquier pareja de vértices.

Para saber si está conectado:

1. Empieza en un vértice y márcalo.
2. Marca a sus vecinos, a los vecinos de sus vecinos, y así.
3. Cuando no quede nadie nuevo, mira si marcaste **todos**.

El orden en que visitas tiene nombre: BFS o DFS. Los verás a fondo en el módulo 2; una introducción corta está en [Búsqueda](#/leccion/l-ruta-020).

## Árboles
Un **árbol** es un grafo conectado y **sin ciclos**. Las carpetas de tu computador forman uno.

Con n vértices, un árbol siempre tiene **n − 1** aristas. Si quitas una, se parte en dos. Si añades una, aparece un ciclo.

## Ejemplo resuelto a mano
**V = {1, 2, 3, 4, 5} y E = {1-2, 2-3, 3-1, 4-5}. ¿Está conectado? ¿Es un árbol?**

1. Grados: el 1, el 2 y el 3 tienen 2. El 4 y el 5 tienen 1. Suma 8 = 2 · 4. Cuadra.
2. Empiezo en 1. Marco 2 y 3. Sus vecinos ya están marcados.
3. Faltan 4 y 5. **No está conectado.** Tiene 2 trozos, que se llaman **componentes**.
4. No es un árbol: no está conectado y, además, 1-2-3-1 es un ciclo.

Fíjate: tiene 4 aristas, que es n − 1, y aun así no es un árbol. Contar aristas no basta.

## Ejercicios
1. Un grafo tiene 6 vértices, todos de grado 3. ¿Cuántas aristas tiene?
2. ¿Puede haber un grafo con grados 3, 2, 2, 1, 1?
3. En un torneo de 5 equipos, todos juegan contra todos. ¿Cuántas aristas tiene ese grafo?
4. Un árbol tiene 12 vértices. ¿Cuántas aristas tiene?
5. V = {a, b, c, d} y E = {a-b, c-d}. ¿Cuántas aristas hay que añadir, como mínimo, para conectarlo?

## Solución de los ejercicios
1. La suma de grados es 6 · 3 = 18, y 18 / 2 = **9**.
2. **No.** Suman 9, que es impar.
3. Son parejas sin orden: C(5, 2) = **10**.
4. 12 − 1 = **11**.
5. **Una**, por ejemplo b-c. Hay 2 componentes y cada arista puede unir dos.
