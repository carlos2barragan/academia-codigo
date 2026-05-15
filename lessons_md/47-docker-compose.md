---
id: l-docker-compose
grupo: docker
min: 13
titulo: Puertos, variables, volúmenes y Docker Compose
resumen: Abrir tu app al navegador, configurarla sin reconstruir, guardar datos que sobreviven y levantar app y base de datos con un solo comando.
practica: dk-5, dk-6, dk-8, dk-9
objetivos:
- Publicar el puerto de un contenedor para verlo en tu navegador.
- Cambiar la configuración con variables de entorno sin reconstruir la imagen.
- Guardar datos en un volumen para no perderlos al borrar el contenedor.
- Escribir un compose.yaml con una app y una base de datos.
clave:
- -p 8080:5000 significa "el 8080 de mi PC lleva al 5000 del contenedor".
- -e cambia una variable de entorno al arrancar, sin reconstruir.
- Un volumen guarda datos fuera del contenedor: sobreviven aunque lo borres.
- En Compose, cada servicio se encuentra por su nombre: la app llega a la base de datos con "db".
---
## Puertos: ver tu app en el navegador
Un contenedor está aislado: aunque tu app escuche en el puerto 5000 dentro, desde tu ordenador no la ves hasta que **publicas** el puerto:

~~~
docker run -p 8080:5000 web
~~~

Se lee **"el puerto 8080 de mi PC lleva al 5000 del contenedor"**. Ahora abres `http://localhost:8080` y llegas a tu app. Primero va tu PC y después el contenedor; si te lías, piensa "de fuera hacia dentro".

`EXPOSE 5000` en el Dockerfile solo documenta el puerto. El que lo abre de verdad es `-p`.

Para que una app web sea accesible desde fuera del contenedor, tiene que escuchar en `0.0.0.0`, no en `127.0.0.1`. Por ejemplo, en Flask: `app.run(host="0.0.0.0", port=5000)`.

## Variables de entorno: configurar sin reconstruir
La misma imagen puede comportarse distinto según dónde la arranques. Para eso se usan variables de entorno:

~~~
# Dockerfile
ENV MODO=produccion
~~~

~~~
docker run -e MODO=desarrollo api      # cambia el valor solo para este contenedor
docker run --env-file .env api         # carga todas las variables de un archivo
~~~

Y en Python se leen así:

~~~
import os
modo = os.environ.get("MODO", "desarrollo")
~~~

## Volúmenes: datos que sobreviven
Todo lo que un contenedor escribe se pierde al borrarlo. Para una base de datos eso es un desastre. Un **volumen** es una carpeta que vive fuera del contenedor:

~~~
docker volume create datos
docker run -v datos:/var/lib/postgresql/data postgres:16
~~~

Si borras el contenedor y creas otro con el mismo `-v`, los datos siguen ahí.

También puedes montar una carpeta de tu ordenador, muy útil mientras desarrollas, porque el contenedor ve tus cambios al momento:

~~~
docker run -v ./src:/app/src web
~~~

## Docker Compose: todo en un archivo
Cuando tienes app y base de datos, los comandos `docker run` se vuelven larguísimos. **Compose** los guarda en un archivo **compose.yaml** y los arranca todos a la vez:

~~~
services:
  web:
    build: .
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgres://app:${POSTGRES_PASSWORD}@db:5432/app
    depends_on:
      - db

  db:
    image: postgres:16
    environment:
      - POSTGRES_USER=app
      - POSTGRES_PASSWORD=${POSTGRES_PASSWORD}
      - POSTGRES_DB=app
    volumes:
      - datos:/var/lib/postgresql/data

volumes:
  datos:
~~~

La contraseña no está en el archivo: Compose la toma de un `.env` que está a su lado (y en `.gitignore`), con una línea como `POSTGRES_PASSWORD=algo-largo`.

- `services`: cada contenedor de tu proyecto.
- `build: .` construye con el Dockerfile de esta carpeta; `image:` usa una imagen ya hecha.
- `ports`, `environment` y `volumes` son lo mismo que `-p`, `-e` y `-v`.
- `depends_on`: arranca `db` antes que `web`.
- Dentro de Compose, **cada servicio es una máquina con su nombre**: por eso la URL de la base de datos usa `db` como dirección.

## Los comandos de Compose
| Comando | Para qué |
| --- | --- |
| `docker compose up` | Construye si hace falta y arranca todo (ves los logs) |
| `docker compose up -d` | Igual, en segundo plano |
| `docker compose up --build` | Fuerza a reconstruir las imágenes |
| `docker compose ps` | Ver los servicios |
| `docker compose logs web` | Ver los logs de un servicio |
| `docker compose down` | Parar y borrar los contenedores (los volúmenes se quedan) |
| `docker compose down -v` | Lo mismo, borrando también los volúmenes. Cuidado: borra los datos. |

## YAML sin sustos
- La sangría es de **2 espacios** y **cuenta**: un espacio de más rompe el archivo.
- Nunca uses tabuladores.
- Las listas empiezan con `- `.
- Pon los puertos entre comillas (`"8000:8000"`): sin ellas, YAML puede leer mal algunos números.

## Así sí y así no
- **Sí** guarda las contraseñas en un `.env` (que está en `.gitignore`) y en Compose usa `${POSTGRES_PASSWORD}`.
- **Sí** usa un volumen con nombre para cualquier base de datos.
- **No** uses `localhost` para que un contenedor hable con otro: dentro de Compose, `localhost` es el propio contenedor. Usa el nombre del servicio.
- **No** hagas `docker compose down -v` sin pensarlo: borra los datos.

## Errores típicos
| Síntoma | Causa |
| --- | --- |
| El navegador no carga la app | Falta `-p`/`ports`, o la app escucha en 127.0.0.1 en vez de 0.0.0.0. |
| `connection refused` al conectar con la base de datos | Usas `localhost` en vez de `db`, o la base de datos aún está arrancando. |
| `yaml: line X: did not find expected key` | Sangría mal en el compose.yaml. |
| Los datos desaparecen al reiniciar | La base de datos no tiene volumen. |
