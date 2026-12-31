// Ingeniería de Software, módulo 4: matemáticas para la carrera. Una ruta de la Parte 6.
// Todo es Python y se corrige ejecutándolo (pruebas/tests_matematicas.js).

const tracks = [{
  id: 'matematicas', part: 6, name: 'Matemáticas para la carrera', lang: 'python', color: '#FBBF24',
  blurb: 'Rectas y parábolas, logaritmos, límites, derivadas, vectores, matrices y sistemas. El cuarto módulo de Ingeniería de Software.',
  levels: { 1: 'Precálculo', 2: 'Cálculo', 3: 'Vectores y matrices', 4: 'Mini parcial' },
}];

const reto = (id, level, title, resto) => ({ id, track: 'matematicas', level, title, ...resto });

const challenges = [
  reto('mc-1', 1, 'Rectas y parábolas', {
    brief: `Pasa a código tres cuentas de precálculo.

- **recta(p, q)**: la recta que pasa por dos puntos distintos. Devuelve la tupla **(m, b)**, de y = m · x + b. Si la recta es vertical, devuelve **None**.
- **corte(r, s)**: recibe dos rectas **(m, b)** y devuelve el punto **(x, y)** donde se cruzan. Si tienen la misma pendiente, **None**.
- **raices(a, b, c)**: las soluciones reales de a · x² + b · x + c = 0, en una lista **de menor a mayor**. Puede tener dos, una o ninguna. a no es 0, pero puede ser negativo. Los tres son enteros.

~~~
recta((1, 2), (3, 8))    → (3.0, -1.0)
corte((3, -1), (1, 5))   → (3.0, 8.0)
raices(1, -5, 6)         → [2.0, 3.0]
raices(1, 1, 1)          → []
~~~`,
    starter: `import math


def recta(p, q):
    pass


def corte(r, s):
    pass


def raices(a, b, c):
    pass
`,
    solution: `import math


def recta(p, q):
    x1, y1 = p
    x2, y2 = q
    if x1 == x2:
        return None
    m = (y2 - y1) / (x2 - x1)
    return m, y1 - m * x1


def corte(r, s):
    m1, b1 = r
    m2, b2 = s
    if m1 == m2:
        return None
    x = (b2 - b1) / (m1 - m2)
    return x, m1 * x + b1


def raices(a, b, c):
    d = b * b - 4 * a * c
    if d < 0:
        return []
    if d == 0:
        return [-b / (2 * a)]
    raiz = math.sqrt(d)
    return sorted([(-b - raiz) / (2 * a), (-b + raiz) / (2 * a)])
`,
    checks: [
      [/None/, 'Avisas cuando no hay respuesta', 'Si las x son iguales, la recta es vertical: return None', 2],
      [/4\s*\*|\*\s*4\b|sqrt|\*\*\s*0?\.5/, 'Calculas el discriminante', 'd = b * b - 4 * a * c', 2],
      [/<\s*0|>=?\s*0|0\s*>|0\s*<=?|except/, 'Miras el signo del discriminante', 'Si d es negativo no hay soluciones reales.', 2],
    ],
    hints: [
      'La pendiente es (y2 - y1) / (x2 - x1). Antes de dividir, mira si x1 y x2 son iguales.',
      'Con la pendiente y un punto sale b: b = y1 - m * x1.',
      'Para el cruce, iguala las dos rectas y despeja: x = (b2 - b1) / (m1 - m2).',
      'Entre 2a se divide todo: (-b + raiz) / (2 * a). Si a es negativo, el orden de las dos soluciones cambia.',
    ],
    learn: ['Pendiente de una recta', 'Discriminante', 'Casos especiales antes de dividir'],
    search: ['ecuación de la recta dos puntos', 'fórmula ecuación segundo grado'],
  }),
  reto('mc-2', 1, 'Crecer, llegar y girar', {
    brief: `Usa potencias, logaritmos y ángulos.

- **crecer(inicial, tasa, periodos)**: cuánto hay después de crecer varias veces. La tasa va en decimal: 0.10 es un 10 %.
- **periodos_para(inicial, meta, tasa)**: el menor número **entero** de periodos con el que tienes **la meta o más**. Si ya la tienes, 0. inicial y tasa son mayores que 0.
- **Ojo con el redondeo:** 1000 · 1,2³ es 1728 justo, pero en Python sale 1727.9999999999998. Si a la meta le falta menos de **0.000001**, cuenta como alcanzada.
- **posicion(radio, grados)**: la tupla **(x, y)** de un punto que gira alrededor del (0, 0). El 0 está a la derecha y el 90, arriba.

~~~
crecer(100, 0.10, 3)            → 133.1 (más o menos)
periodos_para(500, 1000, 0.20)  → 4
periodos_para(1000, 1728, 0.20) → 3
posicion(10, 90)                → (0, 10) (más o menos)
~~~`,
    starter: `import math


def crecer(inicial, tasa, periodos):
    pass


def periodos_para(inicial, meta, tasa):
    pass


def posicion(radio, grados):
    pass
`,
    solution: `import math


def crecer(inicial, tasa, periodos):
    return inicial * (1 + tasa) ** periodos


def periodos_para(inicial, meta, tasa):
    periodos = 0
    while crecer(inicial, tasa, periodos) < meta - 0.000001:
        periodos += 1
    return periodos


def posicion(radio, grados):
    angulo = math.radians(grados)
    return radio * math.cos(angulo), radio * math.sin(angulo)
`,
    checks: [
      [/\*\*|pow\s*\(|\*=|\*\s*\(\s*1\s*\+/, 'Creces multiplicando', 'inicial * (1 + tasa) ** periodos', 2],
      [/radians|\bpi\b/, 'Pasas los grados a radianes', 'angulo = math.radians(grados)', 2],
      [/\bcos\b[\s\S]*\bsin\b|\bsin\b[\s\S]*\bcos\b/, 'Usas coseno y seno', 'x con math.cos(angulo) e y con math.sin(angulo)', 2],
    ],
    hints: [
      'Crecer un 10 % es multiplicar por 1.10. Varias veces es una potencia.',
      'En periodos_para puedes contar con un while: mientras no llegues a la meta menos 0.000001, suma un periodo.',
      'Si usas logaritmos, resta un margen muy pequeño antes de math.ceil: puede salir 2.0000000000000004 cuando son 2. Y mira aparte si ya tienes la meta.',
      'math.cos y math.sin esperan radianes. Conviértelos antes.',
    ],
    learn: ['Crecimiento exponencial', 'Logaritmo', 'Seno y coseno'],
    search: ['interés compuesto fórmula', 'python math radians'],
  }),
  reto('mc-3', 2, '¿A dónde se acerca?', {
    brief: `Explora funciones desde cerca. **f** es una función de Python: la llamas con f(x). Si en un punto no tiene valor, lanza ZeroDivisionError.

- **limite(f, a)**: mira f un poco a la izquierda y un poco a la derecha de a, a distancia **h = 0.00001**. Si los dos valores se diferencian en más de **0.001**, o alguno pasa de un millón (**1000000**) o baja de menos un millón, devuelve **None**. Si no, devuelve la media de los dos.
- **es_continua(f, a)**: **True** si hay límite en a, f tiene valor en a y los dos se diferencian en 0.001 o menos. Si no, **False**.
- **cero(f, a, b, error)**: f es continua y tiene signos distintos en a y en b, con a menor que b. Encuentra con la bisección un punto que esté a menos de **error** de donde f vale 0.

Es una aproximación: con una función muy empinada, como 100x, limite dice None aunque haya límite.

~~~
limite(lambda x: (x * x - 1) / (x - 1), 1)       → 2.0 (más o menos)
limite(lambda x: 1 / (x * x), 0)                 → None
es_continua(lambda x: (x * x - 1) / (x - 1), 1)  → False
cero(lambda x: x * x - 2, 1, 2, 0.0001)          → 1.4142 (más o menos)
~~~

**lambda x: x * x** es una función escrita en una línea: recibe x y devuelve x * x.`,
    starter: `def limite(f, a):
    pass


def es_continua(f, a):
    pass


def cero(f, a, b, error):
    pass
`,
    solution: `def limite(f, a):
    h = 0.00001
    izquierda = f(a - h)
    derecha = f(a + h)
    if abs(izquierda - derecha) > 0.001:
        return None
    if abs(izquierda) > 1_000_000 or abs(derecha) > 1_000_000:
        return None
    return (izquierda + derecha) / 2


def es_continua(f, a):
    valor_cercano = limite(f, a)
    if valor_cercano is None:
        return False
    try:
        return abs(f(a) - valor_cercano) <= 0.001
    except ZeroDivisionError:
        return False


def cero(f, a, b, error):
    while b - a > error:
        medio = (a + b) / 2
        if f(medio) == 0:
            return medio
        if f(a) * f(medio) < 0:
            b = medio
        else:
            a = medio
    return (a + b) / 2
`,
    checks: [
      [/\babs\s*\(|-\s*0?\.001|\bmax\s*\(/, 'Comparas lo lejos que están', 'abs(izquierda - derecha) > 0.001', 2],
      [/except/, 'Atrapas el punto sin valor', 'except ZeroDivisionError: return False', 2],
      [/\/\s*2|\*\s*0?\.5/, 'Partes el trozo por la mitad', 'medio = (a + b) / 2', 2],
    ],
    hints: [
      'En limite nunca llames a f(a): puede no tener valor ahí. Mira f(a - h) y f(a + h).',
      'En es_continua usa tu limite. Después intenta f(a) dentro de un try.',
      'Un límite puede valer 0, y 0 cuenta como falso. Pregunta con "is None".',
      'En la bisección, si f(a) y f(medio) tienen signos distintos, el cero está entre a y medio. Si f(medio) es 0, ya lo encontraste: devuélvelo.',
    ],
    learn: ['Límite por los dos lados', 'Continuidad', 'Bisección'],
    search: ['límite de una función', 'método de bisección python'],
  }),
  reto('mc-4', 2, 'La máquina de derivar', {
    brief: `Un polinomio cabe en una lista: el número de la posición **i** va con **x** elevado a **i**. Así, 9 + 2x − 6x² es **[9, 2, -6]**. La lista tiene al menos un número.

- **evaluar(p, x)**: cuánto vale el polinomio en x.
- **derivar(p)**: la lista de su derivada. La derivada de un número solo es **[0]**.
- **tangente(p, x)**: la recta que toca la curva en x, como tupla **(m, b)**.

No cambies la lista que recibes.

~~~
evaluar([9, 2, -6], 2)       → -11
derivar([9, 2, -6, 4])       → [2, -12, 12]
derivar([7])                 → [0]
tangente([0, 0, 1], 3)       → (6, -9)
~~~`,
    starter: `def evaluar(p, x):
    pass


def derivar(p):
    pass


def tangente(p, x):
    pass
`,
    solution: `def evaluar(p, x):
    return sum(numero * x ** i for i, numero in enumerate(p))


def derivar(p):
    if len(p) == 1:
        return [0]
    return [i * numero for i, numero in enumerate(p)][1:]


def tangente(p, x):
    m = evaluar(derivar(p), x)
    return m, evaluar(p, x) - m * x
`,
    checks: [
      [/enumerate|range\s*\(|for\s+\w+\s+in/, 'Recorres el polinomio con su posición', 'for i, numero in enumerate(p):', 2],
      [/def\s+tangente[\s\S]*\bderivar\s*\(/, 'Reutilizas derivar', 'La pendiente es evaluar(derivar(p), x).', 2],
      [/def\s+tangente[\s\S]*\bevaluar\s*\(/, 'Reutilizas evaluar', 'El punto de la curva es evaluar(p, x).', 2],
    ],
    hints: [
      'evaluar es una suma: cada número por x elevado a su posición.',
      'Al derivar, el número de la posición i se multiplica por i y pasa a la posición i - 1.',
      'El número de la posición 0 desaparece. Si no queda nada, la derivada es [0].',
      'La tangente es una recta con un punto y una pendiente: b = y - m * x.',
    ],
    learn: ['Reglas de derivación', 'Polinomio como lista', 'Recta tangente'],
    search: ['derivada de un polinomio', 'recta tangente a una curva'],
  }),
  reto('mc-5', 2, 'Bajar la montaña con niebla', {
    brief: `Usa la derivada para encontrar lo más grande y lo más pequeño.

- **pendiente(f, x)**: la derivada aproximada de cualquier función: (f(x + h) − f(x − h)) / (2h), con h = 0.00001.
- **bajar(f, x, paso=0.1, vueltas=100)**: empieza en x y repite tantas veces como diga **vueltas**: muévete en contra de la pendiente, **paso · pendiente**. Devuelve la última x.
- **mejor_corte(lado)**: el ejemplo de la lección, con cualquier cartón cuadrado. Qué corte da la caja de más volumen. Se acepta un error de 0.001.

~~~
pendiente(lambda x: x * x, 3)                     → 6 (más o menos)
bajar(lambda x: x * x, 4, vueltas=1)              → 3.2 (más o menos)
bajar(lambda x: (x - 3) ** 2 + 1, 0)              → 3 (más o menos)
mejor_corte(12)                                   → 2 (más o menos)
~~~`,
    starter: `def pendiente(f, x):
    pass


def bajar(f, x, paso=0.1, vueltas=100):
    pass


def mejor_corte(lado):
    pass
`,
    solution: `def pendiente(f, x):
    h = 0.00001
    return (f(x + h) - f(x - h)) / (2 * h)


def bajar(f, x, paso=0.1, vueltas=100):
    for _ in range(vueltas):
        x = x - paso * pendiente(f, x)
    return x


def mejor_corte(lado):
    # V = c(L - 2c)², V' = (L - 2c)(L - 6c). Con c = L / 2 no queda caja.
    return lado / 6
`,
    checks: [
      [/range\s*\([^)]*vueltas|while|\bbajar\s*\([^:]*vueltas\s*-/, 'Das tantos pasos como te piden', 'for _ in range(vueltas):', 2],
      [/def\s+bajar[\s\S]*\bpendiente\s*\(/, 'Reutilizas pendiente', 'x = x - paso * pendiente(f, x)', 2],
      [/def\s+bajar(?:(?!\bdef\b)[\s\S])*?(?:-=|x\s*-|-\s*paso|\+=\s*-)/, 'Vas en contra de la pendiente', 'Se resta: si la función sube hacia la derecha, vas a la izquierda.', 2],
    ],
    hints: [
      'En pendiente, el divisor entero va entre paréntesis: / (2 * h).',
      'bajar no tiene que saber dónde está el fondo: solo repite el mismo paso.',
      'Para mejor_corte, repite en papel el ejemplo de la lección con L en vez de 12. ¿Qué parte del lado sale?',
      'Si prefieres probar valores, el corte va de 0 a la mitad del lado. bajar no sirve tal cual: busca valles, aquí buscas una cima, y con paso 0.1 salta demasiado.',
    ],
    learn: ['Derivada numérica', 'Descenso del gradiente', 'Optimización'],
    search: ['descenso del gradiente explicado', 'derivada numérica diferencia central'],
  }),
  reto('mc-6', 3, 'El enemigo que te persigue', {
    brief: `Mueve un personaje con vectores. Un vector es una tupla de números. Los dos que recibe una función tienen siempre la misma cantidad, que puede ser **2, 3 o más**.

- **punto(u, v)**: el producto punto.
- **largo(v)**: cuánto mide.
- **angulo(u, v)**: el ángulo entre los dos, en **grados**. Ninguno mide 0.
- **avanzar(desde, hacia, paso)**: la nueva posición, en una tupla, después de moverse **paso** en línea recta. Si el destino está a esa distancia o menos, se queda **justo en el destino**.

~~~
punto((3, 4), (2, 1))          → 10
largo((3, 4))                  → 5.0
angulo((1, 0), (1, 1))         → 45 (más o menos)
avanzar((1, 1), (7, 9), 5)     → (4.0, 5.0) (más o menos)
avanzar((1, 1), (2, 1), 5)     → (2, 1)
~~~`,
    starter: `import math


def punto(u, v):
    pass


def largo(v):
    pass


def angulo(u, v):
    pass


def avanzar(desde, hacia, paso):
    pass
`,
    solution: `import math


def punto(u, v):
    return sum(a * b for a, b in zip(u, v))


def largo(v):
    return math.sqrt(punto(v, v))


def angulo(u, v):
    coseno = punto(u, v) / (largo(u) * largo(v))
    return math.degrees(math.acos(max(-1, min(1, coseno))))


def avanzar(desde, hacia, paso):
    flecha = [b - a for a, b in zip(desde, hacia)]
    distancia = largo(flecha)
    if distancia <= paso:
        return tuple(hacia)
    return tuple(a + paso * f / distancia for a, f in zip(desde, flecha))
`,
    checks: [
      [/zip\s*\(|range\s*\(\s*len|enumerate/, 'Sirve para vectores de cualquier tamaño', 'for a, b in zip(u, v):', 2],
      [/def\s+angulo[\s\S]*\b(?:punto|atan2)\s*\(/, 'Reutilizas punto en el ángulo', 'coseno = punto(u, v) / (largo(u) * largo(v))', 2],
      [/def\s+avanzar[\s\S]*(?:<|>|\bmin\s*\()/, 'No te pasas del destino', 'if distancia <= paso: return tuple(hacia)', 2],
    ],
    hints: [
      'zip(u, v) te da los números por parejas: el primero con el primero, el segundo con el segundo.',
      'El largo es la raíz del producto punto del vector consigo mismo.',
      'Por el redondeo, el coseno puede salir 1.0000000000000002 y math.acos falla. Recórtalo entre -1 y 1.',
      'En avanzar mira primero la distancia. Si ya estás en el destino es 0, y no se puede dividir.',
    ],
    learn: ['Producto punto', 'Norma', 'Vector unitario'],
    search: ['producto punto ángulo entre vectores', 'normalizar un vector'],
  }),
  reto('mc-7', 3, 'Girar un dibujo con una matriz', {
    brief: `Una matriz es una lista de filas: **[[1, 2], [3, 4]]**. Tiene al menos una fila y una columna.

- **transponer(a)**: cambia filas por columnas.
- **multiplicar(a, b)**: el producto de las dos. Si las columnas de a no son tantas como las filas de b, lanza **ValueError**.
- **girar(puntos, grados)**: recibe una lista de puntos (x, y) y devuelve otra, con cada punto girado alrededor del (0, 0) en sentido contrario a las agujas del reloj. Hazlo con **tu función multiplicar** y la matriz de giro. Si la lista está vacía, devuelve [].

No cambies las listas que recibes. Sin **numpy**.

~~~
transponer([[1, 2, 3], [4, 5, 6]])               → [[1, 4], [2, 5], [3, 6]]
multiplicar([[1, 2], [3, 4]], [[5, 6], [7, 8]])  → [[19, 22], [43, 50]]
girar([(2, 1), (3, 0)], 90)                      → [(-1, 2), (0, 3)] (más o menos)
~~~`,
    starter: `import math


def transponer(a):
    pass


def multiplicar(a, b):
    pass


def girar(puntos, grados):
    pass
`,
    solution: `import math


def transponer(a):
    return [[fila[c] for fila in a] for c in range(len(a[0]))]


def multiplicar(a, b):
    if len(a[0]) != len(b):
        raise ValueError("Las columnas de la primera no son las filas de la segunda")
    columnas = transponer(b)
    return [[sum(x * y for x, y in zip(fila, columna)) for columna in columnas] for fila in a]


def girar(puntos, grados):
    angulo = math.radians(grados)
    giro = [[math.cos(angulo), -math.sin(angulo)], [math.sin(angulo), math.cos(angulo)]]
    girados = []
    for x, y in puntos:
        [nuevo_x], [nuevo_y] = multiplicar(giro, [[x], [y]])
        girados.append((nuevo_x, nuevo_y))
    return girados
`,
    checks: [
      [/raise\s+ValueError/, 'Avisas si no se pueden multiplicar', 'raise ValueError("Los tamaños no encajan")', 2],
      [/radians|\bpi\b/, 'Pasas los grados a radianes', 'angulo = math.radians(grados)', 2],
      [/(?<!def\s)\bmultiplicar\s*\(/, 'Giras con tu función multiplicar', 'multiplicar(giro, [[x], [y]])', 2, { imprescindible: true }],
    ],
    hints: [
      'len(a) son las filas y len(a[0]) son las columnas.',
      'La fila c de la transpuesta es la columna c de la original: [fila[c] for fila in a].',
      'Cada casilla del producto es la suma de una fila de a por una columna de b, número a número.',
      'La matriz de giro es [[cos, -sen], [sen, cos]]. Escribe el punto como una columna: [[x], [y]].',
    ],
    learn: ['Producto de matrices', 'Transpuesta', 'Matriz de giro'],
    search: ['multiplicación de matrices python sin numpy', 'matriz de rotación 2d'],
  }),
  reto('mc-8', 4, 'Reto final: resolver sistemas', {
    brief: `Escribe un programa que resuelva sistemas con el método de Gauss, con tantas ecuaciones como incógnitas. **a** es la lista de filas y **b**, la lista de resultados. Todos son enteros o Fraction.

- **clasificar(a, b)**: **"una"**, **"ninguna"** o **"infinitas"**, según las soluciones que tenga.
- **resolver(a, b)**: una lista con la solución, si hay **una**. Si no, **None**.
- **parabola(p, q, r)**: los números **(a, b, c)** de la curva y = a · x² + b · x + c que pasa por tres puntos. Sus x son distintas. Usa **resolver**: cada punto es una ecuación.

Haz las cuentas con **Fraction** para no perder decimales. No cambies las listas que recibes. Sin **numpy**.

~~~
resolver([[2, 1], [1, 1]], [11, 7])        → [4, 3]
clasificar([[1, 2], [2, 4]], [3, 7])       → "ninguna"
clasificar([[1, 1], [2, 2]], [2, 4])       → "infinitas"
parabola((0, 1), (1, 2), (2, 5))           → (1, 0, 1)
~~~

Un Fraction que vale 4 es igual a 4, así que no hace falta convertirlo.`,
    starter: `from fractions import Fraction


def clasificar(a, b):
    pass


def resolver(a, b):
    pass


def parabola(p, q, r):
    pass
`,
    solution: `from fractions import Fraction


def gauss(a, b):
    m = [[Fraction(x) for x in fila] + [Fraction(y)] for fila, y in zip(a, b)]
    n = len(m)
    pivotes = 0
    for c in range(n):
        elegida = next((f for f in range(pivotes, n) if m[f][c] != 0), None)
        if elegida is None:
            continue
        m[pivotes], m[elegida] = m[elegida], m[pivotes]
        pivote = m[pivotes][c]
        m[pivotes] = [x / pivote for x in m[pivotes]]
        for f in range(n):
            if f != pivotes:
                veces = m[f][c]
                m[f] = [x - veces * y for x, y in zip(m[f], m[pivotes])]
        pivotes += 1
    return m, pivotes


def clasificar(a, b):
    m, pivotes = gauss(a, b)
    if pivotes == len(m):
        return "una"
    if any(fila[-1] != 0 for fila in m[pivotes:]):
        return "ninguna"
    return "infinitas"


def resolver(a, b):
    if clasificar(a, b) != "una":
        return None
    m, _ = gauss(a, b)
    return [fila[-1] for fila in m]


def parabola(p, q, r):
    puntos = [p, q, r]
    return tuple(resolver([[x * x, x, 1] for x, _ in puntos], [y for _, y in puntos]))
`,
    checks: [
      [/Fraction\s*\(|map\s*\(\s*Fraction/, 'Cuentas exactas con Fraction', 'Fraction(x) para cada número', 2],
      [/for[\s\S]*for/, 'Recorres columnas y filas', 'Una vuelta por cada columna y, dentro, una por cada fila.', 2],
      [/def\s+parabola[\s\S]*\bresolver\s*\(/, 'Reutilizas resolver', 'Cada punto da la fila [x * x, x, 1] y el resultado y.', 2],
    ],
    hints: [
      'Escribe una función gauss(a, b) aparte: copia las filas, añade el resultado al final de cada una y cuenta los pivotes.',
      'En cada columna busca, desde la primera fila sin pivote, una que no tenga 0. Si no hay, pasa a la columna siguiente sin cambiar de fila. Por eso la fila del pivote necesita su propio contador.',
      'Guarda el pivote y el multiplicador en una variable antes de cambiar la fila.',
      'Con un pivote por columna hay una solución. Si no, mira todas las filas que quedaron sin pivote: en una sola que haya, un resultado distinto de 0 es "ninguna".',
    ],
    learn: ['Método de Gauss', 'Tipos de sistemas', 'Interpolación'],
    search: ['eliminación gaussiana paso a paso', 'sistema compatible indeterminado'],
  }),
];

module.exports = { tracks, challenges };
