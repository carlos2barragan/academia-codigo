// Frameworks: qué son y cómo se trabaja con Flask, FastAPI, Django, Vue, Next.js y Angular.
// React y Express tienen su propia ruta (front) y aquí no se repiten.
// Se corrigen por rúbrica: no hace falta instalar ningún framework para practicar.

const track = {
  id: 'fw', part: 5, name: 'Frameworks de Python y JavaScript', lang: 'python', color: '#34D399',
  blurb: 'Flask, FastAPI, Django, Vue, Next.js y Angular: qué son, cómo se usan y cuándo elegir cada uno.',
  levels: { 1: 'Qué es un framework', 2: 'Flask y FastAPI', 3: 'Django', 4: 'Vue, Next.js y Angular' },
};

const challenges = [
  // ───── Qué es un framework ─────
  {
    id: 'fw-1', track: 'fw', level: 1, title: 'Tu mini framework: rutas con un decorador',
    brief: `Vas a construir en Python puro el corazón de un framework web: un **enrutador**. Es la pieza que decide qué función atiende cada dirección.

1. En **guardar**, apunta **funcion** en el diccionario **rutas** usando **camino** como clave.
2. En **atender(camino)**, si ese camino no está en rutas, devuelve el texto **"404"**.
3. Si está, **llama** a su función y devuelve lo que responda.
4. Crea la función **inicio()**, que devuelve **"Bienvenida"**, y regístrala en el camino **"/"** con el decorador **@ruta**.

Ejemplo: atender("/") → "Bienvenida" y atender("/nada") → "404"`,
    starter: `rutas = {}


def ruta(camino):
    def guardar(funcion):
        # 1. Apunta funcion en el diccionario rutas

        return funcion
    return guardar


def atender(camino):
    # 2. Si el camino no existe, devuelve el texto pedido
    # 3. Si existe, llama a su función y devuelve la respuesta
    pass


# 4. Crea la función inicio y regístrala con el decorador
`,
    solution: `rutas = {}


def ruta(camino):
    def guardar(funcion):
        rutas[camino] = funcion
        return funcion
    return guardar


def atender(camino):
    if camino not in rutas:
        return "404"
    return rutas[camino]()


@ruta("/")
def inicio():
    return "Bienvenida"
`,
    checks: [
      [/rutas\[\s*camino\s*\]\s*=\s*funcion\b(?!\s*\()|rutas\.(?:update|setdefault)\([^\n]*funcion\b(?!\s*\()/, 'Apuntas la función en rutas', 'rutas[clave] = valor. La clave es camino y el valor es funcion, sin paréntesis.', 3],
      [/camino\s+(?:not\s+)?in\s+rutas|rutas\.get\(\s*camino|except\s+KeyError/, 'Compruebas si el camino existe', 'Usa: if camino not in rutas:', 2],
      [/["']404["']/, 'Devuelves "404" si no existe', 'Dentro del if, devuelve el texto "404".'],
      [/rutas\[\s*camino\s*\]\s*\(\s*\)|rutas\.get\(\s*camino[^\n]*?\)\s*\(\s*\)|(\w+)\s*:?=\s*rutas(?:\[\s*camino\s*\]|\.get\(\s*camino)[\s\S]*?\b\1\s*\(\s*\)/, 'Llamas a la función guardada', 'Saca la función del diccionario y ponle paréntesis detrás para ejecutarla.', 3],
      [/@ruta\(\s*(?:camino\s*=\s*)?["']\/["']\s*\)\s*\n\s*def\s+inicio\s*\(\s*\)/, 'Registras inicio con el decorador', 'El decorador, con su camino, va en la línea justo encima de def inicio():', 3],
      [/["']Bienvenida["']/, 'inicio devuelve "Bienvenida"', 'La función inicio devuelve ese texto exacto.'],
    ],
    hints: [
      'Una función también es un valor: puedes guardarla en un diccionario sin ejecutarla. Para guardarla, escribe su nombre sin paréntesis.',
      'Para ejecutar una función guardada, primero la sacas con corchetes y después le pones ().',
      'En guardar: rutas[camino] = funcion. En atender: comprueba con "not in" y termina con return rutas[camino]().',
    ],
    learn: ['Inversión de control', 'Decoradores con parámetros', 'Diccionarios de funciones'],
    search: ['docs.python.org/es/3/glossary.html#term-decorator', 'flask.palletsprojects.com/en/stable/quickstart/'],
    aprende: {
      idea: `Una **librería** es código que tú llamas cuando quieres. Un **framework** es un esqueleto que llama a tu código cuando toca. A eso se le dice **inversión de control**.

¿Cómo sabe el framework qué función llamar? Porque antes la **registraste**. En Python se suele hacer con un **decorador**: una línea con @ encima de la función.

Por dentro no hay magia. El decorador guarda la función en un diccionario y, cuando llega el momento, el framework la busca y la ejecuta.`,
      ejemplo: {
        titulo: 'Un menú de teclas',
        codigo: `teclas = {}

def tecla(letra):
    def apuntar(accion):
        teclas[letra] = accion
        return accion
    return apuntar

@tecla("s")
def salir():
    return "Adiós"

accion = teclas["s"]
print(accion())   # Adiós`,
        pasos: [
          'tecla("s") devuelve apuntar, y apuntar recibe la función salir.',
          'teclas["s"] guarda la función entera. Todavía no se ejecuta.',
          'accion() la ejecuta. Los paréntesis son la diferencia entre "la función" y "su resultado".',
        ],
      },
    },
  },
  {
    id: 'fw-2', track: 'fw', level: 1, lang: 'texto', title: 'Elige el framework para cada caso',
    brief: `Un equipo te pide consejo. Escribe junto a cada número **un solo nombre** de esta lista, sin repetir:

**Flask**, **FastAPI**, **Django**, **Vue**, **Next.js**, **Angular**, **Ninguno**

1. Una API en **Python** que recibe y valida JSON según los tipos y genera sola su **documentación interactiva**.
2. Una tienda en **Python** con usuarios, base de datos y **panel de administración** incluidos desde el primer día.
3. Un servicio interno en **Python** con dos rutas. Quieren un núcleo **mínimo** y elegir ellos cada pieza.
4. Una web hecha con **React** que necesita páginas generadas en el **servidor** para aparecer bien en Google.
5. Una aplicación enorme de un banco, con **TypeScript** y todo **oficial e integrado**: rutas, formularios y peticiones HTTP.
6. Añadir interactividad **poco a poco** a una web, con componentes en archivos **.vue**.
7. Un folleto de **una página**, sin datos ni usuarios. Bastan HTML y CSS.

Formato de cada línea: **1: Nombre**`,
    starter: `1:
2:
3:
4:
5:
6:
7:
`,
    solution: `1: FastAPI
2: Django
3: Flask
4: Next.js
5: Angular
6: Vue
7: Ninguno
`,
    checks: [
      [/^[ \t]*1[ \t]*[:.)-]*[ \t]*fast[ -]?api\b/im, 'Caso 1: API con validación y documentación', 'Tipos de Python que validan y una página /docs hecha sola: es el que lleva "API" en el nombre.'],
      [/^[ \t]*2[ \t]*[:.)-]*[ \t]*django\b/im, 'Caso 2: tienda con panel de administración', 'Es el framework de Python que trae "las pilas incluidas": usuarios, base de datos y admin.'],
      [/^[ \t]*3[ \t]*[:.)-]*[ \t]*flask\b/im, 'Caso 3: servicio mínimo en Python', 'Es el microframework: rutas y poco más. El resto lo eliges tú.'],
      [/^[ \t]*4[ \t]*[:.)-]*[ \t]*next(?:[ .]?js)?\b/im, 'Caso 4: React con páginas del servidor', 'Es el framework que se construye encima de React.'],
      [/^[ \t]*5[ \t]*[:.)-]*[ \t]*angular\b/im, 'Caso 5: aplicación enorme con todo integrado', 'Usa TypeScript y trae sus piezas oficiales. Lo mantiene Google.'],
      [/^[ \t]*6[ \t]*[:.)-]*[ \t]*vue(?:[ .]?js)?\b/im, 'Caso 6: interactividad poco a poco', 'La extensión de sus archivos te da el nombre.'],
      [/^[ \t]*7[ \t]*[:.)-]*[ \t]*ning[uú]no\b/im, 'Caso 7: un folleto de una página', 'Si HTML y CSS bastan, un framework solo añade trabajo.'],
    ],
    hints: [
      'Separa primero por lenguaje: los casos 1, 2 y 3 son de Python. Los casos 4, 5 y 6 son de JavaScript o TypeScript.',
      'En Python: uno es mínimo, otro lo trae todo y otro está pensado para APIs con tipos.',
      'Sobra un caso que no necesita framework. Empieza por ese y por el que nombra la extensión .vue.',
    ],
    learn: ['Librería o framework', 'Microframework y "pilas incluidas"', 'Cuándo no usar un framework'],
    search: ['developer.mozilla.org/es/docs/Learn_web_development/Core/Frameworks_libraries', 'fastapi.tiangolo.com/alternatives/'],
    aprende: {
      idea: `No existe "el mejor framework". Existe el que encaja con el problema, con el equipo y con el tiempo que hay.

Hazte tres preguntas en este orden:

- **¿Lo necesito?** Una página fija no necesita un framework.
- **¿Qué lenguaje usa el equipo?** Eso descarta la mitad de la lista.
- **¿Quiero que venga todo decidido o elegir las piezas?** Los grandes traen base de datos, usuarios y formularios. Los pequeños traen rutas y te dejan elegir.`,
      ejemplo: {
        titulo: 'Decidir con una frase',
        codigo: `Caso: una API en JavaScript con tres rutas para una app que ya existe.

¿Lo necesito?   Sí: hay rutas, JSON y errores que manejar.
Lenguaje:       JavaScript en el servidor (Node).
¿Todo o poco?   Poco: tres rutas.

Decisión: Express`,
        pasos: [
          'Hay varias rutas y datos que cambian: un framework ahorra trabajo.',
          'El equipo ya usa JavaScript, así que Python queda descartado.',
          'Son tres rutas: basta uno pequeño, como Express, que ya conoces de la ruta Frontend y Node.',
        ],
      },
    },
  },

  // ───── Flask y FastAPI ─────
  {
    id: 'fw-3', track: 'fw', level: 2, title: 'Flask: una ruta con parámetro y 404',
    brief: `Añade a esta aplicación de **Flask** una ruta que enseñe un libro.

- Responde a **GET /libros/1**, **/libros/2**, etc. El número llega en la URL como **libro_id** y tiene que ser un entero (**int**).
- La función se llama **ver_libro** y recibe **libro_id**.
- Busca el libro en el diccionario **LIBROS**.
- Si no existe, responde el JSON {"error": "Libro no encontrado"} con el código **404**.
- Si existe, responde el libro en JSON.`,
    starter: `from flask import Flask, jsonify

app = Flask(__name__)

LIBROS = {
    1: {"titulo": "Momo", "paginas": 304},
    2: {"titulo": "Dune", "paginas": 688},
}

# Escribe aquí la ruta y su función
`,
    solution: `from flask import Flask, jsonify

app = Flask(__name__)

LIBROS = {
    1: {"titulo": "Momo", "paginas": 304},
    2: {"titulo": "Dune", "paginas": 688},
}


@app.get("/libros/<int:libro_id>")
def ver_libro(libro_id):
    libro = LIBROS.get(libro_id)
    if libro is None:
        return jsonify({"error": "Libro no encontrado"}), 404
    return jsonify(libro)
`,
    checks: [
      [/@app\.(?:get|route)\(\s*["']\/libros\/<int:libro_id>\/?["']/, 'La ruta recibe un número entero', 'El parámetro va entre < y >, con el tipo delante: <tipo:nombre>.', 3],
      [/def\s+ver_libro\s*\(\s*libro_id\b/, 'La función ver_libro recibe libro_id', 'El nombre del parámetro es el mismo que pusiste en la ruta.', 2],
      [/LIBROS\.get\(\s*libro_id|LIBROS\[\s*libro_id\s*\]/, 'Buscas el libro en LIBROS', 'LIBROS.get(clave) devuelve None si no está.', 2],
      [/["']?\berror["']?\s*[:=]\s*["']Libro no encontrado["']/, 'El error explica qué pasó', 'Responde un JSON con la clave error y el texto "Libro no encontrado".'],
      [/[,=(]\s*404\b/, 'Respondes con el código 404', 'En Flask, el código va después de la respuesta, separado por una coma.', 2],
      [/return\s*\(?\s*(?:(?:flask\.)?jsonify\(\s*)?(?!None\b|True\b|False\b|libro_id\b|jsonify\b)(?:\w+|LIBROS\[\s*libro_id\s*\]|LIBROS\.get\(\s*libro_id\s*\))\s*\)?\s*\)?\s*(?:,\s*200\s*)?$/m, 'Devuelves el libro', 'Al final, devuelve el libro encontrado con jsonify.', 2],
    ],
    hints: [
      'En la ruta, <int:nombre> hace dos cosas: solo acepta números y te los da ya convertidos en entero.',
      'Busca con LIBROS.get(libro_id) y comprueba si el resultado es None.',
      'Para responder con un código distinto de 200: return jsonify({...}), 404. Usa return para que la función termine ahí.',
    ],
    learn: ['Rutas y parámetros en Flask', 'jsonify', 'Códigos de estado'],
    search: ['flask.palletsprojects.com/en/stable/quickstart/#variable-rules'],
    aprende: {
      idea: `En **Flask**, una **ruta** une una dirección con una función. Se escribe con un decorador: **@app.get("/algo")** atiende las peticiones GET a esa dirección.

Una parte de la dirección puede cambiar. Se escribe entre < y >, y llega a la función como parámetro. Si pones **int:** delante, Flask solo acepta números enteros.

**jsonify** convierte un diccionario en una respuesta JSON. Si devuelves dos cosas separadas por coma, la segunda es el **código de estado**.`,
      ejemplo: {
        titulo: 'Enseñar una estación',
        codigo: `ESTACIONES = {"norte": {"andenes": 4}, "sur": {"andenes": 2}}

@app.get("/estaciones/<nombre>")
def ver_estacion(nombre):
    if nombre not in ESTACIONES:
        return jsonify({"aviso": "Esa estación no existe"}), 404
    return jsonify(ESTACIONES[nombre])`,
        pasos: [
          'Sin tipo delante, <nombre> llega como texto: /estaciones/sur da "sur".',
          'Si no está en el diccionario, se responde y la función termina en ese return.',
          'Si está, se devuelve con el código 200, que Flask pone solo.',
        ],
      },
    },
  },
  {
    id: 'fw-4', track: 'fw', level: 2, title: 'Flask: crear con POST y validar',
    brief: `Añade la ruta que **crea una tarea**.

- Responde a **POST /tareas** con una función llamada **crear_tarea**.
- Lee el JSON que llega en la petición. Puede venir vacío o no venir.
- Si falta **texto** o está vacío, responde {"error": "Falta el texto"} con el código **400**.
- Si está bien, crea un diccionario con **id** y **texto** y añádelo a la lista **tareas**.
- Responde la tarea creada con el código **201**.`,
    starter: `from flask import Flask, jsonify, request

app = Flask(__name__)

tareas = []

# Escribe aquí la ruta y su función
`,
    solution: `from flask import Flask, jsonify, request

app = Flask(__name__)

tareas = []


@app.post("/tareas")
def crear_tarea():
    datos = request.get_json(silent=True) or {}
    texto = datos.get("texto")
    if not texto:
        return jsonify({"error": "Falta el texto"}), 400

    tarea = {"id": len(tareas) + 1, "texto": texto}
    tareas.append(tarea)
    return jsonify(tarea), 201
`,
    checks: [
      [/@app\.post\(\s*["']\/tareas\/?["']|@app\.route\(\s*["']\/tareas\/?["']\s*,[^)]*["']POST["']/, 'La ruta atiende POST /tareas', 'Es como @app.get, pero con el nombre del otro método.', 2],
      [/def\s+crear_tarea\s*\(\s*\)/, 'La función se llama crear_tarea', 'No recibe parámetros: los datos vienen en request.'],
      [/request\.(?:get_json\s*\(|json\b)/, 'Lees el JSON de la petición', 'request.get_json(silent=True) devuelve None si no hay JSON válido.', 2],
      [/["']?\berror["']?\s*[:=]\s*["']Falta el texto["']/, 'Explicas qué falta', 'Responde un JSON con la clave error y el texto "Falta el texto".'],
      [/[,=(]\s*400\b/, 'Los datos malos reciben un 400', 'Detrás de la respuesta de error, una coma y el código 400.', 2],
      [/tareas\.(?:append|insert)\(|tareas\s*\+=|tareas\.extend\(/, 'Añades la tarea a la lista', 'Las listas tienen el método append.', 2],
      [/[,=(]\s*201\b/, 'Crear responde 201', '201 significa "creado". Va detrás de la tarea que devuelves.', 2],
    ],
    hints: [
      'Primero lee, luego comprueba y solo al final guarda. Ese orden evita guardar datos malos.',
      'request.get_json(silent=True) or {} te deja siempre con un diccionario, aunque no llegue nada.',
      'La comprobación es if not texto: y dentro va el return con el 400. Después creas la tarea, usas append y devuelves con 201.',
    ],
    learn: ['request.get_json', 'Validar la entrada', '201 y 400'],
    search: ['flask.palletsprojects.com/en/stable/api/#flask.Request.get_json'],
    aprende: {
      idea: `Con **POST**, el cliente envía datos en el **cuerpo** de la petición, casi siempre en JSON. En Flask se leen con **request.get_json()**.

Nunca te fíes de lo que llega: puede faltar un campo o venir vacío. A comprobarlo se le llama **validar**.

Con **silent=True**, get_json devuelve None cuando no hay un JSON correcto, en lugar de cortar la petición. Añadir **or {}** cambia ese None por un diccionario vacío, y así .get() siempre funciona.`,
      ejemplo: {
        titulo: 'Apuntar un correo',
        codigo: `@app.post("/boletin")
def apuntarse():
    cuerpo = request.get_json(silent=True) or {}
    correo = cuerpo.get("correo", "")
    if "@" not in correo:
        return jsonify({"aviso": "Correo no válido"}), 400
    correos.add(correo)
    return jsonify({"correo": correo}), 201`,
        pasos: [
          'cuerpo es siempre un diccionario, aunque la petición llegue vacía.',
          'La validación va antes de guardar. Si falla, se sale con 400.',
          'Al guardar algo nuevo se responde 201 y se devuelve lo creado.',
        ],
      },
    },
  },
  {
    id: 'fw-5', track: 'fw', level: 2, title: 'FastAPI: un modelo que valida solo',
    brief: `Crea con **FastAPI** la ruta que da de alta un producto.

1. Un modelo de Pydantic llamado **Producto** con dos campos:
- **nombre**, de tipo **str**.
- **precio**, de tipo **float**, que tiene que ser **mayor que 0**. Usa **Field** con **gt**.
2. Una ruta **POST /productos** que responda con el código **201**.
3. Su función se llama **crear_producto**, recibe un **Producto** y lo devuelve.

No escribas ningún if: la validación la hace el modelo.`,
    starter: `from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()

# 1. El modelo Producto

# 2 y 3. La ruta y su función
`,
    solution: `from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()


class Producto(BaseModel):
    nombre: str
    precio: float = Field(gt=0)


@app.post("/productos", status_code=201)
def crear_producto(producto: Producto):
    return producto
`,
    checks: [
      [/class\s+Producto\s*\(\s*(?:pydantic\.)?BaseModel\s*\)\s*:/, 'Producto es un modelo de Pydantic', 'Es una clase que hereda de BaseModel.', 2],
      [/^[ \t]+nombre\s*:\s*(?:Annotated\[\s*)?str\b/m, 'nombre es un texto', 'Dentro de la clase, cada campo se escribe nombre_del_campo: tipo.'],
      [/\bprecio\s*:\s*(?:PositiveFloat\b|(?:Annotated\[\s*)?float\b[^\n]{0,20}\bField\([\s\S]{0,60}?\bgt\s*=\s*0(?:\.0*)?\s*[,)])/, 'precio es mayor que 0', 'El tipo es float y se iguala a Field con gt (greater than, "mayor que").', 3],
      [/@app\.post\(\s*(?:path\s*=\s*)?["']\/productos\/?["']/, 'La ruta atiende POST /productos', 'El decorador lleva el nombre del método: @app.post(...).', 2],
      [/status_code\s*=\s*(?:201\b|(?:http\.)?(?:status\.)?(?:HTTPStatus\.CREATED|HTTP_201_CREATED))/, 'Responde 201', 'status_code va dentro del decorador, después de la ruta.', 2],
      [/def\s+crear_producto\s*\(\s*\w+\s*:\s*(?:Annotated\[\s*)?Producto\b/, 'crear_producto recibe un Producto', 'Pon el modelo como tipo del parámetro: así FastAPI sabe que debe leer el cuerpo.', 3],
      [/return\s+(?!None\b)[\w{]/, 'Devuelves el producto', 'FastAPI convierte el modelo en JSON por ti.'],
    ],
    hints: [
      'Un modelo describe la forma de los datos: una clase que hereda de BaseModel, con un campo por línea.',
      'Un límite se añade con Field: gt es "mayor que", ge es "mayor o igual", max_length limita un texto.',
      'La función recibe algo como producto: Producto. Ese tipo es lo que activa la lectura y la validación.',
    ],
    learn: ['Pydantic', 'Cuerpo de la petición en FastAPI', 'status_code'],
    search: ['fastapi.tiangolo.com/tutorial/body/', 'fastapi.tiangolo.com/tutorial/body-fields/'],
    aprende: {
      idea: `**FastAPI** lee los **tipos** que escribes en tu código y los usa para trabajar por ti.

Un **modelo** es una clase que hereda de **BaseModel** (de la librería Pydantic). Describe qué campos llegan y de qué tipo. Con **Field** añades límites.

Si una función recibe un parámetro cuyo tipo es un modelo, FastAPI lee el JSON, lo comprueba y te entrega un objeto listo. Si los datos están mal, responde **422** con la explicación, y tu función ni se ejecuta.`,
      ejemplo: {
        titulo: 'Reservar una mesa',
        codigo: `class Reserva(BaseModel):
    cliente: str
    personas: int = Field(ge=1, le=12)

@app.post("/reservas", status_code=202)
def reservar(reserva: Reserva):
    return {"mensaje": f"Mesa para {reserva.personas}"}`,
        pasos: [
          'cliente es obligatorio porque no tiene valor por defecto.',
          'personas tiene que ser un entero entre 1 y 12: ge es "mayor o igual" y le es "menor o igual".',
          'Dentro de la función, los datos ya son correctos y se leen con un punto: reserva.personas.',
        ],
      },
    },
  },
  {
    id: 'fw-6', track: 'fw', level: 2, title: 'FastAPI: dependencias y HTTPException',
    brief: `Varias rutas van a necesitar "buscar un pedido o responder 404". Escríbelo **una vez** como **dependencia**.

1. La función **buscar_pedido** recibe **pedido_id** de tipo **int**.
- Si no está en **PEDIDOS**, lanza una **HTTPException** con el código **404** y el detalle **"Pedido no encontrado"**.
- Si está, devuelve el pedido.
2. La ruta **GET /pedidos/{pedido_id}** usa una función llamada **ver_pedido**.
- Recibe el pedido ya buscado, con **Depends(buscar_pedido)**.
- Lo devuelve.`,
    starter: `from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException

app = FastAPI()

PEDIDOS = {
    1: {"id": 1, "total": 25},
    2: {"id": 2, "total": 40},
}

# 1. La dependencia buscar_pedido

# 2. La ruta y la función ver_pedido
`,
    solution: `from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException

app = FastAPI()

PEDIDOS = {
    1: {"id": 1, "total": 25},
    2: {"id": 2, "total": 40},
}


def buscar_pedido(pedido_id: int):
    if pedido_id not in PEDIDOS:
        raise HTTPException(status_code=404, detail="Pedido no encontrado")
    return PEDIDOS[pedido_id]


@app.get("/pedidos/{pedido_id}")
def ver_pedido(pedido: Annotated[dict, Depends(buscar_pedido)]):
    return pedido
`,
    checks: [
      [/def\s+buscar_pedido\s*\(\s*pedido_id\s*:\s*(?:Annotated\[\s*)?int\b/, 'buscar_pedido recibe un entero', 'El parámetro se llama igual que en la ruta y lleva su tipo.', 2],
      [/raise\s+HTTPException\s*\([^)]*404/, 'Lanzas una HTTPException 404', 'Con raise, no con return: raise HTTPException(status_code=..., detail=...).', 3],
      [/["']Pedido no encontrado["']/, 'El detalle explica el error', 'detail="Pedido no encontrado"'],
      [/@app\.get\(\s*(?:path\s*=\s*)?["']\/pedidos\/\{pedido_id\}\/?["']/, 'La ruta lleva el parámetro', 'En FastAPI el parámetro va entre llaves, sin tipo y sin letra f delante.', 2],
      [/def\s+ver_pedido\s*\(/, 'La función se llama ver_pedido', 'Va justo debajo del decorador.'],
      [/Depends\(\s*(?:dependency\s*=\s*)?buscar_pedido\s*\)/, 'ver_pedido depende de buscar_pedido', 'Pasa el nombre de la función, sin paréntesis: la llama FastAPI.', 3],
    ],
    hints: [
      'raise corta la función en el acto. Por eso no hace falta un else después.',
      'Una dependencia es una función normal. Puede recibir los parámetros de la ruta si usa los mismos nombres.',
      'El parámetro de ver_pedido tiene la forma nombre: Annotated[tipo, Depends(funcion)]. El tipo aquí es dict.',
    ],
    learn: ['Dependencias (Depends)', 'HTTPException', 'Annotated'],
    search: ['fastapi.tiangolo.com/tutorial/dependencies/', 'fastapi.tiangolo.com/tutorial/handling-errors/'],
    aprende: {
      idea: `Una **dependencia** es una función que FastAPI ejecuta **antes** que la tuya. Su resultado te llega como parámetro. Sirve para no repetir lo mismo en diez rutas: comprobar la sesión, abrir la base de datos o buscar algo.

Se pide así: **nombre: Annotated[tipo, Depends(funcion)]**. Annotated es una forma de Python de pegar información extra a un tipo.

Para responder con un error, lanzas **HTTPException** con raise. Si la lanza una dependencia, la función de la ruta ya no se ejecuta.`,
      ejemplo: {
        titulo: 'Comprobar el idioma',
        codigo: `IDIOMAS = ["es", "en"]

def idioma_valido(idioma: str = "es"):
    if idioma not in IDIOMAS:
        raise HTTPException(status_code=400, detail="Idioma desconocido")
    return idioma

@app.get("/saludo")
def saludo(idioma: Annotated[str, Depends(idioma_valido)]):
    return {"idioma": idioma}`,
        pasos: [
          'idioma no está en la ruta, así que FastAPI lo lee de la URL: /saludo?idioma=en.',
          'Si no vale, raise corta todo y el cliente recibe un 400 con el detalle.',
          'Si vale, lo que devuelve idioma_valido entra en saludo como parámetro.',
        ],
      },
    },
  },

  // ───── Django ─────
  {
    id: 'fw-7', track: 'fw', level: 3, title: 'Django: un modelo con relación',
    brief: `En **tienda/models.py** ya existe **Autor**. Escribe debajo el modelo **Libro**:

- **titulo**: un **CharField** de **200** caracteres como máximo.
- **precio**: un **DecimalField** con **6** dígitos en total y **2** decimales.
- **autor**: una **ForeignKey** a **Autor**. Si se borra el autor, se borran sus libros (**models.CASCADE**).
- El método **__str__** devuelve el título.`,
    starter: `from django.db import models


class Autor(models.Model):
    nombre = models.CharField(max_length=100)

    def __str__(self):
        return self.nombre


# Escribe aquí el modelo Libro
`,
    solution: `from django.db import models


class Autor(models.Model):
    nombre = models.CharField(max_length=100)

    def __str__(self):
        return self.nombre


class Libro(models.Model):
    titulo = models.CharField(max_length=200)
    precio = models.DecimalField(max_digits=6, decimal_places=2)
    autor = models.ForeignKey(Autor, on_delete=models.CASCADE)

    def __str__(self):
        return self.titulo
`,
    checks: [
      [/class\s+Libro\s*\(\s*models\.Model\s*\)\s*:/, 'Libro es un modelo de Django', 'Hereda de models.Model, igual que Autor.', 2],
      [/\btitulo\s*=\s*models\.CharField\([^)]*max_length\s*=\s*200\b/, 'titulo es un texto de hasta 200', 'El límite de un CharField se escribe con max_length.', 2],
      [/\bprecio\s*=\s*models\.DecimalField\((?=[^)]*max_digits\s*=\s*6\b)(?=[^)]*decimal_places\s*=\s*2\b)/, 'precio es un decimal exacto', 'DecimalField necesita dos datos: max_digits y decimal_places.', 2],
      [/\bautor\s*=\s*models\.ForeignKey\(\s*(?:to\s*=\s*)?(?:Autor\b|["'](?:\w+\.)?Autor["'])/, 'autor apunta a Autor', 'El primer dato de ForeignKey es el modelo al que apunta.', 3],
      [/on_delete\s*=\s*models\.CASCADE\b/, 'Decides qué pasa al borrar', 'ForeignKey exige on_delete.', 2],
      [/def\s+__str__\s*\(\s*self\s*\)[^\n]*:\s*return\s+[^\n]*self\.titulo\b/, '__str__ devuelve el título', 'Fíjate en el __str__ de Autor y cambia el campo.'],
    ],
    hints: [
      'Copia la forma de Autor: una clase, un campo por línea y el método __str__ al final.',
      'El dinero va en DecimalField, no en FloatField: los decimales de coma flotante no son exactos.',
      'La relación tiene la forma campo = models.ForeignKey(OtroModelo, on_delete=...).',
    ],
    learn: ['Modelos de Django', 'ForeignKey y on_delete', 'Migraciones'],
    search: ['docs.djangoproject.com/en/stable/topics/db/models/'],
    aprende: {
      idea: `En **Django**, un **modelo** es una clase que describe una tabla de la base de datos. Cada atributo es una columna y cada objeto es una fila. A traducir entre clases y tablas se le llama **ORM**.

Cada tipo de columna tiene su campo: **CharField** (texto corto), **IntegerField**, **DecimalField** (dinero), **DateField**, **BooleanField**...

Una **ForeignKey** une dos tablas: "muchos de estos pertenecen a uno de aquellos". Con **on_delete** dices qué pasa si se borra el otro lado.`,
      ejemplo: {
        titulo: 'Mascotas y sus dueños',
        codigo: `class Mascota(models.Model):
    apodo = models.CharField(max_length=50)
    peso = models.DecimalField(max_digits=4, decimal_places=1)
    dueno = models.ForeignKey("Persona", on_delete=models.PROTECT)

    def __str__(self):
        return f"{self.apodo} ({self.peso} kg)"`,
        pasos: [
          'max_digits=4 y decimal_places=1 permiten hasta 999.9.',
          'PROTECT impide borrar a una persona que todavía tiene mascotas.',
          '__str__ es el texto con que aparece cada fila en el panel de administración.',
        ],
      },
    },
  },
  {
    id: 'fw-8', track: 'fw', level: 3, title: 'Django: consulta, vista y URL',
    brief: `Crea la página de **libros baratos** de la tienda. Son dos archivos, separados por un comentario.

En **tienda/views.py**, la vista **libros_baratos(request)**:
1. Pide los **Libro** cuyo **precio** sea **menor que 20**, con **filter**.
2. Trae también el **autor** en la misma consulta, con **select_related**.
3. Ordénalos por **precio**, con **order_by**.
4. Devuelve **render** con la plantilla **"tienda/baratos.html"** y los datos en la clave **"libros"**.

En **tienda/urls.py**:
5. Une la dirección **"libros/baratos/"** con esa vista. Su nombre (**name**) es **"libros_baratos"**.`,
    starter: `# ----- tienda/views.py -----
from django.shortcuts import render

from .models import Libro

# Escribe aquí la vista


# ----- tienda/urls.py -----
from django.urls import path

from . import views

urlpatterns = [
    # Escribe aquí la dirección
]
`,
    solution: `# ----- tienda/views.py -----
from django.shortcuts import render

from .models import Libro


def libros_baratos(request):
    libros = (
        Libro.objects.filter(precio__lt=20)
        .select_related("autor")
        .order_by("precio")
    )
    return render(request, "tienda/baratos.html", {"libros": libros})


# ----- tienda/urls.py -----
from django.urls import path

from . import views

urlpatterns = [
    path("libros/baratos/", views.libros_baratos, name="libros_baratos"),
]
`,
    checks: [
      [/def\s+libros_baratos\s*\(\s*request\b/, 'La vista recibe request', 'Toda vista de Django recibe la petición como primer parámetro.'],
      [/\.filter\(\s*precio__lt\s*=\s*(?:Decimal\(\s*)?["']?20(?:\.0+)?["']?\s*\)?\s*,?\s*\)/, 'Filtras por precio menor que 20', '"Menor que" se escribe con dos guiones bajos y lt detrás del campo.', 3],
      [/\.select_related\(\s*["']autor["']/, 'Traes el autor en la misma consulta', 'select_related recibe el nombre de la relación, entre comillas.', 2],
      [/\.order_by\(\s*["']precio["']/, 'Ordenas por precio', 'order_by recibe el nombre del campo, entre comillas.'],
      [/render\(\s*request\s*,\s*(?:template_name\s*=\s*)?["']tienda\/baratos\.html["']\s*,\s*(?:context\s*=\s*)?(?:\{\s*["']libros["']\s*:|dict\(\s*libros\s*=|[a-z_]\w*)/, 'Pintas la plantilla con los datos', 'render(request, plantilla, diccionario).', 2],
      [/path\(\s*["']libros\/baratos\/["']\s*,\s*(?:view\s*=\s*)?(?:views\.)?libros_baratos\b(?!\s*\()/, 'Unes la dirección con la vista', 'Sin barra al principio, con barra al final y sin paréntesis detrás de la vista.', 3],
      [/name\s*=\s*["']libros_baratos["']/, 'La dirección tiene nombre', 'El nombre va al final de path, con name=.'],
    ],
    hints: [
      'Las comparaciones van pegadas al campo con dos guiones bajos: edad__gt=18 es "edad mayor que 18".',
      'Los métodos se encadenan con puntos: Modelo.objects.filter(...).otro(...).otro(...).',
      'En urls.py pasas la vista sin paréntesis, porque la llamará Django: path("direccion/", views.mi_vista, name="mi_vista").',
    ],
    learn: ['QuerySets', 'select_related y el problema N+1', 'Vistas, URLs y plantillas'],
    search: ['docs.djangoproject.com/en/stable/topics/db/queries/', 'docs.djangoproject.com/en/stable/topics/http/urls/'],
    aprende: {
      idea: `En Django una petición recorre tres piezas: **urls.py** decide qué vista la atiende, la **vista** busca los datos y la **plantilla** los pinta en HTML.

Los datos se piden con **Modelo.objects**. Puedes encadenar **filter** (quedarte con algunos), **exclude** (quitar) y **order_by** (ordenar). Las comparaciones se escriben con dos guiones bajos: **edad__gt=18** significa "edad mayor que 18".

**select_related** trae la fila relacionada en la misma consulta. Sin él, cada vez que la plantilla lee la relación, Django hace otra consulta más.`,
      ejemplo: {
        titulo: 'Mascotas que pesan mucho',
        codigo: `def grandes(request):
    lista = (
        Mascota.objects.filter(peso__gte=30)
        .select_related("dueno")
        .order_by("-peso")
    )
    return render(request, "clinica/grandes.html", {"mascotas": lista})

# urls.py
path("mascotas/grandes/", views.grandes, name="grandes")`,
        pasos: [
          'peso__gte=30 es "peso mayor o igual que 30".',
          'El signo menos en "-peso" ordena de mayor a menor.',
          'La plantilla recibe la lista con el nombre mascotas, que es la clave del diccionario.',
        ],
      },
    },
  },

  // ───── Vue, Next.js y Angular ─────
  {
    id: 'fw-9', track: 'fw', level: 4, lang: 'html', title: 'Vue: una lista de la compra',
    brief: `Escribe un componente de **Vue 3** que apunte lo que falta en casa.

En el **script**:
1. **nuevo**: una **ref** con un texto vacío.
2. **compras**: una **ref** con una lista vacía.
3. La función **agregar** añade a compras un objeto con **id** y **texto**, y después deja nuevo **vacío**.

En el **template**:
4. Un **input** unido a nuevo con **v-model**.
5. Un **button** que llama a **agregar** al hacer clic.
6. Un **li** por cada compra, con **v-for** y su **:key**, que enseñe el texto.`,
    starter: `<script setup>
import { ref } from 'vue'

/* 1, 2 y 3: los datos y la función */
</script>

<template>
  <!-- 4, 5 y 6: el campo, el botón y la lista -->
</template>
`,
    solution: `<script setup>
import { ref } from 'vue'

const nuevo = ref('')
const compras = ref([])

function agregar() {
  compras.value.push({ id: compras.value.length + 1, texto: nuevo.value })
  nuevo.value = ''
}
</script>

<template>
  <input v-model="nuevo" placeholder="¿Qué falta?" />
  <button @click="agregar">Agregar</button>
  <ul>
    <li v-for="compra in compras" :key="compra.id">{{ compra.texto }}</li>
  </ul>
</template>
`,
    checks: [
      [/\bnuevo\s*=\s*ref(?:<[^>(]*>)?\(\s*(["'`])\1\s*\)/, 'nuevo es una ref con texto vacío', 'ref recibe el valor inicial: aquí, dos comillas seguidas.', 2],
      [/\bcompras\s*=\s*ref(?:<[^(]*>)?\(\s*\[/, 'compras es una ref con una lista', 'El valor inicial es una lista vacía: [].'],
      [/compras\.value\.(?:push|unshift)\(|compras\.value\s*=\s*\[[^\]]*\.\.\.\s*compras\.value/, 'agregar mete la compra en la lista', 'En el script, el contenido de una ref se lee y se cambia con .value.', 5],
      [/nuevo\.value\s*=\s*(["'`])\1/, 'Vacías el campo después', 'Vuelve a dejar un texto vacío en nuevo.value.', 2],
      [/v-model(?:\.\w+)*\s*=\s*["']nuevo["']/, 'El input está unido a nuevo', 'v-model="variable", sin .value en el template.', 2],
      [/(?:@|v-on:)(?:click|submit)(?:\.\w+)*\s*=\s*["']\s*agregar\s*(?:\(\s*\))?\s*;?\s*["']/, 'El botón llama a agregar', 'Los eventos se escriben con @ delante: @evento="funcion".', 2],
      [/<[\w-]+\b(?=[^>]*\bv-for\s*=\s*["']\s*\(?\s*[\w{][^"']*?\s(?:in|of)\s+compras\s*["'])(?=[^>]*(?::|v-bind:)key\s*=)/, 'Repites un elemento por compra, con su key', 'v-for="cosa in lista" y, en la misma etiqueta, :key="cosa.id".', 3],
    ],
    hints: [
      'Una ref es una caja: en el script abres la caja con .value; en el template Vue la abre por ti.',
      'Para el id basta con compras.value.length + 1 en este ejercicio.',
      'El li lleva dos cosas: v-for="compra in compras" y :key="compra.id". Dentro, {{ compra.texto }}.',
    ],
    learn: ['ref y .value', 'v-model, v-for y @click', 'Componentes de un solo archivo'],
    search: ['vuejs.org/guide/essentials/list.html', 'vuejs.org/guide/essentials/forms.html'],
    aprende: {
      idea: `Un componente de **Vue** es un archivo **.vue** con dos partes: **<script setup>** (los datos y las funciones) y **<template>** (el HTML).

Un dato que cambia se guarda en una **ref**. Cuando cambia, Vue vuelve a pintar lo que lo usa. En el script se lee con **.value**; en el template, sin él.

El HTML lleva órdenes especiales, llamadas **directivas**: **v-model** une un campo con un dato, **v-for** repite, **v-if** enseña u oculta y **@click** responde al clic.`,
      ejemplo: {
        titulo: 'Un marcador de goles',
        codigo: `<script setup>
import { ref } from 'vue'

const equipo = ref('Azul')
const minutos = ref([12, 40])

function gol(minuto) {
  minutos.value = [...minutos.value, minuto]
}
</script>

<template>
  <h2>{{ equipo }}: {{ minutos.length }}</h2>
  <button @click="gol(90)">Gol</button>
  <p v-for="m in minutos" :key="m">Minuto {{ m }}</p>
</template>`,
        pasos: [
          'En el script se usa minutos.value. En el template basta minutos.',
          '@click="gol(90)" ejecuta la función al pulsar.',
          'Al cambiar minutos, Vue actualiza solo el número y los párrafos.',
        ],
      },
    },
  },
  {
    id: 'fw-10', track: 'fw', level: 4, lang: 'javascript', title: 'Next.js: página del servidor y ruta de API',
    brief: `Completa dos archivos de un proyecto de **Next.js** con App Router. Van separados por un comentario.

En **app/productos/[id]/page.js**, el componente **Ficha** (que ya es async):
1. Saca **id** de **params**. Ojo: params es una **promesa**, así que necesita **await**.
2. Pide con **fetch** la dirección **https://api.ejemplo.com/productos/** seguida del id, y espera la respuesta.
3. Convierte la respuesta con **.json()**.
4. Devuelve un **h1** con el **nombre** del producto.

En **app/api/salud/route.js**:
5. Exporta una función **GET** que responda el JSON **{ estado: "ok" }** con **Response.json**.

La función Pagina ya está hecha: enseña "Cargando..." mientras Ficha espera.`,
    starter: `// ----- app/productos/[id]/page.js -----
import { Suspense } from 'react';

async function Ficha({ params }) {
  // 1 a 4: saca el id, pide el producto y devuelve el h1
}

export default function Pagina({ params }) {
  return (
    <Suspense fallback={<p>Cargando...</p>}>
      <Ficha params={params} />
    </Suspense>
  );
}

// ----- app/api/salud/route.js -----
// 5: exporta la función
`,
    solution: `// ----- app/productos/[id]/page.js -----
import { Suspense } from 'react';

async function Ficha({ params }) {
  const { id } = await params;
  const respuesta = await fetch(\`https://api.ejemplo.com/productos/\${id}\`);
  const producto = await respuesta.json();
  return <h1>{producto.nombre}</h1>;
}

export default function Pagina({ params }) {
  return (
    <Suspense fallback={<p>Cargando...</p>}>
      <Ficha params={params} />
    </Suspense>
  );
}

// ----- app/api/salud/route.js -----
export async function GET() {
  return Response.json({ estado: 'ok' });
}
`,
    checks: [
      [/await\s+(?:props\.)?params\b/, 'Esperas a params', 'params es una promesa: pon await delante antes de sacar el id.', 3],
      [/https:\/\/api\.ejemplo\.com\/productos\/(?:\$\{[^}]*\w\s*\}`|["'`]\s*\+\s*\w)/, 'La dirección lleva el id', 'Usa una plantilla con comillas invertidas y mete el id al final de la dirección.', 2],
      [/await\s+fetch\s*\(/, 'Esperas la respuesta de fetch', 'fetch también devuelve una promesa.', 2],
      [/await[^;\n]*\.json\(\s*\)|\.then\([^\n]*\.json\(\s*\)/, 'Conviertes la respuesta a datos', 'respuesta.json() también se espera con await.', 2],
      [/<h1[^>]*>\s*\{\s*(?:\w+\??\.)?nombre\s*\}\s*<\/h1>/, 'Enseñas el nombre en un h1', 'En JSX, los valores van entre llaves.'],
      [/export\s+(?:async\s+)?function\s+GET\s*\(|export\s+const\s+GET\s*=/, 'route.js exporta GET', 'La función se llama como el método HTTP, en mayúsculas, y lleva export.', 2],
      [/Response\.json\(\s*\{\s*["']?estado["']?\s*:\s*["'`]ok["'`]/, 'Respondes el estado en JSON', 'Response.json(objeto) crea la respuesta.', 2],
    ],
    hints: [
      'Hay tres esperas seguidas: params, fetch y .json(). Cada una lleva su await.',
      'Al sacar el id, el await va a la derecha del igual: const { ... } = await ...',
      'La función de route.js no lleva default: se exporta con su nombre, export async function GET() { ... }.',
    ],
    learn: ['Componentes de servidor', 'Carpetas con [corchetes]', 'route.js'],
    search: ['nextjs.org/docs/app/api-reference/file-conventions/page', 'nextjs.org/docs/app/api-reference/file-conventions/route'],
    aprende: {
      idea: `**Next.js** es un framework construido sobre React. Las **carpetas son las direcciones**: app/tienda/page.js se ve en /tienda. Una carpeta entre corchetes, como **[id]**, es la parte que cambia.

Los componentes se ejecutan **en el servidor** si no dices otra cosa. Por eso pueden ser **async** y pedir datos directamente, sin useEffect.

La parte que cambia llega en **params**, que es una **promesa**: hay que esperarla con await. Y un archivo **route.js** no pinta nada: responde datos, como una API.`,
      ejemplo: {
        titulo: 'El tiempo en una ciudad',
        codigo: `// app/tiempo/[ciudad]/page.js
async function Tiempo({ params }) {
  const ciudad = (await params).ciudad;
  const grados = await leerGrados(ciudad);
  return <p>En {ciudad} hay {grados} grados</p>;
}

// app/api/hora/route.js
export async function POST(peticion) {
  const cuerpo = await peticion.json();
  return Response.json({ recibido: cuerpo }, { status: 201 });
}`,
        pasos: [
          'La carpeta se llama [ciudad], así que el dato se llama ciudad.',
          'El componente espera los datos y luego devuelve el HTML ya relleno.',
          'En route.js, el nombre de la función es el método HTTP que atiende.',
        ],
      },
    },
  },
  {
    id: 'fw-11', track: 'fw', level: 4, lang: 'typescript', title: 'Angular: signals y @for',
    brief: `Completa el componente **Invitados** de **Angular**.

En la **clase**:
1. **invitados**: una **signal** con una lista que empieza con { id: 1, nombre: 'Ana' }.
2. **total**: un **computed** que devuelve cuántos invitados hay.
3. El método **agregar(nombre: string)** añade un invitado con **id** y **nombre**. Crea una lista nueva con **update**.

En el **template**:
4. Un **h2** que enseñe **total**.
5. Un botón que, al hacer clic, llame a **agregar(campo.value)**. **campo** es el input que ya está escrito: #campo le pone ese nombre.
6. Un **li** por invitado, con **@for** y **track**.
7. Con **@empty**, el texto **Nadie todavía** si la lista está vacía.`,
    starter: `import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-invitados',
  template: \`
    <input #campo placeholder="Nombre" />
  \`,
})
export class Invitados {
  // 1, 2 y 3: la signal, el computed y el método
}
`,
    solution: `import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-invitados',
  template: \`
    <h2>Invitados: {{ total() }}</h2>
    <input #campo placeholder="Nombre" />
    <button (click)="agregar(campo.value)">Agregar</button>
    <ul>
      @for (invitado of invitados(); track invitado.id) {
        <li>{{ invitado.nombre }}</li>
      } @empty {
        <li>Nadie todavía</li>
      }
    </ul>
  \`,
})
export class Invitados {
  invitados = signal([{ id: 1, nombre: 'Ana' }]);
  total = computed(() => this.invitados().length);

  agregar(nombre: string) {
    this.invitados.update((lista) => [...lista, { id: lista.length + 1, nombre }]);
  }
}
`,
    checks: [
      [/\binvitados\s*(?::[^=\n]*)?=\s*signal(?:<[^(]*>)?\(\s*\[/, 'invitados es una signal con una lista', 'signal(valorInicial): aquí el valor es una lista con un objeto.', 2],
      [/\btotal\s*(?::[^=\n]*)?=\s*computed(?:<[^(]*>)?\(\s*\(\s*\)\s*=>[\s\S]{0,40}?this\.invitados\(\)\.length/, 'total se calcula solo', 'computed recibe una flecha. Para leer la signal, ponle paréntesis: this.invitados().', 2],
      [/this\.invitados\.update\(|this\.invitados\.set\(\s*\[[\s\S]{0,80}?\.\.\.\s*this\.invitados\(\)/, 'agregar cambia la signal', 'update recibe la lista actual y devuelve una nueva: [...lista, elemento].', 3],
      [/\{\{\s*total\(\)\s*\}\}/, 'Enseñas el total', 'En el template, una signal se lee con paréntesis dentro de {{ }}.'],
      [/\(click\)\s*=\s*["']\s*agregar\(\s*campo\.value\s*\)/, 'El botón llama a agregar', 'En Angular el evento va entre paréntesis: (evento)="metodo(...)".', 2],
      [/@for\s*\(\s*\w+\s+of\s+invitados\(\)\s*;\s*track\s+[$\w]/, 'Recorres la lista con @for y track', '@for (cosa of lista(); track cosa.id) { ... }. Sin track no compila.', 3],
      [/@empty\s*\{\s*(?:<[^>]+>\s*)*Nadie todavía/, 'Avisas cuando no hay nadie', '@empty { ... } va justo detrás de la llave que cierra @for.'],
    ],
    hints: [
      'Una signal se lee llamándola: invitados(). Se cambia con set (valor nuevo) o update (a partir del actual).',
      'En la clase necesitas this. delante. En el template, no.',
      'El bloque del template tiene esta forma: @for (x of lista(); track x.id) { ... } @empty { ... }',
    ],
    learn: ['Signals y computed', '@for, track y @empty', 'Componentes standalone'],
    search: ['angular.dev/guide/signals', 'angular.dev/guide/templates/control-flow'],
    aprende: {
      idea: `Un componente de **Angular** es una clase de TypeScript con el decorador **@Component**: el **selector** es el nombre de su etiqueta y el **template** es su HTML.

Un dato que cambia se guarda en una **signal**. Se lee llamándola, **precio()**, y se cambia con **set** o **update**. Un **computed** es un valor que se calcula a partir de otras signals y se actualiza solo.

El template usa bloques con @: **@if**, **@for** y **@empty**. En @for, **track** es obligatorio: dice qué identifica a cada elemento.`,
      ejemplo: {
        titulo: 'Un carrito pequeño',
        codigo: `@Component({
  selector: 'app-carrito',
  template: \`
    <p>Suma: {{ suma() }}</p>
    <button (click)="vaciar()">Vaciar</button>
    @for (p of precios(); track $index) {
      <span>{{ p }}</span>
    } @empty {
      <span>Carrito vacío</span>
    }
  \`,
})
export class Carrito {
  precios = signal([5, 8]);
  suma = computed(() => this.precios().reduce((a, b) => a + b, 0));

  vaciar() {
    this.precios.set([]);
  }
}`,
        pasos: [
          'precios() y suma() llevan paréntesis porque así se lee una signal.',
          '$index es la posición. Sirve cuando los elementos no tienen un id.',
          'Al vaciar, suma pasa a 0 y aparece el bloque @empty, sin que escribas nada más.',
        ],
      },
    },
  },
];

module.exports = { track, challenges };
