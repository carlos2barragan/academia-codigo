---
id: l-of-depurar
grupo: oficio
min: 14
titulo: Leer código ajeno y depurar con método
resumen: Cómo entrar en un proyecto que no conoces, leer un traceback de abajo arriba y usar el depurador de VS Code con puntos de interrupción.
practica: of-7, of-8
objetivos:
- Orientarte en un proyecto desconocido sin leerlo entero.
- Sacar de un traceback el tipo de error, el lugar y la causa.
- Parar un programa con el depurador y mirar sus variables paso a paso.
clave:
- Un traceback de Python se lee de abajo arriba. La última línea dice qué pasó y el último File dice dónde.
- El sitio donde salta el error no siempre es el sitio donde nace. Sigue el dato hacia atrás.
- Reproduce primero, cambia una sola cosa cada vez y deja una prueba para que no vuelva.
- Un punto de interrupción te enseña los valores reales. Es más rápido que suponer.
---
## Pasarás más tiempo leyendo que escribiendo
En tu primer trabajo no empezarás un proyecto de cero. Te darán uno con años de historia y te pedirán un cambio pequeño. Leer código es una habilidad y se entrena.

No lo leas como una novela, desde la primera línea. Léelo como un mapa: busca el camino que te interesa.

## Entrar en un proyecto desconocido
Sigue este orden:
- **Lee el README** y ponlo en marcha. Si no arranca en tu PC, todavía no puedes cambiar nada. Apunta lo que falte en las instrucciones: ahí tienes tu primera contribución.
- **Mira las carpetas y el archivo de dependencias** (`requirements.txt`, `pyproject.toml` o `package.json`). Ya sabes qué herramientas usa.
- **Busca la entrada**: `main.py`, `app.py`, `server.js`, o el comando `start` de `package.json`.
- **Elige una acción visible**, como "pulsar Guardar", y síguela. Busca en el proyecto el texto del botón o la ruta de la API con Ctrl + Shift + F.
- **Lee las pruebas** de esa parte. Son ejemplos de uso que funcionan.

En VS Code, tres atajos hacen casi todo el trabajo:

| Atajo en Windows | Qué hace |
| --- | --- |
| F12 | Ir a donde se define una función |
| Shift + F12 | Ver todos los sitios donde se usa |
| Alt + ← | Volver a donde estabas |

Ante una función difícil, contesta tres preguntas: ¿qué entra?, ¿qué sale?, ¿qué cambia fuera de ella? Muchas veces basta con eso para seguir.

Si una línea parece absurda, pregúntale a la historia: `git blame archivo.py` dice en qué commit se escribió y `git log -p archivo.py` enseña los cambios. A menudo esa línea rara arregla un caso que tú no conoces.

## Anatomía de un traceback
Cuando un error no se atrapa, Python imprime el camino que llevó hasta él:

~~~
Traceback (most recent call last):
  File "/app/gimnasio.py", line 22, in <module>
    enviar_resumen(socios)
  File "/app/gimnasio.py", line 14, in enviar_resumen
    texto = formatear(socio["alta"])
  File "/app/fechas.py", line 5, in formatear
    return fecha.strftime("%d/%m/%Y")
AttributeError: 'NoneType' object has no attribute 'strftime'
~~~

Léelo **de abajo arriba**:
- **Qué pasó**: `AttributeError`. Alguien pidió `strftime` a un `None`.
- **Dónde saltó**: `fechas.py`, línea 5, función `formatear`.
- **De dónde vino**: `enviar_resumen` le pasó `socio["alta"]`. Hay un socio sin fecha de alta.

La línea 5 de `fechas.py` está bien escrita. El problema **nació** en los datos y **saltó** ahí. Cambiar `fechas.py` a ciegas solo taparía el síntoma.

En un proyecto real verás muchas líneas de bibliotecas. Busca el último `File` que sea **tuyo**. Casi siempre el error está en cómo llamaste a la biblioteca.

En JavaScript el orden es el contrario: el mensaje va arriba y la primera línea que empieza por `at` es el lugar donde saltó.

## Los errores que verás más

