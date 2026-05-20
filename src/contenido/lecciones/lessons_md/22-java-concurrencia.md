---
id: l-java-concurrencia
grupo: java
min: 9
titulo: Concurrencia en Java: hilos y condiciones de carrera
resumen: Por qué dos hilos que suman al mismo contador pierden cuentas y cómo evitarlo con AtomicInteger y ExecutorService.
practica: java-6
clave:
- Una condición de carrera ocurre cuando varios hilos leen y escriben el mismo dato sin coordinarse.
- count++ no es atómico: son tres pasos (leer, sumar, escribir).
- AtomicInteger o synchronized hacen la operación segura; ExecutorService gestiona un grupo de hilos.
- Siempre espera a que terminen las tareas y apaga el pool.
---
**Concurrencia** es hacer varias cosas "a la vez" (o intercaladas). Es potente, pero introduce un tipo de bug que rara vez se repite igual dos veces.

## El problema: las condiciones de carrera
Mira este código, ejecutado por dos hilos a la vez:

~~~
int total = 0;
// ... en cada hilo:
total++;
~~~

`total++` parece una sola operación, pero son tres: **leer** el valor, **sumar 1**, **escribir** el resultado. Si dos hilos leen el mismo `5` antes de que ninguno escriba, ambos escriben `6`: se perdió una suma. Con muchos hilos y muchas vueltas, el resultado final es **menor** del esperado y cambia en cada ejecución.

Eso es una **condición de carrera** (*race condition*). El peor rasgo: puede funcionar en tu máquina cien veces y fallar en producción.

## Solución 1: variables atómicas
~~~
import java.util.concurrent.atomic.AtomicInteger;

AtomicInteger total = new AtomicInteger();
total.incrementAndGet();   // leer + sumar + escribir, indivisible
~~~

Una operación **atómica** no puede ser interrumpida a medias. Es la opción más simple para un contador.

## Solución 2: synchronized
~~~
private int total = 0;

synchronized void sumar() {
    total++;
}
~~~

`synchronized` hace que solo un hilo a la vez ejecute ese método (o bloque) sobre el mismo objeto. Es más general que una variable atómica, pero más lento si hay mucha competencia.

## ExecutorService: un grupo de hilos
Crear hilos a mano es incómodo. Un *pool* los reutiliza y te deja enviar tareas:

~~~
import java.util.concurrent.*;

ExecutorService pool = Executors.newFixedThreadPool(4);
for (int i = 0; i < 4; i++) {
    pool.submit(() -> {
        for (int j = 0; j < 1000; j++) total.incrementAndGet();
    });
}
pool.shutdown();                                   // no aceptes más tareas
pool.awaitTermination(10, TimeUnit.SECONDS);       // espera a que terminen
~~~

Tres reglas:
1. **Espera** a que las tareas acaben antes de leer el resultado (`awaitTermination` o `Future.get()`).
2. **Apaga** el pool con `shutdown()`; si no, el programa puede no terminar nunca.
3. Maneja `InterruptedException`: significa "te piden que pares".

## Future y CompletableFuture
`submit` devuelve un `Future<T>`: una promesa del resultado. `future.get()` espera y lo entrega. `CompletableFuture` permite encadenar pasos sin bloquear.

## Hilos virtuales (Java 21)
`Executors.newVirtualThreadPerTaskExecutor()` crea hilos ligeros, ideales para miles de tareas que esperan red o disco. Es el camino moderno para servidores.

## Cómo evitar sufrir
- **Menos estado compartido** = menos problemas. Si cada tarea trabaja con sus propios datos y solo combinas al final, no hay carrera.
- Prefiere las clases de `java.util.concurrent` (`ConcurrentHashMap`, `AtomicInteger`) a sincronizar a mano.
- Para probar, aumenta las vueltas: con 4 hilos × 1000 es posible que no falle; con 4 × 1 000 000 casi seguro que sí.
