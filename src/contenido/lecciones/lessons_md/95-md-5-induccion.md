---
id: l-md-induccion
grupo: discretas
min: 15
titulo: Inducción: demostrar infinitos casos en dos pasos
resumen: La idea de las fichas de dominó, el caso base, el paso inductivo y por qué probar mil casos no demuestra nada.
practica: md-7
objetivos:
- Explicar por qué bastan dos pasos para demostrar infinitos casos.
- Hacer una demostración por inducción completa.
- Ver la diferencia entre probar casos y demostrar.
clave:
- El caso base tira la primera ficha.
- El paso inductivo demuestra que cada ficha tira a la siguiente.
- Un solo caso que falla basta para decir que la fórmula es falsa.
- Que funcionen mil casos no demuestra que funcionen todos.
---
## El problema de probar casos
Alguien te dice: "n² + n + 41 siempre da un número primo". Un **primo** es un número mayor que 1 que solo se puede dividir exacto entre 1 y él mismo. **n²** es n por n.

Pruebas n = 0: 41, primo. n = 1: 43, primo. n = 2: 47, primo. Sigues hasta n = 39 y todos son primos.

Con n = 40 da 1.681, que es 41 · 41. **No es primo.** Cuarenta casos buenos y la frase era falsa.

Los programas con pruebas tienen el mismo límite: las pruebas encuentran fallos, pero no demuestran que no haya ninguno.

## La idea: fichas de dominó
Tienes una fila infinita de fichas. ¿Cómo sabes que caerán todas? Con dos cosas:

1. **Caso base:** cae la primera ficha.
2. **Paso inductivo:** si cae una ficha cualquiera, cae la siguiente.

Si las dos son verdad, caen todas. No hace falta mirarlas una por una.

## El símbolo de sumar mucho
**Σ** (sigma) significa "suma todo esto". La suma 1 + 2 + 3 + … + n se escribe:

Σ i, con i desde 1 hasta n

Es un bucle:

~~~
total = 0
for i in range(1, n + 1):
    total += i
~~~

## Ejemplo resuelto a mano
**Demuestra que 1 + 2 + … + n = n(n + 1) / 2, para todo n desde 1.**

**Caso base, n = 1.** La suma es 1. La fórmula da 1 · 2 / 2 = 1. Coinciden.

**Hipótesis.** Supongo que se cumple para un número cualquiera k:

1 + 2 + … + k = k(k + 1) / 2

**Paso.** Quiero llegar a la fórmula con k + 1, que es (k + 1)(k + 2) / 2.

1. A la suma hasta k le añado el siguiente número: k(k + 1) / 2 **+ (k + 1)**
2. Pongo todo sobre 2: (k(k + 1) + 2(k + 1)) / 2
3. Saco (k + 1), que está en los dos lados: (k + 1)(k + 2) / 2

El paso 3 con números: 3 · 5 + 2 · 5 son tres cincos más dos cincos, o sea **cinco** cincos: (3 + 2) · 5. Con letras es igual: k veces (k + 1), más 2 veces (k + 1), son (k + 2) veces (k + 1). Se llama **sacar factor común**.

Es justo lo que buscaba. La ficha k tira a la ficha k + 1. **Queda demostrado.**

## ¿No es trampa suponer lo que quiero demostrar?
No. No supones que se cumple **siempre**. Supones que se cumple en **un** número k y demuestras que entonces se cumple en el siguiente. Sin el caso base, eso no sirve de nada.

Mira la fórmula falsa "1 + 2 + … + n = n(n + 1) / 2 **+ 5**". El paso funciona igual de bien. Lo que falla es el caso base: con n = 1 da 6, no 1.

## Se parece a la recursión
| Inducción | Recursión |
| --- | --- |
| Caso base | El `if` que para |
| Hipótesis: vale para k | Confío en la llamada más pequeña |
| Paso: entonces vale para k + 1 | Uso ese resultado para el mío |

Por eso la inducción se usa para demostrar que una función recursiva es correcta. Repasa [Recursión](#/leccion/l-recursion) si te hace falta.

## Ejercicios
1. Calcula 1 + 2 + … + 100 con la fórmula.
2. Los primeros impares: 1, 1 + 3, 1 + 3 + 5, 1 + 3 + 5 + 7. ¿Qué números dan? ¿Qué fórmula propones?
3. Haz el caso base y el paso de tu fórmula. Pista: el impar que va después de los k primeros es 2k + 1.
4. "2ⁿ > n² para todo n desde 1". ¿Es verdad? Prueba n = 1, 2, 3.
5. ¿Cuánto vale Σ 2i, con i desde 1 hasta 4? Escribe primero la suma entera.

## Solución de los ejercicios
1. 100 · 101 / 2 = **5.050**.
2. Dan 1, 4, 9 y 16. La fórmula es **n²**.
3. Base: con n = 1, la suma es 1 y 1² = 1. Paso: supongo que los k primeros suman k². Al añadir 2k + 1 queda k² + 2k + 1. Y (k + 1)² es (k + 1) · (k + 1) = k² + k + k + 1, lo mismo. Queda demostrado.
4. **Falsa.** Con n = 2 da 4 > 4, que no se cumple. Basta un contraejemplo. (Sí es verdad desde n = 5.)
5. 2 + 4 + 6 + 8 = **20**.
