'use strict';

(() => {
  const episodios = {};
  const temas = {
    manual: 'Manual básico', conversa: 'Conversación', tiempos: 'Tiempos verbales', lectura: 'Lectura',
    palabras: 'Vocabulario', escritura: 'Escritura', entrevista: 'Entrevistas',
    avanzado: 'Del B2 al C1'
  };
  function serie(grupo, capitulos) {
    capitulos.forEach(([titulo, consejo, ...lineas], i) => {
      const frases = lineas.map(linea => {
        const [en, es] = linea.split('|');
        return { en, es };
      });
      episodios['l-en-' + grupo + '-' + (i+1)] = { grupo, titulo, consejo, frases };
    });
  }

  serie('conversa', [
    ['Tu primer día', 'Saluda, di tu nombre y devuelve la pregunta para mantener la conversación.',
      'Hi, I am Sam.|Hola, soy Sam.',
      'Nice to meet you, Sam.|Mucho gusto, Sam.',
      'Where are you from?|¿De dónde eres?',
      'I am from Colombia.|Soy de Colombia.'],
    ['En la cafetería', 'Usa Could I para pedir algo con cortesía.',
      'Could I have a coffee?|¿Me das un café, por favor?',
      'Would you like some milk?|¿Quieres un poco de leche?',
      'Yes, please. Where do I pay?|Sí, gracias. ¿Dónde pago?',
      'The counter is on your left.|El mostrador está a tu izquierda.'],
    ['Planes para el viernes', 'Prueba a sustituir Friday por otro día.',
      'Are you free on Friday?|¿Estás libre el viernes?',
      'Yes, what do you suggest?|Sí, ¿qué propones?',
      'How about a movie?|¿Qué tal una película?',
      'That sounds great!|¡Suena genial!']
  ]);
  serie('manual', [
    ['La fecha y la hora', 'Usa on con los días, in con los meses e It is con la hora.',
      'Today is Monday.|Hoy es lunes.',
      'My birthday is in July.|Mi cumpleaños es en julio.',
      'It is half past six.|Son las seis y media.',
      'The meeting starts at seven.|La reunión empieza a las siete.'],
    ['Te presento a mi familia', 'Delante de una profesión va a o an.',
      'This is my mother.|Esta es mi madre.',
      'She is a teacher.|Ella es maestra.',
      'My uncle is an engineer.|Mi tío es ingeniero.',
      'They have three children.|Tienen tres hijos.'],
    ['Una mañana en casa', 'Some expresa una cantidad indefinida. Compara some milk con some apples.',
      'I am in the kitchen.|Estoy en la cocina.',
      'I need a clean spoon.|Necesito una cuchara limpia.',
      'There is some bread.|Hay pan.',
      'The cat wants some milk.|El gato quiere leche.'],
    ['¿De quién es?', 'Mine va solo. My siempre va delante de un nombre.',
      'Is this your hat?|¿Este es tu sombrero?',
      'No, it is not mine.|No, no es mío.',
      'My hat is bigger.|Mi sombrero es más grande.',
      'That one is the best.|Ese es el mejor.'],
    ['Pregunta y responde', 'Contesta con el mismo auxiliar de la pregunta.',
      'Do you live here?|¿Vives aquí?',
      "No, I don't.|No, no vivo aquí.",
      'Where is the meeting?|¿Dónde es la reunión?',
      'It is in room three.|Es en la sala tres.'],
    ['No entiendo', 'Estas cuatro frases sirven en cualquier conversación.',
      'Excuse me, I am lost.|Disculpe, estoy perdido.',
      'I do not understand.|No entiendo.',
      'Please speak more slowly.|Hable más despacio, por favor.',
      'Thank you very much.|Muchas gracias.'],
    ['Llegada al hotel', 'I would like suena más amable que I want.',
      'I have a reservation.|Tengo una reservación.',
      'What floor is it on?|¿En qué piso está?',
      'Here is my passport.|Aquí está mi pasaporte.',
      'I am leaving on Sunday.|Me voy el domingo.'],
    ['Comer, comprar y cuidarte', 'Para el dolor: my, la parte del cuerpo y hurts.',
      'The check, please.|La cuenta, por favor.',
      'May I try this on?|¿Puedo probármelo?',
      'My head hurts.|Me duele la cabeza.',
      'I feel better now.|Ahora me siento mejor.'],
    ['Lo que hice ayer', 'Pasado sin auxiliar. Participio con have. Forma base con did.',
      'I went to the beach.|Fui a la playa.',
      'We ate fresh fish.|Comimos pescado fresco.',
      'Did you see the photos?|¿Viste las fotos?',
      'I have written a postcard.|He escrito una postal.']
  ]);
  serie('tiempos', [
    ['Rutina o acción en curso', 'Escucha cómo cambia test con every day, right now y yesterday.',
      'I test apps every day.|Pruebo aplicaciones todos los días.',
      'I am testing one right now.|Estoy probando una ahora mismo.',
      'Yesterday I tested two apps.|Ayer probé dos aplicaciones.',
      'I was testing when you called.|Estaba haciendo pruebas cuando llamaste.'],
    ['Dos momentos conectados', 'Since señala el inicio. For indica duración. Had sitúa un hecho antes de otro pasado.',
      'I have worked here since May.|Trabajo aquí desde mayo.',
      'I have known Lee for years.|Conozco a Lee desde hace años.',
      'We had met before I joined.|Nos habíamos conocido antes de que yo entrara.',
      'We have just finished the project.|Acabamos de terminar el proyecto.'],
    ['Planes y compromisos', 'Observa la diferencia entre una decisión, un plan y una fecha límite.',
      'I will help you.|Te ayudaré.',
      'We are going to test today.|Vamos a hacer pruebas hoy.',
      'We are meeting at four.|Nos reuniremos a las cuatro.',
      'We will have finished by Friday.|Habremos terminado para el viernes.']
  ]);
  serie('lectura', [
    ['Encuentra la idea principal', 'Lee la historia completa. However introduce el obstáculo y so presenta la consecuencia.',
      'The team built a new app.|El equipo creó una nueva aplicación.',
      'However, it was slow.|Sin embargo, era lenta.',
      'So we changed the design.|Así que cambiamos el diseño.',
      'Now it loads quickly.|Ahora carga rápido.'],
    ['Lee un error', 'Identifica primero el recurso que falta y luego la acción que recomienda el mensaje.',
      'The file was not found.|No se encontró el archivo.',
      'Check the file name.|Comprueba el nombre del archivo.',
      'Open the correct folder.|Abre la carpeta correcta.',
      'Run the command again.|Ejecuta el comando de nuevo.'],
    ['Un correo urgente', 'Busca la tarea, la fecha límite y quién debe recibir la respuesta.',
      'The report is ready.|El informe está listo.',
      'Please review the last page.|Por favor revisa la última página.',
      'Send feedback by noon.|Envía tus comentarios a más tardar al mediodía.',
      'Copy the team lead.|Pon en copia al líder del equipo.']
  ]);
  serie('palabras', [
    ['Verbos cotidianos', 'Aprende grupos de palabras como take a break en lugar de traducir cada palabra.',
      'I get home early.|Llego temprano a casa.',
      'I make a quick dinner.|Preparo una cena rápida.',
      'I take a short break.|Tomo un descanso breve.',
      'I feel much better.|Me siento mucho mejor.'],
    ['En el calendario', 'Usa at con horas, on con días e in con meses.',
      'The meeting starts at nine.|La reunión empieza a las nueve.',
      'We travel on Monday.|Viajamos el lunes.',
      'The course begins in June.|El curso empieza en junio.',
      'We work from home.|Trabajamos desde casa.'],
    ['Cuenta tu día', 'Compara make a plan y do the work. Tell admite un destinatario directo.',
      'First I make a plan.|Primero hago un plan.',
      'Then I do the work.|Luego hago el trabajo.',
      'I tell my team the news.|Le cuento las novedades a mi equipo.',
      'Finally I say goodbye.|Finalmente me despido.']
  ]);
  serie('escritura', [
    ['Pide ayuda en el chat', 'Describe el problema, cómo repetirlo y lo que ya probaste.',
      'I found a bug.|Encontré un error.',
      'The app crashes when I save.|La aplicación se cierra cuando guardo.',
      'I already checked the logs.|Ya revisé los registros.',
      'Could you help me?|¿Podrías ayudarme?'],
    ['Presenta un cambio', 'Empieza el título del commit con un verbo en imperativo. Después explica el efecto y las pruebas.',
      'Fix the login form.|Corrige el formulario de acceso.',
      'This change prevents duplicate requests.|Este cambio evita solicitudes duplicadas.',
      'All tests passed.|Todas las pruebas pasaron.',
      'Please review my changes.|Por favor revisa mis cambios.'],
    ['Un correo formal', 'Fíjate en el saludo, la petición y el cierre.',
      'Dear project team,|Estimado equipo del proyecto:',
      'I have attached the weekly report.|Adjunto el informe semanal.',
      'Could you confirm receipt?|¿Podrían confirmar la recepción?',
      'Thank you for your time.|Gracias por su tiempo.']
  ]);
  serie('entrevista', [
    ['Presenta tu perfil', 'Ensaya tu rol, tu especialidad, un logro y lo que buscas.',
      'I am a software developer.|Soy desarrollador de software.',
      'I build web applications.|Creo aplicaciones web.',
      'I recently built a booking system.|Hace poco creé un sistema de reservas.',
      'I want to join your team.|Quiero unirme a su equipo.'],
    ['Una historia con STAR', 'Sigue situación, tarea, acción y resultado. En tu entrevista usa cifras reales.',
      'Our website was slow.|Nuestro sitio web era lento.',
      'I had to reduce loading time.|Tenía que reducir el tiempo de carga.',
      'I compressed the images.|Comprimí las imágenes.',
      'The page loaded twice as fast.|La página cargó el doble de rápido.'],
    ['La entrevista remota', 'Ensaya preguntas sobre el equipo y las condiciones del puesto.',
      'Can you hear me clearly?|¿Me escucha bien?',
      'How does the team communicate?|¿Cómo se comunica el equipo?',
      'What is the salary range?|¿Cuál es el rango salarial?',
      'What are the next steps?|¿Cuáles son los próximos pasos?']
  ]);

  serie('avanzado', [
    ['Un plan que salió mal',
      'Fíjate en have: después de should, must y might casi no se oye.',
      'I wish we had left earlier.|Ojalá hubiéramos salido antes.',
      'There must have been an accident.|Seguro que hubo un accidente.',
      'You should have checked the map.|Debiste mirar el mapa.',
      'If we had, we would be there by now.|Si lo hubiéramos hecho, ya estaríamos allí.'],
    ['Dos opiniones sobre un piso',
      'Escucha dónde hace la pausa el conector.',
      'Although it is small, I love it.|Aunque es pequeño, me encanta.',
      'Despite the price, it sold quickly.|A pesar del precio, se vendió rápido.',
      'You need light, whereas I need silence.|Tú necesitas luz, mientras que yo necesito silencio.',
      'We can share it as long as you cook.|Podemos compartirlo siempre que cocines.'],
    ['Costumbres que cambian',
      'Compara used to con be used to.',
      'I used to eat meat every day.|Antes comía carne todos los días.',
      'I stopped buying it last year.|Dejé de comprarla el año pasado.',
      'Now I am used to cooking vegetables.|Ahora estoy acostumbrado a cocinar verduras.',
      'My sister suggested taking a course.|Mi hermana sugirió hacer un curso.'],
    ['Casi no se oye',
      'Repite cada frase de un tirón, sin separar las palabras.',
      'I was going to tell you.|Iba a decírtelo.',
      'You could have called me.|Podrías haberme llamado.',
      'It turned out to be a kind of joke.|Resultó ser una especie de broma.',
      'Let me think about it for a minute.|Déjame pensarlo un minuto.'],
    ['Una crítica muy educada',
      'Busca la palabra que cambia el rumbo.',
      'Admittedly, the acting is excellent.|Hay que admitir que la actuación es excelente.',
      'Yet the story barely makes sense.|Sin embargo, la historia apenas tiene sentido.',
      'It is not without its moments.|Tiene sus buenos momentos.',
      'Perhaps the book was better.|Quizá el libro era mejor.'],
    ['Contarlo con fuerza',
      'Sube la voz en la palabra que destacas.',
      'What I remember is the silence.|Lo que recuerdo es el silencio.',
      'Never had I felt so small.|Nunca me había sentido tan pequeño.',
      'It was the sea that calmed me.|Fue el mar lo que me calmó.',
      'Only then did I start to laugh.|Solo entonces empecé a reír.'],
    ['Dos formas de decirlo',
      'La misma noticia, a un amigo y a un cliente.',
      'Sorry, we have to cancel.|Lo siento, tenemos que cancelar.',
      'We regret to announce a cancellation.|Lamentamos anunciar una cancelación.',
      'Bookings tend to fall in winter.|Las reservas suelen bajar en invierno.',
      'This appears to be a temporary problem.|Parece que es un problema temporal.'],
    ['Discrepar sin pelear',
      'Reconoce, matiza y propone. Después inventa tu propia respuesta.',
      'I would argue that we should wait.|Yo diría que deberíamos esperar.',
      'I take your point, but time is short.|Te entiendo, pero hay poco tiempo.',
      'That is fair, although I see it differently.|Es razonable, aunque yo lo veo de otra forma.',
      'On balance, your plan is safer.|En conjunto, tu plan es más seguro.']
  ]);

  function reproductor(total, pintar) {
    let i = 0, revision = 0, activo = false, terminado = false;
    function mostrar() {
      const turno = ++revision;
      pintar(i, activo, () => {
        if (turno !== revision || !activo) return;
        if (i === total-1) {
          activo = false;
          terminado = true;
        } else i++;
        mostrar();
      }, terminado);
    }
    return {
      play() { if (terminado) i = 0; terminado = false; activo = true; mostrar(); },
      pausa() { activo = false; mostrar(); },
      ir(n) { i = Math.max(0, Math.min(total-1, n)); terminado = false; mostrar(); }
    };
  }

  if (typeof module !== 'undefined') {
    module.exports = { episodios, reproductor };
    return;
  }

  // Each scene follows the four sentences of its episode.
  const escenas = {
    conversa: ['👋 🤝 🌎 🇨🇴', '☕ 🥛 💳 👈', '📅 💬 🎬 🍿'],
    manual: ['📅 🎂 🕡 🌤️', '👩 👩‍🏫 👷 🧒', '🍳 🥄 🍞 🥛', '🎩 🙅 📏 🏆', '🏠 🙅 📍 💻', '🧭 ❓ 🐢 🙏', '🏨 🛗 🛂 🧳', '🧾 👕 🤕 😊', '🏖️ 🐟 📷 💌'],
    tiempos: ['📆 💻 ⏪ 📞', '🌱 🤝 ⏮️ 🏁', '🤝 🧪 🕓 ✅'],
    lectura: ['📱 🐌 🛠️ 🚀', '🔍 📄 📂 ▶️', '📊 📑 🕛 📩'],
    palabras: ['🏠 🍲 🛋️ 😊', '🕘 ✈️ 📅 🏡', '📋 🛠️ 📣 👋'],
    escritura: ['🐛 💥 🔎 🙋', '🔑 🛡️ ✅ 👀', '📨 📎 📬 🙏'],
    entrevista: ['👋 💻 🎟️ 🤝', '🐌 ⏱️ 🖼️ 🚀', '🎧 💬 💰 📆'],
    avanzado: ['⏰ 🚧 🗺️ 🏁', '🏠 💶 🤫 🍳', '🥩 🛒 🥦 📚', '🤭 📞 🃏 🤔', '🎭 🧩 ✨ 📖', '🤫 🏔️ 🌊 😂', '🍻 📜 ❄️ 🔧', '⏳ 👂 🤝 ⚖️']
  };

  function personaje(x, habla, pelo, camisa, piel) {
    return `<g transform="translate(${x} 100)" class="${habla ? 'actor' : 'oyente'}">
      <path fill="${camisa}" d="M-74 95Q-73 33 0 34T74 95Z"/>
      <rect x="-14" y="18" width="28" height="37" rx="13" fill="${piel}"/>
      <g class="cabeza">
        <circle cy="-5" r="48" fill="${pelo}"/>
        <rect x="-39" y="-41" width="78" height="80" rx="33" fill="${piel}"/>
        <path d="M-42 0Q-48-57 0-55Q48-55 42-5Q25-8 13-29Q-2-11-42 0" fill="${pelo}"/>
        <g fill="#19223e"><circle cx="-15" cy="4" r="4"/><circle cx="15" cy="4" r="4"/></g>
        <path d="M-9 18Q0 23 9 18Q0 28-9 18" fill="#792b41" class="boca"/>
      </g>
    </g>`;
  }

  function escena(icono, turno) {
    return `<svg viewBox="0 0 600 210" aria-hidden="true">
      <rect width="600" height="210" rx="20" fill="#203052"/>
      <rect x="180" y="15" width="240" height="146" rx="12" fill="#425785"/>
      <path d="M180 118L280 65L336 108L390 75L420 94V161H180Z" fill="#344770"/>
      <circle cx="382" cy="48" r="15" fill="#ffe398"/>
      ${personaje(98, !turno, '#171831', '#24b7b0', '#e89f74')}
      ${personaje(502, turno, '#44273e', '#b299ff', '#ffce9c')}
      <g class="objeto">
        <rect x="238" y="30" width="124" height="116" rx="27" fill="#f3f8ff"/>
        <text x="300" y="111" text-anchor="middle" font-size="64">${icono}</text>
      </g>
      <path d="M0 191H600V210H0Z" fill="#0b1220"/>
      <path fill="#a4badd" d="M211 129H389L370 191H230Z"/>
      <circle cx="300" cy="160" r="8" fill="#425785"/>
    </svg>`;
  }

  window.mostrarIngles = (main, slug, rutas = []) => {
    if (slug?.startsWith('libre-')) return window.practicaIngles(main, slug.slice(6).toUpperCase());
    if (slug?.startsWith('leer-')) return window.abrirLectura(main, slug.slice(5));
    if (/^oral-(a1|a2|b1|b2|c1)$/.test(slug)) return window.oralIngles(main, slug.slice(5).toUpperCase());
    if (slug === 'hablar' && !window.forjaMovil) return window.ForjaHablado.abrir(main);
    const ids = Object.keys(episodios);
    if (slug && !ids.includes(slug)) return window.paginaError(main);
    const id = ids.includes(slug) ? slug : ids[0];
    const { grupo, titulo, frases, consejo } = episodios[id];
    const iconos = escenas[grupo][Number(id.at(-1))-1].split(' ');
    const siguiente = ids[ids.indexOf(id)+1];
    main.innerHTML = `<section class="estudio">
      <h1>Inglés</h1>
      ${slug || window.forjaMovil ? '' : '<a class="taller-enlace" href="#/ingles/hablar"><b>Habla en inglés con la IA</b><span>Conversa con tu voz: te entiende, te contesta y te corrige →</span></a>'}
      ${slug || !window.ForjaCaminoIngles ? '<a class="taller-enlace" href="#/ingles/comunicacion"><b>Conversación · A1 a C1</b><span>Escucha diálogos, busca expresiones y practica tus respuestas →</span></a>'
        : window.ForjaCaminoIngles(rutas, esc, window.chispa?.(true)) + '<h2>Videos y juegos</h2>'}
      <label>Elige un video
        <select>${Object.entries(temas).map(([clave,nombre]) => `<optgroup label="${nombre}">
          ${ids.filter(k => episodios[k].grupo === clave).map(k =>
            `<option value="${k}" ${k === id ? 'selected' : ''}>${ids.indexOf(k)+1}. ${episodios[k].titulo}</option>`).join('')}
        </optgroup>`).join('')}</select>
      </label>
      <div class="sala">
        <article>
          <h2>${titulo}</h2>
          <div class="pantalla"></div>
          <div class="subtitulos" aria-live="polite"><strong lang="en"></strong><div></div></div>
          <div class="pista-en">${frases.map((f,i) =>
            `<button aria-label="Frase ${i+1}">${i+1}</button>`).join('')}</div>
          <div class="mandos">
            <button class="btn${slug ? ' primary' : ''} play-en"></button>
            <button class="btn repetir-en">Repetir frase</button>
            <label>Velocidad <select aria-label="Velocidad de la voz"><option value="0.7">Lenta</option><option value="0.95" selected>Normal</option></select></label>
            <label><input type="checkbox" checked> Traducción</label>
          </div>
          <p class="aviso-en"></p>
        </article>
        <aside><h3>Escucha y repite</h3>
          <p>${consejo}</p>
          <p>Primero mira el video. Luego oculta la traducción y repite cada frase en voz alta.</p>
          <a href="#/leccion/${id}">Leer la lección</a>
          <button class="btn practicar-en">Pasar a los juegos ↓</button>
        </aside>
      </div>
      <details class="guion-clase"><summary>Transcripción bilingüe</summary><ol>${frases.map(f => `<li><strong lang="en">${f.en}</strong><br>${f.es}</li>`).join("")}</ol></details>
      <div class="juegos-en" tabindex="-1"></div>
      <a class="btn" href="#/ingles/${siguiente || ids[0]}">${siguiente ? 'Siguiente video · ' + episodios[siguiente].titulo : 'Volver al primer video'}</a>
    </section>`;
    const raiz = main.querySelector('.estudio');
    window.activarCaminoIngles?.(raiz);
    const buscar = s => raiz.querySelector(s);
    const panel = buscar('.juegos-en');
    const play = buscar('.play-en');
    const velocidad = buscar('.mandos select');
    const traduccion = buscar('.subtitulos div');
    const pista = raiz.querySelectorAll('.pista-en button');
    const voz = Boolean(window.speechSynthesis && window.SpeechSynthesisUtterance);
    let timer, reproduciendo = false, indice = 0, revision = 0;

    function pararAudio() {
      revision++;
      clearTimeout(timer);
      if (voz) silenciar();
    }
    function narrar(fin) {
      const turno = revision;
      const continuar = () => {
        if (revision === turno && raiz.isConnected) fin();
      };
      if (voz) {
        decir(frases[indice].en, 'en', Number(velocidad.value), false, () => {
          if (turno === revision) timer = setTimeout(continuar, 1200);
        });
      } else timer = setTimeout(continuar, 4200 / Number(velocidad.value));
    }
    const video = reproductor(frases.length, (i, activo, fin, terminado) => {
      pararAudio();
      indice = i;
      reproduciendo = activo;
      play.textContent = activo ? 'Pausar' : terminado ? 'Volver a ver' : 'Reproducir';
      buscar('.pantalla').innerHTML = escena(iconos[i], grupo === 'conversa' && i%2);
      raiz.classList.toggle('hablando', activo);
      buscar('.subtitulos strong').textContent = frases[i].en;
      traduccion.textContent = frases[i].es;
      pista.forEach((b,j) => b.setAttribute('aria-pressed', j === i));
      if (activo) narrar(fin);
    });
    buscar('select').onchange = e => { location.hash = '#/ingles/' + e.target.value; };
    buscar('input').onchange = e => { traduccion.hidden = !e.target.checked; };
    pista.forEach((b,i) => b.onclick = () => video.ir(i));
    play.onclick = () => reproduciendo ? video.pausa() : video.play();
    velocidad.onchange = () => video.ir(indice);
    buscar('.repetir-en').onclick = () => {
      video.pausa();
      raiz.classList.add('hablando');
      narrar(() => raiz.classList.remove('hablando'));
    };
    if (!voz) buscar('.aviso-en').textContent = 'Este navegador no ofrece voz. Puedes seguir el video con subtítulos.';
    buscar('.practicar-en').onclick = () => {
      video.pausa();
      panel.focus();
      panel.scrollIntoView({block:'center'});
    };
    panel.addEventListener('click', () => {
      if (raiz.classList.contains('hablando')) video.pausa();
    }, true);
    window.addEventListener('hashchange', pararAudio, {once:true});
    window.juegosIngles(panel, frases);
    video.ir(0);
  };
})();
