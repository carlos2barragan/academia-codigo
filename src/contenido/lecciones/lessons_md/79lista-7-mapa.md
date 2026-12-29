---
id: l-app-mapa
grupo: lista
min: 45
titulo: Mapa rápido: 14 tecnologías para la entrevista
resumen: Qué es cada una, cuándo usarla y una pregunta típica con su respuesta. Para entenderlas, no para dominarlas ahora.
practica:
objetivos:
- Explicar cada tecnología en una frase.
- Decir cuándo la usarías y cuándo no.
- Responder una pregunta de entrevista sobre cada una.
clave:
- Primero el problema y después la herramienta.
- Una cola reparte tareas y un registro de eventos conserva la historia.
- Decir cuándo no usarías algo demuestra criterio.
---
No necesitas haber usado todo esto. Necesitas saber qué problema resuelve cada cosa y decir con honestidad qué has probado. Tapa la respuesta y contesta en voz alta.

## 1. Mensajes: RabbitMQ y Kafka
~~~text
RabbitMQ   API → [ tarea | tarea ] → un trabajador la hace y desaparece
Kafka      API → 1 · 2 · 3 · 4 →  cada lector sigue por donde iba
~~~

**RabbitMQ**
- **Qué es:** un cartero. Guarda mensajes en colas y los reparte entre trabajadores.
- **Cuándo usarlo:** para tareas que pueden esperar, como enviar el correo de un tiquete.
- **Pregunta:** ¿qué pasa si un trabajador falla a la mitad?
- **Respuesta:** si no confirmó el mensaje, la cola lo vuelve a entregar. Por eso la tarea debe poder repetirse sin duplicar su efecto.

**Kafka**
- **Qué es:** un diario de eventos. Los mensajes se conservan un tiempo y varios sistemas los leen a su ritmo.
- **Cuándo usarlo:** con muchísimos eventos, o cuando varios equipos necesitan la misma historia.
- **Pregunta:** ¿Kafka garantiza el orden?
- **Respuesta:** solo dentro de una partición. Si necesito el orden por viaje, uso el viaje como clave.

