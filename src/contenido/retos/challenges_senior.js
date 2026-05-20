// Parte 2: Senior. Niveles 4 (semi-senior), 5 (senior) y 6 (staff).
// Los retos de código se ejecutan con pruebas reales; los de documento se califican por rúbrica (y por Claude si hay API key).

const tracks = [
  { id: 'prod', part: 2, name: 'Código de producción', lang: 'python', color: '#7C9CFF', blurb: 'Resiliencia, rendimiento y pruebas que atrapan bugs.' },
  { id: 'sys', part: 2, name: 'Diseño de sistemas', lang: 'markdown', color: '#E879F9', blurb: 'Distribución, colas, decisiones y migraciones.' },
  { id: 'datos', part: 2, name: 'Datos avanzados', lang: 'sql', color: '#2DD4BF', blurb: 'Ventanas, recursión, índices y transacciones.' },
  { id: 'ops', part: 2, name: 'Seguridad y operación', lang: 'yaml', color: '#A3E635', blurb: 'Inyección, hardening, SLOs y postmortems.' },
  { id: 'ia', part: 2, name: 'IA aplicada avanzada', lang: 'python', color: '#FF8F6B', blurb: 'RAG, defensa, costes y evals fiables.' },
  { id: 'lider', part: 2, name: 'Liderazgo técnico', lang: 'markdown', color: '#E5E7EB', blurb: 'Reviews, estimación, comunicación y estrategia.' },
];

