---
id: l-rd-parcial
grupo: requisitos
min: 55
titulo: Mini parcial de requisitos y diseño
resumen: Cinco preguntas de papel, como en la universidad, con la solución explicada, y un reto final que planea BusTicket.
practica: rd-8
objetivos:
- Resolver sin mirar las lecciones.
- Justificar cada decisión con una regla.
- Saber qué tema te conviene repasar.
clave:
- Un requisito sin medida no se puede comprobar.
- Cada flujo alternativo dice dónde sale y dónde vuelve.
- El rombo lleno va en el lado del todo.
- La ruta crítica es la de holgura cero.
---
## Cómo hacerlo
- Papel, lápiz y **50 minutos**. Sin lecciones ni Python. Puedes usar una calculadora.
- Son 5 preguntas de **1 punto**. Se aprueba con 3, como en los parciales anteriores.
- Explica cada respuesta. Después abre las soluciones y ponte la nota.
- Al final, haz el reto de código. No es parte de la nota.

## Pregunta 1: requisitos
Una biblioteca pide: "Que los socios reserven libros desde casa. Que la página no falle y que buscar sea ágil. Lo de los audiolibros, para otro año".

a) Escribe un requisito funcional. b) Convierte "buscar sea ágil" en un requisito que se pueda comprobar. c) ¿En qué grupo de MoSCoW van los audiolibros? d) Si acuerdan 99,8 % en un mes de 30 días, ¿cuántos minutos puede fallar?

## Pregunta 2: caso de uso
"Para reservar, el socio debe haber iniciado sesión. Busca un libro, pulsa Reservar y recibe un aviso con la fecha. Si todos los ejemplares están prestados, el sistema le ofrece apuntarse a la lista de espera y ahí acaba. Si ya tiene 5 reservas, se lo dice y vuelve a la búsqueda."

a) Di el actor y la precondición. b) Escribe el flujo principal numerado. c) Escribe los alternativos con su número y adónde van. d) ¿Cuántas pruebas necesitas, como mínimo?

## Pregunta 3: clases
"Una clínica tiene varios consultorios, que no existen sin ella. En la clínica trabajan médicos, que pueden trabajar también en otras. Un pediatra es un médico."

a) Di qué unión hay en cada caso. b) ¿En qué lado va el rombo? c) Escribe la multiplicidad entre clínica y consultorio, y entre clínica y médico. d) ¿Cómo se escribe en Python la primera línea de Pediatra?

## Pregunta 4: actividades y secuencia
Un pedido: inicio → ¿hay existencias?. Si no, → avisar → fin. Si sí, → cobrar → ¿aprobado?. Si no, → avisar. Si sí, → enviar → fin.

a) ¿Cuántos pasos y cuántas flechas hay? b) ¿Qué complejidad tiene? Compruébala con los rombos. c) La tienda llama al banco y espera. ¿Puede contestar al cliente antes de que el banco responda? ¿Por qué?

## Pregunta 5: estimar y planear
| Tarea | Días (o, m, p) | Espera a |
| --- | --- | --- |
| A | 1, 2, 3 | nada |
| B | 2, 5, 14 | A |
| C | 3, 4, 5 | A |
| D | 1, 1, 1 | B y C |

a) Calcula el esperado de cada una. b) Con esos días, ¿cuánto dura el proyecto y cuál es la ruta crítica? c) ¿Qué holgura tiene C? d) ¿Cuál es la σ de la ruta crítica?

## Solución 1
a) Por ejemplo: "El socio puede reservar un libro desde la web". (0,2 puntos)

b) Por ejemplo: "El 95 % de las búsquedas tarda **1 segundo** o menos". Vale cualquier número, si dice qué se mide y cuánto. (0,3 puntos)

c) **Won't**: esta vez no. (0,2 puntos)

d) Falla el 0,2 %. 43 200 · 0,2 / 100 = **86,4 minutos**. (0,3 puntos)

## Solución 2
a) Actor: **el socio**. Precondición: **ha iniciado sesión**. (0,2 puntos)

b) 1. Busca un libro. 2. Pulsa Reservar. 3. Recibe un aviso con la fecha. (0,2 puntos)

c) **2a**. Todos los ejemplares están prestados: le ofrece la lista de espera. **Termina**. **2b**. Ya tiene 5 reservas: se lo dice. **Vuelve al paso 1**. (0,4 puntos)

d) **3**: el flujo principal, 2a y 2b. Una cuarta, sin sesión, es buena idea. (0,2 puntos)

## Solución 3
a) Clínica y consultorio, **composición**. Clínica y médico, **agregación** o asociación simple, porque el médico sigue existiendo. Pediatra y médico, **herencia**. (0,4 puntos)

b) En el lado de **la clínica**, que es el todo. (0,2 puntos)

c) Clínica 1 y consultorio 1..* (el texto dice "varios"; también vale *). Clínica 1..* y médico *. (0,2 puntos)

d) **class Pediatra(Medico):** (0,2 puntos)

## Solución 4
a) Pasos: inicio, ¿existencias?, avisar, cobrar, ¿aprobado?, enviar, fin: **7**. Flechas: inicio→¿existencias?, ¿existencias?→avisar, ¿existencias?→cobrar, cobrar→¿aprobado?, ¿aprobado?→avisar, ¿aprobado?→enviar, avisar→fin, enviar→fin: **8**. (0,4 puntos)

b) 8 − 7 + 2 = **3**. Hay 2 rombos, y 2 + 1 = 3. (0,3 puntos)

c) **No**. Está esperando, y sin la respuesta no sabe si se cobró. Primero contesta el último al que llamaron. (0,3 puntos)

## Solución 5
a) A: 12 / 6 = **2**. B: (2 + 20 + 14) / 6 = **6**. C: 24 / 6 = **4**. D: 6 / 6 = **1**. (0,3 puntos)

b) A de 0 a 2. B de 2 a 8. C de 2 a 6. D de 8 a **9**. Dura 9 días, con ruta **A, B, D**. (0,3 puntos)

c) C acaba en 6 y puede acabar en 8: **2 días**. (0,2 puntos)

d) σ de A: 2 / 6 = 0,33. De B: 12 / 6 = 2. De D: 0. √(0,11 + 4 + 0) = √4,11 = **2,03 días**. (0,2 puntos)

## Qué repasar
| Si fallaste | Vuelve a |
| --- | --- |
| La 1 | [Requisitos](#/leccion/l-rd-requisitos) |
| La 2 | [Casos de uso](#/leccion/l-rd-casos) |
| La 3 | [Diagrama de clases](#/leccion/l-rd-clases) |
| La 4 | [Secuencia y actividades](#/leccion/l-rd-secuencia) |
| La 5 | [Estimar](#/leccion/l-rd-estimar) y [Ciclo de vida y plan](#/leccion/l-rd-ciclo) |
