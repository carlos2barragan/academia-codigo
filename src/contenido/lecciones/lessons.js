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
  {
    id: 'l-depurar', grupo: 'logica', min: 9, titulo: 'Depurar con método científico',
    resumen: 'Cambiar cosas al azar hasta que funcione no es depurar. Esto sí.',
    cuerpo: `Depurar es encontrar por qué el código hace algo distinto de lo que esperabas. Hazlo como un científico: con hipótesis, no con suerte.

## El ciclo
1. **Reproduce el fallo** de forma fiable. Si no puedes repetirlo, no puedes arreglarlo.
2. **Reduce**: crea la entrada más pequeña que sigue fallando. Muchas veces la causa aparece al reducir.
3. **Formula una hipótesis**: "creo que el bucle se pasa un elemento".
4. **Comprueba la hipótesis** con una observación (print, depurador, tabla de seguimiento), no con un cambio.
5. **Arregla la causa**, no el síntoma, y vuelve a ejecutar tus ejemplos.

## Lee el error completo
La última línea del traceback dice qué pasó (por ejemplo IndexError); las anteriores dicen dónde. Leerlo entero resuelve más de la mitad de los fallos.

## Divide y vencerás
Si el fallo está "en algún lugar" de 40 líneas, comprueba el estado en la mitad. ¿Está bien allí? Entonces el fallo está en la segunda mitad. Repite. En 6 pasos encuentras una línea entre 64.

## Observa, no adivines
~~~
for n in nums:
    print("n =", n, "mejor =", mejor)   # ver el estado real
~~~
Mejor aún, usa el depurador y avanza línea a línea.

## Los sospechosos habituales
- Un índice fuera por uno (off by one).
- Una variable que no se reinicia entre usos.
- Modificar una lista mientras se recorre.
- Comparar tipos distintos ("5" frente a 5).
- Un caso borde que no pensaste (vacío, negativo).

## Regla final
Si llevas 20 minutos y no avanzas, explícaselo a alguien (o a un papel) línea por línea. Muchas veces ves el fallo mientras hablas.`,
    clave: ['Reproduce, reduce, hipotetiza, comprueba, arregla.', 'Observa el estado real; no adivines.', 'Divide el código a la mitad para localizar el fallo.'],
    practica: ['log-4', 'log-5'],
  },

  // ───────────── BACKEND ─────────────
  {
    id: 'l-backend', grupo: 'backend', min: 10, titulo: 'Qué es un backend y qué es una API',
    resumen: 'El mapa mental completo antes de tocar un framework.',
    cuerpo: `Cuando usas una aplicación, ves la **interfaz** (frontend). Detrás hay un programa que guarda datos, aplica reglas y responde. Ese programa es el **backend**.

## Cliente y servidor
- El **cliente** (navegador, app móvil, otro servicio) hace una **petición** (request).
- El **servidor** la procesa y devuelve una **respuesta** (response).
- Se hablan por la red, normalmente con el protocolo HTTP.

~~~
cliente  ── GET /tareas ──▶  servidor ──▶ base de datos
cliente  ◀── 200 + JSON ──   servidor ◀── filas
~~~

## ¿Y la API?
API significa "interfaz de programación". En backend, una API es el **conjunto de rutas** que el servidor ofrece para que otros programas lo usen: "si me pides GET /tareas, te devuelvo las tareas en JSON". Es un contrato: define qué se puede pedir, con qué datos y qué se devuelve.

## Qué hace un backend, concretamente
- **Recibe** peticiones y valida lo que llega.
- **Aplica la lógica de negocio**: reglas (¿puede este usuario hacer esto? ¿hay stock?).
- **Persiste datos** en una base de datos (SQL o NoSQL).
- **Autentica** quién eres y **autoriza** qué puedes hacer.
- **Responde** con el código de estado y los datos adecuados.
- **Se opera**: logs, métricas, despliegue, errores.

## Las piezas que debes dominar (y en qué orden)
1. Un lenguaje a fondo (Java, Python o similar) y su biblioteca estándar.
2. HTTP y REST (lecciones siguientes).
3. SQL y modelado de datos.
4. Un framework (Spring Boot, FastAPI, etc.): después de entender lo de abajo.
5. Pruebas automáticas.
6. Git, terminal, Docker y un despliegue real.
7. Seguridad, rendimiento y observabilidad.

## Por qué construir sin framework primero
Un framework esconde el HTTP, el ruteo y la validación. Si los construyes a mano una vez (como en la ruta Backend y APIs de esta plataforma), cuando uses Spring o FastAPI sabrás qué hacen por ti y qué hacer cuando fallan.`,
    clave: ['Cliente pide, servidor responde.', 'Una API es un contrato de rutas, datos y respuestas.', 'Aprende lo de abajo antes del framework.'],
    practica: ['bk-1', 'bk-2'],
  },
  {
    id: 'l-http', grupo: 'backend', min: 12, titulo: 'HTTP: la conversación entre cliente y servidor',
    resumen: 'Métodos, rutas, cabeceras, cuerpo y códigos de estado: el vocabulario de toda API.',
    cuerpo: `Toda petición HTTP tiene la misma forma. Aprenderla una vez te sirve en cualquier lenguaje y framework.

## Una petición
~~~
POST /tareas?notificar=true HTTP/1.1
Host: api.ejemplo.com
Content-Type: application/json
Authorization: Bearer abc123

{"titulo": "Estudiar SQL"}
~~~

- **Método**: qué quieres hacer (POST).
- **Ruta**: sobre qué recurso (/tareas).
- **Query**: parámetros opcionales tras el ? (notificar=true).
- **Cabeceras** (headers): metadatos (tipo de contenido, credenciales).
- **Cuerpo** (body): los datos, normalmente JSON.

## Los métodos
- **GET**: leer. No cambia nada en el servidor.
- **POST**: crear (o ejecutar una acción).
- **PUT**: reemplazar o actualizar un recurso completo.
- **PATCH**: actualizar parcialmente.
- **DELETE**: eliminar.

## Seguro e idempotente
- **Seguro**: no modifica datos (GET).
- **Idempotente**: repetirlo da el mismo resultado final. GET, PUT y DELETE lo son: borrar dos veces deja el recurso borrado. POST normalmente no: dos POST crean dos recursos. Importa mucho cuando hay reintentos por fallos de red.

## Códigos de estado
**2xx — salió bien**
- 200 OK, 201 Created (se creó algo), 204 No Content (hecho, sin cuerpo).

**3xx — redirección**
- 301 Moved Permanently, 304 Not Modified.

**4xx — el cliente se equivocó**
- 400 petición mal formada o datos inválidos.
- 401 no autenticado (no sé quién eres).
- 403 prohibido (sé quién eres, pero no puedes).
- 404 no existe.
- 405 método no permitido en esa ruta.
- 409 conflicto (por ejemplo, email ya registrado).
- 422 entidad no procesable (datos con formato bien pero reglas incumplidas).
- 429 demasiadas peticiones.

**5xx — el servidor falló**
- 500 error interno, 502/503/504 problemas aguas arriba o sobrecarga.

## Regla de oro de los errores
4xx = culpa de quien llama, 5xx = culpa tuya. Nunca devuelvas 200 con un mensaje de error dentro: los clientes, proxies y herramientas de monitoreo confían en el código.

## Una respuesta
~~~
HTTP/1.1 201 Created
Content-Type: application/json

{"id": 1, "titulo": "Estudiar SQL", "hecha": false}
~~~

## Practica
Abre las herramientas de desarrollo de tu navegador (pestaña Red) y mira peticiones reales. Tras ver diez, el formato se vuelve natural.`,
    clave: ['Método + ruta + cabeceras + cuerpo.', 'GET, PUT y DELETE son idempotentes; POST normalmente no.', '4xx es del cliente, 5xx del servidor; nunca un error con 200.'],
    practica: ['bk-1', 'bk-2'],
  },
  {
    id: 'l-rest', grupo: 'backend', min: 11, titulo: 'Diseñar una API REST',
    resumen: 'Recursos, URLs, métodos y respuestas coherentes para que otros desarrolladores te entiendan sin leer tu código.',
    cuerpo: `REST es un estilo para diseñar APIs sobre HTTP. La idea central: piensa en **recursos** (cosas), no en acciones.

## URLs: sustantivos en plural
~~~
GET    /tareas          lista las tareas
POST   /tareas          crea una tarea
GET    /tareas/42       lee la tarea 42
PUT    /tareas/42       actualiza la tarea 42
DELETE /tareas/42       elimina la tarea 42
~~~
El método ya dice la acción, por eso **no** pongas verbos en la URL (/crearTarea, /borrarTarea).

## Relaciones
~~~
GET /usuarios/7/tareas     tareas del usuario 7
~~~
Evita anidar más de dos niveles; si es necesario, usa filtros: /tareas?usuario=7.

## Filtros, orden y paginación en la query
~~~
GET /tareas?hecha=false&orden=-creada&pagina=2&por_pagina=20
~~~
Nunca devuelvas colecciones sin límite. Pon un máximo de tamaño de página.

## Respuestas consistentes
- Siempre JSON con la misma estructura.
- Errores con forma fija: \`{"error": "titulo es obligatorio"}\` (o una lista de errores por campo).
- Códigos: 201 al crear (y la ubicación en la cabecera Location), 204 al borrar, 404 si no existe.

## Versionado
Cuando cambies el contrato de forma incompatible, no rompas a quien ya te usa: \`/v1/tareas\`, \`/v2/tareas\`.

## Sin estado
Cada petición trae todo lo necesario (por ejemplo, el token). El servidor no recuerda "la conversación" entre peticiones; así se puede escalar con varias copias.

## Errores comunes de diseño
- POST para todo.
- Devolver 200 con {"ok": false}.
- Exponer ids internos o campos sensibles (contraseñas, hashes).
- Cambiar nombres de campos entre endpoints ("user_id" aquí, "userId" allá).
- No documentar. Usa OpenAPI/Swagger: describe tu API de forma que se pueda leer y probar.

## Idempotencia en la práctica
Si el cliente reintenta un POST de pago por un timeout, no debes cobrar dos veces. Soluciones: una clave de idempotencia enviada por el cliente, que el servidor recuerda.

## Antes de programar
Escribe primero la lista de endpoints, con ejemplos de petición y respuesta. Es mucho más barato corregir un diseño en papel que en producción.`,
    clave: ['Recursos en plural; el método es la acción.', 'Respuestas y errores con forma consistente.', 'Pagina siempre y limita el tamaño.'],
    practica: ['bk-4', 'bk-6'],
  },
  {
    id: 'l-capas', grupo: 'backend', min: 11, titulo: 'Capas, validación y manejo de errores',
    resumen: 'Cómo organizar un backend para que crezca sin volverse un nudo.',
    cuerpo: `Un endpoint que valida, consulta la base de datos, aplica reglas y arma la respuesta todo en la misma función funciona... hasta que necesitas probarlo, cambiarlo o reutilizarlo. La solución es separar por **responsabilidades**.

## Las tres capas clásicas
~~~
Controlador (HTTP)   →   Servicio (reglas)   →   Repositorio (datos)
~~~

- **Controlador / handler**: habla HTTP. Lee la petición, llama al servicio y traduce el resultado en un código de estado y JSON. No contiene reglas de negocio.
- **Servicio**: las reglas ("no se puede retirar más dinero del que hay"). No sabe nada de HTTP ni de SQL.
- **Repositorio**: el único que habla con la base de datos. Si cambias de base de datos, solo cambia este.

Beneficio: puedes probar las reglas sin servidor ni base de datos real.

## Valida en el borde
Todo lo que viene de fuera es sospechoso: valida **tipo, rango, longitud y formato** nada más llegar, antes de gastar recursos.
- Reporta todos los errores de una vez, por campo.
- Un dato mal formado → 400 o 422. Una regla de negocio incumplida (stock insuficiente) → 409 o 422.
- Valida también en la base de datos (NOT NULL, UNIQUE, claves foráneas): es la última defensa.

## Manejo de errores
- Usa **excepciones propias** para los errores de negocio (SaldoInsuficiente, EmailDuplicado) y tradúcelas a códigos HTTP en **un solo lugar**.
- Los errores inesperados devuelven 500 con un mensaje genérico; el detalle va al **log**, nunca al cliente (podría filtrar información interna).
- No te tragues errores en silencio.

## Logs útiles
Registra: qué petición, quién, cuánto tardó, qué falló. Incluye un **id de petición** para seguir un caso de punta a punta.

## Inyección de dependencias (la idea)
En lugar de que el servicio cree su repositorio dentro, **recíbelo** por el constructor. En las pruebas le pasas uno falso en memoria.

~~~
class ServicioUsuarios:
    def __init__(self, repo):
        self.repo = repo
~~~

## Señales de que te falta separar
- Un archivo de 800 líneas.
- Tests que necesitan una base de datos real para probar una regla.
- Cambiar una regla obliga a tocar el HTTP y el SQL.`,
    clave: ['Controlador, servicio y repositorio con responsabilidades separadas.', 'Valida en el borde y reporta todos los errores.', 'Detalles de errores al log, mensaje genérico al cliente.'],
    practica: ['bk-3', 'bk-6'],
  },
  {
    id: 'l-sql-backend', grupo: 'backend', min: 13, titulo: 'SQL y bases de datos desde el backend',
    resumen: 'Modelar tablas, relacionarlas, consultarlas y no abrir la puerta a la inyección SQL.',
    cuerpo: `Casi todo backend guarda sus datos en una base de datos relacional. Dominar SQL es de las habilidades mejor pagadas.

## Tablas, filas y claves
- **Tabla**: un tipo de cosa (usuarios, pedidos).
- **Clave primaria (PK)**: identifica una fila de forma única (id).
- **Clave foránea (FK)**: apunta a la PK de otra tabla y crea la relación.

~~~
CREATE TABLE usuarios (
    id     INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    email  TEXT NOT NULL UNIQUE
);
CREATE TABLE pedidos (
    id         INTEGER PRIMARY KEY,
    usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
    total      REAL NOT NULL CHECK (total >= 0)
);
~~~

Las restricciones (NOT NULL, UNIQUE, CHECK, FOREIGN KEY) hacen que **la base garantice** tus reglas, aunque tu código falle.

## Relaciones
- **Uno a muchos**: un usuario tiene muchos pedidos (FK en pedidos).
- **Muchos a muchos**: alumnos y cursos → tabla intermedia con dos FK.

## Las consultas que más usarás
~~~
SELECT nombre FROM usuarios WHERE email = ?;
SELECT u.nombre, COUNT(p.id) AS pedidos
FROM usuarios u
LEFT JOIN pedidos p ON p.usuario_id = u.id
GROUP BY u.id
HAVING COUNT(p.id) > 2
ORDER BY pedidos DESC;
~~~

## Transacciones
Varias operaciones que deben ocurrir **todas o ninguna** (restar saldo aquí y sumarlo allá). Si algo falla a mitad, la transacción se deshace (rollback). Sin transacciones, un fallo deja los datos a medias.

## Índices
Un índice acelera búsquedas por una columna, a cambio de espacio y de hacer más lentas las escrituras. Indexa las columnas por las que filtras o unes a menudo. Para ver cómo ejecuta la base una consulta usa \`EXPLAIN\`. Lo tienes paso a paso en [Índices](#/leccion/l-sql-indices).

## El problema N+1
Pedir la lista de 100 usuarios y luego hacer 100 consultas, una por usuario, para sus pedidos. Se arregla con un JOIN o una consulta con IN. Es el problema de rendimiento más común en backends.

## Seguridad: consultas parametrizadas
NUNCA pegues texto del usuario dentro del SQL:

~~~
# PELIGRO: inyección SQL
con.execute(f"SELECT * FROM usuarios WHERE email = '{email}'")

# CORRECTO: el motor trata el valor como dato, nunca como código
con.execute("SELECT * FROM usuarios WHERE email = ?", (email,))
~~~

Si alguien envía \`' OR '1'='1\` como email, en la primera versión devuelve todos los usuarios; en la segunda, nada. Los frameworks/ORM parametrizan por ti, pero entender por qué importa te evita errores cuando escribas SQL a mano.

## ORM vs SQL a mano
Un ORM (Hibernate, SQLAlchemy) ahorra código repetitivo, pero esconde el SQL real. Aprende SQL primero; usa el ORM después, y mira siempre las consultas que genera.`,
    clave: ['Las restricciones del esquema protegen tus datos.', 'Usa transacciones para operaciones de todo o nada.', 'Siempre consultas parametrizadas; vigila el problema N+1.'],
    practica: ['bk-7'],
  },
  {
    id: 'l-seguridad', grupo: 'backend', min: 10, titulo: 'Seguridad básica y protección del servidor',
    resumen: 'Los errores de seguridad más caros y cómo evitarlos desde el primer día.',
    cuerpo: `La seguridad no se añade al final: se piensa desde el principio. Estos son los básicos que todo backend debe cumplir.

## Autenticación y autorización
- **Autenticación**: ¿quién eres? (usuario y contraseña, token).
- **Autorización**: ¿qué puedes hacer? (¿puedes ver los pedidos de OTRA persona?).

El fallo más común: comprobar que el usuario esté autenticado, pero no que el recurso sea suyo. Si GET /pedidos/5 devuelve el pedido sin comprobar que pertenece a quien pregunta, cualquiera lee los pedidos de los demás cambiando el número.

## Contraseñas
- **Nunca** las guardes en texto plano ni con un hash rápido (MD5, SHA-1).
- Usa un algoritmo diseñado para contraseñas: **bcrypt, scrypt o Argon2**, que son lentos a propósito y llevan "sal" propia.
- Nunca las escribas en logs ni las devuelvas en una respuesta.

## Secretos
Claves de API, contraseñas de base de datos y tokens van en **variables de entorno** o un gestor de secretos, **nunca en el código** ni en el repositorio.

## Inyección y entrada no confiable
- SQL: consultas parametrizadas (lección de SQL).
- Valida todo: tipos, rangos, tamaños. Pon un tamaño máximo al cuerpo de las peticiones.

## Limitar el abuso
Un **limitador de tasa** (rate limiting) evita que un cliente sature tu servidor o pruebe miles de contraseñas. Responde 429 cuando se pasa.

## HTTPS siempre
Sin cifrado, cualquiera en la red puede leer contraseñas y tokens. Usa TLS en producción.

## No filtres información en los errores
Un 500 con el traceback completo revela rutas, versiones y consultas. Muestra un mensaje genérico y guarda el detalle en el log.

## Principio de mínimo privilegio
La cuenta de base de datos de tu aplicación debe tener solo los permisos que necesita; no es administradora.

## Lista de lectura obligada
El **OWASP Top 10** resume los diez riesgos web más frecuentes. Léelo una vez al año.`,
    clave: ['Autenticar no es autorizar: comprueba que el recurso sea del usuario.', 'Contraseñas con bcrypt/Argon2; secretos fuera del código.', 'Limita peticiones y no filtres detalles internos.'],
    practica: ['bk-5', 'bk-7'],
  },
  {
    id: 'l-roadmap', grupo: 'backend', min: 7, titulo: 'Ruta de 6 meses para ser backend sólido',
    resumen: 'Un orden realista de estudio y los proyectos que te hacen contratable.',
    cuerpo: `Ser bueno en backend es una suma de habilidades. Este orden evita el error de saltar a un framework sin base.

## Mes 1: fundamentos de programación
Ruta **Pensamiento lógico** y lo fácil de Python o Java. Meta: resolver problemas pequeños sin copiar, leer errores y depurar. Aprende Git desde el primer día.

## Mes 2: HTTP, JSON y tu primera API
Ruta **Backend y APIs** (retos 1 a 4). Construye a mano una mini API de tareas en memoria. Aprende a usar curl o Postman para probarla.

## Mes 3: bases de datos
Ruta **Bases de datos y SQL**. Modela un esquema con 4 tablas, escribe consultas con JOIN y GROUP BY, y conecta tu API a una base de datos real (SQLite o PostgreSQL).

## Mes 4: framework y pruebas
Elige un stack y profundiza:
- Java: Spring Boot, JUnit, JPA/Hibernate.
- Python: FastAPI o Django, pytest, SQLAlchemy.
Rehaz tu API de tareas con el framework y escribe pruebas unitarias y de integración.

## Mes 5: autenticación, seguridad y despliegue
Usuarios, contraseñas con hash, tokens (JWT), autorización por recurso. Contenedor con Docker, base de datos en la nube y un despliegue real con CI.

## Mes 6: producción y portafolio
Logs, métricas, manejo de errores, rate limiting, caché, paginación. Pule 2 o 3 proyectos con README, instrucciones de ejecución y decisiones explicadas.

## Proyectos que sí impresionan
1. **API de tareas o notas** con usuarios, autenticación y pruebas.
2. **Acortador de URLs** con base de datos, estadísticas de clics y límite de peticiones.
3. **Pequeña tienda**: productos, carrito, pedidos con transacciones.

Cada uno desplegado y con documentación.

## Hábitos que aceleran todo
- Programa todos los días, aunque sean 45 minutos.
- Escribe pruebas desde el segundo proyecto.
- Lee código ajeno y las guías de buenas prácticas.
- Explica lo que aprendes: un artículo corto o un README claro.
- Aplica a ofertas desde el mes 5; las entrevistas también enseñan.

Los plazos son orientativos y dependen de tu ritmo. Lo importante es el orden y la constancia.`,
    clave: ['Lógica → HTTP → SQL → framework → seguridad → despliegue.', 'Cada fase termina en algo construido, no en un curso terminado.', 'Tres proyectos desplegados valen más que diez cursos.'],
    practica: [],
  },
];


