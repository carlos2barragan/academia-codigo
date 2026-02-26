---
id: l-sen-sistemas
grupo: sis
min: 15
titulo: Diseño de sistemas distribuidos y decisiones documentadas
resumen: Hashing consistente, entrega fiable de mensajes, colas e idempotencia, ADRs y migraciones sin parar el servicio.
practica: sys-1, sys-2, sys-3, sys-4, sys-5
clave:
- Hashing consistente reparte claves entre servidores moviendo solo una fracción al añadir o quitar uno.
- Exactly once no existe de verdad: se logra at least once más idempotencia.
- Una cola desacopla productores y consumidores; la dead-letter queue guarda lo que no se pudo procesar.
- Un ADR registra contexto, decisión, alternativas y consecuencias, incluidas las malas.
- Las migraciones grandes siguen expand, migrate, contract, con verificación antes de cortar.
---
Diseñar sistemas es elegir **compromisos**. Esta lección reúne las ideas que más aparecen.

## Particionar datos: hashing consistente
Con muchos datos, los repartes entre servidores (*shards*). La forma ingenua, `servidor = hash(clave) % N`, tiene un fallo grave: al cambiar N (añadir o quitar un servidor), **casi todas las claves cambian de sitio** y la caché se vacía de golpe.

El **hashing consistente** coloca servidores y claves en un **anillo** (el espacio de hashes, circular). Cada clave pertenece al primer servidor que encuentra avanzando en el sentido del reloj. Al añadir un servidor solo se mueve la fracción de claves cercana, aproximadamente `1/N`.

Para repartir bien, cada servidor aparece muchas veces en el anillo (**réplicas virtuales** o *vnodes*). Se guarda una lista ordenada de posiciones y se busca con búsqueda binaria (`bisect`). Atención a: anillo vacío, desbalance si hay pocas réplicas y *hot keys* (una clave muy popular satura su servidor igual).

## Entrega de mensajes: un chat en tiempo real
Preguntas que el diseño debe responder:
- **Conexión persistente**: WebSockets (o SSE / long polling según el caso) entre cliente y un *gateway*. Hay que saber en qué gateway está cada usuario conectado.
- **Usuario desconectado**: el mensaje se guarda y se entrega al volver; se puede notificar por push.
- **Orden**: se garantiza por conversación (un número de secuencia), no globalmente.
- **Grupos**: *fan-out* en lectura (se guarda una vez) frente a fan-out en escritura (se copia a cada miembro). Depende del tamaño del grupo.
- **Semántica de entrega**: *at most once* (puede perderse), *at least once* (puede duplicarse), *exactly once* (en la práctica se logra con *at least once* + **idempotencia**, descartando duplicados por id).

## Colas, idempotencia y fiabilidad
Para un sistema de notificaciones que usan 20 servicios, una **cola** (Kafka, RabbitMQ, SQS) desacopla: el emisor publica el evento y sigue; los consumidores trabajan a su ritmo y absorben picos (*backpressure*).

Ingredientes de un sistema fiable:
| Mecanismo | Para qué |
| --- | --- |
| **Idempotencia** (clave de deduplicación) | No enviar dos veces el mismo aviso aunque el mensaje se repita |
| **Reintentos con backoff** | Superar fallos transitorios del proveedor |
| **Dead-letter queue** | Guardar los mensajes que fallaron N veces para revisarlos sin bloquear al resto |
| **Límites de tasa** | Respetar los límites del proveedor de correo, SMS o push |
| **Prioridades** | Que un código de verificación no espere detrás de 1 millón de newsletters |
| **Outbox** | Guardar el evento en la misma transacción que el dato, para no perderlo ni publicarlo sin haber guardado |

Y **observabilidad**: métricas de cola, latencia y tasa de error para saber cuándo algo va mal.

## Documentar decisiones: el ADR
Un **ADR** (*Architecture Decision Record*) es una página corta que guarda *por qué* decidiste algo. En seis meses nadie recuerda las razones; el ADR sí.

~~~
# ADR-007: Mantener el monolito modular

Estado: aceptado

Contexto: 8 desarrolladores, 40 mil usuarios, el sistema funciona...
Decisión: seguir con un monolito, dividido en módulos con fronteras claras.
Alternativas: microservicios (descartado: coste operativo, no hay necesidad medida);
              ...
Consecuencias:
  + despliegue simple, menos latencia interna
  - un fallo puede afectar a todo; escala todo junto
Cuándo revisarlo: si un módulo necesita escalar de forma independiente.
~~~

Reglas: decide según **datos y necesidades reales**, no por moda; sé honesto con lo negativo; piensa en la **reversibilidad** (las decisiones fáciles de deshacer se toman rápido, las difíciles con cuidado). Los microservicios traen costes ocultos: red, despliegues, datos distribuidos, equipos.

## Migraciones sin parar el servicio
Cambiar una tabla enorme con el sistema vivo: nunca "apagar, migrar, encender". El patrón **expand / contract**:

1. **Expandir**: crea el esquema nuevo junto al viejo (sin romper nada).
2. **Doble escritura** o captura de cambios (CDC): el sistema escribe en ambos, o lee el log de la base para copiar cada cambio.
3. **Backfill**: copia el histórico por lotes pequeños, regulando la carga.
4. **Verificar**: compara viejo y nuevo (conteos, sumas de control, *shadow reads*).
5. **Cambiar lecturas** poco a poco (porcentaje de tráfico), con un interruptor para volver atrás.
6. **Contraer**: cuando todo esté estable, elimina el esquema viejo.

Lo esencial: cada paso es reversible, se mide y tiene criterio claro de "seguimos o volvemos". El riesgo no se elimina, se **trocea**.
