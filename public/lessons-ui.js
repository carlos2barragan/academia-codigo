// Páginas de tutoriales. Se carga antes de app.js y usa sus helpers ($, main, esc, api, nav, toast) en tiempo de ejecución.

// Los enlaces solo pueden ir a otra página de Forja: [texto](#/leccion/id), [texto](#/reto/id), [texto](#/publicar).
const inlineMd = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\((#\/[\w/-]+)\)/g, '<a href="$2">$1</a>');

function bloqueLectura(texto, dibujo = false) {
  const contenido = esc(texto);
  if (dibujo || /[─-╿◆△▷◁▲▼]/u.test(texto)) {
    const arte = contenido.replace(/[◆△▷◁▲▼→←↑↓]/gu, '<span>$&</span>');
    return '<pre class="dibujo"><code>' + arte + '</code></pre>';
  }
  return '<pre><code>' + contenido + '</code></pre>';
}

// Markdown mínimo: ## y ### títulos, listas con "- ", tablas con |, bloques ~~~ y **negrita**
function lessonBody(text) {
  const out = [];
  let list = [], table = [], code = null, ordered = false, start = 1;
  const flushList = () => {
    if (list.length) {
      const open = ordered ? (start > 1 ? `<ol start="${start}">` : '<ol>') : '<ul>';
      out.push(open + list.map((l) => '<li>' + inlineMd(l) + '</li>').join('') + (ordered ? '</ol>' : '</ul>'));
      list = [];
    }
  };
  const flushTable = () => {
    if (!table.length) return;
    const rows = table
      .filter((r) => !/^\|[\s|:-]+\|$/.test(r))
      .map((r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
    out.push('<div class="tablewrap"><table><thead><tr>' + rows[0].map((c) => '<th>' + inlineMd(c) + '</th>').join('') + '</tr></thead><tbody>'
      + rows.slice(1).map((r) => '<tr>' + r.map((c) => '<td>' + inlineMd(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>');
    table = [];
  };
  for (const line of text.split('\n')) {
    if (line.startsWith('~~~')) {
      if (code) { out.push(bloqueLectura(code.join('\n'))); code = null; }
      else { flushList(); flushTable(); code = []; }
    } else if (code) code.push(line);
    else if (line.startsWith('|')) { flushList(); table.push(line.trim()); }
    else if (line.startsWith('- ')) { flushTable(); if (ordered) flushList(); ordered = false; list.push(line.slice(2)); }
    else if (/^\d+\. /.test(line)) {
      flushTable(); if (!ordered) flushList();
      if (!list.length) start = parseInt(line, 10);
      ordered = true; list.push(line.replace(/^\d+\. /, ''));
    }
    else {
      flushList(); flushTable();
      if (line.startsWith('### ')) out.push('<h3>' + inlineMd(line.slice(4)) + '</h3>');
      else if (line.startsWith('## ')) out.push('<h2>' + inlineMd(line.slice(3)) + '</h2>');
      else if (line.trim()) out.push('<p>' + inlineMd(line) + '</p>');
    }
  }
  flushList(); flushTable();
  return out.join('');
}

const retoLink = (r) => `<a class="retolink ${r.status}" href="#/reto/${r.id}"><span>${esc(r.title)}</span><em>${r.best ? r.best + '/10' : r.status === 'done' ? 'Superado' : 'Hacer'}</em></a>`;

// En las lecciones de inglés, los ejemplos (código en línea y líneas de bloques) se oyen al pulsarlos.
// rate: 0.9 es la velocidad normal de práctica; 0.6 es "lento" para dictados y frases largas.
function speak(text, rate = 0.9) {
  if (!('speechSynthesis' in window)) { toast('Tu navegador no puede leer en voz alta'); return; }
  decir(text, 'en', rate);
}

// Hablar: el navegador escucha una frase y devuelve lo que entendió (Chrome y Edge; Firefox aún no).
// El audio lo procesa el servicio de voz del navegador, no Forja.
const Reconocedor = window.SpeechRecognition || window.webkitSpeechRecognition;
function escucharFrase(signal) {
  return new Promise((resolve, reject) => {
    if (!Reconocedor) { reject(new Error('Tu navegador no puede escucharte. Prueba con Chrome o Edge.')); return; }
    const r = new Reconocedor();
    r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 1;
    let oido = '';
    r.onresult = (e) => { oido = e.results[0][0].transcript; };
    r.onerror = (e) => reject(new Error(e.error === 'not-allowed' ? 'Permite el micrófono para practicar en voz alta.' : e.error === 'no-speech' ? 'No te he oído. Pulsa y habla cerca del micrófono.' : 'No se pudo escuchar. Inténtalo otra vez.'));
    const cancelar = () => r.abort();
    r.onend = () => {
      signal?.removeEventListener('abort', cancelar);
      resolve(oido);
    };
    r.start();
    signal?.addEventListener('abort', cancelar, { once: true });
  });
}

// Compara lo dicho con la frase: qué palabras de la frase se reconocieron.
const NUMEROS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
function palabrasEn(s) {
  return String(s).toLowerCase().replace(/[’‘]/g, "'")
    .replace(/n't\b/g, ' not').replace(/'re\b/g, ' are').replace(/'m\b/g, ' am').replace(/'ll\b/g, ' will')
    .replace(/'ve\b/g, ' have').replace(/'d\b/g, ' would').replace(/'s\b/g, ' is')
    .replace(/\bcannot\b/g, 'can not').replace(/\bwo not\b/g, 'will not').replace(/\bca not\b/g, 'can not')
    .replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean)
    .map((w) => (/^\d+$/.test(w) && NUMEROS[+w] ? NUMEROS[+w] : w));
}
function compararDicho(frase, dicho) {
  const quedan = palabrasEn(dicho);
  const palabras = String(frase).split(/\s+/).filter(Boolean).map((w) => {
    const partes = palabrasEn(w);
    const ok = partes.length > 0 && partes.every((p) => { const i = quedan.indexOf(p); if (i < 0) return false; quedan.splice(i, 1); return true; });
    return { w, ok };
  });
  const bien = palabras.filter((p) => p.ok).length;
  return { palabras, nota: palabras.length ? Math.round((bien / palabras.length) * 100) : 0 };
}

function makeSpeakable(root) {
  if (!root) return;
  root.querySelectorAll('pre code').forEach((el) => {
    el.innerHTML = el.textContent.split('\n').map((line) => {
      const m = line.match(/^(.*?)(\s{3,}.*)?$/);
      return `<span class="say">${esc(m[1])}</span>${esc(m[2] || '')}`;
    }).join('\n');
  });
  root.querySelectorAll(':not(pre) > code').forEach((el) => el.classList.add('say'));
  root.querySelectorAll('.say').forEach((el) => {
    el.tabIndex = 0; el.setAttribute('role', 'button'); el.title = 'Pulsa para oírlo';
  });
  root.addEventListener('click', (e) => { const s = e.target.closest('.say'); if (s) speak(s.textContent); });
  root.addEventListener('keydown', (e) => {
    const s = e.target.closest?.('.say');
    if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); speak(s.textContent); }
  });
}

// El ciclo de estudio que siguen todas las rutas, también la de inglés.
const METODO = [
  ['1. Lee la lección', 'Diez minutos, sin prisa. En inglés, pulsa los ejemplos para oírlos.'],
  ['2. Abre el reto y lee "Cómo se hace"', 'Te da el plan paso a paso, trucos para ir más rápido y las trampas en las que cae casi todo el mundo.'],
  ['3. Inténtalo tú', 'Escribe sin mirar la solución. Equivocarte aquí es lo que hace que lo recuerdes.'],
  ['4. Pide una pista si te atascas', 'Una cada vez. Después de cada pista, vuelve a intentarlo antes de pedir otra.'],
  ['5. Compara y repite', 'Tras el primer intento verás una solución: compárala con la tuya. Si sacaste menos de 9, repite el reto mañana desde cero.'],
  ['6. En inglés: escucha y habla', 'Oye cada frase correcta, repítela con Decirlo y haz los dictados para entrenar el oído.'],
];

const STUDY_STEPS = [
  ['1. Read the lesson', 'Take ten minutes. In English lessons, select an example to hear it.'],
  ['2. Open the challenge', 'Read the walkthrough for steps, shortcuts and common mistakes.'],
  ['3. Try it yourself', 'Write without looking at the solution. Mistakes help you remember.'],
  ['4. Ask for a hint', 'Try again after each hint before asking for another.'],
  ['5. Compare and repeat', 'Compare your first attempt with the solution. If you scored below 9, start again tomorrow.'],
  ['6. Listen and speak', 'In English, repeat each sentence aloud and train your ear with dictation.'],
];

function lessonFinder(read, total, en) {
  const label = en ? 'Search lessons and topics' : 'Busca una clase o un tema';
  const progress = en ? `${read} of ${total} lessons read` : `${read} de ${total} clases leídas`;
  return `<div class="buscador-clases" role="search" aria-label="${label}">
    <label for="busqueda-clases">${label}</label>
    <div class="buscar-clase">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
      </svg>
      <input id="busqueda-clases" type="search" placeholder="${en ? 'Try coffee, SQL or English' : 'Ej. cafetería, SQL o inglés'}">
      <button class="limpiar-clase" type="button" aria-label="${en ? 'Clear search' : 'Borrar búsqueda'}" hidden>×</button>
    </div>
    <div class="estado-clases">
      <label><input class="solo-pendientes" type="checkbox"> ${en ? 'Unread only' : 'Solo pendientes'}</label>
      <span><progress aria-label="${progress}" max="${total || 1}" value="${read}"></progress> ${progress}</span>
    </div>
    <p class="resultado-busqueda" role="status"></p>
  </div>`;
}

// En el móvil la lista entera serían más de cien pantallas: se abre solo el tema por el que vas.
function grupoAbierto(lecciones) {
  const ultima = lecciones.findLastIndex((l) => l.leida);
  return (lecciones.slice(Math.max(ultima, 0)).find((l) => !l.leida) || lecciones.at(-1))?.grupo;
}

async function lessonsPage() {
  nav('aprender');
  const en = window.forjaEN;
  document.title = en ? 'Learn · Forja' : 'Aprender · Forja de código';
  const data = await api('/api/lessons');
  const leidas = data.lecciones.filter((l) => l.leida).length;
  const unico = window.matchMedia?.('(max-width: 760px)').matches ? grupoAbierto(data.lecciones) : null;
  main.innerHTML = `<div class="guide">
    <h1>${en ? 'Learn the skills for each challenge' : 'Aprende lo que necesitas antes de cada reto'}</h1>
    <p class="lead">${en ? 'New to coding? Start with Fundamentals. Each short lesson includes a quiz and two games.' : 'Si nunca has programado, empieza por Fundamentos. Cada clase corta incluye un miniquiz y dos juegos.'}</p>
    <section class="plan-hoy" aria-live="polite">${en ? 'Loading your review…' : 'Consultando tu repaso…'}</section>
    <details class="guia-rapida"><summary>${en ? 'How to study and remember · 10-minute guide' : 'Cómo estudiar y recordar · Guía de 10 minutos'}</summary>${window.estudio.guia}</details>
    ${lessonFinder(leidas, data.lecciones.length, en)}
    <a class="btn recursos-enlace" href="#/recursos">${en ? 'Resources · Docs, libraries and where to search' : 'Recursos · Documentación, librerías y dónde buscar'}</a>
    <section class="fw"></section>
    <section>
      <h2>${en ? 'How to learn, step by step' : 'Cómo aprender aquí, paso a paso'}</h2>
      <ol class="steps plan">${(en ? STUDY_STEPS : METODO).map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>
    </section>
    ${data.grupos.map((g) => ({ g, suyas: data.lecciones.filter((l) => l.grupo === g.id) })).map(({ g, suyas }) => `<section class="grupo-clases"><details${!unico || unico === g.id ? ' open' : ''}>
      <summary><h2>${esc(g.nombre)}</h2><small>${suyas.filter((l) => l.leida).length} ${en ? 'of' : 'de'} ${suyas.length}</small></summary>
      <p class="descripcion-grupo">${esc(g.texto)}</p>
      <ol class="lessons">${suyas.map((l, i) => `
        <li class="${l.leida ? 'read' : ''}">
          <a class="ltitle" href="#/leccion/${l.id}"><span class="num">${l.leida ? '✓' : i + 1}</span><span><b>${esc(l.titulo)}</b><small>${window.clasesPython?.[l.id] ? (en ? '▶ Video · ' : '▶ Videoclase · ') : ''}${esc(l.resumen)}</small></span><em>${l.leida ? (en ? 'Read' : 'Leída') : l.min + ' min'}</em></a>
        </li>`).join('')}</ol>
    </details></section>`).join('')}
  </div>`;
  window.mostrarFundamentosWeb(main.querySelector('.fw'));
  window.estudio.plan(main.querySelector('.plan-hoy'), data.lecciones);
  const buscar = main.querySelector('.buscar-clase input');
  const normalizar = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const clear = main.querySelector('.limpiar-clase');
  const unread = main.querySelector('.solo-pendientes');
  buscar.oninput = unread.onchange = () => {
    const terms = normalizar(buscar.value).split(/\s+/).filter(Boolean);
    const active = terms.length > 0 || unread.checked;
    clear.hidden = !buscar.value;
    let total = 0;
    for (const grupo of main.querySelectorAll('.grupo-clases')) {
      const titulo = grupo.querySelector('h2').textContent;
      let visibles = 0;
      for (const fila of grupo.querySelectorAll('.lessons li')) {
        const content = normalizar(titulo + ' ' + fila.textContent);
        fila.hidden = (unread.checked && fila.classList.contains('read')) || !terms.every(term => content.includes(term));
        if (!fila.hidden) visibles++;
      }
      grupo.hidden = !visibles;
      const lista = grupo.querySelector('details');
      if (lista) lista.open = active || !unico;
      grupo.querySelector('.descripcion-grupo').hidden = active;
      total += visibles;
    }
    const count = en ? (total === 1 ? '1 lesson found' : total + ' lessons found')
      : (total === 1 ? '1 clase encontrada' : total + ' clases encontradas');
    const empty = en ? 'No matches. Try another topic or change the filter.' : 'Sin resultados. Prueba otro tema o cambia el filtro.';
    main.querySelector('.resultado-busqueda').textContent = active ? (total ? count : empty) : '';
    main.querySelector('.fw').hidden = main.querySelector('.fw + section').hidden = active;
  };
  clear.onclick = () => {
    buscar.value = '';
    buscar.oninput();
    buscar.focus();
  };
}

function saveReadingStep(account, id, index) {
  try { localStorage.setItem('forja:step:' + account + ':' + id, String(index)); } catch {}
}

function readingSteps(html, account, id) {
  const [intro, ...parts] = html.split('<h2>');
  if (parts.length < 2) return html;
  let current = 0;
  try {
    const index = Number(localStorage.getItem('forja:step:' + account + ':' + id));
    if (Number.isInteger(index) && index >= 0 && index < parts.length) current = index;
  } catch {}
  return intro + parts.map((part, i) => {
    const [title, body] = part.split('</h2>');
    return `<details${i === current ? ' open' : ''} class="reading-step"><summary><span>${i+1} / ${parts.length}</span> ${title}</summary>${body}</details>`;
  }).join('');
}

// La lección empieza en cartas; el texto completo queda a un clic y Forja recuerda cuál prefieres.
function leccionEnCartas(l, marcaLeida) {
  const root = $('#cartas'), cambia = $('#cambiaLectura'), texto = $('#texto-leccion');
  const reto = l.retos.find((r) => r.status !== 'done') || l.retos[0];
  let yaLeida = l.leida;
  window.ForjaCartas.montar(root, l, {
    pinta: lessonBody, inline: inlineMd, esc, mascota: chispa(true),
    lee: () => marcaLocal(l.id + ':carta'), guarda: (n) => marcaLocal(l.id + ':carta', n),
    alPintar: (carta) => { if (l.grupo.startsWith('en-')) makeSpeakable(carta.querySelector('.lbody')); },
    termina: async () => {
      if (yaLeida) return false;
      const mision = await marcaLeida(true, false);
      yaLeida = true;
      if (root.isConnected) confetti();
      return mision;
    },
    final: () => (reto ? `<a class="btn primary" href="#/reto/${reto.id}">Ahora hazlo tú: ${esc(reto.title)}</a>` : '')
      + (l.siguiente ? `<a class="btn ${reto ? '' : 'primary'}" href="#/leccion/${l.siguiente.id}">Siguiente lección</a>` : ''),
  });
  const muestra = (completo) => {
    root.hidden = completo;
    texto.hidden = !completo;
    cambia.textContent = completo ? 'Ver la lección en cartas' : 'Prefiero leer el texto completo';
  };
  let completo = marcaLocal('lectura') === 'texto';
  muestra(completo);
  cambia.onclick = () => { completo = !completo; marcaLocal('lectura', completo ? 'texto' : 'cartas'); muestra(completo); };
}

async function lessonPage(id) {
  const cuenta = state.usuario;
  nav('aprender');
  let l;
  try { l = await api('/api/lesson/' + id); } catch (e) { if (e.status === 404) return window.paginaError(main); toast(e.message); location.hash = '#/aprender'; return; }
  document.title = l.titulo + ' · Forja de código';
  // Si la lección tiene versión visual, va primero. Con `lectura`, el texto completo queda debajo.
  const visual = window.leccionesVisuales?.[l.id];
  const nb = (x, txt) => (x ? `<a class="btn" href="#/leccion/${x.id}">${txt} ${esc(x.titulo)}</a>` : '');
  main.innerHTML = `<article class="lesson">
    <nav class="crumbs" aria-label="Ruta"><a href="#/aprender">Aprender</a>${visual ? `<span aria-hidden="true">/</span><span>${l.min} min</span>` : ''}</nav>
    <h1>${esc(l.titulo)}</h1>
    ${visual ? `<p class="lead">${esc(l.resumen)}</p>` : ''}
    ${l.id.startsWith('l-en-c1-') ? `<a class="btn primary" href="#/ingles/leer-${l.id.slice(8)}">Escuchar y practicar la lectura</a>` :
      l.grupo.startsWith('en-') ? `<a class="btn primary" href="#/ingles/${l.id}">Ver video y jugar</a>` : ''}
    ${l.id.startsWith('l-arq') ? '<a class="btn primary" href="#/arquitectura">Explorar diagramas paso a paso</a>' : ''}
    ${window.clasesPython?.[l.id] ? '<section class="tarjeta video" id="clase-python" aria-label="Videoclase de Python"></section>' : ''}
    ${visual ? '<section id="leccion-visual" aria-label="Lección visual"></section>' : ''}
    ${visual?.lectura ? '<h2>La lección por escrito</h2>' : ''}
    ${visual ? '' : '<section id="cartas" aria-label="Lección en cartas"></section><button type="button" class="cambia-lectura" id="cambiaLectura"></button>'}
    ${!visual || visual.lectura ? `<div class="lbody" id="texto-leccion">${readingSteps(lessonBody(l.cuerpo), cuenta, l.id)}</div>` : ''}
    ${l.retos.length ? `<aside class="practice"><h2>Ahora practícalo</h2><div class="retolinks">${l.retos.map(retoLink).join('')}</div></aside>` : ''}
    <div class="actions lesson-actions">
      <button class="btn" id="readBtn" type="button" aria-pressed="${l.leida}">${l.leida ? 'Marcada como leída ✓' : 'Marcar como leída'}</button>
    </div>
    <div class="actions">${nb(l.anterior, '←')}${nb(l.siguiente, 'Siguiente:')}</div>
    <details class="extras"${location.hash.startsWith('#/repasar/') ? ' open' : ''}>
      <summary>Repasar y tomar apuntes <small>Juegos, tarjetas, apuntes y temporizador</small></summary>
      <section class="repaso" aria-label="Repaso de la lección" tabindex="-1"></section>
      <section id="memoria" tabindex="-1" aria-label="Repaso espaciado"></section>
      <div id="cuaderno" tabindex="-1"></div>
      ${l.objetivos?.length ? `<aside class="goals"><h2>Al terminar sabrás</h2><ul>${l.objetivos.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></aside>` : ''}
      <details class="keybox"><summary>Para recordar · Ver resumen</summary><ul>${l.clave.map((k) => `<li>${esc(k)}</li>`).join('')}</ul></details>
      <div class="enfoque"></div>
      <a href="#/guia">Guía de estudio</a>
    </details>
  </article>`;
  main.querySelectorAll('.reading-step').forEach((step, i) => {
    step.ontoggle = () => { if (step.open) saveReadingStep(cuenta, l.id, i); };
  });
  if (l.grupo.startsWith('en-')) makeSpeakable($('.lbody'));
  if (window.clasesPython?.[l.id]) reproductor($('#clase-python'), window.clasesPython[l.id], 'python');
  if (visual) {
    window.LeccionVisual.montar($('#leccion-visual'), visual, {
      pinta: pintaCodigo, mascota: chispa(true),
      lee: () => marcaLocal(`${l.id}:visual`), guarda: (texto) => marcaLocal(`${l.id}:visual`, texto),
      ejecuta: (code, ejemplos) => postJson('/api/run', { libre: true, code, ejemplos }),
    });
  }
  const repaso = main.querySelector('.repaso');
  window.montarRepaso(repaso, l, esc);
  const marcaLeida = async (next, avisa = true) => {
    const btn = $('#readBtn');
    await postJson('/api/lesson-read', { id: l.id, leida: next });
    const personal = window.ForjaEspacio?.current();
    if (personal?.state.usuario === cuenta && next) {
      personal.record({kind:'read', id:l.id, concept:l.titulo, title:l.titulo, ok:true});
    }
    const eraMision = state.hoy.misiones.some((m) => m.id === l.id && !m.done);
    if (!btn?.isConnected) return eraMision;
    btn.setAttribute('aria-pressed', String(next));
    btn.textContent = next ? 'Marcada como leída ✓' : 'Marcar como leída';
    refresh().catch(() => {});
    if (next && avisa) toast(eraMision ? '¡Misión cumplida! Lección leída' : 'Lección marcada como leída');
    return next && eraMision;
  };
  $('#readBtn').addEventListener('click', async (e) => {
    try { await marcaLeida(e.currentTarget.getAttribute('aria-pressed') !== 'true'); } catch (err) {
      if (err instanceof SinSesion) authPage(); else toast(err.message);
    }
  });
  if (!visual) leccionEnCartas(l, marcaLeida);
  await window.estudio.clase(main.querySelector('.lesson'), l, cuenta);
}
