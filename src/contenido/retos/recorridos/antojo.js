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

  'antojo-7': {
    corto: 'Quién eres y qué puedes',
    min: 14,
    ejemplos: [
      'ApiSegura(ServicioPedidos(RepositorioMemoria(), MENU)).manejar("GET", "/pedidos/1")',
      'ApiSegura(ServicioPedidos(RepositorioMemoria(), MENU)).manejar("POST", "/pedidos", {"cliente": "Beto", "lineas": [{"plato": "taco", "cantidad": 1}]}, {"Authorization": "Bearer tok-ana"})',
    ],
    video: [
      {
        titulo: 'La idea: dos preguntas',
        codigo: `¿Quién eres?              si no se sabe  ──▶ 401
¿Puedes ver esto?         si no puedes   ──▶ 403`,
        subtitulos: [
          'Autenticación: saber quién pide.',
          'Autorización: saber qué puede hacer.',
          'En un colegio: enseñar el carné y, aparte, tener permiso para entrar al archivo.',
        ],
      },
      {
        titulo: 'El token y su huella',
        codigo: `valor = cabeceras.get("Authorization", "")    # "Bearer abc123"
if valor.startswith("Bearer "):
    llave = valor[len("Bearer "):]             # "abc123"

socio = SOCIOS.get(huella(llave))              # None si no existe`,
        subtitulos: [
          'El token llega en la cabecera Authorization, detrás de la palabra Bearer.',
          'Un corte de texto separa la palabra del token.',
          'Se guarda la huella (hash), nunca el token: si roban la base, no sirve.',
          'Sin cabeceras, usa un diccionario vacío: (cabeceras or {}).',
        ],
      },
      {
        titulo: 'Permisos y de quién es',
        codigo: `def puede_leer(usuario, ficha):
    return usuario["rol"] == "profe" or ficha["alumno"] == usuario["nombre"]

nueva = {**cuerpo, "alumno": usuario["nombre"]}`,
        subtitulos: [
          'Puede leerla un profe, o el dueño de la ficha.',
          'Al crear algo, el dueño sale del token.',
          'La última llave gana: lo que mandó el cliente queda pisado.',
          'Primero se busca (404) y después se mira el permiso (403).',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: cualquiera cambia el número y ve lo de otro
return 200, NOTAS[numero]

# bien
if not puede_leer(usuario, ficha):
    return 403, {"error": "No es tuyo"}`,
        subtitulos: [
          'Este fallo se llama IDOR y es de los más comunes.',
          'Estar identificado no da permiso para verlo todo.',
          'Comprueba el dueño en cada petición de un dato.',
        ],
      },
    ],
    traza: {
      codigo: `import hashlib

def huella(llave):
    return hashlib.sha256(llave.encode()).hexdigest()

socios = {huella("abc"): "Leo"}
cabecera = "Bearer abc"
tipo, _, llave = cabecera.partition(" ")
quien = socios.get(huella(llave))
print(tipo, quien)`,
      notas: {
        1: 'hashlib sirve para calcular huellas.',
        6: 'Se guarda la huella del token junto al nombre.',
        4: 'La huella es un texto largo que no se puede deshacer.',
        7: 'La cabecera que llega con la petición.',
        8: 'partition separa por el primer espacio: la palabra y el token.',
        9: 'Se calcula la huella de lo recibido y se busca.',
        10: 'Sabemos quién es.',
        fin: 'Comparando huellas se identifica sin guardar el token.',
      },
    },
    quiz: {
      pregunta: '¿Qué vale quien?',
      expr: 'quien',
      opciones: ['"abc"', '"Leo"', 'None'],
      correcta: 1,
      porque: [
        'No: "abc" es el token, no el nombre.',
        'Sí: la huella coincide con la de Leo.',
        'No: saldría None con un token que no está.',
      ],
    },
    guiado: {
      enunciado: 'El colegio: cada alumno ve solo su nota; la profe ve todas.',
      codigo: `import hashlib

def huella(llave):
    return hashlib.sha256(llave.encode()).hexdigest()

SESIONES = {huella("llave-leo"): {"nombre": "Leo", "rol": "alumno"},
            huella("llave-eva"): {"nombre": "Eva", "rol": "profe"}}
NOTAS = {1: {"alumno": "Mia", "nota": 8}}

def quien_es(cabeceras):
    valor = (cabeceras or {}).get("___", "")
    if not valor.startswith("Bearer "):
        return None
    return SESIONES.get(___(valor[len("Bearer "):]))

def puede_leer(usuario, ficha):
    return usuario["rol"] == "profe" ___ ficha["alumno"] == usuario["nombre"]

def ver(numero, cabeceras=None):
    usuario = quien_es(cabeceras)
    if usuario is None:
        return ___, {}
    ficha = NOTAS.get(numero)
    if ficha is None:
        return 404, {}
    if not puede_leer(usuario, ficha):
        return ___, {}
    return 200, ficha`,
      huecos: [
        { ok: ['Authorization'], pista: 'El nombre de la cabecera donde viaja el token.' },
        { ok: ['huella'], pista: 'No se busca el token, sino su...' },
        { ok: ['or'], pista: 'Basta con que se cumpla una de las dos.' },
        { ok: ['401'], pista: '"No sé quién eres".' },
        { ok: ['403'], pista: '"Sé quién eres, pero no es tuyo".' },
      ],
      comprueba: 'ver(1)[0] == 401 and ver(1, {"Authorization": "Bearer llave-leo"})[0] == 403 and ver(1, {"Authorization": "Bearer llave-eva"})[0] == 200 and ver(7, {"Authorization": "Bearer llave-eva"})[0] == 404',
    },
  },

  'antojo-8': {
    corto: 'Errores y páginas',
    min: 14,
    ejemplos: ['paginar(list(range(1, 8)), pagina=3, tam=3)', 'atender(lambda: 1 / 0, [])', 'listar_pedidos([1, 2, 3], "pagina=2&tam=2")'],
    video: [
      {
        titulo: 'La idea: un solo mostrador de quejas',
        codigo: `TABLA = {FotoNoExiste: (404, "no_existe"),
         SinEspacio: (413, "sin_espacio")}

for clase, (numero, nombre) in TABLA.items():
    if isinstance(error, clase):
        return numero, {"error": {"codigo": nombre, "mensaje": str(error)}}`,
        subtitulos: [
          'Una tabla dice qué código le toca a cada error conocido.',
          'Así todas las respuestas de error tienen la misma forma.',
          'items() recorre la tabla; isinstance busca la que encaja.',
        ],
      },
      {
        titulo: 'Lo inesperado',
        codigo: `diario.append(repr(error))     # el detalle, para el equipo
return 500, {"error": {"codigo": "interno", "mensaje": "Algo falló"}}

def con_red(tarea):
    try:
        return tarea()
    except Exception as error:
        return responder(error)`,
        subtitulos: [
          'Un error que no está en la tabla es culpa nuestra: 500.',
          'repr guarda el tipo y el mensaje en el registro.',
          'Al cliente no se le enseñan detalles internos.',
          'La tarea se pasa sin llamarla y se ejecuta dentro del try.',
        ],
      },
      {
        titulo: 'Repartir en páginas',
        codigo: `inicio = (pagina - 1) * tam
trozo = fotos[inicio:inicio + tam]
paginas = (len(fotos) + tam - 1) // tam      # hacia arriba
tam = min(tam, 20)                           # un tope
datos = dict(parse_qsl("pagina=2&tam=5"))    # {"pagina": "2", "tam": "5"}`,
        subtitulos: [
          'La página 1 empieza en el 0, la 2 después de tam elementos.',
          'Cortar una lista fuera de rango no falla: da lo que haya.',
          'El tope se aplica antes de cortar. Una página o tamaño menor que 1 se rechaza.',
          'Lo que viene en la dirección es texto: hay que pasarlo con int.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `int("dos")       # ValueError

try:
    pagina = int(datos.get("pagina", 1))
except ValueError:
    raise DatoRaro("la página es un número")`,
        subtitulos: [
          'Convertir sin cuidado un texto del usuario revienta con un 500.',
          'Atrapa el ValueError y lánzalo como un error tuyo, que es un 400.',
          'Y no olvides el tope: sin él, alguien pide un millón de filas.',
        ],
      },
    ],
    traza: {
      codigo: `fotos = ["a", "b", "c", "d", "e"]
pagina = 3
por_pagina = 2
inicio = (pagina - 1) * por_pagina
trozo = fotos[inicio:inicio + por_pagina]
paginas = (len(fotos) + por_pagina - 1) // por_pagina
print(trozo, paginas)`,
      notas: {
        1: 'Cinco fotos.',
        2: 'Piden la tercera página.',
        3: 'De dos en dos.',
        4: 'Antes de la página 3 van 4 fotos: se empieza en la posición 4.',
        5: 'Se corta desde ahí; solo queda una.',
        6: '5 fotos de 2 en 2 son 3 páginas.',
        7: 'La última página va incompleta.',
        fin: 'Esto es paginar: calcular dónde empezar y cortar.',
      },
    },
    quiz: {
      pregunta: '¿Qué hay en trozo?',
      expr: 'trozo',
      opciones: ['["e"]', '["c", "d"]', '[]'],
      correcta: 0,
      porque: [
        'Sí: la tercera página solo tiene la quinta foto.',
        'No: esa es la página 2.',
        'No: todavía queda una foto.',
      ],
    },
    guiado: {
      enunciado: 'Un álbum en línea: errores desde un solo sitio y fotos por hojas, como mucho 20.',
      codigo: `from urllib.parse import parse_qsl

class SinEspacio(Exception):
    pass

TABLA = {SinEspacio: (413, "sin_espacio")}

def responder(error, diario):
    for clase, (numero, nombre) in TABLA.___():
        if isinstance(error, ___):
            return numero, nombre
    diario.append(___(error))
    return ___, "interno"

def hoja(fotos, direccion):
    datos = dict(parse_qsl(direccion))
    pagina = int(datos.get("pagina", 1))
    tam = ___(int(datos.get("tam", 2)), 20)
    inicio = (pagina - 1) * tam
    return fotos[inicio:inicio + tam]`,
      huecos: [
        { ok: ['items'], pista: 'Da cada pareja de llave y valor.' },
        { ok: ['clase'], pista: 'La llave de la tabla en esta vuelta.' },
        { ok: ['repr'], pista: 'La función que muestra el tipo y el mensaje.' },
        { ok: ['500'], pista: 'Fallo del servidor.' },
        { ok: ['min'], pista: 'El más pequeño de los dos pone el tope.' },
      ],
      comprueba: 'responder(SinEspacio(), []) == (413, "sin_espacio") and (lambda d: responder(KeyError("x"), d) == (500, "interno") and "KeyError" in d[0])([]) and hoja(list(range(30)), "tam=99") == list(range(20)) and hoja([1, 2, 3], "pagina=2") == [3]',
    },
  },

  'antojo-9': {
    corto: 'Puertos y adaptadores',
    min: 12,
    ejemplos: [
      'ServicioCobro(AdaptadorBancoBarrio(BancoBarrioSDK())).pagar({"id": 7, "total": 12500, "estado": "nuevo"})',
      'ServicioCobro(AdaptadorPagoRapido(PagoRapidoSDK())).pagar({"id": 8, "total": 12500, "estado": "nuevo"})',
      'ServicioCobro(AdaptadorPagoRapido(PagoRapidoSDK())).pagar({"id": 9, "total": 150000, "estado": "nuevo"})',
    ],
    video: [
      {
        titulo: 'La idea: el adaptador de enchufe',
        codigo: `negocio ──▶ avisar(destino, texto) ──┬──▶ AdaptadorSMS    ──▶ SDK de SMS
             (el puerto)            └──▶ AdaptadorCorreo ──▶ SDK de correo`,
        subtitulos: [
          'De viaje no cambias tu cargador: usas un adaptador.',
          'El negocio define el enchufe que quiere: eso es el puerto.',
          'Cada proveedor tiene un adaptador que traduce.',
          'Cambiar de proveedor es cambiar una pieza.',
        ],
      },
      {
        titulo: 'Traducir en el adaptador',
        codigo: `class AdaptadorSMS:
    def __init__(self, sdk):
        self.sdk = sdk

    def avisar(self, destino, texto):
        r = self.sdk.send(destino, texto)
        return {"ok": r["result"] == "SENT", "id": r["ref"]}`,
        subtitulos: [
          'El adaptador llama al proveedor con sus nombres y sus unidades.',
          'Aquí se convierte lo que haga falta: minutos a segundos, centavos a pesos.',
          'Si devuelve dos cosas: estado, folio = sdk.mandar(...).',
          'Todos los adaptadores responden con la misma forma.',
        ],
      },
      {
        titulo: 'El negocio solo conoce el puerto',
        codigo: `class Recordatorios:
    def __init__(self, canal):
        self.canal = canal

    def recordar(self, socio):
        r = self.canal.avisar(socio["contacto"], "Hoy hay clase")
        if not r["ok"]:
            raise NoSeEnvio("El canal lo rechazó")
        return {**socio, "aviso": r["id"]}`,
        subtitulos: [
          'El servicio recibe un canal y no sabe cuál es.',
          'Si el proveedor dice que no, se lanza un error propio del negocio.',
          'Se devuelve una copia con los datos nuevos: el original no cambia.',
          'Para probar, le pasas un canal falso que no envía nada.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: el negocio llama al SDK
self.sdk.send(destino, texto)

# bien: llama al puerto
self.canal.avisar(destino, texto)`,
        subtitulos: [
          'Si el SDK aparece en el negocio, cambiar de proveedor toca todo.',
          'Otro clásico: dar por bueno el envío sin mirar la respuesta.',
          'Y olvidar convertir las unidades que pide cada proveedor.',
        ],
      },
    ],
    traza: {
      codigo: `class AvisoFalso:
    def __init__(self):
        self.enviados = []

    def avisar(self, quien, texto):
        self.enviados.append((quien, texto))
        return True

def recordar(canal):
    return canal.avisar("Leo", "Hoy hay clase")

aviso = AvisoFalso()
ok = recordar(aviso)
print(ok, aviso.enviados)`,
      notas: {
        12: 'Creamos un canal de mentira.',
        3: 'Empieza sin envíos.',
        13: 'El negocio recibe el canal.',
        10: 'Solo usa avisar: no sabe qué hay detrás.',
        6: 'El falso apunta lo que le piden.',
        7: 'Dice que salió bien.',
        14: 'Podemos comprobar qué se habría enviado.',
        fin: 'Probado sin mandar ningún mensaje real.',
      },
    },
    quiz: {
      pregunta: '¿Cuántos envíos apuntó el canal falso?',
      expr: 'len(aviso.enviados)',
      opciones: ['0', '1', '2'],
      correcta: 1,
      porque: [
        'No: recordar llamó a avisar.',
        'Sí: una llamada, un apunte.',
        'No: solo se llamó una vez.',
      ],
    },
    guiado: {
      enunciado: 'Dos proveedores de avisos distintos detrás del mismo puerto: avisar(destino, texto, minutos).',
      codigo: `class CorreoSDK:          # de otra empresa: mandar devuelve (estado, folio); 200 es éxito
    def mandar(self, buzon, mensaje, horas):
        return (200, "C-1") if "@" in buzon else (550, "")

class SMSSDK:             # de otra empresa: quiere segundos
    def send(self, phone, text, seconds):
        return {"result": "SENT", "ref": "S-" + str(seconds)}

class AdaptadorCorreo:
    def __init__(self, sdk):
        self.sdk = sdk

    def avisar(self, destino, texto, minutos):
        estado, folio = self.sdk.___(destino, texto, minutos / 60)
        return {"ok": estado == ___, "id": folio or None}

class AdaptadorSMS:
    def __init__(self, sdk):
        self.sdk = sdk

    def avisar(self, destino, texto, minutos):
        r = self.sdk.send(destino, texto, minutos ___ 60)
        return {"ok": r["result"] == "SENT", "id": r["___"]}

class Recordatorios:
    def __init__(self, canal):
        self.canal = canal

    def recordar(self, socio):
        r = self.canal.___(socio["contacto"], "Hoy hay clase", 30)
        return {**socio, "aviso": r["id"]}`,
      huecos: [
        { ok: ['mandar'], pista: 'El nombre que usa el SDK de correo.' },
        { ok: ['200'], pista: 'El estado de éxito de ese proveedor.' },
        { ok: ['*'], pista: 'De minutos a segundos.' },
        { ok: ['ref'], pista: 'La llave donde SMS pone su referencia.' },
        { ok: ['avisar'], pista: 'El método del puerto, no el de un SDK.' },
      ],
      comprueba: 'Recordatorios(AdaptadorCorreo(CorreoSDK())).recordar({"contacto": "a@b.com"})["aviso"] == "C-1" and AdaptadorSMS(SMSSDK()).avisar("555", "x", 2) == {"ok": True, "id": "S-120"} and AdaptadorCorreo(CorreoSDK()).avisar("mal", "x", 2) == {"ok": False, "id": None}',
    },
  },

  'antojo-10': {
    corto: 'Cobrar una sola vez',
    min: 15,
    ejemplos: [
      'CobradorIdempotente(sqlite3.connect(":memory:"), PasarelaFalsa()).pagar("k-1", 7, 9000)',
      '[c := CobradorIdempotente(sqlite3.connect(":memory:"), PasarelaFalsa()), c.pagar("k-1", 7, 9000), c.pagar("k-1", 7, 9000), c.pasarela.cargos][1:]',
    ],
    video: [
      {
        titulo: 'La idea: repetir sin repetir el efecto',
        codigo: `enviar regalo (clave "abc")   ──▶ se envía
enviar regalo (clave "abc")   ──▶ "ya está": la misma respuesta`,
        subtitulos: [
          'La señal se corta y la app vuelve a mandar lo mismo.',
          'Como el botón del ascensor: pulsarlo dos veces no llama a dos.',
          'La app manda una clave única por cada intención.',
          'Con la misma clave, se devuelve lo de antes sin volver a hacerlo.',
        ],
      },
      {
        titulo: 'Reservar la clave',
        codigo: `con.execute("CREATE TABLE usados (codigo TEXT PRIMARY KEY)")

try:
    with con:
        con.execute("INSERT INTO usados VALUES (?)", (codigo,))
except sqlite3.IntegrityError:
    ...   # ya existía`,
        subtitulos: [
          'PRIMARY KEY no deja entrar dos veces el mismo valor.',
          'El segundo intento lanza sqlite3.IntegrityError.',
          'Se reserva antes de hacer la acción: así dos a la vez no la hacen dos veces.',
        ],
      },
      {
        titulo: 'Firma, respuesta y fallos',
        codigo: `firma = para + ":" + regalo                 # qué se pidió
texto = json.dumps({"numero": 4})            # guardar
json.loads(texto)                            # recuperar

try:
    enviar()
except Exception:
    con.execute("DELETE FROM envios WHERE clave = ?", (clave,))
    raise`,
        subtitulos: [
          'Misma clave con otra firma: alguien la está usando mal, es un error.',
          'Reservada pero sin respuesta: otro intento sigue en marcha.',
          'La respuesta se guarda como texto para repetirla igual.',
          'Si la acción revienta, se borra la reserva y raise relanza el error.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `cobrar()                 # mal: primero cobra...
guardar_clave()          # ...y después apunta

guardar_clave()          # bien: primero reserva
cobrar()`,
        subtitulos: [
          'Si cobras antes de apuntar, dos peticiones a la vez cobran dos veces.',
          'Reserva primero y completa la respuesta después.',
          'Otro clásico: no liberar la clave cuando el cobro falla.',
        ],
      },
    ],
    traza: {
      codigo: `import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE usados (codigo TEXT PRIMARY KEY)")
veces = []
for codigo in ["A1", "A1"]:
    try:
        con.execute("INSERT INTO usados VALUES (?)", (codigo,))
        veces.append("entra")
    except sqlite3.IntegrityError:
        veces.append("repetido")
print(veces)`,
      notas: {
        1: 'Se carga sqlite3.',
        2: 'Base en memoria.',
        3: 'El código es la llave principal: no admite repetidos.',
        4: 'Apuntaremos lo que pasa.',
        5: 'El mismo código llega dos veces.',
        6: 'Intentamos reservarlo.',
        7: 'La primera vez entra; la segunda lanza IntegrityError.',
        8: 'Solo se llega aquí si se pudo insertar.',
        9: 'La base avisa de que ya existía.',
        10: 'Lo tratamos como repetido.',
        11: 'Se ve el resultado de las dos vueltas.',
        fin: 'La base de datos hace de portero contra los repetidos.',
      },
    },
    quiz: {
      pregunta: '¿Qué hay en veces?',
      expr: 'veces',
      opciones: ['["entra", "entra"]', '["entra", "repetido"]', '["repetido", "repetido"]'],
      correcta: 1,
      porque: [
        'No: la llave principal no deja entrar dos iguales.',
        'Sí: la segunda vez saltó el IntegrityError.',
        'No: la primera vez el código no existía.',
      ],
    },
    guiado: {
      enunciado: 'Una tienda de regalos: con la misma clave, el regalo se envía una sola vez.',
      codigo: `import json
import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE envios (clave TEXT ___, firma TEXT, respuesta TEXT)")
enviados = []

def enviar_regalo(clave, para):
    try:
        with con:
            con.execute("INSERT INTO envios (clave, firma) VALUES (?, ?)", (clave, para))
    except sqlite3.___:
        firma, respuesta = con.execute(
            "SELECT firma, respuesta FROM envios WHERE clave = ?", (clave,)).fetchone()
        if firma != para:
            return "esa clave era de otro regalo"
        return json.___(respuesta)
    enviados.append(para)
    respuesta = {"numero": len(enviados)}
    with con:
        con.execute("UPDATE envios SET respuesta = ? WHERE clave = ?", (json.___(respuesta), clave))
    return respuesta`,
      huecos: [
        { ok: ['PRIMARY KEY'], pista: 'Dos palabras: la llave principal.' },
        { ok: ['IntegrityError'], pista: 'El error de una regla de la base incumplida.' },
        { ok: ['loads'], pista: 'De texto a diccionario.' },
        { ok: ['dumps'], pista: 'De diccionario a texto.' },
      ],
      comprueba: 'enviar_regalo("k1", "Leo") == {"numero": 1} and enviar_regalo("k1", "Leo") == {"numero": 1} and enviados == ["Leo"] and enviar_regalo("k1", "Eva") == "esa clave era de otro regalo"',
    },
  },

  'antojo-11': {
    corto: 'Colas y eventos',
    min: 14,
    ejemplos: [
      'Cola().procesar()',
      '[c := Cola(), c.suscribir("pedido_pagado", print), c.publicar("pedido_pagado", {"id": 7}), c.procesar()][-1]',
    ],
    video: [
      {
        titulo: 'La idea: la bandeja de pendientes',
        codigo: `subir foto ──▶ anunciar "foto_subida" ──▶ responde ya
                        │
                        ▼
                   [ pendientes ] ──▶ miniatura, correo...`,
        subtitulos: [
          'El cliente no espera a que se haga todo.',
          'Se anuncia lo que pasó (un evento) y se atiende después.',
          'Si el correo se cae, la foto se sube igual.',
        ],
      },
      {
        titulo: 'Apuntarse y anunciar',
        codigo: `oyentes = {}
oyentes.setdefault("foto_subida", []).append(miniatura)

for funcion in oyentes.get("foto_subida", []):
    pendientes.append((funcion, foto, 0))      # aún no se llama`,
        subtitulos: [
          'setdefault crea la lista la primera vez y la devuelve siempre.',
          'Anunciar solo deja trabajos en la cola: no ejecuta nada.',
          'Cada trabajo apunta cuántas veces se ha intentado.',
          'Si nadie se apuntó, no pasa nada.',
        ],
      },
      {
        titulo: 'Atender en orden',
        codigo: `from collections import deque

turnos = deque(["a", "b"])
turnos.append("c")        # entra por el final
turnos.popleft()          # sale "a", el más antiguo

while turnos:             # mientras quede algo
    ...`,
        subtitulos: [
          'deque es una fila: se entra por detrás y se sale por delante.',
          'Cada trabajo se hace dentro de un try, para que un fallo no pare la fila.',
          'Si falla y quedan intentos, vuelve al final.',
          'Si no quedan, se aparta a una lista con str(error), para revisarlo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `except Exception:
    turnos.append(trabajo)       # mal: si falla siempre, no termina nunca`,
        subtitulos: [
          'Reintentar sin límite deja la cola dando vueltas para siempre.',
          'Cuenta los intentos y pon un máximo: 3 intentos son 3 llamadas en total.',
          'Y recuerda: un mensaje puede llegar dos veces; atenderlo no debe duplicar nada.',
        ],
      },
    ],
    traza: {
      codigo: `from collections import deque
cola = deque([("foto1", 0), ("rota", 0)])
apartadas = []
while cola:
    nombre, intentos = cola.popleft()
    if nombre == "rota" and intentos < 1:
        cola.append((nombre, intentos + 1))
    elif nombre == "rota":
        apartadas.append(nombre)
print(apartadas)`,
      notas: {
        1: 'deque es la fila.',
        2: 'Dos trabajos, con 0 intentos.',
        3: 'Aquí irá lo que no se pueda hacer.',
        4: 'Se repite mientras quede algo.',
        5: 'Sale el primero de la fila.',
        6: '¿Falló y le queda otra oportunidad?',
        7: 'Vuelve al final, con un intento más.',
        8: 'Si ya no le quedan...',
        9: '...se aparta.',
        10: 'La buena salió; la rota quedó apartada.',
        fin: 'Ningún trabajo se pierde y la cola termina.',
      },
    },
    quiz: {
      pregunta: '¿Qué queda en apartadas?',
      expr: 'apartadas',
      opciones: ['["rota"]', '["rota", "rota"]', '[]'],
      correcta: 0,
      porque: [
        'Sí: se reintentó una vez y después se apartó una sola vez.',
        'No: el primer fallo solo la devuelve a la fila.',
        'No: la rota agotó sus intentos.',
      ],
    },
    guiado: {
      enunciado: 'La impresora del estudio: tres intentos por foto y las que no salen se apartan.',
      codigo: `from collections import deque

avisos = {}                       # aviso -> funciones apuntadas

def apuntar(aviso, funcion):
    avisos.___(aviso, []).append(funcion)

impresora = deque(["boda", "rota", "perro"])
impresas, apartadas, fallos = [], [], {}

def imprimir(foto):
    if foto == "rota":
        raise ValueError("archivo dañado")
    impresas.append(foto)

while impresora:
    foto = impresora.___()
    try:
        imprimir(foto)
    except Exception as error:
        fallos[foto] = fallos.get(foto, 0) + 1
        if fallos[foto] < ___:
            impresora.___(foto)
        else:
            apartadas.append((foto, ___(error)))

apuntar("impresa", print)`,
      huecos: [
        { ok: ['setdefault'], pista: 'Crea la lista si no existía y la devuelve.' },
        { ok: ['popleft'], pista: 'Saca el primero de la fila.' },
        { ok: ['3'], pista: 'El máximo de intentos.' },
        { ok: ['append'], pista: 'Vuelve al final de la fila.' },
        { ok: ['str'], pista: 'El texto del error.' },
      ],
      comprueba: 'impresas == ["boda", "perro"] and apartadas == [("rota", "archivo dañado")] and fallos["rota"] == 3 and len(avisos["impresa"]) == 1',
    },
  },

  'antojo-12': {
    corto: 'Caché y límites',
    min: 14,
    ejemplos: [
      'CacheTTL(30, Reloj()).obtener("menu", lambda: "tacos")',
      '[li := Limitador(2, 60, Reloj()), li.permitir("ana"), li.permitir("ana"), li.permitir("ana")][1:]',
      'ver_menu("ana", Limitador(2, 60, Reloj()), CacheTTL(30, Reloj()), lambda: ["taco"])',
    ],
    video: [
      {
        titulo: 'La idea: no repetir trabajo ni dejar abusar',
        codigo: `500 personas preguntan el tiempo en Lima
la 1.ª ──▶ se consulta y se apunta
las 499 ──▶ se lee el apunte`,
        subtitulos: [
          'Una caché es un apunte para no calcular lo mismo otra vez.',
          'El límite de peticiones frena a quien pide sin parar.',
          'Los dos protegen a lo que hay detrás.',
        ],
      },
      {
        titulo: 'Caché con caducidad',
        codigo: `guardado[ciudad] = (dato, reloj() + 600)     # dato y hora en que caduca

dato, caduca = guardado[ciudad]
if reloj() < caduca:
    return dato                    # sigue fresco

guardado.pop(ciudad, None)         # olvidarlo, exista o no`,
        subtitulos: [
          'TTL es el tiempo de vida: pasado ese tiempo, se vuelve a consultar.',
          'La consulta es una función: se llama solo si hace falta.',
          'Si el dato cambia antes, se invalida (se olvida).',
          'El reloj se pasa desde fuera: en las pruebas se mueve a mano.',
        ],
      },
      {
        titulo: 'Ventana deslizante',
        codigo: `horas = marcas.setdefault(usuario, deque())
while horas and ahora - horas[0] >= 30:
    horas.popleft()               # estas ya no cuentan
if len(horas) >= 2:
    return False                  # se pasó
horas.append(ahora)`,
        subtitulos: [
          'Se guarda la hora de cada petición, por persona.',
          'Primero se tiran las que salieron de la ventana.',
          'Si aún quedan demasiadas, se rechaza con un 429.',
          'Las rechazadas no se apuntan.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `obtener("lima", consultar())     # mal: consulta siempre
obtener("lima", consultar)       # bien: la caché decide`,
        subtitulos: [
          'Con paréntesis, la consulta se hace antes de mirar la caché.',
          'Se pasa la función y la llama la caché solo cuando toca.',
          'No pongas en caché lo que debe ser exacto al instante, como un saldo.',
        ],
      },
    ],
    traza: {
      codigo: `from collections import deque
horas = deque([0, 3, 9])
ahora = 12
ventana = 10
while horas and ahora - horas[0] >= ventana:
    horas.popleft()
puede = len(horas) < 3
print(list(horas), puede)`,
      notas: {
        1: 'deque permite sacar por delante.',
        2: 'Tres peticiones: en los segundos 0, 3 y 9.',
        3: 'Ahora es el segundo 12.',
        4: 'Solo cuentan los últimos 10 segundos.',
        5: '¿La más antigua tiene 10 segundos o más?',
        6: 'La del segundo 0 sale de la ventana.',
        7: 'Quedan 2, menos que el máximo de 3.',
        8: 'Puede pedir.',
        fin: 'La ventana se mueve con el tiempo.',
      },
    },
    quiz: {
      pregunta: '¿Qué peticiones siguen contando?',
      expr: 'list(horas)',
      opciones: ['[9]', '[3, 9]', '[0, 3, 9]'],
      correcta: 1,
      porque: [
        'No: la del 3 tiene 9 segundos, menos que 10.',
        'Sí: solo salió la del segundo 0.',
        'No: la del 0 ya tiene 12 segundos.',
      ],
    },
    guiado: {
      enunciado: 'Una caché del tiempo por ciudad y un timbre que solo suena 2 veces cada 30 segundos.',
      codigo: `apuntes = {}            # ciudad -> (dato, hora en que caduca)

def tiempo_en(ciudad, consultar, ahora):
    if ciudad in apuntes:
        dato, caduca = apuntes[ciudad]
        if ahora ___ caduca:
            return dato
    dato = ___
    apuntes[ciudad] = (dato, ahora + ___)      # dura 600 segundos
    return dato

def borrar(ciudad):
    apuntes.___(ciudad, None)

timbres = []

def tocar(ahora):
    while timbres and ahora - timbres[0] >= 30:
        timbres.pop(0)
    if len(timbres) >= 2:
        return ___
    timbres.append(ahora)
    return 200`,
      huecos: [
        { ok: ['<'], pista: 'Sirve mientras no haya llegado la hora de caducar.' },
        { ok: ['consultar()'], pista: 'Ahora sí hay que llamar a la función.' },
        { ok: ['600'], pista: 'Cuántos segundos dura.' },
        { ok: ['pop'], pista: 'Quita una llave del diccionario sin fallar si no está.' },
        { ok: ['429'], pista: '"Demasiadas peticiones".' },
      ],
      comprueba: 'tiempo_en("Lima", lambda: "sol", 0) == "sol" and tiempo_en("Lima", lambda: "lluvia", 599) == "sol" and tiempo_en("Lima", lambda: "lluvia", 600) == "lluvia" and borrar("Lima") is None and "Lima" not in apuntes and [tocar(0), tocar(1), tocar(2), tocar(30)] == [200, 200, 429, 200]',
    },
  },

  'antojo-13': {
    corto: 'Reintentar y cortar',
    min: 15,
    ejemplos: ['reintentar(lambda: "ok", 3, print)', 'reintentar(proveedor_caido, 3, print)', 'Circuito(2, 30, Reloj()).llamar(lambda: "ok")'],
    video: [
      {
        titulo: 'La idea: insistir con educación',
        codigo: `llamas y no contestan
  esperas 1 s, vuelves a llamar
  esperas 2 s, vuelves a llamar
  esperas 4 s... y lo dejas`,
        subtitulos: [
          'Un fallo temporal puede arreglarse solo: vale la pena repetir.',
          'Cada espera es el doble: así no ahogas al otro.',
          'Un "no" definitivo no se reintenta.',
        ],
      },
      {
        titulo: 'Reintentar',
        codigo: `for n in range(3):            # n = 0, 1, 2
    try:
        return imprimir()
    except SinPapel:
        if n == 2:
            raise             # era el último
        esperar(5 * 2 ** n)   # 5, 10`,
        subtitulos: [
          'return sale de la función en cuanto algo va bien.',
          '2 ** n es 1, 2, 4... y se multiplica por la espera inicial.',
          'raise a secas vuelve a lanzar el error. En el último intento no se espera.',
          'Solo se atrapa el error temporal: los demás salen a la primera.',
        ],
      },
      {
        titulo: 'El cortacircuitos',
        codigo: `CERRADO ── 3 fallos seguidos ──▶ ABIERTO (falla al instante)
ABIERTO ── pasa la pausa ──▶ una prueba
     bien ──▶ CERRADO        mal ──▶ ABIERTO otra vez

if abierto_desde is not None and reloj() - abierto_desde < pausa:
    raise Cortado("ni lo intento")`,
        subtitulos: [
          'Si el proveedor está caído, dejar de llamarlo protege a los dos.',
          'Se apunta cuántos fallos van seguidos y desde cuándo está abierto.',
          'None significa cerrado: todo normal.',
          'Si la prueba tras la pausa falla, se apunta la hora de nuevo. El error siempre se relanza.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `fallos += 1            # al fallar
# ...y nunca volver a cero

fallos = 0             # al salir bien
abierto_desde = None`,
        subtitulos: [
          'Si un éxito no pone los fallos a cero, se abre con fallos sueltos.',
          'Se cuentan fallos seguidos, no totales.',
          'Y nunca reintentes un cobro sin clave de idempotencia.',
        ],
      },
    ],
    traza: {
      codigo: `espera = 1
total = 0
for intento in range(4):
    print("intento", intento + 1)
    if intento < 3:
        total = total + espera * 2 ** intento
print(total)`,
      notas: {
        1: 'La primera espera será de 1 segundo.',
        2: 'Sumaremos el tiempo esperado.',
        3: 'Cuatro intentos: 0, 1, 2 y 3.',
        4: 'Se prueba (aquí suponemos que falla).',
        5: 'Tras el último intento ya no se espera.',
        6: 'Se suma 1, luego 2, luego 4.',
        7: 'Segundos esperados en total.',
        fin: 'Cuatro intentos, tres esperas.',
      },
    },
    quiz: {
      pregunta: '¿Cuántos segundos se esperó en total?',
      expr: 'total',
      opciones: ['3', '7', '15'],
      correcta: 1,
      porque: [
        'No: cada espera es el doble de la anterior, no siempre 1.',
        'Sí: 1 + 2 + 4.',
        'No: tras el cuarto intento no se espera.',
      ],
    },
    guiado: {
      enunciado: 'Una impresora en red: insiste doblando la pausa y, al tercer fallo seguido, se corta 60 segundos.',
      codigo: `class SinRed(Exception):
    pass

def con_paciencia(pedir, veces, dormir):
    pausa = 2
    while True:
        try:
            return ___
        except ___:
            veces -= 1
            if veces == 0:
                ___
            dormir(pausa)
            pausa = pausa * ___

estado = {"fallos": 0, "cortado_desde": None}

def imprimir(accion, ahora):
    desde = estado["cortado_desde"]
    if desde is not None and ahora - desde < 60:
        return "cortado"
    try:
        accion()
    except SinRed:
        estado["fallos"] += 1
        if estado["fallos"] >= ___:
            estado["cortado_desde"] = ahora
        return "fallo"
    estado["fallos"] = 0
    estado["cortado_desde"] = None
    return "bien"

def rota():
    raise SinRed("sin red")

def pausas_de_prueba():
    pausas = []
    try:
        con_paciencia(rota, 3, pausas.append)
    except SinRed:
        pass
    return pausas`,
      huecos: [
        { ok: ['pedir()'], pista: 'Ejecuta la acción y devuelve lo que dé.' },
        { ok: ['SinRed'], pista: 'Solo el error temporal.' },
        { ok: ['raise'], pista: 'Relanza el error sin escribir nada más.' },
        { ok: ['2'], pista: 'Cada pausa es el doble.' },
        { ok: ['3'], pista: 'Con cuántos fallos seguidos se corta.' },
      ],
      comprueba: 'pausas_de_prueba() == [2, 4] and [imprimir(rota, 0), imprimir(rota, 1), imprimir(rota, 2), imprimir(rota, 3)] == ["fallo", "fallo", "fallo", "cortado"] and imprimir(lambda: None, 70) == "bien" and estado["fallos"] == 0',
    },
  },

  'antojo-14': {
    corto: 'Una sola puerta',
    min: 12,
    ejemplos: [
      'montar().manejar("GET", "/menu", cabeceras={"Authorization": "Bearer tok-ana"})',
      'montar().manejar("GET", "/menu")',
      'montar().manejar("GET", "/facturas", cabeceras={"Authorization": "Bearer tok-ana"})',
    ],
    video: [
      {
        titulo: 'La idea: la recepción del edificio',
        codigo: `cliente ──▶ RECEPCIÓN ──┬──▶ /secretaria
                        └──▶ /comedor`,
        subtitulos: [
          'Con varios servicios, el cliente no debe saber dónde vive cada uno.',
          'El gateway es la única puerta: comprueba y reparte.',
          'Con un equipo pequeño, un solo programa bien ordenado suele ser mejor.',
        ],
      },
      {
        titulo: 'Identificar, limitar y elegir',
        codigo: `puertas["comedor"] = comedor                  # registrar

tipo, _, pase = texto.partition(" ")          # "Bearer", " ", "abc"
nombre = PASES.get(pase) if tipo == "Bearer" else None

prefijo = "/comedor/7".strip("/").split("/")[0]   # "comedor"
servicio = puertas.get(prefijo)                   # None: 404`,
        subtitulos: [
          'Se apunta cada servicio bajo su prefijo.',
          'partition separa la palabra del token y no falla con un texto vacío.',
          'El orden: quién eres (401), si te pasaste (429), a quién va (404).',
          'El primer trozo de la ruta decide el servicio.',
        ],
      },
      {
        titulo: 'Reenviar con cuidado',
        codigo: `internas = {"x-alumno": nombre}        # nuevas, hechas por la puerta
try:
    return servicio.atender(ruta, internas)
except Exception:
    return 503, {"error": "No disponible"}`,
        subtitulos: [
          'Los servicios se fían de lo que les dice la puerta.',
          'Por eso las cabeceras internas se crean de cero.',
          'Si un servicio revienta, se responde 503.',
          'Los demás siguen funcionando.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `internas = {**cabeceras, "x-alumno": nombre}   # arriesgado: cuela lo del cliente
internas = {"x-alumno": nombre}                # bien`,
        subtitulos: [
          'Copiar las cabeceras del cliente deja pasar datos inventados.',
          'Alguien podría hacerse pasar por otro.',
          'Pasa solo lo que la puerta ha comprobado.',
        ],
      },
    ],
    traza: {
      codigo: `rutas = {"fotos": "galería", "videos": "cine"}
ruta = "/fotos/7"
prefijo = ruta.strip("/").split("/")[0]
servicio = rutas.get(prefijo)
tipo, _, llave = "Bearer abc".partition(" ")
print(servicio, tipo, llave)`,
      notas: {
        1: 'Cada prefijo apunta a un servicio.',
        2: 'Llega una ruta.',
        3: 'Nos quedamos con el primer trozo.',
        4: 'Buscamos quién atiende eso.',
        5: 'Separamos la palabra Bearer del token.',
        6: 'La puerta ya sabe a quién mandar y qué token revisar.',
        fin: 'Enrutar es buscar el prefijo en un diccionario.',
      },
    },
    quiz: {
      pregunta: '¿Qué vale prefijo?',
      expr: 'prefijo',
      opciones: ['"fotos/7"', '"fotos"', '"7"'],
      correcta: 1,
      porque: [
        'No: split separa por las barras.',
        'Sí: es el primer trozo.',
        'No: ese es el segundo trozo.',
      ],
    },
    guiado: {
      enunciado: 'La puerta de un colegio: identifica, reparte entre secretaría y comedor, y aguanta si uno se rompe.',
      codigo: `def secretaria(cabeceras):
    return 200, {"hola": cabeceras["x-alumno"]}

def comedor(cabeceras):
    raise RuntimeError("se quemó la cocina")

PASES = {"pase-leo": "Leo"}
puertas = {}

def abrir(nombre, servicio):
    puertas[nombre] = ___

def entrada(ruta, cabeceras=None):
    tipo, _, pase = (cabeceras or {}).get("Authorization", "").partition(" ")
    alumno = PASES.get(pase) if tipo == "___" else None
    if alumno is None:
        return 401, {}
    servicio = puertas.get(ruta.strip("/").split("/")[___])
    if servicio is None:
        return ___, {}
    try:
        return servicio({"x-alumno": ___})
    except Exception:
        return ___, {}

abrir("secretaria", secretaria)
abrir("comedor", comedor)`,
      huecos: [
        { ok: ['servicio'], pista: 'Lo que se registra bajo ese nombre.' },
        { ok: ['Bearer'], pista: 'La palabra que va delante del token.' },
        { ok: ['0'], pista: 'La posición del primer trozo.' },
        { ok: ['404'], pista: 'Nadie atiende esa ruta.' },
        { ok: ['alumno'], pista: 'El nombre que la puerta comprobó.' },
        { ok: ['503'], pista: '"Servicio no disponible".' },
      ],
      comprueba: 'entrada("/secretaria/1", {"Authorization": "Bearer pase-leo", "x-alumno": "Directora"}) == (200, {"hola": "Leo"}) and entrada("/comedor", {"Authorization": "Bearer pase-leo"})[0] == 503 and entrada("/x", {"Authorization": "Bearer pase-leo"})[0] == 404 and entrada("/secretaria")[0] == 401',
    },
  },

  'antojo-15': {
    corto: 'Orquestarlo todo',
    min: 20,
    ejemplos: [
      'hacer_pedido(Antojo(PasarelaFalsa()), "tok-ana", PEDIDO_DEMO, "k1")',
      'hacer_pedido(Antojo(PasarelaFalsa()), "robado", PEDIDO_DEMO, "k2")',
    ],
    video: [
      {
        titulo: 'La idea: el director de orquesta',
        codigo: `reservar una habitación:
  ¿quién es?  ¿abusa?  ¿repetida?
  validar y calcular ──▶ apuntar "pendiente" ──▶ cobrar ──▶ avisar`,
        subtitulos: [
          'El director no toca ningún instrumento: marca el orden.',
          'Cada pieza ya sabe hacer lo suyo.',
          'La función decide el orden y qué pasa cuando algo falla.',
          'Lo barato se comprueba primero.',
        ],
      },
      {
        titulo: 'La clave repetida',
        codigo: `llave = (huesped, clave)
firma = repr(datos)
previo = claves.get(llave)

if previo and previo["firma"] != firma:
    return 409, {"error": "Esa clave era de otra reserva"}
if previo and previo["respuesta"]:
    return previo["respuesta"]`,
        subtitulos: [
          'La llave lleva a la persona: nadie lee la respuesta de otro.',
          '409 significa conflicto: la misma clave para otra cosa.',
          'Si ya hay respuesta, se devuelve tal cual.',
          'Si hay apunte sin respuesta, no se crea otra reserva: solo se vuelve a cobrar.',
        ],
      },
      {
        titulo: 'Cobrar con protección',
        codigo: `try:
    pago = guardia.llamar(lambda: insistir(
        lambda: banco.cobrar(referencia, total), 3, esperar))
except (SinRespuesta, Cortado):
    return 503, {"error": "Reintenta en un momento", "reserva": numero}`,
        subtitulos: [
          'lambda crea una función sin ejecutarla: se entrega la acción.',
          'Primero el cortacircuitos, dentro los reintentos, dentro el cobro.',
          'Entre paréntesis se pueden atrapar dos errores a la vez.',
          'Si no se pudo cobrar, no se guarda respuesta: se podrá reintentar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `cobrar()                       # mal: si se corta aquí,
guardar_reserva()              # cobraste sin dejar rastro

guardar_reserva("pendiente")   # bien: primero queda apuntada
cobrar()`,
        subtitulos: [
          'Se guarda como pendiente antes de hablar con el banco.',
          'Después se cambia a pagada o rechazada y se guarda el cambio.',
          'El aviso a los demás se publica solo si se pagó.',
        ],
      },
    ],
    traza: {
      codigo: `guardadas = {}
pasos = []
for intento in ["primero", "repetido"]:
    clave = "k1"
    if clave in guardadas:
        pasos.append("respuesta guardada")
    else:
        pasos.append("cobrar")
        guardadas[clave] = (201, "reserva 1")
print(pasos)`,
      notas: {
        1: 'Las respuestas que ya dimos, por clave.',
        2: 'Apuntaremos lo que se hace.',
        3: 'La misma petición llega dos veces.',
        4: 'Las dos con la misma clave.',
        5: '¿Ya se atendió?',
        6: 'Sí: se repite la respuesta.',
        8: 'No: se hace el trabajo.',
        9: 'Y se guarda la respuesta.',
        10: 'Solo se cobró una vez.',
        fin: 'La orquestación también cuida las repeticiones.',
      },
    },
    quiz: {
      pregunta: '¿Qué hay en pasos?',
      expr: 'pasos',
      opciones: ['["cobrar", "cobrar"]', '["cobrar", "respuesta guardada"]', '["respuesta guardada"]'],
      correcta: 1,
      porque: [
        'No: la segunda vez la clave ya estaba.',
        'Sí: se cobra una vez y luego se repite la respuesta.',
        'No: la primera vez no había nada guardado.',
      ],
    },
    guiado: {
      enunciado: 'El hotel: si el banco no contesta, la reserva queda pendiente y al reintentar es la misma.',
      codigo: `class SinBanco(Exception):
    pass

SESIONES = {"pase-eva": "Eva"}
reservas = {}       # número -> reserva
claves = {}         # (huésped, clave) -> {"numero": ..., "respuesta": ...}

def reservar(pase, noches, clave, cobrar):
    huesped = SESIONES.get(pase)
    if huesped is None:
        return ___, None
    llave = (huesped, ___)
    previo = claves.get(llave)
    if previo and previo["respuesta"]:
        return previo["___"]
    if previo is None:
        numero = len(reservas) + 1
        reservas[numero] = {"huesped": huesped, "noches": noches, "estado": "___"}
        previo = claves[llave] = {"numero": numero, "respuesta": None}
    reserva = reservas[previo["numero"]]
    try:
        pagado = cobrar(noches * 5000)
    except SinBanco:
        return ___, reserva
    reserva["estado"] = "pagada" if pagado else "rechazada"
    previo["respuesta"] = (201 if pagado else 402), reserva
    return previo["respuesta"]

def banco_caido(centavos):
    raise SinBanco()`,
      huecos: [
        { ok: ['401'], pista: 'No se sabe quién es.' },
        { ok: ['clave'], pista: 'La llave es la pareja de persona y...' },
        { ok: ['respuesta'], pista: 'Lo que se guardó la primera vez.' },
        { ok: ['pendiente'], pista: 'El estado antes de cobrar.' },
        { ok: ['503'], pista: '"Ahora no se puede".' },
      ],
      comprueba: 'reservar("pase-eva", 2, "k1", banco_caido)[0] == 503 and reservar("pase-eva", 2, "k1", lambda c: True)[0] == 201 and len(reservas) == 1 and reservar("pase-eva", 2, "k1", banco_caido)[0] == 201 and reservar("nadie", 1, "k2", banco_caido)[0] == 401',
    },
  },
};
