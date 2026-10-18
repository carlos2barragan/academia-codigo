---
id: l-antojo-api
grupo: antojo
min: 28
titulo: Llegan los clientes: API, permisos, errores y pagos
resumen: Antojo se abre al mundo. Una API REST, quién puede ver qué, errores ordenados, páginas, proveedores de pago intercambiables y cobros que no se repiten.
practica: antojo-6, antojo-7, antojo-8, antojo-9, antojo-10
objetivos:
- Diseñar rutas, verbos y códigos de estado de una API REST.
- Distinguir autenticación de autorización y evitar el fallo IDOR.
- Responder los errores desde un solo sitio y repartir listas en páginas.
- Aislar a un proveedor externo detrás de un puerto con adaptadores.
- Hacer que repetir una petición no repita el cobro.
clave:
- La API solo traduce entre HTTP y tu código; las reglas siguen en el servicio.
- 401 es "no sé quién eres"; 403 es "sé quién eres, pero esto no es tuyo".
- La identidad sale del token, nunca de lo que diga el cuerpo de la petición.
- Un error inesperado responde 500 con un mensaje genérico y el detalle va al registro.
- El negocio habla con un puerto; cada proveedor tiene su adaptador.
- Reserva la clave de idempotencia antes de cobrar, no después.
---
## La historia
Ya no eres solo tú. El sobrino de Doña Lucha hace una app móvil, los vecinos piden desde el sofá, hay que cobrar con tarjeta... y con los clientes llegan los problemas de verdad. Los ejemplos de esta lección son de **un gimnasio**.

## Una API REST
Una **API** es la ventanilla por la que otros programas le piden cosas al tuyo. En **REST** las direcciones nombran **cosas** (recursos) y el **verbo** dice qué hacer con ellas.

| Petición | Significa |
| --- | --- |
| GET /clases | dame la lista de clases |
| GET /clases/3 | dame la clase 3 |
| POST /reservas | crea una reserva nueva |
| DELETE /reservas/8 | borra la reserva 8 |

El **código** de la respuesta dice cómo fue:

| Código | Cuándo |
| --- | --- |
| 200 | todo bien |
| 201 | creado |
| 400 | los datos que mandaste están mal |
| 401 | no sé quién eres |
| 403 | no tienes permiso |
| 404 | eso no existe |
| 405 | la ruta existe, pero no con ese verbo |
| 429 | demasiadas peticiones |
| 500 / 503 | falló el servidor / ahora no puede |

Para saber qué ruta te piden, se parte en trozos:

~~~
partes = "/clases/3".strip("/").split("/")     # ["clases", "3"]
partes[1].isdigit()                            # True: se puede pasar a int
~~~

La API no calcula nada: llama al servicio y **convierte sus excepciones en códigos**.

~~~
try:
    clase = gimnasio.buscar_clase(3)
except ClaseNoExiste as e:
    return 404, {"error": str(e)}
return 200, clase
~~~

**Otros estilos:** GraphQL (el cliente pide los campos que quiere), gRPC (rápido, entre tus propios servicios) y WebSocket (el servidor avisa en vivo). REST es la opción por defecto.

## Quién eres y qué puedes
Son dos preguntas distintas:
- **Autenticación**: ¿quién eres? Si falla, 401.
- **Autorización**: ¿puedes hacer esto? Si falla, 403.

El cliente manda su **token** (una contraseña larga) en una cabecera: `Authorization: Bearer abc123`. La palabra `Bearer` ("portador") se separa del token con `startswith` y un corte, o con `partition(" ")`.

El servidor **no guarda el token**, guarda su **huella** (hash): sirve para comparar, pero no para recuperar el token si alguien roba la base.

~~~
import hashlib

def huella(token):
    return hashlib.sha256(token.encode()).hexdigest()

SOCIOS = {huella("llave-leo"): "Leo"}
SOCIOS.get(huella("llave-leo"))     # "Leo"
SOCIOS.get(huella("otra"))          # None
~~~

### El fallo IDOR
Si `/reservas/8` te enseña la reserva con solo escribir el número, cualquiera puede probar 9, 10, 11... y ver las de otros. Ese fallo se llama **IDOR**. La cura: en **cada** petición de un dato, comprobar que es de quien lo pide (o que es administrador).