// Git y control de versiones: va justo después de "Pensar como programador".
const GIT = require('./lessons_git');
grupos.splice(1, 0, ...GIT.grupos);
lecciones.splice(lecciones.findIndex((l) => l.grupo === 'backend'), 0, ...GIT.lecciones);

// Lenguajes, infraestructura, agentes y Parte 2 (archivos .md en lessons_md/).
// "Empieza aquí" y "Fundamentos" van primero; el resto, después de Backend y antes del inglés.
const MD = require('./lessons_md');
const PRIMERO = ['empezar', 'fundamentos', 'proyectos'];
const APARTE = [...PRIMERO, 'terminal']; // los que no van al final
const enIngles = (x) => x.startsWith('en-'); // las lecciones de inglés en .md van detrás de las de lessons_ingles.js
grupos.unshift(...MD.grupos.filter((g) => PRIMERO.includes(g.id)));
lecciones.unshift(...MD.lecciones.filter((l) => PRIMERO.includes(l.grupo)));
grupos.push(...MD.grupos.filter((g) => !APARTE.includes(g.id) && !enIngles(g.id)));
lecciones.push(...MD.lecciones.filter((l) => !APARTE.includes(l.grupo) && !enIngles(l.grupo)));

// La terminal: justo antes de Git, que ya la da por sabida.
grupos.splice(grupos.findIndex((g) => g.id === 'git'), 0, ...MD.grupos.filter((g) => g.id === 'terminal'));
lecciones.splice(lecciones.findIndex((l) => l.grupo === 'git'), 0, ...MD.lecciones.filter((l) => l.grupo === 'terminal'));

