// IA y automatizaciones paso a paso: va justo antes de Agentes de IA.
// Los retos de código se prueban con un "modelo" falso, así que no hace falta clave ni se gasta dinero.

const track = {
  id: 'iabase', name: 'IA y automatizaciones paso a paso', lang: 'python', color: '#FF6B6B',
  blurb: 'Prompts, JSON fiable, reintentos, tu propio harness, permisos, skills, MCP y automatizaciones.',
  levels: { 1: 'Hablar con un modelo', 2: 'Construir el harness', 3: 'Automatizar en serio' },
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
    search: ['docs.anthropic.com prompt engineering overview'],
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
];

module.exports = { track, challenges };
