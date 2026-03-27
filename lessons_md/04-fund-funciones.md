---
id: l-fund-funciones
grupo: fundamentos
min: 12
titulo: Funciones, return y cómo resolver un reto de Forja
resumen: Qué es una función, la diferencia entre return y print, y los pasos para pasar del enunciado a código que supera las pruebas.
practica: pb-1, pb-3, log-1
objetivos:
- Crear funciones con parámetros y llamarlas.
- Saber por qué las pruebas necesitan return y no print.
- Pasar de un enunciado a código en seis pasos.
- Probar tu función tú mismo antes de corregir.
clave:
- def nombre(parametros): crea una función. Los parámetros son las entradas.
- return devuelve el resultado y termina la función. print solo lo muestra en pantalla.
- Las pruebas de los retos llaman a tu función y miran lo que devuelve con return, no lo que imprimes.
- No cambies el nombre de la función ni sus parámetros: las pruebas los usan tal cual.
---
Todos los retos de Python de Forja te piden lo mismo: **escribir una función**. Esta lección explica qué es y cómo pasar del enunciado a una solución.

## Qué es una función
Una función es un bloque de código con nombre que **recibe datos, hace algo y devuelve un resultado**. Como una máquina: metes algo por un lado y sale otra cosa por el otro.

~~~
def doble(n):
    return n * 2
~~~

- `def` dice "voy a crear una función".
- `doble` es su nombre.
- `n` es un **parámetro**: la entrada. Dentro de la función, `n` vale lo que te pasen.
- `return` dice qué sale de la función.

Crearla no la ejecuta. Para usarla, la **llamas** con paréntesis:

~~~
resultado = doble(5)    # n vale 5 dentro de la función; resultado vale 10
print(doble(21))        # 42
~~~

Puede tener varios parámetros, o ninguno:

~~~
def saludo(nombre, idioma):
    if idioma == "en":
        return f"Hello {nombre}"
    return f"Hola {nombre}"

saludo("Ana", "es")     # 'Hola Ana'
~~~

## return no es print
Es la confusión número uno al empezar, y la razón más común de que un reto falle aunque "funcione".

~~~
def suma_mal(a, b):
    print(a + b)        # lo muestra en pantalla... y devuelve None

def suma_bien(a, b):
    return a + b        # devuelve el valor para que otro lo use

x = suma_mal(2, 3)      # imprime 5, pero x vale None
y = suma_bien(2, 3)     # no imprime nada, y vale 5
~~~

Las pruebas de Forja hacen algo así:

~~~
assert suma_bien(2, 3) == 5
~~~

Llaman a tu función y comparan **lo que devuelve**. Si solo imprimes, la prueba recibe `None` y falla.

Dos detalles más de `return`:
- **Termina la función en el acto.** Lo que haya debajo no se ejecuta.
- Si una función llega al final sin `return`, devuelve `None`.

Puedes devolver varios valores separados por comas (se devuelven como una **tupla**):

~~~
def min_max(nums):
    return min(nums), max(nums)

menor, mayor = min_max([3, 9, 1])   # menor = 1, mayor = 9
~~~

## Variables locales
Lo que creas dentro de una función solo existe ahí dentro:

~~~
def f():
    secreto = 42
    return secreto

f()
print(secreto)    # NameError: secreto solo existía dentro de f
~~~

Si necesitas el valor fuera, devuélvelo con `return`.

## Cómo resolver un reto, paso a paso
Ejemplo de enunciado: "Escribe **contar_mayores(nums, limite)** que devuelva cuántos números de la lista son mayores que `limite`."

El editor ya te da esto:

~~~
def contar_mayores(nums, limite):
    # tu código aquí
    pass
~~~

`pass` significa "aquí no hay nada todavía". Bórralo cuando escribas tu código.

**1. Entiende la entrada y la salida.** Recibo una lista y un número. Devuelvo un número (un contador).

**2. Inventa ejemplos a mano.**

~~~
contar_mayores([1, 5, 8, 2], 3)   # 5 y 8 son mayores que 3: devuelve 2
contar_mayores([], 3)             # lista vacía: devuelve 0
contar_mayores([3, 3], 3)         # 3 no es MAYOR que 3: devuelve 0
~~~

**3. Escribe los pasos en español.**

~~~
contador empieza en 0
por cada número de la lista:
    si es mayor que el límite: sumar 1 al contador
devolver el contador
~~~

**4. Tradúcelo línea a línea.**

~~~
def contar_mayores(nums, limite):
    contador = 0
    for n in nums:
        if n > limite:
            contador += 1
    return contador
~~~

**5. Pruébalo tú antes de calificar.** Debajo de la función (sin sangría) puedes llamarla e imprimir:

~~~
print(contar_mayores([1, 5, 8, 2], 3))   # espero 2
print(contar_mayores([], 3))             # espero 0
~~~

**6. Califica** con el botón o `Ctrl+Enter`, lee qué prueba falla y vuelve al paso que corresponda.

## Así sí y así no
- **No** cambies el nombre de la función ni el número de parámetros. Si el reto dice `separar(nums)`, las pruebas llaman a `separar(...)`. `Separar` o `separar_lista` no existen para ellas.
- **No** pidas datos con `input()` dentro de la función. Los datos te llegan por los parámetros.
- **No** uses `print` en lugar de `return` (ver arriba).
- **No** dejes el `pass` y además código: no rompe nada, pero sobra.
- **Sí** valida los casos raros al principio de la función, antes del caso normal:

~~~
def promedio(nums):
    if not nums:          # lista vacía
        return 0
    return sum(nums) / len(nums)
~~~

- **Sí** escribe funciones pequeñas que hagan una sola cosa. Si una función hace tres cosas, pártela en tres.

## Cómo se ordena un archivo de Python
De arriba abajo, lo habitual es:

~~~
import math                  # 1. imports (librerías que usas)

LIMITE = 100                 # 2. constantes, en MAYÚSCULAS

def area_circulo(radio):     # 3. funciones
    return math.pi * radio ** 2

print(area_circulo(2))       # 4. el código que se ejecuta (pruebas manuales, etc.)
~~~

Una función tiene que estar definida **antes** de la línea que la llama.
