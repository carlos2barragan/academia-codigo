// Ingeniería de Software, módulo 6: requisitos y diseño. Una ruta de la Parte 6. El ejemplo de fondo es BusTicket.
// Todo se corrige ejecutándolo (pruebas/tests_requisitos.js), con ocho retos en Python.

const tracks = [{
  id: 'requisitos', part: 6, name: 'Requisitos y diseño', lang: 'python', color: '#F472B6',
  blurb: 'Requisitos que se pueden comprobar, casos de uso, UML, estimación, ruta crítica y trazabilidad, con BusTicket. El sexto módulo de Ingeniería de Software.',
  levels: { 1: 'Qué hay que construir', 2: 'Dibujarlo con UML', 3: 'Estimar y planear', 4: 'Mini parcial' },
}];

const reto = (id, level, title, resto) => ({ id, track: 'requisitos', level, title, ...resto });

const challenges = [
  reto('rd-1', 1, '¿Se puede comprobar?', {
    brief: `Un requisito vago no sirve. Uno con números, sí: un programa puede decir si se cumple.

- **vagas(texto, palabras)**: las palabras de la lista **palabras** que aparecen en el texto, en el orden de **la lista**. Da igual mayúsculas o minúsculas. Tienen que aparecer **enteras**: "rapidez" no cuenta como "rapid". En el texto puede haber puntos, comas y otros signos pegados.
- **cumple(tiempos, limite, porcentaje)**: True si **al menos** ese porcentaje de los tiempos es **menor o igual** que el límite. La lista tiene al menos un tiempo.
- **caida_permitida(porcentaje, dias)**: los minutos que el sistema puede estar caído en esos días con esa disponibilidad.

~~~
vagas("Debe ser Rápido, y fácil.", ["fácil", "rápido", "moderno"])  → ["fácil", "rápido"]
cumple([200, 300, 900, 400], 800, 75)                               → True
cumple([200, 300, 900, 400], 800, 80)                               → False
caida_permitida(99, 30)                                             → 432
~~~

Las palabras de la lista vienen en minúsculas. No redondees. En **caida_permitida** se aceptan diferencias de decimales muy pequeñas.`,
    starter: `def vagas(texto, palabras):
    pass


def cumple(tiempos, limite, porcentaje):
    pass


def caida_permitida(porcentaje, dias):
    pass
`,
    solution: `def vagas(texto, palabras):
    limpio = "".join(letra if letra.isalnum() else " " for letra in texto.lower())
    del_texto = limpio.split()
    return [p for p in palabras if p in del_texto]


def cumple(tiempos, limite, porcentaje):
    bien = sum(1 for t in tiempos if t <= limite)
    return bien * 100 >= porcentaje * len(tiempos)


def caida_permitida(porcentaje, dias):
    minutos = dias * 24 * 60
    return minutos * (100 - porcentaje) / 100
`,
    checks: [
      [/\.lower\s*\(|casefold|IGNORECASE|re\.I\b/, 'No te importan las mayúsculas', 'Pasa el texto a minúsculas antes de comparar.', 2],
      [/<=\s*limite|limite\s*>=|>\s*limite|limite\s*</, 'Usas "o igual" donde toca', 'Un tiempo igual al límite también cumple.', 2],
      [/\b24\b[\s\S]*\b60\b|\b60\b[\s\S]*\b24\b|1_?440|14\.4|86_?400|timedelta/, 'Pasas los días a minutos', 'Un día tiene 24 horas de 60 minutos.', 2],
    ],
    guia: {
      dibujo: { titulo: 'De vago a medible', arte: `
 "Debe ser rápido"
        │  ¿cuánto? ¿cuántas veces?
        ▼
 "El 95 % tarda 800 ms o menos"
        │
        ▼
 tiempos:  200 ✔  300 ✔  900 ✘  400 ✔
 cumplen 3 de 4 = 75 %      no llega` },
      modelo: { titulo: 'Modelo: contar los que cumplen', codigo: `notas = [2.5, 3.0, 4.1, 5.0]

aprobadas = 0
for nota in notas:
    if nota >= 3.0:          # "3 o más": el 3 entra
        aprobadas += 1

print(aprobadas * 100 / len(notas))   # 75.0 por ciento` },
      trampas: [
        'Buscar con "in" dentro del texto encuentra trozos: "sal" está en "salida". Sepáralo en palabras.',
        'Con split() solo, "rápido," se queda con la coma pegada.',
        'Multiplica antes de dividir: 29 / 50 * 100 da 57.99999999999999 en Python, y 29 * 100 / 50 da 58.0.',
      ],
    },
    hints: [
      'En vagas, cambia primero por un espacio todo lo que no sea letra ni número. letra.isalnum() te dice si lo es.',
      'Después, split() te da la lista de palabras enteras y puedes preguntar con in.',
      'En cumple, cuenta los que son menores o iguales y compáralo con el total.',
      'Lo que puede estar caído es lo que le falta al porcentaje para llegar a 100.',
    ],
    learn: ['Requisitos no funcionales', 'Medir en vez de opinar', 'Disponibilidad'],
    search: ['requisitos funcionales y no funcionales ejemplos', 'python isalnum'],
  }),

  reto('rd-2', 1, 'La historia de una compra', {
    brief: `Un caso de uso guardado como datos se puede **recorrer** con un programa. Así:

~~~
compra = {
    "antes": ["sesión"],
    "pasos": ["Elige viaje", "Elige puesto", "Paga", "Recibe tiquete"],
    "alternos": {
        "ocupado":   (2, ["Avisa"], 2),
        "rechazado": (3, ["Libera el puesto"], None),
    },
}
~~~

Los pasos se numeran desde **1**. Cada alternativo dice: en qué paso ocurre, qué textos añade y a qué paso vuelve. **None** es que termina ahí, y un número mayor que el último paso, también.

- **recorrer(caso, hechos, sucesos)**: la lista de textos de lo que ocurre, en orden.
- **sin_probar(caso, pruebas)**: los nombres de los alternativos que **no llegan a ocurrir** en ninguna prueba, en el orden del caso. Cada prueba es una tupla (hechos, sucesos).

Reglas de **recorrer**:

- Si algo de "antes" no está en **hechos**, no empieza: devuelve [].
- Se añade el texto del paso. Después se mira si ocurre algún alternativo **de ese paso**.
- Ocurre si su nombre está en **sucesos**. Cada elemento de sucesos se gasta al usarlo: para que algo pase dos veces, tiene que estar dos veces. Si sirven varios, se usa el que va antes en **sucesos**.
- Un suceso que no es de ese paso se queda esperando. Uno que no está en el caso se ignora.

~~~
recorrer(compra, ["sesión"], ["ocupado"])
    → ["Elige viaje", "Elige puesto", "Avisa", "Elige puesto", "Paga", "Recibe tiquete"]
recorrer(compra, ["sesión"], ["rechazado"])
    → ["Elige viaje", "Elige puesto", "Paga", "Libera el puesto"]
recorrer(compra, [], [])                             → []
sin_probar(compra, [(["sesión"], ["ocupado"])])      → ["rechazado"]
~~~

No cambies las listas que recibes.`,
    starter: `def recorrer(caso, hechos, sucesos):
    pass


def sin_probar(caso, pruebas):
    pass
`,
    solution: `def seguir(caso, hechos, sucesos):
    """Devuelve lo que ocurre y qué alternativos se usaron."""
    if any(condicion not in hechos for condicion in caso["antes"]):
        return [], []
    esperando = list(sucesos)
    ocurre, usados = [], []
    paso = 1
    while paso is not None and paso <= len(caso["pasos"]):
        ocurre.append(caso["pasos"][paso - 1])
        siguiente = paso + 1
        for suceso in esperando:
            if suceso in caso["alternos"] and caso["alternos"][suceso][0] == paso:
                _, textos, siguiente = caso["alternos"][suceso]
                ocurre.extend(textos)
                usados.append(suceso)
                esperando.remove(suceso)
                break
        paso = siguiente
    return ocurre, usados


def recorrer(caso, hechos, sucesos):
    return seguir(caso, hechos, sucesos)[0]


def sin_probar(caso, pruebas):
    probados = set()
    for hechos, sucesos in pruebas:
        probados.update(seguir(caso, hechos, sucesos)[1])
    return [nombre for nombre in caso["alternos"] if nombre not in probados]
`,
    checks: [
      [/["']antes["']/, 'Miras la precondición', 'Si algo de caso["antes"] no está en hechos, no hay historia.', 2],
      [/while|def\s+(\w+)\s*\([\s\S]*?\n\s+(?:return\s+)?[^\n]*\b\1\s*\(/, 'Puedes volver a un paso anterior', 'Un for siempre avanza. Con while decides tú cuál es el siguiente paso.', 2],
      [/["']alternos["']/, 'Miras los alternativos', 'Están en caso["alternos"]. Si uno vuelve a None, deja de avanzar.', 2],
    ],
    guia: {
      dibujo: { titulo: 'Un caso de uso es un camino con desvíos', arte: `
 1 ─▶ 2 ─▶ 3 ─▶ 4 ─▶ fin
      │    │
      │    └─ 3a: vuelve a None ─▶ fin
      │
      └─ 2a: avisa y vuelve al 2

 Cada suceso se gasta al usarlo.` },
      modelo: { titulo: 'Modelo: un recorrido que puede saltar', codigo: `casillas = ["salida", "puente", "cárcel", "meta"]
saltos = {3: 1}               # la cárcel manda a la salida, una vez

lugar = 1
while lugar <= len(casillas):
    print(casillas[lugar - 1])     # la lista cuenta desde 0
    if lugar in saltos:
        lugar = saltos.pop(lugar)  # se gasta: no salta otra vez
    else:
        lugar += 1` },
      trampas: [
        'Los pasos van desde 1 y las listas de Python, desde 0.',
        'Si no gastas el suceso, vuelves al mismo paso para siempre.',
        'Que un suceso esté en la prueba no significa que ocurra: la historia puede acabar antes.',
      ],
    },
    hints: [
      'Haz una copia: esperando = list(sucesos). Así puedes quitar los gastados sin tocar la original.',
      'Lleva en una variable el número de paso y calcula en cada vuelta cuál es el siguiente.',
      'sin_probar necesita saber qué alternativos ocurrieron de verdad. Escribe una función ayudante que devuelva las dos cosas: los textos y los usados.',
      'Junta en un set los usados de todas las pruebas y recorre caso["alternos"] para ver cuáles faltan.',
    ],
    learn: ['Casos de uso', 'Flujos alternativos', 'Cobertura de pruebas'],
    search: ['caso de uso flujo alternativo ejemplo', 'python while recorrer con saltos'],
  }),

  reto('rd-3', 2, 'Del diagrama al código', {
    brief: `Convierte este diagrama de clases en Python.

~~~
┌────────────────────────┐
│ Viaje                  │
│ + destino: str         │
│ + precio: int          │
│ - puestos: int         │
│ - tiquetes: list       │
│ + vender(...): Tiquete │┄┄ usa ┄┄> Tarifa
│ + libres(): list       │
│ + total(): int         │
└───────────◆────────────┘
            │ 1
            │ *
┌───────────┴────────────┐
│ Tiquete                │
│ + pasajero: str        │
│ + puesto: int          │
│ + valor: int           │
└────────────────────────┘

┌────────────────────────┐
│ Tarifa                 │
│ + aplicar(precio): int │
└───────────△────────────┘
      ┌─────┴─────┐
Tarifa         Tarifa
Estudiante     Mayor
~~~

- **Tarifa().aplicar(precio)** devuelve el mismo precio. **TarifaEstudiante** cobra el **80 %**, con esta cuenta: precio * 80 // 100. **TarifaMayor** cobra el **50 %**, con la misma forma. Así sale siempre un número entero.
- **Tiquete(pasajero, puesto, valor)** guarda sus tres datos.
- **Viaje(destino, precio, puestos)**: puestos es cuántos hay. Se numeran desde 1.
- **vender(pasajero, puesto, tarifa)** crea el tiquete con el valor que diga la tarifa, lo guarda y lo devuelve. Si el puesto no existe o ya está vendido, lanza **ValueError** y no guarda nada.
- **libres()**: los números de los puestos sin vender, de menor a mayor.
- **total()**: la suma de lo cobrado.

Lo que lleva **-** es privado: su nombre empieza por **_**.

~~~
v = Viaje("Tunja", 40000, 3)
t = v.vender("Ana", 2, TarifaEstudiante())
t.valor      → 32000
v.libres()   → [1, 3]
v.total()    → 32000
~~~

Viaje **no pregunta** qué tarifa es. Si mañana alguien crea otra, tiene que funcionar sin tocar Viaje.`,
    starter: `class Tarifa:
    def aplicar(self, precio):
        pass


class Tiquete:
    pass


class Viaje:
    pass
`,
    solution: `class Tarifa:
    def aplicar(self, precio):
        return precio


class TarifaEstudiante(Tarifa):
    def aplicar(self, precio):
        return precio * 80 // 100


class TarifaMayor(Tarifa):
    def aplicar(self, precio):
        return precio * 50 // 100


class Tiquete:
    def __init__(self, pasajero, puesto, valor):
        self.pasajero = pasajero
        self.puesto = puesto
        self.valor = valor


class Viaje:
    def __init__(self, destino, precio, puestos):
        self.destino = destino
        self.precio = precio
        self._puestos = puestos
        self._tiquetes = []

    def vender(self, pasajero, puesto, tarifa):
        if puesto not in self.libres():
            raise ValueError("Ese puesto no está libre")
        tiquete = Tiquete(pasajero, puesto, tarifa.aplicar(self.precio))
        self._tiquetes.append(tiquete)
        return tiquete

    def libres(self):
        vendidos = {t.puesto for t in self._tiquetes}
        return [n for n in range(1, self._puestos + 1) if n not in vendidos]

    def total(self):
        return sum(t.valor for t in self._tiquetes)
`,
    checks: [
      [/class\s+\w+\s*\(\s*Tarifa\s*\)/, 'El triángulo es herencia', 'La clase hija lleva la madre entre paréntesis: class Hija(Madre).', 2],
      [/self\._\w+/, 'Lo privado lleva guion bajo', 'Escribe el - del diagrama como un _ delante del nombre.', 2],
      [/\.aplicar\s*\(/, 'La tarifa hace su propia cuenta', 'Pídele el valor a la tarifa que te dan, sin preguntar cuál es.', 2],
    ],
    guia: {
      dibujo: { titulo: 'Del signo al código', arte: `
 + nombre      self.nombre
 - nombre      self._nombre
 ◆──── *       una lista, creada en __init__
 △             class Hija(Madre)
 ┄┄>           llega como parámetro` },
      modelo: { titulo: 'Modelo: hijas que cambian una cuenta', codigo: `class Figura:
    def lados(self):
        return 0

class Triangulo(Figura):      # un Triangulo ES UNA Figura
    def lados(self):
        return 3

class Dibujo:
    def __init__(self):
        self._figuras = []    # una lista por dibujo

    def poner(self, figura):
        self._figuras.append(figura)

    def lados(self):          # no pregunta de qué tipo es cada una
        return sum(f.lados() for f in self._figuras)

d = Dibujo()
d.poner(Triangulo())
d.poner(Figura())
print(d.lados())              # 3` },
      trampas: [
        'Si creas la lista fuera de __init__, todos los viajes comparten los mismos tiquetes.',
        'range(1, n) no incluye n: te falta el último puesto.',
        'Comprueba antes de guardar. Si falla después, el puesto queda vendido sin tiquete.',
      ],
    },
    hints: [
      'Empieza por las tarifas: tres clases, y dos de ellas heredan de la primera.',
      'Para avisar del error, dentro de vender: raise ValueError("Ese puesto no está libre").',
      'libres() te sirve también dentro de vender: si el puesto no está ahí, no se puede vender.',
      'El tiquete guarda el valor cobrado. Así, si el precio del viaje cambia mañana, lo vendido no cambia.',
    ],
    learn: ['Diagrama de clases', 'Composición y herencia', 'Polimorfismo'],
    search: ['uml diagrama de clases composición herencia', 'python herencia sobrescribir método'],
  }),

  reto('rd-4', 2, 'Revisor de secuencias', {
    brief: `Escribe un programa que encuentre errores en un diagrama de secuencia. Cada mensaje es una tupla **(tipo, de, a, texto)**, y tipo es **"pide"** o **"responde"**.

- **columnas(mensajes)**: los participantes, en el orden en que aparecen. En cada mensaje, primero **de** y después **a**. Sin repetir.
- **primer_error(mensajes)**: la posición, desde **1**, del primer mensaje que no puede ocurrir. Si todo está bien, **0**.
- **pendientes(mensajes)**: los textos de las peticiones que se quedaron sin respuesta, de la más antigua a la más nueva. Aquí los mensajes no tienen errores.

Las reglas, porque aquí toda llamada **espera** su respuesta:

- El primer mensaje es una petición. Quien la hace es quien **empieza**.
- Solo habla quien tiene el **turno**: el último al que le pidieron algo y no ha respondido. Si nadie debe una respuesta, el turno es de quien empezó.
- Una respuesta va **a quien hizo esa petición**, no a otro. Quien no debe una respuesta no puede responder.
- Alguien puede pedirse algo **a sí mismo**. También se lo tiene que responder.

~~~
bien = [("pide", "Web", "Servidor", "comprar"),
        ("pide", "Servidor", "Banco", "cobrar"),
        ("responde", "Banco", "Servidor", "aprobado"),
        ("responde", "Servidor", "Web", "tiquete")]
columnas(bien)          → ["Web", "Servidor", "Banco"]
primer_error(bien)      → 0
pendientes(bien[:2])    → ["comprar", "cobrar"]

mal = [bien[0], bien[1], bien[3]]
primer_error(mal)       → 3      el Servidor todavía espera al Banco
~~~

Un diagrama sin terminar no es un error: primer_error(bien[:2]) da 0. Una lista vacía tampoco. No cambies la lista que recibes.`,
    starter: `def columnas(mensajes):
    pass


def primer_error(mensajes):
    pass


def pendientes(mensajes):
    pass
`,
    solution: `def columnas(mensajes):
    orden = []
    for _, de, a, _ in mensajes:
        for quien in (de, a):
            if quien not in orden:
                orden.append(quien)
    return orden


def primer_error(mensajes):
    pila = []
    for posicion, (tipo, de, a, _) in enumerate(mensajes, start=1):
        turno = pila[-1][1] if pila else mensajes[0][1]
        if de != turno:
            return posicion
        if tipo == "pide":
            pila.append((de, a))
        elif not pila or pila[-1][0] != a:
            return posicion
        else:
            pila.pop()
    return 0


def pendientes(mensajes):
    pila = []
    for tipo, _, _, texto in mensajes:
        if tipo == "pide":
            pila.append(texto)
        else:
            pila.pop()
    return pila
`,
    checks: [
      [/\.pop\s*\(|\[\s*:\s*-1\s*\]|del\s+\w+\[\s*-1\s*\]/, 'Usas una pila', 'Al pedir, apila con append. Al responder, quita la última con pop.', 2],
      [/\[\s*-1\s*\]|\.pop\s*\(/, 'Miras a quién le toca', 'El turno es de la última petición de la pila.', 2],
      [/enumerate|range|\+=\s*1|\+\s*1/, 'Cuentas las posiciones desde 1', 'enumerate(mensajes, start=1) te da la posición y el mensaje.', 2],
    ],
    guia: {
      dibujo: { titulo: 'La pila de peticiones', arte: `
 A pide a B       [A→B]
 B pide a C       [A→B, B→C]
                         ▲ turno de C
 C responde a B   [A→B]
                      ▲ turno de B
 B responde a A   []     turno de A` },
      modelo: { titulo: 'Modelo: abrir y cerrar con una pila', codigo: `def bien_cerrado(texto):
    pila = []
    pareja = {")": "(", "]": "["}
    for letra in texto:
        if letra in "([":
            pila.append(letra)         # se abre: apunta quién espera
        elif letra in pareja:
            if not pila or pila[-1] != pareja[letra]:
                return False           # cierra lo que no toca
            pila.pop()
    return not pila

print(bien_cerrado("[()]"), bien_cerrado("[(])"))   # True False` },
      trampas: [
        'pila[-1] con la pila vacía da error: pregunta antes si hay algo.',
        'Hay que mirar las dos puntas de la respuesta: quién la da y a quién.',
        'Cuando la pila se vacía, quien empezó puede volver a pedir. No es un error.',
      ],
    },
    hints: [
      'Guarda en la pila cada petición sin responder como la pareja (de, a).',
      'El turno es la a de la última pareja. Con la pila vacía, es el de del primer mensaje.',
      'Mira primero si de tiene el turno. Eso vale igual para pedir y para responder.',
      'Una respuesta es correcta si hay algo en la pila y su a es quien hizo la última petición. Entonces, pop.',
    ],
    learn: ['Diagrama de secuencia', 'Llamadas síncronas', 'Pila'],
    search: ['diagrama de secuencia uml mensajes síncronos', 'python pila append pop'],
  }),

  reto('rd-5', 2, 'Todos los caminos', {
    brief: `Un diagrama de actividades se puede guardar como una lista de flechas **(de, a)**. Tiene un solo inicio y un solo fin, y no lleva barras de fork.

- **complejidad(flechas)**: flechas menos pasos más 2. Los pasos son todos los nombres distintos que aparecen. Ninguna flecha se repite.
- **caminos(flechas, inicio, fin)**: todos los caminos del inicio al fin. Cada camino es una lista de pasos y **no pasa dos veces por el mismo**. En cada paso, prueba las flechas en el orden de la lista, y sigue cada una **hasta el final** antes de probar la siguiente.
- **atascados(flechas, inicio, fin)**: los pasos a los que se puede llegar desde el inicio, pero desde los que **no** se puede llegar al fin. En el orden en que aparecen por primera vez en las flechas, mirando flecha por flecha, primero **de** y después **a**. El inicio también puede estar atascado.

~~~
compra = [("inicio", "elegir"), ("elegir", "pagar"), ("elegir", "elegir otro"),
          ("elegir otro", "elegir"), ("pagar", "tiquete"), ("pagar", "revisión"), ("tiquete", "fin")]
complejidad([("inicio", "a"), ("a", "b"), ("a", "fin"), ("b", "fin")])  → 2
caminos(compra, "inicio", "fin")    → [["inicio", "elegir", "pagar", "tiquete", "fin"]]
atascados(compra, "inicio", "fin")  → ["revisión"]
~~~

"elegir otro" no está atascado: vuelve a "elegir", y desde ahí se llega. Puede haber vueltas, así que ten cuidado de no dar vueltas para siempre.

El diagrama **compra** tiene un error a propósito: "revisión" es un segundo final. Ahí la fórmula de la complejidad no vale. No cambies la lista que recibes.`,
    starter: `def complejidad(flechas):
    pass


def caminos(flechas, inicio, fin):
    pass


def atascados(flechas, inicio, fin):
    pass
`,
    solution: `def pasos(flechas):
    orden = []
    for flecha in flechas:
        for paso in flecha:
            if paso not in orden:
                orden.append(paso)
    return orden


def complejidad(flechas):
    return len(flechas) - len(pasos(flechas)) + 2


def caminos(flechas, inicio, fin):
    encontrados = []

    def seguir(camino):
        if camino[-1] == fin:
            encontrados.append(camino)
            return
        for de, a in flechas:
            if de == camino[-1] and a not in camino:
                seguir(camino + [a])

    seguir([inicio])
    return encontrados


def alcanza(flechas, desde):
    vistos = {desde}
    por_mirar = [desde]
    while por_mirar:
        actual = por_mirar.pop()
        for de, a in flechas:
            if de == actual and a not in vistos:
                vistos.add(a)
                por_mirar.append(a)
    return vistos


def atascados(flechas, inicio, fin):
    llegan = alcanza(flechas, inicio)
    return [p for p in pasos(flechas) if p in llegan and fin not in alcanza(flechas, p)]
`,
    checks: [
      [/\+\s*[12]\b|-\s*[12]\b|\+=\s*[12]\b|\b[12]\s*[-+]/, 'Calculas la complejidad', 'flechas menos pasos, más 2.', 2],
      [/\bnot\s+in\b|\bif\s+[\w\[\]-]+\s+in\b|\bset\s*\(|isdisjoint|issubset/, 'No repites pasos', 'Antes de avanzar, mira si ese paso ya está en el camino.', 2],
      [/def\s+atascados(?:(?!\ndef\s)[\s\S])*\bfin\b(?:(?!\ndef\s)[\s\S])*\bfin\b|def\s+atascados(?:(?!\ndef\s)[\s\S])*\([^\n]*fin/, 'Compruebas si se llega al fin', 'Pregunta, para cada paso, si desde él se alcanza el fin.', 2],
    ],
    guia: {
      dibujo: { titulo: 'Caminos, vueltas y callejones', arte: `
 inicio ─▶ a ─▶ b ─▶ fin
           ▲    │
           │    ▼
           └─── c            c vuelve: no está atascado

           a ─▶ d            d no sale: atascado` },
      modelo: { titulo: 'Modelo: probar y seguir desde ahí', codigo: `puertas = {"sala": ["cocina", "patio"], "cocina": ["patio"], "patio": []}

def visitar(ruta):
    lugar = ruta[-1]              # dónde estoy
    print(ruta)
    for otro in puertas[lugar]:
        if otro not in ruta:      # no vuelvo a donde ya estuve
            visitar(ruta + [otro])   # una lista nueva por camino

visitar(["sala"])` },
      trampas: [
        'camino.append(a) cambia la misma lista para todos. camino + [a] crea una nueva.',
        'No llegar al fin sin repetir pasos no es estar atascado: "elegir otro" llega volviendo atrás.',
        'Un paso al que nadie llega desde el inicio está suelto, no atascado.',
      ],
    },
    hints: [
      'Escribe una función que dé todos los pasos en orden de aparición. Te sirve para la complejidad y para los atascados.',
      'Para los caminos, usa una función que reciba el camino hecho hasta ahora. Si el último es el fin, guárdalo. Si no, prueba cada flecha que sale de él.',
      'Para los atascados, escribe otra función: a qué pasos se puede llegar desde uno. Un set de vistos evita las vueltas sin fin.',
      'Atascado: está entre los que se alcanzan desde el inicio y el fin no está entre los que él alcanza.',
    ],
    learn: ['Diagrama de actividades', 'Complejidad ciclomática', 'Recorrer un grafo'],
    search: ['complejidad ciclomática ejemplo', 'python todos los caminos en un grafo'],
  }),

  reto('rd-6', 3, '¿Para cuándo está?', {
    brief: `Calcula estimaciones honestas: con un rango.

- **pert(o, m, p)**: la tupla **(esperado, sigma)** de una tarea. Lanza **ValueError** si no se cumple que o ≤ m ≤ p.
- **rango(tareas)**: la tupla **(desde, hasta)** del proyecto entero, que es el esperado total menos y más **2** sigmas del total. Cada tarea es una tupla (o, m, p) y se hacen una detrás de otra.
- **sprints(puntos, velocidades)**: cuántos sprints faltan, como número entero, con la media de las **tres últimas** velocidades. Si hay menos de tres, con las que haya. Un sprint a medias cuenta entero.

~~~
esperado = (o + 4·m + p) / 6        sigma = (p − o) / 6

pert(2, 4, 12)                 → (5.0, 1.666...)
rango([(3, 3, 3)])             → (3.0, 3.0)
sprints(90, [14, 22, 18, 20])  → 5
sprints(60, [14, 22, 18, 20])  → 3
~~~

La lista de velocidades tiene al menos un número, y la media es mayor que 0. No redondees en pert ni en rango: se aceptan diferencias de decimales muy pequeñas.

En **sprints**, cuidado con los decimales de Python: 130 entre la media de 8, 8 y 10 son 15 justos, pero la cuenta da 15.000000000000002 y al subir sale 16. **Multiplica primero y divide una sola vez.** No cambies la lista que recibes.`,
    starter: `def pert(o, m, p):
    pass


def rango(tareas):
    pass


def sprints(puntos, velocidades):
    pass
`,
    solution: `import math


def pert(o, m, p):
    if not o <= m <= p:
        raise ValueError("Debe ser optimista <= probable <= pesimista")
    return (o + 4 * m + p) / 6, (p - o) / 6


def rango(tareas):
    esperado = varianza = 0
    for tarea in tareas:
        e, sigma = pert(*tarea)
        esperado += e
        varianza += sigma ** 2
    margen = 2 * math.sqrt(varianza)
    return esperado - margen, esperado + margen


def sprints(puntos, velocidades):
    ultimas = velocidades[-3:]
    return math.ceil(puntos * len(ultimas) / sum(ultimas))
`,
    checks: [
      [/raise\s+ValueError/, 'Rechazas estimaciones imposibles', 'Los tres van en orden: o <= m <= p. Si no, lanza ValueError.', 2],
      [/\*\*\s*2|sigma\s*\*\s*sigma|(\b\w+)\s*\*\s*\1\b|pow\s*\(|hypot|variance/, 'Sumas varianzas, no sigmas', 'Eleva cada sigma al cuadrado, suma y saca la raíz al final.', 2],
      [/ceil|-\s*\(\s*-|\/\/|%|\+=\s*1|while/, 'Calculas los sprints que faltan', 'math.ceil(4.5) da 5: un sprint a medias cuenta entero.', 2],
    ],
    guia: {
      dibujo: { titulo: 'De tres números a un rango', arte: `
 o ──────── m ──────────────── p
        esperado = (o + 4m + p) / 6
        sigma    = (p − o) / 6

 total:  suma los esperados
         suma los sigma², y saca la raíz

 rango:  esperado − 2 sigma  a  esperado + 2 sigma` },
      modelo: { titulo: 'Modelo: juntar distancias con cuadrados', codigo: `import math

pasos = [3, 4]                 # 3 al norte y 4 al este

suma = 0
for paso in pasos:
    suma += paso ** 2          # 9 + 16

print(math.sqrt(suma))         # 5.0, no 7
print(math.ceil(5.2))          # 6: hacia arriba` },
      trampas: [
        'Sumar las sigmas directamente da un rango demasiado ancho.',
        'round(4.4) da 4 y te deja un sprint corto. Usa ceil.',
        'Dividir entre la media deja decimales sueltos. Usa una sola división: puntos por cuántas velocidades, entre su suma.',
      ],
    },
    hints: [
      'En pert, Python deja escribir la condición como en matemáticas: o <= m <= p.',
      'En rango, llama a pert por cada tarea. Lleva dos sumas: la de esperados y la de sigmas al cuadrado.',
      'La sigma total es la raíz cuadrada de la suma de cuadrados: math.sqrt(...).',
      'Las tres últimas son velocidades[-3:], aunque haya menos. Dividir entre la media es lo mismo que multiplicar por cuántas son y dividir entre su suma. Después, redondea hacia arriba.',
    ],
    learn: ['Estimación PERT', 'Varianza', 'Velocidad del equipo'],
    search: ['estimación pert tres valores', 'python math ceil'],
  }),

  reto('rd-7', 3, 'La ruta crítica', {
    brief: `Calcula cuánto dura un proyecto y qué tareas no se pueden retrasar. Las tareas son un diccionario **nombre: (días, espera_a)**:

~~~
plan = {
    "diseño":  (3, []),
    "pagos":   (5, ["diseño"]),
    "correo":  (2, ["diseño"]),
    "pruebas": (4, ["pagos", "correo"]),
}
~~~

- **fechas(tareas)**: un diccionario **nombre: (empieza, acaba)**, lo más pronto posible. Se cuenta desde el día 0. Si unas tareas se esperan **en círculo**, lanza **ValueError**.
- **holguras(tareas)**: un diccionario **nombre: días** que se puede retrasar cada una sin mover el final del proyecto.
- **ruta_critica(tareas)**: los nombres de las tareas con holgura 0, ordenados por el día en que empiezan. Si empatan, en el orden del diccionario.

~~~
fechas(plan)["pruebas"]  → (8, 12)
holguras(plan)           → {"diseño": 0, "pagos": 0, "correo": 3, "pruebas": 0}
ruta_critica(plan)       → ["diseño", "pagos", "pruebas"]
~~~

Las tareas pueden venir en **cualquier orden**: una puede aparecer antes que las que espera. Los días son enteros mayores que 0 y todas las que se esperan existen. Hay al menos una tarea. No cambies el diccionario que recibes.`,
    starter: `def fechas(tareas):
    pass


def holguras(tareas):
    pass


def ruta_critica(tareas):
    pass
`,
    solution: `def fechas(tareas):
    listas = {}
    while len(listas) < len(tareas):
        avance = False
        for nombre, (dias, espera) in tareas.items():
            if nombre not in listas and all(e in listas for e in espera):
                empieza = max((listas[e][1] for e in espera), default=0)
                listas[nombre] = (empieza, empieza + dias)
                avance = True
        if not avance:
            raise ValueError("Hay tareas que se esperan en círculo")
    return listas


def holguras(tareas):
    pronto = fechas(tareas)
    final = max(acaba for _, acaba in pronto.values())
    puede_acabar = {nombre: final for nombre in tareas}
    # De la que acaba más tarde a la que acaba antes: al llegar a una, las que la esperan ya están hechas.
    for nombre in sorted(tareas, key=lambda n: pronto[n][1], reverse=True):
        dias, espera = tareas[nombre]
        for previa in espera:
            puede_acabar[previa] = min(puede_acabar[previa], puede_acabar[nombre] - dias)
    return {nombre: puede_acabar[nombre] - pronto[nombre][1] for nombre in tareas}


def ruta_critica(tareas):
    pronto, libre = fechas(tareas), holguras(tareas)
    return sorted((n for n in tareas if libre[n] == 0), key=lambda n: pronto[n][0])
`,
    checks: [
      [/\bmax\s*\(|sorted\s*\(|>/, 'Comparas las fechas de varias tareas', 'Una tarea empieza cuando acaba la última de las que espera: max(...).', 2],
      [/def\s+holguras[\s\S]*(?:\bmin\s*\(|\bmax\s*\(|sorted|[<>-])/, 'Calculas cuánto puede esperar cada una', 'Puede acabar cuando la necesite la primera que la espera: min(...).', 2],
      [/raise\s+ValueError/, 'Detectas los círculos', 'Si en una vuelta entera no avanza ninguna tarea, se esperan entre ellas.', 2],
    ],
    guia: {
      dibujo: { titulo: 'El plan en una línea del tiempo', arte: `
 día     0  1  2  3  4  5  6  7  8  9 10 11 12
 diseño  █████████
 pagos            ███████████████
 correo           ██████·········         holgura 3
 pruebas                         ████████████

 Ida:     empieza cuando acaba la última que espera
 Vuelta:  puede acabar cuando la necesite la primera` },
      modelo: { titulo: 'Modelo: repetir hasta que todo esté listo', codigo: `necesita = {"pan": ["masa"], "masa": ["harina"], "harina": []}

hechas = []
while len(hechas) < len(necesita):
    avance = False
    for cosa, antes in necesita.items():
        if cosa not in hechas and all(a in hechas for a in antes):
            hechas.append(cosa)
            avance = True
    if not avance:
        raise ValueError("se esperan en círculo")

print(hechas)      # ['harina', 'masa', 'pan']` },
      trampas: [
        'max() de una lista vacía da error. Usa max(..., default=0) para las que no esperan a nadie.',
        'La duración del proyecto es el mayor "acaba", no la suma de los días.',
        'La holgura mira a todas las que la esperan, no solo a la primera.',
      ],
    },
    hints: [
      'En fechas, repite: busca las tareas cuyas esperas ya tienen fecha y ponles la suya.',
      'Empieza en el mayor "acaba" de las que espera. Acaba en empieza + días.',
      'En holguras, supón primero que todas pueden acabar el último día. Después recorre de la que acaba más tarde a la que acaba antes: sorted(tareas, key=..., reverse=True). Así, cuando llegas a una, su límite ya es el definitivo.',
      'Cada tarea pone un límite a las que espera: deben acabar, como muy tarde, en su "puede acabar" menos sus días. Quédate con el menor.',
    ],
    learn: ['Ruta crítica', 'Holgura', 'Dependencias'],
    search: ['ruta crítica holgura ejemplo resuelto', 'método cpm paso hacia atrás'],
  }),

  reto('rd-8', 4, 'Reto final: el plan de BusTicket', {
    brief: `BusTicket va a crecer. Escribe la herramienta que ayuda a planear el trabajo.

Los enlaces de trazabilidad son parejas **(de, a)**: "de" da lugar a "a". Los códigos de las pruebas empiezan por **"P-"**.

- **afectados(enlaces, cambio)**: **todo** lo que cuelga de ese código, directa o indirectamente, en orden alfabético y sin incluir el propio código.
- **sin_prueba(enlaces, requisitos)**: los requisitos de la lista desde los que no se llega a ninguna prueba, en el orden de la lista.
- **planear(requisitos, capacidad)**: reparte los requisitos en sprints y devuelve una lista de listas de códigos.

Cada requisito es una tupla **(codigo, prioridad, puntos, espera_a)**. La prioridad **1** es la más urgente. **capacidad** son los puntos que caben en cada sprint.

Reglas de **planear**. Llena un sprint así, una y otra vez:

- Mira los que faltan. Sirven los que **caben** en los puntos que quedan y cuyas esperas **ya están planeadas**, en un sprint anterior o antes en este mismo.
- De los que sirven, toma el de prioridad más urgente. Si empatan, el que va antes en la lista.
- Cuando no sirve ninguno, empieza el sprint siguiente.
- Si un sprint se queda vacío y aún faltan requisitos, el plan es imposible: lanza **ValueError**.

~~~
enlaces = [("RF-1", "CU-1"), ("CU-1", "Viaje"), ("Viaje", "P-1"), ("RF-2", "CU-2")]
afectados(enlaces, "RF-1")             → ["CU-1", "P-1", "Viaje"]
sin_prueba(enlaces, ["RF-1", "RF-2"])  → ["RF-2"]

pedidos = [("buscar", 2, 3, []), ("pagar", 1, 5, ["elegir"]), ("elegir", 1, 3, []), ("cupones", 3, 2, [])]
planear(pedidos, 8)                    → [["elegir", "pagar"], ["buscar", "cupones"]]
~~~

"pagar" es urgente y va antes que "elegir" en la lista, pero la espera. No cambies las listas que recibes.`,
    starter: `def afectados(enlaces, cambio):
    pass


def sin_prueba(enlaces, requisitos):
    pass


def planear(requisitos, capacidad):
    pass
`,
    solution: `def afectados(enlaces, cambio):
    vistos = {cambio}
    por_mirar = [cambio]
    while por_mirar:
        actual = por_mirar.pop()
        for de, a in enlaces:
            if de == actual and a not in vistos:
                vistos.add(a)
                por_mirar.append(a)
    return sorted(vistos - {cambio})


def sin_prueba(enlaces, requisitos):
    return [r for r in requisitos if not any(x.startswith("P-") for x in afectados(enlaces, r))]


def planear(requisitos, capacidad):
    faltan = list(requisitos)
    planeados = set()
    sprints = []
    while faltan:
        sprint, quedan = [], capacidad
        while True:
            sirven = [r for r in faltan if r[2] <= quedan and all(e in planeados for e in r[3])]
            if not sirven:
                break
            elegido = min(sirven, key=lambda r: r[1])
            faltan.remove(elegido)
            planeados.add(elegido[0])
            sprint.append(elegido[0])
            quedan -= elegido[2]
        if not sprint:
            raise ValueError("Hay requisitos que no caben o se esperan en círculo")
        sprints.append(sprint)
    return sprints
`,
    checks: [
      [/while|def\s+(\w+)\s*\([\s\S]*?\n\s+[^\n]*\b\1\s*\(/, 'Repites hasta que no queda nada', 'En afectados no basta con el siguiente: mira también lo que cuelga de él.', 2],
      [/startswith\s*\(|\[\s*:\s*2\s*\]|["']P-["']/, 'Reconoces las pruebas', 'codigo.startswith("P-")', 2],
      [/raise\s+ValueError/, 'Avisas si el plan es imposible', 'Un sprint vacío quiere decir que nada puede avanzar.', 2],
    ],
    guia: {
      dibujo: { titulo: 'Llenar un sprint', arte: `
 ¿Cabe?  ¿Lo que espera ya está planeado?
      │ sí a las dos
      ▼
 de esos, el más urgente ─▶ al sprint
      │
      └─ vuelve a mirar: ahora pueden servir otros

 No sirve ninguno ─▶ sprint nuevo` },
      modelo: { titulo: 'Modelo: elegir el mejor de los que sirven', codigo: `recados = [("banco", 2, 30), ("médico", 1, 50), ("pan", 3, 10)]
minutos = 65                       # nombre, urgencia, lo que tarda
hechos = []

while True:
    caben = [r for r in recados if r[2] <= minutos and r[0] not in hechos]
    if not caben:
        break
    mejor = min(caben, key=lambda r: r[1])    # el más urgente
    hechos.append(mejor[0])
    minutos -= mejor[2]

print(hechos)      # ['médico', 'pan']` },
      trampas: [
        'Ordenar una sola vez al principio no basta: al planear uno, otros empiezan a servir.',
        'Si el más urgente no cabe, mira los demás. Puede que otro sí quepa.',
        'No quites elementos de la lista que recibes: trabaja con una copia.',
      ],
    },
    hints: [
      'afectados es un recorrido: lleva un set de vistos y una lista de los que faltan por mirar.',
      'sin_prueba sale en una línea si usas afectados.',
      'En planear, usa dos bucles: el de fuera crea sprints y el de dentro los llena.',
      'Dentro, vuelve a calcular en cada vuelta los que sirven. min con key se queda con el primero si hay empate.',
    ],
    learn: ['Trazabilidad', 'Priorizar', 'Planear por capacidad'],
    search: ['matriz de trazabilidad de requisitos', 'python min con key'],
  }),
];

module.exports = { tracks, challenges };
