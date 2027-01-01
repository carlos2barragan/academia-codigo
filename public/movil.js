// Forja en el móvil: la barra de abajo, las teclas de programar, la vista previa de HTML y la página para conectar el iPhone.
(() => {
  // El teclado del iPhone cambia las comillas y los guiones por otros más bonitos, que en código son un error.
  const TIPOGRAFICO = { '“': '"', '”': '"', '„': '"', '‘': "'", '’': "'", '—': '--', '–': '--', '…': '...' };
  function arreglaTecla(texto, cursor) {
    const bien = TIPOGRAFICO[texto[cursor - 1]];
    return bien ? { texto: texto.slice(0, cursor - 1) + bien + texto.slice(cursor), cursor: cursor - 1 + bien.length } : null;
  }

  const COMUNES = ['(', ')', '"', "'", '=', ':', '_', '{', '}', '[', ']', '<', '>', '/', '+', '-', '*', ',', '.', '#', '!', '|', '&', '%', '\\', '`', '$', ';'];
  const PRIMERO = {
    html: ['<', '>', '/', '"', '=', '{', '}', ':', ';', '-', '#', '.'],
    css: ['{', '}', ':', ';', '-', '#', '.', '(', ')', '%'],
    php: ['$', ';', "'", '(', ')', '-', '>', '{', '}', '='],
    csharp: ['(', ')', ';', '{', '}', '"', '.', '<', '>', '=', '$'],
    java: ['(', ')', ';', '{', '}', '"', '.', '<', '>', '='],
    javascript: ['(', ')', '{', '}', '=', '>', '"', "'", '`', '$', ';'],
    yaml: [':', '-', '"', '{', '}', '$'],
    sql: ['*', ',', '(', ')', "'", '=', '<', '>', ';', '.'],
  };
  PRIMERO.typescript = PRIMERO.javascript;
  const SIN_TECLAS = ['english', 'inglés', 'texto', 'markdown'];
  const teclasDe = (lang) => [...new Set([...(PRIMERO[lang] || []), ...COMUNES])];

  // Dentro del marco, un enlace "#contacto" llevaría a Forja y no a esa parte de la página. Los internos apuntan
  // al propio marco; los demás piden otra pestaña, que el marco no permite: así no borran la vista previa.
  const enlacesDePrevia = (html) => html.replace(/<a(?=\s)([^>]*?\shref\s*=\s*["']?)(#?)/gi, (_, antes, interno) => (interno ? `<a${antes}about:srcdoc#` : `<a target="_blank"${antes}`));

  if (typeof module !== 'undefined') { module.exports = { arreglaTecla, teclasDe, enlacesDePrevia }; return; }

  const tactil = matchMedia('(pointer: coarse)');

  window.tecladoMovil = (ta, lang) => {
    if (!tactil.matches || SIN_TECLAS.includes(lang)) return;
    ta.addEventListener('input', () => {
      const r = arreglaTecla(ta.value, ta.selectionStart);
      if (!r) return;
      ta.value = r.texto;
      ta.setSelectionRange(r.cursor, r.cursor);
      ta.dispatchEvent(new Event('input')); // los demás (colores, borrador) ven ya el texto corregido
    });
    const fila = document.createElement('div');
    fila.className = 'teclas';
    fila.setAttribute('role', 'toolbar');
    fila.setAttribute('aria-label', 'Teclas para programar');
    const tecla = (accion, dibujo, nombre) => `<button type="button" tabindex="-1" data-tecla="${esc(accion)}" aria-label="${esc(nombre)}">${esc(dibujo)}</button>`;
    fila.innerHTML = tecla('tab', 'Tab', 'Sangría') + tecla('izq', '←', 'Mover a la izquierda') + tecla('der', '→', 'Mover a la derecha')
      + teclasDe(lang).map((t) => tecla(t, t, t)).join('');
    // Sin esto, tocar una tecla quitaría el foco del editor y escondería el teclado.
    fila.addEventListener('mousedown', (e) => e.preventDefault());
    fila.addEventListener('click', (e) => {
      const t = e.target.closest('button')?.dataset.tecla;
      if (!t) return;
      ta.focus({ preventScroll: true });
      if (t === 'izq' || t === 'der') {
        const p = Math.max(0, Math.min(ta.value.length, ta.selectionStart + (t === 'izq' ? -1 : 1)));
        ta.setSelectionRange(p, p);
        return;
      }
      ta.setRangeText(t === 'tab' ? (['yaml', 'html', 'css'].includes(lang) ? '  ' : '    ') : t, ta.selectionStart, ta.selectionEnd, 'end');
      ta.dispatchEvent(new Event('input'));
    });
    const editor = ta.closest('.editor');
    if (editor) editor.append(fila);
    else ta.parentElement.parentElement.after(fila); // «Mueve la llama» tiene su propio editor
    // Con el teclado abierto, la fila se coloca justo encima de él.
    const vv = window.visualViewport;
    const coloca = () => {
      if (!ta.isConnected) { vv.removeEventListener('resize', coloca); vv.removeEventListener('scroll', coloca); return; }
      const fija = document.activeElement === ta;
      fila.classList.toggle('sobre-teclado', fija);
      fila.style.top = fija ? `${vv.offsetTop + vv.height - fila.offsetHeight}px` : '';
    };
    if (vv) for (const [quien, que] of [[vv, 'resize'], [vv, 'scroll'], [ta, 'focus'], [ta, 'blur']]) quien.addEventListener(que, coloca);
  };

  // La página que escribes, dibujada al momento. El marco va aislado: no ejecuta scripts ni ve Forja.
  window.vistaPrevia = (caja, ta) => {
    caja.innerHTML = `<section class="previa" aria-label="Vista previa">
      <header><h2>Vista previa</h2><div role="group" aria-label="Ancho"><button type="button" class="btn mini" data-ancho="movil" aria-pressed="false">Móvil</button><button type="button" class="btn mini" data-ancho="todo" aria-pressed="true">Todo el ancho</button></div></header>
      <iframe title="Vista previa de tu página" sandbox=""></iframe></section>`;
    const marco = caja.querySelector('iframe');
    let espera;
    const pinta = () => { marco.srcdoc = enlacesDePrevia(ta.value); };
    ta.addEventListener('input', () => { clearTimeout(espera); espera = setTimeout(pinta, 400); });
    caja.addEventListener('click', (e) => {
      const b = e.target.closest('[data-ancho]');
      if (!b) return;
      marco.classList.toggle('estrecho', b.dataset.ancho === 'movil');
      for (const x of caja.querySelectorAll('[data-ancho]')) x.setAttribute('aria-pressed', String(x === b));
    });
    pinta();
  };

  // ── Barra de abajo: "Más" abre el resto de secciones ──
  const mas = document.querySelector('#nav-mas');
  const barra = mas.parentElement;
  const abrir = (si) => { barra.classList.toggle('abierta', si); mas.setAttribute('aria-expanded', String(si)); };
  mas.onclick = () => abrir(!barra.classList.contains('abierta'));
  document.addEventListener('click', (e) => { if (!mas.contains(e.target)) abrir(false); });
  window.addEventListener('hashchange', () => abrir(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && barra.classList.contains('abierta')) { abrir(false); mas.focus(); } });
  // Con el teclado abierto la barra estorba: se esconde mientras se escribe.
  const escribe = (el) => el?.matches?.('textarea, input:not([type=checkbox], [type=radio])');
  document.addEventListener('focusin', (e) => document.body.classList.toggle('escribiendo', Boolean(escribe(e.target))));
  document.addEventListener('focusout', () => document.body.classList.remove('escribiendo'));

  // Lo que solo existe en el ordenador (Cajos y los avisos de Windows) no se enseña en el móvil.
  if (!['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) document.documentElement.classList.add('otro-equipo');

  // Al activarlo, el servidor tarda unos segundos en reconocer la red: la página se repasa sola hasta tener la dirección.
  const ESPERA_MS = 2000, INTENTOS = 12;
  let repaso;
  window.iphonePage = async (intento = 0) => {
    clearTimeout(repaso);
    nav('');
    document.title = 'Forja en el iPhone';
    const m = await api('/api/movil');
    const url = m.direcciones[0];
    if (m.activo && !url) {
      repaso = setTimeout(() => { if (location.hash === '#/iphone') iphonePage(intento + 1).catch(() => {}); }, intento < INTENTOS ? ESPERA_MS : 10_000);
    }
    const pasos = `<ol class="steps">
      <li><b>Misma Wi-Fi</b><span>Conecta el iPhone a la misma red que este ordenador.</span></li>
      <li><b>Escanea</b><span>Abre la <strong>Cámara</strong>, apunta al código y toca el aviso. Se abre en Safari.</span></li>
      <li><b>Ponla como app</b><span>En Safari toca <strong>Compartir</strong> y después <strong>Añadir a pantalla de inicio</strong>. Aparece el icono de Forja.</span></li>
      <li><b>Entra</b><span>Abre Forja desde ese icono y usa tu usuario y contraseña de siempre. Tu racha y tus retos son los mismos.</span></li>
    </ol>`;
    main.innerHTML = `<div class="iphone">
      <h1>Forja en tu iPhone</h1>
      ${!m.activo ? `<p class="lead">Está apagado: ahora Forja solo funciona en este ordenador.</p>
        <div class="panel"><h2>Para activarlo</h2><p>En la carpeta de Forja, haz doble clic en <strong>Forja en el iPhone.bat</strong> y responde <strong>Sí</strong> cuando Windows pida permiso. Se abrirá esta página con un código para escanear.</p></div>`
    : !url && intento < INTENTOS ? '<p class="lead" role="status">Preparando el código… Tarda unos segundos.</p>'
    : !url ? '<p class="lead">Está activado, pero no en esta red. Conecta el ordenador a la Wi-Fi donde lo activaste y espera unos segundos. Si has cambiado de red de casa, abre otra vez Forja en el iPhone.bat.</p>'
      : `<p class="lead">Escanea el código con la cámara. El ordenador tiene que estar encendido.</p>
        <div class="iphone-conecta"><div class="qr">${window.codigoQr(url)}<code>${esc(url)}</code></div>${pasos}</div>`}
      ${m.activo && (url || intento >= INTENTOS) ? `<div class="panel"><h2>Si no conecta</h2><ul>
        <li>Comprueba que el ordenador no esté suspendido y que el iPhone use la Wi-Fi, no los datos móviles.</li>
        <li>Si ayer funcionaba y hoy no, la dirección pudo cambiar: escanea otra vez el código, o prueba con <code>${esc(m.nombre)}</code>, que no cambia.</li>
        <li>Si sigue sin conectar, marca la red de tu casa como <strong>privada</strong> en Windows: Configuración, Red e Internet, Propiedades.</li></ul>
        <p>Úsalo solo en tu red de casa: la conexión no va cifrada. «Decirlo» (el micrófono) no funciona en el iPhone por ese mismo motivo; escuchar sí.</p>
        ${m.local ? '<button type="button" class="btn" id="apagar-movil">Apagar el acceso desde el móvil</button>' : '<p>Para apagar el acceso, abre esta página en el ordenador.</p>'}</div>` : ''}
      <div class="panel"><h2>La app sin el ordenador</h2><p>Si ya tienes la versión de Forja que funciona con el ordenador apagado, descarga aquí tu progreso y ábrelo en ella. Lleva tus notas y tus soluciones, nunca tu contraseña.</p>
        <a class="btn" href="/api/progreso" download>Descargar mi progreso</a></div>
    </div>`;
    document.querySelector('#apagar-movil')?.addEventListener('click', async (e) => {
      if (!confirm('¿Apagar el acceso? El iPhone dejará de conectar hasta que lo actives otra vez en el ordenador.')) return;
      e.target.disabled = true;
      try { await postJson('/api/movil', { activo: false }); toast('Acceso apagado'); setTimeout(() => iphonePage().catch(() => {}), 600); } catch (err) { toast(err.message); e.target.disabled = false; }
    });
  };
})();
