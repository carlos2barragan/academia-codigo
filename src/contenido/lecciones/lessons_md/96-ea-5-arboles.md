---
id: l-ea-arboles
grupo: algoritmos
min: 15
titulo: Árbol binario de búsqueda
resumen: Un árbol donde lo menor va a la izquierda y lo mayor a la derecha: insertar, buscar, recorrer en orden y medir su altura.
practica: ea-6
objetivos:
- Construir un árbol binario de búsqueda a mano.
- Buscar un valor descartando una rama en cada paso.
- Recorrerlo en orden y calcular su altura.
clave:
- En cada nodo, todo lo de la izquierda es menor y todo lo de la derecha es mayor.
- Recorrer izquierda, nodo, derecha da los valores ordenados.
- Buscar cuesta lo que mide de alto el árbol.
- Si insertas datos ya ordenados, el árbol se vuelve una lista: O(n).
---
## La idea: adivina el número
"¿Es mayor o menor que 50?". Con cada respuesta descartas un lado entero. Un **árbol binario de búsqueda** guarda los datos para que cada pregunta haga eso. En inglés se llama **BST** (binary search tree).

~~~
          50
        /    \
      30      70
     /  \    /
   20   40  60
~~~

- La **raíz** es el de arriba: 50.
- Los **hijos** de 30 son 20 y 40. "Binario" quiere decir que cada nodo tiene como mucho dos.
- Una **hoja** no tiene hijos: 20, 40 y 60.

## La regla
**Todo lo que está a la izquierda de un nodo es menor que él, y todo lo de la derecha es mayor.**

Vale para toda la rama, no solo para los hijos. Un 55 debajo del 30 rompería la regla: es mayor que 30, pero está a la izquierda del 50.

## En Python
~~~
class NodoArbol:
    def __init__(self, valor):
        self.valor = valor
        self.izq = None
        self.der = None
~~~

Es como el nodo de una lista enlazada, con dos flechas en vez de una.

Un árbol se piensa con recursión, porque **cada hijo es otro árbol** más pequeño. El caso base es el árbol vacío: **None**.

## Buscar
1. ¿Está vacío? No está.
2. ¿Es el de este nodo? Encontrado.
3. ¿Es menor? Busca **solo** en la izquierda. ¿Es mayor? Busca **solo** en la derecha.

Para el 40: 50 → 30 → 40. Son 3 comparaciones de 6 valores.

## Insertar
Haz lo mismo que al buscar. Cuando llegues a un hueco vacío, ahí va el nodo nuevo. Si el valor ya estaba, no hagas nada.

## Recorrerlo entero
| Recorrido | Orden de visita | Resultado |
| --- | --- | --- |
| **En orden** | izquierda, nodo, derecha | 20, 30, 40, 50, 60, 70 |
| **Preorden** | nodo, izquierda, derecha | 50, 30, 20, 40, 70, 60 |
| **Postorden** | izquierda, derecha, nodo | 20, 40, 30, 60, 70, 50 |

En orden salen **ordenados**, gracias a la regla.

## La altura
Aquí la **altura** es cuántos niveles tiene: un árbol vacío mide 0 y uno con un solo nodo mide 1. Algunos libros cuentan flechas en vez de niveles y les sale uno menos. Mira cómo lo hace tu profesor.

**altura = 1 + la mayor de las alturas de sus dos hijos**

Buscar cuesta, como mucho, la altura.

- **Repartido:** con 1.000 nodos puede medir solo 10. Buscar es O(log n).
- **Torcido:** si insertas 1, 2, 3, 4, 5 en orden, cada uno va a la derecha del anterior. Mide 5: es una lista. Buscar es O(n).

Hay árboles que se enderezan solos, como los **AVL** y los **rojo-negro**. Hay un resumen en [Árboles](#/leccion/l-ruta-017).

## Ejemplo resuelto a mano
**Inserta 8, 3, 10, 1, 6 y 9, en ese orden.**

1. 8 es la raíz.
2. 3 < 8: a la izquierda del 8.
3. 10 > 8: a la derecha del 8.
4. 1 < 8 y 1 < 3: a la izquierda del 3.
5. 6 < 8 y 6 > 3: a la derecha del 3.
6. 9 > 8 y 9 < 10: a la izquierda del 10.

~~~
        8
      /   \
     3     10
    / \    /
   1   6  9
~~~

En orden: 1, 3, 6, 8, 9, 10. Salen ordenados, así que está bien. Altura: **3**.

## Ejercicios
1. En el árbol del ejemplo, ¿qué nodos visitas para buscar el 7?
2. ¿Dónde se insertaría el 7?
3. Escribe el preorden del árbol del ejemplo.
4. ¿Qué altura tiene el árbol que sale al insertar 5, 4, 3, 2, 1?
5. ¿Cuántos nodos caben, como máximo, en un árbol binario de altura 4?

## Solución de los ejercicios
1. 8 → 3 → 6 y un hueco vacío: **no está**.
2. A la **derecha del 6**.
3. **8, 3, 1, 6, 10, 9**.
4. **5**: cada uno va a la izquierda del anterior.
5. 1 + 2 + 4 + 8 = **15**.
