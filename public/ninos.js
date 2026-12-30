// Inglés para niños: el mapa, las tarjetas, los cuentos animados y los minijuegos.
// Usa las ayudas de app.js y lessons-ui.js (main, esc, api, speak, escucharFrase…).

const JUEGOS_NINOS = {
  toca: { nombre: 'Escucha y toca', dibujo: '👂', texto: 'Oye la palabra y toca su dibujo.' },
  parejas: { nombre: 'Parejas', dibujo: '🧩', texto: 'Une cada dibujo con su palabra.' },
  arma: { nombre: 'Arma la palabra', dibujo: '🔤', texto: 'Pon las letras en orden.' },
  dilo: { nombre: 'Dilo tú', dibujo: '🎤', texto: 'Dilo en voz alta.' },
};
let ninosDatos = null;

const barajar = (lista) => {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const dib = (d, cls = '') => `<span class="ndib ${cls}" aria-hidden="true">${d}</span>`;
const pintaEstrellas = (n, de = 3) => `<span class="nestrellas" role="img" aria-label="${n} de ${de} estrellas">${'★'.repeat(n)}<i>${'★'.repeat(de - n)}</i></span>`;
const totalEstrellas = (m) => Object.values(m.estrellas).reduce((s, n) => s + n, 0);
const oir = (texto, rate = 0.9) => speak(texto, rate);
const temblar = (el) => { el.classList.remove('temblor'); void el.offsetWidth; el.classList.add('temblor'); };

async function ninosPage([id, juego]) {
  nav('ninos');
  document.title = 'Inglés para niños · Forja';
  window.speechSynthesis?.cancel();
  ninosDatos = await api('/api/ninos');
  if (id === 'repaso') return repasoNinos();
  const m = ninosDatos.mundos.find((x) => x.id === id);
  if (id && !m) return window.paginaError(main);
  if (!m) return mapaNinos();
  if (juego === 'cuento') return cuentoNinos(m);
  if (juego === 'toca') return juegoToca(m, barajar(m.palabras), m.palabras, m.id);
  if (juego === 'parejas') return juegoParejas(m);
  if (juego === 'arma') return juegoArma(m);
  if (juego === 'dilo') return juegoDilo(m);
  return mundoNinos(m);
}

// ── El mapa ───────────────────────────────────────────────
const mapaNinos = () => mapaMundos(ninosDatos, {
  base: '#/ninos', titulo: 'El mapa del inglés', saludo: '¡Hola! Soy Chispa. Visita los mundos, mira sus cuentos y gana estrellas.',
  cosa: 'palabra', tema: (m) => m.en,
});

// Dibuja un mapa con sus mundos. También lo usa la aventura del código (aventura.js).
function mapaMundos(datos, { base, titulo, saludo, cosa, tema }) {
  const { mundos, repaso } = datos;
  const max = datos.juegos.length * 3;
  const X = [24, 50, 76, 50];
  const punto = (i) => ({ x: X[i % X.length], y: 100 + i * 150 });
  const alto = punto(mundos.length - 1).y + 110;
  const camino = mundos.map((_, i) => {
    const p = punto(i);
    if (!i) return `M ${p.x} ${p.y}`;
    const a = punto(i - 1);
    return `C ${a.x} ${a.y + 75} ${p.x} ${p.y - 75} ${p.x} ${p.y}`;
  }).join(' ');
  // "Sigue aquí": el primer mundo al que le queda algún juego sin jugar.
  const sigue = mundos.findIndex((m) => Object.keys(m.estrellas).length < datos.juegos.length);
  const total = mundos.reduce((s, m) => s + totalEstrellas(m), 0);
  const adornos = ['🌳', '☁️', '🌷', '⛵', '🦋', '🌈', '🌲', '🎈', '⭐'];
  main.innerHTML = `<div class="ninos">
    <header class="ncab">
      <div class="nchispa">${chispa(true)}</div>
      <div><h1>${titulo}</h1><p>${saludo}</p></div>
      <p class="ntotal" aria-label="${total} estrellas ganadas">★ ${total}<small>de ${mundos.length * max}</small></p>
    </header>
    ${repaso.length ? `<a class="nrepaso" href="${base}/repaso">${dib('🔁')}<span><b>Repasa ${repaso.length} ${cosa}${repaso.length === 1 ? '' : 's'}</b><small>Para que no se te olviden</small></span></a>` : ''}
    <div class="nmapa" style="height:${alto}px">
      <svg viewBox="0 0 100 ${alto}" preserveAspectRatio="none" aria-hidden="true"><path d="${camino}"/></svg>
      ${adornos.map((a, i) => `<span class="nadorno" aria-hidden="true" style="left:${i % 2 ? 6 : 88}%;top:${120 + i * 150}px;animation-delay:${i * -0.7}s">${a}</span>`).join('')}
      ${mundos.map((m, i) => `<a class="nisla ${i === sigue ? 'sigue' : ''}" href="${base}/${m.id}" style="left:${punto(i).x}%;top:${punto(i).y}px;--c:${m.color}">
        ${i === sigue ? '<em>¡Sigue aquí!</em>' : ''}
        <span class="ncirculo">${dib(m.dibujo)}</span>
        <b>${esc(m.nombre)}</b>
        <small>${esc(tema(m))} · ★ ${totalEstrellas(m)}/${max}</small>
      </a>`).join('')}
    </div>
  </div>`;
}

const volver = (href, texto) => `<a class="nvolver" href="${href}">← ${texto}</a>`;

// ── Un mundo: cuento, palabras y juegos ───────────────────
function mundoNinos(m) {
  main.innerHTML = `<div class="ninos" style="--c:${m.color}">
    ${volver('#/ninos', 'Mapa')}
    <header class="ncab">${dib(m.dibujo, 'grande')}<div><h1>${esc(m.nombre)}</h1><p>1. Mira el cuento. 2. Toca las tarjetas para oírlas. 3. ¡Juega!</p></div></header>
    <a class="ncuento-btn" href="#/ninos/${m.id}/cuento">${dib('🎬')}<span><b>Mira el cuento</b><small>Un video corto con estas palabras</small></span></a>
    <h2>Palabras</h2>
    <ul class="ntarjetas">${m.palabras.map((p, i) => `<li><button type="button" data-i="${i}">
      ${dib(p.dibujo)}<b lang="en">${esc(p.en)}</b><small>${esc(p.es)}</small></button></li>`).join('')}</ul>
    <p class="nfrase" role="status" aria-live="polite">Toca una tarjeta y oirás la palabra y una frase.</p>
    <h2>Juegos</h2>
    <div class="njuegos">${ninosDatos.juegos.map((j) => `<a href="#/ninos/${m.id}/${j}">
      ${dib(JUEGOS_NINOS[j].dibujo)}<b>${JUEGOS_NINOS[j].nombre}</b><small>${JUEGOS_NINOS[j].texto}</small>${pintaEstrellas(m.estrellas[j] || 0)}</a>`).join('')}</div>
  </div>`;
  $('.ntarjetas').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const p = m.palabras[b.dataset.i];
    oir(`${p.en}. ${p.frase}`, 0.85);
    $('.nfrase').innerHTML = `${p.dibujo} <span lang="en">${esc(p.frase)}</span>`;
  });
}

