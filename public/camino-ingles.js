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

  function pintar(rutas, esc) {
    const sig = siguiente(rutas);
    const enlace = (r) => `<li><a href="#/aprende/${r.id}">${esc(r.title)}</a>${r.status === 'done' ? ' <span>Hecho</span>' : ''}</li>`;
    return `<section class="camino-en" aria-label="Tu camino de inglés">
      ${sig ? `<p>Sigue en ${sig.nivel}</p><h2>${esc(sig.reto.title)}</h2><a class="btn primary" href="#/aprende/${sig.reto.id}">Continuar</a>` : '<h2>Terminaste todos los retos de inglés</h2>'}
      <a class="btn" href="#/ingles/oral-a1">Empezar desde cero · Abecedario y conversación</a>
      <a class="btn" href="#/ingles/leer-inicio">Biblioteca · Leer, escuchar y escribir</a>
      <a class="btn" href="#/ingles/libre-a1">Conversación libre · Acentos y corrección</a>
      ${camino(rutas).map((n) => `<details><summary><b>${n.nivel}</b><span>${n.texto}</span><small>${n.hechos} de ${n.retos.length}</small></summary>
        <div class="oral-enlaces">${n.nivel.split('–').map(nivel =>
          `<a class="btn" href="#/ingles/oral-${nivel.toLowerCase()}">Escuchar y hablar · ${nivel}</a>`).join('')}</div>
        <div class="libre-niveles">${n.nivel.split('–').map(t =>
          `<a href="#/ingles/libre-${t.toLowerCase()}">Conversación libre · ${t}</a>`).join('')}</div>
        <a href="#/ingles/leer-${n.nivel.slice(0, 2).toLowerCase()}">Lecturas y ejercicios de ${n.nivel} →</a>
        ${[...new Set(n.retos.map((r) => r.ruta))].map((ruta) => `<h3>${esc(ruta)}</h3><ul>${n.retos.filter((r) => r.ruta === ruta).map(enlace).join('')}</ul>`).join('')}</details>`).join('')}
      <p class="camino-mas">¿Ya sabes algo de inglés? Prueba directamente la <a href="#/reto/ing-avanzado-5">prueba de B2</a> o la <a href="#/reto/ing-avanzado-10">prueba de C1</a>.
        Para hablar, haz una <a href="#/trabajo">entrevista en inglés</a>. Para los pequeños está el <a href="#/ninos">inglés para niños</a>.</p>
    </section>`;
  }

  if (typeof module !== 'undefined') module.exports = { NIVELES, camino, siguiente, pintar };
  else window.ForjaCaminoIngles = pintar;
})();
