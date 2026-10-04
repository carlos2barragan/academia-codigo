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
};
