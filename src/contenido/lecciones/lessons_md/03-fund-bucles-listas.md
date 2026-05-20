---
id: l-fund-bucles
grupo: fundamentos
min: 11
titulo: Listas y bucles: repetir sin copiar y pegar
resumen: Crear listas, recorrerlas con for, contar con range y repetir con while.
practica: pb-10, pb-11, pb-12, pb-13, pb-14, log-1, log-2
objetivos:
- Crear listas, leer sus elementos y añadir otros nuevos.
- Recorrer una lista con for y contar con range.
- Usar el patrón acumulador para sumar, contar o filtrar.
- Saber dónde va el return para no salir del bucle antes de tiempo.
clave:
- Una lista guarda varios valores en orden: [1, 2, 3]. El primer elemento es el 0.
- for x in lista recorre cada elemento; for i in range(n) cuenta de 0 a n-1.
- Patrón acumulador: crea la variable ANTES del bucle, actualízala DENTRO y úsala DESPUÉS.
- while repite mientras se cumpla una condición; asegúrate de que algún día deje de cumplirse.
---
Casi todos los retos te dan una lista y te piden recorrerla. Esta lección es la que más vas a usar.

## Listas
Una lista guarda varios valores, en orden, entre corchetes:

~~~
numeros = [4, 8, 15, 16]
nombres = ["Ana", "Luis", "Zoe"]
vacia = []
~~~

Lo básico:

~~~
numeros[0]          # 4   el primero. ¡Se empieza a contar en 0!
numeros[2]          # 15
numeros[-1]         # 16  el último
len(numeros)        # 4   cuántos elementos hay
numeros.append(23)  # añade al final: [4, 8, 15, 16, 23]
8 in numeros        # True
numeros[1] = 99     # cambia el segundo: [4, 99, 15, 16, 23]
~~~

Si pides una posición que no existe (`numeros[10]`), Python da `IndexError: list index out of range`.

## El bucle for
`for` repite un bloque **una vez por cada elemento**:

~~~
nombres = ["Ana", "Luis", "Zoe"]
for nombre in nombres:
    print("Hola", nombre)
~~~

Sale:

~~~
Hola Ana
Hola Luis
Hola Zoe
~~~

En cada vuelta, la variable `nombre` toma el siguiente valor de la lista. El nombre lo eliges tú: usa el singular de la lista (`for alumno in alumnos`).

## Contar con range
Cuando necesitas repetir algo un número de veces, o necesitas la posición:

~~~
for i in range(5):        # 0, 1, 2, 3, 4  (el 5 no se incluye)
    print(i)

range(1, 6)               # 1, 2, 3, 4, 5
range(0, 10, 2)           # 0, 2, 4, 6, 8
~~~

Si quieres a la vez la posición y el valor, usa `enumerate`:

~~~
for i, nombre in enumerate(nombres):
    print(i, nombre)      # 0 Ana, 1 Luis, 2 Zoe
~~~

## El patrón acumulador
Es la estructura que resuelve la mitad de los retos. Tiene **tres partes**:

~~~
def suma(nums):
    total = 0              # 1. ANTES del bucle: valor inicial
    for n in nums:
        total += n         # 2. DENTRO del bucle: actualizar
    return total           # 3. DESPUÉS del bucle (fuera de él): usar el resultado
~~~

Con listas es igual. Por ejemplo, quedarse con los positivos:

~~~
def positivos(nums):
    resultado = []
    for n in nums:
        if n > 0:
            resultado.append(n)
    return resultado
~~~

Fíjate en la sangría: el `if` está dentro del `for`, el `append` dentro del `if`, y el `return` vuelve al nivel del `for`. Si sangras el `return` dentro del bucle, la función termina en la primera vuelta.

## El bucle while
`while` repite **mientras** se cumpla una condición. Úsalo cuando no sabes de antemano cuántas vueltas habrá:

~~~
n = 1
while n < 100:
    n = n * 2
print(n)   # 128
~~~

Peligro: si la condición nunca deja de cumplirse, el bucle no termina nunca (bucle infinito). Comprueba que dentro del bucle cambie algo que acerque la salida.

## break y continue
~~~
for n in nums:
    if n < 0:
        continue    # salta a la siguiente vuelta
    if n == 0:
        break       # sale del bucle del todo
    print(n)
~~~

## Así sí y así no
**Así no**: crear el acumulador dentro del bucle. Se reinicia en cada vuelta.

~~~
for n in nums:
    total = 0       # mal: vuelve a 0 cada vez
    total += n
~~~

**Así no**: `return` dentro del bucle cuando querías recorrerlo entero.

~~~
for n in nums:
    total += n
    return total    # mal: sale en la primera vuelta
~~~

**Así no**: recorrer por posición cuando no la necesitas.

~~~
for i in range(len(nombres)):   # funciona, pero es enrevesado
    print(nombres[i])

for nombre in nombres:          # así se escribe
    print(nombre)
~~~

**Así no**: borrar o añadir elementos a la lista que estás recorriendo. Crea una lista nueva con lo que quieres conservar.

**Así no**: olvidar la lista vacía. Pregúntate siempre qué devuelve tu función con `[]`.

## Simúlalo a mano
Antes de calificar, sigue el bucle en papel con un ejemplo pequeño, vuelta a vuelta. La lección **Simula el código a mano** (en "Pensar como programador") te enseña a hacerlo con una tabla.
