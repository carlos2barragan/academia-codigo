// El recorrido "Mira → Entiende → Practica guiado" de Frameworks (fw-1 a fw-11).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.
// Solo fw-1 es Python puro y se ejecuta. El resto lleva los pasos a mano: esos frameworks no están instalados.

module.exports = {
  'fw-1': {
    corto: 'Un mini framework',
    min: 8,
    ejemplos: ['atender("/")', 'atender("/nada")'],
    video: [
      {
        titulo: 'La idea: quién llama a quién',
        codigo: `# Librería: tú la llamas
import math
print(math.sqrt(25))

# Framework: él te llama a ti
@app.get("/hola")
def hola():
    return "Hola"
# Nadie escribe hola(). Lo hace el framework.`,
        subtitulos: [
          'Una librería es una caja de herramientas: la coges cuando la necesitas.',
          'Un framework es un restaurante en marcha: tú solo traes la receta.',
          'Él decide cuándo se cocina. A eso se le llama inversión de control.',
        ],
      },
      {
        titulo: 'Guardar una función sin ejecutarla',
        codigo: `def ladrar():
    return "Guau"

sonidos = {}
sonidos["perro"] = ladrar     # guarda la función
texto = sonidos["perro"]()    # la ejecuta

print(texto)                  # Guau`,
        subtitulos: [
          'Una función también es un valor. Se puede guardar en un diccionario.',
          'Sin paréntesis, hablas de la función. Es como guardar la receta.',
          'Con paréntesis, la ejecutas. Es como cocinarla.',
          'Primero la sacas con los corchetes y luego le pones los paréntesis.',
        ],
      },
      {
        titulo: 'El decorador hace el registro',
        codigo: `def sonido(animal):
    def apuntar(accion):
        sonidos[animal] = accion
        return accion
    return apuntar

@sonido("gato")
def maullar():
    return "Miau"

print("gato" in sonidos)     # True
print("vaca" not in sonidos) # True`,
        subtitulos: [
          'La línea con @ pasa la función de debajo por el decorador.',
          'sonido recibe el nombre. apuntar recibe la función y la guarda.',
          'Al final devuelve la misma función, para que se pueda seguir usando.',
          'Con in y not in preguntas si una clave está en el diccionario.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: guarda el resultado, no la función
sonidos["perro"] = ladrar()
sonidos["perro"]()
# TypeError: 'str' object is not callable

# Mal: devuelve la función sin ejecutarla
print(sonidos["gato"])
# <function maullar at 0x...>

# Bien
print(sonidos["gato"]())   # Miau`,
        subtitulos: [
          'El error más común: poner paréntesis al guardar. Entonces guardas el texto.',
          'El contrario también pasa: olvidar los paréntesis al usarla.',
          'Regla fácil: al guardar, sin paréntesis. Al usar, con paréntesis.',
        ],
      },
    ],
    traza: {
      codigo: `ordenes = {}
def orden(palabra):
    def apuntar(accion):
        ordenes[palabra] = accion
        return accion
    return apuntar
@orden("gira")
def girar():
    return "Girando"
print("salta" in ordenes)
print(ordenes["gira"]())`,
      notas: {
        1: 'Crea el diccionario vacío. Aquí se apuntarán las órdenes del robot.',
        4: 'Apunta la función girar con la clave "gira". No la ejecuta.',
        5: 'Devuelve la misma función, sin cambios.',
        6: 'orden("gira") devuelve apuntar, que está esperando una función.',
        7: 'La línea con @ llama a orden("gira") y prepara el registro de la función de abajo.',
        9: 'Ahora sí se ejecuta girar y devuelve su texto.',
        10: 'Pregunta si existe la orden "salta". Nadie la registró: False.',
        11: 'Saca la función del diccionario y los paréntesis la ejecutan.',
        fin: 'En ningún sitio pone girar(). La función se encontró por su nombre en el diccionario: así trabaja un framework.',
      },
    },
    quiz: {
      pregunta: 'Después de este código, ¿cuántas órdenes hay apuntadas en el diccionario?',
      expr: 'len(ordenes)',
      opciones: ['0', '1', '2'],
      correcta: 1,
      porque: [
        'El decorador sí apuntó una: lo hace al definir la función, sin esperar a que la llames.',
        'Eso es. Solo se registró girar, con la clave "gira".',
        'Preguntar por "salta" con in no la crea. Solo mira si está.',
      ],
    },
    guiado: {
      enunciado: 'Completa este registro de **postres**. **servir** ejecuta la función apuntada o avisa si no hay.',
      codigo: `postres = {}

def postre(nombre):
    def anotar(receta):
        postres[nombre] = ___
        return receta
    return anotar

def servir(nombre):
    if nombre ___ postres:
        return "No queda"
    return postres[nombre]___

___postre("flan")
def hacer_flan():
    return "Flan listo"`,
      huecos: [
        { ok: ['receta'], pista: 'El valor es la función que recibe anotar, sin paréntesis.' },
        { ok: ['not in'], pista: 'Dos palabras en inglés: "no está en".' },
        { ok: ['()'], pista: 'Lo que convierte "la función" en "su resultado".' },
        { ok: ['@'], pista: 'El símbolo con el que empieza un decorador.' },
      ],
      comprueba: 'servir("flan") == "Flan listo" and servir("tarta") == "No queda"',
    },
  },

  'fw-2': {
    corto: 'Elegir framework',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la herramienta según el trabajo',
        codigo: `¿Colgar un cuadro?     un martillo
¿Montar un armario?    un taladro
¿Construir una casa?   una empresa entera

¿Página fija?          HTML y CSS
¿Tres rutas?           un framework pequeño
¿Tienda con usuarios?  un framework completo`,
        subtitulos: [
          'Un framework te da un esqueleto y unas reglas. A cambio, hay que aprenderlo y mantenerlo.',
          'Si el trabajo es pequeño, una herramienta enorme estorba.',
          'La primera pregunta siempre es: ¿de verdad lo necesito?',
        ],
      },
      {
        titulo: 'Los tres de Python',
        codigo: `Flask     mínimo: rutas y plantillas
          el resto lo eliges tú

FastAPI   APIs con tipos de Python
          valida y documenta sola en /docs

Django    "con las pilas incluidas"
          usuarios, ORM, formularios y /admin`,
        subtitulos: [
          'Flask es un piso vacío: rápido de abrir, y pones los muebles que quieras.',
          'FastAPI se especializa en APIs. Tus tipos se convierten en validación y documentación.',
          'Django es un piso amueblado: mucho viene hecho, con su forma de hacer las cosas.',
          'ORM significa usar la base de datos con clases, sin escribir el SQL a mano.',
        ],
      },
      {
        titulo: 'Los de JavaScript',
        codigo: `React     librería para pintar interfaces
Next.js   framework encima de React:
          rutas por carpetas y páginas del servidor
Vue       progresivo: de un trocito a la web entera
          componentes en archivos .vue
Angular   plataforma completa con TypeScript
          rutas, formularios y HTTP oficiales`,
        subtitulos: [
          'React solo pinta. Next.js le añade lo que necesita una web real.',
          'Vue se puede meter poco a poco en una página que ya existe.',
          'Angular trae todo decidido. Gusta en empresas grandes con muchos equipos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `"Usamos X porque está de moda"

Página de un restaurante: menú y teléfono
  Con framework:  instalar, compilar, actualizar
  Sin framework:  un archivo HTML

Las dos se ven igual.`,
        subtitulos: [
          'El error más común: elegir por moda y no por el problema.',
          'Cada framework trae actualizaciones, dependencias y cosas que aprender.',
          'En una entrevista, "aquí no hace falta" puede ser la mejor respuesta.',
        ],
      },
    ],
    traza: {
      codigo: `Caso: una clínica quiere una web interna.
Hay médicos, citas y permisos.
El equipo trabaja con Python.
La necesitan en un mes.
Quieren corregir datos a mano desde el navegador.`,
      titulo: 'Lee el caso buscando pistas',
      ayuda: 'Cada frase descarta opciones o señala una.',
      rotulo: 'Lo que vas sabiendo',
      pasos: [
        { l: 1, m: [['¿hace falta?', 'sí, hay datos']], nota: 'Una web interna con datos que cambian: un HTML fijo no basta.' },
        { l: 2, m: [['¿hace falta?', 'sí'], ['necesita', 'usuarios y base de datos']], nota: 'Permisos significa usuarios con sesión. Citas significa base de datos.' },
        { l: 3, m: [['necesita', 'usuarios y base de datos'], ['quedan', 'los tres de Python']], nota: 'El lenguaje del equipo descarta Vue, Next.js y Angular para el servidor.' },
        { l: 4, m: [['quedan', 'los tres de Python'], ['plazo', 'corto']], nota: 'Con poco tiempo, conviene que ya venga mucho hecho.' },
        { l: 5, m: [['pista final', 'panel de administración']], nota: 'Corregir datos desde el navegador es justo lo que da un panel de administración.' },
        { l: null, m: [['decisión', 'Django']], s: 'Django', nota: 'Usuarios, base de datos y panel incluidos. Se elige por las pistas, no por gusto.' },
      ],
    },
    quiz: {
      pregunta: 'Una empresa ya tiene una API en Python que funciona. Solo quiere una interfaz nueva, muy grande, con TypeScript y todo oficial. ¿Qué encaja mejor?',
      opciones: ['Django', 'Angular', 'Flask'],
      correcta: 1,
      porque: [
        'Django es para el servidor en Python, y esa parte ya la tienen.',
        'Eso es. TypeScript, grande y con piezas oficiales: son sus tres señas.',
        'Flask también es de servidor. Aquí piden la interfaz.',
      ],
    },
    guiado: {
      enunciado: 'Completa las notas de un compañero con el nombre que falta en cada línea.',
      codigo: `Para pintar interfaces: React. Con rutas y servidor encima: ___
Mínimo en Python, tú eliges las piezas: ___
Sus componentes son archivos .vue: ___
API en Python con /docs automático: ___`,
      huecos: [
        { ok: ['Next.js', 'Next', 'NextJS', 'next.js', 'nextjs'], pista: 'Su nombre significa "siguiente" en inglés y acaba en .js.' },
        { ok: ['Flask', 'flask'], pista: 'El microframework. Su nombre es "frasco" en inglés.' },
        { ok: ['Vue', 'vue', 'Vue.js', 'Vue.js 3'], pista: 'Mira la extensión de los archivos.' },
        { ok: ['FastAPI', 'fastapi', 'FastApi', 'Fastapi'], pista: 'Junta "rápido" en inglés con API.' },
      ],
    },
  },

  'fw-3': {
    corto: 'Flask: ruta y 404',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una dirección, una función',
        codigo: `from flask import Flask, jsonify

app = Flask(__name__)

@app.get("/salud")
def salud():
    return jsonify({"estado": "bien"})`,
        subtitulos: [
          'app es tu aplicación. Flask(__name__) le dice en qué archivo vive.',
          '@app.get une una dirección con la función de debajo.',
          'jsonify convierte el diccionario en JSON, el formato que entienden todos los programas.',
        ],
      },
      {
        titulo: 'Una parte que cambia',
        codigo: `@app.get("/salas/<int:numero>")
def ver_sala(numero):
    return jsonify({"sala": numero})

# GET /salas/12    → {"sala": 12}
# GET /salas/hola  → 404: no es un número`,
        subtitulos: [
          'Entre < y > va la parte de la dirección que cambia.',
          'int: exige un número entero y te lo da ya convertido.',
          'El nombre de la ruta y el del parámetro tienen que ser iguales.',
          'Si no es un número, Flask ni siquiera llama a tu función.',
        ],
      },
      {
        titulo: 'Cuando no existe: 404',
        codigo: `SALAS = {12: {"piso": 1}, 20: {"piso": 2}}

SALAS.get(12)    # {"piso": 1}
SALAS.get(99)    # None

# Respuesta con código:
return jsonify({"aviso": "Esa sala no existe"}), 404`,
        subtitulos: [
          'get busca en un diccionario. Si no está, da None en vez de un error.',
          'Con is None sabes que no lo encontró.',
          'La coma y el 404 le dicen al cliente "no existe".',
          'En el trabajo, un código correcto ahorra horas a quien usa tu API.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `@app.get("/salas/<int:numero>")
def ver_sala(id):              # otro nombre
    ...
# TypeError: ver_sala() got an unexpected
# keyword argument 'numero'

def ver_sala(numero):
    jsonify(SALAS[numero])     # falta return
# TypeError: ... did not return a valid response`,
        subtitulos: [
          'El error más común: el nombre de la ruta y el del parámetro no coinciden.',
          'Otro: olvidar return. La vista tiene que devolver algo.',
          'Y otro: decir "no existe" sin el 404. El cliente creería que todo fue bien.',
        ],
      },
    ],
    traza: {
      codigo: `ANDENES = {3: {"destino": "Sevilla"}}

@app.get("/andenes/<int:numero>")
def ver_anden(numero):
    if numero not in ANDENES:
        return jsonify({"aviso": "Sin andén"}), 404
    return jsonify(ANDENES[numero])`,
      titulo: 'Dos peticiones: /andenes/3 y /andenes/8',
      ayuda: 'Sigue primero la que existe y luego la que no.',
      rotulo: 'Dentro del servidor',
      pasos: [
        { l: 3, m: [['petición', 'GET /andenes/3'], ['numero', '3']], nota: 'La dirección encaja con la ruta. int convierte el texto "3" en el número 3.' },
        { l: 5, m: [['numero', '3'], ['¿falta?', 'no']], nota: 'El 3 sí está en el diccionario, así que no entra en el if.' },
        { l: 7, m: [['código', '200']], s: '{"destino": "Sevilla"}', nota: 'Devuelve el andén. El 200 lo pone Flask.' },
        { l: 3, m: [['petición', 'GET /andenes/8'], ['numero', '8']], nota: 'Llega otra petición, ahora con el 8.' },
        { l: 5, m: [['numero', '8'], ['¿falta?', 'sí']], nota: 'El 8 no está: entra en el if.' },
        { l: 6, m: [['código', '404']], s: '{"aviso": "Sin andén"}', nota: 'Este return termina la función. La última línea ya no se ejecuta.' },
      ],
    },
    quiz: {
      pregunta: 'La ruta es "/salas/<int:numero>". ¿Qué pasa si alguien pide /salas/azul?',
      opciones: ['La función recibe numero = "azul"', 'La función recibe numero = 0', 'Flask responde 404 sin llamar a la función'],
      correcta: 2,
      porque: [
        'Eso pasaría sin int:. Con int: solo entran números.',
        'Flask no inventa un valor. Si no encaja, no hay ruta.',
        'Eso es. "azul" no es un entero, así que esa dirección no existe para Flask.',
      ],
    },
    guiado: {
      enunciado: 'Completa una ruta que enseña un **vuelo** por su número entero.',
      codigo: `@app.___("/vuelos/<___:codigo>")
def ver_vuelo(___):
    if codigo not in VUELOS:
        return jsonify({"aviso": "Vuelo desconocido"}), ___
    return jsonify(VUELOS[codigo])`,
      huecos: [
        { ok: ['get'], pista: 'El método HTTP para leer datos.' },
        { ok: ['int'], pista: 'El tipo de Python para números enteros.' },
        { ok: ['codigo', 'codigo: int'], pista: 'El mismo nombre que está en la ruta.' },
        { ok: ['404'], pista: 'El código de "no existe".' },
      ],
    },
  },

  'fw-4': {
    corto: 'Flask: POST y validar',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una ventanilla con formulario',
        codigo: `GET   /mensajes    "enséñame los mensajes"
POST  /mensajes    "toma, guarda este"

POST /mensajes
Content-Type: application/json

{"autor": "Eva", "cuerpo": "Hola"}`,
        subtitulos: [
          'GET pide. POST entrega algo para que el servidor lo guarde.',
          'Lo que entregas viaja en el cuerpo de la petición, en JSON.',
          'Como en una ventanilla: primero revisan el formulario y luego lo archivan.',
        ],
      },
      {
        titulo: 'Leer lo que llega',
        codigo: `from flask import request

@app.post("/mensajes")
def enviar():
    cuerpo = request.get_json(silent=True) or {}
    autor = cuerpo.get("autor")
    ...`,
        subtitulos: [
          'request es la petición que acaba de llegar.',
          'get_json lee el cuerpo. Con silent=True da None si no hay JSON correcto.',
          'or {} cambia ese None por un diccionario vacío.',
          'Así .get("autor") nunca falla: si no está, da None.',
        ],
      },
      {
        titulo: 'Validar, guardar y responder',
        codigo: `    if not autor:
        return jsonify({"aviso": "¿Quién escribe?"}), 400

    mensajes.append(cuerpo)
    return jsonify(cuerpo), 201

# 400: los datos están mal
# 201: creado`,
        subtitulos: [
          'not autor es verdad si falta o si es un texto vacío.',
          '400 le dice al cliente: "el fallo está en lo que me mandaste".',
          'Solo si todo está bien se guarda.',
          '201 significa "creado". Es más preciso que un 200.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: guarda antes de mirar
mensajes.append(cuerpo)
if not autor:
    return jsonify({"aviso": "..."}), 400

# Mal: se rompe si falta la clave
autor = cuerpo["autor"]
# KeyError → el cliente recibe un 500`,
        subtitulos: [
          'El error más común: guardar primero y validar después. El dato malo ya está dentro.',
          'Con corchetes, una clave que falta rompe la función y sale un 500.',
          'Un 500 dice "el servidor falló". Lo correcto es un 400: "tus datos están mal".',
        ],
      },
    ],
    traza: {
      codigo: `@app.post("/notas")
def poner_nota():
    cuerpo = request.get_json(silent=True) or {}
    puntos = cuerpo.get("puntos")
    if puntos is None:
        return jsonify({"aviso": "Sin puntos"}), 400
    notas.append(puntos)
    return jsonify({"total": len(notas)}), 201`,
      titulo: 'Llegan dos envíos: uno vacío y uno bueno',
      rotulo: 'Dentro del servidor',
      pasos: [
        { l: 3, m: [['envío', '{}'], ['cuerpo', '{}'], ['notas', '[]']], nota: 'El primer envío llega sin datos. cuerpo es un diccionario vacío.' },
        { l: 4, m: [['puntos', 'None'], ['notas', '[]']], nota: 'La clave no está, así que get devuelve None.' },
        { l: 6, m: [['código', '400'], ['notas', '[]']], s: '{"aviso": "Sin puntos"}', nota: 'Se responde y se termina. La lista sigue vacía.' },
        { l: 3, m: [['envío', '{"puntos": 9}'], ['cuerpo', '{"puntos": 9}']], nota: 'El segundo envío trae su dato.' },
        { l: 5, m: [['puntos', '9'], ['¿falta?', 'no']], nota: 'Pasa la validación.' },
        { l: 7, m: [['notas', '[9]']], nota: 'Ahora sí se guarda.' },
        { l: 8, m: [['código', '201'], ['notas', '[9]']], s: '{"total": 1}', nota: 'Creado. Se responde con 201.' },
      ],
    },
    quiz: {
      pregunta: 'Un cliente envía un formulario sin un campo obligatorio. ¿Qué código es el correcto?',
      opciones: ['200', '400', '500'],
      correcta: 1,
      porque: [
        '200 significa "todo bien". El cliente creería que se guardó.',
        'Eso es. 400: la petición está mal hecha y el cliente puede corregirla.',
        '500 es un fallo del servidor. Aquí el servidor funciona: fallan los datos.',
      ],
    },
    guiado: {
      enunciado: 'Completa la ruta que registra una **mascota** en una clínica.',
      codigo: `@app.___("/mascotas")
def registrar():
    ficha = request.___(silent=True) or {}
    if ___ ficha.get("apodo"):
        return jsonify({"aviso": "Pon el apodo"}), 400
    mascotas.___(ficha)
    return jsonify(ficha), ___`,
      huecos: [
        { ok: ['post'], pista: 'El método HTTP para crear, en minúsculas.' },
        { ok: ['get_json'], pista: 'Coger + JSON, unidos por un guion bajo.' },
        { ok: ['not'], pista: 'La palabra que da la vuelta a una condición.' },
        { ok: ['append'], pista: 'El método que añade al final de una lista.' },
        { ok: ['201'], pista: 'El código de "creado".' },
      ],
    },
  },

  'fw-5': {
    corto: 'FastAPI: modelos',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un portero con lista',
        codigo: `from pydantic import BaseModel

class Entrada(BaseModel):
    asistente: str
    edad: int

# {"asistente": "Leo", "edad": 30}    pasa
# {"asistente": "Leo"}                no pasa: falta edad
# {"asistente": "Leo", "edad": "x"}   no pasa: no es un número`,
        subtitulos: [
          'Un modelo describe cómo tienen que ser los datos.',
          'Es como un portero con una lista: si algo no cuadra, no entra.',
          'Heredar de BaseModel es lo que convierte la clase en portero.',
          'Cada campo es un nombre, dos puntos y su tipo.',
        ],
      },
      {
        titulo: 'Límites con Field',
        codigo: `from pydantic import BaseModel, Field

class Entrada(BaseModel):
    asistente: str = Field(min_length=2)
    edad: int = Field(ge=18, lt=120)

# gt  mayor que          ge  mayor o igual que
# lt  menor que          le  menor o igual que`,
        subtitulos: [
          'Field añade reglas a un campo.',
          'gt viene de greater than, "mayor que". lt, de less than, "menor que".',
          'Con una e al final, el límite también vale: ge=18 acepta el 18.',
          'En el trabajo esto evita cantidades en cero o precios negativos.',
        ],
      },
      {
        titulo: 'El modelo en la ruta',
        codigo: `@app.post("/entradas", status_code=202)
def comprar(entrada: Entrada):
    return {"para": entrada.asistente}

# Datos malos → 422 y la explicación
# {"detail": [{"loc": ["body", "edad"], ...}]}`,
        subtitulos: [
          'El tipo del parámetro es el modelo. Con eso, FastAPI lee el cuerpo y lo revisa.',
          'Si algo está mal, responde 422 y dice qué campo falla. No escribes ningún if.',
          'status_code va en el decorador y cambia el código de éxito.',
          'Además, en /docs aparece un formulario para probarlo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: con igual, "str" es un valor, no un tipo
class Entrada(BaseModel):
    asistente = str

# Mal: sin tipo, FastAPI no sabe leer el cuerpo
def comprar(entrada):
    ...

# Bien
def comprar(entrada: Entrada):
    ...`,
        subtitulos: [
          'El error más común: olvidar el tipo del parámetro. FastAPI lo busca entonces en la URL.',
          'Otro: escribir = en vez de : en un campo. Los dos puntos son para el tipo.',
          'En FastAPI los tipos no son decoración: son instrucciones.',
        ],
      },
    ],
    traza: {
      codigo: `class Envio(BaseModel):
    ciudad: str
    kilos: float = Field(le=30)

@app.post("/envios", status_code=202)
def enviar(envio: Envio):
    return {"destino": envio.ciudad}`,
      titulo: 'Un envío de 50 kilos y otro de 8',
      rotulo: 'Lo que hace FastAPI',
      pasos: [
        { l: 5, m: [['cuerpo', '{"ciudad": "Cali", "kilos": 50}']], nota: 'Llega el primer envío a POST /envios.' },
        { l: 6, m: [['tipo', 'Envio']], nota: 'El parámetro es de tipo Envio: FastAPI va a revisar el cuerpo con ese modelo.' },
        { l: 3, m: [['kilos', '50'], ['límite', '30'], ['código', '422']], s: 'Input should be less than or equal to 30', nota: 'No cumple. Responde 422 y la función no llega a ejecutarse.' },
        { l: 5, m: [['cuerpo', '{"ciudad": "Cali", "kilos": 8}']], nota: 'Llega el segundo envío.' },
        { l: 3, m: [['kilos', '8.0'], ['límite', '30']], nota: 'Cumple. El 8 se convierte en decimal porque el tipo es float.' },
        { l: 7, m: [['envio.ciudad', '"Cali"'], ['código', '202']], s: '{"destino": "Cali"}', nota: 'Ahora sí se ejecuta la función, con los datos ya revisados.' },
      ],
    },
    quiz: {
      pregunta: 'El campo es edad: int = Field(ge=18). ¿Qué pasa si llega edad: 18?',
      opciones: ['Pasa: 18 está permitido', 'Responde 422: tiene que ser más de 18', 'Responde 500: el servidor falla'],
      correcta: 0,
      porque: [
        'Eso es. ge es "mayor o igual", así que el 18 entra.',
        'Eso sería con gt, que es "mayor que" sin incluir el límite.',
        'Un dato fuera de la regla da 422, nunca 500. Y aquí el dato es bueno.',
      ],
    },
    guiado: {
      enunciado: 'Completa el alta de un **curso** con menos de 40 plazas.',
      codigo: `class Curso(___):
    tema: ___
    plazas: int = Field(___=40)

@app.post("/cursos", ___=201)
def abrir_curso(curso: ___):
    return curso`,
      huecos: [
        { ok: ['BaseModel', 'pydantic.BaseModel'], pista: 'La clase de Pydantic de la que hereda todo modelo.' },
        { ok: ['str'], pista: 'El tipo de Python para textos.' },
        { ok: ['lt'], pista: 'Dos letras: less than, "menor que".' },
        { ok: ['status_code'], pista: 'Código de estado, en inglés y con guion bajo.' },
        { ok: ['Curso'], pista: 'El nombre del modelo que acabas de escribir.' },
      ],
    },
  },

  'fw-6': {
    corto: 'FastAPI: dependencias',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: alguien lo prepara antes',
        codigo: `Un cirujano no busca el bisturí:
alguien se lo pone en la mano.

Ruta:         "necesito la mesa 4"
Dependencia:  la busca, o avisa de que no existe
Ruta:         la recibe lista para usar`,
        subtitulos: [
          'Una dependencia es una función que se ejecuta antes que la tuya.',
          'Prepara algo y te lo entrega como parámetro.',
          'Se escribe una vez y la usan diez rutas. Nada de copiar y pegar.',
        ],
      },
      {
        titulo: 'Parar con un error',
        codigo: `from fastapi import HTTPException

def buscar_mesa(numero: int):
    if numero > 20:
        raise HTTPException(status_code=400,
                            detail="Solo hay 20 mesas")
    return {"numero": numero}`,
        subtitulos: [
          'raise lanza un error y corta la función en ese punto.',
          'HTTPException es un error que FastAPI convierte en respuesta.',
          'status_code es el código. detail es el mensaje que lee el cliente.',
          'Elige el código según el caso: 400 datos malos, 404 no existe, 403 sin permiso.',
        ],
      },
      {
        titulo: 'Pedirla con Depends',
        codigo: `from typing import Annotated
from fastapi import Depends

@app.get("/mesas/{numero}")
def ver_mesa(mesa: Annotated[dict, Depends(buscar_mesa)]):
    return mesa`,
        subtitulos: [
          'La parte que cambia de la dirección va entre llaves.',
          'numero no aparece en ver_mesa: lo recibe la dependencia, que usa el mismo nombre.',
          'Annotated une dos cosas: el tipo del dato y de dónde sale.',
          'Lo que devuelve buscar_mesa llega dentro de mesa.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: la llamas tú, con paréntesis
Depends(buscar_mesa())

# Mal: devuelve el error en vez de lanzarlo
return HTTPException(status_code=400)

# Bien
Depends(buscar_mesa)
raise HTTPException(status_code=400)`,
        subtitulos: [
          'El error más común: poner paréntesis dentro de Depends. La función la llama FastAPI, no tú.',
          'Otro: usar return con la excepción. Los errores se lanzan con raise.',
          'Si la dependencia lanza un error, la función de la ruta no se ejecuta.',
        ],
      },
    ],
    traza: {
      codigo: `def buscar_nivel(nivel: int):
    if nivel < 1:
        raise HTTPException(status_code=400, detail="Empieza en 1")
    return {"nivel": nivel, "vidas": 3}

@app.get("/niveles/{nivel}")
def jugar(partida: Annotated[dict, Depends(buscar_nivel)]):
    return partida`,
      titulo: 'Peticiones a /niveles/0 y a /niveles/2',
      rotulo: 'Lo que hace FastAPI',
      pasos: [
        { l: 6, m: [['petición', 'GET /niveles/0'], ['nivel', '0']], nota: 'La dirección encaja y FastAPI saca nivel de ella.' },
        { l: 7, m: [['necesita', 'buscar_nivel']], nota: 'jugar depende de buscar_nivel, así que esa va primero.' },
        { l: 3, m: [['nivel', '0'], ['código', '400']], s: '{"detail": "Empieza en 1"}', nota: '0 es menor que 1: lanza el error. jugar no se ejecuta.' },
        { l: 6, m: [['petición', 'GET /niveles/2'], ['nivel', '2']], nota: 'Llega la segunda petición.' },
        { l: 4, m: [['devuelve', '{"nivel": 2, "vidas": 3}']], nota: 'Todo bien: la dependencia devuelve la partida.' },
        { l: 8, m: [['partida', '{"nivel": 2, "vidas": 3}'], ['código', '200']], s: '{"nivel": 2, "vidas": 3}', nota: 'jugar la recibe ya preparada y la devuelve.' },
      ],
    },
    quiz: {
      pregunta: 'La dependencia lanza una HTTPException con código 403. ¿Qué pasa con la función de la ruta?',
      opciones: ['Se ejecuta y recibe None', 'No se ejecuta: el cliente recibe el 403', 'Se ejecuta y tiene que mirar el error'],
      correcta: 1,
      porque: [
        'raise no devuelve None: corta el camino.',
        'Eso es. Por eso es buen sitio para comprobar permisos: nada pasa si falla.',
        'No hace falta. FastAPI responde el error y no llama a la función.',
      ],
    },
    guiado: {
      enunciado: 'Completa una dependencia que busca una **canción** por su posición.',
      codigo: `def buscar_cancion(posicion: int):
    if posicion >= len(LISTA):
        ___ HTTPException(status_code=___, detail="No hay tantas canciones")
    return LISTA[posicion]

@app.get("/canciones/___")
def escuchar(cancion: Annotated[dict, ___(buscar_cancion)]):
    return cancion`,
      huecos: [
        { ok: ['raise'], pista: 'La palabra que lanza un error. No es return.' },
        { ok: ['404'], pista: 'El código de "no existe".' },
        { ok: ['{posicion}'], pista: 'El nombre del parámetro, entre llaves.' },
        { ok: ['Depends'], pista: '"Depende", en inglés y con mayúscula.' },
      ],
    },
  },

  'fw-7': {
    corto: 'Django: modelos',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una clase es una tabla',
        codigo: `class Pelicula(models.Model):
    nombre = models.CharField(max_length=80)
    minutos = models.IntegerField()

# tabla tienda_pelicula
# id | nombre  | minutos
#  1 | Coco    | 105`,
        subtitulos: [
          'Un modelo es el molde de una tabla. Cada atributo es una columna.',
          'Cada objeto que guardas es una fila.',
          'El id lo pone Django solo. No hace falta escribirlo.',
        ],
      },
      {
        titulo: 'Elegir el tipo de cada campo',
        codigo: `CharField(max_length=80)      texto corto, con límite
TextField()                   texto largo
IntegerField()                número entero
DecimalField(max_digits=8,
             decimal_places=3) decimal exacto
DateField()                   fecha
BooleanField(default=False)   sí o no`,
        subtitulos: [
          'CharField pide siempre un máximo de letras.',
          'Para dinero se usa DecimalField, porque guarda los decimales exactos.',
          'max_digits cuenta todas las cifras, también las decimales.',
          'Con 8 cifras y 3 decimales, el mayor es 99999.999.',
        ],
      },
      {
        titulo: 'Unir dos tablas',
        codigo: `class Sesion(models.Model):
    sala = models.IntegerField()
    pelicula = models.ForeignKey(
        Pelicula,
        on_delete=models.PROTECT,
    )

# CASCADE  borra también las sesiones
# PROTECT  no deja borrar la película
# SET_NULL deja el hueco vacío (con null=True)`,
        subtitulos: [
          'Una película tiene muchas sesiones. La ForeignKey va en el lado de "muchos".',
          'Primero dices a qué modelo apunta.',
          'on_delete es obligatorio: qué hacer si se borra la película.',
          'CASCADE borra en cadena. Úsalo cuando uno no tiene sentido sin el otro.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: falta on_delete
pelicula = models.ForeignKey(Pelicula)
# TypeError: missing ... argument: 'on_delete'

# Mal: cambias el modelo y no migras
# OperationalError: no such column

py manage.py makemigrations   # prepara el cambio
py manage.py migrate          # lo aplica`,
        subtitulos: [
          'El error más común: cambiar un modelo y olvidar las migraciones.',
          'Una migración es la lista de cambios que hay que hacer en la base de datos.',
          'makemigrations la escribe y migrate la aplica. Siempre las dos.',
          'Y sin on_delete, la clase ni siquiera arranca.',
        ],
      },
    ],
    traza: {
      codigo: `class Alumno(models.Model):
    apodo = models.CharField(max_length=30)
    media = models.DecimalField(max_digits=3, decimal_places=1)
    grupo = models.ForeignKey("Grupo", on_delete=models.PROTECT)

    def __str__(self):
        return f"{self.apodo}: {self.media}"`,
      titulo: 'De la clase a la tabla',
      ayuda: 'Mira qué columna crea cada línea.',
      rotulo: 'La tabla en la base de datos',
      pasos: [
        { l: 1, m: [['id', 'número automático']], nota: 'Heredar de models.Model crea la tabla, con su id.' },
        { l: 2, m: [['id', 'número automático'], ['apodo', 'texto, máximo 30']], nota: 'Una columna de texto corto.' },
        { l: 3, m: [['apodo', 'texto, máximo 30'], ['media', 'de -99.9 a 99.9']], nota: 'Tres cifras en total y una es decimal: cabe 99.9.' },
        { l: 4, m: [['media', 'de -99.9 a 99.9'], ['grupo_id', 'id de un grupo']], nota: 'La relación se guarda como el id del grupo. No se copia el grupo entero.' },
        { l: 7, m: [['str(alumno)', '"Nico: 8.5"']], s: 'Nico: 8.5', nota: 'Así se verá cada alumno en el panel de administración.' },
      ],
    },
    quiz: {
      pregunta: 'Un campo tiene max_digits=5 y decimal_places=2. ¿Qué número NO cabe?',
      opciones: ['999.99', '1234.50', '0.05'],
      correcta: 1,
      porque: [
        'Cabe: son 5 cifras y 2 son decimales.',
        'Eso es. Son 6 cifras en total y solo se permiten 5.',
        'Cabe: tiene pocas cifras y dos decimales.',
      ],
    },
    guiado: {
      enunciado: 'Completa el modelo de un **viaje** en taxi. Si se borra el taxi, se borran sus viajes.',
      codigo: `class Viaje(models.___):
    destino = models.CharField(___=60)
    km = models.DecimalField(max_digits=5, ___=1)
    taxi = models.ForeignKey(Taxi, on_delete=models.___)

    def ___(self):
        return self.destino`,
      huecos: [
        { ok: ['Model'], pista: '"Modelo" en inglés, con mayúscula.' },
        { ok: ['max_length'], pista: 'Longitud máxima, en inglés y con guion bajo.' },
        { ok: ['decimal_places'], pista: 'Cuántas cifras van detrás del punto: "lugares decimales".' },
        { ok: ['CASCADE'], pista: '"Cascada" en inglés, en mayúsculas.' },
        { ok: ['__str__'], pista: 'El método que da el texto de un objeto. Lleva dos guiones bajos a cada lado.' },
      ],
    },
  },

  'fw-8': {
    corto: 'Django: vista y ORM',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un restaurante en tres pasos',
        codigo: `GET /peliculas/largas/

urls.py       el recepcionista: ¿quién atiende esto?
views.py      el cocinero: busca y prepara los datos
templates/    el plato: el HTML que ve el cliente`,
        subtitulos: [
          'urls.py recibe la dirección y elige la vista.',
          'La vista es una función: pide datos y prepara la respuesta.',
          'La plantilla es un HTML con huecos que se rellenan.',
        ],
      },
      {
        titulo: 'Pedir datos con el ORM',
        codigo: `Pelicula.objects.filter(minutos__gte=150)
Pelicula.objects.exclude(nombre="Coco")
Pelicula.objects.order_by("-minutos")

# minutos__gt=150    mayor que
# minutos__gte=150   mayor o igual que
# minutos__lt=150    menor que
# minutos__lte=150   menor o igual que`,
        subtitulos: [
          'objects es la puerta a la tabla.',
          'filter se queda con los que cumplen.',
          'La comparación va pegada al campo con dos guiones bajos.',
          'order_by ordena. Con un menos delante, de mayor a menor.',
        ],
      },
      {
        titulo: 'Traer la relación de una vez',
        codigo: `# 1 consulta para las sesiones
# + 1 por cada película que lees: 101 consultas
for s in Sesion.objects.all():
    print(s.pelicula.nombre)

# 1 sola consulta, con JOIN
for s in Sesion.objects.select_related("pelicula"):
    print(s.pelicula.nombre)`,
        subtitulos: [
          'Leer s.pelicula lanza otra consulta cada vez. Con 100 sesiones, 100 más.',
          'A esto se le llama el problema N+1. Es de lo primero que se revisa en una web lenta.',
          'select_related trae las dos tablas juntas.',
          'Se puede encadenar con filter y order_by.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: el menor que de siempre no vale aquí
Pelicula.objects.filter(minutos < 90)
# NameError: name 'minutos' is not defined

# Mal: con paréntesis, la ejecutas tú
path("largas/", views.largas())

# Bien
path("largas/", views.largas, name="largas")`,
        subtitulos: [
          'El error más común: usar < dentro de filter. Se escribe con __lt.',
          'Otro: poner paréntesis a la vista en urls.py. La llama Django, no tú.',
          'La dirección va sin barra al principio y con barra al final.',
          'El name sirve para crear enlaces sin copiar la dirección.',
        ],
      },
    ],
    traza: {
      codigo: `def de_noche(request):
    turno = (
        Sesion.objects.filter(hora__gte=22)
        .select_related("pelicula")
        .order_by("hora")
    )
    return render(request, "cine/noche.html", {"sesiones": turno})

# urls.py
path("sesiones/noche/", views.de_noche, name="de_noche")`,
      titulo: 'Alguien visita /sesiones/noche/',
      ayuda: 'Empieza por abajo: la dirección llega primero a urls.py.',
      rotulo: 'El viaje de la petición',
      pasos: [
        { l: 10, m: [['dirección', 'sesiones/noche/'], ['vista', 'de_noche']], nota: 'urls.py encuentra la línea que encaja y llama a la vista.' },
        { l: 1, m: [['request', 'la petición']], nota: 'La vista recibe la petición. Siempre es el primer parámetro.' },
        { l: 3, m: [['filtro', 'hora >= 22']], nota: 'Prepara el filtro. La base de datos todavía no ha recibido nada.' },
        { l: 4, m: [['filtro', 'hora >= 22'], ['también', 'la película de cada una']], nota: 'Pide que la película venga en la misma consulta.' },
        { l: 5, m: [['filtro', 'hora >= 22'], ['también', 'la película de cada una'], ['orden', 'por hora']], nota: 'Añade el orden. Sigue sin ejecutarse: los QuerySets son perezosos.' },
        { l: 7, m: [['plantilla', 'cine/noche.html'], ['consultas', '1']], nota: 'Al recorrer sesiones en la plantilla, se hace una sola consulta.' },
        { l: null, m: [['código', '200']], s: '22  Coco\n23  Drácula', nota: 'El navegador recibe el HTML con los huecos rellenos.' },
      ],
    },
    quiz: {
      pregunta: 'La plantilla enseña 50 sesiones con el nombre de su película. La vista usa Sesion.objects.all(). ¿Cuántas consultas se hacen?',
      opciones: ['1', '2', '51'],
      correcta: 2,
      porque: [
        'Sería 1 con select_related("pelicula"). Aquí no está.',
        'Django no adivina que vas a leer la película: la pide cada vez que la lees.',
        'Eso es. Una para la lista y otra por cada película: el problema N+1.',
      ],
    },
    guiado: {
      enunciado: 'Completa la vista de **viajes largos**: más de 100 km, con su taxi y ordenados por destino.',
      codigo: `def largos(___):
    lista = (
        Viaje.objects.filter(km___=100)
        .___("taxi")
        .order_by("destino")
    )
    return ___(request, "taxis/largos.html", {"viajes": lista})

path("viajes/largos/", ___, name="largos")`,
      huecos: [
        { ok: ['request'], pista: 'La petición, en inglés.' },
        { ok: ['__gt'], pista: 'Dos guiones bajos y las letras de "mayor que".' },
        { ok: ['select_related'], pista: 'Selecciona lo relacionado, en inglés y con guion bajo.' },
        { ok: ['render'], pista: 'La función que junta plantilla y datos.' },
        { ok: ['views.largos', 'largos'], pista: 'La vista de arriba, dentro del módulo views, sin paréntesis.' },
      ],
    },
  },

  'fw-9': {
    corto: 'Vue: ref y v-for',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una pizarra que se borra sola',
        codigo: `<script setup>
import { ref } from 'vue'

const puntos = ref(0)
</script>

<template>
  <p>Llevas {{ puntos }} puntos</p>
</template>`,
        subtitulos: [
          'Arriba, los datos. Abajo, el HTML que los usa.',
          'ref crea un dato vigilado. Cuando cambia, Vue vuelve a escribir la pantalla.',
          'Las dobles llaves enseñan un valor.',
          'Tú cambias el dato. Nunca tocas el HTML a mano.',
        ],
      },
      {
        titulo: 'Cambiar el dato: .value',
        codigo: `const puntos = ref(0)
const jugadas = ref(['saque'])

function sumar() {
  puntos.value = puntos.value + 1
  jugadas.value.push('remate')
}

// en el template
// <button @click="sumar">Punto</button>`,
        subtitulos: [
          'Una ref es una caja. En el script, abres la caja con .value.',
          'Con una lista funciona igual: .value y luego push.',
          '@click dice qué función se ejecuta al pulsar.',
          'En el template no escribes .value: Vue abre la caja por ti.',
        ],
      },
      {
        titulo: 'v-model y v-for',
        codigo: `<input v-model="apodo" />
<p>Hola, {{ apodo }}</p>

<p v-for="gol in goles" :key="gol.id">
  Minuto {{ gol.minuto }}
</p>`,
        subtitulos: [
          'v-model une un campo con un dato, en los dos sentidos.',
          'Si escribes, cambia el dato. Si cambia el dato, cambia el campo.',
          'v-for repite la etiqueta una vez por cada elemento.',
          ':key le da a cada uno su carné, para que Vue no los confunda.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// Mal: rompe la caja (y con const da error)
puntos = 5
// Mal: a una ref le falta .value
jugadas.push('saque')
// TypeError: jugadas.push is not a function

// Bien
puntos.value = 5
jugadas.value.push('saque')`,
        subtitulos: [
          'El error más común: olvidar .value en el script.',
          'El contrario también pasa: escribir .value en el template, donde no hace falta.',
          'Y no olvides :key en cada v-for.',
        ],
      },
    ],
    traza: {
      codigo: `<script setup>
import { ref } from 'vue'
const color = ref('rojo')
const globos = ref([{ n: 1, tono: 'azul' }])
function inflar() {
  globos.value.push({ n: 2, tono: color.value })
}
</script>
<template>
  <input v-model="color" />
  <button @click="inflar">Inflar</button>
  <b v-for="g in globos" :key="g.n">{{ g.tono }} </b>
</template>`,
      titulo: 'Escribes "verde" y pulsas Inflar',
      rotulo: 'Lo que sabe Vue',
      pasos: [
        { l: 3, m: [['color', '"rojo"']], nota: 'Crea la caja color con su valor inicial.' },
        { l: 4, m: [['color', '"rojo"'], ['globos', '1 globo']], nota: 'La lista empieza con un globo azul.' },
        { l: 12, m: [['globos', '1 globo']], s: '[rojo] (Inflar)\nazul', nota: 'v-for pinta un elemento por globo.' },
        { l: 10, m: [['color', '"verde"'], ['globos', '1 globo']], s: '[verde] (Inflar)\nazul', nota: 'Al escribir, v-model cambia color. No hizo falta ninguna función.' },
        { l: 6, m: [['color', '"verde"'], ['globos', '2 globos']], nota: 'Al pulsar, inflar añade un globo con el color actual.' },
        { l: 12, m: [['globos', '2 globos']], s: '[verde] (Inflar)\nazul verde', nota: 'La lista cambió y Vue añade solo el globo nuevo.' },
      ],
    },
    quiz: {
      pregunta: 'Tienes const luz = ref(false). ¿Cómo enciendes la luz dentro de una función del script?',
      opciones: ['luz = true', 'luz.value = true', 'ref(luz) = true'],
      correcta: 1,
      porque: [
        'luz es la caja, y además es const: no se puede cambiar por otra cosa.',
        'Eso es. Abres la caja con .value y cambias lo de dentro.',
        'ref solo sirve para crear la caja al principio.',
      ],
    },
    guiado: {
      enunciado: 'Completa un componente que apunta **canciones** pedidas en una fiesta.',
      codigo: `<script setup>
import { ref } from 'vue'
const titulo = ___('Bamboleo')
const pedidas = ref([{ id: 1, titulo: 'Volare' }])
function pedir() {
  pedidas.___.push({ id: 2, titulo: titulo.value })
}
</script>
<template>
  <input ___="titulo" />
  <button ___="pedir">Pedir</button>
  <p v-for="c ___ pedidas" ___="c.id">{{ c.titulo }}</p>
</template>`,
      huecos: [
        { ok: ['ref'], pista: 'La función que crea un dato vigilado.' },
        { ok: ['value'], pista: 'Lo que abre la caja en el script.' },
        { ok: ['v-model'], pista: 'La directiva que une un campo con un dato.' },
        { ok: ['@click', 'v-on:click'], pista: 'Una arroba y el nombre del evento, en inglés.' },
        { ok: ['in', 'of'], pista: '"En", en inglés.' },
        { ok: [':key', 'v-bind:key'], pista: 'Dos puntos y la palabra "clave" en inglés.' },
      ],
    },
  },

  'fw-10': {
    corto: 'Next.js: página y API',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: las carpetas son las direcciones',
        codigo: `app/
  page.js                 →  /
  recetas/
    page.js               →  /recetas
    [plato]/
      page.js             →  /recetas/paella
  api/
    votos/
      route.js            →  /api/votos`,
        subtitulos: [
          'En Next.js no escribes una lista de rutas. Creas carpetas.',
          'page.js es una página que se ve. route.js responde datos.',
          'Los corchetes marcan la parte que cambia: [plato] puede ser paella o sopa.',
        ],
      },
      {
        titulo: 'Un componente que espera datos',
        codigo: `async function Receta({ params }) {
  const { plato } = await params;
  const datos = await buscarReceta(plato);
  return <p>Se tarda {datos.minutos} minutos</p>;
}`,
        subtitulos: [
          'Este componente se ejecuta en el servidor, no en el navegador.',
          'Por eso puede ser async y esperar los datos antes de pintar.',
          'params trae la parte que cambia. Es una promesa: necesita await.',
          'El navegador recibe el HTML ya relleno. A Google también le llega así.',
        ],
      },
      {
        titulo: 'Mientras espera, y las rutas de API',
        codigo: `<Suspense fallback={<p>Calentando...</p>}>
  <Receta params={params} />
</Suspense>

// app/api/votos/route.js
export async function POST(peticion) {
  const voto = await peticion.json();
  return Response.json({ recibido: voto.plato });
}`,
        subtitulos: [
          'Suspense enseña un texto provisional mientras el componente espera.',
          'En route.js, la función se llama como el método HTTP: GET, POST, DELETE...',
          'Se exporta con su nombre, sin default.',
          'Response.json crea la respuesta en JSON.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// Mal: params es una promesa
const { plato } = params;       // plato: undefined

// Mal: falta esperar a json()
const datos = respuesta.json(); // otra promesa
datos.minutos                   // undefined

// Bien
const datos = await respuesta.json();`,
        subtitulos: [
          'El error más común: olvidar un await. El valor sale undefined.',
          'Muchos tutoriales antiguos leen params sin await. Antes de la versión 15 era así.',
          'Cuenta las esperas: una para params, otra para fetch y otra para json.',
        ],
      },
    ],
    traza: {
      codigo: `// app/peliculas/[clave]/page.js
async function Cartel({ params }) {
  const { clave } = await params;
  const r = await fetch("https://cine.example/api?clave=" + clave);
  const peli = await r.json();
  return <h2>{peli.director}</h2>;
}`,
      titulo: 'Alguien abre /peliculas/coco',
      rotulo: 'En el servidor',
      pasos: [
        { l: 1, m: [['dirección', '/peliculas/coco'], ['[clave]', 'coco']], nota: 'La carpeta [clave] recoge la parte que cambia.' },
        { l: 2, m: [['params', 'promesa']], nota: 'Next.js ejecuta el componente en el servidor y le pasa params.' },
        { l: 3, m: [['clave', '"coco"']], nota: 'Primera espera. Al abrir la promesa aparece la clave.' },
        { l: 4, m: [['clave', '"coco"'], ['r', 'respuesta 200']], nota: 'Segunda espera: la petición a la otra API.' },
        { l: 5, m: [['peli', '{ director: "Lee Unkrich" }']], nota: 'Tercera espera: convertir la respuesta en un objeto.' },
        { l: 6, m: [['HTML', '<h2>Lee Unkrich</h2>']], s: 'Lee Unkrich', nota: 'El navegador recibe el HTML hecho. No tuvo que pedir nada más.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué archivo creas para que /api/menu responda datos en JSON?',
      opciones: ['app/api/menu/page.js', 'app/api/menu/route.js', 'app/menu.api.js'],
      correcta: 1,
      porque: [
        'page.js es para páginas que se ven, no para datos.',
        'Eso es. La carpeta da la dirección y route.js responde los datos.',
        'La dirección sale de las carpetas, y el nombre del archivo es fijo.',
      ],
    },
    guiado: {
      enunciado: 'Completa una página de **hoteles** y la ruta que borra una reserva.',
      codigo: `// app/hoteles/[ciudad]/page.js
async function Hoteles({ params }) {
  const { ciudad } = ___ params;
  const r = await ___("https://viajes.example/" + ciudad);
  const hoteles = await r.___();
  return <p>Hay {hoteles.length} hoteles</p>;
}

// app/api/reserva/route.js
___ async function DELETE() {
  return ___.json({ borrada: true });
}`,
      huecos: [
        { ok: ['await'], pista: 'La palabra que espera a una promesa.' },
        { ok: ['fetch'], pista: 'La función que pide datos a una dirección.' },
        { ok: ['json'], pista: 'El método que convierte la respuesta en datos.' },
        { ok: ['export'], pista: 'Sin esta palabra, Next.js no ve la función.' },
        { ok: ['Response', 'NextResponse'], pista: '"Respuesta" en inglés, con mayúscula.' },
      ],
    },
  },

  'fw-11': {
    corto: 'Angular: signals',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una clase con su HTML',
        codigo: `@Component({
  selector: 'app-termometro',
  template: \`<p>Hay {{ grados() }} grados</p>\`,
})
export class Termometro {
  grados = signal(21);
}

// Se usa así: <app-termometro />`,
        subtitulos: [
          'Un componente es una clase con el decorador @Component encima.',
          'selector es el nombre de la etiqueta que acabas de inventar.',
          'template es el HTML. Va entre comillas invertidas para ocupar varias líneas.',
          'grados es una signal: un dato vigilado. Se lee con paréntesis.',
        ],
      },
      {
        titulo: 'Cambiar y calcular',
        codigo: `grados = signal(21);
dias = signal(['lunes']);
frio = computed(() => this.grados() < 10);

subir() {
  this.grados.set(25);
  this.dias.update((antes) => [...antes, 'martes']);
}`,
        subtitulos: [
          'set pone un valor nuevo.',
          'update recibe el valor actual y devuelve el siguiente.',
          'Con listas se crea una nueva: los tres puntos copian lo que ya había.',
          'computed es una celda con fórmula, como en una hoja de cálculo. Se actualiza sola.',
        ],
      },
      {
        titulo: 'Bloques del template',
        codigo: `<input #caja />
<button (click)="apuntar(caja.value)">Apuntar</button>

@for (dia of dias(); track dia) {
  <p>{{ dia }}</p>
} @empty {
  <p>Semana libre</p>
}`,
        subtitulos: [
          '(click) escucha el clic. Los eventos van entre paréntesis.',
          '#caja le pone nombre al input, y caja.value es lo escrito.',
          '@for repite. track dice qué identifica a cada elemento, y es obligatorio.',
          '@empty se enseña solo cuando la lista está vacía.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `<!-- Mal: faltan los paréntesis -->
{{ grados }}
@for (dia of dias; track dia) { ... }

// Mal: cambia la lista por dentro
this.dias().push('martes');
// La signal no se entera

// Bien
this.dias.update((antes) => [...antes, 'martes']);`,
        subtitulos: [
          'El error más común: leer una signal sin paréntesis.',
          'Otro: usar push. La lista es la misma de antes, y Angular no ve el cambio.',
          'Crea siempre una lista nueva con update.',
          'Y sin track, el proyecto no compila.',
        ],
      },
    ],
    traza: {
      codigo: `@Component({
  selector: 'app-cola',
  template: \`
    <p>Esperan {{ cuantos() }}</p>
    <button (click)="pasa()">Siguiente</button>
    @for (turno of turnos(); track turno) { <b>{{ turno }} </b> }
    @empty { <i>Sin cola</i> }
  \`,
})
export class Cola {
  turnos = signal([31, 32]);
  cuantos = computed(() => this.turnos().length);
  pasa() { this.turnos.update((t) => t.slice(1)); }
}`,
      titulo: 'Pulsas "Siguiente" dos veces',
      rotulo: 'Lo que sabe Angular',
      pasos: [
        { l: 11, m: [['turnos', '[31, 32]']], nota: 'La signal empieza con dos turnos.' },
        { l: 12, m: [['turnos', '[31, 32]'], ['cuantos', '2']], nota: 'El computed lee la signal y calcula 2.' },
        { l: 6, m: [['turnos', '[31, 32]'], ['cuantos', '2']], s: 'Esperan 2\n31 32', nota: '@for pinta un elemento por turno.' },
        { l: 13, m: [['turnos', '[32]'], ['cuantos', '1']], s: 'Esperan 1\n32', nota: 'slice(1) crea una lista nueva sin el primero. El total cambia solo.' },
        { l: 13, m: [['turnos', '[]'], ['cuantos', '0']], nota: 'Segundo clic: ya no queda nadie.' },
        { l: 7, m: [['turnos', '[]'], ['cuantos', '0']], s: 'Esperan 0\nSin cola', nota: 'Con la lista vacía aparece el bloque @empty.' },
      ],
    },
    quiz: {
      pregunta: 'Tienes nota = signal(7) en la clase. ¿Cómo la enseñas en el template?',
      opciones: ['{{ nota }}', '{{ this.nota.value }}', '{{ nota() }}'],
      correcta: 2,
      porque: [
        'Sin paréntesis hablas de la signal, no de su valor.',
        '.value es de Vue. En Angular la signal se llama como una función.',
        'Eso es. Los paréntesis leen el valor actual.',
      ],
    },
    guiado: {
      enunciado: 'Completa un componente que apunta los **libros leídos**.',
      codigo: `@Component({
  selector: 'app-leidos',
  template: \`
    <button ___="leer('Momo')">Leído</button>
    @for (libro of ___; ___ libro) { <p>{{ libro }}</p> }
    @empty { <p>Empieza uno hoy</p> }
  \`,
})
export class Leidos {
  libros = ___(['Dune']);
  leer(titulo: string) {
    this.libros.___((antes) => [...antes, titulo]);
  }
}`,
      huecos: [
        { ok: ['(click)'], pista: 'El evento del clic, entre paréntesis.' },
        { ok: ['libros()'], pista: 'La signal de la clase. Recuerda cómo se lee.' },
        { ok: ['track'], pista: '"Seguir la pista", en inglés. Es obligatorio en @for.' },
        { ok: ['signal'], pista: 'La función que crea un dato vigilado en Angular.' },
        { ok: ['update'], pista: 'Actualizar a partir del valor anterior, en inglés.' },
      ],
    },
  },
};
