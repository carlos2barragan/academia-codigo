---
id: l-mc-vectores
grupo: matematicas
min: 15
titulo: Vectores: flechas con números
resumen: Sumar flechas, medir su largo, saber si dos apuntan al mismo lado y mover algo hacia un objetivo.
practica: mc-6
objetivos:
- Sumar, restar y estirar vectores.
- Calcular el largo de un vector y el ángulo entre dos.
- Mover un punto hacia otro a velocidad constante.
clave:
- Destino menos origen da la flecha que va de uno a otro.
- El largo sale de Pitágoras: raíz de la suma de los cuadrados.
- Si ambos vectores tienen longitud positiva, un producto punto de 0 indica que son perpendiculares.
- Dividir un vector entre su largo lo deja con largo 1 y la misma dirección.
---
## La idea: "tres a la derecha y cuatro arriba"
Un **vector** es una lista de números que dice cuánto te mueves en cada dirección. **(3, 4)** es 3 a la derecha y 4 hacia arriba. Se dibuja como una flecha.

Puede tener más de dos números. (x, y, z) sirve para un juego en 3D. Un texto puede ser un vector de cientos de números, y así se [buscan textos parecidos con IA](#/reto/ia-1).

## Sumar, restar y estirar
Se hace número a número:

| Operación | Ejemplo | Qué significa |
| --- | --- | --- |
| sumar | (3, 4) + (1, −2) = (4, 2) | un paso y después otro |
| restar | (5, 6) − (2, 2) = (3, 4) | la flecha que va de (2, 2) a (5, 6) |
| por un número | 2 · (3, 4) = (6, 8) | el doble de larga; con un número negativo apuntaría al revés |

Lo más usado: **destino − origen** es la flecha para ir de uno a otro.

## El largo
(3, 4) forma un triángulo con una esquina de 90 grados. Por Pitágoras, su largo es √(3² + 4²) = √25 = **5**.

Se llama **norma** y se escribe ‖v‖. Con más números es igual: suma todos los cuadrados y saca la raíz.

La **distancia** entre dos puntos es el largo de su resta.

## La dirección, sin el largo
Divide el vector entre su largo:

~~~
(3, 4) / 5 = (0.6, 0.8)      su largo es 1
~~~

Es un vector **unitario**: solo dice hacia dónde. El vector (0, 0) no apunta a ningún sitio y su largo es 0: no lo dividas.

## El producto punto
Multiplica los que están en la misma posición y suma:

(3, 4) · (2, 1) = 3 · 2 + 4 · 1 = **10**

Entre dos vectores, el punto **·** significa esta cuenta. El resultado es **un número**, no un vector. Su signo dice mucho:

| Producto punto | Las flechas |
| --- | --- |
| positivo | van más o menos hacia el mismo lado |
| 0 | forman 90 grados si ninguno es el vector cero |
| negativo | van hacia lados contrarios |

## El ángulo entre dos vectores
El vector (0, 0) tiene producto punto 0 con (3, 4), pero carece de dirección. Su longitud es 0 y no puedes dividir por ella. En ese caso el ángulo no está definido.

**cos(ángulo) = (u · v) / (‖u‖ · ‖v‖)**

Para sacar el ángulo hay que deshacer el [coseno](#/leccion/l-mc-funciones). En Python es **math.acos**, que da radianes; **math.degrees** los pasa a grados.

Cuidado con el redondeo. A veces la división da 1,0000000000000002 y acos falla, porque un coseno nunca pasa de 1. Recorta antes:

~~~
c = max(-1, min(1, c))
~~~

## Ejemplo resuelto a mano
**Un enemigo está en (1, 1) y el jugador en (7, 9). El enemigo avanza 5 por turno. ¿Dónde queda?**

1. La flecha: (7, 9) − (1, 1) = **(6, 8)**.
2. Su largo: √(36 + 64) = √100 = **10**.
3. La dirección: (6, 8) / 10 = **(0,6, 0,8)**.
4. Avanza 5: 5 · (0,6, 0,8) = (3, 4).
5. Queda en (1, 1) + (3, 4) = **(4, 5)**.

En el turno siguiente llega justo al jugador. Si el paso fuera más largo que la distancia, hay que parar en el destino; si no, se pasa de largo.

## Ejercicios
1. ¿Cuánto mide (5, 12)?
2. ¿Qué distancia hay entre (1, 2) y (4, 6)?
3. ¿(2, 3) y (−3, 2) son perpendiculares?
4. ¿Qué ángulo forman (1, 0) y (1, 1)?
5. Haz unitario el vector (0, −8).

## Solución de los ejercicios
1. √(25 + 144) = √169 = **13**.
2. La resta es (3, 4): **5**.
3. −6 + 6 = 0: **sí**.
4. El producto es 1 y los largos, 1 y √2. El coseno es 1/√2 ≈ 0,707 (≈ se lee "más o menos"): **45 grados**.
5. Su largo es 8: **(0, −1)**.