// ── El cuento animado ─────────────────────────────────────
function cuentoNinos(m) {
  let i = 0, reloj = null, voz = true;
  main.innerHTML = `<div class="ninos" style="--c:${m.color}">
    ${volver(`#/ninos/${m.id}`, esc(m.nombre))}
    <h1 class="sr">Cuento: ${esc(m.nombre)}</h1>
    <div class="ncine"><div class="nescena" aria-live="polite"></div>
      <div class="nmandos">
        <button class="btn" type="button" data-a="antes" aria-label="Escena anterior">⏮</button>
        <button class="btn primary" type="button" data-a="ver">▶ Ver el cuento</button>
        <button class="btn" type="button" data-a="despues" aria-label="Escena siguiente">⏭</button>
        <button class="btn" type="button" data-a="oir">🔊 Otra vez</button>
        <button class="btn" type="button" data-a="es" aria-pressed="false">Español</button>
      </div>
    </div></div>`;
  const caja = $('.ncine'), escena = $('.nescena');
  const pinta = () => {
    const e = m.cuento[i];
    const dibujos = [...new Intl.Segmenter().segment(e.dibujo)].map((s) => s.segment);
    escena.innerHTML = `<div class="ndibujos">${dibujos.map((d, n) => `<span aria-hidden="true" style="animation-delay:${n * 0.25}s">${d}</span>`).join('')}</div>
      <p class="nen" lang="en">${e.en.split(' ').map((w, n) => `<span style="animation-delay:${0.3 + n * 0.18}s">${esc(w)}</span>`).join(' ')}</p>
      <p class="nes">${esc(e.es)}</p>
      <p class="npaso">${i + 1} de ${m.cuento.length}</p>`;
    if (voz) oir(e.en, 0.85);
  };
  const para = () => { clearTimeout(reloj); reloj = null; $('[data-a="ver"]', caja).textContent = '▶ Ver el cuento'; };
  const avanza = () => {
    // Si te fuiste a otra página, el cuento se calla.
    if (!escena.isConnected) return;
    if (i === m.cuento.length - 1) { para(); return; }
    i++; pinta();
    reloj = setTimeout(avanza, 4800);
  };
  caja.addEventListener('click', (ev) => {
    const a = ev.target.closest('button')?.dataset.a;
    if (!a) return;
    if (a === 'ver') {
      if (reloj) { para(); return; }
      if (i === m.cuento.length - 1) i = 0;
      pinta(); reloj = setTimeout(avanza, 4800);
      $('[data-a="ver"]', caja).textContent = '⏸ Pausa';
    } else if (a === 'oir') oir(m.cuento[i].en, 0.7);
    else if (a === 'es') { const si = caja.classList.toggle('con-es'); ev.target.closest('button').setAttribute('aria-pressed', String(si)); }
    else { para(); i = Math.max(0, Math.min(m.cuento.length - 1, i + (a === 'antes' ? -1 : 1))); pinta(); }
  });
  voz = false; pinta(); voz = true; // la primera escena no habla sola: el navegador pide un clic antes
}

// ── Marco común de los minijuegos ─────────────────────────
function marco(m, juego, atras, juegos = JUEGOS_NINOS) {
  const j = juegos[juego];
  main.innerHTML = `<div class="ninos" style="--c:${m.color}">
    ${volver(atras, esc(m.nombre))}
    <header class="ncab">${dib(j.dibujo, 'grande')}<div><h1>${j.nombre}</h1><p>${j.texto}</p></div></header>
    <div class="nbarra" role="progressbar" aria-label="Avance del juego" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
    <div class="ntablero"></div>
  </div>`;
  const tablero = $('.ntablero'), barra = $('.nbarra');
  const avance = (hechas, total) => {
    barra.setAttribute('aria-valuenow', Math.round((hechas / total) * 100));
    $('i', barra).style.transform = `scaleX(${hechas / total})`;
  };
  avance(0, 1);
  return { tablero, avance };
}

// Guarda la partida y enseña el premio. `mapa` dice dónde se guarda y cómo se celebra.
const MAPA_NINOS = { ruta: '/api/ninos/partida', cosa: 'palabra', ingles: true };
async function terminar(tablero, { mundo, juego, aciertos, fallos }, atras, repetir, mapa = MAPA_NINOS) {
  if (!tablero.isConnected) return;
  let estrellas = null, error = '';
  try { ({ estrellas } = await postJson(mapa.ruta, { mundo, juego, aciertos: [...aciertos], fallos: [...fallos] })); } catch (e) {
    if (e instanceof SinSesion) { authPage(); return; }
    error = e.message;
  }
  if (!tablero.isConnected) return;
  const perfecto = !fallos.size;
  tablero.innerHTML = `<div class="npremio">
    <div class="nchispa grande">${chispa(true)}</div>
    <h2>${perfecto ? '¡Perfecto!' : '¡Muy bien!'}${mapa.ingles ? ` <span lang="en">${perfecto ? 'Awesome!' : 'Good job!'}</span>` : ''}</h2>
    ${estrellas ? `<p class="nganadas">${pintaEstrellas(estrellas)}</p>` : ''}
    <p>${error ? `No se pudo guardar: ${esc(error)}` : fallos.size ? `Vamos a repasar ${fallos.size} ${mapa.cosa}${fallos.size === 1 ? '' : 's'}.` : 'No fallaste ninguna.'}</p>
    <div class="nmandos">${repetir ? '<button class="btn" type="button" data-a="otra">Jugar otra vez</button>' : ''}<a class="btn primary" href="${atras}">Seguir</a></div>
  </div>`;
  $('[data-a="otra"]', tablero)?.addEventListener('click', repetir);
  if (!error) { confetti(); if (mapa.ingles) oir(perfecto ? 'Awesome!' : 'Good job!'); }
}

// ── Escucha y toca (también es el repaso) ─────────────────
function juegoToca(m, preguntas, opciones, mundo) {
  const atras = mundo === 'repaso' ? '#/ninos' : `#/ninos/${m.id}`;
  const { tablero, avance } = marco(m, 'toca', atras);
  const aciertos = new Set(), fallos = new Set();
  let i = 0, ocupado = false;
  const ronda = (hablar) => {
    const p = preguntas[i];
    const otras = barajar(opciones.filter((o) => o.id !== p.id && o.dibujo !== p.dibujo)).slice(0, 3);
    ocupado = false;
    tablero.innerHTML = `<button class="noir" type="button" data-oir>🔊 <span lang="en">${esc(p.en)}</span></button>
      <div class="nopciones">${barajar([p, ...otras]).map((o) => `<button type="button" data-id="${o.id}" aria-label="${esc(o.es)}">${dib(o.dibujo)}</button>`).join('')}</div>
      <p class="naviso" role="status" aria-live="polite"></p>`;
    if (hablar) oir(p.en);
  };
  tablero.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || i >= preguntas.length) return;
    const p = preguntas[i];
    if (b.hasAttribute('data-oir')) { oir(p.en, 0.6); return; }
    if (!b.dataset.id || ocupado) return;
    if (b.dataset.id !== p.id) {
      fallos.add(p.id); temblar(b); b.classList.add('mal');
      $('.naviso', tablero).textContent = 'Casi. Escucha otra vez.';
      oir(p.en, 0.6);
      return;
    }
    ocupado = true; aciertos.add(p.id); b.classList.add('bien');
    $('.naviso', tablero).textContent = `¡Sí! ${p.en} es ${p.es}.`;
    avance(++i, preguntas.length);
    setTimeout(() => {
      if (!tablero.isConnected) return;
      if (i < preguntas.length) ronda(true);
      else terminar(tablero, { mundo, juego: 'toca', aciertos, fallos }, atras, mundo === 'repaso' ? null : () => ninosPage([m.id, 'toca']));
    }, 1100);
  });
  ronda(false);
}

