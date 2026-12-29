// "Antes de publicar" (#/publicar): una lista por tipo de página y un revisor de HTML.
// El revisor trabaja en el navegador: lo que pegas no se envía ni se guarda. Las marcas se guardan por cuenta.
(() => {
  'use strict';
  const tipos = [
    { id: 'pagina', titulo: 'Una página', texto: 'Solo HTML, CSS y algo de JavaScript' },
    { id: 'formulario', titulo: 'Con formulario', texto: 'Recibe datos de quien la visita' },
    { id: 'app', titulo: 'Con cuentas', texto: 'Usuarios, API o base de datos' },
  ];
  const orden = Object.fromEntries(tipos.map((t, i) => [t.id, i]));
  // `desde`: el tipo a partir del cual toca (sin él, a todas). `clave`: sin esto no se publica.
  const grupos = [
    { id: 'seguridad', titulo: 'Seguridad', puntos: [
      { id: 'secretos', clave: true, que: 'No hay claves ni contraseñas en el código', como: 'Busca `key`, `token`, `password` y `secret` en todo el proyecto. Lo que está en el JavaScript de la página lo ve cualquiera con F12.', enlace: ['Escáner Gitleaks', 'https://github.com/gitleaks/gitleaks'] },
      { id: 'historial', clave: true, que: 'El archivo `.env` nunca se subió a Git', como: 'Ejecuta `git log --all -- .env`. Si sale algo, borrar el archivo no basta: cambia esas claves por otras nuevas.', enlace: ['Guarda secretos fuera de Git', '#/leccion/l-web-seguridad'] },
      { id: 'https', clave: true, que: 'Todo va por HTTPS', como: 'Escribe tu dirección con `http://` y comprueba que salta a `https://`. No debe salir ningún aviso de contenido mixto en la consola.', enlace: ['Prueba SSL Labs', 'https://www.ssllabs.com/ssltest/'] },
      { id: 'cuentas-propias', clave: true, que: 'Tus cuentas tienen verificación en dos pasos', como: 'GitHub, el hosting, el dominio y tu correo. Quien entre en una de ellas controla tu página.' },
      { id: 'xss', clave: true, que: 'Lo que escribe la gente se muestra como texto', como: 'Escribe `<img src=x onerror=alert(1)>` en cada campo de **tu** página. Si aparece una ventana, usa `textContent` en vez de `innerHTML`.', enlace: ['Prevenir XSS', 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html'] },
      { id: 'cabeceras', que: 'Envías cabeceras de seguridad', como: 'Pasa tu dirección por el Observatory de Mozilla: dice cuáles faltan y por qué.', enlace: ['HTTP Observatory', 'https://developer.mozilla.org/en-US/observatory'] },
      { id: 'dependencias', que: 'Tus librerías no tienen fallos conocidos', como: 'Ejecuta `npm audit`, `pip-audit` o `dotnet list package --vulnerable`. Activa los avisos de Dependabot en GitHub.', enlace: ['Base de datos OSV', 'https://osv.dev/'] },
      { id: 'validar', desde: 'formulario', clave: true, que: 'El servidor vuelve a comprobar cada dato', como: 'Quita un `required` con F12 y envía el formulario. El servidor tiene que rechazarlo: lo que revisa el navegador se puede saltar.' },
      { id: 'abuso', desde: 'formulario', clave: true, que: 'Hay un límite de envíos', como: 'Envía el formulario 30 veces seguidas. Debe frenarte, por ejemplo con un 429. Sin límite, te llenan de spam.' },
      { id: 'permisos', desde: 'app', clave: true, que: 'Nadie puede ver los datos de otra persona', como: 'Crea dos cuentas. Con la segunda, abre una dirección de la primera, como `/pedidos/5`. Debe responder 403 o 404.', enlace: ['Seguridad del servidor', '#/leccion/l-seguridad'] },
      { id: 'claves-usuarios', desde: 'app', clave: true, que: 'Las contraseñas se guardan con Argon2 o bcrypt', como: 'Mira la tabla de usuarios: no debe haber ninguna contraseña que se pueda leer.', enlace: ['HTTPS, CORS, CSP y bcrypt', '#/leccion/l-app-seguridad'] },
      { id: 'inyeccion', desde: 'app', clave: true, que: 'Las consultas SQL usan parámetros', como: "Busca en tu código consultas armadas con `+` o con `${}`. Prueba a escribir `' OR '1'='1` en un campo de búsqueda.", enlace: ['SQL desde el backend', '#/leccion/l-sql-backend'] },
      { id: 'sesion', desde: 'app', clave: true, que: 'La cookie de sesión está protegida', como: 'F12, pestaña Aplicación, Cookies: marca `HttpOnly`, `Secure` y `SameSite`.' },
      { id: 'base-cerrada', desde: 'app', clave: true, que: 'La base de datos no está abierta a internet', como: 'Solo tu servidor debe poder conectarse, con un usuario que no sea administrador y sin la contraseña de fábrica.' },
      { id: 'errores', desde: 'app', que: 'Los errores no enseñan el código', como: 'Provoca un error en la versión publicada. Debe salir un mensaje sencillo, sin rutas ni consultas, y el modo debug apagado.' },
    ] },
    { id: 'datos', titulo: 'Datos personales', puntos: [
      { id: 'solo-necesario', desde: 'formulario', clave: true, que: 'Pides solo los datos que necesitas', como: 'Repasa cada campo: si no sabes para qué lo usarás, quítalo. Lo que no guardas no te lo pueden robar.' },
      { id: 'privacidad', desde: 'formulario', clave: true, que: 'Explicas qué haces con los datos y pides permiso', como: 'Un enlace a tu política junto al formulario y la casilla **sin marcar**. En Colombia aplica la Ley 1581. Para un negocio real, consulta a alguien que sepa de leyes.' },
      { id: 'rastreadores', que: 'Sabes qué servicios externos cargas', como: 'F12, pestaña Red: mira a qué otros dominios se conecta tu página. Analíticas, mapas y videos también reciben datos.' },
      { id: 'borrar', desde: 'app', que: 'Una persona puede pedir que borres su cuenta', como: 'Hazlo tú con una cuenta de prueba y comprueba que desaparecen sus datos.' },
    ] },
    { id: 'funciona', titulo: 'Que funcione', puntos: [
      { id: 'enlaces', clave: true, que: 'Todos los enlaces y botones llevan a su sitio', como: 'Púlsalos uno a uno en la versión publicada, no en tu PC.' },
      { id: 'movil', clave: true, que: 'Se usa bien en un móvil de verdad', como: 'Ábrela en tu teléfono. No debe moverse hacia los lados, y los botones tienen que acertarse con el dedo.' },
      { id: 'consola', que: 'La consola no muestra errores', como: 'F12, pestaña Consola, y recorre la página entera.' },
      { id: 'navegadores', que: 'Funciona en otro navegador', como: 'Pruébala en Chrome y en Firefox o Safari.' },
      { id: 'pagina-404', que: 'Una dirección que no existe muestra una página útil', como: 'Escribe cualquier cosa detrás de tu dirección. Debe haber un enlace para volver.' },
      { id: 'recibes', desde: 'formulario', clave: true, que: 'Los envíos del formulario te llegan', como: 'Envía uno desde la web ya publicada y búscalo, también en la carpeta de spam.' },
      { id: 'relleno', que: 'No queda texto de relleno', como: 'Busca `lorem`, `TODO`, `prueba` y `ejemplo`. Lee la página en voz alta.' },
    ] },
    { id: 'gente', titulo: 'Para todo el mundo, y rápida', puntos: [
      { id: 'teclado', clave: true, que: 'Se puede usar sin ratón', como: 'Recórrela con Tab y Enter. Siempre tiene que verse dónde estás.' },
      { id: 'accesible', que: 'Las imágenes tienen descripción y el texto se lee bien', como: 'Pasa WAVE y arregla los errores rojos. Amplía al 200 %.', enlace: ['WAVE', 'https://wave.webaim.org/'] },
      { id: 'rapida', que: 'Carga rápido en el móvil', como: 'Pasa PageSpeed y mira primero el apartado de móvil.', enlace: ['PageSpeed Insights', 'https://pagespeed.web.dev/'] },
      { id: 'imagenes', que: 'Las fotos no pesan de más', como: 'Una foto de más de 300 KB casi siempre se puede reducir. Pásala a WebP o AVIF.', enlace: ['Squoosh', 'https://squoosh.app/'] },
    ] },
    { id: 'encontrar', titulo: 'Que te encuentren', puntos: [
      { id: 'titulo', que: 'Título y descripción propios en cada página', como: 'Mira `<title>` y `<meta name="description">`: es lo que suele salir en Google.', enlace: ['Guía de SEO de Google', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=es'] },
      { id: 'compartir', que: 'Al compartir el enlace sale una imagen y un título', como: 'Envíate el enlace por WhatsApp. Si sale vacío, añade las etiquetas Open Graph.', enlace: ['Open Graph', 'https://ogp.me/'] },
      { id: 'icono', que: 'Tiene su icono en la pestaña', como: 'Abre la página y mira la pestaña del navegador.', enlace: ['Crear el icono', 'https://realfavicongenerator.net/'] },
      { id: 'search-console', que: 'Google sabe que existes', como: 'Da de alta el dominio en Search Console y envía tu `sitemap.xml`.', enlace: ['Search Console', 'https://search.google.com/search-console/about'] },
    ] },
    { id: 'despues', titulo: 'El día de publicar y después', puntos: [
      { id: 'volver', clave: true, que: 'Sabes volver a la versión anterior', como: 'Pruébalo antes de necesitarlo: vuelve atrás una vez desde Git o desde el panel del hosting.' },
      { id: 'copias', desde: 'app', clave: true, que: 'Hay copias de la base de datos y sabes recuperarlas', como: 'Restaura una copia en otro sitio y ábrela. Una copia que nunca has probado no cuenta.' },
      { id: 'vigilar', que: 'Te enteras si la página se cae', como: 'Un servicio la visita cada pocos minutos y te escribe si no responde.', enlace: ['UptimeRobot', 'https://uptimerobot.com/'] },
      { id: 'gastos', que: 'Tienes una alerta de gasto', como: 'Si tu hosting o una API cobran por uso, pon un límite o un aviso. Un ataque también se paga.' },
      { id: 'renovar', que: 'El dominio se renueva solo', como: 'Actívalo en tu registrador y apunta la fecha. Perder el dominio es perder la página.' },
    ] },
  ];
  const puntosDe = (tipo) => grupos.flatMap((g) => g.puntos.filter((p) => orden[p.desde || 'pagina'] <= orden[tipo]));
  function resumen(tipo, hechos) {
    const puntos = puntosDe(tipo);
    const faltan = puntos.filter((p) => p.clave && !hechos.includes(p.id)).length;
    return { hechos: puntos.filter((p) => hechos.includes(p.id)).length, total: puntos.length, faltan, lista: faltan === 0 };
  }

  // ── Revisor de HTML ─────────────────────────────────────
  // Busca despistes frecuentes leyendo el texto. No es un validador ni una auditoría: que no avise no garantiza nada.
  const SECRETOS = [/\bAKIA[0-9A-Z]{16}\b/, /\bgh[pousr]_[A-Za-z0-9]{36}/, /\bsk-[A-Za-z0-9_-]{20,}/, /\b[sr]k_live_[A-Za-z0-9]{16,}/, /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
    /\b(?:password|passwd|contrase(?:ñ|n)a|secret|api_?key|token)\w*["']?\s*[:=]\s*["'][^"'\s]{8,}["']/i];
  const atributo = (etiqueta, nombre) => etiqueta.match(new RegExp(`\\s${nombre}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'))?.slice(1).find((x) => x !== undefined);
  function revisaHtml(fuente) {
    const todo = String(fuente);
    const html = todo.replace(/<!--[\s\S]*?-->/g, '');
    const guiones = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join('\n');
    const visible = html.replace(/(<(script|style)\b[^>]*>)[\s\S]*?<\/\2>/gi, '$1');
    const de = (nombre) => visible.match(new RegExp(`<${nombre}(?=[\\s/>])[^>]*>`, 'gi')) || [];
    const meta = (nombre) => de('meta').find((m) => (atributo(m, 'name') || '').toLowerCase() === nombre && atributo(m, 'content'));
    const lista = [];
    const avisa = (id, grave, texto) => lista.push({ id, grave, texto });

    if (SECRETOS.some((s) => s.test(todo))) avisa('secreto', true, 'Parece que hay una clave o una contraseña en el código, quizá en un comentario. Cualquiera puede verla: quítala y cámbiala por otra.');
    const carga = [...de('script'), ...de('img'), ...de('iframe'), ...de('source'), ...de('link')].map((e) => atributo(e, 'src') || atributo(e, 'href') || '');
    if (carga.some((u) => /^http:\/\//i.test(u)) || de('form').some((f) => /^http:\/\//i.test(atributo(f, 'action') || ''))) avisa('http', true, 'Cargas o envías algo por `http://`. Cámbialo a `https://`: sin cifrar, se puede leer o modificar por el camino.');
    if (/\.innerHTML\s*\+?=|document\.write\s*\(|\binsertAdjacentHTML\s*\(/.test(guiones)) avisa('innerhtml', true, 'Usas `innerHTML` o parecido. Si ahí llega algo que escribió otra persona, puede ejecutar código. Con `textContent` no pasa.');
    if (de('script').some((s) => /^(https?:)?\/\//i.test(atributo(s, 'src') || '') && !atributo(s, 'integrity'))) avisa('terceros', false, 'Cargas JavaScript de otra web sin `integrity`. Si esa web cae en malas manos, la tuya también. Sirve tú el archivo o añade `integrity`.');
    if (!/^\s*<!doctype html/i.test(html)) avisa('doctype', false, 'Falta `<!doctype html>` en la primera línea.');
    if (!de('html').some((e) => atributo(e, 'lang'))) avisa('idioma', false, 'Falta el idioma: `<html lang="es">`. Los lectores de pantalla lo usan para pronunciar.');
    if (!visible.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1].trim()) avisa('titulo', false, 'La página no tiene `<title>`.');
    if (!meta('viewport')) avisa('movil', true, 'Falta `<meta name="viewport" content="width=device-width, initial-scale=1">`. Sin ella, en el móvil se ve diminuta.');
    if (!meta('description')) avisa('descripcion', false, 'Falta `<meta name="description">`, el texto que suele salir debajo del título en Google.');
    if (!de('h1').length) avisa('h1', false, 'No hay ningún `<h1>` que diga de qué trata la página.');
    const sinAlt = de('img').filter((i) => !/\salt(?=[\s=/>])/i.test(i)).length;
    if (sinAlt) avisa('alt', true, `${sinAlt === 1 ? 'Hay 1 imagen' : `Hay ${sinAlt} imágenes`} sin \`alt\`. Describe la foto, o pon \`alt=""\` si es solo decoración.`);
    // Un campo tiene nombre si una etiqueta lo rodea, si apunta a su id o si lo dice con aria-label.
    const paraId = new Set(de('label').map((l) => atributo(l, 'for')).filter(Boolean));
    const fuera = visible.replace(/<label\b[^>]*>[\s\S]*?<\/label>/gi, '');
    const campos = (fuera.match(/<(?:input|select|textarea)(?=[\s/>])[^>]*>/gi) || []).filter((c) => !/^(hidden|submit|button|reset|image)$/i.test(atributo(c, 'type') || ''));
    const sinNombre = campos.filter((c) => !paraId.has(atributo(c, 'id')) && !atributo(c, 'aria-label') && !atributo(c, 'aria-labelledby')).length;
    if (sinNombre) avisa('etiqueta', true, `${sinNombre === 1 ? 'Hay 1 campo' : `Hay ${sinNombre} campos`} de formulario sin \`<label>\`. El \`placeholder\` no la sustituye.`);
    return lista;
  }

  if (typeof module !== 'undefined') { module.exports = { tipos, grupos, puntosDe, resumen, revisaHtml }; return; }

  window.ForjaPublicar = (c) => {
    const { main, esc } = c;
    const rico = (t) => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    const vacio = { tipo: 'pagina', hechos: [] };
    let est = { ...vacio, ...c.read('publicar', vacio) };
    if (!(est.tipo in orden)) est.tipo = 'pagina';
    if (!Array.isArray(est.hechos)) est.hechos = [];
    const guarda = () => c.write('publicar', est);
    main.innerHTML = `<section class="pub">
      <h1>Antes de publicar tu página</h1>
      <p>Marca cada punto cuando lo hayas **comprobado**, no cuando creas que está bien. Haz las pruebas solo en páginas tuyas.</p>
      <fieldset class="pub-tipos"><legend>¿Qué vas a publicar?</legend>${tipos.map((t) => `<label><input type="radio" name="tipo" value="${t.id}"${t.id === est.tipo ? ' checked' : ''}><span><b>${esc(t.titulo)}</b><small>${esc(t.texto)}</small></span></label>`).join('')}</fieldset>
      <div class="pub-estado" role="status"></div>
      <div class="pub-grupos"></div>
      <button type="button" class="btn pub-otra">Empezar con otra página</button>
      <section class="pub-revisor"><h2>Revisa tu HTML</h2>
        <p>Pega el código de tu página y te digo los despistes más comunes. No sale de este navegador ni se guarda.</p>
        <label for="pub-html">Código HTML</label>
        <textarea id="pub-html" rows="8" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="<!doctype html>"></textarea>
        <button type="button" class="btn primary pub-revisa">Revisar</button>
        <div class="pub-avisos" role="status"></div></section>
      <p class="pub-pie"><a href="#/leccion/l-web-seguridad">Lección: la seguridad de tu página</a> · <a href="#/recursos/publicar">Herramientas para revisarla</a></p>
    </section>`.replace('**comprobado**', '<b>comprobado</b>');
    const $ = (s) => main.querySelector(s);
    function estado() {
      const r = resumen(est.tipo, est.hechos);
      $('.pub-estado').innerHTML = `<progress max="${r.total}" value="${r.hechos}" aria-label="Puntos comprobados"></progress>
        <p><b>${r.lista ? 'Lista para publicar' : r.faltan === 1 ? 'Te falta 1 imprescindible' : `Te faltan ${r.faltan} imprescindibles`}</b> <span>${r.hechos} de ${r.total} puntos</span></p>`;
      $('.pub-estado').classList.toggle('lista', r.lista);
      for (const g of main.querySelectorAll('.pub-grupos section')) {
        const cajas = [...g.querySelectorAll('input')];
        g.querySelector('h2 small').textContent = `${cajas.filter((x) => x.checked).length} de ${cajas.length}`;
      }
    }
    function pinta() {
      const tocan = new Set(puntosDe(est.tipo));
      $('.pub-grupos').innerHTML = grupos.map((g) => {
        const suyos = g.puntos.filter((p) => tocan.has(p));
        return suyos.length ? `<section><h2>${esc(g.titulo)} <small></small></h2><ul>${suyos.map((p) => `<li><label><input type="checkbox" value="${p.id}"${est.hechos.includes(p.id) ? ' checked' : ''}>
          <span><b>${rico(p.que)}</b>${p.clave ? ' <em>Imprescindible</em>' : ''}</span></label>
          <p>${rico(p.como)}${p.enlace ? ` <a href="${esc(p.enlace[1])}"${p.enlace[1].startsWith('#') ? '' : ' target="_blank" rel="noopener noreferrer"'}>${esc(p.enlace[0])}</a>` : ''}</p></li>`).join('')}</ul></section>` : '';
      }).join('');
      estado();
    }
    $('.pub-tipos').onchange = (e) => { est.tipo = e.target.value; guarda(); pinta(); };
    $('.pub-grupos').onchange = (e) => {
      est.hechos = est.hechos.filter((id) => id !== e.target.value);
      if (e.target.checked) est.hechos.push(e.target.value);
      guarda();
      estado();
    };
    $('.pub-otra').onclick = () => {
      if (est.hechos.length && !window.confirm('Se quitarán todas las marcas de esta lista. ¿Continuar?')) return;
      est.hechos = [];
      guarda();
      pinta();
      window.scrollTo(0, 0);
    };
    $('.pub-revisa').onclick = () => {
      const texto = $('#pub-html').value.trim();
      const avisos = texto ? revisaHtml(texto).sort((a, b) => b.grave - a.grave) : [];
      $('.pub-avisos').innerHTML = !texto ? '<p>Pega primero el código de tu página.</p>'
        : avisos.length ? `<ul>${avisos.map((a) => `<li${a.grave ? ' class="grave"' : ''}><b>${a.grave ? 'Arréglalo' : 'Mejóralo'}</b> <span>${rico(a.texto)}</span></li>`).join('')}</ul>`
          : '<p><b>No veo despistes comunes.</b> Es una revisión rápida: sigue con la lista de arriba.</p>';
    };
    pinta();
  };
})();
