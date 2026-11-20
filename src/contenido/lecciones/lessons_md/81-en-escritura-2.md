---
id: l-en-escritura-2
grupo: en-escritura
min: 22
titulo: Commits y pull requests en inglés
resumen: El verbo en imperativo para los commits, las partes de una pull request y cómo comentar y contestar una revisión.
practica: ing-escritura-2, ing-escritura-4
objetivos:
- Escribir mensajes de commit cortos y claros.
- Redactar el título y la descripción de una pull request.
- Comentar el código de otra persona y contestar comentarios con educación.
clave:
- El commit empieza con un verbo en forma base, como una orden.
- El título va en imperativo y la descripción en presente con -s después de This PR.
- Una buena descripción dice qué cambia, por qué y cómo probarlo.
- En las revisiones se pregunta con Could we, no se ordena.
---
## Qué es un commit y cómo se escribe
Un commit es una foto de tus cambios con una nota. Esa nota la leerá otra persona (o tú en seis meses). La costumbre en inglés es escribirla como una **orden corta**:

~~~
Add the export button                       Añade el botón de exportar
~~~

Truco para no equivocarte: la nota completa la frase `If applied, this commit will...` (si se aplica, este commit va a...). Por eso el verbo va en su forma base.

| Mal | Bien |
| `Added the export button` | `Add the export button` |
| `Adding the export button` | `Add the export button` |
| `I add the export button` | `Add the export button` |

## Los verbos de commit
| Verbo | Significa | Ejemplo |
| `add` | añadir | `Add a loading spinner` |
| `fix` | arreglar | `Fix the broken menu` |
| `remove` | quitar | `Remove the old banner` |
| `delete` | borrar | `Delete temporary files` |
| `update` | actualizar | `Update the dependencies` |
| `rename` | renombrar | `Rename the config file` |
| `move` | mover | `Move styles into one folder` |
| `improve` | mejorar | `Improve the startup time` |
| `handle` | controlar un caso | `Handle a missing user` |
| `prevent` | evitar | `Prevent double clicks` |
| `avoid` | evitar | `Avoid extra requests` |
| `use` | usar | `Use environment variables` |
| `show` | mostrar | `Show a friendly message` |
| `validate` | validar | `Validate the phone number` |

## El tipo delante
Muchos equipos ponen el tipo de cambio, dos puntos y el mensaje en minúscula:

| Tipo | Cuándo |
| `feat` | una función nueva |
| `fix` | arreglar un fallo |
| `docs` | solo documentación |
| `refactor` | ordenar el código sin cambiar lo que hace |
| `test` | pruebas |
| `chore` | tareas de mantenimiento |

~~~
feat: add dark colors to the profile page   función nueva
fix: stop the app from freezing             arreglo
docs: explain how to run the project        documentación
test: cover the discount rules              pruebas
~~~

## La pull request
Es la petición de "revisa mis cambios antes de unirlos". Tiene un **título** (como un commit) y una **descripción** (explicas). En la descripción cambia el verbo: como el sujeto es `This PR`, lleva **-s**.

~~~
This PR creates an export button.           Esta PR crea un botón de exportar.
It removes the old download link.           Quita el enlace de descarga antiguo.
It improves the loading time.               Mejora el tiempo de carga.
I have updated the documentation.           He actualizado la documentación.
I have not tested it on tablets yet.        Aún no lo he probado en tabletas.
~~~

Una descripción sencilla y completa:

~~~
What                                        Qué cambia
This PR adds a search field to the list.
Why                                         Por qué
Users cannot find old orders.
How to check                                Cómo comprobarlo
Open the list and type a name.
Notes                                       Notas
The design is not final yet.
~~~

## Revisar el código de otros
Se comenta sobre el código, no sobre la persona. Y se propone en forma de pregunta:

~~~
Could we split this into two functions?     ¿Podríamos partirlo en dos funciones?
What do you think about using a constant?   ¿Qué te parece usar una constante?
I might be wrong, but this can fail.        Puede que me equivoque, pero esto puede fallar.
nit: extra space here.                      detalle menor: sobra un espacio.
Looks good to me.                           Por mí está bien.
Great work!                                 ¡Buen trabajo!
~~~

`nit` es un detalle pequeño que no bloquea. `LGTM` son las siglas de `Looks good to me`.

## Contestar a la revisión
~~~
Thanks for the review!                      ¡Gracias por revisar!
Done, I pushed a new commit.                Hecho, subí un commit nuevo.
Good point, I will update it.               Tienes razón, lo actualizo.
I would rather keep it, and here is why.    Prefiero dejarlo así, y te explico.
Can you give me an example?                 ¿Me puedes dar un ejemplo?
Ready for another look.                     Listo para otra revisión.
~~~

## Practica ahora
1. Piensa en tres cambios que hayas hecho en un programa y escribe un commit para cada uno.
2. Escribe una descripción de PR con las secciones de arriba.
3. Di en voz alta dos comentarios de revisión empezando con `Could we`.
