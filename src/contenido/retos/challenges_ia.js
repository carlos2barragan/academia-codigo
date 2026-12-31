// IA y automatizaciones paso a paso: va justo antes de Agentes de IA.
// Los retos de código se prueban con un "modelo" falso, así que no hace falta clave ni se gasta dinero.

const track = {
  id: 'iabase', name: 'IA y automatizaciones paso a paso', lang: 'python', color: '#FF6B6B',
  blurb: 'Prompts, JSON fiable, reintentos, tu propio harness, permisos, skills, RAG, MCP y automatizaciones.',
  levels: { 1: 'Hablar con un modelo', 2: 'Construir el harness', 3: 'Automatizar en serio', 4: 'RAG, MCP y agentes por dentro' },
};

// Pasa si el texto contiene todas las expresiones (en cualquier orden).
function todas(...ps) { return new RegExp('^' + ps.map((p) => `(?=[\\s\\S]*(?:${p}))`).join(''), 'i'); }

const challenges = [
  {
    id: 'ai-1', track: 'iabase', level: 1, lesson: 'l-ia-llm', title: 'Arregla este prompt',
    lang: 'texto',
    brief: `Este prompt funciona mal: **"resume esto"**. Reescríbelo para un programa que resume reseñas de clientes de una tienda. Debe tener:
- un **rol**,
- la **tarea** concreta,
- el **formato** de salida exacto (JSON con **sentimiento** y **resumen**),
- **un ejemplo** de entrada y salida,
- los datos **delimitados** con una etiqueta, por ejemplo **<resena>**...**</resena>**.`,
    starter: `resume esto
`,
    solution: `Eres un analista de atención al cliente de una tienda online.

Resume la reseña que aparece entre las etiquetas <resena>.
Indica si el sentimiento es positivo, negativo o neutro.

Responde solo con JSON, sin texto antes ni después:
{"sentimiento": "positivo", "resumen": "una frase de menos de 20 palabras"}

Ejemplo:
<resena>El pedido llegó en dos días y la camiseta es de muy buena calidad.</resena>
{"sentimiento": "positivo", "resumen": "Envío rápido y producto de buena calidad"}

<resena>
{texto}
</resena>
`,
    checks: [
      [/\beres\b|act[uú]a como|tu papel/i, 'Un rol', 'Empieza diciendo quién es: "Eres un analista de atención al cliente...".', 2],
      [/rese[ñn]a/i, 'La tarea concreta', 'Di exactamente qué hay que resumir: una reseña de cliente.'],
      [/JSON/i, 'Formato JSON', 'Pide la respuesta solo en JSON.', 2],
      [todas('sentimiento', 'resumen'), 'Las claves pedidas', 'El JSON lleva sentimiento y resumen.', 2],
      [/ejemplo/i, 'Un ejemplo', 'Añade un ejemplo de entrada y de salida buena.', 2],
      [/<resena>[\s\S]*<\/resena>|<rese[ñn]a>[\s\S]*<\/rese[ñn]a>/i, 'Datos delimitados', 'Mete la reseña entre <resena> y </resena>.', 2],
    ],
    hints: ['Piensa en cómo le encargarías la tarea a alguien nuevo que no sabe nada.', 'Los ejemplos son lo que más mejora la respuesta de un modelo.'],
    learn: ['Ingeniería de prompts', 'Ejemplos (few-shot)', 'Delimitadores'],
    search: ['platform.claude.com/docs: prompt engineering overview'],
  },
  {
    id: 'ai-19', track: 'iabase', level: 1, lesson: 'l-ia-prompts', title: 'Un prompt dividido en partes',
    lang: 'texto',
    brief: `Un restaurante usa este prompt para contestar reseñas: **"responde esta reseña bien y sin inventar"**. A veces promete descuentos que no existen.

Reescríbelo dividido en partes. Empieza con el **rol** y después pon cada parte en su etiqueta:
- **<contexto>**: para qué es la respuesta y quién la lee.
- **<resena>**: el hueco donde irá el texto del cliente, escrito **{resena}**.
- **<ejemplos>**: al menos **dos <ejemplo>**, uno de un cliente contento y otro de una queja.
- **<instrucciones>**: los pasos, **numerados**.
- **<limites>**: qué no puede hacer, y qué hacer **si falta un dato**.
- **<formato>**: idioma y largo máximo, con un **número**.

Cierra todas las etiquetas.`,
    starter: `responde esta reseña bien y sin inventar
`,
    solution: `Eres la persona que atiende a los clientes de un restaurante familiar.

<contexto>
La respuesta se publica en internet. La lee quien escribió la reseña y también futuros clientes, así que debe sonar cercana y sincera.
</contexto>

<resena>
{resena}
</resena>

<ejemplos>
<ejemplo>
Reseña: La bandeja paisa, deliciosa. Volveremos.
Respuesta: ¡Qué alegría! Le contaremos a la cocina que les gustó la bandeja. Aquí los esperamos.
</ejemplo>
<ejemplo>
Reseña: Esperamos una hora y la sopa llegó fría.
Respuesta: Lamentamos la espera y que la sopa llegara fría. ¿Nos escribes qué día viniste para revisar qué pasó?
</ejemplo>
</ejemplos>

<instrucciones>
1. Agradece o discúlpate, según la reseña.
2. Menciona un detalle concreto de lo que cuenta el cliente.
3. Termina con una invitación o con una pregunta para resolver el problema.
</instrucciones>

<limites>
No ofrezcas descuentos ni regalos. Si falta un dato, como el día de la visita, pregúntalo; no lo supongas.
</limites>

<formato>
Español, máximo 3 frases, sin emojis.
</formato>
`,
    checks: [
      [/\b(?:eres|act[uú]a como|tu papel)\b/i, 'Empieza con un rol', 'Eres la persona que atiende a los clientes de...'],
      [/<contexto>[\s\S]{20,}?<\/contexto>/i, 'Das contexto', 'Di para qué es la respuesta y quién la lee.', 2],
      [/<rese[ñn]a>\s*\{rese[ñn]a\}\s*<\/rese[ñn]a>/i, 'Separas los datos del cliente', 'Dentro de <resena> va solo {resena}.', 2],
      [/<ejemplos>[\s\S]*?<ejemplo>[\s\S]+?<\/ejemplo>[\s\S]*?<ejemplo>[\s\S]+?<\/ejemplo>[\s\S]*?<\/ejemplos>/i, 'Pones dos ejemplos', 'Uno de un cliente contento y otro de una queja, cada uno en su <ejemplo>.', 2],
      [/<ejemplos>[\s\S]*?(?:lament|disculp|sentimos|perd[oó]n|queja|\bmal\b|p[eé]sim|\bfr[ií][oa]|\btard|demor|\bcrud|\bsuci|\bpeor\b|horrible|decepcion)[\s\S]*?<\/ejemplos>/i, 'Un ejemplo es una queja', 'Enseña qué contestar a alguien molesto: comida fría, mucha espera...', 2],
      [/<instrucciones>[\s\S]*?\b1[.)][\s\S]*?\b2[.)][\s\S]*?<\/instrucciones>/i, 'Numeras los pasos', '1. Agradece o discúlpate. 2. Menciona un detalle.', 2],
      [/<l[ií]mites>(?:(?!<\/l[ií]mites>)[\s\S])*?\b(?:no|nunca|jam[aá]s|prohibido|solo|sin)\b/i, 'Prohíbes lo que no debe hacer', 'No prometas descuentos ni devoluciones.', 2],
      [/<l[ií]mites>[\s\S]*?\b(?:si|cuando|en caso de)\b[\s\S]*?<\/l[ií]mites>/i, 'Dices qué hacer si falta un dato', 'Si falta un dato, pregúntalo. No lo supongas.', 2],
      [/<formato>[\s\S]*?\d[\s\S]*?<\/formato>/i, 'El formato lleva un número', 'Máximo 3 frases.', 2],
    ],
    hints: ['Escribe primero las seis etiquetas vacías, abiertas y cerradas. Después rellénalas.', 'El problema era prometer descuentos: eso va en los límites.', 'En el ejemplo de la queja, enseña cómo preguntar por un dato que falta.'],
    learn: ['Partes de un prompt', 'Etiquetas para separar datos y órdenes', 'Ejemplos variados'],
    search: ['platform.claude.com/docs: prompting best practices', 'few-shot prompting'],
  },
  {
    id: 'ai-20', track: 'iabase', level: 1, lesson: 'l-ia-prompts', title: 'Una plantilla que arma prompts',
    brief: `Tu programa manda el mismo prompt cientos de veces y solo cambian los datos. Vas a armarlo con código.

Escribe dos funciones:
- **seccion(nombre, texto)**: devuelve el texto dentro de su etiqueta, en tres líneas:

~~~
<nombre>
texto
</nombre>
~~~

- **armar_prompt(rol, datos, ejemplos, instrucciones)**: une las partes con **una línea en blanco** entre ellas y en este orden: el rol sin etiqueta, **datos**, **ejemplos** e **instrucciones**.

Reglas:
- **ejemplos** e **instrucciones** son listas de textos. Los ejemplos van uno por línea.
- Las instrucciones van una por línea y numeradas: **1. Lee**, **2. Resume**.
- Si una lista está vacía, su etiqueta **no aparece**.
- En **datos**, cambia cada **<** por **&lt;**, que es la forma de escribir ese símbolo como texto. Así nadie puede cerrar tu etiqueta desde dentro.`,
    starter: `def seccion(nombre, texto):
    pass


def armar_prompt(rol, datos, ejemplos, instrucciones):
    partes = [rol]
    pass
`,
    solution: `def seccion(nombre, texto):
    return f"<{nombre}>\\n{texto}\\n</{nombre}>"


def armar_prompt(rol, datos, ejemplos, instrucciones):
    partes = [rol, seccion("datos", datos.replace("<", "&lt;"))]
    if ejemplos:
        partes.append(seccion("ejemplos", "\\n".join(ejemplos)))
    if instrucciones:
        pasos = [f"{i}. {paso}" for i, paso in enumerate(instrucciones, start=1)]
        partes.append(seccion("instrucciones", "\\n".join(pasos)))
    return "\\n\\n".join(partes)
`,
    checks: [
      [/replace\s*\(\s*["']<["']/, 'Cuidas los datos ajenos', 'datos.replace("<", "&lt;")', 2],
      [/\.join\s*\(|\+=/, 'Unes las partes', '"\\n\\n".join(partes)', 2],
      [/enumerate\s*\(|range\s*\(|\+=\s*1/, 'Numeras las instrucciones', 'enumerate(instrucciones, start=1) empieza en 1.', 2],
      [/\bif\b/, 'Te saltas las listas vacías', 'if ejemplos: solo entra si hay alguno.', 2],
      [/def\s+seccion[\s\S]*seccion\s*\(/, 'Reutilizas seccion', 'partes.append(seccion("ejemplos", ...))'],
    ],
    hints: [
      'Una lista vacía cuenta como False: if ejemplos: ya sirve.',
      'Guarda las partes en una lista y únelas al final con "\\n\\n".join(partes).',
      'enumerate(lista, start=1) da el número y el texto a la vez.',
      'Cambia el < solo en los datos. El resto lo escribes tú.',
    ],
    learn: ['Plantillas de prompts', 'Separar datos y órdenes', 'join y enumerate'],
    search: ['python enumerate start', 'platform.claude.com/docs: prompting best practices'],
  },
  {
    id: 'ai-2', track: 'iabase', level: 1, lesson: 'l-ia-llm', title: '¿Cuánto cuesta tu automatización?',
    brief: `Escribe dos funciones:
- **coste(tokens_entrada, tokens_salida, precio_entrada, precio_salida)**: los precios son **por millón de tokens**. Devuelve el coste de una llamada.
- **coste_mensual(llamadas_dia, tokens_entrada, tokens_salida, precio_entrada, precio_salida)**: el coste de 30 días con esas llamadas diarias.

Ejemplo: coste(1_000_000, 500_000, 3, 15) es 3 + 7.5 = **10.5**.`,
    starter: `def coste(tokens_entrada, tokens_salida, precio_entrada, precio_salida):
    # los precios son por cada millón de tokens
    pass


def coste_mensual(llamadas_dia, tokens_entrada, tokens_salida, precio_entrada, precio_salida):
    # reutiliza coste()
    pass
`,
    solution: `def coste(tokens_entrada, tokens_salida, precio_entrada, precio_salida):
    return tokens_entrada / 1_000_000 * precio_entrada + tokens_salida / 1_000_000 * precio_salida


def coste_mensual(llamadas_dia, tokens_entrada, tokens_salida, precio_entrada, precio_salida):
    return coste(tokens_entrada, tokens_salida, precio_entrada, precio_salida) * llamadas_dia * 30
`,
    checks: [
      [/1_?000_?000|1e6|10\s*\*\*\s*6/, 'Divides por un millón', 'Los precios son por millón de tokens: divide entre 1_000_000.', 2],
      [/coste\s*\(/, 'Reutilizas coste()', 'coste_mensual puede llamar a coste().'],
      [/\*\s*30|30\s*\*/, 'Multiplicas por 30 días', 'Un mes son 30 días.'],
    ],
    hints: ['tokens / 1_000_000 * precio te da el coste de esa parte.', 'Coste mensual = coste de una llamada * llamadas al día * 30.'],
    learn: ['Tokens y precio', 'Calcular el coste antes de automatizar'],
    search: ['anthropic.com/pricing'],
  },
  {
    id: 'ai-3', track: 'iabase', level: 1, lesson: 'l-ia-api', title: 'Leer el JSON que devuelve el modelo',
    brief: `Los modelos a veces añaden texto o comillas invertidas alrededor del JSON. Escribe **extraer_json(texto)** que:
- busque desde el **primer "{"** hasta el **último "}"**,
- lo convierta con **json.loads**,
- devuelva el **diccionario**, o **None** si no hay llaves o el JSON no es válido.

Ejemplo: \`extraer_json('Claro: {"a": 1} ¡listo!')\` devuelve \`{"a": 1}\`.`,
    starter: `import json


def extraer_json(texto):
    # 1. busca el primer { y el último }  (texto.find y texto.rfind)
    # 2. si falta alguno, devuelve None
    # 3. intenta json.loads con lo de en medio; si falla, None
    pass
`,
    solution: `import json


def extraer_json(texto):
    inicio = texto.find("{")
    fin = texto.rfind("}")
    if inicio == -1 or fin < inicio:
        return None
    try:
        return json.loads(texto[inicio:fin + 1])
    except json.JSONDecodeError:
        return None
`,
    checks: [
      [/\.find\(\s*["']\{["']\s*\)|index\(\s*["']\{/, 'Buscas la primera llave', 'texto.find("{")'],
      [/\.rfind\(\s*["']\}["']\s*\)|rindex\(\s*["']\}/, 'Buscas la última llave', 'texto.rfind("}")'],
      [/json\.loads/, 'json.loads', 'Convierte con json.loads.', 2],
      [/except/, 'Controlas el JSON inválido', 'Envuelve json.loads en try/except y devuelve None.', 2],
    ],
    hints: ['find devuelve -1 si no encuentra el carácter.', 'texto[inicio:fin + 1] incluye la última llave.', 'except json.JSONDecodeError: return None'],
    learn: ['Salidas estructuradas', 'Código tolerante a fallos'],
    search: ['docs.python.org/es/3/library/json.html'],
  },
  {
    id: 'ai-4', track: 'iabase', level: 2, lesson: 'l-ia-api', title: 'Validar antes de actuar',
    brief: `El modelo clasifica tickets de soporte en un diccionario. Escribe **validar_ticket(d)** que devuelva una **lista de errores** (vacía si todo está bien):
- **"falta categoria"** si no está, o **"categoria no valida"** si no es una de: envio, devolucion, pago, otro;
- **"falta prioridad"** si no está, o **"prioridad no valida"** si no es un **int** entre **1 y 5**;
- **"falta resumen"** si no está o es un texto vacío (o solo espacios).`,
    starter: `CATEGORIAS = {"envio", "devolucion", "pago", "otro"}


def validar_ticket(d):
    errores = []
    # categoria
    # prioridad (cuidado: True también es un int en Python)
    # resumen
    return errores
`,
    solution: `CATEGORIAS = {"envio", "devolucion", "pago", "otro"}


def validar_ticket(d):
    errores = []

    if "categoria" not in d:
        errores.append("falta categoria")
    elif d["categoria"] not in CATEGORIAS:
        errores.append("categoria no valida")

    if "prioridad" not in d:
        errores.append("falta prioridad")
    else:
        p = d["prioridad"]
        if not isinstance(p, int) or isinstance(p, bool) or not 1 <= p <= 5:
            errores.append("prioridad no valida")

    resumen = d.get("resumen")
    if not isinstance(resumen, str) or not resumen.strip():
        errores.append("falta resumen")

    return errores
`,
    checks: [
      [/not\s+in\s+CATEGORIAS|in\s+CATEGORIAS/, 'Compruebas la categoría', 'd["categoria"] not in CATEGORIAS'],
      [/isinstance\([^)]*int/, 'Compruebas que es un int', 'isinstance(p, int)', 2],
      [/1\s*<=\s*\w+(\[[^\]]+\])?\s*<=\s*5|>=\s*1|<\s*1|>\s*5/, 'Rango 1 a 5', '1 <= p <= 5'],
      [/\.strip\(\)/, 'Resumen no vacío', 'resumen.strip() quita los espacios: si queda vacío, falta.'],
    ],
    hints: ['Usa if / elif: si falta la clave, no compruebes su valor.', 'isinstance(True, int) es True: descarta los bool aparte.', 'd.get("resumen") devuelve None si no existe.'],
    learn: ['Validar salidas del modelo', 'Nunca confiar a ciegas'],
    search: ['"pydantic" validación de datos en Python'],
  },
  {
    id: 'ai-5', track: 'iabase', level: 2, lesson: 'l-ia-api', title: 'Reintentos con espera exponencial',
    brief: `Escribe **con_reintentos(funcion, intentos=4, espera_base=1, dormir=time.sleep)** que:
- llame a **funcion()** y devuelva su resultado si va bien;
- si lanza una excepción, espere **espera_base * 2 ** n** segundos (1, 2, 4...) llamando a **dormir(segundos)** y vuelva a intentarlo;
- tras **intentos** fallos, **vuelva a lanzar** la última excepción;
- **no** espere después del último intento.

El parámetro dormir existe para poder probarlo sin esperar de verdad.`,
    starter: `import time


def con_reintentos(funcion, intentos=4, espera_base=1, dormir=time.sleep):
    # bucle de intentos
    #   try: return funcion()
    #   except: si quedan intentos, dormir(espera); si no, raise
    pass
`,
    solution: `import time


def con_reintentos(funcion, intentos=4, espera_base=1, dormir=time.sleep):
    for n in range(intentos):
        try:
            return funcion()
        except Exception:
            if n == intentos - 1:
                raise
            dormir(espera_base * 2 ** n)
`,
    checks: [
      [/for\s+\w+\s+in\s+range\(\s*intentos\s*\)|while/, 'Un bucle de intentos', 'for n in range(intentos):', 2],
      [/try:[\s\S]*return\s+funcion\(\)/, 'Devuelves si va bien', 'try:\n    return funcion()'],
      [/2\s*\*\*\s*\w+|<<|pow\(\s*2/, 'Espera exponencial', 'espera_base * 2 ** n', 2],
      [/\braise\b/, 'Relanzas el último error', 'En el último intento: raise', 2],
    ],
    hints: ['n va de 0 a intentos-1: la espera es espera_base * 2 ** n.', 'Dentro de except, un raise sin nada vuelve a lanzar la excepción que se está tratando.', 'Comprueba si es el último intento antes de dormir.'],
    learn: ['Backoff exponencial', 'Errores 429 y 5xx'],
    search: ['"exponential backoff and jitter"'],
  },
  {
    id: 'ai-6', track: 'iabase', level: 2, lesson: 'l-ia-harness', title: 'Tu primer harness',
    brief: `Escribe **ejecutar_agente(modelo, herramientas, pregunta, max_pasos=5)**:
- **historial** empieza con \`{"rol": "usuario", "texto": pregunta}\`;
- en cada paso llama a **modelo(historial)**, que devuelve \`{"tipo": "final", "texto": ...}\` o \`{"tipo": "herramienta", "nombre": ..., "entrada": {...}}\`, y añade al historial \`{"rol": "modelo", **decision}\`;
- si es **final**, devuelve su texto;
- si es **herramienta**, ejecuta **herramientas[nombre](**entrada)** y añade \`{"rol": "herramienta", "nombre": nombre, "resultado": resultado}\`. Si la herramienta **no existe** o **lanza una excepción**, el resultado es un texto que empieza por **"Error"** (el agente no se cae);
- si se acaban los pasos, devuelve **"Límite de pasos alcanzado"**.`,
    starter: `def ejecutar_agente(modelo, herramientas, pregunta, max_pasos=5):
    historial = [{"rol": "usuario", "texto": pregunta}]
    for _ in range(max_pasos):
        decision = modelo(historial)
        # 1. añade la decisión al historial
        # 2. si es final, devuelve el texto
        # 3. si es herramienta: ejecútala (con cuidado con los errores) y añade el resultado
    return "Límite de pasos alcanzado"
`,
    solution: `def ejecutar_agente(modelo, herramientas, pregunta, max_pasos=5):
    historial = [{"rol": "usuario", "texto": pregunta}]
    for _ in range(max_pasos):
        decision = modelo(historial)
        historial.append({"rol": "modelo", **decision})

        if decision["tipo"] == "final":
            return decision["texto"]

        nombre = decision["nombre"]
        if nombre not in herramientas:
            resultado = f"Error: no existe la herramienta {nombre}"
        else:
            try:
                resultado = herramientas[nombre](**decision["entrada"])
            except Exception as e:
                resultado = f"Error: {e}"
        historial.append({"rol": "herramienta", "nombre": nombre, "resultado": resultado})

    return "Límite de pasos alcanzado"
`,
    checks: [
      [/historial\.append\(\s*\{\s*["']rol["']\s*:\s*["']modelo["']/, 'Guardas la decisión', 'historial.append({"rol": "modelo", **decision})'],
      [/["']final["']/, 'Detectas el final', 'if decision["tipo"] == "final": return decision["texto"]', 2],
      [/not\s+in\s+herramientas/, 'Herramienta inexistente', 'if nombre not in herramientas: resultado = "Error: ..."', 2],
      [/try:[\s\S]*herramientas\[[\s\S]*except/, 'Errores de la herramienta', 'Envuelve la llamada en try/except y devuelve el error como texto.', 2],
      [/\*\*\s*decision\[\s*["']entrada["']\s*\]|\*\*\s*entrada/, 'Pasas la entrada como argumentos', 'herramientas[nombre](**decision["entrada"])'],
    ],
    hints: ['Los errores vuelven al modelo como texto para que pueda corregirse.', '**diccionario pasa cada clave como argumento con nombre.', 'El bucle for ya pone el límite de pasos.'],
    learn: ['El bucle del agente', 'Herramientas', 'Límite de pasos'],
    search: ['anthropic.com/engineering/building-effective-agents'],
  },
  {
    id: 'ai-7', track: 'iabase', level: 3, lesson: 'l-ia-harness', title: 'Permisos: qué puede ejecutar el agente',
    brief: `Escribe **decidir(comando)**, que devuelve **"denegar"**, **"permitir"** o **"preguntar"**:
1. **"denegar"** si el comando contiene (sin importar mayúsculas) alguno de: **"rm -rf"**, **"sudo"**, **"format "**, **"del /s"**, **"| sh"**, **"| bash"**, **"> /dev/"**. Esto se mira **primero**.
2. **"permitir"** si, quitando espacios a los lados, **es** o **empieza por** (seguido de un espacio) uno de: **"ls"**, **"cat"**, **"git status"**, **"git diff"**, **"git log"**, **"pytest"**.
3. **"preguntar"** en cualquier otro caso.

Ojo: **"lsblk"** no es **"ls"**, y **"git status; rm -rf /"** se deniega.`,
    starter: `PROHIBIDO = ["rm -rf", "sudo", "format ", "del /s", "| sh", "| bash", "> /dev/"]
PERMITIDO = ["ls", "cat", "git status", "git diff", "git log", "pytest"]


def decidir(comando):
    # 1. denegar (primero)
    # 2. permitir: igual o empieza por "permitido + espacio"
    # 3. preguntar
    pass
`,
    solution: `PROHIBIDO = ["rm -rf", "sudo", "format ", "del /s", "| sh", "| bash", "> /dev/"]
PERMITIDO = ["ls", "cat", "git status", "git diff", "git log", "pytest"]


def decidir(comando):
    c = comando.strip().lower()
    if any(p in c for p in PROHIBIDO):
        return "denegar"
    if any(c == p or c.startswith(p + " ") for p in PERMITIDO):
        return "permitir"
    return "preguntar"
`,
    checks: [
      [/\.lower\(\)/, 'Sin importar mayúsculas', 'comando.lower()'],
      [/PROHIBIDO[\s\S]*PERMITIDO|in\s+PROHIBIDO[\s\S]*in\s+PERMITIDO/, 'Denegar va primero', 'Comprueba PROHIBIDO antes que PERMITIDO.', 2],
      [/startswith\(\s*\w+\s*\+\s*["'] ["']\s*\)/, 'Empieza por la orden y un espacio', 'c.startswith(p + " "): así "lsblk" no pasa por "ls".', 2],
      [/["']preguntar["']/, 'Lo desconocido se pregunta', 'Por defecto: "preguntar".'],
    ],
    hints: ['any(p in c for p in PROHIBIDO) dice si aparece alguno.', 'Mira primero lo prohibido: un comando permitido puede llevar algo peligroso detrás.', 'Lo que no conoces, se pregunta: nunca se permite por defecto.'],
    learn: ['Permisos de agentes', 'Listas de permitidos y denegados'],
    search: ['"claude code permissions" docs', 'hermes agent command approval'],
  },
  {
    id: 'ai-8', track: 'iabase', level: 3, lesson: 'l-ia-harness', title: 'Que el contexto no se desborde',
    brief: `Escribe **recortar(historial, max_tokens, contar=lambda m: len(m["texto"]) // 4)** que devuelva un historial nuevo que quepa en **max_tokens**:
- conserva **siempre el primer mensaje** (las instrucciones);
- después, añade los mensajes **más recientes** que quepan, **sin saltarse** ninguno (en cuanto uno no cabe, para);
- devuélvelos **en el orden original**.

contar(mensaje) dice cuántos tokens ocupa un mensaje.`,
    starter: `def recortar(historial, max_tokens, contar=lambda m: len(m["texto"]) // 4):
    if not historial:
        return []
    primero = historial[0]
    usados = contar(primero)
    recientes = []
    # recorre el resto del historial desde el final hacia atrás
    # para en cuanto uno no quepa
    # devuelve [primero] + los recientes en el orden original
`,
    solution: `def recortar(historial, max_tokens, contar=lambda m: len(m["texto"]) // 4):
    if not historial:
        return []
    primero = historial[0]
    usados = contar(primero)
    recientes = []
    for mensaje in reversed(historial[1:]):
        t = contar(mensaje)
        if usados + t > max_tokens:
            break
        recientes.append(mensaje)
        usados += t
    return [primero] + list(reversed(recientes))
`,
    checks: [
      [/reversed\(|\[::-1\]|range\([^)]*-1\s*,\s*0|range\([^)]*-1\s*\)/, 'Recorres desde el final', 'for mensaje in reversed(historial[1:]):', 2],
      [/break/, 'Paras en cuanto no cabe', 'if usados + t > max_tokens: break', 2],
      [/\[\s*primero\s*\]\s*\+/, 'El primero siempre', 'return [primero] + ...'],
    ],
    hints: ['reversed(lista) la recorre al revés sin copiarla.', 'Al final, vuelve a dar la vuelta a los recientes para dejarlos en orden.'],
    learn: ['Ventana de contexto', 'Recorte y resumen del historial'],
    search: ['anthropic.com/engineering/effective-context-engineering-for-ai-agents'],
  },
  {
    id: 'ai-9', track: 'iabase', level: 2, lesson: 'l-ia-hermes', title: 'Escribe una skill',
    lang: 'markdown',
    brief: `Escribe el **SKILL.md** de una skill para Hermes Agent o Claude Code que prepare el **resumen semanal de tus commits**. Debe tener:
- la cabecera entre **---** con **name** (en minúsculas y con guiones) y **description** que diga qué hace y **cuándo usarla**;
- **pasos numerados**, incluido el comando **git log** que usarías;
- qué hacer **si no hay commits**;
- el **formato** de salida.`,
    starter: `---
name:
description:
---

# Resumen semanal de commits

1.
`,
    solution: `---
name: resumen-commits
description: Prepara un resumen de los commits de la última semana en el repositorio actual. Úsala cuando pidan qué he hecho esta semana, el resumen semanal o un informe de avances.
---

# Resumen semanal de commits

1. Ejecuta git log --since="7 days ago" --pretty=format:"%h %ad %s" --date=short en la carpeta del repositorio.
2. Si no hay commits, responde "Esta semana no hay commits en este repositorio." y termina.
3. Agrupa los commits por tema (funcionalidades, correcciones, documentación) según su mensaje.
4. Escribe el resumen con el formato de abajo, en español y sin inventar nada que no esté en los commits.

## Formato

Resumen de la semana (N commits)
- Funcionalidades: ...
- Correcciones: ...
- Documentación: ...
`,
    checks: [
      [/^---\s*\n[\s\S]*?^name:\s*[a-z0-9]+(-[a-z0-9]+)+\s*$/m, 'Nombre en minúsculas con guiones', 'name: resumen-commits', 2],
      [/^description:\s*\S.{25,}/m, 'Descripción', 'description: qué hace y cuándo usarla, en una o dos frases.', 2],
      [/^description:.*(cuando|úsala|usala|si (piden|pregunta))/im, 'Dice cuándo usarla', 'Añade a la description cuándo debe usarla: "Úsala cuando pidan...".', 2],
      [/^\s*2\.\s+\S/m, 'Pasos numerados', 'Escribe los pasos con 1., 2., 3....'],
      [/git\s+log/, 'El comando git log', 'git log --since="7 days ago" ...', 2],
      [/no hay commits|sin commits|ning[uú]n commit/i, 'Caso sin commits', 'Di qué hacer si no hay commits.'],
      [/formato/i, 'Formato de salida', 'Añade una sección con el formato del resumen.'],
    ],
    hints: ['El agente decide con la description si carga la skill: di cuándo usarla.', 'git log --since="7 days ago" muestra los commits de la última semana.', 'Pide que no invente: solo lo que esté en los commits.'],
    learn: ['Skills (SKILL.md)', 'Instrucciones para agentes'],
    search: ['agentskills.io', 'docs.claude.com agent skills'],
  },
  {
    id: 'ai-10', track: 'iabase', level: 3, lesson: 'l-ia-mcp', title: 'Tu propio servidor MCP',
    brief: `Escribe un **servidor MCP** en Python con **MCPServer** (el SDK oficial de MCP, versión 2) llamado **"notas"** con dos herramientas:
- **guardar_nota(texto: str) -> str**: añade el texto a la lista **NOTAS** y devuelve **"Nota guardada"**;
- **buscar_notas(palabra: str) -> str**: devuelve las notas que contienen la palabra (sin importar mayúsculas), una por línea, o **"No hay notas con esa palabra"**.

Cada herramienta con un **docstring** que diga qué hace y cuándo usarla, y al final **mcp.run()**.`,
    starter: `from mcp.server import MCPServer

mcp = MCPServer("notas")
NOTAS = []

# @mcp.tool()
# def guardar_nota(...)

# @mcp.tool()
# def buscar_notas(...)

# arranca el servidor
`,
    solution: `from mcp.server import MCPServer

mcp = MCPServer("notas")
NOTAS = []


@mcp.tool()
def guardar_nota(texto: str) -> str:
    """Guarda una nota. Úsala cuando el usuario pida apuntar o recordar algo."""
    NOTAS.append(texto)
    return "Nota guardada"


@mcp.tool()
def buscar_notas(palabra: str) -> str:
    """Busca notas que contienen una palabra. Úsala cuando pregunten qué apuntaron sobre algo."""
    encontradas = [n for n in NOTAS if palabra.lower() in n.lower()]
    if not encontradas:
        return "No hay notas con esa palabra"
    return "\\n".join(encontradas)


if __name__ == "__main__":
    mcp.run()
`,
    checks: [
      [/MCPServer\(\s*["']notas["']\s*\)/, 'Servidor "notas"', 'mcp = MCPServer("notas")'],
      [/@mcp\.tool\(\)\s*\n(?:async\s+)?def\s+guardar_nota\(\s*texto\s*:\s*str\s*\)/, 'guardar_nota como herramienta', '@mcp.tool()\ndef guardar_nota(texto: str) -> str:', 2],
      [/@mcp\.tool\(\)\s*\n(?:async\s+)?def\s+buscar_notas\(\s*palabra\s*:\s*str\s*\)/, 'buscar_notas como herramienta', '@mcp.tool()\ndef buscar_notas(palabra: str) -> str:', 2],
      [/(?:def\s+\w+\([^)]*\)[^:]*:\s*\n\s+"""[^"]{20,}"""[\s\S]*?){2}/, 'Docstrings que explican', 'Cada herramienta lleva un docstring con qué hace y cuándo usarla: es lo que ve el modelo.', 2],
      [/NOTAS\.append\s*\(/, 'guardar_nota guarda de verdad', 'Añade la nota a la lista: NOTAS.append(texto).', 2],
      [/\bin\s+NOTAS\b/, 'buscar_notas recorre las notas', 'Recorre la lista: [n for n in NOTAS if ...].', 2],
      [/\.lower\(\)/, 'Sin importar mayúsculas', 'palabra.lower() in nota.lower()'],
      [/No hay notas con esa palabra/, 'Mensaje si no hay resultados', 'return "No hay notas con esa palabra"'],
      [/mcp\.run\(\)/, 'Arrancas el servidor', 'mcp.run()'],
    ],
    hints: ['El nombre, los parámetros con tipo y el docstring son la "interfaz" que ve el modelo.', 'Una lista por comprensión filtra: [n for n in NOTAS if ...].'],
    learn: ['Model Context Protocol', 'Diseño de herramientas'],
    search: ['modelcontextprotocol.io/quickstart/server', 'github.com/modelcontextprotocol/python-sdk'],
  },
  {
    id: 'ai-11', track: 'iabase', level: 3, lesson: 'l-ia-automatizar', title: 'Diseña una automatización con IA',
    lang: 'texto',
    brief: `Diseña una automatización que cada mañana lea las **facturas en PDF** que llegan a un email, saque **proveedor, fecha y total**, las apunte en una hoja de cálculo y avise si alguna es rara. Escribe:
- el **disparador**,
- los **pasos**, marcando cuáles hace el **código** y cuáles el **modelo**,
- cómo **validas** lo que extrae el modelo,
- qué pasa si algo **falla** (reintentos, alertas),
- cómo evitas procesar **dos veces** la misma factura,
- dónde hay un **humano** que aprueba,
- cómo controlas el **coste** y qué **permisos** tiene.`,
    starter: `Responde a cada punto del enunciado, uno detrás de otro.

1.
2.
3.
`,
    solution: `Disparador: cada día a las 8:00 con GitHub Actions (schedule) o el Programador de tareas.

Pasos:
1. Leer los emails nuevos con PDF adjunto (API del correo, solo lectura) -> código
2. Saltar los que ya están en la lista de procesados (id del email) -> código
3. Sacar el texto del PDF -> código
4. Extraer proveedor, fecha y total en JSON con una herramienta con esquema -> modelo pequeño
5. Validar el JSON -> código
6. Apuntar la fila en la hoja de cálculo -> código
7. Enviar a Slack el resumen y las facturas raras -> código

Validación: compruebo que están las tres claves, que la fecha es una fecha real, que el total es un número positivo y que coincide con algún importe que aparece en el texto del PDF. Si no, la marco como "revisar a mano".

Si falla: reintentos con espera exponencial (3 intentos) para la API del modelo y del correo. Si sigue fallando, alerta por Slack con el error. Todo queda en un log con tokens y coste.

No repetir: guardo el id de cada email procesado; si se ejecuta dos veces, salta los que ya están (idempotencia).

Humano: las facturas raras (total muy distinto al habitual de ese proveedor, proveedor nuevo o validación fallida) no se pagan solas: una persona las revisa y aprueba en Slack.

Coste y permisos: modelo pequeño, máximo 100 facturas por ejecución y límite de gasto en la consola del proveedor. El agente solo puede leer el correo (no enviar) y solo escribir en esa hoja; las claves están en los Secrets de GitHub.
`,
    checks: [
      [/cada (d[ií]a|mañana)|cron|schedule|programador|a las \d/i, 'Disparador', 'Di cuándo se ejecuta: cada día a las 8 con cron, GitHub Actions...'],
      [todas('c[oó]digo', 'modelo'), 'Código y modelo separados', 'Marca qué pasos hace el código y cuáles el modelo.', 2],
      [/valid|comprueb/i, 'Validación', 'Explica cómo validas lo que extrae el modelo.', 2],
      [/reintent|retry/i, 'Reintentos', 'Reintentos con espera para los errores.'],
      [/alerta|avis|slack|telegram|email/i, 'Alertas', 'Que te llegue un aviso si falla.'],
      [/idempot|ya procesad|dos veces|duplicad|\bids?\b/i, 'No procesar dos veces', 'Guarda los ids procesados para no repetir.', 2],
      [/humano|persona|aprueb|revis/i, 'Humano en el bucle', 'Una persona aprueba lo raro o lo irreversible.', 2],
      [/coste|costo|gasto|l[ií]mite/i, 'Control de coste', 'Modelo pequeño, máximo de llamadas, límite de gasto.'],
      [/permiso|solo (puede )?leer|s[oó]lo lectura|secret/i, 'Permisos mínimos', 'Solo los permisos necesarios y las claves en secretos.'],
    ],
    hints: ['Si puedes dibujar los pasos en un papel, es un flujo fijo: el modelo solo en el paso de extraer.', 'Piensa qué pasa si se ejecuta dos veces o si el modelo se inventa un total.'],
    learn: ['Flujos con IA', 'Fiabilidad', 'Humano en el bucle'],
    search: ['anthropic.com/engineering/building-effective-agents', 'docs.n8n.io'],
  },
];

module.exports = { track, challenges: [...challenges, ...require('./challenges_ia_dentro').challenges] };
