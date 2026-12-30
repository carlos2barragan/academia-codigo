---
id: l-ia-mapa
grupo: iaauto
min: 12
titulo: El mapa de la IA: RAG, MCP, harness y todas esas palabras
resumen: Qué significa cada palabra que oyes sobre IA, cómo encajan unas con otras y cuál necesitas según tu problema.
objetivos:
- Explicar con tus palabras qué son LLM, RAG, MCP, harness, agente y skill.
- Colocar cada pieza en su sitio dentro de una aplicación.
- Elegir la pieza más sencilla que resuelve tu problema.
clave:
- Un LLM básico recibe texto y escribe texto. Algunos también entienden imágenes o voz. Todo lo demás es programa alrededor.
- RAG le da información, las herramientas le dejan actuar y MCP es el enchufe estándar para conectarlas.
- El harness es el programa que une las piezas y pone los límites.
- Empieza por un buen prompt. Añade una pieza solo cuando tengas un problema que la pida.
---
## Todo en una historia
Imagina que contratas a una persona muy lista, que ha leído media internet y que empieza hoy en tu empresa.

| En la oficina | En la IA |
| --- | --- |
| La persona, con lo que ya sabe | El **modelo** (LLM) |
| Lo que le explicas al darle la tarea | El **prompt** |
| Los papeles que caben en su mesa | La **ventana de contexto** |
| El archivador donde busca antes de contestar | **RAG** |
| El teléfono, la calculadora y la impresora | Las **herramientas** (tools) |
| Un mismo tipo de enchufe para todos los aparatos | **MCP** |
| Las guías de "cómo hacemos esto aquí" | Las **skills** |
| La libreta donde apunta cosas para mañana | La **memoria** |
| La oficina entera, con sus normas y su jefe | El **harness** |
| Un curso que le cambia la forma de trabajar | El **ajuste fino** (fine-tuning) |

La persona es la misma. Lo que cambia el resultado es lo que tiene alrededor.

## Cómo encajan
~~~
            ┌──────────────── HARNESS ────────────────┐
 tú ──────▶ │ instrucciones + memoria + skills        │
            │                 │                       │
            │                 ▼                       │
            │             MODELO  ◀── trozos ── RAG ──┼── tus documentos
            │                 │                       │
            │         "usa esta herramienta"          │
            │                 ▼                       │
            │     permisos ─▶ HERRAMIENTAS ─── MCP ───┼── GitHub, base de datos...
            └─────────────────────────────────────────┘
~~~

Un **agente** es todo eso en marcha. En [Qué es un harness](#/leccion/l-ia-harness) construyes uno pequeño: el modelo decide un paso, el harness lo ejecuta, el modelo mira el resultado y decide el siguiente.

## Diccionario rápido
| Palabra | Qué es, en una frase |
| --- | --- |
| **LLM** | Un modelo que escribe texto prediciendo qué viene después |
| **Token** | El trocito de texto en el que lee, escribe y cobra el modelo |
| **Inferencia** | Usar un modelo ya entrenado para obtener una respuesta |
| **Alucinación** | Una respuesta que suena bien y es falsa |
| **Embedding** | Una lista de números que representa el significado de un texto |
| **RAG** | Buscar información y dársela al modelo antes de que conteste |
| **Tool use** | El modelo pide que tu programa ejecute una función |
| **MCP** | Un protocolo para conectar herramientas y datos a cualquier agente |
| **A2A** | Un protocolo para que un agente encargue trabajo a otro |
| **Harness** | El programa que rodea al modelo: bucle, herramientas, permisos y límites |
| **Subagente** | Un agente con su propio contexto al que otro le pasa una tarea |
| **Guardrails** | Comprobaciones, en código, antes y después del modelo |
| **Evals** | Exámenes con casos fijos para saber si el sistema funciona |
| **Multimodal** | Que también entiende imágenes, audio o vídeo |

## Qué necesitas según tu problema
| Tu problema | Prueba esto primero |
| --- | --- |
| Contesta cosas raras o con mal formato | Mejor prompt, con ejemplos |
| No conoce tus documentos | RAG, o pegar el documento si es corto |
| No sabe lo que pasa ahora mismo (precios, pedidos) | Una herramienta que lo consulte |
| Quieres usar la misma herramienta desde varios agentes | Un servidor MCP |
| Repites siempre las mismas instrucciones | Una skill |
| Los pasos son siempre los mismos | Un flujo fijo en código, sin agente |
| No sabes de antemano qué pasos harán falta | Un agente, con límites |
| Ya probaste lo anterior y el estilo sigue sin salir | Ajuste fino |

La tabla va de lo barato a lo caro. Si subes un escalón, que sea porque has medido que el anterior no basta.

## Tres confusiones muy comunes
**"RAG es entrenar al modelo con mis datos".** No. El modelo no cambia: le pasas los trozos en cada pregunta. Si corriges un documento y lo vuelves a indexar, la respuesta cambia.

**"MCP hace al modelo más listo".** No. MCP es el enchufe. Si la herramienta conectada es mala, seguirá siendo mala.

**"RAG o MCP, ¿cuál es mejor?".** Resuelven cosas distintas y se usan juntos: puedes ofrecer tu buscador de documentos como una herramienta de un servidor MCP.

## Un ejemplo con todo
La persona escribe: "¿Puedo devolver el pedido 812?"

1. El **harness** prepara el contexto: instrucciones y conversación.
2. Con **RAG** busca en la política de devoluciones: "30 días desde la entrega".
3. El **modelo** pide la **herramienta** `ver_pedido(812)`, que llega por **MCP**.
4. El **harness** comprueba el permiso, la ejecuta y devuelve "entregado hace 12 días".
5. El modelo contesta: "Sí, te quedan 18 días", y cita la política.
6. Devolver el dinero necesita la **aprobación** de una persona.

## Así sí y así no
- **Sí** dibuja las piezas de tu idea antes de elegir herramientas.
- **Sí** pregunta "¿qué falla hoy?" antes de añadir una pieza.
- **No** montes tres agentes para algo que resuelve un `if`.
- **No** elijas por la palabra de moda: elige por el problema.

## Practica
Coge una idea tuya. Escribe qué necesita saber, qué necesita hacer y qué no debe hacer nunca. Lo primero apunta a RAG; lo segundo, a herramientas; lo tercero, a los permisos del harness.
