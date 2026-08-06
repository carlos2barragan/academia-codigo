// El recorrido "Mira → Entiende → Practica guiado" de los retos de estructuras y diseño (est-1 a est-6).
// Todo usa un ejemplo PARECIDO al reto, nunca su solución. En Python los pasos salen de ejecutar el ejemplo
// (npm run trazas); en est-6, que es un documento, van a mano.

module.exports = {
  'est-1': {
    corto: 'La pila',
    min: 9,
    ejemplos: ['(p := Pila()).esta_vacia()', 'p.push("a")', 'p.push("b")', 'p.peek()', 'p.pop()', 'len(p)'],
    video: [
      {
        titulo: 'La idea: una pila de platos',
        codigo: `platos = []
platos.append("rojo")
platos.append("azul")

platos[-1]      # "azul": mirar el de arriba
platos.pop()    # "azul": sale el último que entró
platos          # ["rojo"]`,
        subtitulos: [
          'En una pila de platos solo tocas el de arriba.',
          'El último que entra es el primero que sale (se dice LIFO).',
          'append pone encima, pop saca de arriba y [-1] mira sin sacar.',
        ],
      },
      {
        titulo: 'Guardar la lista dentro de una clase',
        codigo: `class Historial:
    def __init__(self):
        self._paginas = []        # cada objeto, su lista

    def visitar(self, pagina):
        self._paginas.append(pagina)`,
        subtitulos: [
          'Una clase es el molde para fabricar objetos.',
          '__init__ se ejecuta solo al crear el objeto.',
          'self es "este objeto": todo método lo recibe primero.',
          'El guion bajo de _paginas avisa: es interno, no lo toques desde fuera.',
        ],
      },
      {
        titulo: 'Vacío, tamaño y errores',
        codigo: `    def volver(self):
        if not self._paginas:      # lista vacía
            raise IndexError("no hay página a la que volver")
        return self._paginas.pop()

    def __len__(self):
        return len(self._paginas)  # permite len(historial)`,
        subtitulos: [
          'not lista es True cuando la lista está vacía.',
          'raise lanza un error con un mensaje claro.',
          '__len__ es un nombre especial: hace que len() funcione con tu objeto.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `[].pop()             # IndexError: pop from empty list

def push(x):         # mal: falta self
def push(self, x):   # bien

lista.pop(0)         # mal: saca el primero, no el último`,
        subtitulos: [
          'El error más común: no pensar en la pila vacía.',
          'Compruébalo tú y da un mensaje que se entienda.',
          'pop(0) saca por el otro lado: eso sería una cola, no una pila.',
        ],
      },
    ],
    traza: {
      codigo: `class Historial:
    def __init__(self):
        self.paginas = []
    def visitar(self, p):
        self.paginas.append(p)
    def volver(self):
        return self.paginas.pop()

h = Historial()
h.visitar("inicio")
h.visitar("fotos")
print(h.volver())
print(h.paginas)`,
      notas: {
        9: 'Se crea un historial.',
        3: 'Al crearlo, recibe su lista vacía.',
        10: 'Visitas la página de inicio.',
        11: 'Después, las fotos.',
        5: 'La página se pone encima de las anteriores.',
        12: 'Vuelves atrás y se imprime la página que sale.',
        7: 'pop saca la última que entró y la entrega.',
        13: 'Se enseña lo que queda.',
        fin: 'Fin. Salió "fotos", la última en entrar.',
      },
    },
    quiz: {
      pregunta: '¿Cuántas páginas quedan en el historial?',
      expr: 'len(h.paginas)',
      opciones: ['1', '0', '2'],
      correcta: 0,
      porque: [
        'Eso es: entraron 2 y volver sacó una.',
        'Solo se llamó a volver una vez.',
        'pop no solo mira: saca el elemento de la lista.',
      ],
    },
    guiado: {
      enunciado: 'Completa **Deshacer**, la memoria del botón "deshacer" de un editor.',
      codigo: `class Deshacer:
    def __init__(self):
        self._cambios = []

    def anotar(self, cambio):
        self._cambios.___(cambio)

    def deshacer(self):
        if ___ self._cambios:
            raise ___("no hay nada que deshacer")
        return self._cambios.___()

    def ultimo(self):
        return self._cambios[___]

    def ___(self):
        return len(self._cambios)

d = Deshacer()
d.anotar("negrita")
d.anotar("color")`,
      huecos: [
        { ok: ['append'], pista: 'El método de lista que pone al final.' },
        { ok: ['not'], pista: 'La palabra que, delante de una lista vacía, da True.' },
        { ok: ['IndexError'], pista: 'El error de pedir una posición que no existe.' },
        { ok: ['pop'], pista: 'El método que saca el último.' },
        { ok: ['-1', 'len(self._cambios)-1'], pista: 'El índice del último elemento, contando desde el final.' },
        { ok: ['__len__'], pista: 'El nombre especial que usa len(): dos guiones bajos a cada lado.' },
      ],
      comprueba: 'len(d) == 2 and d.ultimo() == "color" and d.deshacer() == "color" and len(d) == 1',
    },
  },

  'est-2': {
    corto: 'Búsqueda binaria',
    min: 9,
    ejemplos: ['busqueda_binaria([1, 3, 5, 7, 9], 7)', 'busqueda_binaria([1, 3, 5, 7, 9], 4)', 'busqueda_binaria([], 1)'],
    video: [
      {
        titulo: 'La idea: adivina el número',
        codigo: `# pienso un número del 1 al 100
# dices 50 -> "es mayor"   (fuera del 1 al 50)
# dices 75 -> "es menor"   (fuera del 75 al 100)
# dices 62 -> ...`,
        subtitulos: [
          'Preguntando siempre por el del medio, cada respuesta descarta la mitad.',
          'Entre un millón de números bastan unas 20 preguntas.',
          'Solo funciona si los datos están ordenados.',
        ],
      },
      {
        titulo: 'Dos marcas y el medio',
        codigo: `edades = [8, 12, 15, 21, 30, 44, 60]

lo, hi = 0, len(edades) - 1    # 0 y 6
mid = (lo + hi) // 2           # 3
edades[mid]                    # 21`,
        subtitulos: [
          'lo y hi marcan la primera y la última posición donde aún puede estar.',
          'mid es la posición del medio.',
          '// divide sin decimales, porque las posiciones son números enteros.',
        ],
      },
      {
        titulo: 'Mover una marca',
        codigo: `# busco 44 y en el medio hay 21 (se quedó corto)
lo = mid + 1      # sigo por la derecha

# busco 12 y en el medio hay 21 (se pasó)
hi = mid - 1      # sigo por la izquierda`,
        subtitulos: [
          'El del medio ya lo miraste: por eso +1 o -1.',
          'Se repite mientras lo <= hi, es decir, mientras queden candidatos.',
          'Si las marcas se cruzan, no está. El reto avisa de eso con -1.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `while lo < hi:     # mal: se salta el último candidato
while lo <= hi:    # bien

lo = mid           # mal: puede repetirse para siempre
lo = mid + 1       # bien`,
        subtitulos: [
          'El error más común: equivocarse por uno en las marcas.',
          'Cuando lo y hi coinciden todavía queda un elemento por mirar.',
          'Sin el +1 o el -1, el bucle puede no terminar nunca.',
        ],
      },
    ],
    traza: {
      codigo: `secreto = 13
lo, hi = 1, 20
while lo <= hi:
    mid = (lo + hi) // 2
    if mid == secreto:
        break
    if mid < secreto:
        lo = mid + 1
    else:
        hi = mid - 1
print(mid)`,
      notas: {
        1: 'El número que hay que adivinar.',
        2: 'Al principio puede ser cualquiera del 1 al 20.',
        3: '¿Quedan candidatos? Entonces otra vuelta.',
        4: 'Se prueba el del medio.',
        5: '¿Acertó?',
        6: 'Acertó: break sale del bucle.',
        7: '¿Se quedó corto?',
        8: 'Se quedó corto: todo lo de la izquierda queda descartado.',
        10: 'Se pasó: todo lo de la derecha queda descartado.',
        11: 'Enseña el número encontrado.',
        fin: 'Fin. Probó 10, 15, 12 y 13: cuatro intentos.',
      },
    },
    quiz: {
      pregunta: 'En [2, 4, 6, 8, 10] buscas el 10 y en el medio está el 6. ¿Qué haces?',
      opciones: ['hi = mid - 1', 'lo = mid + 1', 'Devolver -1'],
      correcta: 1,
      porque: [
        'Eso descartaría la derecha, justo donde está el 10.',
        'Eso es: 6 es menor que 10, así que solo queda mirar a la derecha.',
        'Todavía quedan candidatos: el 8 y el 10.',
      ],
    },
    guiado: {
      enunciado: 'Completa **adivina(secreto)**: devuelve cuántos intentos necesita para acertar un número del 1 al 100, o -1 si no está.',
      codigo: `def adivina(secreto):
    lo, hi = 1, 100
    intentos = 0
    while lo ___ hi:
        mid = (lo + hi) ___ 2
        intentos += 1
        if mid == secreto:
            return intentos
        if mid < secreto:
            lo = mid ___ 1
        else:
            hi = mid ___ 1
    return ___`,
      huecos: [
        { ok: ['<='], pista: 'Cuando las dos marcas coinciden aún hay que mirar.' },
        { ok: ['//'], pista: 'La división que no deja decimales.' },
        { ok: ['+'], pista: 'Para saltar justo a la derecha del medio.' },
        { ok: ['-'], pista: 'Para quedarte justo a la izquierda del medio.' },
        { ok: ['-1'], pista: 'El número que significa "no está".' },
      ],
      comprueba: 'adivina(50) == 1 and adivina(75) == 2 and adivina(1) <= 7 and adivina(100) <= 7 and adivina(500) == -1',
    },
  },

  'est-3': {
    corto: 'Anidar con una pila',
    min: 9,
    ejemplos: ['balanceado("{[()]}")', 'balanceado("([)]")', 'balanceado("((")'],
    video: [
      {
        titulo: 'La idea: cajas dentro de cajas',
        codigo: `¿ ¡ ! ?     # bien: lo último que abres se cierra primero
¿ ¡ ? !     # mal: se cruzan`,
        subtitulos: [
          'Es como meter cajas dentro de cajas: cierras primero la de dentro.',
          'El último que abriste es el primero que debes cerrar.',
          'Eso es exactamente una pila.',
        ],
      },
      {
        titulo: 'Apilar al abrir, sacar al cerrar',
        codigo: `pila = []
pila.append("¿")     # ["¿"]
pila.append("¡")     # ["¿", "¡"]
pila.pop()           # "¡": el último que se abrió`,
        subtitulos: [
          'Al ver un signo que abre, apílalo.',
          'Al ver uno que cierra, saca el de arriba.',
          'Si el que sacas no es su pareja, está mal.',
        ],
      },
      {
        titulo: 'Un diccionario de parejas',
        codigo: `parejas = {"?": "¿", "!": "¡"}

parejas["!"]      # "¡"
"?" in parejas    # True: es un signo que cierra
"a" in parejas    # False`,
        subtitulos: [
          'La clave es el signo que cierra y el valor el que abre.',
          'in mira las claves: así sabes si un carácter es un cierre.',
          'Lo que no abre ni cierra se salta.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# 1. llega un cierre y no había nada abierto
[].pop()            # IndexError

# 2. se acaba el texto y quedan cosas abiertas
pila = ["¿"]
not pila            # False: no está bien`,
        subtitulos: [
          'El error más común: olvidar uno de estos dos casos.',
          'Antes de sacar, mira que la pila no esté vacía.',
          'Al final, la pila tiene que haber quedado vacía.',
        ],
      },
    ],
    traza: {
      codigo: `parejas = {"?": "¿"}
pila = []
for c in "¿¿ok??":
    if c == "¿":
        pila.append(c)
    elif c in parejas:
        pila.pop()
print(len(pila))`,
      notas: {
        1: 'Un diccionario: el cierre ? va con la apertura ¿.',
        2: 'La pila empieza vacía.',
        3: 'Se mira carácter a carácter.',
        4: '¿Es un signo que abre?',
        5: 'Abre: se pone encima de la pila.',
        6: 'No abre. ¿Es un signo que cierra?',
        7: 'Cierra: se saca el de arriba.',
        8: 'Enseña cuántos quedaron sin cerrar.',
        fin: 'Fin. Las letras se ignoraron y la pila quedó vacía.',
      },
    },
    quiz: {
      pregunta: '¿Qué falla en "¿¡?!"?',
      opciones: ['Nada: hay dos que abren y dos que cierran', 'Llega ? cuando lo último abierto es ¡', 'Falta un signo al final'],
      correcta: 1,
      porque: [
        'Contar no basta: también importa el orden.',
        'Eso es. La cima de la pila es ¡, y ? esperaba ¿.',
        'Hay tantos cierres como aperturas; el problema es que se cruzan.',
      ],
    },
    guiado: {
      enunciado: 'Completa **signos_ok(texto)**: True si los signos ¿? y ¡! están bien abiertos y cerrados.',
      codigo: `def signos_ok(texto):
    parejas = {"?": ___, "!": "¡"}
    pila = []
    for c in texto:
        if c in "¿¡":
            pila.___(c)
        elif c in parejas:
            if not pila:
                return ___
            if pila.___() != parejas[c]:
                return False
    return ___ pila`,
      huecos: [
        { ok: ['"¿"'], pista: 'El signo que abre la pregunta, entre comillas.' },
        { ok: ['append'], pista: 'El método que pone encima de la pila.' },
        { ok: ['False'], pista: 'Cerraron sin abrir: ¿está bien?' },
        { ok: ['pop'], pista: 'El método que saca el de arriba.' },
        { ok: ['not'], pista: 'Devuelve True solo si la pila quedó vacía.' },
      ],
      comprueba: 'signos_ok("¿Sí? ¡Ya!") and signos_ok("¿¡!?") and not signos_ok("¿!") and not signos_ok("¡¡!") and not signos_ok("?") and signos_ok("hola")',
    },
  },

  'est-4': {
    corto: 'Caché LRU',
    min: 10,
    ejemplos: ['(c := LRUCache(2)).put(1, 10)', 'c.put(2, 20)', 'c.get(1)', 'c.put(3, 30)', 'c.get(2)', 'c.get(3)'],
    video: [
      {
        titulo: 'La idea: una repisa pequeña',
        codigo: `# 2 sitios. Izquierda: olvidado. Derecha: recién usado.
# pones A   -> [A]
# pones B   -> [A, B]
# usas A    -> [B, A]
# pones C   -> [A, C]    (sale B)`,
        subtitulos: [
          'Una caché es una repisa a mano para no volver a buscar lejos.',
          'Como es pequeña, al llenarse hay que sacar algo.',
          'LRU saca lo que hace más tiempo que no se usa.',
        ],
      },
      {
        titulo: 'OrderedDict: un diccionario con orden',
        codigo: `from collections import OrderedDict

repisa = OrderedDict()
repisa["a"] = 1
repisa["b"] = 2

repisa.move_to_end("a")   # "a" pasa a ser la más reciente
list(repisa)              # ["b", "a"]`,
        subtitulos: [
          'Es un diccionario que además recuerda en qué orden están las claves.',
          'move_to_end manda una clave al final: "la acabo de usar".',
          'Buscar y mover cuestan lo mismo haya 10 elementos o un millón.',
        ],
      },
      {
        titulo: 'Sacar al más antiguo',
        codigo: `repisa.popitem(last=False)    # sale el primero: ("b", 2)
list(repisa)                  # ["a"]

"z" in repisa                 # False
len(repisa)                   # 1`,
        subtitulos: [
          'popitem(last=False) saca el del principio: el más antiguo.',
          'Solo toca sacar cuando len supera la capacidad, que se guarda al crear el objeto.',
          'Con in sabes si una clave está; el reto pide devolver -1 cuando no está.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `x = repisa["a"]       # mal: leer sin moverla
repisa["a"] = 5       # ojo: cambiar el valor no la mueve
repisa.popitem()      # mal: saca la más NUEVA`,
        subtitulos: [
          'El error más común: olvidar que leer también es usar.',
          'Actualizar una clave que ya existe tampoco la mueve sola.',
          'Sin last=False, popitem saca justo la que no debe.',
        ],
      },
    ],
    traza: {
      codigo: `from collections import OrderedDict

recientes = OrderedDict()
for cancion in ["sol", "mar", "sol", "luz"]:
    recientes[cancion] = True
    recientes.move_to_end(cancion)
    if len(recientes) > 2:
        recientes.popitem(last=False)
print(list(recientes))`,
      notas: {
        1: 'Trae el diccionario con orden.',
        3: 'La lista de canciones recientes, vacía. Caben 2.',
        4: 'Suena una canción.',
        5: 'Se apunta (si ya estaba, no se repite).',
        6: 'Pasa al final: es la más reciente.',
        7: '¿Hay más de 2?',
        8: 'Sobra una: sale la que lleva más tiempo sin sonar.',
        9: 'Enseña lo que quedó, de más antigua a más reciente.',
        fin: 'Fin. "mar" salió porque "sol" volvió a sonar y se salvó.',
      },
    },
    quiz: {
      pregunta: '¿Qué canciones quedan, de más antigua a más reciente?',
      expr: 'list(recientes)',
      opciones: ['["mar", "luz"]', '["sol", "luz"]', '["sol", "mar", "luz"]'],
      correcta: 1,
      porque: [
        '"sol" volvió a sonar después de "mar", así que la olvidada era "mar".',
        'Eso es: cuando llegó "luz", la menos usada era "mar".',
        'Solo caben 2: popitem sacó una.',
      ],
    },
    guiado: {
      enunciado: 'Completa **Recientes**: la lista de archivos abiertos hace poco de un programa.',
      codigo: `from collections import OrderedDict

class Recientes:
    def __init__(self, maximo):
        self.maximo = maximo
        self.archivos = ___()

    def abrir(self, nombre):
        self.archivos[nombre] = True
        self.archivos.___(nombre)
        if len(self.archivos) > self.___:
            self.archivos.popitem(last=___)

    def lista(self):
        return list(self.archivos)

r = Recientes(2)
r.abrir("cv")
r.abrir("tesis")
r.abrir("cv")
r.abrir("foto")`,
      huecos: [
        { ok: ['OrderedDict'], pista: 'El diccionario que recuerda el orden.' },
        { ok: ['move_to_end'], pista: 'El método que manda una clave al final.' },
        { ok: ['maximo'], pista: 'El límite que se guardó al crear el objeto.' },
        { ok: ['False'], pista: 'Para sacar el del principio y no el del final.' },
      ],
      comprueba: 'r.lista() == ["cv", "foto"]',
    },
  },

  'est-5': {
    corto: 'Camino más corto',
    min: 12,
    ejemplos: ['dijkstra({"A": [("B", 4), ("C", 1)], "B": [("D", 1)], "C": [("B", 2), ("D", 5)], "D": []}, "A")', 'dijkstra({"X": []}, "X")'],
    video: [
      {
        titulo: 'La idea: el camino más barato',
        codigo: `mapa = {
    "casa":   [("parque", 7), ("kiosco", 2)],
    "kiosco": [("parque", 3)],
    "parque": [],
}
# directo al parque:       7 minutos
# pasando por el kiosco:   2 + 3 = 5 minutos`,
        subtitulos: [
          'Un grafo son lugares unidos por caminos, y cada camino tiene un coste.',
          'Para cada lugar se apunta una lista de parejas (vecino, coste).',
          'El camino con menos tramos no siempre es el más corto.',
        ],
      },
      {
        titulo: 'heapq: siempre sale el más cercano',
        codigo: `import heapq

cola = []
heapq.heappush(cola, (7, "parque"))
heapq.heappush(cola, (2, "kiosco"))

heapq.heappop(cola)    # (2, "kiosco")`,
        subtitulos: [
          'Una cola de prioridad es como urgencias: no sale quien llegó antes, sino el primero en importancia.',
          'heappush mete y heappop saca siempre el menor.',
          'Pon la distancia primero en la pareja, para que ordene por ella.',
        ],
      },
      {
        titulo: 'Apuntar y mejorar',
        codigo: `dist = {"casa": 0}                     # mi libreta
dist.get("parque", float("inf"))       # inf: aún sin camino

# estoy en un lugar que está a 2 minutos de casa,
# y desde él el parque queda a 3
if 2 + 3 < dist.get("parque", float("inf")):
    dist["parque"] = 2 + 3
    heapq.heappush(cola, (2 + 3, "parque"))`,
        subtitulos: [
          'En la libreta guardas la mejor distancia conocida; al principio solo la del origen, 0.',
          'float("inf") es infinito: cualquier camino real lo mejora.',
          'Para cada vecino: lo que llevas andado más el tramo.',
          'Si mejora lo apuntado, lo apuntas y metes ese vecino en la cola.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# el recorrido, mientras quede algo en la cola:
#   1. saca el lugar más cercano
#   2. si esa distancia es peor que la apuntada, sáltalo
#   3. intenta mejorar cada uno de sus vecinos

if peso < mejor:        # mal: olvida lo que ya llevabas andado
if d + peso < mejor:    # bien`,
        subtitulos: [
          'El error más común: comparar solo el último tramo.',
          'En la cola quedan apuntes viejos y peores: con continue se saltan.',
          'Un lugar sin caminos no debe romper nada: mapa.get(lugar, []).',
          'Esto solo vale con costes que no sean negativos.',
        ],
      },
    ],
    traza: {
      codigo: `import heapq

dist = {"casa": 0}
cola = []
for lugar, minutos in [("parque", 7), ("kiosco", 2)]:
    dist[lugar] = minutos
    heapq.heappush(cola, (minutos, lugar))
d, lugar = heapq.heappop(cola)
if d + 3 < dist["parque"]:
    dist["parque"] = d + 3
print(dist["parque"])`,
      notas: {
        1: 'Trae la cola de prioridad.',
        3: 'La libreta: de casa a casa hay 0 minutos.',
        4: 'La cola de lugares por visitar.',
        5: 'Los dos caminos que salen de casa.',
        6: 'Se apunta cuánto se tarda.',
        7: 'Y se mete en la cola, con los minutos delante.',
        8: 'Sale el más cercano: el kiosco, a 2 minutos.',
        9: 'Desde el kiosco al parque hay 3. ¿2 + 3 mejora lo apuntado?',
        10: 'Sí mejora: se corrige la libreta.',
        11: 'Enseña la mejor distancia al parque.',
        fin: 'Fin. En el recorrido completo esto se repite hasta vaciar la cola.',
      },
    },
    quiz: {
      pregunta: '¿Cuánto queda apuntado para el parque?',
      expr: 'dist["parque"]',
      opciones: ['7', '5', '3'],
      correcta: 1,
      porque: [
        'Ese era el camino directo; luego se encontró uno mejor.',
        'Eso es: 2 hasta el kiosco más 3 hasta el parque.',
        '3 es solo el último tramo: hay que sumar lo andado antes.',
      ],
    },
    guiado: {
      enunciado: 'Completa **mejorar**: estás en un lugar a d minutos del origen y revisas todos sus caminos.',
      codigo: `import heapq

def mejorar(dist, cola, d, caminos):
    for vecino, peso in caminos:
        nuevo = d ___ peso
        if nuevo < dist.get(vecino, float(___)):
            dist[vecino] = nuevo
            heapq.___(cola, (nuevo, vecino))

dist = {"casa": 0, "parque": 7}
cola = []
mejorar(dist, cola, 2, [("cine", 6), ("parque", 3)])
primero = heapq.___(cola)`,
      huecos: [
        { ok: ['+'], pista: 'Lo andado y el tramo se juntan.' },
        { ok: ['"inf"'], pista: 'El texto que float convierte en infinito, entre comillas.' },
        { ok: ['heappush'], pista: 'La función que mete en la cola de prioridad.' },
        { ok: ['heappop'], pista: 'La función que saca el menor.' },
      ],
      comprueba: 'dist == {"casa": 0, "parque": 5, "cine": 8} and primero == (5, "parque")',
    },
  },

  'est-6': {
    corto: 'Diseñar un sistema',
    min: 12,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el plano antes de construir',
        codigo: `# Diseño: seguimiento de paquetes

## Requisitos
## API
## Modelo de datos
## Generación del código
## Caché
## Escalado
## Trade-offs`,
        subtitulos: [
          'Un documento de diseño es como el plano de una casa.',
          'En el trabajo se escribe antes de programar, para discutirlo en equipo.',
          'Una sección por tema, empezando por lo que se necesita.',
        ],
      },
      {
        titulo: 'Requisitos, API y datos',
        codigo: `## Requisitos
- Funcionales: registrar un paquete y consultar dónde está.
- No funcionales: responder en menos de 200 ms y no caerse.
- Estimación: 2M paquetes al mes ≈ 1 nuevo por segundo;
  con 50 consultas por paquete ≈ 40 consultas/s.

## API
- POST /api/paquetes {destino}  -> {codigo}
- GET /api/paquetes/{codigo}    -> {estado, ciudad}
# Para mandar a otra dirección web: 302 (temporal) o 301 (permanente)

## Modelo de datos
- Tabla paquetes(codigo PK, destino, estado, creado_en)`,
        subtitulos: [
          'Funcionales es qué hace; no funcionales, qué tan bien (velocidad, aguante).',
          'Las cuentas aproximadas deciden qué tecnología hace falta.',
          'La API son las puertas: POST para crear, GET para consultar.',
          'Con 301 el navegador recuerda el destino; con 302 vuelve a preguntarte cada vez.',
        ],
      },
      {
        titulo: 'Códigos cortos, caché y crecer',
        codigo: `## Generación del código
- Contador (1, 2, 3...) escrito en base62: 0-9, a-z, A-Z.
  6 caracteres = 62^6 ≈ 57 mil millones de códigos.
- O un hash recortado: dos pueden coincidir (colisión).

## Caché y escalado
- Redis delante de la base de datos.
- Varios servidores detrás de un balanceador.
- Réplicas de lectura y particionado.`,
        subtitulos: [
          'Base62 es contar con 62 símbolos: salen códigos muy cortos.',
          'Un hash es un revoltijo del texto; si se repite, hay que resolverlo.',
          'La caché guarda en memoria lo que se pide una y otra vez.',
          'Réplicas son copias para leer; particionar es repartir las filas entre varias bases.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `- "Usaré una base de datos rápida."   # mal: ¿cuál y por qué?
- "Aguantará muchos usuarios."        # mal: sin números

## Trade-offs
- Elijo X porque gano ..., aunque pierdo ...`,
        subtitulos: [
          'El error más común: nombrar tecnologías sin justificarlas.',
          'Pon números: peticiones por segundo, datos al año, milisegundos.',
          'Un trade-off es lo que ganas y lo que sacrificas con cada decisión.',
        ],
      },
    ],
    traza: {
      codigo: `Sistema: carta digital para restaurantes
Escrituras al mes: 26 millones
Segundos en un mes: unos 2,6 millones
Escrituras por segundo: 10
Lecturas por cada escritura: 200
Lecturas por segundo: 2000
Decisión: caché y réplicas de lectura`,
      titulo: 'De los números a la decisión',
      ayuda: 'Avanza y mira cómo cada cuenta lleva a la siguiente.',
      rotulo: 'Lo que ya sabemos',
      pasos: [
        { l: 1, m: [['sistema', 'cartas de restaurantes']], nota: 'Primero, qué se está diseñando.' },
        { l: 2, m: [['al mes', '26 millones']], nota: 'Una suposición razonable de cuánto se guarda. Se dice que es una suposición.' },
        { l: 3, m: [['segundos/mes', '2,6 millones']], nota: 'Un dato útil para pasar de "al mes" a "por segundo".' },
        { l: 4, m: [['escrituras/s', '10']], nota: '26 millones entre 2,6 millones son 10.' },
        { l: 5, m: [['escrituras/s', '10'], ['proporción', '200 a 1']], nota: 'La carta se cambia poco y se mira muchísimo.' },
        { l: 6, m: [['escrituras/s', '10'], ['lecturas/s', '2000']], nota: '10 por 200 son 2000.' },
        { l: 7, m: [['problema', 'leer'], ['solución', 'caché y réplicas']], nota: 'Los números señalan dónde está el esfuerzo: en las lecturas.' },
      ],
    },
    quiz: {
      pregunta: 'Tu sistema tiene 100 lecturas por cada escritura. ¿Qué mejora va primero?',
      opciones: ['Una caché para las lecturas', 'Un contador más rápido para escribir', 'Quitar la base de datos'],
      correcta: 0,
      porque: [
        'Eso es: el grueso del trabajo es leer, y la caché lo alivia.',
        'Escribir es solo una parte muy pequeña del tráfico.',
        'La caché no sustituye a la base de datos: si se borra, hay que volver a leer de ella.',
      ],
    },
    guiado: {
      enunciado: 'Completa el esqueleto del diseño del seguimiento de paquetes.',
      codigo: `## ___
- Funcionales: registrar y consultar paquetes.
- No ___: consulta en menos de 200 ms.

## API
- ___ /api/paquetes            -> crea un paquete
- ___ /api/paquetes/{codigo}   -> lo consulta

## Escalado
- ___ delante de la base de datos para lo más pedido.
- ___ de lectura: copias de la base de datos.

## ___
- Contador: nunca se repite, pero los códigos se adivinan.`,
      huecos: [
        { ok: ['Requisitos', 'requisitos'], pista: 'La primera sección: lo que el sistema necesita.' },
        { ok: ['funcionales'], pista: 'La otra clase de requisitos: qué tan bien lo hace.' },
        { ok: ['POST', 'post'], pista: 'El método HTTP para crear algo.' },
        { ok: ['GET', 'get'], pista: 'El método HTTP para consultar.' },
        { ok: ['Redis', 'Caché', 'Cache', 'Una caché', 'Una cache', 'redis', 'caché', 'cache', 'Memcached'], pista: 'Lo que guarda en memoria lo más pedido.' },
        { ok: ['Réplicas', 'Replicas', 'réplicas', 'replicas'], pista: 'El nombre de las copias de una base de datos.' },
        { ok: ['Trade-offs', 'Tradeoffs', 'trade-offs', 'tradeoffs', 'Compromisos', 'compromisos'], pista: 'La sección de lo que ganas y lo que pierdes.' },
      ],
    },
  },
};