function repasoNinos() {
  const todas = ninosDatos.mundos.flatMap((m) => m.palabras);
  const ids = new Set(ninosDatos.repaso);
  const preguntas = barajar(todas.filter((p) => ids.has(p.id))).slice(0, 10);
  if (!preguntas.length) return mapaNinos();
  return juegoToca({ id: 'repaso', nombre: 'Mapa', color: '#FBBF24' }, preguntas, todas, 'repaso');
}

// ── Parejas ───────────────────────────────────────────────
const PAREJAS_NINOS = {
  piezas: (m) => m.palabras, base: '#/ninos', repetir: (m) => ninosPage([m.id, 'parejas']), alAbrir: (p) => oir(p.en),
  dibujo: (p) => dib(p.dibujo), palabra: (p) => `<b lang="en">${esc(p.en)}</b>`, nombreDibujo: (p) => p.es, nombrePalabra: (p) => p.en,
};
function juegoParejas(m, c = PAREJAS_NINOS) {
  const atras = `${c.base}/${m.id}`;
  const { tablero, avance } = marco(m, 'parejas', atras, c.juegos);
  const elegidas = barajar(c.piezas(m)).slice(0, 6);
  const cartas = barajar(elegidas.flatMap((p) => [{ p, tipo: 'dibujo' }, { p, tipo: 'palabra' }]));
  const aciertos = new Set(), fallos = new Set(), vistas = new Set();
  let primera = null, bloqueado = false;
  tablero.innerHTML = `<div class="ncartas">${cartas.map((_, n) => `<button type="button" data-n="${n}" aria-label="Carta ${n + 1}, tapada">❓</button>`).join('')}</div>`;
  const tapar = (b) => { b.classList.remove('abierta'); b.innerHTML = '❓'; b.setAttribute('aria-label', `Carta ${+b.dataset.n + 1}, tapada`); };
  tablero.addEventListener('click', (e) => {
    const b = e.target.closest('.ncartas button');
    if (!b || bloqueado || b.classList.contains('abierta')) return;
    const carta = cartas[b.dataset.n];
    b.classList.add('abierta');
    b.innerHTML = c[carta.tipo](carta.p);
    b.setAttribute('aria-label', carta.tipo === 'dibujo' ? c.nombreDibujo(carta.p) : c.nombrePalabra(carta.p));
    c.alAbrir(carta.p);
    if (!primera) { primera = b; return; }
    const a = cartas[primera.dataset.n];
    const pareja = cartas.findIndex((x) => x.p.id === a.p.id && x !== a);
    if (a.p.id === carta.p.id) {
      aciertos.add(carta.p.id);
      [primera, b].forEach((x) => x.classList.add('bien'));
      primera = null;
      avance(aciertos.size, elegidas.length);
      if (aciertos.size === elegidas.length) {
        bloqueado = true;
        setTimeout(() => terminar(tablero, { mundo: m.id, juego: 'parejas', aciertos, fallos }, atras, () => c.repetir(m), c.mapa), 900);
      }
    } else {
      // Fallar a ciegas es parte del juego: solo cuenta si ya habías visto dónde estaba su pareja.
      if (vistas.has(pareja)) fallos.add(a.p.id);
      bloqueado = true;
      const una = primera;
      primera = null;
      setTimeout(() => { tapar(una); tapar(b); bloqueado = false; }, 1200);
    }
    vistas.add(cartas.indexOf(a)); vistas.add(cartas.indexOf(carta));
  });
}

