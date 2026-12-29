(() => {
  function init() {
    const toggle = document.querySelector('#abrir-notas');
    const panel = document.createElement('aside');
    panel.hidden = true;
    panel.id = 'bloc-forja';
    panel.setAttribute('aria-label', 'Notas personales');
    panel.innerHTML = `
      <div class="notas-barra">
        <div class="notas-mover" tabindex="0" role="group"
             aria-label="Mover notas con las flechas" title="Arrastra o usa las flechas">⠿ &nbsp;Mis notas</div>
        <button type="button" aria-label="Minimizar notas" title="Minimizar">−</button>
      </div>
      <section class="round">
        <input class="topic" placeholder="Tema del repaso" aria-label="Tema del repaso">
        <p class="guide"></p>
        <textarea aria-label="Mis apuntes" placeholder="Escribe o pega aquí…" spellcheck="false"></textarea>
        <textarea class="answer" aria-label="Lo que recuerdo" placeholder="Escribe de memoria…"></textarea>
        <textarea class="correction" aria-label="Correcciones" placeholder="¿Qué olvidaste o corregirías?"></textarea>
        <button type="button" class="recall">Recordar sin mirar</button>
        <button type="button" class="compare">Comparar con mis apuntes</button>
        <button type="button" class="finish">Finalizar repaso</button>
        <button type="button" class="new-note">Nueva nota</button>
        <details><summary>Historial de repasos</summary><div class="history"></div></details>
      </section>
      <small role="status"></small>`;
    document.body.append(panel);
    const editor = panel.querySelector('textarea');
    const handle = panel.querySelector('.notas-mover');
    const status = panel.querySelector('small');
    toggle.setAttribute('aria-controls', panel.id);
    toggle.setAttribute('aria-expanded', 'false');
    let key, drag, x, y;

    function hide() {
      panel.hidden = true;
      drag = null;
      toggle.setAttribute('aria-expanded', 'false');
    }

    const find = selector => panel.querySelector(selector);
    const fields = { source: editor, topic: find('.topic'), answer: find('.answer'), correction: find('.correction') };
    const history = find('.history');
    let stage, records, snapshot, readable;

    function show(step) {
      stage = step;
      const recalling = step === 'recall';
      panel.classList.toggle('recalling', recalling);
      editor.hidden = recalling;
      fields.answer.hidden = step === 'study';
      fields.correction.hidden = step !== 'compare';
      find('details').hidden = recalling;
      find('.recall').hidden = step !== 'study';
      find('.compare').hidden = !recalling;
      find('.guide').textContent = {
        study: '1 · Blurting — Escribe o pega los apuntes que vas a estudiar.',
        recall: '2 · Sin mirar — Explica lo que recuerdas con tus palabras.',
        compare: '3 · Compara tus apuntes con lo que recordaste y anota las diferencias.'
      }[step];
    }

    function render(draft) {
      for (const [name, field] of Object.entries(fields)) field.value = draft[name] || '';
      show(draft.stage || 'study');
      find('details').open = false;
      history.replaceChildren(...records.map(item => {
        const entry = document.createElement('pre');
        entry.textContent = [item.topic || 'Sin tema', new Date(item.date).toLocaleString('es-CO'),
          'Apuntes', item.source, 'De memoria', item.answer, 'Correcciones', item.correction].join('\n');
        return entry;
      }));
    }

    function syncProfile() {
      const name = document.querySelector('#user .who-name')?.textContent;
      const next = name ? 'forja:' + name + ':notas-personales' : null;
      if (key === next) return;
      hide();
      key = next;
      x = y = undefined;
      records = [];
      readable = false;
      render({});
      status.textContent = 'Guardado automático en este navegador';
      if (!key) return;
      try {
        snapshot = localStorage.getItem(key + ':blurting') ?? null;
        const data = snapshot === null
          ? { draft: { source: localStorage.getItem(key) }, records: [] }
          : JSON.parse(snapshot);
        records = data.records;
        render(data.draft);
        readable = true;
      } catch {
        status.textContent = 'No se pudieron abrir las notas. Copia tu texto antes de salir.';
      }
    }
    new MutationObserver(syncProfile).observe(document.querySelector('#user'), { childList: true, subtree: true });
    syncProfile();

    function save(archive = false) {
      if (!key || !readable) return;
      const draft = { stage };
      for (const [name, field] of Object.entries(fields)) draft[name] = field.value;
      if (archive && ![draft.source, draft.answer, draft.correction].some(text => text.trim())) {
        status.textContent = 'Escribe algo antes de guardar el repaso.';
        return;
      }
      try {
        if ((localStorage.getItem(key + ':blurting') ?? null) !== snapshot) {
          status.textContent = 'Hay cambios en otra pestaña. Copia tu texto y recarga.';
          return;
        }
        const updated = archive ? [{ ...draft, date: Date.now() }, ...records] : records;
        const value = JSON.stringify({ draft: archive ? {} : draft, records: updated });
        localStorage.setItem(key + ':blurting', value);
        snapshot = value;
        records = updated;
      } catch {
        status.textContent = 'No se guardó. Copia tu texto antes de salir.';
        return;
      }
      if (archive) {
        render({});
        fields.topic.focus();
      }
      status.textContent = archive ? 'Repaso guardado en el historial' : 'Guardado en este navegador';
    }

    for (const field of Object.values(fields)) field.addEventListener('input', () => save());
    find('.recall').addEventListener('click', () => {
      show('recall');
      fields.answer.focus();
      save();
    });
    find('.compare').addEventListener('click', () => {
      show('compare');
      editor.focus();
      save();
    });
    for (const button of ['.finish', '.new-note']) find(button).addEventListener('click', () => save(true));

    function move(left, top) {
      x = Math.max(0, Math.min(left, window.innerWidth - panel.offsetWidth));
      y = Math.max(0, Math.min(top, window.innerHeight - panel.offsetHeight));
      panel.style.left = x + 'px';
      panel.style.top = y + 'px';
    }
    toggle.addEventListener('click', () => {
      if (!key || !panel.hidden) return hide();
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      move(x ?? window.innerWidth - panel.offsetWidth - 16, y ?? 88);
      editor.focus();
    });
    function minimize() {
      hide();
      toggle.focus();
    }
    panel.querySelector('button').addEventListener('click', minimize);
    panel.addEventListener('keydown', event => {
      if (event.key === 'Escape') minimize();
    });

    handle.addEventListener('pointerdown', event => {
      if (event.button !== 0 || drag) return;
      handle.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, dx: event.clientX - x, dy: event.clientY - y };
    });
    handle.addEventListener('pointermove', event => {
      if (drag && drag.id === event.pointerId) move(event.clientX - drag.dx, event.clientY - drag.dy);
    });
    handle.addEventListener('lostpointercapture', () => { drag = null; });
    handle.addEventListener('keydown', event => {
      const step = event.shiftKey ? 48 : 12;
      const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
      if (Object.hasOwn(delta, event.key)) {
        event.preventDefault();
        move(x + delta[event.key][0], y + delta[event.key][1]);
      }
    });
    window.addEventListener('resize', () => { if (!panel.hidden) move(x, y); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
