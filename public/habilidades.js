// "Las 7 habilidades": ordena lo que ya hay en Forja y enseña cuánto llevas de cada una.
'use strict';

(() => {
  // Van en el orden en que conviene estudiarlas. `rutas` es [ruta, retos]: sin lista de retos, la ruta entera.
  // Un reto está en una sola habilidad, así ninguno se cuenta dos veces.
  const HABILIDADES = [
    { titulo: 'Algoritmos y estructuras', texto: 'Cuándo usar una lista, un mapa, una cola o un árbol, y qué cuesta cada uno.', leccion: ['l-ea-bigo', 'Big O: contar pasos'],
      rutas: [['estructuras', ['est-1', 'est-2', 'est-3', 'est-4', 'est-5']], ['algoritmos']] },
    { titulo: 'SQL y bases de datos', texto: 'Diseñar tablas, crear índices, usar transacciones y arreglar consultas lentas.', leccion: ['l-sql-indices', 'Índices: encontrar sin leer toda la tabla'],
      rutas: [['sql'], ['basesredes', ['br-1', 'br-2', 'br-3']], ['datos']] },
    { titulo: 'Redes y protocolos', texto: 'Qué pasa desde que escribes una dirección hasta que ves la página.', leccion: ['l-br-viaje', 'El viaje completo: TLS y HTTP'],
      rutas: [['backend', ['bk-1', 'bk-2']], ['basesredes', ['br-4', 'br-5', 'br-6', 'br-7', 'br-8']]] },
    { titulo: 'Docker y contenedores', texto: 'Empaquetar una app con todo lo que necesita, para que funcione igual en cualquier sitio.', leccion: ['l-docker-5-conceptos', 'Docker en 5 conceptos'],
      rutas: [['docker'], ['infra', ['inf-1', 'inf-2', 'inf-3']]] },
    { titulo: 'Arquitectura de software', texto: 'Monolito o microservicios, patrones de diseño y, sobre todo, cuándo usar cada cosa.', leccion: ['l-arq-monolito', 'Monolito, monolito modular y microservicios'],
      rutas: [['diseno'], ['arq'], ['sys']] },
    { titulo: 'Cloud y despliegues', texto: 'Publicar una app en AWS, Azure o Google Cloud y enterarte si falla.', leccion: ['l-cloud-monitoreo', 'Monitorear: enterarte antes que tus usuarios'],
      rutas: [['cloud'], ['terraform'], ['ops']] },
    { titulo: 'Agentes de IA', texto: 'Darles contexto, repartirles trabajo y revisar el código que escriben.', leccion: ['l-rv-metodo', 'Cómo revisar el código que te da una IA'],
      rutas: [['revisa'], ['iabase'], ['agentes'], ['ia']] },
  ];

  // Las rutas de una habilidad con sus retos, tal como están en el progreso.
  function rutasDe(habilidad, tracks) {
    return habilidad.rutas.map(([id, solo]) => {
      const t = tracks.find((x) => x.id === id);
      const retos = (t?.challenges || []).filter((r) => !solo || solo.includes(r.id));
      return { id, nombre: t?.name || '', retos, hechos: retos.filter((r) => r.status === 'done').length, sig: retos.find((r) => r.status === 'open'),
        // Si lo suyo aún no se ha abierto, el reto de la misma ruta que lo abre.
        antes: t?.challenges.find((r) => r.status === 'open') };
    }).filter((r) => r.retos.length);
  }
  function avanceDe(habilidad, tracks) {
    const rutas = rutasDe(habilidad, tracks);
    const suma = (f) => rutas.reduce((n, r) => n + f(r), 0);
    return { rutas, hechos: suma((r) => r.hechos), total: suma((r) => r.retos.length), sig: rutas.find((r) => r.sig)?.sig };
  }
  // Por dónde seguir: la primera habilidad, en orden, con un reto abierto.
  function siguiente(tracks) {
    for (const h of HABILIDADES) {
      const { sig } = avanceDe(h, tracks);
      if (sig) return { habilidad: h, reto: sig };
    }
    return null;
  }

  function pintar(tracks, esc) {
    const sig = siguiente(tracks);
    let empezado = false;
    const fila = (r) => {
      const terminada = r.hechos === r.retos.length;
      const cierre = r.antes ? `. Se abre al superar «${esc(r.antes.title)}»` : '. Se abre con la Parte 2';
      const estado = terminada ? 'Terminada' : `${r.hechos} de ${r.retos.length}${r.sig ? '' : cierre}`;
      const destino = r.sig || (terminada ? r.retos[0] : r.antes);
      return `<li>${destino ? `<a href="#/aprende/${destino.id}">${esc(r.nombre)}</a>` : esc(r.nombre)} <span>${estado}</span></li>`;
    };
    const bloque = (h, i) => {
      const a = avanceDe(h, tracks);
      if (a.hechos) empezado = true;
      return `<details${sig?.habilidad === h ? ' open' : ''}><summary><b>${i + 1}. ${h.titulo}</b><span>${h.texto}</span><small>${a.hechos} de ${a.total}</small></summary>
        <progress max="${a.total || 1}" value="${a.hechos}" aria-label="Avance en ${h.titulo}"></progress>
        <h3>Lee</h3><ul><li><a href="#/leccion/${h.leccion[0]}">${h.leccion[1]}</a></li></ul>
        <h3>Practica</h3><ul>${a.rutas.map(fila).join('')}</ul></details>`;
    };
    const lista = HABILIDADES.map(bloque).join('');
    return `<section class="camino-en camino-pagos camino-ing" aria-label="Las 7 habilidades">
      <h1>Las 7 habilidades</h1>
      ${sig ? `<h2>${esc(sig.reto.title)}</h2><a class="btn primary" href="#/aprende/${sig.reto.id}">${empezado ? 'Continuar' : 'Empezar'}</a>` : '<h2>No te queda ningún reto abierto aquí</h2>'}
      ${lista}
      <p class="camino-mas">Van en el orden recomendado, pero puedes abrir la que quieras. Si usas una IA para programar, empieza ya por <a href="#/leccion/l-rv-metodo">cómo revisar su código</a>.
        Los retos son los mismos de <a href="#/ruta">Mi ruta</a>: lo que hagas en un sitio cuenta en el otro. Si aún no escribes funciones, ve antes a <a href="#/aprende/pb-1">Python paso a paso</a>.</p>
    </section>`;
  }

  if (typeof module !== 'undefined') module.exports = { HABILIDADES, avanceDe, siguiente, pintar };
  else window.mostrarHabilidades = (main, tracks, esc) => { main.innerHTML = pintar(tracks, esc); };
})();
