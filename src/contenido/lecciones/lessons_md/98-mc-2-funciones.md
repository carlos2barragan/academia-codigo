---
id: l-mc-funciones
grupo: matematicas
min: 17
titulo: Precálculo 2: potencias, logaritmos y ángulos
resumen: Cómo crece algo que se multiplica en cada paso, cómo deshacer una potencia y cómo pasar de un ángulo a una posición.
practica: mc-2
objetivos:
- Distinguir lo que crece sumando de lo que crece multiplicando.
- Usar un logaritmo para saber cuántos pasos hacen falta.
- Calcular una posición en un círculo con el coseno y el seno.
clave:
- Subir un 10 % es multiplicar por 1,1.
- El logaritmo contesta "¿a qué número hay que elevar?".
- El logaritmo de un producto es la suma de los logaritmos.
- En Python, sin y cos esperan radianes, no grados.
---
## Potencias
**2⁵** es 2 · 2 · 2 · 2 · 2 = 32. El 2 es la **base** y el 5 es el **exponente**. En Python se escribe `2 ** 5`.

| Regla | Ejemplo |
| --- | --- |
| misma base: suma los exponentes | 2³ · 2² = 2⁵ = 32 |
| dividir: réstalos | 2⁵ / 2² = 2³ = 8 |
| exponente 0: vale 1 | 7⁰ = 1 |
| exponente negativo: uno dividido entre la potencia | 2⁻³ = 1/8 |

## Sumar o multiplicar en cada paso
Guardas 100 y cada mes **añades 10**: 110, 120, 130… Es una recta. Se llama crecimiento **lineal**.

Guardas 100 y cada mes **crece un 10 %**: 110, 121, 133,1… Cada vez sube más, porque el 10 % se calcula sobre lo nuevo. Es crecimiento **exponencial**.

Subir un 10 % es quedarte con lo que tenías (1) y sumar 0,10: **multiplicar por 1,10**.

~~~
final = inicial * (1 + tasa) ** periodos

100 * 1.10 ** 3 = 133.1
~~~

La tasa va en decimal: 10 % es 0,10. Así crecen un ahorro, una deuda y un rumor.

## El logaritmo: la pregunta al revés
2 elevado a **qué** da 32. La respuesta es 5, y se escribe **log₂ 32 = 5**. Se lee "logaritmo en base 2 de 32".

Ya lo usaste en [Big O](#/leccion/l-ea-bigo): cuántas veces puedes partir n por la mitad.

El logaritmo convierte los productos en sumas: log₂(8 · 4) = log₂ 8 + log₂ 4 = 3 + 2 = 5.

Para cualquier base, divide dos logaritmos:

~~~
import math
math.log(32) / math.log(2)      # 5.0
~~~

**¿Cuántos meses hacen falta para doblar el dinero al 10 %?** Busco n con 1,10ⁿ = 2:

~~~
math.log(2) / math.log(1.10)    # 7.27...
~~~

Con 7 meses no llegas (1,9487) y con 8 sí (2,1436). Hacen falta **8**. Redondear hacia arriba es **math.ceil**.

Cuidado cuando caes **justo**. De 500 a 720 al 20 % son 2 meses, pero la división de logaritmos da 2.0000000000000004 y math.ceil contesta 3. El computador redondea cada decimal. Usa el logaritmo como estimación y comprueba el valor al final de ese periodo y del anterior. Busca el primer periodo que alcance la meta.

Si empiezas con 100 y duplicas cada mes, al primer mes tienes 200. Para llegar a 200,00001 necesitas 2 meses. Restar una cantidad fija al número de meses puede hacer que contestes 1.

En el reto, la tolerancia de 0,000001 se aplica a la **cantidad que falta**. Puedes empezar en el periodo 0 y avanzar mientras la cantidad sea menor que la meta menos esa tolerancia. Si el problema exige exactitud, trabaja con enteros o fracciones exactas.

## Ángulos y círculos
Una vuelta entera son **360 grados**. También se mide en **radianes**: una vuelta son 2π radianes. **π** (pi) vale 3,14159…

El radián es el ángulo en el que el arco mide lo mismo que el radio.

| Grados | Radianes |
| --- | --- |
| 90 | π/2 |
| 180 | π |
| 360 | 2π |

Para pasar de grados a radianes: grados · π / 180. En Python, **math.radians(grados)**.

## Seno y coseno: de un ángulo a una posición
Estás en el centro de un reloj y la aguja mide 1. El ángulo empieza a la derecha y crece en sentido contrario a las agujas. La punta está en:

- **cos(ángulo)**: cuánto se va a la derecha. Es la x.
- **sen(ángulo)**: cuánto sube. Es la y.

| Grados | cos | sen | Dónde está |
| --- | --- | --- | --- |
| 0 | 1 | 0 | derecha |
| 90 | 0 | 1 | arriba |
| 180 | −1 | 0 | izquierda |
| 270 | 0 | −1 | abajo |

Si la aguja mide r, multiplica: **x = r · cos, y = r · sen**. Así se coloca un personaje que da vueltas o los números de un reloj.

El seno en Python se llama **math.sin**.

En una pantalla la y suele crecer hacia **abajo**, así que verás el giro al revés.

## El teorema de Pitágoras
En un triángulo con una esquina de 90 grados, los lados cortos a y b y el largo c cumplen **a² + b² = c²**. Con 3 y 4: 9 + 16 = 25, así que c = 5. Lo usarás para medir [vectores](#/leccion/l-mc-vectores).

## Ejemplo resuelto a mano
**Una app tiene 500 usuarios y crece un 20 % cada mes. ¿Cuántos tendrá en 2 meses? ¿En qué mes llega a 1.000?**

1. Crecer un 20 % es multiplicar por 1,2.
2. En 2 meses: 500 · 1,2² = 500 · 1,44 = **720**.
3. Para llegar a 1.000 hay que multiplicar por 1.000 / 500 = 2. Busco 1,2ⁿ = 2.
4. 1,2³ = 1,728 y 1,2⁴ = 2,0736.
5. Con 3 meses no llega y con 4 sí: **el mes 4**, con unos 1.037 usuarios.

## Ejercicios
1. ¿Cuánto es 3² · 3²?
2. ¿Cuánto es log₂ 1.024?
3. Una deuda de 200 crece un 5 % al mes. ¿Cuánto debes en 2 meses?
4. ¿Cuántos radianes son 45 grados?
5. Un satélite gira a distancia 10. ¿Dónde está a los 90 grados?

## Solución de los ejercicios
1. 3⁴ = **81**.
2. **10**, porque 2¹⁰ = 1.024.
3. 200 · 1,05² = 200 · 1,1025 = **220,50**.
4. 45 · π / 180 = **π/4**, unos 0,785.
5. (10 · 0, 10 · 1) = **(0, 10)**.
