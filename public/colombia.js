'use strict';
// Colombia (#/colombia): cultura general por secciones, con buscador, un dato al azar y un juego de preguntas.
// Los textos están en colombia-datos.js. Usa esc de app.js.
(() => {
  const llano = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  // Fichas que contienen todas las palabras buscadas. Las que aciertan en el nombre van primero.
  function buscar(secciones, texto) {
    const palabras = llano(texto).split(/\s+/).filter(Boolean);
    if (!palabras.length) return [];
    return secciones.flatMap((s) => s.fichas.map((f) => ({ s, f, nombre: llano(f[0]), todo: llano(`${f.join(' ')} ${s.nombre}`) })))
      .filter((x) => palabras.every((p) => x.todo.includes(p)))
      .sort((a, b) => Number(palabras.every((p) => b.nombre.includes(p))) - Number(palabras.every((p) => a.nombre.includes(p))));
  }

  const mezclar = (lista, azar = Math.random) => lista.map((x) => [azar(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  // Una ronda: preguntas al azar con las opciones barajadas.
  const ronda = (preguntas, cuantas, azar = Math.random) => mezclar(preguntas, azar).slice(0, cuantas)
    .map(([pregunta, opciones, porque]) => ({ pregunta, opciones: mezclar(opciones, azar), buena: opciones[0], porque }));

  if (typeof module !== 'undefined') { module.exports = { buscar, ronda }; return; }

  const { SECCIONES, PREGUNTAS } = window.ForjaColombiaDatos;
  const ficha = ([nombre, dato, texto], seccion) => `<article class="co-ficha"><h3>${esc(nombre)}</h3><p class="co-dato">${esc(dato)}</p><p>${esc(texto)}</p>${seccion ? `<a href="#/colombia/${seccion.id}">${esc(seccion.nombre)}</a>` : ''}</article>`;
  // Cordillera, sol y mar: los tres colores de la bandera.
  const PAISAJE = `<svg class="co-paisaje" viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <circle class="co-sol" cx="905" cy="96" r="54"/>
    <path class="co-lejos" d="M0 190 150 92l92 62 128-112 118 104 96-58 138 104 120-70 138 74 110-52 110 60v66H0Z"/>
    <path class="co-nieve" d="m370 42-40 35 24-4 16 12 18-14 24 8Z"/>
    <path class="co-cerca" d="M0 222q140-62 300-22t310-12 300 8 290-20v84H0Z"/>
    <path class="co-mar" d="M0 240q75-14 150 0t150 0 150 0 150 0 150 0 150 0 150 0 150 0v20H0Z"/>
    <g class="co-palmas"><path d="M172 214V96m0 0q-26-8-38 12m38-12q26-8 38 12m-38-12q-22-22-36-10m36 10q22-22 36-10"/><path d="M232 210v-82m0 0q-20-6-30 9m30-9q20-6 30 9m-30-9q-16-17-27-8m27 8q16-17 27-8"/></g>
    <path class="co-condor" d="M596 74q30-26 62-6 12-8 22 0 32-20 62 6-34-6-58 10-4 10-15 12-11-2-15-12-24-16-58-10Z"/></svg>`;

  function portada(main) {
    const grupos = [...new Set(SECCIONES.map((s) => s.grupo))];
    const total = SECCIONES.reduce((n, s) => n + s.fichas.length, 0);
    main.innerHTML = `<section class="colombia">
      <header class="co-portada">${PAISAJE}<div><h1>Colombia</h1><p>Su gente, su historia, su música y sus rarezas, en ${total} fichas cortas.</p></div></header>
      <div class="co-arriba">
        <label class="co-buscar">Buscar en Colombia<input type="search" placeholder="Botero, cumbia, Boyacá…" autocomplete="off"></label>
        <a class="btn primary" href="#/colombia/juego">¿Cuánto sabes de Colombia?</a>
      </div>
      <div class="co-resultados" aria-live="polite"></div>
      <div class="co-todo">
        <section class="co-azar" aria-label="Un dato al azar"><div></div><button type="button" class="btn small">Otro dato</button></section>
        ${grupos.map((g) => `<h2>${esc(g)}</h2><div class="co-secciones">${SECCIONES.filter((s) => s.grupo === g).map((s) =>
          `<a href="#/colombia/${s.id}"><b>${esc(s.nombre)}</b><span>${esc(s.resumen)}</span><small>${s.fichas.length} fichas</small></a>`).join('')}</div>`).join('')}
      </div></section>`;
    const $ = (q) => main.querySelector(q);
    let ultima;
    const otro = () => {
      let s, f;
      do { s = SECCIONES[Math.floor(Math.random() * SECCIONES.length)]; f = s.fichas[Math.floor(Math.random() * s.fichas.length)]; } while (f === ultima);
      ultima = f;
      $('.co-azar div').innerHTML = ficha(f, s);
    };
    otro();
    $('.co-azar button').onclick = otro;
    const entrada = $('input');
    entrada.oninput = () => {
      const texto = entrada.value.trim(), hay = buscar(SECCIONES, texto);
      $('.co-todo').hidden = Boolean(texto);
      $('.co-resultados').innerHTML = !texto ? '' : hay.length
        ? `<p>${hay.length === 1 ? 'Una ficha' : `${hay.length} fichas`}${hay.length > 40 ? '. Estas son las primeras 40' : ''}</p><div class="co-fichas">${hay.slice(0, 40).map((x) => ficha(x.f, x.s)).join('')}</div>`
        : '<p>No hay nada con esas palabras. Prueba con un nombre, una ciudad o un ritmo.</p>';
    };
  }

  function seccion(main, s) {
    const i = SECCIONES.indexOf(s), antes = SECCIONES[i - 1], luego = SECCIONES[i + 1];
    main.innerHTML = `<section class="colombia">
      <a href="#/colombia">← Volver a Colombia</a>
      <h1>${esc(s.nombre)}</h1><p>${esc(s.resumen)}.</p>
      <div class="co-fichas ${s.id === 'historia' ? 'co-linea' : ''}">${s.fichas.map((f) => ficha(f)).join('')}</div>
      <nav class="co-pasos" aria-label="Otras secciones de Colombia">${antes ? `<a class="btn" href="#/colombia/${antes.id}">← ${esc(antes.nombre)}</a>` : ''}
        ${luego ? `<a class="btn" href="#/colombia/${luego.id}">${esc(luego.nombre)} →</a>` : '<a class="btn primary" href="#/colombia/juego">Poner a prueba lo que sabes</a>'}</nav></section>`;
  }

  function juego(main) {
    const preguntas = ronda(PREGUNTAS, 8);
    let n = 0, bien = 0;
    main.innerHTML = '<section class="colombia"><a href="#/colombia">← Volver a Colombia</a><h1>¿Cuánto sabes de Colombia?</h1><div class="co-juego" tabindex="-1"></div></section>';
    const caja = main.querySelector('.co-juego');
    function pintar() {
      if (n === preguntas.length) {
        caja.innerHTML = `<h2>${bien} de ${preguntas.length}</h2><p>${bien === preguntas.length ? 'Perfecto. Puedes dar clase.' : bien >= 5 ? 'Muy bien. Te faltan unos detalles.' : 'Buen comienzo. Lee unas fichas y vuelve a intentarlo.'}</p>
          <div class="co-pasos"><button type="button" class="btn primary">Jugar otra vez</button><a class="btn" href="#/colombia">Leer más</a></div>`;
        caja.querySelector('button').onclick = () => juego(main);
        caja.focus();
        return;
      }
      const p = preguntas[n];
      caja.innerHTML = `<p>Pregunta ${n + 1} de ${preguntas.length}</p><h2>${esc(p.pregunta)}</h2>
        <div class="co-opciones">${p.opciones.map((o) => `<button type="button" class="btn">${esc(o)}</button>`).join('')}</div>
        <p class="co-porque" role="status"></p><div class="co-pasos"></div>`;
      const botones = [...caja.querySelectorAll('.co-opciones button')];
      botones.forEach((b, i) => {
        b.onclick = () => {
          const acierto = p.opciones[i] === p.buena;
          bien += Number(acierto);
          botones.forEach((x, k) => { x.disabled = true; if (p.opciones[k] === p.buena) x.classList.add('co-bien'); });
          if (!acierto) b.classList.add('co-mal');
          caja.querySelector('.co-porque').textContent = `${acierto ? '¡Correcto!' : `Era «${p.buena}».`} ${p.porque}`;
          const pasos = caja.querySelector('.co-pasos');
          pasos.innerHTML = `<button type="button" class="btn primary">${n + 1 === preguntas.length ? 'Ver resultado' : 'Siguiente'}</button>`;
          pasos.firstChild.onclick = () => { n += 1; pintar(); };
          pasos.firstChild.focus();
        };
      });
      if (n) caja.focus();
    }
    pintar();
  }

  window.mostrarColombia = (main, id) => {
    const s = SECCIONES.find((x) => x.id === id);
    if (id && !s && id !== 'juego') { window.paginaError(main); return; }
    document.title = `${s ? `${s.nombre} · ` : ''}Colombia · Forja de código`;
    if (id === 'juego') juego(main); else if (s) seccion(main, s); else portada(main);
  };
})();
