---
id: l-ea-bigo
grupo: algoritmos
min: 15
titulo: Big O: contar pasos en vez de segundos
resumen: Cómo medir un algoritmo contando sus pasos, qué significa O(n) y cómo calcularlo en un bucle, dos bucles o un corte por la mitad.
practica: ea-1
objetivos:
- Contar cuántos pasos da un bucle según el tamaño de los datos.
- Pasar de una cuenta de pasos a su Big O.
- Reconocer O(1), O(log n), O(n), O(n log n) y O(n²).
clave:
- Se cuentan pasos, no segundos: los segundos dependen del computador.
- En Big O solo queda el término que más crece, sin el número que lo multiplica.
- Un bucle dentro de otro multiplica. Uno después de otro suma.
- Partir por la mitad en cada paso da O(log n).
---
## Por qué no se mide en segundos
Buscas a Zoe en una lista de papel con 1.000 nombres. Si lees uno por uno, en el peor caso lees 1.000. Si la lista está ordenada y la abres por la mitad, descartas 500 de un golpe.

Un computador rápido hace las dos cosas antes, pero la segunda forma sigue siendo mejor. Por eso se cuentan **pasos**, no segundos.

Llamamos **n** al tamaño de los datos: aquí, n = 1.000 nombres.

## Contar los pasos
~~~
for nombre in lista:        # n vueltas
    print(nombre)           # 1 paso en cada vuelta
~~~

Son **n** pasos.

~~~
for a in lista:             # n vueltas
    for b in lista:         # n vueltas por cada una de fuera
        print(a, b)
~~~

Son n · n = **n²** pasos ("n al cuadrado"). El punto **·** significa "por".

~~~
for i in range(n):
    for j in range(i):      # 0 vueltas, luego 1, luego 2...
        print(i, j)
~~~

Son 0 + 1 + 2 + … + (n − 1). Esa suma vale **n(n − 1) / 2**. Es la misma que cuenta parejas en [Combinatoria](#/leccion/l-md-combinatoria).

## De los pasos a Big O
**O(…)** se lee "o grande de" y dice **cómo crece** el trabajo cuando n es muy grande. Se saca en dos pasos:

1. Quédate con el término que más crece.
2. Quita el número que lo multiplica.

Con n(n − 1) / 2 = n²/2 − n/2:

1. El que más crece es n²/2.
2. Sin el 1/2 queda n². Es **O(n²)**.

¿Por qué se tira el resto? Con n = 1.000, n²/2 son 500.000 y n/2 son 500. Lo segundo casi no se nota.

## El logaritmo, sin miedo
**log₂ n** responde a esta pregunta: ¿cuántas veces puedo partir n por la mitad hasta llegar a 1?

16 → 8 → 4 → 2 → 1. Son 4 cortes, así que log₂ 16 = **4**.

Con un millón son unos **20** cortes. Por eso la búsqueda binaria es tan rápida.

En Python se corta con **//**, que divide y se queda con el entero: 7 // 2 = 3. La barra simple **/** da decimales (3.5) y, con números muy grandes, pierde las últimas cifras.

En Big O se escribe O(log n), sin el 2.

## Los cinco que más verás
| Big O | Nombre | Ejemplo | Pasos con n = 1.000 |
| --- | --- | --- | --- |
| O(1) | constante | leer lista[3] | 1 |
| O(log n) | logarítmico | búsqueda binaria | unos 10 |
| O(n) | lineal | recorrer una lista | 1.000 |
| O(n log n) | casi lineal | mergesort | unos 10.000 |
| O(n²) | cuadrático | comparar todos con todos | 1.000.000 |

## El bucle que no se ve
~~~
for x in lista:
    if x in vistos:         # si vistos es una lista, esto también la recorre
        ...
~~~

Parece un solo bucle, pero **in** sobre una lista mira uno por uno. Son dos bucles: O(n²). Si **vistos** es un **set**, preguntar cuesta O(1) de media y el total baja a O(n).

## Mejor y peor caso
Buscar a Zoe uno por uno puede costar 1 paso, si es la primera, o n, si es la última. Si nadie dice otra cosa, Big O se da para el **peor caso**.

## Ejemplo resuelto a mano
**¿Cuántos pasos da este código y cuál es su Big O?**

~~~
for x in lista:             # A
    print(x)
for x in lista:             # B
    for y in lista:
        print(x, y)
~~~

1. A da n pasos.
2. B da n · n = n² pasos.
3. Van uno detrás de otro, así que se suman: **n² + n**.
4. El que más crece es n². Es **O(n²)**.
5. Compruebo con n = 10: 100 + 10 = 110 pasos.

## Ejercicios
1. ¿Cuántas veces se parte 64 por la mitad hasta llegar a 1?
2. Un algoritmo da 3n² + 50n + 200 pasos. ¿Cuál es su Big O?
3. ¿Cuántos pasos da "for i in range(n)" con un "for j in range(5)" dentro? ¿Y su Big O?
4. Un algoritmo O(n²) tarda 1 segundo con n = 1.000. ¿Cuánto tardará, más o menos, con n = 10.000?
5. Con n = 6, ¿cuántos pasos da el doble bucle con range(i)?

## Solución de los ejercicios
1. 64 → 32 → 16 → 8 → 4 → 2 → 1: **6** veces.
2. **O(n²)**.
3. 5n pasos. Es **O(n)**: el 5 no depende de n.
4. n es 10 veces mayor y el trabajo crece 10² = 100 veces: unos **100 segundos**.
5. 6 · 5 / 2 = **15**.
