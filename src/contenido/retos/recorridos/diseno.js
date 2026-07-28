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
};
