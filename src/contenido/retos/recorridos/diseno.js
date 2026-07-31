// El recorrido "Mira → Entiende → Practica guiado" de la ruta Diseño de código (dc-1 a dc-9).
// El formato está explicado en FORMATO.md. Todo usa un ejemplo PARECIDO al reto, nunca su solución.

module.exports = {
  'dc-1': {
    corto: 'Cada archivo en su sitio',
    min: 7,
    ejemplos: ['carpeta_para("test_pedidos.py")', 'carpeta_para("README.md")', 'carpeta_para("ventas.csv")', 'carpeta_para("pedidos.py")'],
    video: [
      {
        titulo: 'La idea: cajones con etiqueta',
        codigo: `album_viaje/
  leeme.txt    # explica el proyecto
  src/         # el código
  tests/       # las pruebas
  docs/        # los documentos
  config/      # los ajustes
  data/        # los datos`,
        subtitulos: [
          'En un proyecto limpio, cada tipo de archivo tiene su cajón.',
          'En el trabajo, quien llega nuevo encuentra las cosas sin preguntar a nadie.',
          'La regla se puede escribir como código: dado un nombre, ¿a qué carpeta va?',
        ],
      },
      {
        titulo: 'Mirar el principio y el final',
        codigo: `nombre = "foto_playa.jpg"

nombre.startswith("foto_")          # True
nombre.endswith(".jpg")             # True
nombre.endswith((".png", ".gif"))   # False
nombre.endswith((".png", ".jpg"))   # True`,
        subtitulos: [
          'startswith pregunta: ¿empieza así?',
          'endswith pregunta: ¿termina así? Sirve para mirar la extensión.',
          'Con una tupla (otro paréntesis dentro) preguntas por varias a la vez.',
        ],
      },
      {
        titulo: 'Primero lo especial',
        codigo: `ESPECIALES = {"portada.jpg", "firma.png"}

def album(nombre):
    if nombre in ESPECIALES:
        return "destacadas"
    if nombre.startswith("video_") or nombre.endswith("_clip.mp4"):
        return "videos"
    if nombre.endswith((".jpg", ".png")):
        return "fotos"
    return "otros"`,
        subtitulos: [
          'Los nombres especiales se guardan juntos y se miran los primeros.',
          'Con or basta con que se cumpla una de las dos condiciones.',
          'La última línea, sin if, recoge todo lo que no encajó.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: "portada.jpg" cae en la primera regla
if nombre.endswith(".jpg"):
    return "fotos"
if nombre == "portada.jpg":
    return "destacadas"`,
        subtitulos: [
          'El error más común: poner la regla general antes que la especial.',
          'Python sale en el primer return que se cumple y no mira lo demás.',
          'Otro clásico: olvidar el punto. endswith("py") también acepta "copy".',
        ],
      },
    ],
    traza: {
      codigo: `FIJOS = {"portada.jpg"}

def album(nombre):
    if nombre in FIJOS:
        return "destacadas"
    if nombre.endswith((".jpg", ".png")):
        return "fotos"
    return "otros"

print(album("portada.jpg"))
print(album("perro.png"))`,
      notas: {
        1: 'Crea un conjunto con los nombres especiales.',
        10: 'Llama a album con "portada.jpg".',
        4: '¿El nombre está en el conjunto de los especiales?',
        5: 'Sí: sale ya. La regla de .jpg ni se mira.',
        11: 'Segunda llamada, ahora con "perro.png".',
        6: 'No era especial. ¿Termina en .jpg o en .png?',
        7: 'Sí: devuelve "fotos".',
        fin: 'portada.jpg fue a "destacadas" porque su regla va primero.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve album("perro.gif")?',
      expr: 'album("perro.gif")',
      opciones: ['"fotos"', '"otros"', 'None'],
      correcta: 1,
      porque: [
        'No: .gif no está en la tupla (".jpg", ".png").',
        'Eso es: no encaja en ninguna regla y cae en el return del final.',
        'Habría salido None si faltara ese último return.',
      ],
    },
    guiado: {
      enunciado: 'Completa **estante(nombre)**: "leeme.txt" va a "entrada"; si empieza por "demo_", a "borradores"; si termina en .mp3 o .wav, a "musica"; lo demás, a "varios".',
      codigo: `ESPECIALES = {"leeme.txt"}

def estante(nombre):
    if nombre ___ ESPECIALES:
        return "entrada"
    if nombre.___("demo_"):
        return "borradores"
    if nombre.___((".mp3", ".wav")):
        return "musica"
    return "___"`,
      huecos: [
        { ok: ['in'], pista: 'La palabra que pregunta si algo está dentro de un conjunto.' },
        { ok: ['startswith'], pista: 'El método que pregunta si un texto empieza de cierta manera.' },
        { ok: ['endswith'], pista: 'El método que pregunta si un texto termina de cierta manera.' },
        { ok: ['varios'], pista: 'Mira en el enunciado adónde va todo lo demás.' },
      ],
      comprueba: '[estante(x) for x in ("leeme.txt", "demo_1.mp3", "gol.wav", "a.pdf")] == ["entrada", "borradores", "musica", "varios"]',
    },
  },

  'dc-2': {
    corto: 'Una función, un trabajo',
    min: 8,
    ejemplos: ['leer(" Luis , 4.5 ")', 'aprobados([("Ana", 7.0), ("Luis", 4.0)])', 'informe(["Ana,7", "Luis,4", "Eva,9"])', 'informe(["Luis,4"])'],
    video: [
      {
        titulo: 'La idea: una cocina con puestos',
        codigo: `leer       # convierte un texto en datos
filtrar    # decide cuáles interesan
presentar  # arma el mensaje final`,
        subtitulos: [
          'En una cocina, uno corta, otro cocina y otro sirve.',
          'En código igual: cada función hace un solo trabajo.',
          'En el trabajo se hace así para probar y arreglar cada pieza sin romper las demás.',
        ],
      },
      {
        titulo: 'Leer una línea',
        codigo: `linea = " Pan : 1.50 "
nombre, precio = linea.split(":")

nombre          # " Pan "
nombre.strip()  # "Pan"
float(precio)   # 1.5`,
        subtitulos: [
          'split corta el texto por el signo que le digas y te da los trozos.',
          'strip quita los espacios de los lados.',
          'float convierte un texto en un número con decimales.',
        ],
      },
      {
        titulo: 'Filtrar y juntar',
        codigo: `precios = [("Pan", 1.5), ("Queso", 8.0), ("Jamón", 12.0)]

caros = [nombre for nombre, precio in precios if precio > 5]
caros                  # ["Queso", "Jamón"]
" / ".join(caros)      # "Queso / Jamón"

texto = " / ".join(caros) if caros else "nada"`,
        subtitulos: [
          'La comprensión recorre las parejas y se queda con los nombres que cumplen.',
          'join pega una lista de textos poniendo en medio lo que tú elijas.',
          'La última línea dice: usa la unión si hay algo; si la lista está vacía, "nada".',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def todo_en_uno(lineas):
    ...   # lee, filtra y escribe, todo mezclado

def resumen(lineas):
    datos = [leer(l) for l in lineas]   # reutiliza
    return presentar(filtrar(datos))`,
        subtitulos: [
          'El error más común: repetir en la función grande lo que ya hacen las pequeñas.',
          'La función grande solo dirige: llama a las otras y pasa el resultado.',
          'Otro clásico: no convertir con float y comparar un texto con un número. Da error.',
        ],
      },
    ],
    traza: {
      codigo: `def leer(linea):
    fruta, kilos = linea.split(":")
    return fruta.strip(), float(kilos)

def pesa_mucho(dato):
    return dato[1] > 2

dato = leer(" Melón : 4")
if pesa_mucho(dato):
    print("Pesada:", dato[0])`,
      notas: {
        8: 'Llama a leer con el texto " Melón : 4".',
        2: 'Corta por los dos puntos: salen el nombre y los kilos, todavía como texto.',
        3: 'Limpia el nombre y convierte los kilos a número. Devuelve la pareja.',
        9: 'Pregunta a otra función si ese dato pesa mucho.',
        6: 'dato[1] es el peso, 4.0. Es mayor que 2.',
        10: 'Enseña dato[0], que es el nombre.',
        fin: 'Cada función hizo una cosa: una lee, otra decide.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve leer("  Kiwi :3 ")?',
      expr: 'leer("  Kiwi :3 ")',
      opciones: ['("  Kiwi ", "3")', '("Kiwi", 3.0)', '["Kiwi", "3"]'],
      correcta: 1,
      porque: [
        'Así quedaría si faltaran strip y float.',
        'Eso es: nombre sin espacios y número con decimales, juntos en una tupla.',
        'No: los kilos pasan por float, así que no son texto.',
      ],
    },
    guiado: {
      enunciado: 'Cada línea es como "Lápiz = 0.5". Completa las tres piezas: **leer**, **baratos** (menos de 2) y **cartel**, que usa las otras dos.',
      codigo: `def leer(linea):
    nombre, precio = linea.___("=")
    return nombre.___(), ___(precio)

def baratos(productos):
    return [n for n, p in productos if p < 2]

def cartel(lineas):
    nombres = baratos([___(l) for l in lineas])
    return "Oferta: " + " y ".___(nombres)`,
      huecos: [
        { ok: ['split'], pista: 'El método que corta un texto por un signo.' },
        { ok: ['strip'], pista: 'El método que quita los espacios de los lados.' },
        { ok: ['float'], pista: 'Convierte un texto en un número con decimales.' },
        { ok: ['leer'], pista: 'No repitas el trabajo: usa la función que ya convierte una línea.' },
        { ok: ['join'], pista: 'El método que pega los textos de una lista.' },
      ],
      comprueba: 'cartel(["Lápiz = 0.5", "Mochila = 30", "Goma=1"]) == "Oferta: Lápiz y Goma"',
    },
  },

  'dc-3': {
    corto: 'Detectar el desorden',
    min: 7,
    ejemplos: ['archivos_sospechosos(["src/main.py", "src/main_final.py", "docs/Copia de notas.md", "tests/test_main.py"])', 'archivos_sospechosos(["backup/datos.py"])'],
    video: [
      {
        titulo: 'La idea: nombres que huelen mal',
        codigo: `Musica/tema.mp3
Musica/tema (1).mp3
Musica/tema_PRUEBA.mp3
Musica/tema_ahora_si.mp3`,
        subtitulos: [
          '¿Cuál es el bueno? Nadie lo sabe: eso es desorden.',
          'En el trabajo no se hacen copias: git guarda el historial de cada archivo.',
          'Un programa puede avisarte de los nombres sospechosos.',
        ],
      },
      {
        titulo: 'Quedarte solo con el nombre',
        codigo: `ruta = "Musica/Rock/Tema (1).mp3"

ruta.split("/")        # ["Musica", "Rock", "Tema (1).mp3"]
ruta.split("/")[-1]    # "Tema (1).mp3"

"Tema PRUEBA".lower()  # "tema prueba"`,
        subtitulos: [
          'split("/") corta la ruta en carpetas y archivo.',
          '[-1] coge el último trozo: el nombre del archivo.',
          'lower pasa todo a minúsculas, así "PRUEBA" y "prueba" son iguales.',
        ],
      },
      {
        titulo: '¿Contiene alguna palabra?',
        codigo: `MARCAS = ("prueba", "borrador")
nombre = "tema_borrador.mp3"

"borrador" in nombre               # True
any(m in nombre for m in MARCAS)   # True

sorted(["c.txt", "a.txt"])         # ["a.txt", "c.txt"]`,
        subtitulos: [
          'in pregunta si un texto está dentro de otro.',
          'any responde True si al menos una de las preguntas da True.',
          'sorted devuelve una lista nueva ordenada alfabéticamente.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `"prueba" in "prueba/final.txt"       # mira también las carpetas

lista = ["b", "a"]
x = lista.sort()      # x vale None
x = sorted(lista)     # x es ["a", "b"]`,
        subtitulos: [
          'El error más común: buscar en la ruta entera y no solo en el nombre.',
          'sort ordena la lista en su sitio y no devuelve nada.',
          'Y guarda la ruta completa: con solo el nombre no sabrás dónde está.',
        ],
      },
    ],
    traza: {
      codigo: `rutas = ["b/Mi_BORRADOR.txt", "borrador/a.txt"]
raras = []
for ruta in rutas:
    nombre = ruta.split("/")[-1].lower()
    if "borrador" in nombre:
        raras.append(ruta)
print(sorted(raras))`,
      notas: {
        1: 'Dos rutas: una con la marca en el archivo y otra con la marca en la carpeta.',
        2: 'Una lista vacía para ir guardando las sospechosas.',
        3: 'Coge una ruta cada vez. Cuando no quedan, sale del bucle.',
        4: 'Se queda con el nombre del archivo y lo pasa a minúsculas.',
        5: '¿La marca está en el nombre?',
        6: 'Sí: guarda la ruta completa, como venía.',
        7: 'Enseña las sospechosas en orden.',
        fin: '"borrador/a.txt" se libró: la marca estaba en la carpeta, no en el archivo.',
      },
    },
    quiz: {
      pregunta: '¿Cuánto vale raras al terminar?',
      expr: 'raras',
      opciones: ['["b/Mi_BORRADOR.txt"]', '["b/Mi_BORRADOR.txt", "borrador/a.txt"]', '["mi_borrador.txt"]'],
      correcta: 0,
      porque: [
        'Eso es: se mira el nombre en minúsculas, pero se guarda la ruta original.',
        'No: en la segunda, la marca está en la carpeta. El nombre es "a.txt".',
        'No: append guarda ruta, no nombre.',
      ],
    },
    guiado: {
      enunciado: 'Completa **para_borrar(rutas)**: devuelve, ordenadas, las rutas cuyo nombre de archivo contiene "borrosa" o "repetida", sin importar las mayúsculas.',
      codigo: `BASURA = ("borrosa", "repetida")

def para_borrar(rutas):
    resultado = []
    for ruta in rutas:
        nombre = ruta.split("/")[___].___()
        if ___(b in nombre for b in BASURA):
            resultado.append(___)
    return ___(resultado)`,
      huecos: [
        { ok: ['-1'], pista: 'El índice del último elemento de una lista es un número negativo.' },
        { ok: ['lower'], pista: 'El método que pasa un texto a minúsculas.' },
        { ok: ['any'], pista: 'La función que da True si alguna pregunta es True.' },
        { ok: ['ruta'], pista: '¿Quieres guardar el nombre suelto o la ruta completa?' },
        { ok: ['sorted'], pista: 'La función que devuelve una lista ordenada.' },
      ],
      comprueba: 'para_borrar(["fotos/Z_Repetida.jpg", "borrosa/ok.jpg", "a/BORROSA.png"]) == ["a/BORROSA.png", "fotos/Z_Repetida.jpg"]',
    },
  },

  'dc-4': {
    corto: 'Estilo funcional',
    min: 7,
    ejemplos: ['suma_cuadrados_pares([1, 2, 3, 4])', 'suma_cuadrados_pares([])', 'suma_cuadrados_pares([1, 3, 5])'],
    video: [
      {
        titulo: 'La idea: qué quieres, no cómo',
        codigo: `# imperativo: paso a paso, cambiando una variable
total = 0
for palabra in ["sol", "luna"]:
    total = total + len(palabra)

# funcional: dices qué quieres
total = sum(len(p) for p in ["sol", "luna"])`,
        subtitulos: [
          'Imperativo es dar las órdenes una a una.',
          'Funcional es describir el resultado en una sola expresión.',
          'Las dos dan 7. La segunda no tiene variables que vayan cambiando.',
        ],
      },
      {
        titulo: 'Filtrar, transformar, reducir',
        codigo: `edades = [12, 20, 35]

list(filter(lambda e: e >= 18, edades))   # [20, 35]
list(map(lambda e: e + 1, edades))        # [13, 21, 36]
sum(edades)                               # 67`,
        subtitulos: [
          'filter deja pasar solo los que cumplen, como un colador.',
          'map cambia cada elemento por otro, como una cadena de montaje.',
          'sum reduce toda la lista a un solo número.',
          'lambda es una función cortita sin nombre.',
        ],
      },
      {
        titulo: 'Todo en una línea',
        codigo: `7 % 3     # 1  (lo que sobra al dividir)
9 % 3     # 0  (9 es múltiplo de 3)

sum(n * 10 for n in [3, 4, 6] if n % 3 == 0)   # 90`,
        subtitulos: [
          '% da el resto. Si el resto es 0, la división es exacta.',
          'El if del final filtra; lo del principio transforma.',
          'sum junta lo que va saliendo: 30 + 60.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `sum(n * 10 if n % 3 == 0 for n in lista)    # SyntaxError
sum(n * 10 for n in lista if n % 3 == 0)    # bien

def total(lista):
    sum(lista)          # mal: falta return`,
        subtitulos: [
          'El error más común: poner el if antes del for. El filtro va al final.',
          'Sin return la función calcula y tira el resultado: devuelve None.',
        ],
      },
    ],
    traza: {
      codigo: `def es_multiplo(n):
    return n % 3 == 0

def por_diez(n):
    return n * 10

numeros = [3, 4, 6]
filtrados = list(filter(es_multiplo, numeros))
cambiados = list(map(por_diez, filtrados))
print(sum(cambiados))`,
      notas: {
        7: 'La lista de partida.',
        8: 'filter pasa cada número por es_multiplo y se queda con los que den True.',
        2: '¿El resto de dividir entre 3 es 0? filter pregunta una vez por cada número.',
        9: 'map aplica por_diez a cada número que sobrevivió.',
        5: 'Transforma ese número: lo multiplica por 10.',
        10: 'sum reduce la lista a un solo número y se imprime.',
        fin: 'Filtrar, transformar y reducir, sin cambiar la lista original.',
      },
    },
    quiz: {
      pregunta: '¿Cuánto da sum(len(p) for p in ["a", "casa", "pez"] if len(p) > 2)?',
      expr: 'sum(len(p) for p in ["a", "casa", "pez"] if len(p) > 2)',
      opciones: ['7', '8', '2'],
      correcta: 0,
      porque: [
        'Eso es: pasan "casa" (4) y "pez" (3). 4 + 3 = 7.',
        'No: "a" tiene una letra y el filtro la deja fuera.',
        '2 es cuántas palabras pasan, pero aquí se suman sus letras.',
      ],
    },
    guiado: {
      enunciado: 'Completa **puntos(numeros)**: de los múltiplos de 5, multiplica cada uno por 10 y súmalos. Sin bucles de varias líneas.',
      codigo: `def puntos(numeros):
    return ___(n * 10 ___ n in numeros ___ n ___ 5 == 0)`,
      huecos: [
        { ok: ['sum'], pista: 'La función que suma todo lo que le llega.' },
        { ok: ['for'], pista: 'La palabra que recorre la lista dentro de la expresión.' },
        { ok: ['if'], pista: 'La palabra que filtra, al final.' },
        { ok: ['%'], pista: 'El símbolo que da el resto de una división.' },
      ],
      comprueba: 'puntos([5, 7, 10]) == 150 and puntos([]) == 0',
    },
  },

  'dc-5': {
    corto: 'Funciones puras',
    min: 7,
    ejemplos: ['con_iva([100, 50])', 'con_iva([10], iva=0.1)', 'con_iva([])'],
    video: [
      {
        titulo: 'La idea: no pintes el original',
        codigo: `mi_lista = [1, 2]
otra = mi_lista    # NO es una copia: es la misma lista
otra[0] = 99
mi_lista           # [99, 2]  ¡sorpresa!`,
        subtitulos: [
          'Si te prestan un libro, no escribes en él: haces una fotocopia.',
          'Dos nombres pueden apuntar a la misma lista. Cambiar por uno cambia los dos.',
          'Cuando pasas una lista a una función, ocurre exactamente esto.',
        ],
      },
      {
        titulo: 'Una función pura',
        codigo: `def sumar_extra(puntos, extra=5):
    return [p + extra for p in puntos]

originales = [10, 20]
sumar_extra(originales)            # [15, 25]
sumar_extra(originales, extra=1)   # [11, 21]
originales                         # [10, 20]`,
        subtitulos: [
          'Pura: solo calcula con lo que recibe y no cambia nada de fuera.',
          'La comprensión entre corchetes siempre crea una lista nueva.',
          'extra=5 es el valor que se usa si no dices otro.',
          'En el trabajo se prefieren porque son fáciles de probar y no dan sorpresas.',
        ],
      },
      {
        titulo: 'Porcentajes y redondeo',
        codigo: `round(3.14159, 2)    # 3.14
8 * 0.25             # 2.0    el 25 % de 8
8 * (1 + 0.25)       # 10.0   8 más su 25 %`,
        subtitulos: [
          'round(valor, 2) deja dos decimales: lo normal con dinero.',
          'Multiplicar por (1 + algo) sube ese porcentaje de una vez.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def sumar_extra(puntos, extra=5):
    for i in range(len(puntos)):
        puntos[i] = puntos[i] + extra   # mal
    return puntos`,
        subtitulos: [
          'El error más común: asignar dentro de la lista que te dieron.',
          'El resultado parece correcto, pero quien llamó ha perdido sus datos.',
          'Ese cambio escondido se llama efecto secundario.',
        ],
      },
    ],
    traza: {
      codigo: `def doblar_mal(lista):
    lista[0] = lista[0] * 2
    return lista

def doblar_bien(lista):
    return [x * 2 for x in lista]

a = [5, 6]
b = doblar_bien(a)
print(a, b)
c = doblar_mal(a)
print(a, c)`,
      notas: {
        8: 'Creamos la lista original.',
        9: 'Llama a la versión pura.',
        6: 'Construye una lista nueva con cada número doblado. No toca la que recibió.',
        10: 'a sigue igual. b es otra lista.',
        11: 'Ahora llama a la versión impura.',
        2: 'Escribe encima del primer hueco de la lista recibida, que es la misma que a.',
        3: 'Devuelve esa misma lista.',
        12: '¡a ha cambiado! c y a son la misma lista.',
        fin: 'La versión impura estropeó los datos de quien la llamó.',
      },
    },
    quiz: {
      pregunta: 'Al terminar, ¿cuánto vale a?',
      expr: 'a',
      opciones: ['[5, 6]', '[10, 6]', '[10, 12]'],
      correcta: 1,
      porque: [
        'Así quedó tras doblar_bien, pero doblar_mal la cambió después.',
        'Eso es: doblar_mal escribió en lista[0], que es la propia a.',
        'No: [10, 12] es b, la lista nueva.',
      ],
    },
    guiado: {
      enunciado: 'Completa **calentar(temperaturas, grados=1.5)**: devuelve una lista nueva con los grados sumados, redondeada a 1 decimal, sin tocar la original.',
      codigo: `def calentar(temperaturas, grados___1.5):
    return [___(t + grados, 1) ___ t in temperaturas]`,
      huecos: [
        { ok: ['='], pista: 'El signo que da un valor por defecto a un parámetro.' },
        { ok: ['round'], pista: 'La función que redondea.' },
        { ok: ['for'], pista: 'La palabra que recorre la lista.' },
      ],
      comprueba: '(lambda o: calentar(o) == [11.5, 21.5] and o == [10.04, 20])([10.04, 20])',
    },
  },

  'dc-6': {
    corto: 'Programar por eventos',
    min: 10,
    ejemplos: ['Eventos().emitir("otro", 1)'],
    video: [
      {
        titulo: 'La idea: el timbre',
        codigo: `# 1. alguien se apunta   -> "avísame cuando llamen"
# 2. pasa algo           -> suena el timbre
# 3. se avisa a todos    -> el perro ladra, tú abres`,
        subtitulos: [
          'No miras la puerta todo el rato: te avisa el timbre.',
          'Programar por eventos es apuntar funciones para cuando pase algo.',
          'En el trabajo: al hacer un pedido se avisa al correo, al almacén y a la factura.',
        ],
      },
      {
        titulo: 'Guardar funciones',
        codigo: `def saludar(nombre):
    print("Hola", nombre)

avisos = [saludar]      # sin paréntesis: guardas la función
for aviso in avisos:
    aviso("Marta")      # ahora sí se llama: Hola Marta`,
        subtitulos: [
          'Una función es un valor: se puede meter en una lista.',
          'saludar es la función. saludar() es usarla ahora mismo.',
          'Más tarde la recorres y llamas a cada una con el dato.',
        ],
      },
      {
        titulo: 'Un diccionario de listas',
        codigo: `agenda = {}
agenda.setdefault("lunes", []).append("gimnasio")
agenda.setdefault("lunes", []).append("cine")

agenda["lunes"]            # ["gimnasio", "cine"]
agenda.get("martes", [])   # []   no existe: lista vacía`,
        subtitulos: [
          'Cada clave guarda su propia lista, en el orden en que añades.',
          'setdefault crea la lista si la clave no existía y te la da.',
          'get con [] pregunta sin dar error cuando la clave no está.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `class Mal:
    cajas = {}              # una sola para TODOS los objetos

class Bien:
    def __init__(self):
        self.cajas = {}     # cada objeto, la suya`,
        subtitulos: [
          'El error más común: crear el diccionario fuera de __init__.',
          'Así todos los objetos lo comparten y se mezclan los avisos.',
          'Otro clásico: apuntar saludar() en vez de saludar. Guardas None.',
        ],
      },
    ],
    traza: {
      codigo: `class Timbre:
    def __init__(self):
        self.oyentes = []

    def apuntar(self, funcion):
        self.oyentes.append(funcion)

    def tocar(self, quien):
        for oyente in self.oyentes:
            oyente(quien)

def ladrar(quien):
    print("¡Guau,", quien)

casa = Timbre()
casa.apuntar(ladrar)
casa.tocar("cartero")`,
      notas: {
        15: 'Crea un timbre. Python entra en __init__.',
        3: 'Este timbre estrena su propia lista, vacía.',
        16: 'Apunta la función ladrar, sin paréntesis: todavía no ladra.',
        6: 'La mete al final de la lista.',
        17: 'Suena el timbre con el dato "cartero".',
        9: 'Recorre las funciones apuntadas, en orden. Cuando no quedan, sale.',
        10: 'Ahora sí llama a la función y le pasa el dato.',
        13: 'Dentro de ladrar, quien vale "cartero".',
        fin: 'El timbre no sabe qué hace cada oyente: solo avisa.',
      },
    },
    quiz: {
      pregunta: '¿Qué pasa si escribes casa.apuntar(ladrar("gato"))?',
      opciones: ['Guarda ladrar para cuando suene', 'Ladra en ese momento y guarda None', 'Guarda el texto "gato"'],
      correcta: 1,
      porque: [
        'No: para eso se pasa ladrar sin paréntesis.',
        'Eso es: los paréntesis la ejecutan ya, y como no hay return, se guarda None.',
        'No: se guarda lo que devuelve la función, y ladrar no devuelve nada.',
      ],
    },
    guiado: {
      enunciado: 'Completa **Alarma**: **programar(hora, accion)** apunta funciones sin argumentos a una hora; **sonar(hora)** las llama en orden y devuelve la lista de sus resultados.',
      codigo: `class Alarma:
    def __init__(self):
        self.tareas = ___

    def programar(self, hora, accion):
        self.tareas.setdefault(hora, ___).___(accion)

    def sonar(self, hora):
        hechas = []
        for accion in self.tareas.___(hora, []):
            hechas.append(accion___)
        return hechas`,
      huecos: [
        { ok: ['{}', 'dict()'], pista: 'Un diccionario vacío.' },
        { ok: ['[]', 'list()'], pista: 'Lo que debe nacer si esa hora aún no existe: una lista vacía.' },
        { ok: ['append'], pista: 'El método que añade al final de una lista.' },
        { ok: ['get'], pista: 'El método que consulta una clave sin fallar si no está.' },
        { ok: ['()'], pista: 'Para llamar a una función guardada hace falta algo detrás de su nombre.' },
      ],
      comprueba: '(lambda a: (a.programar(7, lambda: "café"), a.programar(7, lambda: "ducha"), a.sonar(7), a.sonar(9))[2:] == (["café", "ducha"], []))(Alarma())',
    },
  },

  'dc-7': {
    corto: 'Proteger los datos',
    min: 10,
    ejemplos: ['CuentaBancaria("Ana").titular', 'CuentaBancaria("Ana").saldo'],
    video: [
      {
        titulo: 'La idea: la taquilla del cine',
        codigo: `sala.ocupadas          # mirar: sí
sala.reservar(2)       # cambiar: por la taquilla, con reglas
sala.ocupadas = 999    # a mano: prohibido`,
        subtitulos: [
          'Puedes mirar cuántas butacas hay ocupadas, pero no inventarte el número.',
          'Encapsular es guardar el dato dentro y cambiarlo solo por métodos con reglas.',
          'En el trabajo así nadie deja un dato imposible desde otra parte del programa.',
        ],
      },
      {
        titulo: 'Solo lectura con @property',
        codigo: `class Termometro:
    def __init__(self):
        self._grados = 20      # el _ avisa: es interno

    @property
    def grados(self):
        return self._grados

t = Termometro()
t.grados          # 20, sin paréntesis
t.grados = 50     # AttributeError`,
        subtitulos: [
          'Un guion bajo delante significa: no lo toques desde fuera.',
          '@property hace que el método se lea como si fuera un dato.',
          'Como no definimos cómo asignarlo, Python lo prohíbe.',
        ],
      },
      {
        titulo: 'Comprobar antes de cambiar',
        codigo: `def reservar(self, butacas):
    if butacas <= 0:
        raise ValueError("pide al menos una")
    if self._ocupadas + butacas > 50:
        raise ValueError("no caben")
    self._ocupadas += butacas`,
        subtitulos: [
          'raise detiene el método y avisa de que algo está mal.',
          'Primero van todas las comprobaciones; el cambio, al final.',
          'Si salta un error, el dato se queda como estaba.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def reservar(self, butacas):
    self._ocupadas += butacas        # mal: cambia primero
    if self._ocupadas > 50:
        raise ValueError("no caben")  # tarde: ya cambió`,
        subtitulos: [
          'El error más común: modificar y después comprobar.',
          'El error salta, pero el dato ya quedó estropeado.',
          'Otro clásico: olvidar @property y recibir el método en vez del número.',
        ],
      },
    ],
    traza: {
      codigo: `class Sala:
    def __init__(self):
        self._ocupadas = 0

    @property
    def ocupadas(self):
        return self._ocupadas

    def reservar(self, butacas):
        if butacas > 5:
            raise ValueError("no caben")
        self._ocupadas += butacas

sala = Sala()
sala.reservar(2)
try:
    sala.reservar(9)
except ValueError as error:
    print(error)
print(sala.ocupadas)`,
      notas: {
        5: 'Al crear la clase, marca ocupadas como propiedad.',
        14: 'Crea la sala. Python entra en __init__.',
        3: 'El dato interno empieza en 0.',
        15: 'Pide 2 butacas.',
        10: '¿Piden más de 5? Es la regla de esta sala.',
        12: 'No: la regla se cumple, así que suma.',
        16: 'try: intenta algo que puede fallar.',
        17: 'Pide 9 butacas.',
        11: 'Más de 5: lanza el error y no se suma nada.',
        18: 'except atrapa el ValueError.',
        19: 'Enseña el mensaje del error.',
        20: 'Lee la propiedad, sin paréntesis.',
        7: 'La propiedad devuelve el dato interno.',
        fin: 'La reserva imposible no cambió nada: siguen 2.',
      },
    },
    quiz: {
      pregunta: 'Al terminar, ¿cuánto vale sala.ocupadas?',
      expr: 'sala.ocupadas',
      opciones: ['2', '11', '0'],
      correcta: 0,
      porque: [
        'Eso es: solo entró la reserva válida.',
        'No: la de 9 lanzó el error antes de sumar.',
        'No: la primera reserva, de 2, sí se hizo.',
      ],
    },
    guiado: {
      enunciado: 'Completa **Bateria**: guarda la marca, empieza con carga 0, **carga** se lee pero no se asigna, y **cargar(puntos)** rechaza valores de 0 o menos.',
      codigo: `class Bateria:
    def __init__(self, marca):
        self.marca = marca
        self.___ = 0

    ___
    def carga(self):
        return self._carga

    def cargar(self, puntos):
        if puntos <= 0:
            ___ ValueError("los puntos deben ser positivos")
        self._carga ___ puntos`,
      huecos: [
        { ok: ['_carga'], pista: 'El dato interno lleva un guion bajo delante del nombre.' },
        { ok: ['@property'], pista: 'Lo que se pone encima para leer un método como un dato. Empieza por @.' },
        { ok: ['raise'], pista: 'La palabra que lanza un error.' },
        { ok: ['+='], pista: 'El signo que suma al valor que ya había.' },
      ],
      comprueba: '(lambda b: (b.cargar(30), b.cargar(20), b.carga)[2] == 50 and b.marca == "Volt")(Bateria("Volt"))',
    },
  },

  'dc-8': {
    corto: 'Herencia y polimorfismo',
    min: 10,
    ejemplos: ['Rectangulo(2, 3).describir()', 'Circulo(1).describir()', 'area_total([Rectangulo(2, 3), Circulo(1)])'],
    video: [
      {
        titulo: 'La idea: una familia',
        codigo: `Animal          # lo que todos comparten
  Perro         # hace "guau"
  Gato          # hace "miau"`,
        subtitulos: [
          'La clase madre guarda lo común a todos.',
          'Cada hija hereda eso y cambia solo lo suyo.',
          'Así no escribes lo mismo dos veces.',
        ],
      },
      {
        titulo: 'Madre e hija',
        codigo: `class Animal:
    def sonido(self):
        raise NotImplementedError   # cada hija pone el suyo

    def presentarse(self):
        return f"{type(self).__name__} dice {self.sonido()}"

class Perro(Animal):
    def sonido(self):
        return "guau"

Perro().presentarse()    # "Perro dice guau"`,
        subtitulos: [
          'class Perro(Animal) significa: Perro hereda de Animal.',
          'type(self).__name__ es el nombre de la clase del objeto.',
          'NotImplementedError avisa: esto lo tiene que escribir la hija.',
          'presentarse se escribe una vez y sirve para todas las hijas.',
        ],
      },
      {
        titulo: 'Polimorfismo y un poco de mates',
        codigo: `for animal in [Perro(), Gato()]:
    animal.sonido()     # cada uno responde a su manera

import math
2 * math.pi * 3         # la vuelta de una rueda de radio 3
5 ** 2                  # 25, cinco al cuadrado`,
        subtitulos: [
          'Polimorfismo: la misma orden, y cada objeto la cumple a su modo.',
          'math.pi es el número π.',
          '** eleva un número a una potencia.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `if isinstance(animal, Perro):    # mal: crece con cada tipo
    ruido = "guau"
elif isinstance(animal, Gato):
    ruido = "miau"

ruido = animal.sonido()          # bien`,
        subtitulos: [
          'El error más común: preguntar de qué tipo es cada objeto.',
          'Si mañana llega un Pato, con if hay que cambiar código en muchos sitios.',
          'Con polimorfismo basta crear la clase Pato con su sonido.',
        ],
      },
    ],
    traza: {
      codigo: `class Empleado:
    def ficha(self):
        return f"{type(self).__name__}: {self.sueldo()}"

class PorHoras(Empleado):
    def __init__(self, horas):
        self.horas = horas

    def sueldo(self):
        return self.horas * 10

class Fijo(Empleado):
    def sueldo(self):
        return 900

equipo = [PorHoras(20), Fijo()]
for persona in equipo:
    print(persona.ficha())`,
      notas: {
        16: 'Crea dos empleados de clases distintas.',
        7: 'PorHoras guarda sus horas.',
        17: 'Recorre el equipo, uno cada vez.',
        18: 'Pide la ficha. Ninguna hija la escribió: la heredan de Empleado.',
        3: 'Pone el nombre de la clase y llama al sueldo propio de ese objeto.',
        10: 'El sueldo por horas: horas por 10.',
        14: 'El sueldo fijo.',
        fin: 'Una sola ficha en la madre, un sueldo distinto en cada hija.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve PorHoras(5).ficha()?',
      expr: 'PorHoras(5).ficha()',
      opciones: ['"Empleado: 50"', '"PorHoras: 50"', '"PorHoras: 5"'],
      correcta: 1,
      porque: [
        'No: type(self) mira el objeto real, que es de PorHoras.',
        'Eso es: nombre de la clase hija y su propio cálculo.',
        'No: el sueldo multiplica las horas por 10.',
      ],
    },
    guiado: {
      enunciado: 'Completa la familia: **Moto** y **Camion** son vehículos. **total_ruedas** suma las ruedas de cualquier lista sin preguntar el tipo.',
      codigo: `class Vehiculo:
    def ruedas(self):
        raise ___

    def ficha(self):
        return f"{type(self).___} con {self.ruedas()} ruedas"

class Moto(___):
    def ruedas(self):
        return 2

class Camion(Vehiculo):
    def __init__(self, ejes):
        self.ejes = ejes

    def ___(self):
        return self.ejes * 2

def total_ruedas(vehiculos):
    return ___(v.ruedas() for v in vehiculos)`,
      huecos: [
        { ok: ['NotImplementedError', 'NotImplementedError()'], pista: 'El error que dice "esto lo tiene que implementar la hija".' },
        { ok: ['__name__'], pista: 'El nombre de una clase, con dos guiones bajos a cada lado.' },
        { ok: ['Vehiculo'], pista: 'Entre paréntesis va la clase madre.' },
        { ok: ['ruedas'], pista: 'La hija tiene que escribir el método que la madre dejó pendiente.' },
        { ok: ['sum'], pista: 'La función que suma.' },
      ],
      comprueba: 'Moto().ficha() == "Moto con 2 ruedas" and total_ruedas([Moto(), Camion(3)]) == 8',
    },
  },

  'dc-9': {
    corto: 'Composición',
    min: 10,
    ejemplos: ['Linea("boli", 1.5, 4).subtotal()', 'Pedido().agregar(Linea("libro", 10, 2)).agregar(Linea("boli", 1.5, 4)).total()', 'Pedido().agregar(Linea("libro", 10, 2)).agregar(Linea("boli", 1.5, 4)).cuantos()', 'Pedido().total()'],
    video: [
      {
        titulo: 'La idea: tiene un, no es un',
        codigo: `Playlist  tiene  Cancion, Cancion, Cancion
Coche     tiene  Motor
Perro     es un  Animal      # esto sí sería herencia`,
        subtitulos: [
          'Una lista de canciones no es una canción: tiene canciones.',
          'Componer es construir un objeto grande con objetos pequeños.',
          'En el trabajo se prefiere componer antes que heredar: es más fácil de cambiar.',
        ],
      },
      {
        titulo: 'La pieza pequeña',
        codigo: `class Cancion:
    def __init__(self, titulo, segundos):
        if segundos <= 0:
            raise ValueError("duración no válida")
        self.titulo = titulo
        self.segundos = segundos

    def minutos(self):
        return self.segundos / 60`,
        subtitulos: [
          'Cada pieza guarda sus datos y hace sus propias cuentas.',
          'Comprueba al nacer: así no puede existir una canción imposible.',
        ],
      },
      {
        titulo: 'El objeto que las contiene',
        codigo: `class Playlist:
    def __init__(self):
        self.canciones = []

    def agregar(self, cancion):
        self.canciones.append(cancion)
        return self

    def minutos(self):
        return sum(c.minutos() for c in self.canciones)

p = Playlist().agregar(Cancion("Sol", 120)).agregar(Cancion("Mar", 60))
p.minutos()    # 3.0`,
        subtitulos: [
          'La playlist guarda sus canciones en una lista propia.',
          'Delegar: no hace la cuenta de cada canción, se la pide a ella.',
          'return self devuelve la misma playlist, y así se puede encadenar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def agregar(self, cancion):
    self.canciones.append(cancion)     # mal: devuelve None

Playlist().agregar(a).agregar(b)
# AttributeError: 'NoneType' object has no attribute 'agregar'`,
        subtitulos: [
          'El error más común: olvidar return self.',
          'Sin él, el segundo agregar se pide a la nada.',
          'Otro clásico: repetir fuera las cuentas que la pieza ya sabe hacer.',
        ],
      },
    ],
    traza: {
      codigo: `class Foto:
    def __init__(self, mb):
        self.mb = mb

class Album:
    def __init__(self):
        self.fotos = []

    def meter(self, foto):
        self.fotos.append(foto)
        return self

    def peso(self):
        total = 0
        for foto in self.fotos:
            total += foto.mb
        return total

album = Album().meter(Foto(3)).meter(Foto(5))
print(album.peso())`,
      notas: {
        19: 'Crea el álbum y dos fotos, y encadena los dos meter.',
        7: 'El álbum empieza con su lista vacía.',
        3: 'Cada foto guarda su tamaño.',
        10: 'Mete la foto en la lista del álbum.',
        11: 'Devuelve el mismo álbum: por eso se puede seguir con otro punto.',
        20: 'Pide el peso total.',
        14: 'El total empieza en 0.',
        15: 'Recorre las fotos que contiene.',
        16: 'Pregunta a cada foto su tamaño y lo suma.',
        17: 'Devuelve el total.',
        fin: 'El álbum tiene fotos; cada foto sabe sus datos.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve Album().meter(Foto(2)).meter(Foto(2)).peso()?',
      expr: 'Album().meter(Foto(2)).meter(Foto(2)).peso()',
      opciones: ['2', '4', 'None'],
      correcta: 1,
      porque: [
        'No: hay dos fotos en la lista, no una.',
        'Eso es: los dos meter van al mismo álbum gracias a return self.',
        'No: peso termina con return total.',
      ],
    },
    guiado: {
      enunciado: 'Completa el **Tren**: tiene vagones. **enganchar** permite encadenar y **total** suma los pasajeros. Un vagón no admite pasajeros negativos.',
      codigo: `class Vagon:
    def __init__(self, pasajeros):
        if pasajeros < 0:
            raise ___("no puede ser negativo")
        self.pasajeros = pasajeros

class Tren:
    def __init__(self):
        self.vagones = ___

    def enganchar(self, vagon):
        self.vagones.___(vagon)
        return ___

    def total(self):
        return ___(v.pasajeros for v in self.vagones)`,
      huecos: [
        { ok: ['ValueError'], pista: 'El error que se usa cuando un valor no es válido.' },
        { ok: ['[]', 'list()'], pista: 'Una lista vacía.' },
        { ok: ['append'], pista: 'El método que añade al final.' },
        { ok: ['self'], pista: 'Para encadenar hay que devolver el propio tren.' },
        { ok: ['sum'], pista: 'La función que suma.' },
      ],
      comprueba: 'Tren().enganchar(Vagon(10)).enganchar(Vagon(5)).total() == 15 and Tren().total() == 0',
    },
  },
};
