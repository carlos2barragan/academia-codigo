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
};
