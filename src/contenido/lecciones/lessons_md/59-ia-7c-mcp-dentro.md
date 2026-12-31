---
id: l-ia-mcp-dentro
grupo: iaauto
min: 14
titulo: MCP por dentro, y cuándo usar una API, una skill o A2A
resumen: Qué mensajes se mandan un agente y un servidor MCP, qué cambió en la versión de julio de 2026, qué riesgos tiene y cómo elegir entre MCP, API, skill y A2A.
practica: ai-15
objetivos:
- Leer los mensajes tools/list y tools/call.
- Distinguir un error del protocolo de un error de la herramienta.
- Saber qué cambió en la versión 2026-07-28.
- Elegir entre MCP, API directa, skill y A2A.
clave:
- MCP son mensajes JSON con una forma acordada: "qué herramientas tienes" y "ejecuta esta".
- Si la herramienta falla, devuelve un resultado con isError en true para que el modelo pueda corregirse.
- MCP conecta un agente con herramientas. A2A conecta un agente con otro agente.
- La descripción y el resultado de una herramienta ajena son texto que no controlas.
---
## Qué viaja por el cable
La lección [MCP: tus propias herramientas](#/leccion/l-ia-mcp) te enseñó a crear un servidor. Aquí miras dentro.

MCP usa **JSON-RPC 2.0**: cada petición lleva un `id` y un `method`, y la respuesta repite ese `id`. Los ejemplos están resumidos.

**1. "¿Qué herramientas tienes?"**

~~~
→ {"jsonrpc": "2.0", "id": 1, "method": "tools/list"}

← {"jsonrpc": "2.0", "id": 1, "result": {
     "resultType": "complete",
     "tools": [{
       "name": "ver_pedido",
       "description": "Devuelve el estado de un pedido.",
       "inputSchema": {"type": "object",
                       "properties": {"numero": {"type": "integer"}},
                       "required": ["numero"]}
     }]}}
~~~

Para verlo mejor faltan dos campos obligatorios: `ttlMs` (cuánto tiempo puede guardarse la lista) y `cacheScope` (si puede compartirse entre personas).

**2. "Ejecuta esta".**

~~~
→ {"jsonrpc": "2.0", "id": 2, "method": "tools/call",
   "params": {"name": "ver_pedido", "arguments": {"numero": 812}}}

← {"jsonrpc": "2.0", "id": 2, "result": {
     "resultType": "complete",
     "content": [{"type": "text", "text": "Entregado hace 12 días"}],
     "isError": false}}
~~~

El modelo **no habla MCP**. Pide una herramienta al harness, y es el harness quien manda el mensaje.

## Dos clases de error
| Qué pasa | Cómo se contesta | Quién lo arregla |
| --- | --- | --- |
| La herramienta no existe o el mensaje está mal | Un `error` con un código, como `-32602` | El programa |
| La herramienta se ejecutó y falló: "ese pedido no existe" | Un `result` normal con `isError: true` | El modelo, que lee el texto y prueba otra cosa |

Por eso el texto del segundo caso tiene que ayudar: "No existe el pedido 99. Los números tienen 3 cifras".

## Dos formas de conectarse
- **stdio**: el cliente arranca el servidor en tu ordenador y hablan por la entrada y la salida estándar. Un `print()` suelto rompe la conversación.
- **Streamable HTTP**: el servidor está en una dirección web y sirve a muchas personas. Necesita autenticación y HTTPS.

## Qué cambió en julio de 2026
La versión **2026-07-28** simplificó el protocolo. Muchos tutoriales explican la anterior:

| Antes | Ahora |
| --- | --- |
| Un saludo inicial (`initialize`) | No hay saludo: cada petición lleva en `_meta` su versión y lo que soporta el cliente |
| Una sesión guardada en el servidor | Sin sesión: puede contestar cualquier copia del servidor |
| Preguntar qué soporta durante el saludo | `server/discover`: el servidor debe tenerlo; el cliente lo llama si lo necesita |
| Resultado sin tipo | `resultType` obligatorio: `complete` o `input_required` |

Si tu herramienta necesita recordar algo entre llamadas, devuelve un identificador (`carrito_7`) y pídelo como parámetro la siguiente vez.

Los SDK oficiales hacen casi todo esto por ti. Fíjate en qué versión del protocolo soporta el tuyo.

## ¿MCP, API, skill o A2A?
| Usa | Cuando |
| --- | --- |
| **API directa** | Tu programa ya sabe a qué llamar. No hace falta un modelo que elija |
| **Herramienta en tu código** | Solo la usa tu agente |
| **MCP** | Quieres la misma herramienta en varios agentes o compartirla |
| **Skill** | No falta una acción: falta explicar **cómo** se hace algo |
| **A2A** | Quieres encargar una tarea entera a **otro agente** |

MCP y skills se llevan bien: MCP da la herramienta de facturas y la skill explica los pasos para revisarlas.

**A2A** (*Agent2Agent*) nació en Google y ahora lo cuida la Linux Foundation. Cada agente publica una **tarjeta** (`/.well-known/agent-card.json`) que dice quién es, qué sabe hacer y cómo identificarse. Lo necesitas cuando los agentes son de equipos o empresas distintas. Dentro de tu programa, basta con llamar a una función.

## Riesgos que debes conocer
- **Descripción envenenada**: la descripción de una herramienta entra en el contexto. Un servidor malicioso puede esconder ahí una orden.
- **Resultado envenenado**: lo mismo con lo que devuelve, por ejemplo el texto de un correo.
- **Permisos de más**: un servidor con tu clave de administrador puede hacer todo lo que tú puedes.
- **Cambio silencioso**: hoy es inofensivo y mañana se actualiza. Fija la versión.

Defensas: servidores de confianza, claves con permisos mínimos, solo lectura si basta y aprobación humana para lo que no se puede deshacer.

## Así sí y así no
- **Sí** valida los argumentos en el servidor, aunque el esquema ya los describa.
- **Sí** devuelve errores que digan qué hacer.
- **No** publiques un servidor HTTP sin autenticación.
- **No** conviertas cada ruta de tu API en una herramienta: diseña pocas, pensando en tareas.
