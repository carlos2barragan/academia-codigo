---
id: l-arq-apis
grupo: arqapi
min: 24
titulo: Estilos de API: REST, GraphQL, gRPC, WebSocket, SSE y webhooks
resumen: Qué es cada forma de hablar entre programas, con ejemplos de lo que viaja por la red, y una tabla para saber cuál usar y cuándo.
practica: arq-4, arq-5
objetivos:
- Diseñar rutas REST con los verbos y códigos de estado correctos.
- Explicar qué resuelve GraphQL y qué cuesta.
- Saber cuándo encaja gRPC y cuándo hace falta tiempo real.
- Elegir entre WebSocket, SSE, webhooks y una petición normal.
clave:
- En REST la dirección nombra una cosa (sustantivo) y el verbo HTTP dice qué hacer con ella.
- Si no hay un motivo claro para otra cosa, usa REST con JSON.
- SSE es del servidor al navegador; WebSocket va en los dos sentidos; un webhook es de un servidor a otro.
- 404 es "no existe esa dirección"; 405 es "existe, pero no admite ese verbo".
---
## Una API es un contrato
Es el acuerdo sobre **qué se puede pedir, cómo y qué se recibe**. Cambiarlo sin avisar rompe a quien lo usa.

## Prueba un contrato en tres minutos
La cafetería recibe pedidos en JSON. Exige un producto del menú y una cantidad entera de 1 a 10. El servidor calcula el total en pesos colombianos.

### Paso 1. Predice la respuesta
¿Qué devuelve cada solicitud si un café cuesta 4.000 pesos?

~~~
POST /pedidos
{"producto":"cafe","cantidad":2}

POST /pedidos
{"producto":"cafe","cantidad":11}
~~~

### Paso 2. Compara el resultado
~~~
201 Created
{"id":73,"totalCOP":8000}

422 Unprocessable Content
{"error":"CANTIDAD_INVALIDA","max":10}
~~~

El primer pedido se crea. El segundo falla porque excede el máximo. Comprueba también que solo se guardó un pedido.

### Paso 3. Detecta el cambio incompatible
Prueba la primera solicitud con dos versiones nuevas. Una exige el teléfono y otra permite omitirlo. ¿Cuál conserva el comportamiento anterior?

La versión con teléfono opcional acepta el pedido original. Si lo vuelves obligatorio, la aplicación antigua deja de funcionar. Conserva esta solicitud como prueba de regresión.

En OpenAPI documenta el cuerpo en requestBody y los resultados en responses. Marca los campos obligatorios en required dentro del esquema del objeto.

## REST bien diseñado
Piensa en **recursos** (cosas) con dirección propia:

~~~
GET    /libros          listar            → 200
POST   /libros          crear uno         → 201 (y la cabecera Location del nuevo)
GET    /libros/7        ver uno           → 200  o 404
PUT    /libros/7        reemplazar entero → 200
PATCH  /libros/7        cambiar una parte → 200
DELETE /libros/7        borrar            → 204 (sin cuerpo)  o 404
GET    /libros/7/resenas   reseñas de ese libro
GET    /libros?autor=ende&orden=titulo     filtrar y ordenar
~~~

| Código | Significa | Cuándo |
| --- | --- | --- |
| 200 / 201 / 204 | Bien / creado / bien y sin cuerpo | Éxitos |
| 400 | Petición mal formada o datos no válidos | Falta un campo |
| 401 / 403 | No sé quién eres / sé quién eres y no puedes | Permisos |
| 404 / 405 | No existe / ese verbo no vale aquí | Rutas |
| 409 / 422 | Choca con el estado actual / se entiende pero no se puede procesar | Reglas |
| 429 | Demasiadas peticiones | Límites |
| 500 / 502 / 503 | Fallo tuyo / fallo del de detrás / no disponible ahora | Errores del servidor |

Errores de diseño que se ven mucho:

- Verbos en la dirección: `/crearLibro`, `/borrarLibro?id=7`.
- Responder `200` con `{"ok": false}`: nadie puede fiarse del código.
- Cambiar datos con `GET`: un buscador o una precarga los dispararía.

### Cómo funciona un router
El framework (Express, FastAPI, Spring) tiene una tabla de rutas con huecos. Parte la dirección por `/` y compara trozo a trozo:

~~~
patrón    /libros/{id}      →  ["libros", "{id}"]
petición  /libros/7         →  ["libros", "7"]     encaja, id = "7"  (¡texto!)
petición  /libros/7/x       →  3 trozos            no encaja
~~~

El valor capturado es **texto**. Si tus ids son números, hay que convertirlo (y pensar qué pasa con `/libros/abc`).

El contrato de una API REST se suele escribir con **OpenAPI** (antes Swagger): un archivo que describe rutas y datos, y del que salen documentación y clientes.

