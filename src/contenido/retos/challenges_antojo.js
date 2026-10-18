// Parte 4: el gran proyecto. Una app de pedidos que crece de un script a una plataforma. Pruebas en tests_antojo.js.
// Los retos son acumulativos: cada código inicial trae resuelto lo de las etapas anteriores que necesita
// (las constantes de abajo) y deja por completar solo la parte nueva.
const track = {
  id: 'antojo', part: 4, name: 'Gran proyecto: Antojo', lang: 'python', color: '#EC4899',
  blurb: 'Construye una app de pedidos: de un script a una plataforma, una arquitectura cada vez.',
  levels: { 1: 'El primer día', 2: 'Llegan los clientes', 3: 'La plataforma' },
};

// Junta trozos de Python con dos líneas en blanco entre ellos.
const py = (...trozos) => trozos.map((t) => t.replace(/^\n+|\s+$/g, '')).join('\n\n\n') + '\n';

// ── Piezas ya resueltas que se reutilizan en las etapas siguientes ──
const MENU = `
from dataclasses import dataclass, field


@dataclass
class Plato:
    id: str
    nombre: str
    precio: int  # en centavos: 2500 son $25.00


MENU = {
    "taco": Plato("taco", "Taco al pastor", 2500),
    "torta": Plato("torta", "Torta cubana", 9000),
    "agua": Plato("agua", "Agua de horchata", 3000),
}`;

const PEDIDO = `
@dataclass
class Pedido:
    cliente: str
    lineas: dict = field(default_factory=dict)  # {"taco": 3}

    def agregar(self, plato_id, cantidad=1):
        self.lineas[plato_id] = self.lineas.get(plato_id, 0) + cantidad

    def subtotal(self, menu):
        return sum(menu[p].precio * c for p, c in self.lineas.items())`;

const COBRO = `
def descuento_martes(pedido, menu, dia):
    if dia != "martes":
        return 0
    return pedido.lineas.get("taco", 0) // 2 * menu["taco"].precio


def descuento_grande(pedido, menu, dia):
    subtotal = pedido.subtotal(menu)
    return subtotal // 10 if subtotal >= 15000 else 0


REGLAS = [descuento_martes, descuento_grande]


def cobro(pedido, menu, dia):
    subtotal = pedido.subtotal(menu)
    descuento = max(regla(pedido, menu, dia) for regla in REGLAS)
    envio = 0 if subtotal == 0 or subtotal - descuento >= 20000 else 2500
    return {"subtotal": subtotal, "descuento": descuento, "envio": envio,
            "total": subtotal - descuento + envio}`;

const ERROR_DATOS = `
class DatosInvalidos(Exception):
    def __init__(self, campo, mensaje):
        super().__init__(mensaje)
        self.campo = campo`;

const VALIDAR = `
def validar_pedido(datos, menu):
    if not isinstance(datos, dict):
        raise DatosInvalidos("datos", "El pedido tiene que ser un diccionario")
    cliente = datos.get("cliente")
    if not isinstance(cliente, str) or not cliente.strip():
        raise DatosInvalidos("cliente", "Falta el nombre del cliente")
    lineas = datos.get("lineas")
    if not isinstance(lineas, list) or not lineas:
        raise DatosInvalidos("lineas", "El pedido no tiene platos")
    pedido = Pedido(cliente.strip())
    for linea in lineas:
        plato = linea.get("plato") if isinstance(linea, dict) else None
        if not isinstance(plato, str) or plato not in menu:
            raise DatosInvalidos("plato", "Ese plato no está en el menú")
        cantidad = linea.get("cantidad")
        if type(cantidad) is not int or not 1 <= cantidad <= 20:
            raise DatosInvalidos("cantidad", "La cantidad va de 1 a 20")
        pedido.agregar(plato, cantidad)
    return pedido`;

const NO_ENCONTRADO = `
class NoEncontrado(Exception):
    pass`;

const REPO_MEMORIA = `
class RepositorioMemoria:
    def __init__(self):
        self.pedidos = {}

    def guardar(self, pedido):
        pid = len(self.pedidos) + 1
        self.pedidos[pid] = {**pedido, "id": pid}
        return pid

    def buscar(self, pid):
        pedido = self.pedidos.get(pid)
        return dict(pedido) if pedido else None

    def actualizar(self, pedido):
        self.pedidos[pedido["id"]] = dict(pedido)

    def de_cliente(self, cliente):
        return [dict(p) for p in self.pedidos.values() if p["cliente"] == cliente]`;

const SERVICIO = `
class ServicioPedidos:
    def __init__(self, repo, menu):
        self.repo = repo
        self.menu = menu

    def crear(self, datos, dia):
        pedido = validar_pedido(datos, self.menu)
        total = cobro(pedido, self.menu, dia)["total"]
        pid = self.repo.guardar({"cliente": pedido.cliente, "lineas": dict(pedido.lineas),
                                 "total": total, "estado": "nuevo"})
        return self.repo.buscar(pid)

    def obtener(self, pid):
        pedido = self.repo.buscar(pid)
        if pedido is None:
            raise NoEncontrado("No existe el pedido " + str(pid))
        return pedido`;

const DOMINIO = [MENU, PEDIDO, COBRO, ERROR_DATOS, VALIDAR];
const NUCLEO = [...DOMINIO, NO_ENCONTRADO, REPO_MEMORIA, SERVICIO];

const AQUI = (n) => `
# ═════════════════════════════════════════════════════════════
#  Lo de arriba ya está hecho (etapas anteriores). TU PARTE: etapa ${n}
# ═════════════════════════════════════════════════════════════`;

const mapa = (n, arte) => ({ dibujo: { titulo: `Mapa de Antojo en la etapa ${n}`, arte } });

// ── Etapa 4: repositorio y servicio ──
const CAPAS_SOL = [REPO_MEMORIA, SERVICIO];

// ── Etapa 5: SQLite ──
const SQL_INICIO = `
import sqlite3


class RepositorioSQL:
    """Los mismos métodos que RepositorioMemoria, pero guardando en una base de datos."""

    def __init__(self, con):
        self.con = con
        with con:
            con.execute("CREATE TABLE IF NOT EXISTS pedidos (id INTEGER PRIMARY KEY, "
                        "cliente TEXT NOT NULL, total INTEGER NOT NULL, estado TEXT NOT NULL)")
            con.execute("CREATE TABLE IF NOT EXISTS lineas (pedido_id INTEGER NOT NULL, "
                        "plato TEXT NOT NULL, cantidad INTEGER NOT NULL)")`;

// ── Etapa 7: autenticación ──
const USUARIOS = `
import hashlib


class NoAutenticado(Exception):
    pass


def huella(token):
    return hashlib.sha256(token.encode()).hexdigest()


# En la base de datos se guarda la huella del token, nunca el token.
USUARIOS = {
    huella("tok-ana"): {"nombre": "Ana", "rol": "cliente"},
    huella("tok-beto"): {"nombre": "Beto", "rol": "cliente"},
    huella("tok-marta"): {"nombre": "Marta", "rol": "admin"},
}`;

// ── Etapa 9: pasarelas de pago ──
const SDKS = `
# Dos proveedores reales hablan idiomas distintos. Estos son sus SDK (no se tocan).
class PagoRapidoSDK:
    def __init__(self):
        self.cargos = []

    def charge(self, amount, reference):          # amount en pesos con decimales
        if amount > 1000:
            return {"status": "DECLINED", "tx": None}
        self.cargos.append((amount, reference))
        return {"status": "OK", "tx": "PR-" + str(len(self.cargos))}


class BancoBarrioSDK:
    def __init__(self):
        self.operaciones = []

    def nueva_operacion(self, importe_centavos, concepto):  # devuelve (código, folio); 0 es éxito
        if importe_centavos > 100000:
            return (51, "")
        self.operaciones.append((importe_centavos, concepto))
        return (0, "BB-" + str(len(self.operaciones)))


class PagoRechazado(Exception):
    pass`;

const PASARELA_FALSA = `
class PasarelaFalsa:
    """Un adaptador de mentira para probar: apunta cada cargo y siempre acepta."""

    def __init__(self):
        self.cargos = []

    def cobrar(self, referencia, centavos):
        self.cargos.append((referencia, centavos))
        return {"ok": True, "id": "TX-" + str(len(self.cargos))}`;

const RELOJ = `
class Reloj:
    """Un reloj que avanzas a mano: así se prueba "pasan 60 segundos" sin esperar."""

    def __init__(self):
        self.ahora = 0

    def __call__(self):
        return self.ahora`;

const COLA_BASE = `
from collections import deque


class Cola:
    def __init__(self, max_intentos=3):
        self.max_intentos = max_intentos
        self.suscriptores = {}      # evento -> lista de manejadores
        self.pendientes = deque()   # trabajos por hacer
        self.muertos = []           # los que fallaron todas las veces`;

const COLA_METODOS = `    def suscribir(self, evento, manejador):
        self.suscriptores.setdefault(evento, []).append(manejador)

    def publicar(self, evento, datos):
        for manejador in self.suscriptores.get(evento, []):
            self.pendientes.append((manejador, evento, datos, 0))

    def procesar(self):
        entregados = 0
        while self.pendientes:
            manejador, evento, datos, intentos = self.pendientes.popleft()
            try:
                manejador(datos)
                entregados += 1
            except Exception as error:
                if intentos + 1 < self.max_intentos:
                    self.pendientes.append((manejador, evento, datos, intentos + 1))
                else:
                    self.muertos.append((evento, datos, str(error)))
        return entregados`;

const COLA = `${COLA_BASE}\n\n${COLA_METODOS}`;

const LIMITADOR_BASE = `
class Limitador:
    def __init__(self, maximo, ventana, reloj):
        self.maximo = maximo        # peticiones permitidas...
        self.ventana = ventana      # ...en estos segundos
        self.reloj = reloj
        self.marcas = {}            # usuario -> deque con la hora de cada petición`;

const LIMITADOR_METODO = `    def permitir(self, usuario):
        ahora = self.reloj()
        marcas = self.marcas.setdefault(usuario, deque())
        while marcas and ahora - marcas[0] >= self.ventana:
            marcas.popleft()
        if len(marcas) >= self.maximo:
            return False
        marcas.append(ahora)
        return True`;

const LIMITADOR = `${LIMITADOR_BASE}\n\n${LIMITADOR_METODO}`;

const ERRORES_PAGO = `
class ErrorTemporal(Exception):
    """El proveedor no contestó: quizá la próxima vez sí."""


class CircuitoAbierto(Exception):
    pass`;

const REINTENTAR = `
def reintentar(accion, intentos, dormir, espera=1):
    for n in range(intentos):
        try:
            return accion()
        except ErrorTemporal:
            if n == intentos - 1:
                raise
            dormir(espera * 2 ** n)`;

const CIRCUITO_BASE = `
class Circuito:
    def __init__(self, umbral, pausa, reloj):
        self.umbral = umbral          # fallos seguidos que lo abren
        self.pausa = pausa            # segundos que se queda abierto
        self.reloj = reloj
        self.fallos = 0
        self.abierto_desde = None     # None = cerrado (todo normal)`;

