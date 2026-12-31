// La opción "Pagos y Google" del menú: cobrar, entrar con Google y separar en microservicios, en cuatro pasos.
'use strict';

(() => {
  // Cada paso es un nivel de la ruta `pagos`, con las lecciones que lo preparan.
  const PASOS = [
    { nivel: 1, titulo: 'Cobrar', texto: 'El botón en el front y el cobro en el back.', lecciones: [['l-pg-flujo', 'Cómo funciona un pago']] },
    { nivel: 2, titulo: 'Confirmar el pago', texto: 'Avisos firmados, repetidos y qué pasarela elegir.', lecciones: [['l-pg-webhooks', 'Webhooks de pago'], ['l-pg-elegir', 'Qué pasarela elegir']] },
    { nivel: 3, titulo: 'Entrar con Google', texto: 'El botón, el token, las cuentas y la sesión.', lecciones: [['l-pg-google', 'Cómo funciona por dentro'], ['l-pg-cuentas', 'Botón, cuentas y sesión']] },
    { nivel: 4, titulo: 'Microservicios', texto: 'Pagos y usuarios como servicios que se ponen de acuerdo.', lecciones: [['l-pg-servicios', 'Llevar pagos y usuarios a microservicios']] },
  ];

  const retosDe = (rutas) => rutas.find((t) => t.id === 'pagos')?.challenges || [];
  const siguiente = (rutas) => retosDe(rutas).find((r) => r.status !== 'done');

  function pintar(rutas, esc) {
    const retos = retosDe(rutas);
    const sig = siguiente(rutas);
    const paso = (p) => {
      const suyos = retos.filter((r) => r.level === p.nivel);
      const hechos = suyos.filter((r) => r.status === 'done').length;
      return `<details${sig?.level === p.nivel ? ' open' : ''}><summary><b>${p.nivel}. ${p.titulo}</b><span>${p.texto}</span><small>${hechos} de ${suyos.length}</small></summary>
        <h3>Lee</h3><ul>${p.lecciones.map(([id, t]) => `<li><a href="#/leccion/${id}">${t}</a></li>`).join('')}</ul>
        <h3>Practica</h3><ul>${suyos.map((r) => `<li><a href="#/aprende/${r.id}">${esc(r.title)}</a>${r.status === 'done' ? ' <span>Hecho</span>' : ''}</li>`).join('')}</ul></details>`;
    };
    return `<section class="camino-en camino-pagos" aria-label="Pagos, Google y microservicios">
      <h1>Pagos, Google y microservicios</h1>
      ${sig ? `<h2>${esc(sig.title)}</h2><a class="btn primary" href="#/aprende/${sig.id}">${retos.every((r) => r.status !== 'done') ? 'Empezar' : 'Continuar'}</a>` : '<h2>Terminaste todos los retos</h2>'}
      ${PASOS.map(paso).join('')}
      <p class="camino-mas">Aquí no se cobra nada ni hace falta una cuenta de Google. Te vendrá bien saber algo de <a href="#/aprende/fe-4">fetch</a> y de <a href="#/aprende/fe-11">Express</a>.
        Para ver los diseños, abre <a href="#/arquitectura">Arquitectura</a>.</p>
    </section>`;
  }

  if (typeof module !== 'undefined') module.exports = { PASOS, siguiente, pintar };
  else window.mostrarPagos = (main, rutas, esc) => { main.innerHTML = pintar(rutas, esc); };
})();
