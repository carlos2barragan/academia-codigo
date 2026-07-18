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
};