// ── Arma la palabra ───────────────────────────────────────
function juegoArma(m) {
  const atras = `#/ninos/${m.id}`;
  const { tablero, avance } = marco(m, 'arma', atras);
  const preguntas = barajar(m.palabras).slice(0, 6);
  const aciertos = new Set(), fallos = new Set();
  let i = 0, puestas = 0;
  const ronda = () => {
    const p = preguntas[i];
    let letras = barajar([...p.en]);
    if (letras.join('') === p.en) letras = letras.reverse();
    puestas = 0;
    tablero.innerHTML = `${dib(p.dibujo, 'enorme')}
      <p class="nes-palabra">${esc(p.es)} <button class="btn mini" type="button" data-oir>🔊 Oír</button></p>
      <p class="nhuecos" aria-live="polite">${[...p.en].map(() => '<span></span>').join('')}</p>
      <div class="nletras">${letras.map((l) => `<button type="button" data-l="${l}">${l}</button>`).join('')}</div>`;
  };
  tablero.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b || i >= preguntas.length) return;
    const p = preguntas[i];
    if (b.hasAttribute('data-oir')) { oir(p.en, 0.6); return; }
    if (!b.dataset.l || puestas >= p.en.length) return;
    if (b.dataset.l !== p.en[puestas]) { fallos.add(p.id); temblar(b); return; }
    $('.nhuecos', tablero).children[puestas++].textContent = b.dataset.l;
    b.disabled = true;
    if (puestas < p.en.length) return;
    aciertos.add(p.id); oir(p.en);
    avance(++i, preguntas.length);
    setTimeout(() => {
      if (!tablero.isConnected) return;
      if (i < preguntas.length) ronda();
      else terminar(tablero, { mundo: m.id, juego: 'arma', aciertos, fallos }, atras, () => ninosPage([m.id, 'arma']));
    }, 1200);
  });
  ronda();
}

