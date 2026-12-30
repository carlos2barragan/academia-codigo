---
id: l-proy-texto
grupo: proyectos
min: 9
titulo: Proyecto 2: analizador de texto con pruebas
resumen: Un programa que lee un archivo y cuenta palabras, con sus propias pruebas. Para hacerlo al terminar Lógica y Python.
practica: pr-2
objetivos:
- Leer un archivo de texto desde Python.
- Contar con diccionarios y ordenar resultados.
- Recibir el nombre del archivo desde la terminal.
- Escribir tus propias pruebas con pytest.
clave:
- with open(ruta, encoding="utf-8") as f: abre y cierra el archivo solo.
- Separa la lógica (funciones que devuelven) de la entrada y salida (print, input, archivos).
- Las funciones que solo devuelven son fáciles de probar.
- Una prueba es una función test_ que comprueba con assert.
---
## Qué vas a hacer
Un programa que se usa así:

~~~
python analizar.py quijote.txt
~~~

Y muestra:

- el número de **líneas**, **palabras** y **caracteres**,
- las **10 palabras más repetidas** (sin contar mayúsculas ni signos de puntuación),
- la **palabra más larga**.

Para probarlo, descarga un libro gratis en texto plano de **gutenberg.org** (por ejemplo, el Quijote).

## Estructura
~~~
analizador/
  analizar.py
  test_analizar.py
  README.md
  .gitignore
~~~

## Paso a paso
**Paso 1. Limpiar y partir el texto.** Una función `palabras(texto)` que pase a minúsculas, quite los signos (usa las recetas de la lección de recetas) y devuelva la lista de palabras. Commit.

**Paso 2. Contar.** `contar(palabras)` devuelve un diccionario palabra → veces (como el reto pb-19). Para las 10 más repetidas:

~~~
mas_repetidas = sorted(cuenta.items(), key=lambda par: par[1], reverse=True)[:10]
~~~

Commit.

**Paso 3. Leer el archivo y el argumento.** El nombre del archivo llega en `sys.argv[1]`:

~~~
import sys

def main():
    if len(sys.argv) < 2:
        print("Uso: python analizar.py archivo.txt")
        return
    with open(sys.argv[1], encoding="utf-8") as f:
        texto = f.read()
    ...
~~~

Commit.

**Paso 4. Las pruebas.** Instala pytest (`pip install pytest`) y crea `test_analizar.py`:

~~~
from analizar import palabras, contar

def test_palabras_quita_signos_y_mayusculas():
    assert palabras("Hola, hola. ¡HOLA!") == ["hola", "hola", "hola"]

def test_contar():
    assert contar(["a", "b", "a"]) == {"a": 2, "b": 1}

def test_texto_vacio():
    assert palabras("") == []
~~~

Ejecútalas con `pytest`. Escribe al menos **5 pruebas**, incluido algún caso borde. Commit y push.

**Paso 5. README** con cómo ejecutarlo, cómo pasar las pruebas y un ejemplo de salida.

## Extras (elige uno)
- Ignorar las palabras vacías ("de", "la", "que", "el", "y"...).
- Un parámetro para elegir cuántas palabras mostrar: `python analizar.py libro.txt 20`.
- Si el archivo no existe, un mensaje claro en vez de un error (`FileNotFoundError`).

## Antes de entregar: seguridad
- Pon un tamaño máximo de archivo y léelo línea a línea: uno de 5 GB no debe dejar tu ordenador sin memoria.
- Prueba con un archivo que no existe, uno vacío y una foto. Siempre un mensaje claro.
- No subas a GitHub textos con datos personales para probar: inventa uno.

Después pasa [la lista de seguridad](#/leccion/l-seg-lista) y cuenta en tu README qué has comprobado.

## Cómo entregarlo
Pega el README en el reto **pr-2**, con el enlace al repositorio en la primera línea.
