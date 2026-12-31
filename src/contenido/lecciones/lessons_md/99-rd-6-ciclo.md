---
id: l-rd-ciclo
grupo: requisitos
min: 18
titulo: Ciclo de vida y plan: en qué orden se hace todo
resumen: Las etapas de un programa, las formas de ordenarlas, qué tareas marcan la fecha final y cómo saber a qué afecta un cambio.
practica: rd-7
objetivos:
- Nombrar las etapas del ciclo de vida y elegir un modelo para cada caso.
- Encontrar la ruta crítica de un plan.
- Calcular la holgura de una tarea.
- Seguir un requisito hasta sus pruebas.
clave:
- Las etapas son las mismas en todos los modelos. Cambia cuántas veces se repiten.
- La ruta crítica es el camino más largo, y marca la fecha final.
- La holgura es lo que una tarea se puede retrasar sin mover el final.
- La trazabilidad dice qué tocar cuando cambia un requisito.
---
## Un programa nace, crece y se retira
El **ciclo de vida** es todo lo que le pasa a un programa, desde la idea hasta que se apaga:

| Etapa | Pregunta | Sale |
| --- | --- | --- |
| Requisitos | ¿qué hace falta? | la lista y los casos de uso |
| Diseño | ¿cómo lo hacemos? | los diagramas |
| Construcción | ¿funciona cada pieza? | el código |
| Pruebas | ¿cumple lo pedido? | los fallos encontrados |
| Entrega | ¿ya lo usan? | el programa publicado |
| Mantenimiento | ¿sigue sirviendo? | arreglos y mejoras |

El mantenimiento suele ser la etapa **más larga**. Un programa puede tardar meses en nacer y vivir años.

## Las etapas son las mismas. Cambia el orden
**Cascada:** cada etapa, una vez y en orden. Como un puente: primero los planos, después el cemento.

**Modelo en V:** una cascada que empareja cada etapa con **su prueba**. Las pruebas se piensan al bajar y se ejecutan al subir:

~~~
Requisitos ─────────────────────▶ Pruebas de aceptación
   Diseño del sistema ─────────▶ Pruebas de sistema
      Unión de las piezas ────▶ Pruebas de integración
         Diseño de cada pieza ▶ Pruebas de unidad
                 Código
~~~

**Incremental:** se entrega por trozos completos. Primero buscar, después comprar, después anular.

**Iterativo:** se hace una versión sencilla de todo y se mejora en cada vuelta.

**Espiral:** cada vuelta empieza por **el mayor riesgo**. Si no sabes si el banco aceptará tu conexión, eso va primero.

