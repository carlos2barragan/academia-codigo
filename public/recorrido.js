// El recorrido de cada reto: Mira (animación) → Entiende (paso a paso y pregunta) → Practica guiado → Misión.
// Usa las utilidades de app.js ($, esc, prose, api, pintaCodigo…), que ya están cargadas cuando se llama.

const marcaLocal = (clave, valor) => {
  try {
    if (valor === undefined) return localStorage.getItem(`forja:${state.usuario}:${clave}`);
    localStorage.setItem(`forja:${state.usuario}:${clave}`, valor);
  } catch { /* sin almacenamiento */ }
  return null;
};
const yaVisto = (id) => marcaLocal(`${id}:visto`) === '1';

// "Siempre se ve en qué paso estás."
function rutaHtml(paso, id) {
  const pasos = [['mira', 'Mira', `#/aprende/${id}`], ['entiende', 'Entiende', `#/aprende/${id}`], ['practica', 'Practica guiado', `#/practica/${id}`], ['mision', 'Misión', `#/reto/${id}`]];
  return `<ol class="ruta" aria-label="Pasos de la lección">${pasos.map(([k, n, href], i) => `<li data-paso="${k}"><a href="${href}" ${k === paso ? 'aria-current="step"' : ''} data-r="${k}"><span class="n" aria-hidden="true">${i + 1}</span>${n}</a></li>`).join('')}</ol>`;
}

function caminoHtml(r) {
  const hechas = r.lecciones.filter((l) => l.hecho).length;
  const min = r.lecciones.filter((l) => !l.hecho).reduce((s, l) => s + l.min, 0);
  const item = (l) => {
    const actual = l.id === r.id;
    const cuerpo = `<span class="punto" aria-hidden="true">${l.hecho ? '✓' : ''}</span><span>${esc(l.corto)}</span>${actual ? '<em>Estás aquí</em>' : ''}<span class="sr">${l.hecho ? ' (hecha)' : l.abierto ? '' : ' (explorar)'}</span>`;
    const cls = `${l.hecho ? 'hecho' : ''} ${actual ? 'actual' : ''}`;
    return `<li class="${cls}"><a href="#/aprende/${l.id}" ${actual ? 'aria-current="page"' : ''}>${cuerpo}</a></li>`;
  };
  const meta = r.meta?.reto;
  return `<aside class="camino" aria-label="Tu camino">
    <p class="rotulo">Tu camino</p>
    <h2>Módulo ${r.modulo} · ${esc(r.nivel)}</h2>
    <div class="avance" role="img" aria-label="${hechas} de ${r.lecciones.length} lecciones"><i style="width:${(100 * hechas) / r.lecciones.length}%"></i></div>
    <p class="cuanto">${hechas} de ${r.lecciones.length} lecciones${min ? ` · unos ${min} min más` : ' · módulo completo'}</p>
    <ol>${r.lecciones.map(item).join('')}</ol>
    ${r.meta ? `<div class="meta"><b>Meta del módulo${meta?.hecho ? ' ✓' : ''}</b><p>${esc(r.meta.texto)}</p>${meta?.abierto ? `<a href="#/reto/${meta.id}">Ir a la meta</a>` : ''}</div>` : ''}
  </aside>`;
}

const codigoLineas = (codigo, activa, lang) => codigo.split('\n').map((l, i) => `<li class="${i + 1 === activa ? 'activa' : ''}"><code>${pintaCodigo(l, lang) || ' '}</code></li>`).join('');

// En inglés las líneas son frases: se oye lo que va antes de "#" (después viene la explicación).
const frasesDe = (codigo) => codigo.split('\n').map((l) => l.split('#')[0].trim()).filter(Boolean).join('. ').replace(/([.?!])\./g, '$1');

async function cargaRecorrido(id) {
  nav('home');
  try { return await api(`/api/recorrido/${encodeURIComponent(id)}?explorar=1`); } catch (e) {
    if (e instanceof SinSesion) throw e;
    if (e.status === 404) { window.paginaError(main); return null; }
    toast(e.message); location.hash = '#/'; return null;
  }
}

