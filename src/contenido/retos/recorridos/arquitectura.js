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
};