**Ágil:** incremental e iterativo a la vez, con vueltas cortas y el cliente cerca. Lo tienes en [Metodologías ágiles](#/leccion/l-agil).

Incremental e iterativo se confunden. Piensa en un cuadro: el incremental pinta una esquina **terminada** y pasa a la siguiente. El iterativo dibuja **todo** a lápiz y luego lo va mejorando.

| Si... | Te conviene |
| --- | --- |
| los requisitos son claros y cambiar es carísimo | cascada o V |
| hay vidas en juego y piden demostrar cada prueba | V |
| hay dudas técnicas grandes | espiral |
| el cliente irá descubriendo lo que quiere | ágil |

## Por qué importa pronto
Un error en un requisito, encontrado en el papel, se corrige con una goma. El mismo error, con el programa hecho, obliga a cambiar el diseño, el código, las pruebas y quizá los datos de los clientes. **Cuanto más tarde, más cosas hay encima.**

## La ruta crítica
Unas tareas esperan a otras. Otras pueden ir a la vez. ¿Cuánto dura todo?

| Tarea | Días | Espera a |
| --- | --- | --- |
| A Diseño | 3 | nada |
| B Pagos | 5 | A |
| C Correo | 2 | A |
| D Pruebas | 4 | B y C |

**Paso 1, hacia delante.** Cada tarea empieza cuando acaba **la última** de las que espera. Contamos desde el día 0:

~~~
A   empieza 0    acaba 0 + 3 = 3
B   empieza 3    acaba 3 + 5 = 8
C   empieza 3    acaba 3 + 2 = 5
D   espera a B (8) y a C (5): empieza en 8, el mayor.   Acaba en 12
~~~

El proyecto dura **12 días**. No 14, que es la suma, porque B y C van a la vez.

**Paso 2, hacia atrás.** ¿Hasta cuándo puede acabar cada una **sin mover el 12**? Empieza por el final:

~~~
D   puede acabar en 12    así que empieza en 8 como muy tarde
C   D la necesita en 8    puede acabar en 8
B   D la necesita en 8    puede acabar en 8
A   B la necesita en 8 − 5 = 3, y C en 8 − 2 = 6
    puede acabar en 3, el menor
~~~

**Paso 3, la holgura.** Es lo más tarde que puede acabar menos lo pronto que acaba:

| Tarea | Acaba | Puede acabar | Holgura |
| --- | --- | --- | --- |
| A | 3 | 3 | **0** |
| B | 8 | 8 | **0** |
| C | 5 | 8 | 3 |
| D | 12 | 12 | **0** |

Las de holgura 0 forman la **ruta crítica**: A, B, D. Si una se retrasa un día, **todo** se retrasa un día. El correo puede esperar 3 días y no pasa nada.

Para acabar antes, acorta algo **de la ruta crítica**. Meter más gente en el correo no adelanta nada.

Y si estimaste con [tres números](#/leccion/l-rd-estimar), la duda del proyecto se calcula con **esas** tareas: suma las varianzas de A, B y D, y saca la raíz. Es una aproximación: si otra ruta es casi igual de larga, también puede acabar mandando.

Al ir hacia delante eliges **el mayor**. Al ir hacia atrás, **el menor**. Si los cambias, sale mal.

**Para programarlo**, la vuelta es más cómoda al revés. En vez de preguntar "¿quién me necesita?", cada tarea **avisa** a las que espera:

~~~
al principio, todas pueden acabar en 12
D (empieza en 8) avisa a B y a C:   acabad en 8
C (empieza en 6) avisa a A:         acaba en 6
B (empieza en 3) avisa a A:         acaba en 3   ← el menor
~~~

Se avisa empezando por la que acaba más tarde. Así, cuando le toca a una, ya recibió todos sus avisos.

## Trazabilidad: seguir el hilo
El dueño cambia el requisito RF-2. ¿Qué tienes que tocar? Si no apuntaste nada, a buscar. Si lo apuntaste, sigues el hilo:

~~~
RF-2 ──▶ CU-1 Comprar ──▶ clase Viaje ──▶ P-4 puesto repetido
                      └─▶ clase Pago  ──▶ P-7 pago rechazado
~~~

Esos enlaces son la **trazabilidad**. Contestan dos preguntas:

- **Hacia delante:** si cambia RF-2, ¿qué se ve afectado? **Todo** lo que cuelga de él, no solo lo de al lado.
- **¿Algo quedó sin probar?** Un requisito desde el que no se llega a ninguna prueba es una promesa que nadie comprueba.

También al revés: un trozo de código al que no lleva ningún requisito. ¿Quién lo pidió?

## Ejemplo resuelto a mano
**Organizas una cena. Comprar: 2 horas. Cocinar: 3, después de comprar. Limpiar la casa: 1. Poner la mesa: 1, después de limpiar. Servir: 1, después de cocinar y de poner la mesa.**

1. **Hacia delante:** comprar 0 a 2; cocinar 2 a 5; limpiar 0 a 1; mesa 1 a 2; servir espera a 5 y a 2: de 5 a **6**.
2. **Duración:** 6 horas.
3. **Hacia atrás:** servir puede acabar en 6 y empieza en 5. Cocinar y mesa pueden acabar en 5. Comprar, en 5 − 3 = 2. Limpiar, en 5 − 1 = 4.
4. **Holguras:** comprar 0, cocinar 0, servir 0; mesa 5 − 2 = 3; limpiar 4 − 1 = 3.
5. **Ruta crítica:** comprar, cocinar, servir.
6. **Cuidado:** limpiar y mesa **comparten** esas 3 horas. Si limpiar se retrasa 3, a la mesa ya no le queda nada.

## Ejercicios
1. ¿Qué modelo elegirías para el programa de un marcapasos? ¿Y para una app nueva de recetas?
2. Una tarea espera a tres, que acaban en los días 4, 9 y 6. ¿Cuándo empieza?
3. En la tabla de las tareas A, B, C y D, C pasa a durar 6 días. ¿Cuánto dura el proyecto y cuál es la ruta crítica?
4. En la original, ¿qué pasa si C se retrasa 2 días?
5. RF-5 lleva a CU-3 y CU-3 lleva a la clase Factura. Nada más. ¿Qué falta?

## Solución de los ejercicios
1. Marcapasos: **en V**, porque hay que demostrar cada prueba. Recetas: **ágil**, porque nadie sabe aún qué gustará.
2. El día **9**: espera a la última.
3. C acaba en 3 + 6 = 9. D, de 9 a **13**. Ruta crítica: **A, C, D**. Ahora B tiene holgura 1.
4. **Nada**: tiene 3 de holgura. Acaba en 7 y D empieza en 8.
5. **Una prueba**: desde RF-5 no se llega a ninguna.
