// El recorrido "Mira → Entiende → Practica guiado" de El oficio del programador (of-1 a of-12).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.
// En Python, los pasos salen de ejecutar el código (npm run trazas). En texto, Markdown y YAML van a mano.

module.exports = {
  'of-1': {
    corto: 'Leer JSON sin sustos',
    min: 8,
    ejemplos: [
      'ficha_clima(\'{"ciudad": "Lima", "medidas": {"temperatura": 19}, "avisos": ["niebla"]}\')',
      'ficha_clima(\'{"avisos": null}\')',
      'ficha_clima("<html>Error</html>")',
    ],
    video: [
      {
        titulo: 'La idea: un paquete que llega por correo',
        codigo: `import json

texto = '{"nombre": "Toby", "edad": 3, "chip": null}'
perro = json.loads(texto)

perro["nombre"]   # "Toby"
perro["chip"]     # None: null se convierte en None`,
        subtitulos: [
          'Una API responde con un texto en formato JSON: claves y valores.',
          'json.loads abre el paquete. De un texto saca un diccionario de Python.',
          'null es la forma que tiene JSON de decir "no hay nada". En Python es None.',
          'El paquete lo prepara otro equipo. Comprueba siempre lo que trae.',
        ],
      },
      {
        titulo: 'get: preguntar sin romperse',
        codigo: `perro = {"nombre": "Toby", "peso": 0}

perro["raza"]            # KeyError: el programa se para
perro.get("raza")        # None: no hay, y seguimos
perro.get("raza") or "Sin raza"   # "Sin raza"

perro.get("peso") or 10  # 10  ← ¡cuidado! el peso era 0`,
        subtitulos: [
          'Los corchetes exigen la clave. Si falta, el programa se rompe.',
          'get pregunta con educación: si no está, contesta None.',
          'Con "or" das un valor de repuesto cuando no hay nada.',
          'Ojo: para "or", el 0 también es "nada". Si el 0 es un dato bueno, no uses "or".',
        ],
      },
      {
        titulo: 'Cajas dentro de cajas, y JSON roto',
        codigo: `perro = {"nombre": "Toby", "dueno": None}

dueno = perro.get("dueno") or {}   # una caja vacía
dueno.get("telefono")              # None, sin romperse

try:
    json.loads("Servicio en obras")
except json.JSONDecodeError:
    print("eso no era JSON")`,
        subtitulos: [
          'A veces un dato está dentro de otro. Si la caja de fuera es None, no puedes mirar dentro.',
          'El truco: "or {}" cambia la nada por un diccionario vacío. A un diccionario vacío sí se le puede preguntar.',
          'Cuando un servidor falla, puede mandar una página web en lugar de JSON.',
          'try y except atrapan ese caso para que tu programa siga en pie.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `perro = {"vacunas": None}

perro.get("vacunas", [])     # None: la clave SÍ está
len(perro.get("vacunas", []))   # TypeError

perro.get("vacunas") or []   # []
len(perro.get("vacunas") or [])   # 0`,
        subtitulos: [
          'El error más común: creer que get("clave", valor) cubre también el null.',
          'Ese segundo valor solo se usa si la clave falta. Si está y vale None, devuelve None.',
          'Con "or []" cubres los dos casos: falta o es None.',
        ],
      },
    ],
    traza: {
      codigo: `import json

texto = '{"nombre": "Toby", "peso": 0, "dueno": null}'
perro = json.loads(texto)
raza = perro.get("raza") or "Sin raza"
peso = perro.get("peso")
dueno = perro.get("dueno") or {}
telefono = dueno.get("telefono")
print(raza, peso, telefono)`,
      notas: {
        1: 'Trae el módulo que sabe leer JSON.',
        3: 'Este es el texto que respondió la API. Todavía es solo texto.',
        4: 'json.loads lo convierte en un diccionario. null pasa a ser None.',
        5: 'La clave "raza" no existe: get da None y "or" pone el repuesto.',
        6: 'El peso es 0 y se queda en 0, porque aquí no usamos "or".',
        7: 'dueno valía None. Con "or {}" tenemos una caja vacía.',
        8: 'Preguntar a una caja vacía da None, no un error.',
        9: 'Enseña los tres datos. Nada se ha roto.',
        fin: 'Fin. Faltaban dos datos y el programa siguió funcionando.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale perro.get("peso") or 5?',
      expr: 'perro.get("peso") or 5',
      opciones: ['0', '5', 'None'],
      correcta: 1,
      porque: [
        'El peso es 0, pero "or" trata el 0 como si no hubiera nada.',
        'Eso es. 0 cuenta como falso, así que "or" devuelve el 5. Por eso no conviene con números.',
        'La clave existe y vale 0, así que no sale None.',
      ],
    },
    guiado: {
      enunciado: 'Completa **ficha_gato(texto)**: devuelve el nombre ("Sin nombre" si falta o es null) y cuántos juguetes tiene. Si el texto no es JSON, devuelve None.',
      codigo: `import json

def ficha_gato(texto):
    ___:
        gato = json.___(texto)
    except json.JSONDecodeError:
        return None
    juguetes = gato.get("juguetes") ___ []
    return {"nombre": gato.___("nombre") or "Sin nombre", "juguetes": len(juguetes)}`,
      huecos: [
        { ok: ['try'], pista: 'La palabra que significa "prueba esto, que puede fallar".' },
        { ok: ['loads'], pista: 'Convierte un texto JSON en datos. Termina en s, de "string".' },
        { ok: ['or'], pista: 'La palabra que pone un repuesto cuando a la izquierda no hay nada.' },
        { ok: ['get'], pista: 'El método que pregunta por una clave sin romperse.' },
      ],
      comprueba: `ficha_gato('{"juguetes": null}') == {"nombre": "Sin nombre", "juguetes": 0} and ficha_gato("miau") is None`,
    },
  },

  'of-2': {
    corto: 'URL, cabeceras y token',
    min: 8,
    ejemplos: [
      'preparar_peticion("https://api.tienda.com/v1/productos", {"q": "té verde", "marca": None}, {"API_TOKEN": "abc"})',
      'preparar_peticion("https://api.tienda.com/v1/productos", {}, {"API_TOKEN": "abc"})',
    ],
    video: [
      {
        titulo: 'La idea: un sobre bien escrito',
        codigo: `https://cine.ejemplo.com/peliculas?genero=drama&sala=3
└──────── dirección ─────────────┘ └──── filtros ────┘

Accept: application/json
Authorization: Bearer s3cr3t0`,
        subtitulos: [
          'Una petición es como una carta. La URL es la dirección.',
          'Después de la ? van los filtros: clave=valor, separados por &.',
          'Las cabeceras son lo que escribes por fuera del sobre: qué formato quieres y quién eres.',
          'Authorization lleva el token, tu carné para entrar.',
        ],
      },
      {
        titulo: 'urlencode escribe los filtros por ti',
        codigo: `from urllib.parse import urlencode

urlencode({"titulo": "Pan y vino", "sala": 3})
# "titulo=Pan+y+vino&sala=3"

urlencode({"titulo": "Tom & Jerry"})
# "titulo=Tom+%26+Jerry"`,
        subtitulos: [
          'Un espacio, un acento o un & dentro de un valor confundirían al servidor.',
          'urlencode recibe un diccionario y devuelve el texto correcto.',
          'El & del título se convierte en %26. Así nadie lo toma por un separador.',
          'No pone la interrogación: esa la añades tú.',
        ],
      },
      {
        titulo: 'El secreto vive fuera del código',
        codigo: `import os

clave = os.environ.get("CINE_CLAVE")
if not clave:
    raise ValueError("Falta CINE_CLAVE en la configuración")

cabeceras = {"X-Clave": clave}`,
        subtitulos: [
          'os.environ es un diccionario con la configuración de tu máquina: las variables de entorno.',
          'El programa lee ahí el secreto. En el código no aparece nunca.',
          'Si falta, mejor parar enseguida con un mensaje claro que recibir un 401 misterioso.',
          'En el trabajo, un token subido a GitHub se considera robado: hay que cambiarlo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: el secreto en el código y la URL pegada a mano
cabeceras = {"X-Clave": "s3cr3t0"}
url = base + "?titulo=" + titulo

# mal: también quita el 0, que es un valor bueno
{c: v for c, v in filtros.items() if v}

# bien: solo quita lo que no hay
{c: v for c, v in filtros.items() if v is not None}`,
        subtitulos: [
          'El error más común: pegar el texto a mano. Funciona hasta que llega un acento o un &.',
          'Otro clásico: quitar filtros con "if v". El 0 y False también desaparecen.',
          'Para saber si algo falta de verdad, compara con None.',
        ],
      },
    ],
    traza: {
      codigo: `from urllib.parse import urlencode

config = {"CINE_CLAVE": "s3cr3t0"}
clave = config.get("CINE_CLAVE")
if not clave:
    raise ValueError("Falta CINE_CLAVE")
pedido = {"titulo": "Tom & Jerry", "sala": 0, "idioma": None}
limpio = {c: v for c, v in pedido.items() if v is not None}
consulta = urlencode(limpio)
print("https://cine.ejemplo.com/ver?" + consulta)`,
      notas: {
        1: 'Trae urlencode, que viene con Python.',
        3: 'La configuración. En un programa real sería os.environ.',
        4: 'Lee la clave de la configuración.',
        5: '¿Falta la clave? No: seguimos.',
        6: 'Aquí se pararía el programa si faltara.',
        7: 'Lo que pide el usuario. El idioma no lo ha elegido: es None.',
        8: 'Copia solo lo que no es None. El 0 se queda.',
        9: 'Escribe los filtros. El & del título pasa a ser %26.',
        10: 'Une la dirección, la ? y los filtros.',
        fin: 'Fin. La URL está bien escrita y la clave no aparece en ella.',
      },
    },
    quiz: {
      pregunta: '¿Cuántos filtros quedan en limpio?',
      expr: 'len(limpio)',
      opciones: ['1', '2', '3'],
      correcta: 1,
      porque: [
        'Quedaría uno si también se quitara el 0. Pero solo se quitan los None.',
        'Eso es: el título y la sala 0. El idioma era None.',
        'El idioma vale None, así que no pasa el filtro.',
      ],
    },
    guiado: {
      enunciado: 'Completa **ver_sala(sala, config)**: devuelve la URL con la sala y la cabecera con la clave. Sin clave, lanza ValueError.',
      codigo: `from urllib.parse import urlencode

def ver_sala(sala, config):
    clave = config.___("CINE_CLAVE")
    if ___ clave:
        ___ ValueError("Falta CINE_CLAVE")
    consulta = ___({"sala": sala})
    return "https://cine.ejemplo.com/ver?" + consulta, {"X-Clave": clave}`,
      huecos: [
        { ok: ['get'], pista: 'Pregunta por la clave sin romperse si no está.' },
        { ok: ['not'], pista: 'La palabra que da la vuelta a una condición: "si no hay".' },
        { ok: ['raise'], pista: 'La palabra para lanzar un error.' },
        { ok: ['urlencode'], pista: 'La función que importamos arriba.' },
      ],
      comprueba: 'ver_sala("A & B", {"CINE_CLAVE": "k"}) == ("https://cine.ejemplo.com/ver?sala=A+%26+B", {"X-Clave": "k"})',
    },
  },

  'of-3': {
    corto: 'Recorrer páginas',
    min: 8,
    ejemplos: [
      'traer_todos(lambda p: {"datos": [p * 10], "siguiente": p + 1 if p < 3 else None})',
      'traer_todos(lambda p: {"datos": [p], "siguiente": p + 1}, 4)',
    ],
    video: [
      {
        titulo: 'La idea: la búsqueda del tesoro',
        codigo: `pista "puerta" → regalo: "moneda", ve a "árbol"
pista "árbol"  → regalo: "anillo", ve a "pozo"
pista "pozo"   → regalo: "llave",  no hay más`,
        subtitulos: [
          'En una búsqueda del tesoro, cada pista te da algo y te dice dónde está la siguiente.',
          'Una API con páginas funciona igual: te da unos datos y te dice cómo seguir.',
          'No puedes adivinar el orden. Tienes que leer cada pista.',
          'Las APIs lo hacen para no mandar miles de datos de golpe.',
        ],
      },
      {
        titulo: 'while: sigue mientras haya pista',
        codigo: `lugar = "puerta"
while lugar is not None:
    pista = mirar(lugar)
    lugar = pista["ve_a"]     # el siguiente, o None`,
        subtitulos: [
          'No sabes cuántas pistas hay, así que usas while: repite mientras se cumpla algo.',
          'mirar es una función que te dan hecha. Tú solo la llamas.',
          'Al final de cada vuelta cambias lugar por el siguiente.',
          'Cuando vale None, el bucle termina.',
        ],
      },
      {
        titulo: 'Juntar listas: extend',
        codigo: `bolsa = ["moneda"]

bolsa.extend(["anillo", "llave"])
# ["moneda", "anillo", "llave"]

otra = ["moneda"]
otra.append(["anillo", "llave"])
# ["moneda", ["anillo", "llave"]]  una lista dentro de otra`,
        subtitulos: [
          'Cada página trae una lista. Tú quieres una sola lista con todo.',
          'extend vacía una bolsa dentro de la otra: añade elemento a elemento.',
          'append mete la bolsa entera. Te queda una lista dentro de otra.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: si dos pistas se señalan entre sí, no acaba nunca
while lugar is not None:
    ...

# bien: un tope de pasos
pasos = 0
while lugar is not None and pasos < 20:
    pasos += 1
    ...`,
        subtitulos: [
          'El error más común: confiar en que la otra parte siempre termina.',
          'Si la API se equivoca, tu programa pediría páginas para siempre.',
          'Cuenta los pasos y pon un tope. "and" exige que se cumplan las dos cosas.',
          'Otro fallo típico: olvidar cambiar lugar dentro del bucle. Repetirías siempre la misma pista.',
        ],
      },
    ],
    traza: {
      codigo: `MAPA = {"puerta": {"premios": ["moneda"], "ve_a": "pozo"},
        "pozo": {"premios": ["anillo", "llave"]}}
bolsa = []
lugar = "puerta"
pasos = 0
while lugar is not None and pasos < 20:
    pista = MAPA[lugar]
    pasos += 1
    bolsa.extend(pista["premios"])
    lugar = pista.get("ve_a")
print(bolsa, "en", pasos, "pasos")`,
      notas: {
        1: 'El mapa: cada lugar tiene premios y dice a dónde ir después.',
        2: 'La segunda parte del mapa. El pozo no dice a dónde ir: es el último.',
        3: 'La bolsa empieza vacía.',
        4: 'El primer lugar.',
        5: 'Contador de pasos, para el tope.',
        6: '¿Queda lugar y no hemos llegado al tope? Entonces, otra vuelta.',
        7: 'Lee la pista de este lugar.',
        8: 'Apunta un paso más.',
        9: 'Añade los premios, uno a uno, a la bolsa.',
        10: 'El siguiente lugar. Si la pista no lo dice, get da None.',
        11: 'Enseña lo que hay en la bolsa.',
        fin: 'Fin. Dos pasos, tres premios y una sola lista.',
      },
    },
    quiz: {
      pregunta: '¿Cuántos elementos tiene bolsa al terminar?',
      expr: 'len(bolsa)',
      opciones: ['2', '3', '20'],
      correcta: 1,
      porque: [
        'Serían 2 con append, que mete cada lista entera. extend añade uno a uno.',
        'Eso es: moneda, anillo y llave.',
        '20 es el tope de pasos. No hizo falta llegar.',
      ],
    },
    guiado: {
      enunciado: 'Completa **vagones(mirar, tope)**: recorre un tren. mirar(n) da {"gente": [...], "detras": otro número o None}. Devuelve la lista de toda la gente.',
      codigo: `def vagones(mirar, tope):
    gente = []
    n = 7
    vistos = 0
    ___ n is not None and vistos < ___:
        vagon = mirar(n)
        vistos += 1
        gente.___(vagon["gente"])
        n = vagon.get("___")
    return gente`,
      huecos: [
        { ok: ['while'], pista: 'El bucle que repite mientras se cumpla una condición.' },
        { ok: ['tope'], pista: 'El número máximo de vagones que recibes como parámetro.' },
        { ok: ['extend'], pista: 'Añade los elementos de otra lista, uno a uno.' },
        { ok: ['detras'], pista: 'La clave que dice cuál es el próximo vagón.' },
      ],
      comprueba: 'vagones(lambda n: {7: {"gente": ["Ana"], "detras": 2}, 2: {"gente": ["Leo", "Eva"]}}[n], 9) == ["Ana", "Leo", "Eva"]',
    },
  },

  'of-4': {
    corto: 'Reintentos con cabeza',
    min: 9,
    ejemplos: [
      'pedir_con_reintentos(lambda url: {"estado": 404, "cabeceras": {}, "datos": []}, "https://api.ejemplo.com/x", print)',
      'pedir_con_reintentos(lambda url: {"estado": 503, "cabeceras": {}, "datos": []}, "https://api.ejemplo.com/x", print)',
    ],
    video: [
      {
        titulo: 'La idea: llamar por teléfono',
        codigo: `"comunica"            → cuelga y prueba en un rato
"no hay cobertura"    → prueba en un rato
"ese número no existe" → repetir no sirve de nada`,
        subtitulos: [
          'Llamas a una tienda. Si comunica, tiene sentido volver a llamar.',
          'Si el número no existe, puedes marcarlo cien veces: dará lo mismo.',
          'Con las APIs pasa igual. Un 429 o un 503 suelen pasarse solos. Un 404 no.',
          'La primera decisión siempre es: ¿este fallo es pasajero?',
        ],
      },
      {
        titulo: 'Un número limitado de intentos',
        codigo: `def llamar(marcar, veces):
    for i in range(veces):         # 0, 1, 2...
        respuesta = marcar()
        if respuesta != "comunica":
            return respuesta       # vale: salimos ya
    return "comunica"`,
        subtitulos: [
          'range(veces) da una vuelta por intento, empezando en 0.',
          'return dentro del bucle sale de la función al momento.',
          'Si se gastan los intentos, se devuelve lo último que pasó. No se insiste para siempre.',
        ],
      },
      {
        titulo: 'Esperar cada vez más',
        codigo: `for i in range(4):
    print(5 * 2 ** i)
# 5, 10, 20, 40

aviso = {"volver-en": "30"}
int(aviso.get("volver-en"))   # 30, como número`,
        subtitulos: [
          '** es "elevado a". 2 ** 0 es 1, 2 ** 1 es 2, 2 ** 2 es 4: cada vez el doble.',
          'Así das tiempo a que el servidor se recupere.',
          'A veces el propio servidor dice cuánto esperar. Entonces manda él.',
          'Las cabeceras llegan como texto. int las convierte en número.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `for i in range(3):
    respuesta = marcar()
    if respuesta != "comunica":
        return respuesta
    pausa(2 ** i)      # mal: también espera tras el último

# bien: en la última vuelta (i == 2) no hay pausa
    if i == 2:
        return respuesta
    pausa(2 ** i)`,
        subtitulos: [
          'El error más común: esperar después del último intento. Pierdes tiempo para nada.',
          'La última vuelta de range(3) es la 2, no la 3. En general, es el total menos 1.',
          'La pausa se recibe como función. En las pruebas se pasa una que no espera de verdad.',
        ],
      },
    ],
    traza: {
      codigo: `tonos = ["comunica", "comunica", "hola"]
pausas = []

def llamar(veces):
    for i in range(veces):
        respuesta = tonos[i]
        if respuesta != "comunica" or i == veces - 1:
            return respuesta
        pausas.append(5 * 2 ** i)

print(llamar(3), pausas)`,
      notas: {
        1: 'Lo que contestarán en cada llamada.',
        2: 'Aquí apuntamos las pausas en lugar de esperar de verdad.',
        11: 'Llama a la función con 3 intentos como mucho.',
        5: 'Una vuelta por intento. i empieza en 0.',
        6: 'Hace la llamada número i.',
        7: '¿Ha salido bien, o era el último intento? Si es así, terminamos.',
        9: 'Comunica: apunta la pausa. Primero 5 y después 10.',
        8: 'Contestaron: devuelve la respuesta y sale del bucle.',
        fin: 'Fin. Dos pausas para tres llamadas: después de la última no se espera.',
      },
    },
    quiz: {
      pregunta: '¿Qué pausas quedan apuntadas?',
      expr: 'pausas',
      opciones: ['[5, 10]', '[5, 10, 20]', '[5, 5]'],
      correcta: 0,
      porque: [
        'Eso es. Hubo dos fallos, así que hubo dos pausas, la segunda el doble.',
        'La tercera llamada salió bien: no hace falta otra pausa.',
        'La pausa se dobla en cada vuelta: 2 ** 0 es 1 y 2 ** 1 es 2.',
      ],
    },
    guiado: {
      enunciado: 'Completa **abrir_web(cargar, pausa, veces)**: si cargar() da "lenta", espera 3, 6, 12... y repite. Cualquier otra respuesta se devuelve enseguida.',
      codigo: `def abrir_web(cargar, pausa, veces):
    for i in ___(veces):
        r = cargar()
        if r != "lenta" ___ i == veces - ___:
            return r
        pausa(3 * 2 ___ i)`,
      huecos: [
        { ok: ['range'], pista: 'Da los números 0, 1, 2... hasta el que le digas.' },
        { ok: ['or'], pista: 'Basta con que se cumpla una de las dos cosas.' },
        { ok: ['1'], pista: 'La última vuelta es el total menos... ' },
        { ok: ['**'], pista: 'El símbolo de "elevado a".' },
      ],
      comprueba: '(lambda p: (abrir_web(lambda: "lenta", p.append, 3), p) == ("lenta", [3, 6]))([]) and abrir_web(lambda: "ok", None, 3) == "ok"',
    },
  },

  'of-5': {
    corto: 'Pruebas en los bordes',
    min: 9,
    ejemplos: ['precio_entrada(11)', 'precio_entrada(12)', 'precio_entrada(65)'],
    video: [
      {
        titulo: 'La idea: el detector de humo',
        codigo: `def sumar_iva(precio):
    return precio * 2        # mal a propósito

def test_no_sirve():
    assert sumar_iva(0) == 0     # pasa... ¡y está mal!

def test_si_sirve():
    assert sumar_iva(100) == 121   # falla: detecta el error`,
        subtitulos: [
          'Una prueba es un detector de humo. Si no suena cuando hay fuego, no sirve.',
          'assert dice: "esto tiene que ser verdad". Si no lo es, salta un error y la prueba falla.',
          'La primera prueba pasa aunque el código esté mal. No protege de nada.',
          'La segunda falla con el código malo. Esa es una buena prueba.',
        ],
      },
      {
        titulo: 'Los errores viven en los bordes',
        codigo: `def talla(cm):          # menos de 160: "S", desde 160: "M"
    return "S" if cm < 160 else "M"

def test_borde_de_160():
    assert talla(159) == "S"
    assert talla(160) == "M"`,
        subtitulos: [
          'La regla cambia en 160. Quien programa se equivoca justo ahí: pone <= donde iba <.',
          'Si solo pruebas 120 y 190, ese error pasa sin que lo veas.',
          'Prueba el último número de un lado y el primero del otro: 159 y 160.',
          'Haz lo mismo con el valor más pequeño permitido.',
        ],
      },
      {
        titulo: 'Probar que algo falla',
        codigo: `def test_cm_negativos_dan_error():
    try:
        medir(-5)
    except ValueError:
        return               # bien: era lo que esperábamos
    assert False, "tenía que dar error"

# lo mismo con pytest:
# with pytest.raises(ValueError):
#     medir(-5)`,
        subtitulos: [
          'A veces lo correcto es lanzar un error. Eso también se prueba.',
          'Si salta ValueError, la prueba termina bien con return.',
          'Si no salta nada, el programa llega a assert False y la prueba falla.',
          'pytest es la herramienta de pruebas más usada en Python. Lo escribe en dos líneas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: si no hay error, la prueba pasa igual
def test_cm_negativos():
    try:
        medir(-5)
    except ValueError:
        pass

# mal: compara con lo mismo que calcula el código
def test_talla():
    assert talla(170) == talla(170)`,
        subtitulos: [
          'El error más común: pruebas que nunca pueden fallar.',
          'En la primera falta el assert False. Aunque medir acepte -5, la prueba pasa.',
          'La segunda compara algo consigo mismo. Escribe el resultado esperado a mano.',
          'Un truco del oficio: rompe el código a propósito y mira si la prueba se queja.',
        ],
      },
    ],
    traza: {
      codigo: `def talla_mala(cm):
    return "S" if cm <= 160 else "M"

def detecta(casos):
    for cm, esperado in casos:
        if talla_mala(cm) != esperado:
            return True
    return False

lejos = detecta([(120, "S"), (190, "M")])
borde = detecta([(159, "S"), (160, "M")])
print(lejos, borde)`,
      notas: {
        10: 'Prueba la función rota con dos valores alejados del borde.',
        5: 'Coge el siguiente caso: una medida y la talla que debería salir.',
        6: 'Llama a la función rota y compara con lo esperado.',
        2: 'La función rota usa <= en lugar de <. Solo se equivoca en el 160.',
        8: 'Ningún caso ha fallado: el error no se ha detectado.',
        11: 'Ahora prueba con los dos números pegados al borde.',
        7: 'Con 160 sale "S" y se esperaba "M": ¡detectado!',
        12: 'Enseña los dos resultados.',
        fin: 'Fin. Los casos lejanos no vieron nada. Los del borde, sí.',
      },
    },
    quiz: {
      pregunta: '¿Qué valor tiene lejos?',
      expr: 'lejos',
      opciones: ['True', 'False', 'None'],
      correcta: 1,
      porque: [
        'Con 120 y 190 la función rota acierta. No hay nada que detectar.',
        'Eso es. Los casos lejanos no descubren un error que solo está en el borde.',
        'La función siempre devuelve True o False.',
      ],
    },
    guiado: {
      enunciado: 'Completa las pruebas de **propina(total)**: desde 20 euros devuelve 2, por debajo devuelve 0 y con un total negativo lanza ValueError.',
      codigo: `def propina(total):
    if total < 0:
        raise ValueError("total negativo")
    return 2 if total >= 20 else 0

def ___borde_de_20():
    ___ propina(19) == 0
    assert propina(___) == 2

def test_negativo():
    try:
        propina(-1)
    except ___:
        return
    assert False, "tenía que dar error"`,
      huecos: [
        { ok: ['test_'], pista: 'Con lo que empieza el nombre de toda prueba en pytest.' },
        { ok: ['assert'], pista: 'La palabra que comprueba que algo es verdad.' },
        { ok: ['20'], pista: 'El primer número que ya tiene propina.' },
        { ok: ['ValueError'], pista: 'El tipo de error que lanza la función.' },
      ],
      comprueba: 'test_borde_de_20() is None and test_negativo() is None',
    },
  },

  'of-6': {
    corto: 'Dobles de prueba',
    min: 9,
    ejemplos: ['ClimaFalso(80).pronostico("Lima")', 'CorreoFalso().enviados'],
    video: [
      {
        titulo: 'La idea: el doble de cine',
        codigo: `def saludar_cliente(base, altavoz, numero):
    nombre = base.buscar(numero)
    altavoz.decir("Hola, " + nombre)

# en la tienda: base de datos y altavoz de verdad
# en la prueba: dos dobles que hacen como si lo fueran`,
        subtitulos: [
          'En una escena peligrosa, un doble ocupa el lugar del actor.',
          'En una prueba, un objeto de mentira ocupa el lugar de la API, la base de datos o el correo.',
          'Funciona porque la función recibe esos objetos. No los crea por dentro.',
          'Así la prueba es rápida, no depende de internet y no molesta a nadie.',
        ],
      },
      {
        titulo: 'Un doble que responde',
        codigo: `class BaseFalsa:
    def __init__(self, nombre):
        self.nombre = nombre

    def buscar(self, numero):
        return self.nombre

BaseFalsa("Eva").buscar(7)   # "Eva"`,
        subtitulos: [
          'Una clase es un molde para crear objetos. __init__ prepara cada uno.',
          'self es el propio objeto. self.nombre guarda el dato dentro de él.',
          'El doble tiene el mismo método que el original: buscar. Pero responde lo que tú le diste.',
          'Aunque no use el número, tiene que recibirlo: la función real lo va a pasar.',
        ],
      },
      {
        titulo: 'Un doble que apunta, y AAA',
        codigo: `class AltavozFalso:
    def __init__(self):
        self.frases = []

    def decir(self, frase):
        self.frases.append(frase)

def test_saluda_por_su_nombre():
    altavoz = AltavozFalso()                      # preparar
    saludar_cliente(BaseFalsa("Eva"), altavoz, 7) # actuar
    assert altavoz.frases == ["Hola, Eva"]        # comprobar`,
        subtitulos: [
          'Este doble no suena: apunta en una lista lo que le mandan decir.',
          'La prueba tiene tres pasos: preparar, actuar y comprobar. En inglés, Arrange, Act, Assert: AAA.',
          'Al final miras la lista: ¿se dijo lo correcto y una sola vez?',
          'Si comparas la lista entera, también descubres si algo se repite.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `class AltavozFalso:
    frases = []          # mal: una lista para todos

a = AltavozFalso()
b = AltavozFalso()
a.frases.append("hola")
b.frases                 # ["hola"]  ¡b no dijo nada!`,
        subtitulos: [
          'El error más común: crear la lista fuera de __init__. Todos los objetos comparten la misma.',
          'Una prueba ensucia a la siguiente y los fallos parecen aleatorios.',
          'Crea la lista dentro de __init__, con self. Cada doble tendrá la suya.',
          'Y crea dobles nuevos en cada prueba.',
        ],
      },
    ],
    traza: {
      codigo: `class AltavozFalso:
    def __init__(self):
        self.frases = []
    def decir(self, frase):
        self.frases.append(frase)

def despedir(altavoz, nombre, hora):
    if hora >= 20:
        altavoz.decir("Buenas noches, " + nombre)

tarde = AltavozFalso()
despedir(tarde, "Eva", 19)
noche = AltavozFalso()
despedir(noche, "Eva", 20)
print(tarde.frases, noche.frases)`,
      notas: {
        11: 'Preparar: crea un doble del altavoz.',
        3: 'Este objeto empieza con su propia lista vacía.',
        12: 'Actuar: llama a la función con las 19 horas.',
        8: '¿Son las 20 o más?',
        13: 'Un doble nuevo para el segundo caso.',
        14: 'Ahora con las 20 justas: el borde.',
        9: 'Sí: la función usa el altavoz sin saber que es de mentira.',
        5: 'El doble no suena: apunta la frase.',
        15: 'Comprobar: mira qué apuntó cada uno.',
        fin: 'Fin. A las 19 no dijo nada y a las 20 dijo una frase.',
      },
    },
    quiz: {
      pregunta: '¿Cuántas frases apuntó el doble de la tarde?',
      expr: 'len(tarde.frases)',
      opciones: ['0', '1', '2'],
      correcta: 0,
      porque: [
        'Eso es. A las 19 la función no llama a decir. Comprobar que algo no pasa también es una prueba.',
        'La frase la apuntó el otro doble, el de la noche. Cada uno tiene su lista.',
        'La función se llamó dos veces, pero solo una llegó a hablar.',
      ],
    },
    guiado: {
      enunciado: 'Completa **PuertaFalsa**, que apunta los códigos que recibe, y la prueba de **entrar**.',
      codigo: `def entrar(puerta, codigo):
    puerta.abrir(codigo)

class PuertaFalsa:
    def ___(self):
        ___.codigos = []

    def ___(self, codigo):
        self.codigos.append(codigo)

def test_usa_el_codigo():
    puerta = PuertaFalsa()
    entrar(puerta, "1234")
    assert puerta.___ == ["1234"]`,
      huecos: [
        { ok: ['__init__'], pista: 'El método que prepara cada objeto. Lleva dos guiones bajos a cada lado.' },
        { ok: ['self'], pista: 'El propio objeto.' },
        { ok: ['abrir'], pista: 'El doble necesita el mismo método que usa entrar.' },
        { ok: ['codigos'], pista: 'La lista donde el doble apunta lo que le mandan.' },
      ],
      comprueba: 'test_usa_el_codigo() is None and PuertaFalsa().codigos == []',
    },
  },

  'of-7': {
    corto: 'Leer un traceback',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: seguir las huellas',
        codigo: `Traceback (most recent call last):
  File "/app/cine.py", line 15, in <module>
    vender("tres")
  File "/app/cine.py", line 9, in vender
    asientos = contar(cantidad)
  File "/app/asientos.py", line 4, in contar
    return int(texto)
ValueError: invalid literal for int() with base 10: 'tres'`,
        subtitulos: [
          'Un traceback son las huellas que dejó el programa antes de caerse.',
          'Cada File es un paso: una función que llamó a otra.',
          'La primera línea avisa del orden: lo más reciente va al final.',
          'Por eso se lee de abajo arriba.',
        ],
      },
      {
        titulo: 'Primero, la última línea',
        codigo: `ValueError: invalid literal for int() with base 10: 'tres'
└─ tipo ─┘  └────────────── mensaje ───────────────────┘

KeyError: 'dni'          # falta esa clave en un diccionario
IndexError: list index out of range   # esa posición no existe
TypeError: ...           # se mezclaron tipos que no encajan`,
        subtitulos: [
          'Antes de los dos puntos está el tipo de error. Después, el mensaje.',
          'ValueError: el tipo es correcto, pero el valor no sirve. "tres" no se puede convertir en número.',
          'KeyError enseña la clave que faltaba. Es la mejor pista que puedes tener.',
          'Con cinco o seis tipos entiendes casi todos los errores del día a día.',
        ],
      },
      {
        titulo: 'Después, el último File',
        codigo: `  File "/app/asientos.py", line 4, in contar
        └── archivo ───┘   línea    función
    return int(texto)

# y un paso más arriba, ¿quién mandó ese texto?
  File "/app/cine.py", line 15, in <module>
    vender("tres")`,
        subtitulos: [
          'El último File dice el lugar exacto: archivo, línea y función.',
          'Ahí saltó el error. Pero la línea 4 de asientos.py está bien escrita.',
          'El dato malo entró antes: alguien pidió "tres" entradas. Sube por las huellas.',
          '<module> quiere decir "fuera de cualquier función".',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: tapar el error
try:
    vender("tres")
except Exception:
    pass          # nadie se entera de nada

# bien: comprobar el dato al entrar
if not cantidad.isdigit():
    print("Escribe la cantidad con números")`,
        subtitulos: [
          'El error más común: mirar solo la primera línea, o asustarse y no leer.',
          'Otro peor: esconder el error con un except vacío. El problema sigue y ya no lo ves.',
          'Arregla la causa: valida el dato donde entra y da un mensaje que se entienda.',
        ],
      },
    ],
    traza: {
      codigo: `Traceback (most recent call last):
  File "/app/colegio.py", line 20, in <module>
    boletin(alumnos)
  File "/app/colegio.py", line 13, in boletin
    print(mejor_nota(alumno["notas"]))
  File "/app/notas.py", line 3, in mejor_nota
    return sorted(notas)[-1]
IndexError: list index out of range`,
      titulo: 'Léelo de abajo arriba',
      ayuda: 'Avanza y mira qué se descubre en cada línea.',
      rotulo: 'Lo que sabemos',
      pasos: [
        { l: 8, m: [['tipo', 'IndexError']], nota: 'Empieza por el final. IndexError: se pidió una posición que la lista no tiene.' },
        { l: 6, m: [['tipo', 'IndexError'], ['lugar', 'notas.py, línea 3'], ['función', 'mejor_nota']], nota: 'El último File dice dónde saltó.' },
        { l: 7, m: [['lugar', 'notas.py, línea 3'], ['pide', 'la última nota']], nota: 'Pide el último elemento con [-1]. Solo falla si la lista está vacía.' },
        { l: 5, m: [['dato', 'alumno["notas"]']], nota: 'Un paso arriba: la lista venía de un alumno.' },
        { l: 3, m: [['dato', 'alumnos'], ['causa', 'un alumno sin notas']], nota: 'Y ese alumno venía de la lista completa. Alguno todavía no tiene notas.' },
        { l: null, m: [['causa', 'un alumno sin notas'], ['arreglo', 'tratar la lista vacía']], nota: 'Arreglo: si no hay notas, enseñar "sin notas" en lugar de pedir la última.' },
      ],
    },
    quiz: {
      pregunta: 'En un traceback de Python, ¿dónde está el lugar en que saltó el error?',
      opciones: ['En el primer File', 'En el último File', 'En la línea que dice Traceback'],
      correcta: 1,
      porque: [
        'El primero es donde empezó el camino, no donde se rompió.',
        'Eso es. Lo más reciente va al final, justo encima del tipo de error.',
        'Esa línea solo anuncia que viene la lista de llamadas.',
      ],
    },
    guiado: {
      enunciado: 'Lee el traceback y completa la ficha.',
      codigo: `  File "/app/parque.py", line 31, in <module>
    abrir_taquilla(8)
  File "/app/taquilla.py", line 12, in abrir_taquilla
    llave = llaves[numero]
KeyError: 8

Tipo de error: ___
Archivo: ___
Línea: ___
Qué clave faltaba: ___`,
      huecos: [
        { ok: ['KeyError'], pista: 'La última línea del traceback, antes de los dos puntos.' },
        { ok: ['taquilla.py', '/app/taquilla.py'], pista: 'El archivo del último File.' },
        { ok: ['12'], pista: 'El número que sigue a "line" en el último File.' },
        { ok: ['8'], pista: 'Está en el mensaje, detrás de los dos puntos.' },
      ],
    },
  },

  'of-8': {
    corto: 'Cazar errores',
    min: 9,
    ejemplos: ['resumen_notas([10, 4])', 'resumen_notas([5])', 'resumen_notas([])'],
    video: [
      {
        titulo: 'La idea: trabaja como un médico',
        codigo: `1. Reproduce    "me duele al subir escaleras" → sube y mira
2. Observa      ¿qué valor tiene cada variable aquí?
3. Una causa    "creo que el bucle se salta uno"
4. Compruébala  cambia UNA cosa y vuelve a probar`,
        subtitulos: [
          'Un médico no receta al azar. Primero reproduce el síntoma y observa.',
          'Busca el caso más pequeño que falla. Dos elementos se entienden mejor que mil.',
          'Cambia una sola cosa cada vez. Si cambias tres, no sabrás cuál lo arregló.',
        ],
      },
      {
        titulo: 'Contar bien: el error de uno',
        codigo: `litros = [30, 20, 10]

for i in range(1, len(litros)):
    print(litros[i])      # 20, 10  ← falta el 30

for i in range(len(litros)):
    print(litros[i])      # 30, 20, 10

for cantidad in litros:   # sin contar: imposible saltarse uno
    print(cantidad)`,
        subtitulos: [
          'En una lista, la primera posición es la 0. Si empiezas en 1, te saltas el primero.',
          'Un print dentro del bucle lo descubre en un segundo.',
          'Si no necesitas la posición, recorre los elementos directamente.',
          'El mismo tipo de despiste: usar > cuando el número justo también cuenta. Ahí va >=.',
        ],
      },
      {
        titulo: 'La lista que no olvida',
        codigo: `def apuntar(gasto, libreta=[]):   # nace UNA vez
    libreta.append(gasto)
    return libreta

apuntar(5)    # [5]
apuntar(8)    # [5, 8]   ← el 5 era de antes

def apuntar_bien(gasto):
    libreta = []                  # nace en cada llamada
    libreta.append(gasto)
    return libreta`,
        subtitulos: [
          'Un valor por defecto se crea una vez, cuando Python lee el def.',
          'Si es una lista, todas las llamadas escriben en la misma libreta.',
          'Solo se nota la segunda vez. Por eso parece un error fantasma.',
          'Crea la lista dentro de la función: una libreta nueva en cada llamada.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `litros = []
sum(litros) / len(litros)   # ZeroDivisionError

if not litros:              # "si no hay nada"
    gasto_medio = 0
else:
    gasto_medio = sum(litros) / len(litros)`,
        subtitulos: [
          'El error más común: probar solo el caso bonito y olvidar el caso vacío.',
          'Una lista vacía mide 0, y entre 0 no se puede dividir.',
          'if not lista se lee "si la lista está vacía". Trátalo antes de dividir.',
          'Al terminar, vuelve a probar todas las quejas. Un arreglo puede romper otra cosa.',
        ],
      },
    ],
    traza: {
      codigo: `def apuntar(gasto, libreta=[]):
    libreta.append(gasto)
    return len(libreta)

lunes = apuntar(5)
martes = apuntar(8)

litros = [30, 20, 10]
total = 0
for i in range(1, len(litros)):
    total += litros[i]
print(lunes, martes, total)`,
      notas: {
        5: 'Primera llamada. Esperamos una libreta con un gasto.',
        2: 'Apunta en la libreta. En la segunda llamada ya tenía algo dentro.',
        3: 'Devuelve cuántos gastos hay.',
        6: 'Segunda llamada. Debería empezar de cero, pero la libreta es la misma.',
        8: 'Ahora, otro error distinto: tres cantidades.',
        9: 'El total empieza en 0.',
        10: 'i empieza en 1, así que la posición 0 nunca se visita.',
        11: 'Suma la cantidad de esa posición.',
        12: 'Enseña los resultados: 1, 2 y 30.',
        fin: 'Fin. El martes contó un gasto de más y al total le faltan los 30 primeros litros.',
      },
    },
    quiz: {
      pregunta: 'La suma correcta de litros es 60. ¿Qué vale total?',
      expr: 'total',
      opciones: ['60', '30', '50'],
      correcta: 1,
      porque: [
        'Sería 60 si el bucle empezara en la posición 0.',
        'Eso es: 20 más 10. Se saltó el primer 30.',
        'Se perdió el primero, no el último.',
      ],
    },
    guiado: {
      enunciado: 'Arregla **resumen_viajes(km)**: devuelve la media y los viajes de **100 o más**. Con una lista vacía, media 0.',
      codigo: `def resumen_viajes(km):
    largos = ___
    if ___ km:
        return 0, largos
    suma = 0
    for viaje in ___:
        suma += viaje
        if viaje ___ 100:
            largos.append(viaje)
    return suma / len(km), largos`,
      huecos: [
        { ok: ['[]', 'list()'], pista: 'Una lista vacía y nueva, creada dentro de la función.' },
        { ok: ['not'], pista: '"Si no hay viajes".' },
        { ok: ['km'], pista: 'Recorre la lista directamente, sin posiciones.' },
        { ok: ['>='], pista: 'El 100 justo también cuenta.' },
      ],
      comprueba: 'resumen_viajes([100, 50]) == (75.0, [100]) and resumen_viajes([]) == (0, [])',
    },
  },

  'of-9': {
    corto: 'README y docstring',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: las instrucciones del juego',
        codigo: `# dados

Simula tiradas de dados para juegos de mesa.

## Uso
## Función
## Pruebas`,
        subtitulos: [
          'Un juego sin instrucciones se queda en la caja. Con el código pasa lo mismo.',
          'README.md es la portada del proyecto. GitHub la enseña la primera.',
          'Se escribe en Markdown: # es el título y ## es una sección.',
          'La primera frase contesta a la pregunta más importante: ¿para qué sirve esto?',
        ],
      },
      {
        titulo: 'Un ejemplo que se copia y funciona',
        codigo: `## Uso

\`\`\`python
from dados import puntos_tirada

print(puntos_tirada([6, 2]))  # 8
\`\`\``,
        subtitulos: [
          'La gente no lee: copia el ejemplo y prueba. Pon uno completo, con su import.',
          'Tres comillas invertidas abren y cierran un bloque de código.',
          'La palabra python sirve para que salga con colores.',
          'El comentario del final dice qué resultado hay que esperar.',
        ],
      },
      {
        titulo: 'Tipos y docstring',
        codigo: `def puntos_tirada(caras: list[int], extra: int = 0) -> int:
    """Suma las caras de una tirada.

    Args:
        caras: número de cada dado, del 1 al 6.
        extra: puntos que se añaden al final.

    Returns:
        La suma de las caras más los puntos extra.
    """
    return sum(caras) + extra`,
        subtitulos: [
          'caras: list[int] se lee "caras es una lista de enteros". La flecha dice qué devuelve.',
          'Un valor por defecto va después del tipo: extra: int = 0.',
          'El docstring es un texto entre tres comillas dobles, justo debajo del def.',
          'Args cuenta lo que entra y Returns lo que sale. El editor lo enseña al usar la función.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: repite lo que ya se ve
"""Función puntos_tirada."""
total = total + 1   # suma 1 a total

# bien: cuenta lo que el código no dice
"""Suma las caras de una tirada."""
total = total + 1   # el jugador inicial empieza con un punto`,
        subtitulos: [
          'El error más común: documentar lo evidente. No ayuda y envejece mal.',
          'Explica el porqué, los límites y las unidades: ¿euros o céntimos? ¿tanto por ciento o tanto por uno?',
          'Si cambias el código, cambia la documentación en el mismo commit. Una guía falsa es peor que ninguna.',
        ],
      },
    ],
    traza: {
      codigo: `# edades

Calcula la edad de una persona a partir de su año de nacimiento.

## Función

\`\`\`python
def edad(nacimiento: int, actual: int = 2026) -> int:
    """Devuelve los años que se cumplen en el año actual.

    Args:
        nacimiento: año de nacimiento, con cuatro cifras.
        actual: año con el que se compara.

    Returns:
        La diferencia de años entre los dos.
    """
    return actual - nacimiento
\`\`\``,
      titulo: 'Léelo como alguien que acaba de llegar',
      ayuda: 'Avanza y mira qué pregunta contesta cada parte.',
      rotulo: 'Pregunta que contesta',
      pasos: [
        { l: 1, m: [['pregunta', '¿Qué es esto?']], nota: 'El título: el nombre del proyecto.' },
        { l: 3, m: [['pregunta', '¿Me sirve?']], nota: 'Una frase completa dice para qué sirve. Con esto decides si sigues leyendo.' },
        { l: 7, m: [['pregunta', '¿Dónde empieza el código?']], nota: 'Tres comillas invertidas y python abren el bloque.' },
        { l: 8, m: [['pregunta', '¿Qué le paso y qué me da?']], nota: 'Los tipos lo dicen: enteros entran y un entero sale. El año actual es opcional.' },
        { l: 9, m: [['pregunta', '¿Qué hace?']], nota: 'El resumen del docstring, en una línea.' },
        { l: 11, m: [['pregunta', '¿Qué significa cada dato?']], nota: 'Args: una línea por parámetro. "Con cuatro cifras" evita un error.' },
        { l: 15, m: [['pregunta', '¿Qué recibo?']], nota: 'Returns: el resultado explicado con palabras.' },
        { l: 19, m: [['pregunta', '¿Dónde termina?']], nota: 'Otras tres comillas invertidas cierran el bloque. Si las olvidas, todo lo que sigue sale como código.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué pasa si llamas a edad("1990") cuando el tipo dice nacimiento: int?',
      opciones: ['Python la rechaza antes de ejecutar nada', 'Python la ejecuta y falla dentro, al restar', 'Python convierte el texto en número'],
      correcta: 1,
      porque: [
        'Python no comprueba los tipos al ejecutar. Quien avisa antes es el editor o una herramienta como mypy.',
        'Eso es. Los tipos informan a las personas y a las herramientas, pero Python no los vigila.',
        'Python no convierte textos en números por su cuenta. Restar un número y un texto da TypeError.',
      ],
    },
    guiado: {
      enunciado: 'Completa la documentación de **area(base, altura)**, que recibe y devuelve decimales.',
      codigo: `___ Función

\`\`\`python
def area(base: ___, altura: float = 1) ___ float:
    """Calcula el área de un rectángulo.

    ___:
        base: lado horizontal, en metros.
        altura: lado vertical, en metros.

    ___:
        El área en metros cuadrados.
    """
    return base * altura
\`\`\``,
      huecos: [
        { ok: ['##'], pista: 'La marca de una sección en Markdown: dos veces el mismo símbolo.' },
        { ok: ['float'], pista: 'El tipo de los números con decimales.' },
        { ok: ['->'], pista: 'La flecha que va delante del tipo que se devuelve.' },
        { ok: ['Args'], pista: 'La parte que explica lo que entra. Es la abreviatura de "arguments".' },
        { ok: ['Returns'], pista: 'La parte que explica lo que sale: "devuelve", en inglés.' },
      ],
    },
  },

  'of-10': {
    corto: 'Una semana en Scrum',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: cocinar por platos',
        codigo: `Sprint de 2 semanas · objetivo: "pedir mesa desde el móvil"

Product Owner   → decide qué plato va primero
Developers      → cocinan y deciden cómo
Scrum Master    → cuida que el equipo trabaje bien`,
        subtitulos: [
          'En lugar de cocinar el banquete entero y servirlo al final, sirves plato a plato.',
          'Cada ciclo se llama sprint. Dura un mes como máximo y tiene un objetivo.',
          'El Product Owner ordena la lista de trabajo por valor. Esa lista es el Product Backlog.',
          'El Scrum Master no es el jefe: ayuda al equipo y quita obstáculos.',
        ],
      },
      {
        titulo: 'Las reuniones, cada una con su pregunta',
        codigo: `Sprint Planning       ¿qué objetivo y qué trabajo?     (al empezar)
Daily Scrum           ¿vamos bien hacia el objetivo?   (cada día, 15 min)
Sprint Review         ¿sirve lo que hemos hecho?       (al terminar)
Sprint Retrospective  ¿cómo trabajamos mejor?          (cierra el sprint)`,
        subtitulos: [
          'Planning significa planificar y Daily significa diaria.',
          'Review es revisar: se enseña el producto a quien lo va a usar y se escucha.',
          'Retrospective es mirar atrás: se habla del equipo, no del producto.',
          'Si confundes las dos últimas, recuerda: review mira el plato, retrospectiva mira la cocina.',
        ],
      },
      {
        titulo: 'La historia y sus criterios',
        codigo: `Historia: Como cliente, quiero reservar mesa, para no esperar en la puerta.
Criterio: Dado que hay mesas a las 21:00, cuando reservo una,
          entonces veo un código y quedan menos mesas libres.
Criterio: Dado que no hay mesas, cuando elijo las 21:00,
          entonces veo otras horas y no se crea la reserva.`,
        subtitulos: [
          'Una historia de usuario dice quién, qué quiere y para qué.',
          'Un criterio de aceptación dice cómo sabremos que está bien hecho.',
          'Dado es la situación, cuando es la acción y entonces es el resultado que se ve.',
          'Escribe siempre un caso que sale bien y otro que no.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `mal:  "Crear la tabla reservas"       (es una tarea, no una necesidad)
mal:  "Que sea fácil de usar"         (nadie puede comprobarlo)
bien: "entonces veo el código en menos de 2 segundos"`,
        subtitulos: [
          'El error más común: escribir la solución técnica en lugar de la necesidad.',
          'El segundo: criterios que no se pueden comprobar. ¿Fácil para quién?',
          'Un buen criterio lo entiende cualquiera, y dos personas contestan lo mismo: se cumple o no.',
        ],
      },
    ],
    traza: {
      codigo: `Lunes      10:00  Sprint Planning
Martes     09:30  Daily Scrum
Miércoles  12:00  "¿Podemos añadir pagos ya mismo?"
Viernes    11:00  Sprint Review
Viernes    12:30  Sprint Retrospective`,
      titulo: 'Una semana en un sprint muy corto',
      ayuda: 'Avanza y mira qué pasa en cada momento.',
      rotulo: 'Qué sale de ahí',
      pasos: [
        { l: 1, m: [['objetivo', 'reservar mesa'], ['elegido', '3 historias']], nota: 'El equipo acuerda un objetivo y elige el trabajo que cabe.' },
        { l: 2, m: [['aviso', 'falta la clave del correo'], ['plan', 'Eva la pide hoy']], nota: 'Quince minutos para ajustar el día. No es un informe para el jefe.' },
        { l: 3, m: [['petición', 'pagos'], ['decide', 'Product Owner']], nota: 'Llega algo nuevo. El Product Owner lo pone en la lista. Si es urgente de verdad, otra cosa sale.' },
        { l: 4, m: [['enseñado', 'reservar mesa'], ['opinión', 'falta poder cancelar']], nota: 'Se enseña lo que funciona. La opinión cambia la lista de trabajo.' },
        { l: 5, m: [['mejora', 'pedir las claves el primer día']], nota: 'El equipo elige una mejora concreta para el próximo sprint.' },
        { l: null, m: [['entregado', 'reservar mesa'], ['siguiente', 'cancelar reserva']], nota: 'Hay algo que funciona y se sabe mejor qué hacer después. Esa es la ganancia.' },
      ],
    },
    quiz: {
      pregunta: 'El equipo quiere hablar de que las revisiones de código tardan demasiado. ¿Dónde encaja?',
      opciones: ['En la Sprint Review', 'En la Retrospectiva', 'En la lista del Product Owner'],
      correcta: 1,
      porque: [
        'La Review mira el producto con quien lo usa. Esto va de cómo trabaja el equipo.',
        'Eso es. La Retrospectiva mejora la forma de trabajar.',
        'El Product Owner ordena el producto. La forma de trabajar la mejora el equipo.',
      ],
    },
    guiado: {
      enunciado: 'Completa la historia y el criterio de una app de autobuses.',
      codigo: `Historia: ___ viajera, quiero ver cuánto falta para mi autobús, ___ no esperar bajo la lluvia.
Criterio: ___ que estoy en la parada 12, ___ abro la app, ___ veo los minutos que faltan.`,
      huecos: [
        { ok: ['Como', 'como'], pista: 'La palabra que presenta a la persona.' },
        { ok: ['para'], pista: 'La palabra que explica qué gana.' },
        { ok: ['Dado', 'dado'], pista: 'Presenta la situación de partida.' },
        { ok: ['cuando'], pista: 'Presenta la acción.' },
        { ok: ['entonces'], pista: 'Presenta lo que se ve al final.' },
      ],
    },
  },

  'of-11': {
    corto: 'Kanban y sus límites',
    min: 9,
    ejemplos: [
      'mover({"Por hacer": ["login"], "En curso": ["buscador"], "Hecho": []}, "login", "En curso", {"En curso": 2})',
      'mover({"Por hacer": ["login"], "En curso": ["buscador"], "Hecho": []}, "buscador", "Hecho", {"En curso": 1})',
    ],
    video: [
      {
        titulo: 'La idea: una cocina con dos fuegos',
        codigo: `Pedidos          Al fuego (máx. 2)     Listos
sopa             arroz                 ensalada
pasta            tortilla

¿Ponemos la sopa? No cabe: antes hay que terminar algo.`,
        subtitulos: [
          'Un tablero Kanban enseña el trabajo en columnas, de izquierda a derecha.',
          'La cocina tiene dos fuegos. Si pones cinco ollas, no sale ningún plato.',
          'Ese máximo se llama límite WIP: trabajo en curso.',
          'Si la columna está llena, no empiezas otra cosa: ayudas a terminar.',
        ],
      },
      {
        titulo: 'El límite: puede haberlo o no',
        codigo: `maximos = {"fuego": 2, "horno": 0}

maximos.get("fuego")   # 2
maximos.get("nevera")  # None: sin límite
maximos.get("horno")   # 0: no cabe nada

m = maximos.get("horno")
if m is not None and len(ollas) >= m:
    raise ValueError("no cabe")`,
        subtitulos: [
          'get devuelve el límite, o None si esa zona no tiene.',
          'None y 0 son cosas distintas: sin límite y nada cabe.',
          'Por eso se pregunta "is not None". Con "if m" el 0 pasaría por "sin límite".',
          'Con >= cuentas antes de añadir: si ya hay 2 de 2, otra no cabe.',
        ],
      },
      {
        titulo: 'Copiar para no romper lo prestado',
        codigo: `cocina = {"fuego": ["arroz"], "mesa": []}

copia = {zona: list(platos) for zona, platos in cocina.items()}
copia["fuego"].remove("arroz")    # quita ese elemento
copia["mesa"].append("arroz")     # lo pone al final

cocina   # sigue igual: {"fuego": ["arroz"], "mesa": []}`,
        subtitulos: [
          'items() recorre el diccionario por parejas: la clave y su valor.',
          'list(platos) hace una lista nueva con lo mismo dentro.',
          'remove quita un elemento por su valor. append añade al final.',
          'Quien te prestó el diccionario lo encuentra como lo dejó.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `copia = dict(cocina)            # mal: las listas son las mismas
copia["mesa"].append("pan")
cocina["mesa"]                  # ["pan"]  ¡ha cambiado!

# mal: quita primero y comprueba después
fuego.remove("arroz")
if mesa_llena:
    raise ValueError("no cabe")  # el arroz ya se perdió`,
        subtitulos: [
          'El error más común: copiar solo la caja de fuera. Las listas de dentro se siguen compartiendo.',
          'El segundo: cambiar antes de comprobar. Si después falla, el plato ha desaparecido.',
          'El orden seguro: comprueba todo, copia y mueve.',
        ],
      },
    ],
    traza: {
      codigo: `cocina = {"fuego": ["arroz", "sopa"], "mesa": []}
maximos = {"fuego": 2}
plato = "sopa"
zona = None
for nombre, platos in cocina.items():
    if plato in platos:
        zona = nombre
lleno = len(cocina["fuego"]) >= maximos["fuego"]
copia = {n: list(p) for n, p in cocina.items()}
copia[zona].remove(plato)
print(zona, lleno, copia["fuego"], cocina["fuego"])`,
      notas: {
        1: 'Las zonas de la cocina y lo que hay en cada una.',
        2: 'El fuego admite dos ollas. La mesa no tiene límite.',
        3: 'El plato que buscamos.',
        4: 'Todavía no sabemos dónde está.',
        5: 'Recorre las zonas: su nombre y sus platos.',
        6: '¿Está la sopa en esta zona?',
        7: 'Sí: apunta el nombre de la zona.',
        8: 'Hay 2 ollas y el máximo es 2: está lleno.',
        9: 'Copia el diccionario y también cada lista.',
        10: 'Quita la sopa, pero solo de la copia.',
        11: 'Enseña dónde estaba, si estaba lleno, la copia y el original.',
        fin: 'Fin. En la copia falta la sopa. En el original sigue estando.',
      },
    },
    quiz: {
      pregunta: '¿Cuántos platos hay ahora en cocina["fuego"], el original?',
      expr: 'len(cocina["fuego"])',
      opciones: ['1', '2', '0'],
      correcta: 1,
      porque: [
        'Uno queda en la copia. El original no se tocó.',
        'Eso es. list(p) creó listas nuevas y el original sigue intacto.',
        'Nadie ha vaciado el fuego.',
      ],
    },
    guiado: {
      enunciado: 'Completa **poner(estantes, libro, estante, maximos)**: devuelve una copia con el libro añadido. Si el estante está lleno, ValueError. Sin máximo, siempre cabe.',
      codigo: `def poner(estantes, libro, estante, maximos):
    maximo = maximos.___(estante)
    if maximo is not ___ and len(estantes[estante]) ___ maximo:
        raise ValueError("estante lleno")
    copia = {n: ___(libros) for n, libros in estantes.items()}
    copia[estante].append(libro)
    return copia`,
      huecos: [
        { ok: ['get'], pista: 'Pregunta por la clave y da None si no está.' },
        { ok: ['None'], pista: 'Lo que significa "sin máximo".' },
        { ok: ['>='], pista: 'Si ya hay tantos como el máximo, tampoco cabe.' },
        { ok: ['list'], pista: 'Hace una lista nueva con los mismos elementos.' },
      ],
      comprueba: '(lambda e: poner(e, "Momo", "A", {"A": 2}) == {"A": ["Dune", "Momo"], "B": []} and e == {"A": ["Dune"], "B": []})({"A": ["Dune"], "B": []})',
    },
  },

  'of-12': {
    corto: 'CI/CD con GitHub Actions',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el control de calidad',
        codigo: `cambio → [ probar ] → ¿todo verde? → [ publicar ]
                           │
                           └─ no: se para aquí`,
        subtitulos: [
          'Imagina una fábrica: cada pieza pasa un control antes de salir a la calle.',
          'CI, integración continua, es el control: cada cambio se prueba solo.',
          'CD, entrega o despliegue continuo, es la salida: lo aprobado se publica con el mismo proceso siempre.',
          'Lo hace una máquina limpia. Así se acaba el "en mi ordenador funciona".',
        ],
      },
      {
        titulo: 'Cuándo corre: on',
        codigo: `name: Libro

on:
  push:
    branches: [publicado]
  pull_request:`,
        subtitulos: [
          'El archivo es YAML y vive en la carpeta .github/workflows del proyecto.',
          'on dice cuándo se ejecuta. push es cada vez que subes cambios.',
          'branches limita las ramas. Aquí solo cuenta la rama publicado.',
          'pull_request es cada propuesta de cambio: se prueba antes de aceptarla.',
        ],
      },
      {
        titulo: 'Qué hace: jobs y steps',
        codigo: `jobs:
  ortografia:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: ./revisar_texto.sh

  imprimir:
    needs: ortografia
    if: github.ref == 'refs/heads/publicado'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: ./imprimir.sh`,
        subtitulos: [
          'jobs son los trabajos. Cada uno corre en su propia máquina, que empieza vacía.',
          'uses usa una acción ya hecha: checkout descarga tu código. run ejecuta un comando.',
          'needs hace esperar: imprimir no empieza hasta que ortografia termine bien.',
          'if pone una condición. En un pull request la rama es otra, así que no se imprime.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: with no está dentro del paso
      - uses: actions/setup-python@v7
    with:
      python-version: "3.14"

# bien: with a la altura de uses
      - uses: actions/setup-python@v7
        with:
          python-version: "3.14"`,
        subtitulos: [
          'El error más común: la sangría. En YAML, los espacios dicen qué va dentro de qué.',
          'with son las opciones de la acción. Va a la altura de uses, no del guion.',
          'Usa siempre espacios. El tabulador no vale en YAML.',
          'Otro clásico: olvidar checkout. La máquina está vacía y no encuentra tu proyecto.',
        ],
      },
    ],
    traza: {
      codigo: `on:
  push:
    branches: [publicado]
  pull_request:
jobs:
  ortografia:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: ./revisar_texto.sh
  imprimir:
    needs: ortografia
    if: github.ref == 'refs/heads/publicado'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: ./imprimir.sh`,
      titulo: 'Alguien abre un pull request',
      ayuda: 'Avanza y mira qué hace GitHub.',
      rotulo: 'Estado',
      pasos: [
        { l: 4, m: [['evento', 'pull_request']], nota: 'GitHub ve que hay una propuesta de cambio y arranca el proceso.' },
        { l: 7, m: [['ortografia', 'en marcha'], ['máquina', 'Ubuntu, vacía']], nota: 'Prepara una máquina limpia para el primer trabajo.' },
        { l: 9, m: [['ortografia', 'en marcha'], ['código', 'descargado']], nota: 'checkout trae los archivos del proyecto.' },
        { l: 10, m: [['ortografia', 'verde']], nota: 'La revisión pasa. Si fallara, el trabajo saldría en rojo.' },
        { l: 12, m: [['ortografia', 'verde'], ['imprimir', 'puede seguir']], nota: 'needs se cumple: ortografia ha terminado bien.' },
        { l: 13, m: [['ortografia', 'verde'], ['imprimir', 'saltado']], nota: 'La rama no es publicado, sino la de la propuesta. Este trabajo se salta.' },
        { l: null, m: [['ortografia', 'verde'], ['imprimir', 'saltado']], nota: 'El cambio está probado y no se ha publicado nada. Al unirlo a la rama publicado, correrá todo.' },
      ],
    },
    quiz: {
      pregunta: 'Subes un cambio a la rama publicado y la revisión de ortografía falla. ¿Qué pasa con imprimir?',
      opciones: ['Se ejecuta, porque la rama es la correcta', 'No se ejecuta, porque needs exige que ortografia salga bien', 'Se ejecuta a la vez que ortografia'],
      correcta: 1,
      porque: [
        'La rama es correcta, pero no basta: también tiene que cumplirse needs.',
        'Eso es. Lo que no pasa el control no sale de la fábrica.',
        'Sin needs correrían a la vez. Con needs, espera.',
      ],
    },
    guiado: {
      enunciado: 'Completa el workflow: el trabajo **avisar** espera a **revisar**.',
      codigo: `___:
  push:
    ___: [estable]

jobs:
  revisar:
    ___: ubuntu-latest
    steps:
      - ___: actions/checkout@v7
      - ___: ./revisar.sh

  avisar:
    ___: revisar
    runs-on: ubuntu-latest
    steps:
      - run: echo "Todo bien"`,
      huecos: [
        { ok: ['on', '"on"'], pista: 'La palabra que dice cuándo se ejecuta.' },
        { ok: ['branches'], pista: '"Ramas", en inglés.' },
        { ok: ['runs-on'], pista: '"Corre en", en inglés, con un guion.' },
        { ok: ['uses'], pista: 'Para usar una acción ya hecha.' },
        { ok: ['run'], pista: 'Para ejecutar un comando.' },
        { ok: ['needs'], pista: 'La palabra que hace esperar a otro trabajo.' },
      ],
    },
  },
};
