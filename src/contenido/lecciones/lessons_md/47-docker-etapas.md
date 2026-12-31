---
id: l-docker-etapas
grupo: docker
min: 8
titulo: Imágenes ligeras: construir en varias etapas
resumen: Usar una imagen grande para construir y entregar otra pequeña con solo el resultado.
practica: dk-10
objetivos:
- Separar lo que hace falta para construir de lo que hace falta para funcionar.
- Escribir un Dockerfile con dos etapas.
- Comprobar cuánto pesa una imagen y qué lleva dentro.
clave:
- Cada FROM empieza una etapa nueva. Solo la última es tu imagen.
- COPY --from trae archivos de una etapa anterior.
- Lo que no va dentro no se descarga, no se actualiza y no se puede atacar.
---
## El taller y la tienda
Para hacer una mesa necesitas sierra, banco y barniz. Al cliente le entregas **la mesa**, no el taller.

Con las imágenes pasa igual. Para **construir** un programa hacen falta compiladores y librerías. Para **ejecutarlo**, muchas veces, basta un archivo.

## Dos FROM en el mismo archivo
Este programa está hecho en Go, un lenguaje que se compila:

~~~
FROM golang:1.25 AS taller
WORKDIR /src
COPY . .
RUN CGO_ENABLED=0 go build -o /salida/saludo .

FROM alpine:3.22
COPY --from=taller /salida/saludo /usr/local/bin/saludo
CMD ["saludo"]
~~~

- `AS taller` le pone nombre a la primera etapa.
- El segundo `FROM` empieza **de cero**: no hereda nada de la primera.
- `COPY --from=taller` cruza un solo archivo de una a otra.

La imagen de Go ocupa cientos de megas. La que entregas, unos pocos más de lo que pesa tu programa. `CGO_ENABLED=0` hace que el programa no dependa de librerías del sistema, que en alpine son distintas.

## Qué ganas
| | Una etapa | Dos etapas |
| --- | --- | --- |
| Peso | Herramientas y programa | Solo el programa |
| Despliegue | Lento de descargar | Rápido |
| Seguridad | Muchas piezas que vigilar | Pocas |
| Tu código fuente | Va dentro | No va |

## Compruébalo
~~~
docker build -t saludo .
docker images saludo          # cuánto pesa
docker history saludo         # qué capa ocupa cada parte
~~~

También puedes quedarte en una etapa para investigar un fallo: `docker build --target taller -t prueba .`

## Tres tropiezos
- **Copiar de más.** `COPY --from=taller / /` se trae el taller entero.
- **Un secreto en la primera etapa.** No llega a la imagen final, pero puede quedar en la caché de construcción. Para eso está `RUN --mount=type=secret`.
- **Olvidar el .dockerignore.** Sin él, `COPY . .` mete también `node_modules` y `.git` en la etapa de construcción.
