---
id: l-fund-funciones
grupo: fundamentos
min: 12
titulo: Funciones, return y cómo resolver un reto de Forja
resumen: Qué es una función, la diferencia entre return y print, y los pasos para pasar del enunciado a código que supera las pruebas.
practica: log-1, py-1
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
