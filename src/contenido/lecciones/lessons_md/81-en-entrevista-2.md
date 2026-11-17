---
id: l-en-entrevista-2
grupo: en-entrevista
min: 28
titulo: Historias con STAR y la entrevista técnica
resumen: Cómo responder "cuéntame una vez que..." y cómo razonar en voz alta en una prueba de programación.
practica: ing-entrevista-3, ing-entrevista-4
objetivos:
- Contar una historia de trabajo con principio, acción y resultado.
- Hablar de fortalezas y debilidades sin complicarte.
- Preguntar, pensar en voz alta y reconocer que no sabes algo.
clave:
- STAR es situación, tarea, acción y resultado, y casi todo va en pasado.
- Antes de programar, pregunta y repite el problema con tus palabras.
- Pensar en voz alta puntúa aunque no termines.
- Si no sabes, di cómo lo averiguarías.
---
## Las preguntas de historias
Suenan así:

~~~
Tell me about a time when you had a problem.         Cuéntame una vez que tuviste un problema.
Describe a difficult project.                        Describe un proyecto difícil.
How do you handle pressure?                          ¿Cómo llevas la presión?
~~~

Se responden con **STAR**:

| Letra | Qué cuentas | Cuánto |
| `Situation` | dónde estabas y qué pasaba | 1 o 2 frases |
| `Task` | qué te tocaba a ti | 1 frase |
| `Action` | qué hiciste tú, paso a paso | lo más largo |
| `Result` | cómo acabó y qué aprendiste | 1 o 2 frases |

## Una historia de ejemplo
~~~
Last spring, our website was very slow.              La primavera pasada nuestra web iba muy lenta.
I was in charge of the product page.                 Yo llevaba la página de productos.
First, I measured how long each part took.           Primero medí cuánto tardaba cada parte.
Then I found a query that ran too many times.        Luego encontré una consulta que se repetía demasiado.
After that, I added a cache.                         Después añadí una caché.
In the end, the page loaded twice as fast.           Al final la página cargaba el doble de rápido.
I learned to measure before changing code.           Aprendí a medir antes de cambiar el código.
~~~

Usa `I` para lo que hiciste tú. Si dices siempre `we`, no saben cuál fue tu parte.

## Verbos en pasado para historias
| Presente | Pasado | Presente | Pasado |
| `have` | `had` | `find` | `found` |
| `is` | `was` | `write` | `wrote` |
| `check` | `checked` | `read` | `read` |
| `ask` | `asked` | `speak` | `spoke` |
| `decide` | `decided` | `tell` | `told` |
| `explain` | `explained` | `give` | `gave` |
| `suggest` | `suggested` | `understand` | `understood` |
| `agree` | `agreed` | `choose` | `chose` |

`ask someone for something` es pedirle algo a alguien: `I asked the client for more details`.

## Fortalezas y debilidades
Da **una** y ponle un ejemplo. En la debilidad, di qué haces para mejorar.

~~~
One of my strengths is that I am patient.            Una de mis fortalezas es que soy paciente.
I am very organized.                                 Soy muy organizado.
Something I need to improve is public speaking.      Algo que debo mejorar es hablar en público.
I used to be shy in meetings.                        Antes era tímido en las reuniones.
Now I prepare my points in advance.                  Ahora preparo mis puntos antes.
~~~

`used to` más verbo cuenta algo que antes pasaba y ya no: `I used to work at night`.

## La prueba técnica: antes de programar
Nunca te lances. Primero confirma que entendiste.

~~~
So, I need to return the biggest number, right?      Entonces debo devolver el mayor, ¿verdad?
Can I assume the numbers are positive?               ¿Puedo suponer que son positivos?
How large can the input be?                          ¿Qué tamaño puede tener la entrada?
Should I handle repeated values?                     ¿Debo tratar valores repetidos?
~~~

## Mientras programas: narra
~~~
My first idea is to sort the list.                   Mi primera idea es ordenar la lista.
This works, but it can be improved.                  Funciona, pero se puede mejorar.
We could store the results in a dictionary.          Podríamos guardar los resultados en un diccionario.
It uses more memory, but it saves time.              Usa más memoria, pero ahorra tiempo.
Now I am going to test it with a small example.      Ahora lo voy a probar con un ejemplo pequeño.
I think there is a mistake on this line.             Creo que hay un error en esta línea.
~~~

| Palabra técnica | Significa |
| `trade-off` | ganas una cosa y pierdes otra |
| `edge case` | caso límite: lista vacía, cero, texto enorme |
| `queue` | cola |
| `stack` | pila |
| `hash map` | diccionario de clave y valor |
| `loop` | bucle |
| `array` | lista, arreglo |

## Cuando no sabes o no entiendes
Es normal y lo esperan. Lo que no vale es callarse.

~~~
Give me a moment to think.                           Deme un momento para pensar.
Sorry, could you say that again?                     Perdón, ¿puede repetirlo?
Do you mean the speed or the memory?                 ¿Se refiere a la velocidad o a la memoria?
I have not seen that before.                         No lo había visto antes.
My guess is that it uses an index.                   Supongo que usa un índice.
~~~

## Practica ahora
Elige un problema real que hayas resuelto (aunque sea en tus estudios) y escríbelo con las cuatro letras. Después resuelve en voz alta, en inglés, cómo sumarías los números de una lista.
