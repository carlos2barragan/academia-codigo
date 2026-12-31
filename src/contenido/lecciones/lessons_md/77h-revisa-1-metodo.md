---
id: l-rv-metodo
grupo: revisa
min: 9
titulo: Cómo revisar el código que te da una IA
resumen: Cinco pasadas cortas, siempre en el mismo orden, para saber si un código que parece correcto lo es.
practica: rv-1, rv-8
objetivos:
- Revisar un cambio en cinco pasadas.
- Elegir los valores que más fallos descubren.
- Decidir si aceptas, corriges o devuelves un cambio.
clave:
- Que se lea bien no significa que esté bien.
- Compara el código con el encargo, frase por frase.
- Si no sabes explicar una línea, todavía no la aceptes.
---
## Por qué cuesta tanto
Un código escrito por una persona con prisa suele tener mala pinta: nombres raros, trozos a medias. Eso te pone en alerta.

El de una IA tiene **buena pinta siempre**: nombres claros, comentarios y un mensaje seguro de sí mismo. También cuando está mal. La pista de "esto se ve feo" ya no te sirve. Necesitas un método.

## Las cinco pasadas
Hazlas en este orden. Cada una mira una sola cosa.

| Pasada | Pregunta | Ejemplo de fallo |
| --- | --- | --- |
| 1. Encargo | ¿Hace lo que pedí, y solo eso? | Pediste "hasta el día 31" y el 31 ya no vale |
| 2. Bordes | ¿Qué pasa en el límite y con nada? | Falla con una lista vacía |
| 3. Efectos | ¿Cambia algo que no le toca? | Vacía la lista que le pasas |
| 4. Peligros | ¿Entra algo de fuera sin comprobar? | Pega el texto del usuario en el SQL |
| 5. Pruebas | ¿Las he visto fallar? | Una prueba que siempre sale en verde |

## Pasada 1: el encargo, frase por frase
Pon el encargo a la izquierda y el código a la derecha. Para cada frase, señala con el dedo la línea que la cumple.

~~~
El encargo                          El código
"Edad mínima: 18"              →    if edad > 18:     ✗ ¿y los de 18?
"Avisa si falta el nombre"     →    (nada)            ✗ no está
"Guarda la fecha"              →    fecha = hoy()     ✓
~~~

La frase **sin línea** es un fallo. Y la línea **sin frase** también merece una pregunta: ¿quién pidió esto?

## Pasada 2: los bordes
No pruebes números al azar. Prueba donde **cambia la regla**. Si el descuento empieza en 100:

- **99**, **100** y **101**: justo antes, justo en el borde y justo después,
- **0** y **negativos**,
- **nada**: lista vacía, texto vacío, None,
- **repetidos** y **empates**.

Cuando alguien te diga "probado con 10, 30 y 80", pregúntate qué hay entre esos números.

## Pasada 3: los efectos
Mira si la función **cambia lo que recibe**. Estas señales te avisan: `append`, `pop`, `sort` y `del` sobre un dato que llegó de fuera, y listas como valor por defecto.

## Pasada 4: los peligros
Sigue cada dato que viene de una persona o de internet hasta donde se usa. Si acaba dentro de una consulta, un comando, una ruta de archivo o una página, tiene que pasar antes por un control. Lo tienes entero en [la lista de seguridad](#/leccion/l-seg-lista).

## Pasada 5: las pruebas
Rompe el código a propósito, por ejemplo cambiando un `<` por `<=`, y ejecuta las pruebas. Si siguen en verde, no estaban probando eso.

## Y ahora decide
- **Acepta** si las cinco pasadas salen limpias y sabes explicar cada línea.
- **Corrige tú** si es un detalle.
- **Devuélvelo** si no entiendes una parte o hay varios fallos. Di qué frase del encargo no se cumple y con qué valor lo has visto.

"No funciona" no ayuda a nadie. "Con total = 20 devuelve 0 y debería ser 3" se arregla en un minuto, lo lea una persona o una IA.
