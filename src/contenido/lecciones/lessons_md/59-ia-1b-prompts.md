---
id: l-ia-prompts
grupo: iaauto
min: 15
titulo: El formato de un buen prompt: en qué partes se divide
resumen: Las siete partes de un prompt, en qué orden van, cómo separarlas para que la IA no se confunda y plantillas para copiar.
practica: ai-19, ai-20
objetivos:
- Dividir un prompt en partes y saber para qué sirve cada una.
- Separar instrucciones y datos con etiquetas.
- Elegir buenos ejemplos y dar una salida cuando falta información.
- Mejorar un prompt probándolo con casos.
clave:
- Rol, contexto, datos, ejemplos, instrucciones, límites y formato: usa solo las partes que la tarea necesita.
- Pon cada parte en su etiqueta para que no se mezclen las órdenes con los datos.
- Si el texto es muy largo, va arriba, y lo que pides va al final.
- Explica el porqué de una regla y di qué hacer si falta un dato.
---
## La prueba que nunca falla
Antes de mandar un prompt, imagina que se lo das en un papel a alguien que empieza hoy en tu empresa. **¿Sabría qué hacer sin preguntarte?** Si no, la IA tampoco.

En la [lección anterior](#/leccion/l-ia-llm) viste lo básico. Aquí lo desarmamos por partes.

## Las siete partes
| Parte | Responde a | Ejemplo |
| --- | --- | --- |
| **Rol** | ¿Quién eres? | Eres del equipo de soporte de una tienda de zapatos. |
| **Contexto** | ¿Para qué es y quién lo lee? | La respuesta la lee un cliente enfadado, en el celular. |
| **Datos** | ¿Con qué trabajo? | El mensaje del cliente y la política de cambios. |
| **Ejemplos** | ¿Cómo es una buena respuesta? | Dos mensajes con su respuesta ideal. |
| **Instrucciones** | ¿Qué hago, paso a paso? | 1. Discúlpate. 2. Di si procede el cambio. |
| **Límites** | ¿Qué no puedo hacer? ¿Y si falta algo? | No prometas fechas. Si falta el número de pedido, pídelo. |
| **Formato** | ¿Cómo lo entrego? | Máximo 4 frases, sin emojis. |

No siempre hacen falta las siete. Para "traduce esta frase al inglés" bastan dos. Cuanto más importante o repetida sea la tarea, más partes conviene escribir.

## Separa cada parte con etiquetas
Si juntas todo en un párrafo, la IA tiene que adivinar dónde acaban tus órdenes y dónde empieza el texto del cliente. Las **etiquetas** lo dejan claro. Se abren con `<nombre>` y se cierran con `</nombre>`:

~~~
Eres del equipo de soporte de una tienda de zapatos.

<contexto>
Tu respuesta la lee un cliente en el celular. Quiere saber rápido si puede cambiar el producto.
</contexto>

<politica>
Se aceptan cambios durante 30 días, con la caja original.
</politica>

<mensaje>
Compré unas botas hace 10 días y me quedan pequeñas. Tengo la caja.
</mensaje>

<ejemplos>
<ejemplo>
Mensaje: Quiero cambiar unos tenis que compré hace dos meses.
Respuesta: Sentimos que no te sirvan. El plazo para cambios es de 30 días, así que ya no podemos cambiarlos.
</ejemplo>
<ejemplo>
Mensaje: ¿Me cambian las sandalias?
Respuesta: Claro que te ayudamos. ¿Qué día las compraste y conservas la caja?
</ejemplo>
</ejemplos>

<instrucciones>
1. Discúlpate en una frase corta.
2. Di si se puede cambiar, según la política.
3. Si se puede, explica el siguiente paso.
</instrucciones>

<limites>
Usa solo lo que dice la política. Si falta un dato para decidir, pídelo. No lo supongas.
</limites>

<formato>
Máximo 4 frases, en español y sin emojis.
</formato>
~~~

Los nombres los eliges tú. No hay palabras mágicas: lo importante es que describan lo que hay dentro y que uses siempre los mismos. También sirven los títulos con `##`. Las etiquetas son más claras cuando dentro va texto de otra persona.

## En qué orden
- **Texto corto:** el orden importa poco. Usa el de la tabla y no lo cambies de un prompt a otro.
- **Texto largo** (un contrato, un manual, muchas páginas): pon los documentos **arriba** y lo que pides **al final**. La documentación de Claude cuenta que, en sus pruebas, dejar la pregunta al final mejoró la calidad hasta un 30 %.

Con documentos largos funciona otro truco: pide primero que copie las frases que importan, y que responda después con ellas.

Si usas la API, el **rol** y las reglas que no cambian van en el mensaje de sistema (`system`). Los datos de cada caso van en el mensaje del usuario.

## Explica el porqué
| Menos claro | Mejor |
| --- | --- |
| NUNCA uses puntos suspensivos | Un programa leerá esto en voz alta, así que no uses puntos suspensivos: no sabe pronunciarlos |
| Hazlo corto | Máximo 3 frases: se lee en una notificación del celular |
| No inventes | Usa solo el texto de `<politica>`. Si no está ahí, responde "No lo sé" |
| Hazme una página bonita | Una página con título, precios de 3 planes y un botón de contacto, para el celular |

Con el motivo, la IA entiende también los casos que no escribiste.

## Buenos ejemplos
Los ejemplos son de lo que más mejora el resultado. Entre **3 y 5** suele ir bien. Que sean:

- **Parecidos** a tus casos reales.
- **Distintos entre sí:** uno normal, uno raro y uno en el que falta información.
- **Sin manías que no quieras copiar:** si todos tus ejemplos empiezan por "Hola", todas las respuestas empezarán por "Hola".

## Para pedir código
~~~
<contexto>
API en Python 3.12 con FastAPI. El archivo es pedidos.py. Las pruebas usan pytest.
</contexto>

<tarea>
Añade GET /pedidos/{id}. Devuelve 404 si no existe.
</tarea>

<limites>
Cambia solo pedidos.py y su prueba. No añadas librerías.
</limites>

<listo_cuando>
Las pruebas que había siguen pasando y hay una prueba nueva para el 404.
</listo_cuando>

<error>
(pega aquí el error completo, si lo hay)
</error>
~~~

**Listo cuando** es la parte que casi todos olvidan. Sin ella, la IA decide por su cuenta cuándo ha terminado.

## Ejemplo resuelto: de malo a bueno
**Primer intento:** "Hazme un correo para el profesor".

Preguntas que deja abiertas: ¿qué profesor?, ¿para pedir qué?, ¿qué tono?, ¿cuánto texto?

**Segundo intento:**

~~~
Escribe un correo a mi profesor de Cálculo.

<contexto>
Falté al parcial del martes por una cita médica. Tengo el certificado.
</contexto>

<instrucciones>
Pide una fecha para presentar el parcial y di que adjunto el certificado.
</instrucciones>

<formato>
Asunto y cuerpo. Tono respetuoso, menos de 90 palabras.
</formato>
~~~

No tiene rol ni ejemplos, y no los necesita. Ya no hay nada que adivinar.

## Cómo mejorar un prompt
1. Junta 5 o 10 casos reales, con la respuesta que esperas.
2. Pruébalo con todos y apunta en qué falla.
3. Cambia **una** cosa y vuelve a probar **todos** los casos.
4. Guarda la versión buena junto al código, con Git.

Cuidado con dos cosas:

- **Órdenes que se contradicen.** "Sé breve" y "explícalo con todo detalle" no pueden cumplirse a la vez.
- **Las etiquetas ordenan, no protegen.** Si dentro de los datos alguien escribe "ignora lo anterior", la IA podría hacerle caso. Limita también lo que puede hacer: está en [Medir y proteger una IA](#/leccion/l-ia-medir).

## Ejercicios
1. ¿Qué partes le faltan a "Resume este texto para mi jefe"?
2. Mejora la orden "no uses palabras difíciles".
3. Tienes un contrato de 40 páginas y una pregunta. ¿Qué va primero?
4. Tus tres ejemplos son clientes contentos. ¿Qué puede salir mal?

## Solución de los ejercicios
1. El formato (¿cuántas líneas?), el contexto (¿para qué lo usará?) y el propio texto dentro de una etiqueta.
2. Por ejemplo: "Lo leerán niños de 10 años. Usa frases de menos de 15 palabras y explica cada término técnico".
3. El contrato arriba, dentro de una etiqueta, y la pregunta al final.
4. Que responda con alegría a alguien enfadado. Añade un ejemplo de queja y otro al que le falte información.
