---
id: l-antojo-plataforma
grupo: antojo
min: 30
titulo: La plataforma: colas, caché, fallos, servicios y todo junto
resumen: Antojo crece. Dejar trabajo para después, no repetir esfuerzo, aguantar un proveedor caído, separar en servicios y unirlo todo en un recorrido completo.
practica: antojo-11, antojo-12, antojo-13, antojo-14, antojo-15
objetivos:
- Publicar eventos y atenderlos desde una cola con reintentos.
- Usar caché con caducidad y límite de peticiones.
- Reintentar con espera creciente y cortar con un circuit breaker.
- Decidir entre monolito y servicios, y poner un gateway delante.
- Orquestar un caso de uso entero y explicarlo en una entrevista.
clave:
- Lo que puede esperar va a una cola; lo que el cliente necesita ya, no.
- Un manejador de eventos debe poder ejecutarse dos veces sin hacer daño.
- Una caché es una copia que puede estar vieja: ponle caducidad.
- Reintenta solo los fallos temporales, y cada vez esperando más.
- Separa en servicios cuando haya un motivo concreto, no por moda.
- Cada pieza de la arquitectura llega cuando aparece su problema.
---
## La historia
Antojo es un éxito, y el éxito rompe cosas: WhatsApp se cae y arrastra a los pedidos, 500 vecinos piden el menú a la vez, el banco no contesta un viernes por la noche y ya hay dos equipos pisándose. Los ejemplos de esta lección son de **un estudio de fotografía**.

## Colas y eventos
Si al subir una foto el programa genera la miniatura, manda un correo y avisa al fotógrafo **antes de responder**, el cliente espera, y si el correo falla, falla todo.

Mejor: publicar un **evento** ("foto subida") y responder ya. Quien esté **suscrito** lo atiende después.

~~~
 subir foto ──▶ publicar("foto_subida") ──▶ responde al instante
                          │
                          ▼
                    ┌──────────┐ ──▶ miniatura
                    │   COLA   │ ──▶ correo      (si falla: otra vuelta)
                    └────┬─────┘
                         ▼
                      muertos: lo que falló todas las veces
~~~

Una cola se hace con **deque**: se mete por la derecha y se saca por la izquierda, en orden de llegada.

~~~
from collections import deque

turnos = deque()
turnos.append(("Ana", 0))             # nombre e intentos
nombre, intentos = turnos.popleft()   # sale el más antiguo
while turnos:                          # mientras quede algo
    ...
~~~

Si un trabajo falla, se vuelve a meter al final con un intento más. Con un **máximo**: un trabajo que falla siempre no puede dar vueltas para siempre, así que se aparta a una lista de **muertos** para que alguien lo mire. `str(error)` da el texto del fallo.

En un trabajo la cola es RabbitMQ, SQS o Redis. Un mensaje puede llegar dos veces: los manejadores deben ser **idempotentes**.

## Caché y límite de peticiones
Una **caché** guarda una respuesta para no calcularla otra vez. Con **TTL** (tiempo de vida) caduca sola.

~~~
guardado["precios"] = (valor, reloj() + ttl)     # el valor y su hora de caducidad
valor, caduca = guardado["precios"]
sirve = reloj() < caduca
guardado.pop("precios", None)                    # olvidar, exista o no
~~~

El **límite de peticiones** frena a quien abusa y responde `429`. La forma "ventana deslizante" apunta la hora de cada petición y olvida las que ya salieron de la ventana:

~~~
while horas and ahora - horas[0] >= 10:
    horas.popleft()
quedan = 3 - len(horas)
~~~

Para probar el tiempo sin esperar, el **reloj se pasa desde fuera**: en las pruebas es uno que mueves a mano. Las funciones se pasan **sin paréntesis** y se llaman cuando toca.

## Cuando el otro falla
**Reintentar** ayuda con fallos **temporales** (no contestó). No ayuda con un "no" definitivo. Entre intentos se espera cada vez más (**backoff exponencial**): 1, 2, 4, 8 segundos. `2 ** n` es 1, 2, 4... con `n` = 0, 1, 2.

~~~
for n in range(3):          # n vale 0, 1, 2
    try:
        return imprimir()
    except SinRespuesta:
        ...                 # esperar, o rendirse si era el último
~~~

Si el proveedor está caído de verdad, insistir solo empeora todo. El **circuit breaker** (cortacircuitos) deja de llamarlo un rato:

~~~
              varios fallos seguidos
   CERRADO ─────────────────────────▶ ABIERTO: falla al instante, sin llamar
      ▲                                    │ pasa la pausa
      │ la prueba va bien                  ▼
      └──────────────────────────── UNA PRUEBA ── falla ──▶ ABIERTO otra vez
~~~

Se apunta cuántos fallos seguidos van y **desde cuándo** está abierto (o `None` si está cerrado).

## De un programa a varios servicios
Un **monolito modular** (un solo programa, partes bien separadas) es casi siempre la mejor opción. Se separa en **servicios** cuando hay un motivo concreto: equipos que se pisan, o una parte que necesita mucha más capacidad.

Delante se pone un **API Gateway**, la única puerta:

~~~
 cliente ──▶ GATEWAY: ¿quién eres? 401 · ¿te pasaste? 429 · ¿a quién va? 404
                 ├──▶ /fotos     servicio de galería
                 └──▶ /facturas  servicio de cobros      (si revienta: 503)
~~~

- La puerta elige servicio por el **primer trozo** de la ruta.
- A los servicios les manda **cabeceras creadas por ella**. Si copiara las del cliente, cualquiera diría ser otro.
- Un `try` alrededor del reenvío evita que un servicio roto tumbe a los demás.

## Unirlo todo: orquestar
Un **caso de uso** es una historia completa: "el cliente reserva una sesión". La función que la dirige no tiene reglas propias: decide **el orden** y **qué pasa cuando algo falla**.

~~~
 ¿quién es? ─▶ ¿abusa? ─▶ ¿clave repetida? ─▶ validar y calcular ─▶ guardar "pendiente"
     401          429       409 o respuesta          400                  │
                                                                          ▼
                           avisar (evento) ◀─ guardar el resultado ◀─ cobrar (503 si no se pudo)
~~~

- Las comprobaciones **baratas** van primero.
- Se guarda como `pendiente` **antes** de cobrar: si algo se corta, queda rastro.
- Si el banco no contesta, **no** se inventa un resultado: se responde 503 y la misma clave permite terminar después, sin crear otro pedido.
- `lambda: algo()` crea una función sin nombre y sin argumentos: así se le entrega a `reintentar` la acción sin ejecutarla todavía. Se puede meter una dentro de otra.

## Lo que rodea al código
En un trabajo, el proyecto no acaba al escribirlo:
- **Pruebas** automáticas de cada regla y de cada fallo (con una pasarela falsa y un reloj falso).
- **Registros y métricas**: cuántos 503 hubo, cuánto tarda cobrar, cuántos mensajes hay en muertos.
- **Despliegue** automático, con una forma de volver atrás.
- **ADR**: una nota corta con la decisión, las alternativas y lo que cuesta.

## En una entrevista
Te preguntarán "¿cómo lo diseñarías?". Cuenta Antojo así: el problema, la pieza más simple que lo resuelve, lo que cuesta y **cuándo no** la usarías. Eso vale más que recitar nombres de patrones.
