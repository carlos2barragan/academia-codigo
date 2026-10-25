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
};
