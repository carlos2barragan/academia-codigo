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
};
