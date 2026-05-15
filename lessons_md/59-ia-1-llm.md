---
id: l-ia-llm
grupo: iaauto
min: 13
titulo: Qué es un LLM de verdad y cómo pedirle las cosas
resumen: Tokens, contexto, temperatura y alucinaciones explicados sin magia, qué modelo usar para cada cosa, cuánto cuesta y cómo escribir prompts que funcionan a la primera.
practica: ai-1, ai-2
objetivos:
- Explicar qué hace un LLM por dentro, sin magia.
- Entender tokens, ventana de contexto y temperatura.
- Elegir un modelo según la tarea y calcular cuánto cuesta.
- Escribir un prompt con rol, tarea, contexto, formato y ejemplos.
clave:
- Un LLM predice el siguiente trozo de texto (token) una y otra vez; no "sabe", calcula lo más probable.
- La ventana de contexto es todo lo que el modelo ve en una llamada; lo que no está ahí, no existe para él.
- Se paga por tokens de entrada y de salida: los prompts largos y las respuestas largas cuestan.
- Un buen prompt es como un buen encargo a una persona nueva: qué, para qué, con qué datos y en qué formato.
---
## Qué es un LLM
Un **LLM** (modelo de lenguaje grande) es un programa entrenado con muchísimo texto para hacer una sola cosa: **adivinar el siguiente trozo de texto**. Le das "La capital de Francia es" y calcula que lo más probable es " París". Lo repite palabra a palabra y así escribe respuestas enteras.

Eso tiene consecuencias importantes:

- **No consulta una base de datos.** Si no sabe algo, puede inventarse una respuesta que suena bien. A eso se le llama **alucinar**.
- **No recuerda conversaciones.** Cada llamada empieza de cero. El "chat" funciona porque el programa le reenvía toda la conversación cada vez.
- **No ejecuta nada por sí mismo.** Solo escribe texto. Para que haga cosas (buscar, leer archivos, mandar un email) hay que darle **herramientas** y un programa que las ejecute. Ese programa es el **arnés** (harness), y lo verás en la lección 3.

## Tokens
Los modelos no leen letras ni palabras: leen **tokens**, trozos de unas pocas letras. Regla rápida: **1 token son entre 2,5 y 4 caracteres**, según el modelo y el idioma. Para una cifra exacta, usa la función de contar tokens de la API.

Importan por dos motivos:

1. **El precio**: se paga por millón de tokens, con un precio para la **entrada** (lo que mandas) y otro, más caro, para la **salida** (lo que escribe el modelo).
2. **El límite**: cada modelo tiene una **ventana de contexto**, el máximo de tokens que ve de una vez (instrucciones + conversación + documentos + respuesta).

## Temperatura
Un número que controla cuánto "se arriesga" el modelo al elegir el siguiente token:

| Temperatura | Comportamiento | Para qué |
| --- | --- | --- |
| Baja (0 a 0.3) | Elige casi siempre lo más probable: respuestas parecidas cada vez | Extraer datos, clasificar, código |
| Alta (0.7 a 1) | Más variedad | Ideas, textos creativos |

Es un concepto que verás en muchos sitios, pero **en los modelos actuales de Claude ya no se ajusta**: si mandas `temperature` (o `top_p`), la API responde con error 400. Otros proveedores todavía lo aceptan.

Para que una automatización haga lo mismo cada vez, lo que funciona es otra cosa: un **prompt preciso** con ejemplos, **salidas estructuradas** (un JSON Schema que la respuesta debe cumplir) y **validar** lo que devuelve.

## Qué modelo usar
Los proveedores ofrecen familias de modelos, del más listo y caro al más rápido y barato. En Claude, por ejemplo, Fable y Opus son los más capaces, Sonnet el equilibrado y Haiku el más rápido y barato (la lista cambia: mírala en la documentación). Otros proveedores (OpenAI, Google, modelos abiertos como Llama, Qwen o los Hermes de Nous Research) tienen escalas parecidas.

| Tarea | Modelo |
| --- | --- |
| Clasificar, extraer datos, resumir textos cortos, muchas llamadas | El pequeño y barato |
| Un agente que usa herramientas, escribe código o razona varios pasos | El intermedio |
| Problemas difíciles, planificar, revisar trabajo importante | El más capaz |

Empieza con el intermedio. Si funciona bien, prueba si el pequeño también vale: a veces es 10 veces más barato. Los nombres y precios cambian a menudo: mira siempre la página de modelos y precios del proveedor.

## Cuánto cuesta
~~~
coste = tokens_entrada / 1_000_000 * precio_entrada + tokens_salida / 1_000_000 * precio_salida
~~~

Una llamada suelta cuesta céntimos o menos. El problema es la **escala**: una automatización que hace 5.000 llamadas al día con un prompt de 10.000 tokens sí se nota. Por eso, antes de automatizar algo, calcula el coste al mes.

## Cómo escribir un buen prompt
Piensa que hablas con alguien muy listo que acaba de llegar y no sabe nada de tu proyecto:

1. **Rol**: "Eres un asistente de soporte de una tienda online".
2. **Tarea** concreta: "Clasifica el siguiente email".
3. **Contexto**: para qué es, quién lo leerá, qué reglas hay.
4. **Formato** de salida exacto: "Responde solo con JSON con las claves categoria y prioridad".
5. **Ejemplos** (1 a 3) de entrada y salida buena. Es lo que más mejora el resultado.
6. **Delimita los datos** con etiquetas, para que no se confundan con tus instrucciones: `<email> ... </email>`.

~~~
Eres un asistente de soporte de una tienda online.

Clasifica el email que aparece entre las etiquetas <email>.
Categorías posibles: envio, devolucion, pago, otro.
Prioridad del 1 (puede esperar) al 5 (urgente).

Responde solo con JSON, sin texto antes ni después:
{"categoria": "...", "prioridad": 1, "resumen": "una frase"}

Ejemplo:
<email>Pagué ayer y me han cobrado dos veces</email>
{"categoria": "pago", "prioridad": 4, "resumen": "Cobro duplicado"}

<email>
{texto_del_email}
</email>
~~~

## Así sí y así no
- **Sí** di qué hacer, no solo qué no hacer: "responde en 3 frases" mejor que "no te enrolles".
- **Sí** pide un formato que tu programa pueda leer (JSON) cuando la respuesta la lee un programa.
- **Sí** prueba el prompt con 10 casos distintos antes de fiarte.
- **No** confíes en datos concretos (fechas, cifras, citas) sin comprobarlos: puede alucinarlos.
- **No** metas contraseñas ni datos personales en un prompt si no hace falta.
