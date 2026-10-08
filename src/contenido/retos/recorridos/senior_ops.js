// El recorrido "Mira → Entiende → Practica guiado" de la ruta senior "Seguridad y operación" (ops-1 a ops-5).
// Cada ejemplo es PARECIDO al reto, nunca su solución. El formato está en FORMATO.md.

// Una base de datos de juguete, escrita en una sola expresión, para que "Ejecutar" pueda probar ops-1.
const BASE = `__import__("sqlite3").connect(":memory:").executescript("CREATE TABLE usuarios(id INTEGER PRIMARY KEY, nombre, email); INSERT INTO usuarios VALUES (1,'Ana','ana@x.com'), (2,'Luis','luis@x.com')").connection`;

module.exports = {
  'ops-1': {
    corto: 'Inyección SQL',
    min: 9,
    ejemplos: [`buscar_usuario(${BASE}, "Ana")`, `buscar_usuario(${BASE}, "' OR '1'='1")`, 'buscar_por_ids(None, [])'],
    video: [
      {
        titulo: 'La idea: la orden y el dato van aparte',
        codigo: `# La orden (la escribes tú):
SELECT precio FROM productos WHERE nombre = ?

# El dato (lo escribe cualquiera desde fuera):
"teclado"`,
        subtitulos: [
          'Piensa en un formulario impreso: el texto ya está, y tú solo rellenas la casilla.',
          'Lo que se escribe en la casilla no puede cambiar las preguntas del formulario.',
          'En SQL la casilla es el signo ?. El dato viaja aparte.',
        ],
      },
      {
        titulo: 'Consultas con marcadores',
        codigo: `def precio_de(db, nombre):
    sql = "SELECT precio FROM productos WHERE nombre = ?"
    return db.execute(sql, (nombre,)).fetchall()`,
        subtitulos: [
          'execute recibe dos cosas: el texto SQL y, aparte, los valores.',
          'El ? no lleva comillas alrededor: la base de datos ya sabe que ahí va un dato.',
          '(nombre,) es una tupla de un solo elemento: la coma es obligatoria.',
          'En el trabajo, esta es la forma normal. No es un extra para los casos raros.',
        ],
      },
      {
        titulo: 'Varios valores: IN (...)',
        codigo: `codigos = [4, 7, 9]
marcas = ",".join("?" * len(codigos))   # "?,?,?"
sql = f"SELECT nombre FROM productos WHERE codigo IN ({marcas})"
db.execute(sql, codigos)`,
        subtitulos: [
          'WHERE codigo IN (4, 7, 9) trae las filas cuyo código esté en la lista.',
          '"?" * 3 da "???", y ",".join lo separa: "?,?,?". Un ? por cada valor.',
          'El f-string solo mete signos ?, nunca datos. Los datos siguen yendo aparte.',
          'Si la lista está vacía, no hace falta preguntar nada: devuelve [] directamente.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `nombre = "x' OR '1'='1"
sql = f"SELECT * FROM productos WHERE nombre = '{nombre}'"
# queda:  WHERE nombre = 'x' OR '1'='1'
#         siempre es verdad: devuelve TODA la tabla`,
        subtitulos: [
          'El error más común: pegar el dato dentro del texto SQL con f-string o con +.',
          'La comilla del atacante cierra tu texto, y lo que sigue pasa a ser orden SQL.',
          'Con eso pueden leer datos de otros clientes, o más. Es un fallo clásico de OWASP.',
          'Quitar comillas a mano no es la solución: usa siempre marcadores ?.',
        ],
      },
    ],
    traza: {
      codigo: `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE frutas(nombre TEXT)")
db.execute("INSERT INTO frutas VALUES ('kiwi'), ('pera')")
raro = "x' OR '1'='1"
mal = f"SELECT nombre FROM frutas WHERE nombre = '{raro}'"
print(db.execute(mal).fetchall())
bien = "SELECT nombre FROM frutas WHERE nombre = ?"
print(db.execute(bien, (raro,)).fetchall())`,
      notas: {
        1: 'Trae sqlite3, una base de datos pequeña que viene con Python.',
        2: 'Crea una base de datos de prueba que vive solo en memoria.',
        3: 'Crea la tabla frutas.',
        4: 'Mete dos frutas.',
        5: 'Imagina que esto lo escribió un atacante en una casilla de búsqueda.',
        6: 'Mal: el texto se pega dentro del SQL. Mira en la memoria cómo queda la orden en mal.',
        7: 'Salen todas las frutas, aunque nadie se llama así: la inyección funcionó.',
        8: 'Bien: la orden lleva un ? y ningún dato.',
        9: 'El dato va aparte. Se busca una fruta que se llame literalmente así, y no hay ninguna.',
        fin: 'Fin. La primera consulta filtró toda la tabla; la segunda no devolvió nada.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve la consulta segura (bien) cuando se le pasa el texto raro?',
      expr: 'db.execute(bien, (raro,)).fetchall()',
      opciones: ['[("kiwi",), ("pera",)]', '[]', 'None'],
      correcta: 1,
      porque: [
        'Eso hace la versión con f-string. Con ?, el texto raro no puede cambiar la orden.',
        'Eso es. Se busca una fruta con ese nombre tal cual, y no existe: lista vacía.',
        'fetchall siempre da una lista. Si no hay filas, la lista está vacía.',
      ],
    },
    guiado: {
      enunciado: 'Completa las dos búsquedas de libros para que ningún dato quede pegado dentro del SQL.',
      codigo: `import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE libros(codigo INTEGER, titulo TEXT)")
db.execute("INSERT INTO libros VALUES (1,'Momo'), (2,'Dune'), (3,'Emma')")

def codigo_de(titulo):
    sql = "SELECT codigo FROM libros WHERE titulo = ___"
    return db.execute(sql, (titulo___)).fetchall()

def titulos_de(codigos):
    if not codigos:
        return ___
    marcas = ",".___("?" * len(codigos))
    sql = f"SELECT titulo FROM libros WHERE codigo IN ({marcas}) ORDER BY codigo"
    return db.execute(sql, ___).fetchall()`,
      huecos: [
        { ok: ['?'], pista: 'El signo que marca el sitio donde va un dato.' },
        { ok: [','], pista: 'Para que los paréntesis formen una tupla de un solo elemento falta un signo.' },
        { ok: ['[]', 'list()'], pista: 'Sin códigos no hay resultados: una lista vacía.' },
        { ok: ['join'], pista: 'El método que une trozos poniendo una coma entre ellos.' },
        { ok: ['codigos', 'list(codigos)', 'tuple(codigos)'], pista: 'Los valores que van aparte: la lista que recibiste.' },
      ],
      comprueba: 'codigo_de("Dune") == [(2,)] and codigo_de("x\' OR \'1\'=\'1") == [] and titulos_de([1, 3]) == [("Momo",), ("Emma",)] and titulos_de([]) == []',
    },
  },

  'ops-2': {
    corto: 'Autoescalado en Kubernetes',
    min: 9,
    video: [
      {
        titulo: 'La idea: abrir más cajas',
        codigo: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: web
spec:
  scaleTargetRef:        # a quién vigila
    apiVersion: apps/v1
    kind: Deployment
    name: web
  minReplicas: 2         # nunca menos
  maxReplicas: 8         # nunca más`,
        subtitulos: [
          'En el súper, si crece la cola abren más cajas; si no hay nadie, cierran algunas.',
          'El HorizontalPodAutoscaler (HPA) hace eso con tus pods: sube y baja las copias.',
          'scaleTargetRef dice qué Deployment manda. min y max son los límites.',
          'El máximo también protege la factura: sin tope, un pico puede salir muy caro.',
        ],
      },
      {
        titulo: 'Cuándo crecer: la CPU',
        codigo: `  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 60   # objetivo: 60 %`,
        subtitulos: [
          'metrics va dentro de spec y dice qué mirar. Aquí, la CPU media de los pods.',
          'Si la media sube de 60 %, añade copias; si baja mucho, las quita.',
          'Ese porcentaje es sobre la CPU que el pod pidió en resources.requests.',
          'En el trabajo se deja margen: los pods nuevos tardan un rato en arrancar.',
        ],
      },
      {
        titulo: 'No apagar todo a la vez',
        codigo: `apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: web
spec:
  maxUnavailable: 1      # como mucho 1 caído a propósito
  selector:
    matchLabels:
      app: web           # qué pods protege`,
        subtitulos: [
          'A veces hay que vaciar un servidor para actualizarlo, y sus pods se desalojan.',
          'El PodDisruptionBudget (PDB) pone un límite a esos desalojos voluntarios.',
          'maxUnavailable dice cuántos pueden faltar. minAvailable, cuántos deben quedar.',
          'selector elige los pods por su etiqueta. Se usa uno de los dos, no ambos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `containers:
  - name: web
    image: acme/web:3.1
    resources:
      requests:
        cpu: 200m      # sin esto, el HPA no puede calcular el %`,
        subtitulos: [
          'El error más común: crear el HPA y no poner requests de CPU en los pods.',
          'Sin saber cuánto pidió el pod, no hay porcentaje, y el HPA no escala.',
          'Otro clásico: poner dos objetos en un archivo sin la línea --- entre ellos.',
        ],
      },
    ],
    traza: {
      codigo: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: tienda
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: tienda
  minReplicas: 4
  maxReplicas: 12
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 50
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: tienda
spec:
  minAvailable: 3
  selector:
    matchLabels:
      app: tienda`,
      titulo: 'Léelo como lo lee Kubernetes',
      pasos: [
        { l: 2, m: [['objeto', 'HPA']], nota: 'apiVersion y kind dicen qué objeto es. Este ajusta cuántas copias hay.' },
        { l: 8, m: [['objeto', 'HPA'], ['vigila', 'Deployment tienda']], nota: 'scaleTargetRef señala al Deployment que va a escalar.' },
        { l: 11, m: [['réplicas', 'de 4 a 12']], nota: 'Pase lo que pase, habrá como mínimo 4 y como máximo 12.' },
        { l: 18, m: [['réplicas', 'de 4 a 12'], ['objetivo', 'CPU 50 %']], nota: 'Si la media pasa de 50 %, crece. Con 4 pods al 100 %, pasaría a 8.' },
        { l: 19, m: [['siguiente', 'otro objeto']], nota: 'Tres guiones separan dos objetos dentro del mismo archivo.' },
        { l: 25, m: [['siempre en pie', '3 pods']], nota: 'El PDB: al vaciar un servidor, no se desaloja un pod si quedarían menos de 3.' },
        { l: 28, m: [['protege', 'app: tienda']], nota: 'La etiqueta del selector debe coincidir con la de los pods.' },
        { l: null, m: [['copias', 'automáticas'], ['mantenimiento', 'sin cortes']], nota: 'Un objeto responde a la carga y el otro cuida los mantenimientos.' },
      ],
    },
    quiz: {
      pregunta: 'Hay 4 pods al 90 % de CPU y el HPA tiene objetivo 60 % (máximo 10). ¿Qué hace?',
      opciones: ['Sube a 6 pods', 'Reinicia los 4 pods', 'Le da más CPU a cada pod'],
      correcta: 0,
      porque: [
        'Eso es. El trabajo de 4 pods al 90 % repartido al 60 % necesita 6 pods.',
        'El HPA no reinicia nada: solo cambia el número de copias.',
        'Eso sería escalado vertical. El HPA es horizontal: añade o quita pods.',
      ],
    },
    guiado: {
      enunciado: 'Para el Deployment **buscador**: de 2 a 5 réplicas con CPU al 50 %, y siempre al menos 1 pod disponible.',
      codigo: `apiVersion: autoscaling/___
kind: HorizontalPodAutoscaler
metadata:
  name: buscador
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: ___
    name: buscador
  minReplicas: 2
  ___: 5
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          ___: 50
---
apiVersion: policy/v1
kind: ___
metadata:
  name: buscador
spec:
  ___: 1
  selector:
    matchLabels:
      app: buscador`,
      huecos: [
        { ok: ['v2'], pista: 'La versión de autoscaling que permite la lista metrics.' },
        { ok: ['Deployment'], pista: 'El tipo de objeto que gestiona las copias de la aplicación.' },
        { ok: ['maxReplicas'], pista: 'La pareja de minReplicas.' },
        { ok: ['averageUtilization'], pista: 'Significa "uso medio", en inglés y en camelCase.' },
        { ok: ['PodDisruptionBudget'], pista: 'El objeto que limita los desalojos: PodDisruption...' },
        { ok: ['minAvailable'], pista: 'Cuántos pods deben quedar disponibles como mínimo.' },
      ],
    },
  },

  'ops-3': {
    corto: 'SLO y alertas',
    min: 9,
    video: [
      {
        titulo: 'La idea: una promesa con margen',
        codigo: `# Promesa (SLO): el 99 % de las peticiones salen bien
# Margen (presupuesto de error): el 1 % puede fallar
# En 30 días, ese 1 % equivale a 432 minutos de caída total`,
        subtitulos: [
          'Un SLO es una promesa medible sobre tu servicio. Nadie promete el 100 %.',
          'Lo que sobra es el presupuesto de error: cuánto puedes fallar sin romper la promesa.',
          'Una alerta avisa cuando estás gastando ese presupuesto demasiado rápido.',
        ],
      },
      {
        titulo: 'Qué parte está fallando',
        codigo: `sum(rate(peticiones_total{codigo=~"4.."}[5m]))
  /
sum(rate(peticiones_total[5m]))`,
        subtitulos: [
          'peticiones_total es un contador: solo sube. rate() dice cuánto sube por segundo.',
          '[5m] mira los últimos 5 minutos, y sum junta todos los pods.',
          'codigo=~"4.." filtra con un patrón: un 4 seguido de dos caracteres cualesquiera.',
          'Errores dividido entre total da una proporción: 0.05 es un 5 %.',
        ],
      },
      {
        titulo: 'La regla de alerta',
        codigo: `groups:
  - name: acceso
    rules:
      - alert: LoginsFallando
        expr: errores_login_ratio > 0.10
        for: 5m
        labels:
          severity: ticket
        annotations:
          summary: "Muchos inicios de sesión fallan"
          runbook_url: "https://wiki.interna/runbooks/login"`,
        subtitulos: [
          'Las reglas van en groups, cada grupo con un name y una lista rules.',
          'expr es la condición. for exige que dure ese tiempo antes de avisar.',
          'severity: page despierta a la persona de guardia; ticket puede esperar a mañana.',
          'summary explica qué pasa y runbook_url lleva a los pasos para arreglarlo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `- alert: Errores
  expr: peticiones_total{codigo="500"} > 100   # mal
  # el contador nunca baja: al pasar de 100, suena para siempre`,
        subtitulos: [
          'El error más común: alertar sobre el contador en bruto, sin rate().',
          'Otro: no poner for, y que un pico de 20 segundos despierte a alguien de madrugada.',
          'Y otro: contar errores sueltos. Importa la proporción sobre el total.',
          'En el trabajo, demasiadas falsas alarmas hacen que se ignoren las de verdad.',
        ],
      },
    ],
    traza: {
      codigo: `groups:
  - name: pagos
    rules:
      - alert: CobrosFallando
        expr: |
          sum(rate(cobros_total{estado="rechazado"}[10m]))
            /
          sum(rate(cobros_total[10m])) > 0.2
        for: 15m
        labels:
          severity: ticket
        annotations:
          summary: "Más del 20% de cobros rechazados"
          runbook_url: "https://wiki.interna/runbooks/cobros"`,
      titulo: 'Léelo como lo lee Prometheus',
      pasos: [
        { l: 2, m: [['grupo', 'pagos']], nota: 'Las reglas se agrupan. El grupo necesita un nombre.' },
        { l: 4, m: [['alerta', 'CobrosFallando']], nota: 'El nombre que verás en el aviso.' },
        { l: 5, m: [['expr', 'varias líneas']], nota: 'La barra | permite escribir la consulta en varias líneas.' },
        { l: 6, m: [['arriba', 'rechazados por segundo']], nota: 'Parte de arriba: solo los cobros rechazados, en los últimos 10 minutos.' },
        { l: 8, m: [['proporción', 'rechazados / total'], ['umbral', '0.2 (20 %)']], nota: 'Se divide entre todos los cobros y se compara con el 20 %.' },
        { l: 9, m: [['espera', '15 minutos']], nota: 'La condición debe aguantar 15 minutos seguidos. Mientras, está "pendiente".' },
        { l: 11, m: [['urgencia', 'ticket']], nota: 'Las etiquetas deciden a quién y cómo se avisa.' },
        { l: 14, m: [['qué hacer', 'ver el runbook']], nota: 'Quien reciba el aviso tiene a mano los pasos a seguir.' },
        { l: null, m: [['avisa', 'solo si es grave y dura']], nota: 'Una buena alerta es de síntomas (algo le falla al cliente) y se puede actuar.' },
      ],
    },
    quiz: {
      pregunta: 'La regla tiene for: 10m. La condición se cumple 3 minutos y luego se arregla sola. ¿Avisa?',
      opciones: ['Sí, en cuanto pasa del umbral', 'No: tendría que durar 10 minutos seguidos', 'Sí, pero 10 minutos más tarde'],
      correcta: 1,
      porque: [
        'Eso pasaría sin for. Con for, primero queda pendiente.',
        'Eso es. Si la condición deja de cumplirse antes, la cuenta vuelve a empezar.',
        'for no retrasa un aviso ya decidido: exige que el problema siga ahí.',
      ],
    },
    guiado: {
      enunciado: 'Completa la alerta **SubidasFallando**: más del 10 % de subidas con error en 5 minutos, mantenido 15 minutos.',
      codigo: `___:
  - name: subidas
    rules:
      - ___: SubidasFallando
        expr: |
          sum(___(subidas_total{resultado="error"}[5m]))
            /
          sum(rate(subidas_total[___])) > ___
        ___: 15m
        labels:
          severity: ticket
        annotations:
          summary: "Más del 10% de subidas fallan"
          ___: "https://wiki.interna/runbooks/subidas"`,
      huecos: [
        { ok: ['groups'], pista: 'La primera clave del archivo, en plural.' },
        { ok: ['alert'], pista: 'La clave que le da nombre a la alerta.' },
        { ok: ['rate'], pista: 'La función que convierte un contador en velocidad por segundo.' },
        { ok: ['5m'], pista: 'La misma ventana de tiempo que arriba.' },
        { ok: ['0.10', '0.1'], pista: 'El 10 % escrito como proporción.' },
        { ok: ['for'], pista: 'Tres letras: cuánto debe durar antes de avisar.' },
        { ok: ['runbook_url'], pista: 'El enlace a los pasos para arreglarlo: runbook_...' },
      ],
    },
  },

  'ops-4': {
    corto: 'Contenedor y red seguros',
    min: 10,
    video: [
      {
        titulo: 'La idea: solo las llaves necesarias',
        codigo: `containers:
  - name: informes
    image: acme/informes:2.4.0
    securityContext:
      runAsNonRoot: true    # no puede arrancar como root
      runAsUser: 10001      # usuario normal, por número`,
        subtitulos: [
          'A un repartidor le abres el portal, no le das las llaves de toda la casa.',
          'Se llama mínimo privilegio: cada programa puede hacer solo lo que necesita.',
          'root es el usuario que puede todo. Con runAsNonRoot: true, Kubernetes lo rechaza.',
          'Si la imagen arranca como root, el contenedor no se inicia: hay que arreglar la imagen.',
        ],
      },
      {
        titulo: 'Cerrar el resto de puertas',
        codigo: `securityContext:
  readOnlyRootFilesystem: true      # no puede escribir en su disco
  allowPrivilegeEscalation: false   # no puede ganar más permisos
  capabilities:
    drop: ["ALL"]                   # sin poderes especiales de Linux`,
        subtitulos: [
          'Estas líneas van en el securityContext del contenedor, no del pod.',
          'Disco de solo lectura: quien se cuele no puede dejar archivos ni cambiar el programa.',
          'Las capacidades son trozos del poder de root. drop ALL los quita todos.',
          'Si la app necesita escribir temporales, se le monta un volumen emptyDir en /tmp.',
        ],
      },
      {
        titulo: 'La red: quién puede entrar',
        codigo: `apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: basedatos
spec:
  podSelector:
    matchLabels: { app: basedatos }    # a quién protege
  policyTypes: [Ingress]               # tráfico de entrada
  ingress:
    - from:
        - podSelector:
            matchLabels: { app: backend }
      ports:
        - { protocol: TCP, port: 5432 }`,
        subtitulos: [
          'Por defecto, en Kubernetes cualquier pod puede hablar con cualquier otro.',
          'Una NetworkPolicy elige pods y, desde ese momento, solo entra lo que ella permita.',
          'from dice desde qué pods; ports, por qué puerto. Aquí: backend al puerto 5432.',
          'Hace falta un complemento de red que las aplique; sin él, no hacen nada.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `ingress:
  - from:
      - podSelector: { matchLabels: { app: backend } }
  - ports:                  # mal: el guion crea OTRA regla
      - port: 5432

# así entran: backend a cualquier puerto,
# y CUALQUIERA al puerto 5432`,
        subtitulos: [
          'El error más común: un guion de más delante de ports.',
          'En una misma regla, from y ports se cumplen los dos a la vez.',
          'En dos reglas separadas basta con cumplir una, y la puerta queda abierta.',
          'Sin guion y alineado con from: así es una sola regla.',
        ],
      },
    ],
    traza: {
      codigo: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: informes
spec:
  replicas: 3
  selector:
    matchLabels:
      app: informes
  template:
    metadata:
      labels:
        app: informes
    spec:
      containers:
        - name: informes
          image: acme/informes:2.4.0
          securityContext:
            runAsNonRoot: true
          volumeMounts:
            - { name: temporales, mountPath: /tmp }
      volumes:
        - name: temporales
          emptyDir: {}`,
      titulo: 'Dónde va cada cosa en un Deployment',
      pasos: [
        { l: 2, m: [['objeto', 'Deployment']], nota: 'Un Deployment mantiene varias copias de tu aplicación.' },
        { l: 6, m: [['copias', '3']], nota: 'replicas dice cuántos pods quieres.' },
        { l: 9, m: [['copias', '3'], ['selector', 'app: informes']], nota: 'selector: qué pods son suyos.' },
        { l: 13, m: [['etiqueta del pod', 'app: informes']], nota: 'La plantilla pone esa misma etiqueta. Tienen que coincidir. La NetworkPolicy también la usa.' },
        { l: 17, m: [['imagen', 'acme/informes:2.4.0']], nota: 'Una versión fija, no latest: así sabes qué se está ejecutando.' },
        { l: 19, m: [['seguridad', 'sin root']], nota: 'securityContext está dentro del contenedor. Aquí van también las demás restricciones.' },
        { l: 24, m: [['se puede escribir', 'solo en /tmp']], nota: 'emptyDir es una carpeta vacía y temporal: el único sitio escribible si el disco es de solo lectura.' },
        { l: null, m: [['pods', '3 y con pocos permisos']], nota: 'Para añadir una NetworkPolicy en el mismo archivo, se separa con una línea ---.' },
      ],
    },
    quiz: {
      pregunta: 'Una NetworkPolicy elige los pods app: pagos, con policyTypes: [Ingress] y ninguna regla ingress. ¿Qué pods pueden conectarse a ellos?',
      opciones: ['Todos, como antes', 'Ninguno: la entrada queda bloqueada', 'Solo los de su mismo Deployment'],
      correcta: 1,
      porque: [
        'Antes sí. Al elegirlos una política, solo entra lo que se permita.',
        'Eso es. No hay nada permitido, así que no entra ningún otro pod.',
        'No hay excepción automática: si quieres eso, hay que escribirlo en una regla.',
      ],
    },
    guiado: {
      enunciado: 'Blinda **informes**: sin privilegios, disco de solo lectura, y que solo **panel** pueda entrar por el puerto 9100.',
      codigo: `      containers:
        - name: informes
          image: acme/informes:2.4.0
          securityContext:
            runAsNonRoot: ___
            ___: true     # disco de solo lectura
            allowPrivilegeEscalation: ___
            capabilities:
              ___: ["ALL"]
---
apiVersion: networking.k8s.io/v1
kind: ___
metadata:
  name: informes-solo-panel
spec:
  ___:
    matchLabels:
      app: informes
  policyTypes:
    - ___
  ingress:
    - ___:
        - podSelector:
            matchLabels:
              app: panel
      ports:
        - protocol: TCP
          port: 9100`,
      huecos: [
        { ok: ['true'], pista: 'Queremos activar la prohibición de root.' },
        { ok: ['readOnlyRootFilesystem'], pista: 'readOnly + Root + Filesystem, en camelCase.' },
        { ok: ['false'], pista: 'No se permite ganar privilegios.' },
        { ok: ['drop'], pista: 'La palabra inglesa para "soltar" o quitar capacidades.' },
        { ok: ['NetworkPolicy'], pista: 'El objeto que controla el tráfico de red.' },
        { ok: ['podSelector'], pista: 'La clave que elige a qué pods se aplica la política.' },
        { ok: ['Ingress'], pista: 'El tipo para el tráfico de entrada, con mayúscula inicial.' },
        { ok: ['from'], pista: 'Significa "desde": quién puede entrar.' },
      ],
    },
  },

  'ops-5': {
    corto: 'Postmortem sin culpables',
    min: 9,
    video: [
      {
        titulo: 'La idea: revisar el sistema',
        codigo: `# Culpa:    "Marta olvidó renovar el certificado"
# Sistema:  "Nada avisaba de que el certificado iba a caducar"`,
        subtitulos: [
          'Un postmortem es el informe que se escribe después de un incidente.',
          'No busca culpables: busca por qué el sistema permitió que pasara.',
          'Si la gente teme un castigo, esconde los detalles, y el fallo se repite.',
        ],
      },
      {
        titulo: 'Impacto y línea de tiempo',
        codigo: `## Resumen e impacto
La web estuvo caída 25 minutos. Unas 300 visitas fallaron.

## Línea de tiempo
09:00 caduca el certificado
09:12 un cliente avisa por correo
09:25 certificado renovado, servicio recuperado`,
        subtitulos: [
          'Empieza por lo que le importa a cualquiera: qué pasó y cuánto dolió, con números.',
          'La línea de tiempo lleva horas concretas, solo hechos.',
          'Fíjate en los huecos: 12 minutos sin que nadie del equipo lo supiera.',
        ],
      },
      {
        titulo: 'Los cinco porqués',
        codigo: `## Causa raíz (5 porqués)
1. ¿Por qué cayó? El certificado caducó.
2. ¿Por qué caducó? No se renovó a tiempo.
3. ¿Por qué no? La renovación era manual.
4. ¿Por qué no lo vimos? No había alerta de caducidad.
5. ¿Por qué? Los certificados no tienen un equipo dueño.`,
        subtitulos: [
          'Cada respuesta se convierte en la siguiente pregunta.',
          'Se para al llegar a algo del proceso que se puede cambiar.',
          'Cinco es una guía, no una ley: a veces hay varias causas a la vez.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `## Acciones
- Tener más cuidado.                          # mal
- Alertar 30 días antes de caducar.
  Responsable: Plataforma. Fecha: 10 de marzo.   # bien`,
        subtitulos: [
          'El error más común: acciones vagas, que no cambian nada.',
          'Cada acción lleva qué se hará, quién responde y para qué fecha.',
          'Anota también qué salió bien y qué salió mal: lo bueno conviene repetirlo.',
        ],
      },
    ],
    traza: {
      codigo: `## Resumen e impacto
Subir fotos falló 40 minutos; 85 clientes afectados.
## Línea de tiempo
14:05 disco al 100 %. 14:20 avisa soporte. 14:45 resuelto.
## Causa raíz (5 porqués)
El disco se llenó porque nada borraba los temporales.
## Qué salió bien
La guardia respondió en 5 minutos.
## Qué salió mal
Nos avisó un cliente, no una alerta.
## Acciones
Alerta de disco al 80 %. Responsable: Plataforma. Fecha: 3 de mayo.`,
      titulo: 'Las partes de un postmortem',
      ayuda: 'Avanza y mira para qué sirve cada sección.',
      pasos: [
        { l: 2, m: [['duración', '40 min'], ['afectados', '85 clientes']], nota: 'El impacto en dos números. Quien solo lea esto ya sabe la gravedad.' },
        { l: 4, m: [['detección', '15 min tarde']], nota: 'Las horas muestran cuánto tardamos en enterarnos y en arreglarlo.' },
        { l: 6, m: [['causa', 'faltaba limpieza automática']], nota: 'La causa habla de lo que le falta al sistema, no de una persona.' },
        { l: 8, m: [['conservar', 'respuesta rápida']], nota: 'Lo que funcionó también se escribe.' },
        { l: 10, m: [['mejorar', 'detección']], nota: 'Aquí sale la pista de la primera acción.' },
        { l: 12, m: [['acción', 'alerta'], ['responsable', 'Plataforma'], ['fecha', '3 de mayo']], nota: 'Una acción que se puede comprobar: tiene dueño y plazo.' },
        { l: null, m: [['resultado', 'el equipo aprende']], nota: 'En el trabajo este documento se comparte y las acciones se siguen hasta cerrarlas.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál de estas es una buena acción de postmortem?',
      opciones: [
        'Que quien despliegue tenga más cuidado',
        'Alerta de pagos fallidos. Responsable: Plataforma. Fecha: 10 de marzo',
        'Mejorar la calidad en general cuando haya tiempo',
      ],
      correcta: 1,
      porque: [
        'Pedir cuidado no cambia el sistema: la próxima persona puede fallar igual.',
        'Eso es. Es concreta, tiene responsable y tiene fecha.',
        'No dice qué, quién ni cuándo: casi seguro que no se hace.',
      ],
    },
    guiado: {
      enunciado: 'Completa el esqueleto de un postmortem sin culpables.',
      codigo: `# Postmortem: correos sin enviar
## Resumen e ___
Durante 2 horas no salió ningún correo de registro.
## Línea de ___
08:00 empieza el fallo. 09:40 avisa soporte. 10:00 resuelto.
## Causa ___ (5 porqués)
¿Por qué nadie lo vio antes? No había ___ sobre los envíos.
## Qué salió ___
Los correos quedaron en cola y no se perdieron.
## Qué salió ___
Nos enteramos por los clientes.
## Acciones
- Avisar si la cola crece. ___: Equipo de Cuentas. ___: 20 de junio.`,
      huecos: [
        { ok: ['impacto', 'Impacto'], pista: 'Cuánto daño hizo.' },
        { ok: ['tiempo', 'Tiempo'], pista: 'Las horas en orden: la línea de...' },
        { ok: ['raíz', 'raiz', 'Raíz', 'Raiz'], pista: 'La causa de fondo, como la parte de la planta que no se ve.' },
        { ok: ['alerta', 'alertas', 'una alerta'], pista: 'Un aviso automático del monitoreo.' },
        { ok: ['bien', 'Bien'], pista: 'La sección con lo que funcionó.' },
        { ok: ['mal', 'Mal'], pista: 'La sección con lo que falló.' },
        { ok: ['Responsable', 'responsable'], pista: 'Quién se encarga de la acción.' },
        { ok: ['Fecha', 'fecha'], pista: 'Para cuándo.' },
      ],
    },
  },
};
