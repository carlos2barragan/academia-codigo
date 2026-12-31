---
id: l-br-normalizar
grupo: basesredes
min: 20
titulo: Normalización: cada dato en un solo sitio
resumen: Qué columna decide a cuál, cómo encontrar las claves con una cuenta y cómo partir una tabla que se repite.
practica: br-3
objetivos:
- Escribir las dependencias entre columnas.
- Calcular un cierre y encontrar las claves candidatas.
- Llevar una tabla a la tercera forma normal.
clave:
- A → B quiere decir que, si sabes A, solo hay un B posible.
- Una clave decide todas las columnas y no le sobra ninguna.
- En tercera forma normal, cada dato depende de la clave, de toda la clave y de nada más que la clave.
- Al partir, la columna que une las dos tablas debe ser clave de una de ellas.
---
## El problema: el mismo dato en veinte sitios

~~~
estudiante  materia   nombre  profesor  oficina  nota
1           Bases     Ana     Ruiz      301      4.5
1           Redes     Ana     Mora      205      3.8
2           Bases     Beto    Ruiz      301      4.0
~~~

El profesor Ruiz cambia de oficina. Hay que corregir **todas** las filas de Bases. Si olvidas una, la tabla dice dos cosas distintas. Es una **anomalía**. Hay tres:

- **Al cambiar:** hay que tocar muchas filas.
- **Al añadir:** no puedes guardar una materia nueva hasta que alguien se inscriba.
- **Al borrar:** si se va el único estudiante de Redes, pierdes la oficina de Mora.

**Normalizar** es partir la tabla para que cada dato esté **una sola vez**.

## Quién decide a quién
**estudiante → nombre** se lee "estudiante decide nombre". Si sabes que el estudiante es el 1, el nombre solo puede ser Ana. Se llama **dependencia funcional**.

En esta tabla:

~~~
estudiante           →  nombre
materia              →  profesor
profesor             →  oficina
estudiante, materia  →  nota
~~~

Al revés no funciona: nombre no decide estudiante, porque puede haber dos Anas.

Como en el modelo, la dependencia es una **regla**. Los datos pueden desmentirla, no demostrarla.

## El cierre: todo lo que puedes saber
Si sabes {materia}, ¿qué más puedes averiguar? Sigue las flechas hasta que no salga nada nuevo:

1. Tengo: materia.
2. materia → profesor. Tengo: materia, profesor.
3. profesor → oficina. Tengo: materia, profesor, **oficina**.
4. Doy otra vuelta. Nada nuevo. Termino.

Eso es el **cierre** de {materia}. Las llaves { } encierran un conjunto, como en el [módulo 1](#/leccion/l-md-conjuntos).

Una flecha con dos columnas a la izquierda solo sirve si ya tienes **las dos**.

## Encontrar la clave
Una **clave candidata** cumple dos cosas:

1. Su cierre son **todas** las columnas.
2. No le **sobra** ninguna: si quitas una, deja de cumplirse.

{estudiante, materia} da todo. {estudiante} solo da nombre, y {materia} no da nota. Es clave.

{estudiante, materia, profesor} también lo da todo, pero profesor sobra: **no** es clave candidata.

Puede haber varias. De ellas eliges una: la **clave primaria**.

## Las tres formas normales
| Forma | Qué pide | Qué la rompe aquí |
| --- | --- | --- |
| Primera (1FN) | un solo valor por casilla | sería meter "Bases, Redes" en una casilla |
| Segunda (2FN) | ningún dato de fuera de la clave depende de **un trozo** de ella | estudiante → nombre |
| Tercera (3FN) | ningún dato de fuera de la clave depende de otro que **no es clave** | profesor → oficina |

Cada una incluye la anterior.

La misma idea, como regla para un programa. La flecha **X → A** respeta la 3FN si pasa **alguna** de estas tres cosas:

1. A ya está en X. No dice nada nuevo.
2. El cierre de X son todas las columnas.
3. A forma parte de alguna clave candidata.

Si no pasa ninguna, rompe la 3FN.

Un ejemplo de la tercera: calle, ciudad → codigo y codigo → ciudad. Codigo no lo decide todo, pero ciudad es parte de la clave {calle, ciudad}. No la rompe.

## Partir la tabla
Por cada flecha que molesta, saca una tabla con sus columnas. Si dos flechas salen de lo mismo, van juntas en una sola tabla. Lo que decide se queda también en la original, para poder unirlas:

~~~
estudiantes (estudiante, nombre)
profesores  (profesor, oficina)
materias    (materia, profesor)
notas       (estudiante, materia, nota)
~~~

La oficina de Ruiz está ahora **una vez**. Con un [JOIN](#/leccion/l-sql-consultas) recuperas la tabla del principio.

**Cuidado al partir.** La columna común tiene que ser clave de una de las dos. Si partes por el nombre y hay dos Anas, al unir salen filas que nunca existieron.

## ¿Siempre hay que normalizar?
Es el punto de partida. A veces se repite un dato **a propósito**. El precio de una venta se copia en la factura, porque debe quedarse como estaba ese día. Hay más casos en [Normalización, ACID y migraciones](#/leccion/l-app-modelo).

## Ejemplo resuelto a mano
**Tabla envios(guia, cliente, ciudad, transportadora, telefono). Reglas: guia → cliente, guia → transportadora, cliente → ciudad, transportadora → telefono.**

1. **Cierre de {guia}:** guia, cliente, transportadora, ciudad, telefono. Son todas.
2. **¿Sobra algo?** Es una sola columna. **guia es clave**. ¿Hay otra? A guia no la decide nadie, así que está en todas las claves: es la única.
3. **2FN:** la clave tiene una columna, no hay trozos. Se cumple.
4. **3FN:** cliente → ciudad. Cliente no es clave y ciudad no está en la clave: **la rompe**. transportadora → telefono, igual.
5. **Parto:** clientes(cliente, ciudad), transportadoras(transportadora, telefono), envios(guia, cliente, transportadora).

## Ejercicios
Con la tabla R(a, b, c, d) y las reglas a → b, b → c:

1. ¿Cuál es el cierre de {a}?
2. ¿Cuál es la clave candidata?
3. ¿Qué flechas rompen la 3FN?
4. ¿Cómo la partirías?
5. Con R(a, b) y a → b, b → a, ¿cuántas claves candidatas hay?

## Solución de los ejercicios
1. **{a, b, c}**.
2. **{a, d}**: ninguna flecha llega a a ni a d, así que tienen que estar. Su cierre son las cuatro.
3. **Las dos**: ni a ni b dan todo, y b y c no están en la clave.
4. **(a, b)**, **(b, c)** y **(a, d)**.
5. **Dos**: {a} y {b}.
