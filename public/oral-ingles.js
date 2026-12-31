(() => {
  'use strict';

  const letras = [
    ['A','eɪ','apple','manzana'], ['B','biː','book','libro'], ['C','siː','city','ciudad'],
    ['D','diː','door','puerta'], ['E','iː','egg','huevo'], ['F','ɛf','fish','pez'],
    ['G','dʒiː','green','verde'], ['H','eɪtʃ','house','casa'], ['I','aɪ','ice','hielo'],
    ['J','dʒeɪ','juice','jugo'], ['K','keɪ','key','llave'], ['L','ɛl','light','luz'],
    ['M','ɛm','milk','leche'], ['N','ɛn','night','noche'], ['O','oʊ','open','abrir'],
    ['P','piː','pen','bolígrafo'], ['Q','kjuː','question','pregunta'], ['R','ɑɹ','red','rojo'],
    ['S','ɛs','sun','sol'], ['T','tiː','time','tiempo'], ['U','juː','umbrella','paraguas'],
    ['V','viː','voice','voz'], ['W','ˈdʌbəljuː','water','agua'], ['X','ɛks','X-ray','radiografía'],
    ['Y','waɪ','yellow','amarillo'], ['Z','ziː','zero','cero']
  ];

  function turnos(escena) {
    return [0, 2].map(i => ({ pregunta: escena.ejemplo[i], respuesta: escena.ejemplo[i + 1] }));
  }

  if (typeof module !== 'undefined') {
    module.exports = { letras, turnos };
    return;
  }

  const alfabeto = `<details class="oral-abc" open>
    <summary>Abecedario · 26 letras</summary>
    <p>Pulsa una letra. Repite su nombre y la palabra. Después deletrea tu nombre en voz alta.</p>
    <div>${letras.map(([l]) => `<button class="btn" type="button" data-letra="${l}">${l}</button>`).join('')}</div>
    <p role="status">En inglés estadounidense la Z se llama “zee”. En el británico se llama “zed”.</p>
    <small>Entre barras verás la pronunciación del nombre de la letra. Su sonido dentro de una palabra puede cambiar.</small>
  </details>`;

  window.oralIngles = (main, nivel) => {
    const escenas = window.tallerIngles.filter(l => l.grupo === nivel);
    const niveles = ['A1', 'A2', 'B1', 'B2', 'C1'];
    window.ocultarAviso();
    document.title = 'Escuchar y hablar · ' + nivel + ' · Forja';
    main.innerHTML = `<section class="oral-en">
      <a href="#/ingles">← Volver a Inglés</a>
      <h1>Escuchar y hablar</h1>
      <nav class="oral-enlaces" aria-label="Nivel de conversación">${niveles.map(n =>
        `<a class="btn" href="#/ingles/oral-${n.toLowerCase()}" ${n === nivel ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
      ${nivel === 'A1' ? alfabeto : ''}
      <label>Conversación
        <select>${escenas.map((l, i) => `<option value="${i}">${i + 1}. ${esc(l.titulo)}</option>`).join('')}</select>
      </label>
      <article tabindex="-1"></article>
      <p class="oral-aviso" role="status"></p>
    </section>`;
    const panel = main.querySelector('.oral-en');
    const articulo = panel.querySelector('article');
    const selector = panel.querySelector('select');
    const aviso = panel.querySelector('.oral-aviso');
    let micro;
    function parar() {
      micro?.abort();
      micro?.restaurar();
      micro = null;
      if (window.speechSynthesis) silenciar();
    }
    window.addEventListener('hashchange', parar, { once: true });

    function oir(texto, velocidad = 0.95) {
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
        aviso.textContent = 'No hay voz disponible. Abre la transcripción y practica en voz alta.';
        return;
      }
      decir(texto, 'en', velocidad);
    }

    panel.querySelectorAll('[data-letra]').forEach((b, i) => {
      b.onclick = () => {
        const [l, ipa, ejemplo, significado] = letras[i];
        panel.querySelector('.oral-abc [role=status]').textContent = `${l} /${ipa}/ · ${ejemplo} · ${significado}`;
        oir(`Letter ${l}. ${l} as in ${ejemplo}.`, 0.75);
      };
    });

    function mostrar(paso, enfocar = true) {
      parar();
      aviso.textContent = '';
      const indice = Number(selector.value);
      const escena = escenas[indice];
      const { pregunta, respuesta } = turnos(escena)[paso];
      const opciones = escena.ejemplo.map(par => par[1]).filter(s => s !== respuesta[1]);
      const giro = Math.floor(Math.random() * opciones.length);
      const orden = opciones.slice(giro).concat(opciones.slice(0, giro));
      const final = indice === escenas.length - 1 && paso === 1;
      articulo.innerHTML = `<small>${nivel} · Turno ${paso + 1} de 2</small>
        <h2>1. Escucha sin leer</h2>
        <div class="oral-enlaces">
          <button class="btn primary" data-audio>▶ Escuchar</button>
          <button class="btn" data-lento>Repetir despacio</button>
        </div>
        <fieldset><legend>¿Qué escuchaste?</legend>
          ${orden.map((s, i) => `<button class="btn" data-opcion="${i}">${esc(s)}</button>`).join('')}
        </fieldset>
        <p role="status" data-resultado></p>
        <details><summary>Leer lo que escuchaste</summary><p lang="en">${esc(pregunta[0])}</p>${esc(pregunta[1])}</details>
        <h2>2. Responde en inglés</h2>
        <p>Contesta con tus propias palabras. Después escucha el ejemplo y repítelo.</p>
        <button class="btn primary" data-micro>Hablar con el micrófono</button>
        <p role="status" data-oido></p>
        <small>El servicio de voz de tu navegador procesa el audio y puede usar internet. Forja no guarda la grabación. También puedes practicar sin micrófono.</small>
        <details data-modelo><summary>Escuchar y repetir una respuesta</summary>
          <p lang="en">${esc(respuesta[0])}</p><p>${esc(respuesta[1])}</p>
          <button class="btn" data-repetir>▶ Oír respuesta</button>
          <button class="btn" data-imitar>Repetir con micrófono</button>
          <p role="status" data-comparar></p>
        </details>
        <div class="oral-enlaces">
          <button class="btn" data-avanzar>${paso === 0 ? 'Siguiente turno →' : final ? 'Volver a practicar' : 'Siguiente conversación →'}</button>
          <a href="#/ingles/comunicacion/${escena.id}">Ver vocabulario y tarea</a>
        </div>`;
      const q = s => articulo.querySelector(s);
      q('[data-audio]').onclick = () => oir(pregunta[0]);
      q('[data-lento]').onclick = () => oir(pregunta[0], 0.7);
      q('[data-repetir]').onclick = () => oir(respuesta[0]);
      articulo.querySelectorAll('[data-opcion]').forEach((b, i) => {
        b.onclick = () => {
          const acierto = orden[i] === pregunta[1];
          b.classList.add(acierto ? 'bien' : 'revisar');
          q('[data-resultado]').textContent = acierto ? '¡Correcto! Ahora responde en voz alta.' : 'Escucha otra vez y prueba otra opción.';
          if (acierto) articulo.querySelectorAll('[data-opcion]').forEach(o => { o.disabled = true; });
        };
      });
      async function hablar(boton, salida, repetir) {
        if (micro) {
          parar();
          salida.textContent = 'Escucha cancelada.';
          return;
        }
        parar();
        const controlador = new AbortController();
        micro = controlador;
        const texto = boton.textContent;
        function restaurar() {
          panel.querySelectorAll('button[data-bloqueado]').forEach(b => {
            b.disabled = false;
            delete b.dataset.bloqueado;
          });
          boton.textContent = texto;
        }
        controlador.restaurar = restaurar;
        boton.textContent = 'Cancelar micrófono';
        panel.querySelectorAll('button:enabled').forEach(b => {
          if (b !== boton) { b.disabled = true; b.dataset.bloqueado = ''; }
        });
        salida.textContent = 'Te escucho…';
        try {
          const dicho = await escucharFrase(controlador.signal);
          if (controlador.signal.aborted) return;
          salida.textContent = dicho ? 'Se entendió: ' + dicho : 'No se entendió la frase. Inténtalo de nuevo.';
          if (repetir && dicho) {
            const faltan = compararDicho(respuesta[0], dicho).palabras.filter(p => !p.ok).map(p => p.w);
            salida.textContent += faltan.length ? ' · Vuelve a practicar: ' + faltan.join(' ') : ' · Se reconocieron todas las palabras del modelo.';
          }
        } catch (e) {
          if (!controlador.signal.aborted) salida.textContent = e.message;
        } finally {
          if (micro === controlador) { micro = null; restaurar(); }
        }
      }
      q('[data-micro]').onclick = e => hablar(e.currentTarget, q('[data-oido]'), false);
      q('[data-imitar]').onclick = e => hablar(e.currentTarget, q('[data-comparar]'), true);
      q('[data-avanzar]').onclick = () => {
        if (paso === 1) selector.value = (indice + 1) % escenas.length;
        mostrar(1 - paso);
      };
      if (enfocar) articulo.focus();
    }
    selector.onchange = () => mostrar(0);
    mostrar(0, false);
  };
})();