// Inglés: al final, después de los tutoriales de programación.
const INGLES = require('./lessons_ingles');
grupos.push(...INGLES.grupos);
lecciones.push(...INGLES.lecciones);
grupos.push(...MD.grupos.filter((g) => enIngles(g.id)));
lecciones.push(...MD.lecciones.filter((l) => enIngles(l.grupo)));

for (const l of require('../retos/lecturas_c1')) {
  lecciones.push({
    id: 'l-en-c1-' + l.id, grupo: 'en-avanzado', min: 25, titulo: l.titulo,
    resumen: l.foco, objetivos: l.criterios, clave: l.glosario.map(([en, es]) => en + ' · ' + es),
    practica: ['ing-c1-' + l.id],
    cuerpo: [
      '## Primera lectura', 'Resume la idea principal sin diccionario. Señala qué parte del texto respalda tu interpretación.',
      ...l.texto, '## Lengua en contexto', l.foco,
      ...l.glosario.map(([en, es, ejemplo]) => '**' + en + '** · ' + es + '\n\n' + ejemplo),
      '## Habla y escribe', l.oral, l.escrito,
      '[Escuchar, practicar y comparar tu texto](#/ingles/leer-' + l.id + ')',
    ].join('\n\n'),
  });
}

module.exports = { grupos, lecciones };
