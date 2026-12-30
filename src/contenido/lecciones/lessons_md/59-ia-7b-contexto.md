---
id: l-ia-contexto
grupo: iaauto
min: 13
titulo: Ingeniería de contexto: qué ve el modelo, memoria y skills
resumen: Por qué un contexto lleno empeora las respuestas y cómo elegir qué entra: resumir, cargar solo cuando hace falta, guardar en memoria y repartir entre subagentes.
practica: ai-14
objetivos:
- Decir qué ocupa sitio en la ventana de contexto.
- Aplicar cuatro técnicas para que no se llene.
- Diferenciar contexto, memoria y skill.
clave:
- El modelo no recuerda nada entre llamadas. Solo ve lo que tu programa le manda esta vez.
- Más contexto no es mejor contexto. Manda lo que ayuda en este paso.
- Una skill se anuncia con una línea y se carga entera solo cuando se usa.
- Lo que tenga que durar se guarda fuera, en un archivo o una base de datos.
---
## La mesa de trabajo
El modelo trabaja sobre una mesa: la **ventana de contexto**. En ella tiene que caber todo:

- las instrucciones,
- la descripción de cada herramienta,
- la conversación,
- los documentos y los resultados de las herramientas,
- la respuesta que va a escribir.

Cuando termina, la mesa se vacía. Si en la siguiente llamada parece que "recuerda", es porque tu programa le ha vuelto a mandar la conversación.

**Ingeniería de contexto** es decidir qué hay en la mesa en cada paso. Escribir un buen prompt es solo una parte.

## Por qué no meterlo todo
- **Cuesta más**: pagas los tokens de entrada en cada llamada.
- **Tarda más** en empezar a contestar.
- **Se distrae**: con mucho texto parecido, es más fácil que pase por alto el dato que importa.
- **Se contradice**: si un resultado viejo sigue ahí, puede creérselo.

## Cuatro técnicas
**1. Seleccionar.** Mete solo lo que sirve ahora. RAG es esto mismo.

**2. Resumir (compactar).** Cuando la conversación crece, cambia lo antiguo por un resumen. Conserva las decisiones, lo que queda por hacer y los nombres exactos de archivos.

**3. Cargar bajo demanda.** Enseña primero el índice y trae el contenido solo si hace falta.

**4. Aislar.** Dale la tarea ruidosa a un **subagente**. Lee cuarenta archivos en su propia mesa y te devuelve diez líneas.

Un detalle más: los resultados de herramientas son lo que más engorda. Devuelve los campos necesarios, no la respuesta entera de la API.

## Skills: el índice y el capítulo
Una **skill** es una carpeta con un archivo `SKILL.md`. Se carga en tres pasos:

| Paso | Qué entra en el contexto | Cuándo |
| --- | --- | --- |
| 1 | El nombre y la descripción | Siempre, al empezar |
| 2 | Las instrucciones de `SKILL.md` | Cuando la tarea encaja |
| 3 | Otros archivos de la carpeta | Cuando las instrucciones los piden |

Así puedes tener cincuenta skills y pagar solo cincuenta líneas. Se llama **divulgación progresiva**.

Por eso la descripción importa tanto: es lo único que ve el modelo para decidir.

~~~
Mal:   description: Ayuda con facturas
Bien:  description: Comprueba el total y el NIF de una factura en PDF. Úsala cuando pidan revisar o registrar una factura.
~~~

## Contexto, memoria y skill
| | Qué guarda | Cuánto dura |
| --- | --- | --- |
| **Contexto** | Lo de esta tarea | Hasta que acaba la llamada |
| **Memoria** | Lo aprendido de ti o del proyecto | Entre sesiones |
| **Skill** | Cómo se hace un tipo de tarea | Hasta que alguien la cambie |

La memoria suele ser algo sencillo: archivos de texto o una tabla. El harness lee lo que toca y lo pone en el contexto. Guarda decisiones y preferencias; **nunca** contraseñas.

## Caché de prompts
Muchos proveedores cobran menos por la parte **inicial** del prompt si es idéntica a la de una llamada reciente. Para aprovecharlo, pon primero lo que no cambia y al final lo que cambia:

~~~
instrucciones → herramientas → documentos fijos → conversación → pregunta de ahora
~~~

Si pones la hora exacta en la primera línea, el principio cambia siempre y la caché no sirve.

## Así sí y así no
- **Sí** mide cuántos tokens ocupa cada parte antes de recortar.
- **Sí** apunta el plan en un archivo cuando la tarea es larga.
- **No** conectes veinte servidores "por si acaso": sus herramientas también ocupan sitio.
- **No** arrastres la misma conversación para tareas distintas: empieza una nueva.
