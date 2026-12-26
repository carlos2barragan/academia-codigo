---
id: l-fund-variables
grupo: fundamentos
min: 10
titulo: Tu primer código: variables, tipos y print
resumen: Qué es una variable, cómo se crea, qué tipos de datos existen y cómo ver lo que hace tu programa.
practica: pb-1, pb-2, pb-4
objetivos:
- Crear variables y cambiar su valor.
- Distinguir números, texto y booleanos, y convertir de uno a otro.
- Hacer cuentas con + - * / // y %.
- Mezclar texto y variables con una f-string.
clave:
- Una variable se crea al asignarle un valor: nombre = valor. El = guarda, no compara.
- None representa la ausencia de un valor. Su tipo es NoneType y se comprueba con is None.
- "5" (texto) no es 5 (número). Convierte con int(), float() y str().
- Usa print() para ver qué valor tiene una variable en cada momento.
---
Empezamos con **Python**. Vas a darle nombres a los datos y a predecir qué aparece en pantalla. En Java y JavaScript también encontrarás variables, aunque las reglas de tipos y conversiones cambian.

## Qué es un programa
Un programa es una lista de instrucciones que el ordenador ejecuta **de arriba abajo, una línea cada vez**. No adivina lo que querías decir: hace exactamente lo que escribiste.

~~~
print("Hola")
print("Adiós")
~~~

Primero sale `Hola` y después `Adiós`. Si cambias el orden de las líneas, cambia el resultado.

## Qué es una variable
Una variable es una **caja con nombre** donde guardas un valor para usarlo después. En Python la creas así:

~~~
edad = 30
nombre = "Ana"
~~~

Se lee "**guarda** 30 en la caja `edad`". El `=` significa **asignar**, no "es igual a". Para comparar se usa `==`, como verás en la lección de bloques.

Puedes cambiar el valor de una variable cuando quieras:

~~~
puntos = 0
puntos = puntos + 10    # coge el valor actual (0), le suma 10 y lo vuelve a guardar
puntos += 5             # lo mismo, en corto: ahora vale 15
print(puntos)           # 15
~~~

Lo que va después de `#` es un **comentario**: Python lo ignora. Sirve para explicarte cosas a ti o a quien lea el código.

## Los tipos de datos básicos
| Tipo | Qué guarda | Ejemplo |
| --- | --- | --- |
| `int` | Números enteros | `edad = 30` |
| `float` | Números con decimales | `precio = 9.99` |
| `str` | Texto (entre comillas) | `nombre = "Ana"` |
| `bool` | Verdadero o falso | `activo = True` |
| `NoneType` | "Nada", ausencia de valor | `resultado = None` |

## ¿Cero o dato pendiente?
Un marcador con `0` indica que el equipo todavía no anotó. Con `None` indicamos que aún no conocemos el resultado. Predice qué cambia al sustituir `0` por `None`.

~~~
puntos = 0
print(puntos is None)  # False
~~~

Con `None` obtienes `True`. Una comprobación como `if not puntos` agruparía ambos casos y podría ocultar un marcador válido.

Si quieres saber de qué tipo es algo, usa `type()`:

~~~
type(30)       # <class 'int'>
type("30")     # <class 'str'>
~~~

## Operaciones
~~~
10 + 3     # 13   suma
10 - 3     # 7    resta
10 * 3     # 30   multiplicación
10 / 3     # 3.333...  división (siempre da float)
10 // 3    # 3    división entera (quita los decimales)
10 % 3     # 1    resto o módulo: lo que sobra al dividir
2 ** 3     # 8    potencia
~~~

El `%` sale en muchos retos: `n % 2 == 0` significa "n es par", porque al dividir un par entre 2 no sobra nada.

Con texto, `+` **une** y `*` **repite**:

~~~
"Hola " + "Ana"    # 'Hola Ana'
"ja" * 3           # 'jajaja'
~~~

## Texto con variables dentro: f-strings
La forma más cómoda de mezclar texto y variables es poner una `f` delante de las comillas y las variables entre llaves:

~~~
nombre = "Ana"
edad = 30
print(f"{nombre} tiene {edad} años")   # Ana tiene 30 años
~~~

## Convertir entre tipos
`"5"` es texto y `5` es un número. No se pueden sumar directamente:

~~~
"5" + 5          # TypeError: can only concatenate str (not "int") to str
int("5") + 5     # 10
str(5) + "5"     # '55'
float("2.5")     # 2.5
~~~

Es un error muy común cuando lees datos que llegan como texto (por ejemplo, con `input()`).

## Ver lo que pasa: print
`print()` muestra valores en la consola. Es tu linterna: cuando no sepas qué vale una variable, imprímela.

~~~
total = 3 * 7
print(total)               # 21
print("total vale", total) # total vale 21
~~~

## Cómo poner nombres
**Así sí:**
- Nombres que dicen qué guardan: `precio_total`, `nombres_alumnos`, `es_valido`.
- Minúsculas y guiones bajos (se llama *snake_case*). Es la convención de Python.
- Para un bool, un nombre que suene a pregunta: `es_par`, `tiene_permiso`.

**Así no:**
- `x`, `a2`, `cosa`, `dato`: dentro de una semana no sabrás qué eran.
- Empezar por número (`2nombre`) o usar espacios o guiones (`mi-nombre`): da error.
- Usar nombres que ya existen en Python, como `list`, `str`, `sum` o `max`. Funciona, pero rompes esa función para el resto del programa.
- Mayúsculas y minúsculas importan: `Edad` y `edad` son dos variables distintas.

## Errores típicos de esta lección
| Error | Qué significa | Arreglo |
| --- | --- | --- |
| `NameError: name 'edad' is not defined` | Usas una variable que no existe (o la escribiste distinto). | Créala antes de usarla y revisa cómo la escribiste. |
| `TypeError: can only concatenate str...` | Mezclas texto y número con `+`. | Convierte con `str()` o usa una f-string. |
| `SyntaxError` | Algo mal escrito: falta una comilla o un paréntesis. | Mira la línea que indica el error y la de antes. |

## Prueba esto
En la sección **Mapa** abre cualquier reto de Python y escribe arriba del todo, fuera de la función:

~~~
precio = 20
cantidad = 3
print(f"Total: {precio * cantidad}")
~~~

Juega cambiando los valores hasta que te quede claro que una variable es solo un nombre para un valor.
