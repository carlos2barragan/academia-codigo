---
id: l-rd-estimar
grupo: requisitos
min: 16
titulo: Estimar: cuánto va a tardar, sin adivinar
resumen: Por qué se da un rango y no un día, cómo se calcula con tres números y cómo usar lo que ya tardaste.
practica: rd-6
objetivos:
- Estimar una tarea con tres valores y calcular su valor esperado.
- Dar un rango para un proyecto entero.
- Calcular cuántos sprints faltan con la velocidad del equipo.
clave:
- Una estimación no es una promesa. Da un rango y di de qué depende.
- Valor esperado es (optimista + 4 · probable + pesimista) entre 6.
- Las desviaciones no se suman. Se suman sus cuadrados y se saca la raíz.
- Lo que tardaste antes predice mejor que tus ganas.
---
## "¿Para cuándo está?"
Alguien te lo pregunta en el pasillo. Dices "el viernes". Era una idea, pero la otra persona oyó una **promesa**.

Hay tres cosas distintas:

| Palabra | Qué es |
| --- | --- |
| Estimación | lo que crees que tardará, con su duda |
| Objetivo | la fecha que alguien desea |
| Compromiso | lo que prometes entregar |

En [Estimación de tareas](#/leccion/l-ruta-097) viste cómo acordar qué entra y qué no. Aquí ponemos los números.

## Primero, parte la tarea
"Hacer los pagos" no se puede estimar. Pártela hasta que cada trozo sea de **uno o dos días**. Al partir aparecen las tareas escondidas: probar, revisar, publicar, corregir.

Si un trozo sigue siendo un misterio, no inventes. Reserva un tiempo fijo para **investigar** y estima después.

## Tres números en vez de uno
Pregunta por cada tarea:

- **Optimista (o):** si todo sale perfecto.
- **Probable (m):** lo normal.
- **Pesimista (p):** si se complica, sin llegar a una catástrofe.

Con ellos se calcula el **valor esperado**. La técnica se llama **PERT**:

~~~
esperado = (o + 4 · m + p) / 6
~~~

El probable cuenta 4 veces, y los extremos, una. En total son 6 partes, por eso se divide entre 6.

Conectar el banco: o = 2 días, m = 4, p = 12.

~~~
esperado = (2 + 4 · 4 + 12) / 6 = 30 / 6 = 5 días
~~~

Sale 5 y no 4. El pesimista está muy lejos y **tira** del resultado. Es realista: las cosas se retrasan mucho más de lo que se adelantan.

## ¿Cuánta duda hay?
La **desviación** mide cuánto puede moverse el resultado. Se escribe con la letra griega **σ** (sigma):

~~~
σ = (p − o) / 6 = (12 − 2) / 6 = 1,67 días
~~~

Una tarea con 4, 5 y 6 también da 5 de esperado, pero su σ es 0,33. El mismo número, mucha menos duda.

## El proyecto entero
Si las tareas van **una detrás de otra**, los esperados **se suman**. Las desviaciones **no**. ¿Por qué? Porque es raro que todo salga mal a la vez: unas tareas se retrasan y otras se adelantan, y se compensan en parte.

Se hace así:

1. Eleva cada σ al cuadrado. Se escribe σ². Ese número se llama **varianza**.
2. Suma las varianzas.
3. Saca la raíz cuadrada, que se escribe √.

~~~
tarea       o   m   p    esperado    σ       σ²
diseño      1   2   3       2       0,33    0,11
banco       2   4  12       5       1,67    2,78
pruebas     1   3   5       3       0,67    0,44
                          ────             ─────
                           10               3,33

σ total = √3,33 = 1,83
~~~

Si las sumas sin más, sale 0,33 + 1,67 + 0,67 = 2,67. Es más de la cuenta.

Un rango muy usado es **el esperado, dos σ hacia abajo y dos hacia arriba**:

~~~
10 − 2 · 1,83 = 6,3        10 + 2 · 1,83 = 13,7
~~~

Respuesta: "**entre 6 y 14 días**, y lo que más duda tiene es el banco". Eso ayuda más que "10 días".

Si hay tareas **a la vez**, no las sumes todas: usa solo las que marcan la fecha final. Son la **ruta crítica**, y la verás en la [lección siguiente](#/leccion/l-rd-ciclo).

No es magia. Supone que las tareas no se contagian los retrasos. Si todas dependen de la misma persona y se enferma, fallan juntas y el rango se queda corto.

## Puntos: medir por comparación
Decir "8 horas" es difícil. Decir "esto es el doble que aquello" es más fácil. Los **puntos** miden **tamaño**, no horas:

- El equipo elige una tarea pequeña y dice: esto vale 2.
- Las demás se comparan con ella.
- Se suelen usar 1, 2, 3, 5, 8 y 13. Los saltos crecen porque, cuanto más grande es algo, peor lo estimamos.

En el **planning poker**, cada uno enseña su carta a la vez. Si uno dice 3 y otro 13, no se saca la media: **se habla**. Uno de los dos sabe algo que el otro no.

## Velocidad: lo que de verdad hacen
La **velocidad** son los puntos **terminados** en un sprint, un ciclo de trabajo de duración fija. Lo que quedó a medias cuenta **cero**.

~~~
sprint 1: 14    sprint 2: 22    sprint 3: 18    sprint 4: 20

últimos tres:  (22 + 18 + 20) / 3 = 20 puntos por sprint
quedan 90:     90 / 20 = 4,5   →   5 sprints
~~~

Se redondea **hacia arriba**: medio sprint también hay que trabajarlo. Se miran solo los últimos porque el equipo cambia y aprende.

Dos avisos. La velocidad **no compara equipos**: los puntos de unos no son los de otros. Y si premias que suba, subirán los puntos, no el trabajo.

## Ejemplo resuelto a mano
**Vas a pintar una casa. Preparar: 1, 2 y 3 días. Pintar: 3, 4 y 11 días. ¿Qué fecha das?**

1. **Preparar:** (1 + 8 + 3) / 6 = 12 / 6 = **2**. σ = 2 / 6 = 0,33.
2. **Pintar:** (3 + 16 + 11) / 6 = 30 / 6 = **5**. σ = 8 / 6 = 1,33.
3. **Total esperado:** 2 + 5 = **7 días**.
4. **Varianzas:** 0,11 + 1,78 = 1,89. **σ total:** √1,89 = 1,37.
5. **Rango:** 7 − 2,75 = 4,25 y 7 + 2,75 = 9,75.
6. **Lo que dices:** "Entre **4 y 10 días**. Depende de la lluvia. El miércoles te digo algo más preciso".

El último punto es tan importante como el número: la estimación **se actualiza** cuando sabes más.

## Ejercicios
1. Calcula el esperado con o = 1, m = 2 y p = 9.
2. ¿Y su σ?
3. Dos tareas tienen σ = 3 y σ = 4. ¿Cuál es la σ del total?
4. Las velocidades son 10, 30, 20 y 25. Quedan 100 puntos. ¿Cuántos sprints, con los tres últimos?
5. Un sprint acaba con 3 tareas de 5 puntos hechas y una de 8 al 90 %. ¿Qué velocidad tuvo?
6. Tu jefe pide "la mitad de días". ¿Qué puedes negociar?

## Solución de los ejercicios
1. (1 + 8 + 9) / 6 = 18 / 6 = **3**.
2. (9 − 1) / 6 = **1,33**.
3. √(9 + 16) = √25 = **5**. No 7.
4. (30 + 20 + 25) / 3 = 25. 100 / 25 = **4 sprints**.
5. **15**. La de 8 cuenta cero hasta que se termine.
6. **El alcance**: qué se entrega primero. No quites las pruebas para que quepa: lo pagas después.
