// El recorrido "Mira → Entiende → Practica guiado" de la ruta Arquitectura y APIs (arq-1 a arq-12).
// Los retos cuentan la historia de Pedalea (alquiler de bicis); aquí cada idea se enseña con otro negocio
// parecido (biblioteca, cine, pizzería...), nunca con la solución.

module.exports = {
  'arq-1': {
    corto: 'Tres capas',
    min: 8,
    ejemplos: [
      'manejar_alquiler(ServicioAlquiler(RepoAlquileres()), {"bici": "B1", "cliente": "ana"})',
      'manejar_alquiler(ServicioAlquiler(RepoAlquileres()), {"cliente": "ana"})',
    ],
    video: [
      {
        titulo: 'La idea: cada cual a lo suyo',
        codigo: `PRESENTACIÓN   el camarero: toma nota y contesta
NEGOCIO        la cocina: sabe las reglas
DATOS          la despensa: guarda las cosas`,
        subtitulos: [
          'En un restaurante, el camarero no cocina y la cocina no atiende mesas.',
          'En un programa igual: una parte habla con quien pide, otra decide y otra guarda.',
          'Así puedes cambiar una sin romper las demás.',
        ],
      },
      {
        titulo: 'El negocio recibe su almacén',
        codigo: `class ServicioPrestamo:
    def __init__(self, almacen):
        self.almacen = almacen

    def prestar(self, libro):
        if not self.almacen.disponible(libro):
            raise ValueError("Libro prestado")
        return self.almacen.anotar(libro)`,
        subtitulos: [
          'El servicio no crea el almacén: se lo dan al construirlo y lo guarda en self.',
          'Eso se llama inyección de dependencias: en una prueba le das uno falso.',
          'Cuando una regla no se cumple, lanza ValueError con un mensaje claro.',
          'Aquí no hay códigos 200 ni 400: eso no es cosa del negocio.',
        ],
      },
      {
        titulo: 'La presentación traduce',
        codigo: `def manejar_prestamo(servicio, pedido):
    try:
        ficha = servicio.prestar(pedido.get("libro", ""))
    except ValueError as error:
        return 400, {"error": str(error)}
    return 201, ficha`,
        subtitulos: [
          'pedido.get("libro", "") da "" si no mandaron el libro, sin romperse.',
          'try intenta. Si el negocio lanza ValueError, except lo atrapa.',
          'El error se convierte en 400, y el éxito en 201 (creado).',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def prestar(self, libro):
    if not self.almacen.disponible(libro):
        return 400, "prestado"          # mal: el negocio habla HTTP

def prestar(self, libro):
    if not self.almacen.disponible(libro):
        raise ValueError("Libro prestado")   # bien`,
        subtitulos: [
          'El error más común: meter códigos de la web en las reglas.',
          'Mañana usarás la misma regla desde una consola, donde 400 no significa nada.',
          'Otro clásico: crear el almacén dentro del servicio, y ya no puedes probarlo.',
        ],
      },
    ],
    traza: {
      codigo: `def inscribir(plazas, nombre):
    if plazas == 0:
        raise ValueError("Curso lleno")
    return nombre + " inscrito"

try:
    respuesta = inscribir(0, "Ana")
except ValueError as error:
    respuesta = str(error)
print(respuesta)`,
      notas: {
        6: 'try: vamos a intentar algo que puede fallar.',
        7: 'Llama a inscribir con 0 plazas.',
        2: 'plazas vale 0, así que la regla no se cumple.',
        3: 'Lanza el error. La función se corta aquí y no llega al return.',
        8: 'except atrapa el ValueError y lo deja en la variable error.',
        9: 'str(error) saca el mensaje del error.',
        10: 'Enseña el mensaje.',
        fin: 'Fin. La regla avisó con una excepción y quien llamaba decidió qué hacer.',
      },
    },
    quiz: {
      pregunta: '¿Qué queda en respuesta si llamas con inscribir(3, "Ana") dentro del try?',
      expr: 'inscribir(3, "Ana")',
      opciones: ['"Curso lleno"', '"Ana inscrito"', 'None'],
      correcta: 1,
      porque: [
        'Ese mensaje solo sale cuando plazas es 0.',
        'Eso es. Hay plazas, no se lanza nada y return entrega el texto.',
        'La función sí devuelve algo: el return de la última línea.',
      ],
    },
    guiado: {
      enunciado: 'Completa las dos capas de un cine: la regla lanza el error y la presentación lo convierte en un 400.',
      codigo: `class Taquilla:
    def __init__(self, sala):
        self.sala = ___

    def vender(self, asiento):
        if asiento in self.sala:
            ___ ValueError("Asiento ocupado")
        self.sala.append(asiento)
        return asiento

def manejar(taquilla, asiento):
    try:
        hecho = taquilla.vender(asiento)
    except ___ as error:
        return 400, str(error)
    return ___, hecho`,
      huecos: [
        { ok: ['sala'], pista: 'El dato que te dan al construir.' },
        { ok: ['raise'], pista: 'La palabra que lanza un error.' },
        { ok: ['ValueError'], pista: 'El mismo tipo de error que lanzó la regla.' },
        { ok: ['201'], pista: 'El código que significa "creado".' },
      ],
      comprueba: 'manejar(Taquilla([]), "A1") == (201, "A1") and manejar(Taquilla(["A1"]), "A1") == (400, "Asiento ocupado")',
    },
  },

  'arq-2': {
    corto: 'Repositorio',
    min: 8,
    ejemplos: [
      '[r := RepoTexto(), r.guardar({"id": 1, "estado": "libre"}), mandar_al_taller(r, 1)][-1]',
      'RepoMemoria().buscar(99)',
    ],
    video: [
      {
        titulo: 'La idea: un mostrador',
        codigo: `quien pide ──▶ MOSTRADOR (guardar / buscar / listar) ──▶ estantería
                                                    ──▶ archivador
                                                    ──▶ base de datos`,
        subtitulos: [
          'En una biblioteca pides un libro en el mostrador, no entras al almacén.',
          'Un repositorio es ese mostrador: la única puerta a los datos.',
          'Si cambian de almacén, tú sigues pidiendo igual.',
        ],
      },
      {
        titulo: 'Entregar copias',
        codigo: `class AgendaMemoria:
    def __init__(self):
        self.contactos = {}

    def guardar(self, contacto):
        self.contactos[contacto["nombre"]] = dict(contacto)

    def buscar(self, nombre):
        c = self.contactos.get(nombre)
        return dict(c) if c else None`,
        subtitulos: [
          'dict(contacto) crea un diccionario nuevo con los mismos datos.',
          'Así, quien recibe la copia no puede cambiar lo guardado por accidente.',
          '.get da None si no está, sin romperse.',
        ],
      },
      {
        titulo: 'Guardar como texto',
        codigo: `import json

texto = json.dumps({"nombre": "Eva", "edad": 30})
texto                  # '{"nombre": "Eva", "edad": 30}'
json.loads(texto)      # {'nombre': 'Eva', 'edad': 30}

sorted({3: "c", 1: "a"})   # [1, 3]`,
        subtitulos: [
          'Muchos almacenes solo guardan texto.',
          'json.dumps convierte un diccionario en texto. json.loads hace lo contrario.',
          'sorted de un diccionario te da sus claves en orden: útil para listar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def buscar(self, nombre):
    return self.contactos[nombre]         # mal: entrega el original

c = agenda.buscar("Eva")
c["edad"] = 99                            # ¡cambió la agenda sin guardar!

def buscar(self, nombre):
    return dict(self.contactos[nombre])   # bien: una copia`,
        subtitulos: [
          'El error más común: entregar el mismo objeto que está guardado.',
          'Cualquiera lo modifica y los datos cambian sin llamar a guardar.',
          'Copia al guardar y copia al entregar.',
        ],
      },
    ],
    traza: {
      codigo: `import json

guardado = {"titulo": "Dune"}
original = guardado
copia = dict(guardado)
copia["titulo"] = "Momo"
original["titulo"] = "Matilda"
texto = json.dumps(guardado)
print(texto)`,
      notas: {
        1: 'Trae la herramienta para convertir a texto JSON.',
        3: 'guardado es lo que hay en nuestro almacén.',
        4: 'original NO es una copia: es otro nombre para el mismo diccionario.',
        5: 'dict(...) sí crea un diccionario nuevo.',
        6: 'Cambiar la copia no toca lo guardado.',
        7: 'Pero cambiar "original" cambia también guardado. ¡Peligro!',
        8: 'Convierte el diccionario en texto, como haría un almacén de texto.',
        9: 'Lo guardado dice Matilda: se coló el cambio hecho sin copia.',
        fin: 'Fin. Por eso un repositorio entrega copias.',
      },
    },
    quiz: {
      pregunta: 'Al final, ¿cuánto vale copia["titulo"]?',
      expr: 'copia["titulo"]',
      opciones: ['"Matilda"', '"Dune"', '"Momo"'],
      correcta: 2,
      porque: [
        'Ese cambio se hizo en el original, que es otro diccionario.',
        'Valía "Dune" al copiar, pero luego se le puso otro título.',
        'Eso es. La copia es independiente y conserva su propio cambio.',
      ],
    },
    guiado: {
      enunciado: 'Completa un repositorio de recetas que guarda texto.',
      codigo: `import json

class RecetasTexto:
    def __init__(self):
        self.filas = {}

    def guardar(self, receta):
        self.filas[receta["id"]] = json.___(receta)

    def buscar(self, id):
        texto = self.filas.___(id)
        return json.___(texto) if texto else ___`,
      huecos: [
        { ok: ['dumps'], pista: 'De diccionario a texto.' },
        { ok: ['get'], pista: 'El método que da None si la clave no está.' },
        { ok: ['loads'], pista: 'De texto a diccionario.' },
        { ok: ['None'], pista: 'Lo que significa "no hay nada".' },
      ],
      comprueba: '[r := RecetasTexto(), r.guardar({"id": 1, "n": "pan"}), r.buscar(1) == {"id": 1, "n": "pan"} and r.buscar(2) is None][-1]',
    },
  },

  'arq-3': {
    corto: 'Puertos y adaptadores',
    min: 8,
    ejemplos: [
      'AdaptadorPasarela(PasarelaBanco()).cobrar("ana", 2.5)',
      'cerrar_viaje(AdaptadorPasarela(PasarelaBanco()), "ana", 10)',
    ],
    video: [
      {
        titulo: 'La idea: el adaptador de enchufe',
        codigo: `tu programa ──puerto──▶ ADAPTADOR ──▶ librería de otra empresa
   "enviar(texto)"        traduce        "push_msg({...})"`,
        subtitulos: [
          'De viaje, tu cargador no cambia: pones un adaptador en el enchufe.',
          'El puerto es lo que tu programa necesita, dicho con tus palabras.',
          'El adaptador traduce eso al idioma de la librería de fuera.',
        ],
      },
      {
        titulo: 'Un adaptador de verdad',
        codigo: `class AdaptadorCorreo:
    def __init__(self, libreria):
        self.libreria = libreria

    def avisar(self, persona, texto):
        r = self.libreria.send({"to": persona, "body": texto})
        return r["code"] == 0`,
        subtitulos: [
          'Hacia dentro habla tu idioma: avisar(persona, texto).',
          'Hacia fuera habla el suyo: send con "to" y "body".',
          'Y traduce la respuesta a True o False, que es lo que tú entiendes.',
        ],
      },
      {
        titulo: 'El negocio solo conoce el puerto',
        codigo: `def recordar_cita(avisador, persona, hora):
    ok = avisador.avisar(persona, "Cita a las " + hora)
    return "enviado" if ok else "pendiente"

round(0.29 * 100)   # 29
int(0.29 * 100)     # 28`,
        subtitulos: [
          'recordar_cita no sabe qué librería hay detrás.',
          'Si cambias de proveedor, escribes otro adaptador y esta función ni se toca.',
          'Si te piden céntimos, usa round: los decimales no son exactos y int recorta.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def recordar_cita(libreria, persona):
    libreria.send({"to": persona})      # mal: el negocio habla "su" idioma

def recordar_cita(avisador, persona):
    avisador.avisar(persona, "Cita")    # bien`,
        subtitulos: [
          'El error más común: usar la librería directamente en las reglas.',
          'El día que cambie, tendrás que reescribir las reglas.',
          'La librería solo se nombra dentro del adaptador.',
        ],
      },
    ],
    traza: {
      codigo: `class Termometro:
    def read_f(self):
        return 212

class Adaptador:
    def grados(self):
        return (Termometro().read_f() - 32) * 5 / 9

sensor = Adaptador()
c = sensor.grados()
print(c)`,
      notas: {
        9: 'Crea el adaptador. El resto del programa solo conocerá este objeto.',
        10: 'Pide grados Celsius: la palabra de nuestro puerto.',
        7: 'El adaptador llama a la librería de fuera.',
        3: 'La librería responde en grados Fahrenheit, su idioma.',
        11: 'El programa recibe ya el valor traducido.',
        fin: 'Fin. Nadie fuera del adaptador supo que existían los Fahrenheit.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve round(7.5 * 100)?',
      expr: 'round(7.5 * 100)',
      opciones: ['75', '7.5', '750'],
      correcta: 2,
      porque: [
        '75 sería multiplicar por 10.',
        'Eso es antes de convertir: se multiplica por 100.',
        'Eso es. 7.50 euros son 750 céntimos, en entero.',
      ],
    },
    guiado: {
      enunciado: 'Completa el adaptador de una impresora: tu programa dice imprimir, la librería quiere print_doc.',
      codigo: `class LibreriaVieja:
    def print_doc(self, datos):
        return {"result": "OK"}

class AdaptadorImpresora:
    def __init__(self, libreria):
        self.libreria = libreria

    def imprimir(self, texto):
        r = self.___.print_doc({"content": ___})
        return r["result"] ___ "OK"

def sacar_ticket(impresora, total):
    return "listo" if impresora.___("Total " + str(total)) else "fallo"`,
      huecos: [
        { ok: ['libreria'], pista: 'Lo que guardaste en __init__.' },
        { ok: ['texto'], pista: 'El dato que llega al método imprimir.' },
        { ok: ['=='], pista: 'Comparar si son iguales.' },
        { ok: ['imprimir'], pista: 'El método del puerto, no el de la librería.' },
      ],
      comprueba: 'sacar_ticket(AdaptadorImpresora(LibreriaVieja()), 5) == "listo"',
    },
  },

  'arq-4': {
    corto: 'Router REST',
    min: 9,
    ejemplos: ['encajar("/bicis/{id}", "/bicis/7")', 'enrutar(RUTAS, "GET", "/bicis/7")', 'enrutar(RUTAS, "PUT", "/bicis")'],
    video: [
      {
        titulo: 'La idea: direcciones y verbos',
        codigo: `GET    /libros      ver la lista    → 200
POST   /libros      crear uno       → 201
DELETE /libros/7    borrar el 7     → 204`,
        subtitulos: [
          'En REST la dirección nombra una cosa: libros.',
          'El verbo dice qué hacer con ella: GET ver, POST crear, DELETE borrar.',
          'El número de respuesta dice cómo fue.',
        ],
      },
      {
        titulo: 'Comparar trozo a trozo',
        codigo: `"/libros/7/".strip("/")     # "libros/7"
"libros/7".split("/")       # ["libros", "7"]

for a, b in zip(["libros", "{isbn}"], ["libros", "7"]):
    print(a, b)             # libros libros / {isbn} 7

"{isbn}"[1:-1]              # "isbn"`,
        subtitulos: [
          'strip("/") quita las barras de los extremos y split("/") parte en trozos.',
          'zip recorre dos listas a la vez, de pareja en pareja.',
          'Un trozo entre llaves es un hueco: guarda lo que venga, como texto.',
          '[1:-1] quita la primera y la última letra: las llaves.',
        ],
      },
      {
        titulo: '404 no es 405',
        codigo: `rutas: GET /libros

GET  /discos    → 404  (esa dirección no existe)
POST /libros    → 405  (existe, pero no con POST)`,
        subtitulos: [
          '404: no hay nada en esa dirección.',
          '405: la dirección está, pero no admite ese verbo.',
          'Para saberlo, recorre todas las rutas y recuerda si alguna dirección encajó.',
          'Un diccionario con .get(clave, 200) sirve para elegir el código según el verbo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `huecos = {}            # encajó, pero no había huecos
if not huecos:         # mal: {} cuenta como "falso"
    print("no encaja")

if huecos is None:     # bien: solo None es "no encaja"
    print("no encaja")`,
        subtitulos: [
          'El error más común: confundir un diccionario vacío con "no encajó".',
          'Usa is None para preguntar si no encajó.',
          'Otro clásico: devolver 404 antes de mirar las demás rutas.',
        ],
      },
    ],
    traza: {
      codigo: `patron = "/libros/{isbn}"
direccion = "/libros/42"
a = patron.strip("/").split("/")
b = direccion.strip("/").split("/")
datos = {}
for esperado, real in zip(a, b):
    if esperado.startswith("{"):
        datos[esperado[1:-1]] = real
print(datos)`,
      notas: {
        1: 'El patrón de la ruta, con un hueco.',
        2: 'La dirección que pidió el cliente.',
        3: 'Parte el patrón en trozos.',
        4: 'Parte la dirección en trozos.',
        5: 'Aquí se irán guardando los huecos.',
        6: 'Toma una pareja de trozos cada vez.',
        7: '¿Este trozo del patrón es un hueco?',
        8: 'Sí: guarda el valor con el nombre de dentro de las llaves.',
        9: 'Capturó isbn, y es el texto "42", no un número.',
        fin: 'Fin. Un router de verdad hace esto con cada petición.',
      },
    },
    quiz: {
      pregunta: '¿Cuántos trozos salen de "/libros/42/autor/"?',
      expr: 'len("/libros/42/autor/".strip("/").split("/"))',
      opciones: ['5', '3', '4'],
      correcta: 1,
      porque: [
        'Serían 5 sin strip: habría dos trozos vacíos en los extremos.',
        'Eso es: libros, 42 y autor.',
        'Las barras de los extremos se quitan antes de partir.',
      ],
    },
    guiado: {
      enunciado: 'Completa la función que dice qué código dar en una biblioteca con una sola dirección.',
      codigo: `VERBOS = ["GET", "POST"]

def codigo(verbo, direccion):
    trozos = direccion.strip("/").___("/")
    if trozos != ["libros"]:
        return ___
    if verbo not in VERBOS:
        return ___
    return {"POST": 201}.___(verbo, 200)`,
      huecos: [
        { ok: ['split'], pista: 'El método que parte un texto.' },
        { ok: ['404'], pista: 'La dirección no existe.' },
        { ok: ['405'], pista: 'Existe, pero ese verbo no vale.' },
        { ok: ['get'], pista: 'Busca en un diccionario y da un valor por defecto.' },
      ],
      comprueba: 'codigo("GET", "/libros") == 200 and codigo("POST", "/libros/") == 201 and codigo("PUT", "/libros") == 405 and codigo("GET", "/x") == 404',
    },
  },

  'arq-5': {
    corto: 'Estilo GraphQL',
    min: 9,
    ejemplos: ['consultar(ESQUEMA, "Usuario", {"id": 1, "nombre": "Ana", "correo": "ana@pedalea.com"}, {"nombre": True, "viajes": {"minutos": True}})'],
    video: [
      {
        titulo: 'La idea: pides a la carta',
        codigo: `PIDES                          RECIBES
{ titulo }                     { "titulo": "Dune" }
{ titulo, autor { pais } }     { "titulo": "Dune",
                                 "autor": { "pais": "EE. UU." } }`,
        subtitulos: [
          'En REST te sirven el menú completo de esa dirección.',
          'En GraphQL el cliente escribe qué campos quiere y recibe solo esos.',
          'Un campo puede tener dentro más campos.',
        ],
      },
      {
        titulo: 'Un resolver por campo',
        codigo: `CAMPOS = {
    "titulo": (lambda libro: libro["t"], None),
    "autor": (lambda libro: libro["a"], "Autor"),
}

resolver, subtipo = CAMPOS["titulo"]
resolver({"t": "Dune", "a": {}})     # "Dune"`,
        subtitulos: [
          'El resolver es la función que consigue un campo.',
          'lambda libro: ... es una función corta sin nombre.',
          'El subtipo dice si dentro hay otro objeto con sus propios campos.',
          'Solo llamas al resolver si pidieron su campo.',
        ],
      },
      {
        titulo: 'Una función que se llama a sí misma',
        codigo: `def sumar(caja):
    total = 0
    for cosa in caja:
        if isinstance(cosa, list):
            total += sumar(cosa)      # una caja dentro de otra
        else:
            total += cosa
    return total

sumar([1, [2, [3]]])    # 6`,
        subtitulos: [
          'Si dentro hay lo mismo que fuera, la función se vuelve a llamar.',
          'Eso se llama recursión.',
          'isinstance(cosa, list) pregunta si algo es una lista.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: calcula todos los campos y luego borra los que sobran
for campo in CAMPOS:
    valores[campo] = CAMPOS[campo][0](libro)

# bien: recorre solo lo pedido
for campo in pedidos:
    valores[campo] = CAMPOS[campo][0](libro)`,
        subtitulos: [
          'El error más común: recorrer el esquema en vez de lo pedido.',
          'Cada resolver puede ser una consulta a la base de datos: se gastaría de más.',
          'Y un campo que no existe debe dar error, no desaparecer en silencio.',
        ],
      },
    ],
    traza: {
      codigo: `CAMPOS = {"titulo": lambda l: l["t"], "paginas": lambda l: l["p"]}
libro = {"t": "Dune", "p": 600}
pedidos = ["titulo"]
respuesta = {}
for campo in pedidos:
    resolver = CAMPOS[campo]
    respuesta[campo] = resolver(libro)
print(respuesta)`,
      notas: {
        1: 'Cada campo tiene su función para conseguirlo.',
        2: 'El libro guardado, con sus nombres internos.',
        3: 'El cliente solo quiere el título.',
        4: 'La respuesta empieza vacía.',
        5: 'Recorre lo pedido, no todo el esquema.',
        6: 'Busca la función de ese campo.',
        7: 'La llama y apunta el resultado.',
        8: 'Solo salió el título. La función de páginas nunca se llamó.',
        fin: 'Fin. Pedir menos también es trabajar menos.',
      },
    },
    quiz: {
      pregunta: 'Si pedidos fuera ["titulo", "paginas"], ¿cuántos resolvers se llaman?',
      expr: 'len(["titulo", "paginas"])',
      opciones: ['1', '2', '0'],
      correcta: 1,
      porque: [
        'Eso pasaba cuando solo se pedía el título.',
        'Eso es: uno por cada campo pedido.',
        'Cada campo pedido necesita su resolver para conseguir el valor.',
      ],
    },
    guiado: {
      enunciado: 'Completa la función que pone solo los campos pedidos de una película, también los anidados.',
      codigo: `def recortar(datos, pedido):
    salida = {}
    for campo, dentro in pedido.___():
        if campo not in datos:
            raise ___("No existe " + campo)
        valor = datos[campo]
        if ___(valor, dict):
            valor = ___(valor, dentro)
        salida[campo] = valor
    return salida`,
      huecos: [
        { ok: ['items'], pista: 'El método que da parejas de clave y valor.' },
        { ok: ['ValueError', 'KeyError'], pista: 'El error de un valor que no vale.' },
        { ok: ['isinstance'], pista: 'La función que pregunta de qué tipo es algo.' },
        { ok: ['recortar'], pista: 'La función se llama a sí misma.' },
      ],
      comprueba: 'recortar({"t": "Up", "d": {"n": "Pete", "x": 1}, "a": 2009}, {"t": True, "d": {"n": True}}) == {"t": "Up", "d": {"n": "Pete"}}',
    },
  },

  'arq-6': {
    corto: 'Idempotencia',
    min: 9,
    ejemplos: [
      'ApiPagos(lambda c, i: None).pagar("k1", {"cliente": "ana", "importe": 3.5})',
      'ApiPagos(lambda c, i: None).pagar("", {"cliente": "ana", "importe": 3.5})',
    ],
    video: [
      {
        titulo: 'La idea: el número de pedido',
        codigo: `app ──"pizza, pedido nº A7"──▶ servidor   la hornea
app ◀────── se corta la señal ──────
app ──"pizza, pedido nº A7"──▶ servidor   "A7 ya está hecho"`,
        subtitulos: [
          'Si se corta la señal, la app no sabe si llegó y vuelve a intentarlo.',
          'Por eso manda una clave única por cada intención.',
          'El servidor la recuerda y no repite el trabajo.',
        ],
      },
      {
        titulo: 'Recordar lo respondido',
        codigo: `hechos = {}

def reservar(clave, mesa):
    if clave in hechos:
        return hechos[clave]
    respuesta = "Mesa " + str(mesa) + " reservada"
    hechos[clave] = respuesta
    return respuesta`,
        subtitulos: [
          'hechos es la memoria: clave y lo que se respondió.',
          'Si la clave ya está, se devuelve lo guardado sin repetir nada.',
          'Si es nueva, se hace el trabajo y se apunta.',
        ],
      },
      {
        titulo: 'Misma clave, otra cosa',
        codigo: `vistas = {"k1": ({"mesa": 4}, "ok")}

antes, respuesta = vistas["k1"]
antes != {"mesa": 9}     # True: esa clave era de otro pedido

isinstance("5", (int, float))   # False: es texto
isinstance(5, (int, float))     # True`,
        subtitulos: [
          'Guarda también los datos, no solo la respuesta.',
          'Si llega la misma clave con datos distintos, es un error: se responde 422.',
          'Los datos que no valen se rechazan con 400 antes de hacer nada.',
          'isinstance comprueba que algo sea un número de verdad.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `hornear(pedido)              # mal: primero hace el trabajo
if clave in hechos:
    return hechos[clave]

if clave in hechos:          # bien: primero mira
    return hechos[clave]
hornear(pedido)`,
        subtitulos: [
          'El error más común: hacer el trabajo antes de mirar la clave.',
          'La respuesta repetida parece correcta, pero ya cobraste dos veces.',
          'Guarda una copia de los datos con dict(), por si quien llama los cambia.',
        ],
      },
    ],
    traza: {
      codigo: `hechos = {}
for clave in ["A7", "B2", "A7"]:
    if clave in hechos:
        print("repetido", hechos[clave])
        continue
    hechos[clave] = len(hechos) + 1
    print("nuevo", hechos[clave])`,
      notas: {
        1: 'La memoria de claves empieza vacía.',
        2: 'Llegan tres peticiones; la tercera repite la primera.',
        3: '¿Esta clave ya la vimos?',
        4: 'Sí: contesta con el número de la primera vez.',
        5: 'continue salta a la siguiente, sin hacer el trabajo otra vez.',
        6: 'Es nueva: le da el siguiente número y lo apunta.',
        7: 'Y avisa de que se hizo.',
        fin: 'Fin. Tres peticiones, pero solo dos trabajos.',
      },
    },
    quiz: {
      pregunta: '¿Cuántas claves quedan en hechos?',
      expr: 'len(hechos)',
      opciones: ['3', '1', '2'],
      correcta: 2,
      porque: [
        'La tercera petición repetía A7: no se apuntó otra vez.',
        'Hay dos claves distintas: A7 y B2.',
        'Eso es: A7 y B2.',
      ],
    },
    guiado: {
      enunciado: 'Completa el reservador de mesas: repetir no reserva dos veces y reutilizar la clave da 422.',
      codigo: `class Reservas:
    def __init__(self):
        self.vistas = {}

    def reservar(self, clave, mesa):
        if not ___:
            return 400
        if clave ___ self.vistas:
            anterior = self.vistas[clave]
            return 201 if anterior == mesa else ___
        self.vistas[___] = mesa
        return 201`,
      huecos: [
        { ok: ['clave'], pista: 'Lo que no puede venir vacío.' },
        { ok: ['in'], pista: 'La palabra que pregunta si algo está dentro.' },
        { ok: ['422'], pista: 'El código de "se entiende, pero no se puede".' },
        { ok: ['clave'], pista: 'Con qué se apunta en la memoria.' },
      ],
      comprueba: '[r := Reservas(), r.reservar("a", 1), r.reservar("a", 1), r.reservar("a", 2), r.reservar("", 1)][1:] == [201, 201, 422, 400]',
    },
  },

  'arq-7': {
    corto: 'API Gateway',
    min: 10,
    ejemplos: [
      'Gateway({"/bicis": lambda resto, usuario: resto}, {"t-ana": "ana"}, 5).manejar("t-ana", "/bicis/7")',
      'Gateway({}, {"t-ana": "ana"}, 5).manejar("malo", "/bicis")',
    ],
    video: [
      {
        titulo: 'La idea: la recepción',
        codigo: `visita ──▶ RECEPCIÓN ──▶ /medicos   → consulta
            1. ¿quién eres?
            2. ¿vienes demasiado?
            3. ¿a qué puerta vas?`,
        subtitulos: [
          'En un hospital todos pasan por recepción, no buscan la puerta solos.',
          'El gateway es la recepción de tus servicios.',
          'Comprueba quién eres, te frena si abusas y te manda al servicio correcto.',
        ],
      },
      {
        titulo: 'Quién eres y cuántas veces',
        codigo: `carnets = {"x9": "eva"}
visitas = {}

carnets.get("nada")          # None: no te conozco
n = visitas.get("eva", 0)    # 0 la primera vez
if n < 3:
    visitas["eva"] = n + 1`,
        subtitulos: [
          '.get da None si el carnet no existe: eso es un 401.',
          'Con .get(nombre, 0) cuentas visitas sin preparar nada antes.',
          'Al llegar al máximo se responde 429: demasiadas peticiones.',
        ],
      },
      {
        titulo: 'Elegir puerta por el principio',
        codigo: `ruta = "/fotos/7"
prefijo = "/fotos"

ruta == prefijo or ruta.startswith(prefijo + "/")   # True
ruta[len(prefijo):] or "/"                          # "/7"
"/fotosviejas".startswith("/fotos/")                # False`,
        subtitulos: [
          'Se compara el principio de la ruta, con la barra incluida.',
          'ruta[len(prefijo):] corta el prefijo y deja el resto.',
          'Si no queda nada, or "/" pone una barra.',
          'Si el servicio de detrás revienta, try / except y se responde 502.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `ruta.startswith("/fotos")          # mal: también "/fotosrotas"
ruta.startswith("/fotos/")         # bien (y además ruta == "/fotos")

except Exception as e:
    return 502, str(e)             # mal: enseña tus tripas
except Exception:
    return 502, "no responde"      # bien`,
        subtitulos: [
          'El error más común: un prefijo sin barra que atrapa rutas parecidas.',
          'Otro: mandar al cliente el mensaje interno del error, que puede llevar secretos.',
          'Y revisa en orden: primero quién eres, después todo lo demás.',
        ],
      },
    ],
    traza: {
      codigo: `puertas = {"/medicos": "consulta", "/analisis": "laboratorio"}
ruta = "/analisis/sangre"
destino = "404"
for prefijo, sala in puertas.items():
    if ruta.startswith(prefijo + "/"):
        destino = sala
        resto = ruta[len(prefijo):]
print(destino, resto)`,
      notas: {
        1: 'Cada principio de ruta lleva a una sala.',
        2: 'La ruta que pidieron.',
        3: 'Si nada encaja, la respuesta será 404.',
        4: 'Revisa las puertas una a una.',
        5: '¿La ruta empieza por esta puerta y una barra?',
        6: 'Sí: ya sabemos a dónde va.',
        7: 'Quita el prefijo y se queda con lo que sobra.',
        8: 'El servicio recibe solo su parte de la ruta.',
        fin: 'Fin. Eso es enrutar.',
      },
    },
    quiz: {
      pregunta: '¿Qué queda en "/fotos"[len("/fotos"):] or "/"?',
      expr: '"/fotos"[len("/fotos"):] or "/"',
      opciones: ['""', '"/"', '"/fotos"'],
      correcta: 1,
      porque: [
        'El corte da "", pero "" cuenta como falso y entra el or.',
        'Eso es: no queda nada, así que se pone "/".',
        'Al cortar tantas letras como tiene el prefijo, no queda nada de él.',
      ],
    },
    guiado: {
      enunciado: 'Completa la recepción de un gimnasio: carnet, límite y servicio que puede fallar.',
      codigo: `def entrar(carnet, carnets, visitas, sala):
    socio = carnets.___(carnet)
    if socio is None:
        return 401
    if visitas.get(socio, 0) >= 2:
        return ___
    visitas[socio] = visitas.get(socio, 0) ___ 1
    try:
        sala()
    ___ Exception:
        return ___
    return 200

def rota():
    raise RuntimeError("sin luz")`,
      huecos: [
        { ok: ['get'], pista: 'Busca en un diccionario y da None si no está.' },
        { ok: ['429'], pista: 'Demasiadas peticiones.' },
        { ok: ['+'], pista: 'Una visita más.' },
        { ok: ['except'], pista: 'La pareja de try.' },
        { ok: ['502'], pista: 'Falló el servicio de detrás.' },
      ],
      comprueba: 'entrar("x", {}, {}, rota) == 401 and entrar("a", {"a": "eva"}, {"eva": 2}, rota) == 429 and entrar("a", {"a": "eva"}, {}, rota) == 502 and entrar("a", {"a": "eva"}, {}, list) == 200',
    },
  },

  'arq-8': {
    corto: 'Eventos y colas',
    min: 10,
    ejemplos: ['[bus := Bus(), bus.suscribir("viaje_terminado", print), bus.publicar({"id": "e1", "tipo": "viaje_terminado"}), bus.procesar()][-1]'],
    video: [
      {
        titulo: 'La idea: el pincho de comandas',
        codigo: `camarero ──"nueva comanda"──▶ [ cola ] ──▶ cocina
   (sigue atendiendo)                    ──▶ barra`,
        subtitulos: [
          'El camarero cuelga la comanda y sigue: no espera a que se cocine.',
          'Publicar un evento es eso: apuntarlo y seguir.',
          'Todos los interesados reaccionan después.',
        ],
      },
      {
        titulo: 'Cola y suscriptores',
        codigo: `from collections import deque

cola = deque()
cola.append("a")           # apuntar al final
cola.append("b")
cola.popleft()             # "a": sale el primero que llegó

oyentes = {}
oyentes.setdefault("alta", []).append(print)`,
        subtitulos: [
          'deque es una cola: se añade al final y se saca por delante.',
          'while cola: sigue mientras quede algo, incluso lo que se añada por el camino.',
          'Los oyentes se guardan por tipo de evento, en una lista.',
          'setdefault crea la lista vacía la primera vez.',
        ],
      },
      {
        titulo: 'Reintentar y apartar',
        codigo: `for intento in range(3):
    try:
        regar(planta)
        break                       # salió bien
    except Exception as error:
        if intento == 2:            # era el último
            averias.append(str(error))`,
        subtitulos: [
          'range(3) da tres intentos: 0, 1 y 2.',
          'Si sale bien, break (o return) corta y no repite.',
          'Si el último también falla, se aparta en la lista de muertos y se sigue.',
          'Además se apuntan los id ya vistos en un set: los mensajes llegan repetidos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def publicar(self, aviso):
    for oyente in self.oyentes:     # mal: hace el trabajo ya
        oyente(aviso)

def publicar(self, aviso):
    self.cola.append(aviso)         # bien: solo apunta`,
        subtitulos: [
          'El error más común: llamar a los oyentes al publicar.',
          'Entonces el usuario vuelve a esperar y un fallo rompe la petición.',
          'Otro: un solo try para todos, y el fallo de uno deja sin aviso al resto.',
        ],
      },
    ],
    traza: {
      codigo: `from collections import deque
cola = deque(["A", "B", "A"])
vistos = set()
while cola:
    aviso = cola.popleft()
    if aviso in vistos:
        continue
    vistos.add(aviso)
    print("atiendo", aviso)`,
      notas: {
        1: 'Trae la cola de Python.',
        2: 'Tres avisos esperando; "A" llegó repetido.',
        3: 'Aquí se apuntan los ya atendidos.',
        4: 'Mientras quede alguno en la cola...',
        5: 'Saca el primero que llegó.',
        6: '¿Ya lo atendimos antes?',
        7: 'Sí: se ignora y se pasa al siguiente.',
        8: 'Es nuevo: lo apunta como visto.',
        9: 'Y hace el trabajo.',
        fin: 'Fin. "A" se atendió una sola vez.',
      },
    },
    quiz: {
      pregunta: '¿Cuántos avisos distintos quedan apuntados en vistos?',
      expr: 'len(vistos)',
      opciones: ['2', '3', '0'],
      correcta: 0,
      porque: [
        'Eso es: A y B. El segundo A se ignoró.',
        'Llegaron 3, pero uno era repetido.',
        'Cada aviso nuevo se añadió con vistos.add.',
      ],
    },
    guiado: {
      enunciado: 'Completa el reparto de avisos de un huerto: en orden, con reintentos y lista de averías.',
      codigo: `from collections import deque

def repartir(avisos, hacer, intentos):
    cola, averias = deque(avisos), []
    while cola:
        aviso = cola.___()
        for i in range(___):
            try:
                hacer(aviso)
                ___
            except Exception as error:
                if i == intentos - ___:
                    averias.___((aviso, str(error)))
    return averias

def regar(planta):
    if planta == "cactus":
        raise ValueError("no")`,
      huecos: [
        { ok: ['popleft'], pista: 'Sacar por delante de la cola.' },
        { ok: ['intentos'], pista: 'Cuántas veces probar.' },
        { ok: ['break'], pista: 'La palabra que sale del bucle.' },
        { ok: ['1'], pista: 'El último intento es uno menos que el total.' },
        { ok: ['append'], pista: 'Añadir a una lista.' },
      ],
      comprueba: 'repartir(["rosa", "cactus", "menta"], regar, 3) == [("cactus", "no")]',
    },
  },

  'arq-9': {
    corto: 'Caché con caducidad',
    min: 10,
    ejemplos: ['[c := Cache({"plaza": 4}.get, print, 30), c.obtener("plaza"), c.obtener("plaza"), (c.aciertos, c.fallos)][-1]'],
    video: [
      {
        titulo: 'La idea: la nota en la nevera',
        codigo: `¿tengo la nota y aún vale?   sí → la leo              (acierto)
                             no → voy a la tienda,    (fallo)
                                  apunto una nota nueva`,
        subtitulos: [
          'Mirar la nota es más rápido que ir a la tienda a preguntar el precio.',
          'Una caché guarda a mano un resultado que cuesta conseguir.',
          'Se llama cache-aside: miras la caché y, si no está, vas al original.',
        ],
      },
      {
        titulo: 'Que caduque',
        codigo: `ahora = [0]
reloj = lambda: ahora[0]

notas = {"pan": (2, reloj() + 60)}   # (valor, cuándo caduca)

valor, caduca = notas["pan"]
reloj() < caduca        # True: aún vale
ahora[0] = 60
reloj() < caduca        # False: caducó`,
        subtitulos: [
          'Junto al valor se guarda la hora a la que deja de valer.',
          'Ese tiempo de vida se llama TTL.',
          'El reloj se recibe como función: en las pruebas lo adelantas a mano.',
          'Vale mientras la hora sea menor que la de caducidad.',
        ],
      },
      {
        titulo: 'Cuando el original cambia',
        codigo: `precios["pan"] = 3          # cambia el original
notas.pop("pan", None)      # y se tira la nota vieja`,
        subtitulos: [
          'Si cambia el dato y no haces nada, se sigue viendo el viejo.',
          'Al guardar, borra esa clave de la caché. Se llama invalidar.',
          'pop(clave, None) borra y no falla si no estaba.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `valor = notas.get("stock")
if not valor:            # mal: 0 parece "no está"
    ir_a_la_tienda()

if "stock" not in notas:  # bien
    ir_a_la_tienda()`,
        subtitulos: [
          'El error más común: tratar un 0 guardado como si no estuviera.',
          'Pregunta si la clave está, no si el valor es "verdadero".',
          'Otro clásico: no renovar la hora de caducidad al volver a cargar.',
        ],
      },
    ],
    traza: {
      codigo: `notas = {}
hora = 0
for paso in [0, 5, 20]:
    hora = paso
    if "pan" in notas and hora < notas["pan"]:
        print("de la nota")
    else:
        print("a la tienda")
        notas["pan"] = hora + 10`,
      notas: {
        1: 'La caché empieza vacía. Aquí guarda cuándo caduca cada cosa.',
        2: 'Nuestro reloj de mentira.',
        3: 'Preguntamos por el pan en tres momentos.',
        4: 'Adelanta el reloj.',
        5: '¿Está la nota y aún no caducó?',
        6: 'Sí: acierto, sin ir a la tienda.',
        8: 'No está o caducó: fallo, toca ir a la tienda.',
        9: 'Apunta que esta nota vale 10 unidades de tiempo más.',
        fin: 'Fin. Tres preguntas y solo dos viajes.',
      },
    },
    quiz: {
      pregunta: 'La nota caduca en la hora 30. ¿Vale todavía si la hora es 30?',
      expr: '30 < notas["pan"]',
      opciones: ['True', 'False', 'None'],
      correcta: 1,
      porque: [
        'En la hora exacta de caducidad ya no vale: 30 no es menor que 30.',
        'Eso es. Se pide "menor que", así que a la hora justa ya caducó.',
        'Una comparación siempre da True o False.',
      ],
    },
    guiado: {
      enunciado: 'Completa una caché de precios con caducidad e invalidación.',
      codigo: `def leer(cache, tienda, clave, hora):
    if clave ___ cache and hora ___ cache[clave][1]:
        return cache[clave][0]
    valor = tienda[clave]
    cache[clave] = (valor, hora ___ 60)
    return valor

def cambiar(cache, tienda, clave, valor):
    tienda[clave] = valor
    cache.___(clave, None)`,
      huecos: [
        { ok: ['in'], pista: '¿Está la clave dentro?' },
        { ok: ['<'], pista: 'Aún no llegó la hora de caducar.' },
        { ok: ['+'], pista: 'La hora de ahora más lo que dura.' },
        { ok: ['pop'], pista: 'El método que saca una clave de un diccionario.' },
      ],
      comprueba: '[c := {}, t := {"pan": 2}, [leer(c, t, "pan", 0), t.update(pan=5), leer(c, t, "pan", 59), leer(c, t, "pan", 60), cambiar(c, t, "pan", 9), leer(c, t, "pan", 61)]][-1] == [2, None, 2, 5, None, 9]',
    },
  },

  'arq-10': {
    corto: 'Circuit breaker',
    min: 10,
    ejemplos: [
      'Disyuntor(3, 10).llamar(lambda: "mapa", lambda: "sin mapa")',
      '[d := Disyuntor(1, 10), d.llamar(lambda: 1 / 0, lambda: "sin mapa"), d.estado()][-1]',
    ],
    video: [
      {
        titulo: 'La idea: el interruptor de casa',
        codigo: `          muchos fallos seguidos
CERRADO ───────────────────────▶ ABIERTO
(se llama)                       (no se llama: plan B)
   ▲                                │ pasa un rato
   └── sale bien ── SEMIABIERTO ◀───┘`,
        subtitulos: [
          'Si hay un cortocircuito, salta el interruptor y protege la casa.',
          'Aquí igual: si un servicio falla mucho, dejas de llamarlo un rato.',
          'Pasado el rato dejas pasar una prueba. Si sale bien, vuelve a lo normal.',
        ],
      },
      {
        titulo: 'Contar fallos seguidos',
        codigo: `fallos = 0
try:
    llamar_al_banco()
    fallos = 0               # salió bien: se borra la cuenta
except Exception:
    fallos += 1
    respuesta = plan_b()`,
        subtitulos: [
          'Cuenta los fallos y vuelve a cero en cuanto algo sale bien.',
          'El plan B (respaldo) es una respuesta honesta o un dato viejo.',
          'Si falla, el usuario recibe el plan B, no un error.',
        ],
      },
      {
        titulo: 'El estado se calcula',
        codigo: `cortado_en = None      # None: nunca se cortó

def luz(hora):
    if cortado_en is None:
        return "encendida"
    if hora - cortado_en >= 5:
        return "probando"
    return "apagada"`,
        subtitulos: [
          'Basta guardar a qué hora saltó.',
          'La resta de horas dice cuánto tiempo lleva así.',
          'Usa el reloj que te pasan, para no tener que esperar al probar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `if estado == "abierto":
    llamar_al_banco()      # mal: insistir a quien está caído

if estado == "abierto":
    return plan_b()        # bien: ni se le llama`,
        subtitulos: [
          'El error más común: seguir llamando cuando está abierto.',
          'Otro: no apuntar la hora nueva cuando la prueba falla, y ya no se vuelve a cortar.',
          'Y olvidar poner los fallos a cero cuando algo sale bien.',
        ],
      },
    ],
    traza: {
      codigo: `fallos = 0
abierto = False
for respuesta in ["mal", "bien", "mal", "mal", "bien"]:
    if abierto:
        print("no llamo")
    elif respuesta == "mal":
        fallos += 1
        abierto = fallos >= 2
    else:
        fallos = 0`,
      notas: {
        1: 'Aún no hay fallos.',
        2: 'El disyuntor está cerrado: se puede llamar.',
        3: 'Cinco intentos, con lo que respondería el servicio.',
        4: '¿Está abierto?',
        5: 'Abierto: ni se intenta, aunque el servicio ya fuera bien.',
        6: '¿Esta vez falló?',
        7: 'Suma un fallo seguido.',
        8: 'Con 2 seguidos se abre.',
        10: 'Salió bien: la cuenta vuelve a cero.',
        fin: 'Fin. Falta una cosa: pasado un tiempo, probar otra vez.',
      },
    },
    quiz: {
      pregunta: '¿Cómo queda abierto al final?',
      expr: 'abierto',
      opciones: ['False', 'True', '0'],
      correcta: 1,
      porque: [
        'Hubo dos fallos seguidos (el tercero y el cuarto), así que se abrió.',
        'Eso es: se abrió y este ejemplo no tiene forma de volver a cerrar.',
        'abierto guarda True o False.',
      ],
    },
    guiado: {
      enunciado: 'Completa la protección de una impresora: tras 2 fallos no se la llama hasta pasados 5 segundos.',
      codigo: `class Fusible:
    def __init__(self):
        self.fallos = 0
        self.saltado = None

    def usar(self, accion, hora):
        if self.saltado is not None and hora - self.saltado ___ 5:
            return "plan B"
        ___:
            r = accion()
        except Exception:
            self.fallos ___ 1
            if self.fallos >= 2:
                self.saltado = ___
            return "plan B"
        self.fallos, self.saltado = 0, ___
        return r`,
      huecos: [
        { ok: ['<'], pista: 'Todavía no han pasado los 5 segundos.' },
        { ok: ['try'], pista: 'La pareja de except.' },
        { ok: ['+='], pista: 'Sumar uno a lo que había.' },
        { ok: ['hora'], pista: 'Cuándo saltó: ahora.' },
        { ok: ['None'], pista: 'Como si nunca hubiera saltado.' },
      ],
      comprueba: '[f := Fusible(), f.usar(lambda: 1 / 0, 0), f.usar(lambda: 1 / 0, 1), f.usar(lambda: "ok", 5), f.usar(lambda: "ok", 6), f.saltado][1:] == ["plan B", "plan B", "plan B", "ok", None]',
    },
  },

  'arq-11': {
    corto: 'Elegir con reglas',
    min: 8,
    ejemplos: ['elegir_arquitectura(1, False, True)', 'elegir_api({"trabajo_lento"})', 'elegir_api(set())'],
    video: [
      {
        titulo: 'La idea: primero la necesidad',
        codigo: `¿Quién llama?  ¿Cuántos equipos?  ¿Hace falta respuesta ya?
                        │
                        ▼
               ahora sí: la tecnología`,
        subtitulos: [
          'Antes de comprar un coche preguntas para qué lo quieres.',
          'Con la arquitectura igual: primero las necesidades.',
          '"Lo usa una empresa famosa" no es una necesidad.',
        ],
      },
      {
        titulo: 'Preguntas en orden',
        codigo: `def transporte(km, llueve):
    if km >= 300:
        return "tren"
    if km >= 10 or llueve:
        return "autobús"
    return "a pie"`,
        subtitulos: [
          'Los if se miran de arriba abajo y return sale en el primero que se cumple.',
          'Por eso las condiciones más exigentes van antes.',
          'or: basta con que una de las dos se cumpla.',
          'La última línea es el caso simple, cuando nada más aplica.',
        ],
      },
      {
        titulo: 'Reglas en una lista',
        codigo: `REGLAS = [("alergia", "sin gluten"), ("prisa", "bocadillo")]

def menu(deseos):
    for deseo, plato in REGLAS:
        if deseo in deseos:
            return plato
    return "menú del día"`,
        subtitulos: [
          'La lista guarda parejas: qué se pide y qué se responde.',
          'El orden de la lista es la prioridad.',
          'Cambiar una regla es cambiar una línea.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `if km >= 10:        # mal: se traga los 500 km
    return "autobús"
if km >= 300:
    return "tren"

if km >= 300:       # bien
    return "tren"
if km >= 10:
    return "autobús"`,
        subtitulos: [
          'El error más común: poner primero la condición más amplia.',
          'La de después no se alcanza nunca.',
          'Otro: recorrer las necesidades en vez de las reglas, y manda el azar.',
        ],
      },
    ],
    traza: {
      codigo: `reglas = [("alergia", "sin gluten"), ("prisa", "bocadillo")]
deseos = {"prisa", "alergia"}
plato = "menú del día"
for deseo, opcion in reglas:
    if deseo in deseos:
        plato = opcion
        break
print(plato)`,
      notas: {
        1: 'Las reglas, de la más importante a la menos.',
        2: 'El cliente tiene dos necesidades a la vez.',
        3: 'La respuesta si ninguna regla se cumple.',
        4: 'Recorre las reglas en su orden.',
        5: '¿El cliente tiene esta necesidad?',
        6: 'Sí: esta es la respuesta.',
        7: 'break corta: las reglas de abajo ya no cuentan.',
        8: 'Ganó la alergia porque está primero en la lista.',
        fin: 'Fin. La prioridad la decide la lista.',
      },
    },
    quiz: {
      pregunta: '¿Qué plato sale si deseos es {"prisa"}?',
      expr: 'next((o for d, o in reglas if d in {"prisa"}), "menú del día")',
      opciones: ['"sin gluten"', '"menú del día"', '"bocadillo"'],
      correcta: 2,
      porque: [
        'Eso es para quien tiene alergia.',
        'Ese sale cuando ninguna regla se cumple.',
        'Eso es: la regla de la prisa es la primera que se cumple.',
      ],
    },
    guiado: {
      enunciado: 'Completa el asistente que elige cómo mandar un regalo.',
      codigo: `REGLAS = [("urgente", "mensajero"), ("fragil", "en mano")]

def envio(peso, necesidades):
    if peso ___ 30:
        return "camión"
    for necesidad, forma ___ REGLAS:
        if necesidad ___ necesidades:
            ___ forma
    return "correo"`,
      huecos: [
        { ok: ['>='], pista: '30 kilos o más.' },
        { ok: ['in'], pista: 'Recorrer la lista de reglas.' },
        { ok: ['in'], pista: '¿Está dentro de lo que se necesita?' },
        { ok: ['return'], pista: 'Entrega la respuesta y sale.' },
      ],
      comprueba: 'envio(30, set()) == "camión" and envio(1, {"fragil", "urgente"}) == "mensajero" and envio(1, {"fragil"}) == "en mano" and envio(1, set()) == "correo"',
    },
  },

  'arq-12': {
    corto: 'Escribir un ADR',
    min: 9,
    ejemplos: [
      'nombre_adr(7, "Usar una cola")',
      'print(escribir_adr(7, "Usar una cola", "El correo tarda.", "Usaremos una cola.", ["Esperar", "Un hilo"], ["Responde rápido"], ["Una pieza más"]))',
    ],
    video: [
      {
        titulo: 'La idea: el cuaderno de decisiones',
        codigo: `docs/adr/
    0001-elegir-base-de-datos.md
    0002-guardar-sesiones.md`,
        subtitulos: [
          'Dentro de un año nadie se acordará de por qué se hizo algo.',
          'Un ADR es una nota corta por cada decisión importante.',
          'Se guarda junto al código, numerada y en orden.',
        ],
      },
      {
        titulo: 'Qué lleva dentro',
        codigo: `# ADR 2: Comprar un horno nuevo
## Contexto        los hechos: hacemos cola los viernes
## Decisión        "compraremos..."
## Alternativas    al menos dos, además de la elegida
## Consecuencias   lo bueno Y lo malo`,
        subtitulos: [
          'El contexto cuenta los hechos, sin la solución.',
          'Las alternativas demuestran que se pensó.',
          'Toda decisión tiene un coste: escríbelo.',
          'También lleva el estado: propuesto, aceptado o rechazado.',
        ],
      },
      {
        titulo: 'Armar el texto por líneas',
        codigo: `f"{5:03d}"                        # "005"
"-".join("Mi Horno".lower().split())   # "mi-horno"

lineas = ["# Menú", ""]
lineas += [f"- {p}" for p in ["pan", "té"]]
"\\n".join(lineas)

"   ".strip()                     # ""`,
        subtitulos: [
          ':03d rellena con ceros hasta 3 cifras. Cambia el 3 por las que necesites.',
          'split parte en palabras y join las une con lo que pongas delante.',
          'Mete las líneas en una lista y únelas al final. "" es una línea en blanco.',
          'strip quita espacios: así un texto de solo espacios cuenta como vacío.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Decisión: compraremos el horno.
Consecuencias: todo será mejor.      # mal: sin coste

Consecuencias:
- A favor: no habrá cola
- En contra: gasta más luz           # bien`,
        subtitulos: [
          'El error más común: escribir solo lo bueno.',
          'Una decisión sin alternativas ni contras es solo una opinión.',
          'En el código: valida todo antes de montar el texto.',
        ],
      },
    ],
    traza: {
      codigo: `titulo = "Comprar Un Horno"
trozos = titulo.lower().split()
nombre = f"{2:03d}-" + "_".join(trozos)
lineas = ["# " + titulo, ""]
lineas += [f"* {o}" for o in ["gas", "leña"]]
texto = "\\n".join(lineas)
print(texto)`,
      notas: {
        1: 'El título de la decisión.',
        2: 'En minúsculas y partido en palabras.',
        3: 'Número con 3 cifras y las palabras unidas con guion bajo.',
        4: 'La primera línea del documento y una en blanco.',
        5: 'Añade una línea por cada opción de la lista.',
        6: 'Une todas las líneas con saltos de línea.',
        7: 'Y así queda el documento.',
        fin: 'Fin. Tu ADR usa otro formato de nombre y más secciones: mira la tabla del reto.',
      },
    },
    quiz: {
      pregunta: '¿Qué vale nombre?',
      expr: 'nombre',
      opciones: ['"2-Comprar_Un_Horno"', '"002-comprar_un_horno"', '"002-comprar un horno"'],
      correcta: 1,
      porque: [
        ':03d rellena hasta 3 cifras y lower() quita las mayúsculas.',
        'Eso es: tres cifras, minúsculas y las palabras unidas.',
        'join puso un guion bajo entre las palabras.',
      ],
    },
    guiado: {
      enunciado: 'Completa el acta de una reunión: valida y arma el texto.',
      codigo: `def acta(numero, tema, opciones):
    if ___(opciones) < 2:
        ___ ValueError("Faltan opciones")
    lineas = [f"Acta {numero:___}: {tema}", ""]
    lineas += [f"- {o}" ___ o in opciones]
    return "\\n".___(lineas)`,
      huecos: [
        { ok: ['len'], pista: 'La función que cuenta elementos.' },
        { ok: ['raise'], pista: 'Lanzar un error.' },
        { ok: ['03d'], pista: 'Tres cifras rellenando con ceros.' },
        { ok: ['for'], pista: 'Una línea por cada opción.' },
        { ok: ['join'], pista: 'Une las líneas.' },
      ],
      comprueba: 'acta(4, "Fiesta", ["sí", "no"]) == "Acta 004: Fiesta\\n\\n- sí\\n- no"',
    },
  },
};
