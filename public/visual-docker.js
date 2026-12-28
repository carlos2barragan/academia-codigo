// Datos de "Docker en 5 conceptos" para LecciónVisual (el formato está explicado en leccion-visual.js).
// La terminal es simulada: las salidas son ejemplos recortados y nada llama a Docker.
(() => {
  'use strict';

  const DOCKERFILE = `FROM python:3.13-slim
WORKDIR /app
COPY . .
RUN pip install -r requirements.txt
CMD ["python", "app.py"]`;

  const imagenes = {
    id: 'imagenes', titulo: 'Imágenes y contenedores', corto: 'Imágenes',
    explicacion: 'Una imagen es la plantilla de tu app, con todo lo que necesita para arrancar. Un contenedor es esa plantilla en marcha. Piensa en un molde de galletas: con un solo molde sacas todas las galletas que quieras.',
    clave: 'La imagen es la plantilla; el contenedor, su ejecución.',
    codigo: [{ archivo: 'Terminal', lenguaje: 'bash', texto: `docker build -t web .
docker run -d --name web1 web
docker run -d --name web2 web
docker ps
docker stop web1
docker ps` }],
    pasos: [
      {
        linea: 1, explicacion: '`docker build` lee la receta de esta carpeta (el punto final) y crea una imagen. Con `-t web` le pones nombre.',
        poner: {
          carpeta: { clase: 'archivo', texto: 'Tu carpeta', sub: 'Dockerfile y código', fila: 0 },
          web: { clase: 'imagen', texto: 'web', sub: 'imagen: no se ejecuta', fila: 1 },
        },
        flechas: [{ de: 'carpeta', a: 'web', texto: 'build', fluye: true }], foco: ['web'],
        salida: '$ docker build -t web .\n[+] Building 14.2s (9/9) FINISHED\n => naming to docker.io/library/web',
      },
      {
        linea: 2, explicacion: '`docker run` crea un contenedor a partir de la imagen y lo arranca. `-d` lo deja en segundo plano y te devuelve la terminal.',
        poner: { web1: { clase: 'contenedor', texto: 'web1', sub: 'en marcha', estado: 'corriendo', fila: 2, col: 0, de: 2 } },
        flechas: [{ de: 'web', a: 'web1', texto: 'run', fluye: true }], foco: ['web1'],
        salida: '$ docker run -d --name web1 web\n7c1f0a93d2b8…',
      },
      {
        linea: 3, explicacion: 'De la misma imagen sale otro contenedor. Cada uno funciona por su cuenta, y la imagen no cambia.',
        poner: { web2: { clase: 'contenedor', texto: 'web2', sub: 'en marcha', estado: 'corriendo', fila: 2, col: 1, de: 2 } },
        flechas: [{ de: 'web', a: 'web1' }, { de: 'web', a: 'web2', texto: 'run', fluye: true }], foco: ['web2'],
        salida: '$ docker run -d --name web2 web\ne45b8d07c6a1…',
      },
      {
        linea: 4, explicacion: '`docker ps` lista los contenedores que están en marcha. Aquí aparecen los dos.',
        foco: ['web1', 'web2'],
        salida: '$ docker ps\nCONTAINER ID   IMAGE   STATUS          NAMES\ne45b8d07c6a1   web     Up 5 seconds    web2\n7c1f0a93d2b8   web     Up 20 seconds   web1',
      },
      {
        linea: 5, explicacion: '`docker stop` detiene web1. Sigue existiendo, solo que apagado: `docker start web1` lo encendería otra vez.',
        poner: { web1: { sub: 'detenido', estado: 'parado' } }, foco: ['web1'],
        salida: '$ docker stop web1\nweb1',
      },
      {
        linea: 6, explicacion: 'Ahora `docker ps` solo muestra web2. Para ver también los detenidos, usa `docker ps -a`.',
        foco: ['web2'],
        salida: '$ docker ps\nCONTAINER ID   IMAGE   STATUS          NAMES\ne45b8d07c6a1   web     Up 40 seconds   web2',
      },
    ],
    error: {
      mensaje: 'docker: Error response from daemon: Conflict. The container name "/web1" is already in use by container "7c1f0a93d2b8…".',
      causa: 'ya existe un contenedor llamado web1. Aunque esté detenido, conserva su nombre.',
      solucion: 'vuelve a encenderlo con `docker start web1`, o bórralo y créalo de nuevo:',
      codigo: 'docker rm -f web1\ndocker run -d --name web1 web',
    },
    reto: {
      tipo: 'escribe', lenguaje: 'bash',
      enunciado: 'Arranca **en segundo plano** un contenedor llamado `prueba` a partir de la imagen `web`.',
      pista: 'El orden es: `docker run`, después las opciones y, al final, la imagen. Te hacen falta dos opciones: `-d` y `--name`.',
      solucion: 'docker run -d --name prueba web',
      salida: '91d3c5e7f0a2…\n\nEl contenedor "prueba" está en marcha.',
      logro: 'Imagen al final, opciones antes: ese orden te servirá siempre.',
      pruebas: [
        { texto: 'Usa `docker run`', patron: /^docker (container )?run\b/m, aviso: 'Para crear y arrancar un contenedor, el comando empieza por `docker run`.', terminal: 'No ha arrancado ningún contenedor nuevo.' },
        {
          texto: 'La imagen `web` va al final', patron: /^docker (container )?run .*\bweb(:latest)?$/m,
          aviso: 'La imagen `web` va al final. Lo que escribas detrás de ella ya no son opciones de Docker, sino órdenes para el contenedor.',
          terminal: 'docker: no se pudo arrancar el contenedor: revisa el nombre de la imagen y su posición.',
        },
        { texto: 'Se llama `prueba`', patron: / --name[ =]prueba\b/, aviso: 'Falta el nombre: añade `--name prueba` antes de la imagen.', terminal: '91d3c5e7f0a2…\n\nHa arrancado, pero Docker le ha puesto un nombre al azar.' },
        { texto: 'Queda en segundo plano', patron: / (-d|--detach)\b/, aviso: 'Falta `-d`. Sin esa opción, la terminal se queda ocupada mostrando los mensajes de la app.', terminal: ' * Running on http://0.0.0.0:80\n(la terminal queda ocupada hasta que pulses Ctrl + C)' },
      ],
    },
    hoja: [
      ['docker build -t <nombre> .', 'Crea una imagen con el Dockerfile de esta carpeta.', 'docker build -t web .'],
      ['docker run -d --name <nombre> <imagen>', 'Crea y arranca un contenedor en segundo plano.', 'docker run -d --name web1 web'],
      ['docker ps', 'Lista los contenedores en marcha. Con -a, también los detenidos.', 'docker ps -a'],
      ['docker stop <contenedor>', 'Detiene un contenedor sin borrarlo.', 'docker stop web1'],
      ['docker rm -f <contenedor>', 'Detiene y borra un contenedor.', 'docker rm -f web1'],
    ],
  };

  const capa = (texto, sub, fila) => ({ clase: 'capa', texto, sub, fila, alto: 42 });
  const dockerfile = {
    id: 'dockerfile', titulo: 'Dockerfile', corto: 'Dockerfile',
    explicacion: 'El Dockerfile es la receta de la imagen. Docker sigue sus líneas de arriba abajo al construirla. Como en una receta de bizcocho, eliges la base, pones los ingredientes, los preparas y dices cómo se sirve.',
    clave: 'RUN trabaja al construir la imagen; CMD, al arrancar el contenedor.',
    marco: 'Construcción de la imagen',
    codigo: [{ archivo: 'Dockerfile', lenguaje: 'dockerfile', texto: DOCKERFILE }, { archivo: 'Terminal', lenguaje: 'bash', texto: 'docker build -t web .' }],
    pasos: [
      {
        linea: 1, explicacion: '`FROM` elige la base: una imagen ya hecha que trae Python 3.13. Todo lo demás se apoya en ella.',
        poner: {
          proyecto: { clase: 'archivo', texto: 'Tu carpeta', sub: 'app.py, requirements.txt', fila: 0 },
          desde: capa('FROM', 'Python 3.13', 3.3), img: { cubre: ['desde', 'dir', 'copia', 'instala', 'arranque'], texto: 'imagen web' },
        },
        foco: ['desde'],
      },
      { linea: 2, explicacion: '`WORKDIR` crea la carpeta /app dentro de la imagen y entra en ella. Las líneas siguientes trabajan desde ahí.', poner: { dir: capa('WORKDIR', 'carpeta /app', 2.8) }, foco: ['dir'] },
      {
        linea: 3, explicacion: '`COPY . .` copia los archivos de tu carpeta (primer punto) a la carpeta actual de la imagen (segundo punto).',
        poner: { copia: capa('COPY', 'tus archivos', 2.3) }, flechas: [{ de: 'proyecto', a: 'copia', texto: 'copia', fluye: true }], foco: ['proyecto', 'copia'],
      },
      { linea: 4, explicacion: '`RUN` ejecuta un comando **mientras se construye**. Aquí instala las librerías, que quedan guardadas en la imagen.', poner: { instala: capa('RUN', 'librerías instaladas', 1.8) }, flechas: [], foco: ['instala'] },
      { linea: 5, explicacion: '`CMD` no se ejecuta ahora. Deja anotado qué comando lanzará cada contenedor **al arrancar**.', poner: { arranque: capa('CMD', 'al arrancar: app.py', 1.3) }, foco: ['arranque'] },
      {
        bloque: 1, linea: 1, explicacion: 'Con `docker build` Docker recorre la receta completa y guarda el resultado como la imagen `web`.',
        foco: ['desde', 'dir', 'copia', 'instala', 'arranque'],
        salida: '$ docker build -t web .\n[+] Building 14.2s (9/9) FINISHED\n => [1/4] FROM docker.io/library/python:3.13-slim\n => [2/4] WORKDIR /app\n => [3/4] COPY . .\n => [4/4] RUN pip install -r requirements.txt\n => naming to docker.io/library/web',
      },
    ],
    error: {
      mensaje: 'ERROR: failed to solve: failed to read dockerfile: open Dockerfile: no such file or directory',
      causa: 'estás en otra carpeta, o el archivo tiene otro nombre (por ejemplo, Dockerfile.txt).',
      solucion: 'entra en la carpeta del proyecto, comprueba que existe `Dockerfile`, sin extensión, y construye otra vez.',
      codigo: 'cd mi-proyecto\nls\ndocker build -t web .',
    },
    reto: {
      tipo: 'arregla', lenguaje: 'dockerfile', archivo: 'Dockerfile',
      enunciado: 'La IA escribió este Dockerfile y tiene **dos errores**: uno de orden y otro de instrucción. Encuéntralos y corrígelos.',
      inicial: 'FROM python:3.13-slim\nWORKDIR /app\nRUN pip install -r requirements.txt\nCOPY . .\nRUN python app.py',
      pista: 'Pregúntate dos cosas: ¿existe ya `requirements.txt` en la imagen cuando se intenta instalar? ¿La app debe arrancar al construir o al ejecutar?',
      solucion: DOCKERFILE,
      salida: '[+] Building 14.2s (9/9) FINISHED\n => [3/4] COPY . .\n => [4/4] RUN pip install -r requirements.txt\n => naming to docker.io/library/web',
      logro: 'Primero copiar, luego instalar, y arrancar siempre con CMD.',
      pruebas: [
        { texto: 'Conserva la base y la carpeta de trabajo', patron: /^FROM python:\S+\nWORKDIR \/app$/m, aviso: 'Las dos primeras líneas estaban bien: `FROM python:3.13-slim` y `WORKDIR /app`.', terminal: 'ERROR: la receta ya no empieza por FROM python y WORKDIR /app.' },
        {
          texto: 'Los archivos se copian antes de instalar', patron: /^COPY (\. |requirements\.txt |\S*requirements\.txt )[\s\S]*^RUN pip install .*-r requirements\.txt/m,
          aviso: '`pip install` busca `requirements.txt` cuando todavía no se ha copiado. Pon el `COPY` antes.',
          terminal: ' => ERROR RUN pip install -r requirements.txt\nERROR: Could not open requirements file: [Errno 2] No such file or directory: \'requirements.txt\'',
        },
        { texto: 'Copia todo el código', patron: /^COPY \. (\.|\.\/|\/app\/?)$/m, aviso: 'La imagen también necesita `app.py`: copia toda la carpeta con `COPY . .`', terminal: 'python: can\'t open file \'/app/app.py\': [Errno 2] No such file or directory' },
        {
          texto: 'La app arranca con el contenedor, no al construir', patron: /^(?![\s\S]*^RUN python3? app\.py)[\s\S]*^CMD (\[ ?"python3?", ?"app\.py" ?\]|python3? app\.py)$/m,
          aviso: 'Falta una última línea `CMD ["python", "app.py"]`, con comillas dobles.',
          terminal: 'La imagen se construye, pero el contenedor no sabe que debe lanzar app.py.',
          trampas: [{ patron: /^RUN python3? app\.py/m, aviso: '`RUN python app.py` arranca la app durante la construcción, y esta no termina nunca. Para arrancar se usa `CMD`.', terminal: ' => RUN python app.py   312.4s\n(la construcción no termina: la app se ha quedado en marcha dentro)' }],
        },
      ],
    },
    hoja: [
      ['FROM <imagen>', 'Elige la imagen de partida.', 'FROM python:3.13-slim'],
      ['WORKDIR <carpeta>', 'Crea la carpeta de trabajo y entra en ella.', 'WORKDIR /app'],
      ['COPY <origen> <destino>', 'Copia archivos de tu equipo a la imagen.', 'COPY . .'],
      ['RUN <comando>', 'Ejecuta un comando al construir la imagen.', 'RUN pip install -r requirements.txt'],
      ['CMD ["programa", "argumento"]', 'Define qué se lanza al arrancar el contenedor.', 'CMD ["python", "app.py"]'],
    ],
  };

  const puertos = {
    id: 'puertos', titulo: 'Puertos', corto: 'Puertos',
    explicacion: 'Un contenedor está aislado, así que tu navegador no llega a la app por sí solo. Con `-p` conectas un puerto de tu equipo con otro del contenedor. Es como el portero automático: pulsas el botón 8080 en la calle y suena en el piso 80.',
    clave: '8080 afuera, 80 adentro.',
    marco: 'Tu equipo (host)',
    codigo: [{ archivo: 'Terminal', lenguaje: 'bash', texto: 'docker run -d --name web1 -p 8080:80 web\ndocker port web1\ncurl localhost:8080' }],
    pasos: [
      {
        linea: 1, explicacion: 'Arranca web1. Dentro, la app escucha en el puerto 80, pero ese 80 es del contenedor, no de tu equipo.',
        poner: { web1: { clase: 'contenedor', texto: 'web1', sub: 'la app escucha en el 80', estado: 'corriendo', fila: 2 } }, foco: ['web1'],
        salida: '$ docker run -d --name web1 -p 8080:80 web\n3b9e61f4a7c0…',
      },
      {
        linea: 1, explicacion: '`-p 8080:80` abre el puerto 8080 de tu equipo y lo conecta con el 80 del contenedor. Primero el de afuera, después el de adentro.',
        poner: { puerto: { clase: 'puerto', texto: '8080', sub: 'puerto de tu equipo', fila: 1 } },
        flechas: [{ de: 'puerto', a: 'web1', texto: '8080 → 80' }], foco: ['puerto'],
      },
      { linea: 2, explicacion: '`docker port` te recuerda la conexión: el 80 del contenedor sale por el 8080 de tu equipo.', foco: ['puerto', 'web1'], salida: '$ docker port web1\n80/tcp -> 0.0.0.0:8080' },
      {
        linea: 3, explicacion: '`curl` pide la página a tu propio equipo por el puerto 8080. Docker pasa la petición al 80 del contenedor.',
        poner: { curl: { clase: 'cliente', texto: 'curl', sub: 'localhost:8080', fila: 0 } },
        flechas: [{ de: 'curl', a: 'puerto', texto: 'petición', fluye: true }, { de: 'puerto', a: 'web1', texto: '8080 → 80', fluye: true }], foco: ['curl'],
      },
      {
        linea: 3, explicacion: 'La respuesta vuelve por el mismo camino. En el navegador verías lo mismo si abres http://localhost:8080.',
        flechas: [{ de: 'web1', a: 'puerto', texto: '80 → 8080', fluye: true }, { de: 'puerto', a: 'curl', texto: 'respuesta', fluye: true }], foco: ['curl'],
        salida: '$ curl localhost:8080\n<h1>¡Hola desde web1!</h1>',
      },
    ],
    error: {
      mensaje: 'docker: Error response from daemon: … Bind for 0.0.0.0:8080 failed: port is already allocated.',
      causa: 'otro contenedor ya usa el 8080 de tu equipo. Dos no pueden compartir el mismo puerto de afuera.',
      solucion: 'cambia solo el número de la izquierda. Borra antes el contenedor que quedó a medias, porque conserva el nombre.',
      codigo: 'docker rm web2\ndocker run -d --name web2 -p 8081:80 web',
    },
    reto: {
      tipo: 'escribe', lenguaje: 'bash',
      enunciado: 'La imagen `web` escucha en el puerto 80. Arranca en segundo plano un contenedor llamado `tienda` que puedas abrir en `http://localhost:3000`.',
      pista: 'La dirección del navegador te da el número de afuera. El de adentro es donde escucha la app: `-p afuera:adentro`.',
      solucion: 'docker run -d --name tienda -p 3000:80 web',
      salida: 'a60d2f8be913…\n\n$ curl localhost:3000\n<h1>¡Hola desde tienda!</h1>',
      logro: '3000 afuera, 80 adentro.',
      pruebas: [
        { texto: 'Arranca la imagen `web`', patron: /^docker (container )?run .*\bweb(:latest)?$/m, aviso: 'Empieza por `docker run` y termina con la imagen: `web`.', terminal: 'No ha arrancado ningún contenedor con la imagen web.' },
        {
          texto: 'El 3000 de tu equipo llega al 80 del contenedor', patron: / (-p|--publish)[ =]?(127\.0\.0\.1:|0\.0\.0\.0:)?3000:80(\/tcp)?\b/,
          aviso: 'Falta publicar el puerto con `-p afuera:adentro`.', terminal: 'a60d2f8be913…\n\n$ curl localhost:3000\ncurl: (7) Failed to connect to localhost port 3000',
          trampas: [{ patron: /80:3000/, aviso: 'Los números están al revés. A la izquierda va el de tu equipo (3000) y a la derecha el del contenedor (80).', terminal: 'a60d2f8be913…\n\n$ curl localhost:3000\ncurl: (7) Failed to connect to localhost port 3000' }],
        },
        { texto: 'Se llama `tienda`', patron: / --name[ =]tienda\b/, aviso: 'Falta el nombre: `--name tienda`.', terminal: 'a60d2f8be913…\n\nFunciona, pero Docker le ha puesto un nombre al azar.' },
        { texto: 'Queda en segundo plano', patron: / (-d|--detach)\b/, aviso: 'Añade `-d` para recuperar la terminal.', terminal: ' * Running on http://0.0.0.0:80\n(la terminal queda ocupada hasta que pulses Ctrl + C)' },
      ],
    },
    hoja: [
      ['docker run -p <afuera>:<adentro> <imagen>', 'Conecta un puerto de tu equipo con uno del contenedor.', 'docker run -d --name web1 -p 8080:80 web'],
      ['docker port <contenedor>', 'Muestra qué puertos tiene publicados.', 'docker port web1'],
      ['curl localhost:<afuera>', 'Comprueba que la app responde.', 'curl localhost:8080'],
    ],
  };

  const volumenes = {
    id: 'volumenes', titulo: 'Volúmenes', corto: 'Volúmenes',
    explicacion: 'Lo que un contenedor guarda dentro se pierde cuando lo borras. Un volumen conserva esos datos aparte. Es como una memoria USB: cambias de ordenador y tus archivos siguen en ella.',
    clave: 'El contenedor se puede borrar; el volumen conserva los datos.',
    codigo: [{ archivo: 'Terminal', lenguaje: 'bash', texto: `docker volume create notas
docker run -d --name web1 -v notas:/datos web
docker exec web1 sh -c "echo hola > /datos/nota.txt"
docker rm -f web1
docker run -d --name web2 -v notas:/datos web
docker exec web2 cat /datos/nota.txt` }],
    pasos: [
      { linea: 1, explicacion: '`docker volume create` prepara un espacio con nombre, `notas`, que vive fuera de los contenedores.', poner: { notas: { clase: 'volumen', texto: 'notas', sub: 'volumen vacío', fila: 1.4 } }, foco: ['notas'], salida: '$ docker volume create notas\nnotas' },
      {
        linea: 2, explicacion: '`-v notas:/datos` conecta el volumen a la carpeta /datos del contenedor. A la izquierda, el volumen; a la derecha, la carpeta.',
        poner: { web1: { clase: 'contenedor', texto: 'web1', sub: 'en marcha', estado: 'corriendo', fila: 0, col: 0, de: 2 } },
        flechas: [{ de: 'web1', a: 'notas', texto: '/datos' }], foco: ['web1'], salida: '$ docker run -d --name web1 -v notas:/datos web\n5e20c9b7d418…',
      },
      {
        linea: 3, explicacion: '`docker exec` lanza un comando dentro de web1. Escribe una nota en /datos, así que en realidad queda en el volumen.',
        poner: { notas: { sub: 'nota.txt: "hola"' } }, flechas: [{ de: 'web1', a: 'notas', texto: '/datos', fluye: true }], foco: ['notas'],
        salida: '$ docker exec web1 sh -c "echo hola > /datos/nota.txt"',
      },
      { linea: 4, explicacion: '`docker rm -f` borra web1 y todo lo que tenía dentro. El volumen no se toca.', poner: { web1: { sub: 'borrado', estado: 'borrado' } }, flechas: [], foco: ['notas'], salida: '$ docker rm -f web1\nweb1' },
      {
        linea: 5, explicacion: 'Un contenedor nuevo, web2, se conecta al mismo volumen.', quitar: ['web1'],
        poner: { web2: { clase: 'contenedor', texto: 'web2', sub: 'en marcha', estado: 'corriendo', fila: 0, col: 1, de: 2 } },
        flechas: [{ de: 'web2', a: 'notas', texto: '/datos' }], foco: ['web2'], salida: '$ docker run -d --name web2 -v notas:/datos web\nc83fa16e5d02…',
      },
      { linea: 6, explicacion: 'web2 lee la nota que escribió web1. Los datos sobrevivieron.', flechas: [{ de: 'notas', a: 'web2', texto: 'hola', fluye: true }], foco: ['notas', 'web2'], salida: '$ docker exec web2 cat /datos/nota.txt\nhola' },
    ],
    error: {
      mensaje: '$ docker exec web2 cat /datos/nota.txt\ncat: /datos/nota.txt: No such file or directory',
      causa: 'web2 se creó sin `-v notas:/datos`, o con otro nombre de volumen. Si el nombre no existe, Docker crea un volumen vacío sin avisar.',
      solucion: 'mira los nombres con `docker volume ls` y crea otra vez el contenedor con el correcto.',
      codigo: 'docker volume ls\ndocker rm -f web2\ndocker run -d --name web2 -v notas:/datos web',
    },
    reto: {
      tipo: 'arregla', lenguaje: 'bash',
      enunciado: 'La IA quería guardar las fotos de una app en el volumen `fotos`, dentro de la carpeta `/album`. Su segundo comando falla: arréglalo.',
      inicial: 'docker volume create fotos\ndocker run -d --name galeria -v /album:fotos web',
      pista: 'Funciona como los puertos: a la izquierda, lo de afuera (el volumen); a la derecha, lo de adentro (la carpeta).',
      solucion: 'docker volume create fotos\ndocker run -d --name galeria -v fotos:/album web',
      salida: 'fotos\nb17e4d90a3f6…\n\n"galeria" guarda en el volumen fotos todo lo que escribe en /album.',
      logro: 'Afuera a la izquierda, adentro a la derecha. Igual que con los puertos.',
      pruebas: [
        { texto: 'Crea el volumen `fotos`', patron: /^docker volume create (--name[ =])?fotos$/m, aviso: 'La primera línea estaba bien: `docker volume create fotos`.', terminal: 'Falta el comando que crea el volumen fotos.' },
        {
          texto: 'Conecta `fotos` con la carpeta `/album`', patron: / (-v|--volume)[ =]fotos:\/album\/?(:rw)? /,
          aviso: 'Usa `-v volumen:/carpeta`, con la barra inicial en la carpeta.', terminal: 'fotos\nEl contenedor no tiene el volumen fotos en /album: al borrarlo, perderías las fotos.',
          trampas: [{ patron: /\/album:fotos/, aviso: 'Está al revés: el volumen va a la izquierda y la carpeta del contenedor, a la derecha.', terminal: 'fotos\ndocker: Error response from daemon: invalid volume specification: \'/album:fotos\'' }],
        },
        { texto: 'Arranca `galeria` con la imagen `web`', patron: /^docker (container )?run (?=.*(-d|--detach)\b)(?=.*--name[ =]galeria\b).*\bweb(:latest)?$/m, aviso: 'Conserva el resto del comando: `-d`, `--name galeria` y la imagen `web` al final.', terminal: 'fotos\nEl contenedor galeria no ha arrancado como se esperaba.' },
      ],
    },
    hoja: [
      ['docker volume create <volumen>', 'Crea un espacio para conservar datos.', 'docker volume create notas'],
      ['docker run -v <volumen>:<carpeta> <imagen>', 'Conecta el volumen a una carpeta del contenedor.', 'docker run -d --name web1 -v notas:/datos web'],
      ['docker volume ls', 'Lista los volúmenes.', 'docker volume ls'],
      ['docker volume rm <volumen>', 'Borra un volumen y sus datos para siempre.', 'docker volume rm notas'],
    ],
  };

  const compose = {
    id: 'compose', titulo: 'Docker Compose', corto: 'Compose',
    explicacion: 'Compose describe todos los servicios de tu app en un solo archivo. Un comando los levanta juntos, en una red donde se encuentran por su nombre. Es como una orquesta con partitura: cada músico tiene su parte y todos entran con una señal.',
    clave: 'Un archivo, un comando, todos los servicios.',
    codigo: [{ archivo: 'compose.yaml', lenguaje: 'yaml', texto: `services:
  web:
    build: .
    ports:
      - "8080:80"
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: secreto
    volumes:
      - datos:/var/lib/postgresql/data

volumes:
  datos:` }, { archivo: 'Terminal', lenguaje: 'bash', texto: 'docker compose up -d\ndocker compose down' }],
    pasos: [
      { linea: [1, 2, 3], explicacion: 'Bajo `services` va cada pieza de la app. `web` se construye con el Dockerfile de esta carpeta. De momento es solo un plan.', poner: { web: { clase: 'contenedor', texto: 'web', sub: 'en el plan', estado: 'plan', fila: 1, col: 0, de: 2 } }, foco: ['web'] },
      {
        linea: [4, 5], explicacion: '`ports` es el mismo `-p` de antes: 8080 afuera, 80 adentro.',
        poner: { puerto: { clase: 'puerto', texto: '8080', sub: 'tu equipo', estado: 'plan', fila: 0, col: 0, de: 2 } }, flechas: [{ de: 'puerto', a: 'web', texto: '8080 → 80' }], foco: ['puerto'],
      },
      { linea: [6, 7, 8, 9], explicacion: '`db` es la base de datos. No se construye: usa la imagen `postgres:17`, y `environment` le pasa su contraseña.', poner: { db: { clase: 'contenedor', texto: 'db', sub: 'en el plan', estado: 'plan', fila: 1, col: 1, de: 2 } }, foco: ['db'] },
      {
        linea: [10, 11, 13, 14], explicacion: 'El volumen `datos` guarda la base de datos. Se conecta en `db` y se declara al final del archivo.',
        poner: { datos: { clase: 'volumen', texto: 'datos', sub: 'en el plan', estado: 'plan', fila: 2.2, col: 1, de: 2 } },
        flechas: [{ de: 'puerto', a: 'web', texto: '8080 → 80' }, { de: 'db', a: 'datos', texto: 'guarda' }], foco: ['datos'],
      },
      {
        bloque: 1, linea: 1, explicacion: '`docker compose up -d` lo crea todo a la vez: red, volumen y contenedores. En esa red, web encuentra a la base de datos por su nombre: `db`.',
        poner: {
          red: { cubre: ['web', 'db'], texto: 'red de Compose', rotulo: 'abajo' }, puerto: { estado: '' },
          web: { sub: 'en marcha', estado: 'corriendo' }, db: { sub: 'en marcha', estado: 'corriendo' }, datos: { sub: 'conserva datos', estado: '' },
        },
        flechas: [{ de: 'puerto', a: 'web', texto: '8080 → 80', fluye: true }, { de: 'web', a: 'db', fluye: true }, { de: 'db', a: 'datos', texto: 'guarda', fluye: true }], foco: ['web', 'db'],
        salida: '$ docker compose up -d\n[+] Running 4/4\n ✔ Network tienda_default  Created\n ✔ Volume "tienda_datos"   Created\n ✔ Container tienda-db-1   Started\n ✔ Container tienda-web-1  Started',
      },
      {
        bloque: 1, linea: 2, explicacion: '`docker compose down` borra los contenedores y la red. El volumen se queda, salvo que añadas `-v`.',
        quitar: ['red', 'puerto'], poner: { web: { sub: 'borrado', estado: 'borrado' }, db: { sub: 'borrado', estado: 'borrado' } }, flechas: [], foco: ['datos'],
        salida: '$ docker compose down\n[+] Running 3/3\n ✔ Container tienda-web-1  Removed\n ✔ Container tienda-db-1   Removed\n ✔ Network tienda_default  Removed',
      },
    ],
    error: {
      mensaje: 'connection to server at "localhost" (127.0.0.1), port 5432 failed: Connection refused',
      causa: 'dentro del contenedor web, `localhost` es el propio web, no tu equipo ni la base de datos.',
      solucion: 'usa el nombre del servicio como dirección.',
      codigo: 'Antes:  postgresql://postgres:secreto@localhost:5432/postgres\nAhora:  postgresql://postgres:secreto@db:5432/postgres',
    },
    reto: {
      tipo: 'escribe', lenguaje: 'yaml', archivo: 'compose.yaml',
      enunciado: 'Escribe un archivo con dos servicios. `web` se construye con esta carpeta y se abre en `http://localhost:8080` (dentro escucha en el 80). `cache` usa la imagen `redis:8`.',
      inicial: 'services:\n',
      pista: 'Los dos servicios van a la misma altura, debajo de `services`. Dentro de cada uno, dos espacios más: `build` y `ports` en web, `image` en cache.',
      solucion: 'services:\n  web:\n    build: .\n    ports:\n      - "8080:80"\n  cache:\n    image: redis:8',
      salida: '$ docker compose up -d\n[+] Running 3/3\n ✔ Network tienda_default    Created\n ✔ Container tienda-cache-1  Started\n ✔ Container tienda-web-1    Started',
      logro: 'Con dos servicios o con diez, el comando es el mismo.',
      pruebas: [
        { texto: '`web` se construye con esta carpeta', patron: /^services\.web\.build(\.context)?=\.\/?$/m, aviso: 'Dentro de `services`, crea `web:` y, debajo, `build: .`', terminal: 'No hay ningún servicio web que construir.' },
        {
          texto: 'El 8080 de tu equipo llega al 80 de `web`', patron: /^services\.web\.ports=8080:80$/m, aviso: 'Dentro de `web`, añade `ports:` y, debajo, `- "8080:80"`.',
          terminal: ' ✔ Container tienda-web-1  Started\n\n$ curl localhost:8080\ncurl: (7) Failed to connect to localhost port 8080',
          trampas: [{ patron: /^services\.web\.ports=80:8080$/m, aviso: 'Los puertos están al revés: 8080 afuera, 80 adentro.' }],
        },
        {
          texto: '`cache` usa la imagen `redis:8`', patron: /^services\.cache\.image=redis:8$/m, aviso: 'Falta el servicio `cache:` con `image: redis:8`, a la misma altura que `web`.',
          terminal: ' ✔ Container tienda-web-1  Started\n(no hay ningún servicio cache)',
          trampas: [{ patron: /^services\.web\.cache/m, aviso: '`cache` ha quedado dentro de `web`. Quítale espacios hasta que ambos estén a la misma altura.' }],
        },
      ],
    },
    hoja: [
      ['docker compose up -d', 'Crea y arranca todos los servicios.', 'docker compose up -d --build'],
      ['docker compose ps', 'Muestra el estado de los servicios.', 'docker compose ps'],
      ['docker compose logs <servicio>', 'Enseña los mensajes de un servicio.', 'docker compose logs web'],
      ['docker compose down', 'Borra contenedores y red. Con -v también borra los datos.', 'docker compose down'],
    ],
  };

  const COMPOSE_FINAL = `services:
  web:
    build: .
    ports:
      - "8080:80"
    environment:
      DATABASE_URL: postgresql://postgres:secreto@db:5432/postgres
    depends_on:
      - db
  db:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: secreto
    volumes:
      - recados:/var/lib/postgresql/data

volumes:
  recados:`;

  const leccion = {
    titulo: 'Docker en 5 conceptos',
    archivo: 'docker-en-5-conceptos',
    gancho: '¿Sientes que eres malísimo en Docker?',
    intro: 'No te falta memoria: te falta ver qué hace cada pieza. El uso diario de Docker se resume en **5 conceptos**. Los verás moverse mientras avanza el código, y los comandos dejarán de parecer una lista para memorizar.',
    modulos: [imagenes, dockerfile, puertos, volumenes, compose],
    quiz: [
      {
        pregunta: 'Tienes una imagen y arrancas tres contenedores con ella. ¿Cuántas imágenes hay ahora?',
        opciones: [
          { texto: 'Tres', porque: 'Arrancar un contenedor no copia la imagen.' },
          { texto: 'Una', ok: true, porque: 'los tres contenedores comparten la misma plantilla.' },
          { texto: 'Ninguna: se gastó', porque: 'La imagen no se consume, igual que un molde.' },
        ],
      },
      {
        pregunta: '¿Qué línea del Dockerfile decide qué se lanza al arrancar el contenedor?',
        opciones: [
          { texto: '`RUN python app.py`', porque: '`RUN` se ejecuta al construir la imagen.' },
          { texto: '`COPY app.py .`', porque: '`COPY` solo mete el archivo en la imagen.' },
          { texto: '`CMD ["python", "app.py"]`', ok: true, porque: '`CMD` queda anotado y se ejecuta en cada arranque.' },
        ],
      },
      {
        pregunta: 'Arrancaste con `-p 5000:80`. ¿Qué dirección abres en el navegador?',
        opciones: [
          { texto: '`localhost:5000`', ok: true, porque: 'el número de la izquierda es el de tu equipo.' },
          { texto: '`localhost:80`', porque: 'El 80 es el puerto de adentro.' },
          { texto: '`localhost:5080`', porque: 'Los puertos no se suman: se conectan.' },
        ],
      },
      {
        pregunta: 'Borras un contenedor que guardaba sus datos en un volumen con nombre. ¿Qué pasa con los datos?',
        opciones: [
          { texto: 'Se borran con él', porque: 'Eso pasaría si estuvieran solo dentro del contenedor.' },
          { texto: 'Siguen en el volumen', ok: true, porque: 'puedes conectarlo a un contenedor nuevo y ahí estarán.' },
          { texto: 'Pasan a la imagen', porque: 'La imagen no cambia por lo que hagan sus contenedores.' },
        ],
      },
      {
        pregunta: 'En Compose, el servicio `web` quiere hablar con el servicio `db`. ¿Qué dirección usa?',
        opciones: [
          { texto: '`localhost`', porque: 'Dentro de web, `localhost` es el propio web.' },
          { texto: '`8080`', porque: 'Ese puerto es para entrar desde tu equipo.' },
          { texto: '`db`', ok: true, porque: 'en la red de Compose, cada servicio se encuentra por su nombre.' },
        ],
      },
    ],
    proyecto: {
      titulo: 'un muro de recados',
      explicacion: 'Vas a levantar una web donde se dejan recados y una base de datos que los conserva. La app y su Dockerfile ya están escritos: descárgalos en una carpeta nueva. Tu trabajo es el archivo que une las piezas, `compose.yaml`.',
      archivos: [
        { nombre: 'app.py', lenguaje: 'python', texto: `import os

import psycopg
from flask import Flask, redirect, request
from markupsafe import escape

app = Flask(__name__)


def conectar():
    db = psycopg.connect(os.environ["DATABASE_URL"])
    db.execute("CREATE TABLE IF NOT EXISTS recados (id serial PRIMARY KEY, texto text NOT NULL)")
    return db


@app.get("/")
def muro():
    with conectar() as db:
        filas = db.execute("SELECT texto FROM recados ORDER BY id DESC").fetchall()
    lista = "".join(f"<li>{escape(texto)}</li>" for (texto,) in filas)
    return f"""<h1>Muro de recados</h1>
<form method="post"><input name="texto" maxlength="200" required> <button>Dejar recado</button></form>
<ul>{lista}</ul>"""


@app.post("/")
def dejar():
    texto = request.form.get("texto", "").strip()[:200]
    if texto:
        with conectar() as db:
            db.execute("INSERT INTO recados (texto) VALUES (%s)", (texto,))
    return redirect("/")


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=80)
` },
        { nombre: 'requirements.txt', lenguaje: 'texto', texto: 'flask>=3,<4\npsycopg[binary]>=3.2,<4\n' },
        { nombre: 'Dockerfile', lenguaje: 'dockerfile', texto: DOCKERFILE + '\n' },
      ],
      reto: {
        tipo: 'escribe', lenguaje: 'yaml', archivo: 'compose.yaml',
        enunciado: 'Completa `compose.yaml` para que web y base de datos funcionen juntas y los recados no se pierdan. La app lee la dirección de la base de datos en la variable `DATABASE_URL`, con esta forma: `postgresql://postgres:CONTRASEÑA@SERVICIO:5432/postgres`. Usa `secreto` como contraseña de práctica.',
        inicial: 'services:\n  web:\n    build: .\n\n  db:\n    image: postgres:17\n',
        pista: 'Copia la forma del concepto 5 y añade dos cosas a `web`: `environment` con `DATABASE_URL` y `depends_on` con `db`. En la dirección, SERVICIO es `db`.',
        solucion: COMPOSE_FINAL,
        salida: '$ docker compose up -d --build\n[+] Running 4/4\n ✔ Network recados_default   Created\n ✔ Volume "recados_recados"  Created\n ✔ Container recados-db-1    Started\n ✔ Container recados-web-1   Started\n\n$ curl localhost:8080\n<h1>Muro de recados</h1>',
        logro: 'Has unido los 5 conceptos en un solo archivo. Ahora levántalo en tu equipo.',
        pruebas: [
          { texto: '`web` se construye con esta carpeta', patron: /^services\.web\.build(\.context)?=\.\/?$/m, aviso: 'El servicio `web` necesita `build: .`', terminal: 'No hay ningún servicio web que construir.' },
          { texto: 'La web se abre en el 8080', patron: /^services\.web\.ports=8080:80$/m, aviso: 'Añade `ports:` a `web` con `- "8080:80"`. La app escucha en el 80.', terminal: '$ curl localhost:8080\ncurl: (7) Failed to connect to localhost port 8080' },
          { texto: '`db` usa PostgreSQL 17', patron: /^services\.db\.image=postgres:17([.-]\S+)?$/m, aviso: 'El servicio `db` necesita `image: postgres:17`, a la misma altura que `web`.', terminal: 'No hay ningún servicio db con PostgreSQL 17.' },
          { texto: '`db` tiene su contraseña', patron: /^services\.db\.environment[.=]POSTGRES_PASSWORD=secreto$/m, aviso: 'Añade `environment:` a `db` con `POSTGRES_PASSWORD: secreto`.', terminal: 'db-1  | Error: Database is uninitialized and superuser password is not specified.\ndb-1 exited with code 1' },
          {
            texto: '`web` sabe dónde está la base de datos', patron: /^services\.web\.environment[.=]DATABASE_URL=postgres(ql)?:\/\/postgres:secreto@db(:5432)?\/postgres$/m,
            aviso: 'Añade `environment:` a `web` con `DATABASE_URL: postgresql://postgres:secreto@db:5432/postgres`.', terminal: 'web-1  | KeyError: \'DATABASE_URL\'',
            trampas: [
              { patron: /DATABASE_URL=\S*@(localhost|127\.0\.0\.1)/, aviso: 'Dentro de `web`, `localhost` es el propio web. Usa el nombre del servicio: `db`.', terminal: 'web-1  | connection to server at "localhost" (127.0.0.1), port 5432 failed: Connection refused' },
              { patron: /^services\.web\.environment[.=]DATABASE_URL=/m, aviso: 'Revisa la dirección: contraseña `secreto` y servicio `db`.', terminal: 'web-1  | no se pudo conectar con la base de datos: dirección o contraseña incorrecta' },
            ],
          },
          { texto: '`web` arranca después de `db`', patron: /^services\.web\.depends_on(=db$|\.db)/m, aviso: 'Añade `depends_on:` a `web` con `- db`.', terminal: 'web y db arrancan a la vez, sin un orden fijo.' },
          { texto: 'Los recados se guardan en un volumen', patron: /^services\.db\.volumes=recados:\/var\/lib\/postgresql\/data$/m, aviso: 'Añade `volumes:` a `db` con `- recados:/var/lib/postgresql/data`.', terminal: 'Funciona, pero los recados no están en el volumen "recados".' },
          { texto: 'El volumen está declarado', patron: /^volumes\.recados=/m, aviso: 'Al final del archivo, sin espacios delante, declara `volumes:` y, debajo, `recados:`', terminal: 'service "db" refers to undefined volume recados: invalid compose project' },
        ],
      },
      pasos: [
        'Guarda los cuatro archivos en una carpeta llamada `recados` y abre ahí la terminal, con Docker Desktop encendido.',
        'Ejecuta `docker compose up -d --build`. La primera vez tarda unos minutos.',
        'Abre `http://localhost:8080` y deja un recado. Si sale un error, espera unos segundos y recarga: la base de datos tarda en prepararse.',
        'Ejecuta `docker compose down`, levántalo otra vez con `docker compose up -d` y recarga. El recado sigue ahí, gracias al volumen.',
        'Cuando termines, `docker compose down -v` borra también el volumen con los recados.',
      ],
    },
  };

  const datos = { 'l-docker-5-conceptos': leccion };
  if (typeof module !== 'undefined') module.exports = datos;
  else window.leccionesVisuales = { ...window.leccionesVisuales, ...datos };
})();
