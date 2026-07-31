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
};
