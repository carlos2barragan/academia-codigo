---
id: l-docker-5-conceptos
grupo: docker
min: 25
titulo: Docker en 5 conceptos
resumen: Lección visual para empezar. Mira qué hace cada pieza de Docker mientras avanza el código, y practica con una terminal simulada.
practica:
clave:
- La imagen es la plantilla y el contenedor es su ejecución.
- RUN trabaja al construir la imagen y CMD al arrancar el contenedor.
- En -p 8080:80, el 8080 es de tu equipo y el 80 es del contenedor.
- El contenedor se puede borrar y el volumen conserva los datos.
- En Compose, cada servicio encuentra a los demás por su nombre.
---
El uso diario de Docker se resume en cinco conceptos.

## Imágenes y contenedores
La imagen es la plantilla de tu app. El contenedor es esa plantilla en marcha. Se usan con `docker build`, `docker run`, `docker ps` y `docker stop`.

## Dockerfile
Es la receta de la imagen: `FROM` elige la base, `WORKDIR` la carpeta, `COPY` copia tus archivos, `RUN` prepara y `CMD` dice qué se lanza al arrancar.

## Puertos
Con `-p 8080:80` conectas el puerto 8080 de tu equipo con el 80 del contenedor.

## Volúmenes
Con `-v notas:/datos` los datos quedan en el volumen `notas`, aunque borres el contenedor.

## Docker Compose
Un archivo `compose.yaml` describe todos los servicios. `docker compose up -d` los levanta y `docker compose down` los retira.
