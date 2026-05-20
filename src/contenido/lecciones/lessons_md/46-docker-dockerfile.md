---
id: l-docker-dockerfile
grupo: docker
min: 12
titulo: El Dockerfile línea a línea
resumen: FROM, WORKDIR, COPY, RUN, ENV, EXPOSE y CMD; cómo funcionan las capas y la caché, y qué no debe entrar en una imagen.
practica: dk-3, dk-4, dk-7
objetivos:
- Escribir un Dockerfile completo para una app de Python.
- Explicar qué hace cada instrucción y en qué orden ponerlas.
- Aprovechar la caché para que construir tarde segundos y no minutos.
- Dejar fuera de la imagen lo que sobra o es secreto con .dockerignore.
clave:
- Cada instrucción del Dockerfile es una capa; Docker reutiliza las capas que no han cambiado.
- Pon arriba lo que cambia poco (dependencias) y abajo lo que cambia mucho (tu código).
- RUN se ejecuta al construir; CMD, al arrancar el contenedor.
- .dockerignore deja fuera .git, .env y las carpetas que no hacen falta.
---
## Un Dockerfile completo
Este es el Dockerfile típico de una app de Python. Al final de la lección entenderás cada línea:

~~~
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
ENV MODO=produccion
EXPOSE 8000
CMD ["python", "app.py"]
~~~

Este ejemplo se ejecuta como `root` para que sea corto. En producción, añade antes de `CMD` un usuario sin privilegios (`RUN useradd -m app` y `USER app`): si alguien entra en el contenedor, tendrá mucho menos margen.

## Instrucción a instrucción
| Instrucción | Qué hace | Cuándo ocurre |
| --- | --- | --- |
| `FROM` | La imagen de partida. Siempre es la primera línea. | Al construir |
| `WORKDIR` | Crea una carpeta y entra en ella, como `cd`. | Al construir |
| `COPY origen destino` | Copia archivos de tu ordenador a la imagen. | Al construir |
| `RUN comando` | Ejecuta un comando: instalar librerías, crear carpetas… | Al construir |
| `ENV CLAVE=valor` | Fija una variable de entorno. | Al construir y al ejecutar |
| `EXPOSE puerto` | Documenta qué puerto usa la app. No abre nada por sí solo. | Solo informativa |
| `CMD ["prog", "arg"]` | Lo que se ejecuta al arrancar el contenedor. | Al ejecutar |

La diferencia más importante: **RUN** pasa una vez, cuando construyes la imagen; **CMD** pasa cada vez que arrancas un contenedor.

## COPY y los puntos
~~~
COPY hola.py .        # copia hola.py a la carpeta de trabajo
COPY . .              # copia TODA tu carpeta a la carpeta de trabajo
COPY src/ ./src/      # copia una carpeta concreta
~~~

El primer argumento es de **tu ordenador** y el segundo, de **dentro de la imagen**. Con `WORKDIR /app` delante, el `.` de destino es `/app`.

## Capas y caché: por qué importa el orden
Docker guarda cada instrucción como una **capa**. Si vuelves a construir y una instrucción (y todo lo de arriba) no ha cambiado, reutiliza la capa en vez de repetirla. Instalar librerías puede tardar minutos, así que conviene que esa capa casi nunca se repita.

**Así no** (cada cambio en tu código reinstala todas las librerías):

~~~
COPY . .
RUN pip install -r requirements.txt
~~~

**Así sí** (solo se reinstala si cambia requirements.txt):

~~~
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
~~~

La regla: **arriba lo que cambia poco, abajo lo que cambia mucho**.

## CMD: formato de lista
~~~
CMD ["python", "app.py"]     # así sí: formato de lista (exec)
CMD python app.py            # funciona, pero pasa por una shell y gestiona peor el apagado
~~~

Usa siempre el formato de lista, con comillas **dobles**.

## .dockerignore
`COPY . .` copia todo, también lo que no debería entrar: el historial de Git, cachés de Python, tu entorno virtual… y tu `.env` con contraseñas. Crea un archivo **.dockerignore** junto al Dockerfile:

~~~
.git
__pycache__
.env
venv
~~~

Funciona como `.gitignore`. La imagen sale más pequeña, se construye más rápido y no reparte tus secretos.

## Así sí y así no
- **Sí** usa imágenes `slim`: pesan una fracción de las completas.
- **Sí** fija la versión (`python:3.12-slim`). Con `python:latest`, un día cambia sola y tu app se rompe.
- **No** metas contraseñas con `ENV` ni copies tu `.env`: cualquiera con la imagen puede leerlas.
- **No** pongas varios `CMD`: solo cuenta el último.
- **No** uses `RUN cd carpeta`: no se mantiene en la siguiente línea. Usa `WORKDIR`.

## Errores típicos
| Mensaje | Causa |
| --- | --- |
| `COPY failed: file not found` | El archivo no está en la carpeta desde la que construyes, o lo excluye .dockerignore. |
| `ModuleNotFoundError` al arrancar | Falta la librería en requirements.txt, o el `RUN pip install` no se ejecutó. |
| `can't open file 'app.py'` | El CMD busca en una carpeta distinta de donde copiaste. Revisa WORKDIR y COPY. |
| Construir tarda siempre lo mismo | El `COPY . .` va antes del `pip install`: cambia el orden. |
