---
id: l-br-tablas
grupo: basesredes
min: 17
titulo: Del dibujo a las tablas
resumen: Las reglas para convertir cada entidad y cada relación en tablas, con claves que la base de datos vigila por ti.
practica: br-2
objetivos:
- Convertir relaciones 1:1, 1:N y N:M en tablas.
- Escribir claves primarias, foráneas y reglas en SQL.
- Elegir dónde va cada clave foránea.
clave:
- En 1:N, la clave foránea va en el lado de muchos.
- N:M necesita una tabla nueva, con las dos claves juntas como clave primaria.
- En 1:1, clave foránea con UNIQUE.
- La base de datos rechaza lo que rompe las reglas, falle quien falle.
---
## Dos palabras primero
- **Clave primaria** (PRIMARY KEY): la columna que identifica cada fila. No se repite.
- **Clave foránea** (FOREIGN KEY): una columna que guarda la clave de **otra** tabla. Es una flecha hacia una fila.

~~~
duenos                 mascotas
id  nombre             id  nombre  dueno_id
1   Ana                10  Luna    1   ──▶ Ana
2   Beto               11  Max     1   ──▶ Ana
                       12  Coco    2   ──▶ Beto
~~~

## Regla 1: cada entidad, una tabla
Sus atributos son las columnas. Su identificador es la clave primaria.

**CREATE TABLE** crea una tabla. Entre paréntesis va una columna por línea: nombre, tipo y reglas, con una coma entre ellas. La última no lleva coma. **INTEGER** es un número entero, **REAL**, uno con decimales, y **TEXT**, un texto.

~~~
CREATE TABLE duenos (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  telefono TEXT
);
~~~

**NOT NULL** quiere decir "no puede faltar". El teléfono sí puede faltar.

## Regla 2: en 1:N, la flecha sale del lado de muchos
Un dueño, muchas mascotas. ¿Dónde guardo la conexión?

- En el dueño **no cabe**: habría que meter una lista en una casilla.
- En la mascota sí: cada una tiene **un** dueño.

~~~
CREATE TABLE mascotas (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  dueno_id INTEGER NOT NULL REFERENCES duenos(id)
);
~~~

**REFERENCES** crea la clave foránea. Como la mascota necesita dueño, lleva NOT NULL. Si fuera opcional, se quita.

## Regla 3: N:M necesita una tabla en medio
Estudiantes y materias. No cabe en ninguno de los dos lados. Se crea una tabla **con una fila por pareja**:

~~~
CREATE TABLE matriculas (
  estudiante_id INTEGER NOT NULL REFERENCES estudiantes(id),
  materia_id INTEGER NOT NULL REFERENCES materias(id),
  nota REAL,
  PRIMARY KEY (estudiante_id, materia_id)
);
~~~

- La clave primaria son **las dos columnas juntas**. Un estudiante puede repetirse y una materia también. Lo que no se repite es la pareja.
- La nota, que era de la relación, vive aquí.

¿Y si puede cursar dos veces la misma materia? Entonces la pareja sí se repite. Añade el semestre a la clave.

## Regla 4: en 1:1, una flecha que no se repite
Pon la clave foránea en un lado y añade **UNIQUE**, que prohíbe repetir valores. Sin UNIQUE sería 1:N.

~~~
persona_id INTEGER NOT NULL UNIQUE REFERENCES personas(id)
~~~

Ponla en el lado que **siempre** tiene pareja. Todo pasaporte tiene persona, pero no toda persona tiene pasaporte. Así no quedan huecos.

## Regla 5: varios valores, otra tabla
Un dueño con tres teléfonos no lleva las columnas telefono1, telefono2 y telefono3. Lleva una tabla **telefonos** con una fila por teléfono.

## Por qué dejar que la base vigile
Tu programa puede tener un error, o pueden llegar dos peticiones a la vez. La base rechaza lo que rompe una regla:

| Intento | Quién lo para |
| --- | --- |
| mascota del dueño 99, que no existe | la clave foránea |
| dos matrículas iguales | la clave primaria |
| dueño sin nombre | NOT NULL |
| borrar un dueño que tiene mascotas | la clave foránea |

Un detalle de **SQLite**: solo vigila las claves foráneas si lo activas en cada conexión con **PRAGMA foreign_keys = ON;**. PostgreSQL lo hace siempre.

Otro de **MySQL 8**: ignora REFERENCES si va en la misma línea de la columna, y no avisa. Ahí se escribe aparte: **FOREIGN KEY (dueno_id) REFERENCES duenos(id)**. Desde la versión 9 valen las dos formas.

Crea primero las tablas a las que apuntan las flechas: primero duenos, después mascotas.

## Ejemplo resuelto a mano
**Pasa a tablas la biblioteca de la lección anterior, guardando todos los préstamos.**

1. Entidades: **autores**(id, nombre), **libros**(id, titulo), **socios**(id, nombre).
2. Autor y libro, N:M: **autorias**(autor_id, libro_id). Clave: las dos.
3. Socio y libro, N:M con fecha: **prestamos**(socio_id, libro_id, fecha).
4. ¿Clave de prestamos? La pareja no sirve: una socia puede llevarse el mismo libro en enero y en junio. Clave: **las tres columnas**.
5. ¿Y dos veces el mismo día? Si puede pasar, mejor un **id** propio para cada préstamo.

Son 5 tablas para 3 entidades y 2 relaciones N:M.

## Ejercicios
1. Un equipo tiene muchos jugadores y cada jugador, un equipo. ¿Dónde va la clave foránea?
2. ¿Cuántas tablas salen de 4 entidades, una relación 1:N y dos N:M?
3. Un curso lo dictan varios profesores y cada profesor dicta varios. ¿Qué tablas hacen falta?
4. ¿Qué pasa si en matriculas la clave primaria es solo estudiante_id?
5. Cada empleado puede tener un carro de la empresa, y cada carro es siempre de un empleado. ¿Dónde pones la clave?

## Solución de los ejercicios
1. En **jugadores**: equipo_id.
2. 4 + 2 = **6**. La 1:N no crea tabla.
3. **cursos**, **profesores** y una en medio con curso_id y profesor_id.
4. Cada estudiante podría cursar **una sola** materia.
5. En **carros**: empleado_id con NOT NULL y UNIQUE. Todo carro tiene empleado.
