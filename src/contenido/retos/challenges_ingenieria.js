// Ingeniería de Software: la base teórica de la carrera. Un módulo es una ruta de la Parte 6.
// Todo es Python y se corrige ejecutándolo (pruebas/tests_ingenieria.js).

const tracks = [{
  id: 'discretas', part: 6, name: 'Matemáticas discretas', lang: 'python', color: '#38BDF8',
  blurb: 'Lógica, conjuntos, relaciones, combinatoria, inducción y grafos. El primer módulo de Ingeniería de Software.',
  levels: { 1: 'Lógica y conjuntos', 2: 'Relaciones y funciones', 3: 'Contar y demostrar', 4: 'Grafos', 5: 'Mini parcial' },
}];

const reto = (id, level, title, resto) => ({ id, track: 'discretas', level, title, ...resto });

const challenges = [
  reto('md-1', 1, 'La tabla de una promesa', {
    brief: `"Si apruebas, te invito a comer". Esa promesa solo se rompe en un caso: apruebas y no te invito.

Escribe dos funciones:
- **implica(p, q)**: devuelve **True** o **False** según la tabla de p → q ("si p, entonces q").
- **tabla()**: devuelve una lista con las 4 filas. Cada fila es **(p, q, implica(p, q))**, en este orden: V V, V F, F V, F F.

V es True y F es False.

~~~
implica(True, False)   → False
tabla()[0]             → (True, True, True)
~~~`,
    starter: `def implica(p, q):
    # Solo es falsa en una de las cuatro filas
    pass


def tabla():
    filas = []
    return filas
`,
    solution: `def implica(p, q):
    return (not p) or q


def tabla():
    filas = []
    for p in (True, False):
        for q in (True, False):
            filas.append((p, q, implica(p, q)))
    return filas
`,
    checks: [
      [/def\s+implica\s*\(/, 'Defines implica', 'def implica(p, q):'],
      [/def\s+tabla\s*\(/, 'Defines tabla', 'def tabla():'],
      [/\bfor\b|product\s*\(/, 'Recorres las filas con un bucle', 'Un for para p y otro dentro para q.', 2],
      [/return\b/, 'Devuelves el resultado', 'Usa return, no print.'],
    ],
    hints: [
      '¿En qué fila se rompe la promesa? Cuando p es True y q es False.',
      'Si p es False, la implicación es True sin mirar q. Si p es True, vale lo mismo que q.',
      'Dos for, uno dentro del otro, sobre (True, False) dan las 4 filas en el orden pedido.',
    ],
    learn: ['Implicación', 'Tabla de verdad', 'Bucles anidados'],
    search: ['tabla de verdad implicación material', 'python itertools product'],
  }),
  reto('md-2', 1, '¿Dicen lo mismo estas dos fórmulas?', {
    brief: `Un compañero cambió un **if** por otro "que hace lo mismo". Vas a comprobarlo en todos los casos.

Escribe **equivalentes(f, g, n)**:
- **f** y **g** son funciones que reciben **n** valores True o False.
- Devuelve **True** si dan lo mismo en **todas** las combinaciones, y **False** si alguna es distinta.

~~~
equivalentes(lambda p, q: not (p and q), lambda p, q: not p or not q, 2)   → True
equivalentes(lambda p, q: not (p and q), lambda p, q: not p and not q, 2)  → False
~~~

**lambda** crea una función corta en una línea: lambda p, q: p and q recibe p y q, y devuelve p and q.

Tiene que servir para cualquier n desde 1, no solo para 2.`,
    starter: `from itertools import product


def equivalentes(f, g, n):
    # product([True, False], repeat=n) da todas las combinaciones
    pass
`,
    solution: `from itertools import product


def equivalentes(f, g, n):
    for valores in product([True, False], repeat=n):
        if f(*valores) != g(*valores):
            return False
    return True
`,
    checks: [
      [/product\s*\(|\bfor\b/, 'Recorres todas las combinaciones', 'for valores in product([True, False], repeat=n):', 2],
      [/repeat\s*=|\*\*|<</, 'Sirve para cualquier n', 'product([True, False], repeat=n)', 2],
      [/f\s*\(\s*\*/, 'Pasas los valores sueltos', 'f(*valores) reparte la tupla en argumentos.'],
      [/return\b/, 'Devuelves True o False', 'return False en cuanto algo no coincida.'],
    ],
    hints: [
      'product([True, False], repeat=2) da (True, True), (True, False), (False, True) y (False, False).',
      'El asterisco reparte una tupla: f(*(True, False)) es lo mismo que f(True, False).',
      'Si encuentras una combinación distinta, ya puedes devolver False. El True va después del bucle.',
    ],
    learn: ['Equivalencia lógica', 'Leyes de De Morgan', 'Comprobar todos los casos'],
    search: ['leyes de De Morgan ejemplos', 'python itertools product repeat'],
  }),
  reto('md-3', 1, 'Conjuntos hechos a mano', {
    brief: `Vas a construir las operaciones de conjuntos **sin usar set**, para entender qué hacen por dentro.

Recibes **listas**, que pueden traer repetidos. Cada función devuelve una **lista nueva sin repetidos**, en el orden en que aparece cada elemento por primera vez:
- **union(a, b)**: primero lo de a, después lo nuevo de b.
- **interseccion(a, b)**: lo de a que también está en b.
- **diferencia(a, b)**: lo de a que no está en b.
- **producto(a, b)**: todas las parejas **(x, y)**, con x de a e y de b.

~~~
union([3, 1, 3], [1, 2])         → [3, 1, 2]
interseccion([3, 1, 3], [1, 3])  → [3, 1]
producto([1, 2], ["a"])          → [(1, "a"), (2, "a")]
~~~

No cambies las listas que recibes.`,
    starter: `def sin_repetir(lista):
    # Te servirá en las cuatro
    pass


def union(a, b):
    pass


def interseccion(a, b):
    pass


def diferencia(a, b):
    pass


def producto(a, b):
    pass
`,
    solution: `def sin_repetir(lista):
    vistos = []
    for x in lista:
        if x not in vistos:
            vistos.append(x)
    return vistos


def union(a, b):
    return sin_repetir(a + b)


def interseccion(a, b):
    return [x for x in sin_repetir(a) if x in b]


def diferencia(a, b):
    return [x for x in sin_repetir(a) if x not in b]


def producto(a, b):
    return [(x, y) for x in sin_repetir(a) for y in sin_repetir(b)]
`,
    checks: [
      [/^(?![\s\S]*(?:\b(?:frozen)?set\s*\(|\{\s*\*|\{[^{}:]*\bfor\b))/, 'Lo haces sin set', 'Guarda lo que ya viste en una lista y pregunta con "in".', 3, { imprescindible: true }],
      [/\bnot\s+in\b/, 'Compruebas si algo falta', 'if x not in vistos:', 2],
      [/\bfor\b/, 'Recorres los elementos', 'for x in lista:'],
      [/return\b/, 'Devuelves listas nuevas', 'return vistos'],
    ],
    hints: [
      'Empieza por sin_repetir: una lista vacía, y añade cada elemento solo si no estaba.',
      'a + b crea una lista nueva con todo. Quítale los repetidos y ya tienes la unión.',
      'La intersección y la diferencia son casi iguales: cambia "in" por "not in".',
      'El producto son dos for: por cada x de a, todos los y de b.',
    ],
    learn: ['Operaciones de conjuntos', 'Producto cartesiano', 'Por qué set es más rápido que una lista'],
    search: ['python set operations', 'producto cartesiano ejemplo'],
  }),
  reto('md-4', 2, '¿Reflexiva, simétrica, transitiva?', {
    brief: `Una **relación** es un conjunto de parejas. En {("Ana", "Beto")}, Ana va con Beto.

Escribe cuatro funciones que devuelven True o False. **r** es un conjunto de parejas, y **a** el conjunto de todos los elementos:
- **es_reflexiva(a, r)**: cada elemento de a va consigo mismo.
- **es_simetrica(r)**: si está (x, y), también está (y, x).
- **es_transitiva(r)**: si están (x, y) y (y, z), también está (x, z).
- **es_equivalencia(a, r)**: se cumplen las tres.

~~~
es_simetrica({(1, 2), (2, 1)})   → True
es_transitiva({(1, 2), (2, 1)})  → False, faltan (1, 1) y (2, 2)
~~~

Una relación sin parejas es simétrica y transitiva: nadie rompe la regla.`,
    starter: `def es_reflexiva(a, r):
    pass


def es_simetrica(r):
    pass


def es_transitiva(r):
    pass


def es_equivalencia(a, r):
    pass
`,
    solution: `def es_reflexiva(a, r):
    return all((x, x) in r for x in a)


def es_simetrica(r):
    return all((y, x) in r for x, y in r)


def es_transitiva(r):
    for x, y in r:
        for y2, z in r:
            if y == y2 and (x, z) not in r:
                return False
    return True


def es_equivalencia(a, r):
    return es_reflexiva(a, r) and es_simetrica(r) and es_transitiva(r)
`,
    checks: [
      [/\ball\s*\(|return\s+False/, 'Buscas un caso que falle', 'all(...) da False en cuanto uno falla.', 2],
      [/for\s+\(?\s*\w+\s*,\s*\w+\s*\)?\s+in\b|\[\s*0\s*\]/, 'Separas cada pareja', 'for x, y in r:', 2],
      [/es_reflexiva\s*\([^)]*\)\s*(?:and|,|&)|es_transitiva\s*\([^)]*\)\s*(?:and|,|&)|es_simetrica\s*\([^)]*\)\s*(?:and|,|&)/, 'Reutilizas las tres en es_equivalencia', 'return es_reflexiva(a, r) and es_simetrica(r) and es_transitiva(r)'],
      [/return\b/, 'Devuelves True o False', 'Usa return en las cuatro.'],
    ],
    hints: [
      'Para cada propiedad, busca un caso que la rompa. Si no hay ninguno, se cumple.',
      'all(condición for x in a) da True si todos cumplen, y también si no hay ninguno.',
      'En la transitiva necesitas dos parejas que encajen: el final de una es el principio de la otra.',
    ],
    learn: ['Propiedades de las relaciones', 'Contraejemplo', 'Relación de equivalencia'],
    search: ['relación de equivalencia ejemplos', 'python all generator'],
  }),
  reto('md-5', 2, 'Una silla para cada estudiante', {
    brief: `Cada estudiante elige una silla. ¿Hay dos en la misma? ¿Sobra alguna? Eso es preguntar si una función es **inyectiva** o **sobreyectiva**.

Escribe **tipo_de_funcion(dominio, codominio, f)**. **f** es un diccionario {entrada: salida}. Devuelve uno de estos textos:
- **"no es función"**: a alguna entrada del dominio le falta salida, f tiene una entrada que no está en el dominio, o alguna salida no está en el codominio.
- **"biyectiva"**: nadie comparte salida **y** se usan todas.
- **"inyectiva"**: nadie comparte salida, pero sobra alguna.
- **"sobreyectiva"**: se usan todas, pero alguien comparte.
- **"ninguna"**: ni una cosa ni la otra.

~~~
tipo_de_funcion({"Ana", "Beto"}, {1, 2, 3}, {"Ana": 1, "Beto": 3})  → "inyectiva"
~~~`,
    starter: `def tipo_de_funcion(dominio, codominio, f):
    # Primero: ¿es una función de verdad?
    pass
`,
    solution: `def tipo_de_funcion(dominio, codominio, f):
    salidas = list(f.values())
    if set(f) != set(dominio) or not set(salidas) <= set(codominio):
        return "no es función"
    inyectiva = len(set(salidas)) == len(salidas)
    sobreyectiva = set(salidas) == set(codominio)
    if inyectiva and sobreyectiva:
        return "biyectiva"
    if inyectiva:
        return "inyectiva"
    if sobreyectiva:
        return "sobreyectiva"
    return "ninguna"
`,
    checks: [
      [/["']no es función["']/, 'Compruebas primero que es una función', 'Si las claves de f no son el dominio, devuelve "no es función".', 2],
      [/\.values\s*\(\s*\)|\.items\s*\(\s*\)|f\s*\[/, 'Miras las salidas', 'f.values() son las salidas del diccionario.', 2],
      [/\blen\s*\(|\.count\s*\(|\bin\b/, 'Buscas salidas repetidas', 'Si al quitar repetidos quedan menos, alguien comparte.'],
      [/["']biyectiva["']/, 'Distingues la biyectiva', 'Mírala antes que las otras dos.'],
    ],
    hints: [
      'Las claves de f tienen que ser exactamente los elementos del dominio: set(f) == set(dominio).',
      'Si hay repetidos, len(set(salidas)) es menor que len(salidas).',
      'Se usan todas las salidas si set(salidas) == set(codominio).',
      'Pregunta por "biyectiva" antes que por las otras: si no, nunca llegarías a ella.',
    ],
    learn: ['Función, dominio y codominio', 'Inyectiva, sobreyectiva y biyectiva', 'Principio del palomar'],
    search: ['función inyectiva sobreyectiva biyectiva ejemplos', 'python set subset operator'],
  }),
  reto('md-6', 3, 'Podios y equipos', {
    brief: `En una carrera de 8 personas, ¿cuántos podios hay? ¿Y cuántos equipos de 3? El podio tiene orden; el equipo, no.

Escribe tres funciones, **sin importar math**:
- **factorial(n)**: n · (n − 1) · … · 1. El factorial de 0 es 1.
- **permutaciones(n, k)**: formas de elegir k de n **con orden**.
- **combinaciones(n, k)**: formas de elegir k de n **sin orden**.

Si k es mayor que n, las dos últimas devuelven **0**: no se puede elegir más de lo que hay. n y k son enteros desde 0.

~~~
permutaciones(8, 3)  → 336
combinaciones(8, 3)  → 56
~~~

El resultado tiene que ser un **entero exacto**, también con números grandes.`,
    starter: `def factorial(n):
    pass


def permutaciones(n, k):
    pass


def combinaciones(n, k):
    pass
`,
    solution: `def factorial(n):
    total = 1
    for i in range(2, n + 1):
        total *= i
    return total


def permutaciones(n, k):
    if k > n:
        return 0
    return factorial(n) // factorial(n - k)


def combinaciones(n, k):
    return permutaciones(n, k) // factorial(k)
`,
    checks: [
      [/^(?![\s\S]*\b(?:import\s+math|from\s+math|import\s+itertools|from\s+itertools))/, 'Lo haces sin math', 'Escribe tú el factorial con un bucle.', 3, { imprescindible: true }],
      [/\/\/|\*=|\bfor\b/, 'Trabajas con enteros', 'Divide con //: la barra simple da decimales y pierde cifras.', 2],
      [/>|</, 'Miras si k es mayor que n', 'if k > n: return 0', 2],
      [/factorial\s*\(\s*\w+\s*(?:-|\))/, 'Reutilizas factorial', 'factorial(n) // factorial(n - k)'],
    ],
    hints: [
      'En el factorial, empieza con total = 1. Así el de 0 sale bien sin hacer nada más.',
      'P(n, k) = n! / (n − k)!',
      'Cada equipo de k personas aparece k! veces entre las permutaciones. Divide.',
      'Con 50 elementos, la barra simple / ya no da el número exacto. Usa //.',
    ],
    learn: ['Factorial', 'Permutaciones y combinaciones', 'División entera'],
    search: ['permutaciones y combinaciones diferencia', 'python integer division precision'],
  }),
  reto('md-7', 3, 'Probar no es demostrar', {
    brief: `Alguien propone una fórmula para una suma. Vas a comprobar las dos piezas de la inducción con el ordenador.

Recibes dos funciones: **termino(i)** da lo que se suma en el paso i, y **formula(n)** da lo que debería valer la suma desde 1 hasta n.

- **primer_fallo(termino, formula, hasta)**: suma término a término desde 1. Devuelve el **primer n** en el que la suma no coincide con la fórmula. Si coincide en todos hasta **hasta** (incluido), devuelve **None**. Guarda la suma y añade un término en cada vuelta: no vuelvas a sumar desde el principio.
- **paso_correcto(termino, formula, k)**: devuelve True si, al añadir el término k + 1 a formula(k), sale formula(k + 1).

~~~
primer_fallo(lambda i: i, lambda n: n * (n + 1) // 2, 100)     → None
paso_correcto(lambda i: i, lambda n: n * (n + 1) // 2 + 5, 7)  → True
~~~

El segundo ejemplo es una fórmula **falsa** y aun así el paso funciona. Lo que falla es el caso base.

Un None tampoco demuestra nada: solo dice que no ha fallado **todavía**.`,
    starter: `def primer_fallo(termino, formula, hasta):
    suma = 0
    pass


def paso_correcto(termino, formula, k):
    pass
`,
    solution: `def primer_fallo(termino, formula, hasta):
    suma = 0
    for n in range(1, hasta + 1):
        suma += termino(n)
        if suma != formula(n):
            return n
    return None


def paso_correcto(termino, formula, k):
    return formula(k) + termino(k + 1) == formula(k + 1)
`,
    checks: [
      [/hasta\s*\+\s*1|<=\s*hasta/, 'Llegas hasta el último', 'range(1, hasta + 1) incluye a hasta.', 2],
      [/\+=|=\s*suma\s*\+/, 'Acumulas la suma', 'suma += termino(n)', 2],
      [/k\s*\+\s*1/, 'Miras el paso siguiente', 'formula(k) + termino(k + 1) == formula(k + 1)', 2],
      [/return\b/, 'Devuelves el resultado', 'return n en cuanto falle.'],
    ],
    hints: [
      'No vuelvas a sumar desde el principio cada vez: guarda la suma y añade un término.',
      'Compara dentro del bucle, justo después de sumar.',
      'El paso es la ficha k tirando a la k + 1: lo que tenías, más el término nuevo.',
    ],
    learn: ['Inducción matemática', 'Caso base y paso inductivo', 'Sumas acumuladas'],
    search: ['inducción matemática ejemplos resueltos', 'suma de los primeros n números'],
  }),
  reto('md-8', 4, '¿Se puede llegar a todas partes?', {
    brief: `Tienes barrios (**vértices**) y ciclorrutas que los unen (**aristas**). Van en los dos sentidos.

Escribe dos funciones:
- **grados(vertices, aristas)**: un diccionario {vértice: cuántas aristas le llegan}. Los que no tienen ninguna salen con 0.
- **esta_conectado(vertices, aristas)**: True si desde cualquier barrio se puede llegar a todos los demás.

**vertices** es una lista con al menos un elemento. **aristas** es una lista de parejas, sin repetidas y sin un barrio unido consigo mismo.

~~~
grados(["A", "B", "C"], [("A", "B")])          → {"A": 1, "B": 1, "C": 0}
esta_conectado(["A", "B", "C"], [("A", "B")])  → False
~~~`,
    starter: `def grados(vertices, aristas):
    pass


def esta_conectado(vertices, aristas):
    # Sal de uno, marca a sus vecinos, y a los vecinos de ellos...
    pass
`,
    solution: `def grados(vertices, aristas):
    total = {v: 0 for v in vertices}
    for a, b in aristas:
        total[a] += 1
        total[b] += 1
    return total


def esta_conectado(vertices, aristas):
    vecinos = {v: [] for v in vertices}
    for a, b in aristas:
        vecinos[a].append(b)
        vecinos[b].append(a)
    visitados = {vertices[0]}
    pendientes = [vertices[0]]
    while pendientes:
        actual = pendientes.pop()
        for v in vecinos[actual]:
            if v not in visitados:
                visitados.add(v)
                pendientes.append(v)
    return len(visitados) == len(vertices)
`,
    checks: [
      [/for\s+\(?\s*\w+\s*,\s*\w+\s*\)?\s+in\s+aristas/, 'Recorres las aristas', 'for a, b in aristas:', 2],
      [/visit|vist|marcad|alcanz|recorrid/i, 'Apuntas por dónde has pasado', 'Un conjunto "visitados" evita dar vueltas en un ciclo.', 2],
      [/while\b|def\s+\w+\([^)]*\):[\s\S]*def\s+\w+\([^)]*\):[\s\S]*def\b|\bfor\b[\s\S]*\bfor\b/, 'Sigues hasta que no queda nadie nuevo', 'while pendientes:', 2],
      [/len\s*\(|==|issubset|\ball\s*\(/, 'Comparas con el total', 'len(visitados) == len(vertices)'],
    ],
    hints: [
      'En grados, cada arista suma 1 en sus dos extremos.',
      'Prepara un diccionario de vecinos con una lista vacía para cada vértice, también para los sueltos: {v: [] for v in vertices}. Como la vía va en los dos sentidos, apunta b en a, y a en b.',
      'Guarda dos cosas: los visitados y los pendientes por mirar. Empieza con el primero de la lista.',
      'Si un vecino ya está visitado, no lo añadas: así un ciclo no te atrapa.',
    ],
    learn: ['Grado de un vértice', 'Grafo conectado', 'Recorrer un grafo'],
    search: ['grafo conexo ejemplo', 'python graph connected components'],
  }),
  reto('md-9', 5, 'Reto final: grupos sin peleas', {
    brief: `Un profesor forma grupos de trabajo. Hay parejas de estudiantes que no se llevan bien y no pueden ir juntas. Vas a mezclar conjuntos, relaciones y combinatoria.

**enemistades** es una lista de parejas. Si está ("Ana", "Beto"), vale en **los dos sentidos**.

- **son_compatibles(grupo, enemistades)**: True si en el grupo no hay ninguna pareja enemistada.
- **grupos_posibles(personas, k, enemistades)**: una lista con todos los grupos de **k** personas compatibles. Cada grupo es una **tupla**, con las personas en el mismo orden que en la lista **personas**. No repitas grupos.
- **cuantos_se_pierden(personas, k, enemistades)**: cuántos grupos de k habría sin enemistades, menos los que quedan.

~~~
personas = ["Ana", "Beto", "Caro"]
grupos_posibles(personas, 2, [("Beto", "Ana")])     → [("Ana", "Caro"), ("Beto", "Caro")]
cuantos_se_pierden(personas, 2, [("Beto", "Ana")])  → 1
~~~

Aquí sí puedes usar **itertools** y **math**.`,
    starter: `from itertools import combinations


def son_compatibles(grupo, enemistades):
    pass


def grupos_posibles(personas, k, enemistades):
    pass


def cuantos_se_pierden(personas, k, enemistades):
    pass
`,
    solution: `from itertools import combinations
from math import comb


def son_compatibles(grupo, enemistades):
    for a, b in enemistades:
        if a in grupo and b in grupo:
            return False
    return True


def grupos_posibles(personas, k, enemistades):
    return [g for g in combinations(personas, k) if son_compatibles(g, enemistades)]


def cuantos_se_pierden(personas, k, enemistades):
    return comb(len(personas), k) - len(grupos_posibles(personas, k, enemistades))
`,
    checks: [
      [/combinations\s*\(|def\s+\w*combin/, 'Generas grupos sin orden', 'combinations(personas, k) da cada grupo una sola vez.', 2],
      [/son_compatibles\s*\((?!grupo\s*,\s*enemistades\s*\)\s*:)/, 'Reutilizas son_compatibles', 'if son_compatibles(g, enemistades)', 2],
      [/for\s+\(?\s*\w+\s*,\s*\w+\s*\)?\s+in\s+enemistades|\bin\s+enemistades/, 'Miras cada enemistad', 'for a, b in enemistades:', 2],
      [/len\s*\(|sum\s*\(/, 'Cuentas y restas', 'Todos los grupos menos los que quedan.'],
    ],
    hints: [
      'Un grupo falla si contiene a los dos de una pareja: a in grupo and b in grupo.',
      'combinations respeta el orden de la lista y no repite grupos.',
      'Filtra con son_compatibles, que ya la tienes hecha.',
      'Sin enemistades hay C(n, k) grupos: math.comb(len(personas), k).',
    ],
    learn: ['Combinaciones con condiciones', 'Relación simétrica', 'Contar por diferencia'],
    search: ['python itertools combinations', 'python math comb'],
  }),
];

module.exports = { tracks, challenges };
