// Mundos (#/mundos): las secciones para explorar, en bloques grandes. El nombre y el dibujo salen del menú (espacio.js).
'use strict';

(() => {
  // [sección, texto corto, color del bloque (mundos.css)]
  const MUNDOS = [
    ['aventura', 'Mapas, llaves y código. Empieza a jugar.', 'violeta'],
    ['ingles', 'De A1 a C1, a tu ritmo.', 'rosa'],
    ['studio', 'Encargos como en una empresa.', 'naranja'],
    ['arquitectura', 'Mira cómo viaja un pedido.', 'lila'],
    ['ingenieria', 'Matemáticas y materias.', 'amarillo'],
    ['habilidades', 'Lo que no se aprende con código.', 'rosa'],
    ['pagos', 'Cobrar y entrar con Google.', 'violeta'],
    ['ninos', 'Cuentos y juegos.', 'amarillo'],
    ['trabajo', 'Ensaya antes de la de verdad.', 'naranja'],
    ['colombia', 'Gente, historia, música y rarezas.', 'amarillo'],
  ];

  // Con la experiencia y los juegos ocultos, Aventura no se ofrece.
  const visibles = (calma) => MUNDOS.filter(([id]) => !(calma && id === 'aventura'));

  function pintar(secciones, { calma = false, llama = '' } = {}) {
    return `<section class="mundos"><h1>Mundos</h1>
      <div class="mu-rejilla">${visibles(calma).map(([id, texto, color]) => {
        const [, titulo, trazo] = secciones.find(([s]) => s === id);
        return `<a class="mu-bloque mu-${color}" href="#/${id}">
          ${id === 'aventura' && llama ? `<span class="mu-llama">${llama}</span>` : `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${trazo}"/></svg>`}
          <b>${titulo}</b><span>${texto}</span></a>`;
      }).join('')}</div></section>`;
  }

  if (typeof module !== 'undefined') module.exports = { MUNDOS, visibles, pintar };
  else window.ForjaMundos = (c) => { c.main.innerHTML = pintar(window.ForjaEspacio.secciones, { calma: c.read('calm', false), llama: window.chispa?.(true) }); };
})();
