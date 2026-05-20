---
id: l-ia-hermes
grupo: iaauto
min: 14
titulo: Hermes Agent y Claude Code: usar harnesses de verdad
resumen: Instalar y configurar Hermes Agent (el harness abierto de Nous Research) con el modelo que quieras, enseñarle skills, darle memoria, programar tareas y hablarle por Telegram. Y lo equivalente en Claude Code.
practica: ai-9
objetivos:
- Instalar Hermes Agent en Windows y elegir proveedor y modelo.
- Entender sus herramientas, memoria, skills y tareas programadas.
- Conectarlo a Telegram de forma segura.
- Escribir una skill propia con el formato estándar SKILL.md.
- Saber qué piezas equivalentes tiene Claude Code.
clave:
- Hermes Agent es un harness de código abierto (licencia MIT) que funciona con casi cualquier modelo.
- Una skill es una carpeta con un SKILL.md: nombre, cuándo usarla y los pasos. El agente la carga solo cuando la necesita.
- La memoria vive en archivos (MEMORY.md, USER.md): puedes leerla y corregirla.
- Antes de darle acceso a tu PC o a tus chats, configura las aprobaciones y, si puedes, ejecútalo en Docker.
---
## Qué es Hermes Agent
**Hermes Agent** es un agente personal de **código abierto** de **Nous Research** (los creadores de los modelos Hermes), publicado en 2026. Es un **harness**: no es un modelo, es el programa que pone a trabajar al modelo que tú elijas, con herramientas, memoria y skills.

Lo que lo hace interesante para automatizar:

- **Cualquier modelo**: Anthropic, OpenAI, Google, OpenRouter, Nous Portal o modelos locales con Ollama o vLLM. Cambias con un comando.
- **Más de 40 herramientas**: terminal, archivos, web, navegador y más, con varios sitios donde ejecutar los comandos (tu PC, Docker, SSH y otros).
- **Skills que aprende**: después de una tarea complicada puede guardar cómo la hizo como skill, y mejorarla con el uso.
- **Memoria** entre sesiones y búsqueda en conversaciones anteriores.
- **Tareas programadas** escritas en lenguaje natural ("cada día a las 8, mándame un resumen de...").
- **Gateway de mensajería**: hablarle por Telegram, Discord, Slack, WhatsApp, Signal o email.
- **Subagentes** para trabajos en paralelo y soporte de **MCP** para conectar herramientas externas.

Es un proyecto que cambia muy rápido: los comandos de esta lección son los de su documentación oficial a finales de 2026. Si algo no cuadra, haz caso a la documentación del repositorio **NousResearch/hermes-agent**.

## Instalarlo
En Windows, desde PowerShell:

~~~
iex (irm https://hermes-agent.nousresearch.com/install.ps1)
~~~

En Linux, Mac o WSL2:

~~~
curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash
~~~

Antes de ejecutar un instalador que se descarga de internet, abre la URL y léelo: es justo el tipo de comando que un agente bien configurado tiene prohibido ejecutar sin preguntarte. En Windows se instala en `%LOCALAPPDATA%\hermes`; en Linux y WSL2, en `~/.hermes`.

## Configurarlo
| Comando | Para qué |
| --- | --- |
| `hermes setup` | Asistente de configuración completo |
| `hermes model` | Elegir proveedor y modelo |
| `hermes tools` | Activar o desactivar herramientas |
| `hermes config set` y `hermes config get` | Cambiar o ver un ajuste |
| `hermes` | Abrir el chat en la terminal |
| `hermes gateway` | Arrancar la conexión con Telegram, Discord, etc. |
| `hermes doctor` | Diagnosticar problemas |
| `hermes update` | Actualizar |

Para empezar barato: un modelo intermedio a través de la API de un proveedor, o uno local con **Ollama** si tu PC tiene buena tarjeta gráfica (gratis, pero más lento y menos capaz para tareas largas).

## Skills: enseñarle tareas
Una **skill** es una carpeta con un archivo **SKILL.md**. Hermes es compatible con el estándar abierto de skills (el mismo formato que usa Claude Code): una cabecera con el nombre y la descripción, y después las instrucciones.

~~~
---
name: resumen-tiempo
description: Prepara el resumen del tiempo de la mañana. Úsala cuando pidan el tiempo de hoy o el resumen matinal.
---

# Resumen del tiempo

1. Llama a http://localhost:8080/tiempo?ciudad=Madrid y a la de Barcelona.
2. Si alguna falla, dilo en una línea y sigue con la otra.
3. Escribe el resumen en 3 líneas como máximo, con la temperatura de cada ciudad.
4. Si va a llover o hace más de 35 grados, empieza con un aviso.

## Formato

Madrid: 21 °C, soleado.
Barcelona: 18 °C, nublado.
~~~

- La **description** es lo más importante: el agente decide **con ella** si carga la skill. Di qué hace y **cuándo** usarla.
- Las instrucciones, como un buen prompt: pasos concretos, qué hacer si algo falla y el formato de salida.
- Se usan con `/skills` o con `/nombre-de-la-skill`, o el agente las elige solo.

## Memoria
Hermes guarda lo que aprende de ti y de tus proyectos en archivos como **MEMORY.md** y **USER.md**, y puede buscar en conversaciones antiguas. Ábrelos de vez en cuando: si ha apuntado algo mal, corrígelo. Y no le cuentes contraseñas: acabarían escritas ahí.

## Tareas programadas y Telegram
Puedes pedirle tareas que se repiten, en lenguaje natural: "todos los días a las 8:00, usa la skill resumen-tiempo y mándamelo por Telegram". Para Telegram:

1. Crea un bot hablando con **@BotFather** en Telegram y copia el token.
2. Configúralo en Hermes (el asistente `hermes setup` te guía) y arranca `hermes gateway`.
3. Empareja **solo tu cuenta** (Hermes tiene emparejamiento por mensaje privado) para que nadie más pueda darle órdenes.

## Seguridad antes de nada
Un agente con terminal y acceso a tus chats es potente y peligroso:

- **Aprobación de comandos**: deja activado que te pregunte antes de ejecutar cosas, y amplía la lista de permitidos poco a poco.
- **Ejecuta los comandos en Docker** (uno de sus backends) en vez de en tu PC directamente.
- **Claves** en el `.env` de Hermes, nunca en una skill ni en la memoria.
- **Cuidado con lo que lee**: una web o un email pueden llevar instrucciones escondidas. No le des a la vez acceso a datos privados, a contenido de fuera y a enviar cosas sin aprobación.

## Lo mismo en Claude Code
Si usas Claude Code, las piezas son las mismas con otros nombres:

| Pieza | Hermes Agent | Claude Code |
| --- | --- | --- |
| Instrucciones del proyecto y memoria | MEMORY.md, USER.md | CLAUDE.md y su sistema de memoria |
| Skills | Carpeta de skills con SKILL.md | `.claude/skills/<nombre>/SKILL.md` |
| Herramientas externas | MCP | MCP (`claude mcp add`) |
| Permisos | Aprobación de comandos y listas | Modos de permisos y reglas en settings.json |
| Automatizar sin chat | Tareas programadas | `claude -p "tarea"` desde un script, cron o GitHub Actions; hooks |
| Subagentes | Sí | Sí |

## Así sí y así no
- **Sí** empieza con una tarea pequeña y repetitiva que hagas cada día.
- **Sí** escribe tú las primeras skills y revisa las que crea el agente.
- **No** le des acceso a tu email o a tu banco "para probar".
- **No** dejes un gateway abierto a cualquiera: empareja solo tu cuenta.
