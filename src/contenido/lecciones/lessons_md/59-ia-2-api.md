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
- Para salidas con estructura fija, usa salidas estructuradas (un JSON Schema en `output_config`) y valida el resultado.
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
    max_tokens=4000,
    system="Eres un tutor de programación. Responde en español y con ejemplos cortos.",
    messages=[{"role": "user", "content": "¿Qué es una lista en Python?"}],
)

# La respuesta es una lista de bloques. Los modelos actuales a veces "piensan" antes de
# contestar y el primer bloque es de tipo "thinking" (sin .text): quédate con los de tipo "text".
texto = "".join(b.text for b in respuesta.content if b.type == "text")
print(texto)
print(respuesta.usage.input_tokens, respuesta.usage.output_tokens)
~~~

- `model`: qué modelo (mira la lista vigente en la documentación).
- `max_tokens`: el máximo que puede escribir, **contando lo que piensa** antes de responder. Si se queda corto, la respuesta sale cortada y `stop_reason` vale `"max_tokens"`: no lo pongas muy bajo.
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

## Más fiable: salidas estructuradas
Para salidas con estructura fija, pásale a la API un **JSON Schema** en `output_config`. Si la respuesta termina con normalidad, es un JSON que cumple el esquema:

~~~
import json

esquema = {
    "type": "object",
    "properties": {
        "categoria": {"type": "string", "enum": ["envio", "devolucion", "pago", "otro"]},
        "prioridad": {"type": "integer"},
        "resumen": {"type": "string"},
    },
    "required": ["categoria", "prioridad", "resumen"],
    "additionalProperties": False,
}

email = "Mi pedido lleva dos semanas sin llegar"

r = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=4000,
    output_config={"format": {"type": "json_schema", "schema": esquema}},
    messages=[{"role": "user", "content": f"Clasifica este email de soporte:\n<email>{email}</email>"}],
)
# Si se cortó ("max_tokens") o el modelo se negó ("refusal"), puede que no cumpla el esquema.
if r.stop_reason != "end_turn":
    raise RuntimeError(f"Respuesta incompleta: {r.stop_reason}")
datos = json.loads(next(b.text for b in r.content if b.type == "text"))
~~~

Con Pydantic es aún más cómodo: `client.messages.parse(..., output_format=MiModelo)` y lees `r.parsed_output`, ya validado.

Antes se hacía obligando al modelo a usar una herramienta con `tool_choice={"type": "tool", ...}`. **En Claude Sonnet 5.5 eso da error 400**: si usas herramientas, deja `tool_choice` en automático, di en el prompt qué herramienta usar y marca la herramienta con `"strict": True` para que sus argumentos cumplan el esquema.

Aun así, valida lo que no cabe en un esquema (que la prioridad esté entre 1 y 5, que el resumen tenga sentido) y compara los valores de `enum` sin distinguir mayúsculas: el esquema ayuda mucho, pero tu programa es el responsable final.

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
- **Modelo pequeño** para tareas sencillas, y un **max_tokens** que deje sitio al pensamiento sin sobrar demasiado.

## Así sí y así no
- **Sí** registra en un log cada llamada: modelo, tokens, tiempo y si la salida fue válida.
- **Sí** pon un límite de gasto en la consola del proveedor.
- **No** uses la salida del modelo sin validar para tocar una base de datos, mandar un email o ejecutar un comando.
- **No** reintentes para siempre: pon un máximo de intentos.
