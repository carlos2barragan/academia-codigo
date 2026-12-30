---
id: l-proy-api-docker
grupo: proyectos
min: 10
titulo: Proyecto 4: API del tiempo en Docker
resumen: Una pequeña API web que pide el tiempo de una ciudad a un servicio público, empaquetada con Docker. Para hacerlo al terminar Docker. Es la base de los proyectos 5 a 8.
practica: pr-4
objetivos:
- Escribir una API web con Flask con dos rutas.
- Pedir datos a otra API y devolver solo lo que interesa.
- Empaquetarla con un Dockerfile bien ordenado y un .dockerignore.
- Arrancarla con Docker y con Docker Compose.
clave:
- Una API recibe peticiones HTTP y responde JSON.
- La ruta /salud responde siempre "ok": la usarán la nube y Kubernetes para saber si tu app vive.
- La app escucha en 0.0.0.0 y en el puerto de la variable PORT.
- Este proyecto crece en los siguientes: cuídalo.
---
## Qué vas a hacer
Una API con dos rutas:

| Ruta | Responde |
| --- | --- |
| `GET /salud` | `{"estado": "ok"}` |
| `GET /tiempo?ciudad=Madrid` | `{"ciudad": "Madrid", "temperatura": 21.3}` |

Para el tiempo usa **Open-Meteo** (open-meteo.com): es gratis y no pide clave. Primero se busca la ciudad para saber su latitud y longitud, y luego se pide el tiempo de ese punto.

## Estructura
~~~
tiempo-api/
  app.py
  requirements.txt     # flask y requests
  test_app.py
  Dockerfile
  .dockerignore
  compose.yaml
  README.md
  .gitignore
~~~

## La API, en esqueleto
~~~
import os
import requests
from flask import Flask, jsonify, request

app = Flask(__name__)

@app.get("/salud")
def salud():
    return jsonify(estado="ok")

@app.get("/tiempo")
def tiempo():
    ciudad = request.args.get("ciudad")
    if not ciudad:
        return jsonify(error="Falta el parámetro ciudad"), 400
    # 1. Busca la ciudad en https://geocoding-api.open-meteo.com/v1/search?name=...
    # 2. Pide el tiempo en https://api.open-meteo.com/v1/forecast?latitude=...&longitude=...&current=temperature_2m
    # 3. Devuelve ciudad y temperatura
    ...

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 8080)))
~~~

La lección **Hacer una petición HTTP desde tu código** (en Fundamentos) explica `requests.get`, `timeout` y cómo leer el JSON.

## Paso a paso
1. `/salud` funcionando en tu PC (`python app.py` y abre `http://localhost:8080/salud`). Commit.
2. `/tiempo` con una ciudad fija, luego con el parámetro. Con `timeout=5` en cada petición. Commit.
3. Errores claros: sin ciudad (400), ciudad que no existe (404), el servicio no responde (502). Commit.
4. Pruebas de `/salud` y de los errores con el cliente de pruebas de Flask (`app.test_client()`). Commit.
5. **Dockerfile** como en Docker paso a paso: imagen slim, `requirements.txt` primero, `EXPOSE 8080`. Y su `.dockerignore`. Commit.
6. **compose.yaml** con el servicio y el puerto `8080:8080`. Commit y push.
7. **README** con los dos modos de arrancarlo y un ejemplo de respuesta.

~~~
docker build -t tiempo:1.0 .
docker run --rm -p 8080:8080 tiempo:1.0
docker compose up
~~~

## Extras (elige uno)
- Una ruta `/tiempo/semana` con la previsión de 7 días.
- Caché en memoria: si piden la misma ciudad en menos de 10 minutos, no volver a llamar a Open-Meteo.
- Usar **gunicorn** en el Dockerfile en vez del servidor de desarrollo de Flask.

## Antes de entregar: seguridad
- Comprueba la ciudad: texto, no vacía y de menos de 100 caracteres.
- Pide a Open-Meteo siempre con `timeout`, y no enseñes su error tal cual.
- Pasa la ciudad como parámetro (`params=`), sin pegarla en la dirección.
- En el Dockerfile, usa un usuario que no sea root: `RUN useradd -m -u 1000 app` y después `USER 1000`. Con el número, Kubernetes podrá comprobarlo en el proyecto 6.
- Pon `.env` en `.dockerignore`.

Después pasa [la lista de seguridad](#/leccion/l-seg-lista) y cuenta en tu README qué has comprobado.

## Cómo entregarlo
Pega el README en el reto **pr-4**, con el enlace al repositorio en la primera línea.
