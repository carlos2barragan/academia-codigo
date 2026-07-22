// El recorrido "Mira → Entiende → Practica guiado" de la ruta "Backend y APIs" (bk-1 a bk-7).
// Cada ejemplo es PARECIDO al reto (puertos, órdenes, pedidos, libros), nunca su solución. Los pasos de
// "Míralo funcionar" salen de ejecutar el código con Python (npm run trazas). El formato está en FORMATO.md.

module.exports = {
  'bk-1': {
    corto: 'Familias de estado HTTP',
    min: 8,
    ejemplos: ['clasificar_respuesta(201)', 'clasificar_respuesta(404)', 'clasificar_respuesta(599)'],
    video: [
      {
        titulo: 'La idea: un número que avisa',
        codigo: `200 OK                      # salió bien
301 Moved Permanently       # se mudó a otra dirección
404 Not Found               # pediste algo que no existe
500 Internal Server Error   # el servidor se rompió`,
        subtitulos: [
          'Cuando pides algo a un servidor, su respuesta trae un número: el código de estado.',
          'La primera cifra dice la familia. 2 es "bien" y 3 es "ve a otro sitio".',
          '4 es culpa de quien pide y 5 es culpa del servidor. La familia 1 son avisos de "sigo en ello".',
          'En el trabajo, los 500 se vigilan con alarmas: esos son fallos tuyos.',
        ],
      },
      {
        titulo: 'Rangos: de aquí hasta aquí',
        codigo: `def tipo_puerto(n):
    if 0 <= n < 1024:
        return "reservado"
    if 1024 <= n < 49152:
        return "registrado"
    if 49152 <= n < 65536:
        return "libre"
    raise ValueError("ese puerto no existe")`,
        subtitulos: [
          'Los puertos de un ordenador también van por tramos. Es un buen ejemplo.',
          '0 <= n < 1024 se lee: n vale 0 o más y además menos de 1024.',
          'return termina la función, así que basta con poner un if detrás de otro.',
          'Si ningún tramo sirve, raise ValueError para todo y avisa: "ese valor no vale".',
        ],
      },
      {
        titulo: 'Antes: ¿es un número entero?',
        codigo: `isinstance(7, int)       # True
isinstance("7", int)     # False: es texto
isinstance(True, int)    # True  (¡sorpresa!)
isinstance(True, bool)   # True

def dia_del_mes(d):
    if isinstance(d, bool):
        raise ValueError("un sí o no no es un día")
    if not isinstance(d, int):
        raise ValueError("el día es un número entero")
    return d`,
        subtitulos: [
          'isinstance pregunta de qué tipo es un dato.',
          '"7" con comillas es un texto, no un número.',
          'Para Python, True y False cuentan como enteros. Si no los quieres, recházalos con bool.',
          'Primero se revisa el tipo y después se miran los rangos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `return "puerto inválido"              # mal: parece una respuesta normal
raise ValueError("puerto inválido")   # bien: es un error de verdad

0 <= "80"     # TypeError: texto y número no se comparan`,
        subtitulos: [
          'El error más común: devolver un texto de error en lugar de lanzarlo.',
          'Comparar un texto con un número da TypeError, no ValueError. Por eso se revisa el tipo primero.',
          'Escribe cada texto exactamente como lo pide el enunciado: una letra distinta ya cuenta como otro texto.',
          'Cuidado con los bordes: <= incluye el número y < lo deja fuera.',
        ],
      },
    ],
    traza: {
      codigo: `def tipo_puerto(n):
    if 0 <= n < 1024:
        return "reservado"
    if 1024 <= n < 49152:
        return "registrado"
    raise ValueError("fuera de los rangos")

a = tipo_puerto(80)
try:
    tipo_puerto(70000)
except ValueError as e:
    print(a, "|", e)`,
      notas: {
        8: 'Llama a la función con el puerto 80. La respuesta se guardará en a.',
        2: '¿El número está entre 0 y 1023?',
        3: 'Sí lo está: devuelve "reservado" y la función termina.',
        9: 'try significa "prueba esto, que puede fallar".',
        10: 'Ahora llama con 70000, un puerto que no existe.',
        4: '¿Está entre 1024 y 49151? Tampoco.',
        6: 'Ningún rango sirvió: lanza ValueError.',
        11: 'except atrapa ese error para que el programa no se caiga.',
        12: 'Enseña el primer resultado y el mensaje del error.',
        fin: 'Fin. El 80 tuvo respuesta y el 70000 dio un error con su explicación.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve tipo_puerto(1024)?',
      expr: 'tipo_puerto(1024)',
      opciones: ['"reservado"', '"registrado"', 'None'],
      correcta: 1,
      porque: [
        '"reservado" llega hasta 1023: el primer if usa < 1024.',
        'Eso es. 1024 <= 1024 es True, así que entra en el segundo tramo.',
        'Hay un tramo para el 1024, y si no lo hubiera saltaría ValueError.',
      ],
    },
    guiado: {
      enunciado: 'Completa **tramo_edad(edad)**: de 0 a 17 es "menor" y de 18 a 129 es "adulto". Un True, un False, un texto o una edad imposible lanzan **ValueError**.',
      codigo: `def tramo_edad(edad):
    if isinstance(edad, ___) or not ___(edad, int):
        raise ValueError("la edad es un número entero")
    if 0 <= edad ___ 18:
        return "menor"
    if 18 <= edad < 130:
        return "adulto"
    ___ ValueError("edad imposible")`,
      huecos: [
        { ok: ['bool'], pista: 'El tipo de True y False.' },
        { ok: ['isinstance'], pista: 'La función que pregunta de qué tipo es un dato.' },
        { ok: ['<'], pista: 'El 18 ya no es menor: no lo incluyas.' },
        { ok: ['raise'], pista: 'La palabra que lanza un error.' },
      ],
      comprueba: 'tramo_edad(0) == "menor" and tramo_edad(17) == "menor" and tramo_edad(18) == "adulto"',
    },
  },

  'bk-2': {
    corto: 'Desarmar una petición',
    min: 10,
    ejemplos: [
      'parsear_peticion("GET /usuarios/42?activo=true&pagina=2 HTTP/1.1")',
      'parsear_peticion("post /login HTTP/1.1")',
      'parsear_peticion("GET /x?flag HTTP/1.1")',
    ],
    video: [
      {
        titulo: 'La idea: una línea con piezas',
        codigo: `GET /zapatos?color=rojo&talla=42 HTTP/1.1
# método:   GET
# ruta:     /zapatos
# query:    color=rojo&talla=42
# versión:  HTTP/1.1`,
        subtitulos: [
          'La primera línea de una petición tiene tres partes separadas por espacios.',
          'La parte del medio es el destino: la ruta y, a veces, un "?" con detalles.',
          'Lo que va tras el "?" es la query: parejas clave=valor unidas con "&".',
          'Un servidor desarma esta línea antes de decidir qué hacer.',
        ],
      },
      {
        titulo: 'Cortar texto: split y partition',
        codigo: `"mover torre a3".split()      # ['mover', 'torre', 'a3']
"  hola   mundo ".split()     # ['hola', 'mundo']
"precio:30".partition(":")    # ('precio', ':', '30')
"precio".partition(":")       # ('precio', '', '')
"mover".upper()               # 'MOVER'`,
        subtitulos: [
          'split() sin nada dentro corta por los espacios y no deja trozos vacíos.',
          'partition corta solo en la primera marca y da siempre tres piezas.',
          'Si la marca no está, las dos últimas piezas quedan vacías: no hay error.',
          'upper() pasa el texto a mayúsculas.',
        ],
      },
      {
        titulo: 'De texto a diccionario',
        codigo: `texto = "color:rojo;talla:42;nuevo"
ficha = {}
for trozo in texto.split(";"):
    clave, _, valor = trozo.partition(":")
    ficha[clave] = valor

# {'color': 'rojo', 'talla': '42', 'nuevo': ''}`,
        subtitulos: [
          'Primero se corta en parejas y luego cada pareja en clave y valor.',
          'El guion bajo es una caja para la pieza que no te importa: la propia marca.',
          'Una palabra sin marca queda con el valor vacío.',
          'En la query las marcas son "&" entre parejas y "=" dentro de cada una.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `"".split(";")            # ['']   ¡un trozo vacío!

if trozo == "":
    continue             # salta al siguiente trozo

if len(partes) != 3:
    raise ValueError("faltan o sobran palabras")`,
        subtitulos: [
          'El error más común: no pensar en el texto vacío. Acabas con una clave "" de más.',
          'continue salta ese trozo y sigue con el siguiente.',
          'Otro error: repartir las piezas sin contar antes cuántas hay.',
          'Todo lo que llega de fuera puede venir roto: compruébalo y responde con un error claro.',
        ],
      },
    ],
    traza: {
      codigo: `def leer_orden(linea):
    partes = linea.strip().split()
    if len(partes) != 2:
        raise ValueError("faltan o sobran palabras")
    accion, extras = partes
    ficha = {}
    for trozo in extras.split(";"):
        clave, _, valor = trozo.partition(":")
        ficha[clave] = valor
    return accion.upper(), ficha

print(leer_orden("  pintar color:azul;capas:2 "))`,
      notas: {
        12: 'Llama a leer_orden con una línea que tiene espacios de más.',
        2: 'strip quita los espacios de los bordes y split corta en palabras.',
        3: '¿Hay exactamente dos palabras? Sí, así que sigue.',
        5: 'Reparte las dos palabras en accion y extras.',
        6: 'Prepara un diccionario vacío.',
        7: 'El for toma el siguiente trozo de extras. Si no quedan, sale.',
        8: 'Corta el trozo en clave y valor por los dos puntos.',
        9: 'Guarda la pareja en el diccionario.',
        10: 'Devuelve la acción en mayúsculas y la ficha.',
        fin: 'Fin. Una línea de texto se convirtió en datos fáciles de usar.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve leer_orden("ver zoom")?',
      expr: 'leer_orden("ver zoom")',
      opciones: ['("VER", {})', '("VER", {"zoom": ""})', '("ver", {"zoom": ""})'],
      correcta: 1,
      porque: [
        '"zoom" no tiene marca, pero igual se guarda como clave.',
        'Eso es. Sin ":" la clave es "zoom" y el valor queda vacío.',
        'La acción pasa por upper(), así que sale en mayúsculas.',
      ],
    },
    guiado: {
      enunciado: 'Completa **leer_mensaje(linea)**. Una línea como "aviso hora-5,sala-b" tiene un tipo y unos datos. Devuelve el tipo en mayúsculas y los datos en un diccionario.',
      codigo: `def leer_mensaje(linea):
    partes = linea.split()
    if len(partes) != ___:
        raise ___("el mensaje necesita dos partes")
    tipo, extras = partes
    datos = {}
    for trozo in extras.split(___):
        clave, _, valor = trozo.___("-")
        datos[clave] = valor
    return {"tipo": tipo.___(), "datos": datos}`,
      huecos: [
        { ok: ['2'], pista: 'Cuenta las partes: el tipo y los datos.' },
        { ok: ['ValueError'], pista: 'El error de "este valor no vale".' },
        { ok: ['","', "','"], pista: 'La marca que separa una pareja de otra, entre comillas.' },
        { ok: ['partition'], pista: 'El método que corta en tres piezas.' },
        { ok: ['upper'], pista: 'El método que pasa a mayúsculas.' },
      ],
      comprueba: 'leer_mensaje("aviso hora-5,sala-b") == {"tipo": "AVISO", "datos": {"hora": "5", "sala": "b"}}',
    },
  },

  'bk-3': {
    corto: 'Validar lo que llega',
    min: 12,
    ejemplos: [
      'validar_usuario({"nombre": "Ana", "email": "ana@correo.com", "edad": 30})',
      'validar_usuario({"nombre": "   ", "email": "ana", "edad": True})',
      'validar_usuario({})',
    ],
    video: [
      {
        titulo: 'La idea: el portero',
        codigo: `pedido = {"plato": "", "mesa": -3}

errores = {}
errores["plato"] = "elige un plato"
errores["mesa"] = "las mesas empiezan en 1"
# si todo está bien, errores se queda en {}`,
        subtitulos: [
          'Antes de usar un dato que viene de fuera, un portero lo revisa.',
          'Cada problema se apunta en un diccionario: el campo y qué le pasa.',
          'Un diccionario vacío significa "todo correcto".',
          'Se apuntan todos los problemas a la vez. Así quien pide los arregla de una.',
        ],
      },
      {
        titulo: 'Primero el tipo, luego el valor',
        codigo: `titulo = datos.get("titulo")      # None si no viene
if not isinstance(titulo, str):
    errores["titulo"] = "debe ser texto"
elif titulo.strip() == "":
    errores["titulo"] = "está en blanco"`,
        subtitulos: [
          'get no falla si el campo no existe: devuelve None.',
          'None no es texto, así que un campo ausente también cae en el error.',
          'strip quita los espacios de los bordes: "   " se queda en "".',
          'elif solo mira el valor cuando el tipo ya está bien.',
        ],
      },
      {
        titulo: 'Contar, partir y revisar números',
        codigo: `ref = "cocina/olla-grande"
ref.count("/")             # 1
ref.split("/")             # ['cocina', 'olla-grande']
"-" in ref.split("/")[1]   # True: hay guion detrás

isinstance(True, int)      # True, ¡cuidado!
1 <= 5 <= 10               # True`,
        subtitulos: [
          'count dice cuántas veces aparece una marca.',
          'split corta por la marca; [1] es lo que queda detrás de la primera.',
          'in pregunta si un texto contiene otro.',
          'True cuenta como entero: si un número no puede ser sí/no, descarta bool aparte.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: sale en el primer problema
if "plato" not in pedido:
    return {"plato": "falta"}

# bien: apunta y sigue revisando
if "plato" not in pedido:
    errores["plato"] = "falta"
# ...las demás reglas...
return errores`,
        subtitulos: [
          'El error más común: hacer return en el primer problema.',
          'El resto de errores queda escondido hasta el siguiente intento.',
          'En una API estos errores suelen viajar con un 400 o un 422.',
        ],
      },
    ],
    traza: {
      codigo: `def revisar_pedido(pedido):
    errores = {}
    mesa = pedido.get("mesa")
    if isinstance(mesa, bool) or not isinstance(mesa, int):
        errores["mesa"] = "debe ser un entero"
    elif mesa < 1:
        errores["mesa"] = "empieza en 1"
    if pedido.get("plato", "") == "":
        errores["plato"] = "falta el plato"
    return errores

print(revisar_pedido({"mesa": 0}))`,
      notas: {
        12: 'Llega un pedido con la mesa 0 y sin plato.',
        2: 'Empieza sin errores.',
        3: 'Saca la mesa del pedido.',
        4: '¿No es un entero? 0 sí lo es, así que no entra.',
        6: 'El tipo está bien. ¿El valor es menor que 1? Sí.',
        7: 'Apunta el problema de la mesa. No sale: sigue revisando.',
        8: 'No hay plato: get devuelve el texto vacío que le diste.',
        9: 'Apunta también el problema del plato.',
        10: 'Devuelve todos los errores juntos.',
        fin: 'Fin. Dos problemas en una sola respuesta.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve revisar_pedido({"mesa": True, "plato": "sopa"})?',
      expr: 'revisar_pedido({"mesa": True, "plato": "sopa"})',
      opciones: ['{}', '{"mesa": "debe ser un entero"}', '{"mesa": "empieza en 1"}'],
      correcta: 1,
      porque: [
        'Pasaría si no se descartara bool: True cuenta como el número 1.',
        'Eso es. El primer if descarta True antes de mirar el valor.',
        'No llega a esa regla: el primer if ya apuntó el error y elif se salta.',
      ],
    },
    guiado: {
      enunciado: 'Completa **revisar_reserva(datos)**: **titular** es un texto con algo escrito, **sala** es un texto con un solo guion (como "2-14") y **personas** es un entero (no vale True ni False). Devuelve todos los errores.',
      codigo: `def revisar_reserva(datos):
    errores = ___
    titular = datos.___("titular")
    if not isinstance(titular, str) or not titular.___():
        errores["titular"] = "falta el titular"
    sala = datos.get("sala")
    if not isinstance(sala, str) or sala.___("-") != 1:
        errores["sala"] = "formato: planta-número"
    personas = datos.get("personas")
    if not isinstance(personas, int) or isinstance(personas, ___):
        errores["personas"] = "debe ser un entero"
    return errores`,
      huecos: [
        { ok: ['{}', 'dict()'], pista: 'Un diccionario vacío.' },
        { ok: ['get'], pista: 'El método que no falla si el campo falta.' },
        { ok: ['strip'], pista: 'El método que quita los espacios de los bordes.' },
        { ok: ['count'], pista: 'El método que dice cuántas veces aparece algo.' },
        { ok: ['bool'], pista: 'El tipo de True y False.' },
      ],
      comprueba: 'revisar_reserva({"titular": "Eva", "sala": "2-14", "personas": 4}) == {} and set(revisar_reserva({"titular": "  ", "sala": "214", "personas": True})) == {"titular", "sala", "personas"}',
    },
  },

  'bk-4': {
    corto: 'Paginar una lista',
    min: 10,
    ejemplos: ['paginar(list(range(1, 26)), 2, 10)', 'paginar(list(range(1, 26)), 3, 10)', 'paginar([], 1, 10)'],
    video: [
      {
        titulo: 'La idea: un álbum por hojas',
        codigo: `fotos:    0 1 2 | 3 4 5 | 6
hoja 1:   posiciones 0, 1, 2
hoja 2:   posiciones 3, 4, 5
hoja 3:   posición 6 (la última no se llena)`,
        subtitulos: [
          'Un álbum no enseña todas las fotos de golpe: va por hojas.',
          'Las hojas se cuentan desde 1, pero las posiciones de una lista desde 0.',
          'Para llegar a una hoja hay que saltarse todas las anteriores.',
          'Las APIs hacen lo mismo para no mandar un millón de filas.',
        ],
      },
      {
        titulo: 'Cortar el trozo',
        codigo: `letras = ["a", "b", "c", "d", "e", "f", "g"]
hoja = 2
por_hoja = 3
desde = (hoja - 1) * por_hoja     # 3
letras[desde:desde + por_hoja]    # ['d', 'e', 'f']
letras[30:33]                     # []  sin error`,
        subtitulos: [
          'Antes de la hoja 2 hay una hoja entera: se saltan (2 - 1) * 3 letras.',
          'lista[a:b] da lo que hay desde a hasta justo antes de b.',
          'Si te pasas del final, Python devuelve una lista vacía.',
        ],
      },
      {
        titulo: '¿Cuántas hojas hay?',
        codigo: `import math
7 / 3              # 2.33...
7 // 3             # 2   se deja una fuera
math.ceil(7 / 3)   # 3
math.ceil(6 / 3)   # 2
math.ceil(0 / 3)   # 0

hay_otra = hoja < total_hojas`,
        subtitulos: [
          'Si sobra aunque sea una foto, hace falta una hoja más.',
          'math.ceil redondea hacia arriba. Antes hay que escribir import math.',
          'Hay otra hoja si estás en una menor que el total.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `desde = (-1 - 1) * 3           # -6
letras[-6:-3]                  # ['b', 'c', 'd']  ¡sin sentido!

if hoja < 1:
    raise ValueError("las hojas empiezan en 1")`,
        subtitulos: [
          'El error más común: no revisar los números que te piden.',
          'Con negativos, Python cuenta desde el final y devuelve datos raros sin quejarse.',
          'También se pone un máximo por hoja: si no, alguien pide un millón y tumba tu servidor.',
          'La respuesta de tu API debe usar exactamente los nombres que prometiste.',
        ],
      },
    ],
    traza: {
      codigo: `import math
fotos = ["f1", "f2", "f3", "f4", "f5"]
hoja = 3
por_hoja = 2
desde = (hoja - 1) * por_hoja
trozo = fotos[desde:desde + por_hoja]
total_hojas = math.ceil(len(fotos) / por_hoja)
hay_otra = hoja < total_hojas
print(trozo, total_hojas, hay_otra)`,
      notas: {
        1: 'Trae las herramientas de matemáticas.',
        2: 'Cinco fotos.',
        3: 'Queremos la hoja número 3.',
        4: 'Caben dos fotos en cada hoja.',
        5: 'Antes hay dos hojas llenas: se saltan 4 fotos.',
        6: 'Corta desde la posición 4. Solo queda una foto, y no da error.',
        7: '5 entre 2 son 2.5: redondeado hacia arriba, 3 hojas.',
        8: '¿La 3 es menor que 3? No: no hay más.',
        9: 'Enseña el trozo, las hojas totales y si queda otra.',
        fin: 'Fin. La última hoja salió con una sola foto.',
      },
    },
    quiz: {
      pregunta: 'Con las mismas fotos, 2 por hoja, ¿qué sale en la hoja 2?',
      expr: 'fotos[(2 - 1) * por_hoja:(2 - 1) * por_hoja + por_hoja]',
      opciones: ['["f2", "f3"]', '["f3", "f4"]', '["f4", "f5"]'],
      correcta: 1,
      porque: [
        'Eso sería empezar en la posición 1, y hay que saltar una hoja entera: 2 fotos.',
        'Eso es. Se saltan 2 y se toman las 2 siguientes.',
        'Eso saldría saltando 3 fotos. Se saltan (2 - 1) * 2.',
      ],
    },
    guiado: {
      enunciado: 'Completa **mostrar_catalogo(libros, estante, por_estante)**: da los libros de un estante, cuántos estantes hacen falta y si quedan más. Si el estante es menor que 1, o caben menos de 1 o más de 20, lanza **ValueError**.',
      codigo: `import math

def mostrar_catalogo(libros, estante=1, por_estante=4):
    if estante < 1 or not 1 <= por_estante <= 20:
        ___ ValueError("números fuera de rango")
    desde = (estante ___ 1) * por_estante
    cuantos = math.___(len(libros) / por_estante)
    return {
        "libros": libros[desde:desde ___ por_estante],
        "estantes": cuantos,
        "quedan": estante ___ cuantos,
    }`,
      huecos: [
        { ok: ['raise'], pista: 'La palabra que lanza un error.' },
        { ok: ['-'], pista: 'Se saltan los estantes anteriores: uno menos que el que pides.' },
        { ok: ['ceil'], pista: 'La función que redondea hacia arriba.' },
        { ok: ['+'], pista: 'El corte termina tantos libros después como caben.' },
        { ok: ['<'], pista: 'Quedan más si este estante es menor que el total.' },
      ],
      comprueba: 'mostrar_catalogo(list(range(9)), 3, 4) == {"libros": [8], "estantes": 3, "quedan": False} and mostrar_catalogo(list(range(9)))["quedan"] is True',
    },
  },

  'bk-5': {
    corto: 'Limitar peticiones',
    min: 15,
    ejemplos: [
      '(lim := LimitadorTasa(2, 10)).permitir("ana", 0)',
      'lim.permitir("ana", 1)',
      'lim.permitir("ana", 2)',
      'lim.permitir("ana", 10)',
    ],
    video: [
      {
        titulo: 'La idea: un turno limitado',
        codigo: `# máximo 2 cafés cada 60 segundos, por persona
# t=0    Eva pide  -> sí
# t=20   Eva pide  -> sí
# t=30   Eva pide  -> no, ya lleva 2
# t=30   Leo pide  -> sí, él tiene su cuenta
# t=60   Eva pide  -> sí, el de t=0 ya es viejo`,
        subtitulos: [
          'Si alguien pide sin parar, el servidor se ahoga. Por eso se pone un límite.',
          'La ventana es deslizante: solo cuenta lo ocurrido en los últimos segundos.',
          'Cada cliente lleva su propia cuenta.',
          'En una API, al que se pasa se le responde 429: demasiadas peticiones.',
        ],
      },
      {
        titulo: 'Un cuaderno por persona',
        codigo: `class Cuaderno:
    def __init__(self):
        self.notas = {}

    def apuntar(self, persona, momento):
        if persona not in self.notas:
            self.notas[persona] = []
        self.notas[persona].append(momento)`,
        subtitulos: [
          'Una clase puede recordar cosas entre una llamada y otra.',
          'self.notas es un diccionario: cada persona tiene su lista de momentos.',
          'La primera vez que aparece alguien se le crea una lista vacía.',
          'append añade al final, así que lo más antiguo queda primero.',
        ],
      },
      {
        titulo: 'Tirar lo viejo y contar',
        codigo: `momentos = [0, 4, 11]
ahora = 14

momentos = [m for m in momentos if ahora - m < 10]
momentos          # [11]   el 0 y el 4 ya son viejos
len(momentos)     # 1`,
        subtitulos: [
          'La edad de una nota es ahora menos el momento en que se apuntó.',
          'Se quedan solo las que tienen una edad menor que la ventana.',
          'Con edad 10 justa, ya está fuera.',
          'len dice cuántas quedan. Guarda la lista limpia de vuelta en su sitio.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: apunta primero y pregunta después
cola.append(persona)
if len(cola) > aforo:
    return False          # se quedó apuntado igual

# bien: pregunta primero
if len(cola) >= aforo:
    return False
cola.append(persona)
return True`,
        subtitulos: [
          'El error más común: contar también a los rechazados.',
          'Primero mira si cabe. Solo si cabe, apúntalo.',
          'La hora llega como dato (ahora). No uses el reloj: así puedes probarlo cuando quieras.',
        ],
      },
    ],
    traza: {
      codigo: `class Visitas:
    def __init__(self, minutos):
        self.minutos = minutos
        self.notas = {}

    def apuntar(self, persona, ahora):
        recientes = [ahora]
        for m in self.notas.get(persona, []):
            if ahora - m < self.minutos:
                recientes.append(m)
        self.notas[persona] = recientes
        return len(recientes)

v = Visitas(10)
a = v.apuntar("Eva", 0)
b = v.apuntar("Eva", 5)
c = v.apuntar("Eva", 12)
print(a, b, c)`,
      notas: {
        14: 'Crea el contador con una ventana de 10 minutos.',
        3: 'Guarda en el objeto cuánto dura la ventana.',
        4: 'Cuaderno vacío: todavía no hay nadie.',
        15: 'Eva entra en el minuto 0.',
        7: 'Empieza la lista nueva con la visita de ahora.',
        8: 'Mira una por una las visitas anteriores. Si no quedan, sale.',
        9: '¿Esa visita sigue dentro de la ventana?',
        10: 'Sí: se conserva. Las viejas no pasan por aquí.',
        11: 'Guarda la lista limpia en el cuaderno.',
        12: 'Devuelve cuántas visitas recientes tiene.',
        16: 'Eva vuelve en el minuto 5.',
        17: 'Y otra vez en el minuto 12. La del minuto 0 ya es vieja.',
        18: 'Enseña los tres recuentos.',
        fin: 'Fin. Salió 1 2 2: la visita más antigua dejó de contar.',
      },
    },
    quiz: {
      pregunta: 'La ventana es de 10 y ahora es 18. De los momentos 3, 8 y 14, ¿cuáles siguen contando?',
      expr: '[m for m in [3, 8, 14] if 18 - m < 10]',
      opciones: ['[8, 14]', '[14]', '[3, 8, 14]'],
      correcta: 1,
      porque: [
        'El 8 tiene edad 10 justa, y solo cuentan las edades menores que 10.',
        'Eso es. Solo el 14 tiene menos de 10 de edad.',
        'Las viejas se descartan: el 3 ya tiene edad 15.',
      ],
    },
    guiado: {
      enunciado: 'Completa dos piezas. **Sala**: cada sala admite como mucho **aforo** personas, y a quien no cabe no se le apunta. **vigentes**: se queda con los momentos que duran todavía.',
      codigo: `class Sala:
    def __init__(self, aforo):
        self.aforo = aforo
        self.dentro = ___

    def entrar(self, sala, persona):
        lista = self.dentro.setdefault(sala, [])
        if ___(lista) >= self.aforo:
            return ___
        lista.___(persona)
        return True

def vigentes(momentos, ahora, duracion):
    return [m for m in momentos if ahora - m ___ duracion]`,
      huecos: [
        { ok: ['{}', 'dict()'], pista: 'Un diccionario vacío: una lista por sala.' },
        { ok: ['len'], pista: 'La función que cuenta los elementos.' },
        { ok: ['False'], pista: 'La respuesta es "no puedes".' },
        { ok: ['append'], pista: 'El método que añade al final de una lista.' },
        { ok: ['<'], pista: 'Siguen vigentes si su edad es menor que la duración.' },
      ],
      comprueba: '(s := Sala(1)).entrar("A", "x") is True and s.entrar("A", "y") is False and s.entrar("B", "y") is True and vigentes([0, 5], 10, 10) == [5]',
    },
  },

  'bk-6': {
    corto: 'Tu propia API REST',
    min: 20,
    ejemplos: [
      '(api := Api()).manejar("POST", "/tareas", {"titulo": "Comprar pan"})',
      'api.manejar("GET", "/tareas/1")',
      'api.manejar("PATCH", "/tareas")',
      'api.manejar("DELETE", "/tareas/1")',
    ],
    video: [
      {
        titulo: 'La idea: un mostrador con reglas',
        codigo: `POST   /libros      # crea uno       -> 201
GET    /libros      # lista todos    -> 200
GET    /libros/7    # uno solo       -> 200
PUT    /libros/7    # cambia uno     -> 200
DELETE /libros/7    # borra uno      -> 204`,
        subtitulos: [
          'En REST la ruta dice sobre qué cosa y el método dice qué hacer con ella.',
          'La respuesta son dos datos juntos: un código y un cuerpo.',
          '201 significa "creado". 204 significa "hecho y no te mando nada": el cuerpo es None.',
          'Una ruta sin número habla de la lista; con número, de un elemento.',
        ],
      },
      {
        titulo: 'Partir la ruta',
        codigo: `"/libros/7".strip("/").split("/")    # ['libros', '7']
"/libros".strip("/").split("/")      # ['libros']
"/".strip("/").split("/")            # ['']

try:
    numero = int("abc")
except ValueError:
    print("eso no es un número")`,
        subtitulos: [
          'strip("/") quita las barras de los bordes y split("/") corta en trozos.',
          'El primer trozo dice el recurso. Cuántos trozos hay dice si es la lista o un elemento.',
          'Con más trozos de los esperados, la ruta no existe.',
          'int convierte texto en número. Si no puede, lanza ValueError: atrápalo.',
        ],
      },
      {
        titulo: 'Guardar y numerar',
        codigo: `class Estante:
    def __init__(self):
        self.libros = {}        # número -> libro
        self.proximo = 1

    def agregar(self, nombre):
        libro = {"id": self.proximo, "nombre": nombre}
        self.libros[self.proximo] = libro
        self.proximo += 1
        return 201, libro

# libros.get(9) -> None     del libros[1] -> borrado`,
        subtitulos: [
          'Un diccionario por número encuentra y borra rápido. list(libros.values()) los da todos.',
          'Usa un contador: si numeras por cuántos hay, tras borrar se repiten números.',
          'Con self, cada objeto tiene sus propios datos.',
          'El cuerpo puede ser None: comprueba que es un diccionario antes de usar get, y revisa el valor.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `GET    /peliculas     # esa ruta no existe          -> 404
PATCH  /libros        # la ruta sí, el método no    -> 405
GET    /libros/abc    # el número está mal escrito  -> 400
GET    /libros/99     # no hay libro 99             -> 404
PUT    /libros/1      # llega un dato que no vale   -> 400`,
        subtitulos: [
          'El error más común: responder 404 a todo.',
          '405 quiere decir: esa dirección existe, pero así no se usa.',
          'Revisa en orden: ruta, método, número, si existe y, al final, los datos.',
          'En equipos grandes, cada paso va en su propia función para que se entienda.',
        ],
      },
    ],
    traza: {
      codigo: `libros = {1: "Momo", 2: "Dune"}

def atender(metodo, ruta):
    partes = ruta.strip("/").split("/")
    if partes[0] != "libros" or len(partes) != 2:
        return 404, "ruta desconocida"
    if metodo != "GET":
        return 405, "método no permitido"
    numero = int(partes[1])
    if numero not in libros:
        return 404, "no hay ese libro"
    return 200, libros[numero]

print(atender("GET", "/libros/2"))
print(atender("PATCH", "/libros/2"))`,
      notas: {
        1: 'Los libros guardados, cada uno con su número.',
        14: 'Llega un GET pidiendo el libro 2.',
        4: 'Corta la ruta en trozos.',
        5: '¿La ruta es desconocida? Es /libros/algo, así que vale.',
        7: '¿El método no está permitido?',
        8: 'PATCH no se admite aquí: responde 405.',
        9: 'El método era GET. Convierte el texto "2" en el número 2.',
        10: '¿No existe ese libro?',
        12: 'Existe: responde 200 con el libro.',
        15: 'Ahora llega un PATCH a la misma ruta.',
        fin: 'Fin. La misma ruta dio 200 o 405 según el método.',
      },
    },
    quiz: {
      pregunta: '¿Qué código devuelve atender("GET", "/libros/9")?',
      expr: 'atender("GET", "/libros/9")[0]',
      opciones: ['200', '404', '405'],
      correcta: 1,
      porque: [
        '200 sería si el libro 9 existiera.',
        'Eso es. La ruta y el método están bien, pero ese libro no existe.',
        '405 es para un método que no se admite, y GET sí se admite.',
      ],
    },
    guiado: {
      enunciado: 'Completa una API de **libros** que sabe crear (POST /libros), ver y borrar (GET y DELETE /libros/número).',
      codigo: `class Estante:
    def __init__(self):
        self.libros = {}
        self.proximo = 1

    def pedir(self, metodo, ruta, datos=None):
        partes = ruta.strip("/").split(___)
        if partes[0] != "libros" or len(partes) > 2:
            return ___, "ruta desconocida"
        if len(partes) == 1:
            if metodo != "POST":
                return ___, "método no permitido"
            libro = {"id": self.proximo, "nombre": datos["nombre"]}
            self.libros[self.proximo] = libro
            self.proximo ___ 1
            return ___, libro
        if metodo not in ("GET", "DELETE"):
            return 405, "método no permitido"
        numero = int(partes[1])
        if numero not in self.libros:
            return 404, "no existe"
        if metodo == "DELETE":
            ___ self.libros[numero]
            return ___, None
        return 200, self.libros[numero]`,
      huecos: [
        { ok: ['"/"'], pista: 'La marca que separa los trozos de una ruta, entre comillas.' },
        { ok: ['404'], pista: 'El código de "no existe".' },
        { ok: ['405'], pista: 'El código de "así no se usa".' },
        { ok: ['+='], pista: 'Dos signos que suman a lo que ya había.' },
        { ok: ['201'], pista: 'El código de "creado".' },
        { ok: ['del'], pista: 'La palabra que borra una entrada de un diccionario.' },
        { ok: ['204'], pista: 'El código de "hecho, sin cuerpo".' },
      ],
      comprueba: '(e := Estante()).pedir("POST", "/libros", {"nombre": "Momo"})[0] == 201 and e.pedir("PATCH", "/libros")[0] == 405 and e.pedir("GET", "/peliculas")[0] == 404 and e.pedir("DELETE", "/libros/1") == (204, None) and e.pedir("GET", "/libros/1")[0] == 404',
    },
  },

  'bk-7': {
    corto: 'SQL sin inyección',
    min: 18,
    ejemplos: [
      '(repo := RepositorioUsuarios(sqlite3.connect(":memory:"))).crear("Ana", "ana@x.com")',
      'repo.buscar_por_email("ana@x.com")',
      'repo.listar()',
    ],
    video: [
      {
        titulo: 'La idea: un archivador con reglas',
        codigo: `CREATE TABLE IF NOT EXISTS libros (
    id INTEGER PRIMARY KEY,
    titulo TEXT NOT NULL,
    isbn TEXT NOT NULL UNIQUE
);`,
        subtitulos: [
          'Una tabla es un archivador: cada fila es una ficha y cada columna un dato.',
          'PRIMARY KEY numera sola cada fila. NOT NULL prohíbe dejar el dato vacío.',
          'UNIQUE prohíbe repetir: la propia base vigila la regla.',
          'IF NOT EXISTS la crea solo si no está. Un repositorio es una clase que guarda todo este SQL.',
        ],
      },
      {
        titulo: 'Preguntar con ?',
        codigo: `con.execute("INSERT INTO libros (titulo, isbn) VALUES (?, ?)", (titulo, isbn))
con.commit()

cur = con.execute("SELECT id, titulo FROM libros WHERE isbn = ?", (isbn,))
fila = cur.fetchone()     # (1, 'Momo')  o  None`,
        subtitulos: [
          'Cada ? es un hueco. Los datos viajan aparte, en una tupla.',
          'Con un solo dato la tupla lleva coma: (isbn,).',
          'fetchone da una fila, o None si no hay ninguna.',
          'commit deja los cambios guardados.',
        ],
      },
      {
        titulo: 'Lista, número nuevo y repetidos',
        codigo: `cur.lastrowid       # el número de la fila recién creada

filas = con.execute("SELECT titulo FROM libros ORDER BY titulo").fetchall()
[{"titulo": f[0]} for f in filas]    # [] si no hay nada

try:
    guardar_libro()
except sqlite3.IntegrityError:
    raise ValueError("ese libro ya está")`,
        subtitulos: [
          'lastrowid te dice qué número le tocó a lo que acabas de insertar.',
          'fetchall da todas las filas y ORDER BY las ordena.',
          'Cada fila es una tupla: puedes convertirla en un diccionario.',
          'Si se rompe un UNIQUE, salta IntegrityError. Tradúcelo a un error que tu programa entienda.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: el texto del usuario se vuelve parte de la orden
con.execute(f"SELECT * FROM libros WHERE isbn = '{isbn}'")
# si isbn es  ' OR '1'='1   salen TODOS los libros

# bien: el dato viaja aparte
con.execute("SELECT * FROM libros WHERE isbn = ?", (isbn,))`,
        subtitulos: [
          'El error más común: construir la consulta pegando texto.',
          'Eso se llama inyección SQL: con ella te leen o borran la base de datos.',
          'Con ? el texto es solo un dato, escriba lo que escriba la persona.',
        ],
      },
    ],
    traza: {
      codigo: `import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE libros (id INTEGER PRIMARY KEY, isbn TEXT UNIQUE)")
cur = con.execute("INSERT INTO libros (isbn) VALUES (?)", ("A1",))
nuevo = cur.lastrowid
try:
    con.execute("INSERT INTO libros (isbn) VALUES (?)", ("A1",))
except sqlite3.IntegrityError:
    print("repetido")
fila = con.execute("SELECT id, isbn FROM libros WHERE isbn = ?", ("A1",)).fetchone()
print(nuevo, fila)`,
      notas: {
        1: 'Trae la base de datos que viene con Python.',
        2: 'Abre una base en memoria, perfecta para probar.',
        3: 'Crea la tabla. El isbn no se puede repetir.',
        4: 'Inserta un libro. El dato va aparte del SQL.',
        5: 'Guarda el número que le tocó a la fila.',
        6: 'Prueba algo que puede fallar.',
        7: 'Intenta insertar el mismo isbn otra vez: la base se niega.',
        8: 'Atrapa el error de "regla rota".',
        9: 'Avisa de que estaba repetido.',
        10: 'Busca el libro por su isbn y toma una fila.',
        11: 'Enseña el número y la fila encontrada.',
        fin: 'Fin. Solo hay un libro: la base rechazó la copia.',
      },
    },
    quiz: {
      pregunta: 'Si alguien busca con ? el texto  \' OR \'1\'=\'1  como isbn, ¿qué sale con fetchone?',
      expr: 'con.execute("SELECT id, isbn FROM libros WHERE isbn = ?", ("\' OR \'1\'=\'1",)).fetchone()',
      opciones: ['None', '(1, "A1")', '[]'],
      correcta: 0,
      porque: [
        'Eso es. Se busca un isbn que sea justo ese texto raro, y no existe.',
        'Eso pasaría pegando el texto dentro del SQL. Con ? no es una orden.',
        'fetchone da una fila o None; las listas las da fetchall.',
      ],
    },
    guiado: {
      enunciado: 'Completa un repositorio de **libros**: crea la tabla, agrega (si el isbn se repite, **ValueError**), busca por isbn y lista todos en orden.',
      codigo: `import sqlite3

class RepositorioLibros:
    def __init__(self, con):
        self.con = con
        self.con.execute("CREATE TABLE ___ NOT EXISTS libros (id INTEGER PRIMARY KEY, titulo TEXT NOT NULL, isbn TEXT NOT NULL ___)")

    def agregar(self, titulo, isbn):
        try:
            cur = self.con.execute("INSERT INTO libros (titulo, isbn) VALUES (___, ___)", (titulo, isbn))
            self.con.commit()
        except sqlite3.___:
            raise ValueError("isbn repetido")
        return cur.___

    def titulo_de(self, isbn):
        fila = self.con.execute("SELECT titulo FROM libros WHERE isbn = ?", (isbn___)).fetchone()
        return None if fila is None else fila[0]

    def todos(self):
        filas = self.con.execute("SELECT id, titulo FROM libros ___ BY id").fetchall()
        return [{"id": f[0], "titulo": f[1]} for f in filas]`,
      huecos: [
        { ok: ['IF', 'if'], pista: 'La palabra "si" en inglés.' },
        { ok: ['UNIQUE', 'unique'], pista: 'La regla de "sin repetidos".' },
        { ok: ['?'], pista: 'El hueco de SQL para un dato.' },
        { ok: ['?'], pista: 'Otro dato, otro hueco igual.' },
        { ok: ['IntegrityError'], pista: 'El error de "regla de la tabla rota".' },
        { ok: ['lastrowid'], pista: 'El número de la última fila insertada.' },
        { ok: [','], pista: 'Lo que convierte un solo dato entre paréntesis en una tupla.' },
        { ok: ['ORDER', 'order'], pista: '"Ordenar" en SQL.' },
      ],
      comprueba: '(r := RepositorioLibros(sqlite3.connect(":memory:"))).agregar("Momo", "A1") == 1 and r.titulo_de("A1") == "Momo" and r.titulo_de("zz") is None and r.todos() == [{"id": 1, "titulo": "Momo"}]',
    },
  },
};
