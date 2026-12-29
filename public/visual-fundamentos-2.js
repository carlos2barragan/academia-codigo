// Lecciones visuales del curso Fundamentos (2 de 2): texto y errores, HTTP, Java, recetas y la cafetería.
// El formato está explicado en leccion-visual.js. Lo marcado con `simulado` muestra una salida de ejemplo (red o Java).
(() => {
  'use strict';
  const { dato, proceso, casillas, pregunta } = (typeof module !== 'undefined' ? require('./leccion-visual') : window.LeccionVisual).piezas;
  const py = (texto) => [{ archivo: 'programa.py', lenguaje: 'python', texto }];
  const java = (archivo, texto) => [{ archivo, lenguaje: 'java', texto }];
  const base = { lectura: true, columna: 'Código' };
  const MEMORIA = 'Memoria del programa';

  // ── Texto, diccionarios y errores ───────────────────────
  const texto = {
    ...base, archivo: 'texto-diccionarios-errores', titulo: 'Texto, diccionarios y errores',
    gancho: 'Un error es una nota que te dice dónde mirar',
    intro: 'Aprenderás a sacar partes de un texto, a buscar por nombre en un diccionario y a leer un error de abajo arriba.',
    modulos: [
      {
        id: 'texto', titulo: 'El texto es una fila de letras', corto: 'Texto', marco: MEMORIA,
        explicacion: 'Cada letra ocupa una casilla numerada, igual que en una lista. Los métodos, como `upper()`, crean un texto nuevo. El original no cambia, como cuando fotocopias una hoja y escribes en la copia.',
        clave: 'Los métodos de texto devuelven una copia: guárdala.',
        codigo: py('palabra = "hola"\nprint(palabra[0])\npalabra.upper()\nprint(palabra)\npalabra = palabra.upper()\nprint(palabra)'),
        pasos: [
          { linea: 1, explicacion: 'Cuatro letras, con índices del 0 al 3.', poner: casillas('t', ['h', 'o', 'l', 'a'], 0), foco: ['t0', 't1', 't2', 't3'] },
          { linea: 2, explicacion: '`palabra[0]` es la primera letra.', poner: { t0: { estado: 'ahora' } }, foco: ['t0'], salida: 'h' },
          { linea: 3, explicacion: '`upper()` crea una copia en mayúsculas, pero nadie la guarda y se pierde.', poner: { t0: { estado: '' }, copia: proceso('"HOLA"', 'copia sin guardar', 1, 0, 1, 'apagado') }, foco: ['copia'] },
          { linea: 4, explicacion: 'Por eso `palabra` sigue en minúsculas.', quitar: ['copia'], foco: ['t0', 't1', 't2', 't3'], salida: 'hola' },
          { linea: [5, 6], explicacion: 'Al guardar la copia con `=`, ahora sí cambia.', poner: { t0: { texto: 'H' }, t1: { texto: 'O' }, t2: { texto: 'L' }, t3: { texto: 'A' } }, foco: ['t0', 't1', 't2', 't3'], salida: 'HOLA' },
        ],
        error: {
          malo: 'palabra = "hola"\npalabra[0] = "H"', mensaje: "TypeError: 'str' object does not support item assignment",
          causa: 'un texto no se puede modificar letra a letra.', solucion: 'crea un texto nuevo y guárdalo:', codigo: 'palabra = "hola"\npalabra = palabra.replace("h", "H")',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'usuario.py',
          enunciado: 'Completa `limpiar(usuario)`: quita los espacios de los extremos y pasa el texto a minúsculas.',
          inicial: 'def limpiar(usuario):\n    return usuario', pista: '`strip()` quita los espacios y `lower()` pasa a minúsculas. Puedes encadenarlos.',
          solucion: 'def limpiar(usuario):\n    return usuario.strip().lower()', logro: 'Esto se hace en casi todos los formularios.',
          pruebas: [
            { texto: 'Limpia espacios y mayúsculas', expr: 'limpiar("  Ana ")', espera: "'ana'", aviso: 'Usa los dos métodos y devuelve el resultado.' },
            { texto: 'Conserva los espacios de en medio', expr: 'limpiar("Ana Ruiz")', espera: "'ana ruiz'", aviso: 'Quita solo los de los extremos, con `strip()`.' },
          ],
        },
        hoja: [['texto.lower()', 'Copia en minúsculas.', '"Hola".lower()'], ['texto.strip()', 'Copia sin espacios en los extremos.', '" hola ".strip()'], ['texto.split(",")', 'Parte el texto en una lista.', '"a,b".split(",")'], ['"-".join(lista)', 'Une una lista en un texto.', '"-".join(["a", "b"])']],
      },
      {
        id: 'dic', titulo: 'Diccionarios: buscar por nombre', corto: 'Diccionario', marco: MEMORIA,
        explicacion: 'Un diccionario guarda parejas de clave y valor, como una agenda. Buscas por la clave y obtienes el valor. No importa en qué posición esté.',
        clave: 'Con corchetes, una clave que falta da error; con `get`, eliges qué devolver.',
        codigo: py('edades = {"Ana": 30, "Luis": 25}\nprint(edades["Ana"])\nedades["Zoe"] = 41\nedades["Luis"] = 26\nprint(edades.get("Pepe", 0))\nprint(len(edades))'),
        pasos: [
          { linea: 1, explicacion: 'Dos parejas. Debajo de cada valor está su clave.', poner: casillas('e', [30, 25], 0, ['"Ana"', '"Luis"'], 3), foco: ['e0', 'e1'] },
          { linea: 2, explicacion: 'Pedimos la clave Ana y nos da 30.', poner: { e0: { estado: 'ahora' } }, foco: ['e0'], salida: '30' },
          { linea: 3, explicacion: 'Zoe no existía: se crea una pareja nueva.', poner: { e0: { estado: '' }, e2: { clase: 'casilla', texto: '41', sub: '"Zoe"', fila: 0, col: 2, de: 3, estado: 'bien' } }, foco: ['e2'] },
          { linea: 4, explicacion: 'Luis ya existía: su valor se reemplaza.', poner: { e2: { estado: '' }, e1: { texto: '26', estado: 'ahora' } }, foco: ['e1'] },
          { linea: 5, explicacion: 'Pepe no está. `get` devuelve el 0 que le indicamos, sin error y sin añadirlo.', poner: { e1: { estado: '' }, g: proceso('0', '"Pepe" no está', 1) }, foco: ['g'], salida: '0' },
          { linea: 6, explicacion: 'Sigue habiendo tres parejas.', quitar: ['g'], foco: ['e0', 'e1', 'e2'], salida: '3' },
        ],
        error: {
          malo: 'edades = {"Ana": 30}\nprint(edades["Pepe"])', mensaje: "KeyError: 'Pepe'",
          causa: 'pediste con corchetes una clave que no existe.', solucion: 'usa `get` si puede faltar:', codigo: 'edades = {"Ana": 30}\nprint(edades.get("Pepe", 0))',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'python', archivo: 'stock.py',
          enunciado: '`unidades(stock, producto)` falla cuando el producto no está. Debe devolver `0` en ese caso.',
          inicial: 'def unidades(stock, producto):\n    return stock[producto]', pista: 'Cambia los corchetes por el método que admite un valor por defecto.',
          solucion: 'def unidades(stock, producto):\n    return stock.get(producto, 0)', logro: 'Un dato que falta ya no detiene el programa.',
          pruebas: [
            { texto: 'Encuentra un producto', expr: 'unidades({"pan": 4}, "pan")', espera: '4', aviso: 'Los productos que existen deben seguir funcionando.' },
            { texto: 'Si no está, devuelve 0', expr: 'unidades({"pan": 4}, "leche")', espera: '0', aviso: 'Usa `stock.get(producto, 0)`.' },
          ],
        },
        hoja: [['d[clave]', 'Lee un valor; da KeyError si falta.', 'edades["Ana"]'], ['d.get(clave, x)', 'Lee un valor; devuelve x si falta.', 'edades.get("Pepe", 0)'], ['d[clave] = valor', 'Crea o cambia una pareja.', 'edades["Zoe"] = 41'], ['for k, v in d.items():', 'Recorre las parejas.', 'for nombre, edad in edades.items():']],
      },
      {
        id: 'contar', titulo: 'Contar con un diccionario', corto: 'Contar', marco: 'Recorrido',
        explicacion: 'Para contar votos necesitas un contador por candidato. El diccionario los guarda todos juntos. Si es la primera vez que aparece uno, `get` hace que empiece en 0.',
        clave: 'Lo que había, o 0 si es la primera vez, más 1.',
        codigo: py('conteo = {}\nfor letra in "ana":\n    conteo[letra] = conteo.get(letra, 0) + 1\nprint(conteo)'),
        pasos: [
          { linea: 1, explicacion: 'Empezamos sin ningún contador.', poner: casillas('l', ['a', 'n', 'a'], 0), foco: ['l0', 'l1', 'l2'] },
          { linea: [2, 3], explicacion: 'Primera letra: `a`. No tiene contador, así que 0 + 1 = 1.', poner: { l0: { estado: 'ahora' }, a: dato('conteo["a"]', 1, 1, 0, 2) }, flechas: [{ de: 'l0', a: 'a', fluye: true }], foco: ['a'] },
          { linea: [2, 3], explicacion: 'Segunda letra: `n`. También es nueva: 0 + 1 = 1.', poner: { l0: { estado: 'apagado' }, l1: { estado: 'ahora' }, n: dato('conteo["n"]', 1, 1, 1, 2) }, flechas: [{ de: 'l1', a: 'n', fluye: true }], foco: ['n'] },
          { linea: [2, 3], explicacion: 'Tercera letra: otra `a`. Su contador ya vale 1, así que sube a 2.', poner: { l1: { estado: 'apagado' }, l2: { estado: 'ahora' }, a: { texto: '2' } }, flechas: [{ de: 'l2', a: 'a', fluye: true }], foco: ['a'] },
          { linea: 4, explicacion: 'Cada clave quedó con su cuenta.', poner: { l2: { estado: 'apagado' }, a: { estado: 'bien' }, n: { estado: 'bien' } }, flechas: [], foco: ['a', 'n'], salida: "{'a': 2, 'n': 1}" },
        ],
        error: {
          malo: 'conteo = {}\nfor letra in "ana":\n    conteo[letra] += 1', mensaje: "KeyError: 'a'",
          causa: '`+= 1` necesita un valor anterior, y la primera vez no existe.', solucion: 'empieza en 0 con `get`:', codigo: 'conteo = {}\nfor letra in "ana":\n    conteo[letra] = conteo.get(letra, 0) + 1',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'votos.py',
          enunciado: 'Completa `contar_votos(votos)`: recibe una lista de nombres y devuelve un diccionario con los votos de cada uno.',
          inicial: 'def contar_votos(votos):\n    conteo = {}\n    # cuenta aquí\n    return conteo', pista: 'Es la misma línea del ejemplo, con `nombre` en lugar de `letra`.',
          solucion: 'def contar_votos(votos):\n    conteo = {}\n    for nombre in votos:\n        conteo[nombre] = conteo.get(nombre, 0) + 1\n    return conteo',
          logro: 'Este patrón sirve para palabras, pedidos o visitas.',
          pruebas: [
            { texto: 'Cuenta los repetidos', expr: 'contar_votos(["Ana", "Luis", "Ana"])', espera: "{'Ana': 2, 'Luis': 1}", aviso: 'Ana tiene dos votos y Luis, uno.' },
            { texto: 'Sin votos devuelve {}', expr: 'contar_votos([])', espera: '{}', aviso: 'Deja `conteo = {}` antes del bucle y el `return` después.' },
          ],
        },
        hoja: [['c[x] = c.get(x, 0) + 1', 'Suma 1 al contador de x.', 'conteo[letra] = conteo.get(letra, 0) + 1']],
      },
      {
        id: 'errores', titulo: 'Leer y manejar un error', corto: 'Errores', marco: 'Camino del programa',
        explicacion: 'Cuando algo falla, Python se detiene y escribe el motivo en la última línea. Con `try` preparas un plan B para un fallo que esperas. Es la red del trapecista: no evita la caída, evita el golpe.',
        clave: 'Lee el error desde abajo: primero qué pasó y luego dónde.',
        codigo: py('texto = "abc"\ntry:\n    numero = int(texto)\n    print("Convertido")\nexcept ValueError:\n    numero = 0\n    print("Eso no era un número")\nprint(numero)'),
        pasos: [
          { linea: 1, explicacion: 'El usuario escribió letras donde esperábamos un número.', poner: { texto: dato('texto', '"abc"', 0) }, foco: ['texto'] },
          { linea: 3, explicacion: 'Dentro del `try`, `int("abc")` no puede convertir y lanza un `ValueError`.', poner: { intento: proceso('int("abc")', 'ValueError', 1, 0, 1, 'mal') }, flechas: [{ de: 'texto', a: 'intento', fluye: true }], foco: ['intento'] },
          { linea: 5, explicacion: 'La línea 4 se salta. Python busca un `except` para ese tipo de error y lo encuentra.', poner: { plan: dato('except ValueError', 'Plan B', 2) }, flechas: [{ de: 'intento', a: 'plan', texto: 'salta', fluye: true }], foco: ['plan'] },
          { linea: [6, 7], explicacion: 'Ejecuta el plan B: guarda 0 y avisa.', poner: { plan: { texto: 'numero = 0', estado: 'bien' } }, flechas: [], foco: ['plan'], salida: 'Eso no era un número' },
          { linea: 8, explicacion: 'El programa sigue vivo.', foco: ['plan'], salida: '0' },
        ],
        error: {
          malo: 'def promedio(nums):\n    return sum(nums) / len(nums)\n\nprint(promedio([]))', mensaje: 'ZeroDivisionError: division by zero',
          causa: 'la última línea dice qué pasó: una división entre cero. La lista vacía mide 0.', solucion: 'comprueba ese caso antes de dividir:', codigo: 'def promedio(nums):\n    if not nums:\n        return 0\n    return sum(nums) / len(nums)\n\nprint(promedio([]))',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'python', archivo: 'edad.py',
          enunciado: '`leer_edad("abc")` debería devolver `None`, pero el programa se detiene porque el `except` espera otro error. Corrígelo.',
          inicial: 'def leer_edad(texto):\n    try:\n        return int(texto)\n    except KeyError:\n        return None',
          pista: 'Pulsa Ejecutar y lee la última línea del error: ahí está el nombre que necesitas.',
          solucion: 'def leer_edad(texto):\n    try:\n        return int(texto)\n    except ValueError:\n        return None',
          logro: 'Has usado el propio mensaje de error para encontrar la solución.',
          pruebas: [
            { texto: 'Convierte una edad válida', expr: 'leer_edad("30")', espera: '30', aviso: 'Lo que ya funcionaba debe seguir igual.' },
            { texto: 'Con letras devuelve None', expr: 'leer_edad("abc")', espera: 'None', aviso: 'Captura el error que lanza `int()` con letras.' },
            { texto: 'Captura un error concreto', patron: /except\s+\(?\s*ValueError/, aviso: 'No uses un `except:` vacío: escondería cualquier otro fallo.' },
          ],
        },
        hoja: [['try: … except Tipo:', 'Plan B para un error esperado.', 'except ValueError:'], ['raise Tipo("motivo")', 'Avisa tú de un error.', 'raise ValueError("n < 0")']],
      },
    ],
    quiz: [
      pregunta('¿Por dónde se empieza a leer un error de Python?', 2, [['Por la primera línea', 'Esa solo anuncia el recorrido.'], ['Por el medio', 'Ahí están las llamadas intermedias.'], ['Por la última línea', 'Dice el tipo de error y la causa.']]),
      pregunta('¿Qué devuelve `{"a": 1}.get("b", 0)`?', 0, [['0', 'La clave falta y se usa el valor indicado.'], ['KeyError', 'Eso ocurre con corchetes.'], ['1', 'Ese es el valor de la clave "a".']]),
      pregunta('Después de `x = "sol"` y `x.upper()`, ¿cuánto vale `x`?', 1, [['"SOL"', 'Faltó guardar el resultado.'], ['"sol"', 'El método creó una copia que nadie guardó.'], ['None', 'La variable no se borra.']]),
    ],
  };

  // ── Peticiones HTTP ─────────────────────────────────────
  const peticiones = {
    ...base, archivo: 'peticiones-http', titulo: 'Tu primera petición HTTP',
    gancho: '¿Cómo le pide datos tu programa a otro?',
    intro: 'Igual que pides en un restaurante: haces el pedido, esperas y recibes una respuesta. Los retos usan respuestas de práctica, sin conectarse a internet.',
    modulos: [
      {
        id: 'pedir', titulo: 'Pedir y recibir', corto: 'GET', marco: 'Internet', simulado: true,
        explicacion: 'Tu programa es el cliente y la otra máquina, el servidor. Tú envías una petición con un método y una dirección. El servidor contesta con un código y, casi siempre, con datos.',
        clave: 'Una petición lleva método y URL; una respuesta trae código y cuerpo.',
        codigo: py('import requests\n\nurl = "https://api.github.com/users/octocat"\nr = requests.get(url, timeout=10)\nprint(r.status_code)\nprint(r.json()["name"])'),
        pasos: [
          { linea: 1, explicacion: '`requests` es una librería para hablar con servidores. Se instala una vez con `pip install requests`.', poner: { yo: { clase: 'cliente', texto: 'Tu programa', sub: 'cliente', fila: 0 } }, foco: ['yo'] },
          { linea: 3, explicacion: 'La URL dice a qué servidor hablas y qué quieres de él.', poner: { api: { clase: 'proceso', texto: 'api.github.com', sub: '/users/octocat', fila: 2 } }, foco: ['api'] },
          { linea: 4, explicacion: '`get` significa "quiero leer". La petición viaja y tu programa espera, como mucho, 10 segundos.', flechas: [{ de: 'yo', a: 'api', texto: 'GET', fluye: true }], foco: ['yo', 'api'] },
          { linea: 5, explicacion: 'Vuelve la respuesta. El código 200 significa que todo fue bien.', poner: { yo: { sub: 'recibe 200' } }, flechas: [{ de: 'api', a: 'yo', texto: '200 + datos', fluye: true }], foco: ['yo'], salida: '200' },
          { linea: 6, explicacion: '`r.json()` convierte los datos en un diccionario. Ya sabes usarlo.', poner: { yo: { sub: 'name: The Octocat' } }, flechas: [], foco: ['yo'], salida: 'The Octocat' },
        ],
        error: {
          malo: 'requests.get("https://api.ejemplo.com/lento")', mensaje: 'El programa se queda esperando y no avisa.',
          causa: 'sin `timeout`, `requests` espera todo lo que haga falta si el servidor no contesta.', solucion: 'pon siempre un límite:', codigo: 'requests.get("https://api.ejemplo.com/lento", timeout=10)',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'estado.py',
          enunciado: 'Completa `explicar(codigo)` para que diga qué significa el código de una respuesta: de 200 a 299, `"bien"`; de 400 a 499, `"error tuyo"`; de 500 a 599, `"error del servidor"`.',
          inicial: 'def explicar(codigo):\n    if 200 <= codigo <= 299:\n        return "bien"\n    # faltan dos casos',
          pista: 'Repite la misma forma con `elif` y los otros dos rangos.',
          solucion: 'def explicar(codigo):\n    if 200 <= codigo <= 299:\n        return "bien"\n    elif 400 <= codigo <= 499:\n        return "error tuyo"\n    elif 500 <= codigo <= 599:\n        return "error del servidor"',
          logro: 'La primera cifra ya te dice de quién es el problema.',
          pruebas: [
            { texto: '200: bien', expr: 'explicar(200)', espera: "'bien'", aviso: 'No cambies el primer caso.' },
            { texto: '404: error tuyo', expr: 'explicar(404)', espera: "'error tuyo'", aviso: 'Los códigos 4xx son errores de quien pide.' },
            { texto: '500: error del servidor', expr: 'explicar(500)', espera: "'error del servidor'", aviso: 'Los códigos 5xx son errores de quien responde.' },
          ],
        },
        hoja: [['requests.get(url, timeout=10)', 'Pide datos.', 'requests.get(url, timeout=10)'], ['requests.post(url, json=datos, timeout=10)', 'Envía datos.', 'requests.post(url, json={"a": 1}, timeout=10)'], ['r.status_code', 'Código de la respuesta.', 'if r.status_code == 200:']],
      },
      {
        id: 'json', titulo: 'JSON: datos que viajan como texto', corto: 'JSON', marco: 'De texto a diccionario',
        explicacion: 'Por la red solo viaja texto. JSON es la forma acordada de escribir listas y diccionarios como texto. Es como desmontar un mueble para el envío y montarlo al llegar.',
        clave: '`json.loads` monta el texto en datos; `json.dumps` los desmonta en texto.',
        codigo: py('import json\ntexto = \'{"nombre": "Ana", "activa": true}\'\nprint(type(texto).__name__)\ndatos = json.loads(texto)\nprint(datos["nombre"])\nprint(datos["activa"])'),
        pasos: [
          { linea: 1, explicacion: 'El módulo `json` viene con Python.', poner: { mod: proceso('json', 'módulo cargado', 1) }, foco: ['mod'] },
          { linea: 2, explicacion: 'Esto llegó por la red. Parece un diccionario, pero es un texto largo.', poner: { texto: dato('texto · str', '{"nombre": "Ana", ...}', 0) }, foco: ['texto'] },
          { linea: 3, explicacion: 'Python lo confirma: es `str`.', foco: ['texto'], salida: 'str' },
          { linea: 4, explicacion: '`json.loads` lo convierte en un diccionario de verdad.', poner: { mod: { texto: 'json.loads', sub: 'convierte' }, ...casillas('d', ['"Ana"', 'True'], 2, ['"nombre"', '"activa"']) }, flechas: [{ de: 'texto', a: 'mod', fluye: true }, { de: 'mod', a: 'd0', fluye: true }], foco: ['d0', 'd1'] },
          { linea: 5, explicacion: 'Ahora puedes pedir una clave.', poner: { d0: { estado: 'ahora' } }, flechas: [], foco: ['d0'], salida: 'Ana' },
          { linea: 6, explicacion: 'El `true` de JSON se ha convertido en el `True` de Python.', poner: { d0: { estado: '' }, d1: { estado: 'ahora' } }, foco: ['d1'], salida: 'True' },
        ],
        error: {
          malo: 'import json\njson.loads("{\'nombre\': \'Ana\'}")', mensaje: 'json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes',
          causa: 'JSON solo admite comillas dobles, y este texto usa simples.', solucion: 'escribe las comillas dobles por dentro:', codigo: 'import json\njson.loads(\'{"nombre": "Ana"}\')',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'python', archivo: 'ciudad.py',
          enunciado: '`ciudad(cuerpo)` recibe el texto JSON de una respuesta y debe devolver la ciudad, pero falla. Convierte el texto antes de usarlo.',
          inicial: 'import json\n\ndef ciudad(cuerpo):\n    return cuerpo["ciudad"]', pista: '`cuerpo` es texto: pásalo primero por `json.loads(...)`.',
          solucion: 'import json\n\ndef ciudad(cuerpo):\n    datos = json.loads(cuerpo)\n    return datos["ciudad"]', logro: 'De texto a datos en una línea.',
          pruebas: [
            { texto: 'Devuelve la ciudad', expr: 'ciudad(\'{"ciudad": "Cali"}\')', espera: "'Cali'", aviso: 'Un texto no se puede consultar por clave.' },
            { texto: 'Funciona con otros datos alrededor', expr: 'ciudad(\'{"id": 7, "ciudad": "Lima"}\')', espera: "'Lima'", aviso: 'Pide la clave `"ciudad"`, no una posición.' },
          ],
        },
        hoja: [['json.loads(texto)', 'De texto JSON a datos.', 'json.loads(\'{"a": 1}\')'], ['json.dumps(datos)', 'De datos a texto JSON.', 'json.dumps({"ok": True})'], ['r.json()', 'Lo mismo, directo desde la respuesta.', 'datos = r.json()']],
      },
      {
        id: 'fallos', titulo: 'Cuando la petición falla', corto: 'Fallos', marco: 'Internet',
        explicacion: 'Una petición puede fallar de dos maneras: no llega, o llega y el servidor responde que no. En el primer caso salta un error; en el segundo, tienes que mirar el código. Es la diferencia entre no encontrar la tienda y encontrarla sin pan.',
        clave: 'Mira el código antes de usar los datos.',
        codigo: py('def nombre_de(estado, datos):\n    if estado == 404:\n        return None\n    if estado != 200:\n        raise RuntimeError(f"Error {estado}")\n    return datos["nombre"]\n\nprint(nombre_de(200, {"nombre": "Ana"}))\nprint(nombre_de(404, {}))'),
        pasos: [
          { linea: 8, explicacion: 'Primera respuesta: código 200 y un nombre.', poner: { r: dato('respuesta', 200, 0), f: proceso('nombre_de', 'mira el código', 1) }, flechas: [{ de: 'r', a: 'f', fluye: true }], foco: ['r'] },
          { linea: [2, 4], explicacion: 'No es 404 y sí es 200. Pasa los dos controles.', poner: { f: { sub: '200: adelante' } }, foco: ['f'] },
          { linea: 6, explicacion: 'Solo ahora es seguro leer los datos.', poner: { s: dato('resultado', '"Ana"', 2, 0, 1, 'bien') }, flechas: [{ de: 'f', a: 's', texto: 'return', fluye: true }], foco: ['s'], salida: 'Ana' },
          { linea: [9, 2, 3], explicacion: 'Segunda respuesta: 404. No existe, y eso es una respuesta normal: devuelve `None`.', poner: { r: { texto: '404' }, f: { sub: '404: no existe' }, s: { texto: 'None', estado: '' } }, foco: ['r', 's'], salida: 'None' },
          { linea: 5, explicacion: 'Con un 500, esta línea avisaría del problema en lugar de seguir con datos que no existen.', poner: { r: { texto: '500', estado: 'mal' }, f: { sub: 'raise RuntimeError', estado: 'mal' } }, quitar: ['s'], flechas: [{ de: 'r', a: 'f', fluye: true }], foco: ['f'] },
        ],
        error: {
          malo: 'estado = 404\ndatos = {"error": "No existe"}\nprint(datos["nombre"])', mensaje: "KeyError: 'nombre'",
          causa: 'la respuesta era un error y no traía el nombre, pero nadie miró el código.', solucion: 'comprueba el código primero:', codigo: 'estado = 404\ndatos = {"error": "No existe"}\nif estado == 200:\n    print(datos["nombre"])\nelse:\n    print("No se encontró")',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'temperatura.py',
          enunciado: 'Completa `temperatura(estado, datos)`: si `estado` es 200, devuelve `datos["temp"]`; en cualquier otro caso, devuelve `None`.',
          inicial: 'def temperatura(estado, datos):\n    pass', pista: 'Un `if` para el 200 y un `return None` al final.',
          solucion: 'def temperatura(estado, datos):\n    if estado == 200:\n        return datos["temp"]\n    return None', logro: 'Tu programa ya sabe qué hacer cuando no hay datos.',
          pruebas: [
            { texto: 'Con 200 devuelve la temperatura', expr: 'temperatura(200, {"temp": 21})', espera: '21', aviso: 'Lee la clave `"temp"`.' },
            { texto: 'Con 500 devuelve None', expr: 'temperatura(500, {})', espera: 'None', aviso: 'Mira el código antes de leer los datos.' },
            { texto: 'Un cero también es una temperatura', expr: 'temperatura(200, {"temp": 0})', espera: '0', aviso: 'No compruebes si el valor es verdadero: 0 grados es un dato válido.' },
          ],
        },
        hoja: [['if r.status_code == 404:', 'No existe: decide qué devolver.', 'return None'], ['r.raise_for_status()', 'Lanza un error si el código es 4xx o 5xx.', 'r.raise_for_status()'], ['except requests.RequestException:', 'La petición no llegó o tardó demasiado.', 'except requests.RequestException as e:']],
      },
    ],
    quiz: [
      pregunta('Recibes un 404. ¿Qué significa?', 1, [['El servidor se rompió', 'Eso sería un código 5xx.'], ['Lo que pides no existe', 'El servidor respondió, pero no lo tiene.'], ['Todo fue bien', 'Eso sería un código 2xx.']]),
      pregunta('¿Qué hace `json.loads(texto)`?', 0, [['Convierte texto JSON en datos de Python', 'Obtienes diccionarios y listas.'], ['Carga un archivo del disco', 'Para archivos existe `json.load`, sin s.'], ['Envía datos al servidor', 'Para enviar se usa `requests.post`.']]),
      pregunta('¿Para qué sirve `timeout=10`?', 2, [['Repite la petición 10 veces', 'No repite nada.'], ['Espera siempre 10 segundos', 'Si contesta antes, sigue enseguida.'], ['Deja de esperar si el servidor no contesta', 'Así el programa no se queda colgado.']]),
    ],
  };

  // ── Java ────────────────────────────────────────────────
  const javaLeccion = {
    ...base, archivo: 'de-python-a-java', titulo: 'De Python a Java',
    gancho: 'Las mismas ideas, con más papeles que rellenar',
    intro: 'Ya sabes programar en Python. Java pide decir el tipo de cada dato y cerrar cada instrucción. Aquí el código no se compila: Forja lo revisa con reglas.',
    modulos: [
      {
        id: 'esqueleto', titulo: 'El esqueleto de un programa', corto: 'Esqueleto', marco: 'Hola.java', simulado: true,
        explicacion: 'En Java todo vive dentro de una clase, y el programa empieza siempre en `main`. Piensa en un edificio: la clase es el edificio y `main`, la puerta de entrada. Las llaves marcan dónde empieza y termina cada parte.',
        clave: 'Clase por fuera, `main` por dentro y punto y coma al final de cada instrucción.',
        codigo: java('Hola.java', 'public class Hola {\n    public static void main(String[] args) {\n        System.out.println("Hola mundo");\n        System.out.println("Fin");\n    }\n}'),
        pasos: [
          { linea: 1, explicacion: 'La clase se llama `Hola`, y el archivo tiene que llamarse `Hola.java`.', poner: { clase: dato('la clase', 'Hola', 0) }, foco: ['clase'] },
          { linea: 2, explicacion: 'Java busca `main` y empieza por ahí. Por ahora, cópialo tal cual.', poner: { main: proceso('main', 'aquí empieza', 1) }, flechas: [{ de: 'clase', a: 'main', texto: 'contiene', fluye: true }], foco: ['main'] },
          { linea: 3, explicacion: '`System.out.println` es el `print` de Java. Termina en punto y coma.', poner: { sale: dato('en pantalla', 'Hola mundo', 2) }, flechas: [{ de: 'main', a: 'sale', fluye: true }], foco: ['sale'], salida: 'Hola mundo' },
          { linea: 4, explicacion: 'Sigue línea por línea, igual que Python.', poner: { sale: { texto: 'Fin' } }, foco: ['sale'], salida: 'Fin' },
          { linea: [5, 6], explicacion: 'Cada llave que abres necesita su cierre. Primero se cierra `main` y después la clase.', flechas: [], foco: ['clase', 'main'] },
        ],
        error: {
          malo: 'System.out.println("Hola")', mensaje: "error: ';' expected",
          causa: 'falta el punto y coma. En Java, el salto de línea no termina la instrucción.', solucion: 'ciérrala con `;`:', codigo: 'System.out.println("Hola");',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'java', archivo: 'Saludo.java',
          enunciado: 'Escribe dentro de `main` la línea que muestra `Hola, Java` en pantalla.',
          inicial: 'public class Saludo {\n    public static void main(String[] args) {\n\n    }\n}',
          pista: 'Es `System.out.println(...)`, con el texto entre comillas dobles y un punto y coma al final.',
          solucion: 'public class Saludo {\n    public static void main(String[] args) {\n        System.out.println("Hola, Java");\n    }\n}',
          salida: 'Hola, Java', logro: 'Tu primer programa en Java.',
          pruebas: [
            { texto: 'Conserva la clase y `main`', patron: /public class Saludo \{[\s\S]*public static void main\(String\[\] args\) \{/, aviso: 'Deja las dos primeras líneas como estaban.', terminal: 'error: no se encuentra el método main' },
            { texto: 'Muestra `Hola, Java`', patron: /main\([\s\S]*System\.out\.println\(\s*"Hola, Java"\s*\)/, aviso: 'Falta `System.out.println("Hola, Java");` dentro de `main`.', terminal: '(el programa no muestra nada)', trampas: [{ patron: /println\(\s*'/, aviso: 'En Java, el texto va con comillas dobles.', terminal: 'error: unclosed character literal' }] },
            { texto: 'Termina en punto y coma', patron: /println\(\s*"Hola, Java"\s*\)\s*;/, aviso: 'Falta el `;` al final de la línea.', terminal: "Saludo.java: error: ';' expected" },
            { texto: 'Las llaves están cerradas', patron: /;\s*\}\s*\}\s*$/, aviso: 'Hacen falta dos llaves de cierre: la de `main` y la de la clase.', terminal: 'error: reached end of file while parsing' },
          ],
        },
        hoja: [['public class Nombre { }', 'La clase; el archivo se llama igual.', 'public class Hola { }'], ['System.out.println(x);', 'Muestra un valor.', 'System.out.println("Hola");']],
      },
      {
        id: 'tipos', titulo: 'Cada variable, con su tipo', corto: 'Tipos', marco: 'Memoria del programa', simulado: true,
        explicacion: 'En Java dices qué va a guardar cada caja antes de usarla. Es como un cajón con etiqueta de fábrica: en el de números no cabe texto. Si te equivocas, Java avisa antes de ejecutar.',
        clave: 'El tipo se escribe una sola vez, al crear la variable.',
        codigo: java('dentro de main', 'int edad = 30;\nString nombre = "Ana";\nboolean activa = true;\nedad = 31;\nSystem.out.println(nombre + ": " + edad);\nSystem.out.println(7 / 2);'),
        pasos: [
          { linea: 1, explicacion: '`int` es un número entero. La caja `edad` solo admitirá enteros.', poner: { edad: dato('int edad', 30, 0) }, foco: ['edad'] },
          { linea: 2, explicacion: '`String` es texto. Va con S mayúscula y comillas dobles.', poner: { nombre: dato('String nombre', '"Ana"', 0.8) }, foco: ['nombre'] },
          { linea: 3, explicacion: '`boolean` es verdadero o falso, en minúsculas: `true` y `false`.', poner: { activa: dato('boolean activa', 'true', 1.6) }, foco: ['activa'] },
          { linea: 4, explicacion: 'Para cambiar el valor ya no se repite el tipo.', poner: { edad: { texto: '31' } }, foco: ['edad'] },
          { linea: 5, explicacion: 'Al unir texto y número con `+`, Java convierte el número por ti.', foco: ['nombre', 'edad'], salida: 'Ana: 31' },
          { linea: 6, explicacion: 'Cuidado: entre dos enteros, la división descarta los decimales. Con `7 / 2.0` saldría 3.5.', poner: { div: proceso('7 / 2 = 3', 'división entera', 2.4) }, foco: ['div'], salida: '3' },
        ],
        error: {
          malo: 'int edad = 30;\nedad = "treinta";', mensaje: 'error: incompatible types: String cannot be converted to int',
          causa: 'la caja `edad` es de enteros y le das texto.', solucion: 'guarda un número:', codigo: 'int edad = 30;\nedad = 31;',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'java', archivo: 'dentro de main',
          enunciado: 'La IA mezcló Python con Java: hay **tres errores**, uno por línea. Corrígelos sin cambiar los nombres ni los valores.',
          inicial: 'stock = 12;\nstring producto = "Pan";\nboolean oferta = True;',
          pista: 'Línea 1: falta el tipo. Línea 2: una mayúscula. Línea 3: una minúscula.',
          solucion: 'int stock = 12;\nString producto = "Pan";\nboolean oferta = true;', salida: 'Compilado sin errores.', logro: 'Tipo, mayúscula y minúscula: Java se fija en todo.',
          pruebas: [
            { texto: '`stock` es un entero', patron: /^int stock\s*=\s*12\s*;/m, aviso: 'Declara el tipo: `int stock = 12;`', terminal: 'error: cannot find symbol: variable stock' },
            { texto: '`producto` es un String', patron: /^String producto\s*=\s*"Pan"\s*;/m, aviso: '`String` empieza por mayúscula.', terminal: 'error: cannot find symbol: class string' },
            { texto: '`oferta` vale true', patron: /^boolean oferta\s*=\s*true\s*;/m, aviso: 'En Java, `true` va en minúscula.', terminal: 'error: cannot find symbol: variable True' },
          ],
        },
        hoja: [['int, double', 'Números enteros y con decimales.', 'double precio = 9.99;'], ['String', 'Texto. Se compara con equals.', 'nombre.equals("Ana")'], ['boolean', 'true o false.', 'boolean activa = true;']],
      },
      {
        id: 'metodos', titulo: 'Métodos: funciones con tipos', corto: 'Métodos', marco: 'El método por dentro', simulado: true,
        explicacion: 'Un método es una función que declara qué recibe y qué devuelve. El primer tipo es el de la salida. Funciona como una máquina con letrero: "entra un entero, sale un entero".',
        clave: '`void` significa que el método no devuelve nada.',
        codigo: java('Calculos.java', 'public class Calculos {\n    static int doble(int n) {\n        return n * 2;\n    }\n\n    public static void main(String[] args) {\n        int r = doble(21);\n        System.out.println(r);\n    }\n}'),
        pasos: [
          { linea: 6, explicacion: 'El programa empieza en `main`, aunque esté escrito debajo.', poner: { main: proceso('main', 'aquí empieza', 0) }, foco: ['main'] },
          { linea: 7, explicacion: 'Llama a `doble` con un 21.', poner: { doble: proceso('int doble(int n)', 'recibe un entero', 1) }, flechas: [{ de: 'main', a: 'doble', texto: '21', fluye: true }], foco: ['doble'] },
          { linea: 3, explicacion: 'Dentro, `n` vale 21. `return` devuelve 42, que es un `int`, como prometía.', poner: { doble: { sub: '21 * 2' }, r: dato('int r', 42, 2) }, flechas: [{ de: 'doble', a: 'r', texto: 'return', fluye: true }], foco: ['r'] },
          { linea: 8, explicacion: 'De vuelta en `main`, se muestra el resultado.', poner: { r: { estado: 'bien' } }, flechas: [], foco: ['r'], salida: '42' },
        ],
        error: {
          malo: 'static int doble(int n) {\n    System.out.println(n * 2);\n}', mensaje: 'error: missing return statement',
          causa: 'el método promete un `int` y no devuelve ninguno.', solucion: 'devuelve el resultado:', codigo: 'static int doble(int n) {\n    return n * 2;\n}',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'java', archivo: 'Calculos.java (el método)',
          enunciado: 'Escribe el método `suma`, que recibe dos enteros, `a` y `b`, y devuelve su suma.',
          inicial: 'static int suma() {\n\n}', pista: 'Los parámetros llevan su tipo: `(int a, int b)`. Dentro hace falta un `return`.',
          solucion: 'static int suma(int a, int b) {\n    return a + b;\n}', salida: 'suma(2, 3) → 5', logro: 'Ya puedes leer la mayoría de métodos sencillos en Java.',
          pruebas: [
            { texto: 'Devuelve un entero', patron: /static int suma\s*\(/, aviso: 'Empieza por `static int suma(`.', terminal: 'error: cannot find symbol: method suma' },
            { texto: 'Recibe dos enteros', patron: /suma\s*\(\s*int a\s*,\s*int b\s*\)/, aviso: 'Cada parámetro lleva su tipo: `(int a, int b)`.', terminal: 'error: method suma cannot be applied to given types', trampas: [{ patron: /suma\s*\(\s*(int )?a\s*,\s*b\s*\)/, aviso: 'El tipo se repite en cada parámetro: `int a, int b`.', terminal: 'error: <identifier> expected' }] },
            { texto: 'Devuelve la suma', patron: /return\s+\(?\s*(a\s*\+\s*b|b\s*\+\s*a)\s*\)?\s*;/, aviso: 'Falta `return a + b;`, con su punto y coma.', terminal: 'error: missing return statement' },
            { texto: 'La llave está cerrada', patron: /;\s*\}\s*$/, aviso: 'Cierra el método con `}`.', terminal: 'error: reached end of file while parsing' },
          ],
        },
        hoja: [['static int f(int a) { }', 'Método que recibe y devuelve un entero.', 'static int doble(int n) { return n * 2; }'], ['void', 'No devuelve nada.', 'static void saludar(String nombre) { }']],
      },
    ],
    quiz: [
      pregunta('¿Por dónde empieza un programa de Java?', 1, [['Por la primera línea del archivo', 'Así funciona Python.'], ['Por el método main', 'Java lo busca y arranca ahí.'], ['Por el último método', 'El orden en el archivo no importa.']]),
      pregunta('¿Cuánto da `7 / 2` en Java?', 0, [['3', 'Entre dos enteros se descartan los decimales.'], ['3.5', 'Para eso, uno debe ser decimal: `7 / 2.0`.'], ['4', 'No redondea hacia arriba.']]),
      pregunta('¿Cómo se comparan dos textos en Java?', 2, [['Con =', 'Eso guarda un valor.'], ['Con ==', 'Mira si son el mismo objeto, no si dicen lo mismo.'], ['Con equals', 'Compara el contenido: `a.equals(b)`.']]),
    ],
  };

  // ── Recetas ─────────────────────────────────────────────
  const recetas = {
    ...base, archivo: 'recetas-de-texto', titulo: 'Recetas de texto y listas',
    gancho: 'Un reto difícil suele ser tres recetas fáciles seguidas',
    intro: 'Vas a cortar un texto, a construir otro letra a letra y a juntar las dos cosas para resolver un palíndromo.',
    modulos: [
      {
        id: 'trozos', titulo: 'Sacar un trozo', corto: 'Trozos', marco: MEMORIA,
        explicacion: 'Con `texto[inicio:fin]` cortas un trozo, como una porción de pan. El corte incluye el inicio y se detiene justo antes del fin. Si dejas un lado vacío, llega hasta el extremo.',
        clave: 'El inicio entra y el fin no.',
        codigo: py('texto = "gatos"\nprint(texto[0:3])\nprint(texto[3:])\nprint(texto[-1])\nprint(texto[::-1])'),
        pasos: [
          { linea: 1, explicacion: 'Cinco letras, con índices del 0 al 4.', poner: casillas('t', [...'gatos'], 0), foco: ['t0', 't1', 't2', 't3', 't4'] },
          { linea: 2, explicacion: 'Del 0 al 3: toma las casillas 0, 1 y 2. La 3 queda fuera.', poner: { t0: { estado: 'bien' }, t1: { estado: 'bien' }, t2: { estado: 'bien' }, r: proceso('"gat"', 'texto[0:3]', 1) }, foco: ['r'], salida: 'gat' },
          { linea: 3, explicacion: 'Sin fin, llega hasta el último.', poner: { t0: { estado: '' }, t1: { estado: '' }, t2: { estado: '' }, t3: { estado: 'bien' }, t4: { estado: 'bien' }, r: { texto: '"os"', sub: 'texto[3:]' } }, foco: ['r'], salida: 'os' },
          { linea: 4, explicacion: 'El índice -1 es siempre la última letra.', poner: { t3: { estado: '' }, r: { texto: '"s"', sub: 'texto[-1]' } }, foco: ['t4', 'r'], salida: 's' },
          { linea: 5, explicacion: 'Un paso de -1 recorre el texto al revés.', poner: { t4: { estado: '' }, r: { texto: '"sotag"', sub: 'texto[::-1]' } }, foco: ['r'], salida: 'sotag' },
        ],
        error: {
          malo: 'texto = "gato"\nprint(texto[4])', mensaje: 'IndexError: string index out of range',
          causa: 'hay 4 letras, pero sus índices van del 0 al 3.', solucion: 'el último es `len(texto) - 1`, o más fácil, `-1`:', codigo: 'texto = "gato"\nprint(texto[-1])',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'extremos.py',
          enunciado: 'Completa `extremos(palabra)`: devuelve un texto con la primera y la última letra juntas. Con `"gato"` devuelve `"go"`.',
          inicial: 'def extremos(palabra):\n    pass', pista: 'Une dos letras con `+`: la del índice 0 y la del índice -1.',
          solucion: 'def extremos(palabra):\n    return palabra[0] + palabra[-1]', logro: 'Sirve con cualquier longitud.',
          pruebas: [
            { texto: '"gato" da "go"', expr: 'extremos("gato")', espera: "'go'", aviso: 'Toma la primera y la última letra.' },
            { texto: 'Funciona con palabras largas', expr: 'extremos("programar")', espera: "'pr'", aviso: 'No escribas un índice fijo para la última: usa `-1`.' },
            { texto: 'Con una sola letra la repite', expr: 'extremos("a")', espera: "'aa'", aviso: 'La primera y la última son la misma letra.' },
          ],
        },
        hoja: [['texto[a:b]', 'Trozo desde a hasta antes de b.', '"gatos"[0:3]'], ['texto[::-1]', 'El texto al revés.', '"gatos"[::-1]']],
      },
      {
        id: 'construir', titulo: 'Construir un texto nuevo', corto: 'Construir', marco: 'Recorrido',
        explicacion: 'Es el acumulador que ya conoces, pero con letras. Empiezas con un texto vacío y añades una letra en cada vuelta. Es como ensartar cuentas en un collar.',
        clave: 'Empieza con `""` antes del bucle y ve sumando dentro.',
        codigo: py('limpio = ""\nfor c in "A-1!":\n    if c.isalnum():\n        limpio += c.lower()\nprint(limpio)'),
        pasos: [
          { linea: 1, explicacion: 'El collar está vacío.', poner: { ...casillas('c', [...'A-1!'], 0), limpio: dato('limpio', '""', 1) }, foco: ['limpio'] },
          { linea: [2, 3, 4], explicacion: '`A` es una letra: pasa a minúscula y se añade.', poner: { c0: { estado: 'bien' }, limpio: { texto: '"a"' } }, flechas: [{ de: 'c0', a: 'limpio', fluye: true }], foco: ['limpio'] },
          { linea: [2, 3], explicacion: '`-` no es letra ni número: `isalnum()` da `False` y se salta.', poner: { c1: { estado: 'mal' } }, flechas: [], foco: ['c1'] },
          { linea: [2, 3, 4], explicacion: '`1` es un número: se añade.', poner: { c2: { estado: 'bien' }, limpio: { texto: '"a1"' } }, flechas: [{ de: 'c2', a: 'limpio', fluye: true }], foco: ['limpio'] },
          { linea: [2, 3], explicacion: '`!` también se salta.', poner: { c3: { estado: 'mal' } }, flechas: [], foco: ['c3'] },
          { linea: 5, explicacion: 'Quedan solo letras y números, en minúsculas.', poner: { limpio: { estado: 'bien' } }, foco: ['limpio'], salida: 'a1' },
        ],
        error: {
          malo: 'for c in "hola":\n    resultado = ""\n    resultado += c\nprint(resultado)', mensaje: 'Sale "a" en lugar de "hola".',
          causa: '`resultado = ""` está dentro del bucle y vacía el texto en cada vuelta.', solucion: 'créalo antes del `for`:', codigo: 'resultado = ""\nfor c in "hola":\n    resultado += c\nprint(resultado)',
        },
        reto: {
          tipo: 'arregla', lenguaje: 'python', archivo: 'vocales.py',
          enunciado: '`sin_vocales("casa")` debería devolver `"cs"`, pero devuelve `"aa"`. La condición está al revés.',
          inicial: 'def sin_vocales(texto):\n    resultado = ""\n    for letra in texto:\n        if letra in "aeiou":\n            resultado += letra\n    return resultado',
          pista: 'Quieres añadir la letra cuando **no** está entre las vocales: `not in`.',
          solucion: 'def sin_vocales(texto):\n    resultado = ""\n    for letra in texto:\n        if letra not in "aeiou":\n            resultado += letra\n    return resultado',
          logro: 'Filtrar es decidir qué se queda.',
          pruebas: [
            { texto: '"casa" da "cs"', expr: 'sin_vocales("casa")', espera: "'cs'", aviso: 'Ahora mismo conserva justo lo que quieres quitar.' },
            { texto: 'Solo vocales da un texto vacío', expr: 'sin_vocales("aeo")', espera: "''", aviso: 'Si todo son vocales, no queda nada.' },
          ],
        },
        hoja: [['letra in "aeiou"', '¿Está en el texto?', 'if letra in "aeiou":'], ['c.isalnum()', '¿Es letra o número?', '"!".isalnum()'], ['resultado += letra', 'Añade al final.', 'resultado += letra']],
      },
      {
        id: 'juntar', titulo: 'Juntar recetas: el palíndromo', corto: 'Juntar', marco: 'Entrada → proceso → salida',
        explicacion: 'Un palíndromo se lee igual en los dos sentidos. Parece un reto grande, pero son tres pasos: limpiar, dar la vuelta y comparar. Como en una cadena de montaje, cada paso recibe lo que dejó el anterior.',
        clave: 'Divide el reto en recetas que ya sabes hacer.',
        codigo: py('texto = "Oso"\nlimpio = texto.lower()\nreves = limpio[::-1]\nprint(limpio == reves)'),
        pasos: [
          { linea: 1, explicacion: 'Oso se lee igual al revés, salvo por la mayúscula.', poner: { t: dato('texto', '"Oso"', 0) }, foco: ['t'] },
          { linea: 2, explicacion: 'Receta 1, limpiar: todo a minúsculas.', poner: { l: dato('limpio', '"oso"', 1) }, flechas: [{ de: 't', a: 'l', texto: 'lower()', fluye: true }], foco: ['l'] },
          { linea: 3, explicacion: 'Receta 2, dar la vuelta.', poner: { r: dato('reves', '"oso"', 2) }, flechas: [{ de: 't', a: 'l' }, { de: 'l', a: 'r', texto: '[::-1]', fluye: true }], foco: ['r'] },
          { linea: 4, explicacion: 'Receta 3, comparar. Son iguales: es un palíndromo.', poner: { l: { estado: 'bien' }, r: { estado: 'bien' }, fin: proceso('True', 'limpio == reves', 3) }, flechas: [{ de: 'r', a: 'fin', fluye: true }], foco: ['fin'], salida: 'True' },
        ],
        error: {
          malo: 'texto = "Oso"\nprint(texto == texto[::-1])', mensaje: 'Sale False, aunque Oso es un palíndromo.',
          causa: '"Oso" al revés es "osO": para Python, `O` y `o` son distintas.', solucion: 'limpia antes de comparar:', codigo: 'texto = "Oso".lower()\nprint(texto == texto[::-1])',
        },
        reto: {
          tipo: 'escribe', lenguaje: 'python', archivo: 'capicua.py',
          enunciado: 'Escribe `es_capicua(numero)`: devuelve `True` si un número se lee igual al revés, como 1221. Recibe un `int`.',
          inicial: 'def es_capicua(numero):\n    pass', pista: 'Receta 1: convierte el número en texto con `str()`. Receta 2: dale la vuelta. Receta 3: compara y devuelve el resultado.',
          solucion: 'def es_capicua(numero):\n    texto = str(numero)\n    return texto == texto[::-1]', logro: 'Tres recetas y reto resuelto.',
          pruebas: [
            { texto: '1221 es capicúa', expr: 'es_capicua(1221)', espera: 'True', aviso: 'Compara el texto con su versión al revés.' },
            { texto: '123 no lo es', expr: 'es_capicua(123)', espera: 'False', aviso: 'Devuelve el resultado de la comparación.' },
            { texto: 'Una sola cifra sí lo es', expr: 'es_capicua(7)', espera: 'True', aviso: 'Un 7 se lee igual en los dos sentidos.' },
          ],
        },
        hoja: [['texto == texto[::-1]', '¿Se lee igual al revés?', '"oso" == "oso"[::-1]'], ['str(numero)', 'Permite tratar un número como texto.', 'str(1221)[0]']],
      },
    ],
    quiz: [
      pregunta('¿Qué da `"python"[0:2]`?', 0, [['"py"', 'Entran el 0 y el 1; el 2 queda fuera.'], ['"pyt"', 'El fin no se incluye.'], ['"yt"', 'El primer índice es 0.']]),
      pregunta('¿Con qué valor empieza un texto que vas a construir?', 2, [['Con 0', 'Eso sirve para sumar números.'], ['Con None', 'No se puede sumar una letra a None.'], ['Con ""', 'Un texto vacío, listo para añadir letras.']]),
      pregunta('Un reto te parece demasiado grande. ¿Qué haces primero?', 1, [['Escribir todo de golpe', 'Será más difícil encontrar el fallo.'], ['Dividirlo en pasos pequeños', 'Cada paso suele ser una receta conocida.'], ['Mirar la solución', 'Inténtalo antes: así se aprende el método.']]),
    ],
  };

  // ── La cafetería ────────────────────────────────────────
  const cafe = { ...base, modulos: [] };
  const cafeTotal = {
    ...cafe, archivo: 'cafeteria-cuenta', titulo: 'La cuenta de la cafetería',
    gancho: 'Dos cafés y un té. ¿Cuánto es?',
    intro: 'Haz la cuenta en papel antes de empezar. Después compara con lo que hace el programa en cada vuelta.',
    modulos: [{
      id: 'cuenta', titulo: 'Precio por cantidad, y a la cuenta', corto: 'La cuenta', marco: 'La caja',
      explicacion: 'El diccionario es la carta de precios y la lista es el pedido. En cada vuelta se busca el precio, se multiplica por la cantidad y se suma al total. Es justo lo que hace quien cobra.',
      clave: 'Diccionario para buscar, bucle para recorrer y acumulador para sumar.',
      codigo: py('precios = {"café": 4000, "té": 3000}\npedido = [("café", 2), ("té", 1)]\ntotal = 0\nfor bebida, n in pedido:\n    total += precios[bebida] * n\nprint(total)'),
      pasos: [
        { linea: 1, explicacion: 'La carta: cada bebida con su precio.', poner: casillas('p', [4000, 3000], 0, ['"café"', '"té"']), foco: ['p0', 'p1'] },
        { linea: 2, explicacion: 'El pedido: dos cafés y un té. Cada elemento lleva la bebida y la cantidad.', poner: casillas('d', ['café × 2', 'té × 1'], 1), foco: ['d0', 'd1'] },
        { linea: 3, explicacion: 'La cuenta empieza en cero.', poner: { total: dato('total', 0, 3) }, foco: ['total'] },
        { linea: [4, 5], explicacion: 'Vuelta 1: 4000 × 2 = 8000.', poner: { p0: { estado: 'ahora' }, d0: { estado: 'ahora' }, m: proceso('4000 * 2', '= 8000', 2), total: { texto: '8000' } }, flechas: [{ de: 'd0', a: 'm', fluye: true }, { de: 'm', a: 'total', fluye: true }], foco: ['total'] },
        { linea: [4, 5], explicacion: 'Vuelta 2: 3000 × 1 = 3000. El total sube a 11000.', poner: { p0: { estado: '' }, d0: { estado: 'apagado' }, p1: { estado: 'ahora' }, d1: { estado: 'ahora' }, m: { texto: '3000 * 1', sub: '= 3000' }, total: { texto: '11000' } }, flechas: [{ de: 'd1', a: 'm', fluye: true }, { de: 'm', a: 'total', fluye: true }], foco: ['total'] },
        { linea: 6, explicacion: 'No quedan bebidas. Se muestra la cuenta.', poner: { p1: { estado: '' }, d1: { estado: 'apagado' }, total: { estado: 'bien' } }, quitar: ['m'], flechas: [], foco: ['total'], salida: '11000' },
      ],
      error: {
        malo: 'precios = {"café": 4000}\nprint(precios["jugo"] * 2)', mensaje: "KeyError: 'jugo'",
        causa: 'esa bebida no está en la carta.', solucion: 'compruébalo antes de cobrar, en vez de inventar un precio:', codigo: 'precios = {"café": 4000}\nif "jugo" in precios:\n    print(precios["jugo"] * 2)\nelse:\n    print("No está en la carta")',
      },
      reto: {
        tipo: 'escribe', lenguaje: 'python', archivo: 'caja.py',
        enunciado: 'Convierte el programa en una función: `cuenta(precios, pedido)` devuelve el total del pedido.',
        inicial: 'def cuenta(precios, pedido):\n    total = 0\n    # recorre el pedido\n    return total', pista: 'Son las líneas 4 y 5 del ejemplo, dentro de la función.',
        solucion: 'def cuenta(precios, pedido):\n    total = 0\n    for bebida, n in pedido:\n        total += precios[bebida] * n\n    return total', logro: 'Ya tienes una caja que sirve para cualquier pedido.',
        pruebas: [
          { texto: 'Dos cafés y dos tés: 14000', expr: 'cuenta({"café": 4000, "té": 3000}, [("café", 2), ("té", 2)])', espera: '14000', aviso: 'Multiplica el precio por la cantidad en cada vuelta.' },
          { texto: 'Un pedido vacío cuesta 0', expr: 'cuenta({"café": 4000}, [])', espera: '0', aviso: 'El total empieza en 0 antes del bucle.' },
        ],
      },
      hoja: [['for a, b in lista:', 'Recorre parejas y separa sus dos valores.', 'for bebida, n in pedido:']],
    }],
    quiz: [
      pregunta('¿Por qué `total = 0` va antes del bucle?', 1, [['Porque Python lo exige', 'Dentro también funcionaría, pero mal.'], ['Para no perder lo que ya se sumó', 'Dentro volvería a cero en cada vuelta.'], ['Para que sea un número entero', 'Lo es en los dos sitios.']]),
      pregunta('Si el pedido está vacío, ¿qué se muestra?', 0, [['0', 'El bucle no da ninguna vuelta.'], ['Un error', 'Recorrer una lista vacía es válido.'], ['Nada', '`print` está fuera del bucle y se ejecuta.']]),
      pregunta('Un cliente pide una bebida que no está en la carta. ¿Qué conviene hacer?', 2, [['Cobrar 0', 'Regalarías la bebida sin saberlo.'], ['Dejar que el programa se detenga', 'La caja quedaría bloqueada.'], ['Avisar y pedir que se corrija', 'Así nadie cobra un precio inventado.']]),
    ],
  };

  const cafeConteo = {
    ...cafe, archivo: 'cafeteria-comanda', titulo: 'La comanda de Cocina',
    gancho: 'En la cocina no importa el dinero, sino cuántas hay que preparar',
    intro: 'El pedido llega como una lista con una bebida por unidad. Vas a agruparla para que nadie prepare de menos.',
    modulos: [{
      id: 'comanda', titulo: 'Agrupar lo repetido', corto: 'La comanda', marco: 'Cocina',
      explicacion: 'Cada bebida tiene su contador, como las rayitas en la libreta de un camarero. Cuando aparece una bebida, sumas una raya a la suya. Si es la primera, empiezas desde 0.',
      clave: 'La suma de los contadores tiene que dar el número de bebidas pedidas.',
      codigo: py('cuenta = {}\nfor bebida in ["té", "café", "té"]:\n    cuenta[bebida] = cuenta.get(bebida, 0) + 1\nprint(cuenta)\nprint(sum(cuenta.values()))'),
      pasos: [
        { linea: 1, explicacion: 'La libreta está vacía. Arriba, las tres bebidas del pedido.', poner: casillas('b', ['té', 'café', 'té'], 0), foco: ['b0', 'b1', 'b2'] },
        { linea: [2, 3], explicacion: 'Primer té: 0 + 1 = 1.', poner: { b0: { estado: 'ahora' }, te: dato('"té"', 1, 1, 0, 2) }, flechas: [{ de: 'b0', a: 'te', fluye: true }], foco: ['te'] },
        { linea: [2, 3], explicacion: 'Un café: 0 + 1 = 1.', poner: { b0: { estado: 'apagado' }, b1: { estado: 'ahora' }, cafe: dato('"café"', 1, 1, 1, 2) }, flechas: [{ de: 'b1', a: 'cafe', fluye: true }], foco: ['cafe'] },
        { linea: [2, 3], explicacion: 'Otro té: ya había 1, así que sube a 2.', poner: { b1: { estado: 'apagado' }, b2: { estado: 'ahora' }, te: { texto: '2' } }, flechas: [{ de: 'b2', a: 'te', fluye: true }], foco: ['te'] },
        { linea: 4, explicacion: 'La comanda está lista: dos tés y un café.', poner: { b2: { estado: 'apagado' }, te: { estado: 'bien' }, cafe: { estado: 'bien' } }, flechas: [], foco: ['te', 'cafe'], salida: "{'té': 2, 'café': 1}" },
        { linea: 5, explicacion: 'Comprobación: 2 + 1 = 3, igual que las bebidas del pedido. No se perdió ninguna.', poner: { suma: proceso('2 + 1 = 3', 'coincide', 2) }, foco: ['suma'], salida: '3' },
      ],
      error: {
        malo: 'cuenta = {}\nfor bebida in ["té", "café", "té"]:\n    cuenta[bebida] = 1\nprint(cuenta)', mensaje: "Sale {'té': 1, 'café': 1}. Falta un té.",
        causa: 'cada vez guarda 1 y borra lo que llevaba.', solucion: 'suma 1 a lo que ya había:', codigo: 'cuenta = {}\nfor bebida in ["té", "café", "té"]:\n    cuenta[bebida] = cuenta.get(bebida, 0) + 1\nprint(cuenta)',
      },
      reto: {
        tipo: 'arregla', lenguaje: 'python', archivo: 'comanda.py',
        enunciado: 'La cocina recibe siempre una bebida de más de cada tipo. Encuentra el número equivocado.',
        inicial: 'def comanda(bebidas):\n    cuenta = {}\n    for bebida in bebidas:\n        cuenta[bebida] = cuenta.get(bebida, 1) + 1\n    return cuenta',
        pista: 'La primera vez que aparece un té, ¿cuántos había antes?',
        solucion: 'def comanda(bebidas):\n    cuenta = {}\n    for bebida in bebidas:\n        cuenta[bebida] = cuenta.get(bebida, 0) + 1\n    return cuenta', logro: 'Un valor inicial equivocado se nota en todos los resultados.',
        pruebas: [
          { texto: 'Dos cafés y un cacao', expr: 'comanda(["café", "cacao", "café"])', espera: "{'café': 2, 'cacao': 1}", aviso: 'Mira el valor inicial de `get`.' },
          { texto: 'La suma coincide con el pedido', expr: 'sum(comanda(["té", "té", "té"]).values())', espera: '3', aviso: 'Tres bebidas pedidas, tres preparadas.' },
          { texto: 'Sin bebidas, libreta vacía', expr: 'comanda([])', espera: '{}', aviso: 'Un pedido vacío devuelve `{}`.' },
        ],
      },
      hoja: [['sum(d.values())', 'Suma todos los valores del diccionario.', 'sum(cuenta.values())']],
    }],
    quiz: [
      pregunta('¿Qué hace el `0` en `cuenta.get(bebida, 0)`?', 0, [['Es el valor si la bebida aún no está', 'Así la primera suma da 1.'], ['Borra el contador', '`get` no modifica nada.'], ['Es la posición de la bebida', 'Los diccionarios buscan por clave.']]),
      pregunta('Pidieron 5 bebidas y los contadores suman 4. ¿Qué sabes?', 2, [['Que todo está bien', 'Los números deberían coincidir.'], ['Que sobra una', 'La suma es menor, no mayor.'], ['Que se perdió una', 'Falta por contar una unidad.']]),
      pregunta('Si la suma coincide, ¿es seguro que cada contador es correcto?', 1, [['Sí, siempre', 'Un error de más y otro de menos se compensarían.'], ['No, dos errores pueden compensarse', 'Conviene revisar también cada bebida.'], ['Solo si hay un tipo de bebida', 'La duda aparece justo cuando hay varios.']]),
    ],
  };

  const cafePruebas = {
    ...cafe, archivo: 'cafeteria-limites', titulo: 'El fallo está en el límite',
    gancho: 'Un cliente pide diez bebidas y la caja dice que no',
    intro: 'La norma permite entre 1 y 10. Antes de tocar el código, decide qué debería pasar con 0, 1, 10 y 11.',
    modulos: [{
      id: 'limites', titulo: 'Probar justo en el borde', corto: 'Límites', marco: 'Pruebas de borde',
      explicacion: 'Los fallos suelen esconderse en los extremos. Por eso se prueban el límite y el número que está justo fuera. Es como revisar una valla: lo que falla son las esquinas.',
      clave: 'Prueba cuatro casos: justo fuera, primero, último y justo fuera.',
      codigo: py('def acepta(n):\n    return 1 <= n <= 10\n\nprint(acepta(0))\nprint(acepta(1))\nprint(acepta(10))\nprint(acepta(11))'),
      pasos: [
        { linea: 2, explicacion: 'La regla: `n` tiene que estar entre 1 y 10. El signo `<=` incluye los dos extremos.', poner: { regla: proceso('1 <= n <= 10', 'la norma', 0), ...casillas('c', [0, 1, 10, 11], 1, ['?', '?', '?', '?']) }, foco: ['regla'] },
        { linea: 4, explicacion: 'Justo por debajo: 0 no se acepta.', poner: { c0: { sub: 'False', estado: 'mal' } }, foco: ['c0'], salida: 'False' },
        { linea: 5, explicacion: 'El primero permitido: 1 se acepta.', poner: { c1: { sub: 'True', estado: 'bien' } }, foco: ['c1'], salida: 'True' },
        { linea: 6, explicacion: 'El último permitido: 10 también. Este es el caso del cliente.', poner: { c2: { sub: 'True', estado: 'bien' } }, foco: ['c2'], salida: 'True' },
        { linea: 7, explicacion: 'Justo por encima: 11 se rechaza.', poner: { c3: { sub: 'False', estado: 'mal' } }, foco: ['c3'], salida: 'False' },
      ],
      error: {
        malo: 'def acepta(n):\n    return 1 <= n < 10\n\nprint(acepta(10))', mensaje: 'Sale False: la caja rechaza un pedido válido.',
        causa: '`< 10` deja fuera el propio 10.', solucion: 'incluye el extremo con `<=`:', codigo: 'def acepta(n):\n    return 1 <= n <= 10\n\nprint(acepta(10))',
      },
      reto: {
        tipo: 'arregla', lenguaje: 'python', archivo: 'limite.py',
        enunciado: 'La norma ha cambiado: ahora se aceptan entre **1 y 12** bebidas. La IA lo actualizó, pero falla en los **dos** extremos.',
        inicial: 'def acepta(n):\n    return 1 < n < 12', pista: 'Prueba con 1 y con 12: los dos deberían aceptarse.',
        solucion: 'def acepta(n):\n    return 1 <= n <= 12', logro: 'Los cuatro casos de borde lo demuestran.',
        pruebas: [
          { texto: '0 se rechaza', expr: 'acepta(0)', espera: 'False', aviso: 'El 0 está por debajo del mínimo.' },
          { texto: '1 se acepta', expr: 'acepta(1)', espera: 'True', aviso: 'El mínimo está incluido.' },
          { texto: '12 se acepta', expr: 'acepta(12)', espera: 'True', aviso: 'El máximo está incluido.' },
          { texto: '13 se rechaza', expr: 'acepta(13)', espera: 'False', aviso: 'El 13 supera el máximo.' },
        ],
      },
      hoja: [['a <= n <= b', 'n está entre a y b, con los dos incluidos.', '1 <= n <= 10'], ['a < n < b', 'n está entre a y b, sin incluirlos.', '0 < n < 11']],
    }],
    quiz: [
      pregunta('Se aceptan de 5 a 8. ¿Qué casos de borde pruebas?', 1, [['5, 6, 7 y 8', 'No compruebas qué pasa justo fuera.'], ['4, 5, 8 y 9', 'Los dos límites y sus vecinos de fuera.'], ['0 y 100', 'Están demasiado lejos para detectar un `<` mal puesto.']]),
      pregunta('¿Qué diferencia hay entre `< 10` y `<= 10`?', 2, [['Ninguna', 'Cambia lo que pasa con el 10.'], ['`<` incluye el 10', 'Es al revés.'], ['`<=` incluye el 10', 'El igual del signo lo incluye.']]),
      pregunta('¿Cuándo conviene decidir el resultado esperado?', 0, [['Antes de ejecutar', 'Así no te dejas convencer por lo que salga.'], ['Después de ver la salida', 'Es fácil dar por bueno un resultado erróneo.'], ['Solo si algo falla', 'Sin un resultado esperado, no sabrías que falla.']]),
    ],
  };

  const datos = {
    'l-fund-datos-errores': texto, 'l-fund-peticiones': peticiones, 'l-fund-java': javaLeccion, 'l-fund-recetas': recetas,
    'l-cafe-total': cafeTotal, 'l-cafe-conteo': cafeConteo, 'l-cafe-pruebas': cafePruebas,
  };
  if (typeof module !== 'undefined') module.exports = datos;
  else window.leccionesVisuales = { ...window.leccionesVisuales, ...datos };
})();
