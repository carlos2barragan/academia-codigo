// El recorrido "Mira → Entiende → Practica guiado" de los retos de Docker paso a paso (dk-1 a dk-9).
// Los ejemplos son PARECIDOS al reto (otras imágenes, nombres y puertos), nunca su solución.
// El formato está en FORMATO.md. Estos lenguajes no se ejecutan: los pasos de la traza van escritos a mano.

module.exports = {
  'dk-1': {
    corto: 'Tu primer Dockerfile',
    min: 6,
    video: [
      {
        titulo: 'La idea: una caja con todo',
        codigo: `Dockerfile   ->   imagen   ->   contenedor
(la receta)      (congelada)    (funcionando)`,
        subtitulos: [
          'Docker mete tu programa en una caja con todo lo que necesita para funcionar.',
          'El Dockerfile es la receta: un archivo de texto con los pasos para preparar la caja.',
          'La imagen es la caja ya preparada. El contenedor es esa caja en marcha.',
          'Así funciona igual en tu PC, en el de un compañero y en un servidor.',
        ],
      },
      {
        titulo: 'Tres instrucciones',
        codigo: `FROM node:22-slim
COPY saludo.js .
CMD ["node", "saludo.js"]`,
        subtitulos: [
          'FROM: de qué imagen partes. Esta ya trae Node instalado; para otro lenguaje se elige otra.',
          'COPY: copia un archivo de tu carpeta dentro de la imagen. El punto significa "aquí".',
          'CMD: lo que se ejecuta cuando arranca el contenedor.',
          'CMD se escribe como una lista: primero el programa y después sus argumentos.',
        ],
      },
      {
        titulo: 'Construir y arrancar',
        codigo: `docker build -t saludo .
docker run --rm saludo`,
        subtitulos: [
          'docker build lee el Dockerfile y fabrica la imagen. -t le pone nombre.',
          'El punto final dice que el Dockerfile está en la carpeta donde estás.',
          'docker run arranca un contenedor con esa imagen. --rm lo borra al terminar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `CMD ['node', 'saludo.js']     # mal: comillas simples
CMD ["node", "saludo.js"]     # bien: comillas dobles`,
        subtitulos: [
          'El error más común: escribir la lista del CMD con comillas simples.',
          'Docker solo entiende la lista con comillas dobles. Con simples, el contenedor falla al arrancar.',
          'Otro clásico: olvidar el punto final del COPY o del docker build.',
        ],
      },
    ],
    traza: {
      codigo: `FROM node:22-slim
COPY menu.js .
CMD ["node", "menu.js"]`,
      titulo: 'Léelo como lo lee Docker',
      rotulo: 'Cómo va la imagen',
      pasos: [
        { l: 1, m: [['imagen base', 'Node 22, versión pequeña']], nota: 'Docker parte de una imagen que ya existe. Si no la tienes, la descarga.' },
        { l: 2, m: [['imagen base', 'Node 22, versión pequeña'], ['dentro hay', 'menu.js']], nota: 'Copia menu.js de tu carpeta a la imagen.' },
        { l: 3, m: [['dentro hay', 'menu.js'], ['al arrancar', 'node menu.js']], nota: 'CMD no se ejecuta ahora: solo queda apuntado para cuando arranque el contenedor.' },
        { l: null, m: [['imagen', 'lista']], s: 'Hoy hay sopa', nota: 'Al hacer docker run, el contenedor ejecuta node menu.js y ves lo que imprime tu programa.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuándo se ejecuta lo que pone en CMD?',
      opciones: ['Mientras se construye la imagen', 'Cuando arranca el contenedor', 'Cuando guardas el Dockerfile'],
      correcta: 1,
      porque: [
        'Al construir, Docker solo apunta el CMD dentro de la imagen. No lo ejecuta.',
        'Eso es. CMD es la orden de arranque de cada contenedor que salga de esa imagen.',
        'Guardar el archivo no ejecuta nada: hace falta docker build y después docker run.',
      ],
    },
    guiado: {
      enunciado: 'Completa el Dockerfile de un programa de **Ruby**: parte de **ruby:3.3-slim**, copia **aviso.rb** y lo ejecuta con **ruby aviso.rb**.',
      codigo: `___ ruby:3.3-slim
___ aviso.rb .
___ ["ruby", "___"]`,
      huecos: [
        { ok: ['FROM', 'from'], pista: 'La instrucción que dice de qué imagen partes.' },
        { ok: ['COPY', 'copy'], pista: 'La instrucción que mete un archivo en la imagen.' },
        { ok: ['CMD', 'cmd'], pista: 'La instrucción de lo que se ejecuta al arrancar.' },
        { ok: ['aviso.rb'], pista: 'El argumento del programa: el nombre del archivo.' },
      ],
    },
  },

  'dk-2': {
    corto: 'Comandos del día a día',
    min: 6,
    video: [
      {
        titulo: 'La idea: el mando a distancia',
        codigo: `docker <acción> <opciones> <nombre>`,
        subtitulos: [
          'A Docker se le manda desde la terminal. Todas las órdenes empiezan por docker.',
          'Después va la acción: construir, arrancar, mirar o parar.',
          'Y al final, sobre qué: el nombre de una imagen o de un contenedor.',
        ],
      },
      {
        titulo: 'Construir y arrancar',
        codigo: `docker build -t tienda .
docker run tienda
docker run -d --name blog --rm tienda`,
        subtitulos: [
          'build fabrica una imagen. -t le pone nombre y el punto señala la carpeta actual.',
          'run arranca un contenedor a partir de esa imagen.',
          '--rm hace que el contenedor se borre solo al terminar. Las opciones van ANTES del nombre de la imagen.',
          '-d lo deja en segundo plano y --name le pone nombre al contenedor.',
        ],
      },
      {
        titulo: 'Mirar y parar',
        codigo: `docker ps -a          # contenedores (con -a, también los parados)
docker images node    # imágenes que se llaman node
docker stop blog      # para el contenedor blog`,
        subtitulos: [
          'ps viene de "procesos": enseña los contenedores. Sin -a, solo los que están en marcha.',
          'images enseña las imágenes que tienes guardadas. Si no pones nombre, salen todas.',
          'stop para un contenedor. Se le llama por su nombre.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `docker build -t tienda      # mal: falta la carpeta
docker build -t tienda .    # bien

docker run tienda --rm      # mal: --rm llega al programa, no a Docker
docker run --rm tienda      # bien`,
        subtitulos: [
          'El error más común: olvidar el punto del final en docker build.',
          'Sin el punto, Docker dice que le falta un argumento.',
          'Y las opciones puestas después del nombre de la imagen no las lee Docker.',
        ],
      },
    ],
    traza: {
      codigo: `docker build -t blog .
docker run -d --name diario blog
docker ps
docker stop diario
docker ps -a`,
      titulo: 'Un ratito de trabajo con Docker',
      rotulo: 'Qué hay en tu PC',
      pasos: [
        { l: 1, m: [['imágenes', 'blog']], nota: 'Se construye la imagen blog con el Dockerfile de esta carpeta.' },
        { l: 2, m: [['imágenes', 'blog'], ['en marcha', 'diario']], nota: 'Arranca un contenedor llamado diario, en segundo plano.' },
        { l: 3, m: [['en marcha', 'diario']], nota: 'ps lo enseña porque sigue funcionando.' },
        { l: 4, m: [['en marcha', 'ninguno'], ['parados', 'diario']], nota: 'stop lo para. No lo borra: sin --rm sigue guardado.' },
        { l: 5, m: [['parados', 'diario']], nota: 'Con -a ves también los parados.' },
        { l: null, m: [['imágenes', 'blog'], ['parados', 'diario']], nota: 'La imagen sigue ahí para arrancar otros contenedores cuando quieras.' },
      ],
    },
    quiz: {
      pregunta: 'Paras un contenedor y ya no sale en docker ps. ¿Qué ha pasado?',
      opciones: ['Se ha borrado la imagen', 'Se ha borrado todo, siempre', 'Está parado: sin --rm sigue existiendo'],
      correcta: 2,
      porque: [
        'stop trabaja con contenedores. La imagen no se toca.',
        'Solo se borra solo si lo arrancaste con --rm.',
        'Eso es. docker ps enseña solo lo que está en marcha; con -a lo vuelves a ver.',
      ],
    },
    guiado: {
      enunciado: 'Completa: construye la imagen **notas**, arráncala en segundo plano con el nombre **apuntes**, mira lo que está en marcha y páralo.',
      codigo: `docker build ___ notas ___
docker run -d --name apuntes notas
docker ___
docker ___ apuntes`,
      huecos: [
        { ok: ['-t', '--tag'], pista: 'La opción que pone nombre a la imagen.' },
        { ok: ['.'], pista: 'Un solo carácter que significa "la carpeta donde estoy".' },
        { ok: ['ps', 'container ls'], pista: 'Dos letras, de "procesos".' },
        { ok: ['stop', 'container stop'], pista: '"Parar" en inglés.' },
      ],
    },
  },

  'dk-3': {
    corto: 'WORKDIR y COPY . .',
    min: 6,
    video: [
      {
        titulo: 'La idea: una mesa de trabajo',
        codigo: `WORKDIR /taller`,
        subtitulos: [
          'Dentro de la imagen hay carpetas, como en tu ordenador.',
          'WORKDIR elige tu mesa de trabajo: crea la carpeta, si no existe, y entra en ella.',
          'Todo lo que venga después ocurre dentro de esa carpeta.',
        ],
      },
      {
        titulo: 'Copiar todo el proyecto',
        codigo: `FROM node:22-slim
WORKDIR /taller
COPY . .
CMD ["node", "servidor.js"]`,
        subtitulos: [
          'En COPY, lo primero es de tu ordenador y lo segundo, de dentro de la imagen.',
          'El primer punto es "toda mi carpeta", con sus subcarpetas.',
          'El segundo punto es "donde estoy ahora": la carpeta del WORKDIR.',
          'CMD arranca el programa, que ya está en esa carpeta.',
        ],
      },
      {
        titulo: 'Un archivo o todo',
        codigo: `COPY precios.csv .     # solo ese archivo
COPY datos/ ./datos/   # solo esa carpeta
COPY . .               # todo el proyecto`,
        subtitulos: [
          'Puedes copiar un archivo suelto, una carpeta o todo.',
          'Si tu programa usa varias carpetas, copiar todo es lo más cómodo.',
          'En el trabajo, esta copia va acompañada de un .dockerignore para no meter lo que sobra.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `RUN cd /taller      # mal: se olvida en la línea siguiente
WORKDIR /taller     # bien: vale para todo lo que sigue`,
        subtitulos: [
          'El error más común: usar RUN cd para cambiar de carpeta.',
          'Cada RUN empieza de nuevo, así que el cambio se pierde.',
          'Para quedarte en una carpeta se usa WORKDIR.',
        ],
      },
    ],
    traza: {
      codigo: `FROM nginx:1.27-alpine
WORKDIR /usr/share/nginx/html
COPY . .`,
      titulo: 'Una web estática, paso a paso',
      ayuda: 'Avanza y mira en qué carpeta estás y qué hay dentro.',
      rotulo: 'Dentro de la imagen',
      pasos: [
        { l: 1, m: [['programa', 'nginx, un servidor web']], nota: 'Partimos de una imagen que ya sabe servir páginas.' },
        { l: 2, m: [['estoy en', '/usr/share/nginx/html']], nota: 'WORKDIR te coloca en la carpeta desde la que nginx sirve las páginas.' },
        { l: 3, m: [['estoy en', '/usr/share/nginx/html'], ['copiado', 'index.html, estilos/, fotos/']], nota: 'COPY . . trae toda tu carpeta, con las subcarpetas, a donde estás.' },
        { l: null, m: [['imagen', 'lista']], nota: 'No hace falta CMD aquí: la imagen de nginx ya trae el suyo.' },
      ],
    },
    quiz: {
      pregunta: 'Tienes WORKDIR /taller y después COPY . . ¿Dónde acaban tus archivos?',
      opciones: ['En /taller, dentro de la imagen', 'En la raíz de la imagen', 'En una carpeta de tu ordenador'],
      correcta: 0,
      porque: [
        'Eso es. El segundo punto significa "la carpeta de trabajo actual".',
        'Irían a la raíz si no hubiera WORKDIR (con una imagen base que empieza ahí).',
        'COPY va de tu ordenador hacia la imagen, nunca al revés.',
      ],
    },
    guiado: {
      enunciado: 'Completa el Dockerfile de un bot en **Node**: trabaja en la carpeta **/bot**, copia todo el proyecto y ejecuta **node bot.js**.',
      codigo: `FROM node:22-slim
___ /bot
COPY ___ ___
CMD ["node", "___"]`,
      huecos: [
        { ok: ['WORKDIR', 'workdir'], pista: 'La instrucción que crea la carpeta y entra en ella.' },
        { ok: ['.', './'], pista: 'Origen: toda tu carpeta.' },
        { ok: ['.', './', '/bot', '/bot/'], pista: 'Destino: donde estás ahora.' },
        { ok: ['bot.js'], pista: 'El archivo que hay que ejecutar.' },
      ],
    },
  },

  'dk-4': {
    corto: 'Dependencias y caché',
    min: 7,
    video: [
      {
        titulo: 'La idea: no repetir la compra',
        codigo: `capa 1:  FROM        (casi nunca cambia)
capa 2:  librerías   (cambian poco)
capa 3:  tu código   (cambia a cada rato)`,
        subtitulos: [
          'Cada instrucción del Dockerfile crea una capa, como pisos de una tarta.',
          'Si una capa no ha cambiado, Docker la reutiliza y tarda cero.',
          'Pero cuando una capa cambia, se rehacen esa y todas las de debajo en el archivo.',
        ],
      },
      {
        titulo: 'Primero la lista, luego el código',
        codigo: `FROM node:22-slim
WORKDIR /srv
COPY package.json .
RUN npm install
COPY . .
CMD ["node", "api.js"]`,
        subtitulos: [
          'Las librerías de un proyecto están apuntadas en una lista. En Node, package.json.',
          'Primero se copia solo esa lista y se instalan las librerías con RUN.',
          'RUN ejecuta un comando mientras se construye la imagen.',
          'Después se copia el resto del código.',
        ],
      },
      {
        titulo: 'Qué pasa al cambiar tu código',
        codigo: `COPY package.json .   # igual  -> reutilizada
RUN npm install       # igual  -> reutilizada
COPY . .              # cambió -> se repite`,
        subtitulos: [
          'Cambias una línea de tu código y vuelves a construir.',
          'La lista de librerías no ha cambiado, así que no se instala nada.',
          'Solo se repite la copia del código. De minutos pasas a segundos.',
          'En Python la idea es igual: la lista es requirements.txt y se instala con pip.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: cada cambio reinstala todo
COPY . .
RUN npm install

# bien: la lista va primero
COPY package.json .
RUN npm install
COPY . .`,
        subtitulos: [
          'El error más común: copiar todo el proyecto antes de instalar.',
          'Cualquier letra que cambies invalida la copia, y la instalación se repite.',
          'La regla: arriba lo que cambia poco, abajo lo que cambia mucho.',
        ],
      },
    ],
    traza: {
      codigo: `FROM ruby:3.3-slim
WORKDIR /web
COPY Gemfile .
RUN bundle install
COPY . .`,
      titulo: 'Segunda construcción: solo cambiaste el código',
      ayuda: 'Avanza y mira qué capas se reutilizan.',
      rotulo: 'Capas',
      pasos: [
        { l: 1, m: [['FROM', 'reutilizada']], nota: 'La imagen base es la misma de la otra vez.' },
        { l: 2, m: [['WORKDIR', 'reutilizada']], nota: 'La carpeta de trabajo tampoco cambió.' },
        { l: 3, m: [['COPY Gemfile', 'reutilizada']], nota: 'Gemfile (la lista de librerías de Ruby) está igual.' },
        { l: 4, m: [['instalación', 'reutilizada']], nota: 'Como todo lo de arriba está igual, no instala nada.' },
        { l: 5, m: [['instalación', 'reutilizada'], ['COPY del código', 'se repite']], nota: 'Tu código sí cambió: esta capa se vuelve a hacer.' },
        { l: null, m: [['resultado', 'imagen nueva en segundos']], nota: 'Si hubieras cambiado el Gemfile, se repetirían las líneas 3, 4 y 5.' },
      ],
    },
    quiz: {
      pregunta: 'Cambias tu código, pero no la lista de librerías. Con el orden bueno, ¿qué repite Docker?',
      opciones: ['La instalación de librerías', 'Solo la copia del código y lo que haya debajo', 'Absolutamente todo, desde FROM'],
      correcta: 1,
      porque: [
        'La instalación está arriba del código y su lista no cambió: se reutiliza.',
        'Eso es. Todo lo que está por encima de la primera capa que cambia se aprovecha.',
        'Docker guarda las capas justo para no empezar de cero.',
      ],
    },
    guiado: {
      enunciado: 'Completa el Dockerfile de una app de **Node** para que cambiar el código no reinstale las librerías.',
      codigo: `FROM node:22-slim
WORKDIR /srv
COPY ___ .
___ npm install
___ . .
CMD ["node", "api.js"]`,
      huecos: [
        { ok: ['package.json'], pista: 'Solo la lista de librerías de Node.' },
        { ok: ['RUN', 'run'], pista: 'La instrucción que ejecuta un comando al construir.' },
        { ok: ['COPY', 'copy'], pista: 'Ahora se mete el resto del código.' },
      ],
    },
  },

  'dk-5': {
    corto: 'Puertos',
    min: 7,
    video: [
      {
        titulo: 'La idea: una puerta a la calle',
        codigo: `tu navegador -> puerto de tu PC -> puerto del contenedor`,
        subtitulos: [
          'Un puerto es como el número de puerta por el que atiende un programa.',
          'El contenedor está aislado: sus puertas no se ven desde tu PC.',
          'Para entrar hay que conectar una puerta de tu PC con una del contenedor.',
        ],
      },
      {
        titulo: 'EXPOSE avisa, -p abre',
        codigo: `# en el Dockerfile
EXPOSE 3000

# en la terminal
docker run -p 9000:3000 tienda`,
        subtitulos: [
          'EXPOSE apunta en la imagen qué puerto usa la app. No abre nada por sí solo.',
          'El que abre la puerta es -p, al arrancar el contenedor.',
          '-p 9000:3000: lo que llegue al 9000 de tu PC va al 3000 del contenedor.',
          'Ahora abres http://localhost:9000 y ves la app.',
        ],
      },
      {
        titulo: 'De fuera hacia dentro',
        codigo: `-p 9000:3000
    |     |
 tu PC   contenedor`,
        subtitulos: [
          'El primer número es el de tu ordenador: lo eliges tú.',
          'El segundo es el de dentro: tiene que ser el que usa la app.',
          'Con otro primer número puedes tener dos copias de la misma app a la vez.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `docker run -p 3000:9000 tienda    # mal: números al revés
docker run tienda -p 9000:3000    # mal: -p después de la imagen
docker run -p 9000:3000 tienda    # bien`,
        subtitulos: [
          'El error más común: poner los puertos al revés.',
          'Además, -p va antes del nombre de la imagen; después, Docker ya no lo lee.',
          'Si aun así no carga, la app debe escuchar en 0.0.0.0 y no solo en 127.0.0.1.',
        ],
      },
    ],
    traza: {
      codigo: `FROM nginx:1.27-alpine
COPY . /usr/share/nginx/html
EXPOSE 80

# docker run -p 8000:80 portada`,
      titulo: 'Del navegador al contenedor',
      rotulo: 'Qué está conectado',
      pasos: [
        { l: 1, m: [['programa', 'nginx']], nota: 'nginx es un servidor web. Atiende en el puerto 80.' },
        { l: 2, m: [['programa', 'nginx'], ['páginas', 'copiadas']], nota: 'Copiamos la web a la carpeta que nginx sirve.' },
        { l: 3, m: [['puerto anunciado', '80'], ['puerto abierto', 'ninguno todavía']], nota: 'EXPOSE solo avisa. Desde tu PC aún no se llega.' },
        { l: 5, m: [['PC', '8000'], ['contenedor', '80']], nota: 'Este comando (aquí anotado como comentario) sí conecta las dos puertas.' },
        { l: null, m: [['dirección', 'http://localhost:8000']], nota: 'El navegador llama al 8000 de tu PC y Docker lo lleva al 80 del contenedor.' },
      ],
    },
    quiz: {
      pregunta: 'En docker run -p 7000:4000, ¿a qué puerto vas con el navegador?',
      opciones: ['Al 4000', 'Al 7000', 'A cualquiera de los dos'],
      correcta: 1,
      porque: [
        'El 4000 es el de dentro del contenedor.',
        'Eso es. El primero es el de tu PC: http://localhost:7000.',
        'Solo se publica el primero en tu ordenador.',
      ],
    },
    guiado: {
      enunciado: 'La app **chat** escucha en el puerto **4000** dentro del contenedor y quieres verla en **http://localhost:9090**.',
      codigo: `___ 4000
# docker run ___ ___:___ chat`,
      huecos: [
        { ok: ['EXPOSE', 'expose'], pista: 'La instrucción que anuncia el puerto de la app.' },
        { ok: ['-p', '--publish'], pista: 'La opción que publica un puerto.' },
        { ok: ['9090'], pista: 'Primero va el puerto de tu PC.' },
        { ok: ['4000'], pista: 'Después, el puerto donde escucha la app.' },
      ],
    },
  },

  'dk-6': {
    corto: 'Variables de entorno',
    min: 6,
    video: [
      {
        titulo: 'La idea: un interruptor',
        codigo: `IDIOMA=es    # la app saluda en español
IDIOMA=en    # la misma app saluda en inglés`,
        subtitulos: [
          'Una variable de entorno es un dato que el programa lee al arrancar.',
          'Con ella cambias cómo se comporta sin tocar el código.',
          'Es lo normal en el trabajo: la misma imagen sirve para pruebas y para producción.',
        ],
      },
      {
        titulo: 'ENV: el valor de fábrica',
        codigo: `FROM node:22-slim
WORKDIR /srv
COPY . .
ENV IDIOMA=es
CMD ["node", "saluda.js"]`,
        subtitulos: [
          'ENV guarda la variable dentro de la imagen.',
          'Se escribe NOMBRE=valor, sin espacios alrededor del igual.',
          'Si al arrancar no dices nada, la app usa ese valor.',
        ],
      },
      {
        titulo: '-e: cambiarlo al arrancar',
        codigo: `docker run -e IDIOMA=en saluda
docker run --env-file .env saluda`,
        subtitulos: [
          '-e cambia la variable solo para ese contenedor.',
          'No hace falta reconstruir la imagen.',
          'Si son muchas, --env-file las carga todas desde un archivo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `docker run saluda -e IDIOMA=en    # mal: Docker ya no lo lee
docker run -e IDIOMA=en saluda    # bien
ENV CLAVE=abc123                  # mal: secreto dentro de la imagen`,
        subtitulos: [
          'El error más común: poner -e después del nombre de la imagen.',
          'Todo lo que va después de la imagen se le pasa al contenedor como comando.',
          'Y nunca pongas contraseñas con ENV: quien tenga la imagen puede leerlas.',
        ],
      },
    ],
    traza: {
      codigo: `FROM python:3.12-slim
COPY avisos.py .
ENV NIVEL=normal
CMD ["python", "avisos.py"]

# docker run -e NIVEL=detallado avisos`,
      titulo: '¿Qué valor ve el programa?',
      rotulo: 'Valor de NIVEL',
      pasos: [
        { l: 1, m: [['NIVEL', 'sin definir']], nota: 'Partimos de la imagen de Python.' },
        { l: 2, m: [['NIVEL', 'sin definir']], nota: 'Se copia el programa.' },
        { l: 3, m: [['NIVEL en la imagen', 'normal']], nota: 'ENV fija el valor por defecto.' },
        { l: 4, m: [['NIVEL en la imagen', 'normal']], nota: 'El programa leerá la variable cuando arranque.' },
        { l: 6, m: [['NIVEL en la imagen', 'normal'], ['NIVEL en este contenedor', 'detallado']], nota: '-e manda sobre ENV, pero solo en este contenedor.' },
        { l: null, m: [['NIVEL en este contenedor', 'detallado']], nota: 'Otro contenedor arrancado sin -e seguiría viendo "normal".' },
      ],
    },
    quiz: {
      pregunta: 'La imagen tiene ENV IDIOMA=es y arrancas con -e IDIOMA=fr. ¿Qué valor ve la app?',
      opciones: ['es', 'Los dos a la vez', 'fr'],
      correcta: 2,
      porque: [
        'es sería el valor si no pasaras -e.',
        'Una variable solo tiene un valor.',
        'Eso es. -e sustituye el valor de la imagen en ese contenedor.',
      ],
    },
    guiado: {
      enunciado: 'La app **reloj** usa la variable **ZONA**. Déjale **madrid** por defecto y arráncala una vez con **lima**.',
      codigo: `___ ZONA=madrid
# docker run ___ ___=lima ___`,
      huecos: [
        { ok: ['ENV', 'env'], pista: 'La instrucción que fija una variable en la imagen.' },
        { ok: ['-e', '--env'], pista: 'La opción de docker run para cambiar una variable.' },
        { ok: ['ZONA'], pista: 'El nombre de la variable, igual que arriba.' },
        { ok: ['reloj'], pista: 'Al final, el nombre de la imagen.' },
      ],
    },
  },

  'dk-7': {
    corto: '.dockerignore',
    min: 6,
    video: [
      {
        titulo: 'La idea: la maleta',
        codigo: `mi-web/
  Dockerfile
  .dockerignore    <- la lista de lo que NO viaja
  index.js
  node_modules/
  secretos.txt`,
        subtitulos: [
          'COPY . . mete en la imagen toda la carpeta, como volcar el armario en la maleta.',
          '.dockerignore es la lista de lo que se queda en casa.',
          'Se llama exactamente así y va junto al Dockerfile.',
        ],
      },
      {
        titulo: 'Una línea por cosa',
        codigo: `node_modules
secretos.txt
.vscode`,
        subtitulos: [
          'Cada línea nombra un archivo o una carpeta que no se copia.',
          'Las carpetas se escriben con su nombre, tal cual.',
          'Los archivos que empiezan por punto se escriben con el punto.',
        ],
      },
      {
        titulo: 'En cualquier carpeta: **/',
        codigo: `temporal        # solo la que está junto al Dockerfile
**/temporal     # todas, en cualquier subcarpeta
**/*.log        # todos los archivos .log`,
        subtitulos: [
          'Un nombre a secas se busca solo en la primera carpeta del proyecto.',
          'Con **/ delante se excluye esté donde esté.',
          'Es útil para las carpetas de caché, que aparecen dentro de muchas carpetas.',
          'En esto es distinto de .gitignore, donde el nombre a secas ya vale en todas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# .gitignore      <- esto NO protege la imagen
secretos.txt

# .dockerignore   <- esto sí
secretos.txt`,
        subtitulos: [
          'El error más común: creer que con .gitignore ya está.',
          'Docker no lee .gitignore: lo que no pongas en .dockerignore se copia.',
          'Un archivo con contraseñas dentro de una imagen lo puede leer cualquiera que la tenga.',
        ],
      },
    ],
    traza: {
      codigo: `node_modules
claves.json
**/*.log`,
      titulo: 'Qué se queda fuera',
      ayuda: 'Avanza y mira lo que ya no se copia.',
      rotulo: 'Fuera de la imagen',
      pasos: [
        { l: 1, m: [['fuera', 'node_modules/']], nota: 'La carpeta de librerías no hace falta: se instalan dentro de la imagen.' },
        { l: 2, m: [['fuera', 'node_modules/, claves.json']], nota: 'El archivo de claves es secreto: nunca debe viajar.' },
        { l: 3, m: [['fuera', 'node_modules/, claves.json, todos los .log']], nota: 'El patrón coge los .log de la carpeta principal y de las subcarpetas.' },
        { l: null, m: [['dentro', 'tu código y el resto']], nota: 'COPY . . copia todo lo que no esté en la lista.' },
      ],
    },
    quiz: {
      pregunta: '¿Para qué sirve .dockerignore?',
      opciones: ['Para borrar archivos de tu ordenador', 'Para que ciertos archivos no entren en la imagen', 'Para que Git no suba archivos'],
      correcta: 1,
      porque: [
        'No borra nada: tus archivos siguen donde estaban.',
        'Eso es. COPY ni siquiera los ve.',
        'Eso lo hace .gitignore, que es de Git.',
      ],
    },
    guiado: {
      enunciado: 'Deja fuera de la imagen la carpeta **.vscode**, el archivo **notas.txt** y todas las carpetas **temporal**, estén donde estén.',
      codigo: `___
___
___temporal`,
      huecos: [
        { ok: ['.vscode', '.vscode/'], pista: 'La carpeta empieza por punto: escríbelo.' },
        { ok: ['notas.txt'], pista: 'El nombre completo del archivo, con su extensión.' },
        { ok: ['**/'], pista: 'Dos asteriscos y una barra: "en cualquier carpeta".' },
      ],
    },
  },

  'dk-8': {
    corto: 'Compose: un servicio',
    min: 7,
    video: [
      {
        titulo: 'La idea: apuntarlo una vez',
        codigo: `docker build -t tienda .
docker run -p 3000:3000 tienda

# con Compose, todo eso es:
docker compose up`,
        subtitulos: [
          'Escribir comandos largos cada vez cansa y se olvidan cosas.',
          'Compose los guarda en un archivo llamado compose.yaml.',
          'Después, un solo comando construye y arranca todo.',
        ],
      },
      {
        titulo: 'La forma del archivo',
        codigo: `services:
  blog:
    image: nginx:1.27-alpine
    ports:
      - "4000:80"`,
        subtitulos: [
          'services es la lista de contenedores de tu proyecto.',
          'Debajo, con 2 espacios, el nombre de cada servicio. Aquí, blog.',
          'Debajo, con 4 espacios, sus ajustes.',
          'ports es una lista: cada elemento empieza con un guion.',
        ],
      },
      {
        titulo: 'build o image',
        codigo: `  blog:
    image: nginx:1.27-alpine   # usa una imagen ya hecha

  tienda:
    build: .                   # la construye con tu Dockerfile`,
        subtitulos: [
          'image usa una imagen que ya existe.',
          'build construye la imagen. El punto es la carpeta donde está tu Dockerfile.',
          'ports funciona como -p: primero tu PC y después el contenedor.',
          'docker compose down para y borra los contenedores.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `services:
  blog:
   image: nginx      # mal: 3 espacios
    image: nginx     # bien: 4 espacios`,
        subtitulos: [
          'El error más común: equivocarse con la sangría.',
          'En YAML los espacios del principio dicen qué cosa va dentro de cuál.',
          'Usa 2 espacios por nivel y nunca el tabulador.',
          'Pon los puertos entre comillas para que YAML no los lea mal.',
        ],
      },
    ],
    traza: {
      codigo: `services:
  panel:
    build: ./panel
    ports:
      - "5000:3000"`,
      titulo: 'Léelo de fuera hacia dentro',
      rotulo: 'Lo que Compose entiende',
      pasos: [
        { l: 1, m: [['sección', 'servicios']], nota: 'Aquí empieza la lista de contenedores.' },
        { l: 2, m: [['servicio', 'panel']], nota: 'Con 2 espacios: es un servicio llamado panel.' },
        { l: 3, m: [['servicio', 'panel'], ['imagen', 'se construye de ./panel']], nota: 'Con 4 espacios: es un ajuste de panel. Busca el Dockerfile en esa carpeta.' },
        { l: 4, m: [['puertos', 'lista']], nota: 'Empieza la lista de puertos de panel.' },
        { l: 5, m: [['puertos', 'PC 5000 -> contenedor 3000']], nota: 'Un elemento de la lista, con 6 espacios y un guion.' },
        { l: null, m: [['orden', 'docker compose up']], nota: 'Un solo comando construye la imagen y arranca el servicio.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué significa build: ./panel?',
      opciones: ['Construye la imagen con el Dockerfile de la carpeta panel', 'Descarga una imagen llamada panel', 'Borra la carpeta panel'],
      correcta: 0,
      porque: [
        'Eso es. build apunta a una carpeta con un Dockerfile.',
        'Para usar una imagen ya hecha se escribe image:.',
        'Compose solo lee la carpeta para construir.',
      ],
    },
    guiado: {
      enunciado: 'Completa un compose.yaml con un servicio **foro** construido desde la carpeta actual y con el puerto **7000** de tu PC en el **7000** del contenedor.',
      codigo: `___:
  foro:
    ___: .
    ___:
      - "___:7000"`,
      huecos: [
        { ok: ['services'], pista: 'La palabra de la primera línea, en inglés y en plural.' },
        { ok: ['build'], pista: 'La clave para construir con tu Dockerfile.' },
        { ok: ['ports'], pista: 'La clave de la lista de puertos.' },
        { ok: ['7000'], pista: 'Primero el puerto de tu PC.' },
      ],
    },
  },

  'dk-9': {
    corto: 'Compose con base de datos',
    min: 8,
    video: [
      {
        titulo: 'La idea: dos vecinos',
        codigo: `services:
  tienda:      # tu app
    build: .
  almacen:     # la base de datos
    image: mysql:8.4`,
        subtitulos: [
          'Una app real suele ser dos contenedores: el programa y la base de datos.',
          'En Compose son dos servicios del mismo archivo.',
          'Comparten una red propia, y cada uno se llama por su nombre.',
        ],
      },
      {
        titulo: 'Cómo se encuentran',
        codigo: `  tienda:
    environment:
      - DB_URL=mysql://tienda:\${CLAVE_DB}@almacen:3306/ventas
    depends_on:
      - almacen`,
        subtitulos: [
          'La dirección de la base de datos es el nombre de su servicio: almacen.',
          'La URL se lee: usuario, contraseña, @ servidor, puerto y nombre de la base.',
          '\${CLAVE_DB} se rellena con lo que ponga en el archivo .env, que no se sube a Git.',
          'depends_on hace que almacen arranque antes que tienda.',
        ],
      },
      {
        titulo: 'El volumen: la caja fuerte',
        codigo: `  almacen:
    image: mysql:8.4
    environment:
      - MYSQL_ROOT_PASSWORD=\${CLAVE_DB}
    volumes:
      - guardado:/var/lib/mysql

volumes:
  guardado:`,
        subtitulos: [
          'Si borras un contenedor, lo que escribió se pierde.',
          'Un volumen guarda esos datos fuera del contenedor.',
          'Se escribe nombre:carpeta, y la carpeta depende de cada base de datos.',
          'El nombre del volumen se declara al final, en volumes, sin sangría.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `DB_URL=mysql://tienda:\${CLAVE_DB}@localhost:3306/ventas   # mal
DB_URL=mysql://tienda:\${CLAVE_DB}@almacen:3306/ventas     # bien`,
        subtitulos: [
          'El error más común: usar localhost para llegar a la base de datos.',
          'Dentro de un contenedor, localhost es ese mismo contenedor.',
          'Y ojo: depends_on ordena el arranque, pero no espera a que la base ya acepte conexiones.',
        ],
      },
    ],
    traza: {
      codigo: `services:
  api:
    build: .
    environment:
      - MONGO_URL=mongodb://datosbd:27017/blog
    depends_on:
      - datosbd
  datosbd:
    image: mongo:7
    volumes:
      - archivo:/data/db
volumes:
  archivo:`,
      titulo: 'Cómo se conectan las piezas',
      rotulo: 'Lo que ya está montado',
      pasos: [
        { l: 2, m: [['servicios', 'api']], nota: 'Primer servicio: tu programa.' },
        { l: 5, m: [['api busca en', 'datosbd, puerto 27017']], nota: 'La dirección de la base de datos es el nombre de su servicio.' },
        { l: 7, m: [['orden', 'primero datosbd, luego api']], nota: 'depends_on marca quién arranca antes.' },
        { l: 8, m: [['servicios', 'api, datosbd']], nota: 'Segundo servicio. Se llama justo como pone la URL.' },
        { l: 11, m: [['datos guardados en', 'volumen archivo']], nota: 'Lo que la base escriba en /data/db queda en el volumen.' },
        { l: 13, m: [['volumen declarado', 'archivo']], nota: 'La sección final avisa a Compose de que ese volumen existe.' },
        { l: null, m: [['si borras los contenedores', 'los datos siguen']], nota: 'docker compose down conserva los volúmenes. Con -v los borra.' },
      ],
    },
    quiz: {
      pregunta: 'El servicio de la base de datos se llama almacen. ¿Qué dirección usa la app para encontrarlo?',
      opciones: ['localhost', 'almacen', 'La IP de tu ordenador'],
      correcta: 1,
      porque: [
        'localhost, dentro del contenedor de la app, es la propia app.',
        'Eso es. En Compose el nombre del servicio funciona como nombre de máquina.',
        'No hace falta salir a tu ordenador: los servicios comparten red.',
      ],
    },
    guiado: {
      enunciado: 'Completa: la app **foro** necesita el servicio **cache** (Redis, puerto 6379), y Redis guarda sus datos en un volumen llamado **memoria**.',
      codigo: `services:
  foro:
    build: .
    environment:
      - REDIS_URL=redis://___:6379
    ___:
      - cache
  cache:
    image: redis:7
    volumes:
      - ___:/data
___:
  memoria:`,
      huecos: [
        { ok: ['cache'], pista: 'La dirección es el nombre del otro servicio.' },
        { ok: ['depends_on'], pista: 'La clave que dice "arranca después de".' },
        { ok: ['memoria'], pista: 'El nombre del volumen, el mismo de abajo.' },
        { ok: ['volumes'], pista: 'La sección final que declara los volúmenes.' },
      ],
    },
  },
};
