---
id: l-ea-mergesort
grupo: algoritmos
min: 16
titulo: Recursión y mergesort: parte, ordena y junta
resumen: Qué pasa por dentro cuando una función se llama a sí misma, y cómo ordenar partiendo el problema en mitades.
practica: ea-2
objetivos:
- Seguir en papel una función recursiva con su pila de llamadas.
- Ordenar una lista a mano con mergesort.
- Explicar por qué mergesort es O(n log n).
clave:
- Una función recursiva necesita un caso base y acercarse a él en cada llamada.
- Cada llamada espera, con sus propias variables, a que termine la siguiente.
- Mergesort parte por la mitad, ordena cada mitad y las mezcla.
- Hay log n niveles y en cada uno se mueven n elementos: O(n log n).
---
## La idea de la recursión
Estás en una fila y quieres saber tu puesto. Le preguntas al de delante: "¿qué puesto tienes?". Esa persona hace lo mismo. La primera de la fila contesta "1", y cada una suma 1 y responde hacia atrás.

Eso es **recursión**: resolver algo con la solución de un caso más pequeño. Tiene dos piezas:

- **Caso base:** el que se contesta sin preguntar a nadie. Aquí, la primera persona.
- **Paso recursivo:** pregunta por un caso más pequeño y completa la respuesta.

Son las mismas dos piezas de la [inducción](#/leccion/l-md-induccion). Si es tu primera vez con esto, lee antes [Recursión](#/leccion/l-recursion).

## La pila de llamadas
~~~
def suma(n):
    if n == 0:
        return 0
    return n + suma(n - 1)
~~~

Para suma(3):

~~~
suma(3) espera a suma(2)
  suma(2) espera a suma(1)
    suma(1) espera a suma(0)
      suma(0) devuelve 0
    suma(1) devuelve 1 + 0 = 1
  suma(2) devuelve 2 + 1 = 3
suma(3) devuelve 3 + 3 = 6
~~~

Las llamadas que esperan se guardan en una **pila**: la última en entrar es la primera en salir. Cada una ocupa memoria. Python se detiene cuando hay unas 1.000 esperando y avisa con **RecursionError**.

## Divide y vencerás
Muchos algoritmos hacen tres cosas:

1. **Dividir** el problema en trozos más pequeños.
2. **Resolver** cada trozo, con la misma función.
3. **Combinar** los resultados.

## Mergesort
Para ordenar un mazo de cartas:

1. Si tienes 0 o 1 cartas, ya está ordenado. Es el caso base.
2. Parte el mazo en dos mitades.
3. Ordena cada mitad, de la misma forma.
4. **Mezcla** las dos mitades: mira la primera de cada una y coge la menor, hasta que se acaben.

Mezclar es fácil porque las dos ya vienen ordenadas: la menor siempre está delante. Es el reto [Fusionar listas ordenadas](#/reto/log-5).

## Ejemplo resuelto a mano
**Ordena [6, 3, 8, 1].**

~~~
partir:    [6, 3, 8, 1]
           [6, 3]      [8, 1]
           [6] [3]     [8] [1]

mezclar:   [3, 6]      [1, 8]
           [1, 3, 6, 8]
~~~

La última mezcla, paso a paso:

1. 3 contra 1: sale el **1**.
2. 3 contra 8: sale el **3**.
3. 6 contra 8: sale el **6**.
4. Solo queda el **8**.

Fueron 3 comparaciones para juntar 4 elementos.

## Por qué es O(n log n)
- Cada nivel parte por la mitad. Hasta llegar a trozos de 1 hay **log₂ n** niveles.
- En cada nivel se mueven los **n** elementos al mezclar.
- Total: n · log₂ n.

Con 1.000.000 de elementos son unos 20 millones de pasos. Comparar todos con todos daría casi 500.000 millones de parejas.

Mergesort necesita otra lista donde ir mezclando: gasta O(n) de **memoria**.

## Estable: los empates no se cruzan
Ordenas alumnos por nota. Ana y Beto tienen 4, y Ana iba antes. Un orden **estable** deja a Ana antes que a Beto.

Mergesort es estable si, en un empate, coges el de la **izquierda**. Por eso se compara con **<=** y no con **<**.

## Ejercicios
1. ¿Cuánto vale suma(5)? ¿Cuántas llamadas se hacen, contando la primera?
2. ¿Qué pasa si a suma le quitas el caso base?
3. Mezcla [2, 5, 9] y [1, 6]. ¿En qué orden salen y cuántas comparaciones haces?
4. ¿Cuántos niveles de partir hay con 32 elementos?
5. Ordena [4, 1, 3, 2] con mergesort y escribe las dos mitades ya ordenadas.

## Solución de los ejercicios
1. **15**, con **6** llamadas: 5, 4, 3, 2, 1 y 0.
2. Nunca para: sigue con −1, −2… hasta que Python lanza **RecursionError**.
3. 1, 2, 5, 6, 9. Comparaciones: 2-1, 2-6, 5-6 y 9-6. Son **4**.
4. log₂ 32 = **5**.
5. **[1, 4]** y **[2, 3]**. Al mezclarlas: [1, 2, 3, 4].
