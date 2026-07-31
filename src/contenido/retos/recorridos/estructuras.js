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
};
