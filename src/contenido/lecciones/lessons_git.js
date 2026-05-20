// Tutoriales de Git y control de versiones. Se agregan a lessons.js.
// `cuerpo` admite: "## título", párrafos, listas con "- ", **negrita**, `código` y bloques ~~~ ... ~~~.

const grupos = [
  { id: 'git', nombre: 'Git y control de versiones', texto: 'La herramienta que usa todo equipo de software: guardar la historia de tu código, probar ideas sin miedo y trabajar con otras personas.' },
];

const lecciones = [
  {
    id: 'l-git-basico', grupo: 'git', min: 12, titulo: 'Git desde cero: init, add y commit',
    resumen: 'Qué problema resuelve el control de versiones y el flujo de tres áreas que explica casi todo en Git.',
    cuerpo: `Sin control de versiones acabas con carpetas como \`proyecto_final\`, \`proyecto_final2\` y \`proyecto_final_AHORA_SI\`. **Git** guarda la historia completa de tu proyecto: qué cambió, cuándo, quién y por qué. Puedes volver a cualquier punto, probar ideas sin miedo y trabajar con otras personas sin pisarse.

## Las tres áreas (la idea más importante)
- **Directorio de trabajo**: los archivos tal como los ves y editas.
- **Área de preparación (staging)**: la "bandeja" donde eliges QUÉ cambios irán en el próximo commit.
- **Repositorio**: la historia guardada, formada por commits.

~~~
editas  →  git add  →  git commit
trabajo    staging      repositorio
~~~

Un **commit** es una foto del proyecto con autor, fecha y mensaje. Cada commit apunta al anterior, y así se forma la historia.

## Los primeros comandos
~~~
git init                      # convierte la carpeta en un repositorio
git status                    # qué cambió y qué está preparado
git add archivo.txt           # prepara un archivo
git add .                     # prepara todo lo que cambió
git commit -m "Mensaje claro" # guarda la foto
~~~

## Configura tu identidad una sola vez
Cada commit lleva tu nombre y correo:

~~~
git config --global user.name "Ana Torres"
git config --global user.email "ana@ejemplo.com"
git config --global init.defaultBranch main
~~~

Con \`--global\` se aplica a todos tus repositorios; sin él, solo al actual (nivel local). También puedes crear atajos: \`git config --global alias.st status\` y luego usar \`git st\`.

## ¿Por qué existe el staging?
Porque a veces editaste 5 archivos pero son dos cambios distintos. Con \`git add\` eliges qué va en cada commit y así cada uno cuenta **una sola cosa**. Esa es la base de una buena historia.

## Errores típicos
- Olvidar \`git add\` y preguntarse por qué el commit salió vacío.
- Usar \`git add .\` sin mirar \`git status\` y subir archivos que no querías.
- Mensajes como "cambios" o "arreglos": no dicen nada dentro de 3 meses.`,
    clave: ['Tres áreas: trabajo → staging → repositorio.', 'git status es tu brújula: úsalo antes y después de cada paso.', 'Un commit = una idea completa, con mensaje claro.'],
    practica: ['git-1', 'git-2', 'git-3'],
  },
  {
    id: 'l-git-historial', grupo: 'git', min: 11, titulo: 'Ver el historial, ignorar archivos y escribir buenos commits',
    resumen: 'git log y git diff para entender qué pasó, .gitignore para no subir basura y cómo escribir mensajes útiles.',
    cuerpo: `Un repositorio vale por su historia, así que hay que saber leerla.

## Leer la historia
~~~
git log                  # todos los commits, el más reciente primero
git log --oneline        # una línea por commit
git log --oneline --graph --all   # con ramas dibujadas
git show abc1234         # qué cambió en un commit concreto
git blame archivo.py     # quién escribió cada línea
~~~

## Ver qué cambió
~~~
git diff                 # cambios sin preparar
git diff --staged        # cambios preparados (lo que irá al commit)
git diff main..feature   # diferencias entre dos ramas
~~~

## Quitar algo del staging
Si preparaste de más:

~~~
git restore --staged archivo.txt   # lo saca del staging, conserva tus cambios
git restore archivo.txt            # PELIGRO: descarta los cambios del archivo
~~~

Fíjate en la diferencia: con \`--staged\` solo deshaces el \`git add\`; sin él **pierdes el trabajo**.

## .gitignore: lo que nunca se versiona
Hay cosas que no deben estar en el repositorio: dependencias (\`node_modules/\`), archivos generados, logs y, sobre todo, **secretos** (\`.env\`, claves). Se listan en un archivo \`.gitignore\`:

~~~
*.log
node_modules/
.env
dist/
~~~

- Un patrón con \`*\` coincide con cualquier nombre.
- Terminar en \`/\` indica una carpeta.
- Si un archivo ya estaba versionado, ignorarlo no lo quita: hay que ejecutar \`git rm --cached archivo\`.
- \`git check-ignore -v archivo\` te dice qué regla lo ignora.

## Buenos mensajes de commit
- Primera línea de ~50 caracteres, en imperativo: "Agrega validación de correo", no "agregué cosas".
- Explica el **porqué**, no solo el qué, si no es obvio.
- Un commit = un cambio lógico. Si necesitas escribir "y" en el mensaje, probablemente son dos commits.

## Secreto subido por error
Si subes una clave a un repositorio, **cámbiala de inmediato**: borrarla en otro commit no sirve, queda en la historia.`,
    clave: ['git log, show y diff responden "qué pasó".', 'git restore --staged conserva tu trabajo; git restore sin --staged lo borra.', '.gitignore antes del primer git add; nunca subas secretos.'],
    practica: ['git-4', 'git-5'],
  },
  {
    id: 'l-git-ramas', grupo: 'git', min: 13, titulo: 'Ramas, merge y conflictos',
    resumen: 'Trabajar en paralelo sin romper main: crear ramas, fusionarlas y resolver conflictos sin pánico.',
    cuerpo: `Una **rama** es simplemente un puntero móvil a un commit. Crearla es casi gratis, y por eso en Git se usan ramas para todo: cada funcionalidad, cada arreglo.

## Comandos de ramas
~~~
git branch                       # lista las ramas
git switch -c feature/login      # crea la rama y se cambia a ella
git switch main                  # volver a main
git branch -d feature/login      # borra una rama ya fusionada
~~~

(\`git checkout\` hace lo mismo, pero hace demasiadas cosas; \`switch\` y \`restore\` son más claros.)

## Fusionar: git merge
Estás en la rama que RECIBE los cambios:

~~~
git switch main
git merge feature/login
~~~

Hay dos resultados posibles:
- **Fast-forward**: si main no avanzó, Git solo mueve el puntero. Historia lineal, sin commit extra.
- **Commit de fusión**: si ambas ramas avanzaron, Git crea un commit con **dos padres**. Con \`--no-ff\` lo fuerzas aunque se pudiera avanzar rápido, y así la historia recuerda que existió una rama.

## Conflictos
Si dos ramas cambiaron **las mismas líneas**, Git no puede decidir y se detiene:

~~~
<<<<<<< HEAD
modo=main
=======
modo=rama
>>>>>>> rama
~~~

Lo de arriba es tu versión; lo de abajo, la otra. Proceso para resolver:

- Abre el archivo y deja el contenido final correcto (borra las tres marcas).
- \`git add archivo\` para marcarlo como resuelto.
- \`git commit\` para terminar la fusión.
- Si te asustas: \`git merge --abort\` vuelve al estado anterior.

## Cómo evitar sufrir
- Ramas cortas: integra a menudo.
- Trae main a tu rama con frecuencia para resolver diferencias pequeñas.
- Hablar con tu equipo: dos personas editando el mismo archivo es el origen de casi todos los conflictos.`,
    clave: ['Una rama es un puntero: crearla no cuesta nada.', 'Fast-forward no crea commit; --no-ff siempre deja uno de fusión.', 'Un conflicto se resuelve editando, git add y git commit.'],
    practica: ['git-6', 'git-7', 'git-11'],
  },
  {
    id: 'l-git-deshacer', grupo: 'git', min: 14, titulo: 'Deshacer cosas sin miedo: amend, revert, reset, stash',
    resumen: 'Cada situación tiene su herramienta: corregir el último commit, revertir uno publicado, limpiar la historia local y guardar trabajo a medias.',
    cuerpo: `El superpoder de Git es que casi todo se puede deshacer. La clave es elegir la herramienta correcta según **si ya publicaste o no**.

## Regla de oro
> Lo que solo existe en tu máquina puedes reescribirlo. Lo que ya está en el remoto y otras personas pueden haber bajado, **no**: se corrige con commits nuevos.

## Corregir el último commit: amend
Olvidaste un archivo o el mensaje tiene un error:

~~~
git add archivo_olvidado.txt
git commit --amend -m "Mensaje corregido"
~~~

Esto **reemplaza** el último commit (su hash cambia). Úsalo solo antes de publicarlo.

## Deshacer un commit publicado: revert
~~~
git revert HEAD            # crea un commit que anula al último
git revert abc1234         # anula uno concreto
~~~

La historia no se toca: se añade un commit inverso. Es la forma segura en ramas compartidas.

## Mover la rama atrás: reset
~~~
git reset --soft HEAD~1    # deshace el commit, cambios quedan preparados
git reset --mixed HEAD~1   # deshace el commit, cambios sin preparar (por defecto)
git reset --hard HEAD~1    # deshace el commit Y BORRA los cambios
~~~

\`HEAD~1\` significa "un commit antes". Usos comunes:

- \`--soft HEAD~3\` + \`git commit\`: junta 3 commits en uno (**squash**).
- \`--hard\`: solo cuando de verdad quieres tirar el trabajo.

## Guardar trabajo a medias: stash
Tienes cambios a medias y surge algo urgente:

~~~
git stash            # guarda los cambios y deja el directorio limpio
# ...haces el arreglo urgente y lo commiteas...
git stash pop        # recupera lo guardado
git stash list       # ver lo que hay guardado
~~~

## Copiar un solo commit: cherry-pick
~~~
git cherry-pick abc1234          # copia ese commit a la rama actual
git cherry-pick experimento~1    # el penúltimo commit de otra rama
~~~

Útil para llevar un arreglo concreto sin traer toda la rama.

## La red de seguridad: reflog
Si hiciste un reset que no debías, Git guarda un diario de adónde apuntó HEAD:

~~~
git reflog
git reset --hard HEAD@{2}    # volver a un estado anterior
~~~

Un commit casi nunca se pierde de verdad mientras esté en el reflog (unas semanas).

## Resumen: ¿qué uso?
- Último commit mal, sin publicar → \`commit --amend\`.
- Commit malo, ya publicado → \`revert\`.
- Limpiar commits locales → \`reset --soft\` o \`--mixed\`.
- Trabajo a medias, cambio de contexto → \`stash\`.
- Un solo commit de otra rama → \`cherry-pick\`.`,
    clave: ['Antes de deshacer: ¿ya lo publiqué?', 'revert añade un commit; reset reescribe la historia.', 'reflog casi siempre te salva si te equivocas.'],
    practica: ['git-8', 'git-9', 'git-12', 'git-13', 'git-14'],
  },
  {
    id: 'l-git-remotos', grupo: 'git', min: 13, titulo: 'Remotos y trabajo en equipo: GitHub, push y pull',
    resumen: 'Cómo se comparte el código: clone, push, fetch, pull, rebase y el flujo de pull requests.',
    cuerpo: `Hasta ahora todo era local. Un **remoto** es otra copia del repositorio en un servidor (GitHub, GitLab, Bitbucket...). Por convención se llama **origin**.

## Obtener y conectar
~~~
git clone https://github.com/usuario/proyecto.git   # copia un repositorio completo
git remote add origin <url>      # conectar un repositorio local con un remoto
git remote -v                    # ver los remotos configurados
~~~

## Publicar y traer
~~~
git push -u origin main    # sube main y recuerda el seguimiento (upstream)
git push                   # después del -u basta con esto

git fetch                  # baja novedades SIN tocar tu trabajo
git pull                   # fetch + integrar en tu rama
~~~

\`origin/main\` es tu **copia local de lo que hay en el remoto**; se actualiza con \`fetch\`. Comparar \`main\` con \`origin/main\` te dice si vas por delante o por detrás.

## Cuando la historia diverge
Tú hiciste un commit y tu colega publicó otro. Ahora hay dos historias y \`git pull\` te preguntará cómo reconciliarlas:

- **merge**: crea un commit de fusión. Conserva toda la historia tal cual pasó.
- **rebase**: "reubica" tus commits encima de los nuevos. La historia queda **lineal**:

~~~
git pull --rebase
git push
~~~

## La regla que no se rompe
**Nunca hagas \`git push --force\` a una rama compartida**: borras el trabajo de los demás. Si necesitas forzar tras reescribir tus propios commits, usa \`--force-with-lease\`, que se niega si alguien subió algo en medio.

## Flujo con GitHub (pull requests)
- \`git switch -c feature/mi-cambio\` desde un main actualizado.
- Commits pequeños y claros.
- \`git push -u origin feature/mi-cambio\`.
- Abres un **pull request** en GitHub: tu equipo revisa, comenta y aprueba.
- Se fusiona a main y se borra la rama.

## Autenticación
GitHub ya no acepta contraseña en \`git push\`: se usa una clave **SSH** o un **token personal**, o el gestor de credenciales de Git.`,
    clave: ['origin es solo un nombre; push -u deja el seguimiento configurado.', 'fetch mira, pull integra.', 'Nunca --force en ramas compartidas.'],
    practica: ['git-15', 'git-16'],
  },
  {
    id: 'l-git-flujo', grupo: 'git', min: 10, titulo: 'Flujos de trabajo, etiquetas y chuleta final',
    resumen: 'Cómo se organizan los equipos reales, cómo versionar lanzamientos y todos los comandos esenciales en una página.',
    cuerpo: `## Flujos de trabajo habituales
- **Trunk-based / GitHub Flow**: main siempre desplegable; cada cambio en una rama corta con pull request. El más simple y usado.
- **Git Flow**: ramas permanentes \`develop\` y \`release\` además de main. Más pesado; útil con lanzamientos planificados.

Convenciones de nombres de rama: \`feature/login\`, \`fix/carrito-vacio\`, \`docs/readme\`.

## Etiquetas: versionar lanzamientos
Una etiqueta marca un commit como importante (una versión):

~~~
git tag -a v1.0.0 -m "Primera versión"
git tag                    # listar
git push --tags            # publicarlas
~~~

Se suele usar **versionado semántico**: \`MAJOR.MINOR.PATCH\`. Sube PATCH por arreglos, MINOR por funciones nuevas compatibles y MAJOR por cambios que rompen compatibilidad.

## Hábitos de un buen desarrollador con Git
- Haz \`git status\` constantemente.
- Commits pequeños y frecuentes.
- Actualiza tu rama antes de empezar y antes de abrir el PR.
- Revisa \`git diff --staged\` antes de cada commit.
- Nunca subas secretos; usa .gitignore y variables de entorno.

## Chuleta
~~~
Empezar     git init | git clone <url>
Estado      git status | git diff | git diff --staged
Guardar     git add <archivo> | git commit -m "msg"
Historia    git log --oneline --graph | git show <commit>
Ramas       git switch -c <rama> | git switch <rama> | git branch -d <rama>
Fusionar    git merge <rama> | git merge --abort
Deshacer    git restore --staged <f> | git commit --amend | git revert <c>
            git reset --soft|--mixed|--hard HEAD~n | git reflog
Guardar     git stash | git stash pop
Copiar      git cherry-pick <commit>
Remotos     git remote add origin <url> | git push -u origin main
            git fetch | git pull --rebase | git push
Etiquetas   git tag -a v1.0.0 -m "msg" | git push --tags
~~~

## Para seguir
- Practica de forma visual en learngitbranching.js.org.
- Lee el libro oficial gratuito: git-scm.com/book/es/v2.
- Usa Git en TODOS tus proyectos desde hoy: la práctica diaria es lo que lo vuelve natural.`,
    clave: ['GitHub Flow: ramas cortas + pull requests.', 'Las etiquetas marcan versiones; usa semver.', 'Git se aprende con uso diario, no leyendo.'],
    practica: ['git-10'],
  },
];

module.exports = { grupos, lecciones };
