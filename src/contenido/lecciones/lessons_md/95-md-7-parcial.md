---
id: l-md-parcial
grupo: discretas
min: 45
titulo: Mini parcial de matemáticas discretas
resumen: Cinco preguntas de papel, como en la universidad, con la solución explicada, y un reto final que mezcla los temas.
practica: md-9
objetivos:
- Resolver sin mirar las lecciones.
- Escribir cada paso, no solo el resultado.
- Saber qué tema te conviene repasar.
clave:
- Escribe los pasos: en un parcial, el procedimiento también da puntos.
- Para decir que algo es falso basta un contraejemplo.
- Antes de contar, pregunta si el orden importa.
- Comprueba el resultado por otro camino cuando te sobre tiempo.
---
## Cómo hacerlo
- Papel, lápiz y **40 minutos**. Sin lecciones ni Python.
- Son 5 preguntas de **1 punto**. En muchas universidades de Colombia la nota va de 0 a 5 y se aprueba con 3; confirma la regla de la tuya.
- Escribe todos los pasos. Después abre las soluciones y ponte la nota.
- Al final, haz el reto de código. No es parte de la nota.

## Pregunta 1: lógica
Haz la tabla de verdad de (p ∧ q) → p. ¿Es una tautología?

Después escribe la **negación** de esta frase, sin usar "no es verdad que": "El pago fue aprobado y el correo se envió".

## Pregunta 2: conjuntos
En un grupo de 50 estudiantes, 28 ven Cálculo, 24 ven Programación y 6 no ven ninguna de las dos.

a) ¿Cuántos ven las dos? b) ¿Cuántos ven solo Cálculo?

## Pregunta 3: relaciones
En A = {1, 2, 3, 4}, a está relacionado con b cuando **a + b es par**.

Escribe todas las parejas. ¿Es una relación de equivalencia? Justifica las tres propiedades. Si lo es, ¿qué grupos forma?

## Pregunta 4: combinatoria y grafos
a) De 7 personas se elige un presidente, un secretario y un tesorero. ¿De cuántas formas?

b) De las mismas 7 se eligen 3 para limpiar. ¿De cuántas formas?

c) Las 7 se saludan todas entre sí, una vez. ¿Cuántos saludos hay?

## Pregunta 5: inducción
Demuestra por inducción que 2 + 4 + 6 + … + 2n = n(n + 1), para todo n desde 1.

## Solución 1: lógica
| p | q | p ∧ q | (p ∧ q) → p |
| --- | --- | --- | --- |
| V | V | V | V |
| V | F | F | V |
| F | V | F | V |
| F | F | F | V |

Es V en las 4 filas: **sí es una tautología**. (0,6 puntos)

Por De Morgan, la negación es: "El pago **no** fue aprobado **o** el correo **no** se envió". (0,4 puntos)

Si fallaste, repasa [Lógica proposicional](#/leccion/l-md-logica).

## Solución 2: conjuntos
Ven al menos una: 50 − 6 = 44.

a) 44 = 28 + 24 − x, así que x = 52 − 44 = **8**. (0,6 puntos)

b) 28 − 8 = **20**. (0,4 puntos)

Comprueba: solo Cálculo 20, las dos 8, solo Programación 16, ninguna 6. Suman 50.

Si fallaste, repasa [Conjuntos](#/leccion/l-md-conjuntos).

## Solución 3: relaciones
La suma es par cuando los dos son pares o los dos son impares:

(1,1), (1,3), (3,1), (3,3), (2,2), (2,4), (4,2), (4,4). (0,3 puntos)

- **Reflexiva:** a + a = 2a siempre es par.
- **Simétrica:** a + b es lo mismo que b + a.
- **Transitiva:** si a va con b, son los dos pares o los dos impares. Si b va con c, también. Entonces a y c son del mismo tipo.

Cada propiedad bien explicada vale 0,15 puntos.

**Sí es de equivalencia** (0,05 puntos). Forma dos grupos: **{1, 3}** y **{2, 4}** (0,2 puntos).

Si fallaste, repasa [Relaciones y funciones](#/leccion/l-md-relaciones).

## Solución 4: combinatoria y grafos
a) Los cargos son distintos, el orden importa: 7 · 6 · 5 = **210**. (0,4 puntos)

b) Limpiar es lo mismo para los tres: C(7, 3) = 210 / 6 = **35**. (0,3 puntos)

c) Cada saludo es una pareja sin orden: C(7, 2) = **21**. Con grafos: 7 vértices de grado 6 suman 42, y 42 / 2 = 21. (0,3 puntos)

Si fallaste, repasa [Combinatoria](#/leccion/l-md-combinatoria) o [Grafos](#/leccion/l-md-grafos).

## Solución 5: inducción
**Base (0,2 puntos).** Con n = 1, la suma es 2 y la fórmula da 1 · 2 = 2.

**Hipótesis (0,2 puntos).** Supongo 2 + 4 + … + 2k = k(k + 1).

**Paso (0,6 puntos).** Añado el siguiente par, que es 2(k + 1):

k(k + 1) + 2(k + 1) = (k + 1)(k + 2), sacando (k + 1) como factor común

Es la fórmula con k + 1 en el lugar de n. Queda demostrado.

Si fallaste, repasa [Inducción](#/leccion/l-md-induccion).

## Tu nota
| Nota | Qué hacer |
| --- | --- |
| 4 a 5 | Vas muy bien. Haz el reto final. |
| 3 a 3,9 | Aprobado. Repasa la pregunta que más te costó. |
| Menos de 3 | Vuelve a las lecciones de las preguntas falladas y repite en una semana. |

El reto final forma grupos de trabajo con gente que no se lleva mal: mezcla conjuntos, relaciones y combinatoria.
