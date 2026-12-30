// Recursos (#/recursos): dónde buscar información, librerías, práctica e inspiración.
// Para añadir uno basta una línea en su sección: r(nombre, enlace, para qué sirve, idioma). Son enlaces a webs de otros:
// Forja no los abre sola ni les envía nada. Lo que escribes solo sale cuando pulsas uno de los buscadores.
(() => {
  'use strict';
  const r = (n, u, d, i = 'en') => ({ n, u, d, i });
  const secciones = [
    { id: 'informacion', corto: 'Información', titulo: 'Buscar información', texto: 'Empieza por la documentación oficial. Los foros, después, y mirando la fecha.', items: [
      r('MDN Web Docs', 'https://developer.mozilla.org/es/', 'La referencia de HTML, CSS, JavaScript y HTTP.', 'es'),
      r('Python', 'https://docs.python.org/es/3/', 'Documentación oficial. Mira antes la biblioteca estándar: trae más de lo que crees.', 'es'),
      r('Microsoft Learn: .NET', 'https://learn.microsoft.com/es-es/dotnet/', 'C#, ASP.NET Core y Entity Framework.', 'es'),
      r('JavaScript.info', 'https://es.javascript.info/', 'JavaScript moderno explicado desde cero hasta lo avanzado.', 'es'),
      r('React', 'https://es.react.dev/', 'La guía oficial, con ejemplos que puedes editar.', 'es'),
      r('Dev.java', 'https://dev.java/learn/', 'Tutoriales oficiales de Java.'),
      r('Pro Git', 'https://git-scm.com/book/es/v2', 'El libro de Git, entero y gratis.', 'es'),
      r('Docker Docs', 'https://docs.docker.com/', 'Guías, referencia y buenas prácticas de imágenes.'),
      r('Kubernetes', 'https://kubernetes.io/es/docs/home/', 'Conceptos y tutoriales oficiales. Parte está en inglés.', 'es'),
      r('Terraform', 'https://developer.hashicorp.com/terraform/tutorials', 'Tutoriales oficiales de HashiCorp.'),
      r('DevDocs', 'https://devdocs.io/', 'Muchas documentaciones en un solo buscador. Funciona sin conexión.'),
      r('Stack Overflow', 'https://stackoverflow.com/', 'Tu error, casi seguro, ya lo tuvo alguien. Lee también los comentarios.'),
      r('OWASP Cheat Sheets', 'https://cheatsheetseries.owasp.org/', 'Cómo hacer bien contraseñas, sesiones, SQL y todo lo delicado.'),
    ] },
    { id: 'sql', corto: 'SQL', titulo: 'SQL y bases de datos', texto: 'Para entender índices, practicar consultas y dibujar tus tablas.', items: [
      r('Use The Index, Luke', 'https://use-the-index-luke.com/es', 'El mejor sitio para entender los índices, con dibujos. Vale para casi todas las bases de datos.', 'es'),
      r('PostgreSQL: Indexes', 'https://www.postgresql.org/docs/current/indexes.html', 'El capítulo oficial: tipos de índice, varias columnas y cuándo usarlos.'),
      r('PostgreSQL: Using EXPLAIN', 'https://www.postgresql.org/docs/current/using-explain.html', 'Cómo leer un plan de ejecución y saber si se usa tu índice.'),
      r('SQLite: Query Planning', 'https://www.sqlite.org/queryplanner.html', 'Cómo usa SQLite los índices para decidir el camino. Es la base que usan los retos de Forja.'),
      r('SQLBolt', 'https://sqlbolt.com/', 'Lecciones cortas con ejercicios en el navegador. Ideal para empezar.'),
      r('SQLZoo', 'https://sqlzoo.net/', 'Más ejercicios por temas, de fácil a difícil.'),
      r('PostgreSQL Exercises', 'https://pgexercises.com/', 'Práctica seria sobre una misma base de datos: joins, agregaciones y fechas.'),
      r('SQL Murder Mystery', 'https://mystery.knightlab.com/', 'Resuelve un asesinato haciendo consultas. Perfecto para un día sin ganas.'),
      r('DB Fiddle', 'https://www.db-fiddle.com/', 'Prueba SQL en PostgreSQL, MySQL o SQLite sin instalar nada.'),
      r('explain.dalibo.com', 'https://explain.dalibo.com/', 'Convierte un plan de PostgreSQL en un dibujo. No pegues datos privados de tu empresa.'),
      r('dbdiagram.io', 'https://dbdiagram.io/home', 'Escribe tus tablas y dibuja el diagrama.'),
    ] },
    { id: 'librerias', corto: 'Librerías', titulo: 'Encontrar librerías', texto: 'Mira primero si tu lenguaje ya lo trae. Después, compara dos o tres antes de instalar.', items: [
      r('PyPI', 'https://pypi.org/', 'Los paquetes de Python. Se instalan con pip.'),
      r('npm', 'https://www.npmjs.com/', 'Los paquetes de JavaScript y Node.'),
      r('NuGet', 'https://www.nuget.org/', 'Los paquetes de .NET.'),
      r('Maven Central', 'https://central.sonatype.com/', 'Los paquetes de Java.'),
      r('Awesome Python', 'https://github.com/vinta/awesome-python', 'Librerías de Python ordenadas por lo que hacen.'),
      r('Awesome Node.js', 'https://github.com/sindresorhus/awesome-nodejs', 'Lo mismo para Node.'),
      r('Awesome .NET', 'https://github.com/quozd/awesome-dotnet', 'Lo mismo para .NET.'),
      r('Awesome Java', 'https://github.com/akullpp/awesome-java', 'Lo mismo para Java.'),
      r('npm trends', 'https://npmtrends.com/', 'Compara cuánto se descargan varios paquetes de npm.'),
      r('Bundlephobia', 'https://bundlephobia.com/', 'Cuánto pesa un paquete de npm antes de ponerlo en tu web.'),
      r('OSV', 'https://osv.dev/', 'Busca si un paquete tiene fallos de seguridad conocidos.'),
      r('Choose a License', 'https://choosealicense.com/', 'Qué te permite cada licencia, en lenguaje claro.'),
    ] },
    { id: 'practica', corto: 'Practicar', titulo: 'Practicar', texto: 'Para cuando quieras escribir código y no leer.', items: [
      r('Exercism', 'https://exercism.org/', 'Ejercicios gratis en muchos lenguajes, con mentoría.'),
      r('Codewars', 'https://www.codewars.com/', 'Retos cortos con niveles. Después ves cómo lo resolvieron los demás.'),
      r('NeetCode', 'https://neetcode.io/', 'Algoritmos en un orden lógico, con explicación.'),
      r('LeetCode', 'https://leetcode.com/', 'El tipo de ejercicio de las entrevistas. Empieza por Easy.'),
      r('Advent of Code', 'https://adventofcode.com/', 'Una historia con acertijos de programación cada diciembre. Los años anteriores siguen abiertos.'),
      r('Learn Git Branching', 'https://learngitbranching.js.org/?locale=es_ES', 'Git como un juego: ves moverse las ramas.', 'es'),
      r('Killercoda', 'https://killercoda.com/', 'Terminales de Linux y Kubernetes en el navegador.'),
      r('Frontend Mentor', 'https://www.frontendmentor.io/', 'Te dan un diseño y tú lo programas.'),
      r('regex101', 'https://regex101.com/', 'Prueba expresiones regulares y te explica cada parte.'),
    ] },
    { id: 'inspiracion', corto: 'Ideas', titulo: 'Inspirarte', texto: 'Ideas de proyectos y diseños. Mira tres, anota lo que te guste y haz el tuyo.', items: [
      r('Ideas de proyectos de roadmap.sh', 'https://roadmap.sh/projects', 'Proyectos por nivel, con los requisitos escritos.'),
      r('App Ideas', 'https://github.com/florinpop17/app-ideas', 'Ideas de aplicaciones, de principiante a avanzado.'),
      r('Build your own X', 'https://github.com/codecrafters-io/build-your-own-x', 'Construye tu propia base de datos, tu Git o tu servidor web y entiende cómo funcionan.'),
      r('RealWorld', 'https://github.com/realworld-apps/realworld', 'La misma aplicación hecha con muchas tecnologías. Buenísimo para leer código.'),
      r('Public APIs', 'https://github.com/public-apis/public-apis', 'APIs gratis para tus proyectos: clima, películas, mapas y más.'),
      r('Kaggle Datasets', 'https://www.kaggle.com/datasets', 'Datos reales para practicar SQL y análisis.'),
      r('GitHub Trending', 'https://github.com/trending', 'Lo que más interesa hoy, por lenguaje.'),
      r('Good First Issue', 'https://goodfirstissue.dev/', 'Tareas fáciles en proyectos abiertos, para tu primera contribución.'),
      r('Mobbin', 'https://mobbin.com/', 'Pantallas de aplicaciones reales, por tipo. Pide cuenta.'),
      r('Awwwards', 'https://www.awwwards.com/', 'Webs premiadas por su diseño.'),
      r('Dribbble', 'https://dribbble.com/', 'Ideas visuales. Son bonitas, pero no siempre se pueden usar.'),
      r('CodePen', 'https://codepen.io/', 'Efectos y componentes con su código a la vista.'),
      r('Lucide', 'https://lucide.dev/', 'Iconos libres y sencillos.'),
      r('Google Fonts', 'https://fonts.google.com/', 'Letras gratis para tus webs.'),
      r('Coolors', 'https://coolors.co/', 'Crea una paleta de colores en un minuto.'),
    ] },
    { id: 'publicar', corto: 'Publicar', titulo: 'Publicar con seguridad', texto: 'Pasa tu página por aquí antes de enseñarla. Usa estas pruebas solo en webs tuyas.', items: [
      r('HTTP Observatory', 'https://developer.mozilla.org/en-US/observatory', 'Mozilla puntúa las cabeceras de seguridad de tu web y explica cada una.'),
      r('SSL Labs', 'https://www.ssllabs.com/ssltest/', 'Comprueba si tu HTTPS está bien configurado.'),
      r('CSP Evaluator', 'https://csp-evaluator.withgoogle.com/', 'Pega tu Content-Security-Policy y te dice por dónde se puede saltar.'),
      r('Gitleaks', 'https://github.com/gitleaks/gitleaks', 'Busca claves y contraseñas en tu proyecto y en su historial de Git.'),
      r('Secretos y Dependabot en GitHub', 'https://docs.github.com/es/code-security/dependabot', 'Avisos cuando una librería tuya tiene un fallo conocido.', 'es'),
      r('OWASP Top 10', 'https://owasp.org/www-project-top-ten/', 'Los riesgos más graves de las aplicaciones web.'),
      r('Web Security Academy', 'https://portswigger.net/web-security', 'Laboratorios gratis para practicar ataques y defensas, legalmente.'),
      r('ZAP', 'https://www.zaproxy.org/', 'Escáner gratuito para buscar fallos en tu propia web.'),
      r('Have I Been Pwned', 'https://haveibeenpwned.com/', 'Mira si tu correo salió en una filtración.'),
      r("Let's Encrypt", 'https://letsencrypt.org/es/', 'Certificados HTTPS gratis. Muchos hostings ya lo usan por ti.', 'es'),
      r('PageSpeed Insights', 'https://pagespeed.web.dev/', 'Velocidad y problemas de tu página, en móvil y en PC.'),
      r('WAVE', 'https://wave.webaim.org/', 'Errores de accesibilidad marcados sobre tu página.'),
      r('Squoosh', 'https://squoosh.app/', 'Reduce el peso de una foto viendo el antes y el después.'),
      r('GitHub Pages', 'https://docs.github.com/es/pages', 'Publica una página sencilla gratis.', 'es'),
      r('Cloudflare Pages', 'https://pages.cloudflare.com/', 'Publica desde un repositorio y elige tus cabeceras.'),
      r('Search Console', 'https://search.google.com/search-console/about', 'Cómo te ve Google y qué páginas encuentra.'),
      r('UptimeRobot', 'https://uptimerobot.com/', 'Te avisa si tu página se cae.'),
    ] },
    { id: 'aprender', corto: 'Aprender más', titulo: 'Aprender más a fondo', texto: 'Mapas, cursos y lecturas para cuando quieras ir más lejos.', items: [
      r('roadmap.sh', 'https://roadmap.sh/', 'Mapas de qué aprender según el trabajo: backend, DevOps, IA.'),
      r('freeCodeCamp en español', 'https://www.freecodecamp.org/espanol/', 'Cursos y artículos gratis.', 'es'),
      r('midudev', 'https://midu.dev/', 'JavaScript, React e IA, en español.', 'es'),
      r('CS50', 'https://cs50.harvard.edu/x/', 'El curso de introducción a la informática de Harvard. Gratis.'),
      r('Refactoring.Guru', 'https://refactoring.guru/es', 'Patrones de diseño con dibujos.', 'es'),
      r('System Design Primer', 'https://github.com/donnemartin/system-design-primer', 'Cómo se diseñan sistemas grandes. Muy usado para entrevistas.'),
      r('microservices.io', 'https://microservices.io/', 'Patrones de microservicios, con sus pegas.'),
      r('Libros de SRE de Google', 'https://sre.google/books/', 'Cómo se opera un sistema de verdad. Gratis en línea.'),
      r('Designing Data-Intensive Applications', 'https://dataintensive.net/', 'El libro de referencia sobre datos y sistemas. De pago.'),
      r('Building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents', 'Patrones para construir agentes de IA.'),
      r('Documentación de Claude', 'https://platform.claude.com/docs', 'La API, las herramientas y los prompts.'),
      r('Model Context Protocol', 'https://modelcontextprotocol.io/', 'El estándar abierto para dar herramientas a una IA.'),
      r('Hugging Face Learn', 'https://huggingface.co/learn', 'Cursos gratis de modelos abiertos y agentes.'),
      r('DEV', 'https://dev.to/', 'Artículos de programadores. También puedes publicar los tuyos.'),
    ] },
  ];
  const librerias = {
    lenguajes: ['Python', 'JavaScript', '.NET'],
    filas: [
      { para: 'Llamar a una API', opciones: [['httpx', 'https://pypi.org/project/httpx/'], ['fetch · ya viene', 'https://developer.mozilla.org/es/docs/Web/API/Fetch_API'], ['HttpClient · ya viene', 'https://learn.microsoft.com/es-es/dotnet/api/system.net.http.httpclient']] },
      { para: 'Crear una API', opciones: [['FastAPI', 'https://fastapi.tiangolo.com/es/'], ['Express', 'https://expressjs.com/'], ['ASP.NET Core', 'https://learn.microsoft.com/es-es/aspnet/core/']] },
      { para: 'Base de datos', opciones: [['SQLAlchemy', 'https://www.sqlalchemy.org/'], ['Prisma', 'https://www.prisma.io/docs'], ['EF Core', 'https://learn.microsoft.com/es-es/ef/core/']] },
      { para: 'Validar datos', opciones: [['Pydantic', 'https://pypi.org/project/pydantic/'], ['Zod', 'https://zod.dev/'], ['FluentValidation', 'https://www.nuget.org/packages/FluentValidation']] },
      { para: 'Pruebas', opciones: [['pytest', 'https://pypi.org/project/pytest/'], ['Vitest', 'https://vitest.dev/'], ['xUnit', 'https://xunit.net/']] },
      { para: 'Fechas', opciones: [['datetime · ya viene', 'https://docs.python.org/es/3/library/datetime.html'], ['date-fns', 'https://date-fns.org/'], ['DateOnly · ya viene', 'https://learn.microsoft.com/es-es/dotnet/api/system.dateonly']] },
      { para: 'Guardar contraseñas', opciones: [['argon2-cffi', 'https://pypi.org/project/argon2-cffi/'], ['argon2', 'https://github.com/ranisalt/node-argon2'], ['BCrypt.Net-Next', 'https://www.nuget.org/packages/BCrypt.Net-Next']] },
      { para: 'Registros (logs)', opciones: [['logging · ya viene', 'https://docs.python.org/es/3/library/logging.html'], ['Pino', 'https://getpino.io/'], ['Serilog', 'https://www.nuget.org/packages/Serilog']] },
      { para: 'Leer y crear Excel', opciones: [['openpyxl', 'https://pypi.org/project/openpyxl/'], ['ExcelJS', 'https://github.com/exceljs/exceljs'], ['ClosedXML', 'https://www.nuget.org/packages/ClosedXML']] },
      { para: 'Gráficos', opciones: [['Matplotlib', 'https://pypi.org/project/matplotlib/'], ['Chart.js', 'https://www.chartjs.org/'], ['ScottPlot', 'https://www.nuget.org/packages/ScottPlot']] },
    ],
  };
  const en = (antes) => (texto) => antes + encodeURIComponent(texto);
  const google = en('https://www.google.com/search?q=');
  const buscadores = [
    { n: 'Google', url: google },
    { n: 'Stack Overflow', url: en('https://stackoverflow.com/search?q=') },
    { n: 'MDN', url: en('https://developer.mozilla.org/es/search?q=') },
    { n: 'GitHub', url: en('https://github.com/search?type=repositories&q=') },
    { n: 'PyPI', url: en('https://pypi.org/search/?q=') },
    { n: 'npm', url: en('https://www.npmjs.com/search?q=') },
    { n: 'NuGet', url: en('https://www.nuget.org/packages?q=') },
    { n: 'PostgreSQL', url: en('https://www.postgresql.org/search/?q=') },
  ];

  const llano = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  // "índices" también encuentra "índice".
  const coincide = (texto, donde) => llano(texto).split(/\s+/).filter(Boolean)
    .every((p) => llano(donde).includes(p.length > 4 ? p.replace(/s$/, '') : p));
  const filtraLibrerias = (texto) => librerias.filas.filter((f) => coincide(texto, [f.para, ...f.opciones.map(([n]) => n)].join(' ')));
  function filtra(texto, seccion = '') {
    return secciones.filter((s) => !seccion || s.id === seccion)
      .flatMap((s) => s.items.map((x) => ({ ...x, seccion: s.id, titulo: s.titulo })))
      .filter((x) => coincide(texto, `${x.n} ${x.d} ${x.titulo}`));
  }

  // Las pistas de los retos son texto: "sqlite.org/lang_with.html", "docs.python.org: bisect" o una búsqueda entre comillas.
  // Una dirección se abre; "sitio: tema" busca el tema en ese sitio; lo demás es una búsqueda.
  const SITIO = /^((?:[a-z0-9-]+\.)+(?:org|com|net|io|dev|sh|me|guru|uk|ms|edu)(?:\/[\w./#?=&%~+-]*)?)(.*)$/i;
  function enlaceDe(pista) {
    const m = String(pista).trim().match(SITIO);
    if (!m) return google(pista);
    const tema = m[2].match(/^:\s*(.+)$/);
    return tema ? google(`${tema[1]} site:${m[1]}`) : 'https://' + m[1];
  }

  if (typeof module !== 'undefined') { module.exports = { secciones, librerias, buscadores, filtra, filtraLibrerias, enlaceDe }; return; }

  const FUERA = 'target="_blank" rel="noopener noreferrer"';
  window.ForjaRecursos = (c) => {
    const { main, esc } = c;
    const fuera = (u, texto) => `<a href="${esc(u)}" ${FUERA}>${esc(texto)}</a>`;
    if (c.parts[0] && !secciones.some((s) => s.id === c.parts[0])) return window.paginaError(main);
    let seccion = secciones.some((s) => s.id === c.parts[0]) ? c.parts[0] : '';
    main.innerHTML = `<section class="rec">
      <h1>¿Qué estás buscando?</h1>
      <label class="rec-busca"><span>Escribe un tema, un error o lo que quieres construir</span>
        <input type="search" autocomplete="off" placeholder="Por ejemplo: índices, excel, ideas"></label>
      <div class="rec-fuera" hidden></div>
      <div class="rec-chips" role="group" aria-label="Tipo de recurso">${[{ id: '', corto: 'Todo' }, ...secciones].map((s) =>
        `<button type="button" data-id="${s.id}">${esc(s.corto)}</button>`).join('')}</div>
      <a class="rec-publicar" href="#/publicar"><b>¿Vas a publicar una página?</b> <span>Revisa antes su seguridad con esta lista</span></a>
      <p class="rec-cuenta" role="status"></p>
      <div class="rec-lista"></div>
      <p class="rec-pie">Son webs de otras personas y pueden cambiar. ¿No sabes cómo preguntar? <a href="#/leccion/l-buscar">Aprende a buscar y a elegir una librería</a>.</p>
    </section>`;
    const $ = (s) => main.querySelector(s);
    const campo = $('input'), lista = $('.rec-lista'), otros = $('.rec-fuera');
    const ficha = (x) => `<li><a href="${esc(x.u)}" ${FUERA}><b>${esc(x.n)}</b><small>${x.i === 'es' ? 'Español' : 'Inglés'}</small><span>${esc(x.d)}</span></a></li>`;
    const comparador = (filas) => `<h3>¿Cuál uso para…?</h3><p>Una opción conocida para cada cosa. No es la única: compárala antes de decidir.</p>
      <div class="rec-tabla" tabindex="0" role="region" aria-label="Librerías por tarea"><table><thead><tr><th scope="col">Quiero</th>${librerias.lenguajes.map((l) => `<th scope="col">${esc(l)}</th>`).join('')}</tr></thead>
      <tbody>${filas.map((f) => `<tr><th scope="row">${esc(f.para)}</th>${f.opciones.map(([n, u]) => `<td>${fuera(u, n)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    function pinta() {
      const texto = campo.value.trim();
      const hallados = filtra(texto, seccion);
      const filas = !seccion || seccion === 'librerias' ? filtraLibrerias(texto) : [];
      const total = hallados.length + (texto ? filas.length : 0);
      for (const b of main.querySelectorAll('[data-id]')) b.setAttribute('aria-pressed', String(b.dataset.id === seccion));
      otros.hidden = !texto;
      otros.innerHTML = texto ? `<span>Buscar «${esc(texto)}» en</span>${buscadores.map((b) => fuera(b.url(texto), b.n)).join('')}` : '';
      $('.rec-cuenta').textContent = !texto ? '' : total ? `${total} ${total === 1 ? 'resultado' : 'resultados'} en la lista` : 'Nada en la lista. Prueba con uno de los buscadores de arriba.';
      lista.innerHTML = secciones.map((s) => {
        const suyos = hallados.filter((x) => x.seccion === s.id);
        const suyas = s.id === 'librerias' ? filas : [];
        return suyos.length + suyas.length ? `<section><h2>${esc(s.titulo)}</h2><p>${esc(s.texto)}</p>${suyos.length ? `<ul>${suyos.map(ficha).join('')}</ul>` : ''}${suyas.length ? comparador(suyas) : ''}</section>` : '';
      }).join('');
    }
    campo.oninput = pinta;
    $('.rec-chips').onclick = (e) => {
      const b = e.target.closest('[data-id]');
      if (!b) return;
      seccion = b.dataset.id;
      pinta();
    };
    pinta();
  };
  window.ForjaRecursos.enlaceDe = enlaceDe;
})();
