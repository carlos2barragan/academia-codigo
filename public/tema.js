(() => {
  const root = document.documentElement;
  const dialog = document.querySelector('#ajustes-perfil');
  const quick = document.querySelector('#preferencias-rapidas');
  const shortcuts = quick.querySelectorAll('button[data-tema]');
  const buttons = [...dialog.querySelectorAll('button[data-tema]'), ...shortcuts];
  const language = document.querySelector('#idioma-perfil');
  const quickLanguage = document.querySelector('#idioma-rapido');
  const status = document.querySelector('#ajustes-estado');
  const key = 'forja:tema';

  function render(theme) {
    root.dataset.tema = theme;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.tema === theme));
    }
    const color = document.querySelector('meta[name="theme-color"]');
    if (color) color.content = theme === 'claro' ? '#EFEBFF' : '#160C2B';
  }

  let stored;
  try { stored = window.localStorage.getItem(key); } catch { /* Storage may be restricted. */ }
  render(stored === 'claro' ? 'claro' : 'oscuro');
  if (window.forjaEN) {
    quick.querySelector('.modos').setAttribute('aria-label', 'Appearance');
    quickLanguage.setAttribute('aria-label', 'Language');
    for (const button of shortcuts) {
      const label = button.dataset.tema === 'claro' ? 'Light' : 'Dark';
      button.querySelector('span').textContent = label;
      button.title = label + ' mode';
    }
  }
  for (const select of [language, quickLanguage]) {
    select.value = window.forjaEN ? 'en' : 'es';
    select.onchange = async () => {
      language.disabled = quickLanguage.disabled = true;
      try { await window.forjaIdioma(select.value); }
      finally {
        // A cancelled language pack or blocked storage leaves the current locale active.
        select.value = window.forjaEN ? 'en' : 'es';
        language.disabled = quickLanguage.disabled = false;
      }
    };
  }

  for (const button of buttons) {
    button.onclick = () => {
      const theme = button.dataset.tema;
      if (root.dataset.tema === theme) return;
      try {
        window.localStorage.setItem(key, theme);
        status.textContent = window.forjaEN ? 'Saved in this browser.' : 'Guardado en este navegador.';
      } catch {
        status.textContent = window.forjaEN ? 'This change will only last for this session.' : 'El cambio solo durará esta sesión.';
      }
      const reduced = root.classList.contains('menos-movimiento') ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !document.startViewTransition) return render(theme);

      const rect = button.getBoundingClientRect();
      root.style.setProperty('--tema-x', (rect.left + rect.width / 2) + 'px');
      root.style.setProperty('--tema-y', (rect.top + rect.height / 2) + 'px');
      document.startViewTransition(() => render(theme));
    };
  }
})();
