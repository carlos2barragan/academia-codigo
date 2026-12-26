---
id: l-fw-fastapi
grupo: frameworks
min: 13
titulo: FastAPI: APIs que se validan y se documentan solas
resumen: Instalar y arrancar FastAPI en Windows, usar modelos de Pydantic para validar, elegir códigos de estado, lanzar errores y compartir trabajo entre rutas con dependencias.
practica: fw-5, fw-6
objetivos:
- Arrancar una API con FastAPI y probarla desde la página /docs.
- Describir los datos con modelos y dejar que FastAPI los valide.
- Lanzar errores con HTTPException y no repetir código gracias a Depends.
clave:
- En FastAPI los tipos son instrucciones: deciden qué se lee, qué se valida y qué se documenta.
- Un parámetro cuyo tipo es un modelo se lee del cuerpo JSON. Si está mal, responde 422 solo.
- Los errores se lanzan con raise HTTPException, no se devuelven con return.
- Depends recibe el nombre de la función, sin paréntesis.
---
## Qué es FastAPI
**FastAPI** es un framework de Python para hacer **APIs**: programas que responden datos, casi siempre en JSON, a otros programas.

Su idea es aprovechar los **tipos** de Python. En Python normal, escribir `edad: int` es solo una nota para quien lee. En FastAPI es una orden: "esto tiene que ser un entero; si no lo es, recházalo".

Se apoya en dos librerías: **Starlette** (la parte web) y **Pydantic** (la validación).

## Instalarlo en Windows
~~~
mkdir mi-api
cd mi-api
py -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install "fastapi[standard]"
~~~

Las comillas y los corchetes son necesarios. `[standard]` instala también el servidor y la orden `fastapi`. En la documentación oficial verás además `uv`, una herramienta que hace el trabajo de pip y venv juntos. Las dos formas valen.

Guarda esto en `main.py`:

~~~
from fastapi import FastAPI

app = FastAPI()

@app.get("/salud")
def salud():
    return {"estado": "bien"}
~~~

Y arráncalo:

~~~
fastapi dev main.py
~~~

| Dirección | Qué hay |
| --- | --- |
| `http://127.0.0.1:8000/salud` | Tu ruta. |
| `http://127.0.0.1:8000/docs` | Una página para ver y **probar** toda tu API. Se hace sola. |
| `http://127.0.0.1:8000/openapi.json` | La descripción de la API en un formato estándar, **OpenAPI**. |

`fastapi dev` reinicia al guardar. Para producción se usa `fastapi run`.

## De dónde sale cada parámetro
FastAPI mira el nombre y el tipo de cada parámetro y decide dónde buscarlo:

| Si el parámetro... | Lo lee de... | Ejemplo |
| --- | --- | --- |
| tiene el mismo nombre que un hueco de la ruta | la ruta | `/salas/{numero}` y `numero: int` |
| es de un tipo simple y no está en la ruta | la URL, detrás de `?` | `/salas?piso=2` y `piso: int = 1` |
| tiene como tipo un modelo de Pydantic | el cuerpo JSON | `sala: Sala` |

Fíjate en la diferencia con Flask: aquí el hueco va entre **llaves** y el tipo se escribe en la función, no en la ruta.

~~~
@app.get("/salas/{numero}/luces")
def luces(numero: int, piso: int = 1):
    return {"sala": numero, "piso": piso}
~~~

Si alguien pide `/salas/hola/luces`, recibe un **422** con la explicación. Tu función no se ejecuta.

## Modelos: la forma de los datos
Un **modelo** es una clase que hereda de `BaseModel`. Cada línea es un campo con su tipo:

~~~
from pydantic import BaseModel, Field

class Sala(BaseModel):
    alias: str
    aforo: int = Field(ge=1, le=500)
    proyector: bool = False
    notas: str | None = None
~~~

- `alias` es **obligatorio**: no tiene valor por defecto.
- `aforo` es obligatorio y tiene límites.
- `proyector` es opcional: si no llega, vale `False`.
- `notas` puede ser un texto o `None`.

