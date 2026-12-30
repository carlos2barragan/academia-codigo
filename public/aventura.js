// La aventura del código: un mapa como el del inglés, para aprender a programar jugando.
// Usa el mapa, las parejas y los premios de ninos.js, y las ayudas de app.js.

const JUEGOS_AVENTURA = {
  toca: { nombre: '¿Qué hace?', dibujo: '🔎', texto: 'Mira el código y elige qué hace.' },
  parejas: { nombre: 'Parejas', dibujo: '🧩', texto: 'Une cada código con su dibujo.' },
  arma: { nombre: 'Arma la línea', dibujo: '🧱', texto: 'Pon los trozos de código en orden.' },
  sale: { nombre: '¿Qué sale?', dibujo: '🔮', texto: 'Adivina lo que mostrará el programa.' },
};
const MAPA_AVENTURA = { ruta: '/api/aventura/partida', cosa: 'pieza' };
const LENGUAJE_AVENTURA = { python: 'Python', javascript: 'JavaScript', sql: 'SQL' };
let aventuraDatos = null;

const codigoPieza = (codigo) => `<code class="acodigo">${esc(codigo)}</code>`;
const baseAventura = (m) => (m.id === 'repaso' ? '#/aventura' : `#/aventura/${m.id}`);

async function aventuraPage([id, juego]) {
  nav('aventura');
  document.title = 'La aventura del código · Forja';
  window.speechSynthesis?.cancel();
  if (id === 'llama') return llamaPage(juego);
  aventuraDatos = await api('/api/aventura');
  if (id === 'repaso') return repasoAventura();
  const m = aventuraDatos.mundos.find((x) => x.id === id);
  if (id && !m) return window.paginaError(main);
  if (!m) {
    mapaMundos(aventuraDatos, {
      base: '#/aventura', titulo: 'La aventura del código', cosa: 'pieza',
      saludo: '¡Hola! Soy Chispa. Mira cómo funciona cada programa, juega y gana estrellas.',
      tema: (x) => x.tema,
    });
    $('.nmapa').insertAdjacentHTML('beforebegin', `<a class="ncuento-btn" href="#/aventura/llama"><span class="nchispa">${chispa(true)}</span><span><b>Mueve la llama</b><small>Escribe código y guíala por el laberinto</small></span></a>`);
    return;
  }
  if (juego === 'animacion') return animacionAventura(m);
  if (juego === 'toca') return juegoQueHace(m, barajar(m.piezas), m.piezas);
  if (juego === 'parejas') return juegoParejas(m, PAREJAS_AVENTURA);
  if (juego === 'arma') return juegoArmaLinea(m);
  if (juego === 'sale') return juegoQueSale(m);
  return mundoAventura(m);
}

const PAREJAS_AVENTURA = {
  piezas: (m) => m.piezas, base: '#/aventura', juegos: JUEGOS_AVENTURA, mapa: MAPA_AVENTURA,
  repetir: (m) => aventuraPage([m.id, 'parejas']), alAbrir: () => {},
  dibujo: (p) => `${dib(p.dibujo)}<small>${esc(p.hace)}</small>`, palabra: (p) => codigoPieza(p.codigo),
  nombreDibujo: (p) => p.hace, nombrePalabra: (p) => p.codigo,
};

