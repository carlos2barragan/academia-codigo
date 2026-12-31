---
id: l-co-procesos
grupo: computador
min: 18
titulo: Procesos, hilos y turnos de CPU
resumen: Qué es un proceso, qué comparten sus hilos, cómo reparte la CPU el sistema operativo y por qué dos hilos pueden perder una suma.
practica: co-5
objetivos:
- Distinguir un proceso de un hilo.
- Repartir la CPU por orden de llegada, por el más corto y por turnos.
- Encontrar una condición de carrera.
clave:
- Un proceso tiene su propia memoria. Sus hilos la comparten.
- Espera = fin menos llegada menos duración.
- Por turnos nadie acapara la CPU, pero cambiar de proceso cuesta algo.
- Leer, sumar y guardar son tres pasos: otro hilo puede colarse en medio.
---
## Proceso e hilo
Un **programa** es la receta. Un **proceso** es alguien cocinándola ahora mismo. Si abres dos veces la calculadora, hay un programa y dos procesos.

- **Proceso:** una casa. Tiene su cocina y su nevera, y no puede entrar en la del vecino.
- **Hilo:** una persona dentro de la casa. Comparte la nevera con los demás hilos del mismo proceso.

| | Entre procesos | Entre hilos del mismo proceso |
| --- | --- | --- |
| Heap | cada uno el suyo | compartido |
| Stack | cada uno el suyo | cada uno el suyo |
| Si uno falla | los demás siguen | puede caer el proceso entero |

## En qué estado está
- **Listo:** podría trabajar, pero espera su turno de CPU.
- **En marcha:** tiene la CPU.
- **Bloqueado:** espera otra cosa, como el disco o la red. Mientras tanto no gasta CPU.

Un núcleo de CPU atiende a uno cada vez. Cambia tan deprisa que parece que todo va a la vez. Quien decide a quién le toca es el **planificador** del sistema operativo.

Cambiar de uno a otro se llama **cambio de contexto**: se guardan los registros del que sale y se cargan los del que entra. Cuesta un poco de tiempo.

## Tres formas de repartir
Tres procesos llegan en estos momentos:

| Proceso | Llega | Necesita |
| --- | --- | --- |
| A | 0 | 5 |
| B | 1 | 3 |
| C | 2 | 1 |

La **espera** es el tiempo que pasa sin CPU: **fin − llegada − lo que necesita**.

**Por orden de llegada** (FCFS). El primero que llega termina antes de que empiece el siguiente:

~~~
tiempo  0  1  2  3  4  5  6  7  8
CPU     A  A  A  A  A  B  B  B  C
~~~

C solo necesitaba 1 y esperó 6. Es como ir a la caja con un pan detrás de un carro lleno.

**El más corto primero** (SJF). Al quedar libre la CPU, pasa el que menos necesita: A, después C y después B. La espera media baja, pero hay que saber cuánto va a tardar cada uno. Y si no dejan de llegar cortos, uno largo puede no pasar nunca: se llama **inanición**.

**Por turnos** (Round Robin). Cada uno tiene la CPU un rato fijo, el **quantum**. Si no terminó, vuelve al final de la cola.

## Ejemplo resuelto a mano
**Los mismos procesos, por turnos, con un quantum de 2.** Si alguien llega mientras otro usa la CPU, entra en la cola **antes** que el que sale.

| Momento | CPU | Le falta | Cola después |
| --- | --- | --- | --- |
| 0 a 2 | A | 3 | B, C, A |
| 2 a 4 | B | 1 | C, A, B |
| 4 a 5 | C | 0: termina | A, B |
| 5 a 7 | A | 1 | B, A |
| 7 a 8 | B | 0: termina | A |
| 8 a 9 | A | 0: termina | vacía |

Las esperas:

- A: 9 − 0 − 5 = **4**
- B: 8 − 1 − 3 = **4**
- C: 5 − 2 − 1 = **2**

La media es 10 / 3 ≈ **3,33** (≈ se lee "más o menos"). Por orden de llegada las esperas eran 0, 4 y 6: la media es la misma, pero aquí C esperó 2 en vez de 6. Por eso en un equipo con pantalla se usan turnos: todo responde.

Con un quantum enorme, los turnos se convierten en orden de llegada. Con uno diminuto, se va el tiempo en cambios de contexto.

## Dos hilos y una suma perdida
Como los hilos comparten el heap, pueden pisarse. Sumar 1 a una variable son tres instrucciones, como viste en [la CPU](#/leccion/l-co-cpu): leer, sumar y guardar.

| Hilo 1 | Hilo 2 | total |
| --- | --- | --- |
| lee 5 | | 5 |
| | lee 5 | 5 |
| suma y guarda 6 | | 6 |
| | suma y guarda 6 | 6 |

Sumaron dos veces y el total subió solo 1. Es una **condición de carrera**: el resultado depende de quién llegue antes.

Se arregla con un **cerrojo** (lock): quien lo tiene pasa, y los demás esperan. Es la llave del baño.

~~~
with cerrojo:
    total = total + 1      # aquí solo entra un hilo cada vez
~~~

En [Concurrencia en Java](#/leccion/l-java-concurrencia) lo haces con código. Pero dos cerrojos traen otro problema: el [interbloqueo](#/leccion/l-co-interbloqueos).

## Ejercicios
1. Un proceso llega en 3, necesita 4 y termina en 12. ¿Cuánto esperó?
2. ¿Cuál es la espera media de A, B y C con "el más corto primero"?
3. P llega en 0 y necesita 3. Q llega en 0, justo después, y necesita 3. Con quantum 1, ¿cuándo termina cada uno?
4. Dos hilos del mismo proceso: ¿comparten las variables locales de una función?
5. Dos hilos suman 1 a un total que empieza en 0, 100 veces cada uno y sin cerrojo. ¿El resultado siempre es 200?

## Solución de los ejercicios
1. 12 − 3 − 4 = **5**.
2. A de 0 a 5, C de 5 a 6 y B de 6 a 9. Esperas 0, 3 y 5: 8 / 3 ≈ **2,67**.
3. P, Q, P, Q, P, Q: **P en 5 y Q en 6**.
4. **No**: cada hilo tiene su stack. Comparten los objetos del heap.
5. **No**: puede dar menos, porque se pierden sumas.
