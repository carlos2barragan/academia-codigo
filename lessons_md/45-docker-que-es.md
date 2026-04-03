---
id: l-docker-que-es
grupo: docker
min: 12
titulo: Qué es Docker y tus primeros comandos
resumen: Contenedores e imágenes explicados sin jerga, cómo instalar Docker en Windows y los comandos que usarás cada día.
practica: dk-1, dk-2
objetivos:
- Explicar con tus palabras qué es una imagen y qué es un contenedor.
- Instalar Docker Desktop y comprobar que funciona.
- Construir, ejecutar, listar, parar y borrar contenedores.
- Escribir un Dockerfile mínimo con FROM, COPY y CMD.
clave:
- Una imagen es la receta congelada; un contenedor es esa receta funcionando.
- docker build crea la imagen; docker run arranca un contenedor a partir de ella.
- docker ps muestra lo que está en marcha; con -a, también lo parado.
- Los contenedores se tiran y se crean de nuevo: lo importante es la imagen.
---
## El problema que resuelve
Tu programa funciona en tu ordenador. Se lo pasas a un compañero y no arranca: le falta una librería, tiene otra versión de Python o usa otro sistema. Esto pasa muchísimo, y tiene nombre: "en mi máquina funciona".

**Docker** mete tu programa en una caja junto con **todo** lo que necesita: el sistema, la versión exacta de Python, las librerías y la configuración. Esa caja funciona igual en tu ordenador, en el de tu compañero y en un servidor de internet.

## Imagen y contenedor
Son las dos palabras que más vas a oír. La diferencia es sencilla:

| Concepto | Qué es | Parecido a |
| --- | --- | --- |
| **Imagen** | La caja preparada y congelada. No cambia. | Una receta de cocina, o un archivo de instalación |
| **Contenedor** | Una imagen en marcha. Puedes arrancar muchos a partir de la misma imagen. | El plato cocinado, o el programa abierto |

La imagen se construye a partir de un archivo de texto llamado **Dockerfile**, que es la lista de pasos para prepararla.

## Instalar Docker en Windows
1. Descarga **Docker Desktop** desde docs.docker.com/desktop.
2. Durante la instalación, deja marcada la opción de usar **WSL 2** (es la forma moderna de que Docker funcione en Windows).
3. Reinicia si te lo pide y abre Docker Desktop. Espera a que diga que está en marcha.
4. Abre una terminal (PowerShell) y comprueba:

~~~
docker --version
docker run hello-world
~~~

Si ves un mensaje que empieza por "Hello from Docker!", todo funciona. Docker ha descargado una imagen de prueba, ha arrancado un contenedor y este ha impreso el mensaje.

## Tu primer contenedor de verdad
Arranca Python dentro de un contenedor, sin instalarlo:

~~~
docker run -it --rm python:3.12 python
~~~

- `python:3.12` es la imagen (Docker la descarga la primera vez).
- `-it` te deja escribir dentro (modo interactivo).
- `--rm` borra el contenedor al salir.
- El último `python` es el comando que se ejecuta dentro.

Escribe `print("hola desde un contenedor")` y luego `exit()` para salir.

## Tu primer Dockerfile
Crea una carpeta con dos archivos. **hola.py**:

~~~
print("Hola desde mi primera imagen")
~~~

Y **Dockerfile** (así, sin extensión):

~~~
FROM python:3.12-slim
COPY hola.py .
CMD ["python", "hola.py"]
~~~

- `FROM`: la imagen de la que partes. `slim` es una versión pequeña.
- `COPY`: copia un archivo de tu carpeta dentro de la imagen.
- `CMD`: el comando que se ejecuta al arrancar el contenedor.

Constrúyela y ejecútala:

~~~
docker build -t hola .
docker run --rm hola
~~~

`-t hola` le pone nombre a la imagen. El **punto** del final significa "el Dockerfile está en esta carpeta". Olvidarlo es el error número uno.

## Los comandos del día a día
| Comando | Para qué |
| --- | --- |
| `docker build -t nombre .` | Construir una imagen |
| `docker run nombre` | Arrancar un contenedor |
| `docker run -d --name web nombre` | Arrancarlo en segundo plano y con nombre |
| `docker ps` | Ver los contenedores en marcha |
| `docker ps -a` | Ver todos, también los parados |
| `docker logs web` | Ver lo que ha impreso un contenedor |
| `docker stop web` | Pararlo |
| `docker rm web` | Borrar un contenedor parado |
| `docker images` | Ver las imágenes que tienes |
| `docker rmi nombre` | Borrar una imagen |

## Así sí y así no
- **Sí** usa `--rm` cuando pruebas cosas: si no, se te acumulan contenedores parados.
- **Sí** ponle nombre a todo (`-t` a las imágenes y `--name` a los contenedores): es mucho más fácil que copiar ids.
- **No** olvides el punto en `docker build -t hola .`
- **No** guardes datos importantes dentro de un contenedor: al borrarlo se pierden. Para eso están los volúmenes (lección de Compose).
- **No** te asustes con los ids largos (`a3f9c...`). Basta con escribir las primeras 3 o 4 letras.

## Errores típicos
| Mensaje | Causa |
| --- | --- |
| `docker: command not found` o `no se reconoce` | Docker Desktop no está instalado o no está abierto. |
| `Cannot connect to the Docker daemon` | Docker Desktop está cerrado. Ábrelo y espera. |
| `"docker build" requires exactly 1 argument` | Falta el punto del final. |
| `failed to read dockerfile` | El archivo no se llama exactamente `Dockerfile` o no estás en su carpeta. |
| `port is already allocated` | Otro programa o contenedor ya usa ese puerto. |
