// El recorrido de los proyectos para GitHub. Cada entrega es un README, así que cada recorrido
// enseña a hacer el proyecto y a documentarlo, siempre con un proyecto PARECIDO (otro tema, otros nombres).
// El formato está en FORMATO.md. Los pasos de "Míralo funcionar" recorren un README o un archivo línea a línea.

function practica(corto, ejemplos, pregunta, opciones, porque, hueco, respuesta, pista) {
  return {
    corto, min: 5,
    video: ejemplos.map(([titulo, codigo, ...subtitulos]) => ({ titulo, codigo, subtitulos })),
    traza: {
      titulo: corto, ayuda: 'Compara cada caso con el anterior.',
      codigo: ejemplos.map(e => e[1]).join('\n'),
      pasos: ejemplos.map(([titulo, , nota], i) => ({ l: i + 1, m: [['Caso', titulo]], nota })),
    },
    quiz: { pregunta, opciones, correcta: 1, porque },
    guiado: { enunciado: 'Completa el resultado esperado.', codigo: hueco, huecos: [{ok: [respuesta], pista}] },
  };
}

module.exports = {
  'pr-10': practica('Un recurso, dos respuestas', [
    ['La ruta', 'GET /mesas/2', 'Pide la mesa dos.', 'El identificador forma parte de la ruta.'],
    ['Existe', '200 {"mesa":2}', 'El servidor encontró la mesa.', 'Comprueba el identificador en el cuerpo.'],
    ['No existe', 'GET /mesas/99 → 404', 'No hay mesa 99.', 'El cliente puede ofrecer otra mesa.'],
    ['El error más común', '200 {"error":"ausente"}', 'El estado indica éxito por error.', 'Usa 404 si falta el recurso.'],
  ], '¿Qué devuelves si la mesa no existe?', ['200','404','500'],
  ['200 indica éxito.', '404 indica que falta el recurso.', '500 indica un fallo interno.'],
  'GET /mesas/2 (existe) → ___', '200', 'Código HTTP de éxito para esta consulta.'),
  'pr-11': practica('Protege al consumidor', [
    ['Define la regla', '{"stock":4}', 'El stock es un entero.', 'El cliente le resta las ventas.'],
    ['Amplía', '{"stock":4,"zona":"A"}', 'Zona es opcional.', 'El cliente ignora campos nuevos.'],
    ['Cambia el tipo', '{"stock":"4"}', 'Ahora es texto.', 'La resta en Python fallaría.'],
    ['El error más común', 'assert "stock" in datos', 'La presencia no asegura el tipo.', 'Comprueba también que sea entero.'],
  ], '¿Qué cambio rompe la resta?', ['Añadir zona','Enviar texto','Enviar cero'],
  ['La zona se ignora.', 'No se puede restar un entero a un texto.', 'Cero es un entero válido.'],
  'assert type(datos["stock"]) is ___', 'int', 'Tipo entero de Python.'),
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

  'pr-5': {
    corto: 'Desplegar en la nube',
    min: 10,
    video: [
      {
        titulo: 'La idea: alquilar un ordenador',
        codigo: `Usuario -> Cloud Run (tu contenedor) -> otra API`,
        subtitulos: [
          'Desplegar es poner tu app en un ordenador de otro, encendido y con dirección pública.',
          'Un servicio gestionado construye y arranca tu contenedor y te da una URL con HTTPS.',
          'Hay tres caminos: Cloud Run (Google), Container Apps (Azure) o ECS con Fargate (AWS).',
          'Ese dibujo de flechas es tu arquitectura: ponlo en el README.',
        ],
      },
      {
        titulo: 'Antes: proteger y limitar',
        codigo: `1. Cuenta con MFA (contraseña + código del móvil)
2. Alerta de presupuesto: 5 euros
3. Apunta la región: europe-west1

gcloud run deploy frases --source . --region europe-west1 --allow-unauthenticated`,
        subtitulos: [
          'MFA evita que alguien entre con tu contraseña y gaste en tu nombre.',
          'La alerta de presupuesto te avisa por correo. Ojo: avisa, no corta el gasto.',
          'Después, un comando sube el código, lo construye y lo publica.',
          '--allow-unauthenticated deja que cualquiera la visite sin iniciar sesión.',
        ],
      },
      {
        titulo: 'Comprobar, anotar y borrar',
        codigo: `curl https://frases-abc123-ew.a.run.app/salud
{"estado": "ok"}

gcloud run services delete frases --region europe-west1

# En Azure se borra el grupo entero:
az group delete --name rg-frases`,
        subtitulos: [
          'Abre la URL y comprueba que responde. Haz capturas.',
          'Apunta cuánto cuesta: míralo en la calculadora de precios de tu nube.',
          'Al terminar, borra el servicio. El código y el README se quedan en GitHub.',
          'En el trabajo, saber borrar es tan importante como saber desplegar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `## Coste
(nada)                 <- mal

## Coste
Capa gratuita con poco tráfico. Alerta de 5 euros.

## Cómo borrarlo
    gcloud run services delete frases --region europe-west1`,
        subtitulos: [
          'El error más común: desplegar y olvidarse. El recurso sigue vivo y puede cobrar.',
          'El README debe decir cuánto cuesta y cómo borrarlo.',
          'Y nunca subas claves de la nube al repositorio.',
        ],
      },
    ],
    traza: {
      codigo: `Repositorio: https://github.com/nora/frases-api

# API de frases, en la nube

## Cómo ejecutarlo

    gcloud run deploy frases --source . --region europe-west1 --allow-unauthenticated

URL (ya borrada): https://frases-abc123-ew.a.run.app

## Arquitectura

Usuario -> Cloud Run (mi contenedor) -> API de citas

## Ejemplo

    curl https://frases-abc123-ew.a.run.app/salud
    {"estado": "ok"}

## Coste

Con poco tráfico, capa gratuita. Activé MFA y una alerta de presupuesto de 5 euros.

## Cómo borrarlo

    gcloud run services delete frases --region europe-west1

## Qué aprendí

- A proteger la cuenta antes de crear nada.`,
      titulo: 'El README de un despliegue',
      ayuda: 'Avanza y mira las secciones nuevas.',
      pasos: [
        { l: 7, m: [['paso', 'desplegar']], nota: 'El comando exacto que usaste, para poder repetirlo.' },
        { l: 9, m: [['parte', 'URL pública']], nota: 'La dirección que te dio la nube, aunque luego la borres.' },
        { l: 13, m: [['parte', 'arquitectura']], nota: 'Quién habla con quién, con flechas.' },
        { l: 22, m: [['coste', 'capa gratuita'], ['seguridad', 'MFA y presupuesto']], nota: 'El coste y las dos protecciones: así se ve que trabajas con cabeza.' },
        { l: 26, m: [['parte', 'cómo borrarlo']], nota: 'El comando que deja la cuenta limpia.' },
        { l: 30, m: [['parte', 'qué aprendí']], nota: 'Tu conclusión, en un punto.' },
      ],
    },
    quiz: {
      pregunta: 'Pones una alerta de presupuesto de 5 euros. ¿Qué pasa al llegar a 5 euros?',
      opciones: ['La nube apaga tus servicios', 'Recibes un aviso, y el gasto sigue si no haces nada', 'No te pueden cobrar más de 5 euros'],
      correcta: 1,
      porque: [
        'Una alerta no apaga nada por sí sola.',
        'Eso es. Por eso, además, se borran los recursos al terminar.',
        'No es un tope: es solo un aviso.',
      ],
    },
    guiado: {
      enunciado: 'Completa el final del README de otro despliegue: un acortador de enlaces.',
      codigo: `## Cómo ejecutarlo

    gcloud run ___ enlaces --source . --region europe-west1 --allow-unauthenticated

## ___

Usuario -> Cloud Run (mi contenedor) -> base de datos

## Coste

Capa gratuita con poco tráfico. Activé ___ y una alerta de ___.

## Cómo borrarlo

    gcloud run services ___ enlaces --region europe-west1`,
      huecos: [
        { ok: ['deploy'], pista: 'Desplegar, en inglés.' },
        { ok: ['Arquitectura'], pista: 'La sección del dibujo de quién habla con quién.' },
        { ok: ['MFA'], pista: 'Las siglas de la verificación en dos pasos.' },
        { ok: ['presupuesto'], pista: 'La alerta que vigila el dinero.' },
        { ok: ['delete'], pista: 'Borrar, en inglés.' },
      ],
    },
  },

  'pr-6': {
    corto: 'Tu app en Kubernetes',
    min: 11,
    video: [
      {
        titulo: 'La idea: un encargado',
        codigo: `Service (una sola puerta)
   -> Pod 1
   -> Pod 2     <- el Deployment mantiene 3
   -> Pod 3

ConfigMap: la configuración, fuera de la imagen`,
        subtitulos: [
          'Kubernetes es un encargado: le dices cuántas copias quieres y él las mantiene.',
          'Un Deployment cuida las copias, llamadas pods.',
          'Un Service es la puerta única que reparte las visitas entre ellas.',
          'kind crea un clúster dentro de tu PC, gratis.',
        ],
      },
      {
        titulo: 'Preguntar si está viva',
        codigo: `# dentro de k8s/deployment.yaml
spec:
  replicas: 3
  template:
    spec:
      containers:
        - name: frases
          image: frases:1.0
          readinessProbe:
            httpGet:
              path: /salud
              port: 8080
          livenessProbe:
            httpGet:
              path: /salud
              port: 8080`,
        subtitulos: [
          'replicas dice cuántas copias quieres.',
          'readinessProbe: no le mandes visitas hasta que /salud responda.',
          'livenessProbe: si /salud deja de responder, reinicia el contenedor.',
          'Los archivos YAML van todos en la carpeta k8s del repositorio.',
        ],
      },
      {
        titulo: 'Arrancar y actualizar',
        codigo: `kind create cluster --name frases
docker build -t frases:1.0 .
kind load docker-image frases:1.0 --name frases
kubectl apply -f k8s/
kubectl get pods
kubectl port-forward service/frases 8080:80

kubectl rollout status deployment/frases
kubectl rollout undo deployment/frases`,
        subtitulos: [
          'kind load mete tu imagen en el clúster: solo no la ve.',
          'apply crea o actualiza todo lo que haya en la carpeta.',
          'port-forward une un puerto de tu PC con el Service para abrirlo en el navegador.',
          'Al cambiar de 1.0 a 1.1, las copias se sustituyen poco a poco. undo vuelve atrás.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `kubectl get pods
frases-6d8f-xk2   0/1   ImagePullBackOff

# faltó:
kind load docker-image frases:1.0 --name frases`,
        subtitulos: [
          'El error más común: construir la imagen y no cargarla en kind.',
          'El pod se queda en ImagePullBackOff porque la busca fuera.',
          'En el README pon la carga de la imagen y cuenta qué viste al borrar un pod.',
        ],
      },
    ],
    traza: {
      codigo: `kind create cluster --name frases
docker build -t frases:1.0 .
kind load docker-image frases:1.0 --name frases
kubectl apply -f k8s/
kubectl get pods
kubectl delete pod frases-6d8f-xk2
kubectl get pods`,
      titulo: 'Borra un pod y mira qué pasa',
      ayuda: 'Avanza por los comandos.',
      pasos: [
        { l: 1, m: [['clúster', 'creado']], nota: 'Kubernetes de prueba en tu PC.' },
        { l: 3, m: [['clúster', 'creado'], ['imagen', 'cargada']], nota: 'Sin este paso el clúster no encuentra tu imagen.' },
        { l: 4, m: [['pods', 'arrancando'], ['deseados', '3']], nota: 'El Deployment pide 3 copias.' },
        { l: 5, m: [['pods', '3 de 3']], nota: 'Las tres en Running.' },
        { l: 6, m: [['pods', '2 de 3']], nota: 'Borras una a mano, como si se hubiera roto.' },
        { l: 7, m: [['pods', '3 de 3']], s: 'frases-6d8f-7qp   1/1   Running\nfrases-6d8f-m4d   1/1   Running\nfrases-6d8f-z9c   1/1   Running', nota: 'El Deployment creó otra con otro nombre. Esto es lo que se cuenta en el README.' },
      ],
    },
    quiz: {
      pregunta: 'Pides 3 réplicas y borras un pod con kubectl delete pod. ¿Qué pasa?',
      opciones: ['Se queda con 2 hasta que hagas apply', 'El Deployment crea otro y vuelven a ser 3', 'Se borran los tres'],
      correcta: 1,
      porque: [
        'No hace falta repetir apply: el Deployment vigila todo el tiempo.',
        'Eso es. Compara lo que hay con lo que pediste y lo corrige.',
        'Solo se borra el que nombras.',
      ],
    },
    guiado: {
      enunciado: 'Completa el README de otro proyecto en kind: una API de enlaces.',
      codigo: `## Cómo ejecutarlo

    kind ___ cluster --name enlaces
    docker build -t enlaces:1.0 .
    kind ___ docker-image enlaces:1.0 --name enlaces
    kubectl ___ -f k8s/
    kubectl ___ service/enlaces 8080:80

## Ejemplo

Al borrar un pod, el Deployment creó otro. Las ___ siguen siendo 3 y la ___ usa /salud.`,
      huecos: [
        { ok: ['create'], pista: 'Crear, en inglés.' },
        { ok: ['load'], pista: 'Cargar, en inglés.' },
        { ok: ['apply'], pista: 'El comando que aplica los archivos YAML.' },
        { ok: ['port-forward'], pista: 'Reenviar un puerto: dos palabras unidas por un guion.' },
        { ok: ['réplicas', 'replicas'], pista: 'Así se llaman las copias.' },
        { ok: ['probe', 'readinessProbe'], pista: 'La comprobación de salud, en inglés: p...' },
      ],
    },
  },

  'pr-7': {
    corto: 'Infraestructura con Terraform',
    min: 11,
    video: [
      {
        titulo: 'La idea: un plano',
        codigo: `infra/
  main.tf         # qué crear
  variables.tf    # lo que se puede cambiar
  outputs.tf      # lo que te enseña al final`,
        subtitulos: [
          'Terraform lee un plano escrito y construye lo que dice.',
          'En vez de teclear comandos, describes cómo quieres que quede.',
          'El plano vive en la carpeta infra y se revisa como cualquier código.',
        ],
      },
      {
        titulo: 'Varias copias de una web',
        codigo: `variable "copias" {
  default = { azul = 8081, verde = 8082 }
}

resource "docker_image" "web" {
  name         = "nginx:1.27"
  keep_locally = true
}

resource "docker_container" "web" {
  for_each = var.copias
  name     = "web-\${each.key}"
  image    = docker_image.web.image_id
  ports {
    internal = 80
    external = each.value
  }
}

output "urls" {
  value = { for n, p in var.copias : n => "http://localhost:\${p}" }
}`,
        subtitulos: [
          'variable guarda lo que puede cambiar: aquí, nombres y puertos.',
          'for_each crea un contenedor por cada entrada, sin copiar bloques.',
          'keep_locally evita que destroy borre la imagen de tu PC.',
          'output enseña las direcciones al terminar. El archivo declara también el provider kreuzwerker/docker.',
        ],
      },
      {
        titulo: 'Ver, aplicar y destruir',
        codigo: `cd infra
terraform init       # descarga el provider
terraform plan       # enseña qué cambiaría
terraform apply      # lo hace (pregunta antes)
terraform output     # las direcciones
terraform destroy    # lo borra todo

# .gitignore
.terraform/
*.tfstate
*.tfstate.*`,
        subtitulos: [
          'init se ejecuta una vez; plan no cambia nada, solo avisa.',
          'Lee el plan antes de decir yes: en el trabajo es obligatorio.',
          'El archivo tfstate es la memoria de Terraform y puede tener datos secretos.',
          'El estado no se sube a Git. El archivo .terraform.lock.hcl sí.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git add .           # mal si no hay .gitignore:
                    #   sube terraform.tfstate

git status          # bien: mira antes qué vas a subir`,
        subtitulos: [
          'El error más común: subir el estado a GitHub.',
          'Pon el .gitignore antes del primer commit de infra.',
          'Y dilo en el README: el estado no está en Git.',
        ],
      },
    ],
    traza: {
      codigo: `Repositorio: https://github.com/ivan/webs

# Dos webs con Terraform

## Cómo ejecutarlo

    cd infra
    terraform init
    terraform plan
    terraform apply
    terraform destroy

## Ejemplo

    terraform output
    urls = {
      "azul"  = "http://localhost:8081"
      "verde" = "http://localhost:8082"
    }

## Notas

El estado (terraform.tfstate) está en el .gitignore.

## Qué aprendí

- A leer el plan antes de hacer apply.`,
      titulo: 'El README de una infraestructura',
      ayuda: 'Avanza por el ciclo completo: preparar, ver, crear y borrar.',
      pasos: [
        { l: 8, m: [['paso', 'preparar']], nota: 'Sin init no hay provider y nada más funciona.' },
        { l: 9, m: [['paso', 'ver'], ['cambios reales', 'ninguno']], nota: 'plan es el ensayo.' },
        { l: 10, m: [['paso', 'crear']], nota: 'apply construye lo que dice el plano.' },
        { l: 11, m: [['paso', 'borrar']], nota: 'destroy deshace todo. Documentarlo es obligatorio.' },
        { l: 16, m: [['outputs', 'dos URLs']], nota: 'Pega la salida de terraform output: demuestra que funcionó.' },
        { l: 24, m: [['estado', 'fuera de Git']], nota: 'Cuenta que el estado no se sube.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué hace terraform plan?',
      opciones: ['Crea los recursos', 'Enseña lo que cambiaría, sin cambiar nada', 'Borra los recursos antiguos'],
      correcta: 1,
      porque: [
        'Quien crea es apply.',
        'Eso es. Es el momento de revisar antes de tocar.',
        'Para borrar está destroy.',
      ],
    },
    guiado: {
      enunciado: 'Completa el trozo de README de otra infraestructura: dos bases de datos de prueba.',
      codigo: `    cd infra
    terraform ___
    terraform ___      # solo mirar
    terraform ___      # crear
    terraform ___      # ver las direcciones
    terraform ___      # borrar todo

## Notas

El archivo terraform.___ no se sube a Git.`,
      huecos: [
        { ok: ['init'], pista: 'Preparar la carpeta la primera vez.' },
        { ok: ['plan'], pista: 'El ensayo.' },
        { ok: ['apply'], pista: 'Aplicar, en inglés.' },
        { ok: ['output', 'outputs'], pista: 'La salida, en inglés.' },
        { ok: ['destroy'], pista: 'Destruir, en inglés.' },
        { ok: ['tfstate'], pista: 'La extensión del archivo de estado.' },
      ],
    },
  },

  'pr-8': {
    corto: 'CI con GitHub Actions',
    min: 12,
    video: [
      {
        titulo: 'La idea: un revisor que no se cansa',
        codigo: `push o pull request
   -> pruebas
   -> construir la imagen
   -> revisar Terraform
   -> verde: se puede fusionar / rojo: no`,
        subtitulos: [
          'CI significa que cada cambio se comprueba solo, en un ordenador de GitHub.',
          'Si algo falla, se ve en rojo en el pull request antes de llegar a main.',
          'Es lo normal en cualquier equipo.',
        ],
      },
      {
        titulo: 'El archivo del workflow',
        codigo: `# .github/workflows/ci.yml
name: CI
on:
  push:
    branches: [main]
  pull_request:

jobs:
  pruebas:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt pytest
      - run: pytest
  docker:
    needs: pruebas
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t frases:\${{ github.sha }} .`,
        subtitulos: [
          'on dice cuándo se ejecuta; jobs son los trabajos y steps sus pasos.',
          'uses usa un paso hecho por otros; run ejecuta un comando tuyo.',
          'needs hace que Docker espere a que pasen las pruebas.',
          'Para Terraform se añade otro job: fmt -check, init -backend=false y validate.',
        ],
      },
      {
        titulo: 'Proteger y enseñar',
        codigo: `Settings -> Branches -> proteger main:
  [x] exigir pull request
  [x] exigir que el CI pase

![CI](https://github.com/pablo/frases/actions/workflows/ci.yml/badge.svg)`,
        subtitulos: [
          'Con main protegida, solo entra lo que pasa las comprobaciones.',
          'La insignia es una imagen que dice si el CI está en verde.',
          'Cambia usuario y repositorio por los tuyos.',
          'En el README resume el proyecto entero: Docker, la nube, Kubernetes, Terraform y el CI.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `.github/workflow/ci.yml      # mal: falta la s
.github/workflows/ci.yml     # bien`,
        subtitulos: [
          'El error más común: guardar el workflow en otra carpeta. No se ejecuta y no avisa.',
          'Mira la pestaña Actions: si no aparece nada, revisa la ruta.',
          'Rompe una prueba a propósito una vez, para ver que el rojo funciona.',
        ],
      },
    ],
    traza: {
      codigo: `Repositorio: https://github.com/pablo/frases

![CI](https://github.com/pablo/frases/actions/workflows/ci.yml/badge.svg)

# API de frases

API con Flask empaquetada con Docker, con manifiestos de Kubernetes y Terraform.

## Cómo ejecutarlo

- Docker: docker build -t frases:1.0 .
- Kubernetes: kubectl apply -f k8s/
- Terraform: cd infra y terraform apply

## CI

En cada pull request, GitHub Actions pasa las pruebas con pytest, construye la imagen y valida Terraform.

## Ejemplo

    GET /salud -> {"estado": "ok"}

## Qué aprendí

- A no dejar que nada roto llegue a main.`,
      titulo: 'El README final, línea a línea',
      ayuda: 'Avanza y mira cómo se resume un proyecto completo.',
      pasos: [
        { l: 3, m: [['parte', 'insignia']], nota: 'Una imagen con forma ![texto](dirección). Va arriba para verse de un vistazo.' },
        { l: 7, m: [['resumen', 'todo el proyecto']], nota: 'Una frase con las tecnologías por su nombre.' },
        { l: 11, m: [['formas', 'tres']], nota: 'Una línea por cada forma de ejecutarlo.' },
        { l: 17, m: [['CI', 'pruebas, imagen, Terraform']], nota: 'Explica qué comprueba el CI, paso por paso.' },
        { l: 21, m: [['parte', 'ejemplo']], nota: 'Una respuesta real de tu API.' },
        { l: 25, m: [['parte', 'qué aprendí']], nota: 'Tu conclusión.' },
      ],
    },
    quiz: {
      pregunta: 'Un job tiene needs: pruebas y las pruebas fallan. ¿Qué le pasa a ese job?',
      opciones: ['Se ejecuta igualmente', 'No se ejecuta', 'Arregla las pruebas'],
      correcta: 1,
      porque: [
        'needs significa que depende de las pruebas.',
        'Eso es. No tiene sentido construir algo que ya sabes que está roto.',
        'El CI comprueba; arreglar te toca a ti.',
      ],
    },
    guiado: {
      enunciado: 'Completa el workflow y la insignia de otro proyecto: una calculadora.',
      codigo: `# .github/___/ci.yml
___:
  pull_request:
jobs:
  pruebas:
    runs-on: ubuntu-latest
    steps:
      - ___: actions/checkout@v4
      - ___: pytest

# En el README:
![CI](https://github.com/ana/calculadora/actions/workflows/ci.yml/___.svg)`,
      huecos: [
        { ok: ['workflows'], pista: 'La carpeta de los flujos de trabajo, en plural.' },
        { ok: ['on'], pista: 'La clave que dice cuándo se ejecuta.' },
        { ok: ['uses'], pista: 'Para usar un paso hecho por otros.' },
        { ok: ['run'], pista: 'Para ejecutar un comando.' },
        { ok: ['badge'], pista: 'Insignia, en inglés.' },
      ],
    },
  },

  'pr-9': {
    corto: 'Tu propio agente',
    min: 14,
    video: [
      {
        titulo: 'La idea: cerebro y manos',
        codigo: `modelo   -> piensa y pide cosas
harness  -> tu programa: ejecuta, limita y anota

agente = modelo + harness`,
        subtitulos: [
          'El modelo no puede tocar nada: solo pide que se use una herramienta.',
          'Tu programa, el harness, decide si la ejecuta y le devuelve el resultado.',
          'Una herramienta es una función tuya con nombre, descripción y datos.',
        ],
      },
      {
        titulo: 'El bucle con límites',
        codigo: `def agente(pedido, modelo, herramientas, log):
    historial = [pedido]
    for paso in range(6):                      # límite de pasos
        r = modelo(historial)
        log.append((paso, r["tipo"], r["tokens"]))
        if r["tipo"] == "texto":
            return r["texto"]
        funcion = herramientas[r["nombre"]]    # solo las permitidas
        try:
            historial.append(funcion(r["dato"]))
        except Exception as error:
            historial.append(f"Error: {error}")
    return "Me pasé del límite de pasos"`,
        subtitulos: [
          'Es un dibujo simplificado: la forma real de los mensajes está en la lección.',
          'El bucle tiene un tope para no gastar sin fin.',
          'Los errores vuelven al modelo como texto, para que pueda reaccionar.',
          'Si la API falla, se reintenta esperando cada vez más. Y todo queda en el log.',
        ],
      },
      {
        titulo: 'Que trabaje solo',
        codigo: `# .github/workflows/semanal.yml
on:
  schedule:
    - cron: "30 7 * * 1"    # lunes a las 7:30 UTC
  workflow_dispatch:         # botón para lanzarlo a mano
jobs:
  aviso:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: python agente_libros.py
        env:
          TELEGRAM_TOKEN: \${{ secrets.TELEGRAM_TOKEN }}`,
        subtitulos: [
          'schedule con cron lanza el programa a su hora, en hora UTC.',
          'Las claves van en los Secrets del repositorio, nunca en el código.',
          'El resultado llega a Telegram con un bot y una petición HTTP.',
          'Antes de fiarte, pásale preguntas de prueba (evals) y apunta cuántas acierta.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `TOKEN = "123456:abc..."                 # mal: secreto en el código
TOKEN = os.environ["TELEGRAM_TOKEN"]    # bien

while True: ...                         # mal: sin límite
for paso in range(6): ...               # bien`,
        subtitulos: [
          'El error más común: una clave escrita en el código y subida a GitHub.',
          'Si se te escapa, cámbiala en el momento: borrar el commit no basta.',
          'El otro: una automatización sin límite, sin log y sin aviso cuando falla.',
        ],
      },
    ],
    traza: {
      codigo: `Repositorio: https://github.com/eva/agente-libros

# Agente de lecturas

## Cómo ejecutarlo

    python agente_libros.py

Se ejecuta solo cada lunes con GitHub Actions (schedule). Las claves están en los Secrets.

## Cómo funciona

- Herramienta buscar_libro(tema): consulta un catálogo.
- Límite de 6 pasos, reintentos, log y aviso por Telegram si falla.

## Ejemplo

    Esta semana: dos novedades de astronomía.

## Evals y coste

Acierta 8 de 10 casos de prueba. Unos 1.500 tokens por ejecución.

## Comparación con Hermes Agent

Hermes me lo dio casi hecho; mi harness me deja controlar permisos y log.

## Qué aprendí

- Que el harness es código normal.`,
      titulo: 'El README de un agente, línea a línea',
      ayuda: 'Avanza: cada sección responde una pregunta que haría tu jefe.',
      pasos: [
        { l: 7, m: [['pregunta', '¿cómo se ejecuta?']], nota: 'El comando con tu archivo.' },
        { l: 9, m: [['pregunta', '¿cuándo y con qué claves?']], nota: 'Cuenta cómo se programa y dónde están las claves, sin escribirlas.' },
        { l: 13, m: [['pregunta', '¿qué puede hacer?']], nota: 'Cada herramienta, con su nombre y para qué sirve.' },
        { l: 14, m: [['pregunta', '¿qué lo frena?']], nota: 'Límites, log y avisos.' },
        { l: 22, m: [['aciertos', '8 de 10'], ['tokens', '1.500']], nota: 'Números medidos por ti. Con la tarifa del modelo, los tokens se convierten en dinero.' },
        { l: 26, m: [['pregunta', '¿por qué hacerlo tú?']], nota: 'La comparación honesta: qué te dio Hermes y qué controlas tú.' },
      ],
    },
    quiz: {
      pregunta: '¿Dónde pones el token de Telegram para que GitHub Actions lo use?',
      opciones: ['En el README', 'En los Secrets del repositorio', 'En el archivo YAML, entre comillas'],
      correcta: 1,
      porque: [
        'El README es público: cualquiera lo leería.',
        'Eso es. El workflow lo pide por su nombre y no se muestra.',
        'El YAML también se sube a GitHub: quedaría a la vista.',
      ],
    },
    guiado: {
      enunciado: 'Completa el README de otro agente: uno que vigila el precio de un vuelo.',
      codigo: `    python vigila_vuelos.py

Se ejecuta solo cada día con GitHub Actions (___). Las claves están en los ___.

- ___ consultar_precio(destino).
- El aviso llega por ___.

Acierta 9 de 10 casos de ___. Cada ejecución gasta unos 900 ___.`,
      huecos: [
        { ok: ['schedule', 'cron'], pista: 'La clave del workflow que programa horarios.' },
        { ok: ['Secrets'], pista: 'La caja fuerte del repositorio, en inglés y en plural.' },
        { ok: ['Herramienta'], pista: 'Así se llama una función que el modelo puede pedir.' },
        { ok: ['Telegram'], pista: 'La app de mensajería del proyecto.' },
        { ok: ['prueba'], pista: 'Casos de...' },
        { ok: ['tokens'], pista: 'La unidad en que se mide y cobra un modelo.' },
      ],
    },
  },
};
