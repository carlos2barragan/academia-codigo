'use strict';
// Entrevistas técnicas: elegir modo, conversar con el entrevistador, leer la evaluación y ver el progreso.
// Usa api, postJson, esc, toast y pintaCodigo de app.js, y decir/silenciar de voz.js.
(() => {
  const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
  const parrafo = (t) => `<p>${esc(t)}</p>`;
  const bloque = (codigo, lang = '') => `<pre class="codigo-prueba"><code>${lang ? pintaCodigo(codigo, lang) : esc(codigo)}</code></pre>`;
  const barra = (nombre, valor, extra = '') => `<div class="ent-barra"><span>${esc(nombre)}</span>
    <meter min="0" max="100" low="55" high="75" optimum="100" value="${valor ?? 0}">${valor ?? 0}</meter><b>${valor === null ? 'Sin datos' : valor}</b>${extra}</div>`;

  // Al salir de la pantalla se callan la voz y el micrófono.
  let soltar = () => {};
  addEventListener('hashchange', () => soltar());

  // ── Micrófono: escribe lo que oye al final del cuadro ──
  function microfono(boton, cuadro, idioma, estado) {
    const Reconoce = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Reconoce) { boton.disabled = true; boton.textContent = 'Voz no disponible'; boton.title = 'Este navegador no puede escucharte. Usa Chrome o Edge, o escribe tu respuesta.'; return () => {}; }
    let r = null;
    const parar = () => { r?.stop(); };
    boton.onclick = () => {
      if (r) { parar(); return; }
      silenciar();
      r = new Reconoce();
      r.lang = idioma === 'en' ? 'en-US' : 'es-CO';
      r.continuous = true;
      r.interimResults = true;
      const antes = cuadro.value.trim();
      let fijo = '';
      r.onresult = (e) => {
        let provisional = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          if (e.results[i].isFinal) fijo += e.results[i][0].transcript + ' '; else provisional += e.results[i][0].transcript;
        }
        cuadro.value = [antes, (fijo + provisional).trim()].filter(Boolean).join(' ').slice(0, 4000);
        cuadro.dispatchEvent(new Event('input'));
      };
      r.onerror = (e) => { estado.textContent = e.error === 'not-allowed' ? 'Permite el micrófono en el navegador para responder por voz.' : e.error === 'no-speech' ? 'No te he oído. Inténtalo otra vez.' : 'No se pudo escuchar. Puedes escribir tu respuesta.'; };
      r.onend = () => { r = null; boton.textContent = 'Responder por voz'; boton.setAttribute('aria-pressed', 'false'); };
      estado.textContent = 'Te escucho. Revisa el texto antes de enviarlo.';
      boton.textContent = 'Dejar de escuchar';
      boton.setAttribute('aria-pressed', 'true');
      r.start();
    };
    return () => { if (r) { r.onresult = null; r.abort(); } };
  }

  // ── Evaluación de una respuesta ──
  function verEvaluacion(e, n, lang) {
    const lista = (titulo, clase, items) => (items.length ? `<section class="ent-lista ${clase}"><h4>${titulo}</h4><ul>${items.join('')}</ul></section>` : '');
    const m = e.modelo;
    return `<div class="ent-eval">
      <div class="ent-nota"><strong>${esc(e.puntaje)}</strong><span>de 100<br><small>Exigencia ${esc(e.nivel)}${e.primero !== undefined ? ` · primer intento: ${esc(e.primero)}` : ''}</small></span></div>
      ${e.comentario ? `<p class="ent-comentario">${esc(e.comentario)}</p>` : ''}
      ${e.noSabe ? '<p class="ent-comentario">Reconocerlo es mejor que inventar. En una entrevista añade cómo lo averiguarías: «No lo he usado, pero empezaría por…».</p>' : ''}
      ${e.avisoIa ? `<p><small>${esc(e.avisoIa)}</small></p>` : ''}
      ${e.error ? `<h4>Tu código no terminó</h4>${bloque(e.error)}` : ''}
      ${lista('Pruebas', '', (e.tests || []).map((t) => `<li class="${t.ok ? 'si' : 'no'}">${t.ok ? 'Pasa' : 'Falla'}: ${esc(t.name)}</li>`))}
      ${lista('Qué hiciste bien', 'bien', e.bien.map((i) => `<li><b>${esc(i.nombre)}</b>${i.extra ? ' <span class="ent-marca">por encima del nivel</span>' : ''}${i.llana ? '<br><small>Lo explicaste con tus palabras. El nombre de la izquierda es el que usarías en una entrevista.</small>' : ''}</li>`))}
      ${lista('Lo dijiste con otras palabras', '', e.reclamadas.map((i) => `<li>${esc(i.nombre)}</li>`))}
      ${lista('En qué te equivocaste', 'mal', e.errores.map((t) => `<li>${esc(t)}</li>`))}
      ${lista('Qué te faltó', 'falta', e.falta.map((i) => `<li><b>${esc(i.nombre)}</b><br>${esc(i.porque)}${e.noSabe ? '' : `<br><button type="button" class="ent-enlace" data-n="${n}" data-idea="${esc(i.id)}">Sí lo dije, con otras palabras</button>`}</li>`))}
      ${lista('Cómo comunicarlo mejor', '', e.consejos.map((t) => `<li>${esc(t)}</li>`))}
      <section class="ent-modelo"><h4>${m.codigo && !m.respuesta ? 'Una solución correcta' : 'Una respuesta correcta'}</h4>
        ${m.respuesta ? parrafo(m.respuesta) : ''}${m.codigo ? bloque(m.codigo, lang) : ''}
        ${m.porque ? `<h4>Por qué funciona</h4>${parrafo(m.porque)}` : ''}
        ${m.alternativas ? `<h4>Por qué fallarían otras soluciones</h4><dl>${m.alternativas.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>` : ''}
        ${m.ejemplo ? `<h4>Ejemplo</h4>${parrafo(m.ejemplo)}` : ''}${m.analogia ? `<h4>Para recordarlo</h4>${parrafo(m.analogia)}` : ''}
        ${m.decir ? `<h4>Cómo decirlo en la entrevista</h4><blockquote>${esc(m.decir)}</blockquote>` : ''}
      </section>
      <details><summary>Detalle por competencia</summary>${e.competencias.map((c) => barra(c.nombre, c.valor)).join('') || '<p>Sin datos en esta respuesta.</p>'}
        <small>${e.ia ? 'Claude leyó tu respuesta y Forja calculó la nota.' : 'Evaluación local: busca las ideas del caso en tu texto. No entiende todos los matices, así que puedes marcar una idea como dicha.'}</small></details>
    </div>`;
  }

  const verTurno = (q, i, abierto) => `<article class="ent-turno">
    <div class="ent-dice"><small>Entrevistador · ${esc(q.tema)}</small>${q.replica ? parrafo(q.replica) : ''}<p lang="${q.idioma}">${esc(q.pregunta)}</p></div>
    <div class="ent-dice yo"><small>Tú</small>${q.codigo ? bloque(q.respuesta, q.lang) : `<p>${esc(q.respuesta)}</p>`}</div>
    ${q.evaluacion ? (abierto ? verEvaluacion(q.evaluacion, i, q.lang) : `<details><summary>Evaluación: ${esc(q.evaluacion.puntaje)} de 100</summary>${verEvaluacion(q.evaluacion, i, q.lang)}</details>`) : ''}
  </article>`;

  // Si el servidor no conoce esta ruta, es que lleva encendido desde antes de la última actualización.
  const fallo = (e) => `<p role="alert">${esc(e.message === 'No encontrado' ? 'Forja se actualizó, pero sigue encendida la versión anterior. Cierra esta ventana y abre Forja con su acceso directo del escritorio: se reiniciará sola. Si la abriste con iniciar.bat o npm start, ciérrala allí y vuelve a abrirla.' : e.message)}</p>`;

  // ── Pantallas ──
  async function entrevista(panel) {
    soltar();
    let v;
    try { v = await api('/api/entrevistas'); } catch (e) { panel.innerHTML = fallo(e); return; }
    if (!panel.isConnected) return;
    if (v.sesion) sesion(panel, v.sesion); else elegir(panel, v);
  }

  function elegir(panel, v, previo = {}) {
    const hoy = v.perfil.reforzar.length;
    panel.innerHTML = `<h2 tabindex="-1">Entrevistas técnicas</h2>
      <p>Resuelve un problema real, explica tu razonamiento y responde a lo que te pregunten después. Las preguntas se adaptan a lo que contestas.</p>
      ${window.forjaMovil ? '' : `<section class="dura-entrada"><h3>Entrevista dura con tu voz</h3><p>Una llamada con un entrevistador implacable. Hablas tú, te responde un modelo que corre en tu ordenador y ataca cada punto débil.</p>
        <button type="button" class="btn primary dura">Atreverme</button></section>`}
      <form class="ent-form">
        <fieldset><legend>Modo</legend><div class="ent-modos">${v.modos.map((m, i) => `<label><input type="radio" name="modo" value="${m.id}" ${i === 0 ? 'checked' : ''}><span><b>${esc(m.nombre)}</b>${esc(m.detalle)}</span></label>`).join('')}</div></fieldset>
        <div class="filtros-prueba">
          <label>Tema<select name="tema"></select></label>
          <label>Nivel inicial<select name="nivel">${v.niveles.map((n, i) => `<option value="${i}">${n}</option>`).join('')}</select></label>
          <label>Duración<select name="duracion">${v.duraciones.map((n) => `<option value="${n}" ${n === 8 ? 'selected' : ''}>Hasta ${n} preguntas</option>`).join('')}</select></label>
          ${v.iaDisponible ? '<label class="ent-ia"><span><input type="checkbox" name="ia"> Evaluar también con Claude</span><small>Envía tus respuestas a Anthropic y consume saldo de tu clave.</small></label>' : ''}
        </div>
        <div class="actions"><button class="btn primary">Empezar entrevista</button><p role="status"></p></div>
      </form>
      ${hoy ? `<section class="ent-refuerzo"><h3>Refuerzo personal</h3><p>Tienes ${plural(hoy, 'idea', 'ideas')} por afianzar, según tus respuestas anteriores. Empieza por: ${esc(v.perfil.reforzar[0].nombre.toLowerCase())}.</p>
        <button type="button" class="btn reforzar">Practicar lo que me falta</button></section>` : ''}`;
    const dura = panel.querySelector('.dura');
    if (dura) dura.onclick = () => ForjaDura.abrir(panel, v, () => elegir(panel, v));
    const f = panel.querySelector('form');
    const temas = () => {
      const m = v.modos.find((x) => x.id === f.elements.modo.value);
      const antes = f.elements.tema.value;
      const lista = v.temas.filter((t) => m.temas.includes(t.id));
      f.elements.tema.innerHTML = (lista.length > 1 ? '<option value="">Todos los temas</option>' : '') + lista.map((t) => `<option value="${t.id}">${esc(t.nombre)}</option>`).join('');
      if (lista.some((t) => t.id === antes)) f.elements.tema.value = antes;
    };
    f.onchange = (e) => { if (e.target.name === 'modo') temas(); };
    temas();
    if (previo.tema && [...f.elements.tema.options].some((o) => o.value === previo.tema)) f.elements.tema.value = previo.tema;
    const empezar = async (cuerpo, boton) => {
      boton.disabled = true;
      try { sesion(panel, (await postJson('/api/entrevistas/empezar', cuerpo)).sesion); } catch (e) { panel.querySelector('[role=status]').textContent = e.message; boton.disabled = false; }
    };
    f.onsubmit = (e) => {
      e.preventDefault();
      const d = f.elements;
      empezar({ modo: d.modo.value, tema: d.tema.value, nivel: Number(d.nivel.value), duracion: Number(d.duracion.value), ia: Boolean(d.ia?.checked) }, f.querySelector('button'));
    };
    const r = panel.querySelector('.reforzar');
    if (r) r.onclick = () => empezar({ modo: 'refuerzo', tema: '', nivel: 0, duracion: 8 }, r);
  }

  function sesion(panel, s) {
    soltar();
    soltar = () => silenciar();
    if (!s) { entrevista(panel); return; }
    const paso = async (ruta, cuerpo = {}) => {
      const r = await postJson(`/api/entrevistas/${ruta}`, { sesion: s.id, turno: s.turno, ...cuerpo });
      if (panel.isConnected) sesion(panel, r.sesion);
    };
    // Un botón que no se puede pulsar dos veces y enseña el error si lo hay.
    const alPulsar = (selector, fn) => panel.querySelectorAll(selector).forEach((b) => {
      b.addEventListener('click', async () => {
        b.disabled = true;
        try { await fn(b); } catch (e) { toast(e.message); b.disabled = false; }
      });
    });
    const reclamos = () => alPulsar('.ent-enlace', (b) => paso('reclamar', { n: Number(b.dataset.n), idea: b.dataset.idea }));

    if (s.fase === 'fin') {
      const i = s.informe;
      panel.innerHTML = `<h2 tabindex="-1">Informe de la entrevista</h2>
        <div class="ent-informe"><div class="ent-nota"><strong>${esc(i.puntaje)}</strong><span>de 100<br><small>${esc(s.modoNombre)} · ${plural(s.hechas, 'respuesta', 'respuestas')}</small></span></div>
        <p>Empezaste en nivel ${esc(i.nivelInicial)} y terminaste en ${esc(i.nivel)}. ${i.nivel === i.nivelInicial ? '' : 'La exigencia cambió según tus respuestas.'} ${i.corta ? 'La entrevista acabó antes del máximo de preguntas.' : ''}</p></div>
        <h3>Competencias en esta entrevista</h3>${i.competencias.map((c) => barra(c.nombre, c.valor)).join('')}
        <h3>Para repasar</h3><ul>${i.temas.map((t) => `<li>${esc(t.nombre)}: ${t.lecciones.map((l, k) => `<a href="#/leccion/${l}">lección ${k + 1}</a>`).join(', ')}</li>`).join('')}</ul>
        <h3>Tus respuestas</h3>${s.conversacion.map((q, k) => verTurno(q, k, false)).join('')}
        <div class="actions"><button class="btn primary cerrar">Nueva entrevista</button><a class="btn" href="#/trabajo/progreso">Ver mi progreso</a></div>`;
      reclamos();
      alPulsar('.cerrar', () => paso('cerrar'));
      panel.querySelector('h2').focus();
      return;
    }

    const evaluada = s.fase === 'evaluacion';
    const previas = evaluada ? s.conversacion.slice(0, -1) : s.conversacion;
    const q = evaluada ? s.conversacion.at(-1) : s.actual;
    const numero = evaluada ? s.hechas : s.hechas + 1;
    panel.innerHTML = `<div class="ent-cabeza"><h2 tabindex="-1">${esc(q.titulo)}</h2>
        <button type="button" class="btn small terminar">Terminar y ver informe</button></div>
      <p class="ent-estado"><progress aria-label="Avance de la entrevista" value="${s.hechas}" max="${esc(s.max)}"></progress> Pregunta ${numero} de ${esc(s.max)} como máximo · ${esc(s.modoNombre)}${s.nivel ? ` · Nivel ${esc(s.nivel)}` : ''}</p>
      <p class="ent-contexto" lang="${q.idioma}">${esc(q.contexto)}</p>
      ${previas.length ? `<details class="ent-previas"><summary>Conversación anterior (${previas.length})</summary>${previas.map((x, k) => verTurno(x, k, false)).join('')}</details>` : ''}
      <div class="ent-ahora"></div>`;
    alPulsar('.terminar', async (b) => {
      if (!confirm('¿Terminar la entrevista ahora? Verás el informe de lo que ya contestaste.')) { b.disabled = false; return; }
      await paso('terminar');
    });
    const ahora = panel.querySelector('.ent-ahora');

    if (evaluada) {
      ahora.innerHTML = `${verTurno(q, s.hechas - 1, true)}
        <div class="actions"><button class="btn primary seguir">${s.sigue ? 'Siguiente pregunta' : 'Ver informe'}</button>
        <button class="btn otra">Volver a intentarlo</button><small>El reintento no cambia tu progreso: ya viste la solución.</small></div>`;
      reclamos();
      alPulsar('.seguir', () => paso('continuar'));
      alPulsar('.otra', () => paso('reintentar'));
      ahora.querySelector('.ent-eval').tabIndex = -1;
      ahora.querySelector('.ent-eval').focus({ preventScroll: true });
      ahora.querySelector('.ent-eval').scrollIntoView({ block: 'start' });
      return;
    }

    // Lo escrito se conserva si se recarga la página.
    const clave = `forja-entrevista-${s.id}-${s.hechas}-${s.intento}`;
    const borrador = sessionStorage.getItem(clave);
    const ayuda = q.idioma === 'en' ? 'Answer in English. Think out loud: what would you do, and why?' : 'Piensa en voz alta: qué harías, por qué y qué esperas encontrar.';
    ahora.innerHTML = `<div class="ent-dice actual"><small>Entrevistador · ${esc(q.tema)}${q.tipo === 'sigue' ? ' · sobre tu respuesta' : ''}</small>
        ${q.replica ? parrafo(q.replica) : ''}<p class="ent-pregunta" lang="${q.idioma}">${esc(q.pregunta)}</p>
        <button type="button" class="ent-enlace oir">Escuchar la pregunta</button></div>
      <div class="ent-pistas" aria-live="polite">${(q.pistas || []).map((p, i) => `<p><b>Pista ${i + 1}.</b> ${esc(p)}</p>`).join('')}</div>
      <form><label for="ent-respuesta">${q.codigo ? `Tu solución en ${q.lang === 'sql' ? 'SQL' : 'Python'}` : 'Tu respuesta'}</label>
        <textarea id="ent-respuesta" rows="${q.codigo ? 14 : 7}" maxlength="${q.codigo ? 20000 : 4000}" ${q.codigo ? 'class="ent-codigo" spellcheck="false" autocapitalize="off"' : `lang="${q.idioma}" placeholder="${ayuda}"`}></textarea>
        <div class="actions"><button class="btn primary">${q.codigo ? 'Entregar solución' : 'Responder'}</button>
          ${q.codigo ? '<button type="button" class="btn probar">Probar</button>' : '<button type="button" class="btn voz" aria-pressed="false">Responder por voz</button>'}
          ${q.quedanPistas ? `<button type="button" class="btn pista">Pedir pista (${q.quedanPistas})</button>` : ''}
        </div><p role="status" class="ent-aviso"></p><div class="ent-prueba" aria-live="polite"></div>
        ${q.codigo ? '<small>Probar ejecuta las primeras pruebas. Entregar las ejecuta todas.</small>' : '<small>La voz la procesa el servicio de tu navegador. Forja solo guarda el texto que envías.</small>'}
      </form>`;
    const cuadro = ahora.querySelector('textarea');
    const estado = ahora.querySelector('.ent-aviso');
    cuadro.value = borrador ?? q.inicial ?? '';
    cuadro.oninput = () => { try { sessionStorage.setItem(clave, cuadro.value); } catch { /* sin espacio: solo se pierde el borrador */ } };
    ahora.querySelector('.oir').onclick = () => (q.idioma === 'en' ? decir(q.pregunta, 'en') : decirMezclado(q.pregunta, 1));
    const enviar = ahora.querySelector('.primary');
    let callar = () => {};
    if (q.codigo) {
      let salir = false; // Esc y luego Tab sale del editor, como en los retos
      cuadro.onkeydown = (e) => {
        if (e.key === 'Escape') { salir = true; return; }
        if (e.key === 'Tab' && !e.shiftKey && !salir) { e.preventDefault(); cuadro.setRangeText('    ', cuadro.selectionStart, cuadro.selectionEnd, 'end'); cuadro.oninput(); }
        if (e.key !== 'Tab') salir = false;
      };
      alPulsar('.probar', async (b) => {
        const salida = ahora.querySelector('.ent-prueba');
        salida.innerHTML = '<p>Ejecutando tu código…</p>';
        try {
          const r = await postJson('/api/entrevistas/probar', { sesion: s.id, turno: s.turno, codigo: cuadro.value });
          salida.innerHTML = r.error ? bloque(r.error) : `<ul>${r.tests.map((t) => `<li class="${t.ok ? 'si' : 'no'}">${t.ok ? 'Pasa' : 'Falla'}: ${esc(t.name)}</li>`).join('')}</ul><p>Quedan ${plural(r.ocultas, 'prueba', 'pruebas')} por comprobar al entregar. Piensa qué casos serán.</p>`;
        } catch (e) { salida.innerHTML = ''; throw e; } finally { b.disabled = false; }
      });
    } else {
      callar = microfono(ahora.querySelector('.voz'), cuadro, q.idioma, estado);
      cuadro.onkeydown = (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ahora.querySelector('form').requestSubmit(); } };
    }
    soltar = () => { callar(); silenciar(); };
    alPulsar('.pista', () => paso('pista'));
    ahora.querySelector('form').onsubmit = async (e) => {
      e.preventDefault();
      if (enviar.disabled) return;
      soltar();
      enviar.disabled = true;
      estado.textContent = q.codigo ? 'Ejecutando todas las pruebas…' : s.ia ? 'Claude está leyendo tu respuesta…' : 'Evaluando tu respuesta…';
      try { await paso('responder', { respuesta: cuadro.value }); sessionStorage.removeItem(clave); } catch (err) { estado.textContent = err.message; enviar.disabled = false; }
    };
    panel.querySelector('h2').focus({ preventScroll: true });
  }

  async function progreso(panel) {
    soltar();
    let v;
    try { v = await api('/api/entrevistas'); } catch (e) { panel.innerHTML = fallo(e); return; }
    if (!panel.isConnected) return;
    const p = v.perfil;
    if (!p.respuestas) {
      panel.innerHTML = '<h2>Tu progreso</h2><p>Todavía no hay respuestas. Haz una entrevista o un simulacro y aquí verás tus fortalezas, lo que te falta y cómo avanzas.</p><a class="btn primary" href="#/trabajo/entrevistas">Empezar entrevista</a>';
      return;
    }
    const cambio = (x) => (x.cambio ? `<small>${x.cambio > 0 ? 'sube' : 'baja'} ${Math.abs(x.cambio)}</small>` : '');
    const lista = (xs, vacio) => (xs.length ? `<ul>${xs.map((x) => `<li><b>${esc(x.nombre)}</b> (${x.media} de 100)</li>`).join('')}</ul>` : `<p>${vacio}</p>`);
    const practicados = p.temas.filter((t) => t.n);
    panel.innerHTML = `<h2>Tu progreso</h2>
      <p>Calculado con ${plural(p.respuestas, 'respuesta tuya', 'respuestas tuyas')}. Cada barra es la media de las diez últimas.</p>
      <h3>Competencias</h3>${p.competencias.map((c) => barra(c.nombre, c.media, cambio(c))).join('')}
      <div class="ent-dos"><section><h3>Fortalezas</h3>${lista(p.fortalezas, `Aún ninguna confirmada. Hacen falta ${p.minimo} respuestas y una media de 75.`)}</section>
        <section><h3>Debilidades</h3>${lista(p.debilidades, 'Ninguna por debajo de 55 con datos suficientes.')}</section></div>
      <h3>Por tema</h3>${practicados.map((t) => barra(t.nombre, t.media, `<small>${plural(t.n, 'respuesta', 'respuestas')}${t.media < 75 ? ` · ${t.lecciones.map((l, i) => `<a href="#/leccion/${l}">lección ${i + 1}</a>`).join(' ')}` : ''}</small>`)).join('')}
      ${practicados.length < p.temas.length ? `<p>Sin practicar: ${p.temas.filter((t) => !t.n).map((t) => esc(t.nombre)).join(', ')}.</p>` : ''}
      ${p.recurrentes.length ? `<h3>Errores que se repiten</h3><ul>${p.recurrentes.map((x) => `<li><b>${esc(x.tema)}</b>, ${plural(x.n, 'vez', 'veces')}: ${esc(x.tipo === 'idea' ? `se te olvida «${x.texto.toLowerCase()}»` : x.texto)}</li>`).join('')}</ul>` : ''}
      <h3>Tu plan de refuerzo</h3>
      ${p.reforzar.length ? `<p>Una idea sale de aquí cuando la aciertas sin pistas en tres días distintos.</p><ul>${p.reforzar.slice(0, 8).map((i) => `<li><b>${esc(i.nombre)}</b> · ${esc(i.tema)} · ${i.hoy ? 'toca hoy' : `vuelve el ${esc(i.toca)}`}</li>`).join('')}</ul>
        ${p.reforzar.length > 8 ? `<p>Y ${p.reforzar.length - 8} más.</p>` : ''}<a class="btn primary" href="#/trabajo/entrevistas">Practicar mi refuerzo</a>` : '<p>No tienes ideas pendientes.</p>'}
      ${p.preguntasFalladas.length ? `<p>Preguntas de opción por repasar: ${p.preguntasFalladas.length}. <a href="#/trabajo/pruebas">Ir al simulacro</a></p>` : ''}
      ${v.historial.length ? `<h3>Entrevistas anteriores</h3><div class="tablewrap"><table><thead><tr><th>Fecha</th><th>Modo</th><th>Tema</th><th>Nivel</th><th>Resultado</th></tr></thead><tbody>${v.historial.map((h) => `<tr><td>${new Date(h.fecha).toLocaleDateString('es-CO')}</td><td>${esc(h.modo)}</td><td>${esc(h.tema)}</td><td>${esc(h.nivelInicial)}${h.nivel === h.nivelInicial ? '' : ` → ${esc(h.nivel)}`}</td><td>${esc(h.puntaje)} de 100 · ${plural(h.preguntas, 'pregunta', 'preguntas')}</td></tr>`).join('')}</tbody></table></div>` : ''}`;
  }

  window.ForjaEntrevista = { entrevista, progreso };
})();
