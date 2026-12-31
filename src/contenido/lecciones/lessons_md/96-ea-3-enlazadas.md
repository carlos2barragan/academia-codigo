---
id: l-ea-enlazadas
grupo: algoritmos
min: 16
titulo: Listas enlazadas, pilas y colas con nodos
resumen: Construye una lista con nodos que se señalan unos a otros, y con ella una pila y una cola que no se ralentizan.
practica: ea-3, ea-4
objetivos:
- Dibujar una lista enlazada y cambiar sus flechas en el orden correcto.
- Añadir, quitar e invertir sin perder nodos.
- Elegir entre lista de Python y lista enlazada según lo que cueste cada operación.
clave:
- Un nodo guarda un valor y una flecha al siguiente.
- Antes de cambiar una flecha, guarda lo que se perdería.
- Añadir al principio es O(1). Llegar a la posición i es O(n).
- Una cola con nodos necesita dos flechas: al primero y al último.
---
## La idea: una búsqueda del tesoro
Cada papel dice dos cosas: un premio y dónde está el papel siguiente. Para encontrar el quinto tienes que pasar por los cuatro anteriores.

Cada papel es un **nodo**. Todos juntos son una **lista enlazada**.

~~~
primero
   ↓
 [ pan | •]--→[ leche | •]--→[ café | •]--→ None
~~~

**None** quiere decir "no hay siguiente": ahí se acaba.

## Un nodo en Python
~~~
class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente
~~~

Si no has usado clases, esto es lo que necesitas:

- **class** es un molde. **Nodo("pan")** fabrica un objeto con ese molde.
- **__init__** se ejecuta al fabricarlo y guarda sus datos.
- **self** es el objeto mismo. **self.valor** es un dato que vive dentro de él.

~~~
cafe = Nodo("café")
leche = Nodo("leche", cafe)
pan = Nodo("pan", leche)
pan.siguiente.valor          # "leche"
~~~

Una clase también tiene **métodos**: funciones que viven dentro de ella y trabajan con sus datos.

~~~
class Caja:
    def __init__(self):
        self.cosas = 0
    def meter(self, cuantas):
        self.cosas += cuantas
    def meter_dos(self):
        self.meter(2)        # un método llama a otro con self.

caja = Caja()
caja.meter(5)                # no escribes self: Python pone caja en su lugar
caja.meter_dos()
caja.cosas                   # 7
~~~

En los retos, **primero** es un dato de la lista, así que dentro de sus métodos se escribe **self.primero**. Hay más en [clases y objetos](#/leccion/l-diseno-poo).

La variable no contiene el nodo: es una **flecha** hacia él. Si escribes a = pan, tienes dos flechas al mismo nodo, no dos nodos.

## Recorrerla
~~~
actual = primero
while actual is not None:
    print(actual.valor)
    actual = actual.siguiente
~~~

Es siempre igual: usa el nodo y salta al siguiente.

## Añadir al principio
~~~
nuevo = Nodo("huevos", primero)    # 1. el nuevo señala al que era primero
primero = nuevo                    # 2. ahora el primero es el nuevo
~~~

Son 2 pasos, haya 3 nodos o un millón: **O(1)**. El orden importa. Si cambias **primero** antes de guardar esa flecha, pierdes la lista entera.

## Quitar un nodo
Para quitar "leche", el nodo de antes salta por encima:

~~~
[ pan | •]----------------→[ café | •]--→ None
          [ leche ]
~~~

Necesitas estar en el nodo **anterior**. Hay dos casos que se olvidan:

- El que quitas es el **primero**: no tiene anterior. Cambia **primero**.
- El valor **no está**: llegas a None sin encontrarlo.

## Invertir
Hay que girar cada flecha. Usa tres nombres: el **anterior**, el **actual** y el **siguiente**.

1. Guarda el siguiente. Si no, lo pierdes.
2. Gira la flecha del actual hacia el anterior.
3. Avanza: el anterior es el actual, y el actual es el que guardaste.
4. Cuando no quede ninguno, el **primero** de la lista pasa a ser el anterior.

## Pila y cola
| | Cómo funciona | Ejemplo |
| --- | --- | --- |
| **Pila** | Sale el último que entró | Platos apilados |
| **Cola** | Sale el primero que entró | La fila del banco |

Con nodos, la **pila** es fácil: entra y sale por el principio. Meter es "añadir al principio", y sacar es esto:

~~~
if primero is None:
    raise IndexError("La pila está vacía")    # raise lanza un error
valor = primero.valor
primero = primero.siguiente
~~~

También puedes hacerla con una lista de Python: [Implementa una pila](#/reto/est-1).

Si una clase tiene un método **__len__**, Python lo llama cuando escribes **len(objeto)**. Lo usarás en el reto de la cola.

La **cola** entra por el final y sale por el principio. Para no recorrerla entera cada vez, guarda dos flechas: **primero** y **ultimo**.

~~~
sale por aquí                 entra por aquí
     ↓                              ↓
  [ Ana | •]--→[ Beto | •]--→[ Caro | •]--→ None
     ↑                              ↑
  primero                        ultimo
~~~

Cada uno señala a quien llegó **después**. Al salir Ana, **primero** pasa a Beto. Al entrar Dani, Caro lo señala y **ultimo** pasa a Dani.

## ¿Lista de Python o lista enlazada?
| Operación | Lista de Python | Enlazada |
| --- | --- | --- |
| Leer la posición i | O(1) | O(n) |
| Añadir al principio | O(n): mueve a todos | O(1) |
| Añadir al final | O(1) casi siempre | O(1) si guardas el último |
| Buscar un valor | O(n) | O(n) |

Una lista de Python guarda sus elementos en casillas seguidas. Por eso llega directo a la 500, pero para meter algo delante tiene que correr todas las demás.

## Ejemplo resuelto a mano
**Invierte 1 → 2 → 3 → None.**

| Vuelta | actual | siguiente guardado | flecha nueva | anterior al acabar |
| --- | --- | --- | --- | --- |
| 1 | 1 | 2 | 1 → None | 1 |
| 2 | 2 | 3 | 2 → 1 | 2 |
| 3 | 3 | None | 3 → 2 | 3 |

El actual ya es None, así que termina. El primero nuevo es el **anterior**: 3 → 2 → 1 → None.

## Ejercicios
1. En pan → leche → café, ¿qué es primero.siguiente.siguiente.valor?
2. Entran 1, 2 y 3 en una pila y sacas uno. ¿Y si es una cola?
3. ¿Cuántos nodos recorres para leer el último de una lista de 500, si solo tienes la flecha al primero?
4. Quitas el único nodo de una cola. ¿Qué dos flechas hay que cambiar?
5. ¿Qué estructura usa el botón "deshacer"?

## Solución de los ejercicios
1. **"café"**.
2. De la pila sale el **3**. De la cola sale el **1**.
3. Los **500**.
4. **primero** y **ultimo**: las dos pasan a None.
5. Una **pila**: se deshace primero lo último que hiciste.
