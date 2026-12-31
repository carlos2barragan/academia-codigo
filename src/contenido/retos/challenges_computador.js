// Ingeniería de Software, módulo 3: cómo funciona el computador. Una ruta de la Parte 6.
// Todo es Python y se corrige ejecutándolo (pruebas/tests_computador.js).

const tracks = [{
  id: 'computador', part: 6, name: 'Cómo funciona el computador', lang: 'python', color: '#38BDF8',
  blurb: 'Bits, CPU, caché, stack y heap, turnos, interbloqueos y memoria virtual. El tercer módulo de Ingeniería de Software.',
  levels: { 1: 'Bits y CPU', 2: 'Memoria', 3: 'Procesos', 4: 'Memoria virtual', 5: 'Mini parcial' },
}];

const reto = (id, level, title, resto) => ({ id, track: 'computador', level, title, ...resto });

const challenges = [
  reto('co-1', 1, 'Negativos con ceros y unos', {
    brief: `Escribe y lee números en **complemento a dos**, como los guarda el computador.

- **a_bits(n, bits)**: el texto de ceros y unos de **n**, con exactamente **bits** caracteres. Si n no cabe, lanza **ValueError**.
- **desde_bits(texto)**: el número que representa ese texto. El primer bit pesa en negativo.
- **sumar(a, b, bits)**: suma como la CPU. Devuelve dos cosas: el resultado que queda en esos bits y **True** si se desbordó o **False** si no. a y b siempre caben.

Hazlo a mano, sin **bin**, sin **format** (ni siquiera en el mensaje del error, ni el formato **b** de los f-strings) y sin **int(texto, 2)**.

~~~
a_bits(5, 8)          → "00000101"
a_bits(-5, 8)         → "11111011"
desde_bits("1011")    → -5
sumar(100, 50, 8)     → (-106, True)
~~~`,
    starter: `def a_bits(n, bits):
    pass


def desde_bits(texto):
    pass


def sumar(a, b, bits):
    pass
`,
    solution: `def a_bits(n, bits):
    limite = 2 ** (bits - 1)
    if not -limite <= n < limite:
        raise ValueError("No cabe en esos bits")
    resto = n % 2 ** bits
    texto = ""
    for _ in range(bits):
        texto = str(resto % 2) + texto
        resto //= 2
    return texto


def desde_bits(texto):
    total = 0
    for bit in texto:
        total = total * 2 + int(bit)
    if texto[0] == "1":
        total -= 2 ** len(texto)
    return total


def sumar(a, b, bits):
    limite = 2 ** (bits - 1)
    resultado = (a + b + limite) % 2 ** bits - limite
    return resultado, resultado != a + b
`,
    checks: [
      [/raise\s+ValueError/, 'Avisas si no cabe', 'raise ValueError("No cabe en esos bits")', 2],
      [/%\s*2|&\s*1|divmod/, 'Sacas los bits con el resto', 'n % 2 es el último bit y n // 2 quita ese bit.', 2],
      [/2\s*\*\*|<<|pow\s*\(/, 'Calculas los límites con potencias de 2', 'Con esos bits, el límite es 2 ** (bits - 1).', 2],
    ],
    hints: [
      'Con 8 bits caben de -128 a 127: desde -(2 ** 7) hasta 2 ** 7 - 1.',
      'En Python, n % 2 ** bits convierte un negativo en su versión sin signo: -5 % 256 da 251.',
      'El último bit es resto % 2. Ponlo delante del texto que ya tienes y divide entre 2 con //.',
      'En sumar, si el total se pasa por arriba, réstale 2 ** bits. Si se pasa por abajo, súmaselo.',
    ],
    learn: ['Binario', 'Complemento a dos', 'Desbordamiento'],
    search: ['complemento a dos ejemplos', 'integer overflow'],
  }),
  reto('co-2', 1, 'Una CPU de juguete', {
    brief: `Construye la CPU de la lección y después escribe un programa para ella.

**ejecutar(programa, memoria, maximo=1000)** devuelve **la memoria final**, en una lista nueva: no cambies la que recibes. El programa es una lista de tuplas y el acumulador A empieza en 0:

- **("PON", n)**: A vale n.
- **("LEE", d)** y **("GUARDA", d)**: copia de la casilla d a A, o de A a la casilla d.
- **("SUMA", d)** y **("RESTA", d)**: suma a A, o resta a A, lo que hay en la casilla d.
- **("SALTA", i)**: sigue en la instrucción i.
- **("SI_CERO", i)**: si A vale 0, sigue en la i.
- **("ALTO",)**: termina.

Si aparece otra instrucción, lanza **ValueError**. Si ejecutas **maximo** instrucciones (ALTO también cuenta) y ninguna era ALTO, lanza **RuntimeError**. No hace falta que controles un programa que se acaba sin ALTO.

**MULTIPLICA** es un programa para esa CPU. La memoria empieza con [a, b, 0, 1]. Al terminar, la casilla 2 tiene que valer **a · b**. La casilla 3 guarda un 1 para que puedas restar de uno en uno. a y b son 0 o más. Puedes cambiar las demás casillas.

~~~
ejecutar([("LEE", 0), ("SUMA", 1), ("GUARDA", 2), ("ALTO",)], [2, 3, 0])  → [2, 3, 5]
ejecutar(MULTIPLICA, [4, 3, 0, 1])[2]                                    → 12
~~~`,
    starter: `def ejecutar(programa, memoria, maximo=1000):
    pass


MULTIPLICA = [
    ("ALTO",),
]
`,
    solution: `def ejecutar(programa, memoria, maximo=1000):
    memoria = list(memoria)
    a = 0
    pc = 0
    for _ in range(maximo):
        operacion, *datos = programa[pc]
        pc += 1
        if operacion == "ALTO":
            return memoria
        dato = datos[0] if datos else None
        if operacion == "PON":
            a = dato
        elif operacion == "LEE":
            a = memoria[dato]
        elif operacion == "GUARDA":
            memoria[dato] = a
        elif operacion == "SUMA":
            a += memoria[dato]
        elif operacion == "RESTA":
            a -= memoria[dato]
        elif operacion == "SALTA":
            pc = dato
        elif operacion == "SI_CERO":
            if a == 0:
                pc = dato
        else:
            raise ValueError("Instrucción desconocida: " + operacion)
    raise RuntimeError("El programa no termina")


MULTIPLICA = [
    ("LEE", 1),
    ("SI_CERO", 8),
    ("RESTA", 3),
    ("GUARDA", 1),
    ("LEE", 2),
    ("SUMA", 0),
    ("GUARDA", 2),
    ("SALTA", 0),
    ("ALTO",),
]
`,
    checks: [
      [/raise\s+ValueError/, 'Avisas de una instrucción que no existe', 'En el else: raise ValueError(...)', 2],
      [/raise\s+RuntimeError/, 'Cortas los programas que no terminan', 'Después de maximo instrucciones: raise RuntimeError(...)', 2],
      [/\+=\s*1|\+\s*1|enumerate/, 'Avanzas el contador de programa', 'pc += 1 justo después de traer la instrucción.'],
    ],
    hints: [
      'Lleva dos variables: a, el acumulador, y pc, el número de la instrucción que toca.',
      'Trae programa[pc] y suma 1 a pc antes de ejecutar. Así, un salto solo tiene que cambiar pc.',
      'La instrucción ALTO no lleva dato: su tupla tiene un solo elemento.',
      'Multiplicar es sumar a repetidas veces: en cada vuelta, suma la casilla 0 a la 2 y resta 1 a la casilla 1.',
    ],
    learn: ['Ciclo de instrucción', 'Contador de programa', 'Saltos'],
    search: ['ciclo de instrucción cpu', 'little man computer'],
  }),
  reto('co-3', 2, '¿Está en la caché?', {
    brief: `Simula una caché en la que cada bloque tiene **una sola línea posible**. Empieza vacía.

- **simular(direcciones, lineas, tam_bloque)**: devuelve una lista con **True** por cada acierto y **False** por cada fallo, en el orden en que se piden.
- **tiempo_medio(resultados, t_cache, t_ram)**: recibe esa lista y devuelve el tiempo medio: el de la caché, más la fracción de fallos por el de la RAM. La lista no está vacía.
- **recorrido(filas, columnas, por_filas)**: las direcciones que se visitan al recorrer una tabla guardada fila tras fila, desde la dirección 0. Si **por_filas** es True, va fila por fila. Si es False, columna por columna.

~~~
simular([0, 1, 4, 0], 4, 2)         → [False, True, False, True]
simular([0, 8, 0], 4, 2)            → [False, False, False]
tiempo_medio([True, False], 1, 100) → 51.0
recorrido(2, 3, False)              → [0, 3, 1, 4, 2, 5]
~~~

Cuando funcione, compara los fallos de recorrido(64, 64, True) y recorrido(64, 64, False) con 16 líneas y bloques de 8.`,
    starter: `def simular(direcciones, lineas, tam_bloque):
    pass


def tiempo_medio(resultados, t_cache, t_ram):
    pass


def recorrido(filas, columnas, por_filas):
    pass
`,
    solution: `def simular(direcciones, lineas, tam_bloque):
    cache = [None] * lineas
    resultados = []
    for direccion in direcciones:
        bloque = direccion // tam_bloque
        linea = bloque % lineas
        resultados.append(cache[linea] == bloque)
        cache[linea] = bloque
    return resultados


def tiempo_medio(resultados, t_cache, t_ram):
    fallos = resultados.count(False)
    return t_cache + fallos / len(resultados) * t_ram


def recorrido(filas, columnas, por_filas):
    if por_filas:
        return [f * columnas + c for f in range(filas) for c in range(columnas)]
    return [f * columnas + c for c in range(columnas) for f in range(filas)]
`,
    checks: [
      [/\/\/|divmod/, 'Calculas el bloque con //', 'bloque = direccion // tam_bloque', 2],
      [/%|divmod/, 'Calculas la línea con %', 'linea = bloque % lineas', 2],
      [/\*\s*columnas|columnas\s*\*|range\s*\([^)\n]*,[^)\n]*,\s*columnas/, 'Conviertes fila y columna en dirección', 'fila * columnas + columna', 2],
    ],
    hints: [
      'Guarda en cada línea qué bloque tiene. Al principio, None.',
      'Es acierto si la línea ya tenía ese bloque. Si no, lo guardas y es fallo.',
      'La fracción de fallos es la cantidad de False dividida entre el total.',
      'Para ir por columnas, el bucle de fuera recorre las columnas y el de dentro, las filas.',
    ],
    learn: ['Jerarquía de memoria', 'Cercanía en el espacio', 'Tiempo medio de acceso'],
    search: ['caché de mapeo directo', 'localidad de referencia'],
  }),
  reto('co-4', 2, 'El recolector de basura', {
    brief: `Encuentra los objetos que un programa ya no puede usar.

- **pila**: una lista de bandejas, una por función en marcha. Cada bandeja es un diccionario: nombre de la variable → id del objeto que señala.
- **heap**: un diccionario: id del objeto → lista con los ids que señala.

Escribe:

- **flechas(pila, heap)**: un diccionario con cuántas flechas le llegan a cada objeto del heap, desde la pila y desde otros objetos. Si un objeto señala dos veces al mismo, son dos flechas.
- **basura(pila, heap)**: un **set** con los ids a los que **no se llega** saliendo de la pila.

No cambies la pila ni el heap. Puede haber miles de objetos en cadena.

~~~
pila = [{"x": "A"}, {"y": "A"}]
heap = {"A": ["B"], "B": [], "C": ["D"], "D": ["C"]}

flechas(pila, heap)  → {"A": 2, "B": 1, "C": 1, "D": 1}
basura(pila, heap)   → {"C", "D"}
~~~`,
    starter: `def flechas(pila, heap):
    pass


def basura(pila, heap):
    pass
`,
    solution: `def flechas(pila, heap):
    cuenta = {objeto: 0 for objeto in heap}
    for bandeja in pila:
        for objeto in bandeja.values():
            cuenta[objeto] += 1
    for senalados in heap.values():
        for objeto in senalados:
            cuenta[objeto] += 1
    return cuenta


def basura(pila, heap):
    por_mirar = [objeto for bandeja in pila for objeto in bandeja.values()]
    vivos = set()
    while por_mirar:
        objeto = por_mirar.pop()
        if objeto not in vivos:
            vivos.add(objeto)
            por_mirar.extend(heap[objeto])
    return set(heap) - vivos
`,
    checks: [
      [/\.values\s*\(|\.items\s*\(|for\s+\w+\s+in\s+\w+/, 'Recorres las bandejas', 'for objeto in bandeja.values():', 2],
      [/\bset\s*\(|\{\s*\w+\s+for\b/, 'Recuerdas los vivos con un set', 'vivos = set()', 2],
      [/\bin\b/, 'No visitas dos veces el mismo objeto', 'if objeto not in vivos:', 2],
    ],
    hints: [
      'En flechas, empieza con todos los objetos del heap a 0. Así también salen los que nadie señala.',
      'basura es un recorrido de grafo como el de BFS y DFS, pero con varias salidas: todas las variables de la pila.',
      'Usa una lista de pendientes y un while: con miles de objetos en cadena, la recursión no llega. Marca los vivos. Si vuelves a uno marcado, no lo mires otra vez: puede haber un ciclo.',
      'La basura es lo que hay en el heap y no está en vivos. Con sets, eso es una resta.',
    ],
    learn: ['Stack y heap', 'Recolector de basura', 'Ciclos de referencias'],
    search: ['garbage collector mark and sweep', 'python reference counting'],
  }),
  reto('co-5', 3, 'Repartir la CPU', {
    brief: `Eres el planificador del sistema operativo. **procesos** es una lista de tuplas **(nombre, llegada, duración)**, ordenada por llegada. Los nombres no se repiten, las duraciones son enteros mayores que 0 y cambiar de proceso no cuesta tiempo.

- **por_llegada(procesos)**: cada uno usa la CPU hasta terminar, en orden de llegada. Devuelve un diccionario nombre → momento en que **termina**.
- **por_turnos(procesos, quantum)**: lo mismo, pero por turnos. Si a un proceso le falta menos que el quantum, deja la CPU al terminar.
- **espera_media(procesos, fin)**: recibe uno de esos diccionarios. La espera de cada uno es fin − llegada − duración.

Si alguien llega durante un turno, o justo cuando acaba, entra en la cola **antes** que el que sale. Si no hay nadie, la CPU espera a que llegue el siguiente.

~~~
procesos = [("A", 0, 5), ("B", 1, 3), ("C", 2, 1)]
por_llegada(procesos)                              → {"A": 5, "B": 8, "C": 9}
por_turnos(procesos, 2)                            → {"A": 9, "B": 8, "C": 5}
espera_media([("A", 0, 2), ("B", 0, 2)], {"A": 2, "B": 4})  → 1.0
~~~`,
    starter: `from collections import deque


def por_llegada(procesos):
    pass


def por_turnos(procesos, quantum):
    pass


def espera_media(procesos, fin):
    pass
`,
    solution: `from collections import deque


def por_llegada(procesos):
    reloj = 0
    fin = {}
    for nombre, llegada, duracion in procesos:
        reloj = max(reloj, llegada) + duracion
        fin[nombre] = reloj
    return fin


def por_turnos(procesos, quantum):
    por_llegar = deque(procesos)
    cola = deque()
    falta = {}
    fin = {}
    reloj = 0

    def entran():
        while por_llegar and por_llegar[0][1] <= reloj:
            nombre, _, duracion = por_llegar.popleft()
            falta[nombre] = duracion
            cola.append(nombre)

    while por_llegar or cola:
        if not cola:
            reloj = max(reloj, por_llegar[0][1])
            entran()
        nombre = cola.popleft()
        rato = min(quantum, falta[nombre])
        reloj += rato
        falta[nombre] -= rato
        entran()
        if falta[nombre]:
            cola.append(nombre)
        else:
            fin[nombre] = reloj
    return fin


def espera_media(procesos, fin):
    esperas = [fin[nombre] - llegada - duracion for nombre, llegada, duracion in procesos]
    return sum(esperas) / len(esperas)
`,
    checks: [
      [/deque|\.pop\s*\(\s*0\s*\)|\[\s*1\s*:\s*\]/, 'Llevas una cola de listos', 'cola.append(nombre) al entrar y cola.popleft() al salir.', 2],
      [/\bmin\s*\(|if\s+[^\n]*quantum|quantum\s*[<>]/, 'El último turno puede ser más corto', 'rato = min(quantum, falta[nombre])', 2],
      [/\bmax\s*\(|(?:if|while)\s+[^\n]*[<>]|\+=\s*1\b/, 'La CPU espera si no hay nadie', 'Solo si la cola está vacía, el reloj salta a la próxima llegada.', 2],
    ],
    hints: [
      'En por_llegada, cada uno empieza cuando queda libre la CPU o cuando llega: lo que pase más tarde.',
      'En por_turnos lleva un reloj, una cola de nombres y cuánto le falta a cada uno.',
      'Después de cada turno sigue este orden: avanza el reloj, mete a los que ya llegaron y, si al que salía le falta algo, mételo al final.',
      'Si la cola está vacía y aún falta gente por llegar, mueve el reloj hasta la próxima llegada.',
    ],
    learn: ['Planificación', 'Round Robin', 'Tiempo de espera'],
    search: ['round robin scheduling ejemplo', 'planificación de procesos fcfs'],
  }),
  reto('co-6', 3, 'El banquero prudente', {
    brief: `Decide si se puede prestar un recurso sin riesgo de interbloqueo.

- **libres**: una lista con lo que queda de cada recurso. [1, 0] es una impresora y ningún escáner.
- **tiene**: proceso → lista con lo que ya usa de cada recurso.
- **necesita**: proceso → lista con lo que todavía le falta para terminar.

Escribe:

- **orden_seguro(libres, tiene, necesita)**: una lista con un orden en el que **todos** terminan, o **None** si no lo hay. Vale cualquier orden correcto.
- **se_puede_dar(libres, tiene, necesita, proceso, pide)**: **True** si hay libre lo que pide y, después de dárselo, el estado sigue siendo seguro. Nadie pide más de lo que necesita.

No cambies las listas ni los diccionarios que recibes.

~~~
tiene    = {"A": [1, 1], "B": [1, 1], "C": [1, 1]}
necesita = {"A": [2, 1], "B": [1, 0], "C": [1, 2]}

orden_seguro([1, 0], tiene, necesita)               → ["B", "A", "C"]
orden_seguro([0, 0], tiene, necesita)               → None
se_puede_dar([1, 0], tiene, necesita, "A", [1, 0])  → False
se_puede_dar([1, 0], tiene, necesita, "B", [1, 0])  → True
~~~`,
    starter: `def orden_seguro(libres, tiene, necesita):
    pass


def se_puede_dar(libres, tiene, necesita, proceso, pide):
    pass
`,
    solution: `def cabe(pedido, libres):
    return all(p <= l for p, l in zip(pedido, libres))


def orden_seguro(libres, tiene, necesita):
    libres = list(libres)
    faltan = list(tiene)
    orden = []
    while faltan:
        puede = next((p for p in faltan if cabe(necesita[p], libres)), None)
        if puede is None:
            return None
        libres = [l + t for l, t in zip(libres, tiene[puede])]
        faltan.remove(puede)
        orden.append(puede)
    return orden


def se_puede_dar(libres, tiene, necesita, proceso, pide):
    if not cabe(pide, libres):
        return False
    quedan = [l - p for l, p in zip(libres, pide)]
    tendria = {**tiene, proceso: [t + p for t, p in zip(tiene[proceso], pide)]}
    faltaria = {**necesita, proceso: [n - p for n, p in zip(necesita[proceso], pide)]}
    return orden_seguro(quedan, tendria, faltaria) is not None
`,
    checks: [
      [/<=|>=|<|>/, 'Comparas lo que necesita con lo libre', 'Compara número a número. Con las listas enteras no vale: en Python, [1, 5] <= [2, 0] es True.', 2],
      [/zip\s*\(|range\s*\(\s*len|enumerate/, 'Recorres todos los recursos', 'for n, l in zip(necesita[p], libres):', 2],
      [/def\s+se_puede_dar[\s\S]*\borden_seguro\s*\(/, 'Reutilizas orden_seguro', 'Imagina el préstamo y pregunta si el estado sigue siendo seguro.', 2],
    ],
    hints: [
      'Escribe primero una función pequeña que diga si un pedido cabe en lo libre, recurso por recurso.',
      'Cuando un proceso termina, suma a lo libre lo que TENÍA. No restes lo que necesitaba.',
      'Después de que termine uno, vuelve a mirar a todos los que faltan: alguno que antes no podía, ahora sí.',
      'En se_puede_dar haz copias: quita lo pedido de libres, súmalo a lo que tiene y réstalo de lo que necesita.',
      'dict(tiene) copia el diccionario, pero las listas de dentro siguen siendo las mismas. Para copiarlas también: {p: list(v) for p, v in tiene.items()}.',
    ],
    learn: ['Interbloqueo', 'Estado seguro', 'Algoritmo del banquero'],
    search: ['algoritmo del banquero', 'condiciones de coffman interbloqueo'],
  }),
  reto('co-7', 4, 'La tabla de páginas', {
    brief: `Traduce las direcciones de un proceso a sitios reales de la RAM.

- **traducir(direccion, tabla, tam)**: la dirección física. **tabla** es un diccionario página → marco y **tam** es el tamaño de una página. Si la página no está en la tabla, devuelve **None**.
- **paginas_para(necesita, tam)**: cuántas páginas hacen falta para esa cantidad de bytes y cuántos bytes **sobran**, en una tupla.
- **bajo_demanda(direcciones, marcos_libres, tam)**: el proceso empieza con la tabla vacía. Cuando toca una página nueva hay un fallo, y esa página recibe el **primer marco libre** de la lista. Devuelve una tupla: la tabla final y la cantidad de fallos. Siempre hay marcos suficientes.

No cambies la lista de marcos que recibes.

~~~
traducir(230, {0: 5, 1: 2, 2: 7}, 100)      → 730
traducir(310, {0: 5, 1: 2, 2: 7}, 100)      → None
paginas_para(10000, 4096)                   → (3, 2288)
bajo_demanda([10, 250, 30, 260], [4, 9], 100)  → ({0: 4, 2: 9}, 2)
~~~`,
    starter: `def traducir(direccion, tabla, tam):
    pass


def paginas_para(necesita, tam):
    pass


def bajo_demanda(direcciones, marcos_libres, tam):
    pass
`,
    solution: `def traducir(direccion, tabla, tam):
    pagina = direccion // tam
    desplazamiento = direccion % tam
    if pagina not in tabla:
        return None
    return tabla[pagina] * tam + desplazamiento


def paginas_para(necesita, tam):
    paginas = (necesita + tam - 1) // tam
    return paginas, paginas * tam - necesita


def bajo_demanda(direcciones, marcos_libres, tam):
    tabla = {}
    for direccion in direcciones:
        pagina = direccion // tam
        if pagina not in tabla:
            tabla[pagina] = marcos_libres[len(tabla)]
    return tabla, len(tabla)
`,
    checks: [
      [/\/\/|divmod/, 'Sacas la página con //', 'pagina = direccion // tam', 2],
      [/%|divmod/, 'Sacas el desplazamiento con %', 'desplazamiento = direccion % tam', 2],
      [/not\s+in|\.get\s*\(|\bin\b/, 'Miras si la página está en la tabla', 'if pagina not in tabla:', 2],
    ],
    hints: [
      'La página es la división entera y el desplazamiento es el resto.',
      'Cuidado con preguntar "if tabla.get(pagina)": el marco 0 existe y Python lo trata como falso.',
      'En paginas_para, divide y, si sobra algo, añade una página más.',
      'En bajo_demanda, el número de fallos es también cuántos marcos has repartido.',
    ],
    learn: ['Memoria virtual', 'Tabla de páginas', 'Fallo de página'],
    search: ['traducción de direcciones paginación', 'page fault que es'],
  }),
  reto('co-8', 5, 'Reto final: ¿a quién echamos?', {
    brief: `La RAM está llena y llega otra página. Simula las dos reglas y descubre algo raro.

- **fallos_fifo(paginas, marcos)**: cuántos fallos hay si sale la que **entró** hace más tiempo.
- **fallos_lru(paginas, marcos)**: cuántos fallos hay si sale la que lleva más tiempo **sin usarse**.
- **anomalia(paginas, maximo)**: con más marcos debería haber menos fallos, pero con FIFO no siempre pasa. Prueba de 2 a **maximo** marcos y devuelve la **primera** cantidad con la que FIFO falla **más** que con un marco menos. Si no hay ninguna, **None**.

La RAM empieza vacía y marcos es 1 o más. No cambies la lista de páginas.

~~~
fallos_fifo([1, 2, 3, 1, 4, 1], 3)  → 5
fallos_lru([1, 2, 3, 1, 4, 1], 3)   → 4
anomalia([1, 1, 2, 3], 3)           → None
~~~

Prueba **anomalia** con [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5]. Es el ejemplo más conocido.`,
    starter: `def fallos_fifo(paginas, marcos):
    pass


def fallos_lru(paginas, marcos):
    pass


def anomalia(paginas, maximo):
    pass
`,
    solution: `def fallos_fifo(paginas, marcos):
    ram = []
    fallos = 0
    for pagina in paginas:
        if pagina not in ram:
            fallos += 1
            if len(ram) == marcos:
                ram.pop(0)
            ram.append(pagina)
    return fallos


def fallos_lru(paginas, marcos):
    ram = []
    fallos = 0
    for pagina in paginas:
        if pagina in ram:
            ram.remove(pagina)
        else:
            fallos += 1
            if len(ram) == marcos:
                ram.pop(0)
        ram.append(pagina)
    return fallos


def anomalia(paginas, maximo):
    for marcos in range(2, maximo + 1):
        if fallos_fifo(paginas, marcos) > fallos_fifo(paginas, marcos - 1):
            return marcos
    return None
`,
    checks: [
      [/len\s*\(/, 'Sabes cuándo está llena la RAM', 'if len(ram) == marcos:', 2],
      [/\bin\b/, 'Miras si la página ya está', 'if pagina not in ram:', 2],
      [/def\s+anomalia[\s\S]*\bfallos_fifo\s*\(/, 'Reutilizas fallos_fifo', 'Compara fallos_fifo(paginas, m) con fallos_fifo(paginas, m - 1).', 2],
    ],
    hints: [
      'Guarda las páginas en una lista. La primera es la próxima en salir y las nuevas van al final.',
      'En FIFO, un acierto no cambia nada. En LRU, un acierto mueve la página al final.',
      'Echa a una página solo si hay un fallo y la RAM está llena.',
      'En anomalia, el rango tiene que incluir maximo: range(2, maximo + 1).',
    ],
    learn: ['FIFO y LRU', 'Fallos de página', 'Anomalía de Belady'],
    search: ['anomalía de belady', 'page replacement algorithms'],
  }),
];

module.exports = { tracks, challenges };
