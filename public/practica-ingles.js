(() => {
  'use strict';

  const paginas = [
    ['18–36', 'Vocabulario y horas', 'l-en-manual-1', 'Di tu horario de mañana y deletrea el nombre de tu ciudad.'],
    ['37–42', 'Adjetivos', 'l-en-manual-4', 'Compara dos hoteles y explica cuál elegirías.'],
    ['43–46', 'To be', 'l-en-be', 'Preséntate y aclara un dato equivocado sobre ti.'],
    ['47–55', 'Oraciones', 'l-en-manual-5', 'Cuenta qué haces normalmente y qué estás haciendo hoy.'],
    ['56–57', 'Preguntas', 'l-en-manual-5', 'Pregunta a qué hora sale el tren, desde dónde y cuánto cuesta.'],
    ['58–59', 'Respuestas', 'l-en-manual-6', 'Responde a las tres preguntas anteriores sin repetirlas.'],
    ['60–103', 'Situaciones cotidianas', 'l-en-manual-7', 'Explica que falta una maleta. Describe su color, tamaño y contenido.'],
    ['104–108', 'Verbos', 'l-en-manual-9', 'Cuenta lo que elegiste ayer y lo que has elegido hoy con chose y chosen.'],
  ];
  const vocesIngles = voces => voces.filter(v => /^en(?:[-_]|$)/i.test(v.lang));
  const seguro = texto => String(texto).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

  function correcciones(texto, nivel, oral, revisar) {
    if (!texto.trim()) return 'Añade una respuesta en inglés para revisarla.';
    const cambios = revisar(texto, { nivel, oral });
    if (!cambios.length) return 'Las reglas disponibles no detectaron errores. Comprueba también el sentido y el tono.';
    return cambios.map(c => `<p><del>${seguro(c.original)}</del> → <strong lang="en">${seguro(c.sugerencia)}</strong><br>${seguro(c.explicacion)}</p>`).join('');
  }

  if (typeof module !== 'undefined') {
    module.exports = { vocesIngles, correcciones, paginas };
    return;
  }

  window.revisarBorradores = (panel, nivel) => {
    for (const caja of panel.querySelectorAll('textarea[lang="en"]')) {
      const bloque = document.createElement('div');
      bloque.className = 'revision-en';
      bloque.innerHTML = '<button class="btn" type="button">Revisar mi inglés</button><div role="status"></div>';
      caja.closest('label').after(bloque);
      const salida = bloque.querySelector('div');
      bloque.querySelector('button').onclick = () => {
        salida.innerHTML = correcciones(caja.value, nivel, false, window.revisarIngles);
      };
      caja.addEventListener('input', () => { salida.textContent = ''; });
    }
  };

  function acentos() {
    return window.muestrasAcento.map(([slug, region, pregunta, respuesta]) => `<section>
      <h3><a href="https://www.dialectsarchive.com/${slug}" target="_blank" rel="noopener noreferrer">${region} ↗</a></h3>
      <p>${pregunta}</p>
      <details><summary>Comprobar después de escuchar</summary><p>${respuesta}</p></details>
    </section>`).join('');
  }

  window.practicaIngles = (main, nivel) => {
    const { escenas, seguir } = window.dialogoLibre;
    const { esc } = window.ForjaEspacio.current();
    const lista = escenas.filter(e => e.nivel === nivel);
    if (!lista.length) return window.paginaError(main);
    window.ocultarAviso();
    document.title = 'Conversación libre · ' + nivel + ' · Forja';
    main.innerHTML = `<section class="libre-en">
      <a href="#/ingles">← Inglés</a><h1>Conversación libre</h1>
      <nav aria-label="Nivel de la conversación">${['A1','A2','B1','B2','C1'].map(n =>
        `<a href="#/ingles/libre-${n.toLowerCase()}" ${n === nivel ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
      <div class="libre-controles">
        <label>Situación<select data-escena>${lista.map((e,i) => `<option value="${i}">${esc(e.titulo)}</option>`).join('')}</select></label>
        <button class="btn" data-azar>Sorpréndeme</button>
      </div>
      <details class="libre-acentos">
        <summary>Comparar acentos</summary>
        <p>Abre una grabación de IDEA en otra pestaña. Necesitas internet. Escucha la parte de conversación espontánea después del texto leído. Contesta sin mirar la transcripción y luego compara el ritmo de dos hablantes.</p>
        ${acentos()}
      </details>
      <label>Voz de la conversación<select data-voz></select></label>
      <article>
        <strong data-meta></strong>
        <div data-historial></div>
        <div data-turno aria-live="polite"></div>
        <div class="libre-controles">
          <button class="btn" data-oir>▶ Escuchar</button><button class="btn" data-lento>Más lento</button>
        </div>
        <div data-editor>
          <label>Tu respuesta en inglés<textarea rows="3" lang="en" maxlength="2500" placeholder="Habla o escribe con tus propias palabras"></textarea></label>
          <div class="libre-controles">
            <button class="btn" data-hablar>Usar micrófono</button>
            <button class="btn" data-revisar>Revisar</button>
            <button class="btn primary" data-enviar>Responder →</button>
          </div>
          <small>El navegador puede procesar la voz por internet. Revisa la transcripción antes de responder. Se corrige el texto reconocido, no el acento.</small>
          <div role="status" class="revision-en" data-nota></div>
        </div>
        <div data-fin hidden><h2>Ahora repite sin ayuda</h2>
          <p>Compara tu primera respuesta con este ejemplo y vuelve a decirla con tus palabras.</p>
          <p lang="en" data-modelo></p>
          <button class="btn primary" data-reinicio>Intentarlo otra vez</button>
        </div>
      </article>
      <details><summary>Estudia con el Manual básico para aprender inglés</summary>
        <p>Hanna Jaff Bosdet · Guía por páginas del PDF. Abre una lección y después prueba la actividad en voz alta.</p>
        <ol>${paginas.map(([p, nombre, id, tarea]) => `<li><a href="#/leccion/${id}">${nombre}</a> · pp. ${p}<br>${tarea}</li>`).join('')}</ol>
      </details>
    </section>`;
    const panel = main.querySelector('.libre-en');
    const q = selector => panel.querySelector(selector);
    const voz = q('[data-voz]');
    const selector = q('[data-escena]');
    const caja = q('textarea');
    const nota = q('[data-nota]');
    const motor = window.speechSynthesis;
    let voces, escena, turno, respuestas, escucha, transcripcion;
    function cargar() {
      const previa = voz.value;
      voces = vocesIngles(motor?.getVoices() || []);
      voz.innerHTML = '<option value="">Automática</option>' + voces.map(v =>
        `<option value="${esc(v.voiceURI)}">${esc(v.lang)} · ${esc(v.name)}</option>`).join('');
      if (voces.some(v => v.voiceURI === previa)) voz.value = previa;
    }
    cargar();
    motor?.addEventListener('voiceschanged', cargar);
    function parar() {
      if (motor) silenciar();

      escucha?.abort();
      escucha = null;
      q('[data-hablar]').textContent = 'Usar micrófono';
      caja.readOnly = false;
    }
    window.addEventListener('hashchange', () => {
      parar();
      motor?.removeEventListener('voiceschanged', cargar);
    }, { once: true });
    function leer(frase, ritmo) {
      parar();
      if (!motor || !window.SpeechSynthesisUtterance) {
        nota.textContent = 'La lectura en voz alta no está disponible aquí.';
        return;
      }
      const elegida = voces.find(v => v.voiceURI === voz.value);
      if (!elegida) return decir(frase, 'en', ritmo);
      const audio = new SpeechSynthesisUtterance(frase);
      audio.voice = elegida;
      audio.lang = elegida.lang;
      audio.rate = ritmo;
      audio.onerror = e => {
        if (!['canceled','interrupted'].includes(e.error)) nota.textContent = 'No se pudo usar esa voz. Elige otra.';
      };
      motor.speak(audio);
    }
    function mostrar() {
      caja.value = '';
      transcripcion = '';
      nota.textContent = '';
      q('[data-turno]').innerHTML = `<small>Turno ${respuestas.length + 1} de 3</small>
        <p lang="en">${esc(turno[0])}</p><details><summary>Ver traducción</summary>${esc(turno[1])}</details>`;
    }
    function iniciar() {
      parar();
      escena = lista[Number(selector.value)];
      respuestas = [];
      turno = escena.inicio;
      q('[data-historial]').replaceChildren();
      q('[data-meta]').textContent = escena.meta;
      q('[data-fin]').hidden = true;
      q('[data-editor]').hidden = false;
      mostrar();
    }
    selector.onchange = iniciar;
    q('[data-reinicio]').onclick = iniciar;
    q('[data-azar]').onclick = () => {
      selector.selectedIndex = (selector.selectedIndex + 1 + Math.floor(Math.random() * (lista.length - 1))) % lista.length;
      iniciar();
    };
    q('[data-oir]').onclick = () => leer(turno[0], 0.95);
    q('[data-lento]').onclick = () => leer(turno[0], 0.7);
    caja.oninput = () => { nota.textContent = ''; };
    const consejos = () => correcciones(caja.value, nivel, caja.value === transcripcion, window.revisarIngles);
    q('[data-revisar]').onclick = () => { parar(); nota.innerHTML = consejos(); };
    q('[data-hablar]').onclick = async () => {
      const cancelar = Boolean(escucha);
      parar();
      if (cancelar) { nota.textContent = 'Micrófono cancelado.'; return; }
      const controlador = new AbortController();
      escucha = controlador;
      caja.readOnly = true;
      q('[data-hablar]').textContent = 'Cancelar micrófono';
      nota.textContent = 'Te escucho…';
      try {
        const texto = await escucharFrase(controlador.signal);
        if (controlador.signal.aborted) return;
        if (!texto) { nota.textContent = 'No se entendió la respuesta. Intenta de nuevo.'; return; }
        transcripcion = (caja.value + ' ' + texto).trim();
        caja.value = transcripcion;
        nota.innerHTML = consejos();
      } catch (e) {
        if (!controlador.signal.aborted) nota.textContent = e.message;
      } finally {
        if (escucha === controlador) parar();
      }
    };
    q('[data-enviar]').onclick = () => {
      parar();
      const texto = caja.value.trim();
      if (!texto) { nota.innerHTML = consejos(); return; }
      respuestas.push(texto);
      q('[data-historial]').insertAdjacentHTML('beforeend', `<div>
        <p lang="en">${esc(turno[0])}</p><p class="propia" lang="en">${esc(texto)}</p>
        <details><summary>Revisar mi respuesta</summary>${consejos()}</details></div>`);
      const proximo = seguir(escena, respuestas);
      if (proximo) {
        turno = proximo;
        mostrar();
        leer(turno[0], 0.95);
        caja.focus();
      } else {
        q('[data-editor]').hidden = true;
        q('[data-fin]').hidden = false;
        q('[data-turno]').innerHTML = '<small>Escucha la respuesta de ejemplo</small>';
        q('[data-modelo]').textContent = escena.modelo;
        turno = [escena.modelo];
        q('[data-reinicio]').focus();
      }
    };
    iniciar();
  };
})();