// ── Un mundo ──────────────────────────────────────────────
function mundoAventura(m) {
  // El reto solo se ofrece si ya está abierto en su camino.
  const reto = state.tracks.flatMap((t) => t.challenges).find((c) => c.id === m.enlaces.reto && c.status !== 'locked');
  main.innerHTML = `<div class="ninos aventura" style="--c:${m.color}">
    ${volver('#/aventura', 'Mapa')}
    <header class="ncab">${dib(m.dibujo, 'grande')}<div><h1>${esc(m.nombre)}</h1><p>${esc(m.tema)}${m.lang === 'sql' || m.lang === 'javascript' ? '' : ` en ${LENGUAJE_AVENTURA[m.lang]}`}. Mira la animación, toca las piezas y juega.</p></div></header>
    <a class="ncuento-btn" href="#/aventura/${m.id}/animacion">${dib('🎬')}<span><b>${esc(m.animacion.titulo)}</b><small>Mira un programa funcionando, línea a línea</small></span></a>
    <h2>Piezas de código</h2>
    <ul class="ntarjetas apiezas">${m.piezas.map((p, i) => `<li><button type="button" data-i="${i}">${dib(p.dibujo)}${codigoPieza(p.codigo)}<small>${esc(p.hace)}</small></button></li>`).join('')}</ul>
    <p class="nfrase" role="status" aria-live="polite">Toca una pieza para saber más.</p>
    <h2>Juegos</h2>
    <div class="njuegos">${aventuraDatos.juegos.map((j) => `<a href="#/aventura/${m.id}/${j}">
      ${dib(JUEGOS_AVENTURA[j].dibujo)}<b>${JUEGOS_AVENTURA[j].nombre}</b><small>${JUEGOS_AVENTURA[j].texto}</small>${pintaEstrellas(m.estrellas[j] || 0)}</a>`).join('')}</div>
    <h2>Ahora, de verdad</h2>
    <div class="nmandos"><a class="btn" href="#/leccion/${m.enlaces.leccion}">Leer la lección</a>${reto ? `<a class="btn primary" href="#/reto/${reto.id}">Escribir código en un reto</a>` : ''}</div>
  </div>`;
  $('.apiezas').addEventListener('click', (e) => {
    const p = m.piezas[e.target.closest('button')?.dataset.i];
    if (p) $('.nfrase').textContent = `${p.dibujo} ${p.explica}`;
  });
}

