// El recorrido "Mira → Entiende → Practica guiado" de Infraestructura (inf-1 a inf-6).
// Todo usa un ejemplo PARECIDO al reto (otro lenguaje, otros nombres y valores), nunca su solución.

module.exports = {
  'inf-1': {
    corto: 'Dockerfile y la caché',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una caja lista para viajar',
        codigo: `# Dockerfile  ->  la receta
# imagen      ->  la caja ya preparada
# contenedor  ->  la caja funcionando

# Igual en tu PC y en el servidor.`,
        subtitulos: [
          'Docker mete tu programa y todo lo que necesita en una imagen.',
          'El Dockerfile es la receta para fabricar esa imagen, línea a línea.',
          'Así se acaba el clásico en mi máquina funciona.',
        ],
      },
      {
        titulo: 'Una receta para Node',
        codigo: `FROM node:22-slim
WORKDIR /tienda
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "servidor.js"]`,
        subtitulos: [
          'FROM elige la imagen de partida. La variante slim pesa mucho menos.',
          'WORKDIR fija la carpeta de trabajo. COPY mete archivos y RUN ejecuta comandos al construir.',
          'COPY . . copia todo lo demás: de tu carpeta a la carpeta de trabajo.',
          'EXPOSE anota el puerto y CMD dice qué arrancar, en formato de lista.',
        ],
      },
      {
        titulo: 'La caché de capas',
        codigo: `COPY dependencias   # cambian poco
RUN instalar        # lento, pero se reutiliza
COPY . .            # tu código: cambia siempre

# En Python, instalar sería:
#   pip install --no-cache-dir -r lista`,
        subtitulos: [
          'Cada instrucción crea una capa, y Docker reutiliza las que no han cambiado.',
          'Cuando una capa cambia, todas las de abajo se vuelven a hacer.',
          'Por eso se copia primero la lista de dependencias, se instala y solo después se copia el código.',
          'En pip, --no-cache-dir evita guardar descargas dentro de la imagen, y -r lee la lista de un archivo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `COPY . .              # mal: todo primero
RUN npm ci            # se repite en cada cambio

COPY package.json package-lock.json ./
RUN npm ci            # bien
COPY . .`,
        subtitulos: [
          'El error más común: copiar todo el código antes de instalar.',
          'Cambias una coma y vuelve a descargar todas las dependencias.',
          'En el trabajo, un archivo .dockerignore evita meter .git o contraseñas en la imagen.',
        ],
      },
    ],
    traza: {
      codigo: `FROM node:22-slim
WORKDIR /tienda
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "servidor.js"]`,
      titulo: 'Segunda construcción: solo cambiaste el código',
      ayuda: 'Avanza y mira qué capas reutiliza Docker.',
      pasos: [
        { l: 1, m: [['capa', 'reutilizada']], nota: 'La imagen base es la misma.' },
        { l: 3, m: [['capa', 'reutilizada']], nota: 'La lista de dependencias no ha cambiado.' },
        { l: 4, m: [['capa', 'reutilizada'], ['tiempo ahorrado', 'el paso lento']], nota: 'Como nada anterior cambió, no vuelve a instalar.' },
        { l: 5, m: [['capa', 'rehecha']], nota: 'Aquí está tu código nuevo, así que esta capa se hace otra vez.' },
        { l: 7, m: [['capa', 'rehecha'], ['al arrancar', 'node servidor.js']], nota: 'CMD no se ejecuta ahora: queda guardado para cuando arranque el contenedor.' },
      ],
    },
    quiz: {
      pregunta: '¿Por qué se copia la lista de dependencias antes que el resto del código?',
      opciones: ['Para que la imagen tenga otro nombre', 'Para reutilizar la instalación cuando solo cambia el código', 'Porque Docker lo exige o da error'],
      correcta: 1,
      porque: [
        'El orden no tiene que ver con el nombre.',
        'Eso es. La capa de instalar se queda guardada y la construcción tarda mucho menos.',
        'Funcionaría en otro orden, pero mucho más lento.',
      ],
    },
    guiado: {
      enunciado: 'Completa el Dockerfile de un **bot** en Python. Su lista de dependencias es **libs.txt**, escucha en el **5000** y arranca con **bot.py**.',
      codigo: `___ python:3.12-slim
___ /bot
COPY libs.txt .
___ pip install ___ -r libs.txt
COPY ___ .
___ 5000
___ ["python", "bot.py"]`,
      huecos: [
        { ok: ['FROM'], pista: 'La instrucción que elige la imagen de partida.' },
        { ok: ['WORKDIR'], pista: 'La carpeta de trabajo: work y dir.' },
        { ok: ['RUN'], pista: 'La instrucción que ejecuta un comando al construir.' },
        { ok: ['--no-cache-dir'], pista: 'La opción de pip para no guardar su caché.' },
        { ok: ['.'], pista: 'Un solo símbolo que significa "todo lo de esta carpeta".' },
        { ok: ['EXPOSE'], pista: 'La instrucción que anota el puerto.' },
        { ok: ['CMD'], pista: 'La instrucción del comando de arranque: tres letras.' },
      ],
    },
  },

  'inf-2': {
    corto: 'Scripts Bash seguros',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una lista de tareas que para si falla',
        codigo: `#!/usr/bin/env bash
set -euo pipefail

echo "empiezo"
cp informe.txt copia/      # si falla, se detiene aquí
echo "terminado"`,
        subtitulos: [
          'Un script es un archivo con comandos que se ejecutan uno tras otro.',
          'La primera línea, llamada shebang, dice con qué programa se ejecuta.',
          'Normalmente Bash sigue aunque un comando falle. Con set -euo pipefail, se para.',
          '-e para al fallar, -u protesta si falta una variable y pipefail vigila las tuberías.',
        ],
      },
      {
        titulo: 'Argumentos y validación',
        codigo: `if [ $# -ne 2 ]; then
    echo "Uso: $0 <carpeta> <nombre>" >&2
    exit 2
fi

carpeta="$1"
nombre="$2"`,
        subtitulos: [
          '$1 y $2 son los datos que escribes detrás del script. $# es cuántos hay.',
          'Si no son los que esperas, avisas y sales con un número distinto de 0: eso significa error.',
          '>&2 manda el mensaje a la salida de errores.',
          'Las variables se guardan sin espacios alrededor del igual y se usan entre comillas.',
        ],
      },
      {
        titulo: 'Fecha y compresión',
        codigo: `semana="$(date +%G-W%V)"
destino="/tmp/\${nombre}_$semana.tar.gz"

tar -czf "$destino" -C "$carpeta" .
echo "Listo: $destino"`,
        subtitulos: [
          '$( ) ejecuta un comando y se queda con lo que imprime.',
          'date con + y códigos con % da la fecha en el formato que quieras. %Y es el año, %m el mes y %d el día.',
          'tar -czf crea un archivo comprimido: primero el destino. -C entra en la carpeta y el punto lo coge todo.',
          'mkdir -p crea la carpeta de destino si no existe.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `tar -czf copia.tar.gz $carpeta     # mal
tar -czf copia.tar.gz "$carpeta"   # bien

# carpeta="Mis Fotos"
# sin comillas serían dos cosas: Mis y Fotos`,
        subtitulos: [
          'El error más común: usar variables sin comillas.',
          'Un espacio en el nombre parte el valor en dos y el script hace otra cosa.',
          'En el trabajo, la herramienta shellcheck te avisa de estos fallos.',
        ],
      },
    ],
    traza: {
      codigo: `#!/usr/bin/env bash
set -euo pipefail
if [ $# -ne 1 ]; then
    echo "Uso: $0 <carpeta>" >&2
    exit 2
fi
carpeta="$1"
dia="$(date +%A)"
tar -czf "/tmp/fotos_$dia.tar.gz" -C "$carpeta" .`,
      titulo: 'Se ejecuta: ./guarda.sh "Mis Fotos"',
      pasos: [
        { l: 2, m: [['modo estricto', 'activado']], nota: 'A partir de aquí, cualquier fallo detiene el script.' },
        { l: 3, m: [['$#', '1']], nota: 'Hay un argumento, así que no entra en el if.' },
        { l: 7, m: [['carpeta', 'Mis Fotos']], nota: 'Guarda el primer argumento. Las comillas lo mantienen entero.' },
        { l: 8, m: [['carpeta', 'Mis Fotos'], ['dia', 'Monday']], nota: '%A es el nombre del día. Sale en el idioma del sistema.' },
        { l: 9, m: [['archivo', '/tmp/fotos_Monday.tar.gz']], nota: 'Comprime el contenido de la carpeta en ese archivo.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué significa terminar un script con exit 1?',
      opciones: ['Que todo fue bien', 'Que hubo un error', 'Que se ejecute una vez más'],
      correcta: 1,
      porque: [
        'Todo bien es el código 0.',
        'Eso es. Cualquier código distinto de 0 avisa del fallo a quien llamó al script.',
        'exit termina el script, no lo repite.',
      ],
    },
    guiado: {
      enunciado: 'Completa un script que reciba el nombre de una carpeta y la empaquete, con el año en el nombre del archivo.',
      codigo: `#!/usr/bin/env bash
set -___ pipefail

if [ ___ -eq 0 ]; then
    echo "Falta la carpeta" >&2
    ___ 1
fi

origen="___"
anio="$(date +___)"
___ -czf "recetas_$anio.tar.gz" "___"`,
      huecos: [
        { ok: ['euo'], pista: 'Las tres letras del modo estricto.' },
        { ok: ['$#'], pista: 'El símbolo que dice cuántos argumentos hay.' },
        { ok: ['exit'], pista: 'El comando para salir del script.' },
        { ok: ['$1', '\${1}'], pista: 'El primer argumento.' },
        { ok: ['%Y'], pista: 'El código de date para el año con cuatro cifras.' },
        { ok: ['tar'], pista: 'El programa que empaqueta archivos.' },
        { ok: ['$origen', '\${origen}'], pista: 'La variable que guardaste antes, con su dólar.' },
      ],
    },
  },

  'inf-3': {
    corto: 'Varios servicios con Compose',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un equipo que arranca junto',
        codigo: `# biblioteca
#   catalogo  ->  tu programa
#   fichas    ->  guarda datos

# docker compose up   y arrancan los dos`,
        subtitulos: [
          'Una aplicación real suele tener varias piezas: el programa y su base de datos.',
          'Docker Compose las describe en un archivo YAML y las levanta a la vez.',
          'Cada pieza es un servicio, y entre ellas se llaman por su nombre.',
        ],
      },
      {
        titulo: 'Servicios, puertos y datos',
        codigo: `services:
  catalogo:
    build: .
    ports:
      - "4000:4000"
    environment:
      FICHAS_URL: redis://fichas:6379
  fichas:
    image: redis:7.4
    volumes:
      - archivo:/data

volumes:
  archivo:`,
        subtitulos: [
          'build construye la imagen con tu Dockerfile; image usa una ya hecha.',
          'ports une un puerto de tu PC con uno del contenedor. environment da variables.',
          'Un volumen guarda los datos fuera del contenedor, para que no mueran con él.',
          'Se monta en el servicio y se declara al final, en volumes, sin sangría.',
        ],
      },
      {
        titulo: 'Esperar a que esté listo',
        codigo: `  catalogo:
    depends_on:
      fichas:
        condition: service_healthy
  fichas:
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      retries: 5

# En postgres: la prueba es pg_isready
# y los datos viven en /var/lib/postgresql/data`,
        subtitulos: [
          'healthcheck es una prueba que se repite para saber si el servicio ya responde.',
          'depends_on con service_healthy hace esperar hasta que la prueba pase.',
          'Cada base tiene su prueba. En postgres es pg_isready -U seguido del usuario.',
          'La imagen de postgres pide la contraseña en POSTGRES_PASSWORD; su valor se lee del entorno con dólar y llaves.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `depends_on:
  - fichas         # solo ordena el arranque

depends_on:
  fichas:
    condition: service_healthy   # espera de verdad`,
        subtitulos: [
          'El error más común: creer que depends_on en lista espera a que la base esté lista.',
          'Solo la arranca primero, y tu programa puede fallar al conectar.',
          'Y en el trabajo, la contraseña nunca va escrita en el archivo: va en un .env fuera de Git.',
        ],
      },
    ],
    traza: {
      codigo: `services:
  catalogo:
    build: .
    depends_on:
      fichas:
        condition: service_healthy
  fichas:
    image: redis:7.4
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
    volumes:
      - archivo:/data
volumes:
  archivo:`,
      titulo: 'Qué pasa al hacer docker compose up',
      pasos: [
        { l: 14, m: [['volumen', 'archivo creado']], nota: 'Prepara el volumen donde vivirán los datos.' },
        { l: 8, m: [['fichas', 'arrancando']], nota: 'Arranca primero fichas, porque catalogo depende de él.' },
        { l: 12, m: [['fichas', 'arrancando'], ['datos', 'en /data']], nota: 'Lo que escriba en /data queda en el volumen.' },
        { l: 10, m: [['fichas', 'sano']], nota: 'Repite la prueba hasta que responde bien.' },
        { l: 6, m: [['fichas', 'sano'], ['catalogo', 'ya puede arrancar']], nota: 'Se cumple la condición.' },
        { l: 3, m: [['catalogo', 'en marcha']], nota: 'Construye su imagen, si hace falta, y arranca.' },
      ],
    },
    quiz: {
      pregunta: 'Borras el contenedor de la base de datos y lo vuelves a crear. ¿Qué hace que los datos sigan ahí?',
      opciones: ['El healthcheck', 'El volumen', 'depends_on'],
      correcta: 1,
      porque: [
        'El healthcheck solo comprueba si el servicio responde.',
        'Eso es. El volumen vive fuera del contenedor.',
        'depends_on decide el orden de arranque.',
      ],
    },
    guiado: {
      enunciado: 'Completa: la app **agenda** (se construye aquí, puerto 5000) espera a una base **mariadb** sana que guarda sus datos en un volumen.',
      codigo: `___:
  agenda:
    ___: .
    ports:
      - "5000:___"
    depends_on:
      base:
        condition: ___
  base:
    image: mariadb:11
    environment:
      MARIADB_ROOT_PASSWORD: \${CLAVE}
    ___:
      - libreta:/var/lib/mysql
    ___:
      test: ["CMD", "healthcheck.sh", "--connect"]
      interval: 5s

volumes:
  ___:`,
      huecos: [
        { ok: ['services'], pista: 'La sección de arriba, donde van todos los servicios.' },
        { ok: ['build'], pista: 'La clave que construye la imagen con tu Dockerfile.' },
        { ok: ['5000'], pista: 'El puerto del contenedor, igual que el de tu PC.' },
        { ok: ['service_healthy'], pista: 'La condición "el servicio está sano": service, guion bajo y healthy.' },
        { ok: ['volumes'], pista: 'Dentro del servicio, dónde se montan los volúmenes.' },
        { ok: ['healthcheck'], pista: 'La prueba de salud: health y check juntas.' },
        { ok: ['libreta'], pista: 'El mismo nombre de volumen que usa la base.' },
      ],
    },
  },

  'inf-4': {
    corto: 'CI con GitHub Actions',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un robot que revisa',
        codigo: `# Subes un cambio
#     |
# GitHub enciende una máquina limpia
#     |
# baja tu código, instala y prueba
#     |
# verde o rojo`,
        subtitulos: [
          'CI significa probar automáticamente cada cambio.',
          'En GitHub se hace con un workflow: un archivo YAML en la carpeta .github/workflows.',
          'Si algo se rompe, lo sabes en minutos y no en producción.',
        ],
      },
      {
        titulo: 'Cuándo se ejecuta',
        codigo: `name: Pruebas

on:
  push:
    branches: [desarrollo]
  pull_request:
    branches: [desarrollo]`,
        subtitulos: [
          'name es el nombre que verás en la pestaña Actions.',
          'on dice cuándo se dispara: push es subir cambios y pull_request es pedir que los integren.',
          'branches limita a qué rama.',
        ],
      },
      {
        titulo: 'Qué hace',
        codigo: `jobs:
  revisar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "22"
          cache: npm
      - run: npm ci
      - run: npm test

# Para Python: actions/setup-python@v5
# con python-version y cache: pip`,
        subtitulos: [
          'Cada job corre en una máquina vacía, así que primero hay que bajar el código con checkout.',
          'uses reutiliza una acción hecha por otros; with le pasa ajustes.',
          'run ejecuta un comando, como en tu terminal.',
          'cache guarda las descargas para que la siguiente vez vaya más rápido.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `steps:
  - run: npm test          # mal: no hay código

steps:
  - uses: actions/checkout@v4
  - run: npm ci
  - run: npm test          # bien`,
        subtitulos: [
          'El error más común: olvidar checkout o no instalar las dependencias.',
          'La máquina empieza sin tu código.',
          'En el trabajo, se obliga a que esté en verde antes de unir un pull request.',
        ],
      },
    ],
    traza: {
      codigo: `on:
  pull_request:
    branches: [desarrollo]
jobs:
  revisar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npm test`,
      titulo: 'Alguien abre un pull request',
      ayuda: 'Es un resumen. Avanza y mira qué hace GitHub.',
      pasos: [
        { l: 3, m: [['disparado', 'sí']], nota: 'El pull request va hacia la rama desarrollo, así que arranca.' },
        { l: 6, m: [['máquina', 'Ubuntu limpio']], nota: 'GitHub enciende una máquina nueva.' },
        { l: 8, m: [['código', 'descargado']], nota: 'Baja tu repositorio a la máquina.' },
        { l: 9, m: [['código', 'descargado'], ['Node', 'instalado']], nota: 'Prepara el lenguaje.' },
        { l: 10, m: [['dependencias', 'instaladas']], nota: 'Instala lo que el proyecto necesita.' },
        { l: 11, m: [['resultado', 'rojo']], s: 'Error: Process completed with exit code 1.', nota: 'Una prueba falla: el job se marca en rojo y se ve en el pull request.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál es la diferencia entre uses y run en un paso?',
      opciones: ['uses reutiliza una acción y run ejecuta un comando', 'run reutiliza una acción y uses ejecuta un comando', 'Son lo mismo'],
      correcta: 0,
      porque: [
        'Eso es. Por ejemplo, uses para checkout y run para lanzar las pruebas.',
        'Es justo al revés.',
        'No: uno llama a una acción publicada y el otro escribe en la terminal.',
      ],
    },
    guiado: {
      enunciado: 'Completa un workflow para un proyecto en Go: en cada push a **estable**, baja el código y ejecuta las pruebas.',
      codigo: `___: Revisar

___:
  ___:
    branches: [estable]

___:
  probar:
    ___: ubuntu-latest
    steps:
      - ___: actions/checkout@v4
      - uses: actions/setup-go@v5
        with:
          go-version: "1.23"
      - ___: go test ./...`,
      huecos: [
        { ok: ['name'], pista: 'La clave del nombre del workflow.' },
        { ok: ['on'], pista: 'Dos letras: cuándo se dispara.' },
        { ok: ['push'], pista: 'El evento de subir cambios.' },
        { ok: ['jobs'], pista: 'La sección de los trabajos, en plural.' },
        { ok: ['runs-on'], pista: 'En qué máquina corre: runs y on con un guion.' },
        { ok: ['uses'], pista: 'La palabra para reutilizar una acción.' },
        { ok: ['run'], pista: 'La palabra para ejecutar un comando.' },
      ],
    },
  },

  'inf-5': {
    corto: 'Deployment y Service juntos',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el equipo y la centralita',
        codigo: `# Deployment  ->  mantiene las copias
# probes      ->  vigilan la salud
# resources   ->  reparten la máquina
# Service     ->  la dirección fija`,
        subtitulos: [
          'En Kubernetes describes cómo debe quedar todo, y él lo mantiene así.',
          'El Deployment cuida las copias de tu programa, llamadas Pods.',
          'El Service les da una sola dirección y reparte las peticiones.',
        ],
      },
      {
        titulo: 'El Deployment',
        codigo: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: tienda
spec:
  replicas: 2
  selector:
    matchLabels:
      app: tienda
  template:
    metadata:
      labels:
        app: tienda
    spec:
      containers:
        - name: tienda
          image: miorg/tienda:2.3.0
          ports:
            - containerPort: 3000`,
        subtitulos: [
          'replicas es el número de copias.',
          'El selector y las etiquetas del template tienen que ser iguales.',
          'La imagen lleva una versión concreta, nunca latest.',
          'La sangría, siempre de 2 en 2 espacios, dice qué va dentro de qué.',
        ],
      },
      {
        titulo: 'Salud, recursos y Service',
        codigo: `          readinessProbe:
            httpGet: { path: /listo, port: 3000 }
          livenessProbe:
            httpGet: { path: /vivo, port: 3000 }
          resources:
            requests: { cpu: 200m, memory: 256Mi }
            limits: { cpu: "1", memory: 512Mi }
---
apiVersion: v1
kind: Service
metadata: { name: tienda }
spec:
  type: ClusterIP
  selector: { app: tienda }
  ports:
    - { port: 8080, targetPort: 3000 }`,
        subtitulos: [
          'readinessProbe decide si recibe tráfico; livenessProbe, si hay que reiniciarlo.',
          'requests es lo que se reserva y limits, el tope.',
          'Tres guiones separan el segundo objeto. ClusterIP es el tipo normal: solo se ve dentro del clúster.',
          'port es el del Service y targetPort el del contenedor. Las llaves son la forma corta de escribir lo mismo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `selector:
  app: tiendas       # mal: no coincide

selector:
  app: tienda        # bien

image: miorg/tienda:latest   # mal
image: miorg/tienda:2.3.0    # bien`,
        subtitulos: [
          'El error más común: una letra distinta en la etiqueta y el Service no encuentra a nadie.',
          'El segundo: usar latest y no saber qué versión está corriendo.',
          'Para investigar: kubectl get pods, kubectl describe y kubectl logs.',
        ],
      },
    ],
    traza: {
      codigo: `kind: Deployment
spec:
  replicas: 2
  template:
    metadata:
      labels: { app: tienda }
    spec:
      containers:
        - readinessProbe:
            httpGet: { path: /listo, port: 3000 }
---
kind: Service
spec:
  selector: { app: tienda }
  ports:
    - { port: 8080, targetPort: 3000 }`,
      titulo: 'Cómo encajan las piezas',
      ayuda: 'Es un resumen con lo importante. Avanza y mira cómo se conectan.',
      pasos: [
        { l: 3, m: [['Pods', '2 creándose']], nota: 'El Deployment fabrica dos copias.' },
        { l: 6, m: [['Pods', '2'], ['etiqueta', 'app: tienda']], nota: 'Cada una nace con su pegatina.' },
        { l: 10, m: [['listos', '2 de 2']], nota: 'La prueba de /listo pasa en las dos.' },
        { l: 14, m: [['listos', '2 de 2'], ['Service encuentra', '2 Pods']], nota: 'El Service los localiza por la etiqueta.' },
        { l: 16, m: [['petición', '8080 -> 3000']], nota: 'Quien llama a tienda:8080 acaba en el puerto 3000 de un Pod listo.' },
      ],
    },
    quiz: {
      pregunta: 'Un programa se queda colgado para siempre. ¿Qué hace que Kubernetes lo reinicie?',
      opciones: ['La livenessProbe', 'El Service', 'requests'],
      correcta: 0,
      porque: [
        'Eso es. Al fallar varias veces, reinicia el contenedor.',
        'El Service reparte tráfico, no reinicia nada.',
        'requests solo reserva recursos.',
      ],
    },
    guiado: {
      enunciado: 'Completa: el Deployment **reservas** (4 copias, imagen con versión, puerto 5000) y su Service en el puerto **9090**.',
      codigo: `apiVersion: apps/v1
kind: ___
metadata: { name: reservas }
spec:
  ___: 4
  selector:
    ___: { app: reservas }
  template:
    metadata:
      labels: { app: ___ }
    spec:
      containers:
        - name: reservas
          image: miorg/reservas:3.1.0
          ports: [{ containerPort: 5000 }]
          ___:
            httpGet: { path: /listo, port: 5000 }
          livenessProbe:
            httpGet: { path: /vivo, port: 5000 }
          resources:
            ___: { cpu: 50m, memory: 64Mi }
            limits: { cpu: 300m, memory: 128Mi }
---
apiVersion: v1
kind: ___
metadata: { name: reservas }
spec:
  selector: { app: reservas }
  ports:
    - { port: 9090, ___: 5000 }`,
      huecos: [
        { ok: ['Deployment'], pista: 'El objeto que mantiene las copias.' },
        { ok: ['replicas'], pista: 'El número de copias.' },
        { ok: ['matchLabels'], pista: 'Dentro de selector: match y Labels juntas.' },
        { ok: ['reservas'], pista: 'La misma etiqueta que busca el selector.' },
        { ok: ['readinessProbe'], pista: 'La prueba que decide si recibe tráfico.' },
        { ok: ['requests'], pista: 'Lo que se reserva.' },
        { ok: ['Service'], pista: 'El objeto que da la dirección fija.' },
        { ok: ['targetPort'], pista: 'El puerto del contenedor: target y Port.' },
      ],
    },
  },

  'inf-6': {
    corto: 'Un módulo de Terraform',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el plano completo',
        codigo: `# terraform {}  ->  ajustes y memoria
# variable      ->  entradas
# provider      ->  con quién hablar
# resource      ->  lo que se crea
# output        ->  lo que se devuelve`,
        subtitulos: [
          'Terraform crea cosas en la nube a partir de archivos de texto.',
          'Un proyecto completo se arma con estos cinco tipos de bloque.',
          'Aquí montaremos un almacén de archivos de AWS, llamado bucket S3.',
        ],
      },
      {
        titulo: 'Ajustes, entradas y conexión',
        codigo: `terraform {
  backend "s3" {
    bucket = "equipo-azul-estado"
    key    = "informes/terraform.tfstate"
    region = "eu-west-1"
  }
}

variable "zona" {
  type    = string
  default = "eu-west-1"
}

provider "aws" {
  region = var.zona
}`,
        subtitulos: [
          'El backend guarda el estado, la memoria de Terraform, en un sitio que comparte el equipo.',
          'variable declara una entrada y var.zona la usa.',
          'provider es el plugin que habla con AWS, y la región es el lugar del mundo donde crea.',
        ],
      },
      {
        titulo: 'El bucket y su protección',
        codigo: `resource "aws_s3_bucket" "informes" {
  bucket = "equipo-azul-informes"
  tags   = { area = "ventas" }
}
resource "aws_s3_bucket_versioning" "informes" {
  bucket = aws_s3_bucket.informes.id
  versioning_configuration { status = "Enabled" }
}
resource "aws_s3_bucket_public_access_block" "informes" {
  bucket                  = aws_s3_bucket.informes.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}
output "arn_informes" {
  value = aws_s3_bucket.informes.arn
}`,
        subtitulos: [
          'tags son etiquetas. Las referencias, como aws_s3_bucket.informes.id, unen los recursos.',
          'El versionado guarda las versiones antiguas de cada archivo: es tu botón de deshacer.',
          'El bloqueo de acceso público lleva cuatro opciones a true.',
          'output devuelve un dato del recurso creado.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `bucket = "aws_s3_bucket.informes.id"   # mal
bucket = aws_s3_bucket.informes.id     # bien

#   terraform plan    # léelo
#   terraform apply   # después`,
        subtitulos: [
          'El error más común: poner comillas a una referencia, que pasa a ser un simple texto.',
          'Otro: aplicar sin leer el plan y borrar algo que no querías.',
          'En el trabajo, el estado se protege: puede llevar datos sensibles.',
        ],
      },
    ],
    traza: {
      codigo: `variable "zona" { default = "eu-west-1" }
provider "aws" { region = var.zona }
resource "aws_s3_bucket" "informes" {
  bucket = "equipo-azul-informes"
}
resource "aws_s3_bucket_versioning" "informes" {
  bucket = aws_s3_bucket.informes.id
  versioning_configuration { status = "Enabled" }
}
output "arn_informes" {
  value = aws_s3_bucket.informes.arn
}`,
      titulo: 'En qué orden lo construye',
      pasos: [
        { l: 1, m: [['zona', 'eu-west-1']], nota: 'Nadie da otro valor, así que usa el de default.' },
        { l: 2, m: [['zona', 'eu-west-1'], ['conexión', 'AWS']], nota: 'Configura la conexión con esa región.' },
        { l: 4, m: [['bucket', 'creado']], nota: 'Crea el bucket primero, porque otros bloques lo referencian.' },
        { l: 8, m: [['bucket', 'creado'], ['versionado', 'Enabled']], nota: 'Después activa el versionado en ese bucket.' },
        { l: 11, m: [['arn_informes', 'arn:aws:s3:::equipo-azul-informes']], nota: 'El ARN es el identificador completo del bucket en AWS.' },
      ],
    },
    quiz: {
      pregunta: '¿Para qué sirve el versionado de un bucket?',
      opciones: ['Para hacerlo público', 'Para recuperar versiones anteriores de un archivo', 'Para fijar la versión del provider'],
      correcta: 1,
      porque: [
        'No cambia quién puede entrar.',
        'Eso es. Si alguien sobrescribe o borra un archivo, la versión anterior sigue guardada.',
        'La versión del provider se fija en required_providers.',
      ],
    },
    guiado: {
      enunciado: 'Completa: un bucket **copias** con versionado, nombre y región desde variables, y su nombre como salida.',
      codigo: `variable "lugar" {
  type = string
}

___ "aws" {
  region = ___
}

resource "___" "copias" {
  bucket = var.nombre_copias
  ___   = { equipo = "datos" }
}

resource "aws_s3_bucket_versioning" "copias" {
  bucket = ___
  versioning_configuration { status = "___" }
}

___ "nombre" {
  value = aws_s3_bucket.copias.bucket
}`,
      huecos: [
        { ok: ['provider'], pista: 'El bloque que configura la conexión con la nube.' },
        { ok: ['var.lugar'], pista: 'La variable declarada arriba: var, punto, nombre.' },
        { ok: ['aws_s3_bucket'], pista: 'El tipo de recurso de un bucket: aws, s3, bucket con guiones bajos.' },
        { ok: ['tags'], pista: '"Etiquetas" en inglés.' },
        { ok: ['aws_s3_bucket.copias.id'], pista: 'Referencia: tipo, punto, nombre, punto, id.' },
        { ok: ['Enabled'], pista: 'La palabra "activado" en inglés, con mayúscula.' },
        { ok: ['output'], pista: 'El bloque de los datos de salida.' },
      ],
    },
  },
};
