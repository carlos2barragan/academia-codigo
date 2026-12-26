(() => {
  const root = document.documentElement;
  const dialog = document.querySelector('#ajustes-perfil');
  const buttons = dialog.querySelectorAll('button[data-tema]');
  const language = document.querySelector('#idioma-perfil');
  const status = document.querySelector('#ajustes-estado');
  const key = 'forja:tema';

  function render(theme) {
    root.dataset.tema = theme;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.tema === theme));
    }
    const color = document.querySelector('meta[name="theme-color"]');
    if (color) color.content = theme === 'claro' ? '#f1f6fc' : '#0b1220';
  }

  let stored;
  try { stored = window.localStorage.getItem(key); } catch { /* Storage may be restricted. */ }
  render(stored === 'claro' ? 'claro' : 'oscuro');
  language.value = window.forjaEN ? 'en' : 'es';
  language.onchange = () => window.forjaIdioma(language.value);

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
