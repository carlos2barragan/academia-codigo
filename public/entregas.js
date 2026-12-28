// Entregas guiadas de BusTicket para la semana 3. Usan el formato de proyecto de leccion-visual.js y se abren en #/lista/entrega-N.
// Van entre las entregas 4 y 9: parten del código de la 4. No son lecciones nuevas, sino práctica de las que ya existen.
(() => {
  'use strict';
  const enNode = typeof module !== 'undefined';
  const bus = enNode ? require('./busticket') : window.busTicket;
  const lenguaje = (n) => (n.endsWith('.cs') ? 'csharp' : /\.ya?ml$/.test(n) ? 'yaml' : n === 'Dockerfile' ? 'dockerfile' : 'texto');
  const archivos = (...nombres) => nombres.map((nombre) => ({ nombre, lenguaje: lenguaje(nombre), texto: bus[nombre] }));

  const entregas = {
    5: {
      rotulo: 'BusTicket, entrega 5', titulo: 'pruebas que avisan antes que un cliente',
      explicacion: 'El lunes pruebas reglas sueltas, que tardan milisegundos. El martes arrancas la API entera contra un PostgreSQL de usar y tirar, y compruebas que 50 compras a la vez no venden de más.',
      comandos: 'dotnet new xunit -n BusTicket.Tests -f net10.0\ndotnet add BusTicket.Tests reference BusTicket.csproj\ndotnet add BusTicket.Tests package Microsoft.AspNetCore.Mvc.Testing --version "10.0.*"\ndotnet add BusTicket.Tests package Testcontainers.PostgreSql --version "4.*"\nrm BusTicket.Tests/UnitTest1.cs',
      archivos: archivos('Reglas.cs', 'BusTicket.Tests/ReglasTests.cs', 'BusTicket.Tests/ApiDePrueba.cs', 'BusTicket.Tests/ApiTests.cs'),
      cambios: [
        { archivo: 'BusTicket.csproj', busca: '    <TargetFramework>net10.0</TargetFramework>', pon: '    <DefaultItemExcludes>$(DefaultItemExcludes);BusTicket.Tests/**</DefaultItemExcludes>' },
        { archivo: 'Acceso.cs', busca: 'if (datos.Precio <= 0 || datos.Puestos is < 1 or > 60)', cambia: 'if (!Reglas.ViajeValido(datos))' },
        { archivo: 'Cuentas.cs', busca: '|| datos.Clave.Length < 12 || Encoding.UTF8.GetByteCount(datos.Clave) > 72)', cambia: '|| !Reglas.ClaveValida(datos.Clave))' },
      ],
      pasos: [
        'Ejecuta los comandos dentro de la carpeta `BusTicket`. El cambio en `BusTicket.csproj` evita que la API intente compilar también las pruebas.',
        '**Lunes.** Crea `Reglas.cs` y `ReglasTests.cs`, y haz los otros dos cambios. Ejecuta `dotnet test BusTicket.Tests`: salen 7 pruebas en verde, porque cada `InlineData` cuenta como una.',
        'Comprueba que las pruebas sirven: cambia el `60` de `Reglas.cs` por `61`, mira cuál falla y déjalo como estaba.',
        '**Martes.** Enciende Docker Desktop y añade `ApiDePrueba.cs` y `ApiTests.cs`. Testcontainers crea un PostgreSQL aparte y lo borra al terminar: tu base de datos no se toca.',
        'Repite `dotnet test BusTicket.Tests`: ahora son 14. Registran usuarios de verdad y comprueban permisos, el límite de compra y que una sesión anulada deje de valer.',
        'Rompe la compra a propósito: quita `&& v.Libres > 0` de `Compras.cs`. La prueba de las 50 compras tiene que fallar. Devuélvelo a su sitio.',
        'Te toca: escribe la prueba de `GET /viajes/{id}`, con 200 si existe y 404 si no. Haz commit, incluida la carpeta `Migrations`, y sube la entrega.',
      ],
    },
    6: {
      rotulo: 'BusTicket, entrega 6', titulo: 'tu primer Dockerfile de .NET',
      explicacion: 'El miércoles escribes el `Dockerfile`. El jueves, un `compose.yaml` que arranca la base de datos, aplica las migraciones y solo entonces abre la API.',
      archivos: archivos('Salud.cs', 'Dockerfile', '.dockerignore', 'compose.yaml'),
      cambios: [
        { archivo: 'Program.cs', busca: 'app.MapCuentas();', pon: 'app.MapSalud();' },
      ],
      pasos: [
        '**Miércoles.** Escribe el `Dockerfile` a mano, sin copiar y pegar, y di en voz alta qué hace cada línea. Compila con una imagen grande, que lleva el SDK, y publica en otra más pequeña, que solo ejecuta.',
        'Si descargas `.dockerignore`, comprueba que conserva el punto inicial. Evita que `.env`, `.git` y las pruebas entren en la imagen.',
        'Ejecuta `docker build -t busticket .` dos veces. La segunda es casi instantánea: Docker reutiliza las capas que no cambiaron.',
        'Cambia una letra de `Salud.cs` y construye otra vez. `dotnet restore` sigue en caché porque el `.csproj` se copió antes que el resto.',
        '**Jueves.** Crea `.env` con una línea, `POSTGRES_PASSWORD=practica`. Ejecuta `git status`: `.env` no debe aparecer.',
        'Crea `compose.yaml` y ejecuta `docker compose up -d --build`. Con `docker compose ps -a`, `migraciones` aparece como `Exited (0)`: hizo su trabajo y terminó bien.',
        'Abre `http://localhost:8080/salud` y `http://localhost:8080/viajes`. Regístrate, entra y compra un tiquete. Ejecuta `docker compose down` y vuelve a levantarlo: la compra sigue ahí gracias al volumen. Con `down -v` la borrarías.',
        'Redis ya arranca, aunque BusTicket no lo usa hasta la entrega 9. Haz commit y sube la entrega.',
      ],
    },
    7: {
      rotulo: 'BusTicket, entrega 7', titulo: 'GitHub comprueba cada push',
      explicacion: 'En cada push, GitHub crea una máquina vacía, ejecuta tus pruebas y construye las dos imágenes. Si algo falla, lo sabes antes de publicar.',
      archivos: archivos('.github/workflows/ci.yml'),
      pasos: [
        'Guarda el archivo exactamente en `.github/workflows/ci.yml`. GitHub no lo encuentra en otra carpeta.',
        'Antes de subirlo, ejecuta en tu equipo sus tres comandos: `dotnet test` y los dos `docker build`. Si fallan aquí, fallarán allí.',
        'Sube el cambio y abre la pestaña **Actions** de tu repositorio. Las pruebas usan PostgreSQL sin configurar nada, porque la máquina de GitHub ya trae Docker.',
        'Crea una rama, rompe una prueba, súbela y abre un pull request. Mira la cruz roja, lee el registro hasta encontrar el nombre de la prueba y corrígela.',
        'Fíjate en `permissions`: el trabajo solo puede leer el código. Tampoco usa ningún secreto, y así debe seguir.',
        'Pon en el README un enlace a tus ejecuciones de Actions. Haz commit y sube la entrega.',
      ],
    },
    8: {
      rotulo: 'BusTicket, entrega 8', titulo: 'una URL que puedes enviar',
      explicacion: 'Publicas BusTicket en Render, que construye tu `Dockerfile` desde GitHub. Es un ejemplo: con otro servicio cambian los botones, no los pasos.',
      archivos: [],
      cambios: [
        { archivo: 'Program.cs', busca: 'if (app.Environment.IsDevelopment())\n{', cambia: 'if (app.Environment.IsDevelopment()) app.MapOpenApi();\nif (app.Environment.IsDevelopment() || app.Configuration.GetValue<bool>("DatosDePrueba"))\n{' },
        { archivo: 'Program.cs', busca: 'GetRequiredService<BusContext>());\n    app.MapOpenApi();', cambia: 'GetRequiredService<BusContext>());' },
      ],
      pasos: [
        'Lee los límites del plan gratuito, consultados en diciembre de 2026 en `render.com/docs/free`. La API se duerme tras 15 minutos sin visitas y tarda cerca de un minuto en despertar. **La base de datos caduca a los 30 días** y no tiene copias de seguridad.',
        'Haz el cambio en `Program.cs`, pasa las pruebas y súbelo. Con él, los viajes de ejemplo también aparecen en internet si activas `DatosDePrueba`.',
        'En Render, crea una base de datos **Postgres** gratuita. Te dará una dirección interna y otra externa, con este formato: `postgresql://USUARIO:CLAVE@SERVIDOR/BASE`.',
        '.NET la necesita escrita así: `Host=SERVIDOR;Database=BASE;Username=USUARIO;Password=CLAVE;SSL Mode=Require`. Prepara las dos, la interna y la externa, y no las guardes en el repositorio.',
        'Crea las tablas desde tu equipo con la externa. En Git Bash, ejecuta `read -rs ConnectionStrings__Bus`, pega la conexión y pulsa Intro: no se verá ni quedará en el historial. Después, `export ConnectionStrings__Bus`.',
        'Ejecuta `docker compose build migraciones` y `docker compose run --rm --no-deps -e ConnectionStrings__Bus migraciones`. Debe terminar en `Done.` Cierra esa terminal y limita en Render qué direcciones IP pueden entrar a la base desde fuera.',
        'Crea un **Web Service** con tu repositorio, en la misma región que la base y con lenguaje **Docker**. Añade cuatro variables: `ConnectionStrings__Bus` con la conexión interna, `PORT` con `8080`, `ASPNETCORE_FORWARDEDHEADERS_ENABLED` con `true` y `DatosDePrueba` con `true`.',
        'La tercera variable le dice a la API que la visita llegó por HTTPS, aunque Render se la pase por HTTP. Así la cookie de sesión sale marcada como `secure`.',
        'En los ajustes, pon `/salud` como ruta de comprobación y **After CI Checks Pass** en Auto-Deploy: solo se publica lo que pasó tus pruebas.',
        'Abre `https://TU-SERVICIO.onrender.com/salud` y después `/viajes`. Comprueba también que `/openapi/v1.json` responde 404: en producción no se muestra.',
        'Ensaya un fallo: publica un cambio pequeño y vuelve a la versión anterior con **Rollback**. Render desactiva entonces el despliegue automático: vuelve a activarlo.',
        'Si un cambio trae una migración nueva, aplícala antes de publicar el código que la usa. Es una demostración: regístrate solo con correos inventados, como `ana@ejemplo.test`.',
        'Pon la URL en el README y apunta en tu calendario el día en que caduca la base de datos. Haz commit y sube la entrega.',
      ],
    },
  };
  if (enNode) module.exports = entregas;
  else window.entregasBusTicket = entregas;
})();
