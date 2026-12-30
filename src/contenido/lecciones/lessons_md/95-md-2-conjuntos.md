---
id: l-md-conjuntos
grupo: discretas
min: 14
titulo: Conjuntos: juntar, comparar y combinar
resumen: Pertenencia, subconjuntos, unión, intersección, diferencia y producto cartesiano, y cómo contar sin repetir.
practica: md-3
objetivos:
- Leer y escribir los símbolos de conjuntos.
- Calcular unión, intersección, diferencia y producto cartesiano.
- Contar los elementos de una unión sin contar dos veces.
clave:
- En un conjunto no hay orden ni repetidos.
- La unión junta, la intersección deja lo común y la diferencia quita.
- El tamaño de la unión es la suma de los tamaños menos lo que se repite.
- El producto cartesiano tiene tantas parejas como multiplicar los dos tamaños.
---
## Qué es un conjunto
Un **conjunto** es una colección de cosas distintas. No importa el orden y no hay repetidos.

A = {café, té, jugo} es lo mismo que {té, jugo, café}.

| Símbolo | Se lee | Ejemplo con A = {1, 2, 3} |
| --- | --- | --- |
| ∈ | pertenece a | 2 ∈ A |
| ∉ | no pertenece a | 5 ∉ A |
| ⊆ | es subconjunto de (todo lo suyo está en el otro) | {1, 3} ⊆ A |
| ∅ | el conjunto vacío | no tiene elementos |

Las barras cuentan: **|A|** es cuántos elementos tiene A. Con A = {1, 2, 3}, |A| = 3.

Ojo: 2 ∈ A habla de un **elemento**. {2} ⊆ A habla de un **conjunto** que tiene dentro el 2.

## Las operaciones
Ana tiene en su carrito A = {pan, leche, huevos}. Beto tiene B = {leche, arroz}.

| Operación | Símbolo | Qué deja | Resultado |
| --- | --- | --- | --- |
| Unión | A ∪ B | lo que está en alguno de los dos | {pan, leche, huevos, arroz} |
| Intersección | A ∩ B | lo que está en los dos | {leche} |
| Diferencia | A − B | lo de A que no está en B | {pan, huevos} |
| Diferencia | B − A | lo de B que no está en A | {arroz} |

En la unión y la intersección da igual el orden. En la diferencia, no: A − B y B − A son distintas.

En Python hay un tipo para esto, `set`, con los operadores `|`, `&` y `-`:

~~~
a = {"pan", "leche", "huevos"}
b = {"leche", "arroz"}
print(a & b)   # {'leche'}
print(a - b)   # pan y huevos, en cualquier orden
~~~

En SQL también los usas: `UNION`, `INTERSECT` y `EXCEPT`.

## Producto cartesiano
**A × B** son todas las **parejas** (a, b) con el primero de A y el segundo de B.

Si tienes tallas {S, M} y colores {rojo, azul, negro}:

{S, M} × {rojo, azul, negro} = {(S, rojo), (S, azul), (S, negro), (M, rojo), (M, azul), (M, negro)}

Son 2 × 3 = **6** parejas. Siempre se cumple |A × B| = |A| · |B|. El punto **·** significa "por".

Dentro de una pareja el orden sí importa: (S, rojo) no es (rojo, S). Es lo que hace un `CROSS JOIN` en SQL, y dos `for` uno dentro del otro.

## Contar una unión sin repetir
La fórmula es |A ∪ B| = |A| + |B| − |A ∩ B|.

Se resta la intersección porque, al sumar, la contaste dos veces. Se llama **principio de inclusión-exclusión**.

La misma fórmula sirve al revés, si lo que no sabes es cuántos están en los dos:

**Los que están en los dos = |A| + |B| − |A ∪ B|**

En un edificio de 20 familias, todas tienen perro o gato. 14 tienen perro y 9 tienen gato. Tienen los dos: 14 + 9 − 20 = **3**.

## Todos los subconjuntos
Los subconjuntos de {a, b} son: ∅, {a}, {b} y {a, b}. Son 4.

Por cada elemento decides si entra o no: 2 opciones. Con n elementos hay 2 × 2 × … × 2, n veces. Eso se escribe **2ⁿ** (2 elevado a n).

Con 10 elementos son 1.024. Con 20 ya son más de un millón: por eso probar "todas las combinaciones" se vuelve lento muy pronto.

## Ejemplo resuelto a mano
**En un salón de 30 estudiantes, 18 saben Python, 15 saben SQL y 8 saben las dos cosas. ¿Cuántos no saben ninguna?**

1. Llama P a los de Python y S a los de SQL. |P| = 18, |S| = 15 y |P ∩ S| = 8.
2. Saben al menos una: |P ∪ S| = 18 + 15 − 8 = **25**.
3. No saben ninguna: 30 − 25 = **5**.

Comprueba con las partes: solo Python 10, las dos 8, solo SQL 7, ninguna 5. Suman 30.

## Ejercicios
Con A = {1, 2, 3, 4} y B = {3, 4, 5}:

1. Escribe A ∪ B, A ∩ B, A − B y B − A.
2. ¿Cuántas parejas tiene A × B?
3. ¿Es {3, 4} ⊆ B? ¿Y es 3 ⊆ B?
4. ¿Cuántos subconjuntos tiene A?
5. En una encuesta, 40 personas usan Android, 25 usan iPhone y 5 usan los dos. ¿Cuántas personas usan alguno?
6. En una oficina de 25 personas, 3 no toman nada, 16 toman café y 11 toman té. ¿Cuántas toman las dos cosas?

## Solución de los ejercicios
1. A ∪ B = {1, 2, 3, 4, 5}. A ∩ B = {3, 4}. A − B = {1, 2}. B − A = {5}.
2. 4 · 3 = **12**.
3. {3, 4} ⊆ B: sí. "3 ⊆ B" está mal escrito: 3 es un elemento, así que se pone 3 ∈ B.
4. 2⁴ = **16**.
5. 40 + 25 − 5 = **60**.
6. Toman algo 25 − 3 = 22. Las dos cosas: 16 + 11 − 22 = **5**.
