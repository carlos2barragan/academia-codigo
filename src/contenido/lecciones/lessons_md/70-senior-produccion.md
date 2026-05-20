---
id: l-sen-produccion
grupo: prod
min: 14
titulo: Código que sobrevive en producción: reintentos, límites y circuit breaker
resumen: Cómo se comporta el software cuando los demás fallan: backoff, token bucket, circuit breaker y relojes inyectables.
practica: prod-1, prod-2, prod-3
clave:
- Reintenta solo errores transitorios y solo operaciones idempotentes, con backoff exponencial y jitter.
- Un limitador de tasa protege tu servicio; un circuit breaker protege a tu servicio de otro que está caído.
- Inyecta el reloj y la espera como parámetros: así tus pruebas no esperan de verdad.
- Falla rápido y claro; los fallos en cascada tumban sistemas enteros.
---
En producción **todo falla**: redes lentas, servicios caídos, picos de tráfico. La diferencia senior es diseñar para eso.

## Reintentos con backoff exponencial
Un fallo puede ser **transitorio** (timeout, 503) o **permanente** (contraseña mala, 404). Reintentar un permanente es inútil; reintentar rápido un transitorio **empeora** el problema, porque mil clientes golpean a la vez al servicio que intenta recuperarse.

El patrón: esperar cada vez más.

~~~
espera = base * 2 ** (intento - 1)     # 1s, 2s, 4s, 8s...
~~~

- **Jitter**: añade un poco de aleatoriedad (`espera * random.uniform(0.5, 1.5)`) para que los clientes no reintenten sincronizados.
- **Tope** de intentos y de espera máxima.
- **Idempotencia**: solo reintentes lo que sea seguro repetir. Cobrar dos veces porque reintentaste es peor que fallar. Se resuelve con *claves de idempotencia*.
- Reintenta solo las **excepciones esperadas**; deja pasar el resto. Si agotas los intentos, relanza el **último** error, no lo escondas.

## Limitador de tasa: token bucket
Protege tu servicio de clientes que piden demasiado. Imagina una **cubeta** con capacidad de N fichas que se rellena a R fichas por segundo. Cada petición cuesta una ficha; si no hay, se rechaza.

~~~
class TokenBucket:
    def __init__(self, capacidad, tasa, reloj):
        self.capacidad, self.tasa, self.reloj = capacidad, tasa, reloj
        self.tokens = capacidad
        self.ultimo = reloj()

    def permitir(self, costo=1):
        ahora = self.reloj()
        self.tokens = min(self.capacidad, self.tokens + (ahora - self.ultimo) * self.tasa)
        self.ultimo = ahora
        if self.tokens >= costo:
            self.tokens -= costo
            return True
        return False
~~~

Permite **ráfagas** (hasta la capacidad) y a la vez un ritmo medio sostenido. Alternativas: *leaky bucket* (salida constante) y *ventana fija* (más simple, pero deja pasar el doble en el borde entre ventanas). Con varios servidores, el contador se comparte (por ejemplo en Redis).

### Relojes inyectables
Fíjate en `reloj` como parámetro. Si el código llama a `time.time()` directamente, para probar "tras 5 segundos" tendrías que dormir 5 segundos. Si recibe el reloj, la prueba pasa un reloj falso que avanza al instante. Lo mismo con `dormir`. Para medir intervalos usa un reloj **monotónico** (`time.monotonic`), que no salta si cambian la hora del sistema.

## Circuit breaker
Si un servicio externo está caído, seguir llamándolo desperdicia recursos, agota hilos y propaga el fallo a todo. El *circuit breaker* ("interruptor de circuito") corta las llamadas durante un tiempo.

Tres estados:
| Estado | Comportamiento |
| --- | --- |
| **Cerrado** | Todo normal. Cuenta fallos consecutivos; un éxito reinicia la cuenta |
| **Abierto** | Tras N fallos seguidos, falla **inmediatamente** sin llamar. Dura un tiempo de espera |
| **Semiabierto** | Pasado ese tiempo, deja pasar **una** llamada de prueba: si funciona, vuelve a cerrado; si falla, abre otra vez |

Así el sistema **falla rápido** en vez de colgarse, y el servicio dañado tiene tiempo de recuperarse. Complementos: *timeouts* en toda llamada externa, *bulkheads* (aislar recursos por dependencia) y **degradación elegante** (devolver algo útil en lugar de un error).

## Lección general
Cada llamada a algo externo necesita: **timeout**, **política de reintento**, **límite** y **plan B**. Y todo con dependencias inyectadas, para poder probarlo.
