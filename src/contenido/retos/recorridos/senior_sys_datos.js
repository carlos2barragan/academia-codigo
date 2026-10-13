// El recorrido "Mira → Entiende → Practica guiado" de las rutas senior "Diseño de sistemas" (sys-1 a sys-5)
// y "Datos avanzados" (datos-1 a datos-5).
// Cada ejemplo es PARECIDO al reto, nunca su solución. El formato está en FORMATO.md.

// Un banco de juguete, escrito en una sola expresión, para que "Ejecutar" pueda probar datos-4.
const BANCO = `__import__("sqlite3").connect(":memory:").executescript("CREATE TABLE cuentas(id INTEGER PRIMARY KEY, saldo REAL CHECK(saldo >= 0)); INSERT INTO cuentas VALUES (1,100), (2,50);").connection`;

module.exports = {
  'sys-1': {
    corto: 'Hashing consistente',
    min: 14,
    ejemplos: [
      'AnilloHash(["A", "B", "C"]).obtener("usuario:1")',
      '[AnilloHash(["A", "B"]).obtener(k) for k in ["a", "b", "c", "d"]]',
      'AnilloHash(["A"], replicas=5).obtener("foto-7")',
    ],
    video: [
      {
        titulo: 'La idea: repartir sin mudarlo todo',
        codigo: `# 3 taquillas: a cada alumno le toca numero % 3
10 % 3 = 1      11 % 3 = 2      13 % 3 = 1

# compran una taquilla más: ahora % 4
10 % 4 = 2      11 % 4 = 3      13 % 4 = 1

# casi todos tienen que mudarse`,
        subtitulos: [
          'Con "número % cantidad de servidores", al añadir un servidor casi todo cambia de sitio.',
          'En producción eso vacía las cachés de golpe y la base de datos se satura.',
          'Hashing consistente: al añadir un servidor solo se muda una parte pequeña.',
        ],
      },
      {
        titulo: 'El anillo: avanza hasta la siguiente parada',
        codigo: `import bisect

paradas = [10, 40, 75]           # calle redonda, ordenadas
bisect.bisect(paradas, 50)       # 2: la siguiente es la 75
bisect.bisect(paradas, 90)       # 3: ya no hay ninguna
3 % len(paradas)                 # 0: da la vuelta, la 10
bisect.insort(paradas, 60)       # [10, 40, 60, 75]`,
        subtitulos: [
          'Imagina un autobús que da vueltas: subes y vas a la siguiente parada que haya.',
          'bisect.bisect busca muy rápido qué posición viene después de un número.',
          'Si te pasas de la última, % len te devuelve a la primera. Por eso es un anillo.',
          'Una parada nueva solo se queda con la gente que estaba justo antes de ella.',
        ],
      },
      {
        titulo: 'De texto a número, y varias copias',
        codigo: `import hashlib

def numero(texto):
    return int(hashlib.sha256(texto.encode()).hexdigest(), 16)

for i in range(3):
    n = numero(f"kiosco#{i}")     # kiosco#0, #1, #2
    duenos[n] = "kiosco"          # qué hay en esa posición
    bisect.insort(paradas, n)     # entra ya ordenada

# para quitarlo: las mismas cuentas, y
#   del duenos[n]   y   paradas.remove(n)`,
        subtitulos: [
          'hashlib convierte un texto en un número enorme, siempre el mismo.',
          'Cada servidor se apunta muchas veces ("réplicas virtuales"): así el reparto sale parejo.',
          'Un diccionario recuerda de quién es cada posición.',
          'Para buscar una clave: su número, bisect, % len y mirar de quién es esa posición.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `hash("ana")        # mal: cambia cada vez que arrancas Python
numero("ana")      # bien: hashlib da siempre lo mismo

if not paradas:                     # anillo vacío
    raise LookupError("no hay paradas")`,
        subtitulos: [
          'El error más común: usar hash() de Python. Tras reiniciar, las claves cambian de servidor.',
          'Otro: olvidar el % len y salirse de la lista con IndexError.',
          'Sin ningún servidor hay que avisar con un error claro, no fallar de forma rara.',
        ],
      },
    ],
    traza: {
      codigo: `import bisect
puertas = [20, 50, 80]
bisect.insort(puertas, 35)
print(puertas)
i = bisect.bisect(puertas, 60)
print(puertas[i])
j = bisect.bisect(puertas, 95)
print(puertas[j % len(puertas)])`,
      notas: {
        1: 'Trae bisect: herramientas para trabajar con listas ordenadas.',
        2: 'Tres posiciones del anillo, ya ordenadas.',
        3: 'insort mete el 35 en su sitio, sin desordenar la lista.',
        4: 'El 35 quedó entre el 20 y el 50.',
        5: 'Busca qué posición viene después del 60. Mira i en la memoria.',
        6: 'Es la puerta 80: la primera que hay más adelante.',
        7: 'Después del 95 no hay nada: j vale lo mismo que el largo de la lista.',
        8: 'Con % len, ese número vuelve a ser 0: se da la vuelta y sale la 20.',
        fin: 'Fin. Así se busca en un anillo: avanzar y, si se acaba, volver al principio.',
      },
    },
    quiz: {
      pregunta: 'Con esa lista final, ¿qué puerta le toca a alguien que está en el 40?',
      expr: 'puertas[bisect.bisect(puertas, 40) % len(puertas)]',
      opciones: ['35', '50', '80'],
      correcta: 1,
      porque: [
        'La 35 está detrás. En el anillo siempre se avanza, nunca se retrocede.',
        'Eso es: la primera posición después del 40 es la 50.',
        'Antes de la 80 está la 50, que queda más cerca hacia delante.',
      ],
    },
    guiado: {
      enunciado: 'Una **ruleta** reparte platos entre las personas de una mesa redonda. Completa la clase.',
      codigo: `import bisect
import hashlib

def numero(texto):
    return int(hashlib.___(texto.encode()).hexdigest(), 16)

class Ruleta:
    def __init__(self):
        self.copias = 3
        self.sitios = []      # números ordenados
        self.dueno = {}       # número -> persona

    def sentar(self, persona):
        for i in range(self.copias):
            n = numero(f"{persona}#{___}")
            self.dueno[n] = persona
            bisect.___(self.sitios, n)

    def levantar(self, persona):
        for i in range(self.copias):
            n = numero(f"{persona}#{i}")
            del self.dueno[n]
            self.sitios.___(n)

    def a_quien(self, plato):
        if not self.sitios:
            raise ___("no hay nadie")
        i = bisect.bisect(self.sitios, numero(plato)) % ___(self.sitios)
        return self.dueno[self.sitios[i]]`,
      huecos: [
        { ok: ['sha256', 'md5', 'sha1'], pista: 'El nombre de una función de hash de hashlib, como la del video.' },
        { ok: ['i'], pista: 'El número de copia, para que cada una caiga en un sitio distinto.' },
        { ok: ['insort'], pista: 'La función de bisect que mete un número dejando la lista ordenada.' },
        { ok: ['remove'], pista: 'El método de las listas que quita un valor concreto.' },
        { ok: ['LookupError'], pista: 'El error de Python para "no encontré lo que buscas".' },
        { ok: ['len'], pista: 'Cuántos sitios hay: con eso se da la vuelta.' },
      ],
      comprueba: '(lambda r: (r.sentar("Ana"), r.sentar("Beto"), len(r.sitios) == 6 and r.sitios == sorted(r.sitios), r.levantar("Beto"), len(r.sitios) == 3 and r.a_quien("sopa") == "Ana"))(Ruleta()) == (None, None, True, None, True)',
    },
  },

  'sys-2': {
    corto: 'Diseñar algo en tiempo real',
    min: 15,
    video: [
      {
        titulo: 'La idea: primero qué y cuánto',
        codigo: `# Avisos en vivo de una app de comida a domicilio

## Requisitos
- Funcionales: ver el pedido en vivo y hablar con quien reparte.
- No funcionales: cada aviso llega en menos de 1 segundo.

## Estimaciones
- 200 000 pedidos/día x 30 avisos = 6 000 000 avisos/día
- 6 000 000 / 86 400 s ≈ 70 por segundo (pico x5)
- 200 bytes cada uno ≈ 1,2 GB al día`,
        subtitulos: [
          'Un documento de diseño empieza por los requisitos: qué hace y qué tan bien.',
          'Funcional es lo que el usuario puede hacer. No funcional: velocidad, caídas, tamaño.',
          'Después se calcula con números redondos. Un día tiene 86 400 segundos.',
          'Esos números justifican todo lo que decidas después.',
        ],
      },
      {
        titulo: 'Conexiones, presencia y escalado',
        codigo: `## Conexiones
- WebSocket: línea abierta, los dos pueden hablar.
- SSE: solo el servidor envía.  Long polling: preguntar y esperar.
- Redis guarda: usuario -> en qué servidor está conectado.

## Presencia
- Cada 30 s la app dice "sigo aquí" (heartbeat).
- La marca caduca sola (TTL): si caduca, está desconectado.

## Escalado
- Varios servidores de conexiones detrás de un balanceador.
- Una cola reparte los avisos que van a muchas personas.`,
        subtitulos: [
          'La web normal solo responde si le preguntas. Para avisar al momento hace falta una línea abierta.',
          'Con muchos servidores hay que apuntar en cuál está cada persona.',
          'La presencia es un latido: si deja de sonar, se da por desconectado.',
          'Escalar es poner más servidores iguales, no uno gigante.',
        ],
      },
      {
        titulo: 'Si no está, en qué orden y dónde se guarda',
        codigo: `## Entrega
- Primero se guarda, después se envía.
- Sin señal: queda pendiente y se manda una notificación push.
- Al volver pide: "lo posterior al número 11".
- La app confirma (ack). Sin ack, se reenvía: al menos una vez.
- La app ignora ids repetidos (duplicados).

## Orden
- Un número de secuencia por pedido. No hay orden global.

## Almacenamiento
- Base de datos particionada por id de pedido.`,
        subtitulos: [
          'Los móviles pierden señal todo el rato: es lo normal, no la excepción.',
          '"Al menos una vez" más ignorar repetidos es lo habitual. "Exactamente una vez" casi no existe.',
          'El orden solo importa dentro de cada conversación, y así es barato.',
          'Particionar es repartir los datos en varias máquinas usando una clave.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Mal:  "Usaremos WebSockets y una base de datos."

Bien: "Usamos WebSockets porque hablan los dos lados.
       Trade-off: miles de conexiones abiertas cuestan memoria.
       Alternativa descartada: long polling, más simple
       pero más lento."`,
        subtitulos: [
          'El error más común: nombrar herramientas sin decir por qué ni qué sacrificas.',
          'Toda decisión tiene un precio. Eso es el trade-off: escríbelo.',
          'Otro error: diseñar como si la red nunca fallara.',
        ],
      },
    ],
    traza: {
      codigo: `Quien reparte escribe "estoy abajo" (id a7f, número 12)
El servidor lo guarda en los mensajes de ese pedido
Busca en qué servidor está conectado el cliente
El cliente no tiene señal: queda pendiente y sale un push
Vuelve la señal y la app pide lo posterior al número 11
Llega el 12 y la app responde "recibido" (ack)`,
      titulo: 'Sigue un mensaje de principio a fin',
      ayuda: 'Avanza y mira qué pasa en cada tramo del viaje.',
      rotulo: 'Estado del mensaje',
      pasos: [
        { l: 1, m: [['id', 'a7f'], ['número', '12']], nota: 'El id lo pone quien envía: así un reenvío se reconoce como el mismo mensaje.' },
        { l: 2, m: [['guardado', 'sí']], nota: 'Guardar antes de enviar: si el servidor se cae ahora, el mensaje no se pierde.' },
        { l: 3, m: [['conexión', 'no aparece']], nota: 'Se mira la lista de conexiones. El latido del cliente caducó.' },
        { l: 4, m: [['estado', 'pendiente'], ['aviso', 'push']], nota: 'El push despierta el móvil. El mensaje sigue esperando en el servidor.' },
        { l: 5, m: [['último visto', '11']], nota: 'La app sabe cuál fue el último que tiene y pide solo lo que falta.' },
        { l: 6, m: [['estado', 'entregado']], nota: 'Con el ack el servidor deja de reintentar.' },
      ],
    },
    quiz: {
      pregunta: 'El ack se pierde y el servidor reenvía el mensaje 12. ¿Qué evita que se vea dos veces?',
      opciones: ['El servidor no debe reenviar nunca', 'Mandar el mensaje por SMS', 'La app descarta un id que ya tiene'],
      correcta: 2,
      porque: [
        'Sin reenvíos, un mensaje perdido se pierde para siempre.',
        'Cambiar de canal no quita el repetido, y además cuesta dinero.',
        'Eso es: reenviar y deduplicar por id. Entrega al menos una vez sin repetidos a la vista.',
      ],
    },
    guiado: {
      enunciado: 'Completa el diseño de los avisos en vivo con las palabras clave.',
      codigo: `## Conexiones
- La app abre un ___ y el servidor envía sin que le pregunten.
- Un ___ cada 30 s dice "sigo aquí" (presencia).

## Entrega
- Si no llega el ___ del cliente, se reenvía.
- El cliente quita los ___ mirando el id del mensaje.

## Orden
- Cada pedido lleva un número de ___ que solo sube.

## Almacenamiento y escalado
- Los mensajes se ___ por id de pedido entre varias máquinas.
- Más conexiones: más servidores detrás de un ___.`,
      huecos: [
        { ok: ['WebSocket', 'websocket', 'WebSockets', 'websockets', 'Websocket', 'Websockets'], pista: 'La conexión abierta en la que pueden hablar los dos lados.' },
        { ok: ['heartbeat', 'Heartbeat', 'latido'], pista: 'En español, latido. En inglés es la palabra que se usa en el trabajo.' },
        { ok: ['ack', 'ACK', 'Ack', 'acuse', 'recibido'], pista: 'La confirmación de "recibido", en tres letras.' },
        { ok: ['duplicados', 'repetidos'], pista: 'Los mensajes que llegan dos veces.' },
        { ok: ['secuencia', 'orden'], pista: 'Un contador: 1, 2, 3... ¿cómo se llama ese número?' },
        { ok: ['particionan', 'reparten', 'dividen'], pista: 'Cortar los datos en trozos, cada uno en una máquina.' },
        { ok: ['balanceador', 'balanceador de carga', 'load balancer'], pista: 'La pieza que reparte las conexiones entre servidores iguales.' },
      ],
    },
  },

  'sys-3': {
    corto: 'Colas que no pierden nada',
    min: 15,
    video: [
      {
        titulo: 'La idea: dejar el encargo en una cola',
        codigo: `# Una tienda avisa a la empresa de mensajería

Sin cola:  tienda ──> mensajería      (si está caída, se pierde)

Con cola:  tienda ──> [cola] ──> worker ──> mensajería
                      guarda y espera`,
        subtitulos: [
          'Es como la comanda de un restaurante: se cuelga el papel y la cocina lo toma cuando puede.',
          'Quien publica no espera. Si el otro lado está caído, el mensaje aguarda en la cola.',
          'El worker es un programa que saca encargos de la cola y los hace.',
        ],
      },
      {
        titulo: 'No perder y no repetir',
        codigo: `## Outbox (en la misma transacción)
guardar pedido  +  guardar "evento por publicar" en la tabla outbox
otro proceso lee outbox y lo manda a la cola

## Idempotencia
clave = pedido 88 + "crear envío"
si la clave ya está registrada -> no hacer nada
Semántica: al menos una vez, con efecto una sola vez.`,
        subtitulos: [
          'Si guardas el pedido y el programa muere antes de publicar, nadie se entera. El outbox lo evita.',
          'Las dos cosas se guardan juntas: o las dos o ninguna.',
          'Las colas pueden entregar un mensaje dos veces. La clave de idempotencia lo detecta.',
        ],
      },
      {
        titulo: 'Cuando el proveedor falla o te frena',
        codigo: `## Reintentos
1 s, 2 s, 4 s, 8 s...  más un poco de azar (jitter)

## Dead-letter queue (DLQ)
tras 5 intentos -> cola aparte, con alerta y reproceso a mano

## Límite del proveedor
token bucket: máximo 10 por segundo. Si responde 429, esperar.

## Prioridades
cola "urgentes" (más workers)  y  cola "masivos"`,
        subtitulos: [
          'Backoff exponencial: cada espera es el doble. Así no rematas a un servicio que está mal.',
          'La DLQ aparta lo imposible para que no tape la cola.',
          'Los servicios externos limitan cuántas llamadas aceptan. 429 significa "vas muy rápido".',
          'Separar colas evita que un envío masivo retrase uno urgente.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Mal:  "La cola garantiza que todo llega una sola vez."

Y nadie mira:
  - cuántos mensajes hay en la cola
  - la edad del más viejo
  - el tamaño de la DLQ
  - errores y latencia p95 por proveedor`,
        subtitulos: [
          'El error más común: creer en "exactamente una vez". Diseña para repetidos.',
          'El otro: no vigilar nada y enterarte por los clientes.',
          'Métricas, trazas con un id por mensaje y alertas: eso es la observabilidad.',
        ],
      },
    ],
    traza: {
      codigo: `La tienda guarda el pedido 88 y su evento en outbox
El publicador lee outbox y lo pone en la cola
El worker toma el evento y llama a la mensajería
La mensajería responde 429: vas demasiado rápido
El worker espera 2 s y vuelve a intentar: funciona
La cola entrega el mismo evento otra vez`,
      titulo: 'Sigue un encargo por la cola',
      ayuda: 'Avanza y mira qué protege cada pieza.',
      rotulo: 'Qué va pasando',
      pasos: [
        { l: 1, m: [['pedido', '88'], ['outbox', '1 pendiente']], nota: 'Todo en una transacción: no puede quedar el pedido sin su evento.' },
        { l: 2, m: [['cola', '1 mensaje'], ['outbox', 'publicado']], nota: 'Si el publicador se cae, al volver lee outbox y sigue.' },
        { l: 3, m: [['intento', '1']], nota: 'La tienda ya respondió al cliente hace rato: no depende de esta llamada.' },
        { l: 4, m: [['respuesta', '429']], nota: 'No es un error definitivo. Hay que frenar y reintentar.' },
        { l: 5, m: [['intento', '2'], ['clave', 'registrada']], nota: 'El envío se crea y queda apuntada la clave del pedido 88.' },
        { l: 6, m: [['clave', 'ya existe'], ['envíos', '1']], nota: 'Repetido: se descarta. El cliente recibe un solo paquete.' },
      ],
    },
    quiz: {
      pregunta: 'La tienda guarda el pedido y el programa muere justo antes de publicar en la cola. ¿Qué lo salva?',
      opciones: ['El patrón outbox', 'Más workers', 'La dead-letter queue'],
      correcta: 0,
      porque: [
        'Eso es: el evento ya quedó en la tabla outbox y se publicará al volver.',
        'Más workers no pueden procesar un mensaje que nunca llegó a la cola.',
        'La DLQ guarda lo que falló al procesarse, y este mensaje no llegó a existir en la cola.',
      ],
    },
    guiado: {
      enunciado: 'Completa el diseño de los envíos con las palabras clave.',
      codigo: `- El evento se guarda en la tabla ___ dentro de la misma transacción.
- Una ___ separa a quien publica de quien envía.
- Cada envío lleva una clave de ___ para no repetirlo.
- Si falla, se reintenta con ___ exponencial.
- Tras 5 fallos va a la ___ queue, con alerta.
- Si el proveedor responde ___, se baja el ritmo.
- Los envíos urgentes tienen su cola de alta ___.`,
      huecos: [
        { ok: ['outbox', 'Outbox'], pista: 'La "bandeja de salida", en inglés.' },
        { ok: ['cola', 'queue'], pista: 'Donde esperan los mensajes, en orden de llegada.' },
        { ok: ['idempotencia'], pista: 'La propiedad de que hacerlo dos veces tenga el efecto de una.' },
        { ok: ['backoff', 'Backoff', 'espera'], pista: 'Esperar cada vez el doble: se llama ... exponencial.' },
        { ok: ['dead-letter', 'dead letter', 'Dead-letter'], pista: 'La cola de las cartas que no se pudieron entregar, en inglés.' },
        { ok: ['429'], pista: 'El código HTTP de "demasiadas peticiones".' },
        { ok: ['prioridad'], pista: 'Lo que decide quién pasa primero.' },
      ],
    },
  },

  'sys-4': {
    corto: 'ADR: decidir y escribir por qué',
    min: 14,
    video: [
      {
        titulo: 'La idea: la nota que explica por qué',
        codigo: `# ADR: título de la decisión
## Contexto        qué pasa y con qué números
## Decisión        qué haremos, en una frase
## Alternativas    qué más se miró y por qué no
## Consecuencias   lo que se gana y lo que se pierde
## Riesgos         qué puede salir mal y cómo se cuida
## Cuándo revisar  qué cambio obligaría a repensarlo`,
        subtitulos: [
          'ADR significa registro de una decisión de arquitectura. Cabe en una página.',
          'Dentro de un año nadie recordará por qué se hizo. El ADR sí.',
          'No es un informe neutral: tiene que tomar una posición.',
        ],
      },
      {
        titulo: 'Monolito y microservicios, sin modas',
        codigo: `Monolito          un programa, un despliegue
  + simple de probar y depurar   - un fallo grave lo tumba todo

Monolito modular  un programa con partes bien separadas
  + orden sin red entre partes   - exige disciplina

Microservicios    varios programas que se hablan por la red
  + cada equipo publica y escala lo suyo
  - fallos de red, más servidores, datos repartidos`,
        subtitulos: [
          'Ninguno es "el bueno": depende del tamaño del equipo, de la carga y de qué duele de verdad.',
          'Los microservicios resuelven problemas de equipos grandes y cobran en operación.',
          'Hay un camino intermedio: ordenar por módulos y separar solo lo que lo necesite.',
        ],
      },
      {
        titulo: 'Un ADR de otra decisión',
        codigo: `# ADR: añadir o no una caché
## Contexto
3 desarrolladores, 5 000 usuarios, el catálogo tarda 900 ms.
## Decisión
No añadir caché todavía: primero un índice.
## Alternativas
Redis (otro servidor que cuidar). No hacer nada.
## Consecuencias
Positivas: nada nuevo que operar. Negativas: techo más bajo.
## Riesgos
Que el índice no baste. Mitigación: medir en una semana.
## Cuándo revisar
Si pasamos de 50 000 usuarios o el p95 supera 500 ms.`,
        subtitulos: [
          'Fíjate en los números del contexto: la decisión sale de ellos.',
          'Cada alternativa descartada lleva su motivo.',
          'Hay consecuencias buenas y malas. Si solo hay buenas, falta pensar.',
          'Cuándo revisar es una condición que se puede comprobar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Mal:
  "Usaremos X porque es moderno y las empresas grandes lo usan.
   No tiene desventajas."

Bien:
  "Con 3 personas y 900 ms de espera, elegimos Y.
   Perdemos Z. Lo revisamos si pasa W."`,
        subtitulos: [
          'El error más común: elegir por moda y no por los datos del contexto.',
          'Otro: esconder lo que se pierde.',
          'Y olvidar cuándo se revisa: la decisión se vuelve un dogma.',
        ],
      },
    ],
    traza: {
      codigo: `Contexto: 2 personas, tienda con 300 pedidos al mes
Alternativa A: programar los cobros nosotros
Alternativa B: usar una pasarela de pago externa
Decisión: la pasarela externa
Consecuencia mala: cobra una comisión por venta
Revisar si: la comisión supera 1 000 euros al mes`,
      titulo: 'Así se llega a una decisión',
      ayuda: 'Avanza y mira qué aporta cada línea.',
      rotulo: 'El ADR se va llenando',
      pasos: [
        { l: 1, m: [['contexto', '2 personas, 300 pedidos']], nota: 'Primero los hechos, con números. Todavía sin opinar.' },
        { l: 2, m: [['opción A', 'cara en tiempo']], nota: 'Se escribe aunque no vaya a ganar: demuestra que se pensó.' },
        { l: 3, m: [['opción B', 'rápida, con comisión']], nota: 'Cada opción con su pro y su contra.' },
        { l: 4, m: [['decisión', 'B']], nota: 'Una frase clara, sin "quizá".' },
        { l: 5, m: [['perdemos', 'comisión']], nota: 'Ser honesto con el coste da confianza en el documento.' },
        { l: 6, m: [['revisión', '1 000 euros/mes']], nota: 'Una condición medible: cualquiera sabrá cuándo toca volver a mirar.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál es una buena línea de "Cuándo revisar"?',
      opciones: ['Cuando haga falta', 'Si el equipo pasa de 10 personas o las pruebas tardan más de 20 min', 'Nunca, la decisión está tomada'],
      correcta: 1,
      porque: [
        'Nadie sabe cuándo "hace falta". No se puede comprobar.',
        'Eso es: condiciones concretas y medibles.',
        'El contexto cambia, y una decisión buena hoy puede ser mala mañana.',
      ],
    },
    guiado: {
      enunciado: 'Completa este ADR sobre una app de reservas de una peluquería.',
      codigo: `# ADR: app móvil o página web
## ___
2 desarrolladores, 400 clientes, presupuesto para 2 meses.
## ___
Haremos una página web que se vea bien en el móvil.
## ___ consideradas
App nativa: mejor experiencia, pero dos programas que mantener.
## ___
Positivas: un solo código. ___: no hay avisos como en una app.
## ___
Que los clientes olviden la cita. Mitigación: aviso por correo.
## Cuándo ___
Si pasamos de 5 000 clientes.`,
      huecos: [
        { ok: ['Contexto', 'contexto'], pista: 'La sección con la situación y sus números.' },
        { ok: ['Decisión', 'decisión', 'Decision'], pista: 'La sección que dice qué haremos.' },
        { ok: ['Alternativas', 'alternativas', 'Opciones'], pista: 'Las otras opciones que se miraron.' },
        { ok: ['Consecuencias', 'consecuencias'], pista: 'Lo que pasa por haber decidido esto, bueno y malo.' },
        { ok: ['Negativas', 'negativas'], pista: 'Lo contrario de positivas.' },
        { ok: ['Riesgos', 'riesgos', 'Riesgo'], pista: 'Lo que podría salir mal.' },
        { ok: ['revisar', 'revisarlo', 'Revisar'], pista: 'Volver a mirar la decisión.' },
      ],
    },
  },

  'sys-5': {
    corto: 'Migrar sin apagar nada',
    min: 16,
    video: [
      {
        titulo: 'La idea: puente nuevo antes de tirar el viejo',
        codigo: `Mover las "direcciones" de una tienda a otro servidor

1. Expandir   crear lo nuevo junto a lo viejo
2. Escribir en los dos
3. Copiar lo antiguo
4. Comprobar
5. Cambiar las lecturas poco a poco
6. Contraer   retirar lo viejo`,
        subtitulos: [
          'No se tira el puente viejo hasta que el nuevo aguanta el tráfico.',
          'Esto se llama expand/contract: primero se añade, al final se quita.',
          'La base vieja es la fuente de verdad: si las dos difieren, manda ella.',
          'Cada fase se publica sola y se puede deshacer.',
        ],
      },
      {
        titulo: 'Escribir en los dos y copiar lo antiguo',
        codigo: `# Doble escritura (dual write), detrás de un flag
guardar(direccion, en=base_vieja)          # obligatorio
if flags["escribir_nueva"]:
    intentar_guardar(direccion, en=base_nueva)   # si falla, apuntarlo

# Backfill: copiar lo viejo por lotes
copiar filas con id > ultimo_copiado, de 5 000 en 5 000
guardar ultimo_copiado   (se puede parar y seguir)
descansar si la base va cargada`,
        subtitulos: [
          'Desde ahora, cada dato nuevo va a las dos bases.',
          'Si no puedes tocar el código, CDC (captura de cambios) copia cada cambio desde la propia base.',
          'El backfill trae el historial. Por lotes, para no ahogar la base.',
          'Un fallo en la copia nueva nunca debe romper la petición del usuario.',
        ],
      },
      {
        titulo: 'Comprobar, cambiar poco a poco y poder volver',
        codigo: `## Verificación
checksum por rangos de id, vieja contra nueva
lecturas en sombra: leer de las dos y comparar

## Corte gradual con feature flag
lecturas nuevas: 1% -> 10% -> 50% -> 100%

## Rollback
apagar el flag: se vuelve a leer de la vieja

## Métricas
errores, latencia p95, retraso de copia (lag), diferencias`,
        subtitulos: [
          'Antes de fiarte, compara los contenidos, no solo cuántas filas hay.',
          'Un feature flag es un interruptor: cambia el comportamiento sin volver a desplegar.',
          'Con el 1% un fallo afecta a muy pocos.',
          'Decide antes qué números te harían volver atrás.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Mal:  "El domingo paramos, copiamos todo y arrancamos."
Mal:  dejar de escribir en la vieja el mismo día del cambio
Mal:  "Las dos tienen las mismas filas, está bien."`,
        subtitulos: [
          'El error más común: hacerlo todo de golpe, sin forma de volver.',
          'Si dejas de escribir en la vieja pronto, volver atrás pierde datos.',
          'La vieja se retira al final, tras semanas estables.',
        ],
      },
    ],
    traza: {
      codigo: `Expandir: se crea la base nueva, vacía
Se activa la doble escritura
El backfill copia el historial por lotes
Se comparan las dos bases
El 10% de las lecturas va a la nueva y suben los errores
Se apaga el flag, se arregla y se vuelve a subir
Contraer: tras semanas estables se retira la vieja`,
      titulo: 'Recorre las fases',
      ayuda: 'En cada paso mira quién manda y desde dónde se lee.',
      rotulo: 'Estado de la migración',
      pasos: [
        { l: 1, m: [['escribe en', 'vieja'], ['lee de', 'vieja']], nota: 'Nada cambia para el usuario.' },
        { l: 2, m: [['escribe en', 'las dos'], ['lee de', 'vieja']], nota: 'Los datos nuevos ya no se quedan atrás.' },
        { l: 3, m: [['historial', 'copiándose'], ['manda', 'vieja']], nota: 'Lento a propósito, y se puede reanudar.' },
        { l: 4, m: [['diferencias', '0']], nota: 'Si hubiera diferencias, no se avanza.' },
        { l: 5, m: [['lee de nueva', '10%'], ['errores', 'subiendo']], nota: 'Las métricas avisan con pocos usuarios afectados.' },
        { l: 6, m: [['rollback', 'hecho'], ['datos perdidos', 'ninguno']], nota: 'Volver fue fácil porque la vieja seguía al día.' },
        { l: 7, m: [['manda', 'nueva']], nota: 'Solo ahora se borra lo antiguo. Este paso ya no se deshace tan fácil.' },
      ],
    },
    quiz: {
      pregunta: '¿Por qué se sigue escribiendo en la base vieja mientras se prueban las lecturas nuevas?',
      opciones: ['Para ahorrar disco', 'Para poder volver atrás sin perder datos', 'Para que el backfill sea más rápido'],
      correcta: 1,
      porque: [
        'Al revés: tener los datos dos veces gasta más disco.',
        'Eso es: la vieja está al día, así que apagar el flag basta.',
        'La doble escritura no acelera la copia del historial.',
      ],
    },
    guiado: {
      enunciado: 'Completa el plan para mover las direcciones.',
      codigo: `Patrón: expandir y luego ___.
Fase de ___ write: cada cambio se guarda en las dos bases.
La base vieja es la fuente de ___.
El ___ copia el historial por lotes.
Se verifica con un ___ por rangos de filas.
El cambio de lecturas se controla con un feature ___.
Si algo va mal: ___, apagando el interruptor.
Se vigilan ___ como errores y latencia p95.`,
      huecos: [
        { ok: ['contraer', 'contract'], pista: 'Lo contrario de expandir.' },
        { ok: ['dual', 'doble'], pista: 'Doble, en inglés, también vale en español.' },
        { ok: ['verdad'], pista: 'La que tiene la razón si no coinciden: fuente de ...' },
        { ok: ['backfill', 'Backfill', 'relleno'], pista: '"Rellenar hacia atrás", en inglés.' },
        { ok: ['checksum', 'Checksum'], pista: 'Un resumen numérico que cambia si cambia el contenido.' },
        { ok: ['flag'], pista: 'Bandera, en inglés.' },
        { ok: ['rollback', 'Rollback', 'revertir'], pista: 'La marcha atrás, como se dice en el trabajo.' },
        { ok: ['métricas', 'metricas'], pista: 'Los números que miras mientras pasa.' },
      ],
    },
  },

  'datos-1': {
    corto: 'Funciones de ventana',
    min: 10,
    video: [
      {
        titulo: 'La idea: un podio por equipo',
        codigo: `equipo   jugador  goles   puesto
Azules   Leo      9       1
Azules   Noa      5       2
Rojos    Eva      7       1
Rojos    Iván     3       2`,
        subtitulos: [
          'Quieres el mejor de cada equipo, con su nombre.',
          'GROUP BY con MAX te da la cifra más alta, pero aplasta las filas y pierdes quién fue.',
          'Una función de ventana conserva todas las filas y les añade una columna: su puesto.',
        ],
      },
      {
        titulo: 'Numerar dentro de cada grupo',
        codigo: `SELECT nombre, goles,
  ROW_NUMBER() OVER (
    PARTITION BY equipo_id   -- empieza de 1 en cada equipo
    ORDER BY goles DESC      -- el que más tiene va primero
  ) AS puesto
FROM jugadores;`,
        subtitulos: [
          'ROW_NUMBER() reparte los números 1, 2, 3...',
          'OVER (...) dice sobre qué grupo de filas y en qué orden.',
          'PARTITION BY separa los grupos. DESC ordena de mayor a menor.',
          'AS puesto le pone nombre a la columna nueva.',
        ],
      },
      {
        titulo: 'Quedarse con los primeros',
        codigo: `SELECT equipo, jugador
FROM (
  SELECT t.nombre AS equipo, j.nombre AS jugador,
    ROW_NUMBER() OVER (PARTITION BY t.id ORDER BY j.goles DESC) AS puesto
  FROM jugadores j
  JOIN equipos t ON t.id = j.equipo_id
)
WHERE puesto = 1
ORDER BY equipo;`,
        subtitulos: [
          'La consulta de dentro numera; la de fuera filtra.',
          'JOIN une cada jugador con su equipo para poder enseñar el nombre del equipo.',
          'La de fuera elige solo las columnas pedidas y las ordena.',
          'También se puede escribir con WITH nombre AS (...), y se lee igual.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `-- Mal: todavía no existe "puesto" cuando se filtra
SELECT nombre, ROW_NUMBER() OVER (ORDER BY goles DESC) AS puesto
FROM jugadores
WHERE puesto = 1;`,
        subtitulos: [
          'El error más común: filtrar por la ventana en el mismo SELECT. WHERE se hace antes.',
          'Otro: olvidar PARTITION BY y sacar un solo ganador para todos.',
          'Ojo con los empates: ROW_NUMBER elige uno; RANK da el 1 a todos los empatados.',
        ],
      },
    ],
    traza: {
      codigo: `SELECT nombre, equipo_id, goles,
  ROW_NUMBER() OVER (PARTITION BY equipo_id
                     ORDER BY goles DESC) AS puesto
FROM jugadores`,
      titulo: 'Léelo como lo lee la base de datos',
      ayuda: 'Avanza y mira cómo se numeran las filas.',
      rotulo: 'Resultado hasta ahora',
      pasos: [
        { l: 4, m: [['filas', 'Eva 7, Leo 9, Iván 3, Noa 5']], nota: 'Primero toma todas las filas de la tabla.' },
        { l: 2, m: [['grupo 1', 'Eva, Iván'], ['grupo 2', 'Leo, Noa']], nota: 'PARTITION BY las separa por equipo.' },
        { l: 3, m: [['grupo 1', 'Eva=1, Iván=2'], ['grupo 2', 'Leo=1, Noa=2']], nota: 'Ordena cada grupo por goles y numera desde 1.' },
        { l: 1, m: [['filas', '4']], s: 'Eva   1  7  1\nIván  1  3  2\nLeo   2  9  1\nNoa   2  5  2', nota: 'No se pierde ninguna fila: cada una tiene ahora su puesto.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué pasa si quitas PARTITION BY equipo_id?',
      opciones: ['Hay un solo puesto 1 en toda la tabla', 'Cada equipo sigue teniendo su puesto 1', 'La consulta devuelve una sola fila'],
      correcta: 0,
      porque: [
        'Eso es: sin partición, toda la tabla es un único grupo.',
        'Quien separaba por equipo era justo PARTITION BY.',
        'La ventana no quita filas; solo las numera.',
      ],
    },
    guiado: {
      enunciado: 'Saca los **dos platos más vendidos de cada categoría** de un restaurante.',
      codigo: `WITH ordenados AS (
  SELECT c.nombre AS categoria, p.nombre AS plato,
    ___() OVER (___ BY c.id ORDER BY p.ventas ___) AS puesto
  FROM platos p
  ___ categorias c ON c.id = p.categoria_id
)
SELECT categoria, plato
FROM ordenados
WHERE puesto <= ___
ORDER BY categoria, puesto;`,
      huecos: [
        { ok: ['ROW_NUMBER', 'row_number'], pista: 'La función que numera las filas: 1, 2, 3...' },
        { ok: ['PARTITION', 'partition'], pista: 'La palabra que separa en grupos dentro de OVER.' },
        { ok: ['DESC', 'desc'], pista: 'De mayor a menor.' },
        { ok: ['JOIN', 'join', 'INNER JOIN', 'inner join'], pista: 'Une dos tablas.' },
        { ok: ['2'], pista: '¿Cuántos platos queremos por categoría?' },
      ],
    },
  },

  'datos-2': {
    corto: 'Subir por una jerarquía',
    min: 10,
    video: [
      {
        titulo: 'La idea: cada fila apunta a su padre',
        codigo: `categorias
id  nombre     padre_id
1   Hogar      NULL
2   Cocina     1
3   Sartenes   2
4   Baño       1`,
        subtitulos: [
          'Es un árbol guardado en una tabla: cada fila apunta a la que tiene encima.',
          'Un JOIN sube un solo escalón. No sabes cuántos escalones habrá.',
          'Para eso está la consulta recursiva: repite el paso hasta que no salga nada nuevo.',
        ],
      },
      {
        titulo: 'Las dos partes de la recursión',
        codigo: `-- Todo lo que cuelga de Hogar (hacia ABAJO)
WITH RECURSIVE dentro(id, nombre) AS (
  SELECT id, nombre FROM categorias WHERE nombre = 'Hogar'
  UNION ALL
  SELECT c.id, c.nombre
  FROM categorias c
  JOIN dentro d ON c.padre_id = d.id
)
SELECT nombre FROM dentro;`,
        subtitulos: [
          'La primera parte es el punto de partida.',
          'La segunda se repite usando las filas que salieron en la vuelta anterior.',
          'UNION ALL junta todo. Cuando una vuelta no trae filas, se detiene.',
          'La tabla con nombre (dentro) hace de lista que va creciendo.',
        ],
      },
      {
        titulo: 'Hacia arriba, contando escalones',
        codigo: `-- El camino por encima de Sartenes
WITH RECURSIVE ruta(nombre, padre_id, nivel) AS (
  SELECT nombre, padre_id, 0 FROM categorias WHERE nombre = 'Sartenes'
  UNION ALL
  SELECT c.nombre, c.padre_id, r.nivel + 1
  FROM categorias c
  JOIN ruta r ON c.id = r.padre_id
)
SELECT nombre FROM ruta WHERE nivel > 0 ORDER BY nivel;`,
        subtitulos: [
          'Para subir, el JOIN busca la fila cuyo id es el padre_id que ya tienes.',
          'Por eso la lista tiene que llevar también padre_id.',
          'nivel empieza en 0 y suma 1 por escalón: sirve para ordenar de cerca a lejos.',
          'nivel > 0 quita el punto de partida: no es padre de sí mismo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `JOIN ruta r ON c.padre_id = r.id    -- baja: busca hijos
JOIN ruta r ON c.id = r.padre_id    -- sube: busca el padre`,
        subtitulos: [
          'El error más común: poner el JOIN al revés y bajar cuando querías subir.',
          'Otro: confiar en que salgan en orden. Sin ORDER BY no hay orden garantizado.',
          'Y colar en el resultado la fila de partida.',
        ],
      },
    ],
    traza: {
      codigo: `WITH RECURSIVE ruta(nombre, padre_id, nivel) AS (
  SELECT nombre, padre_id, 0 FROM carpetas WHERE nombre = 'playa'
  UNION ALL
  SELECT c.nombre, c.padre_id, r.nivel + 1
  FROM carpetas c JOIN ruta r ON c.id = r.padre_id
)
SELECT nombre FROM ruta WHERE nivel > 0 ORDER BY nivel`,
      titulo: 'Léelo vuelta a vuelta',
      ayuda: 'La carpeta playa está dentro de 2025, que está dentro de Fotos.',
      rotulo: 'La lista ruta',
      pasos: [
        { l: 2, m: [['nivel 0', 'playa']], nota: 'Punto de partida. Su padre_id es el de 2025.' },
        { l: 5, m: [['nivel 0', 'playa'], ['nivel 1', '2025']], nota: 'Primera vuelta: busca la carpeta cuyo id es ese padre_id.' },
        { l: 5, m: [['nivel 1', '2025'], ['nivel 2', 'Fotos']], nota: 'Segunda vuelta: ahora parte de la fila nueva, 2025.' },
        { l: 5, m: [['filas nuevas', 'ninguna']], nota: 'Fotos no tiene padre (NULL): no coincide con nada y se detiene.' },
        { l: 7, m: [['filas', '2']], s: '2025\nFotos', nota: 'Sin playa, y del más cercano al más lejano.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuándo deja de repetirse la parte recursiva?',
      opciones: ['Después de 10 vueltas', 'Cuando una vuelta no produce filas nuevas', 'Cuando llega a la última fila de la tabla'],
      correcta: 1,
      porque: [
        'No hay un número fijo: depende de la profundidad del árbol.',
        'Eso es. Al llegar arriba, padre_id es NULL y el JOIN no encuentra nada.',
        'El orden de las filas en la tabla no influye.',
      ],
    },
    guiado: {
      enunciado: 'En un hilo de comentarios, saca todos los mensajes a los que responde **jajaja**, del más cercano al primero.',
      codigo: `WITH ___ hilo(texto, responde_a, nivel) AS (
  SELECT texto, responde_a, ___ FROM comentarios WHERE texto = 'jajaja'
  UNION ___
  SELECT c.texto, c.responde_a, h.nivel ___ 1
  FROM comentarios c
  JOIN hilo h ON c.id = h.___
)
SELECT texto FROM hilo WHERE nivel > 0 ORDER BY ___;`,
      huecos: [
        { ok: ['RECURSIVE', 'recursive'], pista: 'La palabra que dice que la lista se llama a sí misma.' },
        { ok: ['0'], pista: 'El punto de partida todavía no ha subido ningún escalón.' },
        { ok: ['ALL', 'all'], pista: 'UNION ... junta todas las filas, sin quitar repetidas.' },
        { ok: ['+'], pista: 'Cada vuelta es un escalón más.' },
        { ok: ['responde_a'], pista: 'La columna que apunta al mensaje de arriba.' },
        { ok: ['nivel'], pista: 'La columna que cuenta los escalones.' },
      ],
    },
  },

  'datos-3': {
    corto: 'Índices compuestos',
    min: 10,
    video: [
      {
        titulo: 'La idea: el índice de un libro',
        codigo: `SELECT texto FROM mensajes
WHERE sala_id = 7 AND enviado >= '2025-03-01'
ORDER BY enviado;

sin índice:  mirar TODOS los mensajes y luego ordenar`,
        subtitulos: [
          'Sin índice, la base lee fila por fila, como buscar una palabra hojeando todo el libro.',
          'Un índice es una lista aparte, ya ordenada, que dice dónde está cada fila.',
          'Ocupa sitio y hace un poco más lentas las escrituras: se crea para consultas concretas.',
        ],
      },
      {
        titulo: 'Dos columnas, y el orden importa',
        codigo: `CREATE INDEX idx_mensajes_sala ON mensajes(sala_id, enviado);

índice:  sala  enviado
         6     2025-04-02
         7     2025-02-10
         7     2025-03-05   <- empieza aquí
         7     2025-03-09   <- y sigue en orden
         8     2025-01-01`,
        subtitulos: [
          'Es como una agenda ordenada por apellido y, dentro de cada apellido, por nombre.',
          'Primero la columna que filtras con "=".',
          'Después la del rango (>=) o la del ORDER BY.',
          'Así las filas buenas están juntas y ya salen ordenadas.',
        ],
      },
      {
        titulo: 'Preguntarle a la base qué hará',
        codigo: `EXPLAIN QUERY PLAN SELECT ...

SCAN mensajes                   lee la tabla entera
SEARCH mensajes USING INDEX     va directa con el índice
USE TEMP B-TREE FOR ORDER BY    tiene que ordenar aparte`,
        subtitulos: [
          'EXPLAIN QUERY PLAN no ejecuta la consulta: cuenta cómo la haría.',
          'Busca SEARCH y desconfía de SCAN.',
          'Si aparece TEMP B-TREE, el índice no está dando el orden.',
          'En el trabajo se mira el plan antes y después de crear el índice.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `ON mensajes(sala_id)            -- encuentra la sala, pero ordena aparte
ON mensajes(texto)              -- la consulta no filtra por texto
dos índices de una columna      -- normalmente usa solo uno`,
        subtitulos: [
          'El error más común: indexar una sola columna y esperar que haga todo.',
          'Otro: poner primero la columna del rango. Después de ella, lo demás ayuda poco.',
          'No indexes todo: cada índice se actualiza en cada escritura.',
        ],
      },
    ],
    traza: {
      codigo: `SELECT texto FROM mensajes
WHERE sala_id = 7 AND enviado >= '2025-03-01'
ORDER BY enviado;
CREATE INDEX idx_sala ON mensajes(sala_id);
CREATE INDEX idx_sala_fecha ON mensajes(sala_id, enviado);`,
      titulo: 'Mira cómo cambia el plan',
      ayuda: 'La misma consulta, con distintos índices.',
      rotulo: 'Plan de la consulta',
      pasos: [
        { l: 2, m: [['plan', 'SCAN'], ['orden', 'TEMP B-TREE']], nota: 'Sin índices: lee todo y ordena al final.' },
        { l: 4, m: [['plan', 'SEARCH (sala_id=?)'], ['orden', 'TEMP B-TREE']], nota: 'Ya encuentra la sala, pero las fechas siguen desordenadas.' },
        { l: 5, m: [['plan', 'SEARCH (sala_id=? AND enviado>?)'], ['orden', 'ya viene']], nota: 'Dentro de la sala 7 las fechas están en orden: no hay nada que ordenar.' },
        { l: 3, m: [['filas leídas', 'solo las buenas']], nota: 'ORDER BY ahora sale gratis gracias al índice.' },
      ],
    },
    quiz: {
      pregunta: 'Para WHERE ciudad = \'Lima\' ORDER BY precio, ¿qué índice conviene?',
      opciones: ['(precio, ciudad)', '(ciudad)', '(ciudad, precio)'],
      correcta: 2,
      porque: [
        'Ordenado primero por precio, las filas de Lima quedan desperdigadas.',
        'Encuentra Lima, pero luego tiene que ordenar por precio aparte.',
        'Eso es: primero la igualdad, después la columna del orden.',
      ],
    },
    guiado: {
      enunciado: 'Acelera la agenda de reservas: filtra por restaurante y por fecha, y ordena por fecha.',
      codigo: `-- SELECT nombre FROM reservas
-- WHERE restaurante_id = 3 AND hora >= '2025-05-01'
-- ORDER BY hora;

___ ___ idx_reservas ON reservas(___, ___);

___ QUERY PLAN
SELECT nombre FROM reservas
WHERE restaurante_id = 3 AND hora >= '2025-05-01'
ORDER BY hora;`,
      huecos: [
        { ok: ['CREATE', 'create'], pista: 'El verbo de SQL para crear.' },
        { ok: ['INDEX', 'index'], pista: 'Índice, en inglés.' },
        { ok: ['restaurante_id'], pista: 'La columna que se filtra con "=" va primero.' },
        { ok: ['hora'], pista: 'La columna del rango y del orden va después.' },
        { ok: ['EXPLAIN', 'explain'], pista: '"Explica", en inglés.' },
      ],
    },
  },

  'datos-4': {
    corto: 'Transacciones: todo o nada',
    min: 10,
    ejemplos: [
      `(lambda db: [transferir(db, 1, 2, 30), db.execute("SELECT id, saldo FROM cuentas").fetchall()][1])(${BANCO})`,
      `(lambda db: [transferir(db, 2, 1, 50), db.execute("SELECT id, saldo FROM cuentas").fetchall()][1])(${BANCO})`,
    ],
    video: [
      {
        titulo: 'La idea: o pasa todo o no pasa nada',
        codigo: `Canjear puntos por un premio:
1. restar 20 puntos al socio
2. crear su cupón

si falla el 2, el 1 tiene que deshacerse`,
        subtitulos: [
          'Entre dos cambios puede fallar cualquier cosa: una regla, la red, la luz.',
          'Una transacción agrupa varios cambios en uno solo: todo o nada.',
          'Confirmar es commit. Deshacer es rollback.',
        ],
      },
      {
        titulo: 'with db: lo hace por ti',
        codigo: `with db:
    db.execute("UPDATE socios SET puntos = puntos - ? WHERE id = ?", (coste, socio))
    db.execute("INSERT INTO cupones VALUES (?, ?)", (socio, premio))
# salió bien -> commit
# hubo un error -> rollback, y el error sigue subiendo`,
        subtitulos: [
          'En sqlite3, la conexión se puede usar con with.',
          'Si el bloque termina sin errores, confirma.',
          'Si salta una excepción, deshace todo y deja que la excepción llegue a quien llamó.',
          'Los datos van con ?, nunca pegados dentro del texto SQL.',
        ],
      },
      {
        titulo: 'Validar antes y dejar que la base vigile',
        codigo: `def canjear(db, socio, premio, coste):
    if coste <= 0:
        raise ValueError("el coste debe ser positivo")
    ...

CREATE TABLE socios(id, puntos CHECK(puntos >= 0))
-- si bajan de 0, la base lanza IntegrityError`,
        subtitulos: [
          'Lo que está mal desde el principio se rechaza antes de tocar la base, con raise.',
          'Un coste negativo sumaría puntos: por eso se comprueba.',
          'CHECK es una regla de la tabla: la base la hace cumplir y lanza el error.',
          'No hace falta mirar el saldo antes: la regla ya salta dentro de la transacción.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `db.execute("UPDATE ...")    # restar
db.commit()                 # mal: ya no se puede deshacer
db.execute("INSERT ...")    # si falla, los puntos se perdieron

try:
    ...
except Exception:
    pass                    # mal: nadie se entera del fallo`,
        subtitulos: [
          'El error más común: confirmar en medio, o no usar transacción.',
          'Otro: tragarse la excepción. Quien llama cree que todo salió bien.',
          'Con dinero real, un cambio a medias es dinero que desaparece.',
        ],
      },
    ],
    traza: {
      codigo: `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE cajas(huevos INTEGER CHECK(huevos >= 0))")
db.execute("INSERT INTO cajas VALUES (6)")
db.commit()
try:
    with db:
        db.execute("UPDATE cajas SET huevos = huevos - 2")
        db.execute("UPDATE cajas SET huevos = huevos - 10")
except sqlite3.IntegrityError as error:
    print("No se pudo:", error)
print(db.execute("SELECT huevos FROM cajas").fetchone()[0])`,
      notas: {
        1: 'Trae sqlite3.',
        2: 'Una base de datos de prueba en memoria.',
        3: 'La regla CHECK prohíbe tener menos de 0 huevos.',
        4: 'Hay 6 huevos.',
        5: 'commit confirma lo anterior.',
        6: 'Vamos a intentar algo que puede fallar.',
        7: 'with db agrupa los cambios. Python vuelve a esta línea al salir: confirma si fue bien, o deshace si hubo error.',
        8: 'Quita 2: quedarían 4, todavía sin confirmar.',
        9: 'Quitar 10 dejaría -6: la regla salta y lanza IntegrityError.',
        10: 'El error llegó hasta aquí. Antes, with ya deshizo los dos cambios.',
        11: 'Avisa de lo que pasó.',
        12: 'Siguen los 6: ni siquiera quedó el primer cambio.',
        fin: 'Fin. Todo o nada.',
      },
    },
    quiz: {
      pregunta: 'Al final, ¿cuántos huevos hay en la caja?',
      expr: 'db.execute("SELECT huevos FROM cajas").fetchone()[0]',
      opciones: ['6', '4', '-6'],
      correcta: 0,
      porque: [
        'Eso es: el fallo del segundo cambio deshizo también el primero.',
        'Así quedaría sin transacción, con el primer cambio ya confirmado.',
        'La regla CHECK impide guardar un número negativo.',
      ],
    },
    guiado: {
      enunciado: 'Completa **canjear** puntos: resta los puntos y crea el cupón, o no hace nada.',
      codigo: `import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE socios(id INTEGER, puntos INTEGER CHECK(puntos >= 0));
CREATE TABLE cupones(socio INTEGER, premio TEXT NOT NULL);
INSERT INTO socios VALUES (1, 50);
""")

def canjear(db, socio, premio, coste):
    if coste <= 0:
        raise ___("el coste debe ser positivo")
    ___ db:
        db.execute("UPDATE socios SET puntos = puntos - ___ WHERE id = ?", (coste, socio))
        db.execute("INSERT INTO cupones VALUES (?, ___)", (socio, premio))

canjear(db, 1, "taza", 20)
try:
    canjear(db, 1, None, 10)      # sin premio: falla el cupón
except sqlite3.IntegrityError:
    pass`,
      huecos: [
        { ok: ['ValueError'], pista: 'El error de Python para un valor que no sirve.' },
        { ok: ['with'], pista: 'La palabra que abre un bloque que confirma o deshace solo.' },
        { ok: ['?'], pista: 'El marcador donde va un dato.' },
        { ok: ['?'], pista: 'El mismo marcador, para el segundo dato.' },
      ],
      comprueba: 'db.execute("SELECT puntos FROM socios").fetchone() == (30,) and db.execute("SELECT premio FROM cupones").fetchall() == [("taza",)] and not db.in_transaction',
    },
  },

  'datos-5': {
    corto: 'Diagnosticar una consulta lenta',
    min: 12,
    video: [
      {
        titulo: 'La idea: primero el médico pregunta',
        codigo: `# El historial de pedidos pasó de 200 ms a 6 s

## Confirmar y acotar
- ¿Cuánto tarda de verdad? Mirar p50, p95 y p99.
- ¿Desde cuándo? ¿Hubo un despliegue, una carga de datos?
- ¿Es esa consulta o va lento todo?
- Repetirla con los mismos datos en una copia.`,
        subtitulos: [
          'Antes de recetar hay que medir. "Va lento" no es un dato.',
          'p95 es el tiempo que no superan 95 de cada 100 peticiones.',
          'Saber cuándo empezó reduce mucho la lista de sospechosos.',
        ],
      },
      {
        titulo: 'Los sospechosos',
        codigo: `Plan de ejecución   EXPLAIN: ¿usa índice o recorre la tabla?
Índices             ¿falta alguno? ¿alguien lo borró?
Estadísticas        ¿viejas? ANALYZE las actualiza
Bloqueos            ¿espera a una transacción larga?
Volumen             ¿la tabla creció 10 veces?
N+1                 1 consulta + 1 por cada fila = 501 viajes
Caché y máquina     ¿dejó de acertar? ¿CPU, disco, memoria?`,
        subtitulos: [
          'El plan de ejecución es la radiografía: casi siempre se empieza por él.',
          'La base elige el plan según sus estadísticas. Si están viejas, elige mal.',
          'El código puede ser el mismo y los datos haber crecido muchísimo.',
          'N+1: pedir una lista y luego hacer otra consulta por cada elemento.',
        ],
      },
      {
        titulo: 'Arreglar, comprobar y prevenir',
        codigo: `## Arreglos, del más suave al más fuerte
1. ANALYZE   2. índice   3. reescribir   4. caché   5. partir o archivar

## Verificar
- Un cambio cada vez. Medir antes y después en staging.
- Comprobar que escribir no se volvió más lento.

## Prevenir
- Alerta si p95 pasa de 500 ms. Registro de consultas lentas.
- Anotar los pasos en un runbook.`,
        subtitulos: [
          'Primero lo barato y fácil de deshacer.',
          'Staging es una copia de producción para probar sin riesgo.',
          'Un runbook es la receta escrita para la próxima vez que suene la alarma.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Mal:  "Le subimos RAM al servidor y creamos cinco índices."

- no sabes cuál era el problema
- no sabes qué lo arregló
- las escrituras quedan más lentas`,
        subtitulos: [
          'El error más común: probar cosas a ciegas, y varias a la vez.',
          'Otro: arreglarlo y no poner ninguna alerta. Volverá.',
          'Una buena guía dice qué miras, en qué orden y cómo sabes que funcionó.',
        ],
      },
    ],
    traza: {
      codigo: `La alerta dice que el historial tarda 6 s
Las métricas muestran que empezó tras importar 2 millones de filas
EXPLAIN dice que ahora recorre la tabla entera
Se ejecuta ANALYZE: el plan sigue igual
Se crea un índice en una copia y se mide
Se aplica en producción y se añade una alerta`,
      titulo: 'Un diagnóstico real, paso a paso',
      ayuda: 'Avanza y mira cómo se descartan sospechosos.',
      rotulo: 'Lo que sabemos',
      pasos: [
        { l: 1, m: [['p95', '6 s'], ['antes', '200 ms']], nota: 'El problema está confirmado con un número.' },
        { l: 2, m: [['sospechoso', 'volumen']], nota: 'Nadie tocó el código, pero los datos sí cambiaron.' },
        { l: 3, m: [['plan', 'recorre toda la tabla']], nota: 'El plan enseña dónde se va el tiempo.' },
        { l: 4, m: [['estadísticas', 'descartadas']], nota: 'El arreglo más suave se prueba primero. No bastó.' },
        { l: 5, m: [['copia', '150 ms']], nota: 'Se mide antes y después con los mismos datos.' },
        { l: 6, m: [['p95', '160 ms'], ['alerta', 'puesta']], nota: 'Verificado en producción y vigilado para la próxima.' },
      ],
    },
    quiz: {
      pregunta: 'La pantalla pide 100 pedidos y luego hace una consulta por cada pedido para traer el cliente. ¿Qué es?',
      opciones: ['Un bloqueo', 'Estadísticas viejas', 'El problema N+1'],
      correcta: 2,
      porque: [
        'Un bloqueo es esperar a que otra transacción suelte algo.',
        'Las estadísticas afectan al plan de una consulta, no a cuántas consultas lanza el código.',
        'Eso es: 1 consulta para la lista y N más, una por elemento. Se arregla pidiéndolo todo junto.',
      ],
    },
    guiado: {
      enunciado: 'Completa el runbook para un informe de ventas que se volvió lento.',
      codigo: `1. Confirmar: mirar la latencia ___ en las métricas.
2. Ver el plan de ejecución con ___.
3. Si falta uno, crear un ___.
4. Si las estadísticas son viejas, ejecutar ___.
5. Revisar si espera por ___ de otra transacción.
6. Buscar el patrón ___: una consulta por cada fila.
7. Medir antes y después en ___.
8. Poner una ___ para enterarse la próxima vez.`,
      huecos: [
        { ok: ['p95', 'P95', 'p99'], pista: 'El percentil: lo que no superan 95 de cada 100.' },
        { ok: ['EXPLAIN', 'explain', 'EXPLAIN ANALYZE'], pista: 'La palabra de SQL que "explica" el plan.' },
        { ok: ['índice', 'indice'], pista: 'La lista ordenada que evita leer toda la tabla.' },
        { ok: ['ANALYZE', 'analyze'], pista: 'El comando que actualiza las estadísticas.' },
        { ok: ['bloqueos', 'bloqueo', 'locks'], pista: 'Cuando alguien tiene "cerrada" una fila y los demás esperan.' },
        { ok: ['N+1', 'n+1'], pista: 'Una letra, un signo y un número.' },
        { ok: ['staging', 'Staging'], pista: 'La copia de producción para ensayar.' },
        { ok: ['alerta'], pista: 'El aviso automático.' },
      ],
    },
  },
};
