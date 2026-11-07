// Parte 4: qué arquitecturas hay, qué estilo de API usar y cómo decidir. Pruebas en tests_arquitectura.js.
// La ruta es una historia: Pedalea, una empresa de alquiler de bicis que empieza en un garaje y va creciendo.
// Cada capítulo (reto) trae un problema nuevo, la decisión que se toma y cómo se trabaja en un equipo de verdad.
// Lecciones: 43-arq-*.md.
const track = {
  id: 'arq', part: 4, name: 'Arquitectura y APIs', lang: 'python', color: '#F59E0B',
  blurb: 'Monolito, capas, hexagonal, microservicios, eventos; REST, GraphQL, gRPC y colas. Cuál y cuándo.',
  levels: { 1: 'Por dentro del código', 2: 'Cómo hablan las APIs', 3: 'Sistemas y decisiones' },
};

const challenges = [
  // ───── Por dentro del código ─────
  {
    id: 'arq-1', track: 'arq', level: 1, lesson: 'l-arq-capas', title: 'Capítulo 1: el garaje (tres capas)',
    brief: `**Pedalea** son tres personas, un garaje y 10 bicis. Eres su primera programadora o programador. Todo el código está en una sola función y cada cambio rompe algo. Tu primera decisión: **separar en capas**.

~~~
PRESENTACIÓN  manejar_alquiler   entiende peticiones y códigos 201 / 400
      │
NEGOCIO       ServicioAlquiler   entiende las reglas
      │
DATOS         RepoAlquileres     guarda (ya está hecho)
~~~

1. **ServicioAlquiler(repo)** recibe el repositorio, no lo crea. Su método **alquilar(bici, cliente)** revisa en este orden y lanza **ValueError** con este mensaje:

| Si... | Mensaje |
| --- | --- |
| bici está vacía | "Falta la bici" |
| cliente está vacío | "Falta el cliente" |
| repo.libre(bici) es False | "Bici ocupada" |

Si todo está bien, devuelve lo que dé **repo.guardar(bici, cliente)**.

2. **manejar_alquiler(servicio, cuerpo)** lee cuerpo (un diccionario con "bici" y "cliente", que pueden faltar) y devuelve **(201, alquiler)** o **(400, {"error": mensaje})**.

**En el trabajo:** el repositorio se pasa desde fuera (inyección de dependencias) para poder probar las reglas con uno falso, sin base de datos.`,
    starter: `class RepoAlquileres:  # DATOS: ya está hecho
    def __init__(self):
        self.activos = {}  # {bici: cliente}

    def libre(self, bici):
        return bici not in self.activos

    def guardar(self, bici, cliente):
        self.activos[bici] = cliente
        return {"bici": bici, "cliente": cliente}


class ServicioAlquiler:  # NEGOCIO
    def __init__(self, repo):
        # Guarda el repositorio que te dan.
        pass

    def alquilar(self, bici, cliente):
        # Revisa las tres reglas (raise ValueError) y guarda.
        pass


def manejar_alquiler(servicio, cuerpo):  # PRESENTACIÓN
    # try / except ValueError. Devuelve (201, alquiler) o (400, {"error": ...}).
    pass
`,
    solution: `class RepoAlquileres:  # DATOS: ya está hecho
    def __init__(self):
        self.activos = {}  # {bici: cliente}

    def libre(self, bici):
        return bici not in self.activos

    def guardar(self, bici, cliente):
        self.activos[bici] = cliente
        return {"bici": bici, "cliente": cliente}


class ServicioAlquiler:  # NEGOCIO
    def __init__(self, repo):
        self.repo = repo

    def alquilar(self, bici, cliente):
        if not bici:
            raise ValueError("Falta la bici")
        if not cliente:
            raise ValueError("Falta el cliente")
        if not self.repo.libre(bici):
            raise ValueError("Bici ocupada")
        return self.repo.guardar(bici, cliente)


def manejar_alquiler(servicio, cuerpo):  # PRESENTACIÓN
    try:
        alquiler = servicio.alquilar(cuerpo.get("bici", ""), cuerpo.get("cliente", ""))
    except ValueError as error:
        return 400, {"error": str(error)}
    return 201, alquiler
`,
    checks: [
      [/class\s+ServicioAlquiler[\s\S]*def\s+manejar_alquiler/, 'Separas negocio y presentación', 'Mantén la clase ServicioAlquiler y la función manejar_alquiler.'],
      [/self\.repo\s*=\s*repo\b/, 'El servicio recibe y guarda el repositorio', 'En __init__ escribe self.repo = repo.', 2],
      [/raise\s+ValueError/, 'El negocio avisa con excepciones', 'Lanza ValueError("...") cuando una regla no se cumple.', 2],
      [/self\.repo\.guardar\s*\(/, 'Guardas a través del repositorio', 'Usa self.repo.guardar(bici, cliente).', 2],
      [/except\s+ValueError/, 'La presentación convierte el error en 400', 'Usa try / except ValueError en manejar_alquiler.', 2],
      [/return\s*\(?\s*201\b/, 'Respondes 201 al crear', 'Cuando sale bien, devuelve 201 y el alquiler.'],
    ],
    hints: [
      'El servicio no sabe nada de códigos 201 o 400: solo lanza ValueError.',
      'cuerpo.get("bici", "") da "" si falta el dato, sin romperse.',
      'str(error) te da el mensaje de la excepción.',
    ],
    learn: ['Arquitectura de tres capas', 'Inyección de dependencias', 'Errores de negocio frente a códigos HTTP'],
    search: ['"arquitectura de tres capas"', '"python dependency injection"'],
  },
  {
    id: 'arq-2', track: 'arq', level: 1, lesson: 'l-arq-capas', title: 'Capítulo 2: ¿dónde se guardan las bicis? (repositorio)',
    brief: `Pedalea ya tiene 80 bicis. Hoy se guardan en memoria; el mes que viene, en una base de datos que guarda **texto**. Decisión: esconder el almacén detrás de un **repositorio** para cambiarlo sin tocar las reglas.

Una bici es un diccionario como {"id": 7, "estado": "libre"}. Haz **dos repositorios con los mismos métodos**:

| Método | Hace |
| --- | --- |
| guardar(bici) | guarda o reemplaza la bici con ese id |
| buscar(id) | devuelve una **copia** de la bici, o None |
| listar() | devuelve copias de todas, ordenadas por id |

- **RepoMemoria** guarda diccionarios.
- **RepoTexto** guarda cada bici como texto JSON en **self.filas** ({id: texto}), con json.dumps al guardar y json.loads al leer.

Y la regla de negocio **mandar_al_taller(repo, id)**: busca la bici, pon su estado en "taller", guárdala y devuélvela. Si no existe, lanza **ValueError**. Tiene que funcionar con **cualquiera** de los dos.

**Ojo:** si cambiar lo que devuelve buscar cambia lo guardado, tienes un fallo escondido.

**En el trabajo:** se escribe una sola batería de pruebas y se ejecuta contra los dos repositorios. Así sabes que se pueden intercambiar.`,
    starter: `import json


class RepoMemoria:
    def __init__(self):
        self.bicis = {}  # {id: diccionario}

    # guardar(bici), buscar(id) y listar(): siempre con copias.


class RepoTexto:
    def __init__(self):
        self.filas = {}  # {id: texto JSON}

    # Los mismos tres métodos, convirtiendo con json.dumps y json.loads.


def mandar_al_taller(repo, id):
    # Usa solo repo.buscar y repo.guardar.
    pass
`,
    solution: `import json


class RepoMemoria:
    def __init__(self):
        self.bicis = {}  # {id: diccionario}

    def guardar(self, bici):
        self.bicis[bici["id"]] = dict(bici)

    def buscar(self, id):
        bici = self.bicis.get(id)
        return dict(bici) if bici else None

    def listar(self):
        return [self.buscar(i) for i in sorted(self.bicis)]


class RepoTexto:
    def __init__(self):
        self.filas = {}  # {id: texto JSON}

    def guardar(self, bici):
        self.filas[bici["id"]] = json.dumps(bici)

    def buscar(self, id):
        texto = self.filas.get(id)
        return json.loads(texto) if texto else None

    def listar(self):
        return [self.buscar(i) for i in sorted(self.filas)]


def mandar_al_taller(repo, id):
    bici = repo.buscar(id)
    if bici is None:
        raise ValueError("No existe la bici " + str(id))
    bici["estado"] = "taller"
    repo.guardar(bici)
    return bici
`,
    checks: [
      [/class\s+RepoMemoria[\s\S]*class\s+RepoTexto/, 'Dos repositorios', 'Mantén las clases RepoMemoria y RepoTexto.'],
      [/def\s+guardar[\s\S]*def\s+buscar[\s\S]*def\s+listar/, 'Métodos guardar, buscar y listar', 'Cada repositorio necesita guardar, buscar y listar.', 2],
      [/dict\s*\(|\.copy\s*\(|deepcopy/, 'Entregas copias', 'Usa dict(bici) para no entregar el original.', 2],
      [/json\.dumps[\s\S]*json\.loads/, 'Conviertes al escribir y al leer', 'json.dumps al guardar, json.loads al leer.', 2],
      [/repo\.buscar\s*\([\s\S]*repo\.guardar\s*\(/, 'La regla solo usa el repositorio', 'En mandar_al_taller usa repo.buscar y repo.guardar.', 2],
      [/raise\s+ValueError/, 'Avisas si la bici no existe', 'Lanza ValueError si buscar devuelve None.'],
    ],
    hints: [
      'dict(bici) crea un diccionario nuevo con los mismos datos.',
      'sorted(self.bicis) te da los ids en orden: busca cada uno y tendrás la lista.',
      'mandar_al_taller no debe tocar self.bicis ni self.filas.',
    ],
    learn: ['Patrón repositorio', 'Copias frente a referencias', 'Cambiar de almacén sin tocar las reglas'],
    search: ['"patrón repositorio"', '"python json dumps loads"'],
  },
  {
    id: 'arq-3', track: 'arq', level: 1, lesson: 'l-arq-capas', title: 'Capítulo 3: cobrar sin casarse con el banco (puertos y adaptadores)',
    brief: `Pedalea empieza a cobrar. El banco de hoy ofrece una librería con nombres en inglés, y la jefa avisa: "en un año quizá cambiemos". Decisión: **puertos y adaptadores**.

- **Puerto** (lo que tu negocio necesita): algo con **cobrar(cliente, importe)** que devuelva True o False.
- **Adaptador** (la traducción): **AdaptadorPasarela(pasarela)** cumple ese puerto usando la librería del banco.

El banco espera esto y responde {"status": "approved"} o {"status": "declined"}:

~~~
pasarela.make_charge({"customer": "ana", "amount_cents": 250, "currency": "EUR"})
~~~

**amount_cents** son céntimos en entero: usa **round(importe * 100)**.

Y el negocio, **cerrar_viaje(cobrador, cliente, minutos)**:

1. Si minutos es 0 o menos, lanza **ValueError** sin cobrar.
2. El importe es 1 € más 0.15 € por minuto, redondeado a 2 decimales.
3. Cobra con **cobrador.cobrar(cliente, importe)**.
4. Devuelve {"cliente": ..., "importe": ..., "estado": "pagado"} o "pendiente" si no se pudo cobrar.

**cerrar_viaje no puede mencionar make_charge**: no sabe qué banco hay detrás.

**En el trabajo:** en las pruebas nunca se cobra de verdad; se pasa un cobrador falso.`,
    starter: `class PasarelaBanco:  # la librería del banco: no la cambies
    def make_charge(self, payload):
        if payload["amount_cents"] > 50000:
            return {"status": "declined"}
        return {"status": "approved"}


class AdaptadorPasarela:
    def __init__(self, pasarela):
        self.pasarela = pasarela

    def cobrar(self, cliente, importe):
        # Traduce a make_charge y devuelve True o False.
        pass


def cerrar_viaje(cobrador, cliente, minutos):
    # El negocio: calcula, cobra por el puerto y devuelve el resumen.
    pass
`,
    solution: `class PasarelaBanco:  # la librería del banco: no la cambies
    def make_charge(self, payload):
        if payload["amount_cents"] > 50000:
            return {"status": "declined"}
        return {"status": "approved"}


class AdaptadorPasarela:
    def __init__(self, pasarela):
        self.pasarela = pasarela

    def cobrar(self, cliente, importe):
        respuesta = self.pasarela.make_charge(
            {"customer": cliente, "amount_cents": round(importe * 100), "currency": "EUR"})
        return respuesta["status"] == "approved"


def cerrar_viaje(cobrador, cliente, minutos):
    if minutos <= 0:
        raise ValueError("Los minutos no son válidos")
    importe = round(1 + 0.15 * minutos, 2)
    estado = "pagado" if cobrador.cobrar(cliente, importe) else "pendiente"
    return {"cliente": cliente, "importe": importe, "estado": estado}
`,
    checks: [
      [/class\s+AdaptadorPasarela[\s\S]*def\s+cerrar_viaje/, 'Adaptador y caso de uso separados', 'Mantén AdaptadorPasarela y cerrar_viaje.'],
      [/self\.pasarela\.make_charge\s*\(/, 'El adaptador habla con el banco', 'Dentro de cobrar llama a self.pasarela.make_charge(...).', 2],
      [/round\s*\(\s*importe\s*\*\s*100\s*\)/, 'Céntimos bien redondeados', 'Usa round(importe * 100), no int().', 2],
      [/approved/, 'Traduces la respuesta a True o False', 'Compara respuesta["status"] con "approved".'],
      [/cobrador\.cobrar\s*\(/, 'El negocio cobra por el puerto', 'En cerrar_viaje usa cobrador.cobrar(cliente, importe).', 2],
      [/raise\s+ValueError/, 'Rechazas minutos no válidos', 'Lanza ValueError si minutos <= 0, antes de cobrar.'],
    ],
    hints: [
      'int(19.99 * 100) da 1998: por eso se usa round.',
      'respuesta["status"] == "approved" ya es True o False.',
      'cerrar_viaje solo conoce el método cobrar.',
    ],
    learn: ['Puertos y adaptadores (hexagonal)', 'Aislar una librería externa', 'Dinero en céntimos'],
    search: ['"arquitectura hexagonal puertos y adaptadores"', '"python round float money cents"'],
  },

  // ───── Cómo hablan las APIs ─────
  {
    id: 'arq-4', track: 'arq', level: 2, lesson: 'l-arq-apis', title: 'Capítulo 4: la app móvil (rutas REST)',
    brief: `Pedalea lanza su app para el móvil y necesita una **API REST**: la dirección nombra una cosa y el verbo dice qué hacer. Antes de usar un framework, vas a construir su **router** para saber qué hace por dentro.

1. **encajar(patron, direccion)** compara trozo a trozo (partiendo por "/", sin contar las barras del principio y del final). Los trozos {así} capturan lo que haya, **como texto**. Devuelve el diccionario de capturas, o **None** si no encaja.

| patron | direccion | resultado |
| --- | --- | --- |
| /bicis | /bicis | {} |
| /bicis/{id} | /bicis/7 | {"id": "7"} |
| /bicis/{id} | /bicis | None |

2. **enrutar(rutas, metodo, direccion)** devuelve una tupla **(codigo, nombre, capturas)**:

| Caso | Devuelve |
| --- | --- |
| encajan dirección y verbo | (código de éxito, nombre, capturas) |
| la dirección existe, pero con otro verbo | (405, None, {}) |
| la dirección no existe | (404, None, {}) |

Códigos de éxito: **POST → 201**, **DELETE → 204**, el resto → **200**.

**En el trabajo:** antes de programar se acuerdan las rutas (con OpenAPI) y la app y el servidor avanzan a la vez.`,
    starter: `RUTAS = [
    ("GET", "/bicis", "listar_bicis"),
    ("POST", "/bicis", "crear_bici"),
    ("GET", "/bicis/{id}", "ver_bici"),
    ("DELETE", "/bicis/{id}", "borrar_bici"),
    ("GET", "/usuarios/{usuario}/viajes", "viajes_de_usuario"),
]


def encajar(patron, direccion):
    # Parte las dos por "/" y compara trozo a trozo. zip() ayuda.
    pass


def enrutar(rutas, metodo, direccion):
    # Recorre las rutas. Recuerda si alguna dirección encajó con otro verbo (405).
    pass
`,
    solution: `RUTAS = [
    ("GET", "/bicis", "listar_bicis"),
    ("POST", "/bicis", "crear_bici"),
    ("GET", "/bicis/{id}", "ver_bici"),
    ("DELETE", "/bicis/{id}", "borrar_bici"),
    ("GET", "/usuarios/{usuario}/viajes", "viajes_de_usuario"),
]


def encajar(patron, direccion):
    esperados = patron.strip("/").split("/")
    reales = direccion.strip("/").split("/")
    if len(esperados) != len(reales):
        return None
    capturas = {}
    for esperado, real in zip(esperados, reales):
        if esperado.startswith("{") and esperado.endswith("}"):
            capturas[esperado[1:-1]] = real
        elif esperado != real:
            return None
    return capturas


def enrutar(rutas, metodo, direccion):
    existe = False
    for verbo, patron, nombre in rutas:
        capturas = encajar(patron, direccion)
        if capturas is None:
            continue
        existe = True
        if verbo == metodo:
            return {"POST": 201, "DELETE": 204}.get(metodo, 200), nombre, capturas
    return (405 if existe else 404), None, {}
`,
    checks: [
      [/def\s+encajar[\s\S]*def\s+enrutar/, 'Funciones encajar y enrutar', 'Mantén las dos funciones.'],
      [/\.split\s*\(\s*["']\/["']\s*\)/, 'Partes la dirección en trozos', 'Usa split("/").', 2],
      [/encajar\s*\(\s*\w+\s*,[\s\S]*encajar\s*\(|=\s*encajar\s*\(/, 'enrutar usa encajar', 'En enrutar llama a encajar(patron, direccion).', 2],
      [/405/, 'Distingues el verbo equivocado', 'Devuelve 405 si la dirección existe con otro verbo.', 2],
      [/404/, 'Respondes 404', 'Devuelve 404 si no existe la dirección.'],
      [/201[\s\S]*204|204[\s\S]*201/, 'Código de éxito según el verbo', 'POST da 201 y DELETE da 204.'],
    ],
    hints: [
      'Si las dos listas de trozos no miden lo mismo, no encaja.',
      '"{id}"[1:-1] da "id": quita la primera y la última letra.',
      'Un {} vacío significa que sí encajó: compara con "is None", no con "if not".',
    ],
    learn: ['Rutas y verbos REST', 'Códigos 200, 201, 204, 404 y 405', 'Cómo funciona un router'],
    search: ['"rest api status codes"', '"openapi specification introduccion"'],
  },
  {
    id: 'arq-5', track: 'arq', level: 2, lesson: 'l-arq-apis', title: 'Capítulo 5: la web pide otra cosa (GraphQL)',
    brief: `Ahora hay app y panel web. La app quiere solo el nombre; el panel quiere el nombre y los viajes. En vez de una ruta por pantalla, el equipo prueba la idea de **GraphQL**: el cliente dice qué campos quiere.

El **esquema** ya está escrito. De cada tipo, cada campo trae **(resolver, subtipo)**: la función que lo consigue y, si es un objeto, su tipo (si no, None).

Completa **consultar(esquema, tipo, objeto, campos)**:

~~~
consultar(ESQUEMA, "Usuario", ana, {"nombre": True, "viajes": {"minutos": True}})
→ {"nombre": "Ana", "viajes": [{"minutos": 12}, {"minutos": 30}]}
~~~

- Llama **solo** a los resolvers de los campos pedidos.
- Si el campo tiene subtipo, aplica **consultar** a lo que devuelva: si es una lista, a cada elemento; si es None, deja None.
- Un campo que no está en el esquema lanza **ValueError** ("Campo desconocido: x").

**En el trabajo:** GraphQL compensa con varios clientes distintos. Para una sola pantalla, REST es más simple.`,
    starter: `VIAJES = {1: [{"minutos": 12, "bici": "B7"}, {"minutos": 30, "bici": "B2"}]}

ESQUEMA = {
    "Usuario": {
        "nombre": (lambda u: u["nombre"], None),
        "correo": (lambda u: u["correo"], None),
        "viajes": (lambda u: VIAJES.get(u["id"], []), "Viaje"),
    },
    "Viaje": {
        "minutos": (lambda v: v["minutos"], None),
        "bici": (lambda v: v["bici"], None),
    },
}


def consultar(esquema, tipo, objeto, campos):
    # Por cada campo pedido: búscalo en esquema[tipo], llama a su resolver
    # y, si tiene subtipo, vuelve a llamar a consultar.
    pass
`,
    solution: `VIAJES = {1: [{"minutos": 12, "bici": "B7"}, {"minutos": 30, "bici": "B2"}]}

ESQUEMA = {
    "Usuario": {
        "nombre": (lambda u: u["nombre"], None),
        "correo": (lambda u: u["correo"], None),
        "viajes": (lambda u: VIAJES.get(u["id"], []), "Viaje"),
    },
    "Viaje": {
        "minutos": (lambda v: v["minutos"], None),
        "bici": (lambda v: v["bici"], None),
    },
}


def consultar(esquema, tipo, objeto, campos):
    respuesta = {}
    for campo, pedido in campos.items():
        if campo not in esquema[tipo]:
            raise ValueError("Campo desconocido: " + campo)
        resolver, subtipo = esquema[tipo][campo]
        valor = resolver(objeto)
        if subtipo and isinstance(valor, list):
            valor = [consultar(esquema, subtipo, v, pedido) for v in valor]
        elif subtipo and valor is not None:
            valor = consultar(esquema, subtipo, valor, pedido)
        respuesta[campo] = valor
    return respuesta
`,
    checks: [
      [/def\s+consultar\s*\(/, 'Función consultar', 'Mantén def consultar(esquema, tipo, objeto, campos):'],
      [/for\s+[\w ,()]+\s+in\s+campos/, 'Recorres los campos pedidos', 'Recorre campos, no el esquema entero.', 2],
      [/def\s+consultar[\s\S]*consultar\s*\(/, 'Vuelves a llamar para lo anidado', 'Para un subtipo, llama otra vez a consultar.', 2],
      [/raise\s+ValueError/, 'Rechazas campos desconocidos', 'Lanza ValueError si el campo no está en el esquema.', 2],
      [/isinstance\s*\(|type\s*\(/, 'Distingues listas de objetos', 'Usa isinstance(valor, list).'],
      [/return\s+\w+/, 'Devuelves la respuesta', 'Construye un diccionario y devuélvelo.'],
    ],
    hints: [
      'resolver, subtipo = esquema[tipo][campo] saca las dos cosas de golpe.',
      'campos.items() da el nombre del campo y lo que se pide dentro de él.',
      'Una función que se llama a sí misma se llama recursiva: aquí baja un nivel cada vez.',
    ],
    learn: ['Esquema y resolvers de GraphQL', 'Pedir solo lo necesario', 'Recursión sobre datos anidados'],
    search: ['"graphql resolvers explained"', '"python recursion nested dictionary"'],
  },
  {
    id: 'arq-6', track: 'arq', level: 2, lesson: 'l-arq-solida', title: 'Capítulo 6: el cobro doble (idempotencia)',
    brief: `Lunes por la mañana: a una clienta le han cobrado **dos veces**. Su móvil perdió la señal y la app reintentó el pago. Decisión: exigir una **clave de idempotencia**.

La app inventa una clave por cada intento de pago y la repite al reintentar. Completa **ApiPagos.pagar(clave, datos)**, que devuelve **(codigo, cuerpo)**. **datos** es como {"cliente": "ana", "importe": 3.5}.

Revisa en este orden:

| Caso | Devuelve |
| --- | --- |
| no hay clave | (400, {"error": "falta la clave"}) |
| clave ya usada con los **mismos** datos | la misma respuesta de la primera vez, **sin cobrar** |
| clave ya usada con **otros** datos | (422, {"error": "clave ya usada con otros datos"}) |
| cliente vacío o importe que no es un número mayor que 0 | (400, {"error": "datos no válidos"}) |
| todo bien | llama a self.cobrar(cliente, importe) y devuelve (201, {"pago": n, "importe": importe}) |

**n** es el número de pago: 1, 2, 3... Un intento rechazado no se recuerda.

**En el trabajo:** después de un fallo así se añade una prueba que lo reproduce, para que no vuelva, y las claves se guardan en la base de datos.`,
    starter: `class ApiPagos:
    def __init__(self, cobrar):
        self.cobrar = cobrar  # función cobrar(cliente, importe)
        self.vistas = {}  # {clave: (datos, respuesta)}

    def pagar(self, clave, datos):
        # 1. ¿Hay clave?  2. ¿La conozco?  3. ¿Datos válidos?  4. Cobrar y recordar.
        pass
`,
    solution: `class ApiPagos:
    def __init__(self, cobrar):
        self.cobrar = cobrar  # función cobrar(cliente, importe)
        self.vistas = {}  # {clave: (datos, respuesta)}

    def pagar(self, clave, datos):
        if not clave:
            return 400, {"error": "falta la clave"}
        if clave in self.vistas:
            anteriores, respuesta = self.vistas[clave]
            if anteriores != datos:
                return 422, {"error": "clave ya usada con otros datos"}
            return respuesta
        cliente = datos.get("cliente")
        importe = datos.get("importe")
        if not cliente or not isinstance(importe, (int, float)) or importe <= 0:
            return 400, {"error": "datos no válidos"}
        self.cobrar(cliente, importe)
        respuesta = 201, {"pago": len(self.vistas) + 1, "importe": importe}
        self.vistas[clave] = (dict(datos), respuesta)
        return respuesta
`,
    checks: [
      [/def\s+pagar\s*\(\s*self\s*,\s*clave\s*,\s*datos\s*\)/, 'Método pagar', 'Mantén def pagar(self, clave, datos):'],
      [/in\s+self\.vistas|self\.vistas\.get\s*\(/, 'Miras si ya conoces la clave', 'Comprueba "clave in self.vistas" antes de cobrar.', 2],
      [/422/, 'Rechazas la clave reutilizada', 'Datos distintos con la misma clave: 422.', 2],
      [/400/, 'Validas la entrada', 'Sin clave o con datos malos: 400.'],
      [/self\.cobrar\s*\(/, 'Cobras con la función recibida', 'Llama a self.cobrar(cliente, importe).'],
      [/self\.vistas\s*\[\s*clave\s*\]\s*=/, 'Recuerdas la respuesta', 'Guarda self.vistas[clave] = (datos, respuesta).', 2],
    ],
    hints: [
      'Dos diccionarios con el mismo contenido son iguales con ==.',
      'Guarda una copia, dict(datos): quien llama podría cambiar el suyo.',
      'Cobra solo cuando ya sabes que la clave es nueva y los datos son válidos.',
    ],
    learn: ['Idempotencia', 'Cabecera Idempotency-Key', 'Códigos 201, 400 y 422'],
    search: ['"idempotency key api"', '"problem details rfc 9457"'],
  },

  // ───── Sistemas y decisiones ─────
  {
    id: 'arq-7', track: 'arq', level: 3, lesson: 'l-arq-monolito', title: 'Capítulo 7: dos equipos, una puerta (API Gateway)',
    brief: `Pedalea tiene 15 personas. El equipo de **pagos** quiere desplegar sin esperar a nadie y saca su parte del monolito. Ahora hay varios servicios y la app no debe saber dónde está cada uno. Decisión: poner delante un **gateway**.

**Gateway(servicios, tokens, limite)**:

- **servicios**: {"/bicis": funcion, "/pagos": funcion}. Cada una se llama como funcion(resto, usuario).
- **tokens**: {"t-ana": "ana"}.
- **limite**: peticiones permitidas por usuario.

**manejar(token, ruta)** devuelve **(codigo, cuerpo)** y revisa en este orden:

| Paso | Caso | Devuelve |
| --- | --- | --- |
| 1 | token desconocido | (401, {"error": "no autorizado"}) |
| 2 | el usuario ya hizo **limite** peticiones | (429, {"error": "demasiadas peticiones"}) |
| 3 | un prefijo encaja | (200, lo que devuelva el servicio) |
| 4 | el servicio lanza un error | (502, {"error": "el servicio no responde"}) |
| 5 | ningún prefijo encaja | (404, {"error": "no existe"}) |

"/bicis" encaja con "/bicis" y "/bicis/7", **no** con "/bicisrotas". El **resto** de "/bicis/7" es "/7"; el de "/bicis" es "/". Las peticiones con token desconocido no cuentan para el límite.

**En el trabajo:** se saca un servicio cada vez: el gateway manda una sola ruta al nuevo y, si falla, la devuelves al monolito.`,
    starter: `class Gateway:
    def __init__(self, servicios, tokens, limite):
        self.servicios = servicios
        self.tokens = tokens
        self.limite = limite
        self.usadas = {}  # {usuario: peticiones hechas}

    def manejar(self, token, ruta):
        # Quién eres → te pasaste → a quién va → contestó.
        pass
`,
    solution: `class Gateway:
    def __init__(self, servicios, tokens, limite):
        self.servicios = servicios
        self.tokens = tokens
        self.limite = limite
        self.usadas = {}  # {usuario: peticiones hechas}

    def manejar(self, token, ruta):
        usuario = self.tokens.get(token)
        if usuario is None:
            return 401, {"error": "no autorizado"}
        usadas = self.usadas.get(usuario, 0)
        if usadas >= self.limite:
            return 429, {"error": "demasiadas peticiones"}
        self.usadas[usuario] = usadas + 1
        for prefijo, servicio in self.servicios.items():
            if ruta == prefijo or ruta.startswith(prefijo + "/"):
                try:
                    return 200, servicio(ruta[len(prefijo):] or "/", usuario)
                except Exception:
                    return 502, {"error": "el servicio no responde"}
        return 404, {"error": "no existe"}
`,
    checks: [
      [/def\s+manejar\s*\(\s*self\s*,\s*token\s*,\s*ruta\s*\)/, 'Método manejar', 'Mantén def manejar(self, token, ruta):'],
      [/401/, 'Autenticas en la entrada', 'Token desconocido: 401.', 2],
      [/429/, 'Limitas las peticiones', 'Pasado el límite: 429.', 2],
      [/startswith\s*\(/, 'Enrutas por prefijo', 'Usa ruta == prefijo o ruta.startswith(prefijo + "/").', 2],
      [/except[\s\S]*502/, 'Un servicio roto da 502 sin detalles', 'Usa try / except y devuelve 502.', 2],
      [/404/, 'Respondes 404', 'Si ningún prefijo encaja: 404.'],
    ],
    hints: [
      'self.tokens.get(token) da None si el token no existe.',
      'ruta[len(prefijo):] or "/" te da el resto, y "/" si no queda nada.',
      'El mensaje del error interno no debe salir en la respuesta.',
    ],
    learn: ['API Gateway', 'Autenticación y límite de peticiones', 'Errores 502 sin filtrar detalles'],
    search: ['"api gateway pattern"', '"strangler fig pattern"'],
  },
  {
    id: 'arq-8', track: 'arq', level: 3, lesson: 'l-arq-eventos', title: 'Capítulo 8: terminar el viaje tarda 4 segundos (eventos y colas)',
    brief: `Al terminar un viaje, Pedalea cobra, envía el recibo y avisa al taller. El usuario mira la pantalla 4 segundos, y si el correo falla, falla todo. Decisión: **publicar un evento** y hacer lo lento después.

Un evento es {"id": "e1", "tipo": "viaje_terminado", ...}. Completa **Bus(max_intentos=3)**:

- **suscribir(tipo, funcion)**: esa función quiere los eventos de ese tipo.
- **publicar(evento)**: solo lo apunta en la cola. No llama a nadie.
- **procesar()**: atiende la cola en orden, hasta vaciarla, y devuelve cuántos eventos atendió.

Al procesar:

- Cada evento llega a **todas** las funciones de su tipo, en el orden en que se suscribieron.
- Si una función lanza un error, se reintenta hasta **max_intentos** veces en total. Si sigue fallando, añade **(id, str(error))** a **self.muertos** y sigue con lo demás.
- Un id **ya atendido** se ignora (los mensajes llegan repetidos) y no cuenta.
- Si una función publica otro evento, también se atiende en esa misma llamada.

**En el trabajo:** se ponen alarmas en la cola de muertos y alguien de guardia la revisa. En producción se espera cada vez más entre reintentos (aquí no hace falta).`,
    starter: `from collections import deque


class Bus:
    def __init__(self, max_intentos=3):
        self.max_intentos = max_intentos
        self.suscritos = {}  # {tipo: [funciones]}
        self.cola = deque()
        self.vistos = set()
        self.muertos = []  # [(id, mensaje de error)]

    def suscribir(self, tipo, funcion):
        pass

    def publicar(self, evento):
        pass

    def procesar(self):
        # Mientras quede cola: saca el primero, salta repetidos y reparte con reintentos.
        pass
`,
    solution: `from collections import deque


class Bus:
    def __init__(self, max_intentos=3):
        self.max_intentos = max_intentos
        self.suscritos = {}  # {tipo: [funciones]}
        self.cola = deque()
        self.vistos = set()
        self.muertos = []  # [(id, mensaje de error)]

    def suscribir(self, tipo, funcion):
        self.suscritos.setdefault(tipo, []).append(funcion)

    def publicar(self, evento):
        self.cola.append(evento)

    def procesar(self):
        atendidos = 0
        while self.cola:
            evento = self.cola.popleft()
            if evento["id"] in self.vistos:
                continue
            self.vistos.add(evento["id"])
            atendidos += 1
            for funcion in self.suscritos.get(evento["tipo"], []):
                self._entregar(funcion, evento)
        return atendidos

    def _entregar(self, funcion, evento):
        for intento in range(self.max_intentos):
            try:
                funcion(evento)
                return
            except Exception as error:
                if intento == self.max_intentos - 1:
                    self.muertos.append((evento["id"], str(error)))
`,
    checks: [
      [/def\s+suscribir[\s\S]*def\s+publicar[\s\S]*def\s+procesar/, 'Suscribir, publicar y procesar', 'Mantén los tres métodos.'],
      [/self\.cola\.append\s*\(/, 'Publicar solo encola', 'En publicar usa self.cola.append(evento).'],
      [/popleft\s*\(|pop\s*\(\s*0\s*\)/, 'Atiendes en orden de llegada', 'Saca con self.cola.popleft().', 2],
      [/self\.vistos\.add\s*\(/, 'Recuerdas los id ya atendidos', 'Usa self.vistos para saltar repetidos.', 2],
      [/for[\s\S]*try\s*:[\s\S]*except/, 'Reintentas cuando falla', 'Un for con try / except hasta max_intentos.', 2],
      [/self\.muertos\.append\s*\(/, 'Apartas los mensajes muertos', 'Al último fallo, apunta en self.muertos.', 2],
    ],
    hints: [
      'self.suscritos.setdefault(tipo, []).append(funcion) crea la lista si no existe.',
      'while self.cola: también recoge lo que se publique mientras procesas.',
      'Cada función tiene sus propios reintentos: que una falle no frena a las otras.',
    ],
    learn: ['Publicar y suscribir', 'Reintentos y cola de mensajes muertos', 'Consumidores idempotentes'],
    search: ['"dead letter queue"', '"python collections deque popleft"'],
  },
  {
    id: 'arq-9', track: 'arq', level: 3, lesson: 'l-arq-escalar', title: 'Capítulo 9: salimos en la tele (caché)',
    brief: `Pedalea sale en las noticias y miles de personas miran el mapa a la vez. La base de datos no puede más. Ya habéis medido y las consultas tienen índice. Decisión: **caché** (patrón cache-aside).

**Cache(leer_bd, guardar_bd, ttl, reloj)**:

- **obtener(clave)**: si está en la caché y no ha caducado, la devuelve (suma 1 a **aciertos**). Si no, la pide con leer_bd(clave), la guarda y la devuelve (suma 1 a **fallos**).
- **cambiar(clave, valor)**: la guarda con guardar_bd(clave, valor) y **borra** esa clave de la caché.

Un dato vale **ttl** segundos: pasados ttl segundos (o más), ya no vale. La hora se pide a **reloj()**, que devuelve segundos.

~~~
reloj 0   obtener("plaza")  → va a la base   (fallo)
reloj 5   obtener("plaza")  → de la caché    (acierto)
reloj 30  obtener("plaza")  → caducó: base   (fallo)      con ttl = 30
~~~

**En el trabajo:** se mide antes y después (cuántos aciertos hay). Una caché que casi nunca acierta solo estorba.`,
    starter: `import time


class Cache:
    def __init__(self, leer_bd, guardar_bd, ttl, reloj=time.monotonic):
        self.leer_bd = leer_bd
        self.guardar_bd = guardar_bd
        self.ttl = ttl
        self.reloj = reloj  # en las pruebas, un reloj de mentira
        self.datos = {}  # {clave: (valor, cuándo caduca)}
        self.aciertos = 0
        self.fallos = 0

    def obtener(self, clave):
        pass

    def cambiar(self, clave, valor):
        pass
`,
    solution: `import time


class Cache:
    def __init__(self, leer_bd, guardar_bd, ttl, reloj=time.monotonic):
        self.leer_bd = leer_bd
        self.guardar_bd = guardar_bd
        self.ttl = ttl
        self.reloj = reloj  # en las pruebas, un reloj de mentira
        self.datos = {}  # {clave: (valor, cuándo caduca)}
        self.aciertos = 0
        self.fallos = 0

    def obtener(self, clave):
        if clave in self.datos:
            valor, caduca = self.datos[clave]
            if self.reloj() < caduca:
                self.aciertos += 1
                return valor
        self.fallos += 1
        valor = self.leer_bd(clave)
        self.datos[clave] = (valor, self.reloj() + self.ttl)
        return valor

    def cambiar(self, clave, valor):
        self.guardar_bd(clave, valor)
        self.datos.pop(clave, None)
`,
    checks: [
      [/def\s+obtener[\s\S]*def\s+cambiar/, 'Métodos obtener y cambiar', 'Mantén los dos métodos.'],
      [/self\.reloj\s*\(\s*\)/, 'Usas el reloj recibido', 'Pide la hora con self.reloj().', 2],
      [/self\.leer_bd\s*\(/, 'En un fallo vas a la base', 'Llama a self.leer_bd(clave).', 2],
      [/self\.aciertos\s*\+=[\s\S]*self\.fallos\s*\+=|self\.fallos\s*\+=[\s\S]*self\.aciertos\s*\+=/, 'Cuentas aciertos y fallos', 'Suma 1 a self.aciertos o a self.fallos.'],
      [/self\.guardar_bd\s*\(/, 'Guardas el cambio en la base', 'En cambiar llama a self.guardar_bd(clave, valor).'],
      [/self\.datos\.pop\s*\(|del\s+self\.datos\s*\[/, 'Invalidas la clave', 'Borra la clave de self.datos al cambiarla.', 2],
    ],
    hints: [
      'Guarda junto al valor la hora a la que caduca: reloj() + ttl.',
      'self.datos.pop(clave, None) borra sin romperse si no estaba.',
      'No uses time.sleep ni time.time(): solo self.reloj().',
    ],
    learn: ['Patrón cache-aside', 'TTL e invalidación', 'Inyectar el reloj para poder probar'],
    search: ['"cache aside pattern"', '"cache invalidation ttl"'],
  },
  {
    id: 'arq-10', track: 'arq', level: 3, lesson: 'l-arq-escalar', title: 'Capítulo 10: el servicio de mapas se cae (circuit breaker)',
    brief: `El proveedor de mapas está caído. Cada petición de Pedalea se queda esperándolo y **toda** la app va lenta. Decisión: un **disyuntor** (*circuit breaker*), como el de tu casa.

**Disyuntor(max_fallos, espera, reloj)** tiene tres estados, y **estado()** devuelve cuál:

| Estado | Cuándo |
| --- | --- |
| "cerrado" | funciona normal |
| "abierto" | falló max_fallos veces **seguidas** y no ha pasado la espera |
| "semiabierto" | ya pasaron **espera** segundos o más desde que se abrió |

**llamar(funcion, respaldo)**:

- **abierto**: no llama a funcion; devuelve respaldo().
- si no, llama a funcion(). Si va bien, devuelve su resultado, pone los fallos a 0 y queda cerrado.
- si lanza un error, cuenta un fallo y devuelve respaldo(). Con max_fallos seguidos se abre.
- en **semiabierto**, un solo fallo lo vuelve a abrir y la espera empieza de nuevo.

**En el trabajo:** además de esto, toda llamada por red lleva su timeout, y se avisa al equipo cuando el disyuntor se abre.`,
    starter: `import time


class Disyuntor:
    def __init__(self, max_fallos, espera, reloj=time.monotonic):
        self.max_fallos = max_fallos
        self.espera = espera
        self.reloj = reloj
        self.fallos = 0  # fallos seguidos
        self.abierto_desde = None  # hora a la que se abrió

    def estado(self):
        pass

    def llamar(self, funcion, respaldo):
        pass
`,
    solution: `import time


class Disyuntor:
    def __init__(self, max_fallos, espera, reloj=time.monotonic):
        self.max_fallos = max_fallos
        self.espera = espera
        self.reloj = reloj
        self.fallos = 0  # fallos seguidos
        self.abierto_desde = None  # hora a la que se abrió

    def estado(self):
        if self.abierto_desde is None:
            return "cerrado"
        if self.reloj() - self.abierto_desde >= self.espera:
            return "semiabierto"
        return "abierto"

    def llamar(self, funcion, respaldo):
        if self.estado() == "abierto":
            return respaldo()
        try:
            resultado = funcion()
        except Exception:
            self.fallos += 1
            if self.fallos >= self.max_fallos:
                self.abierto_desde = self.reloj()
            return respaldo()
        self.fallos = 0
        self.abierto_desde = None
        return resultado
`,
    checks: [
      [/def\s+estado[\s\S]*def\s+llamar/, 'Métodos estado y llamar', 'Mantén los dos métodos.'],
      [/["']semiabierto["']/, 'Hay estado semiabierto', 'Pasada la espera, estado() da "semiabierto".', 2],
      [/self\.reloj\s*\(\s*\)/, 'Usas el reloj recibido', 'Pide la hora con self.reloj().', 2],
      [/try\s*:[\s\S]*except/, 'Atrapas el fallo del servicio', 'Llama a funcion() dentro de try / except.', 2],
      [/return\s+respaldo\s*\(\s*\)/, 'Respondes con el plan B', 'Devuelve respaldo() cuando no puedas llamar o falle.', 2],
      [/self\.fallos\s*=\s*0/, 'Un acierto borra los fallos', 'Al salir bien, pon self.fallos = 0.'],
    ],
    hints: [
      'No hace falta guardar el estado como texto: se calcula con abierto_desde y reloj().',
      'En semiabierto los fallos ya están en el máximo: uno más vuelve a abrir.',
      'Al salir bien, abierto_desde vuelve a None.',
    ],
    learn: ['Circuit breaker', 'Respaldo (plan B)', 'Que un servicio caído no arrastre al resto'],
    search: ['"circuit breaker pattern"', '"timeouts retries circuit breaker"'],
  },
  {
    id: 'arq-11', track: 'arq', level: 3, lesson: 'l-arq-elegir', title: 'Capítulo 11: "¡pongamos microservicios en todo!" (cómo elegir)',
    brief: `Un inversor quiere microservicios "porque las grandes los usan". La jefa te pide algo mejor: **reglas claras** para decidir según las necesidades.

1. **elegir_arquitectura(equipos, dominio_con_partes, trabajo_a_ratos)**, mirando en este orden:

| Si... | Devuelve |
| --- | --- |
| 4 equipos o más | "microservicios" |
| 2 equipos o más, o dominio_con_partes | "monolito modular" |
| trabajo_a_ratos (corto y de vez en cuando) | "serverless" |
| si no | "monolito por capas" |

2. **elegir_api(necesidades)**: recibe un conjunto de palabras. Manda la **primera** fila que se cumpla:

| Necesidad | Devuelve |
| --- | --- |
| "ida_y_vuelta" | "WebSocket" |
| "solo_avisa_servidor" | "SSE" |
| "otra_empresa" | "webhook" |
| "trabajo_lento" | "cola" |
| "entre_servicios" | "gRPC" |
| "datos_a_medida" | "GraphQL" |
| ninguna | "REST" |

**En el trabajo:** primero las necesidades, después la tecnología. Ante la duda, lo más simple que cumpla y se pueda cambiar.`,
    starter: `def elegir_arquitectura(equipos, dominio_con_partes, trabajo_a_ratos):
    # Un if por fila, en el orden de la tabla.
    pass


def elegir_api(necesidades):
    # Una lista de reglas (necesidad, respuesta) en orden de prioridad.
    pass
`,
    solution: `def elegir_arquitectura(equipos, dominio_con_partes, trabajo_a_ratos):
    if equipos >= 4:
        return "microservicios"
    if equipos >= 2 or dominio_con_partes:
        return "monolito modular"
    if trabajo_a_ratos:
        return "serverless"
    return "monolito por capas"


REGLAS = [
    ("ida_y_vuelta", "WebSocket"),
    ("solo_avisa_servidor", "SSE"),
    ("otra_empresa", "webhook"),
    ("trabajo_lento", "cola"),
    ("entre_servicios", "gRPC"),
    ("datos_a_medida", "GraphQL"),
]


def elegir_api(necesidades):
    for necesidad, respuesta in REGLAS:
        if necesidad in necesidades:
            return respuesta
    return "REST"
`,
    checks: [
      [/def\s+elegir_arquitectura[\s\S]*def\s+elegir_api/, 'Las dos funciones de decisión', 'Mantén elegir_arquitectura y elegir_api.'],
      [/equipos\s*(>=\s*4|>\s*3|<\s*4|<=\s*3)/, 'Microservicios solo con muchos equipos', 'Compara equipos >= 4.', 2],
      [/dominio_con_partes\s*:|or\s+dominio_con_partes|dominio_con_partes\s+or/, 'Monolito modular cuando toca', 'equipos >= 2 or dominio_con_partes.', 2],
      [/["']serverless["']/, 'Serverless para trabajo a ratos', 'Falta la respuesta "serverless".'],
      [/in\s+necesidades/, 'Miras las necesidades', 'Pregunta con "palabra" in necesidades.', 2],
      [/return\s+["']REST["']/, 'REST por defecto', 'Si ninguna regla se cumple, devuelve "REST".', 2],
    ],
    hints: [
      'El return sale de la función: por eso el orden de los if marca la prioridad.',
      'Una lista de parejas y un for es más fácil de cambiar que muchos if.',
      '"otra_empresa" in necesidades vale con conjuntos y con listas.',
    ],
    learn: ['Elegir arquitectura según el equipo', 'Elegir estilo de API según la necesidad', 'Reglas en orden de prioridad'],
    search: ['"monolith first"', '"rest vs graphql vs grpc"'],
  },
  {
    id: 'arq-12', track: 'arq', level: 3, lesson: 'l-arq-elegir', title: 'Capítulo 12: que no se olvide por qué (ADR)',
    brief: `Pedalea ya tiene 40 personas. Alguien nuevo pregunta: "¿por qué usamos una cola?" y nadie se acuerda. Último paso de la historia: dejar las decisiones **escritas** en un **ADR**, un archivo corto que vive junto al código.

1. **nombre_adr(numero, titulo)** → nombre del archivo: número con 4 cifras, guion y el título en minúsculas con las palabras unidas por guiones.
   nombre_adr(7, "Usar una cola") → "0007-usar-una-cola.md"

2. **escribir_adr(numero, titulo, contexto, decision, alternativas, a_favor, en_contra, estado="Propuesto")** devuelve este texto (a_favor y en_contra son listas):

~~~
# ADR 7: Usar una cola

## Estado
Propuesto

## Contexto
(contexto)

## Decisión
(decision)

## Alternativas
- (una línea por alternativa)

## Consecuencias
- A favor: (una línea por cada una)
- En contra: (una línea por cada una)
~~~

Lanza **ValueError** si: estado no es "Propuesto", "Aceptado" o "Rechazado"; contexto o decisión están vacíos (o solo espacios); hay menos de **2 alternativas**; o falta algo a favor o en contra.

**En el trabajo:** el ADR se revisa en un pull request y no se borra: si cambia la decisión, se escribe otro.`,
    starter: `ESTADOS = ("Propuesto", "Aceptado", "Rechazado")


def nombre_adr(numero, titulo):
    # f"{numero:04d}" rellena con ceros hasta 4 cifras.
    pass


def escribir_adr(numero, titulo, contexto, decision, alternativas, a_favor, en_contra, estado="Propuesto"):
    # 1. Valida (raise ValueError).  2. Monta la lista de líneas.  3. Únelas con "\\n".
    pass
`,
    solution: `ESTADOS = ("Propuesto", "Aceptado", "Rechazado")


def nombre_adr(numero, titulo):
    return f"{numero:04d}-" + "-".join(titulo.lower().split()) + ".md"


def escribir_adr(numero, titulo, contexto, decision, alternativas, a_favor, en_contra, estado="Propuesto"):
    if estado not in ESTADOS:
        raise ValueError("Estado no válido")
    if not contexto.strip() or not decision.strip():
        raise ValueError("Faltan el contexto o la decisión")
    if len(alternativas) < 2:
        raise ValueError("Compara al menos dos alternativas")
    if not a_favor or not en_contra:
        raise ValueError("Faltan consecuencias a favor y en contra")
    lineas = [f"# ADR {numero}: {titulo}", "",
              "## Estado", estado, "",
              "## Contexto", contexto, "",
              "## Decisión", decision, "",
              "## Alternativas"]
    lineas += [f"- {a}" for a in alternativas]
    lineas += ["", "## Consecuencias"]
    lineas += [f"- A favor: {c}" for c in a_favor]
    lineas += [f"- En contra: {c}" for c in en_contra]
    return "\\n".join(lineas)
`,
    checks: [
      [/def\s+nombre_adr[\s\S]*def\s+escribir_adr/, 'Las dos funciones', 'Mantén nombre_adr y escribir_adr.'],
      [/04d|zfill\s*\(\s*4\s*\)/, 'Número con cuatro cifras', 'Usa f"{numero:04d}" o str(numero).zfill(4).', 2],
      [/\.lower\s*\(\s*\)/, 'Nombre de archivo en minúsculas', 'Pasa el título a minúsculas con lower().'],
      [/raise\s+ValueError/, 'Rechazas un ADR incompleto', 'Lanza ValueError cuando falte algo.', 2],
      [/len\s*\(\s*alternativas\s*\)/, 'Exiges alternativas', 'Comprueba len(alternativas) >= 2.', 2],
      [/## Alternativas[\s\S]*## Consecuencias/, 'Escribes las secciones', 'Faltan los títulos de las secciones del ADR.', 2],
    ],
    hints: [
      '"-".join(titulo.lower().split()) une las palabras con guiones.',
      'Es más fácil ir metiendo líneas en una lista y unirlas al final con "\\n".join(lineas).',
      'Una línea en blanco es "" dentro de la lista.',
    ],
    learn: ['Architecture Decision Records', 'Contexto, decisión, alternativas y consecuencias', 'Dejar las decisiones junto al código'],
    search: ['"architecture decision record"', '"python str join list lines"'],
  },
];

module.exports = { track, challenges };
