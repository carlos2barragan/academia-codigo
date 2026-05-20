---
id: l-ia-mcp
grupo: iaauto
min: 11
titulo: MCP: darle a cualquier agente tus propias herramientas
resumen: Qué es el Model Context Protocol, cómo conectar servidores MCP a Claude Code o a Hermes, y cómo escribir el tuyo en Python en 15 líneas.
practica: ai-10
objetivos:
- Explicar qué es MCP y qué problema resuelve.
- Conectar un servidor MCP a un agente.
- Escribir un servidor MCP en Python con una herramienta propia.
- Diseñar herramientas que un modelo use bien.
clave:
- MCP es un estándar para conectar herramientas a agentes: escribes la herramienta una vez y la usa cualquier agente compatible.
- Un servidor MCP ofrece herramientas (tools), datos (resources) y plantillas (prompts).
- El nombre, la descripción y los parámetros de la herramienta son lo único que ve el modelo: escríbelos con cuidado.
- Un servidor MCP de otra persona ejecuta código en tu máquina: instala solo los de fuentes de confianza.
---
## El problema que resuelve
Quieres que tu agente consulte tu base de datos, tu calendario o la API del tiempo que hiciste en el proyecto 4. Sin un estándar, tendrías que programar esa herramienta una vez para Claude Code, otra para Hermes, otra para Cursor...

**MCP** (Model Context Protocol) es un estándar abierto, creado por Anthropic y adoptado por muchos otros, para conectar herramientas a agentes. Lo comparan con un **USB-C para la IA**: escribes un **servidor MCP** una vez y cualquier agente compatible (el **cliente**) puede usarlo.

## Las piezas
| Pieza | Qué es | Ejemplo |
| --- | --- | --- |
| **Cliente** | El agente o la app que usa las herramientas | Claude Code, Claude Desktop, Hermes Agent, Cursor |
| **Servidor** | Un programa que ofrece herramientas | Un servidor de GitHub, de una base de datos, el tuyo |
| **Tools** | Acciones que el modelo puede pedir | `consultar_tiempo(ciudad)` |
| **Resources** | Datos que se pueden leer | Un archivo, una tabla |
| **Prompts** | Plantillas de instrucciones | "Revisa este pull request" |

Un servidor puede ejecutarse en tu PC (el cliente lo arranca y hablan por la entrada y salida estándar) o en un servidor remoto (por HTTP).

## Conectar un servidor
En Claude Code:

~~~
claude mcp add tiempo -- python servidor_tiempo.py
claude mcp list
~~~

En Hermes Agent y en otros clientes se añade en su configuración, indicando el comando que arranca el servidor. Hay servidores ya hechos para GitHub, bases de datos, navegadores, Slack y muchísimo más.

## Tu propio servidor en Python
Con el SDK oficial de MCP para Python:

~~~
pip install "mcp[cli]>=2,<3" requests
~~~

Al registrar el servidor con `claude mcp add`, usa el `python` del entorno virtual donde lo instalaste. Y no uses `print()` para depurar: con el transporte stdio, la salida estándar es el canal del protocolo; escribe en `sys.stderr`.

~~~
import requests
from mcp.server import MCPServer

mcp = MCPServer("tiempo")

@mcp.tool()
def consultar_tiempo(ciudad: str) -> str:
    """Devuelve la temperatura actual de una ciudad. Úsala cuando pregunten qué tiempo hace en un sitio."""
    r = requests.get("http://localhost:8080/tiempo", params={"ciudad": ciudad}, timeout=10)
    if r.status_code != 200:
        return f"No he podido obtener el tiempo de {ciudad} (error {r.status_code})."
    datos = r.json()
    return f"{datos['ciudad']}: {datos['temperatura']} °C"

if __name__ == "__main__":
    mcp.run()
~~~

- `@mcp.tool()` convierte la función en una herramienta.
- El **nombre** de la función, sus **parámetros con tipo** y el **docstring** son lo que ve el modelo. El SDK genera el esquema a partir de ellos.
- `mcp.run()` arranca el servidor.

Con `claude mcp add tiempo -- python servidor_tiempo.py`, ya puedes preguntarle a Claude Code "¿qué tiempo hace en Sevilla?" y usará tu API del proyecto 4.

## Diseñar herramientas que el modelo use bien
- **Pocas y claras**: mejor 3 herramientas que hacen una cosa cada una que 20 parecidas.
- **El docstring explica qué hace y cuándo usarla**, como la description de una skill.
- **Parámetros con nombres obvios y tipos**: `ciudad: str`, no `q`.
- **Errores que ayudan**: "No conozco la ciudad X; prueba con el nombre en español" deja que el modelo se corrija. Una excepción sin explicación no.
- **Respuestas cortas**: devuelve lo necesario, no un JSON de 5.000 líneas que llena el contexto.
- **Las peligrosas, aparte**: una herramienta de leer y otra de borrar, para poder dar permiso solo a la de leer.

## Así sí y así no
- **Sí** prueba tu servidor con el inspector de MCP (`mcp dev servidor_tiempo.py`) antes de conectarlo a un agente.
- **Sí** lee el código de un servidor MCP de terceros antes de instalarlo.
- **No** metas claves en el código del servidor: léelas de variables de entorno.
- **No** ofrezcas una herramienta tipo "ejecuta cualquier SQL" si basta con "busca un cliente por email".
