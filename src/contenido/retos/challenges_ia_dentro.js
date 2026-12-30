// Nivel 4 de IA y automatizaciones: RAG, contexto, MCP, enrutado, modelos y medición por dentro.
// Todo es Python normal: ni red, ni claves, ni modelos de verdad.

const reto = (id, lesson, title, resto) => ({ id, track: 'iabase', level: 4, lesson, title, ...resto });

const challenges = [
  reto('ai-12', 'l-ia-rag', 'RAG: mezclar dos buscadores', {
    brief: `Tienes dos buscadores: uno por palabras y otro por significado. Cada uno devuelve una lista de documentos, del mejor al peor. Escribe **fusionar(listas, k=60)** para mezclarlas con **RRF**:

- Un documento suma **1 / (k + puesto)** por cada lista en la que aparece. El primer puesto es el **1**.
- Devuelve los documentos **sin repetir**, del que tiene más puntos al que tiene menos.
- Si dos empatan, van por **orden alfabético**.

Ejemplo: fusionar([["a", "b"], ["b", "c"]]) devuelve ["b", "a", "c"].`,
    starter: `def fusionar(listas, k=60):
    puntos = {}
    # suma los puntos de cada documento según su puesto
    return []
`,
    solution: `def fusionar(listas, k=60):
    puntos = {}
    for lista in listas:
        for puesto, doc in enumerate(lista, start=1):
            puntos[doc] = puntos.get(doc, 0) + 1 / (k + puesto)
    return sorted(puntos, key=lambda doc: (-puntos[doc], doc))
`,
    checks: [
      [/enumerate\s*\([^)]*(?:start\s*=\s*1|,\s*1)\s*\)|\+\s*1\b/, 'El primer puesto es el 1', 'enumerate(lista, start=1)', 2],
      [/1(?:\.0)?\s*\/\s*\(?\s*(?:k\s*\+|\w+\s*\+[^)]*\bk\b)/, 'Usas la fórmula 1 / (k + puesto)', 'Los paréntesis importan: 1 / (k + puesto).', 2],
      [/\.get\s*\(|defaultdict|Counter|not\s+in\s+puntos|\bin\s+puntos/, 'Sumas a lo que ya tenía', 'puntos[doc] = puntos.get(doc, 0) + ...', 2],
      [/sorted\s*\(|\.sort\s*\(/, 'Ordenas por puntos y nombre', 'sorted(puntos, key=lambda doc: (-puntos[doc], doc))', 2],
    ],
    hints: [
      'enumerate(lista, start=1) te da el puesto y el documento a la vez.',
      'puntos.get(doc, 0) vale 0 la primera vez que ves un documento.',
      'Para ordenar por dos cosas, la clave es una pareja: (-puntos[doc], doc).',
    ],
    learn: ['Búsqueda híbrida', 'RRF', 'Ordenar por dos criterios'],
    search: ['Reciprocal Rank Fusion', 'python.org sorted key'],
  }),
  reto('ai-13', 'l-ia-rag', 'RAG: contestar con fuentes o callar', {
    brief: `El buscador ya encontró trozos. Escribe **preparar_prompt(pregunta, trozos, minimo=0.5, maximo=3)**.

Cada trozo es así: {"fuente": "envios.md", "texto": "Tarda 2 días.", "nota": 0.8}

1. Quédate solo con los que tienen **nota** igual o mayor que **minimo**.
2. Ordénalos de **mayor a menor nota** y coge como mucho **maximo**.
3. Si no queda ninguno, devuelve **None**: así no llamas al modelo para nada.
4. Si queda alguno, devuelve un texto con estas líneas:

Responde solo con las fuentes y cita su número. Si no está, di "No lo sé".
[1] envios.md: Tarda 2 días.
[2] ...
Pregunta: ¿Cuánto tarda?`,
    starter: `REGLA = 'Responde solo con las fuentes y cita su número. Si no está, di "No lo sé".'

def preparar_prompt(pregunta, trozos, minimo=0.5, maximo=3):
    # 1 y 2. filtra, ordena y recorta
    # 3. sin trozos, None
    # 4. une las líneas
    return None
`,
    solution: `REGLA = 'Responde solo con las fuentes y cita su número. Si no está, di "No lo sé".'

def preparar_prompt(pregunta, trozos, minimo=0.5, maximo=3):
    buenos = [t for t in trozos if t["nota"] >= minimo]
    buenos = sorted(buenos, key=lambda t: t["nota"], reverse=True)[:maximo]
    if not buenos:
        return None
    lineas = [REGLA]
    for numero, t in enumerate(buenos, start=1):
        lineas.append(f"[{numero}] {t['fuente']}: {t['texto']}")
    lineas.append(f"Pregunta: {pregunta}")
    return "\\n".join(lineas)
`,
    checks: [
      [/["']nota["']\s*\]\s*>=\s*minimo|minimo\s*<=/, 'Descartas los trozos flojos', 'if t["nota"] >= minimo', 2],
      [/(?:sorted|\.sort)\s*\([\s\S]*?(?:reverse\s*=\s*True|-\s*\w+\s*\[)/, 'Los mejores van primero', 'sorted(..., key=lambda t: t["nota"], reverse=True)', 2],
      [/:\s*maximo\s*\]/, 'Pones un tope de trozos', 'lista[:maximo], después de ordenar.', 2],
      [/return\s+None/, 'Sin fuentes, no hay prompt', 'if not buenos: return None', 3],
      [/Pregunta:/, 'La pregunta va al final', 'lineas.append(f"Pregunta: {pregunta}")'],
    ],
    hints: [
      'Una lista por comprensión filtra: [t for t in trozos if ...].',
      'Primero ordena y después recorta con [:maximo]. Al revés, puedes perder el mejor.',
      'Guarda las líneas en una lista y únelas al final con "\\n".join(lineas).',
    ],
    learn: ['Prompt con fuentes', 'Umbral de parecido', 'Saber decir "no lo sé"'],
    search: ['RAG grounding citations', 'python.org str.join'],
  }),
  reto('ai-14', 'l-ia-contexto', 'Contexto: cargar solo las skills que se usan', {
    brief: `Un harness tiene muchas skills. Si las mete enteras, llena el contexto. Escribe **armar_contexto(skills, activas)**.

**skills** es un diccionario: {"facturas": {"descripcion": "Revisa facturas.", "cuerpo": "1. Suma las líneas."}}
**activas** es la lista de nombres que hacen falta ahora.

Devuelve un texto con:
1. Una línea por **cada** skill, en el orden del diccionario: **- facturas: Revisa facturas.**
2. Después, por cada skill activa, dos líneas: **## facturas** y su cuerpo.

Si una activa **no existe**, sáltala. Si está **repetida**, cárgala una sola vez.`,
    starter: `def armar_contexto(skills, activas):
    lineas = []
    # 1. el índice: todas las skills, solo nombre y descripción
    # 2. el cuerpo de las activas
    return "\\n".join(lineas)
`,
    solution: `def armar_contexto(skills, activas):
    lineas = []
    for nombre, skill in skills.items():
        lineas.append(f"- {nombre}: {skill['descripcion']}")
    cargadas = set()
    for nombre in activas:
        if nombre not in skills or nombre in cargadas:
            continue
        cargadas.add(nombre)
        lineas.append(f"## {nombre}")
        lineas.append(skills[nombre]["cuerpo"])
    return "\\n".join(lineas)
`,
    checks: [
      [/\[\s*["']descripcion["']\s*\]/, 'El índice lleva la descripción', "skill['descripcion']", 2],
      [/for\s+\w+\s+in\s+(?:activas|dict\.fromkeys\s*\(\s*activas)/, 'Recorres solo las activas', 'for nombre in activas:', 2],
      [/\[\s*["']cuerpo["']\s*\]/, 'Cargas el cuerpo de las activas', 'skills[nombre]["cuerpo"], dentro del segundo bucle.', 2],
      [/(?:not\s+)?in\s+skills\b|skills\.get\s*\(/, 'Compruebas que la skill existe', 'if nombre not in skills: continue', 2],
    ],
    hints: [
      'Son dos bucles, uno detrás de otro: el índice y los cuerpos.',
      'skills.items() te da el nombre y sus datos a la vez.',
      'Apunta en un set() las que ya cargaste y usa continue para saltar.',
    ],
    learn: ['Divulgación progresiva', 'Ventana de contexto', 'Skills'],
    search: ['agentskills.io', 'python.org set'],
  }),
  reto('ai-15', 'l-ia-mcp-dentro', 'MCP por dentro: contestar los mensajes', {
    brief: `Escribe el corazón de un servidor MCP: **atender(mensaje, herramientas)** recibe un mensaje JSON-RPC (un diccionario) y devuelve la respuesta.

**herramientas** es así: {"sumar": {"descripcion": "Suma dos números.", "esquema": {...}, "funcion": sumar}}

- **tools/list** → result: {"resultType": "complete", "tools": [{"name", "description", "inputSchema"}]}
- **tools/call** → ejecuta la función con **params["arguments"]** (si no viene, sin argumentos). result: {"resultType": "complete", "content": [{"type": "text", "text": str(lo que devolvió)}], "isError": False}
- Si la función **falla**, el mismo result con el texto del error e **isError: True**.
- Herramienta que no existe → error: {"code": -32602, "message": ...}
- Otro método → error: {"code": -32601, "message": ...}

Toda respuesta lleva **jsonrpc: "2.0"** y el mismo **id** del mensaje. Es una versión reducida: un servidor real también revisa la versión que llega en _meta, y en tools/list añade **ttlMs** y **cacheScope**. Si los pones, no pasa nada.`,
    starter: `def atender(mensaje, herramientas):
    respuesta = {"jsonrpc": "2.0", "id": mensaje["id"]}
    metodo = mensaje["method"]
    # tools/list, tools/call y lo desconocido
    return respuesta
`,
    solution: `def atender(mensaje, herramientas):
    respuesta = {"jsonrpc": "2.0", "id": mensaje["id"]}
    metodo = mensaje["method"]

    if metodo == "tools/list":
        lista = [
            {"name": nombre, "description": h["descripcion"], "inputSchema": h["esquema"]}
            for nombre, h in herramientas.items()
        ]
        respuesta["result"] = {"resultType": "complete", "tools": lista}
        return respuesta

    if metodo != "tools/call":
        respuesta["error"] = {"code": -32601, "message": f"No existe el método {metodo}"}
        return respuesta

    params = mensaje["params"]
    nombre = params["name"]
    if nombre not in herramientas:
        respuesta["error"] = {"code": -32602, "message": f"No existe la herramienta {nombre}"}
        return respuesta

    try:
        texto = str(herramientas[nombre]["funcion"](**params.get("arguments", {})))
        fallo = False
    except Exception as e:
        texto = str(e)
        fallo = True
    respuesta["result"] = {
        "resultType": "complete",
        "content": [{"type": "text", "text": texto}],
        "isError": fallo,
    }
    return respuesta
`,
    checks: [
      [/["']tools\/list["']/, 'Contestas a tools/list', 'if metodo == "tools/list":', 2],
      [/["']inputSchema["']/, 'Enseñas el esquema de cada herramienta', '"inputSchema": h["esquema"]'],
      [/\(\s*\*\*/, 'Repartes los argumentos', 'funcion(**argumentos)', 2],
      [/try\s*:[\s\S]*except/, 'Un fallo no tumba el servidor', 'Ejecuta la función dentro de try y contesta en except.', 3],
      [/["']isError["']/, 'Dices si la herramienta falló', '"isError": True cuando hay excepción.', 2],
      [/-32602/, 'Herramienta desconocida: -32602', 'respuesta["error"] = {"code": -32602, "message": ...}'],
      [/-32601/, 'Método desconocido: -32601', 'respuesta["error"] = {"code": -32601, "message": ...}'],
    ],
    hints: [
      'Resuelve un caso cada vez: primero tools/list, luego el método desconocido y al final tools/call.',
      'funcion(**argumentos) reparte un diccionario en parámetros con nombre.',
      'Una respuesta lleva result o error, nunca los dos. Que la herramienta falle es un result con isError en True.',
    ],
    learn: ['JSON-RPC', 'tools/list y tools/call', 'Error del protocolo y error de la herramienta'],
    search: ['modelcontextprotocol.io/specification', 'jsonrpc.org/specification'],
  }),
  reto('ai-16', 'l-ia-patrones', 'Enrutador: que cada mensaje llegue a su sitio', {
    brief: `Un modelo clasifica mensajes de clientes y tu código los manda al flujo correcto. Escribe **enrutar(texto, clasificar, flujos)**.

- **clasificar(texto)** hace de modelo y devuelve una etiqueta, a veces sucia: " Factura\\n".
- **flujos** es un diccionario de etiqueta a función. Siempre incluye **"humano"**.

1. Llama a clasificar **una sola vez** y limpia la etiqueta: sin espacios alrededor y en minúsculas.
2. Si la etiqueta no está en flujos, usa **"humano"**.
3. Si clasificar **falla** con una excepción, usa también **"humano"**.
4. Devuelve la pareja **(etiqueta usada, resultado del flujo)**. El flujo recibe el texto original.

Si falla el **flujo**, deja salir su error: no lo escondas.`,
    starter: `def enrutar(texto, clasificar, flujos):
    etiqueta = clasificar(texto)
    # limpia, comprueba y elige el flujo
    return etiqueta, flujos[etiqueta](texto)
`,
    solution: `def enrutar(texto, clasificar, flujos):
    try:
        etiqueta = clasificar(texto).strip().lower()
    except Exception:
        etiqueta = "humano"
    if etiqueta not in flujos:
        etiqueta = "humano"
    return etiqueta, flujos[etiqueta](texto)
`,
    checks: [
      [/\.strip\s*\(\s*\)/, 'Quitas los espacios', 'clasificar(texto).strip()', 2],
      [/\.(?:lower|casefold)\s*\(\s*\)/, 'Pasas a minúsculas', '.strip().lower()', 2],
      [/try\s*:[\s\S]*except/, 'Sigues si el modelo falla', 'try alrededor de clasificar, y en except eliges "humano".', 2],
      [/(?:not\s+)?in\s+flujos\b|flujos\.get\s*\(/, 'Compruebas la etiqueta en tu lista', 'if etiqueta not in flujos:', 3],
      [/["']humano["']/, 'Hay una salida por defecto', 'etiqueta = "humano"', 2],
    ],
    hints: [
      '.strip() quita espacios y saltos de línea; .lower() pasa a minúsculas. Se pueden encadenar.',
      'Dentro del try va solo la clasificación. El flujo se ejecuta fuera.',
      'if etiqueta not in flujos: etiqueta = "humano"',
    ],
    learn: ['Patrón enrutador', 'Salida por defecto', 'No fiarse del texto del modelo'],
    search: ['anthropic.com/engineering/building-effective-agents', 'python.org try except'],
  }),
  reto('ai-17', 'l-ia-modelos', '¿Cabe este modelo en tu tarjeta?', {
    brief: `Quieres ejecutar un modelo en tu ordenador. Escribe dos funciones:

**memoria_gb(miles_de_millones, bits)** calcula la memoria aproximada:
miles_de_millones × bits ÷ 8 × 1.2, redondeada a **1 decimal**.

**mejor_version(miles_de_millones, gb_libres)** prueba con **16, 8 y 4 bits**, en ese orden, y devuelve los bits de la primera que **cabe** (memoria menor o igual que gb_libres). Si no cabe ninguna, devuelve **None**.

Ejemplo: un modelo de 8 mil millones a 4 bits ocupa 4.8 GB.`,
    starter: `def memoria_gb(miles_de_millones, bits):
    return 0


def mejor_version(miles_de_millones, gb_libres):
    return None
`,
    solution: `def memoria_gb(miles_de_millones, bits):
    return round(miles_de_millones * bits / 8 * 1.2, 1)


def mejor_version(miles_de_millones, gb_libres):
    for bits in (16, 8, 4):
        if memoria_gb(miles_de_millones, bits) <= gb_libres:
            return bits
    return None
`,
    checks: [
      [/\/\s*8\b/, 'Pasas de bits a bytes', 'Divide entre 8.', 2],
      [/1\.2\b/, 'Añades el margen', 'Multiplica por 1.2.'],
      [/round\s*\(/, 'Redondeas a un decimal', 'round(numero, 1)'],
      [/for\s+\w+\s+in\s*[\(\[]?\s*16\s*,\s*8\s*,\s*4/, 'Pruebas de más a menos bits', 'for bits in (16, 8, 4):', 2],
      [/<=\s*gb_libres|gb_libres\s*>=/, 'Si cabe justo, vale', 'memoria_gb(...) <= gb_libres', 2],
    ],
    hints: [
      'Un byte son 8 bits: por eso se divide entre 8.',
      'round(numero, 1) deja un decimal.',
      'Recorre (16, 8, 4) y haz return en cuanto una quepa. El return None va fuera del bucle.',
    ],
    learn: ['Parámetros y bits', 'Cuantización', 'Modelos locales'],
    search: ['LLM quantization explained', 'ollama.com/library'],
  }),
  reto('ai-18', 'l-ia-medir', '¿Encuentra tu RAG lo que debe?', {
    brief: `Mide un buscador con un examen de casos fijos. Escribe **medir(casos, buscar, k=3)**.

- Cada caso es {"pregunta": "...", "esperado": "envios.md"}.
- **buscar(pregunta)** devuelve una lista de documentos, del mejor al peor.
- Cada pregunta tiene un solo documento bueno. Un caso **acierta** si el esperado está entre los **k primeros**.

Devuelve la pareja **(recall, fallos)**:
- **recall**: aciertos ÷ total, redondeado a **2 decimales**. Sin casos, **0.0**.
- **fallos**: la lista de preguntas que fallaron, en su orden.

Si **buscar** lanza una excepción, ese caso cuenta como fallo y el examen sigue.`,
    starter: `def medir(casos, buscar, k=3):
    aciertos = 0
    fallos = []
    # recorre los casos
    return 0.0, fallos
`,
    solution: `def medir(casos, buscar, k=3):
    if not casos:
        return 0.0, []
    aciertos = 0
    fallos = []
    for caso in casos:
        try:
            encontrados = buscar(caso["pregunta"])[:k]
        except Exception:
            encontrados = []
        if caso["esperado"] in encontrados:
            aciertos += 1
        else:
            fallos.append(caso["pregunta"])
    return round(aciertos / len(casos), 2), fallos
`,
    checks: [
      [/\[\s*(?:0\s*)?:\s*k\s*\]/, 'Miras solo los k primeros', 'buscar(...)[:k]', 3],
      [/not\s+casos\b|len\s*\(\s*casos\s*\)\s*==\s*0|casos\s*==\s*\[\]|if\s+casos\b/, 'Compruebas si no hay casos', 'if not casos: return 0.0, []', 2],
      [/try\s*:[\s\S]*except/, 'Un caso roto no detiene el examen', 'Llama a buscar dentro de try.', 2],
      [/fallos\.append\s*\(/, 'Apuntas las preguntas que fallan', 'fallos.append(caso["pregunta"])', 2],
      [/round\s*\([\s\S]*,\s*2\s*\)/, 'Redondeas a 2 decimales', 'round(aciertos / len(casos), 2)'],
    ],
    hints: [
      'lista[:k] coge los k primeros, y no falla si hay menos.',
      'Si buscar falla, haz como si no hubiera encontrado nada: una lista vacía.',
      'Mira si no hay casos lo primero: dividir entre cero da error.',
    ],
    learn: ['Recall en k', 'Evals', 'Un fallo no detiene el examen'],
    search: ['recall at k retrieval', 'python.org slicing'],
  }),
];

module.exports = { challenges };
