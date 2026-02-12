// Tutoriales. `cuerpo` admite: "## título", párrafos, listas con "- ", **negrita**, `código` y bloques ~~~ ... ~~~.
// `practica` lista los retos que ponen en práctica la lección.

const grupos = [
  { id: 'logica', nombre: 'Pensar como programador', texto: 'Antes de escribir código hay que saber pensar. Estas lecciones entrenan el método, no la sintaxis.' },
  { id: 'backend', nombre: 'Backend desde cero', texto: 'Qué es un servidor, cómo conversa con el mundo y cómo se construye una API que no se rompe.' },
];

const lecciones = [
  // ───────────── PENSAR ─────────────
  {
    id: 'l-metodo', grupo: 'logica', min: 10, titulo: 'El método de 5 pasos para atacar cualquier problema',
    resumen: 'La razón por la que te quedas en blanco no es falta de talento: es empezar a teclear demasiado pronto.',
    cuerpo: `Quien programa bien no es quien escribe más rápido, sino quien **piensa antes de escribir**. Casi todo problema se resuelve con el mismo método de cinco pasos.

## 1. Entiende el problema
Reescríbelo con tus palabras. Pregúntate: ¿qué recibo? ¿qué debo devolver? ¿qué NO me dicen? Si no puedes explicarlo en dos frases, todavía no lo entiendes.

## 2. Inventa ejemplos a mano
Escribe 3 ejemplos con su resultado esperado: uno normal, uno mínimo (lista vacía, cero, texto vacío) y uno raro. Estos ejemplos serán tus pruebas.

## 3. Resuélvelo en pseudocódigo
Escribe los pasos en español, sin sintaxis. Por ejemplo, para "el mayor de una lista":

~~~
si la lista está vacía: avisar del error
mejor = primer elemento
por cada elemento restante:
    si es mayor que mejor: mejor = ese elemento
devolver mejor
~~~

## 4. Traduce a código
Ahora sí. Cada línea del pseudocódigo se vuelve una línea de código. Si te atascas aquí, el problema es de sintaxis (búscala); si te atascas en el paso 3, el problema es de lógica (vuelve a pensar).

## 5. Verifica con tus ejemplos
Ejecuta los ejemplos del paso 2. Si falla uno, no cambies cosas al azar: usa la lección de depuración para encontrar por qué.

## El error más común
Saltar del paso 1 al 4. Se siente rápido, pero acabas parcheando código sin entender qué hace. Los 5 pasos parecen lentos y casi siempre son más rápidos.`,
    clave: ['Pensar antes de teclear ahorra tiempo.', 'Los ejemplos del paso 2 son tus pruebas.', 'El pseudocódigo separa los problemas de lógica de los de sintaxis.'],
    practica: ['log-1'],
  },
  {
    id: 'l-traza', grupo: 'logica', min: 8, titulo: 'Simula el código a mano: la tabla de seguimiento',
    resumen: 'La habilidad más infravalorada: ser capaz de ejecutar código en tu cabeza (o en papel).',
    cuerpo: `El ordenador ejecuta tu código línea por línea, sin interpretar lo que querías decir. Para pensar como él, **hazlo tú a mano**. La herramienta es la **tabla de seguimiento** (trace table): una columna por variable y una fila por paso.

## Ejemplo
~~~
def suma_pares(nums):
    total = 0
    for n in nums:
        if n % 2 == 0:
            total += n
    return total

suma_pares([3, 4, 6])
~~~

| paso | n | n % 2 == 0 | total |
|---|---|---|---|
| inicio | - | - | 0 |
| vuelta 1 | 3 | no | 0 |
| vuelta 2 | 4 | sí | 4 |
| vuelta 3 | 6 | sí | 10 |

Resultado: 10. Si en tu cabeza esperabas otra cosa, ya sabes qué paso no entendías.

## Cómo hacerlo bien
- Una fila por cada vuelta del bucle, una columna por cada variable que cambia.
- Escribe el valor real, no el que "debería" tener. Aquí está el truco: el código hace lo que dice, no lo que querías.
- Si hay una función, apunta también qué recibe y qué devuelve.

## Cuándo usarla
- Cuando tu código da un resultado que no esperas.
- Cuando lees código de otra persona.
- Antes de enviar una solución: simula con el ejemplo más raro, no con el fácil.

Acostumbrarte a esto te hace mejor depurando que cualquier herramienta.`,
    clave: ['Una columna por variable, una fila por paso.', 'Apunta el valor real, no el esperado.', 'Es la mejor forma de entender código ajeno.'],
    practica: ['log-1', 'log-5'],
  },
  {
    id: 'l-descomponer', grupo: 'logica', min: 9, titulo: 'Descomponer: cómo partir un problema grande',
    resumen: 'Ningún problema difícil se resuelve de golpe. Se parte hasta que cada pieza es fácil.',
    cuerpo: `Un problema grande asusta porque ves todo a la vez. La solución es **descomponer**: partirlo en problemas más pequeños hasta que cada uno sepas resolverlo.

## La pregunta mágica
"Para lograr X, ¿qué necesito primero?" Repítela hasta llegar a cosas triviales.

## Ejemplo: comprimir "aaabcc" → "a3b1c2"
Parece difícil. Descompón:

- ¿Cómo recorro el texto? Con un bucle.
- ¿Cómo sé cuándo cambia la letra? Comparo con la anterior.
- ¿Qué recuerdo mientras recorro? La letra actual y cuántas van.
- ¿Qué hago al cambiar de letra? Guardo "letra+cuenta" y reinicio.
- ¿Qué se me puede olvidar? El último grupo, porque no hay una letra siguiente que dispare el guardado.

Cada pregunta es pequeña. Juntas forman la solución.

## Reglas prácticas
- **Una función, una tarea.** Si necesitas la palabra "y" para describir lo que hace una función, probablemente sean dos funciones.
- **Resuelve la versión fácil primero.** Primero para una lista de un elemento; luego para dos; luego para n.
- **Prueba cada pieza por separado** antes de juntarlas. Un error en una pieza chica es fácil de ver; en una grande, no.
- **Dale un nombre a cada pieza.** Si puedes nombrarla, la entiendes.

## Señal de que debes descomponer
Llevas diez minutos mirando el editor y no sabes qué escribir. No te falta código: te falta una pieza pequeña por la que empezar.`,
    clave: ['Pregunta: "¿qué necesito primero?" hasta llegar a algo trivial.', 'Una función, una tarea.', 'Prueba cada pieza antes de juntarlas.'],
    practica: ['log-9', 'bk-6'],
  },
  {
    id: 'l-condiciones', grupo: 'logica', min: 8, titulo: 'Condiciones y lógica booleana sin enredarte',
    resumen: 'and, or, not y el orden de los if: donde nacen la mitad de los bugs de los principiantes.',
    cuerpo: `Una condición es una pregunta cuya respuesta es verdadero o falso. Las condiciones complejas se enredan; con unas pocas reglas se vuelven claras.

## Los tres operadores
- **and**: verdadero solo si ambas partes son verdaderas.
- **or**: verdadero si al menos una parte es verdadera.
- **not**: invierte el resultado.

## Tabla de verdad
| A | B | A and B | A or B |
|---|---|---|---|
| V | V | V | V |
| V | F | F | V |
| F | V | F | V |
| F | F | F | F |

## Regla 1: en una cadena if / elif, el orden importa
Python se detiene en la primera condición verdadera. Por eso lo **específico va antes que lo general**:

~~~
# MAL: 2000 % 4 == 0 ya es verdadero y nunca se mira el 400
if anio % 4 == 0: return True
elif anio % 400 == 0: return True

# BIEN: primero la excepción más específica
if anio % 400 == 0: return True
if anio % 100 == 0: return False
return anio % 4 == 0
~~~

## Regla 2: usa paréntesis aunque no hagan falta
\`A or B and C\` se lee como \`A or (B and C)\`. Si dudas, escríbelo con paréntesis y nadie tendrá que dudar.

## Regla 3: las leyes de De Morgan
\`not (A and B)\` es lo mismo que \`(not A) or (not B)\`. Y \`not (A or B)\` es \`(not A) and (not B)\`. Sirve para simplificar condiciones feas.

## Regla 4: devuelve el booleano directamente
~~~
# En lugar de esto:
if x > 5: return True
else: return False
# escribe esto:
return x > 5
~~~

## Truco
Cuando una condición te confunda, dale nombres: \`es_adulto = edad >= 18\`, \`tiene_permiso = ...\`. Después \`if es_adulto and tiene_permiso\` se lee como una frase.`,
    clave: ['Lo específico va antes que lo general.', 'Los paréntesis cuestan poco y evitan errores.', 'Dale nombre a las condiciones largas.'],
    practica: ['log-3'],
  },
  {
    id: 'l-bucles', grupo: 'logica', min: 10, titulo: 'Bucles, acumuladores e invariantes',
    resumen: 'Cómo pensar un bucle para que termine, sea correcto y no se salte nada.',
    cuerpo: `Casi todo programa usa bucles. Para escribirlos bien hazte cuatro preguntas.

## 1. ¿Qué recorro?
Una lista, un rango, caracteres de un texto, filas de un resultado. Si el bucle es "mientras algo pase", ¿qué cambia en cada vuelta para que algún día deje de pasar? Si nada cambia, tienes un bucle infinito.

## 2. ¿Qué recuerdo entre vueltas? (el acumulador)
El acumulador es la variable que va construyendo la respuesta: un total, una lista, un máximo, un contador.

~~~
total = 0            # empieza en el elemento neutro de la suma
for n in nums:
    total += n       # cada vuelta suma un poco
~~~

El **valor inicial** importa. Para sumar es 0; para multiplicar es 1; para un máximo es el primer elemento (nunca 0, o fallan los negativos).

## 3. ¿Qué es verdad al inicio de cada vuelta? (el invariante)
Un **invariante** es una afirmación que se cumple siempre al empezar cada vuelta. En el máximo: "mejor es el mayor de los elementos vistos hasta ahora". Si tu invariante se mantiene y el bucle termina, la respuesta es correcta. Es la herramienta más potente para razonar sobre código.

## 4. ¿Qué pasa al final?
Al salir del bucle, ¿queda algo pendiente? En el ejemplo de fusionar dos listas, cuando una se acaba, la otra aún tiene elementos que copiar. Es el error "off by one" y el del último grupo.

## Dos punteros
Con listas ordenadas, dos índices que avanzan (uno por lista) permiten fusionar sin reordenar, en una sola pasada:

~~~
while i < len(a) and j < len(b):
    # toma el menor de a[i] y b[j], avanza ese puntero
# copia lo que sobre de a o de b
~~~

## Errores típicos
- Modificar una lista mientras la recorres.
- Parar un elemento antes o después (revisa los límites con una lista de 1 elemento).
- Olvidar avanzar el índice en un while.`,
    clave: ['Define qué recorres, qué recuerdas y cuándo termina.', 'El valor inicial del acumulador importa.', 'Un invariante te permite demostrar que el bucle es correcto.'],
    practica: ['log-2', 'log-5'],
  },
  {
    id: 'l-patrones', grupo: 'logica', min: 9, titulo: 'Patrones que se repiten: contar, filtrar, buscar, agrupar',
    resumen: 'Pocos patrones resuelven la mayoría de los problemas. Aprenderlos es reconocerlos.',
    cuerpo: `Un experto no inventa cada solución: **reconoce el patrón**. Estos son los más frecuentes.

## Contar
Un acumulador numérico que sube cuando se cumple algo.
~~~
cuenta = 0
for x in datos:
    if cumple(x): cuenta += 1
~~~

## Filtrar y transformar
Recorres y construyes una lista nueva con lo que cumple (filtro) o con algo calculado (transformación).
~~~
pares = [n for n in nums if n % 2 == 0]
cuadrados = [n * n for n in nums]
~~~

## Buscar el mejor (máximo, mínimo)
Un acumulador "mejor hasta ahora" que se actualiza si el actual lo supera.

## Buscar si existe algo
Recorres y devuelves en cuanto lo encuentras; si el bucle termina, no estaba.

## Agrupar y contar frecuencias
Un diccionario donde la clave es la categoría y el valor es el contador (o la lista).
~~~
frecuencia = {}
for palabra in palabras:
    frecuencia[palabra] = frecuencia.get(palabra, 0) + 1
~~~

## Recordar lo ya visto (el diccionario como memoria)
Cuando necesitas saber "¿ya vi esto antes?", un dict o set responde al instante. Convierte un doble bucle (lento) en un solo bucle (rápido):
~~~
# ¿hay dos números que sumen objetivo?
vistos = {}
for i, n in enumerate(nums):
    if objetivo - n in vistos: return vistos[objetivo - n], i
    vistos[n] = i
~~~

## Cómo identificar el patrón
Pregúntate: ¿mi respuesta es un número (contar), una lista (filtrar), un elemento (buscar), un sí/no (existe), o una relación categoría → valor (agrupar)? La forma de la respuesta te dice el patrón.

## Complejidad, en una línea
Un bucle dentro de otro bucle sobre la misma lista suele ser lento para listas grandes. Antes de hacerlo, pregunta si un dict o un set lo evita.`,
    clave: ['La forma de la respuesta sugiere el patrón.', 'Un dict o set como memoria evita bucles anidados.', 'Aprende pocos patrones y úsalos mucho.'],
    practica: ['log-1', 'log-6'],
  },
  {
    id: 'l-bordes', grupo: 'logica', min: 8, titulo: 'Casos borde: lo que rompe el código de verdad',
    resumen: 'El código que funciona con el ejemplo fácil no es código terminado.',
    cuerpo: `Un **caso borde** es una entrada extrema o rara: la que no pensaste al escribir la función. Producción está llena de ellos, y es donde viven los bugs.

## Lista de comprobación
Antes de dar por buena una función, pruébala con:

- **Vacío**: lista vacía, texto vacío, diccionario vacío, cero.
- **Un solo elemento.**
- **Todos iguales** o con **duplicados**.
- **Negativos y cero.**
- **Límites**: el primer y el último elemento; el máximo permitido; justo un paso más allá.
- **Tipos inesperados**: texto donde esperabas número, None, un booleano.
- **Muy grande**: ¿sigue siendo rápida con 100.000 elementos?

## Ejemplo: "el mayor"
~~~
def mayor(nums):
    mejor = 0
    for n in nums:
        if n > mejor: mejor = n
    return mejor
~~~
Con [3, 9, 2] funciona. Con [-5, -2] devuelve 0, que ni está en la lista. Con [] devuelve 0, cuando no existe un "mayor". Dos casos borde, dos bugs.

## Decide el contrato
Para cada caso borde, decide qué debe pasar y escríbelo:
- ¿Lista vacía? Lanzar un error (ValueError) o devolver None.
- ¿Dos elementos iguales cuentan como uno o como dos?

No hay una respuesta correcta universal: hay que **elegir una y documentarla**. Una función con contrato claro se puede usar sin miedo.

## Errores vs. valores especiales
- Si la petición no tiene sentido (el mayor de nada), **lanza una excepción**.
- Si "no encontrado" es una respuesta normal, **devuelve None** (o -1) y documenta que puede ocurrir.

## Hábito de oro
Escribe los casos borde **antes** del código, como pruebas. Así sabes cuándo terminaste.`,
    clave: ['Prueba siempre vacío, uno, duplicados, negativos y límites.', 'Decide y documenta el contrato de cada caso.', 'Escribe los casos borde antes del código.'],
    practica: ['log-2', 'log-4'],
  },
  {
    id: 'l-recursion', grupo: 'logica', min: 11, titulo: 'Recursión: confía en el caso más pequeño',
    resumen: 'Una función que se llama a sí misma no es magia: es resolver un problema usando una versión más chica de él.',
    cuerpo: `**Recursión** es definir la solución de un problema en términos de la solución de un problema más pequeño del mismo tipo. Se construye con dos partes obligatorias.

## 1. El caso base
El problema tan pequeño que se resuelve sin ayuda. Sin caso base, la función se llama para siempre y revienta la pila.

## 2. El paso recursivo
Reduces el problema, llamas a la función sobre lo más pequeño y combinas el resultado.

## Ejemplo: sumar una lista
~~~
def suma(nums):
    if not nums:               # caso base: lista vacía suma 0
        return 0
    return nums[0] + suma(nums[1:])   # paso: primero + suma del resto
~~~

## El salto de fe
Para escribir el paso recursivo, **supón que la función ya funciona** para el problema más pequeño. No intentes seguir todas las llamadas con la cabeza. Pregunta solo: "si ya tengo la respuesta para n-1, ¿cómo obtengo la de n?".

## Torres de Hanoi, pensadas así
Mover n discos de A a C: (1) mueve los n-1 de arriba a B (confío en que sé hacerlo), (2) mueve el disco grande a C, (3) mueve los n-1 de B a C. Caso base: con 0 discos no hay nada que mover.

## Aplanar una lista anidada
Para cada elemento: si es una lista, aplánala (recursión) y únela; si no, añádelo. El caso base es el elemento que ya no es lista.

## Cuándo usar recursión
- Estructuras que se anidan solas: árboles, carpetas, JSON anidado.
- Problemas que se definen "con una versión más chica de sí mismos".

## Cuidados
- Cada llamada debe acercarse al caso base.
- Python limita la profundidad (unas mil llamadas). Para entradas enormes, usa un bucle.
- Si repites los mismos cálculos (como Fibonacci), guarda resultados (memoización).

## Para depurarla
Dibuja la pila de llamadas en papel con una entrada pequeña: qué recibe cada llamada y qué devuelve.`,
    clave: ['Todo recursivo necesita caso base y paso que lo acerque.', 'Haz el salto de fe: supón que n-1 ya funciona.', 'Úsala para estructuras anidadas; si la profundidad es enorme, usa un bucle.'],
    practica: ['log-7', 'log-8'],
  },
];


// Git y control de versiones: va justo después de "Pensar como programador".
const GIT = require('./lessons_git');
grupos.splice(1, 0, ...GIT.grupos);
lecciones.splice(lecciones.findIndex((l) => l.grupo === 'backend'), 0, ...GIT.lecciones);

// Lenguajes, infraestructura, agentes y Parte 2 (archivos .md en lessons_md/).
// "Empieza aquí" va primero; el resto, después de Backend y antes del inglés.
const MD = require('./lessons_md');
grupos.unshift(...MD.grupos.filter((g) => g.id === 'empezar'));
lecciones.unshift(...MD.lecciones.filter((l) => l.grupo === 'empezar'));
grupos.push(...MD.grupos.filter((g) => g.id !== 'empezar'));
lecciones.push(...MD.lecciones.filter((l) => l.grupo !== 'empezar'));

// Inglés: al final, después de los tutoriales de programación.
const INGLES = require('./lessons_ingles');
grupos.push(...INGLES.grupos);
lecciones.push(...INGLES.lecciones);

module.exports = { grupos, lecciones };
