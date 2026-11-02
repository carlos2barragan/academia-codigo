---
id: l-arq-solida
grupo: arqapi
min: 22
titulo: Una API de trabajo: seguridad, versiones, errores, idempotencia y paginación
resumen: Lo que separa una API de juguete de una que aguanta producción, y que te van a preguntar en una entrevista.
practica: arq-6
objetivos:
- Distinguir autenticación de autorización y evitar el fallo de permisos más común.
- Cambiar una API sin romper a quien ya la usa.
- Devolver errores uniformes y útiles.
- Hacer que reintentar una petición no repita su efecto.
- Paginar listas grandes.
clave:
- Autenticar es saber quién eres; autorizar es saber si puedes tocar ESE dato.
- Todo lo que llega de fuera se valida en el servidor.
- Añadir campos no rompe; quitar o renombrar sí, y eso pide una versión nueva.
- La clave de idempotencia permite reintentar un POST sin cobrar dos veces.
- Toda lista que puede crecer se pagina, con un límite máximo.
---
## Seguridad
- **HTTPS siempre.** Sin él, cualquiera en la misma red lee los tokens.
- **Autenticación** (quién eres): sesión con cookie en una web propia; **API key** para programas de terceros; **OAuth 2.0 / OpenID Connect** para "entrar con Google" o dar permisos a otra app. Un **JWT** es un token firmado: se puede leer, así que no metas secretos dentro, y debe caducar.
- **Autorización** (qué puedes hacer): se comprueba en cada petición y **sobre el objeto concreto**.

~~~
GET /facturas/1042     con un token válido de Ana

  ¿Hay token válido?            sí → no es 401
  ¿La factura 1042 es de Ana?   NO → 403 (o 404, para no revelar que existe)
~~~

Olvidar la segunda pregunta es el fallo número uno de las APIs según OWASP (*Broken Object Level Authorization*): basta cambiar el número de la dirección para ver datos ajenos.

- **Valida la entrada**: tipos, tamaños y valores permitidos. Nunca montes SQL pegando texto.
- **Limita las peticiones** por usuario o IP y responde `429`.
- **No filtres detalles** en los errores: ni trazas, ni consultas SQL, ni rutas del disco.
- **Secretos** en variables de entorno o en un gestor de secretos, nunca en el código.

## Versionado
Hay clientes que no puedes actualizar (una app en el móvil de alguien).

| Cambio | ¿Rompe? |
| --- | --- |
| Añadir un campo a la respuesta | No (si los clientes ignoran lo que no conocen) |
| Añadir un parámetro opcional | No |
| Quitar o renombrar un campo | Sí |
| Cambiar el tipo (`"precio": "10"` por `10`) | Sí |
| Hacer obligatorio lo que era opcional | Sí |

Cuando hay que romper: versión nueva (`/v2/pedidos`, la forma más común, o una cabecera), las dos conviven un tiempo, avisas con fecha y miras cuánta gente sigue en la vieja antes de apagarla.

## Errores uniformes
Todos los errores con la misma forma. Hay un estándar, **Problem Details** (RFC 9457), con `Content-Type: application/problem+json`:

~~~
HTTP/1.1 422 Unprocessable Content
{
  "type": "https://api.tienda.com/errores/sin-stock",
  "title": "No hay stock suficiente",
  "status": 422,
  "detail": "Pediste 5 unidades y quedan 2.",
  "instance": "/pedidos/88"
}
~~~

Uses ese formato u otro más corto, lo importante es que haya **un código de estado correcto**, un identificador estable para el programa y un mensaje para la persona.

## Idempotencia
Una operación es **idempotente** si hacerla dos veces deja lo mismo que hacerla una. `GET`, `PUT` y `DELETE` deberían serlo. `POST` no lo es: dos veces, dos pedidos.

El problema real:

~~~
cliente ──POST /pagos──▶ servidor   cobra ✔
cliente ◀──── ✖ se corta la red
cliente: "¿se cobró?"  → reintenta → ¡segundo cobro!
~~~

La solución: el cliente inventa una **clave** única por cada intención de pago y la repite al reintentar (cabecera `Idempotency-Key`). El servidor recuerda qué respondió para cada clave.

~~~
¿Conozco la clave?
  no  → hago la operación y guardo (clave → datos y respuesta)
  sí, mismos datos     → devuelvo la respuesta guardada, sin repetir nada
  sí, datos distintos  → error: esa clave era de otra cosa
~~~

El borrador del estándar de esa cabecera propone `400` si falta la clave obligatoria, `422` si se reutiliza con otros datos y `409` si la primera petición aún se está procesando. En producción la clave se guarda en la base de datos, con una restricción de unicidad para que dos peticiones simultáneas no pasen las dos.

## Paginación
Nunca devuelvas 200 000 filas de golpe.

| Forma | Ejemplo | A favor | En contra |
| --- | --- | --- | --- |
| Por número (offset) | `?pagina=3&limite=20` | Fácil, puedes saltar a una página | Lenta al fondo; si entran datos nuevos, se repiten o se saltan filas |
| Por cursor | `?despues=1042&limite=20` | Rápida y estable | Solo siguiente y anterior |

~~~
items = [i for i in todos if i["id"] > despues][:limite]
respuesta = {"datos": items, "siguiente": items[-1]["id"] if items else None}
~~~

Pon siempre un **límite máximo** en el servidor: si alguien pide `limite=1000000`, le das 100.

## Así sí y así no
- **Sí** comprueba el permiso sobre el objeto, no solo el login.
- **Sí** documenta los errores igual que los aciertos.
- **Sí** exige clave de idempotencia en pagos y pedidos.
- **No** rompas un campo "porque nadie lo usa" sin mirarlo en los registros.
