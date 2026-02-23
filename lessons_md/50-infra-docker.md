---
id: l-inf-docker
grupo: infra
min: 12
titulo: Docker y Docker Compose
resumen: Imágenes, capas y caché; cómo escribir un Dockerfile y orquestar varios servicios con Compose.
practica: inf-1, inf-3
clave:
- Una imagen es una receta en capas; un contenedor es una imagen en ejecución.
- Copia primero lo que cambia poco (requirements.txt) y al final lo que cambia mucho (tu código) para aprovechar la caché.
- En Compose, cada servicio es accesible por su nombre como si fuera un host.
- Los secretos no van en el archivo: usa variables de entorno o .env fuera de Git.
---
**Docker** empaqueta tu app con todo lo que necesita (sistema, librerías, configuración) para que funcione igual en tu máquina, en la de un compañero y en el servidor. Se acabó el "en mi máquina funciona".

## Imagen y contenedor
- **Imagen**: la plantilla inmutable, construida con un `Dockerfile`.
- **Contenedor**: una instancia en ejecución de una imagen. Puedes tener muchos de la misma imagen.

~~~
docker build -t mi-app .          # construye la imagen
docker run -p 8000:8000 mi-app    # la ejecuta (puerto-host:puerto-contenedor)
docker ps                         # contenedores en marcha
docker logs <id>                  # ver la salida
~~~

## El Dockerfile, línea a línea
~~~
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["python", "app.py"]
~~~

| Instrucción | Qué hace |
| --- | --- |
| `FROM` | Imagen base. `slim` pesa mucho menos |
| `WORKDIR` | Carpeta de trabajo dentro del contenedor |
| `COPY` | Copia archivos del host a la imagen |
| `RUN` | Ejecuta un comando **al construir** |
| `EXPOSE` | Documenta el puerto (no lo publica) |
| `CMD` | El comando **al arrancar** el contenedor |

### La caché de capas
Cada instrucción crea una **capa** que se guarda. Si una capa no cambia, Docker la reutiliza y salta al paso siguiente. Pero si una capa cambia, **todas las posteriores** se reconstruyen.

Por eso se copia `requirements.txt` y se instalan las dependencias **antes** de copiar el código: tu código cambia en cada commit, las dependencias casi nunca. Así, el paso lento (`pip install`) se reutiliza.

- `--no-cache-dir` evita guardar la caché de pip dentro de la imagen y la hace más pequeña.
- `CMD` es el comando por defecto (fácil de reemplazar); `ENTRYPOINT` es el ejecutable fijo. Usa la forma de lista `["a", "b"]`.
- Un archivo `.dockerignore` (como `.gitignore`) impide copiar `.git`, `node_modules` o `.env` a la imagen.
- Buenas prácticas: usuario **no root**, builds multi-etapa, una sola responsabilidad por contenedor.

## Docker Compose: varios servicios a la vez
Una app real suele necesitar varias piezas (web + base de datos). Compose las describe en un archivo y las levanta con `docker compose up`.

~~~
services:
  web:
    build: .
    ports:
      - "8000:8000"
    environment:
      DB_HOST: db
    depends_on:
      db:
        condition: service_healthy
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - datos:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      retries: 5
volumes:
  datos:
~~~

Ideas clave:
- **Red automática**: `web` encuentra la base con el nombre `db`, no con una IP.
- **Volúmenes**: sin ellos, los datos de la base mueren con el contenedor. `datos:` es un volumen gestionado por Docker (se declara al final).
- **`depends_on` solo ordena el arranque**: que `db` haya arrancado no significa que ya acepte conexiones. Con `healthcheck` + `condition: service_healthy`, `web` espera a que la base esté realmente lista.
- **Secretos**: `${DB_PASSWORD}` se lee del entorno o de un archivo `.env` que **no se sube a Git**. Nunca escribas la contraseña en el YAML.

## YAML: sangría = significado
En YAML la sangría (con **espacios**, nunca tabuladores) define la estructura. Un espacio de más o de menos cambia el significado. Las listas empiezan con `- `.
