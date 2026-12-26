---
id: l-of-apis
grupo: oficio
min: 16
titulo: Consumir una API de principio a fin
resumen: Leer la documentación, enviar el token, poner un tiempo máximo, recorrer páginas, respetar los límites, reintentar con cabeza y recibir webhooks.
practica: of-1, of-2, of-3, of-4
objetivos:
- Preparar una petición con su URL, sus cabeceras y su token sin dejar secretos en el código.
- Leer respuestas incompletas sin que tu programa se rompa.
- Decidir qué errores se reintentan, cuántas veces y con qué espera.
clave:
- Toda petición lleva un tiempo máximo. Sin él, tu programa puede quedarse esperando para siempre.
- El token se lee de la configuración, nunca se escribe en el código ni se sube a Git.
- Se reintenta lo pasajero (429 y 5xx), pocas veces y esperando cada vez más. Un 400, un 401 o un 404 no se arreglan repitiendo.
- No te fíes de la respuesta: puede faltar una clave, llegar un null o venir una página HTML en lugar de JSON.
---
## Qué significa consumir una API
Una **API** es la puerta por la que un programa pide cosas a otro: el tiempo, un pago, una lista de pedidos. **Consumirla** es usarla desde tu código. En la lección de peticiones hiciste tus primeros GET. Aquí aprendes lo que hace falta para que funcione también el día que la red va mal.

La diferencia entre un ejemplo y un programa de verdad está en estas preguntas:
- ¿Y si tarda un minuto en responder?
- ¿Y si responde con un error?
- ¿Y si hay 10 000 resultados?
- ¿Y si falta un dato que siempre venía?

## Antes de programar: lee la documentación
Busca cinco cosas y apúntalas:

| Qué buscar | Ejemplo |
| --- | --- |
| Dirección base y versión | `https://api.tienda.com/v1` |
| Cómo te identificas | Cabecera `Authorization: Bearer ...` |
| Cómo pagina | Campo `siguiente` en la respuesta |
| Límites de uso | 100 peticiones por minuto |
| Formato de los errores | `{"error": "producto no encontrado"}` |

Después haz **una** petición a mano con Postman, con la extensión Thunder Client de VS Code o con `curl`. Guarda la respuesta real. Es la mejor documentación que vas a tener.

## La petición: URL, cabeceras y token
Los filtros van en la URL detrás de `?`. No los pegues a mano: un espacio, un acento o un `&` la rompen. Las bibliotecas lo hacen por ti. En la biblioteca estándar está `urlencode`, y en `requests` está `params`:

~~~
import os
import requests

respuesta = requests.get(
    "https://api.cine.com/v1/peliculas",
    params={"genero": "ciencia ficción", "sala": 3},
    headers={"Authorization": f"Bearer {os.environ['CINE_TOKEN']}"},
    timeout=10,
)
~~~

El **token** es una clave que dice quién eres. Quien lo tenga puede hacerse pasar por ti. Por eso vive en una **variable de entorno**, un valor que se da al programa desde fuera. En tu PC suele estar en un archivo `.env` que Git ignora. En el servidor lo pone la plataforma.

Si un token llega a GitHub, borrar el commit no basta: hay programas que buscan claves todo el día. **Anúlalo y crea otro.**

## El tiempo máximo
`requests` no pone ningún límite de tiempo si tú no lo dices. Una API que no contesta puede dejar tu programa parado para siempre. Con `timeout=10`, si el servidor pasa 10 segundos sin dar señales, salta un error y tú decides qué hacer.

~~~
try:
    respuesta = requests.get(url, timeout=10)
except requests.Timeout:
    print("La API tarda demasiado. Prueba en un rato.")
except requests.ConnectionError:
    print("No hay conexión con la API.")
~~~

En JavaScript, `fetch` recibe una señal: `fetch(url, { signal: AbortSignal.timeout(10000) })`.

## El código de estado decide el camino
Que haya respuesta no significa que haya ido bien. Mira primero el número:

| Estado | Qué significa | Qué haces |
| --- | --- | --- |
| 200, 201 | Bien, o creado | Lee los datos |
| 204 | Bien, sin contenido | No intentes leer JSON: no hay |
| 400, 422 | Tus datos están mal | Corrige la petición |
| 401 | No te has identificado bien | Revisa el token |
| 403 | No tienes permiso | Pide acceso |
| 404 | No existe | Avisa a quien lo pidió |
| 429 | Demasiadas peticiones | Espera y reintenta |
| 500 a 599 | Fallo del servidor | Espera y reintenta |

