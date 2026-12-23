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
      <textarea aria-label="Mis apuntes" placeholder="Escribe o pega aquí…" spellcheck="false"></textarea>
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

    function syncProfile() {
      const name = document.querySelector('#user .who-name')?.textContent;
      const next = name ? 'forja:' + name + ':notas-personales' : null;
      if (key === next) return;
      hide();
      key = next;
      x = y = undefined;
      editor.value = '';
      status.textContent = 'Guardado automático en este navegador';
      if (!key) return;
      try {
        editor.value = localStorage.getItem(key) || '';
      } catch {
        status.textContent = 'Sin almacenamiento. Copia tu texto antes de salir.';
      }
    }
    new MutationObserver(syncProfile).observe(document.querySelector('#user'), { childList: true, subtree: true });
    syncProfile();

    editor.addEventListener('input', () => {
      if (!key) return;
      try {
        localStorage.setItem(key, editor.value);
        status.textContent = 'Guardado en este navegador';
      } catch {
        status.textContent = 'No se guardó. Copia tu texto antes de salir.';
      }
    });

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
