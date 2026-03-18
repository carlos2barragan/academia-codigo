# Forja de código

Academia de programación que corre en tu computadora: retos con editor, pruebas reales, lecciones y una guía de experto. Incluye rutas de lógica, Git, Java, Python, estructuras de datos, SQL, backend, infraestructura, agentes de IA, una Parte 2 (Senior) y una Parte 3 (Inglés).

El servidor no tiene dependencias de npm: solo necesitas Node.js para arrancarlo.

## Requisitos

| Programa | ¿Obligatorio? | Para qué |
| --- | --- | --- |
| [Node.js](https://nodejs.org) 18 o superior | Sí | Ejecuta el servidor y la web. |
| [Python](https://www.python.org/downloads/) 3 | Recomendado | Corre las pruebas de los retos de Python, estructuras, agentes y SQL (usa `sqlite3`, que ya viene con Python). |
| JDK 21 (por ejemplo [Temurin](https://adoptium.net)) | Para la ruta de Java | Compila y prueba los retos de Java. |
| [Git](https://git-scm.com) | Para la ruta de Git | Ejecuta los retos de Git. |

Si falta Python, Java o Git, la app sigue funcionando: esos retos te avisarán de qué falta en lugar de ejecutar las pruebas.

Comprueba lo que tienes instalado:

```bash
node --version     # v18 o superior
python --version   # o:  py -3 --version  (en Windows)
git --version
```

## Instalación

```bash
git clone https://github.com/carlos2barragan/academia-codigo.git
cd academia-codigo
```

No hace falta `npm install`: el proyecto no usa paquetes externos.

## Arrancar

**En Windows**, haz doble clic en `iniciar.bat`. Abre el navegador en `http://localhost:3000` y arranca el servidor.

**En cualquier sistema**, desde la carpeta del proyecto:

```bash
npm start
# equivale a:  node server.js
```

Luego abre <http://localhost:3000>. Para detener el servidor, pulsa `Ctrl+C` en la terminal (o cierra la ventana de `iniciar.bat`).

Al arrancar verás en la terminal cómo se van a calificar los retos:

```
Academia de código en http://localhost:3000
Calificación: local por rúbrica (pon ANTHROPIC_API_KEY en .env para calificar con Claude)
```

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

También puedes poner `PORT=4000` en `.env`. Si cambias el puerto, `iniciar.bat` seguirá abriendo el 3000: entra a mano en la dirección nueva.

## Tu progreso

Las notas se guardan en `data/progress.json`, que se crea solo y no se sube a Git. Para empezar de cero, detén el servidor y borra ese archivo.

## Estructura del proyecto

```
server.js            Servidor HTTP: API de retos, progreso y calificación
runner*.js           Ejecutan el código del estudiante (Python, Java, SQL, Git, inglés)
challenges*.js       Retos de cada ruta
tests*.js            Pruebas de los retos
lessons*.js          Lecciones; lessons_md/ tiene los tutoriales en Markdown
guide.js             Guía de experto y rangos
public/              Frontend (HTML, CSS y JS)
iniciar.bat          Arranque rápido en Windows
.env.example         Plantilla de configuración
```

## Problemas comunes

- **`node` no se reconoce como comando**: instala Node.js y abre una terminal nueva.
- **"No encuentro Python"**: instala Python 3 (en Windows marca *Add python.exe to PATH*) y reinicia el servidor.
- **"No encuentro el JDK en ..."**: instala un JDK 21 y define `JDK_HOME` con su ruta.
- **"No encuentro Git"**: instala Git y reinicia el servidor.
- **`EADDRINUSE` al arrancar**: el puerto 3000 ya está en uso; cierra el otro servidor o cambia `PORT`.
