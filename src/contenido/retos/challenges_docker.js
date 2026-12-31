// Docker paso a paso: para quien nunca ha usado contenedores. Va antes de la ruta de Infraestructura.
// Se corrigen por rúbrica (no hace falta tener Docker instalado para practicar la sintaxis).

const track = {
  id: 'docker', name: 'Docker paso a paso', lang: 'dockerfile', color: '#2F6BFF',
  blurb: 'Contenedores desde cero: comandos, Dockerfile, puertos y Compose.',
  levels: { 1: 'Primeros pasos', 2: 'Construir bien', 3: 'Varios servicios y etapas' },
};

const challenges = [
  {
    id: 'dk-1', track: 'docker', level: 1, lesson: 'l-docker-que-es', title: 'Tu primer Dockerfile',
    brief: `Tienes un archivo **hola.py** que imprime un saludo. Escribe un **Dockerfile** que:
- parta de la imagen **python:3.12-slim**,
- copie **hola.py** dentro de la imagen,
- y al arrancar ejecute **python hola.py**.

Solo necesitas tres instrucciones: FROM, COPY y CMD.`,
    starter: `# 1. ¿De qué imagen partes?  FROM ...
# 2. Copia el archivo:         COPY hola.py .
# 3. Qué se ejecuta al arrancar: CMD ["python", "hola.py"]
`,
    solution: `FROM python:3.12-slim
COPY hola.py .
CMD ["python", "hola.py"]
`,
    checks: [
      [/^\s*FROM\s+python:3[\w.\-]*/im, 'Partes de una imagen de Python', 'Empieza con FROM python:3.12-slim', 3],
      [/^\s*COPY\s+hola\.py\s+\S+/im, 'Copias hola.py', 'COPY hola.py .  (el punto es "aquí, dentro de la imagen")', 2],
      [/^\s*CMD\s+\[\s*"python3?"\s*,\s*"hola\.py"\s*\]/im, 'CMD en formato de lista', 'CMD ["python", "hola.py"]', 2],
    ],
    hints: ['Las instrucciones de un Dockerfile se escriben en MAYÚSCULAS, una por línea.', 'CMD lleva una lista con el programa y sus argumentos, entre comillas dobles.'],
    learn: ['Qué es una imagen', 'FROM, COPY y CMD'],
    search: ['docs.docker.com/get-started', '"dockerfile reference"'],
  },
  {
    id: 'dk-2', track: 'docker', level: 1, lesson: 'l-docker-que-es', title: 'Los comandos del día a día',
    lang: 'bash',
    brief: `Escribe, una por línea, los comandos para:
1. construir una imagen llamada **hola** a partir del Dockerfile de la carpeta actual,
2. ejecutarla (el contenedor se borra solo al terminar con **--rm**),
3. ver los contenedores que están en marcha,
4. ver **todas** las imágenes que tienes,
5. parar un contenedor llamado **web**.`,
    starter: `# 1. construir
# 2. ejecutar
# 3. contenedores en marcha
# 4. imágenes
# 5. parar "web"
`,
    solution: `docker build -t hola .
docker run --rm hola
docker ps
docker images
docker stop web
`,
    checks: [
      [/docker\s+(image\s+)?build\s+(-t|--tag)\s+hola\s+\./, 'Construyes con nombre', 'docker build -t hola .  (no olvides el punto del final)', 2],
      [/docker\s+(container\s+)?run\s+[^\n]*--rm[^\n]*\bhola\b/, 'Ejecutas con --rm', 'docker run --rm hola', 2],
      [/docker\s+(ps|container\s+ls)\b/, 'Listas contenedores', 'docker ps'],
      [/docker\s+(images|image\s+ls)\b/, 'Listas imágenes', 'docker images'],
      [/docker\s+(container\s+)?stop\s+web/, 'Paras el contenedor', 'docker stop web'],
    ],
    hints: ['-t pone nombre (tag) a la imagen; el punto final dice dónde está el Dockerfile.', 'ps = procesos: los contenedores vivos. Con -a ves también los parados.'],
    learn: ['build, run, ps, images, stop'],
    search: ['"docker cli cheat sheet"'],
  },
  {
    id: 'dk-3', track: 'docker', level: 2, lesson: 'l-docker-dockerfile', title: 'Carpeta de trabajo y todo el proyecto',
    brief: `Tu proyecto tiene **app.py** y una carpeta **utils/**. Escribe un Dockerfile que:
- parta de **python:3.12-slim**,
- use **/app** como carpeta de trabajo (WORKDIR),
- copie **todo** el proyecto,
- ejecute **python app.py**.`,
    starter: `FROM python:3.12-slim
# WORKDIR ...
# COPY ...
# CMD ...
`,
    solution: `FROM python:3.12-slim
WORKDIR /app
COPY . .
CMD ["python", "app.py"]
`,
    checks: [
      [/^\s*FROM\s+python:/im, 'Imagen de Python', 'FROM python:3.12-slim'],
      [/^\s*WORKDIR\s+\/app\b/im, 'WORKDIR /app', 'WORKDIR /app crea la carpeta y entra en ella.', 2],
      [/^\s*COPY\s+\.\s+\.\s*$/im, 'Copias todo el proyecto', 'COPY . .  (de "esta carpeta" a "la carpeta de trabajo")', 2],
      [/^\s*CMD\s+\[[^\]]*"app\.py"\s*\]/im, 'Arrancas app.py', 'CMD ["python", "app.py"]'],
    ],
    hints: ['WORKDIR es como hacer "cd" dentro de la imagen.', 'En COPY . . el primer punto es tu carpeta y el segundo, la carpeta de trabajo.'],
    learn: ['WORKDIR', 'COPY de carpetas'],
    search: ['"dockerfile workdir"'],
  },
  {
    id: 'dk-4', track: 'docker', level: 2, lesson: 'l-docker-dockerfile', title: 'Instalar dependencias aprovechando la caché',
    brief: `Ahora la app usa librerías listadas en **requirements.txt**. Escribe el Dockerfile para que:
- copie **primero solo requirements.txt**,
- instale las dependencias con **pip install -r requirements.txt**,
- y **después** copie el resto del código.

Así, si solo cambias tu código, Docker no vuelve a instalar todo.`,
    starter: `FROM python:3.12-slim
WORKDIR /app
# 1. copia requirements.txt
# 2. RUN pip install ...
# 3. copia el resto
CMD ["python", "app.py"]
`,
    solution: `FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["python", "app.py"]
`,
    checks: [
      [/^\s*COPY\s+requirements\.txt\s+\S+/im, 'Copias requirements.txt solo', 'COPY requirements.txt .', 2],
      [/^\s*RUN\s+pip3?\s+install[^\n]*-r\s+requirements\.txt/im, 'Instalas con pip', 'RUN pip install -r requirements.txt', 2],
      [/COPY\s+requirements\.txt[\s\S]*RUN\s+pip[\s\S]*COPY\s+\.\s+\./, 'En el orden correcto', 'Primero requirements, luego pip, y al final COPY . .', 3],
    ],
    hints: ['RUN ejecuta un comando mientras se construye la imagen.', 'Cada instrucción es una capa; Docker reutiliza las capas que no cambian.'],
    learn: ['RUN', 'Capas y caché'],
    search: ['"docker layer cache requirements.txt"'],
  },
  {
    id: 'dk-5', track: 'docker', level: 2, lesson: 'l-docker-compose', title: 'Abrir un puerto',
    brief: `Tu app web escucha en el puerto **5000** dentro del contenedor. Escribe:
1. el Dockerfile, con **EXPOSE 5000**;
2. al final, como comentario, el comando para ejecutar la imagen **web** y verla en tu navegador en **http://localhost:8080**.

El comando lleva -p puerto-de-tu-pc:puerto-del-contenedor.`,
    starter: `FROM python:3.12-slim
WORKDIR /app
COPY . .
# EXPOSE ...
CMD ["python", "app.py"]

# Comando para ejecutarla:
# docker run ...
`,
    solution: `FROM python:3.12-slim
WORKDIR /app
COPY . .
EXPOSE 5000
CMD ["python", "app.py"]

# Comando para ejecutarla:
# docker run -p 8080:5000 web
`,
    checks: [
      [/^\s*EXPOSE\s+5000\b/im, 'EXPOSE 5000', 'EXPOSE 5000 documenta el puerto de la app.', 2],
      [/docker\s+run\s+[^\n]*-p\s+8080:5000[^\n]*\bweb\b/, 'Publicas 8080 → 5000', 'docker run -p 8080:5000 web (primero tu PC, luego el contenedor)', 3, { enComentario: true }],
    ],
    hints: ['EXPOSE no abre nada por sí solo: solo avisa de qué puerto usa la app.', 'El que abre de verdad es -p en docker run: -p 8080:5000.'],
    learn: ['EXPOSE', 'Publicar puertos con -p'],
    search: ['"docker run -p port mapping"'],
  },
  {
    id: 'dk-6', track: 'docker', level: 2, lesson: 'l-docker-compose', title: 'Variables de entorno',
    brief: `Tu app lee la variable **MODO** para saber si está en desarrollo o en producción. Escribe:
1. el Dockerfile, con **MODO=produccion** como valor por defecto (instrucción ENV);
2. como comentario, el comando para ejecutar la imagen **api** cambiando MODO a **desarrollo** sin reconstruirla.`,
    starter: `FROM python:3.12-slim
WORKDIR /app
COPY . .
# ENV ...
CMD ["python", "app.py"]

# docker run ...
`,
    solution: `FROM python:3.12-slim
WORKDIR /app
COPY . .
ENV MODO=produccion
CMD ["python", "app.py"]

# docker run -e MODO=desarrollo api
`,
    checks: [
      [/^\s*ENV\s+MODO[=\s]+produccion/im, 'ENV con valor por defecto', 'ENV MODO=produccion', 2],
      [/docker\s+run\s+[^\n]*(-e|--env)\s+MODO=desarrollo[^\n]*\bapi\b/, 'Cambias la variable al ejecutar', 'docker run -e MODO=desarrollo api', 3, { enComentario: true }],
    ],
    hints: ['ENV deja la variable fijada dentro de la imagen.', '-e en docker run la cambia solo para ese contenedor.'],
    learn: ['ENV', 'docker run -e'],
    search: ['"docker environment variables"'],
  },
  {
    id: 'dk-7', track: 'docker', level: 2, lesson: 'l-docker-dockerfile', title: 'Lo que no entra: .dockerignore',
    lang: 'texto',
    brief: `Con COPY . . se copia **todo**, también lo que no debería. Escribe un **.dockerignore** que deje fuera:
- la carpeta **.git**,
- las carpetas **__pycache__**,
- el archivo **.env** (tiene contraseñas),
- la carpeta del entorno virtual **venv**.`,
    starter: `# Una ruta o patrón por línea
`,
    solution: `.git
__pycache__
.env
venv
`,
    checks: [
      [/^\s*\.git\/?\s*$/m, 'Excluyes .git', 'Añade una línea con .git'],
      [/^\s*(\*\*\/)?__pycache__\/?\s*$/m, 'Excluyes __pycache__', 'Añade __pycache__'],
      [/^\s*\.env\s*$/m, 'Excluyes .env', 'El .env nunca debe acabar dentro de una imagen.', 2],
      [/^\s*\.?venv\/?\s*$/m, 'Excluyes venv', 'Añade venv'],
    ],
    hints: ['Funciona como .gitignore: una entrada por línea.', 'Una imagen con tu .env dentro reparte tus contraseñas a quien la descargue.'],
    learn: ['.dockerignore', 'Secretos fuera de la imagen'],
    search: ['"dockerignore example python"'],
  },
  {
    id: 'dk-8', track: 'docker', level: 3, lesson: 'l-docker-compose', title: 'Docker Compose: un servicio',
    lang: 'yaml',
    brief: `En lugar de escribir docker build y docker run cada vez, Compose lo guarda en un archivo. Escribe un **compose.yaml** con un servicio **web** que:
- se construya con el Dockerfile de la carpeta actual (**build: .**),
- publique el puerto **8000** de tu PC en el **8000** del contenedor.

Cuidado: en YAML la sangría es de **2 espacios** y cuenta.`,
    starter: `services:
  web:
    # build: ...
    # ports:
    #   - "..."
`,
    solution: `services:
  web:
    build: .
    ports:
      - "8000:8000"
`,
    checks: [
      [/^services:\s*$/m, 'Empiezas con services', 'La primera línea es services:'],
      [/^ {2}web:\s*$/m, 'Servicio web', '  web:  (2 espacios)', 2],
      [/^ {4}build:\s*\.\s*$/m, 'build: .', '    build: .  (4 espacios)', 2],
      [/^ {4}ports:\s*\n\s+-\s*["']?8000:8000["']?/m, 'Puerto 8000:8000', '    ports:\n      - "8000:8000"', 2],
    ],
    hints: ['Cada nivel de YAML son 2 espacios más que el anterior.', 'Los elementos de una lista empiezan con "- ".', 'Se arranca con: docker compose up'],
    learn: ['compose.yaml', 'docker compose up y down'],
    search: ['docs.docker.com/compose/gettingstarted'],
  },
  {
    id: 'dk-9', track: 'docker', level: 3, lesson: 'l-docker-compose', title: 'Compose: app con base de datos',
    lang: 'yaml',
    brief: `Amplía Compose con una base de datos. Escribe un **compose.yaml** con:
- servicio **web**: build: ., puerto **8000:8000**, la variable **DATABASE_URL=postgres://app:\${POSTGRES_PASSWORD}@db:5432/app** y **depends_on: db**;
- servicio **db**: imagen **postgres:16**, variables **POSTGRES_USER=app**, **POSTGRES_PASSWORD=\${POSTGRES_PASSWORD}**, **POSTGRES_DB=app** y un volumen con nombre **datos** montado en **/var/lib/postgresql/data**;
- al final, la sección **volumes:** declarando **datos**.

Fíjate en que web se conecta a la base de datos usando **db** como nombre de máquina. La contraseña no se escribe en el archivo: Compose la toma del **.env** que está a su lado (y en .gitignore).`,
    starter: `services:
  web:
    build: .
    # ports, environment, depends_on

  db:
    image: postgres:16
    # environment, volumes

volumes:
  # datos:
`,
    solution: `services:
  web:
    build: .
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgres://app:\${POSTGRES_PASSWORD}@db:5432/app
    depends_on:
      - db

  db:
    image: postgres:16
    environment:
      - POSTGRES_USER=app
      - POSTGRES_PASSWORD=\${POSTGRES_PASSWORD}
      - POSTGRES_DB=app
    volumes:
      - datos:/var/lib/postgresql/data

volumes:
  datos:
`,
    checks: [
      [/^ {2}db:\s*\n {4}image:\s*postgres/m, 'Servicio db con postgres', '  db:\n    image: postgres:16', 2],
      [/DATABASE_URL[=:]\s*["']?postgres:\/\/[^@\s]+@db:5432/, 'web encuentra a db por su nombre', 'En la URL, la máquina es db: ...@db:5432/app', 2],
      [/depends_on:\s*\n\s+-\s*db|depends_on:\s*\[\s*db\s*\]/, 'depends_on: db', 'web debe arrancar después de db.'],
      [/POSTGRES_PASSWORD/, 'Contraseña de Postgres', 'Postgres no arranca sin POSTGRES_PASSWORD.'],
      [/-\s*datos:\/var\/lib\/postgresql\/data/, 'Volumen montado', '- datos:/var/lib/postgresql/data', 2],
      [/^volumes:\s*\n\s+datos:/m, 'Volumen declarado', 'Al final: volumes:\n  datos:'],
    ],
    hints: ['Dentro de Compose, cada servicio se llama por su nombre como si fuera una máquina.', 'Sin volumen, al borrar el contenedor de la base de datos pierdes los datos.', 'En un proyecto real, la contraseña iría en un archivo .env que no se sube a Git.'],
    learn: ['Varios servicios', 'Volúmenes', 'depends_on'],
    search: ['"docker compose postgres example"'],
  },
  {
    id: 'dk-10', track: 'docker', level: 3, lesson: 'l-docker-etapas', title: 'La imagen que pesa diez veces de más',
    brief: `Tu página se construye con Node y al final son solo archivos: HTML, CSS y JavaScript. Pero la imagen lleva dentro Node, todas las librerías y tu código fuente. Pesa muchísimo y nada de eso hace falta para servirla.

Escribe un **Dockerfile de dos etapas**.

**Etapa 1**, llamada **construir**:
- parte de **node:22-alpine** y trabaja en **/app**,
- copia **package.json** y **package-lock.json** e instala con **npm ci**,
- copia el resto y ejecuta **npm run build**, que deja la página en **/app/dist**.

**Etapa 2**, la que se entrega:
- parte de **nginx:1.28-alpine**,
- copia **solo** /app/dist de la etapa construir a **/usr/share/nginx/html**.`,
    starter: `FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
CMD ["npm", "run", "preview"]
`,
    solution: `FROM node:22-alpine AS construir
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.28-alpine
COPY --from=construir /app/dist /usr/share/nginx/html
`,
    checks: [
      [/^FROM\s+node:22-alpine\s+AS\s+construir\s*$/im, 'La primera etapa tiene nombre', 'FROM node:22-alpine AS construir', 2],
      [/^COPY\s+(?:package\.json\s+package-lock\.json|package-lock\.json\s+package\.json|package\*\.json)\s+\.\/?\s*\n(?:\s*\n)*RUN\s+npm\s+ci\b[\s\S]*^COPY\s+\.\s+\./im, 'Aprovechas la caché al instalar', 'Copia primero los dos package, ejecuta npm ci y después COPY . .', 2],
      [/^RUN\s+npm\s+run\s+build[\s\S]*^FROM\s+nginx:/im, 'Construyes antes de la segunda etapa', 'RUN npm run build va en la etapa de Node.', 2],
      [/^FROM\s+nginx:1\.28-alpine\s*(?:AS\s+\w+\s*)?$/im, 'Entregas una imagen de nginx', 'El último FROM decide qué imagen queda.', 3, { imprescindible: true }],
      [/^COPY\s+(?:--\S+\s+)*--from=construir\s+(?:--\S+\s+)*\/app\/dist\/?\s+\/usr\/share\/nginx\/html\/?\s*$/im, 'Te llevas solo el resultado', 'COPY --from=construir /app/dist /usr/share/nginx/html', 3, { imprescindible: true }],
    ],
    hints: ['Cada FROM empieza una etapa nueva y vacía. Solo la última se convierte en tu imagen.', 'AS le pone nombre a una etapa. --from=nombre copia desde ella.', 'No hace falta CMD: la imagen de nginx ya sabe arrancar.'],
    learn: ['Construcción en varias etapas', 'Imágenes ligeras', 'Menos piezas, menos fallos de seguridad'],
    search: ['docs.docker.com multi-stage builds', 'hub.docker.com nginx'],
  },
];

module.exports = { track, challenges };
