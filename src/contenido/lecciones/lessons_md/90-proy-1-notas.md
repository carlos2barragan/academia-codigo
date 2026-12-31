---
id: l-proy-notas
grupo: proyectos
min: 9
titulo: Proyecto 1: calculadora de notas
resumen: Tu primer programa completo y tu primer repositorio. Para hacerlo al terminar Python paso a paso.
practica: pr-1
objetivos:
- Escribir un programa de principio a fin dividido en funciones.
- Pedir datos por teclado con input y convertirlos a número.
- Subir tu primer repositorio a GitHub con varios commits.
clave:
- input siempre devuelve texto: conviértelo con float() o int().
- Una función por tarea: pedir, calcular, mostrar.
- if __name__ == "__main__": deja que el archivo se pueda importar sin ejecutarse.
- Un commit por paso que funciona.
---
## Qué vas a hacer
Un programa `notas.py` que:

1. pregunta cuántas notas vas a meter,
2. pide cada nota,
3. calcula la **media**, la **nota más alta** y la **más baja**,
4. dice la media en palabras (Suspenso, Aprobado, Bien, Notable, Sobresaliente).

Usa solo lo que ya sabes de **Python paso a paso**: funciones, `if`, bucles y listas.

## Estructura
~~~
notas/
  notas.py
  README.md
  .gitignore
~~~

## Paso a paso (un commit en cada paso)
**Paso 1. La función que calcula la media.** Recibe una lista de números y devuelve la media. Pruébala con `print(media([5, 7, 9]))`. Commit: "Añade la función media".

**Paso 2. La nota en palabras.** Es el reto pb-7: menos de 5 Suspenso, menos de 6 Aprobado, menos de 7 Bien, menos de 9 Notable, el resto Sobresaliente. Commit.

**Paso 3. Pedir las notas.** Una función `pedir_notas()` que pregunte cuántas y luego las pida en un bucle, guardándolas en una lista:

~~~
def pedir_notas():
    cuantas = int(input("¿Cuántas notas? "))
    notas = []
    for i in range(cuantas):
        nota = float(input(f"Nota {i + 1}: "))
        notas.append(nota)
    return notas
~~~

Commit.

**Paso 4. Juntarlo todo.** Una función `main()` que pide las notas, calcula y muestra. Y al final del archivo:

~~~
if __name__ == "__main__":
    main()
~~~

Commit y **push**: ya tienes tu primer repositorio en GitHub.

**Paso 5. El README.** Con la plantilla de la lección anterior. Commit y push.

## Extras (elige uno)
- Si escribes algo que no es un número, que lo diga y lo vuelva a pedir (usa `try` y `except ValueError`).
- Que las notas tengan que estar entre 0 y 10.
- Que diga cuántas notas están aprobadas.

## Antes de entregar: seguridad
- Comprueba lo que escribe la persona: texto, negativos y números enormes. El programa contesta con un mensaje, no con un error rojo.
- No uses `eval()` para leer números: ejecuta cualquier cosa que le escriban. Usa `float()` dentro de `try`.
- `float("nan")` no da error y estropea la media. Con `if not 0 <= nota <= 10:` lo rechazas.

Después pasa [la lista de seguridad](#/leccion/l-seg-lista) y cuenta en tu README qué has comprobado.

## Cómo entregarlo
En el mapa, abre el reto **pr-1** de la ruta **Proyectos para tu GitHub** y pega el README con el enlace a tu repositorio en la primera línea.
