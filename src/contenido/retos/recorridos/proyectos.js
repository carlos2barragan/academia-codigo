// El recorrido de los proyectos para GitHub (pr-1 a pr-9). Cada entrega es un README, así que cada recorrido
// enseña a hacer el proyecto y a documentarlo, siempre con un proyecto PARECIDO (otro tema, otros nombres).
// El formato está en FORMATO.md. Los pasos de "Míralo funcionar" recorren un README o un archivo línea a línea.

module.exports = {
  'pr-1': {
    corto: 'Tu primer proyecto con README',
    min: 9,
    video: [
      {
        titulo: 'La idea: un programa en piezas',
        codigo: `# gastos.py (un proyecto parecido al tuyo)

def pedir_gastos():      # 1. preguntar
    ...

def calcular(gastos):    # 2. hacer las cuentas
    ...

def main():              # 3. juntar y enseñar
    ...`,
        subtitulos: [
          'Un proyecto es un programa completo: pregunta, calcula y enseña.',
          'Antes de escribir, pártelo en piezas pequeñas: una función por tarea.',
          'Haz una pieza, pruébala y guarda un commit. Luego la siguiente.',
        ],
      },
      {
        titulo: 'Pedir y calcular',
        codigo: `def pedir_gastos():
    cuantos = int(input("¿Cuántos gastos? "))
    gastos = []
    for i in range(cuantos):
        gastos.append(float(input(f"Gasto {i + 1}: ")))
    return gastos

gastos = pedir_gastos()
print("Total:", sum(gastos))
print("El mayor:", max(gastos))
print("El menor:", min(gastos))`,
        subtitulos: [
          'input siempre entrega texto: float lo convierte en un número.',
          'El bucle pide los datos uno a uno y los guarda en una lista.',
          'sum suma la lista, len cuenta cuántos hay, max y min sacan los extremos.',
          'Un promedio es la suma dividida entre la cantidad.',
        ],
      },
      {
        titulo: 'Súbelo y cuéntalo',
        codigo: `git init
git add .
git commit -m "Pide los gastos"
git branch -M main
git remote add origin https://github.com/lucia/gastos.git
git push -u origin main
# después, por cada paso nuevo:
git add .
git commit -m "Calcula el total y los extremos"
git push`,
        subtitulos: [
          'Primero crea en GitHub un repositorio vacío y público.',
          'Un commit por cada paso que funciona, con un mensaje que diga qué cambió.',
          'El README es la portada: enlace, título, cómo ejecutarlo, ejemplo y qué aprendiste.',
          'Nombra en el README cada cosa que hace tu programa, y enséñala en el ejemplo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# <Nombre del proyecto>        <- mal: la plantilla sin rellenar
<Lo que se ve al usarlo.>

# Control de gastos             <- bien: tus palabras
    Total: 15.5`,
        subtitulos: [
          'El error más común: entregar la plantilla con los huecos entre < y > sin rellenar.',
          'Sustituye todo lo que va entre < y >, incluido tu usuario en el enlace.',
          'En Ejemplo pega la salida real de tu programa, no una descripción.',
        ],
      },
    ],
    traza: {
      codigo: `Repositorio: https://github.com/lucia/gastos

# Control de gastos

Pide los gastos de la semana y muestra el total, el mayor y el menor.

## Cómo ejecutarlo

    python gastos.py

## Ejemplo

    ¿Cuántos gastos? 2
    Gasto 1: 12
    Gasto 2: 3.5
    Total: 15.5 (semana tranquila)
    El mayor: 12.0
    El menor: 3.5

## Qué aprendí

- Que input devuelve texto y hay que convertirlo con float.`,
      titulo: 'Un README, línea a línea',
      ayuda: 'Avanza y mira para qué sirve cada parte.',
      pasos: [
        { l: 1, m: [['parte', 'enlace']], nota: 'La primera línea lleva la dirección del repositorio, para que quien lea vaya al código.' },
        { l: 3, m: [['parte', 'título']], nota: 'Un solo # y un espacio: ese es el nombre del proyecto.' },
        { l: 5, m: [['parte', 'qué hace']], nota: 'Una o dos frases. Nombra todo lo que calcula: aquí total, mayor y menor.' },
        { l: 9, m: [['parte', 'cómo ejecutarlo']], nota: 'El comando exacto, con el nombre real de tu archivo. Con 4 espacios delante se ve como código.' },
        { l: 16, m: [['parte', 'ejemplo']], nota: 'La salida real. Si tu programa también dice un resultado en palabras, aquí se tiene que ver.' },
        { l: 22, m: [['parte', 'qué aprendí']], nota: 'Una lista con guion. Escribe algo tuyo: es lo que contarás en una entrevista.' },
      ],
    },
    quiz: {
      pregunta: 'Escribes n = input("Número: ") y la persona teclea 7. ¿Qué guarda n?',
      opciones: ['El número 7', 'El texto "7"', 'Nada, hasta que uses print'],
      correcta: 1,
      porque: [
        'No todavía: input no adivina que es un número. Hay que convertirlo con int o float.',
        'Eso es. input siempre entrega texto, aunque se tecleen cifras.',
        'input ya guarda lo tecleado en n; print solo sirve para enseñarlo.',
      ],
    },
    guiado: {
      enunciado: 'Completa el README de otro proyecto: una calculadora de propinas.',
      codigo: `Repositorio: https://___/ana/propinas

___ Calculadora de propinas

Pide la cuenta y dice cuánta propina dejar.

## Cómo ejecutarlo

    ___ propinas.py

## ___

    Cuenta: 40
    Propina: 4.0

## Qué aprendí

___ A usar float para leer precios con decimales.`,
      huecos: [
        { ok: ['github.com'], pista: 'La web donde subes el código.' },
        { ok: ['#'], pista: 'El símbolo que marca el título principal.' },
        { ok: ['python', 'python3'], pista: 'El programa que ejecuta un archivo .py.' },
        { ok: ['Ejemplo'], pista: 'La sección que enseña lo que se ve al usarlo.' },
        { ok: ['-', '*'], pista: 'El símbolo con el que empieza cada punto de una lista.' },
      ],
    },
  },

  'pr-2': {
    corto: 'Leer archivos y probar',
    min: 10,
    video: [
      {
        titulo: 'La idea: pensar y hablar, separados',
        codigo: `# resumen_chat.py (parecido al tuyo)

def contar_por_autor(lineas):   # piensa: recibe y devuelve
    ...

def main():                     # habla: lee el archivo y hace print
    ...`,
        subtitulos: [
          'Tu programa lee un archivo de texto y cuenta cosas dentro de él.',
          'Pon las cuentas en funciones que reciben datos y devuelven resultados.',
          'Deja el archivo y los print en main. Así las cuentas se pueden probar.',
        ],
      },
      {
        titulo: 'Leer, contar y ordenar',
        codigo: `import sys

with open(sys.argv[1], encoding="utf-8") as f:
    lineas = f.read().splitlines()

cuenta = {}
for linea in lineas:
    autor = linea.split(":")[0]
    cuenta[autor] = cuenta.get(autor, 0) + 1

top = sorted(cuenta.items(), key=lambda par: par[1], reverse=True)[:3]
print("La línea más larga:", max(lineas, key=len))

# Para limpiar una palabra: "¡Hola!".lower().strip("¡!.,")  ->  "hola"`,
        subtitulos: [
          'sys.argv[1] es lo que escribes en la terminal después del nombre del programa.',
          'with open lee el archivo y lo cierra solo. utf-8 respeta tildes y eñes.',
          'Un diccionario cuenta: get da 0 la primera vez que aparece algo.',
          'sorted ordena por la cantidad y el corte [:3] se queda con los primeros.',
        ],
      },
      {
        titulo: 'Pruebas y README',
        codigo: `# test_resumen_chat.py
from resumen_chat import contar_por_autor

def test_cuenta_dos_autores():
    lineas = ["ana: hola", "leo: hey", "ana: adiós"]
    assert contar_por_autor(lineas) == {"ana": 2, "leo": 1}

def test_chat_vacio():
    assert contar_por_autor([]) == {}

# En la terminal:
#   pip install pytest
#   pytest`,
        subtitulos: [
          'Una prueba es una función que empieza por test_ y comprueba con assert.',
          'Prueba lo normal y los bordes: archivo vacío, mayúsculas, signos.',
          'pytest busca solo los archivos test_*.py y los ejecuta.',
          'El README dice las dos cosas: cómo ejecutarlo con un archivo .txt y cómo pasar las pruebas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def contar(lineas):
    ...
    print(cuenta)     # mal: la prueba recibe None

def contar(lineas):
    ...
    return cuenta     # bien`,
        subtitulos: [
          'El error más común: mezclar las cuentas con los print.',
          'Si la función solo imprime, la prueba no tiene nada que comprobar.',
          'Otro clásico: poner en el README el comando sin el nombre del archivo de texto.',
        ],
      },
    ],
    traza: {
      codigo: `Repositorio: https://github.com/leo/resumen-chat

# Resumen de un chat

Lee un chat exportado y dice quién escribe más y cuál es la línea más larga.

## Cómo ejecutarlo

    python resumen_chat.py grupo.txt

Pruebas:

    pip install pytest
    pytest

## Ejemplo

    Mensajes: 1240
    Quien más escribe: ana (610), leo (402)

## Qué aprendí

- A separar las cuentas de los print para poder probarlas.`,
      titulo: 'Un README con pruebas, línea a línea',
      ayuda: 'Avanza y mira qué añade este README al anterior.',
      pasos: [
        { l: 5, m: [['parte', 'qué hace']], nota: 'Di todo lo que cuenta tu programa, con sus nombres: líneas, palabras, las más repetidas, la más larga...' },
        { l: 9, m: [['argumento', 'grupo.txt']], nota: 'El comando completo, con un archivo .txt detrás. Así se sabe cómo darle los datos.' },
        { l: 13, m: [['instala', 'pytest']], nota: 'pytest no viene con Python: primero se instala.' },
        { l: 14, m: [['pruebas', 'pytest']], nota: 'Una línea para pasar las pruebas. Quien te contrate la usará.' },
        { l: 19, m: [['parte', 'ejemplo']], nota: 'La salida real. Si prometes las palabras más repetidas, enséñalas aquí.' },
        { l: 23, m: [['parte', 'qué aprendí']], nota: 'Al menos un punto, escrito por ti.' },
      ],
    },
    quiz: {
      pregunta: 'Ejecutas: python resumen_chat.py grupo.txt. ¿Qué vale sys.argv[1]?',
      opciones: ['"python"', '"resumen_chat.py"', '"grupo.txt"'],
      correcta: 2,
      porque: [
        'python es el programa que ejecuta; no aparece en sys.argv.',
        'El nombre de tu archivo es sys.argv[0].',
        'Eso es. El primer dato que escribes después del programa.',
      ],
    },
    guiado: {
      enunciado: 'Completa el README de otro proyecto: un contador de asistencias.',
      codigo: `Repositorio: https://github.com/sara/asistencias

# Contador de asistencias

Lee la lista de clase y dice quién vino más veces.

## Cómo ejecutarlo

    python asistencias.py clase___

Pruebas:

    ___ install pytest
    ___

## ___

    Más constante: Sara (18 días)

## Qué ___

- A contar con un diccionario.`,
      huecos: [
        { ok: ['.txt'], pista: 'La extensión de un archivo de texto, con su punto.' },
        { ok: ['pip', 'pip3'], pista: 'El instalador de paquetes de Python.' },
        { ok: ['pytest'], pista: 'El comando que busca y ejecuta las pruebas.' },
        { ok: ['Ejemplo'], pista: 'La sección que enseña la salida.' },
        { ok: ['aprendí', 'aprendi'], pista: 'La última sección: Qué...' },
      ],
    },
  },

  'pr-3': {
    corto: 'Subcomandos, JSON y ramas',
    min: 10,
    video: [
      {
        titulo: 'La idea: órdenes y memoria',
        codigo: `python compra.py añadir "Pan"
python compra.py listar
python compra.py comprado 1
python compra.py quitar 1`,
        subtitulos: [
          'La primera palabra después del archivo es la orden: añadir, listar...',
          'Lo que viene detrás es el dato: el texto o el número.',
          'Al cerrar el programa se olvida todo. Por eso se guarda en un archivo JSON.',
        ],
      },
      {
        titulo: 'Guardar y obedecer',
        codigo: `import json, sys
from pathlib import Path

ARCHIVO = Path("compra.json")

def cargar():
    if not ARCHIVO.exists():
        return []
    return json.loads(ARCHIVO.read_text(encoding="utf-8"))

orden = sys.argv[1]
compra = cargar()
if orden == "añadir":
    compra.append({"id": len(compra) + 1, "cosa": sys.argv[2], "hecho": False})
ARCHIVO.write_text(json.dumps(compra, ensure_ascii=False), encoding="utf-8")`,
        subtitulos: [
          'cargar lee la lista guardada. La primera vez no hay archivo: empieza vacía.',
          'sys.argv[1] es la orden y sys.argv[2] es el dato.',
          'json.dumps convierte la lista en texto y write_text lo guarda.',
          'Cada elemento es un diccionario con número, texto y si ya está hecho.',
        ],
      },
      {
        titulo: 'Una rama por mejora',
        codigo: `git switch -c marcar-comprado
# programas, pruebas y haces commit
git push -u origin marcar-comprado
# en GitHub: Compare & pull request, y después Merge
git switch main
git pull`,
        subtitulos: [
          'Una rama es una copia de trabajo: main sigue funcionando mientras pruebas.',
          'Un pull request pide meter tu rama en main y explica qué cambia.',
          'Así se trabaja en un equipo: nadie cambia main directamente.',
          'Cuéntalo en el README: es parte de lo que enseñas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# .gitignore
compra.json

# README
python compra.py añadir "Pan"    <- bien: se copia y funciona
python compra.py                 <- mal: no dice qué órdenes hay`,
        subtitulos: [
          'El error más común: en el README, no escribir cada orden con su ejemplo.',
          'Una línea por cada subcomando, tal como se teclea.',
          'Y no subas el archivo JSON: son tus datos, no código.',
        ],
      },
    ],
    traza: {
      codigo: `Repositorio: https://github.com/marta/compra

# Lista de la compra

Se usa desde la terminal y se guarda en compra.json.

## Cómo ejecutarlo

    python compra.py añadir "Pan"
    python compra.py listar
    python compra.py comprado 1

## Ejemplo

    1. [x] Pan

## Cómo se hizo

Cada mejora se hizo en su propia rama y entró en main con un pull request.

## Qué aprendí

- A guardar datos con json.`,
      titulo: 'El README de un programa con órdenes',
      ayuda: 'Avanza y mira cómo se documentan los subcomandos.',
      pasos: [
        { l: 5, m: [['datos', 'compra.json']], nota: 'Di dónde se guardan los datos y en qué formato.' },
        { l: 9, m: [['orden', 'añadir']], nota: 'La orden con su dato entre comillas, lista para copiar.' },
        { l: 11, m: [['orden', 'marcar como hecho'], ['dato', '1']], nota: 'Las órdenes que cambian algo llevan el número del elemento.' },
        { l: 15, m: [['parte', 'ejemplo']], nota: 'Lo que se ve al listar.' },
        { l: 19, m: [['equipo', 'ramas y pull requests']], nota: 'Una frase que cuenta cómo trabajaste. Pesa mucho en una entrevista.' },
        { l: 23, m: [['parte', 'qué aprendí']], nota: 'Al menos un punto con guion.' },
      ],
    },
    quiz: {
      pregunta: '¿Para qué sirve hacer cada mejora en una rama?',
      opciones: ['Para que el programa vaya más rápido', 'Para que main siga funcionando mientras pruebas', 'Para no tener que hacer commits'],
      correcta: 1,
      porque: [
        'Las ramas no cambian la velocidad del programa.',
        'Eso es. Si la mejora sale mal, main no se entera.',
        'En la rama también se hacen commits: ahí queda la historia de la mejora.',
      ],
    },
    guiado: {
      enunciado: 'Completa los comandos para hacer una mejora nueva en la lista de la compra.',
      codigo: `git ___ -c ordenar-lista
git add .
git ___ -m "Ordena la lista por nombre"
git ___ -u origin ordenar-lista
# En GitHub se abre un ___ request y se pulsa Merge
git switch ___
git pull`,
      huecos: [
        { ok: ['switch'], pista: 'El comando que cambia de rama; con -c además la crea.' },
        { ok: ['commit'], pista: 'Guarda los cambios con un mensaje.' },
        { ok: ['push'], pista: 'Sube tu rama a GitHub.' },
        { ok: ['pull'], pista: 'La petición para meter tu rama: pull...' },
        { ok: ['main'], pista: 'La rama principal.' },
      ],
    },
  },

  'pr-4': {
    corto: 'Una API en Docker',
    min: 12,
    video: [
      {
        titulo: 'La idea: un mostrador',
        codigo: `GET /salud                -> {"estado": "ok"}
GET /cambio?moneda=USD    -> {"moneda": "USD", "valor": 1.08}`,
        subtitulos: [
          'Una API es un mostrador: alguien pide por una ruta y ella responde en JSON.',
          'Lo que va después de ? son los datos del pedido.',
          'Para responder, tu API puede preguntar a otra API y quedarse con lo que interesa.',
        ],
      },
      {
        titulo: 'La API en Flask',
        codigo: `import os
from flask import Flask, jsonify, request

app = Flask(__name__)

@app.get("/salud")
def salud():
    return jsonify(estado="ok")

@app.get("/cambio")
def cambio():
    moneda = request.args.get("moneda")
    if not moneda:
        return jsonify(error="Falta la moneda"), 400
    ...   # requests.get(url, params={...}, timeout=5).json()

app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 8080)))`,
        subtitulos: [
          'Cada @app.get une una ruta con la función que la atiende.',
          '/salud responde siempre: sirve para saber que la app está viva.',
          'Si falta un dato, responde con un error claro y el código 400.',
          'Toda llamada a otra API lleva timeout. Y se escucha en 0.0.0.0 para salir del contenedor.',
        ],
      },
      {
        titulo: 'Empaquetar con Docker',
        codigo: `# Dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8080
CMD ["python", "app.py"]

# compose.yaml
services:
  api:
    build: .
    ports:
      - "8080:8080"`,
        subtitulos: [
          'Primero se copian las dependencias: así Docker reutiliza esa capa y va más rápido.',
          '.dockerignore deja fuera lo que no debe entrar en la imagen, como .venv o .env.',
          'docker build crea la imagen y docker run -p abre el puerto.',
          'Con compose.yaml basta un solo comando: docker compose up.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `app.run()                  # mal: solo escucha dentro del contenedor
app.run(host="0.0.0.0")    # bien

docker run cambio:1.0                        # mal: sin puerto
docker run --rm -p 8080:8080 cambio:1.0      # bien`,
        subtitulos: [
          'El error más común: la app arranca pero el navegador no llega.',
          'Falta escuchar en 0.0.0.0 o publicar el puerto con -p.',
          'En el README copia los comandos que de verdad usaste, con sus puertos.',
        ],
      },
    ],
    traza: {
      codigo: `Repositorio: https://github.com/dani/cambio-api

# API de cambio de moneda

## Cómo ejecutarlo

    docker build -t cambio:1.0 .
    docker run --rm -p 8080:8080 cambio:1.0

O con Compose:

    docker compose up

## Ejemplo

    GET /salud                -> {"estado": "ok"}
    GET /cambio?moneda=USD    -> {"moneda": "USD", "valor": 1.08}

## Qué aprendí

- A escuchar en 0.0.0.0 para que funcione dentro de un contenedor.`,
      titulo: 'El README de una API, línea a línea',
      ayuda: 'Avanza y mira qué necesita saber quien quiera arrancarla.',
      pasos: [
        { l: 7, m: [['paso', 'construir la imagen']], nota: '-t pone nombre y versión. El punto final dice: el Dockerfile está en esta carpeta.' },
        { l: 8, m: [['puerto', '8080:8080']], nota: '-p une un puerto de tu PC (izquierda) con uno del contenedor (derecha). --rm borra el contenedor al parar.' },
        { l: 12, m: [['atajo', 'compose']], nota: 'La otra forma de arrancarla, con la configuración ya escrita.' },
        { l: 16, m: [['ruta', '/salud']], nota: 'Documenta cada ruta con lo que responde.' },
        { l: 17, m: [['ruta', '/cambio'], ['parámetro', 'moneda']], nota: 'La ruta con datos, escrita completa: con ? y el nombre del parámetro.' },
        { l: 21, m: [['parte', 'qué aprendí']], nota: 'Un punto con algo que te costó y ya entiendes.' },
      ],
    },
    quiz: {
      pregunta: 'En docker run -p 9000:8080, ¿qué dirección abres en tu navegador?',
      opciones: ['localhost:8080', 'localhost:9000', 'Cualquiera de las dos'],
      correcta: 1,
      porque: [
        '8080 es el puerto de dentro del contenedor; tu PC no llega por ahí.',
        'Eso es. El de la izquierda es el de tu PC; el de la derecha, el del contenedor.',
        'Solo se publica el de la izquierda: 9000.',
      ],
    },
    guiado: {
      enunciado: 'Completa los comandos y las rutas de otra API: una de frases del día.',
      codigo: `docker ___ -t frases:1.0 .
docker ___ --rm ___ 5000:5000 frases:1.0
docker compose ___

GET /___                  -> {"estado": "ok"}
GET /frase___idioma=es    -> {"frase": "Poco a poco"}`,
      huecos: [
        { ok: ['build'], pista: 'Construir la imagen, en inglés.' },
        { ok: ['run'], pista: 'Arrancar un contenedor.' },
        { ok: ['-p', '--publish'], pista: 'La opción que publica un puerto.' },
        { ok: ['up'], pista: 'La palabra que levanta los servicios.' },
        { ok: ['salud'], pista: 'La ruta que dice que la app está viva.' },
        { ok: ['?'], pista: 'El símbolo que abre los parámetros de una dirección.' },
      ],
    },
  },
};
