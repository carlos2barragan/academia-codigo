(() => {
  'use strict';

  const libros = [...window.lecturasPuente, ...window.lecturasRelatos.flatMap((l, i) => [l, window.lecturasDebates[i]])];
  const niveles = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const enlace = l => '#/ingles/leer-' + l.id;
  const contar = s => s.trim().split(/\s+/).filter(Boolean).length;

  function evaluar(panel, l, guardar) {
    const grupos = [...panel.querySelectorAll('fieldset')];
    const estado = panel.querySelector('[data-nota]');
    const respuestas = new Map();
    panel.addEventListener('reintento', () => respuestas.clear());
    grupos.forEach((grupo, i) => {
      const [, , correcta, porque] = l.preguntas[i];
      const salida = grupo.querySelector('p');
      const botones = grupo.querySelectorAll('button');
      botones.forEach((boton, j) => {
        boton.onclick = () => {
          const bien = j === correcta;
          if (!respuestas.has(i)) respuestas.set(i, bien);
          boton.classList.add(bien ? 'acierto' : 'revisar');
          salida.textContent = bien ? 'Correcto. ' + porque : 'Vuelve al texto. ' + porque;
          if (bien) botones.forEach(b => { b.disabled = true; });
          const puntos = [...respuestas.values()].filter(Boolean).length;
          estado.textContent = `Aciertos al primer intento: ${puntos} de ${respuestas.size} respondidas.`;
          if (respuestas.size === l.preguntas.length) guardar(puntos);
        };
      });
    });
  }

  function narrar(panel, l, decir, toast) {
    let revision = 0;
    const parrafos = panel.querySelectorAll('.texto-ingles p');
    const estado = panel.querySelector('[data-sonido]');
    function parar() {
      revision++;
      if (window.speechSynthesis) silenciar();
      parrafos.forEach(p => p.classList.remove('sonando'));
      estado.textContent = '';
    }
    const velocidad = () => Number(panel.querySelector('[data-ritmo]').value);
    const disponible = () => {
      if (window.speechSynthesis && window.SpeechSynthesisUtterance) return true;
      toast('No hay voz disponible en este navegador. Puedes continuar leyendo.');
      return false;
    };
    function reproducir(i, completo) {
      parar();
      if (!disponible()) return;
      const actual = revision;
      // Keep utterances short for mobile speech engines.
      const partes = l.texto[i].match(/[^.!?]+[.!?]+[”’"']*|[^.!?]+$/g) || [l.texto[i]];
      estado.textContent = `Párrafo ${i + 1} de ${l.texto.length}`;
      parrafos[i].classList.add('sonando');
      function seguir() {
        if (actual !== revision || !panel.isConnected) return;
        const frase = partes.shift();
        if (frase) decir(frase.trim(), 'en', velocidad(), false, seguir);
        else if (completo && i + 1 < l.texto.length) reproducir(i + 1, true);
        else parar();
      }
      seguir();
    }
    panel.querySelector('[data-play]').onclick = () => reproducir(0, true);
    panel.querySelector('[data-stop]').onclick = parar;
    panel.querySelectorAll('[data-parrafo]').forEach((b, i) => { b.onclick = () => reproducir(i, false); });
    panel.querySelectorAll('[data-ejemplo]').forEach((b, i) => {
      b.onclick = () => { parar(); if (disponible()) decir(l.glosario[i][2], 'en', velocidad()); };
    });
    window.addEventListener('hashchange', parar, { once: true });
  }

  window.abrirLectura = (main, id) => {
    const { esc, read, write, decir, toast } = window.ForjaEspacio.current();
    const nota = l => read('lectura:nota:' + l.id, null);
    const nivel = niveles.find(n => n.toLowerCase() === id);
    const lista = libros.filter(l => !nivel || l.nivel === nivel);
    const l = nivel || id === 'inicio' ? lista.find(x => nota(x) === null) || lista[0] : libros.find(x => x.id === id);
    if (!l) return window.paginaError(main);
    window.ocultarAviso();
    const siguiente = libros[libros.indexOf(l) + 1];
    const pareja = l.nivel === 'C1' ? libros.find(x => x.nivel === 'C1' && x !== l && x.id.split('-')[1] === l.id.split('-')[1]) : null;
    const borrador = 'lectura:texto:' + l.id;
    const mejor = () => nota(l) === null ? 'Sin intentar' : 'Mejor resultado · ' + nota(l) + '/5';
    const titulo = 'Biblioteca de inglés';
    document.title = l.titulo + ' · ' + titulo;
    main.innerHTML = `<section class="biblioteca">
      <a href="#/ingles">← Inglés</a>
      <h1>${titulo}</h1>
      <nav aria-label="Nivel de lectura">${niveles.map(n =>
        `<a href="#/ingles/leer-${n.toLowerCase()}" ${n === l.nivel ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
      <label>Elige una lectura
        <select data-libro>${libros.map(x => `<option value="${x.id}" ${x === l ? 'selected' : ''}>${x.nivel} · ${esc(x.titulo)}${nota(x) === null ? '' : ' · ' + nota(x) + '/5'}</option>`).join('')}</select>
      </label>
      <article>
        <small>${l.nivel} · ${contar(l.texto.join(' '))} palabras · <span data-mejor>${mejor()}</span></small>
        <h2 lang="en">${esc(l.titulo)}</h2>
        <p>Escucha sin mirar. Anota la idea central y dos detalles. Después lee para comprobarlos.</p>
        <div class="acciones-en">
          <button class="btn primary" data-play>▶ Escuchar</button>
          <button class="btn" data-stop>Detener</button>
          <select aria-label="Velocidad" data-ritmo><option value="0.95">Normal</option><option value="0.72">Lenta</option></select>
          <span role="status" data-sonido></span>
        </div>
        <details class="texto-ingles"><summary>Leer el texto en inglés</summary>
          ${l.texto.map((p, i) => `<p lang="en"><button class="btn" data-parrafo aria-label="Escuchar párrafo ${i + 1}" lang="es">▶</button> ${esc(p)}</p>`).join('')}
        </details>
        <details><summary>Vocabulario y gramática</summary>
          <p>${esc(l.foco)}</p>
          ${l.glosario.map(([en, es, frase]) => `<p><b lang="en">${esc(en)}</b> · ${esc(es)}<br>
            <button class="btn" data-ejemplo aria-label="Escuchar ejemplo de ${esc(en)}">▶</button> <i lang="en">${esc(frase)}</i></p>`).join('')}
        </details>
        <h3>Comprueba lo que entendiste</h3>
        ${l.preguntas.map(([q, opciones], i) => `<fieldset>
          <legend lang="en">${i + 1}. ${esc(q)}</legend>
          ${opciones.map(s => `<button lang="en" class="btn">${esc(s)}</button>`).join('')}
          <p role="status"></p>
        </fieldset>`).join('')}
        <p data-nota role="status">Cuenta tu primera respuesta a cada pregunta. El resultado de práctica se guarda en este navegador.</p>
        <button class="btn" data-reintento>Volver a intentarlo</button>
        <h3>Habla sin leer</h3><p>${esc(l.oral)}</p>
        ${window.oralIngles ? `<a href="#/ingles/oral-${l.nivel.toLowerCase()}">Practicar conversación con micrófono →</a>` : ''}
        <h3>Escribe en inglés</h3>
        <label>${esc(l.escrito)}<textarea lang="en" rows="8" spellcheck="true"></textarea></label>
        <small><span data-cuenta></span> · Borrador local en este navegador</small>
        <details><summary>Comparar con un modelo y revisar</summary>
          <p lang="en">${esc(l.modelo)}</p>
          ${l.criterios.map(c => `<label><input type="checkbox"> ${esc(c)}</label>`).join('')}
          <p>Reescribe una frase que pueda ser más precisa. Pide a otra persona que revise tu argumento y tu pronunciación.</p>
        </details>
        ${l.nivel === 'C1' ? `<p>La práctica libre no modifica la nota de la ruta. Para registrarla, completa el reto cuando esté desbloqueado.</p>
          <a href="#/aprende/ing-c1-${l.id}">Abrir reto de la ruta C1 →</a>` : ''}
        ${pareja ? `<details class="sintesis"><summary>Desafío C1 · Comparar dos fuentes</summary>
          <p>Lee también <a href="${enlace(pareja)}" lang="en">${esc(pareja.titulo)}</a>. Escribe un ensayo de 240 a 280 palabras en inglés sobre quién tiene autoridad para contar lo ocurrido y qué información queda fuera.</p>
          <p>Incluye una tesis, una evidencia de cada texto, una objeción y una conclusión. Luego defiende tu interpretación durante dos minutos sin leer.</p>
          <label>Ensayo compartido entre las dos lecturas<textarea rows="10" lang="en"></textarea></label>
          <small data-extension></small>
          <label><input type="checkbox"> Distinguí lo que cada fuente afirma de lo que inferí.</label>
          <label><input type="checkbox"> Expliqué cómo una elección de palabras cambia el tono.</label>
          <label><input type="checkbox"> Respondí a una interpretación alternativa con evidencia.</label>
        </details>` : ''}
        <div class="acciones-en"><a class="btn primary" href="${siguiente ? enlace(siguiente) : '#/ingles'}">${siguiente ? 'Siguiente lectura →' : 'Volver a Inglés'}</a></div>
      </article>
    </section>`;
    const panel = main.querySelector('.biblioteca');
    const selector = panel.querySelector('[data-libro]');
    selector.onchange = () => { location.hash = '#/ingles/leer-' + selector.value; };
    const caja = panel.querySelector('textarea');
    caja.value = read(borrador, '');
    const actualizar = () => { panel.querySelector('[data-cuenta]').textContent = contar(caja.value) + ' palabras'; };
    caja.oninput = () => { actualizar(); write(borrador, caja.value); };
    actualizar();
    if (pareja) {
      const ensayo = panel.querySelector('.sintesis textarea');
      const clave = 'lectura:ensayo:' + [l.id, pareja.id].sort().join(':');
      const contarEnsayo = () => {
        panel.querySelector('[data-extension]').textContent = contar(ensayo.value) + ' palabras · Borrador local';
      };
      ensayo.value = read(clave, '');
      contarEnsayo();
      ensayo.oninput = () => { contarEnsayo(); write(clave, ensayo.value); };
    }
    evaluar(panel, l, puntos => {
      write('lectura:nota:' + l.id, Math.max(nota(l) || 0, puntos));
      panel.querySelector('[data-mejor]').textContent = mejor();
      selector.selectedOptions[0].textContent = l.nivel + ' · ' + l.titulo + ' · ' + nota(l) + '/5';
    });
    panel.querySelector('[data-reintento]').onclick = () => {
      panel.querySelectorAll('fieldset button').forEach(b => {
        b.disabled = false;
        b.classList.remove('acierto', 'revisar');
      });
      panel.querySelectorAll('fieldset p, [data-nota]').forEach(p => { p.textContent = ''; });
      panel.querySelector('fieldset button').focus();
      // A new attempt starts with an empty answer map.
      panel.dispatchEvent(new Event('reintento'));
    };
    window.revisarBorradores(panel, l.nivel);
    narrar(panel, l, decir, toast);
  };
})();