| Error | Qué suele pasar |
| --- | --- |
| `KeyError: 'dni'` | El diccionario no tiene esa clave |
| `IndexError` | La lista es más corta de lo que creías |
| `TypeError` | Se mezclaron tipos, o faltan o sobran argumentos |
| `ValueError` | El tipo es correcto, pero el valor no sirve |
| `AttributeError: 'NoneType'...` | Una función devolvió None y no lo esperabas |
| `ModuleNotFoundError` | Falta instalarlo o el entorno virtual no está activado |
| `ZeroDivisionError` | Dividiste entre la longitud de algo vacío |

## Depurar con método
Cambiar cosas al azar hasta que funcione sale caro. Este método es más rápido:
- **Reproduce.** Consigue que falle siempre. Si no puedes repetirlo, no sabrás si lo arreglaste.
- **Reduce.** Busca la entrada más pequeña que falla: dos elementos, no dos mil.
- **Supón una causa** y escríbela: "creo que el bucle no llega al último".
- **Compruébala** mirando valores reales, con print o con el depurador.
- **Arregla la causa**, no el síntoma.
- **Deja una prueba** que fallaba antes y pasa ahora.

Si llevas media hora parado, explica el problema en voz alta, línea por línea, a otra persona o a un pato de goma. Funciona porque te obliga a decir lo que das por hecho.

Si algo funcionaba ayer y hoy no, `git bisect` busca el commit culpable. Tú le vas diciendo cuál está bien y cuál mal, y él parte el camino por la mitad cada vez.

## El depurador de VS Code
Un `print` vale para una duda rápida. El **depurador** para el programa donde tú quieras y te deja mirar todo. Para Python necesitas la extensión **Python** de Microsoft. Para Node ya viene incluido.

Pruébalo con este archivo:

~~~
def peso_medio(cajas):
    total = 0
    for caja in cajas:
        total += caja["kilos"]
    return total / len(cajas)

print(peso_medio([{"kilos": 4}, {"kilos": 8}]))
~~~

Los pasos:
- Haz clic a la izquierda del número de la línea `total += ...`. Aparece un punto rojo: es un **punto de interrupción** (breakpoint).
- Pulsa **F5** y elige depurar el archivo de Python. El programa se para **antes** de ejecutar esa línea.
- Mira el panel **Variables**: ahí están `total` y `caja` con sus valores.
- Avanza con los botones o con el teclado:

| Tecla | Qué hace |
| --- | --- |
| F10 | Ejecuta esta línea y pasa a la siguiente |
| F11 | Entra dentro de la función que se llama |
| Shift + F11 | Termina esta función y sale |
| F5 | Sigue hasta el próximo punto de interrupción |
| Shift + F5 | Para la depuración |

El panel **Pila de llamadas** es el traceback en directo: quién llamó a quién. En **Inspección** puedes escribir expresiones, como `total / 2`, y ver cuánto valen en cada paso.

Un truco para bucles largos: haz clic derecho sobre el punto rojo, edítalo y pon una **condición**, por ejemplo `caja["kilos"] < 0`. Solo se parará en la caja sospechosa.

Sin VS Code, escribe `breakpoint()` en tu código de Python. Abre **pdb**, el depurador de la terminal: `n` avanza, `s` entra en la función, `p total` enseña un valor, `c` continúa y `q` sale. Acuérdate de borrarlo antes del commit.

En el navegador, las herramientas de desarrollo (F12) tienen lo mismo en la pestaña **Fuentes** o Sources.

## Tres trampas clásicas de Python
**El error de uno.** `range(1, 5)` da 1, 2, 3 y 4. Las listas empiezan en 0. Si no necesitas la posición, recorre los elementos y te ahorras el problema.

**La lista por defecto.** Un valor por defecto se crea una sola vez, al definir la función:

~~~
def anotar(invitado, lista=[]):
    lista.append(invitado)
    return lista

anotar("Eva")    # ["Eva"]
anotar("Leo")    # ["Eva", "Leo"]   ← la misma lista
~~~

La solución es crear la lista dentro de la función.

**El caso vacío.** Una media, un máximo o "el último" no existen si no hay elementos. Decide qué debe pasar y trátalo al principio.

## Pedir ayuda bien
Un buen mensaje consigue respuesta en minutos. Incluye qué intentabas hacer, qué esperabas, qué pasó con el **traceback completo en texto** (no una foto), el código más pequeño que lo reproduce y qué has probado ya. Muchas veces encontrarás la respuesta mientras lo escribes.
