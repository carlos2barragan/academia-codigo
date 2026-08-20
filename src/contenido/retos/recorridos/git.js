// El recorrido "Mira → Entiende → Practica guiado" de los 16 retos de Git.
// Cada ejemplo usa otros archivos, ramas y mensajes que su reto. Los pasos se escriben a mano y el panel
// de la derecha enseña el estado del repositorio.
const ESTADO = 'Estado del repositorio';

module.exports = {
  'git-1': {
    corto: 'init, add y commit',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: fotos de tu proyecto',
        codigo: `carpeta de trabajo  →  preparación  →  repositorio
     editas              git add        git commit`,
        subtitulos: [
          'Git guarda fotos de tu proyecto para que puedas volver atrás.',
          'Cada foto se llama commit y lleva un mensaje que dice qué cambió.',
          'Antes de la foto, eliges qué archivos salen en ella: eso es preparar (staging).',
          'En el trabajo es la forma de saber quién cambió qué, y cuándo.',
        ],
      },
      {
        titulo: 'Del archivo a la foto',
        codigo: `git init
echo "Sopa de ajo" > sopa.txt
git add sopa.txt
git commit -m "Agrega la receta de sopa"`,
        subtitulos: [
          'git init convierte la carpeta en un repositorio. Se hace una sola vez.',
          'echo con > crea un archivo con ese texto dentro.',
          'git add pone el archivo en el área de preparación.',
          'git commit -m guarda la foto, con el mensaje entre comillas.',
        ],
      },
      {
        titulo: 'git status: tu brújula',
        codigo: `git status --short
# ?? nuevo.txt     Git lo ve, pero aún no lo sigue
# A  listo.txt     preparado para el próximo commit`,
        subtitulos: [
          'git status te dice en qué estado está cada archivo.',
          '?? significa nuevo y sin preparar. A significa preparado.',
          'Úsalo antes y después de cada paso: no cambia nada.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git commit -m "Agrega la sopa"
# nothing added to commit but untracked files present`,
        subtitulos: [
          'El error más común: hacer commit sin haber hecho git add.',
          'Git no guarda nada, porque la bandeja de preparación está vacía.',
          'Otro clásico: olvidar -m. Entonces Git intenta abrir un editor para el mensaje.',
        ],
      },
    ],
    traza: {
      codigo: `git init
echo "Comprar pan" > lista.txt
git status
git add lista.txt
git commit -m "Agrega la lista de la compra"`,
      titulo: 'Un archivo viaja por las tres áreas',
      ayuda: 'Avanza y mira dónde está lista.txt en cada momento.',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['repositorio', 'creado (vacío)'], ['preparado', 'nada'], ['commits', '0']], s: 'Initialized empty Git repository in .../.git/', nota: 'La carpeta ya es un repositorio. Todavía no hay ninguna foto.' },
        { l: 2, m: [['sin preparar', 'lista.txt (nuevo)'], ['preparado', 'nada'], ['commits', '0']], nota: 'El archivo existe en tu carpeta, pero Git aún no lo guarda.' },
        { l: 3, m: [['sin preparar', 'lista.txt (nuevo)'], ['preparado', 'nada'], ['commits', '0']], s: 'Untracked files:\n  lista.txt', nota: 'Untracked quiere decir: lo veo, pero no lo estoy siguiendo.' },
        { l: 4, m: [['sin preparar', 'nada'], ['preparado', 'lista.txt'], ['commits', '0']], nota: 'git add lo sube a la bandeja. No imprime nada, y está bien.' },
        { l: 5, m: [['sin preparar', 'nada'], ['preparado', 'nada'], ['commits', '1']], s: '[main (root-commit) 0e9de9e] Agrega la lista de la compra\n 1 file changed, 1 insertion(+)', nota: 'Foto guardada. El código raro (0e9de9e) es el identificador del commit.' },
      ],
    },
    quiz: {
      pregunta: 'Creas foto.txt y justo después escribes git commit -m "Agrega foto". ¿Qué pasa?',
      opciones: ['Se guarda foto.txt en un commit', 'No se crea ningún commit', 'Git borra foto.txt'],
      correcta: 1,
      porque: [
        'No: commit solo guarda lo preparado, y foto.txt no pasó por git add.',
        'Eso es. Sin git add la bandeja está vacía y no hay nada que fotografiar.',
        'No: un commit fallido no toca tus archivos.',
      ],
    },
    guiado: {
      enunciado: 'Crea el repositorio y guarda **agenda.txt** en un primer commit.',
      codigo: `git ___
echo "Lunes: dentista" > agenda.txt
git ___ agenda.txt
git commit ___ "Agrega la agenda"`,
      huecos: [
        { ok: ['init'], pista: 'La orden que convierte la carpeta en un repositorio.' },
        { ok: ['add'], pista: 'La orden que prepara un archivo (lo sube a la bandeja).' },
        { ok: ['-m', '--message'], pista: 'La opción que lleva el mensaje del commit: una letra.' },
      ],
    },
  },

  'git-2': {
    corto: 'Tu firma y tus atajos',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: firmar tus fotos',
        codigo: `commit 7c1d0ab
Author: Luis Mora <luis@correo.com>
    Agrega el menú`,
        subtitulos: [
          'Cada commit lleva firma: tu nombre y tu correo.',
          'Así el equipo sabe a quién preguntar sobre un cambio.',
          'Se configura una vez y Git lo usa siempre.',
        ],
      },
      {
        titulo: 'git config',
        codigo: `git config --global user.name "Luis Mora"
git config --global user.email "luis@correo.com"`,
        subtitulos: [
          'git config guarda ajustes con forma clave y valor.',
          'user.name es tu nombre y user.email tu correo.',
          '--global vale para todos tus repositorios. Sin él, solo para el actual.',
        ],
      },
      {
        titulo: 'Alias: tus atajos',
        codigo: `git config --global alias.lg "log --oneline"
git config --global alias.br branch

git lg    # hace: git log --oneline
git br    # hace: git branch`,
        subtitulos: [
          'Un alias es un apodo corto para una orden larga.',
          'La clave es alias. seguido del apodo que tú elijas.',
          'El valor es la orden, sin escribir la palabra git delante.',
          'Si la orden tiene espacios, va entre comillas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git config --global user.name Luis Mora     # mal: guarda solo Luis
git config --global user.name "Luis Mora"   # bien`,
        subtitulos: [
          'El error más común: olvidar las comillas en un nombre con espacio.',
          'Git no avisa: guarda solo la primera palabra.',
          'Compruébalo preguntando: git config user.name',
        ],
      },
    ],
    traza: {
      codigo: `git config --global user.name "Luis Mora"
git config --global user.email "luis@correo.com"
git config --global alias.lg "log --oneline"
git config user.name
git lg`,
      titulo: 'Configura y comprueba',
      ayuda: 'Avanza y mira qué va quedando guardado.',
      rotulo: 'Configuración guardada',
      pasos: [
        { l: 1, m: [['user.name', 'Luis Mora'], ['user.email', '(vacío)'], ['alias', 'ninguno']], nota: 'Guarda el nombre. git config no imprime nada cuando va bien.' },
        { l: 2, m: [['user.name', 'Luis Mora'], ['user.email', 'luis@correo.com'], ['alias', 'ninguno']], nota: 'Ahora el correo. Con estos dos, Git ya puede firmar.' },
        { l: 3, m: [['user.name', 'Luis Mora'], ['user.email', 'luis@correo.com'], ['alias', 'lg = log --oneline']], nota: 'Creas el apodo lg. Lleva comillas porque la orden tiene un espacio.' },
        { l: 4, m: [['user.name', 'Luis Mora'], ['user.email', 'luis@correo.com'], ['alias', 'lg = log --oneline']], s: 'Luis Mora', nota: 'Con la clave y sin valor, git config te enseña lo guardado.' },
        { l: 5, m: [['user.name', 'Luis Mora'], ['user.email', 'luis@correo.com'], ['alias', 'lg = log --oneline']], s: '7c1d0ab Agrega el menú', nota: 'git lg funciona igual que git log --oneline (en un repositorio que ya tiene un commit).' },
      ],
    },
    quiz: {
      pregunta: '¿Qué hace git config --global alias.br branch?',
      opciones: ['Crea una rama llamada br', 'Cambia el nombre de la rama actual a br', 'Permite escribir git br en lugar de git branch'],
      correcta: 2,
      porque: [
        'No: aquí no se crea ninguna rama, solo se guarda un ajuste.',
        'No: config no toca ramas, solo la configuración.',
        'Eso es. br queda como apodo de branch en todos tus repositorios.',
      ],
    },
    guiado: {
      enunciado: 'Configura a **Marta Ruiz** en todos tus repositorios y crea el alias **ci** para commit.',
      codigo: `git config ___ user.name "Marta Ruiz"
git config --global user.___ "marta@correo.com"
git config --global ___.ci commit`,
      huecos: [
        { ok: ['--global'], pista: 'La opción para que valga en todos tus repositorios.' },
        { ok: ['email'], pista: 'La clave del correo, en inglés.' },
        { ok: ['alias'], pista: 'La palabra que significa apodo.' },
      ],
    },
  },

  'git-3': {
    corto: 'Preparar solo algunos',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: llenar la caja',
        codigo: `carpeta:      menu.txt   precios.txt   idea.txt
preparación:  menu.txt   precios.txt
se queda:     idea.txt`,
        subtitulos: [
          'La preparación es una caja que armas antes de enviarla.',
          'Solo viaja en el commit lo que tú metas en la caja.',
          'En el trabajo, cada commit cuenta una sola cosa. Así se revisa fácil.',
        ],
      },
      {
        titulo: 'Elegir por nombre',
        codigo: `git status
git add menu.txt precios.txt
git commit -m "Actualiza menu y precios"`,
        subtitulos: [
          'git status muestra todo lo que cambió, antes de elegir.',
          'git add acepta varios archivos, separados por espacios.',
          'El commit guarda solo esos dos.',
        ],
      },
      {
        titulo: 'Leer git status',
        codigo: `git status --short
# A  menu.txt      preparado
#  M precios.txt   modificado, sin preparar
# ?? idea.txt      nuevo, sin seguir`,
        subtitulos: [
          'La primera columna habla de la preparación.',
          'La segunda columna habla de tu carpeta.',
          '?? es un archivo que Git todavía no sigue.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git add .          # mal aquí: mete TODO, también idea.txt
git add menu.txt precios.txt   # bien`,
        subtitulos: [
          'El error más común: usar git add . sin mirar.',
          'El punto significa todo lo que hay en esta carpeta.',
          'Así se cuelan borradores y hasta contraseñas en un commit.',
        ],
      },
    ],
    traza: {
      codigo: `git status
git add carta.txt horario.txt
git status
git commit -m "Actualiza carta y horario"
git status`,
      titulo: 'Dos van en la caja y uno se queda',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['sin preparar', 'carta.txt, horario.txt, boceto.txt'], ['preparado', 'nada'], ['commits', '1']], s: 'modified: carta.txt\nUntracked: boceto.txt, horario.txt', nota: 'carta.txt ya existía y cambió. horario.txt y boceto.txt son nuevos.' },
        { l: 2, m: [['sin preparar', 'boceto.txt'], ['preparado', 'carta.txt, horario.txt'], ['commits', '1']], nota: 'Eliges por nombre. boceto.txt no se toca.' },
        { l: 3, m: [['sin preparar', 'boceto.txt'], ['preparado', 'carta.txt, horario.txt'], ['commits', '1']], s: 'Changes to be committed:\n  modified: carta.txt\n  new file: horario.txt\nUntracked files:\n  boceto.txt', nota: 'Revisa la caja antes de cerrarla: aquí se ve exactamente qué va.' },
        { l: 4, m: [['sin preparar', 'boceto.txt'], ['preparado', 'nada'], ['commits', '2']], s: '2 files changed', nota: 'El commit guarda solo los dos archivos preparados.' },
        { l: 5, m: [['sin preparar', 'boceto.txt'], ['preparado', 'nada'], ['commits', '2']], s: 'Untracked files:\n  boceto.txt', nota: 'boceto.txt sigue en tu carpeta, sin versionar. Justo lo que querías.' },
      ],
    },
    quiz: {
      pregunta: 'Cambiaste uno.txt, dos.txt y tres.txt. Haces git add dos.txt y luego commit. ¿Qué entra en el commit?',
      opciones: ['Solo dos.txt', 'Los tres archivos', 'uno.txt y tres.txt'],
      correcta: 0,
      porque: [
        'Eso es. El commit guarda únicamente lo que está preparado.',
        'No: los otros dos nunca se prepararon, siguen en tu carpeta.',
        'Al revés: entra lo que añadiste, no lo que dejaste fuera.',
      ],
    },
    guiado: {
      enunciado: 'Guarda **portada.txt** e **indice.txt** en un commit, sin llevarte las notas privadas.',
      codigo: `git ___
git add portada.txt ___
git ___ -m "Agrega portada e indice"`,
      huecos: [
        { ok: ['status'], pista: 'La orden que muestra qué cambió y qué está preparado.' },
        { ok: ['indice.txt'], pista: 'El segundo archivo, por su nombre (no uses el punto).' },
        { ok: ['commit'], pista: 'La orden que guarda la foto.' },
      ],
    },
  },

  'git-4': {
    corto: 'Sacar de la preparación',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: sacar algo de la caja',
        codigo: `git add       carpeta → preparación
git restore --staged   preparación → fuera`,
        subtitulos: [
          'A veces metes en la caja algo que todavía no va.',
          'Puedes sacarlo sin tirarlo: el archivo sigue igual en tu carpeta.',
          'git add -A prepara todo de golpe, por eso pasa tan seguido.',
        ],
      },
      {
        titulo: 'git restore --staged',
        codigo: `git add -A
git restore --staged receta.txt
git status`,
        subtitulos: [
          'staged significa preparado.',
          '--staged le dice a Git: toca solo la preparación.',
          'Tus cambios en receta.txt se conservan.',
          'En guías antiguas verás git reset HEAD archivo, que hace lo mismo.',
        ],
      },
      {
        titulo: 'Después, el commit',
        codigo: `git restore --staged receta.txt
git commit -m "Actualiza la portada"`,
        subtitulos: [
          'El commit se lleva lo que quedó en la caja.',
          'Lo que sacaste sigue modificado, esperando su turno.',
          'Podrás añadirlo en otro commit cuando esté listo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git restore receta.txt            # PELIGRO: borra tus cambios
git restore --staged receta.txt   # solo lo saca de la preparación`,
        subtitulos: [
          'El error más común: olvidar --staged.',
          'Sin --staged, git restore descarta lo que escribiste en el archivo.',
          'Y como no estaba en ningún commit, no hay botón de deshacer.',
        ],
      },
    ],
    traza: {
      codigo: `git add -A
git status
git restore --staged precios.txt
git status
git commit -m "Actualiza el menu"`,
      titulo: 'Entró de más, lo sacamos',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['sin preparar', 'nada'], ['preparado', 'menu.txt, precios.txt'], ['commits', '1']], nota: '-A significa todo. Entraron los dos archivos modificados.' },
        { l: 2, m: [['sin preparar', 'nada'], ['preparado', 'menu.txt, precios.txt'], ['commits', '1']], s: 'Changes to be committed:\n  modified: menu.txt\n  modified: precios.txt', nota: 'Git mismo te recuerda la orden para sacar: restore --staged.' },
        { l: 3, m: [['sin preparar', 'precios.txt'], ['preparado', 'menu.txt'], ['commits', '1']], nota: 'precios.txt sale de la caja. Su contenido no cambia.' },
        { l: 4, m: [['sin preparar', 'precios.txt'], ['preparado', 'menu.txt'], ['commits', '1']], s: 'Changes to be committed:\n  modified: menu.txt\nChanges not staged for commit:\n  modified: precios.txt', nota: 'Ahora cada archivo está donde quieres.' },
        { l: 5, m: [['sin preparar', 'precios.txt'], ['preparado', 'nada'], ['commits', '2']], s: '1 file changed', nota: 'El commit lleva solo menu.txt. precios.txt sigue modificado.' },
      ],
    },
    quiz: {
      pregunta: 'Preparaste notas.txt y haces git restore --staged notas.txt. ¿Qué pasa con tus cambios?',
      opciones: ['Se borran para siempre', 'Siguen en el archivo, solo que sin preparar', 'Quedan guardados en un commit nuevo'],
      correcta: 1,
      porque: [
        'Eso pasaría sin --staged. Con --staged el archivo no se toca.',
        'Eso es. Deshaces el git add, no tu trabajo.',
        'No: restore nunca crea commits.',
      ],
    },
    guiado: {
      enunciado: 'Preparaste todo, pero **borrador.txt** no debe ir. Sácalo sin perder sus cambios y haz el commit.',
      codigo: `git add -A
git ___ ___ borrador.txt
git commit ___ "Actualiza el indice"`,
      huecos: [
        { ok: ['restore'], pista: 'La orden que significa restaurar.' },
        { ok: ['--staged', '-S'], pista: 'La opción que limita la orden a la preparación.' },
        { ok: ['-m', '--message'], pista: 'La opción del mensaje.' },
      ],
    },
  },

  'git-5': {
    corto: '.gitignore',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la lista de no pasar',
        codigo: `# .gitignore
*.tmp
cache/
.env`,
        subtitulos: [
          '.gitignore es una lista de cosas que Git debe ignorar.',
          'Ahí van archivos temporales, registros y dependencias descargadas.',
          'Y sobre todo secretos: contraseñas y claves nunca se suben.',
        ],
      },
      {
        titulo: 'Los patrones',
        codigo: `*.tmp       # cualquier archivo que termine en .tmp
cache/      # la carpeta cache con todo lo de dentro
clave.txt   # ese archivo exacto`,
        subtitulos: [
          'El asterisco significa cualquier cosa.',
          'La barra al final indica que es una carpeta.',
          'Va un patrón por línea.',
        ],
      },
      {
        titulo: 'Crearlo con echo',
        codigo: `echo "*.tmp" > .gitignore
echo "cache/" >> .gitignore
git add .
git commit -m "Ignora temporales"`,
        subtitulos: [
          'Un solo > crea el archivo, o lo sobrescribe si ya existe.',
          'Dos >> añaden una línea al final sin borrar nada.',
          'Primero el .gitignore, después git add .',
          'El propio .gitignore sí se guarda, para que lo use todo el equipo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `echo "*.tmp" > .gitignore
echo "cache/" > .gitignore     # mal: borró la línea de *.tmp
echo "cache/" >> .gitignore    # bien: la añade`,
        subtitulos: [
          'El error más común: usar > en la segunda línea y perder la primera.',
          'Otro: hacer git add . antes de crear el .gitignore.',
          'Ignorar no quita lo que ya estaba guardado en un commit.',
        ],
      },
    ],
    traza: {
      codigo: `git status
echo "*.bak" > .gitignore
echo "salida/" >> .gitignore
git status
git add .`,
      titulo: 'La lista hace desaparecer el ruido',
      ayuda: 'En esta carpeta hay main.js, copia.bak y la carpeta salida/.',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['reglas', 'ninguna'], ['Git ve', 'copia.bak, main.js, salida/'], ['preparado', 'nada']], s: 'Untracked files:\n  copia.bak\n  main.js\n  salida/', nota: 'Sin reglas, Git ofrece guardarlo todo.' },
        { l: 2, m: [['reglas', '*.bak'], ['Git ve', '.gitignore, main.js, salida/'], ['preparado', 'nada']], nota: 'Se crea el .gitignore. Las copias .bak dejan de aparecer.' },
        { l: 3, m: [['reglas', '*.bak y salida/'], ['Git ve', '.gitignore, main.js'], ['preparado', 'nada']], nota: '>> añade la segunda regla sin borrar la primera.' },
        { l: 4, m: [['reglas', '*.bak y salida/'], ['Git ve', '.gitignore, main.js'], ['preparado', 'nada']], s: 'Untracked files:\n  .gitignore\n  main.js', nota: 'Solo queda lo que de verdad es parte del proyecto.' },
        { l: 5, m: [['reglas', '*.bak y salida/'], ['Git ve', 'nada más'], ['preparado', '.gitignore, main.js']], nota: 'Ahora git add . es seguro: la lista protege el resto.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué ignora la línea *.bak en el .gitignore?',
      opciones: ['Solo un archivo que se llame exactamente .bak', 'La carpeta bak', 'Cualquier archivo cuyo nombre termine en .bak'],
      correcta: 2,
      porque: [
        'No: el asterisco permite cualquier nombre delante.',
        'No: para una carpeta se escribe su nombre con una barra al final.',
        'Eso es. viejo.bak, copia.bak y cualquier otro.',
      ],
    },
    guiado: {
      enunciado: 'Ignora los archivos **.cache** y la carpeta **dist/**, y guarda el resto.',
      codigo: `echo "___.cache" > .gitignore
echo "dist___" ___ .gitignore
git add ___
git commit -m "Prepara el proyecto"`,
      huecos: [
        { ok: ['*'], pista: 'El símbolo que significa cualquier nombre.' },
        { ok: ['/'], pista: 'Lo que se pone al final para decir que es una carpeta.' },
        { ok: ['>>'], pista: 'Añadir al final sin sobrescribir.' },
        { ok: ['.', '-A', '--all'], pista: 'La forma corta de decir todo lo de esta carpeta.' },
      ],
    },
  },

  'git-6': {
    corto: 'Trabajar en una rama',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una copia para probar',
        codigo: `main:               A
                     \\
feature/carrito:      B`,
        subtitulos: [
          'Una rama es una línea de trabajo aparte.',
          'main es la principal, la que debe funcionar siempre.',
          'Pruebas en tu rama y main no se entera.',
          'Por dentro, una rama es solo una etiqueta que apunta a un commit.',
        ],
      },
      {
        titulo: 'Crear y cambiar',
        codigo: `git switch -c feature/carrito
git branch`,
        subtitulos: [
          'git switch cambia de rama.',
          '-c de create: la crea y te mueve a ella en un paso.',
          'git branch lista las ramas y marca con * la actual.',
          'En los equipos se usan nombres como feature/algo o fix/algo.',
        ],
      },
      {
        titulo: 'Commits en la rama',
        codigo: `git switch -c feature/carrito
echo "Carrito vacío" > carrito.html
git add carrito.html
git commit -m "Agrega el carrito"
git switch main   # carrito.html desaparece de la carpeta`,
        subtitulos: [
          'El commit se guarda en la rama donde estás.',
          'Al volver a main, la carpeta muestra los archivos de main.',
          'El archivo no se perdió: sigue en tu rama.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git branch feature/carrito      # solo la crea: sigues en main
git switch -c feature/carrito   # la crea y te cambia`,
        subtitulos: [
          'El error más común: crear la rama y no cambiarse a ella.',
          'Entonces tu commit acaba en main sin que lo notes.',
          'git checkout -b hace lo mismo que git switch -c.',
        ],
      },
    ],
    traza: {
      codigo: `git switch -c fix/buscador
echo "Buscar libros" > buscador.html
git add buscador.html
git commit -m "Arregla el buscador"
git switch main`,
      titulo: 'Dos líneas que no se pisan',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['rama actual', 'fix/buscador'], ['commits en main', '1'], ['commits en fix/buscador', '1']], s: "Switched to a new branch 'fix/buscador'", nota: 'La rama nueva nace en el mismo commit que main.' },
        { l: 2, m: [['rama actual', 'fix/buscador'], ['sin preparar', 'buscador.html'], ['commits en main', '1']], nota: 'Creas el archivo mientras estás en la rama.' },
        { l: 3, m: [['rama actual', 'fix/buscador'], ['preparado', 'buscador.html'], ['commits en main', '1']], nota: 'Preparas como siempre.' },
        { l: 4, m: [['rama actual', 'fix/buscador'], ['commits en main', '1'], ['commits en fix/buscador', '2']], s: '[fix/buscador 4bb7c37] Arregla el buscador', nota: 'Solo avanza la rama donde estás. main se queda quieta.' },
        { l: 5, m: [['rama actual', 'main'], ['buscador.html', 'no está aquí'], ['commits en main', '1']], s: "Switched to branch 'main'", nota: 'En main el archivo no se ve. Sigue guardado en fix/buscador.' },
      ],
    },
    quiz: {
      pregunta: 'Escribes git branch pruebas y enseguida haces un commit. ¿Dónde queda ese commit?',
      opciones: ['En la rama pruebas', 'En la rama en la que ya estabas', 'En las dos ramas'],
      correcta: 1,
      porque: [
        'No: git branch crea la rama pero no te mueve a ella.',
        'Eso es. Para trabajar en pruebas hay que hacer git switch pruebas.',
        'No: un commit avanza solo la rama actual.',
      ],
    },
    guiado: {
      enunciado: 'Crea la rama **feature/perfil**, cámbiate a ella y guarda **perfil.html**.',
      codigo: `git ___ feature/perfil
echo "Mi perfil" > perfil.html
git add ___
git commit -m "Agrega el perfil"`,
      huecos: [
        { ok: ['switch -c', 'switch --create', 'checkout -b'], pista: 'La orden para cambiar de rama, con la opción que además la crea (la c de create).' },
        { ok: ['perfil.html', '.', '-A'], pista: 'El archivo que quieres preparar.' },
      ],
    },
  },

  'git-7': {
    corto: 'Fusionar con --no-ff',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: juntar dos caminos',
        codigo: `main:      A ─────────── M
            \\           /
buscador:    B ─── C ──┘`,
        subtitulos: [
          'Fusionar es traer a tu rama el trabajo de otra.',
          'Primero te pones en la rama que recibe.',
          'M es un commit de fusión: tiene dos padres, uno por cada camino.',
        ],
      },
      {
        titulo: 'Avance rápido',
        codigo: `main:      A
            \\
buscador:    B ─── C

git merge buscador
main:      A ─── B ─── C`,
        subtitulos: [
          'Si main no avanzó, Git solo mueve main hacia delante.',
          'Eso se llama fast-forward: no se crea ningún commit.',
          'La historia queda recta y no se nota que hubo una rama.',
        ],
      },
      {
        titulo: 'Forzar el commit de fusión',
        codigo: `git switch main
git merge --no-ff buscador -m "Integra el buscador"`,
        subtitulos: [
          '--no-ff significa sin avance rápido.',
          'Git crea siempre un commit de fusión.',
          '-m pone el mensaje de ese commit sin abrir el editor.',
          'Muchos equipos lo usan para ver en la historia cada función que entró.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git switch buscador
git merge main       # al revés: mete main dentro de buscador

git switch main
git merge buscador   # bien`,
        subtitulos: [
          'El error más común: fusionar estando en la rama equivocada.',
          'merge trae la rama que nombras a la rama donde estás.',
          'Mira con git branch dónde estás antes de fusionar.',
        ],
      },
    ],
    traza: {
      codigo: `git branch
git merge --no-ff pagos -m "Integra los pagos"
git log --oneline --graph
git branch`,
      titulo: 'Una fusión que deja huella',
      ayuda: 'La rama pagos tiene un commit que main no tiene.',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['rama actual', 'main'], ['commits solo en pagos', '1'], ['fusión', 'pendiente']], s: '* main\n  pagos', nota: 'El asterisco confirma que estás en main, la que va a recibir.' },
        { l: 2, m: [['rama actual', 'main'], ['commits solo en pagos', '0'], ['fusión', 'commit con 2 padres']], s: "Merge made by the 'ort' strategy.", nota: 'Aunque se podía avanzar rápido, --no-ff crea el commit de fusión. ort es el método interno de Git.' },
        { l: 3, m: [['rama actual', 'main'], ['fusión', 'commit con 2 padres']], s: '*   72e845b Integra los pagos\n|\\\n| * 4bb7c37 Agrega el pago con tarjeta\n|/\n* cd210f0 Inicio', nota: 'El dibujo muestra el desvío y la unión.' },
        { l: 4, m: [['rama actual', 'main'], ['rama pagos', 'sigue existiendo']], s: '* main\n  pagos', nota: 'Fusionar no borra la rama.' },
      ],
    },
    quiz: {
      pregunta: 'main no avanzó desde que nació la rama y haces git merge sin opciones. ¿Qué ocurre?',
      opciones: ['Se crea un commit con dos padres', 'Da un conflicto', 'main avanza sin crear ningún commit'],
      correcta: 2,
      porque: [
        'Eso pasaría con --no-ff, o si las dos ramas hubieran avanzado.',
        'No hay nada que chocar: solo una de las dos cambió.',
        'Eso es. Es el fast-forward, y por eso a veces se fuerza con --no-ff.',
      ],
    },
    guiado: {
      enunciado: 'Estás en **main**. Trae la rama **informes** dejando un commit de fusión.',
      codigo: `git ___ ___ informes ___ "Integra los informes"`,
      huecos: [
        { ok: ['merge'], pista: 'La orden que fusiona.' },
        { ok: ['--no-ff'], pista: 'La opción que prohíbe el avance rápido.' },
        { ok: ['-m', '--message'], pista: 'La opción del mensaje.' },
      ],
    },
  },

  'git-8': {
    corto: 'Corregir con --amend',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: repetir la última foto',
        codigo: `antes:    A ─── B
después:  A ─── B2   (B mejorado)`,
        subtitulos: [
          'amend significa enmendar: corregir.',
          'Git cambia el último commit por una versión nueva.',
          'El total de commits no sube.',
        ],
      },
      {
        titulo: 'Cambiar el mensaje',
        codigo: `git commit --amend -m "Corrige el título del blog"`,
        subtitulos: [
          '--amend actúa sobre el último commit.',
          'Con -m escribes el mensaje nuevo, que sustituye al viejo.',
          'El identificador del commit cambia, porque en realidad es otro.',
        ],
      },
      {
        titulo: 'Añadir un archivo olvidado',
        codigo: `git add logo.svg
git commit --amend -m "Agrega la cabecera con logo"`,
        subtitulos: [
          'Primero preparas lo que olvidaste.',
          'Después --amend lo mete en el último commit.',
          'Se juntan el contenido anterior y el nuevo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git add logo.svg
git commit -m "Ahora sí, el logo"      # crea OTRO commit
git commit --amend -m "Cabecera con logo"   # corrige el anterior`,
        subtitulos: [
          'El error más común: olvidar --amend y apilar commits de parche.',
          'Otro: usar amend en un commit que ya subiste al remoto.',
          'Regla del trabajo: solo se enmienda lo que aún es solo tuyo.',
        ],
      },
    ],
    traza: {
      codigo: `git commit -m "Agrega galeria"
git status
git add fotos.css
git commit --amend -m "Agrega galería con diseño"
git log --oneline`,
      titulo: 'El commit que se rehace',
      ayuda: 'galeria.html ya está preparado y fotos.css se nos olvidó.',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['commits', '2'], ['último mensaje', 'Agrega galeria'], ['sin preparar', 'fotos.css']], s: '1 file changed', nota: 'El commit sale incompleto: solo lleva galeria.html.' },
        { l: 2, m: [['commits', '2'], ['último mensaje', 'Agrega galeria'], ['sin preparar', 'fotos.css']], s: 'Untracked files:\n  fotos.css', nota: 'git status delata el archivo olvidado.' },
        { l: 3, m: [['commits', '2'], ['preparado', 'fotos.css'], ['sin preparar', 'nada']], nota: 'Lo preparas, pero todavía no hagas un commit normal.' },
        { l: 4, m: [['commits', '2'], ['último mensaje', 'Agrega galería con diseño'], ['archivos del último', 'galeria.html, fotos.css']], s: '2 files changed', nota: 'El último commit se reemplaza por uno con los dos archivos y el mensaje bueno.' },
        { l: 5, m: [['commits', '2'], ['último mensaje', 'Agrega galería con diseño'], ['sin preparar', 'nada']], s: 'e8a862d Agrega galería con diseño\n72e845b Inicio', nota: 'No hay ningún commit de parche en la historia.' },
      ],
    },
    quiz: {
      pregunta: 'Tienes 5 commits. Haces git commit --amend -m "Otro texto". ¿Cuántos tienes ahora?',
      opciones: ['5', '6', '4'],
      correcta: 0,
      porque: [
        'Eso es. El quinto se reemplaza por una versión nueva.',
        'Serían 6 con un commit normal. --amend no añade.',
        'No se elimina ninguno: solo se sustituye el último.',
      ],
    },
    guiado: {
      enunciado: 'Olvidaste **pie.html** en tu último commit. Mételo ahí y mejora el mensaje.',
      codigo: `git ___ pie.html
git commit ___ ___ "Agrega la plantilla con pie de página"`,
      huecos: [
        { ok: ['add'], pista: 'Primero hay que preparar el archivo.' },
        { ok: ['--amend'], pista: 'La opción que corrige el último commit.' },
        { ok: ['-m', '--message'], pista: 'La opción del mensaje.' },
      ],
    },
  },

  'git-9': {
    corto: 'Deshacer con revert',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una contraorden',
        codigo: `A ─── B (rompe algo) ─── C (hace lo contrario de B)`,
        subtitulos: [
          'revert no borra: crea un commit que hace lo contrario.',
          'Como un banco: no tacha un cargo malo, apunta una devolución.',
          'Así la historia que tus compañeros ya bajaron sigue intacta.',
        ],
      },
      {
        titulo: 'Cómo nombrar un commit',
        codigo: `git log --oneline
# 1198e4f Rompe el tema      ← HEAD
# 9ed4187 Tema azul          ← HEAD~1`,
        subtitulos: [
          'Cada commit tiene un identificador corto.',
          'HEAD es el nombre del commit en el que estás: normalmente el último.',
          'HEAD~1 es el anterior a ese.',
        ],
      },
      {
        titulo: 'git revert',
        codigo: `git revert a1b2c3d --no-edit
git log --oneline
# 5e6f7a8 Revert "Quita el menú"
# a1b2c3d Quita el menú`,
        subtitulos: [
          'A revert le dices qué commit quieres anular.',
          '--no-edit acepta el mensaje automático, sin abrir el editor.',
          'El commit nuevo empieza por Revert y el viejo sigue ahí.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git reset --hard HEAD~1   # borra el commit de la historia
# luego el push es rechazado: tu historia ya no coincide`,
        subtitulos: [
          'El error más común: usar reset en algo que ya publicaste.',
          'reset reescribe la historia y choca con la de los demás.',
          'Si ya se subió, se corrige con un commit nuevo.',
        ],
      },
    ],
    traza: {
      codigo: `git log --oneline
git revert 9c3e1f0 --no-edit
git log --oneline
git status`,
      titulo: 'Anular sin borrar',
      ayuda: 'El commit 9c3e1f0 puso el horario en 99:00.',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['commits', '2'], ['horario.txt', '99:00']], s: '9c3e1f0 Rompe el horario\n4b3cac6 Fija el horario', nota: 'El de arriba es el más reciente: ese es el malo.' },
        { l: 2, m: [['commits', '3'], ['horario.txt', '09:00']], s: '[main 0070af3] Revert "Rompe el horario"', nota: 'Git calcula el cambio inverso y lo guarda en un commit nuevo.' },
        { l: 3, m: [['commits', '3'], ['horario.txt', '09:00']], s: '0070af3 Revert "Rompe el horario"\n9c3e1f0 Rompe el horario\n4b3cac6 Fija el horario', nota: 'La historia cuenta todo: el error y su arreglo.' },
        { l: 4, m: [['commits', '3'], ['sin preparar', 'nada']], s: 'nothing to commit, working tree clean', nota: 'Todo queda guardado. Ahora se puede publicar con un push normal.' },
      ],
    },
    quiz: {
      pregunta: 'Después de revertir un commit, ¿qué pasa con el commit malo?',
      opciones: ['Desaparece de la historia', 'Sigue en la historia, y hay uno nuevo que lo anula', 'Se queda en el área de preparación'],
      correcta: 1,
      porque: [
        'Eso lo haría reset, que reescribe. revert no borra.',
        'Eso es. Por eso es seguro en ramas compartidas.',
        'No: el área de preparación guarda cambios sin confirmar, no commits.',
      ],
    },
    guiado: {
      enunciado: 'El commit **b7d2e41** rompió el menú y ya está publicado. Anúlalo sin reescribir la historia.',
      codigo: `git ___ b7d2e41 ___`,
      huecos: [
        { ok: ['revert'], pista: 'La orden que crea el commit contrario.' },
        { ok: ['--no-edit'], pista: 'La opción para no abrir el editor del mensaje.' },
      ],
    },
  },

  'git-10': {
    corto: 'Etiquetar versiones',
    min: 5,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un marcapáginas',
        codigo: `A ─── B ─── C
            ↑
         v0.9.0`,
        subtitulos: [
          'Una etiqueta (tag) es un marcapáginas puesto en un commit.',
          'Sirve para decir: esta es la versión que entregamos.',
          'La etiqueta no se mueve aunque sigas haciendo commits.',
        ],
      },
      {
        titulo: 'Etiqueta anotada',
        codigo: `git tag -a v2.3.0 -m "Agrega el modo oscuro"
git tag`,
        subtitulos: [
          '-a de annotated: guarda autor, fecha y mensaje.',
          '-m pone ese mensaje.',
          'Si no dices en qué commit, se pone en el último.',
          'git tag a secas lista las etiquetas.',
        ],
      },
      {
        titulo: 'Números de versión',
        codigo: `v MAYOR . MENOR . PARCHE
v   2   .   3   .   1`,
        subtitulos: [
          'PARCHE sube con un arreglo pequeño.',
          'MENOR sube con una función nueva que no rompe nada.',
          'MAYOR sube cuando algo deja de ser compatible.',
          'Es el versionado semántico que usan casi todas las librerías.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git tag v2.3.0                     # ligera: solo un nombre
git tag -a v2.3.0 -m "Modo oscuro"  # anotada`,
        subtitulos: [
          'El error más común: crear una etiqueta ligera cuando piden anotada.',
          'La ligera no guarda mensaje ni autor.',
          'Otro: las etiquetas no suben con un push normal, se usa git push --tags.',
        ],
      },
    ],
    traza: {
      codigo: `git log --oneline
git tag -a v0.4.0 -m "Beta para clientes"
git tag
git show v0.4.0`,
      titulo: 'Marca una entrega',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['commits', '2'], ['etiquetas', 'ninguna']], s: 'cd210f0 Agrega el carrito\n0e9de9e Inicio', nota: 'La etiqueta caerá en el commit más reciente.' },
        { l: 2, m: [['commits', '2'], ['etiquetas', 'v0.4.0 → cd210f0']], nota: 'Etiquetar no crea commits ni imprime nada.' },
        { l: 3, m: [['commits', '2'], ['etiquetas', 'v0.4.0 → cd210f0']], s: 'v0.4.0', nota: 'Ahí está en la lista.' },
        { l: 4, m: [['tipo', 'anotada'], ['mensaje', 'Beta para clientes']], s: 'tag v0.4.0\nTagger: ...\nDate: ...\n\nBeta para clientes\n\ncommit cd210f0...', nota: 'Una anotada muestra quién etiquetó, cuándo y por qué.' },
      ],
    },
    quiz: {
      pregunta: 'Publicaste v1.4.2 y arreglas un fallo pequeño que no cambia nada más. ¿Qué número toca?',
      opciones: ['v2.0.0', 'v1.4.3', 'v1.5.0'],
      correcta: 1,
      porque: [
        'Subir el primer número avisa de cambios que rompen compatibilidad.',
        'Eso es. Un arreglo sube el último número, el parche.',
        'El número del medio es para funciones nuevas.',
      ],
    },
    guiado: {
      enunciado: 'Pon la etiqueta anotada **v3.0.0** en el último commit.',
      codigo: `git ___ ___ v3.0.0 ___ "Nueva interfaz"`,
      huecos: [
        { ok: ['tag'], pista: 'Etiqueta, en inglés.' },
        { ok: ['-a', '--annotate'], pista: 'La opción que la hace anotada.' },
        { ok: ['-m', '--message'], pista: 'La opción del mensaje.' },
      ],
    },
  },

  'git-11': {
    corto: 'Resolver un conflicto',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: dos manos en la misma línea',
        codigo: `main:    saludo=buenas
ingles:  saludo=hello`,
        subtitulos: [
          'Dos ramas cambiaron la misma línea de forma distinta.',
          'Git no puede adivinar cuál quieres, así que se detiene y te pregunta.',
          'No es un error grave: es normal trabajando en equipo.',
        ],
      },
      {
        titulo: 'Las marcas del conflicto',
        codigo: `<<<<<<< HEAD
saludo=buenas
=======
saludo=hello
>>>>>>> ingles
tono=amable`,
        subtitulos: [
          'De <<<<<<< a ======= está la versión de tu rama actual.',
          'De ======= a >>>>>>> está la versión que llega.',
          'Las líneas fuera de las marcas no tienen problema.',
          'Tú decides el texto final y las marcas deben desaparecer.',
        ],
      },
      {
        titulo: 'Resolver en tres pasos',
        codigo: `echo "saludo=ey" > saludo.txt
echo "tono=amable" >> saludo.txt
git add saludo.txt
git commit -m "Elige el saludo"`,
        subtitulos: [
          'Uno: reescribes el archivo entero. > para la primera línea y >> para las demás.',
          'Dos: git add le dice a Git que ya está resuelto.',
          'Tres: git commit cierra la fusión.',
          'Si te lías, git merge --abort lo deja como antes de empezar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `echo "saludo=ey" > saludo.txt     # borra todo el archivo
# y la línea tono=amable se perdió`,
        subtitulos: [
          'El error más común: escribir solo la línea en conflicto.',
          'Con > el archivo queda únicamente con lo que escribas.',
          'Hay que volver a poner también las líneas que no cambiaron.',
        ],
      },
    ],
    traza: {
      codigo: `git merge tarde
git status
echo "turno=noche" > turno.txt
echo "sala=2" >> turno.txt
git add turno.txt
git commit -m "Acuerda el turno"`,
      titulo: 'Un conflicto de principio a fin',
      ayuda: 'Estás en main. turno.txt dice turno=mañana aquí y turno=tarde en la otra rama.',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['rama actual', 'main'], ['fusión', 'detenida'], ['turno.txt', 'con marcas']], s: 'CONFLICT (content): Merge conflict in turno.txt\nAutomatic merge failed; fix conflicts and then commit the result.', nota: 'Git para a medias y deja las dos versiones dentro del archivo.' },
        { l: 2, m: [['fusión', 'detenida'], ['en conflicto', 'turno.txt']], s: 'Unmerged paths:\n  both modified: turno.txt', nota: 'both modified: las dos ramas tocaron este archivo.' },
        { l: 3, m: [['fusión', 'detenida'], ['turno.txt', 'turno=noche']], nota: '> sustituye todo el contenido, marcas incluidas.' },
        { l: 4, m: [['fusión', 'detenida'], ['turno.txt', 'turno=noche, sala=2']], nota: '>> recupera la línea que no estaba en conflicto.' },
        { l: 5, m: [['en conflicto', 'nada'], ['preparado', 'turno.txt']], nota: 'git add marca el conflicto como resuelto.' },
        { l: 6, m: [['rama actual', 'main'], ['fusión', 'terminada (2 padres)'], ['sin preparar', 'nada']], s: '[main f65a386] Acuerda el turno', nota: 'El commit cierra la fusión y une las dos ramas.' },
      ],
    },
    quiz: {
      pregunta: 'Ya dejaste el archivo en conflicto como quieres. ¿Qué toca ahora?',
      opciones: ['Repetir git merge con la misma rama', 'Borrar la otra rama', 'git add del archivo y después git commit'],
      correcta: 2,
      porque: [
        'No: la fusión sigue abierta, no hay que empezarla otra vez.',
        'Borrar la rama no termina la fusión.',
        'Eso es. add lo marca como resuelto y commit cierra la fusión.',
      ],
    },
    guiado: {
      enunciado: 'La rama **noche** chocó con la tuya en **tema.txt**. Deja las líneas color=gris y letra=grande y cierra la fusión.',
      codigo: `git ___ noche
echo "color=gris" ___ tema.txt
echo "letra=grande" ___ tema.txt
git ___ tema.txt
git ___ -m "Acuerda el tema"`,
      huecos: [
        { ok: ['merge'], pista: 'La orden que fusiona.' },
        { ok: ['>'], pista: 'Escribir desde cero, borrando las marcas.' },
        { ok: ['>>'], pista: 'Añadir al final sin borrar la línea anterior.' },
        { ok: ['add'], pista: 'La orden que marca el conflicto como resuelto.' },
        { ok: ['commit'], pista: 'La orden que cierra la fusión.' },
      ],
    },
  },

  'git-12': {
    corto: 'Juntar commits (squash)',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: pasar a limpio',
        codigo: `antes:    A ─── x ─── y
después:  A ─── Z   (Z = x + y)`,
        subtitulos: [
          'Mientras trabajas haces commits a medias, como borradores.',
          'Antes de compartirlos los juntas en uno que se entienda.',
          'A eso se le llama squash: aplastar.',
        ],
      },
      {
        titulo: 'Contar hacia atrás',
        codigo: `git log --oneline
# 3c3  prueba otra vez   ← HEAD
# 2b2  prueba            ← HEAD~1
# 1a1  Crea la tienda    ← HEAD~2`,
        subtitulos: [
          'HEAD es donde estás ahora.',
          'HEAD~2 significa dos commits antes.',
          'Para juntar 2 borradores, vuelves 2 pasos: al último commit bueno.',
        ],
      },
      {
        titulo: 'reset --soft',
        codigo: `git reset --soft HEAD~2
git commit -m "Agrega el buscador de la tienda"`,
        subtitulos: [
          'reset mueve tu rama hacia atrás.',
          '--soft conserva todo el trabajo y lo deja preparado.',
          'Un solo commit nuevo recoge todo.',
          'Hazlo solo con commits que no hayas publicado.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git reset --soft HEAD~2    # conserva, preparado
git reset --mixed HEAD~2   # conserva, sin preparar
git reset --hard HEAD~2    # BORRA el trabajo`,
        subtitulos: [
          'El error más común: usar --hard y perder el trabajo.',
          'Sin opción, reset actúa como --mixed y tendrías que volver a hacer git add.',
          'Para juntar commits, la opción cómoda es --soft.',
        ],
      },
    ],
    traza: {
      codigo: `git log --oneline
git reset --soft HEAD~2
git status
git commit -m "Agrega el formulario de contacto"
git log --oneline`,
      titulo: 'Dos borradores, un commit',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['commits', '3'], ['preparado', 'nada']], s: 'ea9671d temp 2\n625774f temp 1\n3756afb Crea la web', nota: 'Hay 2 borradores encima del commit bueno.' },
        { l: 2, m: [['commits', '1'], ['preparado', 'form.html, form.css'], ['sin preparar', 'nada']], nota: 'La rama retrocede 2 commits. El trabajo se queda en la bandeja.' },
        { l: 3, m: [['commits', '1'], ['preparado', 'form.html, form.css']], s: 'Changes to be committed:\n  new file: form.css\n  new file: form.html', nota: 'Compruébalo: no se perdió nada.' },
        { l: 4, m: [['commits', '2'], ['preparado', 'nada']], s: '2 files changed', nota: 'Un único commit con un mensaje que explica el cambio.' },
        { l: 5, m: [['commits', '2'], ['sin preparar', 'nada']], s: 'd64b55e Agrega el formulario de contacto\n3756afb Crea la web', nota: 'La historia queda limpia.' },
      ],
    },
    quiz: {
      pregunta: 'Después de git reset --soft HEAD~2, ¿dónde está el trabajo de esos 2 commits?',
      opciones: ['Borrado', 'Preparado, listo para commit', 'En el stash'],
      correcta: 1,
      porque: [
        'Eso pasaría con --hard.',
        'Eso es. --soft mueve la rama y deja los cambios en la preparación.',
        'reset no usa el stash.',
      ],
    },
    guiado: {
      enunciado: 'Junta tus últimos **2** commits de borrador en uno, sin perder el trabajo.',
      codigo: `git ___ ___ HEAD___
git commit -m "Agrega el filtro de productos"`,
      huecos: [
        { ok: ['reset'], pista: 'La orden que mueve la rama hacia atrás.' },
        { ok: ['--soft'], pista: 'La opción suave: conserva todo preparado.' },
        { ok: ['~2', '^^'], pista: 'La virgulilla y la cantidad de commits a retroceder.' },
      ],
    },
  },

  'git-13': {
    corto: 'Guardar con stash',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un cajón',
        codigo: `trabajo a medias → cajón (stash) → carpeta limpia
carpeta limpia   ← cajón          cuando vuelvas`,
        subtitulos: [
          'stash es un cajón donde guardas lo que está a medias.',
          'Tu carpeta queda como en el último commit.',
          'Muy usado cuando llega un fallo urgente en mitad de otra tarea.',
        ],
      },
      {
        titulo: 'Guardar y recuperar',
        codigo: `git stash
git stash list
git stash pop`,
        subtitulos: [
          'git stash guarda los cambios sin hacer commit.',
          'git stash list muestra lo que hay en el cajón.',
          'git stash pop lo devuelve y vacía ese hueco.',
          'apply también lo devuelve, pero lo deja en el cajón.',
        ],
      },
      {
        titulo: 'El arreglo en medio',
        codigo: `git stash
echo "Teléfono corregido" > contacto.txt
git add contacto.txt
git commit -m "Corrige el teléfono"
git stash pop`,
        subtitulos: [
          'Guardas, arreglas lo urgente y haces su commit.',
          'El commit lleva solo el arreglo, nada de lo que estaba a medias.',
          'Al final recuperas y sigues donde estabas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git stash
# ... arreglas, haces commit ...
git stash list   # sigue ahí: te falta recuperarlo`,
        subtitulos: [
          'El error más común: olvidar el trabajo dentro del cajón.',
          'Otro: stash no guarda archivos nuevos sin seguir, para eso es git stash -u.',
          'Revisa con git stash list antes de cerrar el día.',
        ],
      },
    ],
    traza: {
      codigo: `git stash
git status
echo "Enlace corregido" > enlace.txt
git add enlace.txt
git commit -m "Corrige el enlace roto"
git stash pop`,
      titulo: 'Interrupción urgente',
      ayuda: 'informe.txt está a medio escribir.',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['sin preparar', 'nada'], ['stash', 'informe.txt'], ['commits', '1']], s: 'Saved working directory and index state WIP on main: d64b55e Inicio', nota: 'Los cambios van al cajón. WIP significa trabajo en progreso.' },
        { l: 2, m: [['sin preparar', 'nada'], ['stash', 'informe.txt'], ['commits', '1']], s: 'nothing to commit, working tree clean', nota: 'Carpeta limpia: puedes arreglar lo urgente tranquilo.' },
        { l: 3, m: [['sin preparar', 'enlace.txt'], ['stash', 'informe.txt'], ['commits', '1']], nota: 'Haces el arreglo.' },
        { l: 4, m: [['preparado', 'enlace.txt'], ['stash', 'informe.txt'], ['commits', '1']], nota: 'Preparas solo el arreglo.' },
        { l: 5, m: [['preparado', 'nada'], ['stash', 'informe.txt'], ['commits', '2']], s: '1 file changed', nota: 'El arreglo ya está guardado en la historia.' },
        { l: 6, m: [['sin preparar', 'informe.txt'], ['stash', 'vacío'], ['commits', '2']], s: 'modified: informe.txt\nDropped refs/stash@{0}', nota: 'Vuelve tu trabajo, sin commit, y el cajón queda vacío.' },
      ],
    },
    quiz: {
      pregunta: '¿En qué se diferencia git stash pop de git stash apply?',
      opciones: ['pop hace un commit y apply no', 'pop recupera y borra del cajón; apply recupera y lo conserva', 'No hay ninguna diferencia'],
      correcta: 1,
      porque: [
        'Ninguno de los dos crea commits.',
        'Eso es. Con apply, el cajón sigue ocupado.',
        'Sí la hay: se nota al mirar git stash list.',
      ],
    },
    guiado: {
      enunciado: 'Guarda tu trabajo a medias, corrige **aviso.txt** y recupera lo que tenías.',
      codigo: `git ___
echo "Aviso corregido" > aviso.txt
git add aviso.txt
git ___ -m "Corrige el aviso"
git stash ___`,
      huecos: [
        { ok: ['stash', 'stash push'], pista: 'La orden del cajón.' },
        { ok: ['commit'], pista: 'La orden que guarda el arreglo en la historia.' },
        { ok: ['pop'], pista: 'Recupera y vacía el cajón.' },
      ],
    },
  },

  'git-14': {
    corto: 'Copiar un commit',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: tomar una sola cereza',
        codigo: `main:         A ─────────── C'
               \\
laboratorio:    B ─── C ─── D`,
        subtitulos: [
          'cherry-pick copia un solo commit a tu rama.',
          'Como elegir una cereza sin llevarte la caja entera.',
          'Se usa para llevar un arreglo urgente sin traer lo que está sin terminar.',
        ],
      },
      {
        titulo: 'Señalar el commit',
        codigo: `git log --oneline laboratorio
# b443df0 Otra prueba        laboratorio
# 08e0115 Prueba rara        laboratorio~1
# fa48517 Corrige el total   laboratorio~2`,
        subtitulos: [
          'El nombre de la rama señala su último commit.',
          'Con ~1 es el anterior, con ~2 el de antes.',
          'También vale el identificador corto que muestra git log.',
        ],
      },
      {
        titulo: 'git cherry-pick',
        codigo: `git switch main
git cherry-pick fa48517`,
        subtitulos: [
          'Te pones en la rama que va a recibir el cambio.',
          'cherry-pick aplica ese cambio como un commit nuevo.',
          'Conserva el mensaje, pero el identificador es distinto.',
          'La rama de origen no cambia.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git merge laboratorio          # trae los 3 commits
git cherry-pick laboratorio~2  # trae solo uno`,
        subtitulos: [
          'El error más común: usar merge y traerlo todo.',
          'Otro: copiar el último cuando el bueno está más atrás.',
          'Mira git log antes de elegir.',
        ],
      },
    ],
    traza: {
      codigo: `git log --oneline laboratorio
git cherry-pick laboratorio~2
git log --oneline
git status`,
      titulo: 'Rescatar un arreglo',
      ayuda: 'Estás en main. El arreglo bueno está en la rama laboratorio.',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['rama actual', 'main'], ['commits en main', '1'], ['commits en laboratorio', '4']], s: 'b443df0 Otra prueba\n08e0115 Prueba rara\nfa48517 Corrige el total\n0fe3c7e Inicio', nota: 'Cuentas desde arriba: Corrige el total es laboratorio~2.' },
        { l: 2, m: [['rama actual', 'main'], ['commits en main', '2'], ['commits en laboratorio', '4']], s: '[main bdfae01] Corrige el total', nota: 'Git copia ese cambio sobre main.' },
        { l: 3, m: [['rama actual', 'main'], ['commits en main', '2']], s: 'bdfae01 Corrige el total\n0fe3c7e Inicio', nota: 'Mismo mensaje, identificador nuevo: es una copia.' },
        { l: 4, m: [['rama actual', 'main'], ['sin preparar', 'nada']], s: 'nothing to commit, working tree clean', nota: 'No queda nada pendiente: cherry-pick ya hizo el commit.' },
      ],
    },
    quiz: {
      pregunta: 'La rama demo tiene tres commits. ¿Cuál es demo~2?',
      opciones: ['El más nuevo', 'Los dos últimos a la vez', 'El más antiguo de esos tres'],
      correcta: 2,
      porque: [
        'El más nuevo es demo, sin número.',
        '~2 señala un solo commit, no un grupo.',
        'Eso es. Desde el último, das dos pasos atrás.',
      ],
    },
    guiado: {
      enunciado: 'La rama **demo** tiene 3 commits y solo quieres en **main** el **más antiguo** de ellos.',
      codigo: `git switch ___
git ___ demo___`,
      huecos: [
        { ok: ['main'], pista: 'La rama que recibe el cambio.' },
        { ok: ['cherry-pick'], pista: 'La orden que copia un solo commit (lleva guion).' },
        { ok: ['~2', '^^'], pista: 'Dos pasos atrás desde el último.' },
      ],
    },
  },

  'git-15': {
    corto: 'Remoto y publicar',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una copia en otro sitio',
        codigo: `tu equipo (local)   ──push──▶   remoto (GitHub)
                    ◀──pull──`,
        subtitulos: [
          'Un remoto es otra copia del repositorio, normalmente en un servidor.',
          'Ahí publicas tu trabajo para respaldarlo y compartirlo.',
          'push envía tus commits; pull trae los de los demás.',
        ],
      },
      {
        titulo: 'Registrar el remoto',
        codigo: `git remote add respaldo ../respaldo.git
git remote -v`,
        subtitulos: [
          'git remote add guarda una dirección con un apodo.',
          'Primero va el apodo y después la dirección: una URL o una carpeta.',
          'Por costumbre, el remoto principal se llama origin.',
          'git remote -v muestra los que tienes.',
        ],
      },
      {
        titulo: 'Publicar con seguimiento',
        codigo: `git push -u respaldo main
git push      # las siguientes veces basta con esto`,
        subtitulos: [
          'Después de push van el remoto y la rama.',
          '-u recuerda que tu main sigue al main de ese remoto.',
          'A eso se le llama upstream. Desde ahí, git push y git pull ya saben adónde ir.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git push
# fatal: No configured push destination.`,
        subtitulos: [
          'El error más común: hacer push sin haber registrado el remoto.',
          'Otro: publicar sin -u y que Git no sepa adónde enviar la próxima vez.',
          'En GitHub, además, necesitarás una clave SSH o un token para entrar.',
        ],
      },
    ],
    traza: {
      codigo: `git remote add respaldo ../respaldo.git
git remote -v
git push -u respaldo main
git status`,
      titulo: 'La primera publicación',
      ayuda: 'Tienes commits en main y una carpeta vecina vacía que hará de servidor.',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['remotos', 'respaldo'], ['commits publicados', '0'], ['upstream', 'ninguno']], nota: 'Solo apuntas la dirección. Todavía no se envía nada.' },
        { l: 2, m: [['remotos', 'respaldo'], ['commits publicados', '0'], ['upstream', 'ninguno']], s: 'respaldo  ../respaldo.git (fetch)\nrespaldo  ../respaldo.git (push)', nota: 'Salen dos líneas: una para traer y otra para enviar.' },
        { l: 3, m: [['remotos', 'respaldo'], ['commits publicados', '2'], ['upstream', 'respaldo/main']], s: "To ../respaldo.git\n * [new branch]      main -> main\nbranch 'main' set up to track 'respaldo/main'.", nota: 'La rama main aparece en el remoto y queda el seguimiento.' },
        { l: 4, m: [['upstream', 'respaldo/main'], ['pendiente de enviar', 'nada']], s: "Your branch is up to date with 'respaldo/main'.", nota: 'Git ya sabe comparar tu rama con la del remoto.' },
      ],
    },
    quiz: {
      pregunta: '¿Para qué sirve -u en git push -u respaldo main?',
      opciones: ['Para recordar el seguimiento y luego usar solo git push', 'Para borrar lo que haya en el remoto', 'Para subir también los archivos sin commit'],
      correcta: 0,
      porque: [
        'Eso es. Se escribe una vez por rama.',
        'No borra nada. Lo peligroso es --force.',
        'push solo envía commits, nunca cambios sin confirmar.',
      ],
    },
    guiado: {
      enunciado: 'Registra la carpeta **../copia.git** con el nombre **copia** y publica main con seguimiento.',
      codigo: `git ___ ___ copia ../copia.git
git push ___ copia main`,
      huecos: [
        { ok: ['remote'], pista: 'La orden de los remotos.' },
        { ok: ['add'], pista: 'La palabra para agregar uno.' },
        { ok: ['-u', '--set-upstream'], pista: 'La opción que deja el seguimiento: una letra.' },
      ],
    },
  },

  'git-16': {
    corto: 'Sincronizar con rebase',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la historia se bifurca',
        codigo: `remoto:  A ─── B   (tu colega)
tú:      A ─── C   (tú)`,
        subtitulos: [
          'Tú y tu colega partisteis del mismo commit.',
          'Cada uno hizo el suyo: ahora hay dos caminos.',
          'Antes de publicar el tuyo, tienes que traer el suyo.',
        ],
      },
      {
        titulo: 'merge o rebase',
        codigo: `con merge:   A ─── B ─── M
              \\         /
               C ──────┘

con rebase:  A ─── B ─── C'`,
        subtitulos: [
          'merge une los dos caminos con un commit extra.',
          'rebase quita tu commit un momento, pone el de tu colega y repone el tuyo encima.',
          'La historia queda en línea recta.',
          'Muchos equipos piden rebase para que el historial se lea fácil.',
        ],
      },
      {
        titulo: 'Traer, reponer y publicar',
        codigo: `git fetch                  # baja las novedades
git rebase respaldo/main   # repone tu commit encima

# o todo en una orden:
git pull --rebase respaldo main`,
        subtitulos: [
          'fetch mira lo que hay en el remoto sin tocar tus archivos.',
          'pull es traer e integrar.',
          'Con --rebase, pull integra reponiendo tus commits encima.',
          'Si ya configuraste el upstream, no hace falta nombrar remoto ni rama.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `git push --force   # PELIGRO: borra del remoto el trabajo de tu colega`,
        subtitulos: [
          'El error más común: forzar el push cuando Git lo rechaza.',
          'El rechazo es una protección: te falta traer cambios.',
          'Primero sincroniza y después haz un push normal.',
        ],
      },
    ],
    traza: {
      codigo: `git push respaldo main
git pull
git pull --rebase respaldo main
git log --oneline
git push respaldo main`,
      titulo: 'Del rechazo a la publicación',
      ayuda: 'Luis publicó un commit mientras tú hacías el tuyo. Tu main ya sigue a respaldo/main.',
      rotulo: ESTADO,
      pasos: [
        { l: 1, m: [['tuyos sin publicar', '1'], ['del remoto sin integrar', '1'], ['historia', 'dividida']], s: '! [rejected]        main -> main (fetch first)', nota: 'Git no deja pisar el trabajo de Luis. fetch first: primero trae.' },
        { l: 2, m: [['tuyos sin publicar', '1'], ['del remoto sin integrar', '1'], ['historia', 'dividida']], s: 'fatal: Need to specify how to reconcile divergent branches.', nota: 'Un pull a secas no sabe si quieres merge o rebase, y se detiene.' },
        { l: 3, m: [['tuyos sin publicar', '1'], ['del remoto sin integrar', '0'], ['historia', 'recta']], s: 'Successfully rebased and updated refs/heads/main.', nota: 'Entra el commit de Luis y el tuyo se repone encima.' },
        { l: 4, m: [['tuyos sin publicar', '1'], ['commits de fusión', '0']], s: 'db7faf8 Agrega el menu\n6fddc26 Luis agrega la guia\nbdfae01 Inicio', nota: 'Una sola línea, sin commit de fusión.' },
        { l: 5, m: [['tuyos sin publicar', '0'], ['historia', 'recta y compartida']], s: '6fddc26..db7faf8  main -> main', nota: 'Ahora el push entra sin forzar nada.' },
      ],
    },
    quiz: {
      pregunta: 'Git rechaza tu push porque el remoto tiene commits que tú no tienes. ¿Qué haces?',
      opciones: ['git push --force', 'Traer los cambios con rebase y volver a hacer push', 'Borrar tu commit y empezar de nuevo'],
      correcta: 1,
      porque: [
        'Eso borraría el trabajo de tu compañero en el remoto.',
        'Eso es. Integras primero y publicas después.',
        'No hace falta perder nada: rebase conserva tu commit.',
      ],
    },
    guiado: {
      enunciado: 'El **develop** del remoto **equipo** avanzó. Trae sus cambios sin commit de fusión y publica los tuyos.',
      codigo: `git ___ ___ equipo develop
git ___ equipo develop`,
      huecos: [
        { ok: ['pull'], pista: 'La orden que trae e integra.' },
        { ok: ['--rebase'], pista: 'La opción que repone tus commits encima.' },
        { ok: ['push'], pista: 'La orden que publica.' },
      ],
    },
  },
};
