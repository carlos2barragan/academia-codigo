---
id: l-md-logica
grupo: discretas
min: 16
titulo: Lógica proposicional: promesas, tablas y De Morgan
resumen: Implicación, equivalencia, contrarrecíproco y las leyes de De Morgan, con ejemplos de cada día y en Python.
practica: md-1, md-2
objetivos:
- Escribir una frase con símbolos lógicos y leerla en voz alta.
- Hacer la tabla de verdad de una implicación.
- Comprobar si dos frases dicen lo mismo.
clave:
- Una proposición es una frase que es verdadera o falsa, sin término medio.
- La implicación p → q solo es falsa cuando p se cumple y q no.
- p → q dice lo mismo que ¬q → ¬p, pero no lo mismo que q → p.
- Al negar un "y" sale un "o", y al negar un "o" sale un "y".
---
## Qué es una proposición
Una **proposición** es una frase que solo puede ser **verdadera (V)** o **falsa (F)**.

- "Bogotá es la capital de Colombia" es una proposición. Es verdadera.
- "7 es par" también lo es. Es falsa.
- "¿Qué hora es?" no lo es: no se puede decir si es verdad.

Para no escribir la frase entera, se le pone una letra: **p**, **q**, **r**.

## Los símbolos
| Símbolo | Se lee | En Python | Es verdadero cuando |
| --- | --- | --- | --- |
| ¬p | no p | `not p` | p es falsa |
| p ∧ q | p y q | `p and q` | las dos son verdaderas |
| p ∨ q | p o q | `p or q` | al menos una es verdadera |
| p → q | si p, entonces q | `(not p) or q` | no pasa que p sea V y q sea F |
| p ↔ q | p si y solo si q | `p == q` | las dos valen lo mismo |

Los tres primeros ya los viste en [Condiciones y lógica booleana](#/leccion/l-condiciones). Los nuevos son **→** y **↔**.

El "o" de las matemáticas incluye el caso de los dos a la vez. "Llevo efectivo o tarjeta" también es verdad si llevas ambos.

## La implicación es una promesa
Te prometo: **"Si apruebas, te invito a comer"**. Aquí p es "apruebas" y q es "te invito".

| p (apruebas) | q (te invito) | p → q | ¿Cumplí mi promesa? |
| --- | --- | --- | --- |
| V | V | V | Sí |
| V | F | **F** | No: aprobaste y no te invité |
| F | V | V | Sí: te invité de todos modos |
| F | F | V | Sí: no te debía nada |

Solo rompo la promesa en **una** fila. Si no apruebas, haga lo que haga, no he mentido.

## Las frases que se confunden
Partimos de "si llueve, la calle se moja" (p → q):

| Nombre | Fórmula | Frase | ¿Dice lo mismo? |
| --- | --- | --- | --- |
| Contrarrecíproca | ¬q → ¬p | Si la calle no está mojada, no llovió | **Sí** |
| Recíproca | q → p | Si la calle está mojada, llovió | No: pudo ser un camión cisterna |
| Inversa | ¬p → ¬q | Si no llueve, la calle no se moja | No, por lo mismo |

Confundir una frase con su recíproca es el error más común en los parciales y en los `if`.

## Equivalencia y leyes de De Morgan
Dos fórmulas son **equivalentes** cuando dan lo mismo en **todas** las filas de la tabla. Se escribe **≡**.

Las leyes de **De Morgan** dicen cómo negar:

- ¬(p ∧ q) ≡ ¬p ∨ ¬q
- ¬(p ∨ q) ≡ ¬p ∧ ¬q

"No es verdad que tenga hambre **y** sueño" significa "no tengo hambre **o** no tengo sueño".

En código sirve para aclarar condiciones:

~~~
if not (edad >= 18 and tiene_boleto):
    print("No entra")

# Dice exactamente lo mismo
if edad < 18 or not tiene_boleto:
    print("No entra")
~~~

Si una fórmula es verdadera en todas las filas, se llama **tautología** (p ∨ ¬p). Si es falsa en todas, **contradicción** (p ∧ ¬p).

## Ejemplo resuelto a mano
**¿Es p → q equivalente a ¬p ∨ q?**

Con 2 letras hay 2 × 2 = 4 filas. Con 3 letras habría 8: cada letra nueva duplica las filas.

| p | q | ¬p | ¬p ∨ q | p → q |
| --- | --- | --- | --- | --- |
| V | V | F | V | V |
| V | F | F | F | F |
| F | V | V | V | V |
| F | F | V | V | V |

Las dos últimas columnas son iguales en las 4 filas. **Sí son equivalentes.** Por eso en Python se escribe `(not p) or q`.

## Ejercicios
1. "Si estudio, entonces paso". Estudié y no pasé. ¿La frase es verdadera o falsa?
2. Escribe la contrarrecíproca de "si es múltiplo de 4, entonces es par".
3. Niega "el usuario es admin o es el dueño" sin usar "no es verdad que".
4. ¿Cuántas filas tiene la tabla de una fórmula con 5 letras?
5. ¿Es (p → q) ∧ (q → p) equivalente a p ↔ q?

## Solución de los ejercicios
1. **Falsa.** Es la única fila que rompe la promesa: p es V y q es F.
2. "Si no es par, entonces no es múltiplo de 4".
3. "El usuario no es admin **y** no es el dueño".
4. 2 × 2 × 2 × 2 × 2 = **32**.
5. **Sí.** Las dos son V cuando p y q valen lo mismo, y F cuando son distintas.
