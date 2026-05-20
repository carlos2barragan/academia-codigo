---
id: l-est-fundamentos
grupo: estructuras
min: 13
titulo: Pilas, búsqueda binaria y cachés
resumen: Estructuras LIFO, O(log n), invariantes de bucle y cómo combinar un diccionario con una lista para una caché LRU.
practica: est-1, est-2, est-3, est-4
clave:
- Una pila es LIFO: lo último en entrar es lo primero en salir; en Python basta una lista con append y pop.
- La búsqueda binaria descarta la mitad en cada paso: O(log n), pero exige datos ordenados.
- Define el invariante del bucle (qué es siempre cierto) y los errores por uno desaparecen.
- Una caché LRU en O(1) combina un hash map con una lista doblemente enlazada (o OrderedDict).
---
Las estructuras de datos son la caja de herramientas con la que se construye casi todo. Entender **cuánto cuesta** cada operación es lo que lleva el código de "funciona" a "escala".

## Notación O: cuánto crece el trabajo
| Notación | Significa | Ejemplo |
| --- | --- | --- |
| O(1) | Constante | Leer `lista[3]`, buscar en un diccionario |
| O(log n) | Se reduce a la mitad cada paso | Búsqueda binaria |
| O(n) | Proporcional al tamaño | Recorrer una lista |
| O(n log n) | Ordenar | `sorted` |
| O(n²) | Bucle dentro de bucle | Comparar todos con todos |

No se trata de contar milisegundos, sino de ver **qué pasa cuando los datos se multiplican por mil**.

## La pila (stack)
Funciona como una pila de platos: solo tocas el de arriba. **LIFO**: *Last In, First Out*.

~~~
class Pila:
    def __init__(self):
        self._items = []
    def push(self, x):
        self._items.append(x)          # O(1) amortizado
    def pop(self):
        if not self._items:
            raise IndexError("pila vacía")
        return self._items.pop()
~~~

- Se oculta la lista interna (`_items`): es un **tipo abstracto de datos**, defines operaciones, no el almacenamiento.
- Para que `len(pila)` funcione, define el método `__len__`.
- Pregunta clave: ¿qué pasa al sacar de una pila vacía? Decídelo y documéntalo.

### Dónde aparecen las pilas
La pila de llamadas de tu programa, el botón "deshacer" y, sobre todo, **todo lo que se anida**: paréntesis, etiquetas HTML, expresiones. Idea para validar anidamiento: al ver una apertura, **apílala**; al ver un cierre, comprueba que coincida con la cima y **desapila**. Al final la pila debe quedar vacía. Casos borde: un cierre con la pila vacía, y aperturas que sobran.

## Búsqueda binaria
Con una lista **ordenada**, compara con el elemento del medio y descarta la mitad que no puede contener lo buscado. En 1 000 000 de elementos bastan unos 20 pasos.

~~~
def buscar(lista, objetivo):
    izq, der = 0, len(lista) - 1
    while izq <= der:
        medio = (izq + der) // 2
        if lista[medio] == objetivo:
            return medio
        if lista[medio] < objetivo:
            izq = medio + 1
        else:
            der = medio - 1
    return -1
~~~

La clave es el **invariante**: "si el objetivo existe, está dentro de `lista[izq..der]`". Cada rama debe preservarlo y acercarse al final. Los errores clásicos (*off-by-one*) vienen de usar `<` donde va `<=`, o de no mover los límites con `+ 1` y `- 1` (entonces el bucle no termina).

## Caché LRU
Una caché guarda resultados recientes para no recalcularlos. Cuando se llena hay que **expulsar** algo; la política LRU expulsa lo **usado hace más tiempo**.

Para que `get` y `put` sean O(1) necesitas dos estructuras a la vez:
- un **diccionario** para encontrar un elemento al instante,
- una **lista doblemente enlazada** para mantener el orden de uso (mover un nodo al frente es O(1)).

En Python, `collections.OrderedDict` ya hace esa combinación: `move_to_end(clave)` marca algo como "usado ahora" y `popitem(last=False)` expulsa el más antiguo. Hacerla a mano con nodos es un excelente ejercicio.

Detalles que se olvidan: un `get` también cuenta como uso, actualizar una clave existente no debe crecer la caché, y ¿qué ocurre con capacidad 0?

## Cómo elegir la estructura
| Necesito | Uso |
| --- | --- |
| Buscar por clave | diccionario |
| Orden de llegada | lista o `deque` |
| Lo último primero | pila |
| Lo más pequeño primero | heap (`heapq`) |
| Sin repetidos | `set` |
