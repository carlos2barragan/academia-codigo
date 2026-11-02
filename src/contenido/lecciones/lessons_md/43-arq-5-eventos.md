---
id: l-arq-eventos
grupo: arqapi
min: 18
titulo: Eventos, colas y serverless
resumen: Cómo hacer el trabajo lento después, qué diferencia hay entre una cola y publicar eventos, qué pasa cuando algo falla o llega repetido y cuándo conviene serverless.
practica: arq-8
objetivos:
- Decidir qué se hace en la petición y qué se deja para después.
- Distinguir cola de trabajo, publicación/suscripción y registro de eventos.
- Manejar reintentos, mensajes repetidos y mensajes que siempre fallan.
- Saber qué encaja en serverless y qué no.
clave:
- Publicar un evento es anotarlo y seguir; quien reacciona lo hace después.
- Un comando pide que se haga algo; un evento cuenta algo que ya pasó.
- Cuenta con que un mensaje puede llegar más de una vez: el consumidor debe ser idempotente.
- Lo que falla tras varios intentos va a la cola de mensajes muertos, no se pierde ni bloquea.
---
## El problema de hacerlo todo en la petición
~~~
POST /pedidos
  guardar pedido           20 ms
  enviar correo         1 500 ms
  generar factura PDF   2 000 ms     el usuario espera casi 4 segundos
  avisar al almacén       500 ms     y si el correo falla, ¿falla el pedido?
~~~

Con una cola:

~~~
POST /pedidos ─▶ guardar ─▶ publicar "pedido_creado" ─▶ responder (rápido)
                                      │
                                    COLA
                      ┌───────────────┼───────────────┐
                      ▼               ▼               ▼
                   correo          factura         almacén
~~~

## Comandos y eventos
- **Comando**: "envía este correo". Va dirigido a alguien.
- **Evento**: "se creó el pedido 88". Es un hecho en pasado; a quien lo publica no le importa quién escucha.

## Tres modelos
| Modelo | Quién recibe cada mensaje | Ejemplos |
| --- | --- | --- |
| Cola de trabajo | Uno solo de los trabajadores | SQS, RabbitMQ |
| Publicar y suscribir | Todos los suscriptores | SNS, RabbitMQ con exchange |
| Registro de eventos | Cada grupo lee a su ritmo y puede releer | Kafka |

## Cuando algo falla
~~~
intento 1 ✖  ─ espera 1 s
intento 2 ✖  ─ espera 2 s
intento 3 ✖  ─▶ COLA DE MENSAJES MUERTOS (alguien la revisa)
~~~

- **Reintentos con espera creciente** (*backoff*), con un poco de azar para que no vuelvan todos a la vez.
- **Cola de mensajes muertos** (*dead letter queue*): lo que no hay forma de procesar se aparta con su error. Así no atasca a los demás y no se pierde.

En Python, "intentar hasta N veces" se escribe así:

~~~
for intento in range(3):
    try:
        regar(planta)
        break                       # salió bien: no sigas intentando
    except Exception as error:
        if intento == 2:            # era el último
            averias.append(str(error))
~~~

Y para atender en orden de llegada, una `deque`:

~~~
from collections import deque
pendientes = deque()
pendientes.append("a")
pendientes.append("b")
while pendientes:                   # también recoge lo que se añada mientras tanto
    siguiente = pendientes.popleft()
~~~

## Mensajes repetidos
La garantía habitual es **"al menos una vez"**: si el consumidor hace el trabajo pero se cae antes de confirmarlo, el mensaje vuelve. Por eso cada evento lleva un **id**, y se apunta cuáles ya se vieron. Algunas colas deduplican por ese id durante un tiempo, pero el consumidor debe protegerse igual.

## Guardar y publicar a la vez: outbox
¿Y si guardas el pedido y el programa se cae antes de publicar? El patrón **outbox**: guardas el evento en una tabla **en la misma transacción** que el pedido, y un proceso aparte lo publica.

~~~
┌── una transacción ───────────┐
│ INSERT pedido                │        proceso publicador
│ INSERT en tabla "salida"     │ ─────▶ lee "salida" ─▶ cola
└──────────────────────────────┘
~~~

## El precio de lo asíncrono
- El resultado no está listo al responder (**consistencia eventual**): el usuario puede ver "procesando".
- Seguir un fallo cuesta más: pon un id de correlación en cada mensaje.
- El orden no siempre está garantizado.

Si necesitas la respuesta **ahora** (¿este usuario existe?), no uses una cola.

## Serverless
Subes una función y la nube la ejecuta cuando llega algo: una petición, un mensaje, un archivo, una hora.

~~~
foto subida ──▶ [función: crear miniatura] ──▶ guardar
cada noche  ──▶ [función: enviar resumen]
~~~

| Encaja | No encaja |
| --- | --- |
| Tráfico a ratos, con picos | Tráfico alto y constante (puede salir más caro) |
| Tareas cortas e independientes | Procesos largos (AWS Lambda corta a los 15 minutos) |
| Equipo pequeño sin ganas de administrar servidores | Conexiones abiertas y estado en memoria |
| Pegamento entre servicios de la nube | Cuando el primer arranque no puede tardar (**arranque en frío**) |

Reglas del oficio: la función **no guarda nada en memoria** entre llamadas (va a base de datos o caché), es **idempotente** porque puede reintentarse, y se vigila el número de conexiones a la base de datos, porque cien funciones a la vez abren cien.

## Así sí y así no
- **Sí** manda a la cola lo lento y lo que puede reintentarse.
- **Sí** vigila el tamaño de la cola y la de muertos: son tus alarmas.
- **No** montes Kafka para enviar cinco correos al día.
- **No** confíes en que cada mensaje llega exactamente una vez.
