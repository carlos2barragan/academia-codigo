# Forja de código

Academia de programación que corre en tu computadora como una app, con tu cuenta y tu racha diaria: retos con editor, pruebas reales, lecciones y una guía de experto. Incluye rutas de Python paso a paso, lógica, la terminal, Git, Java, Python, estructuras de datos, Docker, la nube (AWS, Azure y Google Cloud), Kubernetes, Terraform, infraestructura, SQL, backend, IA y automatizaciones, agentes de IA y 9 proyectos para GitHub, además de una Parte 2 (Senior), una Parte 3 (Inglés, con módulos de manual básico, tiempos verbales, conversación, lectura, escritura, palabras más usadas y entrevista) y una Parte 4 (Arquitectura y APIs, y el gran proyecto Antojo) y una Parte 5 (HTML, CSS y landing pages, WordPress y Elementor, frameworks de Python y JavaScript, C# y .NET, y el oficio: APIs, pruebas, depuración, Scrum, Kanban y CI/CD; y pagos con pasarela, entrar con Google y microservicios, también en el menú como **Pagos y Google**; seguridad, y **Revisa el código de la IA**: encontrar el fallo en código que parece correcto). **Las 7 habilidades** (`#/habilidades`, en el menú) ordena todo lo anterior en siete temas, de algoritmos a agentes de IA, y enseña tu avance en cada uno. Todos los retos tienen su video: una animación dentro de la app, hecha para Forja, sin archivos de video ni enlaces externos.

El servidor no tiene dependencias de npm: solo necesitas Node.js para arrancarlo.

En la cabecera, elige el sol para el modo claro o la luna para el oscuro. El selector de idioma está al lado, incluso antes de iniciar sesión. También puedes usar **Mi cuenta → Ajustes**. El tema y el idioma se guardan en el navegador. Cambiar el idioma recarga la página. Guarda antes tu trabajo. La traducción de algunas clases al inglés depende del traductor local del navegador.

## Requisitos

| Programa | ¿Obligatorio? | Para qué |
| --- | --- | --- |
| [Node.js](https://nodejs.org) 20 o superior | Sí | Ejecuta el servidor y la web. |
| [Python](https://www.python.org/downloads/) 3 | Recomendado | Corre las pruebas de los retos de Python, estructuras, agentes y SQL (usa `sqlite3`, que ya viene con Python). Solo en Windows: ver [Seguridad](#seguridad). |
| JDK 21 (por ejemplo [Temurin](https://adoptium.net)) | Para la ruta de Java | Compila y prueba los retos de Java. |
| [Git](https://git-scm.com) | Para la ruta de Git | Ejecuta los retos de Git. |

Si falta Python, Java o Git, la app sigue funcionando: esos retos te avisarán de qué falta en lugar de ejecutar las pruebas.

Comprueba lo que tienes instalado:

```bash
node --version     # v20 o superior
python --version   # o:  py -3 --version  (en Windows)
git --version
```

## Instalación

```bash
git clone https://github.com/carlos2barragan/academia-codigo.git
cd academia-codigo
npm run hooks
```

- `npm run hooks` activa el **pre-commit**, que revisa el código antes de cada commit. Hay que ejecutarlo **una vez en cada copia** del repositorio, porque Git no guarda esta configuración en GitHub. Más detalles en [Pre-commit](#pre-commit).
- No hace falta `npm install`: el proyecto no usa paquetes externos. Lo único de terceros es [highlight.js](https://highlightjs.org) (colores del código), copiado en `public/vendor/` con su licencia.
- En Windows, después haz doble clic en `Instalar Forja.bat` para tener Forja como app (ver [Arrancar](#arrancar)).

## Arrancar

### Como app en Windows (recomendado)

Haz doble clic en **`Instalar Forja.bat`** una sola vez. Crea el acceso directo **Forja** en el escritorio y en el menú Inicio, con su icono.

Desde entonces, abre Forja con ese acceso directo:

- se abre en **su propia ventana**, sin barra del navegador, como cualquier app;
- arranca el servidor **sin ventana negra**, y si ya estaba encendido solo abre la ventana;
- si el código cambió desde que se encendió (por ejemplo, tras una actualización), **reinicia el servidor** para cargarlo. Tu sesión y tu progreso se conservan;
- el servidor **se apaga solo** cuando llevas 20 minutos sin usar Forja (salvo con el arranque automático).

#### Siempre encendida: arranque automático al iniciar Windows

Al final, `Instalar Forja.bat` pregunta si quieres que Forja **arranque sola al encender Windows**. Si respondes **S**:

- pone un acceso directo en la carpeta Inicio de Windows (`shell:startup`), llamado `Forja (servidor)`, que enciende el servidor **oculto** cada vez que entras en tu sesión;
- el servidor **no se apaga** por falta de uso: abres Forja con su acceso directo o en <http://localhost:3000> y ya está lista;
- lo enciende en ese momento, sin tener que reiniciar.

El servidor en reposo gasta muy poco (unos 50 MB de memoria). Para quitarlo, vuelve a ejecutar `Instalar Forja.bat` y responde **N**, o borra ese acceso directo de `shell:startup`.

> **¿Y Docker?** No sirve para esto: Docker en Windows ejecuta Linux, y la jaula que aísla los retos de Python y SQL solo funciona en Windows (ver [Seguridad](#seguridad)). Además, Docker Desktop tendría que estar siempre abierto.

En una pestaña de Edge o Chrome, si el navegador permite instalar la aplicación, encontrarás la opción en **Tu nombre → Ajustes → Instalar app en el navegador**. La ventana del acceso directo de Windows y la aplicación instalada ocultan esta opción. La versión del navegador necesita que el servidor esté encendido. Inícialo con el acceso directo o con `iniciar.bat`.

Las lecciones de texto se abren **en cartas**: una idea por pantalla y una pregunta rápida cada pocas cartas. Se guarda por dónde vas, las preguntas falladas vuelven al final y al terminar se marca como leída y te lleva al reto. **Prefiero leer el texto completo** cambia a la vista de siempre y lo recuerda. Los juegos, las tarjetas, los apuntes y el temporizador están debajo, en **Repasar y tomar apuntes**. Las cartas salen solas del texto de cada lección (`public/cartas.js`): una lección nueva no necesita nada más.

**Recursos** (`#/recursos`, dentro de Aprender) reúne documentación, librerías, práctica e inspiración, con un buscador que abre tu pregunta en Stack Overflow, MDN, GitHub, PyPI, npm y otros. La lista está en `public/recursos.js`: para añadir un sitio basta una línea.

**Antes de publicar** (`#/publicar`, desde Recursos) es una lista según el tipo de página: seguridad, datos personales, funcionamiento, accesibilidad, buscadores y qué hacer después. Incluye un revisor de HTML que trabaja en el navegador: lo que pegas no se envía ni se guarda.

En **Mis notas**, escribe el tema y tus apuntes. Pulsa **Recordar sin mirar** para ocultar el material y escribir de memoria (blurting). Pulsa **Comparar con mis apuntes** para corregirte. **Finalizar repaso** y **Nueva nota** guardan el repaso con fecha en el historial y abren una nota en blanco. El borrador y el historial se guardan por perfil solo en este navegador.

Pulsa el avatar o tu nombre para abrir **Ajustes**, **Mis notas**, **Guía de Forja** o **Cerrar sesión**. Puedes ampliar el texto y reducir las animaciones. Las preferencias se guardan por cuenta en este navegador. Pulsa Escape para cerrar el menú.

### Forja en el iPhone

Forja se puede usar desde el iPhone (o cualquier móvil) como una app, con la misma cuenta, racha y progreso. El móvil se conecta al ordenador por la red de casa, así que **el ordenador tiene que estar encendido**.

1. Haz doble clic en **`Forja en el iPhone.bat`**. Si el cortafuegos de Windows no deja entrar al móvil, pide permiso para añadir una regla.
2. Se abre una página con un **código QR**. Escanéalo con la cámara del iPhone, conectado a la misma Wi-Fi.
3. En Safari, toca **Compartir → Añadir a pantalla de inicio**.
4. Abre Forja desde ese icono y entra con tu cuenta de siempre.

El código también está en **Tu nombre → Usar en el iPhone**. Para apagarlo, vuelve a abrir el `.bat` o usa el botón de esa página.

En el móvil hay una barra inferior (Mi día, Aprender, Practicar, Mundos y Menú), una fila de teclas para programar encima del teclado, y las comillas y guiones que el iPhone cambia solo se corrigen.

- **Seguridad:** está apagado hasta que lo actives, y solo escucha en la red donde lo activaste: en la Wi-Fi de un café se queda cerrado. Solo usa en direcciones privadas, hace falta una cuenta y desde el móvil no se pueden crear cuentas nuevas. La conexión es HTTP, sin cifrar: úsalo solo en tu red de casa.
- **Límites:** el micrófono («Decirlo») no funciona, porque Safari exige HTTPS; escuchar sí. No funciona sin conexión con el ordenador.
- **Si cambia la dirección** del ordenador, escanea otra vez el código o usa `http://NOMBRE-DEL-PC.local:3000`.

No es una app de la App Store: eso exige un Mac y una cuenta de pago de Apple.

### Forja en el iPhone sin el ordenador

Hay una segunda versión que vive entera en el iPhone: funciona con el ordenador apagado y sin internet. Es una carpeta de archivos que se sube una vez a una web con HTTPS (pensada para Cloudflare Pages) y se instala desde Safari.

1. `npm run iphone` la construye en `dist/iphone` (la primera vez descarga Python para el navegador, unos 14 MB, y comprueba su huella). Con `node scripts/construir-iphone.js --probar` la ves antes en <http://localhost:4600>.
2. En Cloudflare, crea un proyecto de Pages con **subida directa** y sube la carpeta `dist/iphone`. Para actualizarla, constrúyela y súbela otra vez. También desde la terminal, con la sesión de Cloudflare iniciada: `npx wrangler pages deploy dist/iphone --project-name forja-codigo --branch main`.
3. En el iPhone, abre la dirección en Safari y toca **Compartir → Añadir a pantalla de inicio**. Abre el icono nuevo con internet hasta que ponga «Lista».
4. Para llevar tu progreso: en Forja del ordenador, **Usar en el iPhone → Descargar mi progreso**. En la app, **Mi app y mi progreso → Elegir el archivo**. Se copia una vez; después cada uno lleva el suyo.

- **Es el mismo servidor**: `iphone/motor.js` junta los módulos de `src/servidor` y cambia solo los que dependen de Windows (`iphone/adaptadores`).
- **Python y SQL** se ejecutan en el teléfono con [Pyodide](https://pyodide.org) (licencia MPL-2.0), en un hilo que se corta a los 15 segundos.
- **Java y Git** se corrigen solo con reglas, y la app lo dice. No hay corrección con IA.
- **Qué se publica:** lecciones, retos y soluciones. Nunca `data/` ni `.env`: tus cuentas y tu progreso no salen del ordenador. Quien tenga la dirección puede abrir la app, pero no ver lo tuyo.
- **Copia:** borrar la app borra su progreso. Guarda una copia de vez en cuando desde esa misma página.

### Con la consola visible

**En Windows**, haz doble clic en `iniciar.bat`. Arranca el servidor en una ventana de consola (útil para ver errores) y abre Forja en su ventana de app.

**En cualquier sistema**, desde la carpeta del proyecto:

```bash
npm start
# equivale a:  node src/servidor/server.js
```

Luego abre <http://localhost:3000>. Para detener el servidor, pulsa `Ctrl+C` en la terminal (o cierra la ventana de `iniciar.bat`).

Al arrancar verás en la terminal cómo se van a calificar los retos:

```
Forja de código en http://localhost:3000
Calificación: local por rúbrica (pon ANTHROPIC_API_KEY en .env para calificar con Claude)
```

## Tu cuenta

La primera vez, Forja te pide **crear una cuenta** (usuario y contraseña). Tu racha, tus retos y tus lecciones se guardan en tu cuenta, y la sesión dura 30 días en ese ordenador (7 en el móvil). Pueden usar Forja varias personas en el mismo ordenador, cada una con su cuenta y su progreso.

- Si ya usabas Forja antes de las cuentas, **la primera cuenta que crees se queda con ese progreso**.
- La contraseña necesita 10 caracteres como mínimo (las cuentas de antes siguen entrando con la suya) y se guarda cifrada (scrypt con sal). No se puede recuperar: apúntala.
- Tras 5 contraseñas incorrectas seguidas, ese usuario tiene que esperar 30 segundos.
- Cada cuenta puede hacer 300 peticiones por minuto, y cada dirección, 3000. Si te pasas, espera un minuto.

Las cuentas son **de este ordenador**: no se sincronizan entre equipos. El iPhone usa las mismas porque se conecta a él ([Forja en el iPhone](#forja-en-el-iphone)).

## Configuración opcional

### Calificación con Claude

Sin configurar nada, los retos se califican con una rúbrica local. Para recibir comentarios detallados de Claude:

```bash
cp .env.example .env        # en PowerShell:  Copy-Item .env.example .env
```

Abre `.env` y pega tu clave de la API de Anthropic:

```
ANTHROPIC_API_KEY=tu_clave
# ANTHROPIC_MODEL=claude-sonnet-5-5
```

Reinicia el servidor. La terminal debe decir `Calificación: Claude (...)`. El archivo `.env` está en `.gitignore`, así que tu clave no se sube al repositorio.

### Java (JDK)

El servidor busca el JDK en `~/tools/jdk-21` (en Windows, `C:\Users\<tu_usuario>\tools\jdk-21`). Si lo instalaste en otro sitio, indica la ruta con `JDK_HOME`, en `.env` o como variable de entorno:

```
JDK_HOME=C:\Program Files\Eclipse Adoptium\jdk-21.0.5.11-hotspot
```

### Puerto

Por defecto usa el puerto `3000`. Para cambiarlo:

```bash
PORT=4000 npm start             # macOS / Linux / Git Bash
$env:PORT=4000; npm start       # PowerShell
```

También puedes poner `PORT=4000` en `.env`: `iniciar.bat` y el acceso directo lo leen de ahí y abren la dirección correcta.

### Seguridad

Los retos **ejecutan el código que escribes**, así que el servidor solo escucha en este ordenador (`127.0.0.1` y `::1`), comprueba que las peticiones van dirigidas a `localhost` y solo acepta envíos en JSON desde la propia app. Así, ni otro equipo de la red ni una página web abierta en tu navegador pueden ejecutar código a través de Forja.

Si de verdad necesitas abrirlo a la red, define `HOST` (por ejemplo `HOST=0.0.0.0`) y un código `FORJA_INVITACION`, que se pedirá para crear cualquier cuenta, también la primera. Sin código, solo se puede crear la primera cuenta. Con `FORJA_HOSTS` añades los nombres por los que se entra. El servidor avisará al arrancar: cualquiera con una cuenta podrá ejecutar código en tu equipo. Los retos de Git, además, no corren dentro de la jaula de Python.

El código de los retos de Python, SQL, Java y C# se ejecuta aislado:

1. **Un AppContainer de Windows** (`src/ejecutores/lanzador_contenedor.py`), la misma "caja" que usan las apps de la Microsoft Store, sin ningún permiso: Windows le niega la red (internet y también `localhost`) y todos tus archivos, salvo la carpeta temporal del ejercicio. Cada ejecución estrena caja y la borra al acabar, así que un ejercicio no ve a otro, y corre en un escritorio aparte, sin tu pantalla ni tu portapapeles. Un Job Object limita la memoria, prohíbe lanzar otros programas y lo mata todo si el tiempo se agota.
2. **Por encima**, la jaula de Python (`jaula_python.py`) y la política de seguridad de Java, que dan mensajes claros cuando un ejercicio intenta algo prohibido. C# no tiene esta segunda capa: a cambio, su caja es más estricta y tampoco puede leer el registro de Windows. Por eso, dentro de un reto, `TimeZoneInfo.FindSystemTimeZoneById` no funciona.

Para que Python y Java puedan arrancar dentro de la caja, sus carpetas de instalación necesitan permiso de **solo lectura** para las apps encerradas (como ya tiene `C:Program Files`). El instalador lo hace solo; a mano: `npm run preparar-jaula`. Para deshacerlo: `icacls "<carpeta>" /remove *S-1-15-2-1`. Si falta el permiso o la caja no se puede crear, Forja no ejecuta el código y lo dice.

Si pones una clave de la API de Anthropic, **tu código se envía a Anthropic** para que Claude lo corrija; el resultado lo indica.

Los retos de Python, SQL y Java solo se pueden ejecutar en **Windows**, porque el aislamiento usa funciones de ese sistema. En macOS y Linux, Forja lo avisa y esos retos no se pueden superar: el resto funciona.

### Copias de seguridad

Al arrancar, Forja guarda una copia de cuentas y progreso en `data/copias/<fecha>/` (conserva las 7 últimas) y deja la versión anterior de cada archivo en `<archivo>.bak`. Para hacer una copia en cualquier momento: `npm run copia`. Están en el mismo disco: si te importa tu progreso, copia también `data/` a otro sitio de vez en cuando (nunca al repositorio).

## Tu progreso

Todo se guarda en la carpeta `data/`, que se crea sola y no se sube a Git:

```
data/usuarios.json        Cuentas (con la contraseña cifrada)
data/sesiones.json        Sesiones abiertas
data/progreso/<usuario>.json   El progreso de cada cuenta
```

Para que una cuenta empiece de cero, detén el servidor y borra su archivo de `data/progreso/`. Haz copia de seguridad de `data/` si no quieres perder tu racha.

## Tu espacio personal

El menú lateral (en el móvil, **Menú**, abajo a la derecha) reúne lo de cada día. **Mundos** (`#/mundos`) abre lo demás: Aventura, Empresa virtual, Arquitectura, Ingeniería de Software, Las 7 habilidades, Pagos y Google, Inglés, Inglés para niños y Entrevistas. **Recursos** está dentro de Aprender y **Ajustes**, en el menú de la cuenta.

- **Mi día** y **Mi ruta**: plan de dos horas, diario y doce etapas con prueba de nivel. Puedes explorar cualquier reto; para acreditarlo hay que superarlo.
- **Profesor**: ocho modos. Da cuatro pistas antes de la solución y después pide un ejercicio parecido sin ayuda. Funciona con reglas, sin conexión. Si tu navegador trae un modelo de IA local, también puede hacerte preguntas; no se envía nada fuera.
- **Repasar**: a los 1, 3, 7, 14, 30 y 60 días, cada vez con un tipo de ejercicio distinto. Un fallo vuelve en diez minutos.
- **Practicar**: simulador que avanza y retrocede línea a línea, y laboratorio de errores.
- **Proyectos** y **Empresa virtual**: proyectos según tu meta, encargos de una cafetería en un tablero y portafolio.
- **Arquitectura → Simulador de sistemas**: compra un café y mira qué pasa cuando algo falla.
- **Estadísticas**: cuánto falta para cada meta (programador junior, inglés C1 y otras) según los retos aprobados, mapa de conocimientos, errores que repites y resumen de la semana. Leer una clase no suma dominio.

Arriba eliges el modo: **Libre**, **Entrenamiento** (sin soluciones antes de superar el reto) o **Examen** (sin ayudas). Atajos: `Ctrl + K` busca, `Alt + F` concentra y `Alt + M` abre el menú.

Estas evidencias se guardan **solo en el navegador donde estudias**, separadas por cuenta: no pasan a otro dispositivo ni entran en las copias de seguridad. Los retos superados sí se guardan en tu cuenta, como siempre.

## Recordatorio de cada día

- **Al abrir Forja**, un recuadro enseña cuántas actividades te quedan hoy y te lleva a la siguiente. «Luego» lo oculta hasta mañana.
- **Con la ventana cerrada**, Windows puede avisarte a la hora que elijas si te queda alguna misión. Actívalo en el recuadro o en **Tu nombre → Ajustes**; ahí también puedes probarlo. Está apagado hasta que lo actives, cada cuenta tiene el suyo y avisa una vez al día como mucho.

El aviso lo lanza el servidor de Forja, sin servicios de internet, así que tiene que estar encendido: funciona mejor con el [arranque automático](#siempre-encendida-arranque-automático-al-iniciar-windows). Si el equipo estaba apagado a esa hora, avisa al encenderlo ese mismo día. Para que Windows lo muestre como «Forja», guarda el nombre y el icono en `HKCU\Software\Classes\AppUserModelId\Forja.Codigo`.

## La aventura del código

En **Aventura** hay un mapa con diez mundos para aprender a programar jugando: ocho de Python (mensajes, variables, operaciones, textos, decisiones, bucles, listas y funciones), uno de JavaScript y otro de SQL.

- **Programa animado:** se ejecuta línea a línea y enseña la memoria y la pantalla, con voz opcional. No usa archivos de video.
- **Seis piezas de código** por mundo, con su dibujo y su explicación.
- **Cuatro juegos** con estrellas: ¿Qué hace?, Parejas, Arma la línea y ¿Qué sale?
- **Repaso** de lo fallado, con los mismos plazos que el inglés para niños.
- Enlace a la lección y, si ya está abierto, a un reto para escribir código.

El contenido está en `src/contenido/aventura/mundos.js`. `pruebas/aventura.test.js` ejecuta todos los programas para comprobar que las animaciones y las respuestas son correctas (necesita Python).

### Mueve la llama

Juego dentro de Aventura: escribes un programa en Python y la llama lo sigue por un mapa. Los niveles son datos en `src/contenido/aventura/llama/*.json`; para añadir un mundo, crea otro archivo y súmalo a la lista de `src/servidor/llama.js`. El motor (`public/llama-motor.js`) interpreta el código sin `eval`, en un Worker con límite de tiempo, y el servidor lo repite antes de dar las estrellas. `pruebas/llama.test.js` comprueba que todos los niveles se ganan con su solución.

## Inglés para niños

En **Niños** hay un mapa con diez mundos (animales, colores, números, familia, comida, casa, escuela, cuerpo, ropa y acciones), con diez palabras cada uno:

- **Tarjetas** con dibujo, significado y voz.
- **Un cuento animado** por mundo, narrado por la voz del navegador. No usa archivos de video ni enlaces externos.
- **Cuatro juegos** con estrellas: Escucha y toca, Parejas, Arma la palabra y Dilo tú.
- **Repaso:** la palabra fallada vuelve el mismo día; la acertada, pasados 1, 3, 7, 14 y 30 días. Aparece también en las misiones del día.

"Dilo tú" necesita Chrome o Edge y permiso de micrófono. El audio lo procesa el servicio de voz del navegador, así que conviene que un adulto lo autorice. El juego mira qué palabra entendió el navegador; no califica la pronunciación.

El contenido está en `src/contenido/ninos/mundos.js`.

**Voces:** Forja elige la más natural que tenga el navegador (`public/voz.js`). En Edge son las "Online (Natural)", que necesitan internet y envían el texto que se lee a Microsoft; sin conexión usa las voces instaladas.

## Vista previa de HTML

En los retos de HTML, la página se dibuja debajo del editor mientras escribes, a todo el ancho o como en un móvil. Va en un marco aislado: no ejecuta scripts.

Los retos de C# se compilan y ejecutan con el SDK de .NET (8 o más nuevo), dentro de la misma caja de Windows (ver «Seguridad»). `net-11` va por rúbrica porque Entity Framework no viene con el SDK, y sin el SDK todos van por rúbrica. Los de WordPress y los frameworks se corrigen siempre por rúbrica: Forja no ejecuta PHP ni esos frameworks, y cada primera lección explica cómo ejecutarlo en tu ordenador.

## Cómo se aprende cada reto

Cada reto tiene cuatro pasos: **Mira** (una animación por capítulos), **Entiende** (el código paso a paso con la memoria a la vista y una pregunta), **Practica guiado** (un problema parecido con huecos) y **Misión** (el reto). En la misión, **Ejecutar** prueba tu código sin gastar un intento y **Corregir** le pone nota. Cada módulo termina con un proyecto.

El contenido de los pasos está en `src/contenido/retos/recorridos/*.js`; el formato se explica en `recorridos/FORMATO.md` y se comprueba con `npm run revisa:recorrido -- <archivo>`. Un reto nuevo necesita su recorrido o las pruebas fallan.

En Python, si cambias un ejemplo de "Míralo funcionar", ejecuta `npm run trazas` (necesita Python): los pasos y la memoria salen de ejecutarlo de verdad, y las pruebas fallan si quedan desfasados.

## Revisar el proyecto

### Revisión automática

```bash
npm run revisar        # rápida (menos de 1 segundo)
npm run revisar:todo   # además ejecuta las pruebas reales de los retos que las tienen (alrededor de 1 minuto)
npm test               # pruebas de Forja: cuentas, rúbrica, seguridad de Git y de la API
```

Comprueba:

- la sintaxis de todo el JavaScript;
- que las lecciones y los retos se enlacen bien y no tengan ids repetidos;
- que cada solución de referencia apruebe y cumpla toda la rúbrica, y que ningún código inicial apruebe;
- que no se pueda aprobar con la solución entera comentada;
- que lo que usa el código esté en el commit (con el pre-commit, un archivo sin añadir detiene el commit);
- que no haya archivos prohibidos (`.env`, `data/`, `*.tfstate`) ni claves o tokens en el código.

### Pre-commit

Antes de cada commit, Git ejecuta esa revisión rápida sobre lo que vas a commitear. Si encuentra un problema, el commit no se hace y te dice qué arreglar. Se activa **una vez** por copia del repositorio:

```bash
npm run hooks          # equivale a: git config core.hooksPath .githooks
```

El hook está en `.githooks/pre-commit`. En una urgencia se puede saltar con `git commit --no-verify`, pero no lo conviertas en costumbre. La lección **Pre-commit: revisar el código antes de cada commit** (en Aprender, grupo Git) explica cómo funciona.

### Agentes revisores (Claude Code)

En `.claude/agents/` hay seis subagentes de Claude Code que **revisan e informan sin cambiar el proyecto**:

| Agente | Qué revisa |
| --- | --- |
| `revisor-seguridad` | Quién puede llegar a la API, la ejecución del código de los retos, las cuentas y sesiones, los secretos y el escapado en el frontend |
| `revisor-codigo` | Errores, claridad y buenas prácticas, siguiendo el estilo del proyecto (sin dependencias y en español) |
| `revisor-contenido` | Que las lecciones y los retos sean correctos, claros para principiantes y que las soluciones aprueben |
| `revisor-arquitectura` | Cómo están repartidos los archivos, las dependencias entre módulos, los nombres y la coherencia de los patrones |
| `auditor-ataque` | Prueba caminos de ataque de verdad, contra una copia local en otro puerto, y ordena lo que hay que corregir por riesgo |
| `cliente-novato` | Usa Forja como una persona novata y despistada, y encuentra dónde se atasca y qué no se entiende |
| `alumno-prueba` | Hace de alumno: lee la lección, resuelve los retos con solo lo que Forja enseña, corrige con la nota y las pistas, y comprueba si aprendió. Entrega el diario del aprendizaje y los huecos del material |

Úsalos pidiéndoselo a Claude Code, por ejemplo: *"usa el agente revisor-seguridad para revisar mis cambios"*. Con `/agents` los ves y los editas.

## Estructura del proyecto

```
src/servidor/        El servidor
  server.js            HTTP y rutas de la API (el punto de entrada)
  config.js            Configuración y .env (se carga la primera)
  datos.js             Lectura y escritura de datos, y copias de seguridad
  cuentas.js           Usuarios, contraseñas y sesiones
  limites.js           Límites contra el abuso (intentos, registros, correcciones a la vez)
  catalogo.js          Rutas, retos y lecciones ya enlazados
  progreso.js          Reglas del progreso, misiones, racha y lo que ve el navegador
  calificar.js         Corrección de un intento: pruebas, rúbrica y Claude
  claude.js            Llamada a la API de Claude (opcional)
  entrevistas.js       Entrevistas técnicas: turnos, niveles y repreguntas
  evaluador.js         Evaluación local de respuestas escritas
  entrevista_ia.js     Lectura opcional de respuestas con Claude
  modelo_local.js      Conexión con el modelo local (Ollama)
  entrevista_dura.js   Entrevista hablada: ataques, lectura con citas y veredicto
  ingles_hablado.js    Conversación en inglés, correcciones y repaso
  perfil_laboral.js    Fortalezas, debilidades y refuerzo
  movil.js             Acceso desde el móvil en la red de casa
  rubrica.js           Reglas de la rúbrica (las comparten calificar.js y la revisión)
src/ejecutores/      Ejecutan el código del estudiante
  runner*.js           Python, Java, SQL, Git e inglés
  terminal_simulada.js La terminal de práctica: órdenes de bash sobre un disco en memoria, sin tocar el equipo
  lanzador_contenedor.py  Encierra Python y Java en un AppContainer de Windows
  jaula_python.py      Segunda capa dentro de Python (mensajes claros)
src/contenido/       Lo que se aprende
  retos/               Retos de cada ruta (challenges*.js)
  pruebas/             Pruebas de los retos (tests*.js)
  lecciones/           Lecciones (lessons*.js), guía (guide.js) y tutoriales en lessons_md/
public/              Frontend (HTML, CSS y JS)
data/                Tus cuentas y tu progreso (se crea solo y no se sube a Git)
iniciar.bat          Arranque con la consola visible en Windows
Instalar Forja.bat   Crea los accesos directos de la app
iphone/              App del iPhone sin ordenador: motor, adaptadores, Python y modo sin internet
Forja en el iPhone.bat  Activa o apaga el acceso desde el móvil
app/                 Lanzador sin ventana, instalador de accesos directos e icono
scripts/revisar.js   Revisión automática (la usa el pre-commit)
scripts/copia-datos.js  Copia de seguridad a mano (npm run copia)
pruebas/             Pruebas de Forja (npm test)
.githooks/           Hooks de Git del proyecto (pre-commit)
.claude/agents/      Agentes revisores de Claude Code
.env.example         Plantilla de configuración
```

## Problemas comunes

- **`node` no se reconoce como comando**: instala Node.js y abre una terminal nueva.
- **"No encuentro Python"**: instala Python 3 (en Windows marca *Add python.exe to PATH*) y reinicia el servidor.
- **"No encuentro el JDK en ..."**: instala un JDK 21 y define `JDK_HOME` con su ruta.
- **"No encuentro Git"**: instala Git y reinicia el servidor.
- **`EADDRINUSE` al arrancar**: el puerto 3000 ya está en uso; seguramente Forja ya está abierta (por ejemplo, desde el acceso directo). Cierra el otro servidor o cambia `PORT`.
- **El acceso directo no abre nada**: abre `iniciar.bat` para ver el error en la consola.
- **"Forja está apagada"** en la ventana de la app instalada: ábrela con el acceso directo o con `iniciar.bat` y pulsa Reintentar.
- **Olvidé mi contraseña**: no se puede recuperar. Con el servidor detenido, borra tu usuario de `data/usuarios.json` y vuelve a crearlo con el mismo nombre: tu progreso de `data/progreso/` sigue ahí.

## Tutor Cajos

En cada reto, Tu siguiente paso usa la lista de comprobación y la corrección. Al editar se descarta el diagnóstico anterior. Elige pista, ejemplo o práctica. Inicia python -m cajos.chat.web desde llm-cajos en el puerto 7860 y abre el borrador. Solo incluye el modo, título, paso y hasta 700 caracteres del enunciado. Si el chat está apagado, el paso y la vista previa siguen disponibles.

## Inglés y arquitectura

**Inglés** empieza con tu camino por niveles, de A1 a C1: cuántos retos llevas en cada uno y cuál toca ahora. La ruta **Del B2 al C1** (`82-en-avanzado-*.md` e `ingles_avanzado.js`) tiene 8 lecciones y 10 retos, con una prueba al final de cada nivel. Forja corrige gramática, vocabulario, lectura y dictados; no certifica un nivel ni evalúa cómo conversas. En los retos, cada frase tiene su casilla (`public/hoja-ingles.js`).

Más abajo, elige uno de los 35 videos animados. Cada video tiene cuatro frases. Puedes volver a una frase por su número, escucharla a velocidad lenta y ocultar la traducción. La voz depende del sintetizador del navegador. Si no está disponible, sigue los subtítulos. Desde una lección de inglés, **Ver video y jugar** abre su episodio.

Practica esas frases en **Traduce**, **Ordena** y **Dictado**. El marcador de la partida cuenta aciertos al primer intento. Puedes consultar la solución y volver a practicar.

El módulo **El manual básico** sigue los temas del "Manual básico para aprender inglés" de Hanna Jaff Bosdet: 9 lecciones (`80-en-manual-*.md`), 9 videos y 9 retos. Los textos y ejercicios están escritos para Forja y el PDF original no se incluye.

En **Arquitectura**, sigue el pedido de dos cafés. Empieza por el monolito modular y pulsa **Ver en carpetas**. En **Recorrido**, elige un componente o archivo para ver su responsabilidad y la línea que ejecuta el paso. Compara los nueve diseños. Los fragmentos omiten partes del proyecto, como importaciones y configuración. Los adaptadores SQL y en memoria son alternativas y los consumidores de eventos trabajan de forma independiente.

En **Práctica**, arma el árbol de archivos y resuelve un cambio de requisitos. En **Blurting**, reconstruye las rutas de memoria y compara tus explicaciones con el modelo. Copia tu respuesta en **Mis notas** si quieres conservarla al cambiar de arquitectura.

## Software y desarrollo web

En **Aprender**, sigue los cinco pasos para construir un contador de pedidos. Prueba los botones, lee el código y guarda el ejemplo completo como `index.html` para abrirlo en tu navegador.

## Preparación laboral

Tras iniciar sesión, abre **Trabajo** en la barra principal.

- **Entrevistas** plantea problemas reales y sigue la conversación según lo que contestas. Lo explicamos abajo.
- **Lenguajes** incluye ejemplos de Go, Rust y Kotlin. Selecciona un paso del diagrama para seguir los datos. Puedes copiar el código al editor externo de cada lenguaje.
- **Pruebas técnicas** reúne 46 preguntas de 13 temas. Filtra por nivel y tema, o elige una ronda mixta de hasta 5, hasta 10 o todas las preguntas. Los botones por tema abren todas sus preguntas. Contestas primero con tus palabras y luego ves las opciones; puedes desactivarlo. Hay dos pistas por pregunta y, al responder, la explicación de cada opción, un error común, un caso de empresa y un ejemplo. Tu texto libre no se puntúa ni se guarda; la opción elegida sí cuenta en tu progreso. Al terminar puedes repetir solo los errores. Al salir de la sección se reinicia el simulacro.
- **Mi progreso** muestra competencias, temas, errores que se repiten y tu plan de refuerzo. Se calcula solo con tus respuestas.
- **Publicación y costos** enseña a desplegar un sitio Vite en Cloudflare Pages, Vercel o AWS Amplify. La calculadora estima solo compilación y transferencia de Amplify.

### Entrevistas técnicas

Elige modo, tema, nivel y duración. Puedes escribir o dictar la respuesta.

| Modo | Qué cambia |
| --- | --- |
| Aprendizaje | Evaluación tras cada respuesta, con pistas y reintentos |
| Entrevista real | Sin ayuda ni notas hasta el informe final |
| Prueba técnica | Escribes Python o SQL; se ejecuta de verdad |
| Arquitectura | Diseñas y justificas lo que ganas y pierdes |
| Depuración | Investigas fallos y corriges código roto |
| Inglés | Preguntas y respuestas en inglés, explicaciones en español |

- **Nivel.** Sube tras dos respuestas buenas seguidas y baja tras dos flojas.
- **Nota.** Forja busca en tu texto las ideas clave del caso, dichas con términos técnicos o con palabras corrientes. No entiende todos los matices: si dijiste una idea y no la reconoció, pulsa «Sí lo dije, con otras palabras».
- **Refuerzo.** Las ideas que fallas vuelven otros días hasta que las aciertas sin pistas en tres días distintos.
- **Claude (opcional).** Solo aparece si pones `ANTHROPIC_API_KEY` en `.env`, y hay que activarlo en cada entrevista. Envía tus respuestas de texto a Anthropic y consume saldo. Si falla, se usa la evaluación local.
- **Voz.** Funciona en Chrome y Edge. El navegador puede enviar el audio a su propio servicio. Forja solo guarda el texto que envías.
- **Datos.** Se guardan en tu archivo de progreso, dentro de `data/`.

### Hablar con la IA local

Necesita [Ollama](https://ollama.com) abierto y un modelo: `ollama pull qwen3.5:9b`. Forja usa ese, `qwen3.5:4b` o el primero que encuentre. Para elegir otro, pon `FORJA_MODELO_LOCAL` en `.env`. No está en la app del iPhone.

- **Entrevista dura** (Trabajo → Entrevistas). Una llamada de 3, 5 u 8 preguntas, con dos ataques en cada una y 90 segundos por respuesta. Las preguntas y la nota son de Forja. El modelo ataca, y solo puede sumar una idea si cita tus palabras exactas.
- **Habla en inglés con Sam** (Inglés). Conversa por temas y niveles de A1 a C1, corrige hasta dos errores por turno, da ideas, traduce y prepara un repaso final.
- **Voz.** En Chrome, la voz se transcribe dentro del ordenador después de descargar el idioma una vez. Otros navegadores pueden enviar el audio a su propio servicio. La voz que lee en alto puede ser una de internet, según el navegador.
- **Datos.** Forja no guarda estas conversaciones.

### Editor

Un Visual Studio Code en pequeño para hacer pruebas (`#/editor`, o Practicar → Abrir el editor). Tiene archivos, pestañas, colores, consola y vista previa. Los archivos se guardan en el navegador, por usuario.

- **Python y SQL** usan el mismo ejecutor que los retos, con su jaula. Un archivo puede importar otros `.py` tuyos, leer los de texto y recibir datos con `input()`.
- **JavaScript y HTML** corren en `public/caja.htm`, una página aislada por su cabecera CSP (`src/servidor/caja.js`): no ve la sesión, el progreso ni la red. Si no está aislada, no ejecuta nada.

### Colombia

Cultura general en fichas cortas, con buscador y un juego de preguntas. Los textos están en `public/colombia-datos.js`.

Para añadir casos de entrevista, lee [FORMATO.md](src/contenido/entrevistas/FORMATO.md).

Abre **Notas** y arrastra la barra superior o selecciónala con Tab y usa las flechas. Esc minimiza el bloc. El texto queda en el navegador local bajo el nombre del perfil. Evita guardar claves o datos sensibles.