const cabecera = (r, paso) => `
  <div class="lec-cabecera">
    <div><nav class="crumbs" aria-label="Ruta"><a href="#/">Inicio</a><span aria-hidden="true">/</span><span>${esc(r.ruta)}</span><span aria-hidden="true">/</span><span>${esc(r.nivel)}</span></nav>
    <h1>${esc(r.corto)}</h1></div>
    ${rutaHtml(paso, r.id)}
  </div>`;

// ── La animación (el "video") ─────────────────────────────
// Cada capítulo escribe su código letra a letra y va diciendo los subtítulos; el reloj sale de cuánto hay que leer.
const LETRA = 0.03; // segundos por letra de código
const lectura = (texto) => Math.max(2.4, texto.length * 0.06);
const duracion = (cap) => Math.max(cap.codigo.length * LETRA, cap.subtitulos.reduce((s, x) => s + lectura(x), 0)) + 1;
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

function reproductor(caja, video, lang) {
  const ingles = lang === 'inglés';
  const largos = video.map(duracion);
  const inicios = largos.map((_, i) => largos.slice(0, i).reduce((s, x) => s + x, 0));
  const total = largos.reduce((s, x) => s + x, 0);
  const VELOCIDADES = [1, 1.5, 0.75];
  let t = 0, andando = false, vel = 0, cc = true, voz = false, antes = 0, dicho = '';
  // Con voz, el reloj no pasa al siguiente subtítulo hasta que ella termina: hablar tarda más de lo calculado.
  // `turno` descarta el aviso de una frase que ya se cortó; `limite` evita quedarse parado si nunca avisa.
  let hablando = false, turno = 0, limite = 0, arrastrando = false;
  caja.innerHTML = `
    <div class="escena">
      <pre><code class="codigo-anim"></code></pre>
      <p class="subtitulo" aria-live="polite"></p>
      <button type="button" class="play-grande" aria-label="Reproducir">▶</button>
    </div>
    <div class="mandos">
      <button type="button" data-m="play" aria-label="Reproducir o pausar">▶</button>
      <button type="button" data-m="repetir">Repetir capítulo</button>
      <span class="reloj">0:00</span>
      <input type="range" min="0" max="${total.toFixed(1)}" step="0.1" value="0" aria-label="Posición">
      <span>${mmss(total)}</span>
      <button type="button" data-m="cc" aria-pressed="true" title="Subtítulos">CC</button>
      ${'speechSynthesis' in window ? '<button type="button" data-m="voz" aria-pressed="false" title="Leer en voz alta">Voz</button>' : ''}
      <button type="button" data-m="vel" title="Velocidad">1x</button>
      ${ingles && 'speechSynthesis' in window ? '<button type="button" data-m="oir" title="Oír las frases en inglés">🔊 Oír en inglés</button>' : ''}
    </div>
    <div class="capitulos">${video.map((c, i) => `<button type="button" data-cap="${i}"><small>${mmss(inicios[i])}</small>${esc(c.titulo)}</button>`).join('')}</div>
    <details class="guion-clase"><summary>Transcripción y ejemplos</summary>
      ${video.map((c,i) => `<h3>${mmss(inicios[i])} · ${esc(c.titulo)}</h3><pre><code>${esc(c.codigo)}</code></pre><p>${esc(c.subtitulos.join(" "))}</p>`).join("")}
    </details>`;
  const q = (s) => caja.querySelector(s);
  const barra = q('input[type="range"]'), sub = q('.subtitulo'), codigo = q('.codigo-anim');

  function callar() {
    turno++; hablando = false; dicho = '';
    if (voz) silenciar();
  }
  function narrar(frase) {
    const mio = ++turno;
    dicho = frase; hablando = true;
    limite = performance.now() + ((lectura(frase) * 4) / VELOCIDADES[vel] + 5) * 1000;
    const listo = () => { if (mio === turno) hablando = false; };
    if (ingles) decirMezclado(frase, VELOCIDADES[vel], listo);
    else decir(frase, 'es', VELOCIDADES[vel], false, listo);
  }
  // El segundo en que cambia el subtítulo que se está mostrando en `t`.
  function finSubtitulo() {
    const i = Math.max(0, inicios.findLastIndex((x) => t >= x)), subs = video[i].subtitulos;
    let fin = inicios[i];
    for (let k = 0; k < subs.length - 1; k++) { fin += lectura(subs[k]); if (t < fin) return fin; }
    return inicios[i] + largos[i];
  }
  function pinta() {
    const i = Math.max(0, inicios.findLastIndex((x) => t >= x));
    const cap = video[i], local = t - inicios[i];
    const letras = reduceMotion() ? cap.codigo.length : Math.round(local / LETRA);
    codigo.innerHTML = pintaCodigo(cap.codigo.slice(0, letras), lang);
    let acumulado = 0, frase = cap.subtitulos[cap.subtitulos.length - 1];
    for (const s of cap.subtitulos) { acumulado += lectura(s); if (local < acumulado) { frase = s; break; } }
    if (sub.textContent !== frase) sub.textContent = frase;
    sub.hidden = !cc;
    if (voz && andando && !arrastrando && frase !== dicho) narrar(frase);
    barra.value = t; q('.reloj').textContent = mmss(t);
    caja.querySelectorAll('[data-cap]').forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
  }
  function para() { andando = false; q('[data-m="play"]').textContent = '▶'; q('.play-grande').hidden = false; callar(); }
  function cuadro(ahora) {
    if (!andando) return;
    if (!caja.isConnected) { para(); return; }
    let nuevo = Math.min(total, t + ((ahora - antes) / 1000) * VELOCIDADES[vel]); antes = ahora;
    if (hablando && ahora < limite) nuevo = Math.min(nuevo, finSubtitulo() - 0.01);
    t = Math.max(t, nuevo);
    pinta();
    if (t >= total) para(); else requestAnimationFrame(cuadro);
  }
  function sigue() {
    if (t >= total) t = 0;
    andando = true; dicho = ''; antes = performance.now();
    q('[data-m="play"]').textContent = '❚❚'; q('.play-grande').hidden = true;
    requestAnimationFrame(cuadro);
  }
  const alternar = () => (andando ? para() : sigue());
  q('.play-grande').addEventListener('click', sigue);
  q('[data-m="play"]').addEventListener('click', alternar);
  q('[data-m="cc"]').addEventListener('click', (e) => { cc = !cc; e.currentTarget.setAttribute('aria-pressed', String(cc)); pinta(); });
  q('[data-m="voz"]')?.addEventListener('click', (e) => { callar(); voz = !voz; e.currentTarget.setAttribute('aria-pressed', String(voz)); pinta(); });
  q('[data-m="vel"]').addEventListener('click', (e) => { vel = (vel + 1) % VELOCIDADES.length; e.currentTarget.textContent = `${VELOCIDADES[vel]}x`; callar(); pinta(); });
  q('[data-m="oir"]')?.addEventListener('click', () => {
    para();
    speak(frasesDe(video[Math.max(0, inicios.findLastIndex((x) => t >= x))].codigo), 0.9 * VELOCIDADES[vel]);
  });
  barra.addEventListener('input', () => { arrastrando = true; callar(); t = Number(barra.value); pinta(); });
  barra.addEventListener('change', () => { arrastrando = false; pinta(); });
  function irAlCapitulo(i) {
    callar();
    t = inicios[i];
    pinta();
    if (!andando) sigue();
  }
  q('[data-m="repetir"]').addEventListener('click', () => irAlCapitulo(inicios.findLastIndex(x => t >= x)));
  caja.querySelectorAll('[data-cap]').forEach(b => b.addEventListener('click', () => irAlCapitulo(Number(b.dataset.cap))));
  addEventListener('hashchange', para, { once: true });
  pinta();
  return { desdeElPrincipio: () => { t = 0; pinta(); sigue(); } };
}