// ── Dilo tú ───────────────────────────────────────────────
function juegoDilo(m) {
  const atras = `#/ninos/${m.id}`;
  const { tablero, avance } = marco(m, 'dilo', atras);
  if (!Reconocedor) {
    tablero.innerHTML = '<div class="npremio"><p>Este navegador no puede escucharte. Abre Forja en Chrome o Edge para jugar a este.</p></div>';
    return;
  }
  const preguntas = barajar(m.palabras).slice(0, 5);
  const aciertos = new Set(), fallos = new Set();
  let i = 0, ocupado = false;
  const ronda = () => {
    const p = preguntas[i];
    ocupado = false;
    tablero.innerHTML = `${dib(p.dibujo, 'enorme')}
      <p class="ngrande" lang="en">${esc(p.en)}</p>
      <div class="nmandos"><button class="btn" type="button" data-a="oir">🔊 Oír</button>
        <button class="btn primary" type="button" data-a="decir">🎤 Decirlo</button>
        <button class="btn" type="button" data-a="saltar">Saltar</button></div>
      <p class="naviso" role="status" aria-live="polite"></p>
      <p class="nnota">Pide ayuda a un adulto para permitir el micrófono. Tu voz la procesa el servicio de voz del navegador.</p>`;
  };
  const siguiente = () => {
    avance(++i, preguntas.length);
    if (i < preguntas.length) ronda();
    else terminar(tablero, { mundo: m.id, juego: 'dilo', aciertos, fallos }, atras, () => ninosPage([m.id, 'dilo']));
  };
  tablero.addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    const a = b?.dataset.a;
    if (!a || i >= preguntas.length || ocupado) return;
    const p = preguntas[i];
    if (a === 'oir') { oir(p.en, 0.6); return; }
    if (a === 'saltar') { fallos.add(p.id); siguiente(); return; }
    if (a !== 'decir') return;
    ocupado = true; b.textContent = 'Te escucho…';
    let aviso = '', bien = false;
    try {
      const dicho = await escucharFrase();
      bien = compararDicho(p.en, dicho).nota === 100;
      aviso = bien ? '¡Te entendí! 🎉' : `Entendí «${dicho || '…'}». Óyela y prueba otra vez.`;
    } catch (err) { aviso = err.message; }
    if (!tablero.isConnected) return;
    b.textContent = '🎤 Decirlo';
    $('.naviso', tablero).textContent = aviso;
    if (!bien) { ocupado = false; return; }
    aciertos.add(p.id);
    setTimeout(() => { if (tablero.isConnected) siguiente(); }, 1100);
  });
  ronda();
}
