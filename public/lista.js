// La ruta "Listo para aplicar": 5 semanas, del 28 de diciembre de 2026 al 31 de enero de 2027.
// Los temas están cerrados hasta que termine: reutiliza lecciones y solo añade las del grupo `lista`.
(() => {
  'use strict';
  const INICIO = [2026, 11, 28];
  const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const REPARTO = [['1 h', 'Lección'], ['1 h 40 min', 'BusTicket'], ['20 min', 'Inglés']];

  // Cada día: [lecciones, trabajo en BusTicket, lección de inglés, entrega guiada (opcional, de entregas.js)]. El domingo es la entrega y el simulacro.
  const semanas = [
    {
      titulo: 'ASP.NET Core, PostgreSQL y EF Core',
      dias: [
        [['net-aspnet'], 'Haz la API de práctica de la lección en una carpeta aparte. Crea en GitHub el repositorio BusTicket, con un README que diga qué hará.', 'en-dev'],
        [['net-datos', 'sql-consultas'], 'Instala Docker Desktop y arranca PostgreSQL. Practica con `SELECT` y `JOIN` antes de usar EF Core.', 'en-lectura-2'],
        [['app-modelo'], 'Entrega 1: crea el proyecto, las tablas y la primera migración.', 'en-escritura-2'],
        [['ruta-058', 'ruta-061', 'ruta-063'], 'Termina la entrega 1. Añade `GET /viajes/{id}`, que responda 404 si el viaje no existe.', 'en-presente'],
        [['app-rendimiento'], 'Entrega 2: el listado paginado y su índice.', 'en-palabras-1'],
        [['ruta-062', 'ruta-066'], 'Mide el N+1 en una rama aparte y anota el antes y el después en el README.', 'en-preguntas'],
      ],
      entrega: 'API de viajes con PostgreSQL: listar, consultar y comprar sin vender de más.',
      simulacro: ['¿Cómo evitas vender dos veces el último puesto?', '¿Qué es el problema N+1 y cómo lo detectas?', '¿Cuándo conviene un índice y qué cuesta?', '¿Qué hace una migración y cómo la aplicas en producción?'],
      ingles: 'en-entrevista-1',
    },
    {
      titulo: 'Identidad y seguridad',
      dias: [
        [['app-acceso'], 'Entrega 3: documento OpenAPI y creación de viajes solo para administradores.', 'en-trabajo'],
        [['ruta-049', 'ruta-050'], 'Prueba tu API sin token, como cliente y como administrador. Guarda las tres peticiones en un archivo `.http`.', 'en-pasado'],
        [['app-seguridad'], 'Entrega 4: registro y entrada con bcrypt.', 'en-escritura-1'],
        [['ruta-087', 'seguridad'], 'Escribe una consulta vulnerable a inyección SQL en una rama local, demuéstralo con una prueba y corrígela.', 'en-modales'],
        [['ruta-051', 'ruta-052'], 'Comprueba qué pasa con datos vacíos, enormes o repetidos, y prueba el límite de intentos de `/login`.', 'en-lectura-3'],
        [['ruta-084', 'ruta-091', 'cloud-iam-redes'], 'Comprueba que no hay secretos en Git y revisa las dependencias con `dotnet list package --vulnerable`.', 'en-vocab'],
      ],
      entrega: 'BusTicket con cuentas, roles y una sección "Seguridad" en el README.',
      simulacro: ['¿Dónde guardarías la sesión de una web y por qué?', '¿Qué diferencia hay entre un 401 y un 403?', '¿CORS protege tu API?', '¿Por qué bcrypt y no SHA-256 para contraseñas?', 'Explica OAuth 2.0 a alguien que no programa.'],
      ingles: 'en-entrevista-2',
    },
    {
      titulo: 'Pruebas, Docker, CI/CD y despliegue',
      dias: [
        [['ruta-076', 'ruta-077'], 'Entrega 5, primera parte: crea `BusTicket.Tests` con xUnit y prueba las reglas que no necesitan base de datos.', 'en-perfect', 5],
        [['ruta-078', 'of-depurar'], 'Entrega 5, segunda parte: prueba la API entera con `WebApplicationFactory`. Cubre lista, 404, 401, 403 y compra sin puestos.', 'en-escritura-2', 5],
        [['docker-5-conceptos'], 'Entrega 6, primera parte: escribe el `Dockerfile` de BusTicket.', 'en-phrasal', 6],
        [['docker-compose'], 'Entrega 6, segunda parte: levanta la API, PostgreSQL y Redis con un solo `docker compose up`.', 'en-escuchar', 6],
        [['of-cicd', 'ruta-079'], 'Entrega 7: haz que GitHub Actions compile y ejecute las pruebas en cada push.', 'en-lectura-2', 7],
        [['cloud-desplegar'], 'Entrega 8: despliega en un servicio con capa gratuita y consigue tu URL pública. Antes, lee sus límites.', 'en-collocations', 8],
      ],
      entrega: 'Pruebas en verde en GitHub y BusTicket en una URL pública.',
      simulacro: ['¿Qué diferencia hay entre una prueba unitaria y una de integración?', '¿Qué pasa desde que haces push hasta que el cambio está publicado?', '¿Qué diferencia hay entre una imagen y un contenedor?', 'Un despliegue falla. ¿Qué haces primero?'],
      ingles: 'en-entrevista-3',
    },
    {
      titulo: 'IA, logs y Redis',
      dias: [
        [['app-cache'], 'Entrega 9: la lista de rutas con Redis y ETag.', 'en-condicionales'],
        [['ruta-074'], 'Añade logs con campos a la compra. No registres claves, tokens ni correos.', 'en-escritura-3'],
        [['app-ia'], 'Entrega 10: el asistente, con el modelo de prueba.', 'en-pronun'],
        [['ruta-094', 'sen-ia'], 'Haz que el asistente responda dudas de equipaje a partir de un documento tuyo y cite la parte que usó.', 'en-hablar'],
        [['ag-llm-herramientas', 'ruta-095'], 'Escribe 10 preguntas de prueba para el asistente. Incluye dos que intenten saltarse las normas.', 'en-lectura-1'],
        [['app-mapa'], 'Escribe `docs/decisiones.md` con tres tecnologías del mapa: cuáles no usas todavía y por qué.', 'en-palabras-2'],
      ],
      entrega: 'Asistente con pruebas, logs útiles y tus decisiones escritas.',
      simulacro: ['¿Cómo evitas que la caché enseñe datos viejos?', '¿Quién ejecuta la función en function calling?', '¿Cómo te proteges de la prompt injection?', '¿Cuándo usarías una cola y cuándo no?', '¿Cómo sabes si una respuesta de RAG es buena?'],
      ingles: 'en-entrevista-2',
    },
    {
      titulo: 'Entrevistas, SQL, algoritmos y CV',
      dias: [
        [['sql-agrupar', 'ruta-059'], 'Escribe tres consultas de negocio: ocupación por ruta, ingresos por mes y rutas sin ventas.', 'en-entrevista-1'],
        [['est-fundamentos', 'patrones'], 'Resuelve dos retos de algoritmos sin ayuda. Después, explica el coste de cada solución.', 'en-conversa-1'],
        [['proy-github'], 'Deja el README listo: qué resuelve, cómo arrancarlo, capturas y decisiones.', 'en-escritura-3'],
        [['ruta-096', 'ruta-099'], 'Escribe tu CV en una página. BusTicket va arriba, con resultados que hayas medido.', 'en-trabajo'],
        [['sen-datos'], 'Prepara una demostración de 3 minutos y grábate explicándola.', 'en-entrevista-2'],
        [['arq-elegir'], 'Busca cinco ofertas que encajen, apúntalas en el tablero y adapta el CV a cada una.', 'en-entrevista-3'],
      ],
      entrega: 'BusTicket presentable, CV terminado y primeras postulaciones enviadas.',
      simulacro: ['Cuéntame un proyecto del que estés orgulloso.', '¿Qué decisión de BusTicket cambiarías hoy?', 'Escribe una consulta con la ocupación media por ruta.', '¿Cómo encontrarías un duplicado en una lista? ¿Cuánto cuesta?', '¿Qué no sabes todavía y cómo lo aprenderías?'],
      ingles: 'en-entrevista-3',
    },
  ];

  // Mapa de progreso: [id, tema, lección]
  const temas = [
    ['Semana 1', [['aspnet', 'APIs con ASP.NET Core', 'net-aspnet'], ['modelo', 'Normalización', 'app-modelo'], ['acid', 'Transacciones y ACID', 'app-modelo'], ['migraciones', 'Migraciones', 'app-modelo'], ['n1', 'Problema N+1', 'app-rendimiento'], ['indices', 'Índices y EXPLAIN', 'app-rendimiento']]],
    ['Semana 2', [['openapi', 'OpenAPI', 'app-acceso'], ['sesiones', 'Cookies y tokens', 'app-acceso'], ['oauth', 'OAuth 2.0', 'ruta-049'], ['roles', 'Roles y permisos', 'app-acceso'], ['tls', 'HTTPS y TLS', 'app-seguridad'], ['cors', 'CORS y CSP', 'app-seguridad'], ['bcrypt', 'Contraseñas con bcrypt', 'app-seguridad'], ['owasp', 'OWASP Top 10', 'ruta-087']]],
    ['Semana 3', [['xunit', 'Pruebas con xUnit', 'net-datos'], ['integracion', 'Pruebas de integración', 'ruta-076'], ['docker', 'Docker y Compose', 'docker-5-conceptos'], ['cicd', 'CI/CD', 'of-cicd'], ['despliegue', 'Despliegue', 'cloud-desplegar']]],
    ['Semana 4', [['cache', 'Caché HTTP', 'app-cache'], ['redis', 'Redis', 'app-cache'], ['logs', 'Logs', 'ruta-074'], ['estructura', 'Salidas estructuradas', 'app-ia'], ['funciones', 'Function calling', 'app-ia'], ['streaming', 'Streaming', 'app-ia'], ['rag', 'RAG y evaluación', 'sen-ia']]],
    ['Semana 5', [['sql', 'SQL de entrevista', 'sql-agrupar'], ['algoritmos', 'Algoritmos básicos', 'est-fundamentos'], ['presentarte', 'Presentarte y contar tu proyecto', 'en-entrevista-1']]],
    ['Mapa rápido', ['Kafka', 'RabbitMQ', 'WebSockets', 'SSE', 'gRPC', 'GraphQL', 'Nginx', 'Elasticsearch', 'Observabilidad', 'Throttling', 'Circuit breaker', 'Replicación', 'Sharding', 'CAP']
      .map((t) => ['mapa-' + t.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, ''), t, 'app-mapa'])],
  ];
  const ESTADOS = [['domino', 'Lo domino'], ['entiendo', 'Lo entiendo'], ['despues', 'Después']];
  const FUERA = 'Go, Ruby, PHP, Rust, SOAP, SAML, LXC, Solr, Memcached, service mesh, Cassandra, Neo4j, ClickHouse e InfluxDB';

  const CAMPOS = [['empresa', 'Empresa'], ['cargo', 'Cargo'], ['stack', 'Stack'], ['salario', 'Salario'], ['fecha', 'Fecha'], ['estado', 'Estado'], ['paso', 'Siguiente paso']];
  const FASES = ['Por enviar', 'Enviada', 'Entrevista', 'Prueba técnica', 'Oferta', 'Rechazada'];

  // Días completos entre fechas de calendario: UTC evita errores con el cambio de hora.
  const indiceDe = (fecha) => Math.round((Date.UTC(fecha.getFullYear(), fecha.getMonth(), fecha.getDate()) - Date.UTC(...INICIO)) / 86400000);
  function dia(i) {
    if (!(i >= 0 && i < semanas.length * 7)) return null;
    const semana = Math.floor(i / 7), n = i % 7, s = semanas[semana];
    const fecha = new Date(INICIO[0], INICIO[1], INICIO[2] + i);
    if (n === 6) return { i, semana, n, fecha, cierre: true, lecciones: [], bus: s.entrega, ingles: s.ingles };
    const [lecciones, bus, ingles, guia] = s.dias[n];
    return { i, semana, n, fecha, cierre: false, lecciones, bus, ingles, guia };
  }
  function cuenta(mapa) {
    const total = { domino: 0, entiendo: 0, despues: 0 };
    for (const [, lista] of temas) for (const [id] of lista) total[estadoDe(mapa, id)] += 1;
    return total;
  }
  const estadoDe = (mapa, id) => (ESTADOS.some(([e]) => e === mapa?.[id]) ? mapa[id] : 'despues');
  // Devuelve la postulación limpia, o null si falta lo imprescindible.
  function postulacion(datos) {
    const p = Object.fromEntries(CAMPOS.map(([c]) => [c, String(datos[c] ?? '').trim().slice(0, 200)]));
    if (!p.empresa || !p.cargo) return null;
    if (!FASES.includes(p.estado)) p.estado = FASES[0];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p.fecha)) p.fecha = '';
    return p;
  }

  function pintaGuia(ctx, numero, entrega) {
    const { main, read, write } = ctx;
    const guardadas = read('lista:entregas', {}), hechas = guardadas && typeof guardadas === 'object' ? guardadas : {};
    document.title = `BusTicket, entrega ${numero} · Forja`;
    main.innerHTML = '<div class="li"><p><a href="#/lista">Volver a Listo para aplicar</a></p><h1>BusTicket · Semana 3</h1><section class="lv"></section></div>';
    window.LeccionVisual.pintaEntrega(main.querySelector('.lv'), entrega, {
      pinta: window.pintaCodigo, hecha: hechas[numero] === true,
      alMarcar: (si) => write('lista:entregas', { ...read('lista:entregas', {}), [numero]: si }),
    });
  }

  async function mount(ctx) {
    const numero = ctx.parts[0]?.match(/^entrega-(\d+)$/)?.[1], guiada = window.entregasBusTicket[numero];
    if (guiada) return pintaGuia(ctx, numero, guiada);
    if (ctx.parts[0]) return window.paginaError(ctx.main);
    const { main, read, write, esc } = ctx;
    const { lecciones } = await ctx.api('/api/lessons');
    // Si se cambió de página mientras cargaba, no se pinta encima de la nueva.
    if (window.ForjaEspacio.current() !== ctx) return;
    const titulos = Object.fromEntries(lecciones.map((l) => [l.id, l.titulo]));
    const rico = (t) => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>');
    const enlace = (id) => `<a href="#/leccion/l-${id}">${esc(titulos['l-' + id] || id)}</a>`;
    const fecha = (d) => d.toLocaleDateString('es', { day: 'numeric', month: 'long' });
    const lista = (clave, vacio) => { const v = read(clave, vacio); return v && typeof v === 'object' && Array.isArray(v) === Array.isArray(vacio) ? v : vacio; };
    let hechos = lista('lista:dias', {}), mapa = lista('lista:mapa', {}), postulaciones = lista('lista:postulaciones', []);
    const hoy = indiceDe(new Date());

    const tareas = (d) => (d.cierre
      ? [['Entrega en GitHub', rico(d.bus)], ['Simulacro de entrevista', `<ol>${semanas[d.semana].simulacro.map((p) => `<li>${esc(p)}</li>`).join('')}</ol><p>Responde en voz alta, sin mirar, dos minutos por pregunta. Grábate y anota qué te costó.</p>`], ['Inglés · 20 min', enlace(d.ingles)]]
      : [[`Lección · ${REPARTO[0][0]}`, d.lecciones.map(enlace).join('<br>')], [`BusTicket · ${REPARTO[1][0]}`, rico(d.bus) + (d.guia ? `<br><a href="#/lista/entrega-${d.guia}">Abrir la entrega ${d.guia} paso a paso</a>` : '')], [`Inglés · ${REPARTO[2][0]}`, enlace(d.ingles)]]);
    const casillas = (d) => `<ul class="li-tareas">${tareas(d).map(([nombre, html], k) => `<li><input type="checkbox" id="li-${d.i}-${k}" data-tarea="${d.i}-${k}" ${hechos[`${d.i}-${k}`] ? 'checked' : ''}>
      <div><label for="li-${d.i}-${k}">${nombre}</label><div>${html}</div></div></li>`).join('')}</ul>`;
    const nombreDia = (d) => `${DIAS[d.n]} ${fecha(d.fecha)}`;
    const hechosDe = (s) => [0, 1, 2, 3, 4, 5, 6].flatMap((n) => [0, 1, 2].map((k) => `${s * 7 + n}-${k}`)).filter((k) => hechos[k]).length;

    const actual = dia(hoy);
    const cabecera = hoy < 0 ? `<h2>Empieza el ${fecha(dia(0).fecha)}</h2>${casillasPrevias()}`
      : actual ? `<h2>Hoy: ${nombreDia(actual)}</h2><p>Día ${hoy + 1} de 35 · Semana ${actual.semana + 1}: ${semanas[actual.semana].titulo}</p>`
        : '<h2>Las cinco semanas han terminado</h2><p>El plan sigue aquí para repasar. Continúa con tus postulaciones.</p>';
    function casillasPrevias() { return '<p>Puedes mirar el plan y preparar el repositorio antes.</p>'; }

    main.innerHTML = `<div class="li">
      <h1>Listo para aplicar</h1>
      <p class="li-intro">Cinco semanas, del 28 de diciembre al 31 de enero, con 3 horas al día: 1 h de lección, 1 h 40 min de BusTicket y 20 min de inglés. Todo gira alrededor de un solo proyecto, <strong>BusTicket</strong>.</p>
      <section class="li-hoy">${cabecera}<div data-hoy></div></section>
      <section><h2>Plan por semanas</h2><div data-semanas></div></section>
      <section><h2>Mapa de progreso</h2><p>Marca con honestidad. "Lo domino" es que lo has construido y puedes explicarlo sin mirar. Todo empieza en "Después".</p>
        <p class="li-cuenta" role="status"></p>
        ${temas.map(([grupo, lista]) => `<details${grupo === `Semana ${(actual?.semana ?? 0) + 1}` ? ' open' : ''}><summary>${grupo}</summary>${lista.map(([id, tema, leccion]) => `<fieldset class="li-tema"><legend>${esc(tema)}</legend>
          <div>${ESTADOS.map(([e, texto]) => `<label class="li-${e}"><input type="radio" name="li-${id}" value="${e}" data-tema="${id}" ${estadoDe(mapa, id) === e ? 'checked' : ''}><span>${texto}</span></label>`).join('')}
          <a href="#/leccion/l-${leccion}" aria-label="Estudiar ${esc(tema)}">Estudiar</a></div></fieldset>`).join('')}</details>`).join('')}
        <p class="li-fuera"><strong>Fuera de la ruta por ahora:</strong> ${FUERA}. No se añaden temas hasta el 31 de enero.</p></section>
      <section><h2>Postulaciones</h2><p>Se guardan solo en este navegador.</p>
        <form class="li-form">${CAMPOS.map(([c, texto]) => `<label>${texto}${c === 'estado' ? `<select name="estado">${FASES.map((f) => `<option>${f}</option>`).join('')}</select>`
    : `<input name="${c}" ${c === 'fecha' ? 'type="date"' : 'maxlength="200" autocomplete="off"'} ${['empresa', 'cargo'].includes(c) ? 'required' : ''}>`}</label>`).join('')}
          <div class="li-botones"><button class="btn primary">Añadir postulación</button><button type="button" class="btn" data-cancela hidden>Cancelar</button></div></form>
        <div data-tablero></div></section></div>`;

    function pintaPlan() {
      main.querySelector('[data-hoy]').innerHTML = actual ? casillas(actual) : '';
      const abiertas = new Set([...main.querySelectorAll('[data-semanas] details[open]')].map((d) => d.dataset.k));
      const primera = !main.querySelector('[data-semanas] details');
      main.querySelector('[data-semanas]').innerHTML = semanas.map((s, k) => {
        const [a, b] = [dia(k * 7), dia(k * 7 + 6)];
        return `<details data-k="${k}" ${primera ? (actual?.semana === k ? 'open' : '') : abiertas.has(String(k)) ? 'open' : ''}><summary><strong>Semana ${k + 1}.</strong> ${s.titulo} <span>${fecha(a.fecha)} a ${fecha(b.fecha)} · ${hechosDe(k)} de 21</span></summary>
          ${[0, 1, 2, 3, 4, 5, 6].map((n) => dia(k * 7 + n)).filter((d) => d.i !== hoy).map((d) => `<h3>${nombreDia(d)}</h3>${casillas(d)}`).join('')}</details>`;
      }).join('');
    }
    function pintaCuenta() {
      const c = cuenta(mapa);
      main.querySelector('.li-cuenta').textContent = ESTADOS.map(([e, texto]) => `${texto}: ${c[e]}`).join(' · ');
    }

    let editando = -1;
    const form = main.querySelector('.li-form'), cancela = form.querySelector('[data-cancela]');
    function suelta() {
      editando = -1;
      form.reset();
      cancela.hidden = true;
      form.querySelector('.primary').textContent = 'Añadir postulación';
    }
    function pintaTablero() {
      main.querySelector('[data-tablero]').innerHTML = postulaciones.length
        ? `<div class="li-tabla" tabindex="0" role="region" aria-label="Tus postulaciones"><table><thead><tr>${CAMPOS.map(([, t]) => `<th>${t}</th>`).join('')}<th>Acciones</th></tr></thead><tbody>${postulaciones.map((p, i) => `<tr>${CAMPOS.map(([c]) => `<td>${esc(p[c] || '—')}</td>`).join('')}
          <td><button type="button" class="btn" data-edita="${i}" aria-label="Editar ${esc(p.empresa)}">Editar</button> <button type="button" class="btn" data-borra="${i}" aria-label="Borrar ${esc(p.empresa)}">Borrar</button></td></tr>`).join('')}</tbody></table></div>`
        : '<p>Todavía no hay postulaciones. Añade la primera oferta que te interese.</p>';
      main.querySelectorAll('[data-edita]').forEach((b) => {
        b.onclick = () => {
          editando = Number(b.dataset.edita);
          for (const [c] of CAMPOS) form.elements[c].value = postulaciones[editando][c];
          form.querySelector('.primary').textContent = 'Guardar cambios';
          cancela.hidden = false;
          form.elements.empresa.focus();
        };
      });
      main.querySelectorAll('[data-borra]').forEach((b) => {
        b.onclick = () => {
          const i = Number(b.dataset.borra);
          if (!confirm(`¿Borrar la postulación de ${postulaciones[i].empresa}?`)) return;
          postulaciones = postulaciones.filter((_, k) => k !== i);
          write('lista:postulaciones', postulaciones);
          suelta();
          pintaTablero();
          form.elements.empresa.focus();
        };
      });
    }
    form.onsubmit = (e) => {
      e.preventDefault();
      const p = postulacion(Object.fromEntries(new FormData(form)));
      if (!p) return form.elements.empresa.focus();
      postulaciones = editando < 0 ? [...postulaciones, p] : postulaciones.map((x, i) => (i === editando ? p : x));
      write('lista:postulaciones', postulaciones);
      suelta();
      pintaTablero();
    };
    cancela.onclick = suelta;

    main.querySelector('.li').onchange = (e) => {
      const { tarea, tema } = e.target.dataset;
      if (tarea) {
        hechos = { ...hechos, [tarea]: e.target.checked };
        write('lista:dias', hechos);
        pintaPlan();
        main.querySelector(`[data-tarea="${tarea}"]`)?.focus({ preventScroll: true });
      } else if (tema) {
        mapa = { ...mapa, [tema]: e.target.value };
        write('lista:mapa', mapa);
        pintaCuenta();
      }
    };
    pintaPlan();
    pintaCuenta();
    pintaTablero();
  }

  if (typeof module !== 'undefined') module.exports = { semanas, temas, ESTADOS, CAMPOS, FASES, indiceDe, dia, cuenta, postulacion };
  else { window.ForjaLista = mount; window.ForjaListaDia = (fecha) => dia(indiceDe(fecha)); }
})();
