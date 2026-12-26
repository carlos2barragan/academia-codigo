---
id: l-fw-flask
grupo: frameworks
min: 13
titulo: Flask: tu primera API en Python
resumen: Instalar Flask en Windows desde cero, entender cada línea de una aplicación, crear rutas con parámetros, leer JSON, validar y responder con el código correcto.
practica: fw-3, fw-4
objetivos:
- Crear un entorno virtual en Windows, instalar Flask y arrancar el servidor.
- Escribir rutas GET con parámetros y rutas POST que validan lo que llega.
- Ordenar un proyecto de Flask cuando crece y saber cuándo elegir otro.
clave:
- Un proyecto, un entorno virtual. Actívalo antes de instalar nada.
- El parámetro de la ruta y el de la función se llaman igual. int: solo deja pasar enteros.
- Primero lee, luego valida y solo al final guarda.
- El servidor de flask run es para desarrollar, nunca para producción.
---
## Qué es Flask
**Flask** es un framework web de Python muy pequeño. Se le llama **microframework**: trae rutas, lectura de peticiones, respuestas y plantillas. No trae base de datos, usuarios ni formularios. Eso lo eliges tú.

Es ideal para aprender, porque casi no esconde nada.

## Instalarlo en Windows desde cero
Necesitas Python (de python.org). Abre PowerShell y ve línea por línea:

~~~
mkdir mi-api
cd mi-api
py -m venv .venv                  # crea el entorno virtual
.venv\Scripts\Activate.ps1        # lo activa: aparece (.venv) al principio
python -m pip install flask       # instala Flask solo en este proyecto
python -m pip freeze > requirements.txt
~~~

Un **entorno virtual** es una carpeta con las librerías de este proyecto y de ningún otro. Así dos proyectos pueden usar versiones distintas.

| Problema | Solución |
| --- | --- |
| "La ejecución de scripts está deshabilitada en este sistema" | Ejecuta una vez `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` y vuelve a activar. |
| "No module named flask" | El entorno no está activado. Busca `(.venv)` al principio de la línea. |
| El archivo se llama `flask.py` | Cámbiale el nombre. Python lo confunde con la librería. |

`requirements.txt` es la lista de lo que hay instalado. Quien descargue tu proyecto lo instala todo con `python -m pip install -r requirements.txt`. La carpeta `.venv` no se sube a Git.

## La aplicación más pequeña
Guarda esto en `app.py`:

~~~
from flask import Flask, jsonify

app = Flask(__name__)

@app.get("/salud")
def salud():
    return jsonify({"estado": "bien"})
~~~

Arráncala con:

~~~
flask run --debug
~~~

Abre `http://127.0.0.1:5000/salud` en el navegador. Con `--debug`, el servidor se reinicia cada vez que guardas y te enseña los errores con detalle. Se para con Ctrl+C.

- `Flask(__name__)` crea la aplicación y le dice en qué archivo vive.
- `@app.get("/salud")` une esa dirección con la función de debajo.
- `jsonify` convierte un diccionario en una respuesta JSON. Si devuelves el diccionario tal cual, Flask hace lo mismo.

En código antiguo verás `@app.route("/salud")`. También vale: sin nada más, atiende GET. Para otros métodos se escribe `@app.route("/salud", methods=["POST"])`.

## El viaje de una petición
~~~
GET /salud
  → Flask busca la dirección en su lista de rutas
      no está          → 404
      está, otro método → 405
  → llama a tu función
  → convierte lo que devuelve en una respuesta HTTP
~~~

El **405** significa "la dirección existe, pero no con ese método". Si te sale, mira si usaste GET en vez de POST.

## Rutas con una parte que cambia
~~~
MESAS = {4: {"sillas": 2}, 7: {"sillas": 6}}

@app.get("/mesas/<int:numero>/sillas")
def sillas(numero):
    mesa = MESAS.get(numero)
    ...
~~~