| En Field | Significa |
| --- | --- |
| `gt` / `ge` | mayor que / mayor o igual que |
| `lt` / `le` | menor que / menor o igual que |
| `min_length` / `max_length` | longitud mínima / máxima de un texto |

Pydantic también **convierte** cuando es seguro: si un campo es `float` y llega el texto `"3.5"`, lo guarda como 3.5. Si llega `"abc"`, lo rechaza.

Para usarlo, pones el modelo como tipo del parámetro. Dentro de la función lees los campos con un punto: `sala.alias`. Si devuelves el modelo, FastAPI lo convierte en JSON.

## El código de éxito
Por defecto es 200. Para cambiarlo se escribe en el **decorador**, no en el return:

~~~
@app.delete("/salas/{numero}", status_code=204)
~~~

| Código | Cuándo |
| --- | --- |
| 200 | Aquí tienes lo que pediste. |
| 201 | Creado. |
| 204 | Hecho, y no hay nada que devolver. |
| 404 | No existe. |
| 422 | Los datos no cumplen el modelo. Lo pone FastAPI. |

## Errores con HTTPException
Cuando algo no va bien, **lanzas** un error con `raise`:

~~~
from fastapi import HTTPException

if sala_llena:
    raise HTTPException(status_code=409, detail="La sala está llena")
~~~

El cliente recibe el código 409 (conflicto) y el JSON `{"detail": "La sala está llena"}`. `raise` corta la función en ese punto. Con `return` no funcionaría: FastAPI intentaría enviar el error como si fuera un dato.

## Dependencias: preparar algo antes
Imagina que cinco rutas empiezan igual: comprobar la sesión, abrir la base de datos o buscar una sala. Copiar y pegar esas líneas es pedir problemas.

Una **dependencia** es una función que FastAPI ejecuta antes que la tuya. Lo que devuelve te llega como parámetro:

~~~
from typing import Annotated
from fastapi import Depends

def pagina(numero: int = 1, tamano: int = 20):
    if tamano > 100:
        raise HTTPException(status_code=400, detail="Máximo 100")
    return {"saltar": (numero - 1) * tamano, "tomar": tamano}

@app.get("/salas")
def listar(pag: Annotated[dict, Depends(pagina)]):
    return SALAS[pag["saltar"]:][:pag["tomar"]]
~~~

- `Annotated[dict, Depends(pagina)]` dice dos cosas: es un diccionario, y sale de la función `pagina`.
- La dependencia puede pedir parámetros de la ruta, de la URL o del cuerpo, igual que una ruta normal.
- Si lanza un error, tu función **no se ejecuta**.
- Se pasa sin paréntesis: `Depends(pagina)`. La llama FastAPI.

## El viaje de una petición
~~~
POST /salas
  → ¿qué ruta encaja?                    si ninguna: 404
  → lee ruta, URL y cuerpo; valida       si falla:   422
  → ejecuta las dependencias             si lanzan:  su código
  → ejecuta tu función
  → convierte el resultado en JSON       200, 201...
~~~

## def o async def
Verás las dos. Usa `def` si llamas a librerías normales. Usa `async def` solo si dentro vas a usar `await` con librerías que lo permiten. Si dudas, `def`: FastAPI lo ejecuta aparte para no bloquear a los demás.

## Mapa de un proyecto
~~~
mi-api/
  requirements.txt
  app/
    main.py          crea app y une las rutas
    modelos.py       los modelos de Pydantic
    dependencias.py  sesión, base de datos, permisos
    rutas/
      salas.py       un APIRouter por tema
  tests/
~~~

**APIRouter** es como un `app` pequeño: agrupa rutas en su archivo y luego se une con `app.include_router(...)`.

## Qué piden las ofertas y cuándo no usarlo
FastAPI aparece mucho en ofertas de APIs, datos e inteligencia artificial. Suelen pedirlo con SQL, Docker, pruebas con pytest y algún servicio en la nube.

No es la mejor elección si quieres una web con páginas, usuarios y panel de administración: Django te ahorra semanas. Tampoco trae ORM: se combina con SQLAlchemy o SQLModel.