// ── La animación: el programa se ejecuta línea a línea ────
function animacionAventura(m) {
  const { codigo, pasos } = m.animacion;
  let i = 0, reloj = null, voz = true;
  main.innerHTML = `<div class="ninos aventura" style="--c:${m.color}">
    ${volver(`#/aventura/${m.id}`, esc(m.nombre))}
    <h1 class="atitulo">${esc(m.animacion.titulo)}</h1>
    <div class="ncine">
      <div class="aescena">
        <div class="aprograma"><span class="acursor" aria-hidden="true">${chispa(true)}</span>
          <ol>${codigo.map((l) => `<li><code>${esc(l) || ' '}</code></li>`).join('')}</ol></div>
        <div class="alado">
          <h2>${m.lang === 'sql' ? 'Datos' : 'Memoria'}</h2><div class="acajas"></div>
          <h2>Pantalla</h2><pre class="apantalla"></pre>
        </div>
        <p class="anarra" aria-live="polite"></p>
        <p class="npaso"></p>
      </div>
      <div class="nmandos">
        <button class="btn" type="button" data-a="antes" aria-label="Paso anterior">⏮</button>
        <button class="btn primary" type="button" data-a="ver">▶ Ejecutar</button>
        <button class="btn" type="button" data-a="despues" aria-label="Paso siguiente">⏭</button>
        <button class="btn" type="button" data-a="voz" aria-pressed="true">🔊 Voz</button>
      </div>
    </div>
    <div class="nmandos"><a class="btn primary" href="#/aventura/${m.id}/toca">Jugar</a></div></div>`;
  const caja = $('.ncine'), lineas = [...caja.querySelectorAll('.aprograma li')];
  const boton = $('[data-a="ver"]', caja);
  const pinta = (hablar) => {
    const p = pasos[i], antes = pasos[i - 1];
    lineas.forEach((l, n) => { l.classList.toggle('activa', n === p.linea - 1); if (n === p.linea - 1) l.setAttribute('aria-current', 'step'); else l.removeAttribute('aria-current'); });
    $('.acursor', caja).style.transform = `translateY(${lineas[p.linea - 1].offsetTop}px)`;
    $('.acajas', caja).innerHTML = Object.entries(p.cajas).map(([n, v]) => `<div class="acaja ${antes?.cajas[n] === v ? '' : 'nueva'}"><b>${esc(n)}</b><span>${esc(v)}</span></div>`).join('') || '<p class="avacio">Vacía</p>';
    $('.apantalla', caja).innerHTML = p.sale.map((s, n) => `<span class="${n >= (antes?.sale.length || 0) ? 'nueva' : ''}">${esc(s)}</span>`).join('');
    $('.anarra', caja).textContent = p.texto;
    $('.npaso', caja).textContent = `Paso ${i + 1} de ${pasos.length}`;
    if (hablar && voz && window.speechSynthesis) decirMezclado(p.texto, 1);
  };
  const para = () => { clearTimeout(reloj); reloj = null; boton.textContent = '▶ Ejecutar'; };
  const programa = () => { reloj = setTimeout(avanza, Math.max(3200, pasos[i].texto.length * 75)); };
  const avanza = () => {
    if (!caja.isConnected) return;
    if (i === pasos.length - 1) { para(); return; }
    i++; pinta(true); programa();
  };
  caja.addEventListener('click', (ev) => {
    const b = ev.target.closest('button'), a = b?.dataset.a;
    if (!a) return;
    if (a === 'ver') {
      if (reloj) { para(); window.speechSynthesis?.cancel(); return; }
      if (i === pasos.length - 1) i = 0;
      boton.textContent = '⏸ Pausa';
      pinta(true); programa();
    } else if (a === 'voz') {
      voz = !voz; b.setAttribute('aria-pressed', String(voz)); b.textContent = voz ? '🔊 Voz' : '🔇 Sin voz';
      if (!voz) window.speechSynthesis?.cancel();
    } else { para(); i = Math.max(0, Math.min(pasos.length - 1, i + (a === 'antes' ? -1 : 1))); pinta(true); }
  });
  window.addEventListener('hashchange', () => { clearTimeout(reloj); window.speechSynthesis?.cancel(); }, { once: true });
  pinta(false); // el primer paso no habla solo: el navegador pide un clic antes
}

// ── ¿Qué hace? (también es el repaso) ─────────────────────
function juegoQueHace(m, preguntas, opciones) {
  const atras = baseAventura(m), esRepaso = m.id === 'repaso';
  const { tablero, avance } = marco(m, 'toca', atras, JUEGOS_AVENTURA);
  const aciertos = new Set(), fallos = new Set();
  let i = 0, ocupado = false;
  const ronda = () => {
    const p = preguntas[i];
    ocupado = false;
    // En el repaso, las otras opciones salen del mismo mundo: así no se adivina por el lenguaje.
    const otras = barajar(opciones.filter((o) => o.id !== p.id && o.id.split(':')[0] === p.id.split(':')[0])).slice(0, 3);
    tablero.innerHTML = `<p class="apregunta">${codigoPieza(p.codigo)}</p>
      <div class="aopciones">${barajar([p, ...otras]).map((o) => `<button type="button" data-id="${esc(o.id)}">${dib(o.dibujo)}<span>${esc(o.hace)}</span></button>`).join('')}</div>
      <p class="naviso" role="status" aria-live="polite"></p>`;
  };
  tablero.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-id]');
    if (!b || ocupado || i >= preguntas.length) return;
    const p = preguntas[i], aviso = $('.naviso', tablero);
    if (b.dataset.id !== p.id) { fallos.add(p.id); temblar(b); b.classList.add('mal'); aviso.textContent = `Casi. Pista: ${p.explica}`; return; }
    ocupado = true; aciertos.add(p.id); b.classList.add('bien');
    aviso.textContent = `¡Sí! ${p.explica}`;
    avance(++i, preguntas.length);
    seguir(tablero, () => {
      if (i < preguntas.length) ronda();
      else terminar(tablero, { mundo: m.id, juego: 'toca', aciertos, fallos }, atras, esRepaso ? null : () => aventuraPage([m.id, 'toca']), MAPA_AVENTURA);
    });
  });
  ronda();
}

// Pone el botón "Siguiente": aquí hay algo que leer y cada quien va a su ritmo.
function seguir(tablero, accion) {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'btn primary aseguir'; b.textContent = 'Siguiente';
  b.addEventListener('click', (e) => { e.stopPropagation(); accion(); }, { once: true });
  tablero.append(b);
  b.focus();
}

function repasoAventura() {
  const todas = aventuraDatos.mundos.flatMap((m) => m.piezas);
  const ids = new Set(aventuraDatos.repaso);
  const preguntas = barajar(todas.filter((p) => ids.has(p.id))).slice(0, 10);
  if (!preguntas.length) return aventuraPage([]);
  return juegoQueHace({ id: 'repaso', nombre: 'Mapa', color: '#FBBF24' }, preguntas, todas);
}

// ── Arma la línea ─────────────────────────────────────────
function juegoArmaLinea(m) {
  const atras = baseAventura(m);
  const { tablero, avance } = marco(m, 'arma', atras, JUEGOS_AVENTURA);
  const preguntas = barajar(m.arma);
  const aciertos = new Set(), fallos = new Set();
  let i = 0, puestos = 0;
  const ronda = () => {
    const { meta, trozos } = preguntas[i];
    let mezcla = barajar(trozos);
    if (mezcla.join(' ') === trozos.join(' ')) mezcla = mezcla.reverse();
    puestos = 0;
    tablero.innerHTML = `<p class="ameta">${esc(meta)}</p>
      <p class="ahuecos" aria-live="polite">${trozos.map(() => '<code></code>').join('')}</p>
      <div class="atrozos">${mezcla.map((t) => `<button type="button" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>
      <p class="naviso" role="status" aria-live="polite"></p>`;
  };
  tablero.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-t]');
    if (!b || i >= preguntas.length) return;
    const { pieza, trozos } = preguntas[i];
    if (puestos >= trozos.length) return;
    if (b.dataset.t !== trozos[puestos]) {
      fallos.add(pieza); temblar(b);
      $('.naviso', tablero).textContent = `Ese va después. Fíjate en el modelo: ${m.piezas.find((p) => p.id === pieza).codigo}`;
      return;
    }
    $('.ahuecos', tablero).children[puestos++].textContent = b.dataset.t;
    b.disabled = true;
    if (puestos < trozos.length) return;
    aciertos.add(pieza);
    $('.naviso', tablero).textContent = '¡Línea completa!';
    avance(++i, preguntas.length);
    seguir(tablero, () => {
      if (i < preguntas.length) ronda();
      else terminar(tablero, { mundo: m.id, juego: 'arma', aciertos, fallos }, atras, () => aventuraPage([m.id, 'arma']), MAPA_AVENTURA);
    });
  });
  ronda();
}