- Entre `<` y `>` va el nombre del parámetro. La función lo recibe **con el mismo nombre**.
- `int:` solo acepta enteros positivos y te da un número de verdad. Sin tipo, llega como texto.
- Con `/mesas/hola/sillas`, Flask responde 404 y tu función no se ejecuta.

`MESAS.get(numero)` devuelve `None` si esa mesa no existe. Ahí decides tú: devuelves una explicación y, después de una coma, el código.

~~~
return jsonify({"aviso": "Esa mesa no existe"}), 404
~~~

Si no pones código, Flask usa **200**, que significa "todo bien". Un error con un 200 engaña a quien usa tu API.

## Lo que llega en la petición
| Dónde viaja | Ejemplo | Cómo se lee |
| --- | --- | --- |
| En la ruta | `/mesas/4` | Parámetro de la función |
| Detrás de `?` | `/mesas?zona=terraza` | `request.args.get("zona")` |
| Cuerpo JSON | `{"zona": "terraza"}` | `request.get_json()` |
| Formulario HTML | `<form method="post">` | `request.form.get("zona")` |
| Cabecera | `Authorization: ...` | `request.headers.get("Authorization")` |

`request` se importa de flask: `from flask import request`.

## Recibir y validar JSON
El cliente puede mandar cualquier cosa: nada, un texto roto o un campo vacío. `get_json()` es estricto: si el cuerpo no es JSON, corta la petición con un 415 o un 400 propio. Para dar tu propio mensaje se usa `silent=True`:

~~~
cuerpo = request.get_json(silent=True) or {}
zona = cuerpo.get("zona")
~~~

Si no hay JSON válido, `get_json` da `None`, y `or {}` lo cambia por un diccionario vacío. A partir de ahí, `.get()` siempre funciona.

El orden importa. Es siempre el mismo:

1. **Leer** lo que llega.
2. **Validar**. Si algo falla, `return` con un **400** y una explicación.
3. **Guardar**.
4. **Responder** con lo creado y un **201**.

Si guardas antes de validar, el dato malo ya está dentro.

## Probar un POST
El navegador solo hace GET al escribir una dirección. Para probar un POST desde PowerShell:

~~~
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:5000/mesas `
  -ContentType "application/json" -Body '{"zona": "terraza"}'
~~~

También puedes usar la extensión **Thunder Client** de VS Code. Y mejor aún, una prueba que se repite sola:

~~~
def test_salud():
    cliente = app.test_client()
    r = cliente.get("/salud")
    assert r.status_code == 200
    assert r.get_json() == {"estado": "bien"}
~~~

`test_client` hace peticiones sin arrancar el servidor.

## Cuando el proyecto crece
~~~
mi-api/
  .venv/              no se sube a Git
  requirements.txt
  app/
    __init__.py       crea la aplicación
    mesas.py          rutas de mesas
    reservas.py       rutas de reservas
    templates/        HTML con huecos (Jinja)
    static/           CSS, imágenes y JavaScript
  tests/
~~~

Cada grupo de rutas se guarda en un **Blueprint**, que es un trozo de aplicación. Se crea con `Blueprint("mesas", __name__)` y se une a la principal con `app.register_blueprint(...)`.

## Lo que falta para producción
- **Base de datos**: una lista en memoria se borra al reiniciar. Lo habitual es SQLAlchemy con PostgreSQL.
- **Servidor de verdad**: el de `flask run` es solo para desarrollar. En Windows se suele usar **waitress**, y en Linux, **gunicorn**.
- **Sin modo debug**: el depurador permite ejecutar código desde el navegador. Encendido en producción, es una puerta abierta.
- **Secretos fuera del código**: en variables de entorno.

## Cuándo elegir otro
- Si solo haces una **API con muchos datos que validar**, FastAPI te ahorra escribir las comprobaciones.
- Si necesitas **usuarios, panel y base de datos** desde el primer día, Django ya lo trae.
- Si son **dos o tres rutas** o quieres controlar cada pieza, Flask es una gran elección.
