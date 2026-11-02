---
id: l-arq-elegir
grupo: arqapi
min: 18
titulo: Cómo elegir: guía de decisión y ADR
resumen: Las preguntas que se hacen antes de escoger arquitectura y API, recetas para los casos típicos y cómo dejar la decisión escrita como se hace en el trabajo.
practica: arq-11, arq-12
objetivos:
- Convertir requisitos en una elección de arquitectura y de estilo de API.
- Reconocer cuándo una decisión viene de la moda y no de una necesidad.
- Escribir un ADR con contexto, decisión, alternativas y consecuencias.
clave:
- Primero las necesidades, después la tecnología.
- Ante la duda, la opción más simple que cumpla y que se pueda cambiar luego.
- Una decisión sin alternativas ni consecuencias es solo una opinión.
- Un ADR es corto, vive en el repositorio y no se borra: se sustituye por otro.
---
## Preguntas antes de elegir
- **¿Cuántas personas y equipos** van a trabajar en esto?
- **¿Cuánto tráfico** hay de verdad, hoy y dentro de un año?
- **¿Quién llama a la API?** Tu web, apps móviles, otras empresas, otros servicios tuyos.
- **¿Hace falta respuesta al momento?** ¿Y que el servidor avise por su cuenta?
- **¿Qué pasa si falla?** ¿Hay dinero o datos delicados?
- **¿Qué sabe hacer el equipo** y quién va a atender una caída a las tres de la mañana?

## Guía para la arquitectura
~~~
¿4 o más equipos que necesitan desplegar por separado?
   sí → microservicios (con gateway, colas y observabilidad)
   no → ¿2 o más equipos, o un dominio con varias partes claras?
          sí → monolito modular
          no → ¿trabajo corto que llega solo a ratos?
                 sí → serverless
                 no → monolito por capas
~~~

Son orientaciones, no leyes: los números dependen de cada empresa.

## Guía para la comunicación
~~~
¿Se hablan en tiempo real en los dos sentidos?      → WebSocket
¿Solo el servidor avisa al navegador?               → SSE
¿Hay que avisar al sistema de otra empresa?         → webhook
¿Es lento y no hace falta la respuesta ya?          → cola
¿Servicio con servicio, mucho tráfico?              → gRPC
¿Cada cliente necesita datos distintos y anidados?  → GraphQL
En cualquier otro caso                              → REST
~~~

En código, una lista de reglas **en orden de prioridad** es más clara que una montaña de if:

~~~
reglas = [("llueve", "autobús"), ("lejos", "tren")]
for condicion, medio in reglas:
    if condicion in situacion:
        return medio
return "a pie"
~~~

## Recetas que verás en el trabajo
| Caso | Punto de partida razonable |
| --- | --- |
| Primer producto de una empresa pequeña | Monolito modular, REST, PostgreSQL |
| Tienda con pagos y correos | Lo anterior, más cola, webhooks de la pasarela e idempotencia |
| App móvil y web con pantallas muy distintas | REST o GraphQL con un esquema compartido |
| Chat o pizarra compartida | WebSocket, y Redis para repartir entre servidores |
| Procesar archivos de vez en cuando | Serverless disparado por la subida |
| Plataforma grande con muchos equipos | Microservicios, gateway, eventos, gRPC por dentro |

## Señales de decisión por moda
- "Netflix lo usa". Tú no tienes su tamaño ni sus equipos.
- "Por si algún día somos millones". Diseña para cambiar, no para adivinar.
- "Quiero aprenderlo". Muy bien, en un proyecto tuyo.
