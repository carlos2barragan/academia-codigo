---
id: l-fund-bloques
grupo: fundamentos
min: 11
titulo: Bloques de código, sangría y decisiones con if
resumen: Cómo se estructura un bloque, por qué la sangría importa en Python y cómo tomar decisiones con if, elif y else.
practica: pb-5, pb-6, pb-7, pb-8, pb-9, log-3
objetivos:
- Escribir un bloque con dos puntos y sangría sin errores.
- Tomar decisiones con if, elif y else, en el orden correcto.
- Combinar condiciones con and, or y not.
- Devolver True o False directamente desde una comparación.
clave:
- Un bloque empieza con una línea que termina en dos puntos y su contenido va sangrado 4 espacios.
- Todo lo que tiene la misma sangría pertenece al mismo bloque.
- if, elif, else: se comprueban en orden y solo se ejecuta la primera rama que se cumple.
- == compara, = asigna. and, or y not combinan condiciones.
---
Hasta ahora tu programa ejecuta todas las líneas. Un **bloque** es un grupo de líneas que van juntas: se ejecutan solo si se cumple una condición, se repiten en un bucle o forman una función.

## Cómo se escribe un bloque en Python
Tiene siempre la misma forma:

~~~
linea_que_abre_el_bloque:
    instrucción del bloque
    otra instrucción del bloque
instrucción fuera del bloque
~~~

Dos reglas:
1. La línea que abre el bloque (`if`, `for`, `while`, `def`...) **termina en dos puntos** `:`.
2. Las líneas de dentro van **sangradas 4 espacios** (pulsa Tab en el editor). Cuando vuelves a la columna de antes, el bloque se acaba.

En Python la sangría **es** la estructura, no es decoración. Otros lenguajes, como Java o JavaScript, marcan los bloques con llaves `{ }`:

~~~
// Java
if (edad >= 18) {
    System.out.println("Mayor de edad");
}
~~~

~~~
# Python
if edad >= 18:
    print("Mayor de edad")
~~~

## Comparaciones
Una comparación da `True` o `False`:

| Operador | Significa | Ejemplo con x = 5 |
| --- | --- | --- |
| `==` | igual | `x == 5` da True |
| `!=` | distinto | `x != 5` da False |
| `<` `>` | menor, mayor | `x > 3` da True |
| `<=` `>=` | menor o igual, mayor o igual | `x <= 4` da False |
| `in` | está dentro de | `"a" in "casa"` da True |

## if, elif, else
~~~
nota = 7

if nota >= 9:
    print("Sobresaliente")
elif nota >= 7:
    print("Notable")
elif nota >= 5:
    print("Aprobado")
else:
    print("Suspenso")
~~~

- Python comprueba las condiciones **en orden, de arriba abajo**.
- En cuanto una se cumple, ejecuta su bloque y **se salta todas las demás**.
- `else` no lleva condición: es "en cualquier otro caso". Es opcional.

Por eso el orden importa. Si pusieras `nota >= 5` primero, un 9 diría "Aprobado".

## Combinar condiciones: and, or, not
~~~
edad = 20
tiene_entrada = True

if edad >= 18 and tiene_entrada:
    print("Puede pasar")

if edad < 12 or edad > 65:
    print("Descuento")

if not tiene_entrada:
    print("Compra una entrada")
~~~

- `and`: tienen que cumplirse **las dos**.
- `or`: basta con **una**.
- `not`: invierte (True pasa a ser False y al revés).

## Bloques dentro de bloques
Un bloque puede contener otro. Cada nivel se sangra 4 espacios más:

~~~
if edad >= 18:
    if tiene_entrada:
        print("Puede pasar")
    else:
        print("Le falta la entrada")
print("Esta línea siempre se ejecuta")
~~~

Fíjate en qué `else` va con qué `if`: el que está a **la misma altura**.

## Así sí y así no
**Así no**: comparar con `=`.

~~~
if nota = 10:      # SyntaxError: = es para guardar, no para comparar
~~~

**Así sí**:

~~~
if nota == 10:
~~~

**Así no**: olvidar los dos puntos o la sangría.

~~~
if nota >= 5       # SyntaxError: expected ':'
print("Aprobado")  # IndentationError: expected an indented block
~~~

**Así no**: escribir `if x == True:`. Sobra, porque `x` ya es True o False.

~~~
if es_par == True:   # funciona, pero es redundante
if es_par:           # así se escribe
~~~

**Así no**: `if x == 1 or 2:`. Se lee como `(x == 1) or 2`, y `2` siempre cuenta como verdadero.

~~~
if x == 1 or x == 2:   # bien
if x in (1, 2):        # mejor
~~~

**Así no**: mezclar Tab y espacios. Usa siempre 4 espacios. El editor de Forja ya lo hace al pulsar Tab.

## Devolver un booleano directamente
Un patrón que verás mucho en los retos:

~~~
# largo
if n % 2 == 0:
    return True
else:
    return False

# corto, y hace lo mismo
return n % 2 == 0
~~~

La comparación ya **es** True o False, así que puedes devolverla tal cual. (`return` se explica en la lección de funciones.)

## Errores típicos
| Error | Causa |
| --- | --- |
| `SyntaxError: expected ':'` | Falta `:` al final del `if`, `for`, `def`... |
| `IndentationError: expected an indented block` | La línea de dentro del bloque no está sangrada. |
| `IndentationError: unindent does not match` | Las sangrías no cuadran (3 espacios en una línea y 4 en otra, o Tab mezclado con espacios). |
