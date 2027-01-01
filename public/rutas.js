// Qué direcciones internas (lo que va detrás de #/) existen. Las demás enseñan la página de error.
'use strict';

(() => {
  const ID = '[\\w-]+';
  // Cada ruta y lo que puede llevar detrás. Si el nombre existe o no (una lección, un mundo) lo dice cada página.
  const RUTAS = {
    dia: '', mundos: '', ruta: '', logros: '', examen: '', practicar: '', aprender: '', guia: '', iphone: '', pagos: '', habilidades: '', ingenieria: `(/(matematicas|materias)(/${ID})?)?`,
    clasificacion: '', simulador: '', editor: '', laboratorio: '', sistemas: '', tecnico: '', studio: '', portafolio: '',
    profesor: '', estadisticas: '', publicar: '',
    leccion: `/${ID}`, repasar: `/${ID}`, reto: `/${ID}`, aprende: `/${ID}`, practica: `/${ID}`,
    nivel: '', jefe: '(/([1-9]|1[0-2]))?', lista: '(/entrega-\\d{1,2})?',
    proyectos: `(/${ID})?`, repasos: `(/${ID})?`, recursos: `(/${ID})?`,
    ingles: `(/${ID}|/comunicacion/${ID})?`, arquitectura: `(/${ID})?`, trabajo: `(/${ID})?`, colombia: `(/${ID})?`,
    ninos: `(/${ID}(/(cuento|toca|parejas|arma|dilo))?)?`,
    aventura: `(/llama(/${ID})?|/${ID}(/(animacion|toca|parejas|arma|sale))?)?`,
  };
  const existe = (h) => {
    const nombre = h.split('/')[0];
    return h === '' || (Object.hasOwn(RUTAS, nombre) && new RegExp(`^${nombre}${RUTAS[nombre]}$`).test(h));
  };

  // No repite la dirección escrita: así ningún texto ajeno llega a la página.
  function paginaError(main) {
    document.title = 'Página no encontrada · Forja de código';
    document.querySelectorAll('[data-nav]').forEach((a) => a.removeAttribute('aria-current'));
    main.innerHTML = `<section class="no-existe">
      <p class="no-existe-codigo" aria-hidden="true">404</p>
      <h1>Esta página no existe</h1>
      <p>La dirección está mal escrita o la página ya no está. Tu progreso sigue igual.</p>
      <p><a class="btn primary" href="#/dia">Ir a Mi día</a> <a class="btn" href="#/aprender">Ver las lecciones</a></p>
    </section>`;
  }

  if (typeof module !== 'undefined') module.exports = { RUTAS, existe, paginaError };
  else { window.rutaExiste = existe; window.paginaError = paginaError; }
})();
