---
id: l-ag-llm-herramientas
grupo: agentes
min: 11
titulo: Llamar a un LLM y darle herramientas
resumen: Mensajes, system prompt, tokens, y cómo describir una herramienta con JSON Schema para que el modelo la use bien.
practica: ag-1, ag-2
clave:
- Un LLM recibe una lista de mensajes con roles (user, assistant) y un system prompt, y devuelve texto.
- La clave de API va en una variable de entorno, nunca en el código.
- Una herramienta es un nombre, una descripción clara y un esquema JSON de sus entradas.
- El modelo no ejecuta la herramienta: pide usarla y tú la ejecutas.
---
Un **LLM** (modelo de lenguaje grande) predice texto. Le envías una conversación y te devuelve la continuación. Todo lo demás (agentes, RAG, asistentes) se construye sobre esa llamada.

## Anatomía de una llamada
Con el SDK de Anthropic en Python:

~~~
import anthropic

client = anthropic.Anthropic()      # lee ANTHROPIC_API_KEY del entorno

respuesta = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=500,
    system="Eres un tutor de programación. Responde breve y con un ejemplo.",
    messages=[
        {"role": "user", "content": "¿Qué es una función?"}
    ],
)
print(respuesta.content[0].text)
~~~

Piezas:
- **system**: instrucciones permanentes sobre cómo comportarse. Se pasa aparte, no como un mensaje más.
- **messages**: la conversación, alternando `user` y `assistant`. El modelo **no recuerda nada** entre llamadas: tú reenvías el historial cada vez.
- **max_tokens**: tope de la respuesta.
- **respuesta.content**: lista de bloques. El texto está en los bloques de tipo `text`.

### Tokens y contexto
Un **token** es un trozo de texto (en español, aproximadamente 3 o 4 caracteres). Se paga por token de entrada y salida, y hay una **ventana de contexto**: el máximo que cabe entre lo que envías y lo que recibes. Más historial, más coste y más latencia.

### Variables de entorno
La clave de API es una contraseña. Se lee del entorno (`os.environ["ANTHROPIC_API_KEY"]`), nunca se escribe en el código ni se sube a Git.

Parámetros que conviene conocer: `temperature` (más bajo = más predecible) y el *streaming* para ir mostrando la respuesta mientras se genera.

## Herramientas (tool use)
Un modelo solo sabe escribir texto. Para que **actúe** (consultar el clima, leer un archivo, llamar a tu API) le describes funciones disponibles. El modelo decide cuándo usarlas y con qué argumentos.

Una herramienta se define con tres campos:

~~~
herramienta = {
    "name": "buscar_libro",
    "description": "Busca un libro por título y devuelve su autor y precio. "
                   "Úsala cuando el usuario pregunte por un libro concreto.",
    "input_schema": {
        "type": "object",
        "properties": {
            "titulo": {"type": "string", "description": "Título del libro"},
            "formato": {"type": "string", "enum": ["papel", "digital"]},
        },
        "required": ["titulo"],
    },
}
~~~

- **name**: identificador sin espacios.
- **description**: lo más importante. El modelo elige la herramienta leyéndola; explica qué hace **y cuándo usarla**.
- **input_schema**: un esquema JSON (JSON Schema, en json-schema.org). Define propiedades, tipos, cuáles son obligatorias (`required`) y valores permitidos (`enum`).

Se la entregas con `tools=[herramienta]` en la llamada. Cuando el modelo quiere usarla, la respuesta trae un bloque `tool_use` con el nombre y los argumentos, y `stop_reason == "tool_use"`.

### Diseño de buenas herramientas
- **Pocas y claras**: veinte herramientas parecidas confunden al modelo.
- **Descripciones con verbos y contexto**, no solo el nombre.
- **Errores que enseñen**: si falla, devuelve "la ciudad 'Lmia' no existe, ¿quisiste decir 'Lima'?" y no "error 500". El modelo puede corregirse.
- **Entradas simples**: tipos básicos y `enum` donde haya opciones fijas.

Importante: el modelo **nunca ejecuta** la herramienta. Solo pide usarla; tu código la ejecuta y le devuelve el resultado. Eso lo verás en la siguiente lección.