`requests` no lanza un error con un 404. O miras `respuesta.status_code`, o llamas a `respuesta.raise_for_status()`, que lanza una excepción con los 4xx y los 5xx. Con `fetch` pasa lo mismo: mira `respuesta.ok`.

## Leer la respuesta sin fiarte
El otro equipo puede cambiar algo sin avisarte. Tres costumbres evitan casi todos los sustos:
- Usa `datos.get("clave")` cuando una clave puede faltar. Los corchetes, `datos["clave"]`, se rompen.
- Recuerda que `null` llega como `None`. `get("clave", {})` devuelve `None` si la clave está y vale null. `get("clave") or {}` cubre los dos casos.
- Cuidado con `or` y los números: `0 or 5` da 5. Si el 0 es un dato bueno, no lo uses.

Convierte la respuesta en **tus propios datos** en una sola función, cerca de donde llega. Si la API cambia un nombre, arreglas una función y no veinte archivos.

## Paginación: pedir el resto
Ninguna API seria entrega 10 000 filas de golpe. Las formas más comunes son:

| Forma | Cómo se pide lo siguiente |
| --- | --- |
| Número de página | `?pagina=2` |
| Cursor | `?cursor=eyJpZCI6...`, un código que te da la respuesta anterior |
| Enlace | La respuesta trae la URL completa de la página siguiente |

El molde siempre es el mismo: pide, guarda, mira si hay más y repite. Lee el siguiente paso **de la respuesta**, no lo calcules. Y pon un tope de páginas, por si un error de la API hace que nunca termine.

## Límites de uso y reintentos
Un **límite de uso** (rate limit) dice cuántas peticiones puedes hacer en un tiempo. Si te pasas, recibes un **429**. A veces trae la cabecera `Retry-After`, que dice cuánto esperar. Lo normal es que sean segundos, aunque el estándar también permite una fecha.

Las reglas para reintentar:
- Solo lo **pasajero**: 429, 5xx y cortes de red.
- **Pocas veces**: entre 3 y 5.
- **Esperando más cada vez**: 1, 2, 4, 8 segundos. En sistemas grandes se añade un poco de azar, para que mil programas no vuelvan a la vez.
- Solo operaciones que se pueden **repetir sin daño**. Un GET sí. Un POST que cobra, no, salvo que la API acepte una **clave de idempotencia**: un código único que le permite reconocer que es la misma operación.

Para no llegar al límite, pide solo lo que necesitas y guarda un rato lo que cambia poco. Eso es una **caché**.

## Webhooks: que te avisen
Preguntar cada minuto "¿ya está pagado?" gasta peticiones y llega tarde. Un **webhook** es lo contrario: tú das una URL y la otra parte te manda un POST cuando pasa algo.

~~~
Sin webhook:  tú → ¿pagado? → no … tú → ¿pagado? → no … tú → ¿pagado? → sí
Con webhook:  la pasarela de pago → POST /avisos/pago → tú
~~~

Al recibir uno:
- **Comprueba que es auténtico.** Cualquiera puede llamar a tu URL. Los servicios serios firman el mensaje con un secreto compartido y tú verificas esa firma.
- **Responde rápido** con un 200 y haz el trabajo pesado después. Si tardas, creerán que ha fallado y lo repetirán.
- **Prepárate para repetidos.** El mismo aviso puede llegar dos veces. Guarda su identificador y, si ya lo trataste, no hagas nada.

## Que se pueda probar
Si tu función llama a la red por dentro, para probarla necesitas internet. En cambio, si **recibe** la función que pide los datos, en la prueba le pasas una de mentira:

~~~
def contar_peliculas(pedir):
    return len(pedir("/peliculas")["datos"])

contar_peliculas(lambda ruta: {"datos": ["Up", "Coco"]})   # 2
~~~

Por eso en los retos recibes funciones como parámetro. No es un truco del ejercicio: así se escribe en los proyectos que se prueban bien.

## Lista para tu próxima integración
- El token está fuera del código.
- Toda petición tiene tiempo máximo.
- Se mira el estado antes de leer los datos.
- Se aceptan claves ausentes y valores null.
- Se recorren todas las páginas, con un tope.
- Los reintentos tienen límite y espera.
- Los errores quedan en el registro, sin el token dentro.
