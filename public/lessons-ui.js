// Páginas de tutoriales. Se carga antes de app.js y usa sus helpers ($, main, esc, api, nav, toast) en tiempo de ejecución.

const inlineMd = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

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
      if (code) { out.push('<pre><code>' + esc(code.join('\n')) + '</code></pre>'); code = null; }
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
function escucharFrase() {
  return new Promise((resolve, reject) => {
    if (!Reconocedor) { reject(new Error('Tu navegador no puede escucharte. Prueba con Chrome o Edge.')); return; }
    const r = new Reconocedor();
    r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 1;
    let oido = '';
    r.onresult = (e) => { oido = e.results[0][0].transcript; };
    r.onerror = (e) => reject(new Error(e.error === 'not-allowed' ? 'Permite el micrófono para practicar en voz alta.' : e.error === 'no-speech' ? 'No te he oído. Pulsa y habla cerca del micrófono.' : 'No se pudo escuchar. Inténtalo otra vez.'));
    r.onend = () => resolve(oido);
    r.start();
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

async function lessonsPage() {
  nav('aprender');
  document.title = 'Aprender · Forja de código';
  const data = await api('/api/lessons');
  const leidas = data.lecciones.filter((l) => l.leida).length;
  main.innerHTML = `<div class="guide">
    <h1>Aprende lo que necesitas antes de cada reto</h1>
    <p class="lead">Lecciones cortas, en orden. Si nunca has programado, empieza por Fundamentos. Al terminar una, márcala como leída y haz los retos que te propone. Llevas ${leidas} de ${data.lecciones.length}.</p>
    <section class="fw"></section>
    <section>
      <h2>Cómo aprender aquí, paso a paso</h2>
      <ol class="steps plan">${METODO.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>
    </section>
    ${data.grupos.map((g) => `<section>
      <h2>${esc(g.nombre)}</h2>
      <p>${esc(g.texto)}</p>
      <ol class="lessons">${data.lecciones.filter((l) => l.grupo === g.id).map((l, i) => `
        <li class="${l.leida ? 'read' : ''}">
          <a class="ltitle" href="#/leccion/${l.id}"><span class="num">${l.leida ? '✓' : i + 1}</span><span><b>${esc(l.titulo)}</b><small>${esc(l.resumen)}</small></span><em>${l.leida ? 'Leída' : l.min + ' min'}</em></a>
        </li>`).join('')}</ol>
    </section>`).join('')}
  </div>`;
  window.mostrarFundamentosWeb(main.querySelector('.fw'));
}

async function lessonPage(id) {
  const cuenta = state.usuario;
  nav('aprender');
  let l;
  try { l = await api('/api/lesson/' + id); } catch (e) { toast(e.message); location.hash = '#/aprender'; return; }
  document.title = l.titulo + ' · Forja de código';
  const nb = (x, txt) => (x ? `<a class="btn" href="#/leccion/${x.id}">${txt} ${esc(x.titulo)}</a>` : '');
  main.innerHTML = `<article class="lesson">
    <nav class="crumbs" aria-label="Ruta"><a href="#/aprender">Aprender</a><span aria-hidden="true">/</span><span>${l.min} min de lectura</span></nav>
    <h1>${esc(l.titulo)}</h1>
    <p class="lead">${esc(l.resumen)}</p>
    <div class="enfoque"></div>
    <div class="inicio-estudio"><button type="button" class="btn" id="irMemoria">Repasar con tarjetas</button>
    <button type="button" class="btn" id="irCuaderno">Apuntes y ficha sin conexión</button>
    <a href="#/guia">Guía de estudio</a></div>
    <button type="button" class="btn" id="irRepaso">Ir al miniquiz y los juegos</button>
    ${l.grupo.startsWith('en-') ? `<a class="btn primary" href="#/ingles/${l.id}">Ver video y jugar</a>` : ''}
    ${l.id.startsWith('l-arq') ? '<a class="btn primary" href="#/arquitectura">Explorar diagramas paso a paso</a>' : ''}
    ${l.objetivos?.length ? `<aside class="goals"><h2>Al terminar sabrás</h2><ul>${l.objetivos.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></aside>` : ''}
    ${window.clasesPython?.[l.id] ? '<section class="tarjeta video" id="clase-python" aria-label="Videoclase de Python"></section>' : ''}
    <div class="lbody">${lessonBody(l.cuerpo)}</div>
    <section id="memoria" tabindex="-1" aria-label="Repaso espaciado"></section>
    <section class="repaso" aria-label="Repaso de la lección" tabindex="-1"></section>
    <details class="keybox"><summary>Para recordar · Ver resumen</summary><ul>${l.clave.map((k) => `<li>${esc(k)}</li>`).join('')}</ul></details>
    ${l.retos.length ? `<aside class="practice"><h2>Ahora practícalo</h2><div class="retolinks">${l.retos.map(retoLink).join('')}</div></aside>` : ''}
    <div id="cuaderno" tabindex="-1"></div>
    <div class="actions lesson-actions">
      <button class="btn" id="readBtn" type="button" aria-pressed="${l.leida}">${l.leida ? 'Marcada como leída ✓' : 'Marcar como leída'}</button>
    </div>
    <div class="actions">${nb(l.anterior, '←')}${nb(l.siguiente, 'Siguiente:')}</div>
  </article>`;
  if (l.grupo.startsWith('en-')) makeSpeakable($('.lbody'));
  if (window.clasesPython?.[l.id]) reproductor($('#clase-python'), window.clasesPython[l.id], 'python');
  const repaso = main.querySelector('.repaso');
  window.montarRepaso(repaso, l, esc);
  $('#irRepaso').onclick = () => { repaso.focus(); repaso.scrollIntoView({block: 'start'}); };
  for (const id of ['Memoria','Cuaderno']) {
    $('#ir' + id).onclick = () => {
      const panel = $('#' + id.toLowerCase());
      panel.focus();
      panel.scrollIntoView();
    };
  }
  $('#readBtn').addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    const next = btn.getAttribute('aria-pressed') !== 'true';
    try { await postJson('/api/lesson-read', { id: l.id, leida: next }); } catch (err) {
      if (err instanceof SinSesion) authPage(); else toast(err.message);
      return;
    }
    btn.setAttribute('aria-pressed', String(next));
    btn.textContent = next ? 'Marcada como leída ✓' : 'Marcar como leída';
    const eraMision = state.hoy.misiones.some((m) => m.id === l.id && !m.done);
    refresh().catch(() => {});
    if (next) toast(eraMision ? '¡Misión cumplida! Lección leída' : 'Lección marcada como leída');
  });
  await window.estudio.clase(main.querySelector('.lesson'), l, cuenta);
}
