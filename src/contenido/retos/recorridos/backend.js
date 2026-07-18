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
};
