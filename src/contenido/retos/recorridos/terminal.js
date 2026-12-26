// El recorrido "Mira → Entiende → Practica guiado" de los 12 retos de la terminal.
// Cada ejemplo usa otras carpetas y archivos que su reto. El panel de la derecha enseña cómo va quedando todo.
const DONDE = 'Tu terminal ahora';
const ERROR = 'El error más común';

module.exports = {
  'term-1': {
    corto: 'pwd, ls y cd',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: siempre estás en una carpeta',
        codigo: `/home/leo
├── musica
└── viajes
    └── peru     <- estás aquí`,
        subtitulos: [
          'La terminal es como caminar por un edificio: siempre estás en alguna habitación.',
          'Cada carpeta es una habitación, y dentro puede haber más.',
          'Lo que escribes actúa sobre la habitación donde estás.',
        ],
      },
      {
        titulo: 'Entrar, salir y preguntar dónde estás',
        codigo: `cd viajes/peru
pwd
cd ..
pwd`,
        subtitulos: [
          'cd te lleva a otra carpeta. Con la barra bajas dos niveles de golpe.',
          'pwd contesta con la dirección completa: /home/leo/viajes/peru.',
          'cd con dos puntos sube a la carpeta de arriba.',
          'Ahora pwd contesta /home/leo/viajes.',
        ],
      },
      {
        titulo: 'Mirar lo que hay, también lo escondido',
        codigo: `ls         # los nombres
ls -l      # con detalles
ls -a      # con los ocultos (.config)`,
        subtitulos: [
          'ls enseña los nombres de lo que hay.',
          'Con la opción l, de larga, salen los permisos, el tamaño y la fecha.',
          'Con la opción a, de all, salen también los que empiezan por punto.',
          'Las opciones se pueden juntar detrás de un solo guion.',
        ],
      },
      {
        titulo: ERROR,
        codigo: `cd peru
# bash: cd: peru: No such file or directory`,
        subtitulos: [
          'El error más común: pedir una carpeta que no está aquí, sino más adentro.',
          'No quiere decir que no exista en el ordenador. Quiere decir que no está en esta habitación.',
          'Escribe pwd y ls, y mira por dónde se va.',
        ],
      },
    ],
    traza: {
      codigo: `pwd
ls
cd viajes
ls -a
cd ..`,
      titulo: 'Un paseo por las carpetas de Leo',
      ayuda: 'Avanza y mira en qué carpeta estás en cada momento.',
      rotulo: DONDE,
      pasos: [
        { l: 1, m: [['estás en', '/home/leo']], s: '/home/leo', nota: 'Al abrir la terminal empiezas en tu carpeta personal.' },
        { l: 2, m: [['estás en', '/home/leo']], s: 'musica  viajes', nota: 'ls solo mira: no te mueve de sitio.' },
        { l: 3, m: [['estás en', '/home/leo/viajes']], nota: 'cd no imprime nada. En la terminal, el silencio es buena señal.' },
        { l: 4, m: [['estás en', '/home/leo/viajes']], s: '.  ..  .secreto  peru', nota: 'El punto es esta carpeta, dos puntos la de arriba, y .secreto es un archivo oculto.' },
        { l: 5, m: [['estás en', '/home/leo']], nota: 'De vuelta en la carpeta de arriba.' },
      ],
    },
    quiz: {
      pregunta: 'Estás en /home/leo/viajes y escribes cd .. ¿Dónde acabas?',
      opciones: ['En /home/leo', 'En /home/leo/viajes/peru', 'En la misma carpeta'],
      correcta: 0,
      porque: [
        'Eso es. Dos puntos significa la carpeta de arriba.',
        'No: para bajar a peru tendrías que escribir su nombre.',
        'No: la misma carpeta es un solo punto.',
      ],
    },
    guiado: {
      enunciado: 'Entra en **musica/rock**, pregunta dónde estás y vuelve a la carpeta de arriba.',
      codigo: `___ musica/rock
___
cd ___`,
      huecos: [
        { ok: ['cd'], pista: 'La orden para cambiar de carpeta (change directory).' },
        { ok: ['pwd'], pista: 'Tres letras: imprime la carpeta de trabajo (print working directory).' },
        { ok: ['..', '../'], pista: 'Dos veces el mismo signo.' },
      ],
    },
  },

  'term-2': {
    corto: 'mkdir y touch',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: primero los cajones, luego los papeles',
        codigo: `mkdir   ->  carpetas (cajones)
touch   ->  archivos vacíos (hojas en blanco)`,
        subtitulos: [
          'Un proyecto empieza con sus carpetas en orden.',
          'mkdir hace carpetas y touch hace archivos vacíos.',
          'Un archivo no puede ir dentro de una carpeta que no existe: el orden importa.',
        ],
      },
      {
        titulo: 'Carpetas dentro de carpetas',
        codigo: `mkdir -p curso/tema1/ejercicios
# crea curso, tema1 y ejercicios de una vez`,
        subtitulos: [
          'Escribes la ruta completa, con barras.',
          'La opción p, de parents, crea también las carpetas de en medio.',
          'Si alguna ya existe, no pasa nada: sigue adelante.',
        ],
      },
      {
        titulo: 'Varias cosas en una orden',
        codigo: `mkdir -p curso/tema2 curso/tema3
touch curso/indice.md curso/tema1/apuntes.md`,
        subtitulos: [
          'Casi todas las órdenes aceptan varios nombres, separados por espacios.',
          'Aquí nacen dos carpetas con una línea y dos archivos con otra.',
          'Los archivos están vacíos: ya escribirás dentro después.',
        ],
      },
      {
        titulo: ERROR,
        codigo: `mkdir curso/tema1/ejercicios
# mkdir: cannot create directory: No such file or directory`,
        subtitulos: [
          'El error más común: olvidar la opción p cuando faltan carpetas por el camino.',
          'mkdir no encuentra curso y se rinde.',
          'Otro clásico: dejar un espacio en medio de la ruta. Serían dos carpetas distintas.',
        ],
      },
    ],
    traza: {
      codigo: `mkdir -p blog/articulos
touch blog/portada.md
mkdir blog/dibujos
touch blog/articulos/hola.md blog/articulos/adios.md
ls blog`,
      titulo: 'Un blog que nace desde cero',
      ayuda: 'Avanza y mira cómo crece el árbol.',
      rotulo: 'Lo que existe',
      pasos: [
        { l: 1, m: [['blog/', 'carpeta'], ['blog/articulos/', 'carpeta']], nota: 'Con -p salen las dos carpetas de una vez.' },
        { l: 2, m: [['blog/', 'portada.md'], ['blog/articulos/', 'vacía']], nota: 'touch crea un archivo vacío donde le dices.' },
        { l: 3, m: [['blog/', 'portada.md'], ['blog/articulos/', 'vacía'], ['blog/dibujos/', 'vacía']], nota: 'Aquí no hace falta -p, porque blog ya existe.' },
        { l: 4, m: [['blog/', 'portada.md'], ['blog/articulos/', 'adios.md, hola.md'], ['blog/dibujos/', 'vacía']], nota: 'Dos archivos con una sola orden.' },
        { l: 5, m: [['blog/', 'portada.md'], ['blog/articulos/', 'adios.md, hola.md'], ['blog/dibujos/', 'vacía']], s: 'articulos  dibujos  portada.md', nota: 'ls con el nombre de una carpeta mira dentro sin entrar.' },
      ],
    },
    quiz: {
      pregunta: 'No existe nada todavía. ¿Qué crea mkdir -p casa/cocina casa/patio?',
      opciones: ['Solo la carpeta casa', 'casa, y dentro cocina y patio', 'Da error, porque casa se repite'],
      correcta: 1,
      porque: [
        'No: crea la ruta entera, hasta la última carpeta.',
        'Eso es. Con -p crea casa la primera vez y la aprovecha la segunda.',
        'No: con -p no se queja de lo que ya existe.',
      ],
    },
    guiado: {
      enunciado: 'Crea **juego/sonidos/efectos** de una vez y, dentro de **juego**, un archivo vacío **reglas.txt**.',
      codigo: `mkdir ___ juego/sonidos/efectos
___ juego/reglas.txt`,
      huecos: [
        { ok: ['-p', '--parents'], pista: 'La opción que crea también las carpetas de en medio.' },
        { ok: ['touch'], pista: 'La orden que crea archivos vacíos. En inglés significa tocar.' },
      ],
    },
  },

  'term-3': {
    corto: 'cp y mv',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: fotocopia o mudanza',
        codigo: `cp  original  destino   ->  quedan DOS
mv  original  destino   ->  queda UNO, en otro sitio`,
        subtitulos: [
          'cp es la fotocopiadora: el original se queda donde estaba.',
          'mv es la mudanza: el archivo se va de su sitio.',
          'En las dos, primero dices qué y después adónde.',
        ],
      },
      {
        titulo: 'Copiar un archivo y una carpeta',
        codigo: `mkdir seguridad
cp tesis.md seguridad/
cp -r graficos seguridad/`,
        subtitulos: [
          'Si el destino es una carpeta que existe, la copia va dentro con el mismo nombre.',
          'Una carpeta tiene cosas dentro, y esas cosas también. Con la opción r entra en todas.',
          'Hacer una copia antes de cambiar algo importante es un hábito que se agradece.',
        ],
      },
      {
        titulo: 'Renombrar es mover',
        codigo: `mv version1.md final.md
mv final.md entregas/`,
        subtitulos: [
          'No hay una orden para cambiar el nombre.',
          'Si mueves un archivo a la misma carpeta con otro nombre, lo has renombrado.',
          'Si el destino es una carpeta, lo que cambia es el sitio.',
        ],
      },
      {
        titulo: ERROR,
        codigo: `cp graficos seguridad/
# cp: -r not specified; omitting directory 'graficos'`,
        subtitulos: [
          'El error más común: copiar una carpeta sin la opción r. No se copia nada.',
          'Y uno silencioso: si el destino ya existe, cp y mv lo reemplazan sin preguntar.',
          'Mira antes con ls.',
        ],
      },
    ],
    traza: {
      codigo: `mkdir archivo
cp menu.txt archivo/
cp -r recetas archivo/
mv prueba.txt cena.txt
ls`,
      titulo: 'Guardar una copia y poner un nombre mejor',
      ayuda: 'Fíjate en qué se queda y qué cambia de sitio.',
      rotulo: 'Las carpetas',
      pasos: [
        { l: 1, m: [['aquí', 'archivo/, menu.txt, prueba.txt, recetas/'], ['archivo/', 'vacía']], nota: 'La carpeta de destino, antes que nada.' },
        { l: 2, m: [['aquí', 'archivo/, menu.txt, prueba.txt, recetas/'], ['archivo/', 'menu.txt']], nota: 'Ahora hay dos menu.txt: el original y la copia.' },
        { l: 3, m: [['aquí', 'archivo/, menu.txt, prueba.txt, recetas/'], ['archivo/', 'menu.txt, recetas/']], nota: 'Con -r se copia la carpeta con todo lo que lleva dentro.' },
        { l: 4, m: [['aquí', 'archivo/, cena.txt, menu.txt, recetas/'], ['archivo/', 'menu.txt, recetas/']], nota: 'prueba.txt ya no existe: ahora se llama cena.txt.' },
        { l: 5, m: [['aquí', 'archivo/, cena.txt, menu.txt, recetas/'], ['archivo/', 'menu.txt, recetas/']], s: 'archivo  cena.txt  menu.txt  recetas', nota: 'Y se comprueba, siempre.' },
      ],
    },
    quiz: {
      pregunta: 'Tienes uno.txt y escribes mv uno.txt dos.txt. ¿Qué archivos hay ahora?',
      opciones: ['uno.txt y dos.txt', 'Solo dos.txt', 'Solo uno.txt'],
      correcta: 1,
      porque: [
        'No: eso pasaría con cp.',
        'Eso es. mv cambia el nombre y no deja copia.',
        'No: ese nombre desaparece al mover el archivo.',
      ],
    },
    guiado: {
      enunciado: 'Copia la carpeta **planos** entera dentro de **caja** y renombra **casa1.txt** a **casa.txt**.',
      codigo: `cp ___ planos caja/
___ casa1.txt casa.txt`,
      huecos: [
        { ok: ['-r', '-R', '-a', '--recursive'], pista: 'La opción para entrar en todas las carpetas (recursivo).' },
        { ok: ['mv'], pista: 'La orden de mover, en dos letras.' },
      ],
    },
  },

  'term-4': {
    corto: 'head, tail y wc',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: no te leas el libro entero',
        codigo: `head  ->  la cabeza (el principio)
tail  ->  la cola (el final)
wc    ->  word count (contar)`,
        subtitulos: [
          'Hay archivos de millones de líneas. Abrirlos enteros no ayuda.',
          'head enseña el principio, tail el final, y wc cuenta.',
          'Con eso ya sabes de qué va un archivo.',
        ],
      },
      {
        titulo: 'Tú eliges cuántas líneas',
        codigo: `head -n 5 temperaturas.csv
tail -n 1 temperaturas.csv`,
        subtitulos: [
          'La opción n, de número, dice cuántas líneas quieres.',
          'Si no dices nada, salen diez.',
          'La primera línea de un csv suele tener los nombres de las columnas: por eso se mira con head.',
        ],
      },
      {
        titulo: 'Contar',
        codigo: `wc -l temperaturas.csv
# 365 temperaturas.csv`,
        subtitulos: [
          'wc cuenta líneas, palabras y bytes.',
          'Con la opción l, de líneas, sale solo el número de líneas y el nombre.',
          '365: parece que hay un dato por día.',
        ],
      },
      {
        titulo: ERROR,
        codigo: `cat servidor.log
# ... tu pantalla se llena durante un minuto ...`,
        subtitulos: [
          'El error más común: usar cat con un archivo enorme.',
          'Si te pasa, Ctrl y C lo para.',
          'En un registro, lo último que pasó está al final. Empieza por tail.',
        ],
      },
    ],
    traza: {
      codigo: `wc -l carrera.txt
head -n 1 carrera.txt
tail -n 2 carrera.txt`,
      titulo: 'Quién ganó y quién llegó al final',
      ayuda: 'El archivo tiene un corredor por línea, en orden de llegada.',
      rotulo: 'Lo que ya sabes',
      pasos: [
        { l: 1, m: [['corredores', '40']], s: '40 carrera.txt', nota: 'Una línea por persona: corrieron 40.' },
        { l: 2, m: [['corredores', '40'], ['primera', 'Irene']], s: '1 Irene', nota: 'La primera línea es quien ganó.' },
        { l: 3, m: [['corredores', '40'], ['primera', 'Irene'], ['últimos', 'Raúl y Bea']], s: '39 Raúl\n40 Bea', nota: 'Las dos últimas, en el orden del archivo.' },
      ],
    },
    quiz: {
      pregunta: 'Tu página acaba de fallar. ¿Con qué miras primero su registro?',
      opciones: ['head -n 20 web.log', 'tail -n 20 web.log', 'wc -l web.log'],
      correcta: 1,
      porque: [
        'No: el principio cuenta lo más antiguo.',
        'Eso es. Lo más nuevo se escribe al final.',
        'No: saber cuántas líneas hay no dice qué falló.',
      ],
    },
    guiado: {
      enunciado: 'Mira las **4 primeras** líneas de **alumnos.csv**, la **última** y cuántas líneas tiene.',
      codigo: `head ___ 4 alumnos.csv
___ -n 1 alumnos.csv
wc ___ alumnos.csv`,
      huecos: [
        { ok: ['-n'], pista: 'La opción de número.' },
        { ok: ['tail'], pista: 'Cola, en inglés.' },
        { ok: ['-l', '--lines'], pista: 'La opción de líneas.' },
      ],
    },
  },

  'term-5': {
    corto: 'Buscar con grep',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un subrayador',
        codigo: `grep "mango" recetas.txt
# batido de mango
# ensalada con mango y lima`,
        subtitulos: [
          'grep recorre el archivo y te da solo las líneas que contienen lo que buscas.',
          'Es como subrayar un libro y leer solo lo subrayado.',
          'Primero va lo que buscas y después dónde.',
        ],
      },
      {
        titulo: 'Opciones que cambian la respuesta',
        codigo: `grep -i "mango" recetas.txt   # Mango, MANGO, mango
grep -n "mango" recetas.txt   # 7:batido de mango
grep -c "mango" recetas.txt   # 2`,
        subtitulos: [
          'La i ignora mayúsculas y minúsculas.',
          'La n pone delante el número de línea, para ir directo allí.',
          'La c solo cuenta cuántas líneas hay.',
          'Se pueden juntar: i y n detrás de un mismo guion.',
        ],
      },
      {
        titulo: 'Buscar en un proyecto entero',
        codigo: `grep -r "sumarIVA" codigo
# codigo/caja.js:const total = sumarIVA(base);

grep -r -l "sumarIVA" codigo
# codigo/caja.js`,
        subtitulos: [
          'Con la r, de recursivo, entra en todas las carpetas.',
          'Cada resultado lleva delante el nombre de su archivo.',
          'Con la l, de lista, salen solo los nombres.',
          'Es lo primero que se hace al llegar a un proyecto que no conoces.',
        ],
      },
      {
        titulo: ERROR,
        codigo: `grep mango maduro recetas.txt
# grep: maduro: No such file or directory`,
        subtitulos: [
          'El error más común: buscar varias palabras sin comillas.',
          'grep busca mango y cree que maduro es un archivo.',
          'Pon siempre comillas alrededor de lo que buscas.',
        ],
      },
    ],
    traza: {
      codigo: `grep "gol" partido.txt
grep -i "gol" partido.txt
grep -in "gol" partido.txt
grep -ic "gol" partido.txt`,
      titulo: 'La misma búsqueda, cada vez más precisa',
      ayuda: 'El partido tiene 5 líneas. Mira qué añade cada opción.',
      rotulo: 'Resultado',
      pasos: [
        { l: 1, m: [['encuentra', '1 línea']], s: 'min 60 gol de Vera', nota: 'Solo encuentra gol en minúsculas.' },
        { l: 2, m: [['encuentra', '2 líneas']], s: 'min 12 GOL de Paz\nmin 60 gol de Vera', nota: 'Con -i aparece también el que estaba en mayúsculas.' },
        { l: 3, m: [['encuentra', '2 líneas'], ['dónde', 'líneas 2 y 4']], s: '2:min 12 GOL de Paz\n4:min 60 gol de Vera', nota: 'El número de delante es la línea del archivo.' },
        { l: 4, m: [['total', '2']], s: '2', nota: 'Con -c solo sale la cuenta.' },
      ],
    },
    quiz: {
      pregunta: 'Quieres saber en qué archivos de la carpeta app se usa la palabra token. ¿Qué escribes?',
      opciones: ['grep -c "token" app', 'grep -rl "token" app', 'find app -name "token"'],
      correcta: 1,
      porque: [
        'No: cuenta líneas de un archivo, y app es una carpeta.',
        'Eso es. r entra en la carpeta y l da solo los nombres.',
        'No: find busca archivos que se llamen token, no lo que tienen dentro.',
      ],
    },
    guiado: {
      enunciado: 'Busca **lluvia** en **clima.txt** sin importar mayúsculas y con número de línea. Después, cuenta las líneas con **sol**.',
      codigo: `grep ___ "lluvia" clima.txt
grep ___ "sol" clima.txt`,
      huecos: [
        { ok: ['-in', '-ni', '-i -n', '-n -i'], pista: 'Dos letras juntas: ignorar mayúsculas y número.' },
        { ok: ['-c', '--count'], pista: 'La letra de contar.' },
      ],
    },
  },

  'term-6': {
    corto: 'find y borrar con cuidado',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un perro rastreador',
        codigo: `find  DÓNDE  -name  "PATRÓN"
find  libros -name  "*.epub"`,
        subtitulos: [
          'find entra en una carpeta y en todas las de dentro buscando nombres.',
          'Primero le dices dónde empezar.',
          'Después, cómo se llama lo que buscas. El asterisco vale por cualquier texto.',
        ],
      },
      {
        titulo: 'El patrón es exacto',
        codigo: `find . -name "*.bak"
# ./carta.bak              sí: termina en .bak
# carta.bak.doc            no: termina en .doc`,
        subtitulos: [
          'El patrón tiene que encajar con el nombre entero.',
          'Asterisco punto bak quiere decir que termina en punto bak.',
          'Un nombre que sigue después, como carta punto bak punto doc, no entra.',
        ],
      },
      {
        titulo: 'Primero mirar, después borrar',
        codigo: `find . -name "*.bak"           # leo la lista
find . -name "*.bak" -delete   # la misma, con -delete al final
rm -r borradores               # una carpeta entera`,
        subtitulos: [
          'La terminal no tiene papelera: lo borrado no vuelve.',
          'Por eso se ejecuta primero la búsqueda sola, y se lee.',
          'Si la lista es la correcta, se repite con delete al final.',
          'Para una carpeta con cosas dentro, rm necesita la opción r.',
        ],
      },
      {
        titulo: ERROR,
        codigo: `rm * .bak
# borra TODO y luego busca un archivo llamado ".bak"`,
        subtitulos: [
          'El error más caro: un espacio de más.',
          'El asterisco solo significa todo lo que hay aquí.',
          'Antes de cualquier rm con asterisco, prueba el mismo patrón con ls.',
        ],
      },
    ],
    traza: {
      codigo: `find escritorio -name "*.log"
find escritorio -name "*.log" -delete
find escritorio -name "*.log"
rm -r escritorio/antiguo`,
      titulo: 'Ordenar un escritorio',
      ayuda: 'Avanza y mira qué sobrevive.',
      rotulo: 'Lo que queda en escritorio',
      pasos: [
        { l: 1, m: [['archivos', 'cv.pdf, web.log, juegos/error.log'], ['carpetas', 'antiguo, juegos']], s: 'escritorio/juegos/error.log\nescritorio/web.log', nota: 'Solo miro: todavía no se ha borrado nada. Encontró también el de dentro de juegos.' },
        { l: 2, m: [['archivos', 'cv.pdf'], ['carpetas', 'antiguo, juegos']], nota: 'La misma búsqueda, ahora borrando. No imprime nada.' },
        { l: 3, m: [['archivos', 'cv.pdf'], ['carpetas', 'antiguo, juegos']], nota: 'Repito la búsqueda: no sale nada, así que ya no queda ninguno.' },
        { l: 4, m: [['archivos', 'cv.pdf'], ['carpetas', 'juegos']], nota: 'La carpeta antiguo se va con todo lo que tenía.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál de estos nombres encuentra find . -name "*.old"?',
      opciones: ['datos.old.csv', 'old.txt', 'datos.old'],
      correcta: 2,
      porque: [
        'No: ese termina en .csv.',
        'No: empieza por old, pero termina en .txt.',
        'Eso es. Cualquier texto y, al final, .old.',
      ],
    },
    guiado: {
      enunciado: 'En la carpeta **musica**, mira qué archivos terminan en **.part** y luego bórralos.',
      codigo: `find musica ___ "*.part"
find musica -name "*.part" ___`,
      huecos: [
        { ok: ['-name'], pista: 'La opción para buscar por nombre.' },
        { ok: ['-delete'], pista: 'Borrar, en inglés, con un guion delante.' },
      ],
    },
  },

  'term-7': {
    corto: 'Guardar con > y >>',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: cambiar el grifo de sitio',
        codigo: `echo "Hola"               # sale por la pantalla
echo "Hola" > saludo.txt  # sale hacia un archivo`,
        subtitulos: [
          'Lo que imprime una orden sale por la pantalla, como agua de un grifo.',
          'La flecha es una manguera: lleva esa agua a un archivo.',
          'Si el archivo no existe, se crea.',
        ],
      },
      {
        titulo: 'Una flecha o dos',
        codigo: `echo "pan"   > compra.txt    # vacía y escribe
echo "leche" >> compra.txt   # añade al final`,
        subtitulos: [
          'Una flecha empieza de cero: lo que había desaparece.',
          'Dos flechas añaden una línea al final.',
          'Piensa en un cuaderno: una es arrancar la hoja, dos es seguir escribiendo.',
        ],
      },
      {
        titulo: 'Juntar archivos',
        codigo: `cat portada.txt capitulo1.txt > libro.txt`,
        subtitulos: [
          'cat escribe un archivo detrás de otro, en el orden que le digas.',
          'Con la flecha, todo eso acaba en un archivo nuevo.',
          'Los originales no cambian.',
        ],
      },
      {
        titulo: ERROR,
        codigo: `echo "nueva nota" > notas-del-curso.txt
# adiós a todas las notas anteriores`,
        subtitulos: [
          'El error más común: poner una flecha cuando querías dos.',
          'No avisa y no hay papelera.',
          'Ante la duda, haz antes una copia con cp.',
        ],
      },
    ],
    traza: {
      codigo: `echo "agua" > maleta.txt
echo "mapa" >> maleta.txt
cat maleta.txt
echo "gorra" > maleta.txt
cat maleta.txt`,
      titulo: 'Preparar la maleta y perderla',
      ayuda: 'Fíjate en la línea 4.',
      rotulo: 'Dentro de maleta.txt',
      pasos: [
        { l: 1, m: [['maleta.txt', 'agua']], nota: 'El archivo no existía: se crea.' },
        { l: 2, m: [['maleta.txt', 'agua, mapa']], nota: 'Con dos flechas se añade.' },
        { l: 3, m: [['maleta.txt', 'agua, mapa']], s: 'agua\nmapa', nota: 'Las dos cosas están ahí.' },
        { l: 4, m: [['maleta.txt', 'gorra']], nota: '¡Una sola flecha! El archivo se vacía antes de escribir.' },
        { l: 5, m: [['maleta.txt', 'gorra']], s: 'gorra', nota: 'El agua y el mapa ya no están.' },
      ],
    },
    quiz: {
      pregunta: 'lista.txt tiene 10 líneas. Escribes echo "fin" >> lista.txt. ¿Cuántas tiene ahora?',
      opciones: ['1', '10', '11'],
      correcta: 2,
      porque: [
        'No: eso pasaría con una sola flecha.',
        'No: se ha añadido una más.',
        'Eso es. Las 10 de antes y la nueva al final.',
      ],
    },
    guiado: {
      enunciado: 'Junta **norte.txt** y **sur.txt** en **pais.txt** y añade al final la línea **Total: 2 zonas**.',
      codigo: `cat norte.txt sur.txt ___ pais.txt
echo "Total: 2 zonas" ___ pais.txt`,
      huecos: [
        { ok: ['>'], pista: 'El archivo es nuevo: basta con una.' },
        { ok: ['>>'], pista: 'No quieres perder lo que acabas de juntar.' },
      ],
    },
  },

  'term-8': {
    corto: 'Tuberías con |',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una cadena de montaje',
        codigo: `orden1 | orden2 | orden3
   corta   ordena   cuenta`,
        subtitulos: [
          'Cada orden de Linux hace una sola cosa, y la hace bien.',
          'La barra vertical pasa lo que sale de una a la siguiente.',
          'Como en una fábrica: cada puesto hace su parte y empuja la pieza.',
        ],
      },
      {
        titulo: 'Contar repetidos',
        codigo: `cat colores.txt | sort | uniq -c
#   3 azul
#   1 rojo`,
        subtitulos: [
          'sort pone juntas las líneas iguales.',
          'uniq junta las repetidas que están seguidas, y con la c dice cuántas eran.',
          'Por eso sort va siempre delante de uniq.',
        ],
      },
      {
        titulo: 'Una columna y un ranking',
        codigo: `cut -d ";" -f 3 notas.csv    # la tercera columna
sort -nr                     # números, de mayor a menor`,
        subtitulos: [
          'cut parte cada línea por un separador, que le das con la d.',
          'Con la f eliges qué columna quieres.',
          'sort con n ordena como números: así el 10 va después del 9.',
          'Y con r le da la vuelta: el mayor, arriba.',
        ],
      },
      {
        titulo: ERROR,
        codigo: `cat colores.txt | uniq -c
#   1 azul
#   1 rojo
#   2 azul`,
        subtitulos: [
          'El error más común: contar sin ordenar antes.',
          'uniq solo compara con la línea anterior, y azul aparece dos veces en la cuenta.',
          'Lo peor es que no da error: parece que ha funcionado.',
        ],
      },
    ],
    traza: {
      codigo: `cut -d ":" -f 1 votos.txt
cut -d ":" -f 1 votos.txt | sort
cut -d ":" -f 1 votos.txt | sort | uniq -c
cut -d ":" -f 1 votos.txt | sort | uniq -c | sort -nr`,
      titulo: '¿Qué mascota ganó la votación?',
      ayuda: 'La tubería se construye por partes: se ejecuta, se mira y se añade otra.',
      rotulo: 'Qué hace cada pieza',
      pasos: [
        { l: 1, m: [['cut', 'solo la mascota']], s: 'gato\nperro\ngato\nloro\ngato\nperro', nota: 'Cada línea era mascota:persona. Nos quedamos con la primera parte.' },
        { l: 2, m: [['cut', 'solo la mascota'], ['sort', 'iguales juntas']], s: 'gato\ngato\ngato\nloro\nperro\nperro', nota: 'Ahora las iguales están seguidas.' },
        { l: 3, m: [['cut', 'solo la mascota'], ['sort', 'iguales juntas'], ['uniq -c', 'cuenta']], s: '      3 gato\n      1 loro\n      2 perro', nota: 'Una línea por mascota, con su cuenta delante.' },
        { l: 4, m: [['cut', 'solo la mascota'], ['sort', 'iguales juntas'], ['uniq -c', 'cuenta'], ['sort -nr', 'más votada arriba']], s: '      3 gato\n      2 perro\n      1 loro', nota: 'Ordenadas por número y al revés: gana el gato.' },
      ],
    },
    quiz: {
      pregunta: '¿Por qué se pone sort delante de uniq?',
      opciones: ['Para que vaya más rápido', 'Porque uniq solo junta repetidas que están seguidas', 'Porque uniq no sabe contar'],
      correcta: 1,
      porque: [
        'No: es para que la cuenta sea correcta.',
        'Eso es. Si las iguales están separadas, las cuenta por separado.',
        'No: con -c cuenta perfectamente.',
      ],
    },
    guiado: {
      enunciado: '**visitas.txt** tiene un país por línea. Saca el país que más se repite.',
      codigo: `sort visitas.txt ___ uniq ___ | sort ___ | head -n 1`,
      huecos: [
        { ok: ['|'], pista: 'La barra vertical que une dos órdenes.' },
        { ok: ['-c', '--count'], pista: 'La opción de contar.' },
        { ok: ['-nr', '-rn', '-n -r', '-r -n'], pista: 'Dos letras: como números y al revés.' },
      ],
    },
  },

  'term-9': {
    corto: 'Permisos con chmod',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: tres llaves para tres personas',
        codigo: `- rw- r-- r--   carta.txt
  |   |   |
  |   |   los demás
  |   tu grupo
  tú, el dueño`,
        subtitulos: [
          'Cada archivo dice qué puede hacer cada persona con él.',
          'Se lee de tres en tres: el dueño, su grupo y los demás.',
          'r es leer, w es escribir y x es ejecutar. Un guion es que no puede.',
        ],
      },
      {
        titulo: 'Dar permiso de ejecutar',
        codigo: `chmod +x limpiar.sh
./limpiar.sh`,
        subtitulos: [
          'Un script recién creado es solo texto: Linux no lo ejecuta hasta que le das permiso.',
          'chmod con más x se lo da.',
          'Para lanzarlo se escribe punto barra delante: el de esta carpeta.',
        ],
      },
      {
        titulo: 'Los números son sumas',
        codigo: `leer 4 + escribir 2 + ejecutar 1

chmod 640 nominas.csv
# dueño 6 (4+2)   grupo 4   demás 0`,
        subtitulos: [
          'Cada permiso vale un número y se suman.',
          'Hay una cifra para el dueño, otra para el grupo y otra para los demás.',
          '640: el dueño lee y escribe, el grupo solo lee, y los demás nada.',
          'Un cero es una puerta cerrada.',
        ],
      },
      {
        titulo: ERROR,
        codigo: `chmod 777 configuracion.php
# cualquiera puede leerlo, cambiarlo y ejecutarlo`,
        subtitulos: [
          'El error más común: poner 777 para que deje de quejarse.',
          'Quita el aviso y deja la puerta abierta a todo el mundo.',
          'Averigua qué permiso falta y da solo ese.',
        ],
      },
    ],
    traza: {
      codigo: `ls -l copia.sh
./copia.sh
chmod +x copia.sh
ls -l copia.sh
./copia.sh`,
      titulo: 'Un script que al principio no arranca',
      ayuda: 'Mira cómo cambian las letras.',
      rotulo: 'Permisos de copia.sh',
      pasos: [
        { l: 1, m: [['dueño', 'rw-'], ['grupo', 'r--'], ['demás', 'r--']], s: '-rw-r--r-- 1 eva eva 38 ene 15 09:00 copia.sh', nota: 'No hay ninguna x: es un archivo de texto normal.' },
        { l: 2, m: [['dueño', 'rw-'], ['grupo', 'r--'], ['demás', 'r--']], s: 'bash: ./copia.sh: Permission denied', nota: 'Linux se niega a ejecutarlo.' },
        { l: 3, m: [['dueño', 'rwx'], ['grupo', 'r-x'], ['demás', 'r-x']], nota: 'Se añade la x.' },
        { l: 4, m: [['dueño', 'rwx'], ['grupo', 'r-x'], ['demás', 'r-x']], s: '-rwxr-xr-x 1 eva eva 38 ene 15 09:00 copia.sh', nota: 'En números, esto es 755.' },
        { l: 5, m: [['dueño', 'rwx'], ['grupo', 'r-x'], ['demás', 'r-x']], s: 'Copia terminada', nota: 'Ahora sí.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué permite chmod 644 pagina.html?',
      opciones: ['El dueño lee y escribe; los demás solo leen', 'Todos leen y escriben', 'Solo el dueño puede leerlo'],
      correcta: 0,
      porque: [
        'Eso es. 6 es 4 más 2, y cada 4 es solo leer.',
        'No: eso sería 666.',
        'No: eso sería 600 o 400.',
      ],
    },
    guiado: {
      enunciado: 'Haz ejecutable **arrancar.sh**, lánzalo, y deja **agenda.txt** de modo que tú leas y escribas y los demás (grupo incluido) solo lean.',
      codigo: `chmod ___ arrancar.sh
___arrancar.sh
chmod ___ agenda.txt`,
      huecos: [
        { ok: ['+x', 'u+x', 'a+x', '755', '744', '700'], pista: 'Un signo más y la letra de ejecutar.' },
        { ok: ['./'], pista: 'Un punto y una barra: el de esta carpeta.' },
        { ok: ['644'], pista: 'Leer y escribir es 4+2. Solo leer es 4. Tres cifras.' },
      ],
    },
  },

  'term-10': {
    corto: 'Variables y $( )',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una caja con etiqueta',
        codigo: `equipo="Los Halcones"
echo "Juegan $equipo"
# Juegan Los Halcones`,
        subtitulos: [
          'Una variable guarda un valor con un nombre.',
          'Para crearla: nombre, igual y valor, todo pegado.',
          'Para usarla, pones el signo de dólar delante.',
        ],
      },
      {
        titulo: 'Las comillas mantienen unido el nombre',
        codigo: `touch $equipo      # DOS archivos: Los y Halcones
touch "$equipo"    # UNO: Los Halcones`,
        subtitulos: [
          'La terminal separa las cosas por los espacios.',
          'Sin comillas, un valor con un espacio se convierte en dos.',
          'Con comillas dobles se queda entero. Ponlas siempre.',
        ],
      },
      {
        titulo: 'Guardar lo que contesta una orden',
        codigo: `goles=$(grep -c "gol" partido.txt)
echo "Hubo $goles goles"`,
        subtitulos: [
          'Dólar y paréntesis: ejecuta esto y pon aquí el resultado.',
          'Así el número no lo escribes tú, y si el archivo cambia, el mensaje también.',
          'Con wc hay un truco: si el archivo entra con la flecha menor que, sale solo el número, sin el nombre.',
        ],
      },
      {
        titulo: ERROR,
        codigo: `equipo = "Los Halcones"
# bash: equipo: command not found`,
        subtitulos: [
          'El error más común: dejar espacios alrededor del igual.',
          'La terminal cree que equipo es una orden y no la encuentra.',
          'En bash va todo pegado.',
        ],
      },
    ],
    traza: {
      codigo: `viaje="Costa Rica"
mkdir "$viaje"
dias=$(wc -l < plan.txt)
echo "$viaje: $dias días"
echo '$viaje'`,
      titulo: 'Preparar un viaje con variables',
      ayuda: 'plan.txt tiene una línea por cada día.',
      rotulo: 'Las variables',
      pasos: [
        { l: 1, m: [['viaje', 'Costa Rica']], nota: 'Se guarda el texto entero, con su espacio.' },
        { l: 2, m: [['viaje', 'Costa Rica'], ['carpetas', 'Costa Rica/']], nota: 'Gracias a las comillas se crea una sola carpeta.' },
        { l: 3, m: [['viaje', 'Costa Rica'], ['carpetas', 'Costa Rica/'], ['dias', '6']], nota: 'La terminal cuenta las líneas y guarda el 6.' },
        { l: 4, m: [['viaje', 'Costa Rica'], ['carpetas', 'Costa Rica/'], ['dias', '6']], s: 'Costa Rica: 6 días', nota: 'Entre comillas dobles, cada variable se cambia por su valor.' },
        { l: 5, m: [['viaje', 'Costa Rica'], ['carpetas', 'Costa Rica/'], ['dias', '6']], s: '$viaje', nota: 'Entre comillas simples no se cambia nada.' },
      ],
    },
    quiz: {
      pregunta: 'foto="mi gato.jpg" y escribes rm $foto, sin comillas. ¿Qué intenta borrar?',
      opciones: ['mi gato.jpg', 'Dos archivos: mi y gato.jpg', 'Un archivo llamado $foto'],
      correcta: 1,
      porque: [
        'No: para eso hacen falta comillas dobles.',
        'Eso es. El espacio parte el valor en dos, y podrías borrar otro archivo.',
        'No: eso pasaría entre comillas simples.',
      ],
    },
    guiado: {
      enunciado: 'Guarda **Ana Ruiz** en **autora**, cuenta los poemas con **ls** y escribe el resultado.',
      codigo: `autora___"Ana Ruiz"
cantidad=___ls poemas | wc -l)
echo "___ tiene $cantidad poemas"`,
      huecos: [
        { ok: ['='], pista: 'Un solo signo, sin espacios.' },
        { ok: ['$('], pista: 'Dólar y paréntesis que se abre.' },
        { ok: ['$autora', '${autora}'], pista: 'El nombre de la variable, con lo que va delante para usarla.' },
      ],
    },
  },

  'term-11': {
    corto: 'for e if en bash',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: haz esto con cada uno',
        codigo: `for cancion in *.mp3; do
  echo "Suena $cancion"
done`,
        subtitulos: [
          'for repite lo mismo con cada archivo de una lista.',
          'El asterisco se cambia por todos los nombres que encajan.',
          'En cada vuelta, la variable cancion vale uno distinto.',
          'Lo que se repite va entre do y done.',
        ],
      },
      {
        titulo: 'Decidir en cada vuelta',
        codigo: `if [ -d "$cosa" ]; then
  echo "$cosa es una carpeta"
else
  echo "$cosa es un archivo"
fi`,
        subtitulos: [
          'if hace una pregunta. Entre corchetes va la comprobación.',
          'd pregunta si es una carpeta, f si es un archivo, y s si tiene algo dentro.',
          'Si la respuesta es sí, hace lo de then. Si es no, lo de else.',
          'Se cierra con fi, que es if al revés.',
        ],
      },
      {
        titulo: 'Los espacios de los corchetes',
        codigo: `[ -f "$x" ]    # bien
[-f "$x"]      # mal`,
        subtitulos: [
          'Los corchetes necesitan un espacio por dentro, a cada lado.',
          'Y la variable, entre comillas dobles, por si el nombre tiene espacios.',
        ],
      },
      {
        titulo: ERROR,
        codigo: `for c in *.mp3; do
  mv $c canciones/
done
# "mi tema.mp3" se parte en dos y falla`,
        subtitulos: [
          'El error más común: olvidar las comillas dentro del for.',
          'Funciona con nueve archivos y falla con el décimo, el que tiene un espacio.',
          'Truco: la primera vez, pon echo delante de la orden y lee lo que haría.',
        ],
      },
    ],
    traza: {
      codigo: `for x in caja/*; do
  if [ -d "$x" ]; then
    echo "carpeta: $x"
  else
    echo "archivo: $x"
  fi
done`,
      titulo: 'Clasificar lo que hay en una caja',
      ayuda: 'En caja hay una carpeta, libros, y un archivo, nota.txt.',
      rotulo: 'En esta vuelta',
      pasos: [
        { l: 1, m: [['x', 'caja/libros'], ['vuelta', '1 de 2']], nota: 'La primera cosa que encaja con caja/*.' },
        { l: 2, m: [['x', 'caja/libros'], ['¿carpeta?', 'sí']], nota: '-d comprueba si es una carpeta.' },
        { l: 3, m: [['x', 'caja/libros'], ['¿carpeta?', 'sí']], s: 'carpeta: caja/libros', nota: 'Se hace la parte de then y se salta la de else.' },
        { l: 1, m: [['x', 'caja/nota.txt'], ['vuelta', '2 de 2']], s: 'carpeta: caja/libros', nota: 'Vuelve arriba con la siguiente.' },
        { l: 2, m: [['x', 'caja/nota.txt'], ['¿carpeta?', 'no']], s: 'carpeta: caja/libros', nota: 'Esta vez la respuesta es no.' },
        { l: 5, m: [['x', 'caja/nota.txt'], ['¿carpeta?', 'no']], s: 'carpeta: caja/libros\narchivo: caja/nota.txt', nota: 'Se hace la parte de else.' },
        { l: 7, m: [['vueltas', '2']], s: 'carpeta: caja/libros\narchivo: caja/nota.txt', nota: 'No quedan más: el for termina.' },
      ],
    },
    quiz: {
      pregunta: 'En una carpeta hay a.txt, b.txt y c.png. ¿Cuántas vueltas da for f in *.txt; do … done?',
      opciones: ['1', '2', '3'],
      correcta: 1,
      porque: [
        'No: el asterisco se cambia por todos los que encajan, no por uno.',
        'Eso es. a.txt y b.txt. El .png no encaja.',
        'No: c.png no termina en .txt.',
      ],
    },
    guiado: {
      enunciado: 'Recorre los **.csv** y di cuáles tienen algo escrito.',
      codigo: `for tabla ___ *.csv; do
  if [ ___ "$tabla" ]; then
    echo "$tabla tiene datos"
  ___
done`,
      huecos: [
        { ok: ['in'], pista: 'La palabra que va entre la variable y la lista.' },
        { ok: ['-s'], pista: 'La letra que pregunta si el archivo tiene algo dentro (size).' },
        { ok: ['fi'], pista: 'if escrito al revés.' },
      ],
    },
  },

  'term-12': {
    corto: 'PowerShell',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: otro idioma para decir lo mismo',
        codigo: `ls    ->  Get-ChildItem
cp    ->  Copy-Item
rm    ->  Remove-Item
grep  ->  Select-String`,
        subtitulos: [
          'PowerShell es la terminal que trae Windows.',
          'Sus órdenes son un verbo, un guion y un nombre: obtener contenido, copiar elemento.',
          'Son más largas, pero se adivinan. Y la tecla Tab las completa.',
        ],
      },
      {
        titulo: 'Las opciones son palabras',
        codigo: `Copy-Item -Recurse musica respaldo
Get-ChildItem -Recurse -Filter *.pdf
New-Item -ItemType File leeme.txt`,
        subtitulos: [
          'Donde bash pone una letra, PowerShell pone una palabra.',
          'Recurse entra en las subcarpetas y Filter elige por el nombre.',
          'New-Item crea cosas. ItemType dice cuál: File es un archivo y Directory una carpeta.',
        ],
      },
      {
        titulo: 'Por la tubería viajan objetos',
        codigo: `Get-ChildItem -File |
  Sort-Object LastWriteTime -Descending |
  Select-Object -First 3`,
        subtitulos: [
          'En bash pasa texto. Aquí pasan archivos de verdad, con sus propiedades.',
          'Por eso se ordena directamente por LastWriteTime, la fecha, o por Length, el tamaño.',
          'Descending pone lo mayor primero.',
          'Select-Object con First se queda con los primeros: aquí, los 3 más recientes.',
        ],
      },
      {
        titulo: ERROR,
        codigo: `ls -la
# error: no encuentra un parámetro llamado "la"

Remove-Item *.bak -WhatIf
# What if: ... (no borra nada)`,
        subtitulos: [
          'El error más común: usar las opciones de Linux. ls existe como apodo, pero sus opciones son otras.',
          'Y el más caro: borrar sin mirar.',
          'WhatIf quiere decir qué pasaría si. Enseña lo que haría y no toca nada.',
        ],
      },
    ],
    traza: {
      codigo: `Get-ChildItem -File
Get-ChildItem -File | Sort-Object Name -Descending
Get-ChildItem -File | Sort-Object Name -Descending | Select-Object -First 1
Remove-Item c.txt -WhatIf`,
      titulo: 'Una tubería de PowerShell, pieza a pieza',
      ayuda: 'En la carpeta hay tres archivos: a.txt, b.txt y c.txt.',
      rotulo: 'Qué pasa por la tubería',
      pasos: [
        { l: 1, m: [['objetos', 'a.txt, b.txt, c.txt']], nota: 'Con -File salen solo los archivos, no las carpetas.' },
        { l: 2, m: [['objetos', 'c.txt, b.txt, a.txt']], nota: 'Los ordena por su propiedad Name, al revés.' },
        { l: 3, m: [['objetos', 'c.txt']], nota: 'Se queda con el primero.' },
        { l: 4, m: [['en la carpeta', 'a.txt, b.txt, c.txt']], s: 'What if: Performing the operation "Remove File" on target "c.txt".', nota: 'Dice lo que haría. c.txt sigue ahí. En la pantalla sale la ruta completa y, en un Windows en español, el mensaje traducido.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué hace Remove-Item *.jpg -WhatIf?',
      opciones: ['Borra los .jpg y te avisa', 'Enseña qué borraría, sin borrar nada', 'Pregunta uno por uno'],
      correcta: 1,
      porque: [
        'No: con -WhatIf no se borra nada.',
        'Eso es. Lees la lista y, si está bien, repites sin -WhatIf.',
        'No: para que pregunte se usa -Confirm.',
      ],
    },
    guiado: {
      enunciado: 'Copia la carpeta **fotos** entera a **disco**, busca **Lima** en **viajes.txt** y prueba a borrar los **.old** sin borrarlos.',
      codigo: `Copy-Item ___ fotos disco
___ "Lima" viajes.txt
Remove-Item *.old ___`,
      huecos: [
        { ok: ['-Recurse', '-recurse', '-r'], pista: 'La palabra para entrar en todas las subcarpetas.' },
        { ok: ['Select-String', 'select-string'], pista: 'El grep de PowerShell: seleccionar texto (string).' },
        { ok: ['-WhatIf', '-whatif'], pista: '¿Qué pasaría si...?, en inglés y junto.' },
      ],
    },
  },
};
