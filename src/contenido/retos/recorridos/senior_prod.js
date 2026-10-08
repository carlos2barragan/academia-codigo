// El recorrido de "Código de producción" (prod-1 a prod-5): lo que pasa en el trabajo cuando los demás fallan.
// Cada ejemplo es PARECIDO al reto (otro tema, otros nombres). El formato está en FORMATO.md.

module.exports = {
  'prod-1': {
    corto: 'Reintentar con paciencia',
    min: 12,
    ejemplos: ['reintentar(dormir=print)(len)("forja")', 'reintentar(max_intentos=3, base=1, dormir=print)(next)(map(int, ["x", "7"]))'],
    video: [
      {
        titulo: 'La idea: volver a llamar',
        codigo: `Llamada 1: comunica  -> espero 1 s
Llamada 2: comunica  -> espero 2 s
Llamada 3: ¡contestan!`,
        subtitulos: [
          'En el trabajo tu programa llama a otros servicios, y a veces fallan un momento.',
          'Un fallo pasajero se arregla solo: vale la pena volver a intentar.',
          'Pero esperando cada vez más. Si mil clientes insisten a la vez, hunden al que se recupera.',
          'Solo se reintenta lo que es seguro repetir: cobrar dos veces es peor que fallar.',
        ],
      },
      {
        titulo: 'Un decorador con ajustes',
        codigo: `import functools

def con_sello(sello):                # 1. recibe los ajustes
    def decorador(func):             # 2. recibe la función
        @functools.wraps(func)       # conserva nombre y docstring
        def envuelta(*args, **kwargs):   # 3. corre en cada llamada
            return sello + func(*args, **kwargs)
        return envuelta
    return decorador

@con_sello("OK: ")
def enviar(destino):
    return "enviado a " + destino`,
        subtitulos: [
          'Un decorador envuelve una función para añadirle un comportamiento sin cambiarla.',
          'Si además lleva ajustes, son tres funciones, una dentro de otra.',
          '*args y **kwargs recogen cualquier argumento y se los pasan a la función original.',
          'Cada nivel termina devolviendo el de dentro. wraps mantiene el nombre original.',
        ],
      },
      {
        titulo: 'El bucle de reintentos',
        codigo: `def tocar_timbre(timbre, veces, esperar):
    for n in range(veces):
        try:
            return timbre()          # salió bien: terminamos
        except TimeoutError:         # solo este tipo de fallo
            if n == veces - 1:
                raise                # no quedan: el error sale
            esperar(2 ** n)          # 1, 2, 4, 8...`,
        subtitulos: [
          'return dentro de try sale del bucle en cuanto algo funciona.',
          'except puede recibir una variable con varios tipos de error: los demás ni los toca.',
          'raise a secas vuelve a lanzar el mismo error, sin esconderlo.',
          'La espera se multiplica por 2 cada vez. esperar llega desde fuera: en las pruebas no se duerme.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `except Exception:        # mal: reintenta hasta tus propios bugs
    time.sleep(1)        # mal: siempre igual y no se puede probar

# mal: dormir también después del último intento
# mal: al agotarse, devolver None como si nada`,
        subtitulos: [
          'El error más común: capturarlo todo y callarlo.',
          'Reintenta solo lo esperado y, si se agotan los intentos, deja salir el error.',
          'Después del último intento no se espera: ya no hay nada que esperar.',
          'En producción se añade además un poco de azar a la espera, llamado jitter.',
        ],
      },
    ],
    traza: {
      codigo: `respuestas = ["ocupado", "ocupado", "hola"]

def llamar():
    r = respuestas.pop(0)
    if r == "ocupado":
        raise ConnectionError(r)
    return r

for n in range(3):
    try:
        print(llamar())
        break
    except ConnectionError:
        pausa = 2 ** n
        print("espero", pausa)`,
      notas: {
        1: 'Un servicio de mentira: fallará dos veces y a la tercera contestará.',
        9: 'n cuenta los intentos empezando en 0: 0, 1, 2.',
        10: 'Intentamos algo que puede fallar.',
        11: 'Llama. Si llamar funciona, se imprime; si lanza el error, saltamos a except.',
        4: 'pop(0) saca la siguiente respuesta de la lista.',
        5: '¿Está ocupado?',
        6: 'Lanza un error de conexión: un fallo pasajero.',
        7: 'Ya no está ocupado: devuelve la respuesta.',
        12: 'Salió bien: break corta el bucle.',
        13: 'Capturamos solo errores de conexión.',
        14: 'La espera crece: 2 elevado a n da 1, 2, 4...',
        15: 'Aquí esperaríamos ese tiempo antes de volver a probar.',
        fin: 'Dos fallos, dos esperas cada vez más largas y, al final, la respuesta.',
      },
    },
    quiz: {
      pregunta: '¿Qué lista de esperas sale de 2 ** n cuando n vale 0, 1 y 2?',
      expr: '[2 ** n for n in range(3)]',
      opciones: ['[2, 4, 8]', '[1, 2, 4]', '[0, 2, 4]'],
      correcta: 1,
      porque: [
        'Eso sería empezando en 1. Si tu contador empieza en 1, resta 1 en el exponente.',
        'Eso es: 2 elevado a 0 es 1, y luego se duplica.',
        '2 ** 0 vale 1, no 0.',
      ],
    },
    guiado: {
      enunciado: 'Completa **con_plan_b**: si la función lanza uno de los errores indicados, se devuelve un valor de repuesto.',
      codigo: `import functools

def con_plan_b(errores, valor):
    def decorador(func):
        @functools.___(func)
        def envuelta(*args, **kwargs):
            try:
                return func(*___, **kwargs)
            except ___:
                return valor
        return ___
    return decorador

@con_plan_b((ZeroDivisionError,), 0)
def reparto(total, personas):
    return total // personas`,
      huecos: [
        { ok: ['wraps'], pista: 'La herramienta de functools que conserva nombre y docstring.' },
        { ok: ['args'], pista: 'Los argumentos por posición que recibió envuelta.' },
        { ok: ['errores'], pista: 'La variable que trae los tipos de error permitidos.' },
        { ok: ['envuelta'], pista: 'El decorador entrega la función nueva.' },
      ],
      comprueba: 'reparto(10, 2) == 5 and reparto(10, 0) == 0 and reparto.__name__ == "reparto"',
    },
  },

  'prod-2': {
    corto: 'Limitar el ritmo',
    min: 12,
    ejemplos: ['TokenBucket(2, 1).permitir()', 'TokenBucket(5, 1).permitir(costo=9)', '(lambda b: [b.permitir(), b.permitir(), b.permitir()])(TokenBucket(2, 0))'],
    video: [
      {
        titulo: 'La idea: fichas en un bote',
        codigo: `Bote de 3 fichas, entra 1 ficha por segundo

petición -> gasta 1 ficha
petición -> gasta 1 ficha
petición -> gasta 1 ficha
petición -> no quedan: rechazada (HTTP 429)`,
        subtitulos: [
          'Un limitador evita que un cliente te inunde de peticiones.',
          'Imagina un bote de fichas: cada petición cuesta fichas.',
          'El bote se rellena poco a poco, pero nunca pasa de su tamaño.',
          'Así se permite una ráfaga corta y, a la larga, un ritmo fijo.',
        ],
      },
      {
        titulo: 'Rellenar solo al mirar',
        codigo: `bateria = {"carga": 40, "visto": 0}

def poner_al_dia(bateria, ahora, por_minuto):
    pasados = ahora - bateria["visto"]
    nueva = bateria["carga"] + pasados * por_minuto
    bateria["carga"] = min(100, nueva)     # nunca más de 100
    bateria["visto"] = ahora               # ya lo he contado

poner_al_dia(bateria, 10, 2)    # carga: 60
poner_al_dia(bateria, 90, 2)    # carga: 100, no 220`,
        subtitulos: [
          'No hace falta nada que rellene cada segundo.',
          'Cuando alguien pregunta, calculas cuánto tiempo pasó y sumas lo ganado de golpe.',
          'min pone el tope. Los decimales se guardan: media ficha también cuenta.',
          'Y se anota la hora, para no contar dos veces el mismo rato.',
        ],
      },
      {
        titulo: 'Gastar, y el reloj de fuera',
        codigo: `import time

class Dispensador:
    def __init__(self, vasos, reloj=time.monotonic):
        self.vasos = vasos      # self.algo se recuerda entre llamadas
        self.reloj = reloj      # una función que da la hora

    def servir(self, cuantos=1):
        if self.vasos >= cuantos:
            self.vasos -= cuantos
            return True
        return False`,
        subtitulos: [
          'La clase guarda el estado: lo que queda, entre una llamada y la siguiente.',
          'servir solo gasta si hay suficiente, y contesta True o False.',
          'El reloj se recibe desde fuera. En las pruebas se usa uno falso que salta en el tiempo.',
          'monotonic nunca va hacia atrás, aunque alguien cambie la hora del sistema.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `ahora = time.time()                 # mal: ignora el reloj recibido
carga = carga + pasados * ritmo     # mal: sin tope
# mal: olvidar guardar la hora nueva
#      -> el mismo rato se suma una y otra vez`,
        subtitulos: [
          'El error más común: no actualizar la hora de la última visita.',
          'También olvidar el tope: tras una noche parado habría miles de fichas.',
          'Lee la hora siempre con self.reloj().',
          'Con varios servidores, el contador se comparte, por ejemplo en Redis.',
        ],
      },
    ],
    traza: {
      codigo: `hora = [0]

def reloj():
    return hora[0]

saldo = 3.0
visto = reloj()
hora[0] = 10
ahora = reloj()
saldo = min(5, saldo + (ahora - visto) * 0.5)
visto = ahora
print(saldo)`,
      notas: {
        1: 'Un reloj falso: la hora está en una lista para poder cambiarla a mano.',
        6: 'Quedan 3 fichas. El máximo es 5.',
        7: 'Anota cuándo se miró por última vez.',
        4: 'El reloj devuelve la hora falsa.',
        8: 'Saltamos 10 segundos sin esperar nada.',
        9: 'Pregunta la hora de ahora.',
        10: 'Ganadas: 10 segundos por 0.5 son 5. Serían 8, pero min lo deja en 5.',
        11: 'Guarda la hora para la próxima vez.',
        12: 'El bote está lleno: 5.',
        fin: 'Con un reloj falso, probar "10 segundos después" es instantáneo.',
      },
    },
    quiz: {
      pregunta: 'Un depósito admite 10, tiene 8 y gana 2 por segundo. Pasan 3 segundos. ¿Cuánto tiene?',
      expr: 'min(10, 8 + 3 * 2)',
      opciones: ['14', '10', '8'],
      correcta: 1,
      porque: [
        'Falta el tope: no puede pasar de 10.',
        'Eso es. 8 + 6 serían 14, pero el máximo manda.',
        'Sí se recarga: pasaron 3 segundos.',
      ],
    },
    guiado: {
      enunciado: 'Ahora al revés: completa una **Linterna** cuya carga **baja** con el tiempo y nunca pasa de cero hacia abajo.',
      codigo: `class Linterna:
    def __init__(self, carga, reloj):
        self.carga = carga
        self.reloj = reloj
        self.visto = reloj()

    def sirve(self, minimo=1):
        ahora = self.___()
        self.carga = ___(0, self.carga - (ahora - self.visto))
        self.visto = ___
        if self.carga >= minimo:
            return True
        return ___`,
      huecos: [
        { ok: ['reloj'], pista: 'La función que se recibió para saber la hora.' },
        { ok: ['max'], pista: 'Para que no baje de 0 se queda con el mayor.' },
        { ok: ['ahora'], pista: 'La hora que acabas de leer.' },
        { ok: ['False'], pista: 'La respuesta cuando no alcanza, con mayúscula.' },
      ],
      comprueba: '(lambda h: (lambda x: [x.sirve(), h.__setitem__(0, 99), x.sirve(), x.carga])(Linterna(5, lambda: h[0])))([0]) == [True, None, False, 0]',
    },
  },

  'prod-3': {
    corto: 'Cortar la corriente',
    min: 13,
    ejemplos: ['CircuitBreaker(3, 10).llamar(len, "forja")', 'CircuitBreaker(2, 5).llamar(max, 3, 9)'],
    video: [
      {
        titulo: 'La idea: un fusible',
        codigo: `CERRADO      -> las llamadas pasan, se cuentan los fallos
ABIERTO      -> no se llama a nadie: error al instante
SEMIABIERTO  -> pasa UNA de prueba
                 va bien -> CERRADO
                 va mal  -> ABIERTO otra vez`,
        subtitulos: [
          'Si un servicio está caído, seguir llamándolo te deja a ti colgado también.',
          'El circuit breaker es un fusible: tras varios fallos seguidos, corta.',
          'Mientras está cortado, falla al instante, sin molestar al caído.',
          'Pasado un tiempo, deja pasar una sola prueba para ver si volvió.',
        ],
      },
      {
        titulo: 'Tres estados con dos datos',
        codigo: `class Puerta:
    def __init__(self, reloj):
        self.reloj = reloj
        self.errores = 0
        self.trabada_en = None      # None: no está trabada

    def estado(self):
        if self.trabada_en is None:
            return "normal"
        if self.reloj() - self.trabada_en < 30:
            return "trabada"
        return "una prueba"`,
        subtitulos: [
          'No hace falta guardar el estado como texto.',
          'Basta un contador de errores y la hora en que se cortó.',
          'Sin hora, está normal. Con hora reciente, cortado. Con hora antigua, toca probar.',
          'Si la prueba sale bien, se borran las dos cosas: contador a 0 y hora a None.',
        ],
      },
      {
        titulo: 'Llamar y dejar pasar el error',
        codigo: `class PuertaTrabada(Exception):     # tu propio tipo de error
    pass

def vigilar(accion, *args, **kwargs):
    try:
        resultado = accion(*args, **kwargs)
    except Exception:
        print("anoto el fallo")
        raise                # el mismo error sigue su camino
    print("anoto el éxito")
    return resultado`,
        subtitulos: [
          'La función se recibe como un dato y se llama con sus argumentos.',
          'Si falla, apuntas el fallo y relanzas el error original con raise.',
          'Un error propio, como PuertaTrabada, avisa de que ni siquiera se intentó.',
          'Así quien te llama distingue entre falló y está cortado.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `if self.trabada_en:               # mal: la hora 0 cuenta como falso
if self.trabada_en is not None:   # bien

# mal: no volver el contador a 0 cuando algo sale bien
# mal: tras una prueba fallida, quedarse abierto al paso`,
        subtitulos: [
          'El error más común: preguntar si hay hora con un if a secas.',
          'El reloj de las pruebas empieza en 0, y 0 se considera falso.',
          'Los fallos se cuentan seguidos: un éxito pone la cuenta a cero.',
          'Y si la prueba falla, se corta de nuevo y se anota la hora actual.',
        ],
      },
    ],
    traza: {
      codigo: `def estado(trabada_en, ahora):
    if trabada_en is None:
        return "normal"
    if ahora - trabada_en < 30:
        return "trabada"
    return "una prueba"

errores = 0
trabada_en = None
for hora in [0, 1, 2]:
    errores += 1
    if errores >= 3:
        trabada_en = hora
print(estado(trabada_en, 10))
print(estado(trabada_en, 40))`,
      notas: {
        8: 'Todavía no ha fallado nada.',
        9: 'Sin hora de corte: todo normal.',
        10: 'Tres fallos, en los segundos 0, 1 y 2.',
        11: 'Cuenta un fallo más.',
        12: '¿Ya van tres seguidos?',
        13: 'Corta: anota la hora.',
        14: 'En el segundo 10, ¿cómo está?',
        2: '¿Hay hora de corte? Se pregunta con is None.',
        3: 'Sin corte, todo normal.',
        4: '¿Pasaron menos de 30 segundos desde el corte?',
        5: 'Sí: sigue cortado.',
        6: 'Ya pasó el tiempo: se permite una llamada de prueba.',
        15: 'En el segundo 40, ¿cómo está?',
        fin: 'Los tres estados salen de dos datos y la hora.',
      },
    },
    quiz: {
      pregunta: 'Se cortó en el segundo 2 y la espera es de 30. ¿Qué dice estado en el segundo 32?',
      expr: 'estado(2, 32)',
      opciones: ['"trabada"', '"una prueba"', '"normal"'],
      correcta: 1,
      porque: [
        'Han pasado 30 segundos justos, y 30 < 30 es falso.',
        'Eso es. Al cumplirse la espera ya se puede probar.',
        'Solo vuelve a normal si la prueba sale bien.',
      ],
    },
    guiado: {
      enunciado: 'Completa la **Cerradura**: a los 3 PIN mal seguidos se bloquea 60 segundos; un acierto borra la cuenta.',
      codigo: `class Bloqueada(Exception):
    pass

class Cerradura:
    def __init__(self, clave, reloj):
        self.clave = clave
        self.reloj = reloj
        self.errores = 0
        self.cerrada_en = None

    def probar(self, pin):
        if self.cerrada_en is not ___ and self.reloj() - self.cerrada_en < 60:
            ___ Bloqueada("espera un poco")
        if pin != self.clave:
            self.errores += 1
            if self.errores >= 3:
                self.cerrada_en = self.___()
            return False
        self.errores = ___
        self.cerrada_en = None
        return True`,
      huecos: [
        { ok: ['None'], pista: 'El valor que significa que no hay hora anotada.' },
        { ok: ['raise'], pista: 'La palabra que lanza un error.' },
        { ok: ['reloj'], pista: 'Quien dice la hora.' },
        { ok: ['0'], pista: 'La cuenta empieza de nuevo.' },
      ],
      comprueba: '(lambda c: [c.probar(0), c.probar(0), c.probar(0), c.cerrada_en])(Cerradura(7, lambda: 5)) == [False, False, False, 5] and (lambda c: [c.probar(0), c.probar(7), c.errores])(Cerradura(7, lambda: 0)) == [False, True, 0]',
    },
  },
};
