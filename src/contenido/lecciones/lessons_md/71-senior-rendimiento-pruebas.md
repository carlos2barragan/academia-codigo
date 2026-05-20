---
id: l-sen-rendimiento
grupo: prod
min: 10
titulo: Rendimiento con ventana deslizante y pruebas que atrapan bugs
resumen: Pasar de O(n²) a O(n), medir antes de optimizar, y escribir pruebas que fallen cuando el código está mal.
practica: prod-4, prod-5
clave:
- La ventana deslizante mantiene un rango [izq, der] y lo ajusta sin reiniciar: convierte O(n²) en O(n).
- Mide con un perfilador antes de optimizar; la intuición suele equivocarse.
- Una buena prueba falla cuando el código tiene un bug: pruébalo rompiendo el código a propósito.
- Cubre los casos borde: vacío, un elemento, repetidos, límites que se tocan, no mutar la entrada.
---
## Rendimiento: ventana deslizante
Muchos problemas con secuencias piden "el mejor tramo que cumpla X". La solución ingenua prueba todos los tramos (`O(n²)` o peor) y con 200 000 elementos tarda minutos. La **ventana deslizante** mantiene un tramo `[izq, der]` y lo ajusta en una sola pasada.

Idea para "subcadena más larga sin repetir":
1. Avanza `der` uno a uno, añadiendo el carácter a la ventana.
2. Si el carácter ya estaba **dentro** de la ventana, mueve `izq` justo después de su aparición anterior.
3. Tras cada paso, la ventana es válida: guarda su longitud si es la mayor.

~~~
def mas_larga_sin_repetir(s):
    ultima = {}                  # caracter -> última posición vista
    izq = mejor = 0
    for der, c in enumerate(s):
        if c in ultima and ultima[c] >= izq:
            izq = ultima[c] + 1
        ultima[c] = der
        mejor = max(mejor, der - izq + 1)
    return mejor
~~~

Cada carácter entra una vez y `izq` solo avanza: **O(n)** (análisis *amortizado*). Fíjate en el detalle `ultima[c] >= izq`: una repetición *fuera* de la ventana no cuenta. Ahí se esconden los bugs.

### Medir antes de optimizar
"La optimización prematura es la raíz de todos los males". Antes de tocar nada:
- Mide con `time.perf_counter()` o un perfilador (`cProfile`, `py-spy`).
- Optimiza el cuello de botella real, no tu corazonada.
- Elegir la estructura correcta (diccionario, `set`, `deque`) gana más que cualquier truco.
- Vuelve a medir para confirmar que mejoró.

## Pruebas que atrapan bugs
Escribir pruebas es fácil. Escribir pruebas que **detecten errores reales** es lo difícil. Una prueba que pasa con el código bien y **también con el código roto** no sirve.

Pregunta clave: *"si cambio una condición del código, ¿alguna prueba falla?"* Esa es la idea del **mutation testing**: mutar el código (`<` por `<=`, `+1` por `+2`) y comprobar que alguna prueba lo atrapa. Puedes hacerlo a mano.

### Cómo elegir casos
Divide las entradas en **clases de equivalencia** y prueba un caso de cada una, más los **bordes**:

| Tipo | Ejemplos para "fusionar intervalos" |
| --- | --- |
| Vacío / mínimo | `[]`, un solo intervalo |
| Normal | Dos que se solapan, dos separados |
| Borde | Intervalos que **se tocan** justo en el extremo |
| Desorden | Entrada no ordenada |
| Contención | Uno dentro de otro, varios encadenados |
| Contrato | La entrada original **no se modifica** |

### Buenas prácticas
- Un nombre de prueba que **diga el caso**: `test_intervalos_que_se_tocan_se_fusionan`.
- Un comportamiento por prueba; el fallo debe señalar la causa.
- Comprueba el **resultado completo**, no solo la longitud.
- Para validar el contrato de no mutar: copia la entrada antes y compara después.
- Más allá: *property-based testing* (Hypothesis), que genera cientos de entradas aleatorias y comprueba propiedades como "el resultado siempre está ordenado".

Una prueba es una **especificación ejecutable**: si no puedes escribir una prueba clara, probablemente el requisito no está claro.
