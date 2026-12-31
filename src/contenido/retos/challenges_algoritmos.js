// Ingeniería de Software, módulo 2: estructuras y algoritmos a mano. Una ruta de la Parte 6.
// Todo es Python y se corrige ejecutándolo (pruebas/tests_algoritmos.js).

const tracks = [{
  id: 'algoritmos', part: 6, name: 'Estructuras y algoritmos a mano', lang: 'python', color: '#F472B6',
  blurb: 'Big O, mergesort, listas enlazadas, colas, tablas hash, árboles, BFS y DFS. El segundo módulo de Ingeniería de Software.',
  levels: { 1: 'Contar y ordenar', 2: 'Nodos', 3: 'Buscar rápido', 4: 'Grafos', 5: 'Mini parcial' },
}];

const reto = (id, level, title, resto) => ({ id, track: 'algoritmos', level, title, ...resto });

const challenges = [
  reto('ea-1', 1, '¿Cuántos pasos da?', {
    brief: `Antes de escribir un algoritmo rápido hay que saber contar pasos.

- **vueltas(n)**: cuántas veces se ejecuta **paso()** en este código. Calcúlalo con una **fórmula**, sin bucles: tiene que contestar al instante con n = 1.000.000.000.

~~~
for i in range(n):
    for j in range(i):
        paso()
~~~

- **mitades(n)**: cuántas veces puedes partir n por la mitad, con división entera, hasta llegar a 1. n es 1 o más.
- **primer_repetido(lista)**: recorre la lista de izquierda a derecha y devuelve el primer elemento que **ya había salido antes**. Si no hay ninguno, devuelve **None**. Hazlo en O(n).

~~~
vueltas(4)                        → 6
mitades(16)                       → 4
primer_repetido([3, 5, 2, 5, 3])  → 5
~~~`,
    starter: `def vueltas(n):
    pass


def mitades(n):
    pass


def primer_repetido(lista):
    pass
`,
    solution: `def vueltas(n):
    return n * (n - 1) // 2


def mitades(n):
    cortes = 0
    while n > 1:
        n //= 2
        cortes += 1
    return cortes


def primer_repetido(lista):
    vistos = set()
    for x in lista:
        if x in vistos:
            return x
        vistos.add(x)
    return None
`,
    checks: [
      [/\*[\s\S]*?\/\/\s*2|\/\/\s*2[\s\S]*?\*/, 'Usas la fórmula', 'La suma 0 + 1 + … + (n − 1) es n * (n - 1) // 2.', 2],
      [/\/\/=?\s*2|bit_length|log2|>>=?\s*1/, 'Partes por la mitad', 'n //= 2 deja la mitad entera.', 2],
      [/\bset\s*\(|\{\s*\}|\bdict\s*\(/, 'Recuerdas lo visto con un set', 'Preguntar en un set cuesta O(1) de media. En una lista, O(n).', 3],
      [/\bin\b/, 'Preguntas si ya salió', 'if x in vistos:'],
    ],
    hints: [
      'Con n = 4, el bucle de dentro da 0, 1, 2 y 3 vueltas: 6 en total.',
      'En mitades, repite mientras n sea mayor que 1 y cuenta cada corte.',
      'En primer_repetido, primero pregunta si x está en vistos y después lo guardas.',
      'Un set vacío se escribe set(). Con {} creas un diccionario.',
    ],
    learn: ['Contar pasos', 'Big O', 'Set para buscar en O(1)'],
    search: ['notación big o ejemplos', 'python set membership time complexity'],
  }),
  reto('ea-2', 1, 'Mergesort: ordenar partiendo', {
    brief: `Ordena de menor a mayor sin usar **sorted**, **.sort()**, **heapq** ni **bisect**.

- **mezclar(a, b)**: recibe dos listas **ya ordenadas** y devuelve una lista nueva con todo, ordenada. En un empate va primero el de **a**.
- **ordenar(lista)**: aplica mergesort. Parte por la mitad, ordena cada mitad con esta misma función y mezcla.

Devuelve listas nuevas: no cambies las que recibes.

~~~
mezclar([1, 4], [2, 3, 9])  → [1, 2, 3, 4, 9]
ordenar([5, 1, 4, 1])       → [1, 1, 4, 5]
ordenar([])                 → []
~~~`,
    starter: `def mezclar(a, b):
    salida = []
    return salida


def ordenar(lista):
    pass
`,
    solution: `def mezclar(a, b):
    salida = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            salida.append(a[i])
            i += 1
        else:
            salida.append(b[j])
            j += 1
    return salida + a[i:] + b[j:]


def ordenar(lista):
    if len(lista) <= 1:
        return list(lista)
    medio = len(lista) // 2
    return mezclar(ordenar(lista[:medio]), ordenar(lista[medio:]))
`,
    checks: [
      [/\/\/\s*2|>>\s*1/, 'Partes por la mitad', 'medio = len(lista) // 2', 2],
      [/def\s+ordenar[\s\S]*\bordenar\s*\([\s\S]*\bordenar\s*\(/, 'Ordenas cada mitad con la misma función', 'ordenar(lista[:medio]) y ordenar(lista[medio:])', 2],
      [/def\s+ordenar[\s\S]*\bmezclar\s*\(|\bmezclar\s*\([\s\S]*def\s+mezclar/, 'Reutilizas mezclar', 'return mezclar(izquierda, derecha)', 2],
    ],
    hints: [
      'En mezclar lleva dos posiciones, una en cada lista. Avanza solo la que acabas de usar.',
      'Cuando una lista se acaba, lo que queda de la otra ya está ordenado: añádelo entero.',
      'El caso base de ordenar es una lista de 0 o 1 elementos.',
      'Para que el empate lo gane a, compara con <= y no con <.',
    ],
    learn: ['Divide y vencerás', 'Recursión', 'Orden estable'],
    search: ['mergesort paso a paso', 'python list slicing'],
  }),
  reto('ea-3', 2, 'Una lista hecha con nodos', {
    brief: `Construye una lista enlazada. El molde **Nodo** ya está hecho. **self.primero** señala al primer nodo, o es **None** si la lista está vacía.

Completa en la clase **Lista**:

- **al_principio(valor)**: añade un nodo delante de todos.
- **a_lista()**: devuelve una lista de Python con los valores, en orden.
- **quitar(valor)**: quita el **primer** nodo con ese valor. Devuelve **True** si lo quitó y **False** si no estaba.
- **invertir()**: da la vuelta a la lista girando las flechas. **No crees nodos nuevos** ni cambies los valores.

~~~
l = Lista()
l.al_principio("café"); l.al_principio("leche"); l.al_principio("pan")
l.a_lista()        → ["pan", "leche", "café"]
l.quitar("leche")  → True
l.invertir()
l.a_lista()        → ["café", "pan"]
~~~`,
    starter: `class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente


class Lista:
    def __init__(self):
        self.primero = None

    def al_principio(self, valor):
        pass

    def a_lista(self):
        pass

    def quitar(self, valor):
        pass

    def invertir(self):
        pass
`,
    solution: `class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente


class Lista:
    def __init__(self):
        self.primero = None

    def al_principio(self, valor):
        self.primero = Nodo(valor, self.primero)

    def a_lista(self):
        valores = []
        actual = self.primero
        while actual is not None:
            valores.append(actual.valor)
            actual = actual.siguiente
        return valores

    def quitar(self, valor):
        anterior = None
        actual = self.primero
        while actual is not None:
            if actual.valor == valor:
                if anterior is None:
                    self.primero = actual.siguiente
                else:
                    anterior.siguiente = actual.siguiente
                return True
            anterior = actual
            actual = actual.siguiente
        return False

    def invertir(self):
        anterior = None
        actual = self.primero
        while actual is not None:
            siguiente = actual.siguiente
            actual.siguiente = anterior
            anterior = actual
            actual = siguiente
        self.primero = anterior
`,
    checks: [
      [/self\.primero\s*=\s*(?!None)/, 'Cambias el primero', 'self.primero = Nodo(valor, self.primero)', 2],
      [/\bwhile\b|\bfor\b/, 'Recorres los nodos', 'while actual is not None:', 2],
      [/=\s*\w+(?:\.\w+)*\.siguiente/, 'Saltas al siguiente', 'actual = actual.siguiente', 2],
      [/\.siguiente\s*=\s*(?!siguiente\b)|\.siguiente\s*,/, 'Giras las flechas', 'actual.siguiente = anterior', 2],
    ],
    hints: [
      'al_principio cabe en una línea: el nodo nuevo señala al que era primero, y pasa a ser el primero.',
      'Para quitar necesitas recordar el nodo anterior. Si no hay anterior, cambia self.primero.',
      'Al invertir, guarda actual.siguiente antes de cambiarla. Si no, pierdes el resto.',
      'Cuando termines de invertir, el primero nuevo es el último que visitaste.',
    ],
    learn: ['Nodos y flechas', 'Lista enlazada', 'Invertir sin copiar'],
    search: ['lista enlazada python', 'reverse linked list visual'],
  }),
  reto('ea-4', 2, 'La fila del banco', {
    brief: `Una **cola**: sale primero quien llegó primero. Hazla con nodos y con dos flechas, para que entrar y salir cueste siempre lo mismo, haya 3 personas o un millón.

Completa la clase **Cola**:

- **self.primero** y **self.ultimo**: los dos extremos. Son **None** si la cola está vacía.
- **entrar(valor)**: añade al final, sin recorrer la cola.
- **salir()**: quita el primero y devuelve su valor. Si está vacía, lanza **IndexError**.
- **len(cola)**: cuántos hay. Python llama a **__len__** cuando escribes len(cola).

No uses listas de Python ni **deque** por dentro.

~~~
c = Cola()
c.entrar("Ana"); c.entrar("Beto")
len(c)     → 2
c.salir()  → "Ana"
~~~`,
    starter: `class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente


class Cola:
    def __init__(self):
        self.primero = None
        self.ultimo = None
        self.cuantos = 0

    def entrar(self, valor):
        pass

    def salir(self):
        pass

    def __len__(self):
        pass
`,
    solution: `class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor = valor
        self.siguiente = siguiente


class Cola:
    def __init__(self):
        self.primero = None
        self.ultimo = None
        self.cuantos = 0

    def entrar(self, valor):
        nuevo = Nodo(valor)
        if self.ultimo is None:
            self.primero = nuevo
        else:
            self.ultimo.siguiente = nuevo
        self.ultimo = nuevo
        self.cuantos += 1

    def salir(self):
        if self.primero is None:
            raise IndexError("La cola está vacía")
        valor = self.primero.valor
        self.primero = self.primero.siguiente
        if self.primero is None:
            self.ultimo = None
        self.cuantos -= 1
        return valor

    def __len__(self):
        return self.cuantos
`,
    checks: [
      [/self\.ultimo\s*=\s*(?!None)/, 'Mueves el último', 'self.ultimo = nuevo', 2],
      [/raise\s+IndexError/, 'Avisas si está vacía', 'raise IndexError("La cola está vacía")', 2],
      [/self\.primero\s*=\s*self\.primero\.siguiente|self\.primero\s*=\s*\w+\.siguiente/, 'Avanzas el primero', 'self.primero = self.primero.siguiente', 2],
    ],
    hints: [
      'Al entrar hay dos casos: si la cola está vacía, el nuevo es primero y último a la vez.',
      'Si no está vacía, el que era último señala al nuevo, y el nuevo pasa a ser el último.',
      'Guarda el valor antes de mover primero.',
      'Si sale el único que había, ultimo también tiene que quedar en None.',
    ],
    learn: ['Cola', 'Dos extremos', 'Casos borde'],
    search: ['cola con nodos python', 'fifo queue linked list'],
  }),
  reto('ea-5', 3, 'Tu propio diccionario', {
    brief: `Haz una tabla hash. Cada cubo es una lista de parejas **(clave, valor)**.

Completa la clase **Tabla**:

- **self.cubos**: la lista de cubos. Empieza con 8.
- **poner(clave, valor)**: guarda la pareja. Si la clave ya estaba, cambia su valor.
- **obtener(clave, si_no=None)**: devuelve el valor, o **si_no** si la clave no está.
- **quitar(clave)**: devuelve **True** si la quitó y **False** si no estaba.
- **len(tabla)**: cuántas parejas hay.
- **Crecer:** si después de poner hay **más parejas que cubos**, duplica el número de cubos y recoloca todas las parejas.

El cubo de una clave es **hash(clave) % número de cubos**. No uses diccionarios por dentro.

~~~
t = Tabla()
t.poner("pan", 2); t.poner("pan", 5)
t.obtener("pan")      → 5
len(t)                → 1
t.obtener("miel", 0)  → 0
~~~`,
    starter: `class Tabla:
    def __init__(self):
        self.cubos = [[] for _ in range(8)]
        self.cuantas = 0

    def poner(self, clave, valor):
        pass

    def obtener(self, clave, si_no=None):
        pass

    def quitar(self, clave):
        pass

    def __len__(self):
        return self.cuantas
`,
    solution: `class Tabla:
    def __init__(self):
        self.cubos = [[] for _ in range(8)]
        self.cuantas = 0

    def _cubo(self, clave):
        return self.cubos[hash(clave) % len(self.cubos)]

    def poner(self, clave, valor):
        cubo = self._cubo(clave)
        for i, (c, _) in enumerate(cubo):
            if c == clave:
                cubo[i] = (clave, valor)
                return
        cubo.append((clave, valor))
        self.cuantas += 1
        if self.cuantas > len(self.cubos):
            self._crecer()

    def _crecer(self):
        parejas = [p for cubo in self.cubos for p in cubo]
        self.cubos = [[] for _ in range(len(self.cubos) * 2)]
        for clave, valor in parejas:
            self._cubo(clave).append((clave, valor))

    def obtener(self, clave, si_no=None):
        for c, valor in self._cubo(clave):
            if c == clave:
                return valor
        return si_no

    def quitar(self, clave):
        cubo = self._cubo(clave)
        for i, (c, _) in enumerate(cubo):
            if c == clave:
                del cubo[i]
                self.cuantas -= 1
                return True
        return False

    def __len__(self):
        return self.cuantas
`,
    checks: [
      [/hash\s*\(\s*\w+\s*\)\s*%/, 'Calculas el cubo', 'hash(clave) % len(self.cubos)', 2],
      [/len\s*\(\s*self\.cubos\s*\)\s*\*\s*2|2\s*\*\s*len\s*\(\s*self\.cubos\s*\)|\*\s*2|2\s*\*|\*=\s*2/, 'Duplicas los cubos', 'range(len(self.cubos) * 2)', 2],
      [/==\s*\w+/, 'Comparas la clave dentro del cubo', 'if c == clave: dos claves distintas pueden compartir cubo.', 2],
    ],
    hints: [
      'Escribe un método aparte, def _cubo(self, clave), que devuelva el cubo de una clave. Desde los demás se llama self._cubo(clave).',
      'En poner, primero busca la clave en su cubo. Solo si no está, añade la pareja y suma 1.',
      'Para crecer, saca todas las parejas a una lista, crea los cubos nuevos y vuelve a colocarlas. El resto cambia.',
      'Un valor guardado puede ser None o 0. Compara claves, no preguntes si el valor "existe".',
    ],
    learn: ['Función hash y resto', 'Colisiones', 'Factor de carga'],
    search: ['tabla hash encadenamiento', 'python hash function'],
  }),
  reto('ea-6', 3, 'El árbol que adivina', {
    brief: `Un árbol binario de búsqueda: a la izquierda lo menor, a la derecha lo mayor. El árbol vacío es **None**.

- **insertar(raiz, valor)**: añade el valor y devuelve la raíz. Si ya estaba, no cambia nada.
- **contiene(raiz, valor)**: True o False. Baja por **una sola** rama en cada paso.
- **en_orden(raiz)**: lista con los valores de menor a mayor, recorriendo izquierda, nodo y derecha. Sin **sorted**.
- **altura(raiz)**: cuántos niveles tiene. El vacío mide 0 y un solo nodo mide 1.

~~~
raiz = None
for v in [50, 30, 70, 20]:
    raiz = insertar(raiz, v)

en_orden(raiz)      → [20, 30, 50, 70]
contiene(raiz, 70)  → True
altura(raiz)        → 3
~~~`,
    starter: `class NodoArbol:
    def __init__(self, valor):
        self.valor = valor
        self.izq = None
        self.der = None


def insertar(raiz, valor):
    pass


def contiene(raiz, valor):
    pass


def en_orden(raiz):
    pass


def altura(raiz):
    pass
`,
    solution: `class NodoArbol:
    def __init__(self, valor):
        self.valor = valor
        self.izq = None
        self.der = None


def insertar(raiz, valor):
    if raiz is None:
        return NodoArbol(valor)
    if valor < raiz.valor:
        raiz.izq = insertar(raiz.izq, valor)
    elif valor > raiz.valor:
        raiz.der = insertar(raiz.der, valor)
    return raiz


def contiene(raiz, valor):
    if raiz is None:
        return False
    if valor == raiz.valor:
        return True
    return contiene(raiz.izq if valor < raiz.valor else raiz.der, valor)


def en_orden(raiz):
    if raiz is None:
        return []
    return en_orden(raiz.izq) + [raiz.valor] + en_orden(raiz.der)


def altura(raiz):
    if raiz is None:
        return 0
    return 1 + max(altura(raiz.izq), altura(raiz.der))
`,
    checks: [
      [/is\s+None|if\s+not\s+\w+|is\s+not\s+None|while\s+\w+\s*:/, 'Tratas el árbol vacío', 'if raiz is None:', 2],
      [/valor\s*[<>]|[<>]=?\s*valor/, 'Decides el lado comparando', 'if valor < raiz.valor:', 2],
      [/\bmax\s*\(|>/, 'Te quedas con el lado más alto', '1 + max(altura(raiz.izq), altura(raiz.der))'],
    ],
    hints: [
      'El caso base de las cuatro funciones es el mismo: raiz is None.',
      'insertar devuelve la raíz. Por eso se escribe raiz.izq = insertar(raiz.izq, valor).',
      'contiene no mira los dos lados: si el valor es menor, solo puede estar a la izquierda.',
      'La altura de un nodo es 1 más la del hijo más alto.',
    ],
    learn: ['Árbol binario de búsqueda', 'Recorrido en orden', 'Altura'],
    search: ['árbol binario de búsqueda python', 'binary search tree visualization'],
  }),
  reto('ea-7', 4, 'La ruta con menos transbordos', {
    brief: `Un mapa del metro es un diccionario: cada estación con la lista de sus vecinas. Todas las estaciones aparecen como clave.

- **distancias(grafo, inicio)**: diccionario con cuántos tramos hay, como mínimo, desde el inicio hasta cada estación **a la que se puede llegar**. El inicio está a 0. Es un trabajo para **BFS**.
- **camino(grafo, inicio, fin)**: lista de estaciones del camino con **menos tramos**, con los dos extremos. Si inicio y fin son la misma, la lista tiene solo esa estación. Si no se puede llegar, **None**.
- **a_fondo(grafo, inicio)**: lista de estaciones en el orden de **DFS**, con las vecinas en el orden en que están escritas.

No cambies el diccionario que recibes.

~~~
metro = {"A": ["B", "C"], "B": ["A", "D"], "C": ["A"], "D": ["B"], "E": []}

distancias(metro, "A")   → {"A": 0, "B": 1, "C": 1, "D": 2}
camino(metro, "C", "D")  → ["C", "A", "B", "D"]
a_fondo(metro, "A")      → ["A", "B", "D", "C"]
~~~`,
    starter: `from collections import deque


def distancias(grafo, inicio):
    pass


def camino(grafo, inicio, fin):
    pass


def a_fondo(grafo, inicio):
    pass
`,
    solution: `from collections import deque


def distancias(grafo, inicio):
    pasos = {inicio: 0}
    cola = deque([inicio])
    while cola:
        actual = cola.popleft()
        for vecina in grafo[actual]:
            if vecina not in pasos:
                pasos[vecina] = pasos[actual] + 1
                cola.append(vecina)
    return pasos


def camino(grafo, inicio, fin):
    desde = {inicio: None}
    cola = deque([inicio])
    while cola:
        actual = cola.popleft()
        for vecina in grafo[actual]:
            if vecina not in desde:
                desde[vecina] = actual
                cola.append(vecina)
    if fin not in desde:
        return None
    ruta = []
    while fin is not None:
        ruta.append(fin)
        fin = desde[fin]
    return ruta[::-1]


def a_fondo(grafo, inicio):
    orden = []

    def visitar(estacion):
        orden.append(estacion)
        for vecina in grafo[estacion]:
            if vecina not in orden:
                visitar(vecina)

    visitar(inicio)
    return orden
`,
    checks: [
      [/popleft\s*\(|\.pop\s*\(\s*0\s*\)|\[\s*1\s*:\s*\]|for\s+\w+\s+in\s+(?:cola|capa|actuales|nivel|frontera)/, 'Sacas del principio de la cola', 'cola.popleft()', 2],
      [/not\s+in\b/, 'No repites estaciones', 'if vecina not in pasos:', 2],
      [/\+\s*1|\+=\s*1/, 'Sumas un tramo', 'pasos[vecina] = pasos[actual] + 1', 2],
      [/\[::-1\]|reversed\s*\(|\.reverse\s*\(|insert\s*\(\s*0|appendleft|\+\s*\[/, 'Reconstruyes el camino', 'Guarda desde dónde llegaste y vuelve atrás desde el final.', 2],
    ],
    hints: [
      'El mismo diccionario de distancias sirve para saber quién está visitado.',
      'Marca la vecina al meterla en la cola, no al sacarla.',
      'Para el camino, guarda desde quién llegaste a cada estación. Después ve del fin al inicio y dale la vuelta.',
      'En a_fondo, una función dentro de otra puede usar la lista orden de fuera.',
    ],
    learn: ['BFS con cola', 'Camino más corto sin pesos', 'DFS con recursión'],
    search: ['bfs vs dfs', 'python deque popleft'],
  }),
  reto('ea-8', 5, 'Reto final: ¿en qué semestre?', {
    brief: `Una carrera es un diccionario: cada materia con la lista de las que hay que **aprobar antes**. Todas las materias aparecen como clave.

- **tiene_ciclo(requisitos)**: True si hay materias imposibles de ver porque se piden unas a otras en círculo.
- **semestres(requisitos)**: diccionario con el **primer semestre** en que se puede ver cada materia. Sin requisitos, es el 1. Si no, es el siguiente al semestre **más alto** de sus requisitos. Si hay un ciclo, devuelve **None**.

~~~
carrera = {
    "Cálculo 1": [],
    "Programación": [],
    "Cálculo 2": ["Cálculo 1"],
    "Algoritmos": ["Programación", "Cálculo 2"],
}
tiene_ciclo(carrera)                → False
semestres(carrera)["Algoritmos"]    → 3
semestres({"A": ["B"], "B": ["A"]}) → None
~~~

Que dos materias pidan la misma **no** es un ciclo.

No cambies el diccionario que recibes. Tampoco calcules dos veces la misma materia: con 80 encadenadas tiene que contestar enseguida.`,
    starter: `def tiene_ciclo(requisitos):
    pass


def semestres(requisitos):
    pass
`,
    solution: `def tiene_ciclo(requisitos):
    en_curso, terminadas = set(), set()

    def visitar(materia):
        if materia in terminadas:
            return False
        if materia in en_curso:
            return True
        en_curso.add(materia)
        for previa in requisitos[materia]:
            if visitar(previa):
                return True
        en_curso.remove(materia)
        terminadas.add(materia)
        return False

    return any(visitar(m) for m in requisitos)


def semestres(requisitos):
    if tiene_ciclo(requisitos):
        return None
    listas = {}

    def semestre(materia):
        if materia not in listas:
            listas[materia] = 1 + max([semestre(p) for p in requisitos[materia]], default=0)
        return listas[materia]

    for m in requisitos:
        semestre(m)
    return listas
`,
    checks: [
      [/tiene_ciclo\s*\([\s\S]*tiene_ciclo\s*\(/, 'Reutilizas tiene_ciclo', 'if tiene_ciclo(requisitos): return None', 2],
      [/\bfor\s+\w+\s+in\s+(?:requisitos|\w+)/, 'Miras los requisitos de cada materia', 'for previa in requisitos[materia]:', 2],
      [/\bmax\s*\(|>/, 'Te quedas con el más alto', '1 + max(semestres de sus requisitos)', 2],
      [/set\s*\(|\{|\[\s*\]/, 'Apuntas lo que ya miraste', 'Distingue lo que está en curso de lo terminado.', 2],
    ],
    hints: [
      'Usa DFS con tres estados: sin visitar, en curso y terminada.',
      'Si llegas a una materia en curso, diste la vuelta. Si está terminada, no pasa nada.',
      'Empieza una visita desde cada materia: el ciclo puede estar lejos de la primera.',
      'Dentro del for, no devuelvas lo que diga el primer requisito: if visitar(previa): return True, y al terminar el for, False.',
      'max de una lista vacía da error. max(lista, default=0) devuelve 0.',
    ],
    learn: ['Ciclos en un grafo dirigido', 'Dependencias', 'Recursión con memoria'],
    search: ['detectar ciclo grafo dirigido dfs', 'topological sort'],
  }),
];

module.exports = { tracks, challenges };
