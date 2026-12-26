---
id: l-of-equipo
grupo: oficio
min: 13
titulo: Trabajar en equipo: una semana real en Scrum y en Kanban
resumen: El día a día de alguien que acaba de empezar, con sus reuniones, sus historias de usuario, su tablero y las frases que se dicen de verdad.
practica: of-10, of-11
objetivos:
- Saber qué se espera de ti en cada reunión de Scrum.
- Escribir una historia de usuario con criterios que se puedan comprobar.
- Usar un tablero Kanban y entender por qué limita el trabajo en curso.
clave:
- Scrum avanza por sprints con un objetivo. Kanban avanza sin ciclos fijos y limita cuántas cosas hay a medias.
- La Review mira el producto con quien lo usa. La Retrospectiva mira la forma de trabajar del equipo.
- Un criterio de aceptación se puede comprobar. "Que sea rápido" no vale; "responde en menos de 2 segundos" sí.
- Terminar una tarea vale más que empezar tres. Si una columna está llena, ayuda a vaciarla.
---
## Por qué lo piden las ofertas
Casi ninguna oferta espera que seas experto en Scrum. Quieren saber que entiendes cómo se reparte el trabajo, que avisas cuando te atascas y que terminas lo que empiezas. En la lección de metodologías ágiles tienes la teoría. Aquí ves cómo se vive una semana normal.

## La semana de Nora, con Scrum
Nora empieza en un equipo que hace la app de una clínica. Trabajan con **sprints**, ciclos de dos semanas. En cada uno persiguen un objetivo.

**Lunes, Sprint Planning.** El **Product Owner**, la persona que ordena la lista de trabajo según su valor, propone: "que un paciente pueda cambiar su cita sin llamar". Ese es el objetivo del sprint. El equipo mira las primeras historias de la lista, pregunta dudas y elige las que caben. Nora pregunta: "¿se puede cambiar una cita para el mismo día?". Nadie lo había pensado. Una pregunta así ahorra días.

**Martes a jueves, Daily Scrum.** Quince minutos como mucho, siempre a la misma hora. El equipo mira cómo va el objetivo y ajusta el plan del día. Nora dice: "Ayer dejé la pantalla lista. Hoy la conecto con la API. Me falta acceso al entorno de pruebas". Un compañero se lo da al terminar.

**Miércoles, una urgencia.** Piden añadir recordatorios "para ya". Nora no contesta "sí" por su cuenta. Lo lleva al Product Owner, que decide si espera o si entra a cambio de otra cosa. Se cambia **qué** se hace, no la calidad.

**Último viernes, Sprint Review.** El equipo enseña lo que funciona a quien lo va a usar. La recepcionista prueba a cambiar una cita y dice: "necesito ver quién la cambió". Eso entra en la lista de trabajo. No es un examen: es una conversación sobre el producto.

**Después, Sprint Retrospective.** Ahora el equipo habla de sí mismo. "Perdimos un día por los accesos." Acuerdan una mejora concreta: preparar una lista de accesos para quien llegue nuevo. La hará Nora esta semana.

| Reunión | Cuándo | Qué sale de ahí |
| --- | --- | --- |
| Sprint Planning | Al empezar | Un objetivo y el trabajo elegido |
| Daily Scrum | Cada día, 15 minutos | El plan de hoy ajustado |
| Sprint Review | Al terminar | Opiniones que cambian la lista |
| Sprint Retrospective | Cierra el sprint | Una mejora en la forma de trabajar |

En el equipo hay también un **Scrum Master**. No es el jefe ni reparte tareas: ayuda a que Scrum funcione y a quitar obstáculos. Quienes construyen el producto se llaman **Developers**, aunque diseñen o prueben.

## Historias de usuario que se entienden
Una **historia de usuario** cuenta una necesidad con tres partes:

~~~
Como paciente,
quiero cambiar la hora de mi cita desde el móvil,
para no perder tiempo llamando por teléfono.
~~~

El **para** es lo más valioso. Si mañana aparece una solución mejor, el para sigue siendo verdad.

