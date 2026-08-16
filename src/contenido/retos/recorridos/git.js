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
};
