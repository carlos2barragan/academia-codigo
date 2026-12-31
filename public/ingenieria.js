// "Ingeniería de Software": la base teórica de la carrera, un módulo detrás de otro.
'use strict';

(() => {
  // Un módulo con `ruta` está listo: su ruta de retos y su grupo de lecciones se llaman igual.
  const MODULOS = [
    { titulo: 'Matemáticas discretas', texto: 'Lógica, conjuntos, relaciones, combinatoria, inducción y grafos.', ruta: 'discretas' },
    { titulo: 'Estructuras y algoritmos a mano', texto: 'Listas enlazadas, tablas hash, árboles, recorridos y Big O.', ruta: 'algoritmos' },
    { titulo: 'Cómo funciona el computador', texto: 'Binario, CPU, memoria, procesos, hilos e interbloqueos.', ruta: 'computador' },
    { titulo: 'Matemáticas para la carrera', texto: 'Precálculo, límites, derivadas, vectores y matrices.', ruta: 'matematicas' },
    { titulo: 'Bases de datos y redes', texto: 'Del modelo a las tablas, y el viaje completo de una petición.', ruta: 'basesredes' },
    { titulo: 'Requisitos y diseño', texto: 'Casos de uso, UML, estimación y ciclo de vida, con BusTicket.', ruta: 'requisitos' },
  ];

  // Cada lección va seguida de sus retos: se lee y se practica en ese orden.
  function pasosDe(modulo, lecciones, rutas) {
    if (!modulo.ruta) return [];
    const retos = rutas.find((t) => t.id === modulo.ruta)?.challenges || [];
    return lecciones.filter((l) => l.grupo === modulo.ruta).flatMap((l) => [
      { tipo: 'leccion', id: l.id, titulo: l.titulo, min: l.min, hecho: l.leida },
      ...l.retos.map(({ id }) => retos.find((r) => r.id === id)).filter(Boolean)
        .map((r) => ({ tipo: 'reto', id: r.id, titulo: r.title, hecho: r.status === 'done' })),
    ]);
  }
  const enlace = (p) => `#/${p.tipo === 'leccion' ? 'leccion' : 'aprende'}/${p.id}`;
  const siguiente = (lecciones, rutas) => MODULOS.flatMap((m) => pasosDe(m, lecciones, rutas)).find((p) => !p.hecho);

  function pintar(lecciones, rutas, esc) {
    const sig = siguiente(lecciones, rutas);
    let empezado = false;
    const modulo = (m, i) => {
      const pasos = pasosDe(m, lecciones, rutas);
      if (!pasos.length) return `<div class="modulo-pronto"><b>${i + 1}. ${m.titulo}</b><span>${m.texto}</span><small>Próximamente</small></div>`;
      const hechos = pasos.filter((p) => p.hecho).length;
      if (hechos) empezado = true;
      const fila = (p) => `<li><a href="${enlace(p)}">${esc(p.titulo)}</a> <span>${p.tipo === 'leccion' ? `Lección, ${p.min} min` : 'Reto'}${p.hecho ? ' · Hecho' : ''}</span></li>`;
      return `<details${!sig || pasos.some((p) => p.id === sig.id) ? ' open' : ''}><summary><b>${i + 1}. ${m.titulo}</b><span>${m.texto}</span><small>${hechos} de ${pasos.length}</small></summary>
        <progress max="${pasos.length}" value="${hechos}" aria-label="Avance en ${m.titulo}"></progress>
        <ol>${pasos.map(fila).join('')}</ol>
        ${m.ruta === 'matematicas' ? '<a href="#/ingenieria/matematicas">Abrir el taller de matemáticas</a>' : ''}</details>`;
    };
    const lista = MODULOS.map(modulo).join('');
    return `<section class="camino-en camino-pagos camino-ing" aria-label="Ingeniería de Software">
      <h1>Ingeniería de Software</h1>
      ${sig ? `<h2>${esc(sig.titulo)}</h2><a class="btn primary" href="${enlace(sig)}">${empezado ? 'Continuar' : 'Empezar'}</a>` : '<h2>Terminaste todo lo que hay por ahora</h2>'}
      <div class="taller-enlaces">
        <a class="taller-enlace" href="#/ingenieria/matematicas"><b>Matemáticas aplicadas</b><span>Resuelve problemas paso a paso →</span></a>
        <a class="taller-enlace" href="#/ingenieria/materias"><b>Más materias de ingeniería</b><span>Practica con casos y decisiones de software →</span></a>
      </div>
      ${lista}
      <p class="camino-mas">Es la base teórica que se ve en la carrera, con práctica en Python. Si aún no escribes funciones, empieza por <a href="#/aprende/pb-1">Python paso a paso</a>.
        Los temas cortos de la <a href="#/leccion/l-ruta-019">Ruta 100</a> te sirven de repaso.</p>
    </section>`;
  }

  if (typeof module !== 'undefined') module.exports = { MODULOS, pasosDe, siguiente, pintar };
  else window.mostrarIngenieria = (main, lecciones, rutas, esc) => { main.innerHTML = pintar(lecciones, rutas, esc); };
})();