const CIRCUITO_METODO = `    def llamar(self, accion):
        if self.abierto_desde is not None and self.reloj() - self.abierto_desde < self.pausa:
            raise CircuitoAbierto("El proveedor está caído: no insistimos")
        try:
            resultado = accion()
        except ErrorTemporal:
            self.fallos += 1
            if self.abierto_desde is not None or self.fallos >= self.umbral:
                self.abierto_desde = self.reloj()
            raise
        self.fallos = 0
        self.abierto_desde = None
        return resultado`;

const CIRCUITO = `${CIRCUITO_BASE}\n\n${CIRCUITO_METODO}`;

// ── Etapa 14: servicios detrás de un gateway ──
const SERVICIOS = `
class ServicioMenu:
    """Lo mantiene el equipo del menú. Solo se le habla por manejar()."""

    def manejar(self, metodo, ruta, cuerpo, cabeceras):
        if metodo == "GET" and ruta == "/menu":
            return 200, {"platos": ["taco", "torta", "agua"]}
        return 404, {"error": "No existe"}


class ServicioPedidos:
    """Lo mantiene el equipo de pedidos. Se fía de x-usuario porque solo el gateway puede ponerlo."""

    def __init__(self):
        self.pedidos = []

    def manejar(self, metodo, ruta, cuerpo, cabeceras):
        usuario = cabeceras["x-usuario"]
        if metodo == "POST" and ruta == "/pedidos":
            self.pedidos.append({"cliente": usuario, "plato": cuerpo["plato"]})
            return 201, self.pedidos[-1]
        if metodo == "GET" and ruta == "/pedidos":
            return 200, {"datos": [p for p in self.pedidos if p["cliente"] == usuario]}
        return 404, {"error": "No existe"}


TOKENS = {"tok-ana": "Ana", "tok-beto": "Beto"}`;

const MONTAR = `
def montar(maximo=100):
    gateway = Gateway(TOKENS, Limitador(maximo, 60, Reloj()))
    gateway.registrar("menu", ServicioMenu())
    gateway.registrar("pedidos", ServicioPedidos())
    return gateway`;

// ── Etapa 15: todo junto ──
const APP_FINAL = `
TOKENS = {"tok-ana": "Ana", "tok-beto": "Beto"}

PEDIDO_DEMO = {"lineas": [{"plato": "taco", "cantidad": 4}]}


def autenticar(token):
    return TOKENS.get(token)      # el nombre del usuario, o None


class Antojo:
    """Reúne todas las piezas. Lo que no se pasa, se crea aquí."""

    def __init__(self, pasarela, dia="martes"):
        self.pasarela = pasarela
        self.dia = dia
        self.reloj = Reloj()
        self.dormir = lambda segundos: None      # en producción: time.sleep
        self.repo = RepositorioMemoria()
        self.limitador = Limitador(10, 60, self.reloj)
        self.circuito = Circuito(3, 30, self.reloj)
        self.cola = Cola()
        self.claves = {}   # (usuario, clave) -> {"datos": ..., "pid": ..., "respuesta": ...}`;

const FINAL_PIEZAS = [
  ...DOMINIO, REPO_MEMORIA, ERRORES_PAGO, REINTENTAR, CIRCUITO, COLA, LIMITADOR, PASARELA_FALSA, RELOJ, APP_FINAL,
];

