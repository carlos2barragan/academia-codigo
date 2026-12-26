// El oficio del programador: consumir APIs, probar, leer, depurar, documentar, trabajar en equipo y entregar.
// Los retos de Python se corrigen ejecutándolos (pruebas/tests_oficio.js); los demás, por rúbrica.
// Nada usa la red: la función que "pide" datos se recibe como parámetro, igual que en un proyecto que se puede probar.

const track = {
  id: 'oficio', part: 5, name: 'El oficio del programador', lang: 'python', color: '#FBBF24',
  blurb: 'Consumir APIs, probar, depurar, documentar y entregar en equipo.',
  levels: { 1: 'Consumir APIs', 2: 'Pruebas unitarias', 3: 'Leer, depurar y documentar', 4: 'Equipo y entrega' },
};

const challenges = [
  // ───── Consumir APIs ─────
  {
    id: 'of-1', track: 'oficio', level: 1, title: 'Leer una respuesta JSON sin sustos',
    brief: `Escribe **ficha_clima(texto)**. Recibe el texto JSON que respondió una API del clima y devuelve un diccionario con lo que tu app necesita.

La respuesta completa es así, pero a veces faltan datos o llegan como null:
~~~
{"ciudad": "Lima", "medidas": {"temperatura": 19}, "avisos": ["niebla"]}
~~~
Devuelve siempre estas tres claves:
- **ciudad**: el nombre. Si falta o es null, **"Desconocida"**.
- **temperatura**: el número que está dentro de medidas. Si no está, **None**. Ojo: 0 es una temperatura válida.
- **avisos**: **cuántos** avisos hay. Si falta la lista o es null, **0**.

Si el texto no es JSON válido, devuelve **None** en lugar de romperse.

Ejemplo: con la respuesta de arriba → {"ciudad": "Lima", "temperatura": 19, "avisos": 1}`,
    starter: `import json


def ficha_clima(texto):
    # convierte el texto y arma la ficha, sin fiarte de que venga todo
    pass
`,
    solution: `import json


def ficha_clima(texto):
    try:
        datos = json.loads(texto)
    except json.JSONDecodeError:
        return None
    medidas = datos.get("medidas") or {}
    avisos = datos.get("avisos") or []
    return {
        "ciudad": datos.get("ciudad") or "Desconocida",
        "temperatura": medidas.get("temperatura"),
        "avisos": len(avisos),
    }
`,
    checks: [
      [/json\.loads\s*\(|\bloads\s*\(/, 'Conviertes el texto en datos', 'json.loads(texto) convierte el texto JSON en un diccionario.', 2],
      [/\bexcept\b/, 'Atrapas el JSON inválido', 'Pon json.loads dentro de try y devuelve None en except json.JSONDecodeError.', 2],
      [/\.get\s*\(|["']\s+(?:not\s+)?in\s+\w+/, 'Lees las claves con cuidado', 'datos.get("clave") devuelve None si la clave falta. datos["clave"] se rompe.', 2],
      [/["']Desconocida["']/, 'Das un valor por defecto a la ciudad', 'Si no hay ciudad, usa "Desconocida".'],
      [/len\s*\(/, 'Cuentas los avisos', 'len(lista) dice cuántos elementos hay.'],
    ],
    hints: [
      'Empieza por el try: dentro, json.loads(texto). En except json.JSONDecodeError, return None.',
      'datos.get("x", {}) solo usa el {} si la clave falta. Si la clave existe y vale null, te da None. Para cubrir los dos casos: datos.get("x") or {}.',
      'Con la temperatura no uses "or": 0 or None da None y perderías un cero que sí es válido. Usa solo medidas.get("temperatura").',
    ],
    learn: ['json.loads', 'dict.get y valores por defecto', 'null en JSON es None en Python', 'try y except'],
    search: ['docs.python.org/es/3/library/json.html', 'docs.python.org/es/3/library/stdtypes.html#dict.get'],
    aprende: {
      idea: `Una **API** es un servicio al que tu programa le pide datos. Casi siempre responde con **JSON**: un texto con claves y valores. json.loads lo convierte en diccionarios y listas de Python.

No controlas lo que responde otro equipo. Un día falta una clave, otro día llega **null** (None en Python). Si escribes datos["clave"] y no está, tu programa se rompe.

- **datos.get("clave")** devuelve None si falta.
- **datos.get("clave") or valor** usa el valor si falta, si es None o si está vacío.
- Cuidado con **or** cuando 0 o False son datos buenos: también los cambia.`,
      ejemplo: {
        titulo: 'ficha_libro(texto)',
        codigo: `import json

def ficha_libro(texto):
    try:
        libro = json.loads(texto)
    except json.JSONDecodeError:
        return None
    autor = libro.get("autor") or {}
    return {"titulo": libro.get("titulo") or "Sin título", "autor": autor.get("nombre")}

ficha_libro('{"titulo": "Momo", "autor": null}')
# → {"titulo": "Momo", "autor": None}
ficha_libro("<html>Error</html>")   # → None`,
        pasos: [
          'json.loads intenta convertir el texto. Si no es JSON, salta JSONDecodeError y devolvemos None.',
          'El autor llegó como null. Con "or {}" trabajamos con un diccionario vacío y no con None.',
          'autor.get("nombre") no encuentra la clave y devuelve None, sin romperse.',
        ],
      },
    },
  },
  {
    id: 'of-2', track: 'oficio', level: 1, title: 'Preparar una petición: URL y token',
    brief: `Escribe **preparar_peticion(base, filtros, entorno)**. No envía nada: devuelve una tupla **(url, cabeceras)** lista para usar.

- **base** es la dirección, por ejemplo "https://api.tienda.com/v1/productos".
- **filtros** es un diccionario. Se añade a la URL después de un **?** con **urlencode**, que escribe bien espacios y acentos. Los filtros que valen **None** no se envían. Si no queda ninguno, la URL es la base, sin ?.
- **entorno** es un diccionario con la configuración (en un programa real sería os.environ). El token está en la clave **"API_TOKEN"**. Si falta o está vacío, lanza **ValueError**.

Las cabeceras son exactamente dos: **Authorization** con el texto "Bearer " más el token, y **Accept** con "application/json".

Ejemplo:
~~~
preparar_peticion("https://api.tienda.com/v1/productos", {"q": "té verde", "marca": None}, {"API_TOKEN": "abc"})
→ ("https://api.tienda.com/v1/productos?q=t%C3%A9+verde",
   {"Authorization": "Bearer abc", "Accept": "application/json"})
~~~`,
    starter: `from urllib.parse import urlencode


def preparar_peticion(base, filtros, entorno):
    # 1. el token sale de entorno   2. la URL lleva los filtros   3. las cabeceras
    pass
`,
    solution: `from urllib.parse import urlencode


def preparar_peticion(base, filtros, entorno):
    token = entorno.get("API_TOKEN")
    if not token:
        raise ValueError("Falta API_TOKEN en la configuración")
    presentes = {clave: valor for clave, valor in filtros.items() if valor is not None}
    url = base
    if presentes:
        url = f"{base}?{urlencode(presentes)}"
    cabeceras = {"Authorization": f"Bearer {token}", "Accept": "application/json"}
    return url, cabeceras
`,
    checks: [
      [/entorno\s*(\.get\s*\(|\[)\s*["']API_TOKEN["']/, 'Lees el token de la configuración', 'entorno.get("API_TOKEN"): el token nunca se escribe en el código.', 2],
      [/raise\s+ValueError/, 'Avisas si falta el token', 'Si no hay token, raise ValueError("...").', 2],
      [/urlencode\s*\(\s*[^)\s]/, 'Usas urlencode', 'urlencode(diccionario) escribe clave=valor&clave=valor con los símbolos protegidos.', 2],
      [/is\s+(not\s+)?None|[!=]=\s*None/, 'Quitas los filtros que valen None', 'Quédate con los que cumplen: valor is not None.'],
      [/["']Bearer\b/, 'Envías el token como Bearer', 'La cabecera es "Authorization": f"Bearer {token}".'],
    ],
    hints: [
      'Empieza por el token: si entorno.get("API_TOKEN") no da nada, lanza ValueError y no sigas.',
      'Haz un diccionario nuevo solo con los filtros que no son None. No uses "if valor": perderías un 0, que es un filtro válido.',
      'Solo pon el ? si el diccionario nuevo tiene algo. Al final, return url, cabeceras devuelve la tupla.',
    ],
    learn: ['urllib.parse.urlencode', 'Cabeceras HTTP', 'Token Bearer', 'Variables de entorno'],
    search: ['docs.python.org/es/3/library/urllib.parse.html#urllib.parse.urlencode', 'developer.mozilla.org/es/docs/Web/HTTP/Reference/Headers/Authorization'],
    aprende: {
      idea: `Una petición lleva una **URL** y unas **cabeceras**. En la URL, después de **?**, van los filtros: ?ciudad=Lima&pagina=2. Un espacio, un acento o un & dentro de un valor romperían la dirección. **urlencode** los convierte por ti.

Las **cabeceras** son datos sobre la petición. **Authorization** dice quién eres. Muchas APIs usan un **token**: una clave larga que se envía como "Bearer elToken".

El token es un secreto. Si lo escribes en el código, acabará en Git y cualquiera podrá usarlo. Se guarda en la **configuración** (variables de entorno) y el programa lo lee al arrancar. Si falta, es mejor fallar enseguida con un mensaje claro.`,
      ejemplo: {
        titulo: 'url_mapa(lugar, config)',
        codigo: `from urllib.parse import urlencode

def url_mapa(lugar, config):
    clave = config.get("CLAVE_MAPA")
    if not clave:
        raise ValueError("Falta CLAVE_MAPA")
    consulta = urlencode({"lugar": lugar, "zoom": 12})
    return f"https://mapas.ejemplo.com/ver?{consulta}", {"X-Clave": clave}

url_mapa("Río & Mar", {"CLAVE_MAPA": "k1"})
# → ("https://mapas.ejemplo.com/ver?lugar=R%C3%ADo+%26+Mar&zoom=12", {"X-Clave": "k1"})`,
        pasos: [
          'La clave sale de config. Si no está, el programa lo dice con claridad y para.',
          'urlencode cambia í por %C3%AD, el espacio por + y & por %26.',
          'La función devuelve la URL y las cabeceras separadas por una coma: eso es una tupla.',
        ],
      },
    },
  },
  {
    id: 'of-3', track: 'oficio', level: 1, title: 'Recorrer todas las páginas de una API',
    brief: `Una API no entrega 10 000 pedidos de golpe: los da por páginas. Escribe **traer_todos(pedir, maximo=50)**, que devuelve **una sola lista** con los datos de todas las páginas.

**pedir** es una función que recibes hecha. La llamas con un número de página y responde así:
~~~
pedir(1) → {"datos": ["a", "b"], "siguiente": 2}
pedir(2) → {"datos": ["c"], "siguiente": None}
~~~
- Empieza por la página **1**.
- La página que toca después la dice **siguiente**. No sumes 1: usa ese valor.
- Termina cuando **siguiente** vale None o no viene en la respuesta.
- Por seguridad, haz como mucho **maximo** peticiones. Si la API se equivoca y nunca termina, tu programa sí: devuelve lo que tenga.

Ejemplo: con el pedir de arriba → ["a", "b", "c"]`,
    starter: `def traer_todos(pedir, maximo=50):
    todos = []
    # pide páginas mientras haya una siguiente y no pases del máximo
    return todos
`,
    solution: `def traer_todos(pedir, maximo=50):
    todos = []
    pagina = 1
    peticiones = 0
    while pagina is not None and peticiones < maximo:
        respuesta = pedir(pagina)
        peticiones += 1
        todos.extend(respuesta["datos"])
        pagina = respuesta.get("siguiente")
    return todos
`,
    checks: [
      [/\b(while|for)\b/, 'Repites con un bucle', 'Necesitas un while o un for: no sabes cuántas páginas hay.', 2],
      [/pedir\s*\(\s*[a-z_]\w*/i, 'Pides la página que toca', 'Llama a pedir(pagina) con una variable que va cambiando.', 2],
      [/\.extend\s*\(|\+=\s*\w+|\btodos\s*\+|\.append\s*\(/, 'Juntas los datos', 'todos.extend(lista) añade los elementos de otra lista.', 2],
      [/["']siguiente["']/, 'Usas el campo siguiente', 'La próxima página está en respuesta.get("siguiente").', 2],
      [/\bmaximo\b(?!\s*(:\s*int\s*)?=\s*\d)/, 'Respetas el máximo de peticiones', 'Cuenta las peticiones y para al llegar a maximo.'],
    ],
    hints: [
      'Guarda la página actual en una variable que empieza en 1. Dentro del bucle, cámbiala por el valor de siguiente.',
      'extend añade cada elemento de la lista. append metería la lista entera como un solo elemento.',
      'El bucle sigue mientras se cumplan dos cosas: hay página y no has llegado al máximo de peticiones.',
    ],
    learn: ['Paginación', 'while', 'list.extend y list.append', 'Recibir una función como parámetro'],
    search: ['docs.python.org/es/3/tutorial/datastructures.html#more-on-lists', 'docs.github.com/es/rest/using-the-rest-api/using-pagination-in-the-rest-api'],
    aprende: {
      idea: `**Paginar** es entregar una lista larga en trozos. La API te da una página y te dice cómo pedir la siguiente: un número, un enlace o un código llamado **cursor**. Tú repites hasta que ya no haya más.

La función que hace la petición se recibe como parámetro. Eso se llama **inyectar una dependencia**. En producción pasas la que usa la red. En una prueba pasas una de mentira que responde al momento.

Pon siempre un **tope**. Un error de la otra parte no debe dejar tu programa pidiendo páginas para siempre.`,
      ejemplo: {
        titulo: 'leer_capitulos(abrir)',
        codigo: `def leer_capitulos(abrir, tope=10):
    frases = []
    actual = "inicio"
    for _ in range(tope):
        capitulo = abrir(actual)
        frases.append(capitulo["frase"])
        if "enlace" not in capitulo:
            break
        actual = capitulo["enlace"]
    return frases

LIBRO = {"inicio": {"frase": "Hola", "enlace": "z9"}, "z9": {"frase": "Fin"}}
leer_capitulos(lambda clave: LIBRO[clave])   # → ["Hola", "Fin"]`,
        pasos: [
          'range(tope) pone el límite: como mucho 10 vueltas.',
          'Cada capítulo dice cuál es el siguiente con "enlace". No se puede adivinar: hay que leerlo.',
          'Cuando no hay enlace, break sale del bucle.',
          'La lambda hace de API de mentira: busca en un diccionario.',
        ],
      },
    },
  },
  {
    id: 'of-4', track: 'oficio', level: 1, title: 'Reintentar solo cuando tiene sentido',
    brief: `Escribe **pedir_con_reintentos(pedir, url, esperar, intentos=3)**. Llama a **pedir(url)** y vuelve a probar si el fallo parece pasajero.

**pedir** responde un diccionario: {"estado": 200, "cabeceras": {}, "datos": [...]}. **esperar(segundos)** hace la pausa. Las dos funciones las recibes: no uses time.sleep.

- Se reintenta solo si el estado es **429** (demasiadas peticiones) o está entre **500 y 599** (fallo del servidor).
- Con cualquier otro estado, devuelve la respuesta enseguida. Un 404 seguirá siendo 404.
- **intentos** es el total de llamadas a pedir. Si se acaban, devuelve la **última respuesta**, sin esperar después de ella.
- Entre dos intentos llama a esperar. Si las cabeceras traen **"Retry-After"** (un texto con segundos, como "7"), espera ese número **entero**. Si no, espera 1 segundo la primera vez, 2 la segunda, 4 la tercera y así, siempre el doble.`,
    starter: `def pedir_con_reintentos(pedir, url, esperar, intentos=3):
    # pide, mira el estado y decide: devolver o esperar y repetir
    pass
`,
    solution: `def pedir_con_reintentos(pedir, url, esperar, intentos=3):
    for numero in range(intentos):
        respuesta = pedir(url)
        estado = respuesta["estado"]
        pasajero = estado == 429 or 500 <= estado <= 599
        if not pasajero or numero == intentos - 1:
            return respuesta
        indicado = respuesta["cabeceras"].get("Retry-After")
        if indicado is not None:
            esperar(int(indicado))
        else:
            esperar(2 ** numero)
`,
    checks: [
      [/\b(for|while)\b/, 'Repites con un bucle', 'for numero in range(intentos): da una vuelta por intento.'],
      [/\b429\b/, 'Tratas el 429', 'El 429 es pasajero: se reintenta.', 2],
      [/\b(500|499)\b|\/\/\s*100/, 'Tratas los errores del servidor', 'Los pasajeros van de 500 a 599.', 2],
      [/["']Retry-After["']/i, 'Miras Retry-After', 'respuesta["cabeceras"].get("Retry-After") dice cuánto esperar.', 2],
      [/esperar\s*\((?!\s*,)[^)]/, 'Usas la función esperar', 'Llama a esperar(segundos), no a time.sleep.', 2],
      [/2\s*\*\*|\*\s*2|\*=\s*2|pow\s*\(\s*2|1\s*<<|(\w+)\s*\+=\s*\1/, 'Doblas la espera', '2 ** 0 es 1, 2 ** 1 es 2, 2 ** 2 es 4.'],
    ],
    hints: [
      'Dentro del bucle: pide, calcula si el estado es pasajero y, si no lo es, return respuesta.',
      'En la última vuelta también se devuelve la respuesta, aunque sea un fallo. Con range(intentos), la última es intentos - 1.',
      'Retry-After llega como texto: conviértelo con int(...). Si no está, 2 ** numero da 1, 2, 4... cuando numero empieza en 0.',
    ],
    learn: ['Códigos 429 y 5xx', 'Retry-After', 'Espera exponencial', 'Inyectar dependencias'],
    search: ['developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429', 'developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After'],
    aprende: {
      idea: `Algunos fallos se arreglan solos en unos segundos: el servidor se reinicia (**503**) o has pedido demasiado rápido (**429**). Otros no: con una dirección mala (**404**) o un token malo (**401**), repetir da lo mismo.

La regla: reintenta solo lo **pasajero**, pocas veces y esperando cada vez más. Se llama **espera exponencial**: 1, 2, 4, 8. Así no aplastas a un servidor que ya está sufriendo. Si el servidor te dice cuánto esperar con **Retry-After**, hazle caso.

Reintentar es seguro con un GET, que solo lee. Con un POST de pago podrías cobrar dos veces: ahí hace falta una **clave de idempotencia**, un código que permite al servidor reconocer la repetición.`,
      ejemplo: {
        titulo: 'abrir_puerta(probar, pausa)',
        codigo: `def abrir_puerta(probar, pausa, veces=4):
    for vuelta in range(veces):
        resultado = probar()
        if resultado != "atascada":
            return resultado
        if vuelta < veces - 1:
            pausa(3 ** vuelta)
    return "atascada"

respuestas = iter(["atascada", "atascada", "abierta"])
abrir_puerta(lambda: next(respuestas), print)   # pausa 1, pausa 3 → "abierta"`,
        pasos: [
          'Solo "atascada" merece otro intento. "abierta" o "sin llave" se devuelven al momento.',
          'La pausa crece: 3 ** 0 es 1 y 3 ** 1 es 3.',
          'Después del último intento no se pausa: ya no hay nada que esperar.',
          'Al pasar print como pausa vemos las esperas sin perder tiempo.',
        ],
      },
    },
  },

  // ───── Pruebas unitarias ─────
  {
    id: 'of-5', track: 'oficio', level: 2, title: 'Pruebas que cazan errores en los bordes',
    brief: `Esta vez la función ya está escrita y es correcta. Tú escribes **sus pruebas**. Son funciones que empiezan por **test_**, no reciben nada y usan **assert**, como en pytest. No hace falta importar pytest.

Reglas de **precio_entrada(edad)**:
| Edad | Precio |
| --- | --- |
| de 0 a 11 | 5 |
| de 12 a 64 | 10 |
| 65 o más | 7 |
| negativa | lanza ValueError |

Escribe **tres pruebas o más**. Forja las ejecuta contra la función correcta (deben pasar) y contra **seis versiones rotas** (en cada una, alguna prueba debe fallar). Las versiones rotas se equivocan justo en los **bordes** (el 0, el 12, el 65), en un precio o en la edad negativa.

No cambies precio_entrada.`,
    starter: `def precio_entrada(edad):
    if edad < 0:
        raise ValueError("la edad no puede ser negativa")
    if edad < 12:
        return 5
    if edad < 65:
        return 10
    return 7


def test_adulto():
    assert precio_entrada(30) == 10


# Escribe aquí más pruebas
`,
    solution: `def precio_entrada(edad):
    if edad < 0:
        raise ValueError("la edad no puede ser negativa")
    if edad < 12:
        return 5
    if edad < 65:
        return 10
    return 7


def test_infantil_hasta_los_11():
    assert precio_entrada(0) == 5
    assert precio_entrada(11) == 5


def test_adulto_de_12_a_64():
    assert precio_entrada(12) == 10
    assert precio_entrada(64) == 10


def test_mayor_desde_los_65():
    assert precio_entrada(65) == 7
    assert precio_entrada(90) == 7


def test_edad_negativa_lanza_error():
    try:
        precio_entrada(-1)
    except ValueError:
        return
    assert False, "tenía que lanzar ValueError"
`,
    checks: [
      [/def\s+test_\w+[\s\S]*def\s+test_\w+[\s\S]*def\s+test_\w+/, 'Tres pruebas o más', 'Cada prueba es una función: def test_lo_que_compruebas():', 2],
      [/assert\s+[\s\S]*assert\s+[\s\S]*assert\s+/, 'Compruebas con assert', 'assert precio_entrada(12) == 10', 2],
      [/\b12\b[\s\S]*\bdef\s+test_|def\s+test_[\s\S]*\b(11|12)\b/, 'Pruebas el borde de los 12', 'El 11 y el 12 están a los dos lados del cambio de precio.'],
      [/def\s+test_[\s\S]*\b(64|65)\b/, 'Pruebas el borde de los 65', 'El 64 y el 65 están a los dos lados del cambio de precio.', 2],
      [/def\s+test_[\s\S]*(except\s+ValueError|assertRaises|raises)/, 'Compruebas el ValueError', 'Llama con una edad negativa dentro de try y atrapa ValueError.', 2],
    ],
    hints: [
      'Por cada cambio de precio, prueba el último número de un lado y el primero del otro: 11 y 12, 64 y 65. Prueba también el 0.',
      'Para el error: dentro de try llama a la función con -1. Si llega a except ValueError, la prueba está bien y termina con return.',
      'Si no saltó el error, la prueba tiene que fallar. Después del try pon assert False, "tenía que lanzar ValueError".',
    ],
    learn: ['Prueba unitaria', 'assert', 'Valores en los bordes', 'pytest.raises'],
    search: ['docs.pytest.org/en/stable/getting-started.html', 'docs.python.org/es/3/reference/simple_stmts.html#the-assert-statement'],
    aprende: {
      idea: `Una **prueba unitaria** es código que comprueba una pieza pequeña de otro código. **assert condición** no hace nada si la condición es verdadera y lanza AssertionError si es falsa.

Una prueba solo vale si **falla cuando el código está mal**. Los errores viven en los **bordes**: alguien escribe < donde iba <=. Por eso, si algo cambia en el 18, se prueban el 17 y el 18.

También se prueba lo que debe fallar. Si la función tiene que lanzar un error, comprueba que lo lanza. En pytest se escribe **with pytest.raises(ValueError):**. Sin pytest, con try y except.`,
      ejemplo: {
        titulo: 'Probar nota_final(puntos)',
        codigo: `def nota_final(puntos):
    if puntos > 100:
        raise ValueError("el máximo es 100")
    return "aprobado" if puntos >= 50 else "suspenso"

def test_se_aprueba_desde_50():
    assert nota_final(49) == "suspenso"
    assert nota_final(50) == "aprobado"

def test_mas_de_100_es_un_error():
    try:
        nota_final(101)
    except ValueError:
        return
    assert False, "101 tenía que dar error"`,
        pasos: [
          'El cambio está en el 50, así que se prueban el 49 y el 50. Con 30 y 80 no se notaría un > en lugar de >=.',
          'El nombre de la prueba cuenta la regla. Si falla, ya sabes qué se rompió.',
          'Si nota_final(101) no lanza nada, se llega a assert False y la prueba falla.',
        ],
      },
    },
  },
  {
    id: 'of-6', track: 'oficio', level: 2, title: 'Un doble de prueba para una API',
    brief: `**avisar_lluvia** pregunta a una API del clima y envía un correo si la probabilidad de lluvia es **60 o más**. No quieres llamar a la API ni mandar correos cada vez que pruebas. La solución son los **dobles**: objetos de mentira con los mismos métodos.

Escribe:
- La clase **ClimaFalso**. Se crea con un número: ClimaFalso(80). Su método **pronostico(ciudad)** devuelve {"lluvia": 80}.
- La clase **CorreoFalso**. Se crea sin nada y empieza con una lista vacía **enviados**. Su método **enviar(destino, texto)** no envía: añade la tupla **(destino, texto)** a la lista.
- **Tres pruebas o más** (funciones **test_** sin parámetros, con assert) que usen los dobles y llamen a avisar_lluvia.

Forja ejecuta tus pruebas con la función correcta y con **cinco versiones rotas**: avisa siempre, no avisa nunca, avisa dos veces, escribe a otra persona y no avisa con 60 justos. Tus pruebas deben detectarlas todas.

No cambies avisar_lluvia.`,
    starter: `def avisar_lluvia(clima, correo, ciudad, destino):
    lluvia = clima.pronostico(ciudad)["lluvia"]
    if lluvia >= 60:
        correo.enviar(destino, f"Lleva paraguas: {lluvia}% de lluvia en {ciudad}")


class ClimaFalso:
    pass


class CorreoFalso:
    pass


# Escribe aquí tus pruebas
`,
    solution: `def avisar_lluvia(clima, correo, ciudad, destino):
    lluvia = clima.pronostico(ciudad)["lluvia"]
    if lluvia >= 60:
        correo.enviar(destino, f"Lleva paraguas: {lluvia}% de lluvia en {ciudad}")


class ClimaFalso:
    def __init__(self, lluvia):
        self.lluvia = lluvia

    def pronostico(self, ciudad):
        return {"lluvia": self.lluvia}


class CorreoFalso:
    def __init__(self):
        self.enviados = []

    def enviar(self, destino, texto):
        self.enviados.append((destino, texto))


def test_avisa_una_vez_a_la_persona_correcta():
    correo = CorreoFalso()
    avisar_lluvia(ClimaFalso(80), correo, "Lima", "ana@correo.com")
    assert len(correo.enviados) == 1
    assert correo.enviados[0][0] == "ana@correo.com"


def test_no_avisa_si_no_va_a_llover():
    correo = CorreoFalso()
    avisar_lluvia(ClimaFalso(59), correo, "Lima", "ana@correo.com")
    assert correo.enviados == []


def test_avisa_con_60_justos():
    correo = CorreoFalso()
    avisar_lluvia(ClimaFalso(60), correo, "Lima", "ana@correo.com")
    assert len(correo.enviados) == 1
`,
    checks: [
      [/class\s+ClimaFalso\b[\s\S]*def\s+pronostico\s*\(\s*self\s*,\s*\w+/, 'ClimaFalso tiene pronostico', 'def pronostico(self, ciudad): return {"lluvia": self.lluvia}', 2],
      [/class\s+CorreoFalso\b[\s\S]*def\s+enviar\s*\(\s*self\s*,\s*\w+\s*,\s*\w+/, 'CorreoFalso tiene enviar', 'def enviar(self, destino, texto): guarda la tupla en la lista.', 2],
      [/self\.enviados\b/, 'Guardas lo enviado', 'En __init__: self.enviados = []. Después, self.enviados.append((destino, texto)).', 2],
      [/def\s+test_\w+[\s\S]*def\s+test_\w+[\s\S]*def\s+test_\w+/, 'Tres pruebas o más', 'Una con lluvia, una sin lluvia y una con 60 justos.', 2],
      [/assert\b[^\n]*\benviados\b/, 'Compruebas lo que se envió', 'assert len(correo.enviados) == 1', 2],
    ],
    hints: [
      'El doble del clima guarda el número en __init__ y lo devuelve en pronostico. No calcula nada.',
      'Crea la lista dentro de __init__ (self.enviados = []). Si la escribes directamente en la clase, todos los objetos comparten la misma.',
      'Cada prueba tiene tres pasos: crea los dobles, llama a avisar_lluvia y mira correo.enviados. Para "escribe a otra persona", comprueba correo.enviados[0][0].',
    ],
    learn: ['Dobles de prueba: fake, stub, mock', 'Inyección de dependencias', 'AAA: preparar, actuar, comprobar'],
    search: ['docs.python.org/es/3/library/unittest.mock.html', 'martinfowler.com/bliki/TestDouble.html'],
    aprende: {
      idea: `Una prueba unitaria debe ser **rápida**, dar **siempre lo mismo** y no tener efectos fuera. Una API real es lenta, cambia y a veces se cae.

Un **doble de prueba** ocupa su lugar, como un doble de cine. Tiene los mismos métodos, pero responde lo que tú decides o apunta lo que le piden. Solo funciona si el código **recibe** sus dependencias en lugar de crearlas dentro.

Ordena cada prueba en tres pasos, **AAA**: preparar (Arrange), actuar (Act) y comprobar (Assert).`,
      ejemplo: {
        titulo: 'Probar una compra sin cobrar de verdad',
        codigo: `def comprar(banco, total):
    if total <= 0:
        return "carrito vacío"
    return "pagado" if banco.cobrar(total) else "rechazado"

class BancoFalso:
    def __init__(self, acepta):
        self.acepta = acepta
        self.cobros = []

    def cobrar(self, total):
        self.cobros.append(total)
        return self.acepta

def test_tarjeta_rechazada():
    banco = BancoFalso(acepta=False)          # preparar
    resultado = comprar(banco, 20)            # actuar
    assert resultado == "rechazado"           # comprobar
    assert banco.cobros == [20]`,
        pasos: [
          'BancoFalso decide su respuesta al crearlo: acepta o no acepta.',
          'También apunta cada cobro en una lista, para mirarla después.',
          'Provocar un rechazo con un banco real sería difícil. Con el doble es una línea.',
        ],
      },
    },
  },

  // ───── Leer, depurar y documentar ─────
  {
    id: 'of-7', track: 'oficio', level: 3, lang: 'texto', title: 'Leer un traceback',
    brief: `La tienda se ha caído con un pedido y el registro guarda esto. Es un **traceback**: el camino que siguió Python hasta el error.
~~~
Traceback (most recent call last):
  File "/app/tienda.py", line 12, in <module>
    imprimir_ticket(pedido)
    ~~~~~~~~~~~~~~~^^^^^^^^
  File "/app/ticket.py", line 8, in imprimir_ticket
    total = sumar(pedido["lineas"])
  File "/app/precios.py", line 7, in sumar
    suma += linea["precio"] * linea["cantidad"]
                              ~~~~~^^^^^^^^^^^^
KeyError: 'cantidad'
~~~
El pedido tenía estas líneas:
~~~
{"producto": "té", "precio": 4, "cantidad": 2}
{"producto": "taza", "precio": 9}
~~~
Completa la ficha del error, una respuesta detrás de cada etiqueta:
- **Error:** el tipo de error.
- **Archivo:**, **Línea:** y **Función:** el lugar exacto donde saltó.
- **Causa:** una frase con el producto que lo provoca y qué clave le falta.
- **Arreglo:** una frase con lo que harías: validar o comprobar los datos, o usar .get con un valor por defecto.`,
    starter: `Error:
Archivo:
Línea:
Función:
Causa:
Arreglo:
`,
    solution: `Error: KeyError
Archivo: precios.py
Línea: 7
Función: sumar
Causa: la línea del producto "taza" no tiene la clave "cantidad".
Arreglo: validar cada línea al recibir el pedido y rechazar con un mensaje claro las que no traen cantidad.
`,
    checks: [
      [/^[ \t]*error:[^\S\n]*[`'"]?KeyError\b/im, 'Tipo de error', 'Está en la última línea del traceback, antes de los dos puntos.', 2],
      [/^[ \t]*archivo:[^\S\n]*[`'"]?(\/?app\/)?precios\.py\b/im, 'Archivo donde saltó', 'El error salta en el último File, el que está más cerca del mensaje.', 2],
      [/^[ \t]*l[ií]nea:[^\S\n]*(la[^\S\n]+)?((n[uú]mero|l[ií]nea|line)[^\S\n]+)?7\b/im, 'Línea exacta', 'Es el número que sigue a "line" en el último File.', 2],
      [/^[ \t]*funci[oó]n:[^\S\n]*[`'"]?sumar\b/im, 'Función donde saltó', 'Es el nombre que sigue a "in" en el último File.'],
      [/^[ \t]*causa:(?=[^\n]*\btaza\b)(?=[^\n]*\bcantidad\b)[^\n]{20,}/im, 'Causa concreta', 'Di qué producto llegó sin qué clave.', 2],
      [/^[ \t]*arreglo:(?=[^\n]*(\bget\b|valid|comprob|comprueb|revis|verific|rechaz|por defecto))[^\n]{20,}/im, 'Un arreglo posible', 'Por ejemplo: validar las líneas antes de sumar, o usar .get con un valor por defecto.'],
    ],
    hints: [
      'Empieza por abajo. La última línea dice qué pasó. El último File dice dónde.',
      'Los otros File son el camino: tienda.py llamó a imprimir_ticket, y esa función llamó a sumar.',
      'KeyError significa que se pidió una clave que el diccionario no tiene. Compara las dos líneas del pedido y busca la diferencia.',
    ],
    learn: ['Traceback', 'Pila de llamadas', 'KeyError, TypeError, ValueError'],
    search: ['docs.python.org/es/3/tutorial/errors.html', 'docs.python.org/es/3/library/exceptions.html#KeyError'],
    aprende: {
      idea: `Cuando un error no se atrapa, Python enseña el **traceback**: la lista de llamadas que llevó hasta él. Asusta, pero es el mejor informe que puedes tener.

Se lee **de abajo arriba**:
- La **última línea** es el tipo de error y su mensaje.
- El **último File** es el lugar donde saltó: archivo, línea y función.
- Los de encima son quién llamó a quién. A veces el dato malo entró por ahí.

El sitio donde **salta** y el sitio donde **nace** el problema pueden ser distintos. Pregunta siempre: ¿de dónde vino ese dato?`,
      ejemplo: {
        titulo: 'El teléfono de Luis',
        codigo: `Traceback (most recent call last):
  File "/app/agenda.py", line 10, in <module>
    llamar("Luis")
  File "/app/agenda.py", line 7, in llamar
    print("Llamando a", buscar_telefono(agenda, nombre))
  File "/app/agenda.py", line 2, in buscar_telefono
    return agenda[nombre]
KeyError: 'Luis'`,
        pasos: [
          'Última línea: KeyError. Se pidió la clave "Luis" y no existe.',
          'Último File: agenda.py, línea 2, en buscar_telefono. Ahí saltó.',
          'Un paso arriba: llamar pasó ese nombre. El dato venía de la línea 10.',
          'Causa: Luis no está en la agenda. Arreglo: avisar con un mensaje claro cuando el nombre no exista.',
        ],
      },
    },
  },
  {
    id: 'of-8', track: 'oficio', level: 3, title: 'Encuentra y arregla los errores',
    brief: `**resumen_notas(notas)** devuelve la media y la lista de aprobados. Han llegado cuatro quejas de los usuarios:

- Con [10, 4] la media sale 2.0 y tenía que ser **7.0**.
- Un **5** es un aprobado, pero no aparece en la lista.
- La segunda vez que se llama, salen también los aprobados de la **vez anterior**.
- Con una lista vacía se rompe con ZeroDivisionError. Debe devolver media **0** y ningún aprobado.

Resultado esperado: resumen_notas([10, 4]) → {"media": 7.0, "aprobadas": [10]}

Lee el código, reproduce cada queja con «Ejecutar» y arregla la causa. No cambies el nombre de la función ni las claves del resultado.`,
    starter: `def resumen_notas(notas, aprobadas=[]):
    total = 0
    for i in range(1, len(notas)):
        total += notas[i]
        if notas[i] > 5:
            aprobadas.append(notas[i])
    return {"media": total / len(notas), "aprobadas": aprobadas}
`,
    solution: `def resumen_notas(notas):
    if not notas:
        return {"media": 0, "aprobadas": []}
    aprobadas = []
    total = 0
    for nota in notas:
        total += nota
        if nota >= 5:
            aprobadas.append(nota)
    return {"media": total / len(notas), "aprobadas": aprobadas}
`,
    checks: [
      [/^(?![\s\S]*def\s+resumen_notas\s*\([^)]*=\s*(\[\s*\]|list\(\)))[\s\S]*def\s+resumen_notas\s*\(/, 'La lista no se comparte entre llamadas', 'Crea la lista dentro de la función, no en los parámetros.', 2],
      [/>=\s*5\b|\b5\s*<=|>\s*4\.9|not\s+\w+(\[\w+\])?\s*<\s*5/, 'El 5 aprueba', 'Mayor o igual se escribe >=.', 2],
      [/^(?![\s\S]*range\s*\(\s*1\s*,)[\s\S]*(\bfor\b|\bsum\s*\()/, 'Recorres todas las notas', 'La primera posición de una lista es la 0. Mejor aún: for nota in notas.', 2],
      [/if\s+not\s+notas\b|len\s*\(\s*notas\s*\)\s*(==|>|<|!=)|if\s+(len\s*\(\s*)?notas\b|notas\s*==\s*\[\s*\]|\bor\s+1\b|except\s+ZeroDivisionError/, 'Cubres la lista vacía', 'Comprueba if not notas antes de dividir.', 2],
    ],
    hints: [
      'Ve queja por queja. Con [10, 4], ¿qué valores toma i en range(1, 2)? Falta uno.',
      'Un valor por defecto como aprobadas=[] se crea una sola vez, al definir la función. Todas las llamadas usan la misma lista.',
      'Para la lista vacía, comprueba al principio: if not notas, devuelve el resultado con media 0 y lista vacía.',
    ],
    learn: ['Reproducir antes de arreglar', 'Errores de uno', 'Valores por defecto mutables', 'División entre cero'],
    search: ['docs.python.org/es/3/faq/programming.html#why-are-default-values-shared-between-objects', 'docs.python.org/es/3/library/pdb.html'],
    aprende: {
      idea: `**Depurar** es encontrar la causa de un error y arreglarla. Con método se tarda menos que probando cambios al azar:
- **Reproduce** el fallo con el caso más pequeño posible.
- **Mira** los valores reales con print o con el depurador. No supongas.
- **Cambia una cosa** y comprueba. Deja una prueba para que no vuelva.

Hay errores que verás toda la vida:
- **Error de uno**: empezar en 1 en lugar de 0, o usar > en lugar de >=.
- **Valor por defecto mutable**: una lista en los parámetros se crea una vez y se comparte entre llamadas.
- **El caso vacío**: dividir entre len(lista) cuando no hay nada.`,
      ejemplo: {
        titulo: 'La cesta que no se vacía',
        codigo: `# Con el error
def anadir(fruta, cesta=[]):
    cesta.append(fruta)
    return cesta

anadir("pera")   # ["pera"]
anadir("uva")    # ["pera", "uva"]  ← ¡la pera es de antes!

# Arreglado
def anadir(fruta, cesta=None):
    if cesta is None:
        cesta = []
    cesta.append(fruta)
    return cesta`,
        pasos: [
          'El fallo solo se ve en la segunda llamada. Por eso hay que reproducirlo llamando dos veces.',
          'La lista de los paréntesis nace una vez, cuando Python lee el def.',
          'Con None como marca, cada llamada sin cesta crea una lista nueva.',
        ],
      },
    },
  },
  {
    id: 'of-9', track: 'oficio', level: 3, lang: 'markdown', title: 'Documentar una función y su README',
    brief: `Tu compañera ha escrito este módulo, **propinas.py**, y nadie sabe usarlo:
~~~
def total_con_propina(cuenta, porcentaje=10):
    return round(cuenta * (1 + porcentaje / 100), 2)
~~~
Escribe su **README.md** en Markdown con:
- El título **# propinas** y, debajo, una frase que diga para qué sirve.
- La sección **## Uso** con un bloque de código python (empieza con tres comillas invertidas y la palabra python) que tenga la línea **from propinas import total_con_propina** y una llamada con su resultado. Por ejemplo, con una cuenta de 50 y un 20 por ciento el resultado es 60.0.
- La sección **## Función** con otro bloque de código python: la misma función con **tipos** (cuenta y porcentaje son float y devuelve float) y un **docstring** entre tres comillas dobles. El docstring tiene un resumen y las partes **Args:** (con los dos parámetros) y **Returns:**.
- La sección **## Pruebas** con el comando para ejecutarlas: **pytest**.`,
    starter: `# propinas

## Uso

## Función

## Pruebas
`,
    solution: `# propinas

Calcula cuánto se paga en total al añadir una propina a la cuenta de un restaurante.

## Uso

\`\`\`python
from propinas import total_con_propina

print(total_con_propina(50, 20))  # 60.0
\`\`\`

## Función

\`\`\`python
def total_con_propina(cuenta: float, porcentaje: float = 10) -> float:
    """Devuelve la cuenta con la propina incluida.

    Args:
        cuenta: importe sin propina.
        porcentaje: propina en tanto por ciento. Por defecto, 10.

    Returns:
        El total a pagar, redondeado a dos decimales.
    """
    return round(cuenta * (1 + porcentaje / 100), 2)
\`\`\`

## Pruebas

\`\`\`bash
pytest
\`\`\`
`,
    checks: [
      [/^#\s+propinas\b[^\n]*\n+(?!#|\s*`)[^\n]{20,}/im, 'Título y para qué sirve', 'Debajo de # propinas escribe una frase completa: qué calcula y para quién.'],
      [/^##\s+Uso\b(?:(?!^##\s)[\s\S])*?`{3}\s*(python|py)\b(?:(?!`{3})[\s\S])*?from\s+propinas\s+import\s+total_con_propina(?:(?!`{3})[\s\S])*?total_con_propina\s*\(\s*(cuenta\s*=\s*)?\d/im, 'Ejemplo de uso que se puede copiar', 'Un bloque de python con el import y una llamada como total_con_propina(50, 20).', 2],
      [/def\s+total_con_propina\s*\(\s*cuenta\s*:\s*float\s*,\s*porcentaje\s*:\s*float\s*=\s*10(\.0)?\s*,?\s*\)\s*->\s*float\s*:/, 'Tipos en la función', 'cuenta: float, porcentaje: float = 10 y al final -> float:', 2],
      [/->[^\n]*:\s*\n\s*(?:"{3}|'{3})\s*[^\s"'][^\n]{10,}/, 'Docstring con un resumen', 'Justo debajo del def, entre tres comillas, di qué devuelve.', 2],
      [/Args:\s*\n(?=(?:(?!Returns:)[\s\S])*\bcuenta\b[^\n]*:\s*\S)(?=(?:(?!Returns:)[\s\S])*\bporcentaje\b[^\n]*:\s*\S)/, 'Explicas los parámetros', 'Debajo de Args: una línea por parámetro, con nombre: explicación.'],
      [/Returns:\s*[^\s"'`][^\n]{5,}/, 'Explicas lo que devuelve', 'Debajo de Returns: cuenta qué valor sale.'],
      [/^##\s+Pruebas\b[\s\S]*\bpytest\b/im, 'Cómo ejecutar las pruebas', 'En ## Pruebas pon el comando pytest.'],
    ],
    hints: [
      'Un bloque de código empieza con tres comillas invertidas y la palabra python, y se cierra con otras tres comillas invertidas.',
      'Los tipos van después de cada nombre: edad: int. El tipo de lo que devuelve va tras la flecha: -> str.',
      'El docstring es un texto entre """ que va en la primera línea dentro de la función. Args: lista los parámetros y Returns: dice qué sale.',
    ],
    learn: ['README', 'Docstring', 'Anotaciones de tipo', 'Markdown'],
    search: ['docs.python.org/es/3/library/typing.html', 'peps.python.org/pep-0257', 'docs.github.com/es/get-started/writing-on-github'],
    aprende: {
      idea: `La documentación responde preguntas de quien llega después, que muchas veces eres tú dentro de seis meses.

- El **README** es la portada del proyecto: para qué sirve, cómo se usa y cómo se prueba.
- El **docstring** es un texto entre tres comillas, justo debajo del def. El editor lo enseña al pasar el ratón. Una forma muy usada separa **Args:** (lo que entra) y **Returns:** (lo que sale).
- Las **anotaciones de tipo** dicen qué se espera: edad: int. Python no las comprueba al ejecutar, pero el editor y herramientas como mypy sí te avisan.

Escribe el **porqué** y los límites, no lo que ya se lee en el código.`,
      ejemplo: {
        titulo: 'Documentar iniciales(nombre)',
        codigo: `## Función

\`\`\`python
def iniciales(nombre: str, separador: str = ".") -> str:
    """Devuelve las iniciales de un nombre en mayúsculas.

    Args:
        nombre: nombre completo, con espacios entre las palabras.
        separador: texto que va después de cada inicial.

    Returns:
        Las iniciales, por ejemplo "A.L." para "ana lima".
    """
    return "".join(p[0].upper() + separador for p in nombre.split())
\`\`\``,
        pasos: [
          'La primera línea del docstring resume en una frase lo que hace.',
          'Args tiene una línea por parámetro, con su nombre y lo que significa.',
          'Returns explica el resultado con un ejemplo concreto.',
          'El bloque lleva la palabra python para que GitHub pinte los colores.',
        ],
      },
    },
  },

  // ───── Equipo y entrega ─────
  {
    id: 'of-10', track: 'oficio', level: 4, lang: 'texto', title: 'Una semana en Scrum',
    brief: `Acabas de entrar en el equipo que hace la app de una biblioteca. Trabajan con **Scrum**. Completa la ficha escribiendo detrás de cada etiqueta.

En las cuatro primeras, pon el nombre que usa Scrum (en inglés o en español).

En **Historia:** escribe una historia de usuario para **renovar un préstamo**, con la forma: Como ..., quiero ..., para ...

En **Criterio 1:** y **Criterio 2:** escribe cómo se comprueba, con la forma: Dado ..., cuando ..., entonces ...
- El 1 cuenta el caso en que **se renueva** bien y qué cambia.
- El 2 cuenta un caso en que **no** se puede renovar y qué ve la persona. Usa la palabra "no".`,
    starter: `Quién ordena la lista de trabajo:
Reunión corta de cada día:
Reunión para enseñar lo hecho a quien lo usará:
Reunión para mejorar la forma de trabajar:
Historia:
Criterio 1:
Criterio 2:
`,
    solution: `Quién ordena la lista de trabajo: Product Owner
Reunión corta de cada día: Daily Scrum
Reunión para enseñar lo hecho a quien lo usará: Sprint Review
Reunión para mejorar la forma de trabajar: Retrospectiva
Historia: Como lectora, quiero renovar un préstamo desde el móvil, para no tener que ir a la biblioteca.
Criterio 1: Dado un libro prestado que nadie ha reservado, cuando pulso Renovar, entonces la fecha de devolución se alarga 14 días y la veo en pantalla.
Criterio 2: Dado un libro reservado por otra persona, cuando pulso Renovar, entonces la fecha no cambia y veo el aviso "Reservado por otra persona".
`,
    checks: [
      [/lista de trabajo:\s*(el |la )?(product\s*owner|p\.?o\.?\b|due[ñn][oa] de(l)? producto|propietari[oa] del producto)/i, 'Quién ordena el trabajo', 'Es la persona que decide qué aporta más valor al producto.'],
      [/cada d[ií]a:\s*(la |el )?(daily|scrum diario|reuni[oó]n diaria|diaria|stand-?up)/i, 'La reunión diaria', 'Dura 15 minutos como mucho y su nombre en inglés significa "diaria".'],
      [/quien lo usar[aá]:\s*(la |el )?(sprint\s*)?(review|revisi[oó]n)/i, 'La reunión para enseñar lo hecho', 'Se hace al final del sprint para revisar el resultado con quien lo usará.'],
      [/forma de trabajar:\s*(la |el )?(sprint\s*)?(retro)/i, 'La reunión para mejorar', 'Cierra el sprint mirando hacia atrás.'],
      [/historia:\s*como\s+(?!\.)\S[^\n]{2,}?\bquiero\s+(?=[^\n]*renov)[^\n]{5,}?\bpara\s+[^\n]{8,}/i, 'Historia de usuario completa', 'Como (quién), quiero (renovar...), para (qué gana). En una sola línea.', 2],
      [/criterio 1:\s*dad[oa]s?\s+(?!\.)\S[^\n]{5,}\bcuando\s+[^\n]{4,}\bentonces\s+[^\n]{8,}/i, 'Criterio del caso bueno', 'Dado un préstamo..., cuando..., entonces... En una sola línea.', 2],
      [/criterio 2:(?=[^\n]*\bno\b)\s*dad[oa]s?\s+(?!\.)\S[^\n]{5,}\bcuando\s+[^\n]{4,}\bentonces\s+[^\n]{8,}/i, 'Criterio del caso que no se puede', 'La misma forma, con la palabra "no": qué lo impide y qué ve la persona.', 2],
    ],
    hints: [
      'En la historia, "para" es lo más importante: es lo que gana la persona. No hables de botones ni de tablas.',
      'Un criterio se puede comprobar mirando la pantalla. "Que vaya bien" no sirve. "La fecha se alarga 14 días" sí.',
      'Los nombres de Scrum: Product Owner, Daily Scrum, Sprint Review y Sprint Retrospective. Decide cuál va en cada etiqueta.',
    ],
    learn: ['Eventos y responsabilidades de Scrum', 'Historias de usuario', 'Criterios de aceptación'],
    search: ['scrumguides.org', 'cucumber.io/docs/gherkin/reference'],
    aprende: {
      idea: `**Scrum** reparte el trabajo en ciclos cortos llamados **sprints**, de un mes como máximo.

Tres responsabilidades: el **Product Owner** ordena la lista de trabajo (Product Backlog), el **Scrum Master** ayuda a que Scrum funcione y los **Developers** construyen.

Dentro del sprint: la **Sprint Planning** elige el objetivo, la **Daily Scrum** ajusta el plan cada día, la **Sprint Review** revisa el resultado con los interesados y la **Sprint Retrospective** busca una mejora para el equipo.

Una **historia de usuario** cuenta una necesidad: quién, qué y para qué. Los **criterios de aceptación** dicen cuándo está bien hecha, con hechos que se pueden comprobar.`,
      ejemplo: {
        titulo: 'Historia de una app de recetas',
        codigo: `Historia: Como cocinero, quiero guardar una receta, para encontrarla sin buscarla otra vez.
Criterio 1: Dado que he entrado en mi cuenta, cuando pulso Guardar, entonces la receta aparece en Mis recetas.
Criterio 2: Dado que no he entrado, cuando pulso Guardar, entonces veo la pantalla para entrar y la receta no se pierde.`,
        pasos: [
          'La historia dice quién, qué y para qué. No dice cómo se programa.',
          '"Dado" es la situación, "cuando" es la acción y "entonces" es lo que se ve.',
          'El segundo criterio cubre el caso incómodo. Ahí es donde suelen aparecer los errores.',
        ],
      },
    },
  },
  {
    id: 'of-11', track: 'oficio', level: 4, title: 'Un tablero Kanban con límites',
    brief: `En Kanban, cada columna puede tener un **límite WIP**: cuántas tareas caben a la vez. Escribe **mover(tablero, tarea, destino, limites)**, que lleva una tarea a otra columna y devuelve el **tablero nuevo**.
~~~
tablero = {"Por hacer": ["login", "pago"], "En curso": ["buscador"], "Hecho": []}
limites = {"En curso": 2}

mover(tablero, "login", "En curso", limites)
→ {"Por hacer": ["pago"], "En curso": ["buscador", "login"], "Hecho": []}
~~~
- La tarea se quita de su columna y se añade al **final** de la columna destino.
- Lanza **ValueError** si la columna destino no existe, si la tarea no está en el tablero o si la columna destino ya está llena.
- Una columna que no aparece en limites **no tiene límite**. Un límite de 0 significa que no cabe nada.
- Si la tarea **ya está** en la columna destino, devuelve el tablero igual, aunque esa columna esté llena.
- **No modifiques** el tablero que recibes: trabaja con una copia, también de las listas.`,
    starter: `def mover(tablero, tarea, destino, limites):
    # 1. comprueba   2. copia   3. mueve
    pass
`,
    solution: `def mover(tablero, tarea, destino, limites):
    if destino not in tablero:
        raise ValueError(f"No existe la columna {destino}")
    nuevo = {columna: list(tareas) for columna, tareas in tablero.items()}
    origen = None
    for columna, tareas in nuevo.items():
        if tarea in tareas:
            origen = columna
    if origen is None:
        raise ValueError(f"No existe la tarea {tarea}")
    if origen == destino:
        return nuevo
    limite = limites.get(destino)
    if limite is not None and len(nuevo[destino]) >= limite:
        raise ValueError(f"{destino} está llena: termina algo antes de empezar otra cosa")
    nuevo[origen].remove(tarea)
    nuevo[destino].append(tarea)
    return nuevo
`,
    checks: [
      [/raise\s+ValueError/, 'Rechazas los movimientos imposibles', 'raise ValueError("...") con un mensaje que explique el motivo.', 2],
      [/len\s*\(/, 'Cuentas las tareas de la columna', 'len(nuevo[destino]) dice cuántas hay.', 2],
      [/limites\s*(\.get\s*\(|\[)|\bin\s+limites\b/, 'Miras el límite de la columna', 'limites.get(destino) da None si no hay límite.', 2],
      [/list\s*\(|\.copy\s*\(|\[\s*:\s*\]|deepcopy|\[\s*\*|\bfor\s+\w+\s+in\b/, 'Trabajas con una copia', 'Copia también las listas: {c: list(t) for c, t in tablero.items()}.'],
      [/\.append\s*\(|\+\s*\[\s*tarea\s*\]|\+=\s*\[/, 'Añades la tarea al destino', 'nuevo[destino].append(tarea) la pone al final.'],
    ],
    hints: [
      'Busca primero en qué columna está la tarea: recorre tablero.items() y mira si la tarea está en cada lista.',
      'dict(tablero) copia el diccionario, pero las listas de dentro siguen siendo las mismas. Copia cada una con list(...).',
      'Con limites.get(destino) distingues None (sin límite) de 0 (no cabe nada). Por eso se compara con "is not None".',
    ],
    learn: ['Límite WIP', 'Copia superficial y copia profunda', 'Validar antes de cambiar'],
    search: ['docs.python.org/es/3/library/copy.html', 'kanbanguides.org'],
    aprende: {
      idea: `Un tablero **Kanban** enseña el trabajo en columnas: por hacer, en curso, hecho. El **límite WIP** (work in progress, trabajo en curso) dice cuántas tareas caben en una columna. Si está llena, no se empieza otra: se ayuda a terminar.

Para programarlo: primero **comprueba** todo y después **cambia**. Si compruebas a mitad, un error puede dejar los datos a medias.

Y no cambies lo que te prestan. Las listas y los diccionarios se pasan por referencia: si modificas el que recibes, cambia también el de quien te llamó. Devuelve uno nuevo.`,
      ejemplo: {
        titulo: 'aparcar(plantas, coche, planta, plazas)',
        codigo: `def aparcar(plantas, coche, planta, plazas):
    maximo = plazas.get(planta)
    if maximo is not None and len(plantas[planta]) >= maximo:
        raise ValueError("planta completa")
    copia = {nombre: list(coches) for nombre, coches in plantas.items()}
    copia[planta].append(coche)
    return copia

hoy = {"A": ["rojo"], "B": []}
aparcar(hoy, "azul", "B", {"A": 1})   # → {"A": ["rojo"], "B": ["azul"]}
hoy                                    # sigue igual: {"A": ["rojo"], "B": []}
aparcar(hoy, "azul", "A", {"A": 1})   # ValueError: planta completa`,
        pasos: [
          'plazas.get(planta) da None en la planta B: no tiene máximo.',
          'Se comprueba antes de copiar y añadir. Si está completa, no se cambia nada.',
          'list(coches) hace una lista nueva por planta. El original queda intacto.',
        ],
      },
    },
  },
  {
    id: 'of-12', track: 'oficio', level: 4, lang: 'yaml', title: 'CI/CD: probar siempre, desplegar solo si pasa',
    brief: `Escribe el archivo **.github/workflows/entrega.yml** de un proyecto de **Node**. Tiene dos trabajos: uno prueba el código y el otro lo despliega.

Se ejecuta en cada **push** a la rama **main** y en cada **pull_request**.

El trabajo **pruebas**, en ubuntu-latest, tiene estos pasos y en este orden:
- **actions/checkout@v7**, que descarga el código.
- **actions/setup-node@v7** con **node-version** 26.
- El comando **npm ci**, que instala las dependencias.
- El comando **npm test**.

El trabajo **desplegar**, también en ubuntu-latest:
- Espera a que pruebas termine bien, con **needs**.
- Solo corre en la rama main, con esta condición: **if: github.ref == 'refs/heads/main'**
- Descarga el código con actions/checkout@v7 y ejecuta **npm run desplegar**.`,
    starter: `name: Entrega

on:

jobs:
`,
    solution: `name: Entrega

on:
  push:
    branches: [main]
  pull_request:

jobs:
  pruebas:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 26
      - run: npm ci
      - run: npm test

  desplegar:
    needs: pruebas
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: npm run desplegar
`,
    checks: [
      [/^["']?on["']?:\s*\n(?=(?:[ \t]+[^\n]*\n|\s*\n)*?[ \t]+push:\s*\n\s+branches:\s*(\[\s*["']?main\b|\n\s*-\s*["']?main\b))(?=(?:[ \t]+[^\n]*\n|\s*\n)*?[ \t]+pull_request:)/m, 'Se dispara con push a main y con pull request', 'Dentro de on: van push: (con branches: [main]) y pull_request:, con dos espacios delante.', 2],
      [/^jobs:\s*\n(?=[\s\S]*^ +pruebas:\s*$)(?=[\s\S]*^ +desplegar:\s*$)/m, 'Dos trabajos: pruebas y desplegar', 'Dentro de jobs:, con la misma sangría, van pruebas: y desplegar:.', 2],
      [/runs-on:\s*["']?ubuntu-latest[\s\S]*runs-on:\s*["']?ubuntu-latest/, 'Cada trabajo dice en qué máquina corre', 'Los dos trabajos necesitan runs-on: ubuntu-latest.'],
      [/uses:\s*["']?actions\/checkout@v7["']?[\s\S]*uses:\s*["']?actions\/setup-node@v7["']?\s*\n\s+with:\s*\n\s+node-version:\s*["']?26/, 'Descargas el código e instalas Node', 'uses: actions/checkout@v7 y después uses: actions/setup-node@v7 con with: y node-version: 26.', 2],
      [/npm ci\b[\s\S]*npm (run )?test\b/, 'Instalas y pruebas, en ese orden', 'Un paso run: npm ci y después otro run: npm test.', 2],
      [/needs:\s*(\[\s*)?(-\s*)?["']?pruebas\b/, 'El despliegue espera a las pruebas', 'En desplegar escribe needs: pruebas.', 2],
      [/if:[^\n]*github\.ref(_name\s*==\s*["']main["']|\s*==\s*["']refs\/heads\/main["'])[\s\S]*npm run desplegar\b|npm run desplegar\b[\s\S]*if:[^\n]*github\.ref(_name\s*==\s*["']main["']|\s*==\s*["']refs\/heads\/main["'])/, 'Despliegas solo desde main', "En desplegar: if: github.ref == 'refs/heads/main', y el paso run: npm run desplegar.", 2],
    ],
    hints: [
      'En YAML, la sangría dice qué está dentro de qué. Usa dos espacios por nivel y nunca tabuladores.',
      'push: y pull_request: van dentro de on:. La lista de ramas va dentro de push: con branches: [main].',
      'needs, if, runs-on y steps van al mismo nivel, dentro de desplegar:. Cada paso empieza con un guion: - uses: ... o - run: ...',
    ],
    learn: ['CI y CD', 'GitHub Actions: on, jobs, steps', 'needs e if', 'npm ci y npm install'],
    search: ['docs.github.com/es/actions/reference/workflows-and-actions/workflow-syntax', 'github.com/actions/setup-node', 'docs.npmjs.com/cli/commands/npm-ci'],
    aprende: {
      idea: `**CI** (integración continua): cada cambio se prueba solo, en una máquina limpia. **CD** (entrega o despliegue continuo): si todo pasa, el cambio queda listo para publicar o se publica solo.

En GitHub Actions, un archivo YAML dice **cuándo** corre (on), **qué trabajos** hay (jobs) y **qué pasos** da cada uno (steps). Un paso **uses** una acción ya hecha o hace **run** de un comando.

Los trabajos corren a la vez, cada uno en su máquina. Con **needs** uno espera a otro, y si el primero falla, el segundo no arranca. Con **if** decides en qué casos corre: un pull request se prueba, pero no se despliega.`,
      ejemplo: {
        titulo: 'Revisar y publicar un paquete de Python',
        codigo: `name: Paquete

on:
  push:
    branches: [estable]

jobs:
  revisar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: "3.14"
      - run: pip install pytest
      - run: pytest

  publicar:
    needs: revisar
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: ./publicar.sh`,
        pasos: [
          'on: push con branches: solo corre cuando llega algo a la rama estable.',
          'revisar descarga el código, instala Python y ejecuta pytest. La versión va entre comillas para que YAML no la lea como número.',
          'publicar tiene needs: revisar. Si una prueba falla, no se publica nada.',
          'Cada trabajo empieza en una máquina vacía. Por eso publicar vuelve a descargar el código.',
        ],
      },
    },
  },
];

module.exports = { track, challenges };
