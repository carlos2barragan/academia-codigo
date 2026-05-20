---
id: l-fund-recetas
grupo: fundamentos
min: 12
titulo: Recetas de texto y listas para tus primeros retos
resumen: Las diez piezas que se repiten en casi todos los retos fáciles de Python, y cómo combinarlas.
practica: pb-15, pb-16, pb-17, pb-18, py-1, py-2
objetivos:
- Sacar letras y trozos de un texto con índices y cortes.
- Recorrer un texto letra a letra y construir uno nuevo.
- Usar lower, isalnum, split y join sin mirar la chuleta.
- Combinar recetas pequeñas para resolver un reto más grande, como el de palíndromos.
clave:
- Un texto es una secuencia: texto[0] es la primera letra, texto[-1] la última y texto[::-1] lo da la vuelta.
- Los métodos de texto devuelven un texto NUEVO: guarda el resultado en una variable.
- Para construir un texto en un bucle, empieza con resultado = "" y ve sumando.
- Un reto grande casi siempre son dos o tres recetas pequeñas seguidas.
---
Si los retos fáciles de Python se te atascan, casi nunca es por falta de "talento". Es que piden juntar varias piezas que todavía no tienes sueltas. Esta lección te da esas piezas, una a una. Cada receta tiene un reto de **Python paso a paso** para practicarla.

## Receta 1: sacar una letra
Cada letra tiene una posición, empezando en **0**:

~~~
texto = "gato"
#        0123
texto[0]     # 'g'
texto[3]     # 'o'
texto[-1]    # 'o'   la última (contando desde el final)
len(texto)   # 4
~~~

El último índice es siempre `len(texto) - 1`. Pedir `texto[4]` da `IndexError`.

## Receta 2: sacar un trozo
`texto[inicio:fin]` corta desde `inicio` hasta **antes** de `fin`:

~~~
texto = "programar"
texto[0:3]    # 'pro'
texto[3:]     # 'gramar'   desde la 3 hasta el final
texto[:4]     # 'prog'     desde el principio hasta la 3
texto[::-1]   # 'ramargorp'  al revés (paso -1)
~~~

## Receta 3: recorrer letra a letra
Igual que una lista:

~~~
for letra in "hola":
    print(letra)      # h, o, l, a (una por línea)
~~~

## Receta 4: construir un texto nuevo
Empieza vacío y ve sumando dentro del bucle:

~~~
resultado = ""
for letra in "hola":
    resultado = resultado + letra.upper()
print(resultado)      # 'HOLA'
~~~

Si sumas la letra **delante** (`resultado = letra + resultado`), el texto sale al revés. Así se hace `invertir` sin `[::-1]` (reto **pb-16**).

## Receta 5: contar
~~~
veces = 0
for letra in "banana":
    if letra == "a":
        veces += 1
print(veces)          # 3
~~~

Es el patrón de **pb-15** y del reto de vocales (**py-2**). Para comprobar si una letra es una de varias, usa `in`:

~~~
if letra in "aeiou":
    ...
~~~

## Receta 6: los métodos que más vas a usar
| Método | Qué hace | Ejemplo |
| --- | --- | --- |
| `lower()` | pasa a minúsculas | `"HoLa".lower()` da `'hola'` |
| `upper()` | pasa a mayúsculas | `"hola".upper()` da `'HOLA'` |
| `strip()` | quita espacios de los extremos | `"  hola ".strip()` da `'hola'` |
| `isalnum()` | ¿es letra o número? | `"a".isalnum()` da True, `"!".isalnum()` da False |
| `isalpha()` | ¿es letra? | `"3".isalpha()` da False |
| `split()` | parte en palabras | `"hola que tal".split()` da `['hola', 'que', 'tal']` |
| `join()` | une una lista | `"-".join(["a", "b"])` da `'a-b'` |
| `replace(a, b)` | cambia a por b | `"casa".replace("a", "o")` da `'coso'` |

Recuerda: **devuelven un texto nuevo**. `texto.lower()` solo no cambia `texto`; tienes que guardar el resultado: `texto = texto.lower()`.

## Receta 7: limpiar antes de comparar
Para comparar textos ignorando mayúsculas, espacios y signos, primero los limpias:

~~~
limpio = ""
for c in "¡Hola, Ana!":
    if c.isalnum():
        limpio += c.lower()
print(limpio)         # 'holaana'
~~~

Es el reto **pb-17**.

## Receta 8: de texto a palabras y de vuelta
~~~
palabras = "ana maría lópez".split()   # ['ana', 'maría', 'lópez']
palabras[0]                            # 'ana'
palabras[0][0]                         # 'a'   primera letra de la primera palabra
" ".join(palabras)                     # 'ana maría lópez'
~~~

Es el reto **pb-18**.

## Receta 9: listas básicas
~~~
nums = [4, 1, 7]
len(nums)        # 3
sum(nums)        # 12
min(nums)        # 1
max(nums)        # 7
sorted(nums)     # [1, 4, 7]   lista nueva ordenada
7 in nums        # True
~~~

En **Python paso a paso** a veces se te pide hacerlo **sin** estas funciones. Es a propósito: así entiendes qué hacen por dentro. En los retos normales, úsalas.

## Receta 10: comparar y devolver
Una comparación ya es `True` o `False`, así que puedes devolverla tal cual:

~~~
return a == b
~~~

## Cómo juntar recetas: el reto de palíndromos
El reto **py-1** pide saber si un texto se lee igual al derecho y al revés, ignorando mayúsculas, espacios y signos. Parece difícil, pero son tres recetas seguidas:

1. **Limpiar** el texto (receta 7, reto pb-17).
2. **Darle la vuelta** al texto limpio (receta 2 o 4, reto pb-16).
3. **Comparar** los dos y devolver el resultado (receta 10).

Escribe esos tres pasos como comentarios dentro de la función y después rellena cada uno con su receta. Ese es el método para cualquier reto: **partirlo en recetas que ya sabes hacer**.

## Así no
- **Así no**: `texto.lower()` en una línea suelta y seguir usando `texto` como si hubiera cambiado.
- **Así no**: `resultado = ""` **dentro** del bucle: se vacía en cada vuelta.
- **Así no**: comparar con `=`. Para comparar es `==`.
- **Así no**: intentar escribir la solución entera de golpe. Escribe una receta, imprime el resultado con `print` para ver que va bien, y pasa a la siguiente.
