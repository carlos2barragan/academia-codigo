(() => {
  'use strict';

  function elegir(curso, hechos, id) {
    if (id) return curso.findIndex(l => l.id === id);
    return Math.max(0, curso.findIndex(l => !hechos.has(l.id)));
  }

  const normalizar = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  function buscar(pares, texto) {
    const filtro = normalizar(texto);
    return pares.filter(par => par.some(s => normalizar(s).includes(filtro)));
  }

  if (typeof module !== 'undefined') {
    module.exports = { elegir, buscar };
    return;
  }

  const cursos = {
    comunicacion: ['Inglés para conversar', window.tallerIngles],
    matematicas: ['Matemáticas aplicadas', window.tallerMatematicas],
    materias: ['Ingeniería en la práctica', window.tallerIngenieria]
  };

  function conversacion(leccion, esc) {
    return `<h3>Escucha y repite</h3>
      <label><input type="checkbox" data-traduccion checked> Mostrar traducciones</label>
      <ol class="dialogo">${leccion.ejemplo.map(([en, es], i) =>
        `<li><button class="btn" data-voz="${esc(en)}" aria-label="Escuchar intervención ${i+1}">▶</button>
          <div><strong lang="en">${esc(en)}</strong><span>${esc(es)}</span></div></li>`).join('')}</ol>
      <details class="glosario"><summary>Palabras y expresiones</summary>
        <label>Buscar en inglés o español en todo el curso
          <input type="search" placeholder="Ej. trabajo, meeting…" data-buscar>
        </label>
        <p data-total aria-live="polite"></p><ul></ul>
      </details>`;
  }

  function escuchar(panel, curso, leccion, esc, decir, toast) {
    const lista = panel.querySelector('.glosario ul');
    const pares = curso.flatMap(l => l.palabras);
    function filtrar(texto) {
      const items = texto.trim() ? buscar(pares, texto) : leccion.palabras;
      panel.querySelector('[data-total]').textContent = texto.trim()
        ? `${items.length} resultados en el curso` : 'Expresiones de esta conversación';
      lista.innerHTML = items.map(([en, es]) =>
        `<li><button class="btn" data-voz="${esc(en)}" aria-label="Escuchar ${esc(en)}">▶</button>
          <div><strong lang="en">${esc(en)}</strong> · ${esc(es)}</div></li>`).join('');
    }
    filtrar('');
    panel.querySelector('[data-buscar]').oninput = e => filtrar(e.target.value);
    panel.querySelector('[data-traduccion]').onchange = e => {
      for (const span of panel.querySelectorAll('.dialogo span')) span.hidden = !e.target.checked;
    };
    panel.addEventListener('click', e => {
      const boton = e.target.closest('[data-voz]');
      if (!boton) return;
      if (!window.speechSynthesis) return toast('Este navegador no tiene lectura en voz alta.');
      decir(boton.dataset.voz, 'en', 0.85);
    });
  }

  window.mostrarTaller = ({ main, route, parts, read, write, esc, decir, toast }) => {
    const [tipo, id] = parts;
    const [titulo, curso] = cursos[tipo];
    const ingles = tipo === 'comunicacion';
    const clave = 'taller:' + tipo;
    const guardado = read(clave, []);
    const hechos = new Set(Array.isArray(guardado) ? guardado : []);
    const indice = elegir(curso, hechos, id);
    if (indice < 0) return window.paginaError(main);
    window.ocultarAviso();
    const actual = curso[indice];
    const grupos = [...new Set(curso.map(l => l.grupo))];
    const enlace = l => '#/' + route + '/' + tipo + '/' + l.id;
    const siguiente = curso[indice + 1];
    const avance = () => curso.filter(l => hechos.has(l.id)).length;
    document.title = actual.titulo + ' · ' + titulo;
    main.innerHTML = `<section class="taller">
      <a href="#/${route}">← ${ingles ? 'Inglés' : 'Ingeniería de Software'}</a>
      <h1>${titulo}</h1>
      <div class="taller-marco">
        <aside>
          <details class="temario" open>
            <summary>Temario · ${grupos.length} ${ingles ? 'niveles' : 'materias'}</summary>
            ${grupos.map(grupo => `<details ${grupo === actual.grupo ? 'open' : ''}>
              <summary>${esc(grupo)}</summary>
              ${curso.filter(l => l.grupo === grupo).map(l =>
                `<a href="${enlace(l)}" ${actual === l ? 'aria-current="page"' : ''}>${hechos.has(l.id) ? '✓ ' : ''}${esc(l.titulo)}</a>`).join('')}
            </details>`).join('')}
          </details>
          <p data-avance>${avance()} de ${curso.length} preguntas resueltas</p>
          <progress max="${curso.length}" value="${avance()}" aria-label="Preguntas resueltas"></progress>
          <small>Tu avance se guarda en este navegador.</small>
        </aside>
        <article>
          <b class="taller-grupo">${esc(actual.grupo)} · ${indice + 1} / ${curso.length}</b>
          <h2>${esc(actual.titulo)}</h2>
          <p>${esc(actual.idea)}</p>
          ${ingles ? conversacion(actual, esc) : `<h3>Ejemplo paso a paso</h3>
            <ol class="pasos-taller">${actual.ejemplo.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`}
          <h3>Comprueba lo aprendido</h3>
          <fieldset><legend>${esc(actual.pregunta)}</legend>
            ${actual.opciones.map((s, i) => `<button data-respuesta="${i}">${esc(s)}</button>`).join('')}
          </fieldset>
          <p role="status" data-comentario></p>
          <h3>Ahora tú</h3>
          <label>${esc(actual.practica)}<textarea rows="4" ${ingles ? 'lang="en"' : ''} placeholder="Escribe aquí para comparar. Este borrador no se guarda."></textarea></label>
          <details class="modelo"><summary>Comparar con una respuesta modelo</summary><p>${esc(actual.modelo)}</p></details>
          ${window.tareaMano(actual, esc)}
          <footer>
            ${indice ? `<a href="${enlace(curso[indice-1])}">← Anterior</a>` : ''}
            ${siguiente ? `<a class="btn primary" href="${enlace(siguiente)}">Siguiente →</a>` : `<a class="btn primary" href="#/${route}">Volver al curso</a>`}
          </footer>
        </article>
      </div>
    </section>`;
    const panel = main.querySelector('.taller');
    if (matchMedia('(max-width: 800px)').matches) panel.querySelector('.temario').open = false;
    panel.querySelector('[data-imprimir-tarea]').onclick = () => {
      const copia = panel.querySelector('.hoja-mano').cloneNode(true);
      copia.classList.add('impresion-tarea');
      document.body.append(copia);
      window.addEventListener('afterprint', () => copia.remove(), { once: true });
      window.print();
    };
    if (ingles) {
      escuchar(panel, curso, actual, esc, decir, toast);
      window.revisarBorradores(panel, actual.grupo);
    }
    const opciones = panel.querySelectorAll('[data-respuesta]');
    const comentario = panel.querySelector('[data-comentario]');
    for (const boton of opciones) boton.onclick = () => {
      const bien = Number(boton.dataset.respuesta) === actual.correcta;
      boton.classList.add(bien ? 'acierto' : 'fallo');
      comentario.textContent = bien ? '¡Correcto! ' + actual.razon : 'Revisa tu respuesta. ' + actual.razon;
      if (!bien) return;
      opciones.forEach(b => { b.disabled = true; });
      const marca = panel.querySelector('.temario [aria-current]');
      if (!hechos.has(actual.id)) marca.prepend('✓ ');
      hechos.add(actual.id);
      write(clave, [...hechos]);
      panel.querySelector('progress').value = avance();
      panel.querySelector('[data-avance]').textContent = `${avance()} de ${curso.length} preguntas resueltas`;
    };
  };
})();
