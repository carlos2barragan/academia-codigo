---
id: l-ia-medir
grupo: iaauto
min: 13
titulo: Medir y proteger una IA: evals, guardrails y trazas
resumen: Cómo saber si tu RAG o tu agente funciona, qué comprobar antes y después del modelo, y qué registrar para encontrar un fallo.
practica: ai-18
objetivos:
- Medir la búsqueda y la respuesta por separado.
- Poner comprobaciones de entrada, de acción y de salida.
- Saber qué guardar en una traza y qué no.
clave:
- Sin casos de prueba, cambiar un prompt es adivinar.
- En un RAG mide dos cosas: si llegó el trozo bueno y si la respuesta se apoya en él.
- Los guardrails importantes son código, no frases en el prompt.
- Cada fallo real se convierte en un caso de prueba nuevo.
---
## "A mí me funciona" no vale
Pruebas tres preguntas, van bien y lo publicas. Luego cambias una frase del prompt para arreglar una y se rompen otras cinco sin que te enteres.

Una **eval** es un examen con casos fijos que puedes repetir después de cada cambio.

~~~
{"pregunta": "¿Cuántos días tengo para devolver?", "esperado": "devoluciones.md"}
{"pregunta": "¿Enviáis a Marte?",                  "esperado": "no lo sé"}
~~~

Empieza con 20 casos. Mezcla los normales, los raros y algunos cuya respuesta correcta es **"no lo sé"**.

## Medir un RAG por partes
| Parte | Pregunta | Cómo se mide |
| --- | --- | --- |
| **Búsqueda** | ¿Llegó el trozo bueno entre los k primeros? | Con código: **recall en k** |
| **Fidelidad** | ¿Lo que dice sale de las fuentes? | Una persona o un modelo juez |
| **Respuesta** | ¿Contesta a lo que preguntaron? | Comparar con la respuesta buena |

**Recall en k** es la parte de preguntas en las que el trozo esperado aparece entre los k primeros. Si llega en 18 de 20, es 0,9. Esta cuenta vale cuando cada pregunta tiene **un solo** trozo bueno. Si tiene varios, cuenta cuántos de ellos llegaron.

Los casos de "no lo sé" no tienen trozo bueno: no entran en esta cuenta. Sirven para medir la **respuesta**.

Empieza por la búsqueda: es lo más barato de medir y, si falla, lo demás no puede ir bien.

## Medir un agente
Mira el **resultado** y también el camino:

- ¿Terminó la tarea? Compruébalo en el sistema real: "¿existe la cita?", no "¿ha dicho que la creó?".
- ¿Cuántos pasos, cuánto tiempo y cuánto dinero?
- ¿Usó algo que no debía?

Los modelos no contestan siempre igual. Repite cada caso varias veces: acertar 3 de 5 no es funcionar.

## Guardrails: tres puertas
| Puerta | Ejemplos |
| --- | --- |
| **Entrada** | Tamaño máximo, límite por persona, quitar datos personales |
| **Acción** | Lista de herramientas permitidas, tope de dinero, aprobación humana |
| **Salida** | JSON válido, enlaces solo a tus dominios, ninguna clave ni dato de otra persona |

"No hagas devoluciones de más de 50 €" en el prompt es una **petición**. En código es una **regla**:

~~~
def devolver(importe):
    if importe > 50:
        return "Necesita la aprobación de una persona"
~~~

Un texto malicioso puede convencer al modelo. No puede convencer a un `if`.

## Trazas: qué pasó en realidad
Guarda, por cada petición: un identificador, la versión del prompt y del modelo, los trozos recuperados, cada herramienta con su resultado, los tokens, el coste y el tiempo.

Con eso contestas "¿por qué dijo esto?" en un minuto. Pero son conversaciones de personas: quita datos personales, limita quién las ve y bórralas pasado un plazo.

## El ciclo
~~~
fallo real ─▶ caso nuevo ─▶ cambias algo ─▶ pasas TODOS los casos ─▶ publicas si no empeora
     ▲                                                                       │
     └───────────────────────────────────────────────────────────────────────┘
~~~

## Así sí y así no
- **Sí** pon las evals en tu integración continua, como las demás pruebas.
- **Sí** cambia una sola cosa cada vez.
- **No** borres un caso porque siempre falla: es el más útil.
- **No** uses un modelo juez sin comparar antes sus notas con las tuyas.

## Para seguir
- [Evals y barandillas de seguridad](#/reto/ag-6): un evaluador de agentes.
- [Defensa contra prompt injection](#/reto/ia-3): el texto malicioso.
- [Evals fiables](#/reto/ia-5): un juez que se repite.
