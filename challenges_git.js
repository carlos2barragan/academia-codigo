// Ruta de Git y control de versiones. Tus órdenes se ejecutan de verdad con git (ver runner_git.js y tests_git.js).
// Escribe una orden por línea. Además de git puedes usar: echo "texto" > archivo, echo "texto" >> archivo, touch, mkdir y rm.

const track = { id: 'git', name: 'Git y control de versiones', lang: 'bash', color: '#F05133', blurb: 'init, add, commit, ramas, merge, deshacer y trabajo con remotos.' };

const RULES = '\n\nEscribe **una orden por línea**. Puedes usar `git ...`, `echo "texto" > archivo`, `echo "texto" >> archivo` y `touch`.';
const START = '# una orden por línea\n';

const challenges = [
  {
    id: 'git-1', track: 'git', level: 1, lesson: 'l-git-basico', title: 'Tu primer repositorio',
    brief: `Estás en una carpeta vacía. Crea un repositorio, un archivo **README.md** con una línea de texto (usa echo), prepáralo y haz tu **primer commit** con un mensaje.${RULES}`,
    starter: START,
    solution: `git init\necho "# Mi proyecto" > README.md\ngit add README.md\ngit commit -m "Primer commit"\n`,
    checks: [
      [/^\s*git\s+init\b/m, 'Usas git init', 'Empieza con git init para crear el repositorio.', 2],
      [/echo\s+.+>\s*README\.md/m, 'Creas README.md', 'Crea el archivo con echo "# Mi proyecto" > README.md.'],
      [/git\s+add\s+\S+/m, 'Usas git add', 'Prepara el archivo con git add README.md.', 2],
      [/git\s+commit\s+(-\w*m|--message)\b/m, 'Haces commit con mensaje', 'Confirma con git commit -m "mensaje".', 2],
    ],
    hints: ['El orden es: init → crear archivo → add → commit.', 'git commit -m "texto" guarda lo que está en el área de preparación (staging).'],
    learn: ['Qué es un repositorio y qué hace git init', 'Las tres áreas: directorio de trabajo, staging y repositorio', 'git add y git commit'],
    search: ['git-scm.com/book/es/v2: Fundamentos de Git', '"git init add commit tutorial"'],
  },
  {
    id: 'git-2', track: 'git', level: 1, lesson: 'l-git-basico', title: 'Configurar tu identidad y un alias',
    brief: `Git firma cada commit con tu nombre y correo. Configúralos **globalmente** como **Ana Torres** y **ana@ejemplo.com**.\n\nAdemás, crea el alias **st** para que \`git st\` equivalga a \`git status\`.${RULES}`,
    starter: START,
    solution: `git config --global user.name "Ana Torres"\ngit config --global user.email "ana@ejemplo.com"\ngit config --global alias.st status\n`,
    checks: [
      [/git\s+config\s+(--global\s+)?user\.name\s+["']?Ana Torres["']?/m, 'Configuras user.name', 'Usa git config --global user.name "Ana Torres".', 2],
      [/git\s+config\s+(--global\s+)?user\.email\s+["']?ana@ejemplo\.com["']?/m, 'Configuras user.email', 'Usa git config --global user.email "ana@ejemplo.com".', 2],
      [/git\s+config\s+(--global\s+)?alias\.st\s+["']?status["']?/m, 'Creas el alias st', 'Usa git config --global alias.st status.', 2],
    ],
    hints: ['--global guarda la configuración para todos tus repositorios.', 'Un alias se guarda como la clave alias.<nombre> con el comando como valor.'],
    learn: ['git config y los niveles system / global / local', 'Por qué cada commit lleva autor y correo', 'Alias para acortar comandos'],
    search: ['"git config --global"', 'git-scm.com/book/es/v2: Configurando Git por primera vez'],
  },
  {
    id: 'git-3', track: 'git', level: 1, lesson: 'l-git-basico', title: 'Preparar solo lo que quieres commitear',
    brief: `En el repositorio ya hay un commit. Tienes **a.txt** (modificado), **b.txt** (nuevo) y **c.txt** (un borrador nuevo que todavía no quieres guardar).\n\nHaz un commit que incluya **solo a.txt y b.txt**; c.txt debe quedar sin versionar.${RULES}`,
    starter: START,
    solution: `git status\ngit add a.txt b.txt\ngit commit -m "Actualiza a y agrega b"\n`,
    checks: [
      [/git\s+add\s+(?!.*(-A|--all|\s\.(\s|$)))[^\n]*a\.txt[^\n]*b\.txt|git\s+add\s+b\.txt[^\n]*a\.txt/m, 'Preparas a.txt y b.txt por nombre', 'Añade los archivos por nombre: git add a.txt b.txt (no uses git add . porque arrastraría c.txt).', 3],
      [/git\s+commit\s+(-\w*m|--message)\b/m, 'Haces commit con mensaje', 'Confirma con git commit -m "mensaje".', 2],
    ],
    hints: ['git add . prepara TODO, incluido c.txt.', 'git status te muestra qué está preparado y qué no.'],
    learn: ['git status y qué significan sus secciones', 'Staging selectivo: commits pequeños y con sentido', 'Por qué existe el área de preparación'],
    search: ['"git add specific files"', 'git-scm.com/docs/git-status'],
  },
  {
    id: 'git-4', track: 'git', level: 1, lesson: 'l-git-historial', title: 'Quitar algo del área de preparación',
    brief: `Por error preparaste **a.txt** y **b.txt** con \`git add -A\`. Solo querías commitear **a.txt**.\n\nSaca **b.txt** del staging **sin perder sus cambios** y haz el commit solo con a.txt.${RULES}`,
    starter: START,
    solution: `git restore --staged b.txt\ngit commit -m "Actualiza a.txt"\n`,
    checks: [
      [/git\s+(restore\s+--staged|reset(\s+HEAD)?\s+(--\s+)?)\s*b\.txt|git\s+restore\s+-S\s+b\.txt|git\s+rm\s+--cached\s+b\.txt/m, 'Sacas b.txt del staging', 'Usa git restore --staged b.txt (sin --staged descartarías los cambios).', 3],
      [/git\s+commit\s+(-\w*m|--message)\b/m, 'Haces commit con mensaje', 'Confirma con git commit -m "mensaje".', 2],
      [/^(?!.*git\s+(checkout\s+--|restore\s+b\.txt|reset\s+--hard)).*$/s, 'No descartas el trabajo', 'No uses reset --hard ni restore sin --staged: borrarías los cambios de b.txt.'],
    ],
    hints: ['git restore --staged <archivo> hace lo contrario de git add.', 'Sin --staged, git restore descarta los cambios del archivo: ¡cuidado!'],
    learn: ['git restore --staged vs git restore', 'Diferencia entre deshacer el staging y deshacer los cambios', 'git reset HEAD <archivo> (forma antigua)'],
    search: ['"git unstage file"', 'git-scm.com/docs/git-restore'],
  },
  {
    id: 'git-5', track: 'git', level: 1, lesson: 'l-git-historial', title: 'Ignorar archivos con .gitignore',
    brief: `En el proyecto hay **debug.log**, **error.log**, la carpeta **node_modules/** y **app.py**. Nada de eso (excepto app.py) debe subirse.\n\nCrea un **.gitignore** que ignore los archivos \`*.log\` y la carpeta \`node_modules/\`. Después prepara todo con \`git add .\` y haz un commit. Solo deben quedar versionados .gitignore, README.md y app.py.${RULES}`,
    starter: START,
    solution: `echo "*.log" > .gitignore\necho "node_modules/" >> .gitignore\ngit add .\ngit commit -m "Agrega app y .gitignore"\n`,
    checks: [
      [/echo\s+["']?\*\.log["']?\s*>>?\s*\.gitignore/m, 'Ignoras *.log', 'Escribe *.log en el .gitignore.', 2],
      [/echo\s+["']?\/?node_modules\/?["']?\s*>>?\s*\.gitignore/m, 'Ignoras node_modules/', 'Escribe node_modules/ en el .gitignore.', 2],
      [/git\s+add\s+(\.|-A|--all)/m, 'Preparas con git add .', 'Prepara todo con git add .', 1],
      [/git\s+commit\s+(-\w*m|--message)\b/m, 'Haces commit con mensaje', 'Confirma con git commit -m "mensaje".', 2],
    ],
    hints: ['Crea el .gitignore ANTES de git add .', 'Usa > para la primera línea y >> para añadir las siguientes (> sobrescribe).'],
    learn: ['.gitignore: patrones, carpetas y negaciones', 'Por qué nunca se suben secretos ni dependencias', 'git check-ignore para depurar patrones'],
    search: ['gitignore.io', 'git-scm.com/docs/gitignore', '"git ignore already tracked file"'],
  },

  // ───────────── Nivel 2: ramas, fusiones y deshacer ─────────────
  {
    id: 'git-6', track: 'git', level: 2, lesson: 'l-git-ramas', title: 'Trabajar en una rama',
    brief: `Estás en **main** con un commit. Crea la rama **feature/login** y **cámbiate a ella**. Ahí crea **login.html** (con echo), prepáralo y haz commit.\n\nAl terminar, main no debe haber cambiado.${RULES}`,
    starter: START,
    solution: `git switch -c feature/login\necho "<h1>Login</h1>" > login.html\ngit add login.html\ngit commit -m "Agrega pagina de login"\n`,
    checks: [
      [/git\s+(switch\s+-c|checkout\s+-b|branch\s+feature\/login)/m, 'Creas la rama feature/login', 'Crea y cambia con git switch -c feature/login.', 3],
      [/git\s+add\s+\S+/m, 'Usas git add', 'Prepara login.html con git add.'],
      [/git\s+commit\s+(-\w*m|--message)\b/m, 'Haces commit con mensaje', 'Confirma con git commit -m "mensaje".', 2],
    ],
    hints: ['git switch -c <nombre> crea la rama y se cambia a ella.', 'Si usas git branch <nombre> solo la creas: te falta git switch <nombre>.'],
    learn: ['Qué es una rama: un puntero a un commit', 'git branch, git switch y git checkout -b', 'Por qué se trabaja en ramas y no directo en main'],
    search: ['learngitbranching.js.org', 'git-scm.com/book/es/v2: Ramificaciones en Git'],
  },
  {
    id: 'git-7', track: 'git', level: 2, lesson: 'l-git-ramas', title: 'Fusionar una rama con un commit de merge',
    brief: `La rama **feature** tiene 2 commits nuevos y tú estás en **main**.\n\nFusiona **feature** en main **forzando un commit de fusión** (que no sea un simple avance rápido), para que la historia deje constancia de la rama. No borres la rama feature.${RULES}`,
    starter: START,
    solution: `git merge --no-ff feature -m "Fusiona feature"\n`,
    checks: [
      [/git\s+merge\b/m, 'Usas git merge', 'Fusiona con git merge feature.', 2],
      [/--no-ff/, 'Fuerzas el commit de fusión', 'Añade --no-ff para crear siempre un commit de merge.', 3],
      [/^(?!.*git\s+branch\s+-[dD]).*$/s, 'No borras la rama', 'Deja la rama feature intacta.'],
    ],
    hints: ['Si main no avanzó, git merge hace "fast-forward" y no crea commit de fusión.', '--no-ff = no fast-forward.'],
    learn: ['Fast-forward vs merge commit', 'git merge --no-ff', 'Cómo leer un historial con fusiones (git log --graph --oneline)'],
    search: ['"git merge no-ff vs fast-forward"', 'git-scm.com/docs/git-merge'],
  },
  {
    id: 'git-8', track: 'git', level: 2, lesson: 'l-git-deshacer', title: 'Corregir el último commit (amend)',
    brief: `Acabas de commitear "Agrega pagina de inicio" y te olvidaste de **styles.css** (ya existe, sin versionar). Además el mensaje no tiene tilde ni dice nada de los estilos.\n\n**Mete styles.css en ese mismo commit** y cambia el mensaje a "Agrega página de inicio con estilos" **sin crear un commit nuevo**.${RULES}`,
    starter: START,
    solution: `git add styles.css\ngit commit --amend -m "Agrega página de inicio con estilos"\n`,
    checks: [
      [/git\s+add\s+(styles\.css|\.|-A)/m, 'Preparas styles.css', 'Prepara el archivo con git add styles.css.', 2],
      [/git\s+commit\s+[^\n]*--amend/m, 'Usas --amend', 'Reescribe el último commit con git commit --amend.', 3],
      [/estilos/i, 'Mensaje con "estilos"', 'Usa -m "Agrega página de inicio con estilos".'],
    ],
    hints: ['Primero git add del archivo olvidado, luego git commit --amend.', '--amend reemplaza el último commit; úsalo solo si aún no lo has publicado.'],
    learn: ['git commit --amend', 'Por qué amend reescribe la historia (cambia el hash)', 'Cuándo NO usarlo: commits ya publicados'],
    search: ['"git commit amend"', 'git-scm.com/book/es/v2: Deshacer cosas'],
  },
  {
    id: 'git-9', track: 'git', level: 2, lesson: 'l-git-deshacer', title: 'Deshacer un commit ya publicado (revert)',
    brief: `El último commit **"Rompe el precio"** puso el precio en -999 y **ya está publicado** en la rama compartida, así que no puedes reescribir la historia.\n\nDeshaz su efecto creando un **commit nuevo que lo revierta**. El commit malo debe seguir en el historial.${RULES}`,
    starter: START,
    solution: `git revert HEAD --no-edit\n`,
    checks: [
      [/git\s+revert\b/m, 'Usas git revert', 'Usa git revert HEAD para crear el commit inverso.', 4],
      [/^(?!.*git\s+reset\s+--hard).*$/s, 'No reescribes la historia', 'reset --hard borraría el commit: en ramas compartidas se usa revert.', 2],
    ],
    hints: ['git revert <commit> crea un commit nuevo que aplica lo contrario.', '--no-edit usa el mensaje por defecto sin abrir el editor.'],
    learn: ['revert (seguro, añade un commit) vs reset (reescribe)', 'Regla de oro: nunca reescribir historia compartida', 'HEAD, HEAD~1 y cómo referirse a commits'],
    search: ['"git revert vs reset"', 'git-scm.com/docs/git-revert'],
  },
  {
    id: 'git-10', track: 'git', level: 2, lesson: 'l-git-flujo', title: 'Etiquetar una versión',
    brief: `El proyecto está listo para publicar la primera versión. Crea una **etiqueta anotada** llamada **v1.0.0** sobre el último commit, con el mensaje "Primera versión".${RULES}`,
    starter: START,
    solution: `git tag -a v1.0.0 -m "Primera versión"\n`,
    checks: [
      [/git\s+tag\b/m, 'Usas git tag', 'Crea la etiqueta con git tag.', 2],
      [/v1\.0\.0/, 'Se llama v1.0.0', 'El nombre de la etiqueta debe ser v1.0.0.', 2],
      [/-a\b|--annotate|-m\b/, 'Es anotada', 'Añade -a y -m "mensaje" para que sea anotada.', 2],
    ],
    hints: ['Una etiqueta ligera es solo un nombre; la anotada guarda autor, fecha y mensaje.', 'git tag -a <nombre> -m "mensaje"'],
    learn: ['Etiquetas ligeras vs anotadas', 'Versionado semántico (MAJOR.MINOR.PATCH)', 'git push --tags para publicarlas'],
    search: ['semver.org', 'git-scm.com/book/es/v2: Etiquetado'],
  },

  // ───────────── Nivel 3: conflictos, historia y equipos ─────────────
  {
    id: 'git-11', track: 'git', level: 3, lesson: 'l-git-ramas', title: 'Resolver un conflicto de merge',
    brief: `Estás en **main** y la rama **rama** cambió la misma línea de **config.txt** que main (\`modo=main\` contra \`modo=rama\`). El archivo tiene dos líneas: \`modo=...\` y \`puerto=80\`.\n\nFusiona **rama** en main (habrá conflicto), resuélvelo dejando **config.txt** exactamente así:\n\n- modo=final\n- puerto=80\n\nY termina la fusión con un commit.${RULES}`,
    starter: START,
    solution: `git merge rama\necho "modo=final" > config.txt\necho "puerto=80" >> config.txt\ngit add config.txt\ngit commit -m "Resuelve conflicto de config"\n`,
    checks: [
      [/git\s+merge\s+rama/m, 'Fusionas rama', 'Empieza con git merge rama.', 2],
      [/echo\s+["']?modo=final["']?\s*>\s*config\.txt/m, 'Reescribes config.txt', 'Reescribe el archivo con echo "modo=final" > config.txt (así desaparecen las marcas del conflicto).', 2],
      [/git\s+add\s+config\.txt|git\s+add\s+(\.|-A)/m, 'Marcas el conflicto como resuelto', 'Tras editar, git add config.txt marca el conflicto como resuelto.', 2],
      [/git\s+commit\b/m, 'Terminas con git commit', 'Confirma la fusión con git commit.', 2],
    ],
    hints: ['Un conflicto deja marcas <<<<<<< ======= >>>>>>> en el archivo; tú decides el contenido final.', 'Después de arreglar el archivo: git add y git commit para cerrar el merge.'],
    learn: ['Por qué ocurren los conflictos', 'Cómo leer las marcas <<<<<<< ======= >>>>>>>', 'git merge --abort para cancelar'],
    search: ['"git resolve merge conflicts"', 'git-scm.com/book/es/v2: Fusiones básicas'],
  },
  {
    id: 'git-12', track: 'git', level: 3, lesson: 'l-git-deshacer', title: 'Juntar commits sucios en uno (squash)',
    brief: `Tienes 3 commits locales "wip" (trabajo en progreso) encima del commit **Inicio**. Aún no los has publicado.\n\nConviértelos en **un solo commit** limpio llamado "Agrega módulos b y c", **sin perder nada de trabajo**. Sin rebase interactivo: usa reset.${RULES}`,
    starter: START,
    solution: `git reset --soft HEAD~3\ngit commit -m "Agrega módulos b y c"\n`,
    checks: [
      [/git\s+reset\s+--soft\s+(HEAD~3|HEAD\^\^\^|[0-9a-f]{7,40})/m, 'reset --soft HEAD~3', 'git reset --soft HEAD~3 retrocede 3 commits pero deja los cambios preparados.', 4],
      [/git\s+commit\s+(-\w*m|--message)\b/m, 'Haces un commit nuevo', 'Confirma con git commit -m "mensaje".', 2],
      [/^(?!.*--hard).*$/s, 'No usas --hard', '--hard borraría el trabajo.'],
    ],
    hints: ['--soft mueve la rama pero conserva los cambios en el staging.', 'HEAD~3 significa "3 commits antes del actual".'],
    learn: ['reset --soft / --mixed / --hard', 'Squash para tener una historia limpia', 'git rebase -i (la versión interactiva)'],
    search: ['"git squash commits"', 'git-scm.com/docs/git-reset', '"git reset soft mixed hard"'],
  },
  {
    id: 'git-13', track: 'git', level: 3, lesson: 'l-git-deshacer', title: 'Guardar trabajo a medias (stash)',
    brief: `Tienes cambios sin terminar en **app.txt** y de pronto hay un **bug urgente**. No quieres commitear el trabajo a medias.\n\n1. Guarda tus cambios temporalmente con **stash**.\n2. Crea **hotfix.txt** (con echo), prepáralo y haz commit del arreglo.\n3. **Recupera** tu trabajo guardado.\n\nAl final app.txt debe seguir modificado (sin commitear) y el stash vacío.${RULES}`,
    starter: START,
    solution: `git stash\necho "arreglo urgente" > hotfix.txt\ngit add hotfix.txt\ngit commit -m "Hotfix urgente"\ngit stash pop\n`,
    checks: [
      [/git\s+stash(\s+(push|save)\b|\s*$)/m, 'Guardas con git stash', 'Guarda tu trabajo con git stash.', 2],
      [/git\s+commit\s+(-\w*m|--message)\b/m, 'Haces commit del arreglo', 'Confirma el hotfix con git commit -m.', 2],
      [/git\s+stash\s+(pop|apply)/m, 'Recuperas con stash pop', 'Devuelve tu trabajo con git stash pop.', 3],
    ],
    hints: ['El orden importa: stash → arreglo → stash pop.', 'stash pop recupera y borra el stash; apply recupera pero lo conserva.'],
    learn: ['git stash, stash list, stash pop y stash apply', 'Cambiar de contexto sin commits a medias', 'stash -u para incluir archivos nuevos'],
    search: ['"git stash tutorial"', 'git-scm.com/book/es/v2: Guardado rápido y limpieza'],
  },
  {
    id: 'git-14', track: 'git', level: 3, lesson: 'l-git-deshacer', title: 'Copiar un solo commit (cherry-pick)',
    brief: `La rama **experimento** tiene 3 commits. Solo el del medio, **"Arregla bug de suma"** (es \`experimento~1\`), lo necesitas en **main**; los otros dos son ideas sin terminar.\n\nEstando en main, trae **solo ese commit**.${RULES}`,
    starter: START,
    solution: `git cherry-pick experimento~1\n`,
    checks: [
      [/git\s+cherry-pick\b/m, 'Usas cherry-pick', 'Copia un commit concreto con git cherry-pick.', 4],
      [/experimento~1|experimento\^|[0-9a-f]{7,40}/, 'Eliges el commit correcto', 'Indica el commit: experimento~1.', 2],
      [/^(?!.*git\s+merge).*$/s, 'No fusionas la rama', 'merge traería los 3 commits; cherry-pick copia solo uno.'],
    ],
    hints: ['experimento~1 es el penúltimo commit de esa rama.', 'cherry-pick crea un commit nuevo con el mismo cambio y mensaje.'],
    learn: ['git cherry-pick', 'Cuándo usarlo: hotfixes y backports', 'Por qué el hash cambia al copiarlo'],
    search: ['"git cherry-pick example"', 'git-scm.com/docs/git-cherry-pick'],
  },
  {
    id: 'git-15', track: 'git', level: 3, lesson: 'l-git-remotos', title: 'Conectar un remoto y publicar',
    brief: `Tu repositorio local tiene 2 commits en **main**. El remoto vacío está en la carpeta hermana \`../origin.git\` (en la vida real sería una URL de GitHub).\n\nRegístralo con el nombre **origin** y **publica main** dejando configurado el seguimiento (upstream) para que luego baste con \`git push\` / \`git pull\`.${RULES}`,
    starter: START,
    solution: `git remote add origin ../origin.git\ngit push -u origin main\n`,
    checks: [
      [/git\s+remote\s+add\s+origin\s+\S+/m, 'Agregas el remoto origin', 'Usa git remote add origin ../origin.git.', 3],
      [/git\s+push\b/m, 'Haces push', 'Publica con git push.', 2],
      [/git\s+push\s+[^\n]*(-u|--set-upstream)/m, 'Configuras upstream (-u)', 'Añade -u: git push -u origin main.', 3],
    ],
    hints: ['Primero git remote add, luego git push.', '-u (--set-upstream) recuerda que main sigue a origin/main.'],
    learn: ['Qué es un remoto y qué significa "origin"', 'git remote -v, git push, git fetch', 'Upstream y ramas de seguimiento'],
    search: ['"git remote add origin"', 'docs.github.com: Acerca de los remotos', 'git-scm.com/book/es/v2: Trabajar con remotos'],
  },
  {
    id: 'git-16', track: 'git', level: 3, lesson: 'l-git-remotos', title: 'Sincronizar con tu equipo (pull --rebase)',
    brief: `Tu colega publicó un commit en origin/main mientras tú hacías el tuyo localmente: la historia **divergió**. Un \`git pull\` simple fallará porque Git no sabe cómo reconciliar.\n\nSincroniza con **rebase** para mantener la historia **lineal** (sin commit de merge) y luego **publica** tu trabajo.${RULES}`,
    starter: START,
    solution: `git pull --rebase\ngit push\n`,
    checks: [
      [/git\s+pull\s+[^\n]*--rebase|git\s+rebase\s+origin\/main/m, 'Sincronizas con rebase', 'Usa git pull --rebase para poner tu commit encima del de tu colega.', 4],
      [/git\s+push\b/m, 'Publicas con push', 'Termina con git push.', 2],
      [/^(?!.*push\s+[^\n]*(--force|-f\b)).*$/s, 'No fuerzas el push', 'Nunca uses --force para resolver esto: sobrescribirías el trabajo de otros.', 2],
    ],
    hints: ['git fetch + git rebase origin/main hace lo mismo que pull --rebase.', 'Con rebase tus commits se "reponen" encima de los nuevos del remoto.'],
    learn: ['fetch vs pull', 'merge vs rebase al integrar cambios', 'Por qué nunca se hace push --force en ramas compartidas'],
    search: ['"git pull rebase vs merge"', 'git-scm.com/book/es/v2: Rebase', 'learngitbranching.js.org'],
  },
];

module.exports = { track, challenges };
