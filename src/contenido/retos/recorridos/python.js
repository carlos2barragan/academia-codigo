// El recorrido "Mira → Entiende → Practica guiado" de los retos de la ruta de Python (py-1 a py-6).
// Todo usa un ejemplo PARECIDO al reto, nunca su solución. Los pasos de "Míralo funcionar" salen de ejecutar
// el ejemplo con Python (npm run trazas), por eso solo llevan notas por línea.

module.exports = {
  'py-1': {
    corto: 'Limpiar y dar la vuelta',
    min: 7,
    ejemplos: ['es_palindromo("Anita lava la tina")', 'es_palindromo("hola")', 'es_palindromo("¡Oso!")'],
    video: [
      {
        titulo: 'La idea: leer en un espejo',
        codigo: `palabra = "amor"
palabra[::-1]    # "roma"`,
        subtitulos: [
          'texto[::-1] lee el texto de atrás hacia delante.',
          'Entrega un texto nuevo; el original no cambia.',
          'Si un texto al revés es igual que al derecho, se lee igual en los dos sentidos.',
        ],
      },
      {
        titulo: 'Primero, limpiar',
        codigo: `numero = "55-1234 77"
"".join(c for c in numero if c.isdigit())   # "55123477"

"HOLA".lower()    # "hola"
"a".isalnum()     # True
"!".isalnum()     # False`,
        subtitulos: [
          'Se recorre carácter a carácter y se guardan solo los que sirven.',
          '"".join pega esos caracteres en un texto.',
          'isalnum pregunta si es letra o número: espacios y signos dan False.',
          'lower deja todo en minúsculas.',
        ],
      },
      {
        titulo: 'Comparar da True o False',
        codigo: `def es_reverso(a, b):
    return a.lower() == b.lower()[::-1]

es_reverso("Roma", "amor")   # True
es_reverso("casa", "saco")   # False`,
        subtitulos: [
          '== pregunta si dos textos son iguales.',
          'La comparación ya es True o False: se puede devolver tal cual.',
          'No hace falta ningún if.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `"Ana" == "Ana"[::-1]     # False: "A" no es "a"
"a la" == "a la"[::-1]   # False: el espacio estorba

texto.lower()            # mal: el resultado se pierde
texto = texto.lower()    # bien`,
        subtitulos: [
          'El error más común: comparar sin limpiar antes.',
          'Para Python, mayúsculas, espacios y signos cuentan.',
          'Los métodos de texto devuelven uno nuevo: guárdalo.',
        ],
      },
    ],
    traza: {
      codigo: `clave = "A-9 b"
limpia = ""
for c in clave:
    if c.isalnum():
        limpia += c.lower()
al_reves = limpia[::-1]
print(al_reves)`,
      notas: {
        1: 'Una clave con mayúscula, guion y espacio.',
        2: 'Empezamos con un texto vacío donde juntar lo que sirve.',
        3: 'c toma un carácter de la clave en cada vuelta.',
        4: '¿Este carácter es letra o número? El guion y el espacio dicen que no.',
        5: 'Sí lo es: se añade en minúscula al final de limpia.',
        6: 'Se da la vuelta al texto ya limpio.',
        7: 'Se imprime el resultado al revés.',
        fin: 'Fin. Primero se limpió y después se dio la vuelta.',
      },
    },
    quiz: {
      pregunta: '¿Qué texto queda en al_reves?',
      expr: 'al_reves',
      opciones: ['"b9a"', '"b 9-A"', '"a9b"'],
      correcta: 0,
      porque: [
        'Eso es: limpia vale "a9b" y al darle la vuelta queda "b9a".',
        'Esa sería la clave original al revés, sin limpiar.',
        'Ese es limpia, antes de darle la vuelta.',
      ],
    },
    guiado: {
      enunciado: 'Completa **es_reverso(a, b)**: True si b es a escrita al revés, sin importar mayúsculas, espacios ni signos.',
      codigo: `def solo_utiles(texto):
    limpio = ""
    for c in texto:
        if c.___():
            limpio += c.___()
    return limpio

def es_reverso(a, b):
    return solo_utiles(a) == solo_utiles(b)___`,
      huecos: [
        { ok: ['isalnum', 'isalpha'], pista: 'Pregunta si el carácter es letra o número.' },
        { ok: ['lower', 'casefold'], pista: 'Pasa a minúsculas.' },
        { ok: ['[::-1]'], pista: 'El corte con paso -1 da la vuelta al texto.' },
      ],
      comprueba: 'es_reverso("¡Roma!", "A m o r") and es_reverso("sol", "los.") and not es_reverso("casa", "saco")',
    },
  },

  'py-2': {
    corto: 'Contar con sum',
    min: 6,
    ejemplos: ['contar_vocales("Murciélago")', 'contar_vocales("xyz")', 'contar_vocales("AEIOU")'],
    video: [
      {
        titulo: 'La idea: ¿está en la bolsa?',
        codigo: `"o" in "oso"          # True
"p" in {"p", "q"}     # True
"z" in {"p", "q"}     # False`,
        subtitulos: [
          'in pregunta si algo está dentro de otra cosa.',
          'Un set es una bolsa de elementos sin repetidos, entre llaves.',
          'Buscar dentro de un set es muy rápido.',
        ],
      },
      {
        titulo: 'Hacer la bolsa',
        codigo: `signos = set(".,;!?")

"," in signos    # True
"a" in signos    # False`,
        subtitulos: [
          'set("...") mete en la bolsa cada carácter por separado.',
          'Así defines de una vez todo lo que quieres reconocer.',
          'Las letras con tilde son caracteres distintos: si las quieres, escríbelas.',
        ],
      },
      {
        titulo: 'sum: contar en una línea',
        codigo: `frase = "Ya, ya! Vale."
sum(1 for c in frase if c in signos)   # 3`,
        subtitulos: [
          'Léelo así: pon un 1 por cada carácter c de la frase que esté en signos.',
          'sum suma todos esos unos.',
          'No hace falta crear un contador ni usar +=.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `letras = "pqr"
"P" in letras           # False: es mayúscula
"P".lower() in letras   # True`,
        subtitulos: [
          'El error más común: olvidar las mayúsculas.',
          'Pasa el texto a minúsculas con lower() antes de mirar.',
          'Y no olvides las tildes: "é" no es "e".',
        ],
      },
    ],
    traza: {
      codigo: `signos = set(".!?")
frase = "Va. ¡YA!"
frase = frase.lower()
total = sum(1 for c in frase if c in signos)
print(total)`,
      notas: {
        1: 'La bolsa con los signos que queremos contar.',
        2: 'La frase que vamos a revisar.',
        3: 'La pasamos a minúsculas y guardamos el resultado.',
        4: 'Mira carácter a carácter y suma 1 cada vez que está en la bolsa.',
        5: 'Enseña cuántos encontró.',
        fin: 'Fin. Contó el punto y el cierre de exclamación; ¡ no estaba en la bolsa.',
      },
    },
    quiz: {
      pregunta: '¿Cuánto vale total?',
      expr: 'total',
      opciones: ['2', '3', '8'],
      correcta: 0,
      porque: [
        'Eso es: solo "." y "!" están en la bolsa.',
        '¡ no está en signos, así que no cuenta.',
        '8 es el largo de la frase. Solo cuentan los que están en la bolsa.',
      ],
    },
    guiado: {
      enunciado: 'Completa **contar_rst(texto)**: cuántas letras r, s o t tiene, sin importar las mayúsculas.',
      codigo: `def contar_rst(texto):
    buscadas = ___("rst")
    return ___(1 for c in texto.___() if c ___ buscadas)`,
      huecos: [
        { ok: ['set'], pista: 'La función que crea una bolsa sin repetidos.' },
        { ok: ['sum'], pista: 'La función que suma todos los unos.' },
        { ok: ['lower', 'casefold'], pista: 'Pasa a minúsculas.' },
        { ok: ['in'], pista: 'La palabra que pregunta si está dentro.' },
      ],
      comprueba: 'contar_rst("Restar TRES") == 7 and contar_rst("luna") == 0',
    },
  },

  'py-3': {
    corto: 'Agrupar y ordenar',
    min: 9,
    ejemplos: [
      'sueldo_por_depto([{"nombre": "Ana", "depto": "TI", "sueldo": 900}, {"nombre": "Luis", "depto": "Ventas", "sueldo": 700}, {"nombre": "Eva", "depto": "TI", "sueldo": 800}])',
      'sueldo_por_depto([])',
    ],
    video: [
      {
        titulo: 'La idea: montones por categoría',
        codigo: `sesiones = [
    {"materia": "inglés", "minutos": 20},
    {"materia": "SQL",    "minutos": 45},
    {"materia": "inglés", "minutos": 30},
]
sesiones[0]["materia"]    # "inglés"`,
        subtitulos: [
          'Una lista de diccionarios es un fajo de fichas.',
          'Cada ficha guarda datos con nombre, y se leen con corchetes.',
          'Queremos un montón por materia y saber cuánto suma cada uno.',
        ],
      },
      {
        titulo: 'Sumar en su montón',
        codigo: `totales = {}
for s in sesiones:
    m = s["materia"]
    totales[m] = totales.get(m, 0) + s["minutos"]

# {"inglés": 50, "SQL": 45}`,
        subtitulos: [
          'El diccionario totales tiene una entrada por materia.',
          'get(m, 0) da lo que ya había, o 0 si es la primera vez.',
          'Atajo que verás en el trabajo: defaultdict(float), de collections, crea cada montón solo.',
        ],
      },
      {
        titulo: 'Ordenar con sorted',
        codigo: `edades = {"Ana": 30, "Luis": 19, "Eva": 44}
filas = edades.items()    # ("Ana", 30), ("Luis", 19), ("Eva", 44)

sorted(filas, key=lambda f: f[1])
# [("Luis", 19), ("Ana", 30), ("Eva", 44)]
sorted(filas, key=lambda f: f[1], reverse=True)
# [("Eva", 44), ("Ana", 30), ("Luis", 19)]`,
        subtitulos: [
          'items() convierte el diccionario en parejas (clave, valor).',
          'key dice por qué dato ordenar: f[0] es el nombre y f[1] el número.',
          'reverse=True ordena de mayor a menor.',
          'sorted devuelve una lista nueva.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `totales[m] += 10              # KeyError si m aún no existe
totales[m] = s["minutos"]     # mal: pisa lo que había
sorted(totales)               # mal: solo las claves, sin números`,
        subtitulos: [
          'El error más común: sumar sobre una clave que todavía no existe.',
          'Otro: guardar con = y perder lo acumulado.',
          'Para ordenar parejas, ordena items(), no el diccionario solo.',
        ],
      },
    ],
    traza: {
      codigo: `votos = [("pizza", 2), ("tacos", 5), ("pizza", 1)]
totales = {}
for comida, n in votos:
    totales[comida] = totales.get(comida, 0) + n
orden = sorted(totales.items(), key=lambda f: f[1], reverse=True)
print(orden)`,
      notas: {
        1: 'Tres votos: la pizza aparece dos veces.',
        2: 'El diccionario donde acumular, vacío.',
        3: 'En cada vuelta se saca el nombre de la comida y su número.',
        4: 'Lo que ya tenía esa comida (o 0) más los votos nuevos.',
        5: 'Ordena las parejas por el número, de mayor a menor.',
        6: 'Enseña la lista ordenada.',
        fin: 'Fin. Los tacos van primero porque tienen más votos.',
      },
    },
    quiz: {
      pregunta: '¿Qué pareja queda primera en orden?',
      expr: 'orden[0]',
      opciones: ['("pizza", 3)', '("tacos", 5)', '("pizza", 2)'],
      correcta: 1,
      porque: [
        'La pizza suma 3, y 3 es menos que 5.',
        'Eso es: con reverse=True el número más grande va primero.',
        'Las dos entradas de pizza se juntaron: 2 + 1 = 3.',
      ],
    },
    guiado: {
      enunciado: 'Completa **minutos_por_materia(sesiones)**: parejas (materia, total), de más a menos minutos.',
      codigo: `def minutos_por_materia(sesiones):
    totales = {}
    for s in sesiones:
        m = s["materia"]
        totales[m] = totales.___(m, 0) + s[___]
    return ___(totales.___(), key=lambda f: f[___], reverse=___)`,
      huecos: [
        { ok: ['get'], pista: 'El método que devuelve un valor por defecto si no está la clave.' },
        { ok: ['"minutos"'], pista: 'El nombre del dato de la ficha, entre comillas.' },
        { ok: ['sorted'], pista: 'La función que entrega una lista ordenada.' },
        { ok: ['items'], pista: 'El método que da las parejas (clave, valor).' },
        { ok: ['1'], pista: 'La posición del número dentro de la pareja (se cuenta desde 0).' },
        { ok: ['True'], pista: 'Para que vaya de mayor a menor.' },
      ],
      comprueba: 'minutos_por_materia([{"materia": "SQL", "minutos": 10}, {"materia": "Java", "minutos": 40}, {"materia": "SQL", "minutos": 5}]) == [("Java", 40), ("SQL", 15)]',
    },
  },

  'py-4': {
    corto: 'Decoradores',
    min: 10,
    ejemplos: ['cronometro(sum)([1, 2, 3])', 'cronometro(len)("hola")'],
    video: [
      {
        titulo: 'La idea: una función es un valor',
        codigo: `def saludar():
    print("Hola")

otra = saludar    # sin paréntesis: no la llama
otra()            # ahora sí: Hola`,
        subtitulos: [
          'En Python una función se puede guardar y pasar como cualquier dato.',
          'Sin paréntesis hablas de la función; con paréntesis la ejecutas.',
          'Gracias a eso, una función puede recibir otra.',
        ],
      },
      {
        titulo: 'Envolver una función',
        codigo: `def con_aviso(func):
    def envoltura(*args, **kwargs):
        print("Antes")
        resultado = func(*args, **kwargs)
        print("Después")
        return resultado
    return envoltura

@con_aviso            # igual que: doblar = con_aviso(doblar)
def doblar(n):
    return n * 2`,
        subtitulos: [
          'Un decorador recibe una función y devuelve otra que la envuelve, como un regalo.',
          '*args, **kwargs significa "los argumentos que sean", y se reenvían igual.',
          'Se guarda lo que devuelve la original y se devuelve al final.',
          '@con_aviso encima de una función le pone el envoltorio.',
        ],
      },
      {
        titulo: 'Conservar el nombre y medir el tiempo',
        codigo: `import functools
import time

@functools.wraps(func)     # va justo encima de la envoltura

antes = time.perf_counter()
sum(range(1_000_000))
segundos = time.perf_counter() - antes
print(f"{segundos:.4f}s")`,
        subtitulos: [
          'Sin wraps, doblar.__name__ diría "envoltura" y se perdería la docstring.',
          'perf_counter es un reloj preciso: lo miras antes, lo miras después y restas.',
          ':.4f enseña el número con 4 decimales.',
          'Con try y finally, lo de finally se hace aunque la función falle.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def envoltura(*args, **kwargs):
    func(*args, **kwargs)     # mal: el resultado se pierde

def con_aviso(func):
    def envoltura(*args, **kwargs):
        return func(*args, **kwargs)
    # mal: falta "return envoltura"`,
        subtitulos: [
          'El error más común: no devolver lo que devuelve la función original.',
          'Otro: olvidar return envoltura; la función decorada pasa a ser None.',
          'En el trabajo los decoradores sirven para medir, registrar o reintentar.',
        ],
      },
    ],
    traza: {
      codigo: `def gritar(func):
    def envoltura(*args):
        texto = func(*args)
        return texto.upper()
    return envoltura

@gritar
def saludo(nombre):
    return "hola " + nombre

print(saludo("ana"))`,
      notas: {
        7: 'Al llegar a @gritar, Python prepara el envoltorio para saludo.',
        5: 'gritar devuelve la envoltura. A partir de ahora, saludo es esa envoltura.',
        11: 'Llamas a saludo, pero quien contesta es la envoltura.',
        3: 'La envoltura llama a la función original y guarda lo que devuelve.',
        9: 'Aquí corre la saludo original: junta los textos.',
        4: 'La envoltura transforma el resultado y lo devuelve.',
        fin: 'Fin. La función original no se tocó; se le añadió algo alrededor.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve saludo("eva") después de decorarla?',
      expr: 'saludo("eva")',
      opciones: ['"hola eva"', '"HOLA EVA"', 'None'],
      correcta: 1,
      porque: [
        'Eso devolvería la original, pero ahora contesta la envoltura.',
        'Eso es: la envoltura recibe "hola eva" y lo devuelve en mayúsculas.',
        'None saldría si la envoltura no tuviera return.',
      ],
    },
    guiado: {
      enunciado: 'Completa el decorador **con_corchetes**: mete el resultado entre [ ] sin cambiar el nombre de la función.',
      codigo: `import functools

def con_corchetes(func):
    @functools.___(func)
    def envoltura(*args, ___):
        resultado = ___(*args, **kwargs)
        return "[" + resultado + "]"
    return ___

@con_corchetes
def saludar(nombre):
    return "hola " + nombre`,
      huecos: [
        { ok: ['wraps'], pista: 'La herramienta de functools que copia el nombre y la docstring.' },
        { ok: ['**kwargs'], pista: 'Los argumentos con nombre: lleva dos asteriscos.' },
        { ok: ['func'], pista: 'La función original que llegó como parámetro.' },
        { ok: ['envoltura'], pista: 'El decorador entrega la función nueva, sin paréntesis.' },
      ],
      comprueba: 'saludar("ana") == "[hola ana]" and saludar(nombre="eva") == "[hola eva]" and saludar.__name__ == "saludar"',
    },
  },

  'py-5': {
    corto: 'Generadores con yield',
    min: 9,
    ejemplos: ['primeros(8)', 'primeros(1)', 'primeros(0)'],
    video: [
      {
        titulo: 'La idea: servir de uno en uno',
        codigo: `def turnos():
    yield 1
    yield 2
    yield 3

g = turnos()
next(g)    # 1
next(g)    # 2`,
        subtitulos: [
          'yield entrega un valor y deja la función en pausa.',
          'Cuando pides otro con next, sigue justo donde se quedó.',
          'Es como la máquina de turnos: da el siguiente solo cuando lo pides.',
        ],
      },
      {
        titulo: 'Un generador sin final',
        codigo: `def potencias():
    n = 1
    while True:
        yield n
        n = n * 2     # 1, 2, 4, 8, 16, ...`,
        subtitulos: [
          'while True repite para siempre.',
          'No se cuelga, porque en cada yield se queda esperando.',
          'Solo guarda el valor actual: casi no gasta memoria.',
        ],
      },
      {
        titulo: 'Cortar con islice y cambiar dos a la vez',
        codigo: `from itertools import islice

list(islice(potencias(), 4))    # [1, 2, 4, 8]

x, y = 10, 3
x, y = y, x - y     # x = 3, y = 7`,
        subtitulos: [
          'islice toma solo los primeros que le digas, y list los junta en una lista.',
          'En x, y = ..., primero calcula toda la derecha con los valores viejos y luego guarda.',
          'La serie de Fibonacci es 0, 1, 1, 2, 3, 5, 8: cada número es la suma de los dos anteriores.',
          'Para seguir una serie así basta con recordar dos números.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def potencias():
    n = 1
    while True:
        return n          # mal: sale a la primera

# con el generador de verdad (con yield):
list(potencias())         # mal: nunca termina`,
        subtitulos: [
          'El error más común: poner return donde va yield.',
          'Y pedir la lista entera de algo infinito: córtalo con islice.',
          'En el trabajo, los generadores sirven para leer archivos enormes línea a línea.',
        ],
      },
    ],
    traza: {
      codigo: `from itertools import islice

def triangulares():
    total, paso = 0, 1
    while True:
        yield total
        total, paso = total + paso, paso + 1

lista = list(islice(triangulares(), 4))
print(lista)`,
      notas: {
        1: 'Trae islice, la herramienta para cortar.',
        9: 'Pide 4 valores al generador y los junta en una lista.',
        4: 'El generador arranca: crea sus dos variables.',
        5: 'Un bucle sin final.',
        6: 'Entrega total y se queda en pausa hasta que le pidan otro.',
        7: 'Al volver, cambia las dos variables a la vez.',
        10: 'Enseña los cuatro valores.',
        fin: 'Fin. El generador quedó en pausa: solo calculó lo que se le pidió.',
      },
    },
    quiz: {
      pregunta: '¿Qué hay en lista?',
      expr: 'lista',
      opciones: ['[0, 1, 3, 6]', '[1, 3, 6, 10]', '[0, 1, 2, 3]'],
      correcta: 0,
      porque: [
        'Eso es: entrega total antes de cambiarlo, así que empieza en 0.',
        'El primer yield ocurre antes de sumar nada.',
        'Lo que sube de uno en uno es paso, no total.',
      ],
    },
    guiado: {
      enunciado: 'Completa **dobles()**, que no acaba nunca (1, 2, 4, 8...), y **primeros_dobles(n)**.',
      codigo: `from itertools import islice

def dobles():
    actual, siguiente = 1, 2
    while ___:
        ___ actual
        actual, siguiente = ___, siguiente * 2

def primeros_dobles(n):
    return ___(___(dobles(), n))`,
      huecos: [
        { ok: ['True'], pista: 'La condición que siempre se cumple.' },
        { ok: ['yield'], pista: 'La palabra que entrega un valor y pausa.' },
        { ok: ['siguiente'], pista: 'El actual de la próxima vuelta es el que ahora es...' },
        { ok: ['list'], pista: 'Convierte lo que salga en una lista.' },
        { ok: ['islice'], pista: 'La herramienta que toma solo los primeros n.' },
      ],
      comprueba: 'primeros_dobles(5) == [1, 2, 4, 8, 16] and primeros_dobles(0) == []',
    },
  },

  'py-6': {
    corto: 'Asyncio con límite',
    min: 11,
    ejemplos: ['asyncio.run(descargar("abc"))', 'asyncio.run(descargar_todas(["a.com", "bb.com", "ccc.com", "dddd.com"]))'],
    video: [
      {
        titulo: 'La idea: un camarero',
        codigo: `import asyncio

async def hacer_cafe():
    await asyncio.sleep(1)    # mientras espera, otros avanzan
    return "café"

asyncio.run(hacer_cafe())     # "café"`,
        subtitulos: [
          'Un buen camarero no se queda mirando la cafetera: atiende otra mesa.',
          'async def crea una tarea que puede pausarse (una corrutina).',
          'await significa "espero aquí, y mientras que avancen otros".',
          'asyncio.run arranca todo; asyncio.sleep imita una espera como la de internet.',
        ],
      },
      {
        titulo: 'Varias a la vez: gather',
        codigo: `async def main():
    pedidos = ["té", "café", "jugo"]
    return await asyncio.gather(
        *(preparar(p) for p in pedidos)
    )`,
        subtitulos: [
          'gather lanza varias corrutinas juntas y espera a todas.',
          'Tres esperas de 1 segundo tardan 1 segundo, no 3.',
          'Los resultados llegan en el mismo orden en que las pasaste.',
          'El asterisco reparte los elementos como argumentos separados.',
        ],
      },
      {
        titulo: 'Un máximo a la vez: Semaphore',
        codigo: `cafetera = asyncio.Semaphore(2)    # 2 huecos

async def usar_cafetera(nombre):
    async with cafetera:           # espera un hueco libre
        await asyncio.sleep(1)
        return "listo " + nombre`,
        subtitulos: [
          'Un semáforo reparte un número fijo de fichas.',
          'async with toma una ficha y la devuelve al salir.',
          'Con 2 fichas, el tercero espera su turno.',
          'Si el límite llega como parámetro, crea el semáforo dentro de esa función y compártelo con las tareas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `time.sleep(1)             # mal: congela a todos
await asyncio.sleep(1)    # bien

hacer_cafe()              # mal: sin await no se ejecuta
await hacer_cafe()        # bien`,
        subtitulos: [
          'El error más común: usar time.sleep dentro de async.',
          'Llamar a una corrutina sin await no la ejecuta.',
          'Y un semáforo nuevo en cada tarea no limita nada: debe ser el mismo para todas.',
        ],
      },
    ],
    traza: {
      codigo: `import asyncio

async def preparar(plato, fogon):
    async with fogon:
        await asyncio.sleep(0)
        return plato.upper()

async def main():
    fogon = asyncio.Semaphore(1)
    return await asyncio.gather(preparar("sopa", fogon), preparar("pan", fogon))

print(asyncio.run(main()))`,
      notas: {
        1: 'Trae asyncio.',
        3: 'Define la corrutina preparar. Todavía no la ejecuta.',
        8: 'Define main. Todavía no la ejecuta.',
        12: 'asyncio.run arranca main y, al final, se imprime lo que devuelva.',
        9: 'Un solo fogón para todos: un semáforo con 1 ficha.',
        10: 'gather lanza las dos preparaciones juntas.',
        4: 'Pide el fogón con async with (y lo suelta al salir). Si está ocupado, espera.',
        5: 'Una espera con await: aquí puede avanzar otra tarea.',
        6: 'Devuelve el plato en mayúsculas y libera el fogón.',
        fin: 'Fin. Los resultados salen en el orden en que se pidieron.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve asyncio.run(main())?',
      expr: 'asyncio.run(main())',
      opciones: ['["SOPA", "PAN"]', '["PAN", "SOPA"]', '"SOPAPAN"'],
      correcta: 0,
      porque: [
        'Eso es: gather respeta el orden en que le pasaste las tareas.',
        'gather no ordena por quién termina: respeta tu orden.',
        'gather devuelve una lista con un resultado por tarea.',
      ],
    },
    guiado: {
      enunciado: 'Completa un reparto en el que solo hay 2 motos: nunca puede haber más de 2 entregas a la vez.',
      codigo: `import asyncio

async def entregar(paquete, motos):
    ___ with motos:
        await asyncio.___(0)
        return "entregado " + paquete

async def reparto(paquetes):
    motos = asyncio.___(2)
    return await asyncio.___(*(entregar(p, motos) for p in paquetes))

resultado = asyncio.___(reparto(["a", "b", "c"]))`,
      huecos: [
        { ok: ['async'], pista: 'El with de una corrutina lleva esta palabra delante.' },
        { ok: ['sleep'], pista: 'La espera que no congela a los demás.' },
        { ok: ['Semaphore', 'BoundedSemaphore'], pista: 'El que reparte un número fijo de fichas.' },
        { ok: ['gather'], pista: 'Lanza todas las tareas y junta los resultados.' },
        { ok: ['run'], pista: 'Arranca el programa asíncrono.' },
      ],
      comprueba: 'resultado == ["entregado a", "entregado b", "entregado c"]',
    },
  },
};