// ── Aprende: Mira y Entiende ──────────────────────────────
async function aprendePage(id) {
  const r = await cargaRecorrido(id);
  if (!r) return;
  document.title = `${r.corto} · Forja de código`;
  const tz = r.traza, esPython = r.lang === 'python' && !tz.pasos[0]?.nota, esIngles = r.lang === 'inglés';
  const titulo = tz.titulo || (esIngles ? 'Desmonta la frase, paso a paso' : 'Míralo funcionar, paso a paso');
  const ayuda = tz.ayuda || (esPython ? 'Avanza y mira qué hace Python en cada línea.' : 'Avanza y mira qué pasa en cada línea.');
  const rotulo = tz.rotulo || (esPython ? 'Memoria' : esIngles ? 'Piezas' : 'Qué va pasando');
  main.innerHTML = `${cabecera(r, 'mira')}
    <div class="leccion">
      ${caminoHtml(r)}
      <div class="lec-cuerpo">
        <section class="tarjeta video" id="video" aria-label="Mira"></section>
        <section class="tarjeta" id="pasos" aria-labelledby="h-pasos">
          <div class="pasos-cab">
            <div><h2 id="h-pasos">${esc(titulo)}</h2><p>${esc(ayuda)}</p></div>
            <div class="flechas"><button type="button" class="btn" data-d="-1" aria-label="Paso anterior">‹</button><span id="pasoN"></span><button type="button" class="btn" data-d="1" aria-label="Paso siguiente">›</button></div>
          </div>
          <div class="pasos-cuerpo">
            <ol class="lineas" id="lineas" tabindex="0" aria-label="Código, línea a línea"></ol>
            <div><p class="nota" id="nota" aria-live="polite"></p><h3 class="rotulo">${esc(rotulo)}</h3><div id="memoria"></div></div>
          </div>
        </section>
        <section class="tarjeta" aria-labelledby="h-quiz">
          <h2 id="h-quiz">¿Lo entendiste? Una pregunta rápida</h2>
          <p>${prose(r.quiz.pregunta).replace(/^<p>|<\/p>$/g, '')}</p>
          <div class="opciones">${r.quiz.opciones.map((o, i) => `<button type="button" data-o="${i}"><code>${esc(o)}</code></button>`).join('')}</div>
          <p class="porque" id="porque" aria-live="polite"></p>
        </section>
        <div class="lec-pie">
          <a href="#/reto/${r.id}" class="saltar" id="saltar">Ya lo sé: ir directo a la misión</a>
          <button type="button" class="enlace" id="otra">Ver la animación otra vez</button>
          <a class="btn primary" href="#/practica/${r.id}">Ya lo entendí, a practicar →</a>
        </div>
      </div>
    </div>`;

  const video = reproductor($('#video'), r.video, r.lang);
  $('#otra').addEventListener('click', () => { $('#video').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' }); video.desdeElPrincipio(); });
  $('#saltar').addEventListener('click', () => marcaLocal(`${r.id}:visto`, '1'));
  $('.lec-pie .btn').addEventListener('click', () => marcaLocal(`${r.id}:visto`, '1'));

  const pasos = r.traza.pasos;
  let n = 0;
  const pintaPaso = () => {
    const p = pasos[n];
    $('#pasoN').textContent = `Paso ${n + 1} de ${pasos.length}`;
    $('#lineas').innerHTML = codigoLineas(r.traza.codigo, p.l, r.lang);
    $('#nota').textContent = p.nota || r.traza.notas?.[p.l ?? 'fin'] || '';
    $('#memoria').innerHTML = (p.m.length ? `<ul class="memoria">${p.m.map(([k, v]) => `<li><code>${esc(k)}</code><code>${esc(v)}</code></li>`).join('')}</ul>` : `<p class="vacia">${esPython ? 'Todavía vacía.' : 'Todavía nada.'}</p>`)
      + (p.s ? `<h3 class="rotulo">En pantalla</h3><pre class="pantalla">${esc(p.s)}</pre>` : '');
    $('[data-d="-1"]').disabled = n === 0;
    $('[data-d="1"]').disabled = n === pasos.length - 1;
  };
  document.querySelectorAll('[data-d]').forEach((b) => b.addEventListener('click', () => {
    n = Math.min(pasos.length - 1, Math.max(0, n + Number(b.dataset.d))); pintaPaso();
  }));
  pintaPaso();

  document.querySelectorAll('[data-o]').forEach((b) => b.addEventListener('click', () => {
    const i = Number(b.dataset.o), bien = i === r.quiz.correcta;
    b.classList.add(bien ? 'bien' : 'mal');
    $('#porque').className = `porque ${bien ? 'bien' : 'mal'}`;
    $('#porque').textContent = `${bien ? '✓' : '✗'} ${r.quiz.porque[i]}`;
  }));

  // La barra de arriba pasa de "Mira" a "Entiende" cuando llegas al paso a paso.
  const marcaPaso = new IntersectionObserver(([e]) => {
    const activo = e.isIntersecting || e.boundingClientRect.top < 0 ? 'entiende' : 'mira';
    document.querySelectorAll('.ruta a').forEach((a) => (a.dataset.r === activo ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')));
  }, { rootMargin: '0px 0px -55% 0px' });
  marcaPaso.observe($('#pasos'));
}

// ── Practica guiado: un problema parecido, con huecos ─────
// En código los espacios no cuentan; en inglés sí separan palabras, pero no cuentan mayúsculas ni el punto final.
const sinAdornos = (s, lang) => (lang === 'inglés'
  ? s.toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?]+\s*$/, '').replace(/\s+/g, ' ').trim()
  : s.replace(/\s+/g, '').replace(/'/g, '"'));

async function practicaPage(id) {
  const r = await cargaRecorrido(id);
  if (!r) return;
  document.title = `Practica: ${r.corto} · Forja de código`;
  const g = r.guiado;
  let i = 0;
  const codigo = esc(g.codigo).replace(/___/g, () => {
    const k = i++;
    return `<input class="hueco" data-h="${k}" size="${Math.max(3, g.huecos[k].ok[0].length + 1)}" aria-label="Hueco ${k + 1}" autocomplete="off" autocapitalize="off" spellcheck="false">`;
  });
  main.innerHTML = `${cabecera(r, 'practica')}
    <div class="leccion">
      ${caminoHtml(r)}
      <div class="lec-cuerpo">
        <section class="tarjeta" aria-labelledby="h-guiado">
          <h2 id="h-guiado">Practica guiado</h2>
          <p>${prose(g.enunciado).replace(/^<p>|<\/p>$/g, '')}</p>
          <form id="guiado">
            <pre class="con-huecos"><code>${codigo}</code></pre>
            <ul class="pistas-huecos" id="ayudas" aria-live="polite"></ul>
            <button class="btn primary" type="submit">Comprobar</button>
            <button class="btn fantasma" type="button" id="ver" hidden>Enséñame la respuesta</button>
          </form>
        </section>
        <div class="lec-pie">
          <a class="saltar" href="#/aprende/${r.id}">← Volver a la explicación</a>
          <a class="btn" href="#/reto/${r.id}" id="aMision">Ir a la misión →</a>
        </div>
      </div>
    </div>`;
  const campos = [...document.querySelectorAll('.hueco')];
  let fallos = 0;
  $('#aMision').addEventListener('click', () => marcaLocal(`${r.id}:visto`, '1'));
  $('#guiado').addEventListener('submit', (e) => {
    e.preventDefault();
    const ayudas = [];
    campos.forEach((c, k) => {
      const bien = g.huecos[k].ok.some((x) => sinAdornos(x, r.lang) === sinAdornos(c.value, r.lang));
      c.classList.toggle('bien', bien); c.classList.toggle('mal', !bien);
      if (!bien) ayudas.push(`Hueco ${k + 1}: ${g.huecos[k].pista}`);
    });
    if (ayudas.length) {
      fallos += 1;
      $('#ayudas').innerHTML = ayudas.map((a) => `<li>${esc(a)}</li>`).join('');
      $('#ver').hidden = fallos < 2;
      return;
    }
    $('#ayudas').innerHTML = '<li class="bien">✓ ¡Eso es! Ahora tú solo: ve a la misión.</li>';
    marcaLocal(`${r.id}:visto`, '1');
    $('#aMision').classList.add('primary');
  });
  $('#ver').addEventListener('click', () => { campos.forEach((c, k) => { c.value = g.huecos[k].ok[0]; c.classList.remove('mal'); }); });
}
