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
];

module.exports = { tracks, challenges };
