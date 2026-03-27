---
id: l-fund-datos-errores
grupo: fundamentos
min: 11
titulo: Texto, diccionarios y cómo leer un error
resumen: Recorrer y transformar texto, guardar pares clave-valor en diccionarios y entender el mensaje de error de Python.
practica: pb-19, pb-20, py-2
objetivos:
- Guardar y consultar datos en un diccionario sin KeyError.
- Contar cosas con un diccionario.
- Leer un mensaje de error de Python y encontrar la línea que falla.
- Capturar un error esperado con try y except.
clave:
- Un texto (str) se recorre como una lista: letra a letra. Sus métodos devuelven un texto nuevo.
- Un diccionario guarda pares clave: valor. Accede con d[clave] o, si puede no existir, con d.get(clave, defecto).
- Un error de Python se lee desde abajo: la última línea dice el tipo y la causa, y la de encima dice dónde.
- try/except captura un error esperado; no lo uses para esconder errores que no entiendes.
---
## Texto (str)
Un texto se comporta casi como una lista de letras:

~~~
palabra = "hola"
palabra[0]        # 'h'
len(palabra)      # 4
for letra in palabra:
    print(letra)  # h, o, l, a
~~~

Los métodos más usados (todos **devuelven un texto nuevo**, no cambian el original):

~~~
"Hola".lower()              # 'hola'
"Hola".upper()              # 'HOLA'
"  hola  ".strip()          # 'hola'   quita espacios al principio y al final
"a,b,c".split(",")          # ['a', 'b', 'c']   parte en una lista
"-".join(["a", "b", "c"])   # 'a-b-c'           une una lista
"hola".replace("o", "0")    # 'h0la'
"hola".startswith("ho")     # True
~~~

**Así no**: esperar que el método cambie la variable.

~~~
nombre = "Ana"
nombre.upper()          # devuelve 'ANA'... y se pierde
print(nombre)           # Ana

nombre = nombre.upper() # así sí: guarda el resultado
~~~

## Diccionarios
Un diccionario guarda **pares clave: valor**, como una agenda: buscas por el nombre y obtienes el teléfono.

~~~
edades = {"Ana": 30, "Luis": 25}

edades["Ana"]              # 30
edades["Zoe"] = 41         # añade una clave nueva
edades["Ana"] = 31         # cambia un valor
"Luis" in edades           # True  (busca en las claves)
len(edades)                # 3
~~~

Si pides una clave que no existe con corchetes, da `KeyError`. Si puede no existir, usa `get` con un valor por defecto:

~~~
edades.get("Pepe", 0)      # 0, sin error
~~~

Recorrer un diccionario:

~~~
for nombre, edad in edades.items():
    print(nombre, edad)
~~~

## Patrón: contar con un diccionario
Muy habitual en los retos (contar palabras, letras, votos...):

~~~
def contar_letras(texto):
    conteo = {}
    for letra in texto:
        conteo[letra] = conteo.get(letra, 0) + 1
    return conteo

contar_letras("ana")    # {'a': 2, 'n': 1}
~~~

Lee la línea del medio así: "lo que tuviera esa letra (o 0 si es la primera vez), más 1".

## Cómo leer un error
Un error no es un fracaso: es Python diciéndote **qué** falló y **dónde**. Se lee **desde abajo**:

~~~
Traceback (most recent call last):
  File "reto.py", line 7, in <module>
    print(promedio([]))
  File "reto.py", line 3, in promedio
    return sum(nums) / len(nums)
ZeroDivisionError: division by zero
~~~

1. **Última línea**: el tipo de error y la causa. Aquí, división entre cero.
2. **Encima**: la línea exacta donde ocurrió (línea 3, dentro de `promedio`).
3. **Más arriba**: quién llamó a esa función (línea 7).

Conclusión: `len(nums)` era 0 porque la lista estaba vacía. Falta comprobar ese caso.

## Los errores que más vas a ver
| Error | Qué significa | Mira esto |
| --- | --- | --- |
| `SyntaxError` | El código está mal escrito. | Faltan `:`, paréntesis o comillas. Mira la línea indicada y la anterior. |
| `IndentationError` | La sangría no cuadra. | Usa 4 espacios por nivel, siempre. |
| `NameError` | Usas un nombre que no existe. | ¿Lo escribiste igual? ¿Lo creaste antes? ¿Era local de otra función? |
| `TypeError` | Operación con un tipo que no toca. | Sumar texto y número, llamar a algo que no es función, pasar parámetros de más o de menos. |
| `IndexError` | Posición fuera de la lista. | ¿La lista está vacía? Recuerda que el último índice es `len - 1`. |
| `KeyError` | Clave que no está en el diccionario. | Usa `.get()` o comprueba con `in`. |
| `AttributeError: 'NoneType'...` | Usas algo que vale `None`. | Una función que no hace `return` devuelve `None`. |
| `ZeroDivisionError` | División entre cero. | Comprueba el caso vacío o cero antes de dividir. |

## Manejar errores esperados: try / except
Cuando sabes que algo **puede** fallar por motivos ajenos (el usuario escribe letras en vez de un número, un archivo no existe, la red se cae), lo capturas:

~~~
texto = "abc"
try:
    numero = int(texto)
except ValueError:
    numero = 0
    print("Eso no era un número")
~~~

Y para avisar tú de un error (los retos a veces lo piden), se usa `raise`:

~~~
def raiz(n):
    if n < 0:
        raise ValueError("n no puede ser negativo")
    return n ** 0.5
~~~

**Así no**: envolverlo todo en `try` / `except` sin decir qué error esperas.

~~~
try:
    ...todo el programa...
except:
    pass          # esconde TODOS los errores, incluidos tus bugs
~~~

Captura solo el tipo de error concreto que esperas, y solo en la línea que puede fallar.