## GraphQL
Una sola dirección (normalmente `POST /graphql`) y **el cliente dice qué campos quiere**:

~~~
PETICIÓN                         RESPUESTA
query {                          {
  usuario(id: 7) {                 "data": { "usuario": {
    nombre                            "nombre": "Ana",
    pedidos { total }                 "pedidos": [ { "total": 20 } ]
  }                                }}
}                                }
~~~

En el servidor hay un **esquema** que declara los tipos, y por cada campo un **resolver**: la función que lo consigue. Un resolver **solo se ejecuta si le piden su campo**. Pedir un campo que no está en el esquema es un error.

- **A favor**: web y móvil piden justo lo que necesitan sin que hagas una ruta para cada pantalla; el esquema documenta la API.
- **En contra**: la caché HTTP es más difícil; hay que limitar consultas enormes; los errores suelen llegar con estado 200 dentro de `errors`; y el problema **N+1**: pedir 50 pedidos con su cliente puede lanzar 51 consultas (se arregla agrupando, con la técnica *DataLoader*).

## gRPC
Llamar a una función de otro servidor como si fuera local. El contrato se escribe en un archivo `.proto` y de él se genera el código:

~~~
service Inventario {
  rpc ConsultarStock (Producto) returns (Stock);
}
message Producto { int32 id = 1; }
message Stock    { int32 unidades = 1; }
~~~

Viaja en binario (Protocol Buffers) sobre HTTP/2: pesa poco, es rápido, comprueba los tipos y admite flujos continuos (*streaming*). A cambio, no se lee a ojo y **el navegador no lo habla directamente** (necesita gRPC-Web y un intermediario). Su sitio natural es **entre tus propios servicios**.

## Cuando el servidor tiene que avisar
Con HTTP normal, el cliente pregunta y el servidor responde. ¿Y si el que tiene la novedad es el servidor? La opción más burda es **polling**: preguntar cada pocos segundos "¿hay algo?". Para poco tráfico vale.

~~~
SSE                              WEBSOCKET
navegador ──abro──▶ servidor     navegador ──abro──▶ servidor
navegador ◀── dato ─ servidor    navegador ◀─ mensaje ─▶ servidor
navegador ◀── dato ─ servidor    navegador ◀─ mensaje ─▶ servidor
   (solo baja, es HTTP)             (los dos sentidos, protocolo propio)
~~~

- **SSE** (*Server-Sent Events*): una respuesta HTTP que no se cierra y va soltando eventos de texto (`text/event-stream`). En el navegador se usa con `EventSource`, que reconecta solo. Ideal para notificaciones, barras de progreso o ver cómo una IA escribe su respuesta.
- **WebSocket**: una conexión abierta por la que **los dos** envían cuando quieren. Para chats, juegos o edición compartida. Te toca a ti gestionar reconexiones y repartir mensajes entre varios servidores.

## Webhooks: "no me llames, te llamo yo"
Un webhook es una petición HTTP que **otro sistema te hace a ti** cuando pasa algo: la pasarela de pago avisa de que se cobró, GitHub avisa de un push.

~~~
Pasarela de pago ──POST /webhooks/pagos──▶ Tu servidor ──▶ responde 200 enseguida
                    { "id": "evt_91", "tipo": "pago.ok" }       y trabaja después
~~~

Como en el trabajo: **verifica la firma** (para que nadie finja ser la pasarela), **responde rápido** y **aguanta repetidos**, porque si no respondes lo reintentan.

## Tabla: cuál usar
| Situación | Usa | Por qué |
| --- | --- | --- |
| API pública, web o móvil normal, un CRUD | REST | Simple, conocido, se cachea y se prueba con cualquier herramienta |
| Muchos clientes que necesitan datos distintos y muy anidados | GraphQL | Cada uno pide sus campos |
| Comunicación interna entre servicios con mucho tráfico | gRPC | Rápido y con contrato estricto |
| El servidor envía novedades al navegador | SSE | Solo baja; es HTTP y reconecta solo |
| Ida y vuelta constante en tiempo real | WebSocket | Los dos sentidos por una conexión |
| Avisar al servidor de otra empresa (o que te avisen) | Webhook | Sin preguntar a cada rato |
| Trabajo lento que no necesita respuesta ya | Cola de mensajes | Respondes enseguida y se hace después |

En un mismo producto conviven varios: REST para la web, un webhook de la pasarela, SSE para las notificaciones y una cola para los correos.

## Así sí y así no
- **Sí** REST por defecto, y otra cosa cuando sepas decir qué problema resuelve.
- **Sí** el mismo estilo de nombres en toda la API.
- **No** GraphQL para tres pantallas y un solo cliente.
- **No** WebSocket cuando solo hace falta avisar de vez en cuando.