Y al crear, el dueño sale **del token**. Si el cuerpo dice "soy Marta", se ignora.

## Errores ordenados
Un texto de error con rutas de tu servidor asusta al cliente y ayuda al atacante. Se hace una **tabla** de errores conocidos y un solo sitio que responde:

~~~
TABLA = {ClaseLlena: (409, "clase_llena"), CuotaVencida: (402, "cuota_vencida")}

for clase, (numero, nombre) in TABLA.items():
    if isinstance(error, clase):
        ...                       # error conocido: su número y su mensaje
~~~

Lo que no está en la tabla es un fallo nuestro: **500**, mensaje genérico, y el detalle (`repr(error)`) a un registro que solo ve el equipo.

Un manejador es una función que aún no se ha llamado. Envolverlo en `try` permite capturar lo que lance:

~~~
def con_red(tarea):
    try:
        return tarea()
    except Exception as error:
        return "algo falló"
~~~

## Páginas
Nadie quiere 3.000 filas de golpe. Se manda un trozo:

~~~
inicio = (pagina - 1) * por_pagina
trozo = socios[inicio:inicio + por_pagina]
paginas = (total + por_pagina - 1) // por_pagina     # redondea hacia arriba
~~~

El tamaño lleva un **tope** (`min(por_pagina, 100)`): si no, alguien pedirá un millón. En la dirección, los datos llegan como texto: `?pagina=2&tam=5`.

~~~
from urllib.parse import parse_qsl
datos = dict(parse_qsl("pagina=2&tam=5"))     # {"pagina": "2", "tam": "5"}
int("dos")                                    # lanza ValueError
~~~

Con listas que cambian sin parar se usa paginación **por cursor**: "lo que va después del id 840".

## Puertos y adaptadores
El gimnasio manda recordatorios. Hoy por SMS, mañana quizá por correo, y cada proveedor tiene su forma de llamarse. El negocio define **el enchufe que quiere** (el **puerto**) y cada proveedor recibe un **adaptador** que traduce.

~~~
   negocio ──▶ avisar(socio, texto) ──┬──▶ AdaptadorSMS    ──▶ SDK de SMS
                    (puerto)          ├──▶ AdaptadorCorreo ──▶ SDK de correo
                                      └──▶ AvisoFalso   (para pruebas)
~~~

El adaptador convierte nombres, unidades (segundos a milisegundos, centavos a pesos) y respuestas. Todos los adaptadores devuelven **la misma forma**. Una función que devuelve dos valores se reparte así: `estado, folio = sdk.mandar(...)`.

Esto es la idea de la **arquitectura hexagonal**: el negocio en el centro, los proveedores fuera.

## Cobrar una sola vez
Un socio paga la cuota, se corta la señal, la app reintenta... y le cobran dos veces. La **idempotencia** consiste en que repetir la misma petición no repita el efecto.

La app manda una **clave** única por cada intención de pago. En la base, esa clave es `PRIMARY KEY`: no puede entrar dos veces.

~~~
try:
    with con:
        con.execute("INSERT INTO entradas (codigo) VALUES (?)", (codigo,))
except sqlite3.IntegrityError:
    ...          # ese código ya había entrado
~~~

El orden importa:
- Primero **reservar** la clave, luego cobrar. Si fuera al revés, dos peticiones a la vez cobrarían las dos.
- Con la clave se guarda una **firma** de lo que se pidió: la misma clave para otro importe es un error.
- Se guarda la respuesta como texto con `json.dumps` y se recupera con `json.loads`.
- Si el cobro revienta, se borra la reserva para poder reintentar. Dentro de un `except`, `raise` a secas vuelve a lanzar el mismo error.

## En un trabajo real
- El enrutado lo hace FastAPI, Flask o Express, y el inicio de sesión un proveedor (OAuth). Los **permisos sobre tus datos** siguen siendo cosa tuya.
- Los proveedores de pago serios aceptan una clave de idempotencia: pásales la tuya.
- **Cuándo no:** no envuelvas cada librería en un adaptador "por si acaso", ni pidas clave para un GET, que ya se puede repetir sin daño.