const challenges = [
  // ═════ Nivel 1: El primer día ═════
  {
    id: 'antojo-1', track: 'antojo', level: 1, lesson: 'l-antojo-historia', title: 'Primer día: del papel a las clases',
    brief: `Lunes. Marta, tu jefa en **Antojo**, te enseña una pila de servilletas: así se toman los pedidos del barrio. Tu primera tarea es que el programa entienda qué es un pedido.

Ya tienes el **Plato** (id, nombre y precio) y el **MENU**. Los precios van en **centavos** (2500 son $25.00): el dinero con decimales se redondea mal y los céntimos perdidos acaban en una reclamación.

Completa la clase **Pedido**:

- **lineas**: un diccionario {id del plato: cantidad}, vacío al empezar. Cada pedido tiene **el suyo**.
- **agregar(plato_id, cantidad=1)**: suma a lo que ya hubiera de ese plato.
- **subtotal(menu)**: precio por cantidad de cada línea, todo sumado.

~~~
p = Pedido("Ana")
p.agregar("taco", 2)
p.agregar("agua")          # cantidad 1
p.agregar("taco")          # ya van 3 tacos
p.lineas                   # {"taco": 3, "agua": 1}
p.subtotal(MENU)           # 10500
~~~

**En un trabajo real** esto se llama **modelar el dominio**: antes de pantallas o bases de datos, decides qué cosas existen y qué saben hacer. **Cuándo no:** para un script de usar y tirar, un diccionario suelto es suficiente.`,
    starter: py(MENU, AQUI(1), `
@dataclass
class Pedido:
    cliente: str
    # 1. Declara lineas: un diccionario vacío, uno nuevo para cada pedido.

    def agregar(self, plato_id, cantidad=1):
        # 2. Suma cantidad a lo que ya hubiera de ese plato.
        pass

    def subtotal(self, menu):
        # 3. Devuelve la suma de precio por cantidad de cada línea.
        pass`),
    solution: py(MENU, PEDIDO),
    checks: [
      [/class\s+Pedido\b/, 'Existe la clase Pedido', 'Deja la clase con el nombre Pedido.', 1],
      [/default_factory\s*=\s*dict|self\.lineas\s*=\s*(\{\s*\}|dict\(\s*\))/, 'Cada pedido tiene sus propias líneas', 'Declara lineas: dict = field(default_factory=dict).', 2],
      [/self\.lineas\s*(\[|\.get\s*\(|\.setdefault\s*\()/, 'agregar guarda y acumula la cantidad', 'Usa self.lineas.get(plato_id, 0) + cantidad.', 3],
      [/\.precio\b/, 'subtotal usa el precio del menú', 'Recorre self.lineas.items() y multiplica menu[id].precio por la cantidad.', 2],
    ],
    hints: [
      'En una dataclass no puedes escribir lineas: dict = {}. Se usa field(default_factory=dict), que crea un diccionario nuevo cada vez.',
      'Para acumular: self.lineas[plato_id] = self.lineas.get(plato_id, 0) + cantidad.',
      'sum(menu[p].precio * c for p, c in self.lineas.items()) hace toda la suma en una línea.',
    ],
    learn: ['Modelar el dominio con clases', 'dataclass y default_factory', 'Guardar el dinero en centavos'],
    search: ['"python dataclass default_factory dict"', '"why not use float for money"'],
    guia: mapa(1, `
 WhatsApp y servilletas
          │
          ▼
 ┌────────────────────────┐
 │  un script de Python   │
 │  Plato  Pedido  MENU   │  ◀── el "dominio": las cosas del negocio
 └────────────────────────┘
 Todo vive en un archivo y en la memoria. Está bien para el día 1.`),
  },
  {
    id: 'antojo-2', track: 'antojo', level: 1, lesson: 'l-antojo-historia', title: 'Martes de tacos: las reglas de precio',
    brief: `Mensaje de Marta a las 8:02: "Los martes, tacos al 2x1. Pedidos grandes con descuento. El envío cuesta $25 y es gratis si piden mucho". Toca escribir las **reglas de precio**.

- **descuento_martes(pedido, menu, dia)**: si el día es "martes", por cada 2 tacos, 1 gratis. Otro día, 0.
- **descuento_grande(pedido, menu, dia)**: si el subtotal es de 15000 o más, el 10% (sin decimales). Si no, 0.
- **REGLAS**: la lista con las dos funciones.
- **cobro(pedido, menu, dia)**: devuelve un diccionario con **subtotal**, **descuento**, **envio** y **total**.

Los descuentos **no se suman**: se aplica solo el mayor de la lista REGLAS. El envío cuesta 2500; es 0 si lo que queda tras el descuento es 20000 o más, y también si el pedido está vacío.

~~~
cobro(Pedido("Ana", {"taco": 4}), MENU, "martes")
{"subtotal": 10000, "descuento": 5000, "envio": 2500, "total": 7500}

cobro(Pedido("Beto", {"torta": 3}), MENU, "lunes")
{"subtotal": 27000, "descuento": 2700, "envio": 0, "total": 24300}
~~~

**En un trabajo real** las reglas cambian cada semana. Por eso cada una es una función suelta en una lista: añadir "viernes de agua gratis" es escribir una función y apuntarla, sin tocar cobro. **Cuándo no:** si solo hay una regla que nunca cambia, un if basta; no construyas un "motor de reglas".`,
    starter: py(MENU, PEDIDO, AQUI(2), `
def descuento_martes(pedido, menu, dia):
    # Solo los martes: por cada 2 tacos, 1 gratis.
    return 0


def descuento_grande(pedido, menu, dia):
    # 10% (división entera) si el subtotal es de 15000 o más.
    return 0


REGLAS = []


def cobro(pedido, menu, dia):
    # subtotal, el mayor descuento de REGLAS, envío y total.
    pass`),
    solution: py(MENU, PEDIDO, COBRO),
    checks: [
      [/!=\s*["']martes["']|==\s*["']martes["']/, 'La regla de martes mira el día', 'Compara dia con "martes".', 2],
      [/\/\/\s*2\b/, 'Cuentas un taco gratis por cada 2', 'La división entera tacos // 2 dice cuántos salen gratis.', 2],
      [/REGLAS\s*=\s*\[\s*\w+/, 'Las reglas están en una lista', 'REGLAS = [descuento_martes, descuento_grande].', 1],
      [/max\s*\([\s\S]*REGLAS|for\s+\w+\s+in\s+REGLAS/, 'cobro recorre REGLAS y elige el mayor', 'Usa max(regla(pedido, menu, dia) for regla in REGLAS).', 3],
      [/["']total["']/, 'cobro devuelve el desglose', 'Devuelve un diccionario con subtotal, descuento, envio y total.', 1],
    ],
    hints: [
      'Una función se puede guardar en una lista sin llamarla: [descuento_martes, descuento_grande] (sin paréntesis).',
      'max(regla(pedido, menu, dia) for regla in REGLAS) llama a todas y se queda con la mayor.',
      'Cuidado con el pedido vacío: ni descuento ni envío.',
    ],
    learn: ['Reglas de negocio como funciones puras', 'Funciones dentro de una lista (patrón estrategia)', 'Probar casos límite de precios'],
    search: ['"python list of functions strategy pattern"', '"python integer division"'],
    guia: mapa(2, `
 Pedido ──▶ cobro(pedido, menu, dia) ──▶ {subtotal, descuento, envio, total}
                    │
                    ▼
        REGLAS = [ descuento_martes,
                   descuento_grande,
                   ... la de la semana que viene ]
 Funciones puras: mismos datos, mismo resultado. Se prueban en un segundo.`),
  },
  {
    id: 'antojo-3', track: 'antojo', level: 1, lesson: 'l-antojo-historia', title: 'Menos tres tacos: validar lo que llega',
    brief: `Alguien pidió **-3 tacos** y la app le quedó debiendo dinero. Otro pidió un "unicornio" y el programa explotó. Tu tarea: **validar** todo pedido antes de creerlo.

Escribe **validar_pedido(datos, menu)**: recibe un diccionario como el que mandaría una app y devuelve un **Pedido**. Si algo está mal, lanza **DatosInvalidos(campo, mensaje)**, que ya está escrita.

| Está mal si... | campo |
| --- | --- |
| datos no es un diccionario | "datos" |
| cliente no es un texto o está vacío (solo espacios también) | "cliente" |
| lineas no es una lista o está vacía | "lineas" |
| el plato de una línea no está en el menú | "plato" |
| la cantidad no es un entero de 1 a 20 | "cantidad" |

~~~
datos = {"cliente": " Ana ", "lineas": [{"plato": "taco", "cantidad": 2}]}
validar_pedido(datos, MENU)      # Pedido(cliente="Ana", lineas={"taco": 2})

datos["lineas"][0]["cantidad"] = -3
validar_pedido(datos, MENU)      # lanza DatosInvalidos, campo "cantidad"
~~~

**En un trabajo real** todo lo que viene de fuera es sospechoso, aunque la app "ya lo valide": cualquiera puede mandar peticiones a mano. Se suele usar una librería como Pydantic. **Cuándo no:** entre dos funciones tuyas no repitas la validación en cada paso; se valida una vez, en la puerta.`,
    starter: py(MENU, PEDIDO, COBRO, ERROR_DATOS, AQUI(3), `
def validar_pedido(datos, menu):
    # 1. datos es un diccionario.
    # 2. cliente: texto que no esté vacío al quitarle espacios (guárdalo sin ellos).
    # 3. lineas: lista con al menos una línea.
    # 4. Cada línea: plato del menú y cantidad entera de 1 a 20.
    # Si algo falla: raise DatosInvalidos("campo", "mensaje claro")
    pass`),
    solution: py(MENU, PEDIDO, COBRO, ERROR_DATOS, VALIDAR),
    checks: [
      [/raise\s+DatosInvalidos/, 'Rechazas con DatosInvalidos', 'raise DatosInvalidos("cliente", "Falta el nombre del cliente").', 3],
      [/isinstance\s*\(|type\s*\(\s*\w+\s*\)/, 'Compruebas el tipo de lo que llega', 'isinstance(datos, dict), isinstance(cliente, str)...', 2],
      [/\.strip\s*\(\s*\)/, 'Un nombre de solo espacios no vale', 'cliente.strip() quita los espacios de los lados.', 1],
      [/(not\s+)?in\s+menu\b|menu\.get\s*\(/, 'Miras que el plato exista', 'if plato not in menu: raise ...', 2],
      [/Pedido\s*\(\s*cliente/, 'Devuelves un Pedido ya limpio', 'Crea Pedido(cliente.strip()) y usa agregar() en cada línea.', 1],
    ],
    hints: [
      'Comprueba de fuera hacia dentro: primero que datos sea un diccionario, después sus campos.',
      'Cuidado: True cuenta como entero con isinstance. type(cantidad) is not int lo descarta.',
      '1 <= cantidad <= 20 se escribe así, tal cual.',
    ],
    learn: ['Validar en la frontera del programa', 'Excepciones propias con información', 'No fiarse nunca del cliente'],
    search: ['"python custom exception with attributes"', '"input validation trust boundary"'],
    guia: mapa(3, `
 datos de fuera (sospechosos)
          │
          ▼
 ┌──────────────────┐   mal    ┌────────────────────────┐
 │  validar_pedido  │ ───────▶ │ DatosInvalidos(campo)  │
 └────────┬─────────┘          └────────────────────────┘
          │ bien
          ▼
 Pedido (de aquí hacia dentro, te puedes fiar) ──▶ cobro`),
  },
  {
    id: 'antojo-4', track: 'antojo', level: 1, lesson: 'l-antojo-historia', title: 'Tres puertas, una sola cocina: capas',
    brief: `Marta quiere tomar pedidos desde **WhatsApp, la caja y la web**. Si copias las reglas en los tres sitios, la próxima promoción fallará en dos. Solución: separar en **capas**.

- **Repositorio**: solo guarda y busca. No sabe de precios.
- **Servicio**: valida, calcula y pide al repositorio que guarde. No sabe dónde se guarda.

Escribe **RepositorioMemoria**:

- **guardar(pedido)**: recibe un diccionario, le pone un **id** (1, 2, 3...), lo guarda y devuelve el id.
- **buscar(pid)**: devuelve una copia del pedido, o None.
- **de_cliente(cliente)**: la lista de sus pedidos.

Y **ServicioPedidos(repo, menu)**:

- **crear(datos, dia)**: valida, calcula el total, guarda {"cliente", "lineas", "total", "estado": "nuevo"} y devuelve el pedido guardado.
- **obtener(pid)**: devuelve el pedido, o lanza **NoEncontrado**.

~~~
servicio = ServicioPedidos(RepositorioMemoria(), MENU)
servicio.crear({"cliente": "Ana", "lineas": [{"plato": "torta", "cantidad": 1}]}, "lunes")
{"cliente": "Ana", "lineas": {"torta": 1}, "total": 11500, "estado": "nuevo", "id": 1}
servicio.obtener(99)       # lanza NoEncontrado
~~~

**En un trabajo real** casi todo backend se ordena así: controlador (la puerta), servicio (las reglas) y repositorio (los datos). **Cuándo no:** en un script de 40 líneas, tres capas son más ceremonia que ayuda.`,
    starter: py(...DOMINIO, NO_ENCONTRADO, AQUI(4), `
class RepositorioMemoria:
    def __init__(self):
        self.pedidos = {}      # id -> pedido (un diccionario)

    def guardar(self, pedido):
        pass

    def buscar(self, pid):
        pass

    def de_cliente(self, cliente):
        pass


class ServicioPedidos:
    def __init__(self, repo, menu):
        self.repo = repo       # no sabe qué repositorio es: solo que guarda y busca
        self.menu = menu

    def crear(self, datos, dia):
        pass

    def obtener(self, pid):
        pass`),
    solution: py(...DOMINIO, NO_ENCONTRADO, ...CAPAS_SOL),
    checks: [
      [/self\.pedidos\s*\[[^\]]+\]\s*=/, 'El repositorio guarda cada pedido con su id', 'pid = len(self.pedidos) + 1 y self.pedidos[pid] = {**pedido, "id": pid}.', 2],
      [/self\.repo\.guardar\s*\(/, 'El servicio guarda a través del repositorio', 'En crear llama a self.repo.guardar({...}).', 3],
      [/self\.repo\.buscar\s*\(/, 'El servicio busca a través del repositorio', 'En obtener llama a self.repo.buscar(pid).', 2],
      [/=\s*validar_pedido\s*\(\s*datos\s*,\s*self\.menu/, 'El servicio valida antes de guardar', 'pedido = validar_pedido(datos, self.menu).', 1],
      [/raise\s+NoEncontrado/, 'Avisas cuando el pedido no existe', 'if pedido is None: raise NoEncontrado(...).', 2],
    ],
    hints: [
      '{**pedido, "id": pid} es una copia del diccionario con un campo más.',
      'El servicio nunca toca self.repo.pedidos: solo usa guardar y buscar. Así podrás cambiar de almacén.',
      'buscar devuelve dict(pedido) para que quien lo reciba no cambie lo guardado sin querer.',
    ],
    learn: ['Arquitectura por capas', 'El patrón repositorio', 'Pasar las dependencias desde fuera'],
    search: ['"layered architecture service repository python"', '"dependency injection python simple"'],
    guia: mapa(4, `
  WhatsApp      Caja       Web
      └──────────┼──────────┘
                 ▼
        ┌─────────────────┐
        │ ServicioPedidos │  reglas: validar y cobrar
        └────────┬────────┘
                 ▼ guardar / buscar
        ┌─────────────────┐
        │   Repositorio   │  datos: hoy en memoria
        └─────────────────┘
 Las flechas solo bajan. El repositorio no sabe que existe WhatsApp.`),
  },
  {
    id: 'antojo-5', track: 'antojo', level: 1, lesson: 'l-antojo-historia', title: 'Se fue la luz: guardar en SQLite',
    brief: `Se fue la luz a las 9 de la noche. Al volver, **los pedidos habían desaparecido**: vivían en la memoria. Marta no está contenta. Toca una base de datos.

Escribe **RepositorioSQL** con los **mismos métodos** que el de memoria, usando **sqlite3**. Las tablas ya se crean solas (pedidos y lineas).

- **guardar(pedido)**: inserta el pedido y sus líneas **en una sola transacción** (with self.con:). Devuelve el id.
- **buscar(pid)**: devuelve {"id", "cliente", "total", "estado", "lineas"} o None.
- **de_cliente(cliente)**: sus pedidos, ordenados por id.

Todos los valores van con **?**, nunca pegados al texto de la consulta.

~~~
repo = RepositorioSQL(sqlite3.connect(":memory:"))
servicio = ServicioPedidos(repo, MENU)     # ¡el mismo servicio de ayer, sin tocar!
servicio.crear({"cliente": "Ana", "lineas": [{"plato": "taco", "cantidad": 2}]}, "lunes")
repo.buscar(1)["lineas"]                   # {"taco": 2}
repo.buscar(99)                            # None
~~~

Aquí la base está en memoria para poder probar; en producción sería un archivo o un servidor como PostgreSQL. **En un trabajo real** la transacción evita pedidos "a medias" (cobrados sin platos) y los ? evitan la inyección SQL. **Cuándo no:** si los datos se pueden perder sin que nadie llore (un contador de prueba), no montes una base.`,
    starter: py(...DOMINIO, NO_ENCONTRADO, ...CAPAS_SOL, AQUI(5), `
${SQL_INICIO.trim()}

    def guardar(self, pedido):
        # Con "with self.con:" todo se guarda junto, o nada.
        pass

    def buscar(self, pid):
        pass

    def de_cliente(self, cliente):
        pass`),
    solution: py(...DOMINIO, NO_ENCONTRADO, ...CAPAS_SOL, `
${SQL_INICIO.trim()}

    def guardar(self, pedido):
        with self.con:
            cur = self.con.execute("INSERT INTO pedidos (cliente, total, estado) VALUES (?, ?, ?)",
                                   (pedido["cliente"], pedido["total"], pedido["estado"]))
            pid = cur.lastrowid
            for plato, cantidad in pedido["lineas"].items():
                self.con.execute("INSERT INTO lineas VALUES (?, ?, ?)", (pid, plato, cantidad))
        return pid

    def buscar(self, pid):
        fila = self.con.execute("SELECT cliente, total, estado FROM pedidos WHERE id = ?", (pid,)).fetchone()
        if fila is None:
            return None
        lineas = dict(self.con.execute("SELECT plato, cantidad FROM lineas WHERE pedido_id = ?", (pid,)))
        return {"id": pid, "cliente": fila[0], "total": fila[1], "estado": fila[2], "lineas": lineas}

    def de_cliente(self, cliente):
        filas = self.con.execute("SELECT id FROM pedidos WHERE cliente = ? ORDER BY id", (cliente,))
        return [self.buscar(fila[0]) for fila in filas.fetchall()]`),
    checks: [
      [/INSERT\s+INTO\s+pedidos/i, 'Insertas el pedido', 'INSERT INTO pedidos (cliente, total, estado) VALUES (?, ?, ?).', 2],
      [/INSERT\s+INTO\s+lineas/i, 'Insertas sus líneas', 'Recorre pedido["lineas"].items() e inserta cada una.', 2],
      [/with\s+self\.con\s*:[\s\S]*INSERT/i, 'Todo se guarda en una transacción', 'Mete los INSERT dentro de with self.con:.', 2],
      [/lastrowid|RETURNING\s+id/i, 'Recoges el id que puso la base', 'cur.lastrowid es el id de la fila recién insertada.', 1],
      [/WHERE[^"']*(\?|:\w+)/i, 'Buscas con parámetros, sin pegar texto', 'WHERE id = ? y los valores en una tupla aparte.', 2],
    ],
    hints: [
      'cur = self.con.execute(...) devuelve un cursor; cur.lastrowid es el id nuevo.',
      'Una tupla de un solo elemento lleva coma: (pid,).',
      'dict(self.con.execute("SELECT plato, cantidad FROM lineas WHERE pedido_id = ?", (pid,))) arma el diccionario de golpe.',
    ],
    learn: ['Persistencia con sqlite3', 'Transacciones', 'Consultas parametrizadas contra la inyección SQL'],
    search: ['"python sqlite3 context manager transaction"', '"python sqlite3 placeholders"'],
    guia: mapa(5, `
        ┌─────────────────┐
        │ ServicioPedidos │   (no cambió ni una línea)
        └────────┬────────┘
                 ▼ guardar / buscar
        ┌────────┴────────┐
        │                 │
 RepositorioMemoria   RepositorioSQL ──▶ [ SQLite ]
   (para pruebas)      (de verdad)       pedidos + lineas
 Cambiar de almacén es cambiar una pieza: para eso eran las capas.`),
  },

  // ═════ Nivel 2: Llegan los clientes ═════
  {
    id: 'antojo-6', track: 'antojo', level: 2, lesson: 'l-antojo-api', title: 'La app del vecino: una API REST',
    brief: `El sobrino de Doña Lucha está haciendo la **app móvil** de Antojo y pregunta: "¿a dónde le pido las cosas?". Necesitas una **API REST**: direcciones, verbos y códigos que cualquiera entienda.

Escribe **Api.manejar(metodo, ruta, cuerpo=None)**. Devuelve una pareja **(codigo, diccionario)**.

| Petición | Respuesta |
| --- | --- |
| GET /menu | 200 y {"platos": [...]}, cada plato con id, nombre y precio |
| POST /pedidos | 201 y el pedido creado; 400 y {"error", "campo"} si los datos están mal |
| GET /pedidos/7 | 200 y el pedido; 404 si no existe |
| ruta conocida con otro método | 405 |
| cualquier otra ruta | 404 |

~~~
api = Api(ServicioPedidos(RepositorioMemoria(), MENU))
api.manejar("GET", "/menu")[0]                      # 200
api.manejar("POST", "/pedidos", {"cliente": "Ana", "lineas": []})
(400, {"error": "El pedido no tiene platos", "campo": "lineas"})
api.manejar("DELETE", "/menu")[0]                   # 405
~~~

**En un trabajo real** usarías FastAPI, Flask o Express: ellos hacen el enrutado, pero por dentro es esto. **REST** es la opción por defecto para una API pública o de app móvil. **Cuándo no:** si el cliente necesita pedir campos a la carta, mira GraphQL; entre servicios internos con mucho tráfico, gRPC; para avisos en vivo, WebSocket.`,
    starter: py(...NUCLEO, AQUI(6), `
class Api:
    def __init__(self, servicio, dia="lunes"):
        self.servicio = servicio
        self.dia = dia

    def manejar(self, metodo, ruta, cuerpo=None):
        partes = ruta.strip("/").split("/")     # "/pedidos/7" -> ["pedidos", "7"]
        # GET /menu, POST /pedidos y GET /pedidos/<id>.
        # Convierte las excepciones del servicio en códigos: 400 y 404.
        pass`),
    solution: py(...NUCLEO, `
class Api:
    def __init__(self, servicio, dia="lunes"):
        self.servicio = servicio
        self.dia = dia

    def manejar(self, metodo, ruta, cuerpo=None):
        partes = ruta.strip("/").split("/")
        no_permitido = 405, {"error": "Método no permitido"}
        if partes == ["menu"]:
            if metodo != "GET":
                return no_permitido
            return 200, {"platos": [{"id": p.id, "nombre": p.nombre, "precio": p.precio}
                                    for p in self.servicio.menu.values()]}
        if partes == ["pedidos"]:
            if metodo != "POST":
                return no_permitido
            try:
                return 201, self.servicio.crear(cuerpo, self.dia)
            except DatosInvalidos as e:
                return 400, {"error": str(e), "campo": e.campo}
        if len(partes) == 2 and partes[0] == "pedidos" and partes[1].isdigit():
            if metodo != "GET":
                return no_permitido
            try:
                return 200, self.servicio.obtener(int(partes[1]))
            except NoEncontrado as e:
                return 404, {"error": str(e)}
        return 404, {"error": "Esa ruta no existe"}`),
    checks: [
      [/\b405\b/, 'Distingues el método equivocado', 'Una ruta que existe con otro verbo responde 405.', 1],
      [/\b201\b/, 'Crear responde 201', 'POST /pedidos con éxito devuelve 201, no 200.', 2],
      [/except\s+DatosInvalidos[\s\S]*?\b400\b/, 'Los datos malos son un 400', 'except DatosInvalidos as e: return 400, {...}.', 3],
      [/except\s+NoEncontrado[\s\S]*?\b404\b/, 'Lo que no existe es un 404', 'except NoEncontrado as e: return 404, {...}.', 2],
      [/self\.servicio\.crear\s*\(/, 'La API usa el servicio, no repite reglas', 'La API solo traduce: llama a self.servicio.crear.', 1],
    ],
    hints: [
      'Compara las partes: partes == ["menu"], partes == ["pedidos"], o dos partes cuya primera es "pedidos".',
      'partes[1].isdigit() evita que int() falle con /pedidos/abc.',
      'return 201, algo devuelve una pareja: no hacen falta paréntesis.',
    ],
    learn: ['Recursos, verbos y códigos HTTP', 'Un enrutador sencillo', 'La API como capa fina sobre el servicio'],
    search: ['"REST API status codes 201 404 405"', '"fastapi first steps"'],
    guia: mapa(6, `
  App móvil / Web            (clientes)
        │  GET /menu   POST /pedidos
        ▼
  ┌───────────┐
  │    Api    │  traduce HTTP ◀──▶ Python (códigos y rutas)
  └─────┬─────┘
        ▼
  ServicioPedidos ──▶ Repositorio ──▶ [ SQLite ]
 Esto es un "monolito por capas": un solo programa, bien ordenado.`),
  },
  {
    id: 'antojo-7', track: 'antojo', level: 2, lesson: 'l-antojo-api', title: '"Vi lo que cena mi vecino": permisos',
    brief: `Doña Lucha cambió el número en la dirección (/pedidos/1, /pedidos/2...) y **vio lo que cena su vecino**. Ese fallo tiene nombre (IDOR) y está entre los más comunes de la web. Hay que saber **quién pide** y **qué puede ver**.

- **autenticar(cabeceras)**: lee la cabecera **Authorization** con forma "Bearer tok-ana". Busca en USUARIOS la **huella** del token y devuelve el usuario. Si falta o no existe, lanza **NoAutenticado**.
- **puede_ver(usuario, pedido)**: True si es admin o si el pedido es suyo.
- **ApiSegura.manejar(metodo, ruta, cuerpo=None, cabeceras=None)**: sin usuario válido, **401**.

Con usuario:

- **POST /pedidos**: 201. El cliente del pedido es **el del token**, aunque el cuerpo diga otro nombre. Datos malos: 400.
- **GET /pedidos/7**: 200 si puede verlo, **403** si no, 404 si no existe.
- Cualquier otra cosa: 404.

~~~
api.manejar("GET", "/pedidos/1")                                    # (401, ...)
ana = {"Authorization": "Bearer tok-ana"}
api.manejar("POST", "/pedidos", {"cliente": "Beto", "lineas": [...]}, ana)
(201, {"cliente": "Ana", ...})
api.manejar("GET", "/pedidos/1", cabeceras={"Authorization": "Bearer tok-beto"})   # (403, ...)
~~~

**En un trabajo real** el inicio de sesión se delega en un proveedor (OAuth, OpenID) o en la librería del framework; los permisos sí son cosa tuya. Algunas APIs responden 404 en vez de 403 para no confirmar que el pedido existe. **Cuándo no:** el menú público no necesita token.`,
    starter: py(...NUCLEO, USUARIOS, AQUI(7), `
def autenticar(cabeceras):
    # "Authorization": "Bearer <token>" -> el usuario, o raise NoAutenticado(...)
    pass


def puede_ver(usuario, pedido):
    pass


class ApiSegura:
    def __init__(self, servicio, dia="lunes"):
        self.servicio = servicio
        self.dia = dia

    def manejar(self, metodo, ruta, cuerpo=None, cabeceras=None):
        # Primero quién eres (401). Después POST /pedidos y GET /pedidos/<id> (403).
        pass`),
    solution: py(...NUCLEO, USUARIOS, `
def autenticar(cabeceras):
    valor = (cabeceras or {}).get("Authorization", "")
    if not valor.startswith("Bearer "):
        raise NoAutenticado("Falta el token")
    usuario = USUARIOS.get(huella(valor[len("Bearer "):]))
    if usuario is None:
        raise NoAutenticado("Token no válido")
    return usuario


def puede_ver(usuario, pedido):
    return usuario["rol"] == "admin" or pedido["cliente"] == usuario["nombre"]


class ApiSegura:
    def __init__(self, servicio, dia="lunes"):
        self.servicio = servicio
        self.dia = dia

    def manejar(self, metodo, ruta, cuerpo=None, cabeceras=None):
        try:
            usuario = autenticar(cabeceras)
        except NoAutenticado as e:
            return 401, {"error": str(e)}
        partes = ruta.strip("/").split("/")
        if metodo == "POST" and partes == ["pedidos"]:
            datos = {**cuerpo, "cliente": usuario["nombre"]} if isinstance(cuerpo, dict) else cuerpo
            try:
                return 201, self.servicio.crear(datos, self.dia)
            except DatosInvalidos as e:
                return 400, {"error": str(e)}
        if metodo == "GET" and len(partes) == 2 and partes[0] == "pedidos" and partes[1].isdigit():
            try:
                pedido = self.servicio.obtener(int(partes[1]))
            except NoEncontrado as e:
                return 404, {"error": str(e)}
            if not puede_ver(usuario, pedido):
                return 403, {"error": "Ese pedido no es tuyo"}
            return 200, pedido
        return 404, {"error": "Esa ruta no existe"}`),
    checks: [
      [/USUARIOS\s*(\.get\s*\(|\[)\s*huella\s*\(|=\s*huella\s*\(\s*\w[\s\S]*?USUARIOS\s*(\.get\s*\(|\[)/, 'Buscas la huella del token, no el token', 'USUARIOS.get(huella(token)).', 2],
      [/raise\s+NoAutenticado/, 'Rechazas al que no se identifica', 'raise NoAutenticado("Token no válido").', 1],
      [/["']admin["']/, 'El admin puede ver todo', 'puede_ver: es admin o el pedido es suyo.', 1],
      [/return\s+401\b/, 'Sin identificarse: 401', 'except NoAutenticado: return 401, {...}.', 2],
      [/return\s+403\b/, 'Sin permiso: 403', 'if not puede_ver(usuario, pedido): return 403, {...}.', 3],
      [/["']cliente["']\s*:\s*usuario\b|\[\s*["']cliente["']\s*\]\s*=\s*usuario\b/, 'El cliente sale del token, no del cuerpo', '{**cuerpo, "cliente": usuario["nombre"]}.', 2],
    ],
    hints: [
      'valor.startswith("Bearer ") y luego valor[len("Bearer "):] separa el token.',
      '401 es "no sé quién eres"; 403 es "sé quién eres, pero esto no es tuyo".',
      '{**cuerpo, "cliente": usuario["nombre"]} pisa cualquier nombre que haya mandado el cliente.',
    ],
    learn: ['Autenticación frente a autorización', 'Evitar el fallo IDOR', 'Guardar huellas de tokens'],
    search: ['"IDOR vulnerability explained"', '"HTTP 401 vs 403"'],
    guia: mapa(7, `
  petición + token
        │
        ▼
  ┌──────────────┐ no ─▶ 401  ¿quién eres?
  │  autenticar  │
  └──────┬───────┘
         ▼
  ┌──────────────┐ no ─▶ 403  eso no es tuyo
  │  puede_ver   │
  └──────┬───────┘
         ▼
  Servicio ──▶ Repositorio`),
  },
  {
    id: 'antojo-8', track: 'antojo', level: 2, lesson: 'l-antojo-api', title: 'La app se cierra sola: errores y páginas',
    brief: `La app del vecino se cierra con un texto lleno de rutas de tu servidor, y la pantalla de Marta tarda un minuto porque carga **3.000 pedidos de golpe**. Dos arreglos: errores **ordenados** y **paginación**.

- **respuesta_error(error, registro)**: devuelve (codigo, {"error": {"codigo", "mensaje"}}) según la tabla ERRORES, que completas tú. Un error que no está en la tabla es un **500** con codigo "interno" y un mensaje genérico; el detalle se apunta en la lista registro con repr(error) y **no** sale en la respuesta.
- **atender(manejador, registro)**: llama a manejador() y devuelve lo suyo; si lanza algo, usa respuesta_error.
- **paginar(items, pagina=1, tam=10)**: devuelve {"datos", "pagina", "total", "total_paginas"}. pagina y tam menores que 1 son DatosInvalidos. tam como mucho 50.
- **listar_pedidos(pedidos, query)**: query es el texto "pagina=2&tam=5". Devuelve (200, página). Si no son números, DatosInvalidos.

| Excepción | Código HTTP | codigo |
| --- | --- | --- |
| DatosInvalidos | 400 | "datos_invalidos" |
| NoAutenticado | 401 | "no_autenticado" |
| SinPermiso | 403 | "sin_permiso" |
| NoEncontrado | 404 | "no_encontrado" |

~~~
paginar(list(range(1, 8)), pagina=3, tam=3)
{"datos": [7], "pagina": 3, "total": 7, "total_paginas": 3}
atender(lambda: 1 / 0, registro)
(500, {"error": {"codigo": "interno", "mensaje": "..."}})
~~~

**En un trabajo real** los errores se capturan en un solo sitio (middleware) y el detalle va a los registros. **Cuándo no:** para listas enormes que cambian sin parar, la paginación por número se salta filas; se usa **por cursor** ("lo que va después del id 840").`,
    starter: py(ERROR_DATOS, `
from urllib.parse import parse_qsl


class NoAutenticado(Exception):
    pass


class SinPermiso(Exception):
    pass


class NoEncontrado(Exception):
    pass`, AQUI(8), `
ERRORES = {}   # clase de excepción -> (código HTTP, codigo)


def respuesta_error(error, registro):
    pass


def atender(manejador, registro):
    pass


def paginar(items, pagina=1, tam=10):
    pass


def listar_pedidos(pedidos, query):
    parametros = dict(parse_qsl(query))   # "pagina=2&tam=5" -> {"pagina": "2", "tam": "5"}
    pass`),
    solution: py(ERROR_DATOS, `
from urllib.parse import parse_qsl


class NoAutenticado(Exception):
    pass


class SinPermiso(Exception):
    pass


class NoEncontrado(Exception):
    pass`, `
ERRORES = {
    DatosInvalidos: (400, "datos_invalidos"),
    NoAutenticado: (401, "no_autenticado"),
    SinPermiso: (403, "sin_permiso"),
    NoEncontrado: (404, "no_encontrado"),
}


def respuesta_error(error, registro):
    for clase, (codigo, nombre) in ERRORES.items():
        if isinstance(error, clase):
            return codigo, {"error": {"codigo": nombre, "mensaje": str(error)}}
    registro.append(repr(error))
    return 500, {"error": {"codigo": "interno", "mensaje": "Algo falló de nuestro lado"}}


def atender(manejador, registro):
    try:
        return manejador()
    except Exception as error:
        return respuesta_error(error, registro)


def paginar(items, pagina=1, tam=10):
    if pagina < 1 or tam < 1:
        raise DatosInvalidos("pagina", "pagina y tam empiezan en 1")
    tam = min(tam, 50)
    inicio = (pagina - 1) * tam
    return {"datos": items[inicio:inicio + tam], "pagina": pagina,
            "total": len(items), "total_paginas": (len(items) + tam - 1) // tam}


def listar_pedidos(pedidos, query):
    parametros = dict(parse_qsl(query))
    try:
        pagina = int(parametros.get("pagina", 1))
        tam = int(parametros.get("tam", 10))
    except ValueError:
        raise DatosInvalidos("pagina", "pagina y tam son números")
    return 200, paginar(pedidos, pagina, tam)`),
    checks: [
      [/ERRORES\s*=\s*\{\s*\w+/, 'La tabla de errores está completa', 'ERRORES = {DatosInvalidos: (400, "datos_invalidos"), ...}.', 1],
      [/registro\.append\s*\(/, 'El detalle se apunta, no se enseña', 'registro.append(repr(error)).', 2],
      [/\b500\b/, 'Lo inesperado es un 500', 'Si no está en la tabla: 500 con un mensaje genérico.', 1],
      [/except\s+(Base)?Exception\b[\s\S]*?respuesta_error\s*\(/, 'atender captura en un solo sitio', 'try: return manejador() / except Exception as error.', 2],
      [/min\s*\([^)]*50|>\s*50\b/, 'Nadie puede pedir páginas gigantes', 'tam = min(tam, 50).', 1],
      [/items\s*\[[^\]]*:[^\]]*\]/, 'Cortas la lista por páginas', 'items[inicio:inicio + tam] con inicio = (pagina - 1) * tam.', 2],
    ],
    hints: [
      'Para repartir 7 elementos de 3 en 3 salen 3 páginas: (total + tam - 1) // tam redondea hacia arriba.',
      'En respuesta_error recorre ERRORES.items() y usa isinstance(error, clase).',
      'int("dos") lanza ValueError: captúrala y lanza DatosInvalidos.',
    ],
    learn: ['Errores centralizados y seguros', 'Paginación con límite', 'Leer parámetros de la dirección'],
    search: ['"API error response format"', '"offset vs cursor pagination"'],
    guia: mapa(8, `
  petición ──▶ atender( manejador )
                   │
          ┌────────┴─────────┐
          │ salió bien       │ lanzó una excepción
          ▼                  ▼
   (200, página)     respuesta_error ──▶ 4xx claro
                             └──▶ 500 genérico + detalle al registro`),
  },
  {
    id: 'antojo-9', track: 'antojo', level: 2, lesson: 'l-antojo-api', title: 'Cambiar de banco sin romper nada',
    brief: `Viernes de lluvia: se multiplican los pedidos y Marta descubre que **BancoBarrio cobra menos comisión** que PagoRapido. "¿Cuánto tardas en cambiarlo?" Si el SDK está metido por todo el código, semanas. Con **puertos y adaptadores**, cinco minutos.

El **puerto** es el enchufe que tu negocio quiere: **cobrar(referencia, centavos)**, que devuelve {"ok": True o False, "id": texto o None}. Un **adaptador** traduce ese enchufe a cada proveedor.

- **AdaptadorPagoRapido(sdk)**: usa sdk.charge(pesos, referencia). Ojo: espera **pesos**, no centavos.
- **AdaptadorBancoBarrio(sdk)**: usa sdk.nueva_operacion(centavos, referencia), que devuelve (codigo, folio); 0 es éxito.
- **ServicioCobro(pasarela).pagar(pedido)**: cobra con referencia "pedido-7" (el id del pedido) y devuelve una **copia** del pedido con estado "pagado" y pago con el id del banco. Si no sale bien, lanza **PagoRechazado**.

~~~
servicio = ServicioCobro(AdaptadorBancoBarrio(BancoBarrioSDK()))
servicio.pagar({"id": 7, "total": 12500, "estado": "nuevo"})
{"id": 7, "total": 12500, "estado": "pagado", "pago": "BB-1"}
~~~

**En un trabajo real** esto es la **arquitectura hexagonal**: el negocio en el centro, los proveedores fuera. Además puedes probar con una pasarela falsa sin cobrar a nadie. **Cuándo no:** no envuelvas cada librería "por si acaso". Hazlo con lo que de verdad puede cambiar o cuesta probar: pagos, correo, mensajería.`,
    starter: py(SDKS, AQUI(9), `
class AdaptadorPagoRapido:
    def __init__(self, sdk):
        self.sdk = sdk

    def cobrar(self, referencia, centavos):
        pass


class AdaptadorBancoBarrio:
    def __init__(self, sdk):
        self.sdk = sdk

    def cobrar(self, referencia, centavos):
        pass


class ServicioCobro:
    def __init__(self, pasarela):
        self.pasarela = pasarela     # cualquier cosa que tenga cobrar(referencia, centavos)

    def pagar(self, pedido):
        pass`),
    solution: py(SDKS, `
class AdaptadorPagoRapido:
    def __init__(self, sdk):
        self.sdk = sdk

    def cobrar(self, referencia, centavos):
        respuesta = self.sdk.charge(centavos / 100, referencia)
        return {"ok": respuesta["status"] == "OK", "id": respuesta["tx"]}


class AdaptadorBancoBarrio:
    def __init__(self, sdk):
        self.sdk = sdk

    def cobrar(self, referencia, centavos):
        codigo, folio = self.sdk.nueva_operacion(centavos, referencia)
        return {"ok": codigo == 0, "id": folio or None}


class ServicioCobro:
    def __init__(self, pasarela):
        self.pasarela = pasarela

    def pagar(self, pedido):
        resultado = self.pasarela.cobrar("pedido-" + str(pedido["id"]), pedido["total"])
        if not resultado["ok"]:
            raise PagoRechazado("El banco rechazó el pago")
        return {**pedido, "estado": "pagado", "pago": resultado["id"]}`),
    checks: [
      [/self\.sdk\.charge\s*\(/, 'Un adaptador habla con PagoRapido', 'self.sdk.charge(centavos / 100, referencia).', 2],
      [/\/\s*100\b/, 'Conviertes centavos a pesos', 'PagoRapido espera pesos: centavos / 100.', 1],
      [/self\.sdk\.nueva_operacion\s*\(/, 'Otro adaptador habla con BancoBarrio', 'codigo, folio = self.sdk.nueva_operacion(centavos, referencia).', 2],
      [/self\.pasarela\.cobrar\s*\(/, 'El servicio solo conoce el puerto', 'En pagar llama a self.pasarela.cobrar(...), nunca al SDK.', 3],
      [/raise\s+PagoRechazado/, 'Un pago rechazado se avisa', 'if not resultado["ok"]: raise PagoRechazado(...).', 2],
    ],
    hints: [
      'Los dos adaptadores devuelven exactamente la misma forma: {"ok": ..., "id": ...}.',
      'codigo, folio = self.sdk.nueva_operacion(...) reparte la tupla en dos variables.',
      '{**pedido, "estado": "pagado", "pago": ...} hace una copia con los cambios, sin tocar el original.',
    ],
    learn: ['Puertos y adaptadores (hexagonal)', 'Aislar a los proveedores externos', 'Probar sin cobrar de verdad'],
    search: ['"ports and adapters architecture python"', '"adapter pattern python"'],
    guia: mapa(9, `
                    ┌──────────────────────────┐
   API ───────────▶ │   NEGOCIO (en el centro) │
                    │   ServicioCobro          │
                    └────────────┬─────────────┘
                          puerto │ cobrar(referencia, centavos)
              ┌──────────────────┼──────────────────┐
              ▼                  ▼                  ▼
      AdaptadorPagoRapido  AdaptadorBancoBarrio  PasarelaFalsa
              ▼                  ▼              (para pruebas)
          su SDK             su SDK`),
  },
  {
    id: 'antojo-10', track: 'antojo', level: 2, lesson: 'l-antojo-api', title: 'A Beto le cobraron dos veces',
    brief: `Beto pagó su torta, se le fue la señal, la app reintentó... y le **cobraron dos veces**. Beto ha escrito en el grupo del barrio, en mayúsculas. La cura se llama **idempotencia**: repetir la misma petición no repite el efecto.

La app manda con cada pago una **clave** única. Completa **CobradorIdempotente.pagar(clave, pedido_id, centavos)**. La tabla claves (clave única, firma y respuesta) ya está creada.

1. **Reserva** la clave: inserta clave y firma (pedido y centavos). Como la clave es PRIMARY KEY, insertarla dos veces lanza sqlite3.IntegrityError.
2. Si ya existía: con otra firma, **ClaveReutilizada**; si aún no hay respuesta, **PagoEnProceso**; si la hay, devuélvela **sin volver a cobrar**.
3. Si era nueva: cobra con self.pasarela.cobrar(clave, centavos), guarda la respuesta como texto JSON y devuélvela.
4. Si cobrar lanza una excepción: **borra la reserva** y relanza, para que se pueda reintentar.

~~~
cobrador.pagar("k-1", 7, 9000)    # {"ok": True, "id": "TX-1"}
cobrador.pagar("k-1", 7, 9000)    # {"ok": True, "id": "TX-1"}   (no cobra otra vez)
cobrador.pagar("k-1", 7, 12000)   # lanza ClaveReutilizada
~~~

**En un trabajo real** Stripe y otros proveedores aceptan una cabecera Idempotency-Key; por eso se les pasa la misma clave: si el fallo fue "cobró pero no contestó", ellos tampoco repiten. **Cuándo no:** un GET ya es repetible sin daño; no hace falta clave.`,
    starter: py(`
import json
import sqlite3`, PASARELA_FALSA, `
class ClaveReutilizada(Exception):
    pass


class PagoEnProceso(Exception):
    pass`, AQUI(10), `
class CobradorIdempotente:
    def __init__(self, con, pasarela):
        self.con = con
        self.pasarela = pasarela
        with con:
            con.execute("CREATE TABLE IF NOT EXISTS claves "
                        "(clave TEXT PRIMARY KEY, firma TEXT NOT NULL, respuesta TEXT)")

    def pagar(self, clave, pedido_id, centavos):
        firma = str(pedido_id) + ":" + str(centavos)
        # 1. Reserva la clave (try / except sqlite3.IntegrityError).
        # 2. Si ya existía: revisa firma y respuesta.
        # 3. Cobra, guarda la respuesta (json.dumps) y devuélvela.
        # 4. Si cobrar falla, borra la reserva y relanza.
        pass`),
    solution: py(`
import json
import sqlite3`, PASARELA_FALSA, `
class ClaveReutilizada(Exception):
    pass


class PagoEnProceso(Exception):
    pass`, `
class CobradorIdempotente:
    def __init__(self, con, pasarela):
        self.con = con
        self.pasarela = pasarela
        with con:
            con.execute("CREATE TABLE IF NOT EXISTS claves "
                        "(clave TEXT PRIMARY KEY, firma TEXT NOT NULL, respuesta TEXT)")

    def pagar(self, clave, pedido_id, centavos):
        firma = str(pedido_id) + ":" + str(centavos)
        try:
            with self.con:
                self.con.execute("INSERT INTO claves (clave, firma) VALUES (?, ?)", (clave, firma))
        except sqlite3.IntegrityError:
            antes, respuesta = self.con.execute(
                "SELECT firma, respuesta FROM claves WHERE clave = ?", (clave,)).fetchone()
            if antes != firma:
                raise ClaveReutilizada("Esa clave ya se usó para otro pago")
            if respuesta is None:
                raise PagoEnProceso("Ese pago todavía se está cobrando")
            return json.loads(respuesta)
        try:
            respuesta = self.pasarela.cobrar(clave, centavos)
        except Exception:
            with self.con:
                self.con.execute("DELETE FROM claves WHERE clave = ?", (clave,))
            raise
        with self.con:
            self.con.execute("UPDATE claves SET respuesta = ? WHERE clave = ?", (json.dumps(respuesta), clave))
        return respuesta`),
    checks: [
      [/INSERT\s+INTO\s+claves/i, 'Reservas la clave antes de cobrar', 'INSERT INTO claves (clave, firma) VALUES (?, ?).', 2],
      [/except\s+sqlite3\.IntegrityError/, 'Detectas la clave repetida', 'except sqlite3.IntegrityError: la clave ya existía.', 2],
      [/raise\s+ClaveReutilizada/, 'Una clave no sirve para otro pago', 'Si la firma guardada es distinta: raise ClaveReutilizada.', 1],
      [/raise\s+PagoEnProceso/, 'No cobras mientras otro intento sigue', 'Si respuesta es None: raise PagoEnProceso.', 1],
      [/json\.dumps\s*\(/, 'Guardas la respuesta para repetirla', 'UPDATE claves SET respuesta = ? con json.dumps(respuesta).', 2],
      [/DELETE\s+FROM\s+claves/i, 'Si el cobro falla, se puede reintentar', 'except Exception: borra la fila y haz raise.', 1],
    ],
    hints: [
      'Primero se inserta y luego se cobra: así dos peticiones a la vez no pueden cobrar las dos.',
      'raise a secas, dentro de un except, vuelve a lanzar el mismo error.',
      'json.dumps convierte el diccionario en texto; json.loads lo devuelve a diccionario.',
    ],
    learn: ['Idempotencia con clave única', 'Condiciones de carrera y reserva previa', 'Guardar y repetir respuestas'],
    search: ['"idempotency key payments"', '"sqlite3 IntegrityError unique python"'],
    guia: mapa(10, `
  App ──(clave k-1)──▶ pagar
                        │ ¿puedo insertar k-1?
              sí ◀──────┴──────▶ no (ya existe)
              │                  │
              ▼                  ▼
        cobrar al banco     devolver la respuesta guardada
        guardar respuesta   (sin cobrar otra vez)
 La reserva va en la base de datos: sobrevive a reinicios.`),
  },

  // ═════ Nivel 3: La plataforma ═════
  {
    id: 'antojo-11', track: 'antojo', level: 3, lesson: 'l-antojo-plataforma', title: 'WhatsApp tarda 8 segundos: la cola',
    brief: `Pagar tarda **8 segundos** porque, antes de responder, la app manda el WhatsApp, avisa a la cocina e imprime el ticket. Cuando WhatsApp se cae, **se caen los pedidos**. Solución: publicar un **evento** y atenderlo después, desde una **cola**.

Completa la clase **Cola**:

- **suscribir(evento, manejador)**: apunta una función a un evento.
- **publicar(evento, datos)**: deja en pendientes un trabajo por cada suscriptor. **No llama a nadie todavía**.
- **procesar()**: hace los pendientes en orden hasta vaciar la cola. Si un manejador falla, el trabajo vuelve **al final**. Al fallar la vez número max_intentos va a **muertos** como (evento, datos, texto del error). Devuelve cuántos salieron bien.

~~~
cola = Cola(max_intentos=3)
cola.suscribir("pedido_pagado", avisar_cocina)
cola.suscribir("pedido_pagado", enviar_whatsapp)    # hoy está caído
cola.publicar("pedido_pagado", {"id": 7})           # responde al instante
cola.procesar()          # 1: la cocina sí se enteró
cola.muertos             # [("pedido_pagado", {"id": 7}, "sin conexión")]
~~~

**En un trabajo real** la cola es RabbitMQ, SQS o Redis, y procesa otro programa (un worker). Un mensaje puede llegar **dos veces**: los manejadores deben ser idempotentes. **Cuándo no:** si quien pide necesita la respuesta ya (¿se aprobó el pago?), no lo mandes a una cola.`,
    starter: py(`${COLA_BASE.trim()}

    def suscribir(self, evento, manejador):
        pass

    def publicar(self, evento, datos):
        pass

    def procesar(self):
        # Mientras haya pendientes: saca el primero, intenta, y si falla decide si reintentar.
        pass`).replace(/^from collections import deque\n+/, `from collections import deque\n\n\n${AQUI(11).trim()}\n`),
    solution: py(COLA),
    checks: [
      [/self\.suscriptores\s*(\.setdefault\s*\(|\[|\.get\s*\()/, 'Apuntas y consultas suscriptores', 'self.suscriptores.setdefault(evento, []).append(manejador).', 2],
      [/self\.pendientes\.append\s*\(/, 'publicar deja trabajos en la cola', 'Un append por cada suscriptor, con sus intentos en 0.', 2],
      [/self\.pendientes\.popleft\s*\(/, 'Atiendes en orden de llegada', 'self.pendientes.popleft() saca el más antiguo.', 2],
      [/except\s+(Base)?Exception/, 'Un fallo no tumba la cola', 'try: manejador(datos) / except Exception as error.', 2],
      [/self\.muertos\.append\s*\(/, 'Lo que no se puede, queda apartado', 'self.muertos.append((evento, datos, str(error))).', 2],
    ],
    hints: [
      'Guarda en cada trabajo cuántas veces lo has intentado: (manejador, evento, datos, intentos).',
      'while self.pendientes: se repite hasta que la cola quede vacía.',
      'Con max_intentos=3 el manejador se llama 3 veces como mucho: reintenta solo si intentos + 1 < max_intentos.',
    ],
    learn: ['Arquitectura orientada a eventos', 'Colas, reintentos y cola de muertos', 'Separar lo urgente de lo que puede esperar'],
    search: ['"message queue dead letter explained"', '"python collections deque"'],
    guia: mapa(11, `
  API ──▶ Servicio ──▶ Repositorio
              │
              │ publicar("pedido_pagado")   y responde ya
              ▼
        ┌───────────┐
        │   COLA    │ ──▶ cocina
        │           │ ──▶ WhatsApp   (si falla: reintenta)
        └─────┬─────┘ ──▶ ticket
              ▼
          muertos (alguien los revisa)`),
  },
  {
    id: 'antojo-12', track: 'antojo', level: 3, lesson: 'l-antojo-plataforma', title: 'Hora de comer: caché y límites',
    brief: `Las 2 de la tarde. 500 vecinos refrescan el menú a la vez y la base de datos suda. Y alguien dejó un script pidiendo el menú **40 veces por segundo**. Necesitas **caché** y **límite de peticiones**.

- **CacheTTL(ttl, reloj).obtener(clave, cargar)**: si tiene el valor y no ha caducado, lo devuelve sin llamar a cargar. Si no, llama a cargar(), lo guarda ttl segundos y lo devuelve.
- **invalidar(clave)**: lo olvida (el menú cambió). Si no estaba, no pasa nada.
- **Limitador(maximo, ventana, reloj).permitir(usuario)**: True si ese usuario hizo menos de maximo peticiones en los últimos ventana segundos (y apunta esta). Si no, False, sin apuntarla.
- **ver_menu(usuario, limitador, cache, cargar_menu)**: (429, {"error": ...}) si no se le permite; si no, (200, {"platos": ...}) usando la caché con la clave "menu".

El **reloj** es una función que devuelve la hora en segundos; aquí lo mueves a mano.

~~~
reloj = Reloj()
limitador = Limitador(2, 60, reloj)
limitador.permitir("ana"), limitador.permitir("ana"), limitador.permitir("ana")
(True, True, False)
reloj.ahora = 60
limitador.permitir("ana")        # True: las viejas ya no cuentan
~~~

**En un trabajo real** la caché y los contadores suelen vivir en Redis para que los compartan varios servidores, y el límite lo pone a menudo el gateway. **Cuándo no:** no guardes en caché lo que debe ser exacto al instante (saldos, estado de un pago). Una caché es una copia que puede estar vieja.`,
    starter: py(`
from collections import deque`, RELOJ, AQUI(12), `
class CacheTTL:
    def __init__(self, ttl, reloj):
        self.ttl = ttl
        self.reloj = reloj
        self.datos = {}      # clave -> (valor, hora en que caduca)

    def obtener(self, clave, cargar):
        pass

    def invalidar(self, clave):
        pass`, `${LIMITADOR_BASE.trim()}

    def permitir(self, usuario):
        pass`, `
def ver_menu(usuario, limitador, cache, cargar_menu):
    pass`),
    solution: py(`
from collections import deque`, RELOJ, `
class CacheTTL:
    def __init__(self, ttl, reloj):
        self.ttl = ttl
        self.reloj = reloj
        self.datos = {}      # clave -> (valor, hora en que caduca)

    def obtener(self, clave, cargar):
        if clave in self.datos:
            valor, caduca = self.datos[clave]
            if self.reloj() < caduca:
                return valor
        valor = cargar()
        self.datos[clave] = (valor, self.reloj() + self.ttl)
        return valor

    def invalidar(self, clave):
        self.datos.pop(clave, None)`, LIMITADOR, `
def ver_menu(usuario, limitador, cache, cargar_menu):
    if not limitador.permitir(usuario):
        return 429, {"error": "Demasiadas peticiones: espera un momento"}
    return 200, {"platos": cache.obtener("menu", cargar_menu)}`),
    checks: [
      [/=\s*cargar\s*\(\s*\)/, 'Solo cargas cuando hace falta', 'Si no hay valor vigente: valor = cargar().', 2],
      [/self\.datos\.pop\s*\(|del\s+self\.datos\s*\[/, 'Puedes olvidar un valor', 'self.datos.pop(clave, None).', 1],
      [/self\.marcas\s*(\.setdefault\s*\(|\[|\.get\s*\()/, 'Cuentas las peticiones de cada usuario', 'marcas = self.marcas.setdefault(usuario, deque()).', 2],
      [/\.popleft\s*\(|>\s*ahora\s*-|ahora\s*-\s*\w+\s*<\s*self\.ventana/, 'Las peticiones viejas dejan de contar', 'Quita de la izquierda las que tengan ventana segundos o más.', 2],
      [/return\s+429\b/, 'Al que se pasa le respondes 429', 'if not limitador.permitir(usuario): return 429, {...}.', 2],
      [/cache\.obtener\s*\(/, 'El menú pasa por la caché', 'cache.obtener("menu", cargar_menu).', 1],
    ],
    hints: [
      'Guarda junto al valor la hora en que caduca: reloj() + ttl.',
      'while marcas and ahora - marcas[0] >= self.ventana: marcas.popleft()',
      'cargar y cargar_menu son funciones: se pasan sin paréntesis y se llaman solo si toca.',
    ],
    learn: ['Caché con caducidad (TTL)', 'Límite de peticiones por ventana', 'Inyectar el reloj para probar el tiempo'],
    search: ['"cache TTL invalidation explained"', '"sliding window rate limiter"'],
    guia: mapa(12, `
  500 vecinos
       │
       ▼
  ┌───────────┐  pasado de la raya ─▶ 429
  │ Limitador │
  └─────┬─────┘
        ▼
  ┌───────────┐  lo tengo y está fresco ─▶ respuesta
  │   Caché   │
  └─────┬─────┘
        ▼ solo si no está
   [ base de datos ]`),
  },
  {
    id: 'antojo-13', track: 'antojo', level: 3, lesson: 'l-antojo-plataforma', title: 'El banco no contesta: reintentar sin ahogar',
    brief: `Viernes, 21:00. El banco **no contesta**. Cada pedido espera 30 segundos, la app insiste sin parar y ya no responde nadie, ni siquiera el menú. Hay que **insistir con educación** y saber **cuándo dejar de insistir**.

- **reintentar(accion, intentos, dormir, espera=1)**: devuelve accion(). Si lanza **ErrorTemporal**, espera y vuelve a probar: 1, 2, 4 segundos... (dormir(segundos)). Tras el último intento deja salir el error, sin dormir. Otros errores salen a la primera.
- **Circuito(umbral, pausa, reloj).llamar(accion)**, un **circuit breaker**:
- Normal (cerrado): llama a accion. Un éxito pone los fallos a cero.
- Con umbral ErrorTemporal **seguidos**, se **abre**: durante pausa segundos lanza **CircuitoAbierto** sin llamar a nadie.
- Pasada la pausa, deja probar una vez: si va bien se cierra; si falla, otra pausa entera.

~~~
reintentar(proveedor_caido, 3, print)    # imprime 1, luego 2, y lanza ErrorTemporal
c = Circuito(umbral=2, pausa=30, reloj=Reloj())
c.llamar(proveedor_caido)    # ErrorTemporal
c.llamar(proveedor_caido)    # ErrorTemporal: se abre
c.llamar(proveedor_caido)    # CircuitoAbierto, sin llamar al proveedor
~~~

**En un trabajo real** van juntos con un **timeout** y se usan librerías (tenacity, resilience4j) o la malla de servicios. A la espera se le suma azar (jitter) para que no reintenten todos a la vez. **Cuándo no:** nunca reintentes un cobro sin **clave de idempotencia**, ni un error que no va a cambiar (tarjeta rechazada).`,
    starter: py(ERRORES_PAGO, RELOJ, `
def proveedor_caido():
    raise ErrorTemporal("el banco no contesta")`, AQUI(13), `
def reintentar(accion, intentos, dormir, espera=1):
    pass`, `${CIRCUITO_BASE.trim()}

    def llamar(self, accion):
        # 1. ¿Abierto y aún en pausa? raise CircuitoAbierto sin llamar.
        # 2. Llama. Si ErrorTemporal: cuenta, abre si toca, y relanza.
        # 3. Si va bien: todo a cero.
        pass`),
    solution: py(ERRORES_PAGO, RELOJ, `
def proveedor_caido():
    raise ErrorTemporal("el banco no contesta")`, REINTENTAR, CIRCUITO),
    checks: [
      [/except\s+ErrorTemporal[\s\S]*except\s+ErrorTemporal/, 'Solo cuentan los fallos temporales', 'Captura ErrorTemporal en reintentar y en llamar, no cualquier error.', 1],
      [/dormir\s*\(\s*[^)]*\*\*|dormir\s*\([^)]*pow\s*\(|espera\s*\*=\s*2|espera\s*=\s*espera\s*\*\s*2|<<\s*\w+/, 'Cada espera es el doble', 'dormir(espera * 2 ** n).', 3],
      [/raise\s+CircuitoAbierto/, 'Abierto: no se molesta al proveedor', 'if abierto y no ha pasado la pausa: raise CircuitoAbierto.', 2],
      [/self\.abierto_desde\s*=\s*self\.reloj\s*\(\s*\)|self\.abierto_desde\s*=\s*ahora/, 'El circuito se abre al llegar al umbral', 'self.abierto_desde = self.reloj().', 2],
      [/self\.abierto_desde\s*=\s*None[\s\S]*self\.abierto_desde\s*=\s*None/, 'Un éxito lo cierra de nuevo', 'Si accion() va bien: fallos = 0 y abierto_desde = None.', 2],
    ],
    hints: [
      'for n in range(intentos): y dentro, try: return accion(). Si n es el último, raise.',
      'Abierto significa abierto_desde is not None y self.reloj() - self.abierto_desde < self.pausa.',
      'Si falla la prueba tras la pausa (abierto_desde no es None), vuelve a apuntar la hora actual.',
    ],
    learn: ['Reintentos con espera exponencial', 'El patrón circuit breaker', 'Fallar rápido para no arrastrar al resto'],
    search: ['"circuit breaker pattern"', '"exponential backoff and jitter"'],
    guia: mapa(13, `
  Servicio ──▶ Circuito ──▶ reintentar ──▶ banco

          muchos fallos seguidos
   CERRADO ────────────────────────▶ ABIERTO (fallo rápido)
      ▲                                  │ pasa la pausa
      │ la prueba va bien                ▼
      └─────────────────────────── MEDIO ABIERTO (una prueba)
                         la prueba falla ──▶ ABIERTO otra vez`),
  },
  {
    id: 'antojo-14', track: 'antojo', level: 3, lesson: 'l-antojo-plataforma', title: 'Dos equipos, una puerta: el gateway',
    brief: `Antojo ya tiene dos equipos: **Menú** y **Pedidos**. Se pisan en cada despliegue. Marta decide separarlos en **servicios** y poner delante una sola puerta: el **API Gateway**.

Los dos servicios ya están escritos y se les habla con **manejar(metodo, ruta, cuerpo, cabeceras)**. Escribe **Gateway(tokens, limitador)**:

- **registrar(prefijo, servicio)**: "pedidos" atiende /pedidos y lo que cuelgue de ahí.
- **manejar(metodo, ruta, cuerpo=None, cabeceras=None)**, en este orden:
- Sin "Authorization": "Bearer <token válido>": **401**.
- Si limitador.permitir(usuario) dice que no: **429**.
- Si ningún servicio tiene ese prefijo: **404**.
- Reenvía al servicio con cabeceras **nuevas**: {"x-usuario": nombre}. Nunca copies un x-usuario que mande el cliente.
- Si el servicio lanza una excepción: **503**, y los demás siguen funcionando.

~~~
g = montar()
ana = {"Authorization": "Bearer tok-ana"}
g.manejar("GET", "/menu", cabeceras=ana)
(200, {"platos": ["taco", "torta", "agua"]})
g.manejar("GET", "/menu")                      # (401, ...)
g.manejar("GET", "/facturas", cabeceras=ana)   # (404, ...)
~~~

**En un trabajo real** el gateway es un producto (nginx, Kong, el de la nube) y los servicios se hablan por red, con todo lo que la red rompe. **Cuándo no:** con un equipo pequeño, un **monolito modular** (carpetas bien separadas, un solo despliegue) es casi siempre mejor que microservicios.`,
    starter: py(`
from collections import deque`, RELOJ, LIMITADOR, SERVICIOS, MONTAR, AQUI(14), `
class Gateway:
    def __init__(self, tokens, limitador):
        self.tokens = tokens          # {token: nombre}
        self.limitador = limitador
        self.rutas = {}               # prefijo -> servicio

    def registrar(self, prefijo, servicio):
        pass

    def manejar(self, metodo, ruta, cuerpo=None, cabeceras=None):
        pass`),
    solution: py(`
from collections import deque`, RELOJ, LIMITADOR, SERVICIOS, MONTAR, `
class Gateway:
    def __init__(self, tokens, limitador):
        self.tokens = tokens
        self.limitador = limitador
        self.rutas = {}

    def registrar(self, prefijo, servicio):
        self.rutas[prefijo] = servicio

    def manejar(self, metodo, ruta, cuerpo=None, cabeceras=None):
        tipo, _, token = (cabeceras or {}).get("Authorization", "").partition(" ")
        usuario = self.tokens.get(token) if tipo == "Bearer" else None
        if usuario is None:
            return 401, {"error": "Token no válido"}
        if not self.limitador.permitir(usuario):
            return 429, {"error": "Demasiadas peticiones"}
        servicio = self.rutas.get(ruta.strip("/").split("/")[0])
        if servicio is None:
            return 404, {"error": "Esa ruta no existe"}
        try:
            return servicio.manejar(metodo, ruta, cuerpo, {"x-usuario": usuario})
        except Exception:
            return 503, {"error": "Ese servicio no está disponible"}`),
    checks: [
      [/self\.rutas\s*\[[^\]]+\]\s*=/, 'Cada servicio se registra con su prefijo', 'self.rutas[prefijo] = servicio.', 1],
      [/self\.tokens\s*(\.get\s*\(|\[)|in\s+self\.tokens\b/, 'El gateway identifica al usuario', 'usuario = self.tokens.get(token).', 1],
      [/self\.limitador\.permitir\s*\(/, 'El límite se aplica en la puerta', 'if not self.limitador.permitir(usuario): return 429.', 2],
      [/\.manejar\s*\(\s*metodo\s*,\s*ruta/, 'Reenvías la petición al servicio correcto', 'return servicio.manejar(metodo, ruta, cuerpo, internas).', 3],
      [/\{\s*["']x-usuario["']\s*:/, 'Las cabeceras internas las crea el gateway', 'Pasa {"x-usuario": usuario}, no las cabeceras del cliente.', 2],
      [/return\s+503\b/, 'Un servicio caído no tumba la puerta', 'try / except Exception: return 503.', 2],
    ],
    hints: [
      'El prefijo es el primer trozo de la ruta: ruta.strip("/").split("/")[0].',
      'tipo, _, token = texto.partition(" ") separa "Bearer" del token y no falla si está vacío.',
      'Crear un diccionario nuevo para x-usuario evita que el cliente se haga pasar por otro.',
    ],
    learn: ['Monolito modular frente a microservicios', 'API Gateway', 'Aislar fallos entre servicios'],
    search: ['"API gateway pattern"', '"monolith first microservices"'],
    guia: mapa(14, `
       App / Web
           │
           ▼
     ┌───────────┐   autentica, limita, enruta
     │  GATEWAY  │
     └─────┬─────┘
       ┌───┴────────────┐
       ▼                ▼
  ┌─────────┐      ┌──────────┐     cada servicio:
  │  Menú   │      │ Pedidos  │     su equipo, su despliegue
  │ [datos] │      │ [datos]  │     y sus propios datos
  └─────────┘      └──────────┘`),
  },
  {
    id: 'antojo-15', track: 'antojo', level: 3, lesson: 'l-antojo-plataforma', title: 'La feria del barrio: un pedido de principio a fin',
    brief: `Es la **feria del barrio**: la noche más grande de Antojo. Todas las piezas están construidas; falta **el recorrido completo de un pedido**. Une todo en **hacer_pedido(app, token, datos, clave)**, que devuelve (codigo, diccionario).

El código es largo porque trae el proyecto entero: baja hasta **TU PARTE**. En orden:

1. **autenticar(token)**. Si es None: 401.
2. **app.limitador.permitir(usuario)**. Si no: 429.
3. Mira app.claves[(usuario, clave)]. Si esa clave se usó con **otros datos**: 409. Si ya tiene respuesta: devuélvela tal cual.
4. Si la clave es nueva: valida (el cliente es el usuario del token; datos malos, 400), calcula con cobro y app.dia, y guarda el pedido con estado "pendiente". Apunta la clave con su pid.
5. Cobra pedido["total"] con app.pasarela.cobrar, dentro de **reintentar** (3 intentos, app.dormir) y de **app.circuito.llamar**. Referencia: usuario + ":" + clave. Si sale ErrorTemporal o CircuitoAbierto: **503** con "pedido": pid, sin guardar respuesta (se podrá reintentar y será **el mismo pedido**).
6. El estado pasa a "pagado" o "rechazado" (app.repo.actualizar). Si pagó, publica "pedido_pagado" en app.cola. Guarda y devuelve (201, pedido) o (402, pedido).

~~~
app = Antojo(PasarelaFalsa())
hacer_pedido(app, "tok-ana", PEDIDO_DEMO, "k1")
(201, {"cliente": "Ana", "total": 7500, "estado": "pagado", "id": 1, ...})
hacer_pedido(app, "tok-ana", PEDIDO_DEMO, "k1")     # lo mismo, sin cobrar otra vez
hacer_pedido(app, "robado", PEDIDO_DEMO, "k2")      # (401, ...)
~~~

**En un trabajo real** esta función se llama **orquestación**: no tiene reglas propias, solo decide el orden y qué pasa cuando algo falla. Eso es lo que te preguntarán en una entrevista. **Cuándo no:** no hace falta todo esto el primer día. Cada pieza llegó cuando apareció su problema, y así se decide una arquitectura.`,
    starter: py(...FINAL_PIEZAS, AQUI(15), `
def hacer_pedido(app, token, datos, clave):
    # La firma de los datos, para saber si la clave se repite con otro pedido:
    #   firma = repr(datos)
    # 1. ¿Quién es?  2. ¿Se pasó de peticiones?  3. ¿Clave repetida?
    # 4. Validar, calcular y guardar.  5. Cobrar con protección.  6. Estado, evento y respuesta.
    pass`),
    solution: py(...FINAL_PIEZAS, `
def hacer_pedido(app, token, datos, clave):
    usuario = autenticar(token)
    if usuario is None:
        return 401, {"error": "Token no válido"}
    if not app.limitador.permitir(usuario):
        return 429, {"error": "Demasiadas peticiones"}
    llave = (usuario, clave)
    previo = app.claves.get(llave)
    if previo and previo["datos"] != repr(datos):
        return 409, {"error": "Esa clave ya se usó para otro pedido"}
    if previo and previo["respuesta"]:
        return previo["respuesta"]
    if previo is None:
        try:
            completos = {**datos, "cliente": usuario} if isinstance(datos, dict) else datos
            pedido = validar_pedido(completos, MENU)
        except DatosInvalidos as e:
            return 400, {"error": str(e), "campo": e.campo}
        total = cobro(pedido, MENU, app.dia)["total"]
        pid = app.repo.guardar({"cliente": usuario, "lineas": dict(pedido.lineas),
                                "total": total, "estado": "pendiente"})
        previo = app.claves[llave] = {"datos": repr(datos), "pid": pid, "respuesta": None}
    pedido = app.repo.buscar(previo["pid"])
    referencia = usuario + ":" + clave
    try:
        pago = app.circuito.llamar(lambda: reintentar(
            lambda: app.pasarela.cobrar(referencia, pedido["total"]), 3, app.dormir))
    except (ErrorTemporal, CircuitoAbierto):
        return 503, {"error": "No pudimos cobrar: reintenta en un momento", "pedido": pedido["id"]}
    pedido["estado"] = "pagado" if pago["ok"] else "rechazado"
    app.repo.actualizar(pedido)
    if pago["ok"]:
        app.cola.publicar("pedido_pagado", {"id": pedido["id"], "cliente": usuario})
    previo["respuesta"] = (201 if pago["ok"] else 402), pedido
    return previo["respuesta"]`),
    checks: [
      [/app\.limitador\.permitir\s*\(/, 'Identificas y limitas antes de trabajar', 'autenticar(token) y después app.limitador.permitir(usuario).', 1],
      [/app\.claves\s*(\.get\s*\(|\[)|in\s+app\.claves\b/, 'Una clave repetida no crea otro pedido', 'previo = app.claves.get((usuario, clave)).', 2],
      [/=\s*validar_pedido\s*\(/, 'Validas lo que llega', 'validar_pedido con "cliente": usuario, y 400 si falla.', 1],
      [/app\.circuito\.llamar\s*\(/, 'El cobro va protegido por el circuito', 'app.circuito.llamar(lambda: ...).', 2],
      [/reintentar\s*\(\s*lambda\b/, 'El cobro se reintenta', 'reintentar(lambda: app.pasarela.cobrar(...), 3, app.dormir).', 2],
      [/app\.repo\.actualizar\s*\(/, 'El estado del pedido queda guardado', 'app.repo.actualizar(pedido).', 1],
      [/app\.cola\.publicar\s*\(/, 'El resto se entera por un evento', 'app.cola.publicar("pedido_pagado", {...}).', 1],
    ],
    hints: [
      'Escribe primero el camino feliz y comprueba que devuelve 201. Después añade, uno a uno, cada "y si...".',
      'La llave es la pareja (usuario, clave): así nadie puede leer la respuesta de otro adivinando su clave.',
      'En el 503 no guardes respuesta: la próxima vez, con la misma clave, se salta la creación y solo vuelve a cobrar.',
    ],
    learn: ['Orquestar un caso de uso completo', 'Qué hacer cuando falla cada paso', 'Contar tu arquitectura de principio a fin'],
    search: ['"application service orchestration"', '"designing robust payment flow"'],
    guia: mapa(15, `
 App ─▶ ¿token? ─▶ ¿límite? ─▶ ¿clave repetida? ─▶ validar ─▶ cobro
          401        429           respuesta          400        │
                                    guardada                     ▼
                                                      repo: "pendiente"
                                                                 ▼
                                      circuito ─▶ reintentar ─▶ banco   (503)
                                                                 ▼
                                        repo: "pagado" ─▶ cola ─▶ avisos  (201)`),
  },
];

module.exports = { track, challenges };
