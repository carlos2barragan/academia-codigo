---
id: l-rv-pruebas
grupo: revisa
min: 9
titulo: Pruebas que de verdad pueden fallar
resumen: Por qué una prueba en verde puede no decir nada, cómo comprobar reglas en lugar de un solo resultado, y el truco de romper el código a propósito.
practica: rv-6
objetivos:
- Reconocer una prueba que siempre pasa.
- Comprobar reglas que valen para cualquier versión correcta.
- Romper el código a propósito para medir tus pruebas.
clave:
- Una prueba que no has visto fallar no demuestra nada.
- Comprueba reglas, no solo un ejemplo.
- Cuida que la misma IA no copie su error en el código y en la prueba.
---
## Verde no significa correcto
Si le pides a una IA el código **y** las pruebas, puede equivocarse igual en los dos. Entendió mal el encargo, programó lo que entendió y probó lo que programó. Todo en verde, todo mal.

Por eso los valores esperados salen **del encargo**, calculados por ti. Nunca de copiar lo que devuelve la función.

## Tres pruebas que no prueban
~~~
assert ordenar([3, 1, 2])                # solo mira que no esté vacío

assert ordenar(x) == ordenar(x)          # se compara consigo misma

try:
    assert ordenar([3, 1]) == [1, 3]
except Exception:
    print("ok")                          # se traga su propio fallo
~~~

La tercera engaña mucho. `assert` avisa lanzando **AssertionError**, y `except Exception` la atrapa.

## Comprueba reglas
Un ejemplo se cumple por casualidad. Una regla, mucho menos. Para una función que **ordena**:

- salen **los mismos** elementos que entraron,
- cada uno es menor o igual que el siguiente,
- la lista original **no cambia**.

~~~
for caso in ([], [1], [3, 1, 2], [2, 2, 1], [-1, 0, -5]):
    copia = list(caso)
    salida = ordenar(caso)
    assert len(salida) == len(copia)
    assert all(a <= b for a, b in zip(salida, salida[1:]))
    assert caso == copia
~~~

Tiene otra ventaja: si hay varias respuestas válidas, las acepta todas.

## También se prueba el error
Si la función debe rechazar algo, comprueba que lo rechaza. Y ojo con olvidar la segunda parte:

~~~
try:
    edad("hola")
except ValueError:
    pass                                       # bien: lo esperado
else:
    raise AssertionError("aceptó un texto")    # sin esto, nunca falla
~~~

El `else` de un `try` se ejecuta cuando **no** hubo error.

## Rompe el código a propósito
Es la mejor forma de medir tus pruebas:

1. Cambia una cosa pequeña: `<` por `<=`, un `+ 1` por nada, borra un `if`.
2. Ejecuta las pruebas.
3. ¿Alguna falla? Bien: esa línea está vigilada. ¿Todas en verde? Has encontrado un hueco.
4. Deshaz el cambio.

Hay herramientas que lo hacen solas y se llaman de *mutation testing*. Con hacerlo a mano en las tres líneas más importantes ya ganas mucho.