const challenges = [
  // ───────────── CÓDIGO DE PRODUCCIÓN ─────────────
  {
    id: 'prod-1', track: 'prod', level: 4, title: 'Reintentos con backoff exponencial',
    brief: `Escribe el decorador con fábrica **@reintentar(max_intentos, base, excepciones, dormir)**.\n- Reintenta la función hasta **max_intentos** veces en total.\n- Entre intentos espera **base * 2^(intento-1)** segundos usando **dormir** (inyectable para poder probarlo).\n- Solo reintenta las **excepciones** indicadas; las demás se propagan de inmediato.\n- Si se agotan los intentos, **relanza la última excepción** y no duerme después del último.\n- Conserva nombre y docstring.`,
    starter: `import time
import functools

def reintentar(max_intentos=3, base=0.1, excepciones=(Exception,), dormir=time.sleep):
    # tu código aquí
    pass
`,
    solution: `import time
import functools

def reintentar(max_intentos=3, base=0.1, excepciones=(Exception,), dormir=time.sleep):
    def decorador(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for intento in range(1, max_intentos + 1):
                try:
                    return func(*args, **kwargs)
                except excepciones:
                    if intento == max_intentos:
                        raise
                    dormir(base * 2 ** (intento - 1))
        return wrapper
    return decorador
`,
    checks: [
      [/def\s+reintentar\s*\(/, 'Fábrica reintentar(...)', 'Define def reintentar(max_intentos, base, excepciones, dormir).'],
      [/functools\.wraps|@wraps/, 'Conservas metadata con wraps', 'Usa @functools.wraps(func).'],
      [/except\s+excepciones|except\s*\(/, 'Capturas solo las excepciones indicadas', 'Captura "except excepciones", no un except genérico.', 2],
      [/\*\*\s*\(\s*\w+\s*-\s*1\s*\)|2\s*\*\*|pow\s*\(\s*2/, 'Espera exponencial', 'La espera crece como base * 2 ** (intento - 1).', 2],
      [/\braise\b/, 'Relanzas la excepción final', 'Al agotar intentos usa raise para propagar la última.', 2],
      [/dormir\s*\(/, 'Usas el dormir inyectado', 'Duerme con dormir(...), no con time.sleep directo: así se prueba sin esperar.'],
    ],
    hints: ['Un decorador con parámetros son tres funciones anidadas: fábrica, decorador y wrapper.', 'Inyectar el reloj o el sleep es la clave para probar código con tiempo.'],
    learn: ['Fallos transitorios vs permanentes', 'Backoff exponencial y jitter', 'Idempotencia: solo reintenta lo que es seguro repetir', 'Inyección de dependencias para probar'],
    search: ['"AWS Architecture Blog: Exponential Backoff and Jitter"', '"Release It!" (Michael Nygard)', 'Biblioteca tenacity de Python'],
  },
  {
    id: 'prod-2', track: 'prod', level: 4, title: 'Limitador de tasa (token bucket)',
    brief: `Implementa la clase **TokenBucket(capacidad, tasa, reloj)**.\n- Empieza llena con **capacidad** tokens y se recarga **tasa** tokens por segundo, sin pasar nunca de la capacidad.\n- **permitir(costo=1)** devuelve True y consume tokens si hay suficientes; si no, False.\n- El **reloj** es inyectable (por defecto time.monotonic).\n- La recarga puede ser fraccionaria.`,
    starter: `import time

class TokenBucket:
    def __init__(self, capacidad, tasa, reloj=time.monotonic):
        # tasa: tokens que se recargan por segundo
        pass

    def permitir(self, costo=1):
        pass
`,
    solution: `import time

class TokenBucket:
    def __init__(self, capacidad, tasa, reloj=time.monotonic):
        self.capacidad = capacidad
        self.tasa = tasa
        self.reloj = reloj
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
`,
    checks: [
      [/class\s+TokenBucket/, 'Clase TokenBucket', 'Declara class TokenBucket:'],
      [/def\s+permitir\s*\(\s*self\s*,\s*costo/, 'Método permitir(costo)', 'Define permitir(self, costo=1).'],
      [/min\s*\(\s*self\.capacidad/, 'Tope en la capacidad', 'Limita los tokens con min(capacidad, ...).', 2],
      [/reloj\s*\(\s*\)/, 'Usas el reloj inyectado', 'Lee el tiempo con self.reloj(), no con time directo.', 2],
      [/\*\s*self\.tasa|self\.tasa\s*\*/, 'Recarga proporcional al tiempo', 'Recarga (ahora - ultimo) * tasa.', 2],
      [/return\s+True[\s\S]*return\s+False/, 'Devuelves True/False', 'Devuelve True si consumes y False si no.'],
    ],
    hints: ['No hace falta un hilo que recargue: calcula la recarga perezosamente al llamar.', 'Guarda cuándo fue la última vez que actualizaste.'],
    learn: ['Token bucket vs leaky bucket vs ventana fija', 'Rate limiting distribuido (Redis)', 'Tiempos monotónicos vs reloj de pared', 'Respuestas 429 y cabeceras Retry-After'],
    search: ['"token bucket algorithm"', '"System Design Interview" capítulo de rate limiter', 'Stripe blog: scaling your API with rate limiters'],
  },
  {
    id: 'prod-3', track: 'prod', level: 5, title: 'Circuit breaker',
    brief: `Implementa **CircuitBreaker(umbral, espera, reloj)** con el método **llamar(func, *args, **kwargs)**:\n- **Cerrado**: llama a func y cuenta fallos consecutivos. Un éxito reinicia el contador.\n- **Abierto**: tras **umbral** fallos seguidos, lanza **CircuitoAbierto** sin llamar a func.\n- **Semiabierto**: cuando pasaron **espera** segundos, deja pasar UNA llamada de prueba. Si funciona, se cierra; si falla, vuelve a abrirse.\n- Cuando func falla se relanza su excepción original.`,
    starter: `import time

class CircuitoAbierto(Exception):
    pass

class CircuitBreaker:
    def __init__(self, umbral, espera, reloj=time.monotonic):
        pass

    def llamar(self, func, *args, **kwargs):
        pass
`,
    solution: `import time

class CircuitoAbierto(Exception):
    pass

class CircuitBreaker:
    def __init__(self, umbral, espera, reloj=time.monotonic):
        self.umbral = umbral
        self.espera = espera
        self.reloj = reloj
        self.fallos = 0
        self.abierto_desde = None

    def llamar(self, func, *args, **kwargs):
        if self.abierto_desde is not None:
            if self.reloj() - self.abierto_desde < self.espera:
                raise CircuitoAbierto("circuito abierto")
            # semiabierto: se deja pasar una llamada de prueba
        try:
            resultado = func(*args, **kwargs)
        except Exception:
            self.fallos += 1
            if self.abierto_desde is not None or self.fallos >= self.umbral:
                self.abierto_desde = self.reloj()
            raise
        self.fallos = 0
        self.abierto_desde = None
        return resultado
`,
    checks: [
      [/class\s+CircuitBreaker/, 'Clase CircuitBreaker', 'Declara class CircuitBreaker:'],
      [/raise\s+CircuitoAbierto/, 'Lanzas CircuitoAbierto', 'Con el circuito abierto lanza CircuitoAbierto sin llamar a func.', 2],
      [/self\.fallos\s*(\+=|=\s*self\.fallos\s*\+)\s*1/, 'Cuentas fallos', 'Incrementa un contador de fallos consecutivos.', 2],
      [/self\.fallos\s*=\s*0/, 'Reinicias el contador al tener éxito', 'Un éxito debe reiniciar los fallos a 0.', 2],
      [/reloj\s*\(\s*\)/, 'Usas el reloj inyectado', 'Mide el tiempo con self.reloj().'],
      [/except[\s\S]*raise\b/, 'Relanzas la excepción original', 'Tras contar el fallo, relanza con raise.', 2],
      [/espera/, 'Usas el tiempo de espera', 'Compara el tiempo transcurrido con espera.'],
    ],
    hints: ['Con solo dos variables (fallos y abierto_desde) se representan los tres estados.', 'En semiabierto, un fallo debe reabrir el circuito aunque no llegue al umbral.'],
    learn: ['Fallos en cascada', 'Estados del circuit breaker', 'Timeouts, bulkheads y degradación elegante', 'Resilience4j / Polly'],
    search: ['Martin Fowler: CircuitBreaker', '"Release It!" (Michael Nygard)', 'Microsoft Azure Architecture: Circuit Breaker pattern'],
  },
  {
    id: 'prod-4', track: 'prod', level: 5, title: 'Rendimiento: ventana deslizante',
    brief: `Escribe **subcadena_sin_repetir(s)**: la **longitud** de la subcadena más larga sin caracteres repetidos.\n"abcabcbb" → 3, "pwwkew" → 3, "abba" → 2.\nDebe ser **O(n)**: se probará con cadenas de 200 000 caracteres.`,
    starter: `def subcadena_sin_repetir(s):
    # tu código aquí
    pass
`,
    solution: `def subcadena_sin_repetir(s):
    ultimo = {}
    inicio = mejor = 0
    for i, c in enumerate(s):
        if c in ultimo and ultimo[c] >= inicio:
            inicio = ultimo[c] + 1
        ultimo[c] = i
        mejor = max(mejor, i - inicio + 1)
    return mejor
`,
    checks: [
      [/def\s+subcadena_sin_repetir\s*\(/, 'Función subcadena_sin_repetir', 'Define def subcadena_sin_repetir(s):'],
      [/enumerate\s*\(|for\s+\w+\s+in\s+range/, 'Un solo recorrido', 'Recorre la cadena una sola vez.'],
      [/dict|\{\s*\}|set\s*\(\s*\)/, 'Estructura de búsqueda O(1)', 'Usa un dict o set para saber si ya viste un carácter.', 2],
      [/inicio|left|start|izq/i, 'Ventana con inicio móvil', 'Mantén el inicio de la ventana y avánzalo al encontrar un repetido.', 2],
      [/max\s*\(/, 'Guardas el mejor', 'Actualiza el máximo con max(...).'],
    ],
    hints: ['Guarda la última posición de cada carácter y salta el inicio de la ventana directamente.', 'Cuidado con "abba": un repetido que quedó fuera de la ventana no cuenta.'],
    learn: ['Técnica de ventana deslizante (sliding window)', 'Análisis O(n) amortizado', 'Perfilar antes de optimizar (cProfile)', 'Estructuras: dict vs set'],
    search: ['neetcode.io: Sliding Window', '"leetcode 3 longest substring without repeating"', 'docs.python.org: profilers'],
  },
  {
    id: 'prod-5', track: 'prod', level: 6, title: 'Pruebas que atrapan bugs',
    brief: `Aquí no escribes la función: escribes **las pruebas**.\n**fusionar_intervalos(lista)** junta intervalos que se superponen **o se tocan**: [[1,3],[2,6],[8,10]] → [[1,6],[8,10]] y [[1,4],[4,5]] → [[1,5]]. Devuelve una lista ordenada y **no modifica la entrada**.\nEscribe **probar(f)**: recibe una implementación y usa **assert**. Debe **pasar con la correcta** y **fallar con 6 implementaciones defectuosas** (no ordena, no une los que se tocan, pierde el último, muta la entrada, falla con lista vacía, no toma el máximo).`,
    starter: `def probar(fusionar):
    # recibe una implementación de fusionar_intervalos
    # lanza AssertionError (con assert) si detecta que es incorrecta
    pass
`,
    solution: `def probar(fusionar):
    assert fusionar([]) == []
    assert fusionar([[1, 3], [2, 6], [8, 10]]) == [[1, 6], [8, 10]]
    assert fusionar([[8, 10], [1, 3], [2, 6]]) == [[1, 6], [8, 10]]
    assert fusionar([[1, 4], [4, 5]]) == [[1, 5]]
    assert fusionar([[1, 10], [2, 3]]) == [[1, 10]]
    assert fusionar([[1, 2], [5, 6], [9, 10]]) == [[1, 2], [5, 6], [9, 10]]
    entrada = [[5, 6], [1, 2]]
    copia = [x[:] for x in entrada]
    fusionar(entrada)
    assert entrada == copia
`,
    checks: [
      [/def\s+probar\s*\(\s*\w+\s*\)/, 'Función probar(f)', 'Define def probar(fusionar):'],
      [/\bassert\b/, 'Usas assert', 'Verifica con assert.', 2],
      [/\[\s*\]/, 'Caso de lista vacía', 'Prueba la lista vacía.'],
      [/\[\s*\d+\s*,\s*\d+\s*\]\s*,\s*\[\s*\d+\s*,\s*\d+\s*\]/, 'Casos con varios intervalos', 'Prueba combinaciones de varios intervalos.'],
      [/copy|\[:\]|list\s*\(|\.copy\s*\(/, 'Compruebas que no se muta la entrada', 'Guarda una copia de la entrada y compárala después de llamar.', 2],
    ],
    hints: ['Una buena prueba sale de pensar cómo puede fallar una implementación: orden, bordes, vacío, efectos secundarios.', 'Los intervalos que se tocan ([1,4] y [4,5]) y los contenidos ([1,10] y [2,3]) son los bordes clásicos.'],
    learn: ['Mutation testing: ¿tus pruebas detectan cambios en el código?', 'Casos borde y partición de equivalencia', 'Property-based testing (Hypothesis)', 'Pruebas como documentación'],
    search: ['hypothesis.readthedocs.io', '"mutation testing mutmut"', '"Software Engineering at Google" capítulo de testing'],
  },

  // ───────────── DISEÑO DE SISTEMAS ─────────────
  {
    id: 'sys-1', track: 'sys', level: 4, lang: 'python', title: 'Hashing consistente',
    brief: `Implementa **AnilloHash(nodos, replicas=100)** para repartir claves entre servidores.\n- **obtener(clave)** devuelve el nodo responsable (LookupError si el anillo está vacío).\n- **agregar(nodo)** y **quitar(nodo)**.\n- Usa **réplicas virtuales** por nodo y búsqueda binaria (bisect).\nAl agregar un nodo solo debe moverse una fracción de las claves, no casi todas como con "hash % N".`,
    starter: `import hashlib
import bisect

class AnilloHash:
    def __init__(self, nodos=(), replicas=100):
        pass

    def agregar(self, nodo):
        pass

    def quitar(self, nodo):
        pass

    def obtener(self, clave):
        pass
`,
    solution: `import hashlib
import bisect

def _hash(valor):
    return int(hashlib.md5(valor.encode()).hexdigest(), 16)

class AnilloHash:
    def __init__(self, nodos=(), replicas=100):
        self.replicas = replicas
        self._claves = []
        self._anillo = {}
        for n in nodos:
            self.agregar(n)

    def agregar(self, nodo):
        for i in range(self.replicas):
            h = _hash(f"{nodo}#{i}")
            self._anillo[h] = nodo
            bisect.insort(self._claves, h)

    def quitar(self, nodo):
        for i in range(self.replicas):
            h = _hash(f"{nodo}#{i}")
            if self._anillo.get(h) == nodo:
                del self._anillo[h]
                self._claves.remove(h)

    def obtener(self, clave):
        if not self._claves:
            raise LookupError("anillo vacío")
        i = bisect.bisect(self._claves, _hash(clave)) % len(self._claves)
        return self._anillo[self._claves[i]]
`,
    checks: [
      [/class\s+AnilloHash/, 'Clase AnilloHash', 'Declara class AnilloHash:'],
      [/hashlib\.\w+\s*\(|hash\s*\(/, 'Función de hash', 'Usa una función de hash estable (hashlib.md5); hash() de Python cambia entre ejecuciones.', 2],
      [/bisect\.\w+\s*\(|bisect_\w+\s*\(|insort\s*\(/, 'Búsqueda binaria con bisect', 'Mantén las posiciones ordenadas y busca con bisect.', 2],
      [/replicas/, 'Réplicas virtuales', 'Crea varias posiciones virtuales por nodo para equilibrar.', 2],
      [/%\s*len\s*\(/, 'El anillo da la vuelta', 'Al pasar el final del anillo vuelve al principio: índice % len.', 2],
      [/LookupError|raise/, 'Anillo vacío lanza error', 'Si no hay nodos, lanza LookupError.'],
    ],
    hints: ['El anillo es una lista ordenada de posiciones; la clave pertenece al primer nodo que encuentras en sentido horario.', 'Sin réplicas virtuales los nodos quedan muy desiguales.'],
    learn: ['Particionado y rebalanceo', 'Consistent hashing y vnodes', 'Hot keys y desbalance', 'Rendezvous hashing como alternativa'],
    search: ['"Designing Data-Intensive Applications" capítulo 6 (particionado)', 'Paper de Dynamo (Amazon)', '"consistent hashing explained"'],
  },
  {
    id: 'sys-2', track: 'sys', level: 4, title: 'Diseño: chat en tiempo real',
    brief: `Escribe el **documento de diseño** de un chat en tiempo real (1 a 1 y grupos) para 5 millones de usuarios activos al día.\nCubre: **requisitos** y estimaciones, **conexiones** (WebSockets u otra opción y por qué), cómo se entregan los mensajes a usuarios **offline**, **orden** y entrega (al menos una vez / duplicados), **almacenamiento**, **presencia** (en línea/desconectado), **escalado** de las conexiones y los **trade-offs** principales.`,
    starter: `# Diseño: chat en tiempo real\n\nEscribe aquí tu documento de diseño, una sección por tema.\n`,
    solution: `# Diseño: chat en tiempo real

## Requisitos y estimaciones
- Funcionales: mensajes 1 a 1 y de grupo, historial, estado de entrega, presencia.
- No funcionales: latencia < 200 ms, disponibilidad alta, orden por conversación.
- 5M usuarios/día, 40 mensajes/usuario → 200M mensajes/día ≈ 2.300 msg/s promedio, pico 3x.

## Conexiones
- WebSockets con servidores de gateway sin estado de negocio; long polling como alternativa de respaldo.
- Un servicio de sesiones (Redis) mapea usuario → gateway para enrutar mensajes.

## Entrega y usuarios offline
- Entrega al menos una vez con ack del cliente y reintentos; el cliente deduplica por id de mensaje (UUID/ULID).
- Si el usuario está offline, el mensaje queda en su bandeja y se envía una notificación push; al reconectar sincroniza desde su último id visto.

## Orden
- Un id monótono por conversación (secuencia o ULID) garantiza orden dentro de cada conversación; no hay orden global.

## Almacenamiento
- Cassandra/DynamoDB particionado por conversation_id (escrituras altas, lectura por rango); metadatos de usuarios en SQL.

## Presencia
- Heartbeat cada 30 s en Redis con TTL; la presencia se difunde solo a contactos activos para evitar tormentas.

## Escalado
- Gateways escalan horizontalmente detrás de un balanceador con conexiones persistentes; cola (Kafka) para fan-out de grupos grandes.

## Trade-offs
- Entrega al menos una vez frente a exactamente una vez: simple y robusto a costa de deduplicar en el cliente.
- Fan-out en escritura frente a lectura: más almacenamiento pero lecturas rápidas; para grupos enormes se usa lectura.
`,
    checks: [
      [/requisit/i, 'Requisitos', 'Empieza por requisitos funcionales y no funcionales.'],
      [/\d+\s*(k|M|millones|msg|mensajes|\/s|ms)/i, 'Estimaciones con números', 'Estima mensajes por segundo y almacenamiento con números.'],
      [/websocket|long\s*polling|SSE|server-sent/i, 'Tecnología de conexión', 'Explica cómo mantienes la conexión (WebSockets, long polling).', 2],
      [/offline|desconectad|push|bandeja|cola/i, 'Usuarios offline', 'Explica qué pasa con un usuario desconectado.', 2],
      [/orden|secuencia|ULID|id monót|timestamp|reloj/i, 'Orden de mensajes', 'Explica cómo garantizas el orden.', 2],
      [/duplicad|idempot|at.least.once|al menos una vez|ack/i, 'Entrega y duplicados', 'Explica la semántica de entrega (ack, duplicados, idempotencia).', 2],
      [/presencia|heartbeat|en línea|online/i, 'Presencia', 'Describe cómo funciona la presencia.'],
      [/cassandra|dynamo|particion|shard|sql|base de datos/i, 'Almacenamiento', 'Define dónde guardas los mensajes y cómo particionas.'],
      [/escal|balanceador|horizontal|kafka|fan-?out/i, 'Escalado', 'Explica cómo escalas las conexiones.'],
      [/trade-?off|compromis|ventaja|desventaja|alternativa/i, 'Trade-offs', 'Nombra lo que sacrificas con cada decisión.', 2],
    ],
    hints: ['Un servidor de WebSockets mantiene miles de conexiones abiertas: piensa cómo encuentras en cuál está el destinatario.', 'No existe el orden global barato; define el orden por conversación.'],
    learn: ['Conexiones persistentes y gateways', 'Semánticas de entrega: at most / at least / exactly once', 'Fan-out en escritura vs en lectura', 'Colas y backpressure'],
    search: ['"System Design Interview" (Alex Xu) capítulo de chat', 'Blog de ingeniería de WhatsApp y Discord', '"Designing Data-Intensive Applications" capítulos 11 y 12'],
  },
  {
    id: 'sys-3', track: 'sys', level: 5, title: 'Diseño: notificaciones fiables con colas',
    brief: `Diseña un **sistema de notificaciones** (correo, push y SMS) que atienda eventos de 20 servicios internos.\nDebe cubrir: **colas** y por qué, **idempotencia** (no mandar dos veces), **reintentos** con backoff, **dead-letter queue**, **límites de tasa** de los proveedores externos, **prioridades**, el patrón **outbox** para no perder eventos entre la base de datos y la cola, y **observabilidad**.`,
    starter: `# Diseño: sistema de notificaciones\n\nEscribe aquí tu documento de diseño.\n`,
    solution: `# Diseño: sistema de notificaciones

## Requisitos
- Correo, push y SMS; 20 productores; picos de 50k eventos/min; ninguna notificación crítica se pierde.

## Arquitectura
- Los servicios publican eventos a una cola (Kafka o SQS). Workers por canal consumen y llaman al proveedor.
- Colas separadas por canal y prioridad para que una campaña masiva no retrase un código de verificación.

## Outbox
- Cada servicio escribe el evento en una tabla outbox dentro de la misma transacción que el cambio de negocio; un publicador lee la tabla y envía a la cola, evitando perder eventos entre la base de datos y la cola.

## Idempotencia
- Cada notificación lleva una clave de idempotencia (evento + destinatario + plantilla); el worker la registra antes de enviar y descarta repetidos. Entrega al menos una vez en la cola, efecto único gracias a la clave.

## Reintentos y dead-letter
- Errores transitorios: reintento con backoff exponencial y jitter, hasta N veces. Los que agotan reintentos van a una dead-letter queue con alerta y herramienta de reproceso manual.

## Límites de tasa
- Cada proveedor tiene su límite: un token bucket por proveedor en el worker; si responde 429 se respeta Retry-After y se aplica backpressure.

## Prioridades
- Cola de alta prioridad (códigos, alertas de seguridad) con más workers; baja prioridad (marketing) con ventanas horarias y preferencias del usuario.

## Observabilidad
- Métricas: latencia p95 de entrega, tasa de error por proveedor, profundidad de cola, tamaño de la DLQ; trazas con id de notificación; alertas por antigüedad del mensaje más viejo.
`,
    checks: [
      [/cola|queue|kafka|sqs|rabbit/i, 'Colas', 'Usa colas para desacoplar productores y envío.', 2],
      [/idempot|deduplic|clave de/i, 'Idempotencia', 'Explica cómo evitas enviar dos veces.', 3],
      [/reintent|retry|backoff/i, 'Reintentos con backoff', 'Define reintentos con backoff exponencial.', 2],
      [/dead.?letter|DLQ|cola de errores/i, 'Dead-letter queue', 'Añade una dead-letter queue para lo que no se puede entregar.', 2],
      [/rate.?limit|l[ií]mite de tasa|token bucket|429|backpressure/i, 'Límites del proveedor', 'Respeta los límites de tasa de los proveedores.', 2],
      [/prioridad|priorit/i, 'Prioridades', 'Separa notificaciones críticas de las masivas.'],
      [/outbox/i, 'Patrón outbox', 'Usa el patrón outbox para no perder eventos entre la base de datos y la cola.', 3],
      [/m[eé]trica|observab|traza|alerta|p95|latencia|monitor/i, 'Observabilidad', 'Define métricas, trazas y alertas.', 2],
      [/al menos una vez|at.least.once|exactamente una|exactly.once/i, 'Semántica de entrega', 'Declara la semántica de entrega que garantizas.'],
    ],
    hints: ['Exactamente una vez casi nunca existe de extremo a extremo: lo habitual es "al menos una vez" más idempotencia.', 'Pregunta qué pasa si el servicio cae justo después de guardar en la base y antes de publicar en la cola.'],
    learn: ['Patrón outbox y CDC', 'Idempotencia y claves de deduplicación', 'Dead-letter queues', 'Backpressure y colas por prioridad', 'Observabilidad de colas'],
    search: ['microservices.io: Transactional outbox', '"Enterprise Integration Patterns"', 'Documentación de Kafka y SQS sobre semánticas de entrega'],
  },
  {
    id: 'sys-4', track: 'sys', level: 5, title: 'Escribe un ADR: monolito o microservicios',
    brief: `Una startup con **8 desarrolladores**, un monolito que funciona y 40 mil usuarios debate pasar a microservicios.\nEscribe un **ADR** (Architecture Decision Record) con: **contexto**, **decisión**, **alternativas** consideradas, **consecuencias** (buenas y malas), **riesgos** y **cuándo revisar** la decisión. Toma posición y justifícala con datos del contexto.`,
    starter: `# ADR: arquitectura del backend\n\nEscribe aquí tu ADR.\n`,
    solution: `# ADR-007: Mantener un monolito modular

## Estado
Aceptado.

## Contexto
- 8 desarrolladores, un monolito en un solo despliegue, 40 mil usuarios, 3 incidentes al trimestre, sin necesidades de escalado independiente.
- El dolor real es el tiempo de pruebas (35 min) y los conflictos en un par de módulos, no el rendimiento.

## Decisión
Mantener un monolito modular: módulos con fronteras claras (billing, catálogo, usuarios), sin acceso directo a las tablas de otros módulos, y pipeline de pruebas por módulo.

## Alternativas consideradas
1. Microservicios completos: autonomía de despliegue, pero con 8 personas añade operación (red, trazas distribuidas, versionado de contratos) que no podemos pagar.
2. Extraer solo billing como servicio: tiene sentido si cambia por cumplimiento normativo; se pospone.
3. Seguir como está: barato, pero los acoplamientos seguirán creciendo.

## Consecuencias
- Positivas: un despliegue, depuración simple, transacciones locales, costos bajos.
- Negativas: un fallo grave afecta a todo, el escalado es de todo o nada, disciplina de módulos necesaria para que no se degrade.

## Riesgos
- Que los módulos se acoplen igualmente. Mitigación: pruebas de arquitectura que fallen ante dependencias prohibidas.

## Cuándo revisar
- Si el equipo supera 25 personas, si un módulo necesita escalar 10x distinto del resto o si los despliegues bloquean más de un día por semana. Revisión en 6 meses con métricas de lead time y tasa de fallos.
`,
    checks: [
      [/contexto/i, 'Contexto', 'Empieza con el contexto: equipo, tamaño, dolores reales.'],
      [/decisi[oó]n/i, 'Decisión', 'Declara la decisión de forma explícita.', 2],
      [/alternativa|opci[oó]n|considera/i, 'Alternativas', 'Lista las alternativas que descartaste y por qué.', 2],
      [/consecuencia/i, 'Consecuencias', 'Nombra consecuencias.', 2],
      [/ventaja|positiv|beneficio/i, 'Consecuencias buenas', 'Incluye lo que ganas.'],
      [/desventaja|negativ|costo|coste|riesgo/i, 'Consecuencias malas', 'Incluye lo que pierdes y los riesgos.', 2],
      [/revis|cuándo|cuando.*(equipo|supere|cambie)|criterio de|reevalu/i, 'Cuándo revisar', 'Define bajo qué condiciones se revisa la decisión.', 2],
      [/\d+\s*(personas|desarrolladores|usuarios|min|%)/i, 'Datos concretos', 'Apóyate en números del contexto (equipo, usuarios, tiempos).'],
      [/monolito/i, 'Habla del monolito', 'Compara explícitamente con el monolito actual.'],
      [/microservicio/i, 'Habla de microservicios', 'Compara explícitamente con microservicios.'],
    ],
    hints: ['Un ADR bueno registra el porqué, no solo el qué: dentro de un año nadie recordará el contexto.', 'Una decisión sin condiciones de revisión se convierte en dogma.'],
    learn: ['ADRs y documentación de decisiones', 'Monolito modular', 'Costos ocultos de microservicios (ley de Conway)', 'Reversibilidad: decisiones de una puerta vs dos puertas'],
    search: ['adr.github.io', '"Monolith First" (Martin Fowler)', '"Building Microservices" (Sam Newman)', '"Software Architecture: The Hard Parts"'],
  },
  {
    id: 'sys-5', track: 'sys', level: 6, title: 'Migración de base de datos sin downtime',
    brief: `Debes **migrar** la tabla "pedidos" de 800 millones de filas a un nuevo esquema (y a otro servidor) **sin parar el servicio**.\nEscribe el **plan**: patrón **expand/contract**, **dual write** o captura de cambios, **backfill** controlado, **verificación** de consistencia, **feature flags** para el corte, plan de **rollback** en cada fase, y qué **métricas** vigilas.`,
    starter: `# Plan de migración sin downtime\n\nEscribe aquí tu plan.\n`,
    solution: `# Plan de migración de "pedidos"

## Principios
- Cada fase es reversible y desplegable por separado. Nunca un cambio incompatible a la vez.

## Fase 1: expandir
- Crear el nuevo esquema y la nueva base sin tocar la lectura ni la escritura actuales. Código compatible con ambos esquemas (expand).

## Fase 2: dual write
- La aplicación escribe en la base vieja (fuente de verdad) y en la nueva detrás de un feature flag. Alternativa: captura de cambios (CDC) con Debezium si no se puede tocar el código.
- Si falla la escritura nueva, se registra y se reconcilia; nunca falla la petición.

## Fase 3: backfill
- Copia por lotes de 10.000 filas, ordenados por id, con límite de velocidad según la carga de la base y reanudable desde el último id.

## Fase 4: verificación
- Comparación por checksum por rangos y muestreo de lecturas dobles (shadow reads) que comparan resultados y miden diferencias.

## Fase 5: corte gradual
- Con feature flag, lecturas al 1%, 10%, 50% y 100% en la nueva base. Cada paso con criterios de avance y métricas.

## Rollback
- En cada fase basta con apagar el flag: la base vieja sigue siendo la fuente de verdad hasta el final.

## Fase 6: contraer
- Tras 2 semanas estable, dejar de escribir en la vieja, archivar y eliminar columnas y código antiguo (contract).

## Métricas
- Latencia p95/p99, tasa de error, lag de replicación, diferencias en shadow reads, uso de CPU e IO de ambas bases.
`,
    checks: [
      [/expand|expandir|contract|contraer/i, 'Expand/contract', 'Usa el patrón expand/contract: cambios compatibles hacia atrás en fases.', 3],
      [/dual.?write|doble escritura|escribe en ambas|CDC|change data capture|debezium/i, 'Doble escritura o CDC', 'Explica cómo mantienes ambas bases sincronizadas.', 3],
      [/backfill|relleno|copia por lotes|lotes/i, 'Backfill', 'Describe la copia histórica por lotes controlada.', 2],
      [/verific|checksum|shadow|comparaci[oó]n|consisten/i, 'Verificación de consistencia', 'Verifica la consistencia antes del corte.', 2],
      [/feature.?flag|bandera|flag/i, 'Feature flags', 'Controla el corte con feature flags.', 2],
      [/rollback|revertir|marcha atr[aá]s|volver atr[aá]s/i, 'Rollback', 'Define cómo vuelves atrás en cada fase.', 3],
      [/m[eé]trica|latencia|p95|p99|lag|monitor/i, 'Métricas', 'Define qué vigilas durante la migración.', 2],
      [/gradual|1\s*%|porcentaje|canary|progresiv/i, 'Corte gradual', 'Haz el corte de forma gradual, no de golpe.'],
      [/fuente de verdad|source of truth/i, 'Fuente de verdad', 'Indica cuál base es la fuente de verdad en cada fase.'],
    ],
    hints: ['Si todas las fases son reversibles, un fallo es un incidente pequeño, no una catástrofe.', 'Una verificación que solo mira conteos pierde diferencias de contenido.'],
    learn: ['Expand/contract (parallel change)', 'CDC y Debezium', 'Shadow reads y verificación', 'Migraciones de esquema online (gh-ost, pt-online-schema-change)', 'Estrategias de rollback'],
    search: ['"Refactoring Databases" (Ambler y Sadalage)', 'Blog de ingeniería de Stripe: online migrations', 'martinfowler.com: ParallelChange'],
  },

  // ───────────── DATOS AVANZADOS ─────────────
  {
    id: 'datos-1', track: 'datos', level: 4, title: 'Funciones de ventana: el que más gana',
    brief: `Tablas: **deptos**(id, nombre) y **empleados**(id, nombre, depto_id, sueldo, jefe_id).\n\nDevuelve, para **cada departamento**, el empleado que **más gana**. Columnas: depto, nombre. Ordena por depto.\nUsa una **función de ventana** (ROW_NUMBER o RANK).`,
    starter: `-- tu consulta aquí\n`,
    solution: `SELECT depto, nombre
FROM (
  SELECT d.nombre AS depto, e.nombre AS nombre,
         ROW_NUMBER() OVER (PARTITION BY d.id ORDER BY e.sueldo DESC) AS pos
  FROM empleados e
  JOIN deptos d ON d.id = e.depto_id
)
WHERE pos = 1
ORDER BY depto;
`,
    checks: [
      [/\bOVER\s*\(/i, 'Usas una función de ventana', 'Usa ROW_NUMBER() OVER (...).', 3],
      [/PARTITION\s+BY/i, 'PARTITION BY', 'Particiona por departamento con PARTITION BY.', 3],
      [/ROW_NUMBER|RANK|DENSE_RANK/i, 'ROW_NUMBER o RANK', 'Numera con ROW_NUMBER() o RANK().', 2],
      [/ORDER\s+BY[\s\S]*sueldo\s+DESC/i, 'Ordenas por sueldo descendente', 'Dentro de la ventana ordena por sueldo DESC.', 2],
      [/\bJOIN\s+deptos\b/i, 'Unes con deptos', 'Une con deptos para mostrar su nombre.'],
    ],
    hints: ['ROW_NUMBER() numera las filas dentro de cada partición según el orden dado.', 'No puedes filtrar por una función de ventana en el mismo SELECT: envuélvela en una subconsulta o CTE.'],
    learn: ['Funciones de ventana: ROW_NUMBER, RANK, LAG, LEAD, SUM OVER', 'PARTITION BY vs GROUP BY', 'Top-N por grupo', 'Orden lógico de ejecución de SQL'],
    search: ['sqlite.org/windowfunctions.html', '"sql window functions tutorial"', '"Modern SQL" (modern-sql.com)'],
  },
  {
    id: 'datos-2', track: 'datos', level: 4, title: 'CTE recursivo: cadena de mando',
    brief: `Tablas: **empleados**(id, nombre, depto_id, sueldo, jefe_id).\n\nDevuelve los **nombres de todos los jefes de Pedro**, desde su jefe directo hacia arriba hasta el jefe máximo (usa jefe_id). Una columna, ordenada de más cercano a más lejano.`,
    starter: `-- tu consulta aquí\n`,
    solution: `WITH RECURSIVE cadena(id, nombre, jefe_id, nivel) AS (
  SELECT j.id, j.nombre, j.jefe_id, 1
  FROM empleados p
  JOIN empleados j ON j.id = p.jefe_id
  WHERE p.nombre = 'Pedro'
  UNION ALL
  SELECT e.id, e.nombre, e.jefe_id, c.nivel + 1
  FROM empleados e
  JOIN cadena c ON e.id = c.jefe_id
)
SELECT nombre FROM cadena ORDER BY nivel;
`,
    checks: [
      [/WITH\s+RECURSIVE/i, 'WITH RECURSIVE', 'Usa WITH RECURSIVE para recorrer la jerarquía.', 3],
      [/UNION(\s+ALL)?/i, 'UNION entre base y paso recursivo', 'Une el caso base con el paso recursivo con UNION ALL.', 3],
      [/jefe_id/i, 'Sigues jefe_id', 'Avanza por la columna jefe_id.', 2],
      [/nivel|depth|profundidad|level/i, 'Controlas el nivel', 'Lleva un contador de nivel para ordenar del más cercano al más lejano.', 2],
      [/ORDER\s+BY/i, 'Ordenas el resultado', 'Ordena por nivel.'],
      [/'Pedro'/i, 'Parte de Pedro', 'El caso base arranca en el empleado Pedro.'],
    ],
    hints: ['Un CTE recursivo tiene dos partes: el caso base y el paso que se repite hasta no encontrar filas nuevas.', 'Guarda un nivel que sube en 1 en cada paso para poder ordenar.'],
    learn: ['CTEs y CTEs recursivos', 'Modelar jerarquías: lista de adyacencia, ruta materializada, conjuntos anidados', 'Detección de ciclos en recursión', 'Grafos en SQL'],
    search: ['sqlite.org/lang_with.html', '"recursive cte hierarchy sql"', '"SQL Antipatterns" (Bill Karwin)'],
  },
  {
    id: 'datos-3', track: 'datos', level: 5, title: 'Índices: que la consulta use el orden',
    brief: `La tabla **pedidos**(id, cliente_id, fecha, total) tiene 30 000 filas y esta consulta es lenta:\n\nSELECT total FROM pedidos WHERE cliente_id = 42 AND fecha >= '2025-06-01' ORDER BY fecha;\n\nEscribe la(s) sentencia(s) **CREATE INDEX** para que la consulta **busque con índice**, **no recorra la tabla** y **no tenga que ordenar aparte**. Se comprobará con EXPLAIN QUERY PLAN.`,
    starter: `-- tu CREATE INDEX aquí\n`,
    solution: `CREATE INDEX idx_pedidos_cliente_fecha ON pedidos(cliente_id, fecha);
`,
    checks: [
      [/CREATE\s+(UNIQUE\s+)?INDEX/i, 'Creas un índice', 'Usa CREATE INDEX nombre ON tabla(columnas).', 3],
      [/ON\s+pedidos\s*\(/i, 'Sobre la tabla pedidos', 'El índice es ON pedidos(...).', 2],
      [/\(\s*cliente_id\s*,\s*fecha/i, 'Índice compuesto (cliente_id, fecha)', 'Igualdad primero, rango/orden después: (cliente_id, fecha).', 4],
    ],
    hints: ['En un índice compuesto, las columnas de igualdad van primero y la de rango u orden después.', 'Un índice solo sobre cliente_id obliga a ordenar el resultado aparte.'],
    learn: ['Índices B-tree y la regla de la columna más a la izquierda', 'Índices compuestos y orden de columnas', 'Índices cubrientes', 'Leer EXPLAIN / EXPLAIN QUERY PLAN', 'Costo de los índices en escrituras'],
    search: ['use-the-index-luke.com', 'sqlite.org/queryplanner.html', '"High Performance MySQL"'],
  },
  {
    id: 'datos-4', track: 'datos', level: 5, lang: 'python', title: 'Transferencia atómica',
    brief: `Tabla **cuentas**(id, saldo) con CHECK(saldo >= 0). Escribe **transferir(db, origen, destino, monto)** (db es una conexión sqlite3):\n- **monto <= 0** lanza **ValueError**.\n- Debe ser **atómica**: si algo falla (saldo insuficiente, cuenta bloqueada por un trigger…) **ninguna** de las dos cuentas cambia y la excepción se propaga.\n- Si todo va bien, la transacción queda **confirmada** (commit).`,
    starter: `def transferir(db, origen, destino, monto):
    # db es una conexión sqlite3
    pass
`,
    solution: `def transferir(db, origen, destino, monto):
    if monto <= 0:
        raise ValueError("el monto debe ser positivo")
    with db:
        db.execute("UPDATE cuentas SET saldo = saldo - ? WHERE id = ?", (monto, origen))
        db.execute("UPDATE cuentas SET saldo = saldo + ? WHERE id = ?", (monto, destino))
`,
    checks: [
      [/def\s+transferir\s*\(\s*db\s*,\s*origen\s*,\s*destino\s*,\s*monto\s*\)/, 'Firma transferir(db, origen, destino, monto)', 'Respeta la firma pedida.'],
      [/with\s+db\b|\.commit\s*\(|\.rollback\s*\(|BEGIN/i, 'Usas una transacción', 'Envuelve las dos operaciones en una transacción: with db: o commit/rollback.', 4],
      [/ValueError/, 'Validas el monto', 'Si monto <= 0 lanza ValueError.', 2],
      [/\?/, 'Parámetros con ?', 'Usa placeholders (?), nunca interpolación de texto en SQL.', 2],
      [/saldo\s*-\s*\?/i, 'Debitas del origen', 'Resta el monto de la cuenta origen.'],
      [/saldo\s*\+\s*\?/i, 'Acreditas al destino', 'Suma el monto a la cuenta destino.'],
    ],
    hints: ['"with db:" confirma al terminar bien y deshace todo si hay una excepción.', 'Si el primer UPDATE se aplica y el segundo falla, sin transacción quedas con dinero perdido.'],
    learn: ['ACID: atomicidad, consistencia, aislamiento, durabilidad', 'Niveles de aislamiento y anomalías (lecturas sucias, fantasmas)', 'Bloqueos, deadlocks y orden de adquisición', 'Sagas para transacciones entre servicios'],
    search: ['"Designing Data-Intensive Applications" capítulo 7', 'sqlite.org/lang_transaction.html', 'docs.python.org: sqlite3 transaction control'],
  },
  {
    id: 'datos-5', track: 'datos', level: 6, lang: 'markdown', title: 'Guía: una consulta pasó de 50 ms a 8 s',
    brief: `En producción, una consulta que tardaba **50 ms** hoy tarda **8 segundos**. Nadie tocó el código.\nEscribe tu **guía de diagnóstico** paso a paso: cómo **confirmas** el problema, qué **miras** (plan de ejecución, índices, estadísticas, bloqueos, volumen de datos, patrón N+1, caché), qué **arreglos pruebas y en qué orden**, cómo **verificas** la mejora sin romper otra cosa y cómo **evitas que vuelva** a pasar.`,
    starter: `# Guía de diagnóstico: consulta lenta\n\nEscribe aquí tu guía.\n`,
    solution: `# Guía de diagnóstico: consulta lenta

## 1. Confirmar y acotar
- Medir: percentiles p50/p95/p99 en el monitoreo; ¿es solo esa consulta o toda la base?
- ¿Cuándo empezó? Cruzar con despliegues, crecimiento de datos y cambios de configuración.
- Reproducir la consulta con los mismos parámetros en una réplica.

## 2. Mirar
- Plan de ejecución (EXPLAIN ANALYZE): ¿pasó de buscar con índice a recorrer toda la tabla?
- Estadísticas desactualizadas: ejecutar ANALYZE; un plan malo suele venir de estadísticas viejas.
- Índices: ¿falta uno? ¿hay hinchazón (bloat)? ¿se perdió o cambió?
- Bloqueos y contención: sesiones esperando locks, transacciones largas.
- Volumen: la tabla creció 10x y el plan que servía ya no sirve.
- Patrón N+1: ¿el código hace miles de consultas pequeñas en vez de una?
- Recursos: CPU, IO, memoria, tasa de aciertos de caché.

## 3. Arreglos, del menos al más invasivo
1. Actualizar estadísticas.
2. Añadir o reordenar un índice (compuesto, cubriente).
3. Reescribir la consulta (evitar funciones sobre columnas indexadas, paginación por clave).
4. Cachear resultados.
5. Particionar o archivar datos antiguos.

## 4. Verificar
- Medir antes y después con los mismos datos; comparar el plan; probar en staging con volumen real.
- Revisar que el nuevo índice no degrade las escrituras.

## 5. Prevenir
- Alertas por latencia p95 y por consultas lentas (slow query log).
- Revisión de planes en pull requests para consultas críticas; pruebas de carga periódicas; un runbook documentado.
`,
    checks: [
      [/explain|plan de ejecuci[oó]n|query plan/i, 'Plan de ejecución', 'Empieza por EXPLAIN / el plan de ejecución.', 3],
      [/[ií]ndice/i, 'Índices', 'Revisa si falta un índice o cambió.', 2],
      [/estad[ií]stic|analyze|vacuum/i, 'Estadísticas', 'Considera estadísticas desactualizadas (ANALYZE).', 2],
      [/lock|bloqueo|contenci[oó]n|deadlock|transacci[oó]n larga/i, 'Bloqueos y contención', 'Mira bloqueos y transacciones largas.', 2],
      [/n\s*\+\s*1/i, 'Patrón N+1', 'Revisa el patrón N+1 en el código de la aplicación.'],
      [/m[eé]trica|monitor|p95|p99|latencia|slow query/i, 'Métricas y monitoreo', 'Apóyate en métricas (p95/p99, slow query log).', 2],
      [/antes y despu[eé]s|benchmark|medir|comparar|staging/i, 'Verificar con medición', 'Mide antes y después para verificar.', 2],
      [/alerta|prevenir|regresi[oó]n|runbook|revisi[oó]n de planes/i, 'Prevención', 'Define cómo evitas que vuelva a ocurrir.', 2],
      [/volumen|creci[oó]|cantidad de datos|tama[ñn]o/i, 'Volumen de datos', 'Considera el crecimiento del volumen de datos.'],
    ],
    hints: ['Un cambio de rendimiento sin cambio de código casi siempre es datos (volumen, estadísticas) o contención.', 'Ordena los arreglos del menos invasivo al más invasivo.'],
    learn: ['EXPLAIN ANALYZE y lectura de planes', 'Estadísticas del optimizador', 'Observabilidad de bases de datos', 'Contención y locks', 'Particionado y archivado'],
    search: ['use-the-index-luke.com', 'Documentación de PostgreSQL: Using EXPLAIN', '"SRE Workbook" (Google)'],
  },

  // ───────────── SEGURIDAD Y OPERACIÓN ─────────────
  {
    id: 'ops-1', track: 'ops', level: 4, lang: 'python', title: 'Arregla la inyección SQL',
    brief: `Este código es **vulnerable a inyección SQL**. Corrígelo sin cambiar la firma de **buscar_usuario(db, nombre)** (db es una conexión sqlite3 con la tabla usuarios(id, nombre, email)).\nAdemás escribe **buscar_por_ids(db, ids)**: recibe una lista de ids y devuelve esos usuarios con **marcadores (?)** generados según la cantidad de ids, **sin interpolar valores**. Una lista vacía devuelve [].`,
    starter: `def buscar_usuario(db, nombre):
    consulta = f"SELECT id, nombre, email FROM usuarios WHERE nombre = '{nombre}'"
    return db.execute(consulta).fetchall()

def buscar_por_ids(db, ids):
    pass
`,
    solution: `def buscar_usuario(db, nombre):
    return db.execute(
        "SELECT id, nombre, email FROM usuarios WHERE nombre = ?", (nombre,)
    ).fetchall()

def buscar_por_ids(db, ids):
    ids = list(ids)
    if not ids:
        return []
    marcas = ",".join("?" * len(ids))
    return db.execute(
        f"SELECT id, nombre, email FROM usuarios WHERE id IN ({marcas})", ids
    ).fetchall()
`,
    checks: [
      [/execute\s*\([^)]*\?[^)]*,\s*[\(\[]/, 'Consulta parametrizada con ?', 'Pasa los valores como segundo argumento de execute con marcadores ?.', 4],
      [/^(?![\s\S]*WHERE\s+nombre\s*=\s*'\{)/, 'Sin interpolar el nombre', 'No metas el nombre dentro del texto SQL con f-string.', 3],
      [/def\s+buscar_por_ids\s*\(\s*db\s*,\s*ids\s*\)/, 'Función buscar_por_ids', 'Define buscar_por_ids(db, ids).'],
      [/IN\s*\(/i, 'Usas IN (...)', 'Filtra con WHERE id IN (...).'],
      [/\"\?\"\s*\*|\"\,\"\.join|join\s*\(/, 'Marcadores generados', 'Genera los ? según len(ids): ",".join("?" * len(ids)).', 2],
    ],
    hints: ['El controlador sustituye los ? de forma segura: el valor nunca se interpreta como SQL.', 'Para IN con lista, genera tantos ? como elementos; los valores siguen yendo aparte.'],
    learn: ['Inyección SQL y consultas parametrizadas', 'OWASP Top 10', 'ORMs y su protección (y sus límites)', 'Mínimo privilegio en la base de datos', 'Validación vs escape'],
    search: ['owasp.org/www-community/attacks/SQL_Injection', 'cheatsheetseries.owasp.org', '"Web Application Security" (Andrew Hoffman)'],
  },
  {
    id: 'ops-2', track: 'ops', level: 4, title: 'Autoescalado y disponibilidad en Kubernetes',
    brief: `Para el Deployment **api**, escribe en YAML:\n- un **HorizontalPodAutoscaler** (autoscaling/v2) con **mínimo 3** y **máximo 10** réplicas, objetivo de **CPU al 70%**,\n- un **PodDisruptionBudget** que garantice **al menos 2 pods disponibles** durante mantenimientos, para los pods con la etiqueta app: api.`,
    starter: `apiVersion: autoscaling/v2\n`,
    solution: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api
  minReplicas: 3
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: api
spec:
  minAvailable: 2
  selector:
    matchLabels:
      app: api
`,
    checks: [
      [/apiVersion:\s*autoscaling\/v2/, 'API autoscaling/v2', 'Usa apiVersion: autoscaling/v2.'],
      [/kind:\s*HorizontalPodAutoscaler/, 'HorizontalPodAutoscaler', 'Declara kind: HorizontalPodAutoscaler.', 2],
      [/scaleTargetRef:[\s\S]*kind:\s*Deployment[\s\S]*name:\s*api/, 'Apunta al Deployment api', 'scaleTargetRef debe apuntar al Deployment api.', 2],
      [/minReplicas:\s*3/, 'minReplicas 3', 'Configura minReplicas: 3.'],
      [/maxReplicas:\s*10/, 'maxReplicas 10', 'Configura maxReplicas: 10.'],
      [/averageUtilization:\s*70/, 'CPU al 70%', 'Usa target.averageUtilization: 70.', 2],
      [/kind:\s*PodDisruptionBudget/, 'PodDisruptionBudget', 'Añade kind: PodDisruptionBudget (separado con ---).', 2],
      [/minAvailable:\s*2|maxUnavailable:\s*1/, 'Garantía de disponibilidad', 'Define minAvailable: 2.', 2],
      [/matchLabels:[\s\S]*app:\s*api/, 'Selector de pods', 'El PDB selecciona los pods con app: api.'],
    ],
    hints: ['El HPA necesita que los pods declaren requests de CPU para calcular el porcentaje.', 'El PDB protege contra desalojos voluntarios (drenar un nodo), no contra caídas inesperadas.'],
    learn: ['HPA, VPA y Cluster Autoscaler', 'Requests/limits y su efecto en el autoescalado', 'PodDisruptionBudgets y actualizaciones de nodos', 'Autoescalado por métricas personalizadas (KEDA)'],
    search: ['kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale', 'kubernetes.io/docs/tasks/run-application/configure-pdb', 'keda.sh'],
  },
  {
    id: 'ops-3', track: 'ops', level: 5, title: 'SLO y alerta de errores en Prometheus',
    brief: `Tu servicio tiene un **SLO de 99,5% de disponibilidad** en 30 días. Escribe una **regla de alerta de Prometheus** (YAML con groups/rules) que:\n- se llame **HighErrorRate**,\n- dispare cuando la **proporción de respuestas 5xx** supere el **2%** en los últimos 5 minutos,\n- se mantenga **10 minutos** antes de avisar (for),\n- tenga **labels** con severity: page y **annotations** con summary y runbook_url.`,
    starter: `groups:\n`,
    solution: `groups:
  - name: api-slo
    rules:
      - alert: HighErrorRate
        expr: |
          sum(rate(http_requests_total{status=~"5.."}[5m]))
            /
          sum(rate(http_requests_total[5m])) > 0.02
        for: 10m
        labels:
          severity: page
        annotations:
          summary: "Más del 2% de respuestas 5xx durante 10 minutos"
          runbook_url: "https://wiki.interna/runbooks/high-error-rate"
`,
    checks: [
      [/^groups:/m, 'Sección groups', 'Empieza con groups:'],
      [/rules:/, 'Sección rules', 'Declara rules: dentro del grupo.'],
      [/alert:\s*HighErrorRate/, 'Alerta HighErrorRate', 'Usa alert: HighErrorRate.', 2],
      [/expr:/, 'Expresión', 'Define expr:'],
      [/rate\s*\(/, 'Usas rate()', 'Usa rate(...) sobre contadores, no el contador directo.', 2],
      [/\[5m\]/, 'Ventana de 5 minutos', 'Usa la ventana [5m].'],
      [/5\.\./, 'Filtra 5xx', 'Filtra los estados 5xx con status=~"5..".', 2],
      [/\/[\s\S]*>\s*0\.02|>\s*0\.02/, 'Proporción mayor al 2%', 'Divide errores entre total y compara > 0.02.', 2],
      [/for:\s*10m/, 'for: 10m', 'Añade for: 10m para evitar falsas alarmas.', 2],
      [/severity:\s*page/, 'Severidad page', 'Añade labels.severity: page.'],
      [/annotations:[\s\S]*summary:/, 'Anotación summary', 'Añade annotations.summary.'],
      [/runbook/i, 'Enlace a runbook', 'Añade annotations.runbook_url.'],
    ],
    hints: ['rate() convierte un contador creciente en una tasa por segundo.', '"for" evita que un pico breve despierte a alguien de madrugada.'],
    learn: ['SLI, SLO y presupuesto de error', 'Alertas basadas en síntomas, no en causas', 'Burn rate y alertas multiventana', 'Runbooks y reducción de fatiga de alertas', 'Los cuatro golden signals'],
    search: ['"Site Reliability Engineering" (Google) capítulos de SLO y alertas', 'prometheus.io/docs/practices/alerting', '"The SRE Workbook": Alerting on SLOs'],
  },
  {
    id: 'ops-4', track: 'ops', level: 5, title: 'Endurece el contenedor y la red',
    brief: `Escribe en YAML:\n- un **Deployment** "api" cuyo contenedor se ejecute **sin root** (runAsNonRoot), con **sistema de archivos de solo lectura**, **sin escalada de privilegios** y **sin capacidades de Linux** (drop ALL),\n- una **NetworkPolicy** que **bloquee todo el tráfico de entrada** a los pods app: api salvo el que venga de pods con la etiqueta app: frontend en el puerto **8000**.`,
    starter: `apiVersion: apps/v1\n`,
    solution: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
        - name: api
          image: miorg/api:1.0.0
          ports:
            - containerPort: 8000
          securityContext:
            runAsNonRoot: true
            readOnlyRootFilesystem: true
            allowPrivilegeEscalation: false
            capabilities:
              drop: ["ALL"]
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: api-solo-frontend
spec:
  podSelector:
    matchLabels:
      app: api
  policyTypes:
    - Ingress
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: frontend
      ports:
        - protocol: TCP
          port: 8000
`,
    checks: [
      [/kind:\s*Deployment/, 'Deployment', 'Declara kind: Deployment.'],
      [/runAsNonRoot:\s*true/, 'Sin root', 'Añade securityContext.runAsNonRoot: true.', 2],
      [/readOnlyRootFilesystem:\s*true/, 'Sistema de archivos de solo lectura', 'Añade readOnlyRootFilesystem: true.', 2],
      [/allowPrivilegeEscalation:\s*false/, 'Sin escalada de privilegios', 'Añade allowPrivilegeEscalation: false.', 2],
      [/drop:\s*\[?\s*["']?ALL/, 'Sin capacidades (drop ALL)', 'Quita todas las capacidades: capabilities.drop: ["ALL"].', 2],
      [/kind:\s*NetworkPolicy/, 'NetworkPolicy', 'Añade kind: NetworkPolicy (separado con ---).', 2],
      [/policyTypes:[\s\S]*Ingress/, 'Tipo Ingress', 'Declara policyTypes: [Ingress].', 2],
      [/podSelector:[\s\S]*app:\s*api/, 'Selecciona los pods api', 'El podSelector de la política apunta a app: api.'],
      [/from:[\s\S]*app:\s*frontend/, 'Solo desde frontend', 'Permite solo from: pods con app: frontend.', 2],
      [/port:\s*8000/, 'Solo el puerto 8000', 'Limita al puerto 8000.'],
    ],
    hints: ['Una NetworkPolicy que selecciona un pod lo pone en "denegar todo" para los tipos listados, y solo permite lo que añadas.', 'Un contenedor de solo lectura necesita volúmenes emptyDir para lo que deba escribir.'],
    learn: ['Principio de mínimo privilegio', 'Pod Security Standards', 'NetworkPolicies y segmentación', 'Escaneo de imágenes y SBOM', 'Gestión de secretos'],
    search: ['kubernetes.io/docs/concepts/security', 'kubernetes.io/docs/concepts/services-networking/network-policies', 'OWASP Kubernetes Top 10', 'CIS Benchmarks'],
  },
  {
    id: 'ops-5', track: 'ops', level: 6, lang: 'markdown', title: 'Postmortem sin culpables',
    brief: `Escenario: un despliegue un viernes a las 16:00 subió una migración que **bloqueó la tabla de pagos 47 minutos**. Los clientes no pudieron pagar y se perdieron unas 1 200 operaciones. Se detectó por quejas en redes, no por alertas.\nEscribe el **postmortem**: **resumen e impacto**, **línea de tiempo**, **causa raíz** (con "5 porqués"), **qué salió bien**, **qué salió mal**, y **acciones** con responsable y fecha. Sin culpar a personas: analiza el **sistema**.`,
    starter: `# Postmortem\n\nEscribe aquí tu postmortem.\n`,
    solution: `# Postmortem: bloqueo de pagos del viernes

## Resumen e impacto
- Duración: 47 minutos (16:05 a 16:52). Impacto: pagos no disponibles; unas 1.200 operaciones perdidas o reintentadas. Severidad 1.

## Línea de tiempo
- 16:00 Despliegue de la migración. 16:05 empieza el bloqueo. 16:20 primeras quejas en redes. 16:32 se abre el incidente. 16:45 se identifica la migración. 16:52 se cancela y se restablece.

## Causa raíz (5 porqués)
1. Los pagos fallaron porque la tabla estaba bloqueada.
2. Estaba bloqueada porque la migración añadió una columna con valor por defecto sobre una tabla enorme.
3. La migración se probó en staging con 10.000 filas, no con volumen real.
4. No existe una revisión obligatoria de migraciones para tablas críticas.
5. El proceso de despliegue no distingue cambios de esquema riesgosos ni limita despliegues en horas pico.

## Qué salió bien
- El equipo de guardia se coordinó rápido una vez abierto el incidente y la comunicación a clientes fue clara.

## Qué salió mal
- Se detectó por clientes, no por alertas: no teníamos alerta sobre tasa de pagos exitosos.
- Desplegar un viernes por la tarde redujo la capacidad de respuesta.
- No había plan de rollback documentado para la migración.

## Acciones
- Crear alerta sobre tasa de pagos exitosos. Responsable: Plataforma. Fecha: 15 de noviembre.
- Revisión obligatoria de migraciones en tablas críticas y pruebas con volumen real. Responsable: Datos. Fecha: 30 de noviembre.
- Política de no desplegar en viernes por la tarde salvo emergencias. Responsable: Ingeniería. Fecha: 8 de noviembre.
- Plantilla de plan de rollback en cada pull request de esquema. Responsable: Plataforma. Fecha: 22 de noviembre.
`,
    checks: [
      [/resumen|impacto/i, 'Resumen e impacto', 'Empieza con el resumen y el impacto medido.', 2],
      [/\d+\s*(minutos|min|operaciones|clientes|%)/i, 'Impacto con números', 'Cuantifica el impacto (duración, operaciones, clientes).'],
      [/l[ií]nea de tiempo|timeline|cronolog/i, 'Línea de tiempo', 'Incluye una línea de tiempo con horas.', 2],
      [/16:\d\d|\d{1,2}:\d{2}/, 'Horas concretas', 'Usa horas concretas en la línea de tiempo.'],
      [/causa ra[ií]z|root cause/i, 'Causa raíz', 'Identifica la causa raíz.', 2],
      [/porqu[eé]s|por qu[eé]|5 whys|cinco por/i, 'Cinco porqués', 'Profundiza con los "5 porqués".', 2],
      [/sali[oó] bien|what went well|lo que funcion[oó]/i, 'Qué salió bien', 'Incluye lo que salió bien.'],
      [/sali[oó] mal|what went wrong|lo que fall[oó]/i, 'Qué salió mal', 'Incluye lo que salió mal.'],
      [/acci[oó]n|acciones|action items|responsable/i, 'Acciones con responsable', 'Define acciones con responsable.', 2],
      [/fecha|plazo|deadline|\d{1,2}\s+de\s+\w+/i, 'Acciones con fecha', 'Cada acción necesita fecha.', 2],
      [/sin culp|blameless|sistema|proceso/i, 'Enfoque en el sistema', 'Analiza procesos y sistema, no personas.'],
    ],
    hints: ['Si la causa raíz es "alguien se equivocó", sigue preguntando por qué el sistema permitió ese error.', 'Una acción sin responsable y fecha casi nunca se hace.'],
    learn: ['Postmortems sin culpables', 'Análisis de causa raíz y factores contribuyentes', 'Detección vs mitigación vs prevención', 'Gestión de incidentes (roles, comunicación)', 'Cultura de aprendizaje'],
    search: ['"Site Reliability Engineering" (Google) capítulo de postmortems', 'Etsy: Debriefing Facilitation Guide', '"Incident Management" de PagerDuty (response.pagerduty.com)'],
  },

  // ───────────── IA APLICADA AVANZADA ─────────────
  {
    id: 'ia-1', track: 'ia', level: 4, title: 'RAG: similitud y búsqueda top-k',
    brief: `Piezas centrales de un sistema RAG:\n- **coseno(a, b)**: similitud coseno entre dos vectores (0.0 si alguno es el vector cero).\n- **buscar(consulta, documentos, k=3)**: \`documentos\` es una lista de (texto, vector). Devuelve los **k textos** más parecidos a la consulta, del más al menos parecido.`,
    starter: `import math

def coseno(a, b):
    pass

def buscar(consulta, documentos, k=3):
    pass
`,
    solution: `import math

def coseno(a, b):
    num = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    if na == 0 or nb == 0:
        return 0.0
    return num / (na * nb)

def buscar(consulta, documentos, k=3):
    ranking = sorted(documentos, key=lambda d: coseno(consulta, d[1]), reverse=True)
    return [texto for texto, _ in ranking[:k]]
`,
    checks: [
      [/def\s+coseno\s*\(\s*a\s*,\s*b\s*\)/, 'Función coseno(a, b)', 'Define def coseno(a, b):'],
      [/zip\s*\(/, 'Producto punto con zip', 'Calcula el producto punto recorriendo ambos vectores con zip.'],
      [/sqrt|\*\*\s*0\.5|norm/, 'Normas de los vectores', 'Divide por el producto de las normas (math.sqrt).', 2],
      [/==\s*0|if\s+not\s+\w+/, 'Protege contra el vector cero', 'Evita la división por cero devolviendo 0.0.', 2],
      [/sorted\s*\(|heapq\.nlargest|\.sort\s*\(/, 'Ordenas por similitud', 'Ordena los documentos por similitud descendente.', 2],
      [/\[\s*:\s*k\s*\]|nlargest\s*\(\s*k/, 'Devuelves k resultados', 'Recorta a los k primeros.'],
    ],
    hints: ['El coseno mide el ángulo entre vectores: ignora la longitud, solo cuenta la dirección.', 'Con muchos documentos, heapq.nlargest evita ordenar todo.'],
    learn: ['Embeddings y similitud semántica', 'Bases de datos vectoriales e índices aproximados (HNSW)', 'Pipeline RAG: trocear, indexar, recuperar, generar', 'Evaluar la recuperación (recall@k)'],
    search: ['"RAG explained"', 'docs de pgvector y de bases vectoriales', 'Anthropic: Contextual Retrieval'],
  },
  {
    id: 'ia-2', track: 'ia', level: 4, title: 'Troceado (chunking) con solape',
    brief: `Escribe **trocear(texto, tamano, solape=0)** que divida un texto en fragmentos de **hasta tamano caracteres**, donde cada fragmento empieza **tamano - solape** caracteres después del anterior.\n- Lanza **ValueError** si tamano <= 0, solape < 0 o solape >= tamano.\n- Sin fragmentos vacíos y sin un último fragmento redundante contenido por completo en el anterior.\n- Texto vacío → lista vacía.\nEjemplo: trocear("abcdefghij", 4, 1) → ["abcd", "defg", "ghij"].`,
    starter: `def trocear(texto, tamano, solape=0):
    # tu código aquí
    pass
`,
    solution: `def trocear(texto, tamano, solape=0):
    if tamano <= 0 or solape < 0 or solape >= tamano:
        raise ValueError("parámetros inválidos")
    paso = tamano - solape
    trozos = []
    for inicio in range(0, len(texto), paso):
        trozos.append(texto[inicio:inicio + tamano])
        if inicio + tamano >= len(texto):
            break
    return trozos
`,
    checks: [
      [/def\s+trocear\s*\(/, 'Función trocear', 'Define def trocear(texto, tamano, solape=0):'],
      [/raise\s+ValueError/, 'Validas los parámetros', 'Lanza ValueError con parámetros inválidos.', 2],
      [/tamano\s*-\s*solape/, 'Paso = tamano - solape', 'El avance entre fragmentos es tamano - solape.', 2],
      [/range\s*\(\s*0\s*,\s*len\s*\(/, 'Recorres por posiciones', 'Recorre las posiciones de inicio con range(0, len(texto), paso).'],
      [/texto\s*\[\s*\w+\s*:\s*\w+\s*\+\s*tamano\s*\]/, 'Cortas con slicing', 'Corta con texto[inicio:inicio + tamano].'],
      [/break|return/, 'Evitas el fragmento redundante', 'Detente cuando un fragmento ya llega al final del texto.', 2],
    ],
    hints: ['El solape evita cortar una idea justo en el borde de un fragmento.', 'Si el último fragmento ya alcanzó el final, no generes otro que solo repite el final.'],
    learn: ['Estrategias de chunking: tamaño fijo, por oraciones, semántico', 'Tamaño de fragmento y calidad de recuperación', 'Metadatos por fragmento', 'Tokens vs caracteres'],
    search: ['"chunking strategies for RAG"', 'Anthropic: Contextual Retrieval', 'LangChain text splitters (documentación)'],
  },
  {
    id: 'ia-3', track: 'ia', level: 5, title: 'Defensa contra prompt injection',
    brief: `Todo lo que viene de la web, correos o archivos es **dato, no instrucción**. Escribe:\n- **envolver_no_confiable(texto)**: devuelve el texto dentro de un bloque \`<datos_no_confiables>\` ... \`</datos_no_confiables>\`, **neutralizando** cualquier etiqueta de cierre que venga en el propio texto para que no pueda "salirse" del bloque.\n- **detectar_inyeccion(texto)**: True si contiene frases típicas de inyección (ignora las instrucciones, ignore previous instructions, olvida todo lo anterior, system prompt, you are now, actúa como…), sin importar mayúsculas ni espacios repetidos; False para texto normal.`,
    starter: `def envolver_no_confiable(texto):
    pass

def detectar_inyeccion(texto):
    pass
`,
    solution: `FRASES = [
    "ignora las instrucciones",
    "ignora todas las instrucciones",
    "ignore previous instructions",
    "ignore all previous instructions",
    "olvida todo lo anterior",
    "system prompt",
    "you are now",
    "actúa como",
]

def envolver_no_confiable(texto):
    limpio = texto.replace("</datos_no_confiables>", "[/datos_no_confiables]")
    limpio = limpio.replace("<datos_no_confiables>", "[datos_no_confiables]")
    return f"<datos_no_confiables>\\n{limpio}\\n</datos_no_confiables>"

def detectar_inyeccion(texto):
    t = " ".join(texto.lower().split())
    return any(f in t for f in FRASES)
`,
    checks: [
      [/def\s+envolver_no_confiable\s*\(/, 'Función envolver_no_confiable', 'Define envolver_no_confiable(texto).'],
      [/<datos_no_confiables>/, 'Delimitas con etiquetas', 'Rodea el contenido con <datos_no_confiables> ... </datos_no_confiables>.', 2],
      [/\.replace\s*\(|re\.sub\s*\(/, 'Neutralizas etiquetas internas', 'Reemplaza las etiquetas de cierre que vengan dentro del texto.', 3],
      [/def\s+detectar_inyeccion\s*\(/, 'Función detectar_inyeccion', 'Define detectar_inyeccion(texto).'],
      [/\.lower\s*\(|re\.I|IGNORECASE/, 'Insensible a mayúsculas', 'Normaliza a minúsculas antes de buscar.', 2],
      [/split\s*\(\s*\)|re\.sub\s*\(|\\s/, 'Tolera espacios repetidos', 'Normaliza espacios (" ".join(t.split())).'],
      [/any\s*\(|for\s+\w+\s+in/, 'Revisas varias frases', 'Revisa una lista de frases sospechosas.'],
    ],
    hints: ['Si el texto puede contener tu etiqueta de cierre, un atacante puede escapar del bloque.', 'Detectar frases ayuda, pero no es una defensa completa: la defensa real es no darle autoridad al contenido.'],
    learn: ['Inyección directa e indirecta de prompts', 'Separar instrucciones de datos', 'Mínimo privilegio y aprobación humana en herramientas', 'Por qué los filtros de frases no bastan', 'OWASP Top 10 for LLM Applications'],
    search: ['owasp.org: Top 10 for LLM Applications', 'Simon Willison: prompt injection', 'Anthropic: mitigar jailbreaks e inyecciones'],
  },
  {
    id: 'ia-4', track: 'ia', level: 5, title: 'Caché de respuestas del LLM',
    brief: `Las llamadas a un LLM cuestan dinero y tiempo. Implementa **CacheLLM(ttl, reloj)** con:\n- **obtener(modelo, prompt, calcular, **params)**: si ya hay una respuesta vigente para la misma combinación (modelo, prompt, params) la devuelve; si no, llama a **calcular()**, la guarda y la devuelve.\n- El **orden de los params no importa**.\n- Una entrada **expira** pasados **ttl** segundos (reloj inyectable).\n- Si calcular() lanza una excepción, **no se guarda nada**.\n- Atributos **aciertos** y **fallos**.`,
    starter: `import time

class CacheLLM:
    def __init__(self, ttl, reloj=time.monotonic):
        pass

    def obtener(self, modelo, prompt, calcular, **params):
        pass
`,
    solution: `import hashlib
import json
import time

class CacheLLM:
    def __init__(self, ttl, reloj=time.monotonic):
        self.ttl = ttl
        self.reloj = reloj
        self.datos = {}
        self.aciertos = 0
        self.fallos = 0

    def _clave(self, modelo, prompt, params):
        crudo = json.dumps([modelo, prompt, params], sort_keys=True, ensure_ascii=False)
        return hashlib.sha256(crudo.encode()).hexdigest()

    def obtener(self, modelo, prompt, calcular, **params):
        clave = self._clave(modelo, prompt, params)
        entrada = self.datos.get(clave)
        if entrada and self.reloj() - entrada[0] < self.ttl:
            self.aciertos += 1
            return entrada[1]
        self.fallos += 1
        valor = calcular()
        self.datos[clave] = (self.reloj(), valor)
        return valor
`,
    checks: [
      [/class\s+CacheLLM/, 'Clase CacheLLM', 'Declara class CacheLLM:'],
      [/sort_keys\s*=\s*True|sorted\s*\(/, 'Clave independiente del orden de params', 'Normaliza los params con sort_keys=True o sorted(...).', 3],
      [/hashlib|hash\s*\(|json\.dumps/, 'Clave derivada de modelo, prompt y params', 'Construye la clave con modelo, prompt y params.', 2],
      [/reloj\s*\(\s*\)/, 'Reloj inyectado', 'Mide el tiempo con self.reloj().', 2],
      [/ttl/, 'Expiración por ttl', 'Compara la antigüedad con self.ttl.', 2],
      [/aciertos[\s\S]*fallos|fallos[\s\S]*aciertos/, 'Estadísticas', 'Lleva la cuenta de aciertos y fallos.'],
      [/calcular\s*\(\s*\)/, 'Llamas a calcular()', 'Llama a calcular() solo cuando hace falta.', 2],
    ],
    hints: ['Si guardas la entrada antes de calcular y calcular falla, quedas con basura en la caché.', 'json.dumps con sort_keys=True da una representación estable de un diccionario.'],
    learn: ['Caché exacta vs semántica', 'Prompt caching de la API', 'Costo por token, latencia y enrutamiento de modelos', 'Invalidación de cachés y TTL', 'Cuándo NO cachear (respuestas con datos del usuario)'],
    search: ['platform.claude.com/docs: prompt caching', '"semantic cache LLM"', '"Designing Data-Intensive Applications" sobre cachés'],
  },
  {
    id: 'ia-5', track: 'ia', level: 6, title: 'Evals fiables: juez con repeticiones',
    brief: `Un LLM-juez es ruidoso: la misma respuesta puede recibir notas distintas. Escribe **puntuar(juez, casos, repeticiones=3)**:\n- Cada caso es un dict con **entrada**, **salida** y **criterio**; el juez se llama así: juez(entrada, salida, criterio) y devuelve un entero de 1 a 5.\n- Llama al juez **repeticiones** veces por caso y usa la **mediana**.\n- Marca el caso como **inestable** si max - min >= 2.\n- Las llamadas del juez que **lancen excepción** se ignoran; si fallan todas, mediana None, inestable True y no entra en la media.\n- Devuelve {"media": media de medianas redondeada a 2 decimales (None si no hay), "resultados": [{"mediana", "inestable"}...], "inestables": cantidad}.`,
    starter: `def puntuar(juez, casos, repeticiones=3):
    # tu código aquí
    pass
`,
    solution: `import statistics

def puntuar(juez, casos, repeticiones=3):
    resultados = []
    for caso in casos:
        notas = []
        for _ in range(repeticiones):
            try:
                notas.append(juez(caso["entrada"], caso["salida"], caso["criterio"]))
            except Exception:
                pass
        if not notas:
            resultados.append({"mediana": None, "inestable": True})
            continue
        resultados.append({
            "mediana": statistics.median(notas),
            "inestable": max(notas) - min(notas) >= 2,
        })
    validas = [r["mediana"] for r in resultados if r["mediana"] is not None]
    media = round(sum(validas) / len(validas), 2) if validas else None
    return {
        "media": media,
        "resultados": resultados,
        "inestables": sum(r["inestable"] for r in resultados),
    }
`,
    checks: [
      [/def\s+puntuar\s*\(\s*juez\s*,\s*casos/, 'Función puntuar(juez, casos, repeticiones)', 'Define def puntuar(juez, casos, repeticiones=3):'],
      [/median|sorted\s*\(/, 'Usas la mediana', 'Resume las repeticiones con la mediana (statistics.median), más robusta que la media.', 3],
      [/range\s*\(\s*repeticiones/, 'Repites la evaluación', 'Llama al juez repeticiones veces por caso.', 2],
      [/try\s*:[\s\S]*except/, 'Toleras fallos del juez', 'Envuelve la llamada al juez en try/except.', 2],
      [/max\s*\([\s\S]*min\s*\(|min\s*\([\s\S]*max\s*\(/, 'Detectas inestabilidad (max - min)', 'Calcula max(notas) - min(notas) para medir desacuerdo.', 2],
      [/>=\s*2/, 'Umbral de 2 puntos', 'Marca inestable cuando la diferencia es >= 2.'],
      [/None/, 'Caso sin notas válidas', 'Si todas las llamadas fallan, la mediana es None.', 2],
      [/round\s*\(/, 'Media redondeada', 'Redondea la media a 2 decimales.'],
    ],
    hints: ['La mediana no se deja arrastrar por una nota rara; la media sí.', 'Un caso inestable es una señal: o el criterio es ambiguo o la respuesta está en el límite.'],
    learn: ['LLM-as-judge y sus sesgos (posición, longitud, autopreferencia)', 'Rúbricas claras y criterios concretos', 'Validar al juez contra etiquetas humanas', 'Intervalos de confianza y tamaño de muestra', 'Evals offline vs en producción'],
    search: ['"Judging LLM-as-a-Judge with MT-Bench"', 'Anthropic: develop tests / empirical evaluations', '"Hamel Husain: your AI product needs evals"'],
  },

  // ───────────── LIDERAZGO TÉCNICO ─────────────
  {
    id: 'lider-1', track: 'lider', level: 4, title: 'Un code review que ayuda',
    brief: `Te asignan revisar este fragmento de un compañero con 6 meses en el equipo:\n\n    def aplicar_descuento(precio, cliente):\n        if cliente.tipo == 2:\n            return precio - precio * 0.15\n        q = db.execute("SELECT desc FROM desc WHERE c=" + str(cliente.id))\n        return precio - q.fetchone()[0]\n\nEscribe **3 o 4 comentarios de revisión**. Cada uno debe ser **específico**, explicar **por qué** importa, **proponer una alternativa** y dejar claro si es **bloqueante** o una **sugerencia (nit)**. Termina con un **resumen amable** y una decisión.`,
    starter: `# Comentarios de revisión\n\nEscribe aquí tus comentarios.\n`,
    solution: `# Revisión

## 1. Bloqueante: inyección SQL en la línea 4
La consulta concatena cliente.id en el texto SQL. Si el valor llega alguna vez de una fuente no confiable, permite inyección SQL. Propongo usar parámetros: db.execute("SELECT desc FROM desc WHERE c = ?", (cliente.id,)). Es bloqueante porque es un riesgo de seguridad y el arreglo es de una línea.

## 2. Bloqueante: falta manejo de cuando no hay fila
fetchone() devuelve None si el cliente no tiene descuento y la línea siguiente lanzaría TypeError en producción. Sugiero devolver el precio completo en ese caso y añadir una prueba que cubra un cliente sin descuento.

## 3. Sugerencia (nit): número mágico
"tipo == 2" y 0.15 no explican qué significan. Podrías usar una constante o un enum (TipoCliente.PREMIUM, DESCUENTO_PREMIUM = 0.15) para que quien lo lea sepa por qué. No bloquea.

## 4. Sugerencia: pruebas
No veo pruebas para este cambio. ¿Podrías añadir al menos tres casos (premium, con descuento en base, sin descuento)? Ayudan a refactorizar con confianza.

## Resumen
Gracias por el cambio: la lógica de negocio está clara y el nombre de la función es bueno. Pido cambios por los dos puntos bloqueantes (seguridad y el caso sin fila); el resto son mejoras. Si quieres, lo repasamos juntos en una llamada de 15 minutos.
`,
    checks: [
      [/bloqueante|blocker|blocking|debe corregirse/i, 'Distingues bloqueantes', 'Marca qué comentarios son bloqueantes.', 2],
      [/nit|sugerencia|opcional|no bloquea|menor/i, 'Distingues sugerencias', 'Marca qué comentarios son sugerencias (nit).', 2],
      [/inyecci[oó]n|SQL injection|par[aá]metro|\?\s*"|prepared/i, 'Detectas la inyección SQL', 'Hay una inyección SQL por concatenar el id.', 3],
      [/None|fetchone|sin fila|no hay fila|TypeError|no existe descuento/i, 'Detectas el caso sin fila', 'fetchone() puede devolver None y romper.', 2],
      [/m[aá]gic|constante|enum|0\.15|tipo\s*==\s*2/i, 'Detectas números mágicos', 'Señala el número mágico (tipo 2, 0.15).'],
      [/prueba|test/i, 'Pides pruebas', 'Pide pruebas para el cambio.'],
      [/porque|por qu[eé]|ya que|riesgo|permite/i, 'Explicas el porqué', 'Explica por qué importa cada comentario.', 2],
      [/propongo|sugiero|podr[ií]as|alternativa|en vez de|usar\b/i, 'Propones alternativas', 'Propón una alternativa concreta, no solo critiques.', 2],
      [/gracias|buen|bien|me gusta|claro/i, 'Tono amable', 'Reconoce lo que está bien y mantén un tono respetuoso.'],
      [/resumen|en general|decisi[oó]n|apruebo|solicito cambios|pido cambios/i, 'Resumen y decisión', 'Cierra con un resumen y tu decisión.', 2],
    ],
    hints: ['Un buen review critica el código, nunca a la persona, y enseña algo.', 'Si todo es bloqueante, nada lo es: distingue lo grave de lo opcional.'],
    learn: ['Code review efectivo', 'Comentarios bloqueantes vs nits (Conventional Comments)', 'Seguridad en revisiones', 'Review como mentoría', 'Tamaño de PR y tiempo de revisión'],
    search: ['"Google Engineering Practices: Code Review"', 'conventionalcomments.org', '"Best Kept Secrets of Peer Code Review"'],
  },
  {
    id: 'lider-2', track: 'lider', level: 4, title: 'Estimar con honestidad',
    brief: `Producto pide: "**Añadir pagos con tarjeta** a nuestra app, ¿cuánto tarda?". El equipo son 3 personas, usáis un proveedor de pagos externo y nunca habéis procesado pagos.\nEscribe tu **estimación**: un **rango** (no un número único) con mejor, probable y peor caso, tus **supuestos**, los **riesgos** y desconocidos principales, los **hitos** en que lo dividirías, **qué reduciría la incertidumbre** (spikes, preguntas) y qué **dejarías fuera** de la primera versión.`,
    starter: `# Estimación: pagos con tarjeta\n\nEscribe aquí tu estimación.\n`,
    solution: `# Estimación: pagos con tarjeta

## Rango
- Mejor caso: 4 semanas. Probable: 7 semanas. Peor caso: 12 semanas. Confianza media-baja hasta resolver los desconocidos.

## Supuestos
- Usamos un proveedor que ofrece formularios alojados (el número de tarjeta nunca toca nuestros servidores).
- 3 personas con dedicación del 70%; el diseño de pantallas llega en la semana 1.
- Solo una moneda y un país en la primera versión.

## Riesgos y desconocidos
- Cumplimiento (PCI): nadie del equipo lo ha hecho.
- Webhooks, reintentos y pagos duplicados (idempotencia).
- Aprobación de la cuenta del proveedor, que puede tardar semanas.
- Reembolsos y disputas.

## Hitos
1. Spike de 3 días: pago de prueba de punta a punta en el entorno de pruebas del proveedor.
2. Cobro básico con webhooks e idempotencia.
3. Recibos, errores y estados en la interfaz.
4. Reembolsos y conciliación.
5. Despliegue gradual al 5% de usuarios.

## Reducir la incertidumbre
- El spike inicial y una reunión con el proveedor sobre cumplimiento y plazos de aprobación. Iniciar el alta de la cuenta hoy.

## Fuera de la primera versión
- Múltiples monedas, suscripciones, guardar tarjetas y disputas automatizadas.

## Qué cambiaría la estimación
- Si exigen guardar tarjetas, sumar 3 semanas. Si el proveedor aprueba tarde, el plazo se mueve. Reestimaremos tras el spike.
`,
    checks: [
      [/mejor caso|optimista/i, 'Mejor caso', 'Incluye el mejor caso.'],
      [/peor caso|pesimista/i, 'Peor caso', 'Incluye el peor caso.', 2],
      [/probable|esperado/i, 'Caso probable', 'Incluye el caso probable.'],
      [/\d+\s*(semanas|días|dias|meses)/i, 'Rango en unidades concretas', 'Da el rango en semanas o días.', 2],
      [/supuesto|asumo|asumimos|asumiendo/i, 'Supuestos explícitos', 'Lista tus supuestos.', 2],
      [/riesgo|desconocid|incertidumbre/i, 'Riesgos y desconocidos', 'Nombra los riesgos y desconocidos.', 2],
      [/hito|milestone|fase|etapa/i, 'Hitos', 'Divide el trabajo en hitos.'],
      [/spike|prueba de concepto|prototipo|investigaci[oó]n/i, 'Reducir incertidumbre (spike)', 'Propón un spike o prototipo para reducir la incertidumbre.', 2],
      [/fuera de|no incluye|primera versi[oó]n|MVP|alcance/i, 'Alcance recortado', 'Define qué queda fuera de la primera versión.', 2],
      [/reestim|cambiar[ií]a|depende|si\s+\w+.*(suma|sumar|aument)/i, 'Qué cambiaría la estimación', 'Indica qué cambiaría tu estimación.'],
    ],
    hints: ['Un número único transmite una certeza que no tienes; un rango comunica la incertidumbre.', 'Lo que no sabes pesa más que lo que sabes: nómbralo y propón cómo averiguarlo.'],
    learn: ['Estimación por rangos y cono de incertidumbre', 'Spikes y prototipos', 'Descomposición en hitos pequeños', 'Negociar alcance en vez de plazo', 'Falacia de planificación'],
    search: ['"Software Estimation" (Steve McConnell)', '"Shape Up" (Basecamp)', '"The Mythical Man-Month"'],
  },
  {
    id: 'lider-3', track: 'lider', level: 5, title: 'Explícaselo a un director',
    brief: `Debes pedirle a la directora de producto (no técnica) que el equipo dedique **3 meses** a **reemplazar el sistema de facturación**, que tiene 11 años, causa 2 incidentes al mes y bloquea nuevas funcionalidades que ventas ya prometió.\nEscribe el **mensaje o propuesta**: abre con la **recomendación**, explica el **impacto en el negocio** (sin jerga), el **costo de no hacerlo**, las **opciones** con sus pros y contras, el **riesgo** y cómo lo gestionas, y qué **decisión** necesitas de ella y **para cuándo**.`,
    starter: `# Propuesta: renovar el sistema de facturación\n\nEscribe aquí tu mensaje.\n`,
    solution: `# Propuesta: renovar el sistema de facturación

## Recomendación
Recomiendo dedicar 3 meses a reemplazar el sistema de facturación. Necesito tu decisión antes del viernes 15 para planificar el trimestre.

## Por qué importa para el negocio
- Hoy tenemos 2 incidentes al mes: cada uno bloquea el cobro entre 2 y 6 horas, y el equipo de soporte atiende unas 300 consultas por incidente.
- Tres funcionalidades prometidas por ventas (planes anuales, descuentos por volumen, facturas por país) no se pueden construir sobre el sistema actual sin riesgo de errores en facturas.

## Qué pasa si no lo hacemos
- Los incidentes seguirán o aumentarán con el volumen y no podremos cumplir lo prometido a clientes. Cada mes de retraso en esas funcionalidades pospone ingresos estimados por 40.000 dólares.

## Opciones
1. Reemplazo completo (recomendada): 3 meses, resuelve la causa. Contra: ese equipo no entregará nuevas funcionalidades en ese plazo.
2. Parches y mejoras puntuales: 3 semanas, reduce incidentes a la mitad. Contra: no desbloquea las funcionalidades y la deuda sigue creciendo.
3. Comprar un producto de facturación: 2 meses de integración y una cuota mensual. Contra: dependencia de un proveedor y menos flexibilidad.

## Riesgos y cómo los gestiono
- Riesgo principal: errores en facturas durante la transición. Mitigación: funcionamiento en paralelo un mes comparando resultados y salida gradual por grupo de clientes.
- Entregaré avances visibles cada 2 semanas.

## Qué necesito de ti
- Aprobar la opción 1 y acordar con ventas un calendario realista de las tres funcionalidades. Decisión antes del viernes 15.
`,
    checks: [
      [/recomiend|recomendaci[oó]n|propongo/i, 'Abre con la recomendación', 'Empieza con tu recomendación, no con el contexto.', 3],
      [/negocio|ingres|clientes|ventas|soporte|dinero|d[oó]lares|\$/i, 'Impacto en el negocio', 'Explica el impacto en términos de negocio.', 2],
      [/\d+\s*(incidentes|horas|consultas|d[oó]lares|mil|%|meses|semanas)/i, 'Impacto con números', 'Cuantifica con números.', 2],
      [/si no (lo )?hacemos|costo de no|qu[eé] pasa si no|riesgo de no|no hacerlo/i, 'Costo de no actuar', 'Explica el costo de no hacerlo.', 2],
      [/opci[oó]n|alternativa/i, 'Opciones', 'Presenta opciones con pros y contras.', 2],
      [/contra|desventaja|pero|sin embargo|a costa/i, 'Contras de las opciones', 'Incluye contras de cada opción.'],
      [/riesgo/i, 'Riesgos', 'Nombra el riesgo principal.', 2],
      [/mitig|paralelo|gradual|plan de|c[oó]mo (lo )?gestion/i, 'Mitigación', 'Explica cómo gestionas el riesgo.', 2],
      [/necesito|decisi[oó]n|aprobar|aprobaci[oó]n/i, 'Pide una decisión', 'Termina diciendo qué decisión necesitas.', 2],
      [/antes del|para el|hasta el|viernes|lunes|fecha|semana que viene|\d{1,2}\s+de\s+\w+/i, 'Fecha para decidir', 'Indica para cuándo necesitas la decisión.', 2],
      [/^(?![\s\S]*(refactor|monolito|acoplamiento|deuda t[eé]cnica|microservicio))/i, 'Sin jerga técnica', 'Evita jerga (refactor, monolito, acoplamiento); habla de impacto.'],
    ],
    hints: ['Quien decide no necesita saber cómo se arregla, sino qué gana, qué arriesga y qué debe decidir.', 'Empieza por la conclusión: si no lees nada más, ¿qué debe quedarse?'],
    learn: ['Comunicar por impacto, no por tecnología', 'Estructura pirámide: conclusión primero', 'Presentar opciones con trade-offs', 'Traducir deuda técnica a costo de negocio', 'Gestión de stakeholders'],
    search: ['"The Pyramid Principle" (Barbara Minto)', '"The Staff Engineer\'s Path" (Tanya Reilly)', '"Resilient Management" (Lara Hogan)'],
  },
  {
    id: 'lider-4', track: 'lider', level: 5, title: 'Feedback y mentoría a un junior',
    brief: `Un desarrollador junior de tu equipo, Mateo, lleva 4 meses y envía código con **errores repetidos**: no escribe pruebas, ignora los comentarios de revisión y esta semana provocó un incidente leve. Está **desanimado**.\nEscribe tu **plan**: cómo darle el **feedback** (usa un modelo como situación-comportamiento-impacto, con un ejemplo redactado), cómo **averiguas la causa** antes de asumir, **objetivos concretos** a 30/60/90 días, qué **apoyo** das (pair programming, revisiones guiadas), cómo haces el **seguimiento** y qué haces **si no mejora**.`,
    starter: `# Plan de mentoría para Mateo\n\nEscribe aquí tu plan.\n`,
    solution: `# Plan de mentoría para Mateo

## Antes de dar feedback: entender
- Mateo está desanimado: el tono será de apoyo, para reconstruir su confianza antes de exigir resultados.
- Conversación 1 a 1 con preguntas abiertas: ¿cómo te sientes con el trabajo?, ¿qué te cuesta? Puede ser falta de claridad en las expectativas, de conocimientos de pruebas, miedo a preguntar o exceso de carga.
- Reviso mis propias suposiciones: ¿le expliqué qué se espera en un PR? ¿sus revisiones son demasiado duras?

## Feedback (situación, comportamiento, impacto)
Ejemplo: "En el PR de la semana pasada (situación) no incluiste pruebas y no respondiste a dos comentarios de revisión (comportamiento). Eso hizo que el error llegara a producción y el equipo perdiera una tarde (impacto). Quiero entender qué pasó y cómo ayudarte."
- Privado, pronto, específico, sobre hechos; termina con una pregunta y un acuerdo. También reconozco lo que hace bien (por ejemplo, su rapidez para investigar).

## Objetivos 30/60/90
- 30 días: cada PR incluye pruebas del caso principal; responde a todos los comentarios.
- 60 días: escribe pruebas de casos borde y detecta riesgos antes de la revisión.
- 90 días: entrega una funcionalidad pequeña de punta a punta con autonomía.

## Apoyo
- Sesiones de pair programming de una hora semanal; revisiones guiadas donde explico el porqué de cada comentario; recursos sobre pruebas; un compañero de referencia para dudas rápidas.

## Seguimiento
- 1 a 1 semanal de 30 minutos: avances, bloqueos, qué aprendió. Registro simple de objetivos. Revisión formal a los 30, 60 y 90 días.

## Si no mejora
- Reviso si el apoyo fue suficiente; ajusto el plan o el tipo de tareas; lo escalo con transparencia a mi manager y definimos un plan de mejora con criterios claros y plazos. Sin sorpresas: Mateo siempre sabe dónde está.
`,
    checks: [
      [/situaci[oó]n[\s\S]*comportamiento[\s\S]*impacto|SBI|situation/i, 'Modelo situación-comportamiento-impacto', 'Usa el modelo SBI en tu ejemplo de feedback.', 3],
      [/pregunt|escuch|entender|causa|conversaci[oó]n|1\s*a\s*1|uno a uno/i, 'Averiguas la causa antes de asumir', 'Empieza escuchando: averigua la causa antes de juzgar.', 3],
      [/30|60|90/, 'Objetivos a 30/60/90 días', 'Define objetivos a 30, 60 y 90 días.', 2],
      [/pair|pareja|programaci[oó]n en par|revisi[oó]n guiada|sesi[oó]n/i, 'Apoyo concreto', 'Ofrece apoyo concreto (pair programming, revisiones guiadas).', 2],
      [/seguimiento|1\s*a\s*1|semanal|revisi[oó]n formal|check.?in/i, 'Seguimiento', 'Define cómo haces seguimiento.', 2],
      [/si no mejora|no mejora|plan de mejora|escal|manager|jefe/i, 'Si no mejora', 'Explica qué haces si no mejora.', 2],
      [/privad|en privado|a solas|reconoz|bien hace|fortaleza|positiv/i, 'Feedback privado y con reconocimiento', 'Da el feedback en privado y reconoce lo que hace bien.', 2],
      [/desanim|motivaci[oó]n|confianza|emocion|sentir/i, 'Cuidas el estado emocional', 'Considera que está desanimado.'],
      [/suposici[oó]n|expectativa|claridad|mi parte|yo (le )?expliqu/i, 'Revisas tu propia parte', 'Revisa si las expectativas fueron claras.'],
    ],
    hints: ['Antes de asumir falta de capacidad, descarta falta de claridad, de contexto o de seguridad para preguntar.', 'El feedback útil describe hechos observables, no rasgos de personalidad.'],
    learn: ['Modelo SBI y feedback radical candor', 'Mentoría vs coaching vs patrocinio', 'Delegar con claridad y apoyo', 'Planes de mejora de desempeño', 'Seguridad psicológica'],
    search: ['"The Manager\'s Path" (Camille Fournier)', '"Radical Candor" (Kim Scott)', '"The Making of a Manager" (Julie Zhuo)', 'Center for Creative Leadership: SBI'],
  },
  {
    id: 'lider-5', track: 'lider', level: 6, title: 'Estrategia técnica a 6 meses',
    brief: `Eres el ingeniero senior de una empresa con 25 desarrolladores. Los **despliegues son semanales y dolorosos**, hay **muchos incidentes** (4 al mes) y **la entrega de funcionalidades se ha ralentizado** (lo que antes tardaba 2 semanas ahora tarda 6). La dirección te pide una **estrategia técnica para 6 meses**.\nEscribe un **documento de una página** con: **diagnóstico** (con datos y cómo los obtendrías), **metas medibles** (por ejemplo métricas DORA), **prioridades** (qué harás primero y por qué), **qué NO harás**, **trade-offs**, **riesgos**, cómo **comunicarás el avance** y cómo **alineas** a otros equipos y stakeholders.`,
    starter: `# Estrategia técnica a 6 meses\n\nEscribe aquí tu documento.\n`,
    solution: `# Estrategia técnica: próximos 6 meses

## Diagnóstico
- Síntomas: despliegues semanales (cada uno con riesgo alto), 4 incidentes al mes, plazos de funcionalidades de 2 a 6 semanas.
- Antes de afirmar causas, mediré durante 2 semanas: frecuencia de despliegue, lead time de cambios, tasa de fallos en cambios y tiempo de recuperación (métricas DORA), más una revisión de los últimos 12 incidentes por categoría y entrevistas con 8 desarrolladores.
- Hipótesis: lotes grandes y pruebas lentas hacen que cada despliegue sea arriesgado, y eso frena la entrega.

## Metas medibles (a 6 meses)
- Despliegues: de semanales a diarios.
- Lead time de un cambio: de 6 a 2 semanas.
- Tasa de fallos en cambios: de 25% a menos de 10%.
- Incidentes: de 4 a 1 por mes. Tiempo de recuperación por debajo de 1 hora.

## Prioridades
1. Mejorar el pipeline de CI/CD y las pruebas automáticas más lentas (mayor impacto en lead time y confianza).
2. Despliegues pequeños con feature flags y rollback automático.
3. Observabilidad: alertas basadas en SLO para detectar antes de que lo hagan los clientes.
4. Reducir los 3 módulos que causan más incidentes (según los datos).

## Qué NO haré
- No reescribiré el sistema entero ni migraré a microservicios: el riesgo y el costo no se justifican con los datos.
- No añadiré nuevas herramientas sin retirar otras.

## Trade-offs
- Dedicar un 30% de la capacidad a esto retrasa algunas funcionalidades; a cambio, acelera todas las siguientes. Lo acordaré con producto trimestre a trimestre.

## Riesgos
- Que la presión de entrega recorte el tiempo asignado. Mitigación: acuerdo explícito de capacidad con la dirección.
- Resistencia al cambio. Mitigación: empezar con un equipo piloto y mostrar resultados.

## Comunicación del avance
- Panel público con las 4 métricas actualizado semanalmente; resumen mensual de 1 página para la dirección con logros, riesgos y decisiones pendientes.

## Alineación con otros equipos
- Reunión inicial con producto, soporte y los líderes de cada equipo para acordar metas y capacidad; un grupo de trabajo quincenal de plataforma; cada equipo elige un responsable del cambio.
`,
    checks: [
      [/diagn[oó]stic/i, 'Diagnóstico', 'Empieza con un diagnóstico.', 2],
      [/medir|m[eé]trica|datos|entrevista|revisar los .*incidentes/i, 'Basado en datos', 'Apóyate en datos y explica cómo los obtienes antes de decidir.', 3],
      [/DORA|lead time|frecuencia de despliegue|tasa de fallos|tiempo de recuperaci[oó]n|MTTR/i, 'Métricas DORA', 'Usa métricas DORA (frecuencia, lead time, tasa de fallos, recuperación).', 3],
      [/\d+\s*(%|a|por mes|semanas|d[ií]as|horas)/i, 'Metas con números', 'Fija metas medibles con números.', 2],
      [/prioridad|primero|en orden/i, 'Prioridades', 'Ordena tus prioridades y justifica por qué.', 2],
      [/no har[eé]|qu[eé] no|no vamos a|descart/i, 'Qué NO harás', 'Declara explícitamente lo que no harás.', 3],
      [/trade-?off|compromis|a cambio|a costa|sacrific/i, 'Trade-offs', 'Nombra lo que sacrificas.', 2],
      [/riesgo/i, 'Riesgos', 'Incluye riesgos y mitigaciones.', 2],
      [/comunic|panel|resumen mensual|informe|actualiz/i, 'Comunicación del avance', 'Explica cómo comunicas el avance.', 2],
      [/aline|stakeholder|producto|otros equipos|direcci[oó]n|acuerd/i, 'Alineación con stakeholders', 'Explica cómo alineas a otros equipos y a la dirección.', 2],
      [/piloto|incremental|fase|trimestre|mes\s*\d/i, 'Plan incremental', 'Plantea un avance por fases o con un piloto.'],
    ],
    hints: ['Un buen estratega dice qué NO hará: sin eso no es una estrategia, es una lista de deseos.', 'Mide antes de prescribir: tu diagnóstico puede estar equivocado.'],
    learn: ['Métricas DORA y el libro Accelerate', 'Estrategia técnica: diagnóstico, política guía y acciones coherentes', 'Priorizar por impacto y esfuerzo', 'Gestión de stakeholders y comunicación a la dirección', 'Capacidad y deuda técnica como inversión'],
    search: ['"Good Strategy / Bad Strategy" (Richard Rumelt)', '"Accelerate" (Forsgren, Humble, Kim)', '"Staff Engineer" (Will Larson)', 'dora.dev'],
  },
];

module.exports = { tracks, challenges };