Los **criterios de aceptación** dicen cuándo está bien hecha. Una forma muy usada es Dado, cuando, entonces:

~~~
Dado que mi cita es dentro de tres días,
cuando elijo otra hora libre,
entonces veo la hora nueva y la antigua queda libre para otra persona.

Dado que mi cita es dentro de una hora,
cuando intento cambiarla,
entonces veo que ya no es posible y el teléfono de la clínica.
~~~

El primero es el camino feliz. El segundo es el que se olvida, y de ahí salen los errores. Escribe siempre los dos.

Para saber si un criterio es bueno, pregúntate: ¿dos personas mirando la pantalla dirían lo mismo? "Que sea fácil" no pasa la prueba.

Si una historia no cabe en unos días, córtala por **valor**. "Cambiar solo la hora, no el médico" ya le sirve a alguien. "Hacer la base de datos" no le sirve a nadie todavía.

## La semana de Iván, con Kanban
Iván trabaja en soporte. Los avisos llegan sin pedir permiso, así que planificar dos semanas no tiene sentido. Usan **Kanban**: un tablero con columnas y un **límite WIP** (work in progress, trabajo en curso) en cada una.

| Por hacer | En curso (máx. 3) | En revisión (máx. 2) | Hecho |
| --- | --- | --- | --- |
| Factura duplicada | Error al entrar | Correo que no llega | Cambio de logo |
| Texto cortado | Informe lento | Acentos rotos | |

**Lunes.** Iván termina su tarea y la quiere pasar a revisión. No puede: hay dos y el máximo es dos. Entonces **revisa** una de ellas. Sale del tablero, queda un hueco y la suya entra.

**Martes.** Mira "Por hacer" y coge la **primera**. Está ordenada, así que no elige la más divertida. A esto se le llama tirar del trabajo (pull): nadie te lo empuja, lo coges cuando tienes sitio.

**Jueves.** El equipo ve que las tareas pasan de media dos días esperando revisión. El tablero ha enseñado el atasco. Acuerdan revisar cada mañana antes de empezar nada nuevo.

¿Por qué funciona el límite? Porque diez tareas a medias no le sirven a nadie. Con menos cosas abiertas, cada una termina antes. Lo que se mide es el **tiempo de ciclo**: cuánto pasa desde que empiezas algo hasta que se entrega.

En el reto vas a programar ese tablero. Ten presentes estas dos ideas: se comprueba todo **antes** de mover nada, y "no tiene límite" es distinto de "el límite es 0".

## Cara a cara

| | Scrum | Kanban |
| --- | --- | --- |
| Ritmo | Sprints de duración fija | Flujo continuo |
| Límite | Lo que cabe en el sprint | Tareas por columna |
| Cambios | Se negocian para no romper el objetivo | Entran cuando hay hueco |
| Papeles | Product Owner, Scrum Master, Developers | No impone ninguno |
| Encaja bien | Construir un producto | Soporte, operaciones, mantenimiento |

Muchos equipos mezclan los dos: sprints con límites por columna. Los nombres importan menos que la pregunta de fondo: ¿estamos entregando algo útil a menudo?

## Lo que se espera de ti al empezar
- **Mantén el tablero al día.** Si no está en el tablero, para el equipo no existe.
- **Avisa pronto.** "Llevo dos horas con esto y no avanzo" el martes es una ayuda. El viernes es un problema.
- **Pide que te expliquen el para.** Harás mejor el trabajo.
- **Haz cambios pequeños.** Una propuesta de 100 líneas se revisa hoy. Una de 2000, algún día.
- **Pregunta qué significa "terminado".** Suele incluir pruebas en verde, código revisado y documentación al día. En Scrum se llama Definition of Done.

## Cómo contarlo en una entrevista
Si has usado un tablero en tus proyectos personales, dilo tal cual: "Uso un tablero de GitHub Projects con tres columnas y como mucho dos tareas a la vez, porque antes empezaba todo y no terminaba nada". Es concreto, es verdad y demuestra que entiendes la idea. No digas que has sido Scrum Master si no lo has sido.
