// El recorrido "Mira → Entiende → Practica guiado" de las 15 etapas del gran proyecto Antojo.
// Cada etapa se explica con otro negocio (mochilas, un cine, un hotel...), nunca con la solución del reto.
// El formato está en FORMATO.md.

module.exports = {
  'antojo-1': {
    corto: 'Modelar con clases',
    min: 10,
    ejemplos: ['Pedido("Ana", {"taco": 3, "agua": 1}).subtotal(MENU)', 'Pedido("Beto").lineas'],
    video: [
      {
        titulo: 'La idea: ponerle nombre a las cosas',
        codigo: `from dataclasses import dataclass, field

@dataclass
class Mochila:
    dueno: str
    cosas: dict = field(default_factory=dict)

m = Mochila("Iván")        # m.cosas == {}`,
        subtitulos: [
          'Antes de programar pantallas, di qué cosas existen. Aquí: una mochila.',
          'dataclass escribe el __init__ por ti: solo declaras los datos.',
          'default_factory=dict significa: cada mochila nueva estrena su propio diccionario.',
        ],
      },
      {
        titulo: 'Acumular en un diccionario',
        codigo: `votos = {}

def votar(nombre, cuantos=1):
    votos[nombre] = votos.get(nombre, 0) + cuantos

votar("lirio")
votar("rosa", 3)
votar("lirio")      # {"lirio": 2, "rosa": 3}`,
        subtitulos: [
          'get(nombre, 0) da lo que ya había, o 0 si es la primera vez.',
          'Así se suma sobre lo anterior en vez de pisarlo.',
          'cuantos=1 es un valor por defecto: si no lo dices, vale 1.',
          'Dentro de una clase, el diccionario sería self.algo.',
        ],
      },
      {
        titulo: 'Sumar todo en una línea',
        codigo: `gramos = {"mapa": 50, "agua": 500}      # el catálogo
llevo = {"agua": 2, "mapa": 1}          # cuántas de cada una

peso = sum(gramos[c] * n for c, n in llevo.items())    # 1050`,
        subtitulos: [
          'items() da cada pareja: la cosa y cuántas hay.',
          'Por cada una se mira el dato en el catálogo y se multiplica.',
          'sum junta todos los resultados. Si no hay nada, da 0.',
          'Con dinero se usan centavos enteros: los decimales no son exactos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `@dataclass
class Mochila:
    cosas: dict = {}                              # ValueError: Python no lo permite

@dataclass
class Mochila:
    cosas: dict = field(default_factory=dict)     # bien`,
        subtitulos: [
          'Un {} escrito ahí sería el mismo diccionario para todas las mochilas.',
          'Python lo detecta y da un error al crear la clase.',
          'Se arregla con field(default_factory=dict). Acuérdate de importar field.',
        ],
      },
    ],
    traza: {
      codigo: `gramos = {"mapa": 50, "agua": 500}
mochila = {}
for cosa in ["agua", "mapa", "agua"]:
    mochila[cosa] = mochila.get(cosa, 0) + 1
total = 0
for cosa, cuantas in mochila.items():
    total = total + gramos[cosa] * cuantas
print(mochila, total)`,
      notas: {
        1: 'El catálogo: cuánto pesa cada cosa.',
        2: 'La mochila empieza vacía.',
        3: 'Vamos metiendo las cosas, una por una.',
        4: 'Lo que ya había (o 0) más uno. La segunda agua pasa de 1 a 2.',
        5: 'El peso total arranca en 0.',
        6: 'Ahora recorremos cada cosa con su cantidad.',
        7: 'Peso de una por cuántas hay, sumado a lo anterior.',
        8: 'Se ve el contenido y el peso.',
        fin: 'Un diccionario para "cuántas" y otro para "cuánto vale cada una".',
      },
    },
    quiz: {
      pregunta: '¿Cómo queda mochila al final?',
      expr: 'mochila',
      opciones: ['{"agua": 1, "mapa": 1}', '{"agua": 2, "mapa": 1}', '{"agua": 500, "mapa": 50}'],
      correcta: 1,
      porque: [
        'No: la segunda agua se suma sobre la primera.',
        'Sí: dos aguas y un mapa.',
        'No: esos son los gramos del catálogo; la mochila guarda cantidades.',
      ],
    },
    guiado: {
      enunciado: 'Un álbum de cromos: cada álbum tiene sus propios cromos, pegar acumula copias y total las cuenta.',
      codigo: `from dataclasses import dataclass, field

@dataclass
class Album:
    dueno: str
    cromos: dict = field(default_factory=___)

    def pegar(self, numero, copias=1):
        self.cromos[numero] = self.cromos.___(numero, 0) + copias

    def total(self):
        return sum(self.cromos.___())`,
      huecos: [
        { ok: ['dict'], pista: 'El tipo vacío que quieres estrenar en cada álbum, sin paréntesis.' },
        { ok: ['get'], pista: 'El método que devuelve 0 si la llave no existe.' },
        { ok: ['values'], pista: 'Solo las cantidades del diccionario.' },
      ],
      comprueba: '(lambda a, b: (a.pegar(7), a.pegar(7, 2), a.cromos == {7: 3} and b.cromos == {} and a.total() == 3)[-1])(Album("Ana"), Album("Leo"))',
    },
  },

  'antojo-2': {
    corto: 'Reglas de precio',
    min: 10,
    ejemplos: ['cobro(Pedido("Ana", {"taco": 4}), MENU, "martes")', 'cobro(Pedido("Beto", {"torta": 3}), MENU, "lunes")'],
    video: [
      {
        titulo: 'La idea: una función por promoción',
        codigo: `def rebaja_jueves(entradas, dia):
    if dia != "jueves":
        return 0
    return entradas // 3 * 800      # una gratis por cada 3`,
        subtitulos: [
          'En un cine, cada promoción es su propia función.',
          'Si no toca ese día, devuelve 0: no hay rebaja.',
          '// es la división entera: 7 entradas tienen 2 grupos de 3.',
          'Mismos datos, mismo resultado: se prueba en un segundo.',
        ],
      },
      {
        titulo: 'Una lista de reglas',
        codigo: `REBAJAS = [rebaja_jueves, rebaja_grupo]      # sin paréntesis

mayor = max(r(entradas, dia) for r in REBAJAS)    # solo la mejor
todas = sum(r(entradas, dia) for r in REBAJAS)    # se acumulan`,
        subtitulos: [
          'Una función se puede guardar en una lista sin llamarla.',
          'max se queda con la rebaja más grande; sum las junta todas.',
          'Para saber cuál usar, mira qué dice el negocio.',
          'Una promoción nueva: una función más y apuntarla en la lista.',
        ],
      },
      {
        titulo: 'Porcentajes, topes y el desglose',
        codigo: `diez = precio * 10 // 100        # 10% sin decimales
cargo = 0 if compra == 0 or compra >= 3000 else 150

return {"compra": compra, "cargo": cargo, "pagar": compra + cargo}`,
        subtitulos: [
          'Un porcentaje con enteros: multiplica y divide con //.',
          '"Gratis desde 3000" incluye el 3000 justo: usa >=.',
          'Si el tope se mide después de la rebaja, primero resta la rebaja.',
          'Devolver un diccionario enseña de dónde sale cada centavo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `REBAJAS = [rebaja_jueves(3, "jueves")]    # mal: guarda un número
REBAJAS = [rebaja_jueves]                  # bien: guarda la función

# y no olvides el carrito vacío: no se cobra ningún cargo`,
        subtitulos: [
          'Con paréntesis, la función se ejecuta y en la lista queda su resultado.',
          'Los casos límite (vacío, justo el tope, otro día) son donde fallan las reglas.',
          'Pruébalos siempre antes de dar el trabajo por hecho.',
        ],
      },
    ],
    traza: {
      codigo: `def por_grupo(personas):
    return 500 if personas >= 4 else 0

def por_parejas(personas):
    return personas // 2 * 200

ofertas = [por_grupo, por_parejas]
mejor = 0
for oferta in ofertas:
    mejor = max(mejor, oferta(5))
print(mejor)`,
      notas: {
        7: 'La lista guarda las dos funciones, sin llamarlas.',
        8: 'Aún no hay ninguna rebaja.',
        9: 'Se prueba cada oferta, una detrás de otra.',
        10: 'Se llama a la oferta y nos quedamos con el número más grande.',
        2: 'Hay 5 personas, 4 o más: esta oferta vale 500.',
        5: '5 // 2 son 2 parejas: 2 por 200 son 400.',
        11: 'Se enseña la mejor.',
        fin: 'Ganó la de grupo: las rebajas no se sumaron.',
      },
    },
    quiz: {
      pregunta: '¿Cuánto vale mejor?',
      expr: 'mejor',
      opciones: ['900', '500', '400'],
      correcta: 1,
      porque: [
        'No: eso sería sumarlas, y aquí se elige una.',
        'Sí: max se queda con la mayor.',
        'No: 400 es la de parejas, que es menor.',
      ],
    },
    guiado: {
      enunciado: 'El cine: los jueves una entrada gratis por cada 3, o 1000 de rebaja a grupos. Solo vale la mayor.',
      codigo: `def rebaja_jueves(entradas, dia):
    if dia ___ "jueves":
        return 0
    return entradas ___ 3 * 800

def rebaja_grupo(entradas, dia):
    return 1000 if entradas >= 6 else 0

REBAJAS = [rebaja_jueves, ___]

def pagar(entradas, dia):
    rebaja = ___(r(entradas, dia) for r in REBAJAS)
    return entradas * 800 - rebaja`,
      huecos: [
        { ok: ['!='], pista: 'Si el día es distinto de jueves, no hay rebaja.' },
        { ok: ['//'], pista: 'División entera: cuántos grupos de 3 completos.' },
        { ok: ['rebaja_grupo'], pista: 'El nombre de la otra regla, sin paréntesis.' },
        { ok: ['max'], pista: 'La mayor de todas.' },
      ],
      comprueba: 'pagar(6, "jueves") == 3200 and pagar(6, "lunes") == 3800 and pagar(0, "jueves") == 0',
    },
  },

  'antojo-3': {
    corto: 'Validar en la puerta',
    min: 10,
    ejemplos: [
      'validar_pedido({"cliente": " Ana ", "lineas": [{"plato": "taco", "cantidad": 2}]}, MENU)',
      'validar_pedido({"cliente": "Ana", "lineas": [{"plato": "taco", "cantidad": -3}]}, MENU)',
    ],
    video: [
      {
        titulo: 'La idea: el portero',
        codigo: `# lo que manda un formulario de hotel
{"huesped": "   ", "noches": -4}
{"huesped": 7}
"hola"`,
        subtitulos: [
          'Lo que llega de fuera puede ser cualquier cosa, aunque la app diga que ya lo revisó.',
          'Como un portero: se revisa una vez, en la entrada.',
          'Primero la forma (¿es un diccionario?), después cada campo.',
        ],
      },
      {
        titulo: 'Preguntar por el tipo y el contenido',
        codigo: `isinstance(datos, dict)            # ¿es un diccionario?
isinstance(extras, list) and extras    # ¿lista con algo dentro?
"  Eva  ".strip()                  # "Eva"
datos.get("huesped")               # None si no está
type(noches) is int and 1 <= noches <= 14`,
        subtitulos: [
          'isinstance pregunta de qué tipo es algo.',
          'Una lista vacía y un texto vacío cuentan como falso.',
          'strip quita los espacios de los lados: "   " se queda en nada.',
          'get no revienta si falta la llave. Un rango se escribe tal cual.',
        ],
      },
      {
        titulo: 'Avisar con una excepción',
        codigo: `class ReservaMala(Exception):
    def __init__(self, campo, mensaje):
        super().__init__(mensaje)
        self.campo = campo

raise ReservaMala("noches", "De 1 a 14 noches")`,
        subtitulos: [
          'raise corta la función y avisa a quien la llamó.',
          'La excepción lleva el campo que está mal: así la app marca esa casilla.',
          'Con varias líneas se revisa cada una dentro de un for.',
          'Si todo está bien, devuelve el dato ya limpio.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `isinstance(True, int)     # True  (¡sorpresa!)
type(True) is int         # False

datos["huesped"]          # KeyError si no viene
datos.get("huesped")      # None: puedes responder bien`,
        subtitulos: [
          'Para Python, True también cuenta como número entero.',
          'Si solo quieres enteros de verdad, compara con type.',
          'Y no des por hecho que las llaves existen: usa get.',
        ],
      },
    ],
    traza: {
      codigo: `class Mala(Exception):
    def __init__(self, campo):
        self.campo = campo

noches = True
try:
    if type(noches) is not int:
        raise Mala("noches")
    print("vale")
except Mala as e:
    print("falla", e.campo)`,
      notas: {
        5: 'Llega un True donde debía ir un número.',
        6: 'Intentamos revisarlo.',
        7: 'type(True) es bool, no int: la condición se cumple.',
        8: 'Se lanza la excepción: lo que queda del try se salta.',
        3: 'La excepción guarda qué campo está mal.',
        10: 'Aquí se atrapa y se llama e.',
        11: 'Se enseña el campo que falló.',
        fin: 'El dato malo no pasó la puerta.',
      },
    },
    quiz: {
      pregunta: '¿Qué da isinstance(noches, int) si noches es True?',
      expr: 'isinstance(noches, int)',
      opciones: ['False', 'True', 'None'],
      correcta: 1,
      porque: [
        'No: por eso es una trampa. bool es un tipo de entero.',
        'Sí: para isinstance, True es un int. Por eso se usó type.',
        'No: isinstance siempre responde True o False.',
      ],
    },
    guiado: {
      enunciado: 'Un hotel revisa reservas: diccionario, nombre que no esté en blanco y de 1 a 14 noches.',
      codigo: `class ReservaMala(Exception):
    def __init__(self, campo, mensaje):
        super().__init__(mensaje)
        self.campo = campo

def revisar(datos):
    if not ___(datos, dict):
        raise ReservaMala("datos", "Tiene que ser un diccionario")
    huesped = datos.get("huesped")
    if not isinstance(huesped, str) or not huesped.___():
        raise ReservaMala("huesped", "Falta el nombre")
    noches = datos.get("noches")
    if ___(noches) is not int or not 1 <= noches <= ___:
        raise ReservaMala("noches", "De 1 a 14 noches")
    return huesped.strip()

def campo_malo(datos):
    try:
        revisar(datos)
    except ReservaMala as e:
        return e.campo`,
      huecos: [
        { ok: ['isinstance'], pista: 'La función que pregunta si algo es de un tipo.' },
        { ok: ['strip'], pista: 'Quita los espacios de los lados.' },
        { ok: ['type'], pista: 'Da el tipo exacto: así True no cuela.' },
        { ok: ['14'], pista: 'El máximo de noches.' },
      ],
      comprueba: 'campo_malo("x") == "datos" and campo_malo({"huesped": "  "}) == "huesped" and campo_malo({"huesped": "Eva", "noches": True}) == "noches" and campo_malo({"huesped": "Eva", "noches": 15}) == "noches" and revisar({"huesped": " Eva ", "noches": 14}) == "Eva"',
    },
  },

  'antojo-4': {
    corto: 'Servicio y repositorio',
    min: 12,
    ejemplos: [
      'ServicioPedidos(RepositorioMemoria(), MENU).crear({"cliente": "Ana", "lineas": [{"plato": "torta", "cantidad": 1}]}, "lunes")',
      'ServicioPedidos(RepositorioMemoria(), MENU).obtener(99)',
    ],
    video: [
      {
        titulo: 'La idea: cada quien su trabajo',
        codigo: `ventanilla  ──▶  Biblioteca (decide las reglas)
                     │
                     ▼
              AlmacenPrestamos (guarda y busca)`,
        subtitulos: [
          'En una biblioteca, quien decide si te prestan no es quien archiva las fichas.',
          'El servicio tiene las reglas. El repositorio solo guarda y busca.',
          'Así, cambiar de archivador no toca las reglas.',
        ],
      },
      {
        titulo: 'El repositorio',
        codigo: `multas = {}
numero = len(multas) + 1                     # 1, 2, 3...
multas[numero] = {**ficha, "numero": numero}

ficha = multas.get(numero)                   # None si no existe
copia = dict(ficha)
mias = [dict(f) for f in multas.values() if f["socio"] == "Eva"]`,
        subtitulos: [
          '{**ficha, "numero": numero} es una copia de la ficha con un dato más.',
          'get devuelve None cuando no está, sin reventar.',
          'dict(ficha) entrega una copia: así nadie cambia lo guardado sin querer.',
          'Una lista por comprensión filtra las de una persona.',
        ],
      },
      {
        titulo: 'El servicio',
        codigo: `class Biblioteca:
    def __init__(self, almacen):
        self.almacen = almacen       # se lo pasan desde fuera

    def consultar(self, numero):
        ficha = self.almacen.buscar(numero)
        if ficha is None:
            raise PrestamoNoExiste(numero)
        return ficha`,
        subtitulos: [
          'El almacén se pasa desde fuera: eso es inyección de dependencias.',
          'El servicio usa sus métodos; nunca mete la mano en sus datos.',
          'Si algo no existe, lo avisa con una excepción.',
          'Para crear: validar, calcular, guardar y devolver lo guardado, en ese orden.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: el servicio conoce las tripas del almacén
self.almacen.fichas[1] = ficha

# bien: pide las cosas
numero = self.almacen.guardar(ficha)`,
        subtitulos: [
          'Si el servicio toca el diccionario, ya no puedes cambiarlo por una base de datos.',
          'Habla solo con los métodos del repositorio.',
          'Y las reglas no se copian en cada ventanilla: viven en el servicio.',
        ],
      },
    ],
    traza: {
      codigo: `class Estante:
    def __init__(self):
        self.fichas = {}

estante = Estante()
numero = len(estante.fichas) + 1
estante.fichas[numero] = {"libro": "Momo", "numero": numero}
copia = dict(estante.fichas[1])
copia["libro"] = "Otro"
print(estante.fichas[1]["libro"])`,
      notas: {
        5: 'Se crea un estante.',
        3: 'Empieza sin fichas.',
        6: 'Cero fichas más uno: el primer número es 1.',
        7: 'La ficha queda guardada bajo su número.',
        8: 'dict hace una copia de la ficha.',
        9: 'Cambiamos la copia.',
        10: 'La original sigue igual.',
        fin: 'Entregar copias protege lo guardado.',
      },
    },
    quiz: {
      pregunta: 'Después de cambiar la copia, ¿qué libro dice la ficha guardada?',
      expr: 'estante.fichas[1]["libro"]',
      opciones: ['"Otro"', '"Momo"', 'None'],
      correcta: 1,
      porque: [
        'No: eso cambió solo en la copia.',
        'Sí: la original no se tocó.',
        'No: la ficha sigue ahí con su libro.',
      ],
    },
    guiado: {
      enunciado: 'La biblioteca: este archivador usa una lista. El servicio presta y consulta sin saber cómo se guarda.',
      codigo: `class PrestamoNoExiste(Exception):
    pass

class Archivador:
    def __init__(self):
        self.filas = []

    def guardar(self, ficha):
        numero = len(self.filas) + ___
        self.filas.append({___ficha, "numero": numero})
        return numero

    def buscar(self, numero):
        for ficha in self.filas:
            if ficha["numero"] == numero:
                return dict(ficha)
        return ___

class Biblioteca:
    def __init__(self, almacen):
        self.almacen = ___

    def prestar(self, socio, libro):
        numero = self.almacen.___({"socio": socio, "libro": libro})
        return self.almacen.buscar(numero)

    def consultar(self, numero):
        ficha = self.almacen.buscar(numero)
        if ficha is None:
            ___ PrestamoNoExiste(numero)
        return ficha`,
      huecos: [
        { ok: ['1'], pista: 'La primera ficha es la número 1.' },
        { ok: ['**'], pista: 'Dos signos que copian todo un diccionario dentro de otro.' },
        { ok: ['None'], pista: 'Lo que significa "no está".' },
        { ok: ['almacen'], pista: 'Lo que llegó por el paréntesis.' },
        { ok: ['guardar'], pista: 'El método del archivador que da el número.' },
        { ok: ['raise'], pista: 'La palabra para lanzar una excepción.' },
      ],
      comprueba: '(lambda b: b.prestar("Eva", "Momo") == {"socio": "Eva", "libro": "Momo", "numero": 1} and b.consultar(1)["libro"] == "Momo" and b.almacen.buscar(9) is None)(Biblioteca(Archivador()))',
    },
  },

  'antojo-5': {
    corto: 'Guardar en SQLite',
    min: 14,
    ejemplos: [
      'ServicioPedidos(RepositorioSQL(sqlite3.connect(":memory:")), MENU).crear({"cliente": "Ana", "lineas": [{"plato": "taco", "cantidad": 2}]}, "lunes")',
      'RepositorioSQL(sqlite3.connect(":memory:")).buscar(99)',
    ],
    video: [
      {
        titulo: 'La idea: un cuaderno que no se borra',
        codigo: `con = sqlite3.connect("veterinaria.db")
con.execute("CREATE TABLE citas (id INTEGER PRIMARY KEY, mascota TEXT)")
con.execute("INSERT INTO citas (mascota) VALUES (?)", ("Toby",))`,
        subtitulos: [
          'Lo que está en la memoria desaparece al apagar. Una base de datos no.',
          'sqlite3 viene con Python: la base es un archivo.',
          'Con ":memory:" vive en la memoria, útil para hacer pruebas.',
        ],
      },
      {
        titulo: 'Guardar todo junto',
        codigo: `with con:
    cur = con.execute("INSERT INTO citas (mascota) VALUES (?)", ("Toby",))
    numero = cur.lastrowid
    con.execute("INSERT INTO vacunas VALUES (?, ?, ?)", (numero, "rabia", 1))`,
        subtitulos: [
          'with con abre una transacción: se guarda todo, o nada.',
          'cur.lastrowid es el número que la base puso a la fila nueva.',
          'Ese número se usa para enlazar las filas hijas.',
          'Varias filas hijas se insertan con un for.',
        ],
      },
      {
        titulo: 'Leer de vuelta',
        codigo: `fila = con.execute("SELECT mascota FROM citas WHERE id = ?", (1,)).fetchone()
# ("Toby",)   o None

dosis = dict(con.execute("SELECT nombre, dosis FROM vacunas WHERE cita_id = ?", (1,)))

filas = con.execute("SELECT id FROM citas WHERE mascota = ? ORDER BY id", ("Toby",))
numeros = [f[0] for f in filas.fetchall()]`,
        subtitulos: [
          'fetchone da una fila como tupla, o None si no hay.',
          'Dos columnas se convierten en diccionario con dict.',
          'fetchall da todas las filas; ORDER BY las ordena.',
          'Con esos números puedes volver a buscar cada una completa.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `con.execute("SELECT * FROM citas WHERE mascota = '" + nombre + "'")   # peligro
con.execute("SELECT * FROM citas WHERE mascota = ?", (nombre,))        # bien`,
        subtitulos: [
          'Pegar el valor al texto permite colar órdenes SQL: inyección SQL.',
          'Con ?, el valor viaja aparte y nunca se confunde con la orden.',
          'Otro clásico: (nombre) no es una tupla; (nombre,) sí.',
        ],
      },
    ],
    traza: {
      codigo: `import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE mascotas (id INTEGER PRIMARY KEY, nombre TEXT)")
with con:
    cur = con.execute("INSERT INTO mascotas (nombre) VALUES (?)", ("Toby",))
numero = cur.lastrowid
fila = con.execute("SELECT nombre FROM mascotas WHERE id = ?", (numero,)).fetchone()
print(numero, fila)`,
      notas: {
        1: 'Se carga sqlite3.',
        2: 'Se abre una base en memoria.',
        3: 'Se crea la tabla; el id lo pone la base.',
        4: 'La transacción: al terminar el bloque, se confirma.',
        5: 'Se inserta Toby; el nombre va en el ?.',
        6: 'Se recoge el número que le tocó.',
        7: 'Se busca por ese número y se pide una fila.',
        8: 'La fila viene como tupla.',
        fin: 'Guardar, recoger el id y leer: eso es la persistencia.',
      },
    },
    quiz: {
      pregunta: '¿Qué hay en fila?',
      expr: 'fila',
      opciones: ['"Toby"', '("Toby",)', 'None'],
      correcta: 1,
      porque: [
        'No: aunque sea una sola columna, viene dentro de una tupla.',
        'Sí: el nombre está en fila[0].',
        'No: la mascota existe; None saldría con un id que no está.',
      ],
    },
    guiado: {
      enunciado: 'La veterinaria apunta una cita y sus vacunas, todo junto, y luego las lee.',
      codigo: `import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE citas (id INTEGER PRIMARY KEY, mascota TEXT)")
con.execute("CREATE TABLE vacunas (cita_id INTEGER, nombre TEXT, dosis INTEGER)")

def apuntar(mascota, vacunas):
    with ___:
        cur = con.execute("INSERT INTO citas (mascota) VALUES (?)", (mascota,))
        numero = cur.___
        for nombre, dosis in vacunas.items():
            con.execute("INSERT INTO vacunas VALUES (?, ?, ?)", (numero, nombre, dosis))
    return numero

def vacunas_de(numero):
    filas = con.execute("SELECT nombre, dosis FROM vacunas WHERE cita_id = ___", (numero___))
    return dict(filas)

apuntar("Toby", {"rabia": 1})`,
      huecos: [
        { ok: ['con'], pista: 'La conexión: así empieza la transacción.' },
        { ok: ['lastrowid'], pista: 'El id de la última fila insertada.' },
        { ok: ['?'], pista: 'El hueco para un parámetro.' },
        { ok: [','], pista: 'Lo que convierte un solo valor en tupla.' },
      ],
      comprueba: 'vacunas_de(1) == {"rabia": 1} and apuntar("Mishi", {}) == 2 and vacunas_de(99) == {}',
    },
  },

  'antojo-6': {
    corto: 'Una API REST',
    min: 12,
    ejemplos: [
      'Api(ServicioPedidos(RepositorioMemoria(), MENU)).manejar("GET", "/menu")',
      'Api(ServicioPedidos(RepositorioMemoria(), MENU)).manejar("POST", "/pedidos", {"cliente": "Ana", "lineas": []})',
      'Api(ServicioPedidos(RepositorioMemoria(), MENU)).manejar("DELETE", "/menu")',
    ],
    video: [
      {
        titulo: 'La idea: la ventanilla del programa',
        codigo: `GET  /clases        ver las clases
GET  /clases/3      ver la clase 3
POST /reservas      crear una reserva`,
        subtitulos: [
          'Una API es la ventanilla por donde otros programas piden cosas.',
          'La dirección nombra la cosa; el verbo dice qué hacer.',
          'La respuesta lleva un número y unos datos.',
        ],
      },
      {
        titulo: 'Los códigos',
        codigo: `200 aquí tienes        201 creado
400 tus datos están mal
404 no existe          405 con ese verbo, no`,
        subtitulos: [
          'Los que empiezan por 2 salieron bien.',
          'Los que empiezan por 4 son fallos de quien pide.',
          '201 es para algo recién creado.',
          '405: la ruta existe, pero no acepta ese verbo.',
        ],
      },
      {
        titulo: 'Leer la ruta y traducir errores',
        codigo: `partes = "/clases/3".strip("/").split("/")   # ["clases", "3"]

if len(partes) == 2 and partes[0] == "clases" and partes[1].isdigit():
    try:
        return 200, gimnasio.buscar(int(partes[1]))
    except ClaseNoExiste as e:
        return 404, {"error": str(e)}`,
        subtitulos: [
          'strip quita las barras de los lados y split parte la ruta.',
          'isdigit evita que int reviente con /clases/abc.',
          'La API no decide nada: llama al servicio y traduce sus excepciones.',
          'str(e) saca el mensaje; e.otro_dato saca lo que la excepción guarde.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `return 200, {"error": "No existe"}     # mal: dice que todo fue bien
return 404, {"error": "No existe"}     # bien`,
        subtitulos: [
          'Responder 200 con un error dentro engaña a quien llama.',
          'El código es lo primero que mira la otra app.',
          'Tampoco copies las reglas del servicio en la API.',
        ],
      },
    ],
    traza: {
      codigo: `ruta = "/clases/3"
partes = ruta.strip("/").split("/")
clases = {3: "Yoga"}
if len(partes) == 2 and partes[1].isdigit():
    numero = int(partes[1])
    if numero in clases:
        respuesta = (200, clases[numero])
    else:
        respuesta = (404, "No existe")
print(respuesta)`,
      notas: {
        1: 'Llega una ruta.',
        2: 'Se parte en trozos.',
        3: 'Las clases que hay.',
        4: 'Dos trozos y el segundo es un número.',
        5: 'El texto "3" pasa a ser el número 3.',
        6: '¿Existe esa clase?',
        7: 'Sí: 200 y la clase.',
        10: 'Se enseña la pareja (código, datos).',
        fin: 'Un enrutador es solo mirar los trozos de la ruta.',
      },
    },
    quiz: {
      pregunta: '¿Qué queda en respuesta?',
      expr: 'respuesta',
      opciones: ['(200, "Yoga")', '(404, "No existe")', '"Yoga"'],
      correcta: 0,
      porque: [
        'Sí: la clase 3 existe.',
        'No: eso pasaría con una clase que no está.',
        'No: se devuelve una pareja con el código delante.',
      ],
    },
    guiado: {
      enunciado: 'El gimnasio recibe reservas por POST /reservas y responde con el código que toca.',
      codigo: `class SinCupo(Exception):
    pass

class Gimnasio:
    def reservar(self, datos):
        if datos["clase"] != 1:
            raise SinCupo("Esa clase no está disponible")
        return {"id": 1, **datos}

def atender(gym, metodo, ruta, cuerpo=None):
    partes = ruta.strip("/").split("___")
    if partes == ["reservas"]:
        if metodo != "___":
            return 405, {"error": "Método no permitido"}
        try:
            return ___, gym.reservar(cuerpo)
        ___ SinCupo as e:
            return 400, {"error": str(e)}
    return ___, {"error": "Esa ruta no existe"}`,
      huecos: [
        { ok: ['/'], pista: 'El signo que separa los trozos de una ruta.' },
        { ok: ['POST'], pista: 'El verbo para crear.' },
        { ok: ['201'], pista: 'El código de "creado".' },
        { ok: ['except'], pista: 'La palabra que atrapa una excepción.' },
        { ok: ['404'], pista: 'El código de "no existe".' },
      ],
      comprueba: 'atender(Gimnasio(), "POST", "/reservas", {"clase": 1})[0] == 201 and atender(Gimnasio(), "GET", "/reservas")[0] == 405 and atender(Gimnasio(), "POST", "/reservas", {"clase": 9})[0] == 400 and atender(Gimnasio(), "GET", "/x")[0] == 404',
    },
  },
};
