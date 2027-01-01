// El camino de inglés por niveles, de A1 a C1: qué retos tiene cada nivel, cuántos llevas y cuál toca ahora.
'use strict';

(() => {
  const NIVELES = [
    { nivel: 'A1–A2', texto: 'Presentarte, tu rutina, viajar, pedir y contar lo que hiciste.' },
    { nivel: 'B1', texto: 'Defenderte en casi todo: experiencias, planes, opiniones y correos.' },
    { nivel: 'B2', texto: 'Trabajar en inglés: matizar, conectar ideas y seguir una conversación a velocidad normal.' },
    { nivel: 'C1', texto: 'Leer entre líneas, dar énfasis, elegir el registro y defender una idea.' },
  ];
  // En casi todas las rutas el nivel 1 es básico, el 2 B1 y el 3 B2. "Del B2 al C1" empieza ya en B2.
  const nivelDe = (ruta, level) => (ruta === 'ing-avanzado' ? level + 1 : level - 1);

  function camino(rutas) {
    const niveles = NIVELES.map((n) => ({ ...n, retos: [] }));
    for (const t of rutas.filter((x) => x.part === 3)) for (const r of t.challenges) niveles[nivelDe(t.id, r.level)].retos.push({ ...r, ruta: t.name });
    for (const n of niveles) n.hechos = n.retos.filter((r) => r.status === 'done').length;
    return niveles;
  }

  // Sigues en el nivel más alto que hayas tocado; si está completo, en el siguiente; y si no queda ninguno, en lo pendiente.
  function siguiente(rutas) {
    const niveles = camino(rutas);
    const actual = Math.max(0, niveles.findLastIndex((n) => n.retos.some((r) => r.attempts || r.status === 'done')));
    for (const n of [...niveles.slice(actual), ...niveles.slice(0, actual)]) {
      const reto = n.retos.find((r) => r.status !== 'done');
      if (reto) return { nivel: n.nivel, reto };
    }
    return null;
  }

  // Un toque rápido para entrar en calor. No guarda nada.
  const RAPIDO = { antes: 'She', despues: 'a developer.', opciones: ['am', 'is', 'are'], buena: 'is' };
  const responder = (opcion) => (opcion === RAPIDO.buena
    ? { bien: true, texto: '¡Eso es! Con she, he e it se usa «is».' }
    : { bien: false, texto: `Casi. «${opcion}» va con ${opcion === 'am' ? 'I' : 'you, we y they'}. Prueba otra.` });

  function pintar(rutas, esc, llama = '') {
    const sig = siguiente(rutas);
    const enlace = (r) => `<li><a href="#/aprende/${r.id}">${esc(r.title)}</a>${r.status === 'done' ? ' <span>Hecho</span>' : ''}</li>`;
    const clase = (n) => 'en-' + n.nivel.slice(0, 2).toLowerCase();
    const niveles = camino(rutas);
    return `<section class="en" aria-label="Tu camino de inglés">
      <div class="en-hoy">
        <div>${sig ? `<p>Sigue en ${sig.nivel}</p><h2>${esc(sig.reto.title)}</h2><a class="btn primary" href="#/aprende/${sig.reto.id}">Continuar</a>` : '<h2>Terminaste todos los retos de inglés</h2>'}</div>
        <div class="en-rapido" role="group" aria-label="Ejercicio rápido">
          <div class="en-llama">${llama}</div>
          <p lang="en" translate="no">${RAPIDO.antes} <b class="en-hueco">___</b> ${RAPIDO.despues}</p>
          <div class="en-opciones" lang="en" translate="no">${RAPIDO.opciones.map((o) => `<button type="button" data-rapido="${o}">${o}</button>`).join('')}</div>
          <p class="en-dice" role="status"></p>
        </div>
      </div>
      <h2>Tu escalera</h2>
      <div class="en-escalera">${niveles.map((n) => `<button type="button" class="${clase(n)}" data-nivel aria-expanded="false" aria-controls="nivel-${clase(n)}">
        <b>${n.nivel}</b><small>${n.hechos} de ${n.retos.length}</small><progress max="${n.retos.length}" value="${n.hechos}" aria-label="Avance de ${n.nivel}"></progress></button>`).join('')}</div>
      ${niveles.map((n) => `<div class="en-panel" id="nivel-${clase(n)}" hidden><h2 tabindex="-1">${n.nivel}</h2><p>${n.texto}</p>
        <div class="en-mas">${n.nivel.split('–').map((t) => `<a class="btn" href="#/ingles/oral-${t.toLowerCase()}">Escuchar y hablar · ${t}</a><a class="btn" href="#/ingles/libre-${t.toLowerCase()}">Conversación libre · ${t}</a>`).join('')}
          <a class="btn" href="#/ingles/leer-${n.nivel.slice(0, 2).toLowerCase()}">Lecturas y ejercicios de ${n.nivel}</a></div>
        ${[...new Set(n.retos.map((r) => r.ruta))].map((ruta) => `<h3>${esc(ruta)}</h3><ul>${n.retos.filter((r) => r.ruta === ruta).map(enlace).join('')}</ul>`).join('')}</div>`).join('')}
      <div class="en-mas en-extras">
        <a class="btn" href="#/ingles/oral-a1">Empezar desde cero · Abecedario y conversación</a>
        <a class="btn" href="#/ingles/leer-inicio">Biblioteca · Leer, escuchar y escribir</a>
        <a class="btn" href="#/ingles/libre-a1">Conversación libre · Acentos y corrección</a>
        <a class="btn" href="#/ingles/comunicacion">Diálogos · A1 a C1</a>
      </div>
      <p class="camino-mas">¿Ya sabes algo de inglés? Prueba directamente la <a href="#/reto/ing-avanzado-5">prueba de B2</a> o la <a href="#/reto/ing-avanzado-10">prueba de C1</a>.
        Para hablar, haz una <a href="#/trabajo">entrevista en inglés</a>. Para los pequeños está el <a href="#/ninos">inglés para niños</a>.</p>
    </section>`;
  }

  // La llama se anima al acertar y se duerme un momento al fallar; el texto dice lo mismo.
  function activar(raiz) {
    const rapido = raiz.querySelector('.en-rapido');
    if (!rapido) return;
    const llama = rapido.querySelector('.en-llama');
    for (const boton of rapido.querySelectorAll('[data-rapido]')) boton.onclick = () => {
      const { bien, texto } = responder(boton.dataset.rapido);
      llama.innerHTML = window.chispa(bien);
      llama.classList.remove('salta', 'duda');
      void llama.offsetWidth; // para que la animación empiece otra vez
      llama.classList.add(bien ? 'salta' : 'duda');
      for (const b of rapido.querySelectorAll('[data-rapido]')) b.classList.remove('bien', 'mal');
      boton.classList.add(bien ? 'bien' : 'mal');
      rapido.querySelector('.en-hueco').textContent = bien ? boton.dataset.rapido : '___';
      rapido.querySelector('.en-dice').textContent = (bien ? '✓ ' : '✗ ') + texto;
    };
    const escalones = [...raiz.querySelectorAll('[data-nivel]')];
    for (const escalon of escalones) escalon.onclick = () => {
      const abrir = escalon.getAttribute('aria-expanded') !== 'true';
      for (const e of escalones) {
        const suyo = e === escalon && abrir;
        e.setAttribute('aria-expanded', String(suyo));
        raiz.querySelector('#' + e.getAttribute('aria-controls')).hidden = !suyo;
      }
      if (abrir) raiz.querySelector('#' + escalon.getAttribute('aria-controls') + ' h2').focus();
    };
  }

  if (typeof module !== 'undefined') module.exports = { NIVELES, RAPIDO, responder, camino, siguiente, pintar };
  else { window.ForjaCaminoIngles = pintar; window.activarCaminoIngles = activar; window.ForjaNivelesIngles = camino; }
})();
