---
id: l-ia-api
grupo: iaauto
min: 13
titulo: Usar un modelo desde tu código: API, JSON fiable y errores
resumen: Llamar a la API desde Python con la clave bien guardada, conseguir respuestas en JSON que tu programa pueda leer, validarlas y aguantar los errores de red y de límite.
practica: ai-3, ai-4, ai-5
objetivos:
- Llamar a la API de un modelo desde Python con la clave en una variable de entorno.
- Pedir JSON, extraerlo de la respuesta y validarlo.
- Reintentar con espera exponencial cuando la API falla o te limita.
- Ahorrar con caché de prompts y procesamiento por lotes.
clave:
- La clave de la API va en una variable de entorno o en .env, nunca en el código ni en Git.
- La respuesta de un modelo es texto: si tu programa la va a usar, pide JSON y valídalo siempre.
- Los errores 429 (demasiadas peticiones) y 5xx (servidor) se reintentan esperando cada vez más.
- Para salidas con estructura fija, una herramienta con esquema es más fiable que pedir JSON en el texto.
---
## Preparar
~~~
pip install anthropic
~~~

Consigue una clave en la consola del proveedor y guárdala en una **variable de entorno**:

~~~
# Windows (PowerShell), para la sesión actual
$env:ANTHROPIC_API_KEY = "sk-ant-..."
~~~

O en un archivo `.env` (que está en el `.gitignore`) y cárgalo con `python-dotenv`. **Nunca** escribas la clave en el código: si la subes a GitHub, en minutos alguien la usará con tu tarjeta.

## Tu primera llamada
~~~
import anthropic

client = anthropic.Anthropic()   # lee ANTHROPIC_API_KEY del entorno

respuesta = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=500,
    system="Eres un tutor de programación. Responde en español y con ejemplos cortos.",
    messages=[{"role": "user", "content": "¿Qué es una lista en Python?"}],
)

print(respuesta.content[0].text)
print(respuesta.usage.input_tokens, respuesta.usage.output_tokens)
~~~

- `model`: qué modelo (mira la lista vigente en la documentación).
- `max_tokens`: el máximo que puede escribir. Si se corta, `stop_reason` vale `"max_tokens"`.
- `system`: las instrucciones generales (rol, reglas, formato).
- `messages`: la conversación, alternando `user` y `assistant`. Para seguir un chat, añades la respuesta y la siguiente pregunta y lo mandas todo otra vez.
- `usage`: los tokens gastados. Guárdalos: así sabes cuánto cuesta tu automatización.

Otros proveedores (OpenAI, Google, OpenRouter, un modelo local con Ollama) tienen APIs muy parecidas: mensajes, modelo, máximo de tokens.

## Respuestas en JSON que tu programa pueda leer
Si pides "responde solo con JSON", casi siempre lo hará. Pero a veces añade una frase delante o lo mete entre tres comillas invertidas. Tu código debe ser tolerante:

1. Busca el primer `{` y el último `}`.
2. Intenta `json.loads` con lo de en medio.
3. Si falla, devuelve `None` y trata el caso (reintentar o avisar).

Y después **valida**: que estén las claves, que los valores tengan sentido (una categoría de la lista, una prioridad entre 1 y 5). Un modelo puede devolver JSON perfecto con una categoría inventada.

## Más fiable: una herramienta con esquema
Para salidas con estructura fija, define una **herramienta** con un JSON Schema y obliga al modelo a usarla con `tool_choice`. Así la API te devuelve los datos ya estructurados:

~~~
herramienta = {
    "name": "guardar_ticket",
    "description": "Guarda la clasificación de un email de soporte.",
    "input_schema": {
        "type": "object",
        "properties": {
            "categoria": {"type": "string", "enum": ["envio", "devolucion", "pago", "otro"]},
            "prioridad": {"type": "integer", "minimum": 1, "maximum": 5},
            "resumen": {"type": "string"},
        },
        "required": ["categoria", "prioridad", "resumen"],
    },
}

r = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=300,
    tools=[herramienta],
    tool_choice={"type": "tool", "name": "guardar_ticket"},
    messages=[{"role": "user", "content": f"<email>{texto}</email>"}],
)
datos = next(b.input for b in r.content if b.type == "tool_use")
~~~

Aun así, valida: el esquema ayuda mucho, pero tu programa es el responsable final.

## Cuando la API falla
| Error | Qué significa | Qué hacer |
| --- | --- | --- |
| 401 | Clave mal puesta | Revisa la variable de entorno; no reintentes |
| 400 | Petición mal hecha | Lee el mensaje; no reintentes |
| 429 | Demasiadas peticiones o tokens por minuto | Espera y reintenta |
| 500, 529 | Problema o saturación del servidor | Espera y reintenta |
| Timeout | La red o el modelo tardan | Reintenta |

**Espera exponencial**: reintenta esperando 1 segundo, luego 2, luego 4... y rinde tras unos pocos intentos. Si muchos programas reintentan a la vez, se añade un poco de azar (**jitter**) para que no vuelvan todos en el mismo segundo. Los SDK oficiales ya reintentan algunos errores solos (`max_retries`), pero en una automatización conviene entender y controlar esto.

## Ahorrar dinero
- **Caché de prompts**: si mandas muchas veces el mismo principio largo (instrucciones, un documento), marcándolo con `cache_control` el proveedor lo cobra mucho más barato en las siguientes llamadas.
- **Lotes (batch)**: si no necesitas la respuesta al momento (clasificar 10.000 emails esta noche), la API de lotes es bastante más barata.
- **Modelo pequeño** para tareas sencillas, y **max_tokens** ajustado.

## Así sí y así no
- **Sí** registra en un log cada llamada: modelo, tokens, tiempo y si la salida fue válida.
- **Sí** pon un límite de gasto en la consola del proveedor.
- **No** uses la salida del modelo sin validar para tocar una base de datos, mandar un email o ejecutar un comando.
- **No** reintentes para siempre: pon un máximo de intentos.
