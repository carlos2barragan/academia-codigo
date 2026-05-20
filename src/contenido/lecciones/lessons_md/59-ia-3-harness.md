---
id: l-ia-harness
grupo: iaauto
min: 15
titulo: Qué es un harness y cómo construir el tuyo
resumen: El modelo es el motor y el arnés es el coche. Las piezas de un harness (bucle, herramientas, permisos, contexto, memoria, skills, subagentes, logs) y un mini harness en Python escrito por ti.
practica: ai-6, ai-7, ai-8
objetivos:
- Explicar qué es un agente y qué es un harness, y por qué el harness importa tanto como el modelo.
- Conocer las piezas de un harness profesional.
- Escribir un bucle de agente con herramientas, límite de pasos y registro.
- Añadir permisos y recorte de contexto.
clave:
- Agente = modelo + herramientas + bucle: el modelo decide, el harness ejecuta y le devuelve el resultado.
- El harness pone los límites: qué herramientas hay, qué necesita permiso, cuántos pasos y cuánto dinero.
- Todo lo que el modelo sabe en cada paso es lo que el harness mete en el contexto.
- Claude Code, Hermes Agent, Codex u OpenClaw son harnesses: el mismo modelo rinde distinto según el arnés.
---
## Agente: modelo, herramientas y bucle
Un modelo solo escribe texto. Un **agente** es un modelo al que dejas **actuar**:

1. Le das una tarea y una lista de **herramientas** (leer un archivo, buscar en internet, ejecutar un comando, llamar a tu API).
2. El modelo responde: "quiero usar la herramienta X con estos datos".
3. **Tu programa** ejecuta la herramienta y le devuelve el resultado.
4. El modelo decide el siguiente paso con esa información. Y así hasta que dice "he terminado".

El programa que hace los pasos 3 y 4, y todo lo que hay alrededor, es el **harness** (arnés).

## El modelo es el motor; el harness, el coche
Un motor potente sin volante, frenos ni cinturones no te lleva a ningún sitio de forma segura. El harness es todo lo demás:

| Pieza | Qué hace |
| --- | --- |
| **Bucle** | Llama al modelo, ejecuta las herramientas que pide, devuelve resultados, repite |
| **Herramientas** | Lo que el agente puede hacer. Pocas, claras y con errores útiles |
| **Permisos** | Qué se hace solo, qué necesita que un humano diga que sí y qué está prohibido |
| **Contexto** | Qué ve el modelo en cada paso: instrucciones, historial, resultados. Se recorta o resume cuando crece |
| **Memoria** | Lo que se guarda entre sesiones (archivos como MEMORY.md o CLAUDE.md, una base de datos) |
| **Skills** | Instrucciones guardadas para tareas repetidas, que se cargan solo cuando hacen falta |
| **Subagentes** | Agentes hijos para trabajos en paralelo o para no llenar el contexto del principal |
| **Límites** | Máximo de pasos, de tiempo y de dinero |
| **Logs y trazas** | Qué hizo, con qué herramienta, cuánto costó: para depurar y mejorar |
| **Sandbox** | Dónde se ejecutan los comandos: tu PC, un contenedor Docker, una máquina remota |

Por eso el mismo modelo funciona mucho mejor en un buen harness que en uno malo. Y por eso "construir agentes" en el trabajo es, sobre todo, **construir y ajustar harnesses**.

## Harnesses que vas a encontrarte
| Harness | De quién | Para qué |
| --- | --- | --- |
| **Claude Code** | Anthropic | Agente de programación en la terminal y el editor; CLAUDE.md, skills, hooks, MCP, subagentes |
| **Claude Agent SDK** | Anthropic | El harness de Claude Code como librería, para construir tus propios agentes |
| **Hermes Agent** | Nous Research | Agente personal de código abierto: cualquier modelo, memoria, skills que aprende solo, tareas programadas, Telegram y otros chats |
| **OpenClaw** | Comunidad | Agente personal de código abierto, parecido a Hermes |
| **Codex CLI**, **Cursor** y otros | Varios | Agentes de programación |
| **LangGraph**, **OpenAI Agents SDK** | Varios | Librerías para montar tus propios flujos de agentes |

La siguiente lección explica Hermes Agent paso a paso. Pero antes, construye uno pequeño tú: es la mejor forma de entender todos los demás.

## Tu mini harness en Python
Para que se pueda probar sin gastar dinero, el "modelo" es una función que recibe el historial y devuelve una decisión. En la vida real esa función llama a la API.

~~~
def ejecutar_agente(modelo, herramientas, pregunta, max_pasos=5):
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
~~~

Fíjate en las decisiones de diseño:

- **Límite de pasos**: un agente puede entrar en bucle. Sin límite, gasta dinero sin parar.
- **Los errores vuelven al modelo como texto**: así puede corregirse ("esa herramienta no existe, uso esta otra"). Si el harness se cae con una excepción, el agente muere.
- **El historial crece en cada paso**: en tareas largas hay que recortarlo o resumirlo (reto ai-8). Con la API real, añade cada respuesta tal cual (`r.content`): en modelos que piensan, editar mensajes anteriores y reenviar un bloque de pensamiento puede dar error 400. Antes de recortar, mira qué permite la documentación de tu modelo.

Con la API real, `modelo` sería una función que convierte el historial al formato de mensajes, llama a `client.messages.create` con `tools=...` y traduce la respuesta: si `stop_reason == "tool_use"`, es una decisión de herramienta; si no, es la respuesta final. La lección **El bucle del agente** (en Agentes de IA) lo hace con la API de verdad.

## Permisos: la pieza más importante
Un agente que puede ejecutar comandos puede borrar tu disco si se equivoca o si alguien le engaña (**prompt injection**: instrucciones escondidas en una web o un email que el agente lee). Los harnesses serios clasifican cada acción:

- **Permitir** sin preguntar: leer, listar, buscar, ejecutar las pruebas.
- **Preguntar** al humano: escribir archivos, instalar cosas, mandar mensajes, cualquier cosa desconocida.
- **Denegar** siempre: `rm -rf`, `sudo`, formatear, descargar un script y ejecutarlo.

Ojo con la **combinación peligrosa**: si un agente puede leer **datos privados**, lee **contenido de fuera** (webs, emails) y puede **enviar información** fuera (emails, peticiones HTTP), alguien puede engañarle para que le mande tus datos. Si tu agente tiene las tres cosas, quítale una o pide permiso humano para enviar.

## Así sí y así no
- **Sí** empieza con 2 o 3 herramientas muy claras; añade más solo cuando haga falta.
- **Sí** registra cada paso: decisión, herramienta, resultado y tokens.
- **Sí** ejecuta los comandos del agente en un contenedor cuando puedas.
- **No** des a un agente permisos que no darías a un becario el primer día.
- **No** confíes en que el modelo "se portará bien": los límites los pone el harness, en código.
