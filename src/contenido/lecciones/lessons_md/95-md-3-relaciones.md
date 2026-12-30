---
id: l-md-relaciones
grupo: discretas
min: 16
titulo: Relaciones y funciones: quién va con quién
resumen: Qué es una relación, cuándo es reflexiva, simétrica o transitiva, y qué hace especial a una función.
practica: md-4, md-5
objetivos:
- Escribir una relación como un conjunto de parejas.
- Comprobar si es reflexiva, simétrica y transitiva.
- Distinguir una función inyectiva, sobreyectiva y biyectiva.
clave:
- Una relación es un conjunto de parejas.
- Para decir que una propiedad falla basta con un ejemplo en contra.
- En una función, cada elemento de entrada tiene exactamente una salida.
- Biyectiva es inyectiva y sobreyectiva a la vez, y es la que se puede deshacer.
---
## Una relación es una lista de parejas
En una red social, "sigue a" es una **relación** entre personas:

R = {(Ana, Beto), (Beto, Ana), (Ana, Caro)}

La pareja (Ana, Caro) dice que Ana sigue a Caro. No dice que Caro siga a Ana. Una relación es un subconjunto del producto cartesiano: de todas las parejas posibles, las que se cumplen.

## Las tres propiedades
Aparecen dos símbolos nuevos: **∀** se lee "para todo" y **∃** se lee "existe al menos uno".

| Propiedad | Qué pide | Con símbolos | Ejemplo |
| --- | --- | --- | --- |
| Reflexiva | Cada uno va consigo mismo | ∀a: (a, a) ∈ R | "tiene la misma edad que" |
| Simétrica | Si va en un sentido, vuelve | si (a, b) ∈ R, entonces (b, a) ∈ R | "es hermano o hermana de" |
| Transitiva | Los pasos se pueden saltar | si (a, b) y (b, c) ∈ R, entonces (a, c) ∈ R | "es más alto que" |

La primera se lee así: "para todo a, la pareja (a, a) está en R". Con ∃ se escribe lo contrario: ∃a: (a, a) ∉ R, "existe al menos un a cuya pareja (a, a) no está en R".

Para demostrar que **falla**, basta un caso: un **contraejemplo**. Para demostrar que se cumple hay que mirar **todos**.

Un detalle que cae en los parciales: si no hay ninguna pareja que cumpla el "si…", la propiedad **se cumple**. Es la misma promesa de la implicación: nadie la ha roto.

## Relación de equivalencia
Cuando se cumplen **las tres**, se llama **relación de equivalencia**. Sirve para repartir en grupos.

"Nació el mismo mes que" lo es: reparte a la gente en 12 grupos, y cada persona está en uno solo. Un `GROUP BY` de SQL hace eso.

## Funciones
Una **función** es una relación especial: **cada elemento de entrada tiene exactamente una salida**.

- El conjunto de entradas es el **dominio**.
- El conjunto de salidas permitidas es el **codominio**.

Se escribe f: A → B. Aquí la flecha no es la implicación: se lee "f va de A a B".

"Cada estudiante tiene un código" es función. "Cada estudiante tiene un teléfono" deja de serlo si alguien tiene dos, o ninguno.

En Python un diccionario se parece mucho: cada clave tiene un solo valor.

## Inyectiva, sobreyectiva y biyectiva
| Tipo | Qué pide | Con estudiantes y sillas |
| --- | --- | --- |
| Inyectiva | Nadie comparte salida | No hay dos en la misma silla |
| Sobreyectiva | Se usan todas las salidas | No queda ninguna silla vacía |
| Biyectiva | Las dos cosas | Una silla para cada uno, y ninguna libre |

Solo la **biyectiva** se puede deshacer: dada la silla, sabes quién está. Por eso, para descifrar un mensaje, dos mensajes distintos no pueden dar el mismo resultado. En cambio, una función hash no es inyectiva: dos textos pueden dar el mismo resultado.

## Ejemplo resuelto a mano
**A = {1, 2, 3} y R = {(1,1), (2,2), (3,3), (1,2), (2,1), (2,3)}. ¿Es de equivalencia?**

1. **Reflexiva:** están (1,1), (2,2) y (3,3). **Sí.**
2. **Simétrica:** está (2,3). ¿Está (3,2)? No. **Falla.**
3. **Transitiva:** están (1,2) y (2,3). ¿Está (1,3)? No. **Falla.**

No es de equivalencia. Bastaba con el paso 2 para saberlo.

## Otro ejemplo: demostrar que sí, y formar los grupos
**En {1, 2, 3, 4, 5, 6}, a va con b cuando a − b es múltiplo de 3. ¿Es de equivalencia?**

Un **múltiplo de 3** es 3 por un entero: …, −3, 0, 3, 6… Aquí no miro pareja por pareja: razono con letras, y así vale para todas.

1. **Reflexiva:** a − a = 0, que es múltiplo de 3. **Sí.**
2. **Simétrica:** si a − b es múltiplo de 3, b − a es el mismo número con el signo cambiado. También lo es. **Sí.**
3. **Transitiva:** a − c = (a − b) + (b − c). Si sumas dos múltiplos de 3, sale un múltiplo de 3. **Sí.**

Es de equivalencia. Para sacar los grupos, coge el 1 y busca a todos los que van con él: el 4. Sigue con el primero que quede suelto:

**{1, 4}, {2, 5} y {3, 6}**

Cada número está en un solo grupo. Se llaman **clases de equivalencia**.

## Ejercicios
1. En {1, 2, 3}, la relación "es menor o igual que". ¿Es reflexiva, simétrica, transitiva?
2. ¿Qué parejas le faltan a R = {(1,1), (2,2), (1,2)} para ser simétrica?
3. f: {a, b, c} → {1, 2}, con f(a) = 1, f(b) = 2 y f(c) = 2. ¿Es inyectiva? ¿Y sobreyectiva?
4. ¿Puede existir una función inyectiva de un conjunto de 5 elementos a uno de 4?
5. Con enteros, ¿f(n) = 2n es inyectiva? ¿Llega a todos los enteros?
6. En {ana, sol, luis, pez}, dos palabras van juntas si tienen el mismo número de letras. ¿Qué grupos salen?

## Solución de los ejercicios
1. Reflexiva sí (1 ≤ 1). Simétrica no: 1 ≤ 2, pero 2 ≤ 1 es falso. Transitiva sí.
2. Le falta **(2,1)**.
3. No es inyectiva: b y c comparten el 2. Sí es sobreyectiva: se usan el 1 y el 2.
4. **No.** Con 5 estudiantes y 4 sillas, dos comparten. Se llama **principio del palomar**.
5. Es inyectiva: si 2a = 2b, entonces a = b. No llega a todos: ningún entero da 3.
6. **{ana, sol, pez}** y **{luis}**.
