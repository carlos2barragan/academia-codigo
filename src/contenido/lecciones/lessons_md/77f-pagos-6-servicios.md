---
id: l-pg-servicios
grupo: pagos
min: 17
titulo: Llevar pagos y usuarios a microservicios
resumen: Qué separar primero, cómo se hablan los servicios, cómo no perder avisos y cómo deshacer una compra que falla a mitad.
practica: pg-10, pg-11, pg-12
objetivos:
- Decidir si te conviene separar y por dónde empezar.
- Guardar y publicar un cambio sin que se pierda el aviso.
- Deshacer una operación repartida entre varios servicios.
- Levantar todos los servicios en tu equipo.
clave:
- Empieza con un monolito modular. Separa cuando haya un motivo concreto.
- Cada servicio es dueño de sus datos y nadie más toca su base.
- El aviso se guarda en la misma transacción que el cambio (outbox).
- Entre servicios no hay ROLLBACK, hay acciones contrarias (saga).
- Solo el gateway está abierto hacia fuera.
---
## Primero, ¿te hacen falta?
Un **microservicio** es un programa pequeño, con su base de datos, que se despliega solo. Da independencia a los equipos y la quita a la sencillez: más despliegues, más red y más cosas que pueden fallar.

Separa **pagos** si se cumple algo de esto:
- Otro equipo lo lleva y se estorban al desplegar.
- Necesita más seguridad que el resto.
- Lo usan varias aplicaciones.

Si trabajas en solitario o en un equipo pequeño, un **monolito modular** con una carpeta `pagos/` bien separada es mejor idea. Repasa [Monolito y microservicios](#/leccion/l-arq-monolito).

## La tienda separada
~~~
                    ┌───────────┐
 navegador ───────▶ │  GATEWAY  │  comprueba la sesión y reparte
 pasarela ─avisos─▶ │           │  los avisos, sin sesión pero firmados
                    └─┬───────┬─┘
            ┌─────────┘       └─────────┐
            ▼                           ▼
      ┌───────────┐               ┌───────────┐
      │ USUARIOS  │               │   PAGOS   │
      │ Google,   │               │ cobros,   │
      │ sesiones  │               │ reembolsos│
      └─────┬─────┘               └─────┬─────┘
            ▼                           ▼
       base usuarios               base pagos ──▶ cola ──▶ ENVÍOS
~~~

Los avisos de la pasarela entran por el gateway, que los pasa **sin tocar el cuerpo**: si cambia un byte, la firma falla.

## Cómo se hablan
| | Petición directa (HTTP, gRPC) | Mensaje por una cola |
| --- | --- | --- |
| Cuándo | Necesitas la respuesta ahora | Basta con que se entere |
| Ejemplo | "¿Este usuario existe?" | "El pedido A7 está pagado" |
| Si el otro está caído | Tu petición falla | El mensaje espera |

Toda petición entre servicios lleva **tiempo máximo** y, si puede repetirse sin daño, pocos reintentos. Para que un servicio caído no arrastre a los demás está el **disyuntor**: lo practicas en [El servicio de mapas se cae](#/reto/arq-10).

## ¿Quién llama?
Que una petición venga de dentro no la hace buena. El gateway comprueba la sesión y pasa la identidad en un **token firmado de vida corta**, que cada servicio verifica. No basta con una cabecera `X-Usuario: 7`: cualquiera que llegue a la red interna podría escribirla.

## Que no se pierda el aviso: outbox
Pagos guarda "pagado" en su base y avisa a envíos. Son dos sistemas. Si se cae en medio, el pedido queda pagado y nadie lo envía.

~~~
UNA transacción:  pedido A7 → pagado
                  bandeja   → "pedido.pagado A7", sin enviar

Otro proceso:     lee la bandeja → publica en la cola → marca como enviado
~~~

Puede publicar el mismo aviso dos veces, pero nunca perderlo. Por eso quien lo recibe guarda los ids que ya trató. Es la misma idea que con los avisos de la pasarela.

## Deshacer entre servicios: saga
| Paso | Acción | Contraria |
| --- | --- | --- |
| 1 | Reservar en almacén | Soltar la reserva |
| 2 | Cobrar | Devolver el dinero |
| 3 | Pedir el envío | Cancelar el envío |

Si falla el 3, se hace la contraria del 2 y luego la del 1.

- **Que no conteste no es que haya fallado.** Si el cobro agota el tiempo máximo, no sabes si se hizo. Pregunta a la pasarela, o repite con la misma clave de idempotencia, antes de deshacer nada.
- Pon al final lo más difícil de deshacer.
- Las acciones contrarias también se pueden repetir: tienen que aguantarlo.
- Guarda en qué paso vas. Si el programa se reinicia, tiene que poder seguir.

Hay dos estilos. Con **orquestación**, un servicio dirige los pasos. Con **coreografía**, cada uno reacciona a los avisos de los demás. Para empezar, la orquestación se entiende mejor: todo el orden está en un sitio.

## Encontrar un fallo
Una compra pasa por cuatro programas. Sin ayuda, buscar un error es mirar cuatro registros a la vez. El gateway crea un **id de petición**, todos lo pasan en una cabecera y lo escriben en sus registros. Con él encuentras el camino completo.

## Levantarlo en tu equipo
**Docker Compose** arranca todos los servicios y sus bases con una orden. Tres reglas:
- Cada servicio tiene **su** base y su volumen.
- Solo el gateway publica un puerto.
- Se llaman por el nombre del servicio, no por `localhost`.

~~~
docker compose up --build        # levanta todo
docker compose logs -f pagos     # mira un solo servicio
docker compose stop pagos        # apágalo y comprueba qué hace el resto
~~~

La última es la prueba más útil: con pagos apagado, ¿se puede seguir entrando y mirando productos?

## El orden que te recomiendo
1. Haz la tienda en un solo programa, con pagos y usuarios en módulos separados.
2. Añade la bandeja de salida dentro del monolito.
3. Saca **pagos** a su propio servicio, con su base.
4. Pon el gateway delante.
5. Saca otro solo si aparece un motivo.
