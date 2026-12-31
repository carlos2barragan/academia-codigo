---
id: l-br-modelo
grupo: basesredes
min: 15
titulo: Modelo entidad-relación: dibujar antes de crear tablas
resumen: Qué cosas hay que guardar, qué se sabe de cada una y cómo se relacionan, en un dibujo que cualquiera entiende.
practica: br-1
objetivos:
- Encontrar entidades, atributos y relaciones en un texto.
- Decidir si una relación es de uno a uno, de uno a muchos o de muchos a muchos.
- Distinguir lo que dicen los datos de lo que dice la regla.
clave:
- Entidad: una cosa de la que guardas datos. Atributo: un dato suyo.
- Para la cardinalidad, haz dos preguntas, una en cada dirección.
- Unos datos de ejemplo no demuestran una regla. La regla la da el negocio.
---
## Primero el plano, después la casa
Nadie pone ladrillos sin un plano. Con los datos pasa igual: antes de crear tablas, dibuja **qué guardas**.

Ese dibujo se llama **modelo entidad-relación**. No habla de SQL. Puedes enseñárselo a quien te encargó el programa y preguntarle: "¿es así?".

## Las tres piezas
Una veterinaria te cuenta: "Cada **dueño** tiene nombre y teléfono. Trae a sus **mascotas**, que tienen nombre y especie."

| Pieza | Qué es | Aquí | En el dibujo |
| --- | --- | --- | --- |
| Entidad | una cosa de la que guardas datos | dueño, mascota | rectángulo |
| Atributo | un dato de esa cosa | teléfono, especie | óvalo |
| Relación | cómo se conectan dos cosas | trae a | rombo |

~~~
 [ DUEÑO ] ----< trae a >---- [ MASCOTA ]
   nombre                       nombre
   teléfono                     especie
~~~

Los corchetes hacen de rectángulo, y los signos < y >, de rombo.

Un truco: en el texto, las entidades suelen ser **sustantivos** y las relaciones, **verbos**.

¿Es entidad o atributo? Si solo es un dato, es un atributo. Si quieres guardar cosas **sobre ello**, es una entidad. La ciudad del dueño es un atributo. Pero si guardas el alcalde y los habitantes de cada ciudad, ya es una entidad.

## Quién es quién: el identificador
Dos dueños pueden llamarse Ana. Hace falta un dato que **no se repita nunca**: un documento, o un número que pones tú. Es el **identificador**. En el dibujo se subraya.

## Cardinalidad: ¿uno o muchos?
La **cardinalidad** dice con cuántos se puede relacionar cada uno. Haz **dos preguntas**:

1. ¿Cuántas mascotas puede tener un dueño? **Muchas**.
2. ¿Cuántos dueños puede tener una mascota, en esta veterinaria? **Uno**.

Es una relación de **uno a muchos**. Se escribe **1:N**. La N quiere decir "varios".

| Tipo | Ejemplo | Se lee |
| --- | --- | --- |
| 1:1 | persona y pasaporte vigente de un país | uno con uno |
| 1:N | dueño y mascota | uno con muchos |
| N:1 | mascota y dueño | la misma, leída al revés |
| N:M | estudiante y materia | muchos con muchos |

En N:M se usan dos letras porque los dos números pueden ser distintos.

## ¿Es obligatorio?
Otra pregunta: ¿puede haber un dueño sin mascotas? Si se acaba de registrar, sí: su participación es **opcional**. ¿Puede haber una mascota sin dueño? Aquí no: es **obligatoria**.

## Los datos no son la regla
Miras la lista y cada dueño tiene una sola mascota. ¿Es 1:1? **No lo sabes.** Quizá mañana alguien trae la segunda.

Los datos de hoy pueden **desmentir** una regla: si una mascota aparece con dos dueños, no es 1:N. Pero no pueden demostrarla. Para eso, pregunta.

## Atributos de la relación
Un estudiante se inscribe en una materia y saca una **nota**. ¿De quién es la nota? No es del estudiante: tiene muchas. Tampoco de la materia. Es de **la pareja**: es un atributo de la relación.

## Ejemplo resuelto a mano
**"En la biblioteca, cada libro tiene título y uno o varios autores. De cada autor se guarda el nombre. Los socios se llevan libros prestados y se anota la fecha."**

1. **Sustantivos con datos propios:** LIBRO (título), AUTOR (nombre), SOCIO.
2. **Verbos:** un autor escribe libros; un socio se lleva libros.
3. **Autor y libro:** un autor escribe varios libros y un libro puede tener varios autores: **N:M**.
4. **Socio y libro:** con el tiempo, un socio se lleva varios libros y un libro pasa por varios socios: **N:M**.
5. **La fecha** es de la pareja socio y libro: va en la relación.

~~~
[AUTOR] --N--< escribe >--M-- [LIBRO] --M--< se lleva >--N-- [SOCIO]
                                              fecha
~~~

6. **Lo que falta por preguntar:** ¿se guardan los préstamos ya devueltos? Si solo importa quién lo tiene **ahora**, cada libro tiene un socio como mucho, y sería 1:N.

## Ejercicios
1. En "cada médico atiende en un consultorio y guarda su especialidad", ¿qué es la especialidad?
2. ¿Qué cardinalidad hay entre país y su capital, si cada país tiene una sola?
3. ¿Y entre canción y lista de reproducción?
4. En una tienda, ¿de quién es el dato "cantidad" en "el pedido 7 lleva 3 camisetas"?
5. En tus datos, cada empleado tiene un solo jefe. ¿Puedes asegurar que la regla es esa?

## Solución de los ejercicios
1. Un **atributo** del médico.
2. **1:1**.
3. **N:M**: una canción está en muchas listas y una lista tiene muchas canciones.
4. De **la relación** entre pedido y camiseta.
5. **No**. Los datos no la contradicen, pero hay que preguntarlo.
