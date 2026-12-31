---
id: l-mc-derivadas
grupo: matematicas
min: 20
titulo: Derivadas: a qué velocidad cambia
resumen: Qué mide una derivada, las reglas para calcularla y cómo usarla para encontrar lo más grande o lo más pequeño.
practica: mc-4, mc-5
objetivos:
- Explicar la derivada como una pendiente en un punto.
- Derivar un polinomio con las reglas.
- Encontrar máximos y mínimos.
clave:
- La derivada es la pendiente de la curva en un punto.
- La derivada de xⁿ es n · xⁿ⁻¹. La de un número solo es 0.
- En lo alto de una cima y en el fondo de un valle, la derivada es 0.
- Para bajar, camina en contra de la derivada.
---
## La idea: el velocímetro
Un bus recorre 120 km en 2 horas. Su velocidad **media** es 60 km/h. Pero en el velocímetro ves otra cosa: la velocidad **en este instante**.

La **derivada** es el velocímetro de una función: dice cuánto está cambiando justo ahora.

## De la media al instante
Un objeto que cae recorre, más o menos, f(t) = 5t² metros en t segundos. ¿A qué velocidad va en t = 1?

Miro un ratito, de tamaño **h**, y calculo cuánto avanza dividido entre cuánto dura:

| h | (f(1 + h) − f(1)) / h |
| --- | --- |
| 1 | 15 |
| 0,1 | 10,5 |
| 0,01 | 10,05 |
| 0,001 | 10,005 |

Se acerca a **10** metros por segundo. Es un [límite](#/leccion/l-mc-limites):

**f'(x) = lim (h→0) (f(x + h) − f(x)) / h**

**f'** se lee "f prima" y es la derivada de f. En el dibujo es la **pendiente** de la recta que toca la curva en ese punto, la **recta tangente**.

En un programa se usa un h pequeño, y sale mejor si miras a los dos lados: (f(x + h) − f(x − h)) / (2h). Con h = 0,00001 va bien. Si es muchísimo más pequeño, el redondeo del computador estropea la cuenta.

## Las reglas
No hace falta hacer el límite cada vez:

| Función | Derivada | Ejemplo |
| --- | --- | --- |
| un número solo | 0 | 7 → 0 |
| x | 1 | x → 1 |
| xⁿ | n · xⁿ⁻¹ | x³ → 3x² |
| número por función | número por derivada | 5x² → 10x |
| suma | suma de las derivadas | x² + x → 2x + 1 |

Un **polinomio** es una suma de potencias de x con números delante. Con estas reglas derivas cualquiera:

~~~
f(x)  = 4x³ - 6x² + 2x + 9
f'(x) = 12x² - 12x + 2
~~~

En un programa, un polinomio cabe en una lista: el número de la posición i va con xⁱ. 9 + 2x − 6x² + 4x³ es **[9, 2, -6, 4]**.

Dos reglas más, para cuando las veas en clase:

- **Producto:** (f · g)' = f' · g + f · g'.
- **Cadena:** si hay una función dentro de otra, deriva la de fuera y multiplica por la derivada de la de dentro. (3x + 1)² → 2(3x + 1) · 3.

## La recta tangente
Ya sabes hacer una [recta](#/leccion/l-mc-ecuaciones) con un punto y una pendiente. Para f(x) = x² en x = 3:

1. El punto: f(3) = 9.
2. La pendiente: f'(x) = 2x, así que f'(3) = 6.
3. b = 9 − 6 · 3 = −9. La tangente es **y = 6x − 9**.

## Cimas y valles
- Si f' es **positiva**, la función sube.
- Si es **negativa**, baja.
- Si es **0**, está plana: puede ser una cima, un valle o un descanso.

Para saber cuál es, mira a los lados. Si antes sube y después baja, es una **cima**. Si antes baja y después sube, es un **valle**. Por ejemplo, con x² la derivada es 2x: en −1 vale −2 (baja) y en 1 vale 2 (sube). El 0 es un valle.

Para encontrar el **máximo** o el **mínimo**:

1. Deriva.
2. Busca dónde la derivada vale 0.
3. Compara la función en esos puntos y en los extremos.

## Bajar a ciegas
¿Y si no sabes resolver f'(x) = 0? Imagina que bajas una montaña con niebla. Tocas el suelo, notas hacia dónde baja y das un paso. Repites.

~~~
x = x - paso * derivada
~~~

Si la derivada es positiva, la función sube hacia la derecha, así que vas a la izquierda. Por eso se **resta**. Al llegar al fondo la derivada es casi 0 y dejas de moverte.

Se llama **descenso del gradiente**. Así aprende una red neuronal: baja la montaña de sus errores. Con un paso demasiado grande, saltas el valle una y otra vez. Con uno diminuto, tardas muchísimo.

## Ejemplo resuelto a mano
**Tienes un cartón cuadrado de 12 cm. Cortas un cuadrado de lado x en cada esquina y doblas los bordes. ¿Qué x da la caja con más volumen?**

~~~
 x|          |x
 -+----------+-
  |          |       fondo: 12 - 2x de lado
  |          |       altura: x
 -+----------+-
 x|          |x
~~~

1. Volumen: V = x · (12 − 2x)². Quito el paréntesis: (12 − 2x) · (12 − 2x) = 144 − 24x − 24x + 4x² = 4x² − 48x + 144. Por x: **V = 4x³ − 48x² + 144x**.
2. Derivo: V' = 12x² − 96x + 144.
3. V' = 0. Divido entre 12: x² − 8x + 12 = 0. D = 64 − 48 = 16. Salen x = 2 y x = 6.
4. Con x = 6 no queda fondo: el volumen es 0.
5. Con x = 2: V = 2 · 8² = **128 cm³**.
6. Compruebo cerca: con x = 1,5 da 121,5, y con x = 2,5 da 122,5. Los dos son menores.

El mejor corte es **2 cm**. En el reto lo harás con un cartón de cualquier tamaño.

## Ejercicios
1. Deriva f(x) = 3x² + 7x − 4.
2. Deriva f(x) = x⁵.
3. ¿Cuál es la recta tangente a x² + 1 en x = 1?
4. ¿Dónde está el mínimo de x² − 6x + 10? ¿Cuánto vale?
5. Bajas por f(x) = x² desde x = 4, con paso 0,1. ¿Dónde estás después de un paso?

## Solución de los ejercicios
1. **6x + 7**.
2. **5x⁴**.
3. f(1) = 2, f'(1) = 2, b = 2 − 2 = 0: **y = 2x**.
4. f' = 2x − 6 = 0, así que x = **3**. Vale 9 − 18 + 10 = **1**.
5. f'(4) = 8. x = 4 − 0,1 · 8 = **3,2**.
