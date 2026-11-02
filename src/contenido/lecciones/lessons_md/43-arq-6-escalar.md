---
id: l-arq-escalar
grupo: arqapi
min: 22
titulo: Aguantar más y no caerse: caché, escalado, bases de datos y fallos
resumen: Qué hacer cuando va lento, cómo funciona una caché, qué base de datos elegir y cómo evitar que un servicio caído arrastre al resto.
practica: arq-9, arq-10
objetivos:
- Seguir un orden sensato antes de escalar.
- Aplicar el patrón cache-aside con caducidad e invalidación.
- Elegir entre base de datos relacional y los tipos NoSQL.
- Protegerte de un servicio externo con timeouts, reintentos y circuit breaker.
clave:
- Primero mide; después arregla la consulta; después cachea; después añade máquinas.
- Para escalar en horizontal, el servidor no guarda estado propio.
- Toda caché necesita una respuesta a "¿cuándo deja de valer este dato?".
- Sin timeout, un servicio lento te vuelve lento a ti.
- El circuit breaker deja de llamar a lo que está roto y prueba de nuevo pasado un rato.
---
## El orden
~~~
1. MEDIR        ¿qué es lento de verdad? (registros, métricas, trazas)
2. CONSULTAS    índices, quitar N+1, no traer lo que no se usa
3. CACHÉ        no calcular dos veces lo mismo
4. VERTICAL     una máquina más grande
5. HORIZONTAL   más máquinas
6. REPARTIR     réplicas, particiones, servicios
~~~

Muchas veces el paso 2 basta.

## Escalado vertical y horizontal
~~~
VERTICAL: máquina más grande       HORIZONTAL: más máquinas iguales

      ┌──────┐                                  ┌──▶ app 1 ──┐
      │ APP  │  ▲ más CPU y RAM      balanceador ──▶ app 2 ──┼──▶ base de datos
      └──────┘                                  └──▶ app 3 ──┘    y caché
~~~

Vertical es sencillo pero tiene techo. Horizontal exige que la app no tenga **estado**: si la sesión vive en la memoria de la app 1, la app 2 no la conoce. El estado va a la base de datos, a una caché compartida (Redis) o a un token.

## Caché
Guardar a mano un resultado caro. Hay caché en el navegador, en la CDN (cerca del usuario, para archivos), en la aplicación y en la base de datos.

El patrón más usado es **cache-aside**:

~~~
leer(clave):
  ¿está en la caché y no ha caducado?  sí → devolver          (acierto)
                                       no → ir a la base      (fallo)
                                            guardar en caché
                                            devolver

al CAMBIAR el dato: guardar en la base y BORRAR esa clave de la caché
~~~

- **TTL** (*time to live*): segundos que vale un dato.
- **Invalidación**: borrar la clave cuando el original cambia. Sin ella, la gente ve datos viejos hasta que caduque.
- **Estampida**: si caduca una clave muy pedida, mil peticiones van a la vez a la base. Se evita dejando que solo una recargue.
- No cachees datos de un usuario con una clave que compartan otros.

Para poder probar la caducidad sin esperar, el reloj se **recibe como función**:

~~~
reloj = time.monotonic          # en producción
ahora = [0]
reloj = lambda: ahora[0]        # en las pruebas: avanzas el tiempo a mano
~~~

## Bases de datos
Por defecto, una **relacional** (PostgreSQL, MySQL): transacciones, relaciones, consultas flexibles. Lo demás, para necesidades concretas:

| Tipo | Ejemplos | Para qué |
| --- | --- | --- |
| Clave-valor | Redis, DynamoDB | Caché, sesiones, contadores; se busca por clave |
| Documentos | MongoDB | Documentos con forma variable que se leen enteros |
| Columnas anchas | Cassandra | Escrituras masivas repartidas |
| Búsqueda | Elasticsearch, OpenSearch | Buscar texto con relevancia |
| Grafos | Neo4j | Relaciones de muchos saltos (recomendaciones, fraude) |

Para crecer en la base de datos:

- **Índices**: encuentran filas sin recorrer toda la tabla; cada uno hace algo más lentas las escrituras.
- **Réplicas de lectura**: las escrituras van a la principal y las lecturas a copias. Las copias van con un pequeño retraso.
- **Particiones y sharding**: repartir los datos (por cliente, por fecha). Es el último recurso: complica consultas y transacciones.

## Cuando otro servicio falla
- **Timeout**: nunca esperes sin límite.
- **Reintentos** solo en errores pasajeros y en operaciones idempotentes, con espera creciente.
- **Circuit breaker** (disyuntor, como el de tu casa): si algo falla muchas veces seguidas, dejas de llamarlo un rato y respondes con un plan B.

~~~
          N fallos seguidos
 CERRADO ───────────────────▶ ABIERTO
 (se llama)                   (no se llama: plan B)
    ▲                            │ pasa el tiempo de espera
    │ la prueba sale bien        ▼
    └──────────────────── SEMIABIERTO (se deja pasar una prueba)
                                 │ la prueba falla
                                 ▼
                              ABIERTO otra vez
~~~

El plan B (**respaldo**) puede ser un dato de la caché, una lista genérica o un mensaje honesto: "las recomendaciones no están disponibles". La tienda sigue vendiendo.

## Así sí y así no
- **Sí** mide antes y después de cada cambio.
- **Sí** pon timeout a toda llamada por red.
- **No** añadas una caché para tapar una consulta sin índice.
- **No** reintentes sin límite: rematas al servicio que intenta recuperarse.
