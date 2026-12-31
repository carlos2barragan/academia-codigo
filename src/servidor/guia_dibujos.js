// Dibujo del concepto y modelo (plantilla de código) que acompañan a la guía "Cómo se hace".
// Se eligen por ruta y, si la ruta no tiene, por lenguaje. Un reto puede traer los suyos en c.guia.
// Los dibujos son texto: se ven igual en cualquier pantalla y se leen bien en voz alta.

const POR_RUTA = {
  pybase: {
    dibujo: { titulo: 'Qué pasa cuando llamas a una función', arte: `
   llamada                función                      resultado
 saludo("Ana") ──▶ ┌──────────────────────────┐
                   │ def saludo(nombre):      │  nombre = "Ana"
                   │     return "Hola, " + nombre ──────▶ "Hola, Ana"
                   └──────────────────────────┘
 Las pruebas miran lo que DEVUELVE (return), no lo que imprime (print).` },
    modelo: { titulo: 'Plantilla de una función', codigo: `def nombre_funcion(dato):
    # 1. Prepara lo que necesitas
    resultado = ...
    # 2. Decide o repite si hace falta (if / for)
    # 3. Devuelve el resultado
    return resultado` },
  },
  logica: {
    dibujo: { titulo: 'De problema a código: entrada → proceso → salida', arte: `
 ┌──────────┐     ┌────────────────────────┐     ┌──────────┐
 │ ENTRADA  │ ──▶ │ PROCESO                │ ──▶ │ SALIDA   │
 │ qué datos│     │ pasos en orden:        │     │ qué      │
 │ recibo   │     │ decidir (if), repetir  │     │ devuelvo │
 └──────────┘     │ (for), acumular        │     └──────────┘
                  └────────────────────────┘
 Resuelve primero un ejemplo a mano: cada paso que hagas es una línea de código.` },
    modelo: { titulo: 'Patrón "recorrer y acumular"', codigo: `def resolver(lista):
    acumulado = 0            # o [], o "", o None según lo que busques
    for elemento in lista:
        if condicion(elemento):
            acumulado = acumulado + elemento
    return acumulado` },
  },
  terminal: {
    dibujo: { titulo: 'El árbol de carpetas y dónde estás', arte: `
 /                         ← la raíz: todo cuelga de aquí
 └── home/
     └── ana/              ← tu casa, también se escribe ~
         ├── notas.txt
         └── proyectos/    ← si estás aquí, esta carpeta es  .
             └── web/         y la de arriba (ana) es  ..

 orden   opciones   sobre qué
  ls       -la      proyectos/` },
    modelo: { titulo: 'El ciclo seguro', codigo: `pwd                   # 1. ¿dónde estoy?
ls -la                # 2. ¿qué hay aquí?
cp datos.txt copia.txt  # 3. hago un cambio
ls                    # 4. compruebo que pasó lo que quería` },
  },
  git: {
    dibujo: { titulo: 'Las tres zonas de git', arte: `
  carpeta de trabajo      zona de preparación       historial (commits)
 ┌─────────────────┐  git add  ┌──────────────┐  git commit  ┌──────────────┐
 │ archivos que    │ ────────▶ │ lo que irá   │ ───────────▶ │ fotos        │
 │ estás cambiando │           │ en el commit │              │ guardadas    │
 └─────────────────┘           └──────────────┘              └──────┬───────┘
                                                        git push    ▼
                                                              ┌──────────────┐
                                                              │ remoto       │
                                                              │ (GitHub)     │
                                                              └──────────────┘` },
    modelo: { titulo: 'El ciclo de cada cambio', codigo: `git switch -c mi-cambio      # 1. una rama para el cambio
# ... editas archivos ...
git status                   # 2. qué cambió
git add archivo.py           # 3. preparar
git commit -m "feat: ..."    # 4. guardar con un mensaje claro
git push -u origin mi-cambio # 5. subir` },
  },
  java: {
    dibujo: { titulo: 'Clase, objeto y método en Java', arte: `
 ┌──────────── class Cuenta ─────────────┐
 │ private double saldo;     ← dato      │      new Cuenta()
 │ public void depositar(double c) {...} │ ───▶ ┌──────────────┐
 │ public double getSaldo() {...}        │      │ un objeto    │
 └───────────────────────────────────────┘      │ saldo = 0.0  │
   tipo  nombre(parámetros) { cuerpo }          └──────────────┘` },
    modelo: { titulo: 'Plantilla de una clase', codigo: `public class Nombre {
    private int dato;                       // atributos privados

    public Nombre(int dato) {               // constructor
        if (dato < 0) throw new IllegalArgumentException("dato < 0");
        this.dato = dato;
    }

    public int calcular() {                 // métodos públicos
        return dato * 2;
    }
}` },
  },
  python: {
    dibujo: { titulo: 'Flujo de datos en Python', arte: `
 texto/archivo ──▶ partir y limpiar ──▶ estructuras ──▶ calcular ──▶ resultado
   "a,b,c"          .split(",")         lista/dict      sum, max     return
                    .strip()            {clave: valor}  sorted
 Cada flecha puede ser una función pequeña con su nombre.` },
    modelo: { titulo: 'Plantilla de un procesado', codigo: `def procesar(lineas):
    datos = []
    for linea in lineas:
        linea = linea.strip()
        if not linea:          # salta lo vacío
            continue
        datos.append(linea.split(","))
    return datos` },
  },
  estructuras: {
    dibujo: { titulo: 'Las estructuras básicas', arte: `
 PILA (último en entrar,      COLA (primero en entrar,     DICCIONARIO
 primero en salir)            primero en salir)            (buscar por clave)
   ┌───┐ ◀─ push/pop           entra ─▶ [a][b][c] ─▶ sale   "ana" ─▶ 7
   │ c │                                                    "luis"─▶ 4
   │ b │                       GRAFO: nodos y aristas
   │ a │                         A ── B
   └───┘                         │  ╲ │
                                 C ── D` },
    modelo: { titulo: 'Plantilla de una estructura propia', codigo: `class Pila:
    def __init__(self):
        self._items = []

    def push(self, x):
        self._items.append(x)

    def pop(self):
        if not self._items:
            raise IndexError("pila vacía")
        return self._items.pop()` },
  },
  diseno: {
    dibujo: { titulo: 'Un buen diseño: piezas pequeñas que se hablan', arte: `
 ┌──────────┐   usa   ┌──────────────┐   usa   ┌──────────┐
 │ entrada  │ ──────▶ │ reglas       │ ──────▶ │ datos    │
 │ (leer)   │         │ (calcular)   │         │ (guardar)│
 └──────────┘         └──────────────┘         └──────────┘
 Cada pieza: UN trabajo, un buen nombre, se prueba sola.
 Clase = datos + reglas que los protegen.` },
    modelo: { titulo: 'Plantilla de una clase en Python', codigo: `class Nombre:
    def __init__(self, dato):
        if dato < 0:
            raise ValueError("dato no válido")   # valida al crear
        self._dato = dato                         # _ = interno

    @property
    def dato(self):                               # solo lectura
        return self._dato

    def hacer_algo(self):                         # comportamiento
        return self._dato * 2` },
  },
  docker: {
    dibujo: { titulo: 'De Dockerfile a contenedor', arte: `
 ┌────────────┐ docker build ┌──────────┐ docker run ┌──────────────┐
 │ Dockerfile │ ───────────▶ │ IMAGEN   │ ─────────▶ │ CONTENEDOR   │
 │ (receta)   │              │ (molde)  │            │ (en marcha)  │
 └────────────┘              └──────────┘            └──────────────┘
   FROM, COPY, RUN, CMD        se puede subir         -p 8000:8000
                               a un registro          puerto PC:contenedor` },
    modelo: { titulo: 'Plantilla de Dockerfile', codigo: `FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["python", "app.py"]` },
  },
  cloud: {
    dibujo: { titulo: 'Una app típica en la nube', arte: `
 usuario ──▶ ┌──────────────┐ ──▶ ┌──────────────┐ ──▶ ┌──────────────┐
             │ balanceador  │     │ tu app       │     │ base de datos│
             │ (entrada)    │     │ (contenedor) │     │ gestionada   │
             └──────────────┘     └──────┬───────┘     └──────────────┘
                                         ▼
                                  ┌────────────────┐
                                  │ almacenamiento │ (fotos, archivos)
                                  └────────────────┘
 Alrededor de todo: IAM (quién puede hacer qué) y la red (qué puede hablar con qué).` },
    modelo: { titulo: 'Preguntas para elegir un servicio', codigo: `1. ¿Qué guardo o ejecuto?   (código, archivos, datos)
2. ¿Quiero gestionar servidores? (no → gestionado / serverless)
3. ¿Quién debe acceder?      (IAM: mínimo permiso)
4. ¿Cuánto cuesta en reposo y con carga?
5. ¿Qué pasa si se cae?      (copias, varias zonas)` },
  },
  k8s: {
    dibujo: { titulo: 'Las piezas de Kubernetes', arte: `
 ┌──────────── Deployment (quiero 3 copias) ────────────┐
 │  ┌──────┐  ┌──────┐  ┌──────┐                         │
 │  │ Pod  │  │ Pod  │  │ Pod  │  ← cada Pod = contenedor(es)
 │  └──▲───┘  └──▲───┘  └──▲───┘                         │
 └─────┼─────────┼─────────┼────────────────────────────┘
       └─────────┼─────────┘
          ┌──────┴──────┐          ┌─────────┐
          │  Service    │ ◀─────── │ Ingress │ ◀── usuarios
          │ (IP fija)   │          └─────────┘
          └─────────────┘` },
    modelo: { titulo: 'Plantilla de Deployment', codigo: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: mi-app
spec:
  replicas: 3
  selector:
    matchLabels: { app: mi-app }
  template:
    metadata:
      labels: { app: mi-app }
    spec:
      containers:
        - name: mi-app
          image: mi-app:1.0
          ports:
            - containerPort: 8000` },
  },
  terraform: {
    dibujo: { titulo: 'El ciclo de Terraform', arte: `
 ┌──────────┐ terraform init ┌──────────┐ plan ┌──────────────┐ apply ┌───────────┐
 │ main.tf  │ ─────────────▶ │ providers│ ───▶ │ qué cambiará │ ────▶ │ infra real│
 │ (código) │                │ listos   │      │ (+ ~ -)      │       │           │
 └──────────┘                └──────────┘      └──────────────┘       └─────┬─────┘
                                     terraform.tfstate recuerda lo creado ◀─┘` },
    modelo: { titulo: 'Plantilla de recurso con variable y salida', codigo: `variable "nombre" {
  type    = string
  default = "demo"
}

resource "tipo_recurso" "principal" {
  name = var.nombre
}

output "id" {
  value = tipo_recurso.principal.id
}` },
  },
  infra: {
    dibujo: { titulo: 'Del commit a producción (CI/CD)', arte: `
 git push ─▶ ┌───────┐ ─▶ ┌────────┐ ─▶ ┌─────────┐ ─▶ ┌─────────────┐
             │ tests │    │ build  │    │ imagen  │    │ despliegue  │
             │ lint  │    │        │    │ subida  │    │ (k8s, nube) │
             └───────┘    └────────┘    └─────────┘    └─────────────┘
   si un paso falla, se para todo: nada roto llega a producción` },
    modelo: { titulo: 'Plantilla de pipeline (GitHub Actions)', codigo: `name: ci
on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12" }
      - run: pip install -r requirements.txt
      - run: pytest` },
  },
  sql: {
    dibujo: { titulo: 'En qué orden se ejecuta una consulta', arte: `
  1 FROM / JOIN ──▶ 2 WHERE ──▶ 3 GROUP BY ──▶ 4 HAVING ──▶ 5 SELECT ──▶ 6 ORDER BY
  de qué tablas     qué filas    en grupos     qué grupos    qué columnas   en qué orden

  clientes                 pedidos
  ┌────┬────────┐          ┌────┬────────────┬───────┐
  │ id │ nombre │ ◀─────── │ id │ cliente_id │ total │   JOIN ... ON c.id = p.cliente_id
  └────┴────────┘          └────┴────────────┴───────┘` },
    modelo: { titulo: 'Plantilla de consulta', codigo: `SELECT c.nombre, COUNT(*) AS pedidos, SUM(p.total) AS gastado
FROM clientes c
JOIN pedidos p ON p.cliente_id = c.id
WHERE p.fecha >= '2026-01-01'
GROUP BY c.nombre
HAVING COUNT(*) > 1
ORDER BY gastado DESC;` },
  },
  backend: {
    dibujo: { titulo: 'Una petición a una API', arte: `
 cliente                         servidor
   │  POST /tareas  {"titulo"}     │
   │ ────────────────────────────▶ │ 1. validar la entrada
   │                               │ 2. aplicar las reglas
   │                               │ 3. guardar
   │  201 Created  {"id": 7}       │
   │ ◀──────────────────────────── │ 4. responder con el código correcto
 200 OK · 201 creado · 400 datos mal · 401 sin sesión · 404 no existe · 500 fallo nuestro` },
    modelo: { titulo: 'Plantilla de un manejador', codigo: `def crear_tarea(cuerpo):
    titulo = (cuerpo or {}).get("titulo", "").strip()
    if not titulo:
        return 400, {"error": "Falta el título"}
    tarea = guardar({"titulo": titulo})
    return 201, tarea` },
  },
  discretas: {
    dibujo: { titulo: 'Cómo se comprueba un "para todos"', arte: `
 ┌────────────┐     ┌──────────────────┐  falla    ┌──────────────────┐
 │ siguiente  │ ──▶ │ ¿cumple la regla?│ ────────▶ │ return False     │
 │ caso       │     └──────────────────┘           │ (contraejemplo)  │
 └────────────┘              │ cumple              └──────────────────┘
       ▲                     ▼
       └──── ¿quedan más? ── sí
                  │ no
                  ▼
             return True
 Un caso que falla basta para decir que no. Para decir que sí, hay que verlos todos.` },
    modelo: { titulo: 'Patrón "buscar un contraejemplo"', codigo: `def todos_cumplen(casos):
    for caso in casos:
        if not cumple(caso):
            return False    # uno que falla ya basta
    return True             # fuera del bucle: los viste todos` },
  },
  requisitos: {
    dibujo: { titulo: 'De la idea al plan, de un vistazo', arte: `
 Requisito    qué hace, o cómo de bien, con un número

 Caso de uso  flujo principal + lo que se tuerce

 Clases       ◆ es parte de     ▷ es un     - privado

 Secuencia    pide ──▶    ◀┄┄ responde el último al que llamaron

 Actividades  ◇ un camino       ━━ todos a la vez

 Plan         la ruta más larga marca la fecha final` },
    modelo: { titulo: 'Patrón "seguir el hilo"', codigo: `vistos = {inicio}
por_mirar = [inicio]
while por_mirar:
    actual = por_mirar.pop()
    for otro in siguientes(actual):
        if otro not in vistos:      # no repitas
            vistos.add(otro)
            por_mirar.append(otro)` },
  },
  basesredes: {
    dibujo: { titulo: 'Los datos y su viaje, de un vistazo', arte: `
 1:N   la clave foránea va en el lado de muchos
 N:M   una tabla en medio, con las dos claves
 1:1   clave foránea con UNIQUE

 DNS    del nombre a la IP
 TCP    el saludo
 TLS    la clave secreta
 HTTP   la petición  ─▶  servidor  ─▶  tablas

 Ruta: de las redes que sirven, gana la de más bits.` },
    modelo: { titulo: 'Patrón "recordar entre llamadas"', codigo: `class Recuerda:
    def __init__(self):
        self.vistos = {}              # uno por objeto, no compartido

    def pedir(self, que):
        if que in self.vistos:        # 1. ¿ya lo sé?
            return self.vistos[que]
        respuesta = calcular(que)     # 2. si no, lo averiguo
        self.vistos[que] = respuesta  # 3. y lo guardo
        return respuesta` },
  },
  matematicas: {
    dibujo: { titulo: 'Las matemáticas, de un vistazo', arte: `
 Recta      y = m · x + b       m: cuánto sube   b: altura en x = 0

 Límite     a dónde va ─▶ ● ◀─ a dónde va        los dos lados, no el punto

 Derivada   la pendiente en un punto             0 en cimas y valles

 Vector     destino - origen = la flecha         largo: √(x² + y²)

 Matriz     fila de A  por  columna de B  =  una casilla

 Haz un caso a mano en papel y compáralo con lo que da tu código.` },
    modelo: { titulo: 'Patrón "de la fórmula al código"', codigo: `def calcular(datos):
    if caso_especial(datos):       # dividir entre 0, raíz de un negativo...
        return respuesta_especial
    parte = primera_cuenta(datos)  # una cuenta por línea, con nombre
    return segunda_cuenta(parte)

# Con decimales no uses ==. Mira si están muy cerca:
abs(resultado - esperado) < 0.001` },
  },
  computador: {
    dibujo: { titulo: 'El computador, de un vistazo', arte: `
 CPU       trae ─▶ entiende ─▶ ejecuta ─▶ trae ...    PC = la que toca

 Memoria   registros ▸ caché ▸ RAM ▸ disco            más lejos, más lenta

 Trocear   direccion // tamaño = qué trozo
           direccion %  tamaño = posición dentro del trozo

 Procesos  listo ─▶ en marcha ─▶ terminado
             ▲          │
             └──────────┘  se acabó su turno

 Haz en papel una tabla con una fila por paso antes de programar.` },
    modelo: { titulo: 'Patrón "simular paso a paso"', codigo: `estado = inicial()             # lo que hay antes de empezar
apuntes = []
for pedido in pedidos:         # uno cada vez, en orden
    apuntes.append(que_pasa(estado, pedido))    # primero mira
    estado = cambiar(estado, pedido)            # después cambia
return apuntes` },
  },
  algoritmos: {
    dibujo: { titulo: 'Las estructuras, de un vistazo', arte: `
 Lista enlazada   [a]─▶[b]─▶[c]─▶ None      delante: O(1)   buscar: O(n)

 Cola   sale ◀─ [a]─▶[b]─▶[c] ◀─ entra      entrar y salir: O(1)
             primero     ultimo

 Tabla hash   hash(clave) % cubos ─▶ cubo   buscar: O(1) de media

 Árbol de búsqueda        50                buscar: su altura
                        ╱    ╲
                      30      70
 Dibuja en papel cómo queda la estructura después de cada paso.` },
    modelo: { titulo: 'Dos patrones: seguir flechas y usar recursión', codigo: `actual = primero               # listas y colas
while actual is not None:
    usar(actual.valor)
    actual = actual.siguiente

def resolver(problema):
    if es_minimo(problema):        # caso base: árboles y mergesort
        return respuesta_directa
    partes = dividir(problema)     # siempre más pequeñas
    return juntar(resolver(p) for p in partes)` },
  },
  iabase: {
    dibujo: { titulo: 'Cómo se usa un modelo de IA', arte: `
 ┌──────────────┐  prompt + datos   ┌──────────────┐  texto / JSON  ┌──────────────┐
 │ tu programa  │ ────────────────▶ │ modelo (LLM) │ ─────────────▶ │ validar y    │
 │              │                   │              │                │ usar         │
 └──────────────┘                   └──────────────┘                └──────────────┘
  instrucciones claras · ejemplos · formato de salida   ·   nunca te fíes sin validar` },
    modelo: { titulo: 'Plantilla de un buen prompt', codigo: `Eres un asistente que clasifica correos de clientes.
<contexto>Somos una tienda online de libros.</contexto>
<correo>{texto}</correo>
<ejemplo>"No me llegó el libro" -> {"tipo": "queja", "motivo": "envío"}</ejemplo>
<instrucciones>Clasifica el correo en: queja, duda o pedido.</instrucciones>
<formato>Responde SOLO con JSON: {"tipo": "...", "motivo": "..."}</formato>` },
  },
  agentes: {
    dibujo: { titulo: 'El bucle de un agente', arte: `
          ┌──────────────────────────────────────────┐
          ▼                                          │
 ┌──────────────┐  ¿usa herramienta?  sí  ┌──────────┴────────┐
 │ modelo (LLM) │ ──────────────────────▶ │ tu código ejecuta │
 │ piensa       │                         │ la herramienta y  │
 └──────┬───────┘                         │ devuelve resultado│
        │ no: respuesta final             └───────────────────┘
        ▼
   al usuario     El ARNÉS pone límites: pasos máx., permisos, registros.` },
    modelo: { titulo: 'Plantilla del bucle', codigo: `def agente(pregunta, herramientas, max_pasos=5):
    mensajes = [{"role": "user", "content": pregunta}]
    for _ in range(max_pasos):
        respuesta = llamar_modelo(mensajes, herramientas)
        if not respuesta.pide_herramienta:
            return respuesta.texto
        resultado = herramientas[respuesta.nombre](**respuesta.args)
        mensajes.append({"role": "tool", "content": str(resultado)})
    return "Me he quedado sin pasos"` },
  },
  proyectos: {
    dibujo: { titulo: 'Un proyecto listo para enseñar', arte: `
 mi-proyecto/
 ├── README.md      ← qué es, cómo se arranca, captura de pantalla
 ├── src/           ← el código, ordenado
 ├── tests/         ← pruebas que pasan
 ├── .gitignore     ← sin secretos ni basura
 └── .github/workflows/ci.yml ← las pruebas se ejecutan solas` },
    modelo: { titulo: 'Plantilla de README', codigo: `# Nombre del proyecto
Una frase: qué problema resuelve.

## Cómo arrancarlo
pip install -r requirements.txt
python -m src.app

## Cómo probarlo
pytest

## Qué aprendí
- ...` },
  },
  prod: {
    dibujo: { titulo: 'Código que aguanta fallos', arte: `
 llamada ──▶ ┌────────────────┐ ──▶ ┌────────────────┐ ──▶ servicio externo
             │ limitador      │     │ reintentos con │
             │ (no abusar)    │     │ espera 1s,2s,4s│
             └────────────────┘     └───────┬────────┘
                                            │ muchos fallos seguidos
                                            ▼
                                    ┌────────────────┐
                                    │ circuit breaker│ corta y responde rápido
                                    └────────────────┘` },
    modelo: { titulo: 'Plantilla de reintento con espera', codigo: `def con_reintentos(f, intentos=3, espera=1.0, dormir=time.sleep):
    for i in range(intentos):
        try:
            return f()
        except ErrorTemporal:
            if i == intentos - 1:
                raise
            dormir(espera * 2 ** i)` },
  },
  sys: {
    dibujo: { titulo: 'Piezas de un sistema que escala', arte: `
 usuarios ─▶ balanceador ─▶ [app] [app] [app] ─▶ caché ─▶ base de datos
                                    │                     (réplicas)
                                    ▼
                                  cola ─▶ trabajadores (tareas lentas)` },
    modelo: { titulo: 'Guion para diseñar un sistema', codigo: `1. Requisitos: qué hace y cuántos usuarios / peticiones por segundo
2. API: qué llamadas ofrece
3. Datos: qué se guarda y cómo se consulta
4. Diagrama: cajas y flechas
5. Cuellos de botella: caché, colas, réplicas
6. Fallos: qué pasa si cae cada pieza` },
  },
  datos: {
    dibujo: { titulo: 'Índices: buscar sin leer toda la tabla', arte: `
 sin índice:  [fila1][fila2][fila3] ... [fila1.000.000]  ← lo lee todo
 con índice:          email
                   ┌───┴───┐
                 a–m       n–z      ← árbol: unos pocos saltos
                ┌─┴─┐     ┌─┴─┐
               ...  ...  ... ...` },
    modelo: { titulo: 'Plantilla: medir antes de optimizar', codigo: `EXPLAIN QUERY PLAN
SELECT * FROM pedidos WHERE cliente_id = 7;

CREATE INDEX idx_pedidos_cliente ON pedidos(cliente_id);` },
  },
  ops: {
    dibujo: { titulo: 'Defensa en capas', arte: `
 ┌─ red: solo lo necesario abierto ─────────────────────┐
 │ ┌─ identidad: quién eres (autenticación) ──────────┐ │
 │ │ ┌─ permisos: qué puedes hacer (mínimo) ────────┐ │ │
 │ │ │ ┌─ datos: validar entradas, cifrar ────────┐ │ │ │
 │ │ │ │            tu aplicación                 │ │ │ │
 │ │ │ └──────────────────────────────────────────┘ │ │ │
 │ │ └──────────────────────────────────────────────┘ │ │
 │ └──────────────────────────────────────────────────┘ │
 └──── registros y alertas para ver qué pasa ───────────┘` },
    modelo: { titulo: 'Plantilla: validar la entrada', codigo: `def validar(dato):
    if not isinstance(dato, str):
        raise ValueError("tipo no válido")
    dato = dato.strip()
    if not (1 <= len(dato) <= 100):
        raise ValueError("longitud no válida")
    return dato` },
  },
  ia: {
    dibujo: { titulo: 'RAG: responder con tus documentos', arte: `
 documentos ─▶ trocear ─▶ vectores ─▶ ┌──────────┐
                                      │ índice   │
 pregunta ──▶ vector ───── buscar ──▶ │ similares│ ─▶ trozos relevantes
                                      └──────────┘          │
                         pregunta + trozos ─▶ LLM ─▶ respuesta con fuentes` },
    modelo: { titulo: 'Plantilla de similitud coseno', codigo: `import math

def coseno(a, b):
    punto = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    return punto / (na * nb) if na and nb else 0.0` },
  },
  lider: {
    dibujo: { titulo: 'Una buena revisión de código', arte: `
 1. ¿Hace lo que debe?  ─▶ 2. ¿Se entiende?  ─▶ 3. ¿Tiene pruebas?  ─▶ 4. ¿Es seguro?
 Comenta el CÓDIGO, no a la persona. Separa "bloquea" de "sugerencia".` },
    modelo: { titulo: 'Plantilla de comentario de revisión', codigo: `[bloquea] Si lista está vacía, esto divide entre cero (línea 42).
Propuesta: devolver 0 cuando no hay elementos y añadir una prueba.

[sugerencia] El nombre "datos2" no dice qué guarda; ¿"pedidos_pagados"?` },
  },
  front: {
    dibujo: { titulo: 'Cómo encaja una app web completa', arte: `
   NAVEGADOR (React)                 SERVIDOR (Node + Express)          BASE DE DATOS
 ┌────────────────────┐  fetch   ┌──────────────────────────┐  SQL  ┌──────────────┐
 │ componentes + estado│ ──────▶ │ app.get("/api/productos") │ ────▶ │ tablas       │
 │ pinta la pantalla   │ ◀────── │ res.json(datos)           │ ◀──── │              │
 └────────────────────┘   JSON   └──────────────────────────┘       └──────────────┘
 El estado cambia → React vuelve a pintar. El servidor nunca pinta: solo responde JSON.` },
    modelo: { titulo: 'Plantilla de un componente de React', codigo: `import { useState } from "react";

export default function MiComponente({ titulo }) {   // 1. props: lo que te pasan
  const [valor, setValor] = useState(0);               // 2. estado: lo que cambia
  return (                                             // 3. JSX: lo que se pinta
    <section>
      <h2>{titulo}</h2>
      <button onClick={() => setValor(valor + 1)}>Pulsado {valor} veces</button>
    </section>
  );
}` },
  },
};

// Si la ruta no tiene, se usa el del lenguaje.
const POR_LENGUAJE = {
  python: POR_RUTA.python,
  java: POR_RUTA.java,
  sql: POR_RUTA.sql,
  javascript: POR_RUTA.front,
  bash: {
    dibujo: { titulo: 'Tuberías: unir comandos', arte: `
 cat ventas.txt ──│──▶ grep "2026" ──│──▶ sort ──│──▶ head -5
   lee el archivo     filtra líneas      ordena     las 5 primeras
 | pasa la salida de uno a la entrada del siguiente · && encadena si sale bien` },
    modelo: { titulo: 'Plantilla de script', codigo: `#!/usr/bin/env bash
set -euo pipefail          # para al primer error
archivo="\${1:?Uso: script.sh archivo}"
if [ ! -f "$archivo" ]; then
  echo "No existe: $archivo" >&2
  exit 1
fi
grep -c "error" "$archivo"` },
  },
  yaml: POR_RUTA.k8s,
  dockerfile: POR_RUTA.docker,
  hcl: POR_RUTA.terraform,
  html: {
    dibujo: { titulo: 'Las partes de una página', arte: `
 ┌─ <header> ── logo ───── <nav> enlaces ─┐
 ├─ <main> ───────────────────────────────┤
 │   <section>  <h1> qué ofreces          │
 │              <p> por qué te importa    │
 │              <a> botón principal       │
 │   <section>  <h2> beneficios           │
 ├─ <footer> ── contacto y avisos ────────┤
 └────────────────────────────────────────┘
 HTML dice qué es cada cosa. CSS dice cómo se ve.` },
    modelo: { titulo: 'Esqueleto de una página', codigo: `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Título de la pestaña</title>
  <style>
    /* tus estilos */
  </style>
</head>
<body>
  <!-- tu contenido -->
</body>
</html>` },
  },
  css: {
    dibujo: { titulo: 'El modelo de caja', arte: `
 ┌──────── margin: espacio por fuera ───────┐
 │  ┌────── border: el borde ────────────┐  │
 │  │  ┌─── padding: aire por dentro ─┐  │  │
 │  │  │        contenido             │  │  │
 │  │  └──────────────────────────────┘  │  │
 │  └────────────────────────────────────┘  │
 └──────────────────────────────────────────┘` },
    modelo: { titulo: 'Plantilla de una regla', codigo: `.selector {
  propiedad: valor;
}

@media (min-width: 700px) {
  .selector { propiedad: otro-valor; }
}` },
  },
  php: {
    dibujo: { titulo: 'Cómo WordPress arma una página', arte: `
 visita ─▶ WordPress ─▶ plugins ─▶ tema ─▶ plantilla ─▶ HTML
              │            │
              │            └─ se enganchan con add_action y add_filter
              └─ base de datos: páginas, entradas y ajustes` },
    modelo: { titulo: 'Plantilla para engancharse a WordPress', codigo: `<?php
function miweb_hacer_algo() {
    // tu código
}
add_action( 'nombre_del_gancho', 'miweb_hacer_algo' );` },
  },
  csharp: {
    dibujo: { titulo: 'Del código al programa', arte: `
 Program.cs ──dotnet build──▶ .dll ──dotnet run──▶ CLR ──▶ tu programa
  (C#)          compila        (IL)                (el motor de .NET)
 Si no compila, no se ejecuta: el compilador te avisa antes que el cliente.` },
    modelo: { titulo: 'Plantilla de una clase', codigo: `public class Nombre
{
    public string Propiedad { get; set; } = "";

    public int Metodo(int dato)
    {
        return dato;
    }
}` },
  },
  typescript: {
    dibujo: { titulo: 'TypeScript es JavaScript con tipos', arte: `
 archivo.ts ──▶ comprobar tipos ──▶ quitar tipos ──▶ JavaScript ──▶ navegador
                     │
                     └─ error aquí = no llega al usuario` },
    modelo: { titulo: 'Plantilla con tipos', codigo: `interface Dato {
  id: number;
  nombre: string;
}

function describe(dato: Dato): string {
  return dato.nombre;
}` },
  },
  markdown: {
    dibujo: { titulo: 'Estructura de un documento técnico', arte: `
 ## Contexto      ← qué problema hay y por qué importa
 ## Decisión      ← qué se hace
 ## Alternativas  ← qué se descartó y por qué
 ## Riesgos       ← qué puede fallar y qué se hace entonces` },
    modelo: { titulo: 'Plantilla de decisión (ADR)', codigo: `## Contexto
Tenemos 2.000 usuarios y la búsqueda tarda 3 s.

## Decisión
Añadir un índice en productos(nombre).

## Alternativas
- Motor de búsqueda aparte: demasiado para este tamaño.

## Consecuencias
Escrituras un poco más lentas; búsqueda < 100 ms.` },
  },
  json: {
    dibujo: { titulo: 'Forma de un JSON', arte: `
 {                          ← objeto: pares "clave": valor
   "nombre": "Ana",         ← texto entre comillas dobles
   "edad": 30,              ← número sin comillas
   "activo": true,          ← true / false / null
   "tags": ["a", "b"]       ← lista; sin coma tras el último
 }` },
    modelo: { titulo: 'Plantilla', codigo: `{
  "clave": "valor",
  "lista": [1, 2, 3],
  "anidado": { "otra": true }
}` },
  },
  texto: {
    dibujo: { titulo: 'Cómo responder un reto de texto', arte: `
 enunciado ─▶ marca cada punto que pide ─▶ responde punto por punto ─▶ repasa
              (1, 2, 3...)                 con nombres exactos        que no falte ninguno` },
    modelo: { titulo: 'Plantilla de respuesta', codigo: `1. <punto 1>: <respuesta corta y concreta>
2. <punto 2>: <respuesta> porque <motivo>
3. <punto 3>: <respuesta>` },
  },
};

// El dibujo y el modelo de un reto: primero los suyos (c.guia), luego los de su ruta, luego los de su lenguaje.
function dibujoYModelo(c, lang) {
  const tema = POR_RUTA[c.track] || POR_LENGUAJE[lang] || POR_LENGUAJE.texto;
  const dibujo = c.guia?.dibujo || tema.dibujo;
  // Los dibujos se escriben empezando en la línea siguiente al acento grave: se quita ese primer salto.
  return { dibujo: { ...dibujo, arte: dibujo.arte.replace(/^\n/, '') }, modelo: c.guia?.modelo || tema.modelo };
}

module.exports = { dibujoYModelo, POR_RUTA, POR_LENGUAJE };
