---
id: l-fund-peticiones
grupo: fundamentos
min: 12
titulo: Hacer una petición HTTP desde tu código
resumen: Pedir datos a una API con Python y con JavaScript, leer el JSON de la respuesta y manejar los errores.
practica: bk-1, bk-2
objetivos:
- Pedir datos a una API con GET y enviarlos con POST.
- Convertir JSON en diccionarios y al revés.
- Comprobar el código de estado antes de usar la respuesta.
- Manejar los fallos de red con timeout y try/except.
clave:
- Una petición tiene un método (GET para leer, POST para enviar), una URL y, a veces, un cuerpo en JSON.
- Comprueba siempre el código de estado antes de usar la respuesta: 2xx bien, 4xx error tuyo, 5xx error del servidor.
- JSON se convierte en diccionarios y listas: json.loads en Python, response.json() en JavaScript.
- Pon siempre un timeout y maneja el error de red: la red falla.
---
Una **petición HTTP** es la forma en que un programa le pide algo a otro por internet: el tiempo de una ciudad, los datos de un usuario, una respuesta de un LLM. Tu navegador hace decenas cada vez que abres una página.

La lección **HTTP: la conversación entre cliente y servidor** (en "Backend desde cero") explica la teoría. Esta va a lo práctico: escribir el código.

## Las piezas de una petición
| Pieza | Qué es | Ejemplo |
| --- | --- | --- |
| Método | Qué quieres hacer | `GET` (leer), `POST` (crear o enviar) |
| URL | A dónde | `https://api.github.com/users/octocat` |
| Cabeceras | Datos extra | `Content-Type: application/json` |
| Cuerpo | Lo que envías (en POST) | `{"titulo": "Estudiar"}` |

La respuesta trae un **código de estado** (200 OK, 404 no existe, 500 error del servidor...) y normalmente un cuerpo en **JSON**.

## Qué es JSON
Es texto con el mismo aspecto que los diccionarios y listas de Python:

~~~
{"nombre": "Ana", "edad": 30, "lenguajes": ["python", "sql"], "activa": true}
~~~

Diferencias con Python: `true` / `false` / `null` en lugar de `True` / `False` / `None`, y las claves siempre van entre comillas dobles.

~~~
import json

texto = '{"nombre": "Ana", "edad": 30}'
datos = json.loads(texto)       # de texto JSON a diccionario
datos["nombre"]                 # 'Ana'

json.dumps({"ok": True})        # de diccionario a texto: '{"ok": true}'
~~~

## GET en Python (sin instalar nada)
`urllib` viene con Python:

~~~
import json
import urllib.request

url = "https://api.github.com/users/octocat"

with urllib.request.urlopen(url, timeout=10) as respuesta:
    print(respuesta.status)               # 200
    datos = json.loads(respuesta.read())  # el cuerpo, convertido a diccionario

print(datos["name"])          # The Octocat
print(datos["public_repos"])
~~~

`with` abre la conexión y la cierra sola al terminar el bloque.

## GET en Python con requests (lo más usado)
`requests` es una librería externa, más cómoda. Se instala una vez con `pip install requests`:

~~~
import requests

respuesta = requests.get("https://api.github.com/users/octocat", timeout=10)

if respuesta.status_code == 200:
    datos = respuesta.json()
    print(datos["name"])
else:
    print("Algo falló:", respuesta.status_code)
~~~

Parámetros en la URL (lo que va después de `?`) sin escribirlos a mano:

~~~
requests.get("https://api.ejemplo.com/buscar", params={"q": "python", "pagina": 2}, timeout=10)
# pide https://api.ejemplo.com/buscar?q=python&pagina=2
~~~

## POST: enviar datos
~~~
import requests

nueva = {"titulo": "Estudiar SQL", "hecha": False}
respuesta = requests.post("https://api.ejemplo.com/tareas", json=nueva, timeout=10)

print(respuesta.status_code)   # 201 si se creó
print(respuesta.json())        # la tarea creada, con su id
~~~

Con `json=...`, requests convierte el diccionario a JSON y pone la cabecera `Content-Type` por ti.

## Lo mismo en JavaScript
En el navegador y en Node.js 18+ existe `fetch`:

~~~
async function verUsuario() {
  const respuesta = await fetch("https://api.github.com/users/octocat");
  if (!respuesta.ok) {
    throw new Error("Error " + respuesta.status);
  }
  const datos = await respuesta.json();
  console.log(datos.name);
}

verUsuario();
~~~

Y un POST:

~~~
const respuesta = await fetch("https://api.ejemplo.com/tareas", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ titulo: "Estudiar SQL" }),
});
~~~

`await` significa "espera a que llegue la respuesta antes de seguir". Solo se puede usar dentro de una función `async`.

## Manejar errores
Pueden fallar dos cosas distintas, y hay que tratar las dos:

1. **La red** (no hay internet, el servidor no responde): salta una excepción.
2. **El servidor responde, pero con error** (404, 500...): no salta excepción por sí sola, tienes que mirar el código.

~~~
import requests

def obtener_usuario(nombre):
    try:
        r = requests.get(f"https://api.github.com/users/{nombre}", timeout=10)
    except requests.RequestException as e:
        print("Fallo de red:", e)
        return None

    if r.status_code == 404:
        return None                 # no existe: no es un error del programa
    r.raise_for_status()            # cualquier otro 4xx o 5xx lanza una excepción
    return r.json()
~~~

## Así sí y así no
- **Sí** pon `timeout`. Sin él, si el servidor no contesta, tu programa se queda esperando para siempre.
- **Sí** comprueba el código de estado antes de usar `.json()`. Una página de error no tiene el JSON que esperas.
- **No** escribas claves de API en el código: `requests.get(url, headers={"Authorization": "Bearer sk-123..."})` acaba subido a GitHub. Léelas de una variable de entorno con `os.environ["MI_CLAVE"]`.
- **No** montes la URL pegando texto del usuario a mano. Usa `params=` para que se codifique bien (espacios, tildes, `&`).
- **No** hagas peticiones dentro de un bucle de miles de vueltas sin pensar: las APIs limitan cuántas aceptan (código 429).

## Prueba esto
Abre una terminal, escribe `python` y pega el ejemplo de `urllib`. Cambia `octocat` por tu usuario de GitHub. Luego abre la misma URL en el navegador: verás el mismo JSON que estás leyendo desde el código.
