---
id: l-br-parcial
grupo: basesredes
min: 50
titulo: Mini parcial de bases de datos y redes
resumen: Cinco preguntas de papel, como en la universidad, con la solución explicada, y un reto final que mide el viaje de cada petición.
practica: br-8
objetivos:
- Resolver sin mirar las lecciones.
- Justificar cada decisión con una regla.
- Saber qué tema te conviene repasar.
clave:
- Para la cardinalidad, pregunta en las dos direcciones.
- Una clave decide todo y no le sobra nada.
- En rutas gana la que tiene más bits de red.
- El orden del viaje es DNS, TCP, TLS y HTTP.
---
## Cómo hacerlo
- Papel, lápiz y **45 minutos**. Sin lecciones ni Python. Puedes usar una calculadora sencilla.
- Son 5 preguntas de **1 punto**. Se aprueba con 3, como en los parciales anteriores.
- Explica cada respuesta. Después abre las soluciones y ponte la nota.
- Al final, haz el reto de código. No es parte de la nota.

## Pregunta 1: modelo
"Un festival tiene escenarios, con nombre y aforo. En cada escenario hay varios conciertos. Cada concierto es en un solo escenario y tiene una hora. En un concierto tocan una o varias bandas, y una banda puede tocar en varios conciertos. Se guarda cuánto cobra cada banda por cada concierto."

a) Di las entidades y sus atributos. b) Di las relaciones y su cardinalidad. c) ¿De quién es el dato de cuánto cobra?

## Pregunta 2: tablas
a) Pasa el festival a tablas y di la clave primaria de cada una. b) ¿Dónde están las claves foráneas? c) ¿Qué regla impide apuntar dos veces a la misma banda en el mismo concierto?

## Pregunta 3: normalización
Tabla reservas(codigo, huesped, telefono, habitacion, piso). Reglas: codigo → huesped, codigo → habitacion, huesped → telefono, habitacion → piso.

a) ¿Cuál es el cierre de {huesped}? b) ¿Cuál es la clave? c) ¿Qué flechas rompen la 3FN? Parte la tabla.

## Pregunta 4: direcciones y TCP
a) ¿En qué red está 10.0.0.77/27? ¿Cuántas direcciones tiene?

b) Un router tiene 10.0.0.0/8 hacia A, 10.0.0.64/26 hacia B y 0.0.0.0/0 hacia C. ¿Por dónde va 10.0.0.77? ¿Y 10.0.0.200?

c) Se mandan 12 letras en trozos de 5. Llegan el 0 y el 10. ¿Qué ACK se contesta tras cada uno?

## Pregunta 5: el viaje
DNS tarda 40 ms y cada ida y vuelta, 60 ms. Todo empieza sin nada guardado.

a) ¿Cuánto tarda https://cine.com/? b) ¿Y después https://cine.com/salas? c) ¿Y después https://fotos.cine.com/1.jpg? d) ¿Qué tres cosas da TLS?

## Solución 1
a) ESCENARIO (nombre, aforo), CONCIERTO (hora), BANDA (nombre). (0,4 puntos)

b) Escenario y concierto, **1:N**. Concierto y banda, **N:M**. (0,4 puntos)

c) De **la relación** entre banda y concierto: la misma banda puede cobrar distinto en cada uno. (0,2 puntos)

## Solución 2
a) **escenarios**(id, nombre, aforo), **conciertos**(id, hora, escenario_id), **bandas**(id, nombre), **actuaciones**(concierto_id, banda_id, pago). Las tres primeras, clave id. La última, **concierto_id y banda_id juntas**. (0,5 puntos)

b) En conciertos, **escenario_id**, porque es el lado de muchos. En actuaciones, **las dos**. (0,3 puntos)

c) La **clave primaria** de actuaciones. (0,2 puntos)

## Solución 3
a) **{huesped, telefono}**. (0,25 puntos)

b) **{codigo}**: decide huesped y habitacion, y ellos, telefono y piso. Ninguna flecha llega a codigo, así que es la única. (0,25 puntos)

c) **huesped → telefono** y **habitacion → piso**. Quedan huespedes(huesped, telefono), habitaciones(habitacion, piso) y reservas(codigo, huesped, habitacion). (0,5 puntos)

## Solución 4
a) 32 − 27 = 5 bits: bloques de 32, que empiezan en 0, 32, 64, 96... 77 está en el del 64. Red **10.0.0.64**, con **32** direcciones. (0,4 puntos)

b) 10.0.0.64/26 va del 64 al 127. 77 entra en A, B y C; gana la de más bits: **B**. 200 no entra en B: va por **A**. (0,3 puntos)

c) Los trozos son el 0, el 5 y el 10. Tras el 0, **5**. Tras el 10, otra vez **5**, porque falta ese. (0,3 puntos)

## Solución 5
a) 40 + 3 · 60 = **220 ms**. (0,3 puntos)

b) La conexión está abierta: **60 ms**. (0,2 puntos)

c) fotos.cine.com es **otro host**: nombre nuevo y conexión nueva. **220 ms**. (0,2 puntos)

d) **Cifrado**, **integridad** e **identidad**. (0,3 puntos)

## Qué repasar
| Si fallaste | Vuelve a |
| --- | --- |
| La 1 | [Modelo entidad-relación](#/leccion/l-br-modelo) |
| La 2 | [Del dibujo a las tablas](#/leccion/l-br-tablas) |
| La 3 | [Normalización](#/leccion/l-br-normalizar) |
| La 4 | [Direcciones y rutas](#/leccion/l-br-direcciones) y [DNS y TCP](#/leccion/l-br-dns-tcp) |
| La 5 | [El viaje completo](#/leccion/l-br-viaje) |
