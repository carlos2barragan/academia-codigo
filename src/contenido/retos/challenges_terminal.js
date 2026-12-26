// Ruta de la terminal. Tus órdenes se ejecutan en una terminal simulada, con un disco en memoria
// (ver terminal_simulada.js y tests_terminal.js). El último reto es de PowerShell y se corrige leyéndolo.

const track = {
  id: 'terminal', name: 'La terminal', lang: 'bash', color: '#3FB950',
  blurb: 'Moverte por carpetas, buscar, unir comandos, permisos, scripts y PowerShell.',
  levels: { 1: 'Moverte y crear', 2: 'Leer y buscar', 3: 'Unir comandos y permisos', 4: 'Automatizar y PowerShell' },
};

const RULES = '\n\nEscribe **una orden por línea**. Empiezas en tu carpeta personal (**~**). Es una terminal de práctica: no toca los archivos de tu ordenador, y al corregir verás lo que saldría en la pantalla.';
const START = '# una orden por línea\n';

const challenges = [
  // ── Módulo 1: moverte y crear ──
  {
    id: 'term-1', track: 'terminal', level: 1, lesson: 'l-term-moverte', title: '¿Dónde estoy y qué hay aquí?',
    brief: `Acabas de entrar en el ordenador de un proyecto. Dentro de tu carpeta personal hay una carpeta **proyectos**, y dentro de ella, **tienda**.\n\n1. Entra en **proyectos/tienda**.\n2. Muestra la **ruta completa** de la carpeta donde estás.\n3. Lista **todo** lo que hay, con los **detalles** (permisos y tamaño) y también los archivos **ocultos**.${RULES}`,
    starter: START,
    solution: `cd proyectos/tienda\npwd\nls -la\n`,
    checks: [
      [/^\s*cd\s+\S+/m, 'Usas cd para entrar', 'Entra en la carpeta con cd y su ruta.', 2],
      [/^\s*pwd\b/m, 'Usas pwd', 'pwd muestra la ruta completa de la carpeta actual.', 2],
      [/^\s*ls\s+.*-\w*a/m, 'Listas también los ocultos', 'A ls le falta la opción que enseña los archivos que empiezan por punto.', 2],
      [/^\s*ls\s+.*-\w*l/m, 'Listas con detalles', 'A ls le falta la opción de la lista larga.', 2],
    ],
    hints: ['Puedes entrar en dos carpetas de golpe separándolas con una barra.', 'Las opciones de ls se pueden juntar detrás de un solo guion: una para la lista larga y otra para los ocultos.'],
    learn: ['pwd, ls y cd', 'Rutas relativas', 'Archivos ocultos'],
    search: ['"linux command line tutorial for beginners"', 'explainshell.com'],
  },
  {
    id: 'term-2', track: 'terminal', level: 1, lesson: 'l-term-crear', title: 'Crear el esqueleto de una web',
    brief: `Prepara las carpetas de una página web nueva. Al terminar tiene que existir esto:\n\n~~~\nweb/\n├── index.html\n├── css/\n│   └── estilos.css\n└── img/\n    └── iconos/\n~~~\n\nLos dos archivos van **vacíos**.${RULES}`,
    starter: START,
    solution: `mkdir -p web/css web/img/iconos\ntouch web/index.html web/css/estilos.css\n`,
    checks: [
      [/^\s*mkdir\b/m, 'Usas mkdir', 'Las carpetas se crean con mkdir.', 2],
      [/^\s*mkdir\s+.*-p/m, 'Creas la ruta de una vez con -p', 'Con mkdir -p puedes crear varias carpetas anidadas en una sola orden.'],
      [/^\s*touch\b/m, 'Usas touch', 'Un archivo vacío se crea con touch.', 2],
    ],
    hints: ['mkdir acepta varias rutas en la misma orden, separadas por espacios.', 'Primero las carpetas y después los archivos: touch no crea carpetas.'],
    learn: ['mkdir -p', 'touch', 'Dar varias rutas a una orden'],
    search: ['"mkdir -p explained"', 'explainshell.com'],
  },
  {
    id: 'term-3', track: 'terminal', level: 1, lesson: 'l-term-crear', title: 'Copia de seguridad y cambio de nombre',
    brief: `En tu carpeta personal están **informe.txt**, **borrador.txt** y la carpeta **fotos**. Antes de seguir trabajando:\n\n1. Crea la carpeta **copias**.\n2. Copia dentro **informe.txt** y la carpeta **fotos** entera. Los originales se quedan donde están.\n3. Cambia el nombre de **borrador.txt** a **propuesta.txt**.${RULES}`,
    starter: START,
    solution: `mkdir copias\ncp informe.txt copias/\ncp -r fotos copias/\nmv borrador.txt propuesta.txt\n`,
    checks: [
      [/^\s*mkdir\s+.*copias/m, 'Creas la carpeta copias', 'Crea primero la carpeta de destino.'],
      [/^\s*cp\b/m, 'Copias con cp', 'cp copia y deja el original.', 2],
      [/^\s*cp\s+.*-\w*[rRa]/m, 'Copias la carpeta entera', 'Para copiar una carpeta con su contenido, cp necesita una opción.', 2],
      [/^\s*mv\b/m, 'Renombras con mv', 'Renombrar es mover el archivo a otro nombre.', 2],
    ],
    hints: ['El orden es siempre: qué copias y adónde.', 'cp se niega a copiar carpetas si no le dices que entre en ellas (recursivo).'],
    learn: ['cp y cp -r', 'mv para renombrar', 'Copiar antes de cambiar'],
    search: ['"cp -r vs mv linux"', 'explainshell.com'],
  },

  // ── Módulo 2: leer y buscar ──
  {
    id: 'term-4', track: 'terminal', level: 2, lesson: 'l-term-buscar', title: 'Mirar un registro sin abrirlo entero',
    brief: `El archivo **registro.log** guarda lo que ha hecho el servidor. Podría tener millones de líneas, así que **no lo muestres entero**. Muestra:\n\n1. Cuántas **líneas** tiene.\n2. Las **3 primeras**.\n3. Las **2 últimas**.${RULES}`,
    starter: START,
    solution: `wc -l registro.log\nhead -n 3 registro.log\ntail -n 2 registro.log\n`,
    checks: [
      [/\bwc\s+.*-l/m, 'Cuentas las líneas', 'wc cuenta; necesita la opción de líneas.', 2],
      [/\bhead\s+-(n\s*)?3\b/m, 'Muestras las 3 primeras', 'head enseña el principio; dile cuántas líneas.', 2],
      [/\btail\s+-(n\s*)?2\b/m, 'Muestras las 2 últimas', 'tail enseña el final; dile cuántas líneas.', 2],
    ],
    hints: ['Hay una orden para el principio (cabeza), otra para el final (cola) y otra que cuenta.', 'En las dos primeras, -n dice cuántas líneas quieres.'],
    learn: ['wc -l', 'head y tail', 'Por qué en un log se mira el final'],
    search: ['"head tail wc linux examples"', 'explainshell.com'],
  },
  {
    id: 'term-5', track: 'terminal', level: 2, lesson: 'l-term-buscar', title: 'Buscar texto con grep',
    brief: `La tienda falla y tienes que investigar. Dentro de tu carpeta personal hay un **registro.log** y una carpeta **src** con el código. Averigua:\n\n1. Las líneas de **registro.log** que hablan de un **error**, escrito con mayúsculas o minúsculas, con su **número de línea**.\n2. **Cuántas** líneas de **registro.log** contienen la palabra **pago**. Solo el número.\n3. Los **nombres de los archivos** de **src** donde aparece **calcularTotal**. Solo los nombres.${RULES}`,
    starter: START,
    solution: `grep -in "error" registro.log\ngrep -c "pago" registro.log\ngrep -rl "calcularTotal" src\n`,
    checks: [
      [/\bgrep\s+.*-\w*i/m, 'Ignoras las mayúsculas', 'Hay una opción de grep para que ERROR y error sean lo mismo.', 2],
      [/\bgrep\s+.*-\w*n/m, 'Pides el número de línea', 'Añade la opción que pone el número delante de cada línea.', 2],
      [/\bgrep\s+.*-\w*c|\|\s*wc\s+-l/m, 'Cuentas las coincidencias', 'grep puede contar las líneas en lugar de enseñarlas.', 2],
      [/\bgrep\s+.*-\w*[rR]/m, 'Buscas en toda la carpeta', 'Para entrar en una carpeta, grep necesita una opción.', 2],
      [/\bgrep\s+.*-\w*l/m, 'Muestras solo los nombres', 'Hay una opción que enseña el nombre del archivo y no la línea.', 2],
    ],
    hints: ['El orden es: grep, opciones, lo que buscas y dónde.', 'Las opciones que necesitas son i, n, c, r y l. Mira en la lección qué hace cada una.'],
    learn: ['grep -i, -n, -c, -r y -l', 'Orientarte en un proyecto que no conoces'],
    search: ['"grep examples cheat sheet"', 'explainshell.com'],
  },
  {
    id: 'term-6', track: 'terminal', level: 2, lesson: 'l-term-buscar', title: 'Limpiar sin borrar de más',
    brief: `La carpeta **descargas** está llena de basura. Límpiala con cuidado:\n\n1. Muestra la lista de todos los archivos que **terminan en .tmp**, estén en la subcarpeta que estén.\n2. Bórralos todos.\n3. Borra la carpeta **descargas/vieja** con todo lo que tiene.\n\nOjo: hay un archivo llamado **notas.tmp.txt** que **no** es basura. Lo demás tiene que quedar igual.${RULES}`,
    starter: START,
    solution: `find descargas -name "*.tmp"\nfind descargas -name "*.tmp" -delete\nrm -r descargas/vieja\n`,
    checks: [
      [/\bfind\s+.*-name\s+["']\*\.tmp["']/m, 'Buscas con find y el patrón entre comillas', 'find busca por nombre con -name y el patrón entre comillas.', 3],
      [/\brm\s+.*-\w*r\w*\s+.*vieja/m, 'Borras la carpeta vieja', 'Para borrar una carpeta con contenido, rm necesita una opción.', 2],
      [/^(?![\s\S]*\brm\s+[^\n]*descargas\/?\s*$)/m, 'No borras la carpeta descargas', 'Borra solo lo que se pide, no la carpeta entera.'],
    ],
    hints: ['El patrón *.tmp significa que el nombre termina ahí: notas.tmp.txt no encaja.', 'Ejecuta find primero para mirar. Después repite la misma línea con -delete al final.'],
    learn: ['find -name', 'Mirar antes de borrar', 'rm -r'],
    search: ['"find delete files by extension"', 'explainshell.com'],
  },

  // ── Módulo 3: unir comandos y permisos ──
  {
    id: 'term-7', track: 'terminal', level: 3, lesson: 'l-term-tuberias', title: 'Guardar resultados en archivos',
    brief: `Tienes **enero.txt** y **febrero.txt** con los gastos de cada mes, y un **diario.txt** que ya tiene cosas escritas.\n\n1. Junta los dos meses, primero enero, en un archivo nuevo: **gastos.txt**.\n2. **Añade** al final de **diario.txt** la línea **Gastos revisados**, sin perder lo que había.\n3. Crea **aviso.txt** con una sola línea: **Falta marzo**.${RULES}`,
    starter: START,
    solution: `cat enero.txt febrero.txt > gastos.txt\necho "Gastos revisados" >> diario.txt\necho "Falta marzo" > aviso.txt\n`,
    checks: [
      [/\bcat\s+.*enero\.txt.*>/m, 'Juntas los archivos con cat y >', 'cat puede leer varios archivos seguidos; guarda su salida en otro.', 2],
      [/>>\s*["']?diario\.txt/m, 'Añades con >>', 'Para no perder lo que había en diario.txt, usa la flecha doble.', 3],
      [/\becho\b/m, 'Escribes con echo', 'echo imprime un texto y una flecha lo guarda en un archivo.'],
    ],
    hints: ['Una flecha reemplaza el archivo y dos flechas añaden al final.', 'cat acepta varios archivos y los escribe en el orden en que los pones.'],
    learn: ['> y >>', 'Unir archivos con cat', 'Cómo se pierde un archivo con una sola flecha'],
    search: ['"bash redirection > vs >>"', 'explainshell.com'],
  },
  {
    id: 'term-8', track: 'terminal', level: 3, lesson: 'l-term-tuberias', title: 'Los productos más vendidos, en una línea',
    brief: `**ventas.csv** tiene una venta por línea, con tres columnas separadas por comas: fecha, producto y ciudad.\n\n~~~\n2026-03-01,teclado,Lima\n2026-03-01,ratón,Quito\n~~~\n\nGuarda en **top.txt** los **3 productos con más ventas**, de más a menos, con cuántas ventas tiene cada uno delante:\n\n~~~\n      8 un producto\n      5 otro producto\n~~~\n\nHazlo uniendo órdenes con **|**.${RULES}`,
    starter: START,
    solution: `cut -d "," -f 2 ventas.csv | sort | uniq -c | sort -nr | head -n 3 > top.txt\n`,
    checks: [
      [/\bcut\s+[^|\n]*-f\s*2/m, 'Te quedas con la columna del producto', 'cut parte cada línea por un separador (-d) y elige una columna (-f).', 2],
      [/\bsort\b[^|\n]*\|\s*uniq\b/m, 'Ordenas antes de contar', 'uniq solo junta repetidas seguidas: ordena antes.', 2],
      [/\buniq\s+-c/m, 'Cuentas las repetidas', 'uniq tiene una opción para contar.', 2],
      [/\bsort\s+(-\w+\s+)*-(\w*n\w*r|\w*r\w*n|n\s+-r|r\s+-n)/m, 'Ordenas por número, de mayor a menor', 'sort necesita dos opciones: como números y al revés.', 2],
      [/\bhead\s+-(n\s*)?3/m, 'Te quedas con los 3 primeros', 'Corta la lista con head.'],
    ],
    hints: ['Construye la línea poco a poco: primero solo la columna del producto, mira, y añade la siguiente orden.', 'El orden es: cortar la columna, ordenar, contar repetidas, ordenar por número y quedarte con el principio.'],
    learn: ['Tuberías', 'sort + uniq -c', 'cut', 'Resolver una pregunta con órdenes pequeñas'],
    search: ['"sort uniq -c sort -nr"', 'explainshell.com'],
  },
  {
    id: 'term-9', track: 'terminal', level: 3, lesson: 'l-term-tuberias', title: 'Permisos: ejecutar un script y proteger una clave',
    brief: `Tienes un script, **publicar.sh**, y un archivo con contraseñas, **clave.env**. Los dos tienen los permisos normales: **rw-r--r--**.\n\n1. Intentar lanzar el script da **Permission denied**. Dale permiso de ejecución y **ejecútalo** desde su carpeta.\n2. Haz que **clave.env** solo lo pueda leer y escribir su dueño. Ni el grupo ni los demás pueden hacer nada.\n3. Comprueba el resultado con una lista detallada.${RULES}`,
    starter: START,
    solution: `chmod +x publicar.sh\n./publicar.sh\nchmod 600 clave.env\nls -l\n`,
    checks: [
      [/\bchmod\s+(\w*\+x|7\d\d)\s+(\.\/)?publicar\.sh/m, 'Das permiso de ejecución', 'chmod puede añadir el permiso x a un archivo.', 2],
      [/^\s*\.\/publicar\.sh/m, 'Ejecutas el script con ./', 'Para lanzar un script de tu carpeta hay que decir que está aquí.', 2],
      [/\bchmod\s+(600|\S*go?\S*)\s+(\.\/)?clave\.env/m, 'Proteges la clave', 'Con números: leer vale 4, escribir 2 y nada 0. Un número por cada grupo de personas.', 2],
      [/^(?![\s\S]*\bchmod\s+(-R\s+)?777)/, 'No usas 777', '777 da todos los permisos a todo el mundo.', 2],
      [/\bls\s+.*-\w*l/m, 'Compruebas los permisos', 'Mira cómo han quedado con la lista larga.'],
    ],
    hints: ['El dueño necesita leer (4) más escribir (2). El grupo y los demás, nada (0).', 'Escribe ./ delante del nombre del script para ejecutarlo.'],
    learn: ['rwx para dueño, grupo y demás', 'chmod con letras y con números', 'Por qué los archivos con claves llevan 600'],
    search: ['"chmod explained"', 'chmod-calculator.com'],
  },

  // ── Módulo 4: automatizar y PowerShell ──
  {
    id: 'term-10', track: 'terminal', level: 4, lesson: 'l-term-scripts', title: 'Variables y resultados dentro de otras órdenes',
    brief: `Prepara el resumen de un cliente. **clientes.txt** tiene un cliente por línea.\n\n1. Guarda en una variable **carpeta** el texto **Informe de marzo**, con sus espacios.\n2. Crea **una** carpeta con ese nombre, usando la variable.\n3. Guarda en una variable **total** cuántas líneas tiene **clientes.txt**. Que lo cuente la terminal: el número puede cambiar.\n4. Dentro de la carpeta, crea **resumen.txt** con la línea **Clientes: N**, donde N es ese total.${RULES}`,
    starter: START,
    solution: `carpeta="Informe de marzo"\nmkdir "$carpeta"\ntotal=$(wc -l < clientes.txt)\necho "Clientes: $total" > "$carpeta/resumen.txt"\n`,
    checks: [
      [/^\s*carpeta=["']/m, 'Creas la variable carpeta', 'Se crea con nombre=valor, sin espacios alrededor del = y con comillas.', 2],
      [/"\$\{?carpeta\}?/m, 'Usas la variable entre comillas', 'Sin comillas, los espacios parten el nombre en tres.', 3],
      [/total=["']?\$\(/m, 'Guardas el resultado de una orden', 'Con $( ) metes el resultado de una orden en una variable.', 3],
      [/\$\{?total\}?/m, 'Usas la variable total', 'Escribe $total donde quieras el número.'],
    ],
    hints: ['wc -l archivo imprime también el nombre. Si el archivo entra con <, imprime solo el número.', 'La ruta completa, con la variable y el nombre del archivo, puede ir dentro de las mismas comillas dobles.'],
    learn: ['Variables', 'Comillas dobles', 'Sustitución de órdenes con $( )'],
    search: ['"bash command substitution"', 'shellcheck.net'],
  },
  {
    id: 'term-11', track: 'terminal', level: 4, lesson: 'l-term-scripts', title: 'Procesar muchos archivos con for e if',
    brief: `En la carpeta **notas** hay varios archivos **.txt**. Algunos están **vacíos** y alguno tiene **espacios** en el nombre.\n\nCrea la carpeta **respaldo** en tu carpeta personal y recorre con un **for** todos los **.txt** de **notas**:\n\n- Si el archivo **no está vacío**, cópialo a **respaldo** con el mismo nombre.\n- Si está vacío, no lo copies y muestra **Vacío:** seguido de su ruta.\n\nPuedes usar varias líneas, con sangría.\n\nPista de nombres: si estás en tu carpeta personal, el for te da rutas como **notas/lunes.txt**, y **cp** a una carpeta ya conserva el nombre.${RULES}`,
    starter: '# una orden por línea; el for y el if pueden ocupar varias\n',
    solution: `mkdir respaldo\nfor nota in notas/*.txt; do\n  if [ -s "$nota" ]; then\n    cp "$nota" respaldo/\n  else\n    echo "Vacío: $nota"\n  fi\ndone\n`,
    checks: [
      [/\bfor\s+\w+\s+in\s+[^;\n]*\*\.txt/m, 'Recorres los .txt con for', 'for nombre in patrón; do … done', 3],
      [/\bif\s+(!\s*)?\[{1,2}\s+(!\s+)?-s\s/m, 'Compruebas si tiene contenido', 'Entre corchetes, -s es verdad si el archivo existe y no está vacío.', 3],
      [/\bcp\s+"\$/m, 'Usas la variable entre comillas al copiar', 'Un nombre con espacios necesita comillas dobles alrededor de la variable.', 2],
      [/\bdone\b/m, 'Cierras el for con done', 'Todo for termina en done.'],
    ],
    hints: ['Deja un espacio por dentro de los corchetes y cierra el if con fi.', 'La forma completa es: for x in patrón; do / if [ prueba ]; then / … / else / … / fi / done.'],
    learn: ['for en bash', 'if y [ -s ]', 'Nombres con espacios'],
    search: ['"bash for loop files"', 'shellcheck.net'],
  },
  {
    id: 'term-12', track: 'terminal', level: 4, lang: 'powershell', lesson: 'l-term-powershell', title: 'Lo mismo, en PowerShell',
    brief: `Ahora estás en Windows, en la carpeta de un proyecto. Escribe en **PowerShell**, con los nombres completos de las órdenes (no los alias) y una por línea:\n\n1. Crea la carpeta **copia**.\n2. Copia dentro la carpeta **src** con todo su contenido.\n3. Lista todos los archivos **.log**, también los de las subcarpetas.\n4. Busca la palabra **error** en **app.log**.\n5. Muestra los **5 archivos más grandes** de la carpeta actual, de mayor a menor. Une las órdenes con **|**.\n6. Enseña qué pasaría al borrar los archivos **.tmp**, **sin borrarlos**.\n\nEste reto se corrige leyendo tus órdenes: Forja no ejecuta PowerShell.`,
    starter: START,
    solution: `New-Item -ItemType Directory copia\nCopy-Item -Recurse src copia\nGet-ChildItem -Recurse -Filter *.log\nSelect-String "error" app.log\nGet-ChildItem -File | Sort-Object Length -Descending | Select-Object -First 5\nRemove-Item *.tmp -WhatIf\n`,
    checks: [
      [/^(?=.*\bNew-Item\b)(?=.*-(ItemType|Type)\s+["']?Directory)(?=.*\bcopia\b).*$/im, 'Creas la carpeta con New-Item', 'New-Item crea cosas; con -ItemType le dices que es una carpeta (Directory).', 2],
      [/^(?=.*\bCopy-Item\b)(?=.*-Recurse\b)(?=.*\bsrc\b)(?=.*\bcopia\b).*$/im, 'Copias src entera', 'Copy-Item necesita -Recurse para copiar también el contenido.', 2],
      [/^(?=.*\bGet-ChildItem\b)(?=.*-Recurse\b)(?=.*\*\.log\b).*$/im, 'Listas los .log de todas las subcarpetas', 'Get-ChildItem con -Recurse entra en las subcarpetas y con -Filter elige los nombres.', 2],
      [/^(?=.*\bSelect-String\b)(?=.*\berror\b)(?=.*app\.log\b).*$/im, 'Buscas con Select-String', 'Select-String es el grep de PowerShell.', 2],
      [/\bGet-ChildItem\b[^\n]*\|\s*Sort-Object\b(?=[^\n|]*\bLength\b)(?=[^\n|]*-Desc)[^\n|]*\|\s*Select-Object\s+[^\n]*-First\s+5\b/i, 'Muestras los 5 más grandes', 'Une tres órdenes: listar, ordenar por Length de mayor a menor y quedarte con los 5 primeros.', 3],
      [/^(?=.*\bRemove-Item\b)(?=.*\*\.tmp\b)(?=.*-WhatIf\b).*$/im, 'Pruebas el borrado con -WhatIf', '-WhatIf enseña lo que haría la orden sin hacerlo.', 3],
      [/^(?![\s\S]*^(?!.*-WhatIf\b).*\b(Remove-Item|rm|del)\b)/im, 'No borras nada de verdad', 'Quita el borrado sin -WhatIf: el reto pide solo mirar.'],
    ],
    hints: ['Todas las órdenes son Verbo-Sustantivo: New-Item, Copy-Item, Get-ChildItem, Select-String, Remove-Item…', 'El tamaño de un archivo es su propiedad Length. Sort-Object ordena por ella y -Descending le da la vuelta.'],
    learn: ['Órdenes Verbo-Sustantivo', 'Tuberías con objetos', '-WhatIf'],
    search: ['learn.microsoft.com/es-es/powershell', '"powershell vs bash commands"'],
  },
];

module.exports = { track, challenges };