Más en [colas y workers](#/leccion/l-ruta-053) y [comunicación por eventos](#/leccion/l-ruta-054).

## 2. Tiempo real: WebSockets y SSE
**WebSockets**
- **Qué es:** una llamada telefónica. La conexión queda abierta y hablan los dos lados.
- **Cuándo usarlo:** en chats, juegos o edición compartida.
- **Pregunta:** ¿qué se complica al tener varios servidores?
- **Respuesta:** cada persona está conectada a uno. Hace falta un canal común, por ejemplo Redis, para que los mensajes lleguen a todos.

**SSE (Server-Sent Events)**
- **Qué es:** una radio. Solo habla el servidor, sobre HTTP normal, y el navegador se reconecta solo.
- **Cuándo usarlo:** para notificaciones, progreso o el texto de una IA.
- **Pregunta:** ¿por qué SSE y no WebSockets para un asistente?
- **Respuesta:** porque el texto va en una sola dirección. SSE es más sencillo y funciona con la infraestructura HTTP habitual.

Más en [estilos de API](#/leccion/l-arq-apis).

## 3. Otras formas de API: gRPC y GraphQL
**gRPC**
- **Qué es:** llamadas entre servicios con un contrato estricto y mensajes binarios compactos.
- **Cuándo usarlo:** entre tus propios servicios, si importan la velocidad y el contrato.
- **Pregunta:** ¿lo usarías para una web pública?
- **Respuesta:** normalmente no. El navegador necesita un intermediario y REST es más fácil de consumir.

**GraphQL**
- **Qué es:** una carta en la que el cliente elige exactamente qué campos quiere.
- **Cuándo usarlo:** con pantallas muy distintas que piden datos distintos.
- **Pregunta:** ¿qué riesgo de rendimiento tiene?
- **Respuesta:** el N+1, porque cada campo puede lanzar su consulta. Se agrupan las lecturas y se limita la profundidad.

Más en [GraphQL y gRPC](#/leccion/l-ruta-048).

## 4. Delante y al lado: Nginx y Elasticsearch
**Nginx**
- **Qué es:** el recepcionista. Recibe las peticiones, gestiona HTTPS y las reparte entre tus servidores.
- **Cuándo usarlo:** delante de una o varias copias de tu API.
- **Pregunta:** ¿qué es un proxy inverso?
- **Respuesta:** un servidor que atiende al cliente en nombre de los de dentro. El cliente no sabe cuál le respondió.

**Elasticsearch**
- **Qué es:** un buscador de texto. Encuentra parecidos, tolera erratas y ordena por relevancia.
- **Cuándo usarlo:** con búsquedas de texto grandes y complejas. Para algo sencillo, prueba antes la búsqueda de PostgreSQL.
- **Pregunta:** ¿lo usarías como base de datos principal?
- **Respuesta:** no. La verdad está en PostgreSQL y Elasticsearch es una copia para buscar, que puede ir un poco retrasada.

Más en [redes y proxies](#/leccion/l-ruta-083).

## 5. Aguantar: observabilidad, throttling y circuit breaker
**Observabilidad**
- **Qué es:** poder saber qué le pasa al sistema desde fuera, con logs, métricas y trazas.
- **Cuándo usarla:** desde el primer despliegue.
- **Pregunta:** ¿qué aporta una traza que no aporta un log?
- **Respuesta:** el recorrido completo de una petición entre servicios y cuánto tardó cada paso.

**Throttling**
- **Qué es:** frenar el ritmo de peticiones para no saturar un sistema.
- **Cuándo usarlo:** en la entrada, en el login y al llamar a servicios con cuota.
- **Pregunta:** ¿qué responde tu API al superar el límite?
- **Respuesta:** 429 y, si puedo, `Retry-After` para decir cuándo volver.

**Circuit breaker**
- **Qué es:** el interruptor de casa. Si un servicio falla mucho, deja de llamarlo durante un rato.
- **Cuándo usarlo:** con dependencias externas, como una pasarela de pago.
- **Pregunta:** ¿cuáles son sus estados?
- **Respuesta:** cerrado, pasan las llamadas; abierto, falla enseguida; semiabierto, deja pasar unas pocas para probar.

Más en [observabilidad](#/leccion/l-ruta-074), [rate limiting](#/leccion/l-ruta-052) y [código que sobrevive](#/leccion/l-sen-produccion).

## 6. Muchos datos: replicación, sharding y CAP
~~~text
Replicación   [ todo ] → [ copia ] → [ copia ]
Sharding      [ A–H ]    [ I–P ]    [ Q–Z ]
~~~

**Replicación**
- **Qué es:** tener copias de la misma base en varios servidores.
- **Cuándo usarla:** para repartir lecturas y seguir funcionando si uno cae.
- **Pregunta:** guardas un dato, lo lees y no aparece. ¿Por qué?
- **Respuesta:** leí de una copia que aún no lo tenía. Para esa lectura uso el servidor principal.

**Sharding**
- **Qué es:** partir los datos entre servidores. Cada uno tiene un trozo.
- **Cuándo usarlo:** cuando un solo servidor no puede con las escrituras o el tamaño, después de probar índices, caché y réplicas.
- **Pregunta:** ¿cómo eliges la clave de reparto?
- **Respuesta:** busco que reparta de forma pareja y que las consultas habituales toquen un solo trozo.

**CAP**
- **Qué es:** si se corta la red entre servidores, hay que elegir entre responder siempre o responder solo con datos al día.
- **Cuándo usarlo:** para razonar qué debe pasar durante un corte de red.
- **Pregunta:** ¿qué eliges para vender puestos?
- **Respuesta:** consistencia. Prefiero rechazar una compra a vender dos veces el mismo puesto. Para un contador de visitas elegiría disponibilidad.

Más en [replicación y sharding](#/leccion/l-ruta-065) y [diseño a escala](#/leccion/l-ruta-073).

## Aplícalo en BusTicket
Crea `docs/decisiones.md` en tu repositorio. Elige tres tecnologías del mapa y escribe, para cada una, si la usarías en BusTicket hoy. No tienes que instalarlas.

~~~markdown
## RabbitMQ para enviar los tiquetes por correo
- Problema: enviar el correo retrasa la respuesta de la compra.
- Decisión: todavía no. Basta con una tarea en segundo plano.
- Lo cambiaría si: perdemos correos al reiniciar o hay varios servidores.
~~~

Decir "todavía no, y esto me haría cambiar" es una respuesta excelente de entrevista. Aprende a escribirlas en [cómo elegir](#/leccion/l-arq-elegir).
