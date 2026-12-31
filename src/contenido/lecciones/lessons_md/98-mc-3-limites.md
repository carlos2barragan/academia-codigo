---
id: l-mc-limites
grupo: matematicas
min: 15
titulo: Límites: acercarse sin llegar
resumen: Qué valor persigue una función al acercarse a un punto, cuándo no hay límite y cómo encontrar un cero partiendo por la mitad.
practica: mc-3
objetivos:
- Calcular un límite con una tabla y simplificando.
- Decir cuándo un límite no existe.
- Encontrar un cero de una función con la bisección.
clave:
- El límite mira a los lados del punto, no el punto.
- Si por la izquierda y por la derecha salen valores distintos, no hay límite.
- 0/0 no es una respuesta: es un aviso de que hay que simplificar.
- Si una función continua cambia de signo, pasa por 0 en medio.
---
## La idea: la puerta que no se abre
Caminas hacia una puerta. Te acercas a 1 metro, a 1 centímetro, a 1 milímetro. Aunque nunca la toques, sabes perfectamente **a dónde ibas**.

El **límite** es eso: el valor al que se acerca una función cuando x se acerca a un punto. No importa qué pasa justo en el punto.

## Una tabla lo enseña
Mira f(x) = (x² − 1) / (x − 1). En x = 1 sale 0/0, y no se puede dividir entre 0. ¿Pero qué pasa cerca?

| x | f(x) |
| --- | --- |
| 0,9 | 1,9 |
| 0,99 | 1,99 |
| 1,01 | 2,01 |
| 1,1 | 2,1 |

Por los dos lados se acerca a **2**. Se escribe:

**lim (x→1) f(x) = 2**

Se lee "el límite de f de x cuando x tiende a 1 es 2". La flecha **→** significa "se acerca a".

## Calcularlo sin tabla
1. Prueba a poner el valor. Si sale un número normal y la función no da saltos ahí, ese es el límite. Por ejemplo, el de x² + 1 en 3 es **10**.
2. Si sale **0/0**, simplifica. x² − 1 es (x − 1)(x + 1). Arriba y abajo hay un (x − 1):

~~~
(x - 1)(x + 1)
--------------  =  x + 1       si x no es 1
    x - 1
~~~

Ahora sí: en 1, x + 1 vale **2**.

El truco se llama **diferencia de cuadrados**: a² − b² = (a − b)(a + b).

## Cuándo no hay límite
**Los lados no coinciden.** Un parqueadero cobra 3.000 hasta la primera hora y 5.000 si te pasas. Por la izquierda de 1 hora vale 3.000 y por la derecha, 5.000. En ese punto no hay límite: hay un **salto**.

**Se dispara.** Con 1/x², si x se acerca a 0, el resultado es 100, 10.000, 1.000.000… No se acerca a ningún número. Se dice que tiende a **infinito** (∞). El infinito no es un número: quiere decir "crece sin parar".

## Función continua
Una función es **continua** en un punto si puedes dibujarla ahí **sin levantar el lápiz**. Tienen que cumplirse tres cosas:

1. La función tiene valor en el punto.
2. Hay límite.
3. Son iguales.

(x² − 1) / (x − 1) tiene límite en 1, pero no tiene valor: le falta un punto. No es continua ahí.

## Límites cuando n crece sin parar
¿A qué se acerca (3n² + 5n) / n² cuando n → ∞? Divide cada término: 3 + 5/n. Con n = 1.000, 5/n es 0,005. Se acerca a **3**.

Es la razón de [Big O](#/leccion/l-ea-bigo): cuando n es enorme, 5n casi no cuenta al lado de 3n².

## Encontrar un cero partiendo por la mitad
Si a las 6 hacía −2 grados y a las 9 hacía 4, en algún momento hizo 0. La temperatura no salta. Eso lo dice el **teorema de Bolzano**: una función continua que cambia de signo pasa por 0 en medio.

La **bisección** lo encuentra. Es prima de la búsqueda binaria:

1. Ten dos puntos con signos distintos.
2. Mira el del medio. Si ahí la función vale 0, ya lo encontraste: para.
3. Quédate con la mitad en la que cambia el signo.
4. Repite hasta que el trozo sea muy pequeño.

Dos números tienen signos distintos si su producto es negativo.

## Ejemplo resuelto a mano
**Busca un cero de f(x) = x² − 2 entre 1 y 2.** Es buscar √2.

| Izquierda | Derecha | Medio | f(medio) | Me quedo con |
| --- | --- | --- | --- | --- |
| 1 | 2 | 1,5 | 0,25 | la izquierda: 1 a 1,5 |
| 1 | 1,5 | 1,25 | −0,4375 | la derecha: 1,25 a 1,5 |
| 1,25 | 1,5 | 1,375 | −0,1094 | la derecha: 1,375 a 1,5 |

f(1) = −1 es negativo y f(2) = 2 es positivo. Si f(medio) es positivo, el cambio de signo está a la izquierda.

Cada vuelta parte el trozo por la mitad. Tras 3 vueltas sé que √2 está entre 1,375 y 1,5. El valor real es 1,41421…

## Ejercicios
1. ¿Límite de 5x − 2 cuando x → 3?
2. ¿Límite de (x² − 9) / (x − 3) cuando x → 3?
3. f(x) vale x + 1 si x es menor que 2, y 10 si no. ¿Tiene límite en 2?
4. ¿A qué se acerca (4n + 7) / (2n) cuando n → ∞?
5. En la bisección, si el trozo mide 1, ¿cuánto mide después de 5 vueltas?

## Solución de los ejercicios
1. 5 · 3 − 2 = **13**.
2. (x − 3)(x + 3) / (x − 3) = x + 3. Límite **6**.
3. **No**: por la izquierda es 3 y por la derecha, 10.
4. 2 + 7/(2n): **2**.
5. 1 / 2⁵ = 1/32 = **0,03125**.
