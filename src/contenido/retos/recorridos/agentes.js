// El recorrido "Mira → Entiende → Practica guiado" de la ruta "Agentes de IA" (ag-1 a ag-6).
// Cada ejemplo es PARECIDO al reto (otro papel, otra herramienta, otros nombres), nunca su solución.
// En ag-1 los pasos van escritos a mano (llamar a la API de verdad necesita una clave); en los demás salen de
// ejecutar el código con Python (npm run trazas). El formato está en FORMATO.md.

// Para "comprueba": un cliente de mentira, sin red ni clave, con la misma forma que el del SDK.
const CAJA = '__import__("types").SimpleNamespace';

module.exports = {
  'ag-1': {
    corto: 'Llamar a un modelo',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: mandar y recibir',
        codigo: `tu programa   ->   API de Claude   ->   respuesta
(un texto)         (el modelo)          (una lista de bloques)`,
        subtitulos: [
          'Un LLM es un modelo que lee texto y escribe texto. Se usa pidiendo por internet a su API.',
          'En Python, la librería anthropic (el SDK) hace esa petición por ti.',
          'Necesitas una clave. Va en la variable de entorno ANTHROPIC_API_KEY, nunca escrita en el código.',
          'El modelo no recuerda nada: en cada llamada le mandas toda la conversación.',
        ],
      },
      {
        titulo: 'La llamada, pieza a pieza',
        codigo: `import anthropic

client = anthropic.Anthropic()

respuesta = client.messages.create(
    model="claude-haiku-5-5",
    max_tokens=1000,
    system="Eres un chef. Responde en una frase.",
    messages=[{"role": "user", "content": "¿Qué ceno hoy?"}],
)`,
        subtitulos: [
          'model dice qué modelo quieres usar.',
          'max_tokens es obligatorio: el tope de lo que puede escribir. Un token es un trocito de texto.',
          'system le da un papel y unas normas para toda la conversación.',
          'messages es la lista de turnos. Cada uno lleva quién habla (role) y qué dice (content).',
        ],
      },
      {
        titulo: 'La respuesta viene en bloques',
        codigo: `# respuesta.content es una lista:
#   bloque 1: type = "thinking"   (el modelo pensando)
#   bloque 2: type = "text"       text = "Una tortilla."

trozos = []
for bloque in respuesta.content:
    if bloque.type == "text":
        trozos.append(bloque.text)
"".join(trozos)      # "Una tortilla."`,
        subtitulos: [
          'La respuesta no es un texto suelto: content es una lista de bloques.',
          'Puede venir primero un bloque "thinking" y después el texto.',
          'Quédate solo con los bloques cuyo type es "text".',
          '"".join pega todos los trozos en un solo texto.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `respuesta.content[0].text    # mal: el primero puede ser "thinking"
respuesta                    # mal: es el paquete entero, no el texto
"".join(trozos)              # bien

respuesta.stop_reason        # "max_tokens" = se quedó cortado`,
        subtitulos: [
          'El error más común: coger el primer bloque y suponer que es texto.',
          'Otro clásico: devolver el objeto entero en vez de su texto.',
          'En producción se mira stop_reason para saber si la respuesta se cortó.',
        ],
      },
    ],
    traza: {
      codigo: `def traducir(frase):
    r = client.messages.create(
        model="claude-haiku-5-5",
        max_tokens=1000,
        system="Traduce al inglés. Responde solo la traducción.",
        messages=[{"role": "user", "content": frase}],
    )
    trozos = [b.text for b in r.content if b.type == "text"]
    return "".join(trozos)

traducir("Buenos días")`,
      titulo: 'Una llamada, de principio a fin',
      ayuda: 'Avanza y mira qué sale de tu programa y qué vuelve.',
      rotulo: 'Qué va pasando',
      pasos: [
        { l: 11, m: [['frase', '"Buenos días"']], nota: 'Llamas a tu función con la frase de la persona.' },
        { l: 2, m: [['frase', '"Buenos días"']], nota: 'client.messages.create prepara la petición al modelo.' },
        { l: 4, m: [['tope', '1000 tokens']], nota: 'max_tokens limita lo larga que puede ser la respuesta.' },
        { l: 5, m: [['papel', 'traductor']], nota: 'system explica cómo debe portarse.' },
        { l: 6, m: [['turno', 'user: Buenos días']], nota: 'La frase viaja como un turno con role "user".' },
        { l: 8, m: [['bloques que llegan', 'thinking, text'], ['trozos', '["Good morning"]']], nota: 'Vuelve una lista de bloques. Se guarda solo el texto de los de tipo "text".' },
        { l: 9, m: [['resultado', '"Good morning"']], nota: 'Pega los trozos y devuelve un texto normal.' },
        { l: null, m: [['resultado', '"Good morning"']], nota: 'Quien llamó recibe solo el texto, sin envoltorios.' },
      ],
    },
    quiz: {
      pregunta: 'La respuesta trae un bloque "thinking" y después uno "text". ¿Cómo sacas el texto?',
      opciones: ['respuesta.content[0].text', 'Recorrer content y quedarme con los de type "text"', 'respuesta.text'],
      correcta: 1,
      porque: [
        'El primer bloque es el de pensar, que no es tu respuesta.',
        'Eso es. Así funciona venga lo que venga delante.',
        'La respuesta no tiene un texto suelto: tiene una lista en content.',
      ],
    },
    guiado: {
      enunciado: 'Completa **resumir_noticia(noticia)**: el modelo hace de periodista y la función devuelve solo el texto.',
      codigo: `def resumir_noticia(noticia):
    r = client.messages.___(
        model="claude-haiku-5-5",
        ___=500,
        ___="Eres periodista. Resume en una línea.",
        messages=[{"role": "___", "content": noticia}],
    )
    trozos = []
    for bloque in r.content:
        if bloque.___ == "text":
            trozos.append(bloque.text)
    return "".join(trozos)`,
      huecos: [
        { ok: ['create'], pista: '"Crear" en inglés: se crea un mensaje.' },
        { ok: ['max_tokens'], pista: 'El tope obligatorio de lo que puede escribir.' },
        { ok: ['system'], pista: 'Donde se explica el papel del modelo.' },
        { ok: ['user'], pista: 'El role de la persona que pregunta.' },
        { ok: ['type'], pista: 'Lo que dice de qué clase es cada bloque.' },
      ],
      comprueba: `(globals().update(client=${CAJA}(messages=${CAJA}(create=lambda **k: ${CAJA}(content=[${CAJA}(type="thinking"), ${CAJA}(type="text", text=k["messages"][0]["role"] + k["messages"][0]["content"] + str(k["max_tokens"]) + k["system"][:3])])))) or True) and resumir_noticia("n") == "usern500Ere"`,
    },
  },

  'ag-2': {
    corto: 'Describir una herramienta',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la carta de servicios',
        codigo: `persona:    "¿Hay mesa el viernes?"
modelo:     "Quiero usar reservar_mesa con dia = viernes"
tu código:  ejecuta la función y le cuenta el resultado`,
        subtitulos: [
          'Un modelo solo escribe. Para hacer cosas, tú le ofreces herramientas.',
          'Él no ve tu código: solo una ficha con el nombre, la descripción y los datos que pide.',
          'Con esa ficha decide si la usa. El que la ejecuta eres tú.',
        ],
      },
      {
        titulo: 'Las tres piezas de la ficha',
        codigo: `herramienta_mesa = {
    "name": "reservar_mesa",
    "description": "Reserva una mesa. Úsala cuando pidan sitio para comer.",
    "input_schema": {...},
}`,
        subtitulos: [
          'name es cómo se llama la herramienta.',
          'description dice qué hace y cuándo usarla. Escríbela larga y clara.',
          'input_schema explica qué datos necesita, con un formato llamado JSON Schema.',
          'En Python la ficha es un diccionario.',
        ],
      },
      {
        titulo: 'El esquema de los datos',
        codigo: `"input_schema": {
    "type": "object",
    "properties": {
        "dia": {"type": "string", "description": "p. ej. viernes"},
        "zona": {"type": "string", "enum": ["interior", "terraza"]},
    },
    "required": ["dia"],
}`,
        subtitulos: [
          'Arriba del todo el tipo es "object": un conjunto de datos con nombre.',
          'properties lista cada dato y su tipo. "string" significa texto.',
          'enum limita las respuestas a unas pocas opciones.',
          'required nombra los obligatorios. Lo que no esté ahí es opcional.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: "required" metido dentro de un dato
"properties": {"dia": {"type": "string", "required": True}}

# bien: al mismo nivel que "properties", y es una lista
"properties": {"dia": {"type": "string"}},
"required": ["dia"],`,
        subtitulos: [
          'El error más común: poner required dentro de cada dato.',
          'Otro: llamar "parameters" al esquema. Aquí se llama input_schema.',
          'Y una descripción pobre ("mesas") hace que el modelo use la herramienta cuando no toca.',
        ],
      },
    ],
    traza: {
      codigo: `esquema = {"type": "object", "properties": {}}
esquema["properties"]["dia"] = {"type": "string"}
esquema["properties"]["zona"] = {"type": "string", "enum": ["interior", "terraza"]}
esquema["required"] = ["dia"]
ficha = {"name": "reservar_mesa", "input_schema": esquema}
ficha["description"] = "Reserva una mesa. Úsala si piden sitio para comer."
print(sorted(ficha))`,
      titulo: 'La ficha, pieza a pieza',
      notas: {
        1: 'Empieza el esquema: un objeto que todavía no pide nada.',
        2: 'Añade el dato "dia", que es un texto.',
        3: 'Añade "zona", con solo dos valores posibles.',
        4: 'Marca "dia" como obligatorio. "zona" queda opcional.',
        5: 'Crea la ficha con su nombre y su esquema.',
        6: 'Añade la descripción: es lo que el modelo lee para decidir.',
        7: 'Enseña las tres piezas de la ficha.',
        fin: 'Fin. Esto es lo único que el modelo sabrá de tu función.',
      },
    },
    quiz: {
      pregunta: '¿Qué datos son obligatorios en reservar_mesa?',
      expr: 'ficha["input_schema"]["required"]',
      opciones: ['["dia", "zona"]', '["dia"]', '[]'],
      correcta: 1,
      porque: [
        '"zona" está en properties, pero no en required: es opcional.',
        'Eso es. Solo "dia" aparece en la lista required.',
        'Sí hay uno obligatorio: la lista required tiene "dia".',
      ],
    },
    guiado: {
      enunciado: 'Completa la ficha de **enviar_postal**: **destino** es un texto obligatorio y **papel** es opcional, "mate" o "brillo".',
      codigo: `herramienta_postal = {
    "name": "enviar_postal",
    "___": "Envía una postal. Úsala cuando pidan mandar saludos de un viaje.",
    "___": {
        "type": "___",
        "properties": {
            "destino": {"type": "___"},
            "papel": {"type": "string", "___": ["mate", "brillo"]},
        },
        "___": ["destino"],
    },
}`,
      huecos: [
        { ok: ['description'], pista: 'La pieza que explica qué hace y cuándo usarla.' },
        { ok: ['input_schema'], pista: 'La pieza con el esquema de los datos de entrada.' },
        { ok: ['object'], pista: 'El tipo de la raíz: un conjunto de datos con nombre.' },
        { ok: ['string'], pista: 'El tipo "texto" en inglés.' },
        { ok: ['enum'], pista: 'La clave que limita a unas pocas opciones.' },
        { ok: ['required'], pista: 'La lista de datos obligatorios.' },
      ],
      comprueba: '"description" in herramienta_postal and (e := herramienta_postal["input_schema"])["type"] == "object" and e["properties"]["destino"]["type"] == "string" and e["properties"]["papel"]["enum"] == ["mate", "brillo"] and e["required"] == ["destino"]',
    },
  },

  'ag-3': {
    corto: 'El bucle del agente',
    min: 18,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: pedir, hacer, contar',
        codigo: `persona:    "¿Queda pan?"
modelo:     stop_reason "tool_use": quiero mirar_stock(producto="pan")
tu código:  ejecuta mirar_stock  ->  "3 barras"
tu código:  le devuelve ese resultado
modelo:     stop_reason "end_turn": "Sí, quedan 3 barras."`,
        subtitulos: [
          'El modelo no ejecuta nada: cuando necesita una herramienta, se detiene y la pide.',
          'stop_reason dice por qué se detuvo. "tool_use" significa "usa esto por mí".',
          'Tú la ejecutas, le cuentas el resultado y vuelves a llamar.',
          'Un agente es eso repetido hasta que deja de pedir cosas.',
        ],
      },
      {
        titulo: 'Los bloques que van y vienen',
        codigo: `# el modelo pide (un bloque de r.content):
bloque.type     # "tool_use"
bloque.name     # "mirar_stock"
bloque.input    # {"producto": "pan"}
bloque.id       # "toolu_01"

# tú contestas:
{"type": "tool_result", "tool_use_id": "toolu_01", "content": "3 barras"}`,
        subtitulos: [
          'Las herramientas disponibles se mandan en cada llamada con tools=.',
          'Cada petición trae un id. Tu resultado lo repite en tool_use_id para emparejarlos.',
          'content es el resultado convertido a texto.',
          'Puede pedir varias a la vez: todos los resultados van juntos en un solo mensaje de role "user".',
        ],
      },
      {
        titulo: 'El plan de la vuelta',
        codigo: `charla = [la pregunta]
mientras haga falta (while):
    r = llamar al modelo con tools y la charla
    apuntar en la charla el turno "assistant" con r.content
    si r.stop_reason no es "tool_use":
        devolver el texto y terminar
    ejecutar cada bloque "tool_use"
    apuntar en la charla el turno "user" con los resultados`,
        subtitulos: [
          'La charla es una lista que crece: pregunta, petición, resultado y respuesta.',
          'Primero se apunta lo que dijo el modelo, completo, y después tus resultados.',
          'Al terminar, el texto se saca de los bloques de tipo "text".',
          'En el reto, la lista de herramientas es TOOLS y la función que las usa, ejecutar_herramienta.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: mandas el resultado sin la petición
mensajes: [user, user con tool_result]          # la API da error

# bien: la petición del modelo va en medio
mensajes: [user, assistant con tool_use, user con tool_result]`,
        subtitulos: [
          'El error más común: olvidar guardar el turno del asistente.',
          'Sin él, tu resultado responde a una pregunta que no está en la charla.',
          'En producción se pone además un máximo de vueltas, para que no gire sin fin.',
        ],
      },
    ],
    traza: {
      codigo: `guion = [("tool_use", "mirar_stock", "t1"), ("end_turn", "Quedan 3", "")]
charla = ["¿Queda pan?"]
while True:
    motivo, dicho, ident = guion.pop(0)
    charla.append("modelo: " + dicho)
    if motivo != "tool_use":
        break
    charla.append({"tool_use_id": ident, "content": "3 barras"})
print(dicho)`,
      titulo: 'El bucle, con un modelo de mentira',
      ayuda: 'El guion hace de modelo: dice lo que respondería en cada vuelta.',
      notas: {
        1: 'Lo que "dirá" el modelo: primero pide una herramienta y luego contesta.',
        2: 'La charla empieza con la pregunta.',
        3: 'Repite hasta que algo mande salir.',
        4: 'Llega la siguiente respuesta del modelo, con su motivo.',
        5: 'Apunta en la charla lo que dijo el modelo.',
        6: '¿Ya no pide herramientas?',
        7: 'No pide más: sal del bucle.',
        8: 'Sí pedía: apunta el resultado con el mismo identificador.',
        9: 'Enseña la respuesta final.',
        fin: 'Fin. Hubo dos vueltas: una para pedir y otra para contestar.',
      },
    },
    quiz: {
      pregunta: 'El modelo pide una herramienta y ya la has ejecutado. ¿Qué le mandas?',
      opciones: [
        'Solo el resultado, en una charla nueva',
        'La charla, su petición y un tool_result con el mismo id en un turno "user"',
        'Un turno "assistant" con el resultado',
      ],
      correcta: 1,
      porque: [
        'El modelo no recuerda nada: sin la charla no sabe qué pidió.',
        'Eso es. Toda la conversación, en orden, con los ids emparejados.',
        'Los resultados los das tú, y tus turnos son de role "user".',
      ],
    },
    guiado: {
      enunciado: 'Completa **agente_tienda(pedido)**. Ya existen client, **CATALOGO** (las herramientas) y **usar(nombre, datos)**.',
      codigo: `def agente_tienda(pedido):
    charla = [{"role": "user", "content": pedido}]
    r = client.messages.create(model="claude-haiku-5-5", max_tokens=1000, tools=CATALOGO, messages=charla)
    while r.___ == "tool_use":
        charla.append({"role": "___", "content": r.content})
        avisos = []
        for b in r.content:
            if b.type == "___":
                dato = usar(b.name, b.input)
                avisos.append({"type": "___", "___": b.id, "content": str(dato)})
        charla.append({"role": "___", "content": avisos})
        r = client.messages.create(model="claude-haiku-5-5", max_tokens=1000, tools=CATALOGO, messages=charla)
    return "".join(b.text for b in r.content if b.type == "text")`,
      huecos: [
        { ok: ['stop_reason'], pista: 'Lo que dice por qué se detuvo el modelo.' },
        { ok: ['assistant'], pista: 'El role de lo que dijo el modelo.' },
        { ok: ['tool_use'], pista: 'El tipo de bloque con el que pide una herramienta.' },
        { ok: ['tool_result'], pista: 'El tipo de bloque con el que contestas.' },
        { ok: ['tool_use_id'], pista: 'La clave que empareja tu resultado con la petición.' },
        { ok: ['user'], pista: 'Los resultados los mandas tú.' },
      ],
      comprueba: `(globals().update(CATALOGO=[], usar=lambda nombre, datos: nombre + ":" + datos["producto"], client=${CAJA}(messages=${CAJA}(create=lambda **k: ${CAJA}(stop_reason="tool_use", content=[${CAJA}(type="tool_use", id="t1", name="stock", input={"producto": "pan"})]) if len(k["messages"]) == 1 else ${CAJA}(stop_reason="end_turn", content=[${CAJA}(type="text", text=k["messages"][1]["role"] + k["messages"][2]["role"] + k["messages"][2]["content"][0]["tool_use_id"] + k["messages"][2]["content"][0]["type"] + k["messages"][2]["content"][0]["content"])])))) or True) and agente_tienda("¿Queda pan?") == "assistantusert1tool_resultstock:pan"`,
    },
  },

  'ag-4': {
    corto: 'Un arnés que no se cae',
    min: 15,
    ejemplos: [
      'REGISTRO.update({"doble": lambda x: x * 2})',
      'ejecutar_herramienta("doble", {"x": 4})',
      'ejecutar_herramienta("nada", {})',
    ],
    video: [
      {
        titulo: 'La idea: un cuadro de botones',
        codigo: `def regar(planta, litros):
    return f"{planta}: {litros} l"

BOTONES = {"regar": regar}
datos = {"planta": "cactus", "litros": 1}
BOTONES["regar"](**datos)      # 'cactus: 1 l'`,
        subtitulos: [
          'El arnés es el código que rodea al modelo y ejecuta lo que pide.',
          'Un registro es un diccionario: nombre de la herramienta y su función.',
          'El modelo manda un nombre y un diccionario con los datos.',
          '**datos reparte ese diccionario en los argumentos de la función.',
        ],
      },
      {
        titulo: 'Que nada reviente',
        codigo: `funcion = BOTONES.get("volar")      # None
if funcion is None:
    return "Ese botón no existe. Disponibles: " + ", ".join(BOTONES)

try:
    resultado = funcion(**datos)
except Exception as fallo:
    return f"Error en el botón: {fallo}"`,
        subtitulos: [
          'get devuelve None si el nombre no está, en vez de fallar.',
          'Un buen mensaje dice qué pasó y qué opciones hay.',
          'try y except atrapan los fallos, también los datos mal puestos.',
          'Se devuelve texto: así el modelo lo lee y lo intenta de otra forma.',
        ],
      },
      {
        titulo: 'Poner topes',
        codigo: `texto = str(resultado)
if len(texto) > 200:
    texto = texto[:200] + " (recortado)"

MAX_TURNOS = 5
for turno in range(MAX_TURNOS):
    if el_agente_termino():
        break`,
        subtitulos: [
          'Todo lo que devuelves lo lee el modelo: un resultado enorme llena su memoria y cuesta dinero.',
          'texto[:200] se queda con las primeras 200 letras.',
          'Un máximo de vueltas evita que el agente gire para siempre.',
          'for con range hace como mucho ese número de vueltas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `return BOTONES[nombre](**datos)    # mal: cualquier fallo lo para todo
funcion(datos)                     # mal: pasa el diccionario entero
funcion(**datos)                   # bien, y dentro de un try`,
        subtitulos: [
          'El error más común: dejar que la excepción suba y mate al agente.',
          'Otro: olvidar los dos asteriscos y pasar el diccionario como un solo dato.',
          'En producción, además, cada llamada tiene un tiempo máximo y queda apuntada.',
        ],
      },
    ],
    traza: {
      codigo: `def regar(planta):
    return planta + " regada"

BOTONES = {"regar": regar}

def pulsar(boton, datos):
    funcion = BOTONES.get(boton)
    if funcion is None:
        return "no existe: " + boton
    try:
        texto = str(funcion(**datos))
    except Exception as fallo:
        return f"Error: {fallo}"
    return texto[:9]

print(pulsar("regar", {"planta": "cactus"}))
print(pulsar("volar", {}))`,
      notas: {
        4: 'Crea el registro: el nombre "regar" lleva a la función regar.',
        16: 'Llega una petición correcta.',
        7: 'Busca la función por su nombre.',
        8: '¿No existe ese botón?',
        10: 'Protege lo que viene, por si falla.',
        11: 'Llama a la función repartiendo los datos.',
        2: 'La herramienta hace su trabajo.',
        14: 'Devuelve el texto, recortado a 9 letras.',
        17: 'Ahora piden un botón que no está.',
        9: 'No hay función: devuelve un aviso en texto, sin romper nada.',
        fin: 'Fin. Ninguna de las dos peticiones paró el programa.',
      },
    },
    quiz: {
      pregunta: '¿Por dónde empieza la respuesta de pulsar("regar", {}), sin la planta?',
      expr: 'pulsar("regar", {})[:6]',
      opciones: ['"cactus"', '"Error:"', 'None'],
      correcta: 1,
      porque: [
        'No hay planta: no se recuerda la de la llamada anterior.',
        'Eso es. Falta un argumento, salta TypeError y except lo convierte en texto.',
        'except devuelve un texto, no None.',
      ],
    },
    guiado: {
      enunciado: 'Completa **lanzar(orden, datos)**, que nunca lanza excepciones y recorta a 20 letras, y **repetir(paso)**, que no da más de **MAX_TURNOS** vueltas.',
      codigo: `MAX_TURNOS = 3
ORDENES = {}
ORDENES["eco"] = lambda texto: texto * 2

def lanzar(orden, datos):
    funcion = ORDENES.___(orden)
    if funcion is None:
        return "Esa orden no existe. Disponibles: " + ", ".join(ORDENES)
    ___:
        salida = str(funcion(___datos))
    except Exception as fallo:
        return f"___: {fallo}"
    return salida[___20]

def repetir(paso):
    for turno in ___(MAX_TURNOS):
        if paso():
            return "terminado"
    return "límite de pasos"`,
      huecos: [
        { ok: ['get'], pista: 'Busca en el diccionario sin fallar.' },
        { ok: ['try'], pista: 'La palabra que va con except.' },
        { ok: ['**'], pista: 'Reparte un diccionario en argumentos.' },
        { ok: ['Error'], pista: 'La palabra que avisa de que algo falló.' },
        { ok: [':'], pista: 'El signo del recorte: "desde el principio hasta".' },
        { ok: ['range'], pista: 'La función que da los números de las vueltas.' },
      ],
      comprueba: 'lanzar("eco", {"texto": "ab"}) == "abab" and "no existe" in lanzar("x", {}) and lanzar("eco", {}).startswith("Error") and len(lanzar("eco", {"texto": "z" * 50})) == 20 and repetir(lambda: False) == "límite de pasos"',
    },
  },

  'ag-5': {
    corto: 'Memoria del agente',
    min: 18,
    ejemplos: [
      'recortar_historial([{"role": "user", "content": "hola"}], 1000)',
      'guardar_memoria({"nombre": "Ana"}, "memoria.json")',
      'cargar_memoria("memoria.json")',
      'cargar_memoria("no_existe.json")',
    ],
    video: [
      {
        titulo: 'La idea: una mochila pequeña',
        codigo: `texto = "Hola, ¿qué tal estás hoy?"
len(texto)         # 25 letras
len(texto) // 4    # unos 6 tokens`,
        subtitulos: [
          'El modelo lee en tokens, y en cada llamada solo le caben unos cuantos.',
          'Además, cada token se paga.',
          'Una cuenta rápida: un token son unas 4 letras.',
          'El tamaño de una charla es la suma de las letras de todos los mensajes, entre 4.',
        ],
      },
      {
        titulo: 'Partir en dos y resumir',
        codigo: `dias = ["lun", "mar", "mié", "jue", "vie"]
dias[:-2]      # ['lun', 'mar', 'mié']   los viejos
dias[-2:]      # ['jue', 'vie']          los recientes

nota = {"role": "user", "content": "Antes: " + resumir(viejos)}
nueva = [nota] + recientes`,
        subtitulos: [
          'Si la charla cabe, se deja como está.',
          'Si no cabe, los últimos mensajes se conservan enteros.',
          'Los antiguos se convierten en un solo mensaje con su resumen.',
          'resumir puede ser otra llamada al modelo.',
        ],
      },
      {
        titulo: 'Guardar entre sesiones',
        codigo: `import json

with open("agenda.json", "w", encoding="utf-8") as f:
    json.dump({"cumple": "3 de mayo"}, f)

with open("agenda.json", encoding="utf-8") as f:
    agenda = json.load(f)`,
        subtitulos: [
          'Lo que está en variables se pierde al cerrar el programa.',
          'open con "w" abre un archivo para escribir; sin ella, para leer.',
          'json.dump escribe el diccionario en el archivo.',
          'json.load lo lee y te lo devuelve tal como era.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `open("agenda.json")        # la primera vez: FileNotFoundError

try:
    with open("agenda.json", encoding="utf-8") as f:
        agenda = json.load(f)
except FileNotFoundError:
    agenda = {}            # empezamos en blanco`,
        subtitulos: [
          'El error más común: olvidar que la primera vez no hay archivo.',
          'Se atrapa ese error y se empieza con la memoria vacía.',
          'Otro error: resumir también lo reciente. El agente pierde el hilo.',
        ],
      },
    ],
    traza: {
      codigo: `paginas = ["a" * 40, "b" * 40, "c" * 40, "d" * 8]
tope = 20
total = len("".join(paginas)) // 4
if total > tope:
    viejas = paginas[:-2]
    recientes = paginas[-2:]
    nota = "resumen de " + str(len(viejas))
    paginas = [nota] + recientes
print(len(paginas), total)`,
      titulo: 'Encoger un diario',
      notas: {
        1: 'Cuatro páginas de un diario.',
        2: 'El presupuesto: caben 20 tokens.',
        3: 'Pega todo, cuenta las letras y divide entre 4. Sale 32.',
        4: '¿Se pasa del presupuesto? Sí.',
        5: 'Aparta todas menos las dos últimas.',
        6: 'Las dos últimas se quedan enteras.',
        7: 'En un agente de verdad, aquí el modelo escribiría el resumen.',
        8: 'La nueva lista: el resumen delante y lo reciente detrás.',
        9: 'Quedan 3 páginas en vez de 4.',
        fin: 'Fin. Se encogió lo viejo sin tocar lo último.',
      },
    },
    quiz: {
      pregunta: 'Con la lista [1, 2, 3, 4, 5], ¿cuáles son los viejos si conservas 2?',
      expr: '[1, 2, 3, 4, 5][:-2]',
      opciones: ['[1, 2, 3]', '[4, 5]', '[3, 4, 5]'],
      correcta: 0,
      porque: [
        'Eso es. [:-2] es todo menos los dos últimos.',
        'Esos son los recientes: [-2:].',
        'Ahí se cuelan los recientes: solo salen de la lista los dos primeros.',
      ],
    },
    guiado: {
      enunciado: 'Completa: **acortar** encoge unas notas si se pasan, **guardar** las escribe en un archivo y **abrir** las lee (si no hay archivo, devuelve {}). La función **resumir** ya existe.',
      codigo: `import json

def acortar(notas, tope, quedan=2):
    if len("".join(notas)) // ___ <= tope:
        return ___
    viejas = notas[:___quedan]
    recientes = notas[-quedan___]
    return [resumir(viejas)] + recientes

def guardar(agenda, ruta):
    with open(ruta, "___", encoding="utf-8") as f:
        json.___(agenda, f)

def abrir(ruta):
    try:
        with open(ruta, encoding="utf-8") as f:
            return json.___(f)
    except ___:
        return {}`,
      huecos: [
        { ok: ['4'], pista: 'Cuántas letras hay, más o menos, en un token.' },
        { ok: ['notas'], pista: 'Si caben, se devuelven tal cual llegaron.' },
        { ok: ['-'], pista: 'El signo para contar desde el final.' },
        { ok: [':'], pista: 'El signo que dice "desde ahí hasta el final".' },
        { ok: ['w'], pista: 'La letra de "escribir" (write).' },
        { ok: ['dump'], pista: 'La función de json que escribe en un archivo.' },
        { ok: ['load'], pista: 'La función de json que lee de un archivo.' },
        { ok: ['FileNotFoundError'], pista: 'El error de "archivo no encontrado", en inglés y junto.' },
      ],
      comprueba: '(globals().update(resumir=lambda v: "R" + str(len(v))) or True) and acortar(["a" * 40] * 4, 10) == ["R2", "a" * 40, "a" * 40] and acortar(["hola"], 10) == ["hola"] and guardar({"a": 1}, __import__("os").devnull) is None and abrir("no-hay-tal-archivo.json") == {}',
    },
  },

  'ag-6': {
    corto: 'Exámenes y permisos',
    min: 20,
    ejemplos: [
      'evaluar(lambda texto: "son 5", [{"entrada": "2+3", "esperado": "5"}])',
      'evaluar(lambda texto: "no sé", [{"entrada": "2+3", "esperado": "5"}])',
    ],
    video: [
      {
        titulo: 'La idea: un examen para tu agente',
        codigo: `preguntas = [
    {"entrada": "capital de Francia", "esperado": "París"},
    {"entrada": "capital de Italia", "esperado": "Roma"},
]`,
        subtitulos: [
          'Un agente no responde siempre igual: mirar una respuesta a ojo no basta.',
          'Se prepara una lista de casos: qué se le pide y qué esperas ver.',
          'Esos exámenes se llaman evals y se pasan después de cada cambio.',
          'Un criterio sencillo: que lo esperado aparezca dentro de la respuesta.',
        ],
      },
      {
        titulo: 'Poner la nota',
        codigo: `puntos = 0
for pregunta in preguntas:
    respuesta = robot(pregunta["entrada"])
    if pregunta["esperado"] in respuesta:
        puntos += 1

nota = puntos / len(preguntas) * 100`,
        subtitulos: [
          'La función que examina recibe al propio agente como argumento y lo llama.',
          'in pregunta si un texto aparece dentro de otro.',
          'Aciertos entre el total, por 100: el porcentaje.',
          'En el reto, la lista se llama casos.',
        ],
      },
      {
        titulo: 'Quién puede hacer qué',
        codigo: `permitidas = {"mirar_hora", "leer_nota", "tirar_papeles"}
delicadas = {"tirar_papeles"}

# no está en permitidas   ->  NO
# está en delicadas       ->  preguntar a una persona: aprobar(...)
# lo demás                ->  adelante

registrar("negada: formatear")     # apuntar cada decisión`,
        subtitulos: [
          'Una lista de permitidas (allowlist): lo que no está en ella no se ejecuta.',
          'Lo que no se puede deshacer, como borrar, enviar o pagar, lo aprueba una persona.',
          'La aprobación puede ser una función que recibes y que responde True o False.',
          'Cada decisión se apunta en un registro: así luego sabes qué pasó y por qué.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: prohíbes lo que conoces y dejas pasar el resto
if nombre == "borrar_todo":
    return False
return True

# bien: solo pasa lo que está en la lista
if nombre not in permitidas:
    return False`,
        subtitulos: [
          'El error más común: hacer una lista de prohibidas.',
          'Mañana habrá una herramienta nueva y pasará sin que nadie la mire.',
          'Un texto malicioso puede convencer al modelo: el permiso lo decide tu código, no él.',
        ],
      },
    ],
    traza: {
      codigo: `def robot(texto):
    return "La respuesta es 4"

preguntas = [("2+2", "4"), ("3+3", "6")]
puntos = 0
for entrada, esperado in preguntas:
    if esperado in robot(entrada):
        puntos += 1
print(puntos / len(preguntas) * 100)`,
      titulo: 'Examinar a un robot terco',
      notas: {
        4: 'Dos casos: lo que se pregunta y lo que se espera.',
        5: 'Todavía no hay aciertos.',
        6: 'Toma el siguiente caso. Si no quedan, sale.',
        7: '¿Aparece lo esperado en la respuesta del robot?',
        2: 'El robot contesta siempre lo mismo.',
        8: 'Apareció: suma un acierto.',
        9: 'Aciertos entre casos, por 100.',
        fin: 'Fin. Salió 50.0: acertó uno de dos, y el examen lo destapó.',
      },
    },
    quiz: {
      pregunta: '¿Qué nota sacó el robot?',
      expr: 'puntos / len(preguntas) * 100',
      opciones: ['100.0', '50.0', '1'],
      correcta: 1,
      porque: [
        'Contestó "4" a las dos, pero en 3+3 se esperaba "6".',
        'Eso es. Un acierto de dos casos.',
        '1 es el número de aciertos; la nota es el porcentaje.',
      ],
    },
    guiado: {
      enunciado: 'Completa los permisos de un álbum de fotos (**tirar_fotos** necesita aprobación) y su examen.',
      codigo: `permitidas = {"ver_fotos", "contar", "tirar_fotos"}
delicadas = {"tirar_fotos"}
diario = []

def registrar(hecho):
    diario.___(hecho)

def dejar(nombre, aprobar):
    if nombre ___ permitidas:
        registrar("negada: " + nombre)
        return ___
    if nombre in delicadas:
        si = ___(nombre)
        registrar("preguntada: " + nombre)
        return si
    registrar("permitida: " + nombre)
    return True

def puntuar(robot, preguntas):
    puntos = 0
    for p in preguntas:
        if p["esperado"] ___ robot(p["entrada"]):
            puntos += 1
    return puntos / ___(preguntas) * 100`,
      huecos: [
        { ok: ['append'], pista: 'El método que añade al final de una lista.' },
        { ok: ['not in'], pista: 'Dos palabras: "no está en".' },
        { ok: ['False'], pista: 'La respuesta es "no".' },
        { ok: ['aprobar'], pista: 'La función que recibes para preguntar a una persona.' },
        { ok: ['in'], pista: 'La palabra que pregunta si algo aparece dentro.' },
        { ok: ['len'], pista: 'La función que cuenta los casos.' },
      ],
      comprueba: 'dejar("formatear", lambda n: True) is False and dejar("contar", lambda n: False) is True and dejar("tirar_fotos", lambda n: False) is False and len(diario) == 3 and puntuar(lambda t: t, [{"entrada": "ab", "esperado": "a"}, {"entrada": "c", "esperado": "z"}]) == 50',
    },
  },
};
