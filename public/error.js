// La página de error usa el tema que elegiste en Forja. Va aparte porque la seguridad de la web no permite scripts dentro del HTML.
try { if (localStorage.getItem('forja:tema') === 'claro') document.documentElement.dataset.tema = 'claro'; } catch { /* Sin almacenamiento, se queda oscura. */ }
