---
id: l-py-texto-datos
grupo: python
min: 11
titulo: Python para texto y datos: slicing, comprensiones y diccionarios
resumen: Cortar cadenas, filtrar con comprensiones, contar con Counter/defaultdict y ordenar con sorted y lambda.
practica: py-1, py-2, py-3
clave:
- texto[::-1] invierte una cadena; las comprensiones filtran y transforman en una línea.
- Normaliza primero (minúsculas, sin signos) y compara después.
- defaultdict y Counter ahorran el "si la clave no existe, créala".
- sorted(..., key=..., reverse=True) ordena sin modificar el original.
---
Python brilla en el trabajo con texto y datos porque expresa mucho con poco código.

## Cadenas y slicing
Una cadena es una secuencia: puedes cortarla con `[inicio:fin:paso]`.

~~~
s = "programar"
s[0]       # 'p'
s[-1]      # 'r'  (el último)
s[0:4]     # 'prog'
s[::-1]    # 'ramargorp'  (al revés)
~~~

Métodos muy usados: `lower()`, `upper()`, `strip()`, `split()`, `replace(a, b)`, `isalpha()`, `isalnum()`, `join()`.

## Normalizar antes de comparar
Para decidir si dos textos "son iguales" ignorando mayúsculas, espacios y signos, **límpialos primero**:

~~~
limpio = "".join(c.lower() for c in texto if c.isalnum())
~~~

`isalnum()` es verdadero para letras y números (también con tildes). Con `limpio` ya normalizado, comparar es trivial. Es un patrón que usarás mil veces.

## Comprensiones
Construyen listas (o conjuntos) filtrando y transformando:

~~~
cuadrados = [n * n for n in range(10)]
pares = [n for n in range(10) if n % 2 == 0]
~~~

Con **paréntesis** en lugar de corchetes tienes una *expresión generadora*: no crea la lista, produce los valores uno a uno. Ideal para sumar o contar:

~~~
total = sum(1 for c in texto if c in "aeiou")   # cuenta sin crear una lista
~~~

`True` vale 1, así que también sirve `sum(c in vocales for c in texto)`.

Para pertenencia, un `set` es más rápido y legible que una cadena larga:

~~~
VOCALES = set("aeiouáéíóú")
~~~

## Diccionarios y conteo
~~~
edades = {"Ana": 30, "Luis": 25}
edades["Ana"]               # 30
edades.get("Zoe", 0)        # 0, sin error si no existe
for nombre, edad in edades.items(): ...
~~~

Agrupar suele necesitar "crear la clave si no existe". Hay dos atajos en `collections`:

~~~
from collections import defaultdict, Counter

totales = defaultdict(int)
for e in empleados:
    totales[e["depto"]] += e["sueldo"]      # no hace falta inicializar

Counter("abracadabra")   # Counter({'a': 5, 'b': 2, ...})
~~~

## Ordenar
`sorted` devuelve una **lista nueva**, `lista.sort()` modifica la existente. La clave de orden se da con `key`:

~~~
datos = [("a", 3), ("b", 9), ("c", 5)]
sorted(datos, key=lambda par: par[1], reverse=True)   # de mayor a menor
~~~

- `lambda x: ...` es una función anónima de una línea.
- Un diccionario se convierte en lista de tuplas con `d.items()`, y así se puede ordenar.

## Estilo "pythónico"
- Un nombre claro vale más que un comentario: `total_por_depto`, no `x`.
- Evita contadores manuales con `i += 1` cuando una comprensión lo dice mejor.
- Usa `if not lista:` para comprobar vacíos.
- Lee los errores: Python te dice el tipo (`KeyError`, `TypeError`) y la línea.

## Casos borde que probar
Texto vacío, un solo carácter, mayúsculas mezcladas, tildes y signos, listas vacías, empates al ordenar.