// ── ¿Qué sale? ────────────────────────────────────────────
function juegoQueSale(m) {
  const atras = baseAventura(m);
  const { tablero, avance } = marco(m, 'sale', atras, JUEGOS_AVENTURA);
  const preguntas = barajar(m.sale);
  const aciertos = new Set(), fallos = new Set();
  let i = 0, ocupado = false, opciones = [];
  const ronda = () => {
    const p = preguntas[i];
    ocupado = false;
    opciones = barajar([p.bien, ...p.mal]);
    tablero.innerHTML = `${m.lang === 'sql' ? '<p class="nnota">Tabla libros: Luna (cuento, 90 páginas), Marte (ciencia, 200) y Robots (ciencia, 150).</p>' : ''}
      <pre class="aprog"><code>${esc(p.codigo)}</code></pre>
      <div class="aopciones">${opciones.map((o, n) => `<button type="button" data-n="${n}"><pre>${esc(o)}</pre></button>`).join('')}</div>
      <p class="naviso" role="status" aria-live="polite"></p>`;
  };
  tablero.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-n]');
    if (!b || ocupado || i >= preguntas.length) return;
    const p = preguntas[i], aviso = $('.naviso', tablero);
    if (opciones[b.dataset.n] !== p.bien) { fallos.add(p.pieza); temblar(b); b.classList.add('mal'); aviso.textContent = 'Todavía no. Sigue el programa línea a línea.'; return; }
    ocupado = true; aciertos.add(p.pieza); b.classList.add('bien');
    aviso.textContent = `¡Eso es! ${p.porque}`;
    avance(++i, preguntas.length);
    seguir(tablero, () => {
      if (i < preguntas.length) ronda();
      else terminar(tablero, { mundo: m.id, juego: 'sale', aciertos, fallos }, atras, () => aventuraPage([m.id, 'sale']), MAPA_AVENTURA);
    });
  });
  ronda();
}
