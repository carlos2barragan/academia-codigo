const $ = (s, r = document) => r.querySelector(s);
const main = $('#main');
const LEVELS = { 1: 'Fácil', 2: 'Medio', 3: 'Difícil', 4: 'Semi-senior', 5: 'Senior', 6: 'Staff' };
const lvl = (t, n) => (t.levels || LEVELS)[n];
let state = null;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Si la sesión ha caducado, la API responde 401 con auth: true y se enseña la pantalla de entrar.
class SinSesion extends Error {}
const api = async (url, opts) => {
  const r = await fetch(url, opts).catch(() => { throw new Error('No se pudo conectar con Forja'); });
  const data = await r.json().catch(() => ({}));
  if (r.status === 401 && data.auth) throw new SinSesion(data.error);
  if (!r.ok) throw Object.assign(new Error(data.error || 'Error'), { status: r.status });
  return data;
};
const postJson = (url, body) => api(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Texto con **negrita**, listas con "- " y párrafos
// Enunciados: párrafos, listas "- " y **negrita**; además bloques ~~~ (código y dibujos) y tablas con |.
function prose(text) {
  const out = []; let list = [], table = [], code = null;
  const flush = () => { if (list.length) { out.push(`<ul>${list.map((l) => `<li>${l}</li>`).join('')}</ul>`); list = []; } };
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const flushTable = () => {
    if (!table.length) return;
    const rows = table.filter((r) => !/^\|[\s|:-]+\|$/.test(r)).map((r) => r.replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim())));
    out.push(`<div class="tablewrap"><table><thead><tr>${rows[0].map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>`
      + rows.slice(1).map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>');
    table = [];
  };
  for (const line of text.split('\n')) {
    if (line.startsWith('~~~')) {
      if (code) { out.push(bloqueLectura(code.join('\n'))); code = null; }
      else { flush(); flushTable(); code = []; }
    } else if (code) code.push(line);
    else if (line.startsWith('|')) { flush(); table.push(line.trim()); }
    else if (line.startsWith('- ')) { flushTable(); list.push(inline(line.slice(2))); }
    else { flush(); flushTable(); if (line.trim()) out.push(`<p>${inline(line)}</p>`); }
  }
  if (code) out.push(bloqueLectura(code.join('\n')));
  flush(); flushTable();
  return out.join('');
}

// Colores del código: highlight.js (carpeta /vendor). Si no cargara, el código se ve en un solo color y todo sigue funcionando.
const HL_LANG = { python: 'python', java: 'java', javascript: 'javascript', sql: 'sql', bash: 'bash', powershell: 'bash', yaml: 'yaml', dockerfile: 'dockerfile', hcl: 'ini', json: 'json', markdown: 'markdown', html: 'xml', css: 'css', php: 'php', csharp: 'csharp', typescript: 'typescript' };
const hlLang = (lang) => (typeof hljs !== 'undefined' && HL_LANG[lang] && hljs.getLanguage(HL_LANG[lang]) ? HL_LANG[lang] : null);
function pintaCodigo(texto, lang) {
  const l = hlLang(lang);
  if (!l) return esc(texto);
  try { return hljs.highlight(texto, { language: l, ignoreIllegals: true }).value; } catch { return esc(texto); }
}

// La misión en una frase: el primer párrafo del enunciado, sin negritas y sin pasarse de largo.
function misionCorta(brief) {
  const p = brief.split('\n').find((l) => l.trim() && !/^(~~~|\||- )/.test(l)) || '';
  let t = p.replace(/\*\*/g, '').trim();
  if (t.length > 230) {
    const corte = t.slice(0, 230), punto = corte.lastIndexOf('. ');
    t = punto > 90 ? corte.slice(0, punto + 1) : `${corte.slice(0, corte.lastIndexOf(' '))}…`;
  }
  return t.replace(/:$/, '…');
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2800);
}

// ── Dibujos ───────────────────────────────────────────────
const svg = (body, vb = '0 0 24 24', extra = '') => `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${body}</svg>`;
const lockIcon = svg('<rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V7a4 4 0 018 0v4"/>');
const icons = {
  star: svg('<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor"/>'),
  play: svg('<path d="M8 5l11 7-11 7z" fill="currentColor"/>'),
  book: svg('<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z"/><path d="M4 21V5M9 7h6"/>'),
  code: svg('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/>'),
  check: svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', '0 0 24 24', 'stroke-width="3.5"'),
};

// Chispa, la llama de la forja. Encendida si llevas racha; apagada (gris y dormida) si no.
function chispa(lit) {
  const fuera = lit ? '#FF5A1F' : '#6A5A94', dentro = lit ? '#FFC91F' : '#C1B6E3';
  const cara = lit
    ? '<circle cx="26" cy="57" r="3.2" fill="#141414"/><circle cx="38" cy="57" r="3.2" fill="#141414"/><path d="M27 64q5 4.5 10 0" stroke="#141414" stroke-width="3" fill="none" stroke-linecap="round"/>'
    : '<path d="M23 57h6M35 57h6" stroke="#141414" stroke-width="3" stroke-linecap="round"/><path d="M29 65h6" stroke="#141414" stroke-width="3" stroke-linecap="round"/>';
  return `<svg viewBox="0 0 64 80" aria-hidden="true"><path d="M32 4C40 18 56 28 56 50C56 66 45 76 32 76S8 66 8 50C8 38 16 30 20 22C22 32 26 36 30 36C28 24 28 14 32 4Z" fill="${fuera}" stroke="#141414" stroke-width="3.5" stroke-linejoin="round"/><path d="M32 34C38 44 46 50 46 58C46 68 40 72 32 72S18 68 18 58C18 52 24 46 32 34Z" fill="${dentro}"/>${cara}</svg>`;
}

const aprobado = () => state?.pass ?? 7; // la manda el servidor; 7 solo por si aún no ha llegado
const scoreClass = (n) => (n >= aprobado() ? 'ok' : n >= 4 ? 'mid' : 'low');
const track = (id) => state.tracks.find((t) => t.id === id);
const dias = (n) => `${n} día${n === 1 ? '' : 's'}`;

function nombrePrueba(t) {
  const partes = !t.ok && /^(.*) \(AssertionError: Esperado: (.*?) · Obtenido: (.*)\)$/.exec(t.name);
  if (!partes) return esc(t.name);
  return '<div>' + esc(partes[1]) + '<br>Esperado: <code>' + esc(partes[2])
    + '</code><br>Obtenido: <code>' + esc(partes[3]) + '</code></div>';
}

function testsBlock(r) {
  if (r.runError) return `<div class="runlog bad"><h3>Tu código no pudo ejecutarse</h3><pre>${esc(r.runError)}</pre></div>`;
  if (r.runNote) return `<div class="runlog"><h3>No se ejecutó</h3><p>${esc(r.runNote)}</p></div>`;
  if (!r.tests) return '';
  const ok = r.tests.filter((t) => t.ok).length;
  return `<div class="runlog"><h3>Pruebas: pasan ${ok} de ${r.tests.length}</h3><ul>${r.tests.map((t) => `<li class="${t.ok ? 'pass' : 'fail'}"><span aria-hidden="true">${t.ok ? '✓' : '✗'}</span><span class="sr">${t.ok ? 'Pasa: ' : 'Falla: '}</span>${nombrePrueba(t)}</li>`).join('')}</ul>${r.salida ? `<h3>Lo que se ve en la terminal</h3><pre>${esc(r.salida)}</pre>` : ''}</div>`;
}

function renderRank() {
  const { xp, maxXp, rank, hoy } = state;
  const target = rank.next ? rank.next.xp : maxXp;
  $('#brandChispa').innerHTML = chispa(true);
  $('#rank').innerHTML = `
    <span class="flamita ${hoy.racha ? 'on' : ''}" title="Días seguidos practicando">${chispa(hoy.racha > 0)}${hoy.racha}<span class="sr"> ${dias(hoy.racha)} de racha</span></span>
    <div class="who">
      <strong>${esc(rank.name)}</strong>
      <div class="xpbar" role="progressbar" aria-label="Puntos de experiencia" aria-valuemin="0" aria-valuemax="${maxXp}" aria-valuenow="${esc(xp)}"><i style="transform:scaleX(${Math.min(1, xp / maxXp)})"></i></div>
      <small>${esc(xp)} XP${rank.next ? `, te faltan ${target - xp} para ${esc(rank.next.name)}` : ''}</small>
    </div>`;
}

// Las rutas alternan los colores de la paleta (amarillo, azul, rojo y azul claro) en lugar de los suyos propios.
const PALETA = ['#A78BFA', '#34D399', '#FBBF24', '#93C5FD'];

async function refresh() {
  const rangoAntes = state?.rank.index;
  state = await api('/api/state');
  state.tracks.forEach((t, i) => { t.color = PALETA[i % PALETA.length]; });
  for (const m of state.hoy.misiones) if (m.tipo === 'reto') m.color = state.tracks.find((t) => t.id === m.track)?.color || m.color;
  // El lector de pantalla solo oye el rango cuando sube (no en cada página).
  if (rangoAntes !== undefined && state.rank.index > rangoAntes) toast(`¡Subes de rango! Ahora eres ${state.rank.name}.`);
  document.body.classList.remove('sin-sesion');
  renderRank();
  mostrarPerfil(state.usuario);
}

// ── Cuenta: entrar, crear cuenta y salir ──────────────────
async function salir() {
  try { await postJson('/api/auth/salir', {}); } catch { /* aunque falle, se vuelve a la pantalla de entrar */ }
  state = null;
  location.hash = '#/';
  authPage();
}

async function authPage(modo) {
  window.ForjaEspacio.leave();
  document.body.classList.add('sin-sesion');
  window.ocultarAviso();
  $('#rank').innerHTML = '';
  mostrarPerfil('');
  $('#brandChispa').innerHTML = chispa(true);
  document.title = 'Entrar · Forja de código';
  let me = { hayCuentas: true, progresoAnterior: false };
  try { me = await api('/api/auth/me'); } catch { /* se muestra el formulario igualmente */ }
  modo = me.movil ? 'entrar' : modo || (me.hayCuentas ? 'entrar' : 'registro');
  const registro = modo === 'registro';
  const aviso = registro && !me.hayCuentas && me.progresoAnterior
    ? '<p class="auth-note">Tu progreso de antes (racha, retos y lecciones) se guardará en esta cuenta.</p>' : '';
  main.innerHTML = `<section class="auth">
    <div class="auth-chispa">${chispa(true)}</div>
    <h1>${registro ? 'Crea tu cuenta' : 'Entra en Forja'}</h1>
    <p class="lead">${registro ? 'Tu racha, tus retos y tus lecciones se guardan en tu cuenta.' : 'Sigue donde lo dejaste y que no se apague tu racha.'}</p>
    ${aviso}
    <form id="authForm" novalidate>
      <label for="usuario">Usuario</label>
      <input id="usuario" name="usuario" autocomplete="username" autocapitalize="none" spellcheck="false" required minlength="3" maxlength="20" pattern="[a-z0-9_\\-]{3,20}" aria-describedby="usuarioAyuda">
      <small id="usuarioAyuda">De 3 a 20 letras minúsculas, números, - o _.</small>
      <label for="clave">Contraseña</label>
      <input id="clave" name="clave" type="password" autocomplete="${registro ? 'new-password' : 'current-password'}" required minlength="${registro ? 10 : 6}" aria-describedby="claveAyuda">
      <small id="claveAyuda">${registro ? 'Al menos 10 caracteres. Apúntala: no se puede recuperar.' : `La sesión dura ${me.movil ? 7 : 30} días en este dispositivo.`}</small>
      ${registro && me.invitacion ? `<label for="invitacion">Código de invitación</label>
      <input id="invitacion" name="invitacion" autocomplete="off" spellcheck="false" required aria-describedby="invitacionAyuda">
      <small id="invitacionAyuda">Te lo da quien gestiona este Forja.</small>` : ''}
      <p class="auth-error" id="authError" role="alert"></p>
      <button class="btn primary" type="submit">${registro ? 'Crear cuenta y empezar' : 'Entrar'}</button>
    </form>
    <p class="auth-switch">${registro
      ? (me.hayCuentas ? '¿Ya tienes cuenta? <a href="#" id="cambiar">Entra</a>' : '')
      : me.movil ? 'Usa la misma cuenta que en tu ordenador. Las cuentas nuevas se crean allí.' : '¿Eres nuevo? <a href="#" id="cambiar">Crea tu cuenta</a>'}</p>
  </section>`;
  $('#usuario').focus();
  $('#cambiar')?.addEventListener('click', (e) => { e.preventDefault(); authPage(registro ? 'entrar' : 'registro'); });
  $('#authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const usuario = $('#usuario').value.trim().toLowerCase();
    const clave = $('#clave').value;
    btn.disabled = true;
    try {
      const invitacion = $('#invitacion')?.value.trim();
      const r = await postJson(registro ? '/api/auth/registro' : '/api/auth/entrar', { usuario, clave, ...(invitacion ? { invitacion } : {}) });
      toast(r.migrado ? `¡Hola, ${r.usuario}! Tu progreso de antes ya está en tu cuenta.` : `¡Hola, ${r.usuario}!`);
      await route();
    } catch (err) {
      $('#authError').textContent = err.message;
      btn.disabled = false;
    }
  });
}

const mostrarPerfil = window.iniciarPerfil(salir, toast);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
// Si Forja se abrió desde su acceso directo, el servidor se apaga solo cuando nadie lo usa: este latido lo mantiene encendido.
// Sigue con la ventana minimizada (al consultar documentación, por ejemplo); al cerrarla, el latido se detiene solo.
setInterval(() => { fetch('/api/ping').catch(() => {}); }, 60_000);

function nav(name) {
  document.querySelectorAll('[data-nav]').forEach((a) => {
    if (a.dataset.nav === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

// ── Inicio: el fuego y las misiones de hoy ────────────────
const hrefMision = (m) => (m.tipo === 'palabras' ? '#/ninos/repaso' : m.tipo === 'leccion' ? `#/leccion/${m.id}` : `#/reto/${m.id}`);
function todayHtml() {
  const { racha, hoyHecho, semana, misiones } = state.hoy;
  const titulo = racha ? `${dias(racha)} de racha` : 'Tu fuego está apagado';
  const msg = !racha ? 'Haz una misión de hoy para encenderlo. Cada día que practiques, crecerá un poco más.'
    : hoyHecho ? 'Hoy ya practicaste. Vuelve mañana para que siga creciendo.'
      : '¡Que no se apague! Haz una misión hoy y sumas otro día.';
  const hechas = misiones.filter((m) => m.done).length;
  // Un solo botón grande para empezar ya: la primera misión que te falta.
  const pendiente = misiones.find((m) => !m.done);
  const botonYa = pendiente
    ? `<a class="btn primary ya" href="${hrefMision(pendiente)}">${hechas ? 'Seguir con la siguiente misión' : racha ? 'Empezar la misión de hoy' : 'Empezar mi primera misión'} <span aria-hidden="true">→</span></a><small class="ya-nota">${pendiente.tipo === 'palabras' ? 'Un juego corto.' : pendiente.tipo === 'leccion' ? `Lección de ${pendiente.min} min.` : 'Te enseño cómo se hace antes de que escribas nada.'}</small>`
    : '';
  const mision = (m) => {
    const href = hrefMision(m);
    const tipo = m.tipo === 'palabras' ? 'Inglés para niños' : m.tipo === 'leccion' ? 'Lee la lección' : m.repaso ? `Repaso de ${m.ruta}` : `Reto de ${m.ruta}`;
    const go = m.done ? '¡Hecha!' : m.tipo === 'leccion' ? `${m.min} min` : m.repaso ? 'Repasar' : 'Jugar';
    const ico = m.done ? icons.check : m.tipo === 'leccion' ? icons.book : icons.code;
    const c = m.tipo === 'reto' ? `style="--c:${m.color}"` : '';
    return `<a class="mission ${m.done ? 'done' : ''}" href="${href}" ${c}>
      <span class="ico">${ico}</span>
      <span><b>${esc(m.titulo)}</b><small>${esc(tipo)}</small></span>
      <span class="go">${go}</span></a>`;
  };
  const all = state.tracks.filter((t) => t.part !== 3).flatMap((t) => t.challenges.map((c) => ({ ...c, track: t })));
  const next = all.find((c) => c.status === 'open' && !misiones.some((m) => m.id === c.id));
  return `<section class="today" aria-label="Hoy">
    <div class="hearth">
      <div class="fire ${racha ? 'on' : ''}" style="--grow:${Math.min(racha, 10) / 10}">${chispa(racha > 0)}<div class="logs"></div></div>
      <div><h1>${titulo}</h1><p class="msg">${msg}</p>${botonYa}</div>
      <div class="week" aria-label="Últimos 7 días">${semana.map((d) => `<span class="${d.on ? 'on' : ''} ${d.hoy ? 'hoy' : ''}" title="${d.hoy ? 'Hoy' : ''}">${d.dia}<span class="sr">${d.on ? ', practicaste' : ', sin practicar'}</span></span>`).join('')}</div>
    </div>
    <div class="missions">
      <h2>Misiones de hoy <small>${hechas} de ${misiones.length} hechas</small></h2>
      ${misiones.map(mision).join('')}
      ${misiones.length && hechas === misiones.length ? '<p class="all-done">¡Misiones completadas! Mañana tendrás otras nuevas. Si quieres más, sigue por el mapa.</p>' : ''}
      ${next ? `<p class="next-hint">También te espera en el mapa: <a href="#/reto/${next.id}">${esc(next.title)}</a></p>` : ''}
    </div>
  </section>`;
}

// ── Mapa ──────────────────────────────────────────────────
const ZIG = [0, 1, 2, 1];
function trailHtml(t) {
  const solved = t.challenges.filter((c) => c.status === 'done').length;
  let lastLevel = 0;
  const items = t.challenges.map((c, i) => {
    const head = c.level !== lastLevel ? `<li class="lvl" aria-hidden="true">${lvl(t, c.level)}</li>` : '';
    lastLevel = c.level;
    const badge = c.best ? `<span class="badge ${scoreClass(c.best)}">${esc(c.best)}/10</span>` : '';
    const why = c.lock === 'part' ? 'Se abre al terminar la Parte 1' : 'Supera el anterior para abrirlo';
    const intentos = c.attempts ? `${esc(c.attempts)} intento${c.attempts > 1 ? 's' : ''}` : '¡Te toca!';
    const zig = `style="--zig:${ZIG[i % ZIG.length]}"`;
    const body = c.status === 'locked'
      ? `<div class="fog" aria-disabled="true"><span class="stone">${lockIcon}</span><span><span class="t">${esc(c.title)}</span><span class="sr">. ${why}</span></span></div>`
      : `<a href="#/reto/${c.id}"><span class="stone">${c.status === 'done' ? icons.star : icons.play}</span><span><span class="t">${esc(c.title)}</span><span class="m">${badge}${c.status === 'done' ? 'Superado' : intentos}</span></span></a>`;
    return `${head}<li class="node ${c.status}" ${zig}>${body}</li>`;
  }).join('');
  return `<section class="trail" style="--c:${t.color}" aria-labelledby="t-${t.id}">
    <header>
      ${t.id === 'pybase' && !solved ? '<span class="aqui">Empieza aquí</span>' : ''}
      <h2 id="t-${t.id}">${esc(t.name)}</h2>
      <p class="blurb">${esc(t.blurb)}</p>
      <span class="count">${solved} de ${t.challenges.length} superados</span>
    </header>
    <ol class="path">${items}</ol>
  </section>`;
}

function home() {
  nav('home');
  document.title = 'Forja de código';
  const p1 = state.tracks.filter((t) => (t.part || 1) === 1);
  const p2 = state.tracks.filter((t) => t.part === 2);
  const p3 = state.tracks.filter((t) => t.part === 3);
  const p4 = state.tracks.filter((t) => t.part === 4);
  const p5 = state.tracks.filter((t) => t.part === 5);
  const p6 = state.tracks.filter((t) => t.part === 6);
  const p2s = state.part2;
  const p2all = p2.flatMap((t) => t.challenges);
  const p2done = p2all.filter((c) => c.status === 'done').length;
  const p3all = p3.flatMap((t) => t.challenges);
  const p3done = p3all.filter((c) => c.status === 'done').length;
  const grader = state.grader === 'claude' ? 'Te corrige Claude, con comentarios.' : 'Te corrige una rúbrica local. Con una clave de API, te corregirá Claude.';
  const p2text = p2s.unlocked
    ? `Llevas ${p2done} de ${p2all.length}. Aquí se entrena lo que hace un senior: diseño, operación, seguridad, datos, IA aplicada y liderazgo.`
    : `Se abre cuando superes los ${p2s.total} retos de la Parte 1. Llevas ${p2s.done}.`;
  const gate = p2s.unlocked ? '' : `<div class="gate" role="progressbar" aria-label="Progreso para abrir la Parte 2" aria-valuemin="0" aria-valuemax="${p2s.total}" aria-valuenow="${p2s.done}"><i style="transform:scaleX(${p2s.done / p2s.total})"></i></div>`;

  main.innerHTML = `
    <div class="inicio-estudio"><a href="#/aprender">Practicar y repasar</a><a href="#/guia">Cómo estudiar en 10 minutos</a></div>
    ${todayHtml()}
    <a class="nrepaso" href="#/aventura"><span class="ndib" aria-hidden="true">🗺️</span><span><b>La aventura del código</b><small>Mapa, programas animados y juegos de Python, JavaScript y SQL</small></span></a>
    <header class="part-head">
      <h2>Parte 1: Fundamentos</h2>
      <p>Cada camino va de fácil a difícil. Con ${state.pass} de 10 o más, superas el reto y se abre el siguiente. ${grader} ¿Primera vez? Sigue <a href="#/leccion/l-plan-4-semanas">el plan de 4 semanas</a> y empieza por el camino <strong>Python paso a paso</strong>.</p>
    </header>
    <div class="map">${p1.map(trailHtml).join('')}</div>
    <header class="part-head">
      <h2>Parte 5: Web, frameworks y equipo</h2>
      <p>Abierta desde ya. Landing pages, WordPress con Elementor, frameworks de Python y JavaScript, C# con .NET, y lo que piden las ofertas: APIs, pagos, seguridad, pruebas, depuración, revisar código de IA, Scrum y CI/CD. Si empiezas de cero, ve primero a <strong>HTML, CSS y landing pages</strong>.</p>
    </header>
    <div class="map">${p5.map(trailHtml).join('')}</div>
    <header class="part-head ${p2s.unlocked ? 'open' : 'closed'}">
      <h2>Parte 2: Senior</h2>
      <p>${p2text}</p>
      ${gate}
    </header>
    <div class="map">${p2.map(trailHtml).join('')}</div>
    <header class="part-head">
      <h2>Parte 4: Arquitectura y el gran proyecto</h2>
      <p>Abierta desde ya. Empieza por <strong>Arquitectura y APIs</strong> para saber qué hay y cuándo usarlo, y constrúyelo en <strong>Antojo</strong>, una app de pedidos que crece contigo. Si aún no escribes funciones y clases en Python, haz antes Python paso a paso.</p>
    </header>
    <div class="map">${p4.map(trailHtml).join('')}</div>
    <header class="part-head">
      <h2>Parte 6: Ingeniería de Software</h2>
      <p>Abierta desde ya. La base teórica de la carrera, con práctica en Python. Las lecciones y tu avance están en <a href="#/ingenieria">Ingeniería de Software</a>.</p>
    </header>
    <div class="map">${p6.map(trailHtml).join('')}</div>
    <header class="part-head">
      <h2>Parte 3: Inglés</h2>
      <p>Va aparte: no cierra nada ni suma a tu rango. Llevas ${p3done} de ${p3all.length}. Empieza por <a href="#/leccion/l-en-metodo">el método</a> y pulsa los ejemplos de cada lección para oírlos.</p>
    </header>
    <a class="nrepaso" href="#/ninos"><span class="ndib" aria-hidden="true">🗺️</span><span><b>Inglés para niños</b><small>Mapa, cuentos animados y minijuegos</small></span></a>
    <div class="map">${p3.map(trailHtml).join('')}</div>`;
}

// Confeti: solo al superar un reto, y nunca con movimiento reducido.
function confetti() {
  if (reduceMotion()) return;
  const colores = ['#34D399', '#FBBF24', '#FF5A1F', '#C9157A', '#FFFFFF'];
  const box = document.createElement('div');
  box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
  box.innerHTML = Array.from({ length: 40 }, () => {
    const left = Math.random() * 100, x = (Math.random() - 0.5) * 240, r = (Math.random() - 0.5) * 1080;
    return `<i style="left:${left}%;background:${colores[Math.floor(Math.random() * colores.length)]};--x:${x}px;--r:${r}deg;--d:${1.3 + Math.random()}s;animation-delay:${Math.random() * 0.25}s"></i>`;
  }).join('');
  document.body.append(box);
  setTimeout(() => box.remove(), 2800);
}

// ── La ayuda de cada reto, plegada ────────────────────────
// Quien ya sabe va directo al editor; quien no, abre solo lo que necesita: la idea, un ejemplo parecido, el plan o una pista.
function guiaHtml(c) {
  const g = c.guia, leccion = c.lesson, lang = c.lang;
  const lista = (titulo, items, cls) => (items?.length ? `<div class="howto-box ${cls}"><h3>${titulo}</h3><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '');
  const plegado = (titulo, cuerpo, cls = '') => `<details class="pliegue ${cls}"><summary>${titulo}</summary>${cuerpo}</details>`;
  const codigo = (texto, color) => `<pre><code>${color ? pintaCodigo(texto, lang) : esc(texto)}</code></pre>`;
  const pistas = c.hints?.length ? plegado('Pistas', '<p>Pide una, inténtalo y, solo si sigues atascado, pide la siguiente.</p><div id="hints"></div><button class="btn small-btn" id="hintBtn" type="button">Ver una pista</button>', 'hints') : '';
  if (!g) return `<div class="howto">${pistas}</div>`;
  const a = g.aprende;
  const idea = a ? prose(a.idea) : leccion?.clave?.length ? `<ul>${leccion.clave.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
  return `<div class="howto">
    ${idea ? plegado('La idea', idea) : ''}
    ${a ? plegado(`Ejemplo parecido: ${esc(a.ejemplo.titulo)}`, `${codigo(a.ejemplo.codigo, true)}<ol>${a.ejemplo.pasos.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>`) : ''}
    ${g.ejemplo ? plegado('Ejemplo resuelto (línea 1)', `<div class="ejemplo"><p><code>${esc(g.ejemplo.q)}</code> → <code class="say" tabindex="0" role="button" title="Pulsa para oírlo">${esc(g.ejemplo.a)}</code></p>${g.ejemplo.nota ? `<p>${esc(g.ejemplo.nota)}</p>` : ''}</div>`) : ''}
    ${plegado('Plan paso a paso', `<ol class="plan-pasos">${g.pasos.map((p) => `<li><b>${esc(p.t)}</b> <span>${esc(p.d)}</span></li>`).join('')}</ol>
      ${g.dibujo ? `<h3>${esc(g.dibujo.titulo)}</h3>${bloqueLectura(g.dibujo.arte, true)}` : ''}
      ${g.modelo ? `<h3>Plantilla: ${esc(g.modelo.titulo)}</h3>${codigo(g.modelo.codigo, true)}` : ''}
      ${lista('Trucos', g.trucos, 'trucos')}${lista('Trampas típicas', g.trampas, 'trampas')}`)}
    ${pistas}
    ${leccion ? `<p class="howto-leccion">¿Te falta base? Lee la lección <a href="#/leccion/${leccion.id}">${esc(leccion.titulo)}</a>.</p>` : ''}
  </div>`;
}

// ── Inglés: escuchar y hablar cada frase ──────────────────
function renderVoz(c) {
  const box = $('#voz');
  if (!box || !c.voz) return;
  if (esDictado(c) && !c.solutionUnlocked) { box.innerHTML = ''; return; } // se oye desde cada casilla de la hoja
  const filas = c.voz.map((v) => `<li data-n="${v.n}">
      <span class="voz-n">${v.n}</span>
      <span class="voz-txt">${esc(v.texto)}</span>
      <span class="voz-btns">
        <button class="btn mini" type="button" data-oir="1">Oír</button>
        <button class="btn mini" type="button" data-oir="0.6">Lento</button>
        <button class="btn mini" type="button" data-decir>Decirlo</button>
      </span>
      <span class="voz-res" aria-live="polite"></span>
    </li>`).join('');
  box.innerHTML = `<div class="panel voz">
    <h2>Escucha y habla</h2>
    <p>${esDictado(c) ? 'Ya ves cada frase. Compárala con lo que escribiste, óyela otra vez y repítela con <b>Decirlo</b>.' :'Oye cada frase correcta y repítela con <b>Decirlo</b>: el navegador te escucha y marca las palabras que no entendió.'}</p>
    ${c.voz.length ? `<ol class="voz-list">${filas}</ol>` : ''}
    ${c.vozBloqueada ? '<p class="voz-lock">Cuando envíes tu primer intento, aquí podrás oír y repetir cada frase correcta.</p>' : ''}
    <small>Decirlo funciona en Chrome y Edge; el audio lo procesa el servicio de voz del navegador.</small>
  </div>`;
  box.onclick = async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const li = b.closest('li');
    const v = c.voz.find((x) => String(x.n) === li.dataset.n);
    if (b.dataset.oir) { speak(v.texto, b.dataset.oir === '1' ? 0.9 : 0.6); return; }
    if (b.hasAttribute('data-decir')) {
      const res = $('.voz-res', li);
      b.disabled = true; b.textContent = 'Te escucho…';
      try {
        const dicho = await escucharFrase();
        const r = compararDicho(v.texto, dicho);
        res.innerHTML = `<span class="voz-nota ${r.nota >= 80 ? 'ok' : 'mal'}">${r.nota}%</span> ${r.palabras.map((p) => `<span class="${p.ok ? 'w-ok' : 'w-mal'}">${esc(p.w)}</span>`).join(' ')}<small>Oí: «${esc(dicho || '…')}»${r.nota < 100 ? ' · Las palabras en rojo no se entendieron: óyelas en Lento y repítelas solas.' : ' · ¡Perfecto!'}</small>`;
      } catch (err) { res.textContent = err.message; }
      b.disabled = false; b.textContent = 'Decirlo';
    }
  };
}
const esDictado = (c) => Boolean(c.dictado);

// ── Reto ──────────────────────────────────────────────────
// Los comentarios no cuentan para la lista de "ya lo hice": el código inicial trae pistas escritas en ellos.
const SIN_COMENTARIOS = {
  python: /("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|#.*$/gm,
  javascript: /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\/\/.*$|\/\*[\s\S]*?\*\//gm,
  java: /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\/\/.*$|\/\*[\s\S]*?\*\//gm,
  sql: /('(?:[^']|'')*')|--.*$|\/\*[\s\S]*?\*\//gm,
  typescript: /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\/\/.*$|\/\*[\s\S]*?\*\//gm,
  csharp: /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\/\/.*$|\/\*[\s\S]*?\*\//gm,
  // PHP admite // y #, pero #[Atributo] es código. HTML lleva sus comentarios y los de su <style>.
  php: /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\/\/.*$|#(?!\[).*$|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/gm,
  html: /<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g,
  css: /("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\/\*[\s\S]*?\*\//gm,
};
const sinComentarios = (lang, code) => (SIN_COMENTARIOS[lang] ? code.replace(SIN_COMENTARIOS[lang], (_, cadena) => cadena || '') : code.replace(/^\s*(#(?!!)|\/\/).*$/gm, ''));

// Consola de pruebas: una línea por prueba, y una por cada llamada de ejemplo al ejecutar.
function ejecucionBlock(r) {
  if (r.error) return `<div class="runlog bad"><h3>Tu código se detuvo con un error</h3>${r.salida ? `<pre>${esc(r.salida)}</pre>` : ''}<pre>${esc(r.error)}</pre></div>`;
  const llamadas = r.llamadas?.length
    ? `<ul class="llamadas">${r.llamadas.map((l) => `<li class="${l.error ? 'fail' : ''}"><code>${esc(l.expr)}</code> → ${l.error ? `<span class="mal">${esc(l.error)}</span>` : `devolvió <code>${esc(l.valor)}</code>`}${l.salida ? `<pre>${esc(l.salida)}</pre>` : ''}</li>`).join('')}</ul>`
    : '';
  const salida = r.salida ? `<h4>Lo que imprimió tu código</h4><pre>${esc(r.salida)}</pre>` : '';
  return `<div class="runlog"><h3>Ejecutado (no cuenta como intento)</h3>${llamadas}${salida}${!llamadas && !salida ? '<p>No imprimió nada. Añade un <code>print(...)</code> al final para ver un resultado.</p>' : ''}</div>`;
}

async function challengePage(ruta) {
  const [id, modo] = ruta.split('/');
  nav('home');
  const personal = window.ForjaEspacio.current();
  const exam = personal.mode === 'examen';
  const started = Date.now();
  const helpKey = 'help:' + id;
  let helped = personal.read(helpKey,false);
  const markHelp = () => { helped = true; personal.write(helpKey,true); };
  let c;
  try { c = await api(`/api/challenge/${encodeURIComponent(id)}?explorar=1&examen=${exam ? 1 : 0}&memoria=${!exam && modo === 'memoria' ? 1 : 0}`); } catch (e) { if (e.status === 404) return window.paginaError(main); toast(e.message); location.hash = '#/practicar'; return; }
  if (window.ForjaEspacio.current() !== personal) return;
  const memoria = c.memoria === true;
  const ciego = exam || memoria; // sin guía, pistas ni solución a la vista
  // La primera vez se entra por el recorrido: antes de escribir hay que haberlo visto funcionar.
  if (c.recorrido && !exam && c.status !== 'locked' && !c.attempts && !yaVisto(c.id)) { location.replace(`#/aprende/${c.id}`); return; }
  const t = track(c.track);
  document.title = `${c.title} · Forja de código`;
  let shownHints = 0;
  const esMision = state.hoy.misiones.some((m) => m.id === c.id && !m.done);
  const delNivel = t.challenges.filter((x) => x.level === c.level);
  const sitio = `${lvl(t, c.level)} · Reto ${delNivel.findIndex((x) => x.id === c.id) + 1} de ${delNivel.length}${esMision ? ' · Misión de hoy' : ''}`;
  const ingles = c.lang === 'inglés';
  const largo = !ingles && c.brief.length > 600; // en inglés puede traer el texto que hay que leer

  main.innerHTML = `
    <nav class="crumbs" aria-label="Ruta"><a href="#/">Inicio</a><span aria-hidden="true">/</span><span>${esc(t.name)}</span><span aria-hidden="true">/</span><span>${lvl(t, c.level)}</span></nav>
    ${c.recorrido && !memoria ? rutaHtml('mision', c.id) : ''}
    <div class="challenge" style="--c:${t.color}">
      <div class="brief">
        <p class="sitio">${sitio}${c.best ? ` · <span id="best">Mejor nota: ${esc(c.best)}/10</span>` : ' <span id="best"></span>'}</p>
        <h1>${esc(c.title)}</h1>
        ${largo ? `<p class="mision">${esc(misionCorta(c.brief))}</p><details class="pliegue"><summary>Enunciado completo</summary><div class="prose">${prose(c.brief)}</div></details>`
    : `<div class="prose mision">${prose(c.brief)}</div>`}
        <button class="btn ir-editor" type="button">${ingles ? 'Ir a mis respuestas' : 'Ir a mi código'}</button>
        <div id="voz"></div>
        ${c.checks?.length ? `<ul class="lista-ok" aria-label="Tu código ya tiene">${c.checks.map((k) => `<li><span class="marca" aria-hidden="true"></span>${esc(k.label)}<span class="sr"></span></li>`).join('')}</ul>` : ''}
        ${memoria ? `<p class="nota"><b>De memoria.</b> Ya lo superaste: escríbelo otra vez sin mirar. Si te atascas 15 minutos, <a href="#/reto/${c.id}">mira tu código</a> y mañana lo repites.</p>` : ''}
        ${c.status === 'locked' ? '<p class="nota">Prueba de nivel · Para acreditar el reto debes obtener ' + state.pass + '/10. Puedes explorar sin cambiar tu progreso.</p>' : ''}
        ${ciego ? '' : guiaHtml(c)}
        ${ciego ? '' : '<div class="fp-actions"><a id="fp-ask" class="btn" href="#/profesor">Consultar al profesor</a><a href="#/laboratorio">Depurar</a><a href="#/tecnico">Leer el error en inglés</a></div>'}
        <section class="tutor-local" aria-label="Tutor Cajos"${memoria ? ' hidden' : ''}>
          <h2>Tu siguiente paso</h2>
          <p></p>
          <label>Quiero
            <select>
              <option value="pista">una pista</option>
              <option value="ejemplo">un ejemplo parecido</option>
              <option value="práctica">practicar con otra pregunta</option>
            </select>
          </label>
          <details><summary>Ver qué recibirá Cajos</summary><pre></pre></details>
          <a class="btn" target="_blank" rel="noopener noreferrer">Abrir Cajos en otra pestaña</a>
          <small>Inicia el chat local de Cajos en el puerto 7860. Revisa el borrador y pulsa Enviar. Tu código se queda aquí.</small>
        </section>
      </div>
      <div class="work">
        <div class="editor">
          <div class="bar"><span>${esc(c.lang)} · ${ingles ? 'se corrige línea por línea' : c.runnable ? 'se comprueba ejecutándolo' : 'se revisa con reglas, sin ejecutarlo'}</span><span><kbd>Ctrl</kbd> + <kbd>Enter</kbd> para corregir</span></div>
          <div class="code">
            <div class="gutter" id="gutter" aria-hidden="true"></div>
            <div class="area"><pre class="hl" aria-hidden="true"><code id="hl"></code></pre><textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Tu solución" aria-describedby="tabhelp"></textarea></div>
          </div>
        </div>
        <div id="vista-previa"></div>
        <div class="actions">
          ${c.ejecutable ? '<button class="btn" id="run" type="button">▶ Ejecutar</button>' : ''}
          <button class="btn primary" id="grade" type="button">${ingles ? 'Corregir' : 'Corregir mi código'}</button>
          <a class="btn" id="nextBtn" href="#/reto/${c.next || ''}" hidden>Siguiente reto</a>
          <button class="btn fantasma" id="reset" type="button" title="Empezar de nuevo (borra lo que escribiste)">↺ Empezar de nuevo</button>
        </div>
        <p id="tabhelp"${ingles ? ' hidden' : ''}><small>Tab mete sangría. Para salir del editor con el teclado, pulsa Esc y luego Tab.</small></p>
        <section class="consola" aria-label="Salida y pruebas">
          <h2>Salida y pruebas</h2>
          <div id="out" aria-live="polite"><p class="vacia">Escribe ${ingles ? 'tus respuestas' : 'tu código'} y pulsa <b>Corregir</b>.${c.ejecutable ? ' Con <b>Ejecutar</b> puedes probar sin que cuente.' : ''}</p></div>
        </section>
        <div id="sol"></div>
      </div>
    </div>`;

  const ta = $('#code'), gutter = $('#gutter');
  function remember(code, error = '') {
    personal.write('draft',{code,id:c.id,title:c.title,error:String(error).slice(0,400)});
  }
  function evidence(code,ok,error,kind,score) {
    remember(code,error);
    const method = /\bdef\s+(\w+)\s*\([^)]*\)[\s\S]*\b\1\s*\(/.test(code) ? 'recursion'
      : /\[[^\]]+\bfor\b[^\]]+\]/.test(code) ? 'comprehension'
      : /\b(for|while)\b/.test(code) ? 'loop' : /\b(sum|max|min|map|filter|sorted)\(/.test(code) ? 'builtins' : 'direct';
    personal.record({kind,id:c.id,title:c.title,concept:c.learn?.[0] || c.title,ok,help:helped,method,
      seconds:(Date.now()-started)/1000,error:window.ForjaEspacio.diagnosis(error),score});
  }
  $('#fp-ask')?.addEventListener('click', () => {
    markHelp();
    const draft = personal.read('draft',{});
    remember(ta.value,draft.id === c.id ? draft.error : '');
  });
  $('.brief').addEventListener('click', e => {
    if (e.target.closest('.tutor-local a, details:not(:has(.mision)) summary')) markHelp();
  });
  // Lo escrito sin enviar se guarda en este navegador: ir a la lección y volver no lo borra.
  const claveBorrador = `forja:${state.usuario}:${c.id}` + (exam ? ':examen' : memoria ? ':memoria' : '');
  const borrador = {
    leer() { try { return localStorage.getItem(claveBorrador); } catch { return null; } },
    guardar(texto) { try { localStorage.setItem(claveBorrador, texto); } catch { /* sin almacenamiento */ } },
    borrar() { try { localStorage.removeItem(claveBorrador); } catch { /* sin almacenamiento */ } },
  };
  ta.value = borrador.leer() ?? c.code;
  ta.addEventListener('input', () => borrador.guardar(ta.value));
  // La lista de la izquierda se marca sola mientras escribes (las mismas comprobaciones que usa la corrección).
  const marcas = [...document.querySelectorAll('.lista-ok li')];
  const comprobaciones = (c.checks || []).map((k) => new RegExp(k.src, k.flags));
  const updateTutor = ForjaTutor.mount($('.tutor-local'), c);
  let lastGrade = c.last;
  const updateStep = () => updateTutor(
    (c.checks || []).filter((_, i) => !marcas[i].classList.contains('hecho')).map(k => k.label),
    lastGrade, aprobado()
  );
  const marca = () => {
    const limpio = sinComentarios(c.lang, ta.value);
    marcas.forEach((li, i) => {
      const hecho = comprobaciones[i].test(limpio);
      li.classList.toggle('hecho', hecho);
      $('.sr', li).textContent = hecho ? ': hecho' : ': pendiente';
    });
  };
  marca();
  updateStep();
  ta.addEventListener('input', () => {
    lastGrade = null;
    marca();
    updateStep();
  });
  // El código se pinta en una capa que va debajo del cuadro de texto transparente; los dos se desplazan juntos.
  const capa = $('#hl'), conColor = Boolean(hlLang(c.lang));
  if (conColor) $('.area').classList.add('con-color');
  // La capa mide lo mismo que la parte visible del cuadro (sin sus barras): así el color no se separa del texto.
  const alinea = () => {
    if (!conColor) return;
    const pre = capa.parentElement;
    pre.style.width = `${ta.clientWidth}px`; pre.style.height = `${ta.clientHeight}px`;
    pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft;
  };
  const lines = () => {
    gutter.textContent = Array.from({ length: ta.value.split('\n').length }, (_, i) => i + 1).join('\n');
    if (conColor) capa.innerHTML = pintaCodigo(ta.value, c.lang) + '\n';
    alinea();
  };
  lines();
  ta.addEventListener('input', lines);
  ta.addEventListener('scroll', () => { gutter.scrollTop = ta.scrollTop; alinea(); });
  new ResizeObserver(alinea).observe(ta);
  let escaped = false;
  ta.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { escaped = true; return; }
    if (e.key === 'Tab' && !e.shiftKey && !escaped) {
      e.preventDefault();
      const pad = c.lang === 'yaml' ? '  ' : '    ';
      ta.setRangeText(pad, ta.selectionStart, ta.selectionEnd, 'end'); lines();
    } else if (e.key !== 'Tab') escaped = false;
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); submit(); }
  });
  ta.addEventListener('blur', () => { escaped = false; });
  const hoja = ingles ? window.ForjaHojaIngles($('.editor'), ta, { esc, inicio: c.starter, enviar: () => submit(), oir: c.dictado ? (n, ritmo) => speak(c.voz.find((v) => v.n === n).texto, ritmo) : null }) : null;
  if (!hoja) tecladoMovil(ta, c.lang);
  if (c.lang === 'html') vistaPrevia($('#vista-previa'), ta);
  document.documentElement.style.setProperty('--top-h', `${$('.top')?.offsetHeight || 84}px`);

  $('#hintBtn')?.addEventListener('click', () => {
    if (exam) return;
    markHelp();
    if (shownHints < c.hints.length) {
      $('#hints').insertAdjacentHTML('beforeend', `<div class="hint">${esc(c.hints[shownHints++])}</div>`);
    }
    if (shownHints >= c.hints.length) $('#hintBtn').hidden = true;
  });
  $('.ir-editor').addEventListener('click', () => $('.work').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth' }));
  $('#reset').addEventListener('click', () => {
    if (ta.value !== c.starter && !confirm('¿Empezar de nuevo? Se borra lo que escribiste en este reto.')) return;
    ta.value = c.starter; borrador.borrar(); lines(); lastGrade = null; marca(); updateStep();
    if (hoja) { hoja.pinta(); hoja.primera(); } else ta.focus();
  });

  // La solución es un botón pequeño: no ocupa sitio hasta que la pides.
  function renderSolution(ch, fresh) {
    if (ch.memoria) { $('#sol').textContent = ''; return; }
    if (exam || (personal.mode === 'entrenamiento' && ch.status !== 'done')) {
      $('#sol').textContent = exam ? 'Examen sin pistas ni soluciones.' : 'Practica con el profesor antes de comparar una solución.';
      return;
    }
    $('#sol').innerHTML = ch.solutionUnlocked
      ? `<details class="pliegue solution"><summary>Ver una solución para comparar</summary><pre class="${fresh ? 'reveal' : ''}"><code>${esc(ch.solution)}</code></pre></details>`
      : `<p class="sol-cerrada">${lockIcon}<span>La solución se abre con tu primer intento.</span></p>`;
    $('#sol details')?.addEventListener('toggle', e => { if (e.target.open) markHelp(); });
  }
  function renderNext(ch) {
    const btn = $('#nextBtn');
    btn.hidden = memoria || !(ch.best >= state.pass && ch.next);
    if (ch.next) btn.href = ch.recorridoSiguiente ? `#/aprende/${ch.next}` : `#/reto/${ch.next}`;
    $('#best').textContent = ch.best ? `Mejor nota: ${ch.best}/10` : '';
  }
  renderSolution(c, false);
  renderNext(c);
  renderVoz(c);
  const ejemplo = $('.howto .ejemplo .say'); // el ejemplo resuelto de inglés se oye al pulsarlo
  if (ejemplo) {
    ejemplo.addEventListener('click', () => speak(ejemplo.textContent));
    ejemplo.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); speak(ejemplo.textContent); } });
  }
  if (c.last) renderResult(c.last, false);

  function renderResult(r, animate) {
    if (exam) {
      $('#out').textContent = r.empty ? 'Entrega una respuesta.' : 'Resultado de examen · ' + r.score + '/10';
      return;
    }
    lastGrade = r;
    updateStep();
    const pass = aprobado();
    const col = r.score >= pass ? 'var(--azul)' : r.score >= 4 ? 'var(--racha)' : 'var(--rojo)';
    const verdict = r.score >= 9 ? '¡Como un profesional!' : r.score >= pass ? '¡Reto superado!' : r.score >= 4 ? 'Casi, sigue puliendo' : 'Todavía no';
    const fallan = r.tests ? r.tests.filter((x) => !x.ok).length : 0;
    const sub = r.score >= pass && memoria ? 'Lo escribiste sin mirar: ya es tuyo.'
      : r.score >= pass ? 'Se abrió el siguiente reto. Compara con la solución y busca qué harías distinto.'
      : r.runError ? 'Tu código no llegó a ejecutarse. Casi siempre es un paréntesis, una comilla o la sangría.'
        : fallan ? `Fallan ${fallan} pruebas. Arregla solo la primera ✗ y vuelve a corregir.` : `Con ${pass} o más superas el reto. Arregla una cosa de "Qué mejorar" y vuelve a corregir.`;
    const list = (arr, empty) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p class="none">${empty}</p>`);
    $('#out').innerHTML = `
      <div class="veredicto">
        <div class="ring" style="--rc:${col}">
          <svg width="72" height="72" viewBox="0 0 112 112" aria-hidden="true"><circle class="bg" cx="56" cy="56" r="44"/><circle class="fg" cx="56" cy="56" r="44" style="stroke-dashoffset:${animate ? 276.46 : 276.46 * (1 - r.score / 10)}"/></svg>
          <b>${esc(r.score)}<small>de 10</small></b>
        </div>
        <div class="verdict"><h3>${verdict}</h3><p>${sub}</p></div>
      </div>
      ${memoria ? `<p><a class="btn${r.score >= pass ? ' primary' : ''}" href="#/dia">Seguir con lo de hoy</a></p>` : ''}
      ${testsBlock(r)}
      <details class="pliegue"${r.score >= pass ? '' : ' open'}><summary>Qué mejorar y qué aprender</summary>
        <div class="feedback">
          <div><h3>Lo que hiciste bien</h3>${list(r.bien, 'Todavía nada. Empieza por lo básico del enunciado.')}</div>
          <div><h3>Qué mejorar</h3>${list(r.mejorar, 'Nada pendiente en esta rúbrica.')}</div>
          <div><h3>Qué aprender</h3>${list(r.aprender, 'Sigue con el siguiente reto.')}</div>
          <div><h3>Dónde buscar</h3>${r.buscar?.length ? `<ul>${r.buscar.map((x) => `<li><a href="${esc(window.ForjaRecursos.enlaceDe(x))}" target="_blank" rel="noopener noreferrer">${esc(x)}</a></li>`).join('')}</ul>` : '<p class="none">Prueba la documentación oficial.</p>'}<p><a href="#/recursos">Más sitios donde buscar</a></p></div>
        </div>
        <p class="fuente">${(r.source === 'claude' ? 'Te corrigió Claude (tu código se envió a Anthropic para corregirlo)' : 'Corrección local') + (r.executed ? ', ejecutando tu código.' : ' por rúbrica.')}</p>
      </details>`;
    if (animate) requestAnimationFrame(() => requestAnimationFrame(() => {
      const fg = $('.ring .fg'); if (fg) fg.style.strokeDashoffset = 276.46 * (1 - r.score / 10);
    }));
  }

  // Ejecutar: corre tu código para experimentar. No corrige, no guarda y no cuenta como intento.
  async function ejecutar() {
    const btn = $('#run');
    btn.disabled = true; btn.textContent = 'Ejecutando…';
    try {
      const code = ta.value;
      const r = await postJson('/api/run', { id: c.id, code, explorar:true });
      if (r.error && !r.unavailable) evidence(code,false,r.error,'run');
      if (ta.isConnected) { $('#out').innerHTML = ejecucionBlock(r); $('.consola').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'nearest' }); }
    } catch (e) {
      if (e instanceof SinSesion) { authPage(); return; }
      toast(e.message);
    }
    btn.disabled = false; btn.textContent = '▶ Ejecutar';
  }
  $('#run')?.addEventListener('click', ejecutar);

  async function submit() {
    const btn = $('#grade');
    if (btn.disabled) return; // ya está corrigiendo (p. ej. Ctrl+Enter dos veces)
    btn.disabled = true; btn.textContent = 'Corrigiendo…';
    try {
      const rachaAntes = state.hoy.racha;
      const code = ta.value;
      const { result, challenge, state: st } = await postJson('/api/submit', { id: c.id, code, explorar:true, examen:exam, memoria });
      if (!result.empty && Number.isFinite(result.score)) {
        const ok = result.score >= st.pass;
        evidence(code,ok,result.runError || (ok ? '' : 'Resultado incorrecto'),memoria ? 'memoria' : 'challenge',result.score);
        if (ok) personal.write(helpKey,false);
      }
      if (!exam && (memoria ? result.score >= st.pass : challenge.code === code) && ta.value === code) borrador.borrar();
      // Corregir tarda: si mientras tanto te fuiste a otra página, el resultado no se pinta en ella.
      if (!ta.isConnected) {
        refresh().catch(() => {});
        toast(`${c.title}: ${result.score}/10`);
        return;
      }
      const wasUnlocked = c.solutionUnlocked;
      // De memoria no hay lista de comprobaciones en pantalla: al aprobar tampoco se añade.
      c = { ...c, ...challenge, ...(memoria ? { checks: c.checks } : {}) };
      renderResult(result, true);
      hoja?.marca(result.tests);
      renderSolution(challenge, !wasUnlocked && challenge.solutionUnlocked);
      renderNext(challenge);
      if (!wasUnlocked && challenge.solutionUnlocked) renderVoz(c);
      refresh().catch(() => {}); // la nota ya está guardada y a la vista: si esto falla, no se pierde nada
      if (result.score >= st.pass) {
        confetti();
        toast(esMision ? `¡Misión cumplida con ${result.score}/10!` : `¡Superado con ${result.score}/10!`);
      } else if (st.hoy.racha > rachaAntes) toast(`Tu fuego sigue vivo: ${dias(st.hoy.racha)} de racha`);
      $('.consola').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'nearest' });
    } catch (e) {
      if (e instanceof SinSesion) { authPage(); return; }
      toast(e.message);
    }
    btn.disabled = false; btn.textContent = ingles ? 'Corregir' : 'Corregir mi código';
  }
  $('#grade').addEventListener('click', submit);
}

// ── Guía ──────────────────────────────────────────────────
async function guidePage() {
  nav('guia');
  document.title = 'Guía · Forja de código';
  const g = await api('/api/guide');
  const cur = state.rank.index;
  main.innerHTML = `<div class="guide">
    <h1>Guía de estudio</h1>
    ${window.estudio.guia}
    <p class="lead">Los retos te dan la práctica. Esta guía te dice en qué orden avanzar, qué hábitos importan y dónde seguir cuando termines.</p>

    <section class="verdict-box">
      <h2>${esc(g.veredicto.titulo)}</h2>
      ${g.veredicto.texto.map((p) => `<p>${esc(p)}</p>`).join('')}
    </section>

    <section>
      <h2>Tu plan de 12 meses</h2>
      <p>Un orden realista si practicas a diario. Ajusta los tiempos a tu ritmo, pero no te saltes los proyectos.</p>
      <ol class="steps plan">${g.plan.map((p) => `<li><b>${esc(p.t)}</b><span>${esc(p.d)}</span></li>`).join('')}</ol>
    </section>

    <section>
      <h2>Tu camino por rangos</h2>
      <p>Tu rango sube con la suma de tus mejores notas. Hay ${state.maxXp} puntos en juego.</p>
      <ol class="steps">${g.stages.map((s, i) => `<li class="${i === cur ? 'on' : ''}"><b>${esc(s.name)}</b><span>${esc(s.text)}</span><em>${s.xp} XP${i === cur ? ', estás aquí' : ''}</em></li>`).join('')}</ol>
    </section>

    <section>
      <h2>Hábitos que te vuelven experto</h2>
      <p>Forja te corrige, pero lo que aprendes depende de cómo practicas.</p>
      <div class="grid">${g.habits.map((h) => `<div class="card"><h3>${esc(h.t)}</h3><p>${esc(h.d)}</p></div>`).join('')}</div>
    </section>

    <section>
      <h2>Agentes, arneses e ingeniería de IA</h2>
      <p>${esc(g.agentes.intro)}</p>
      <div class="grid">${g.agentes.piezas.map((p) => `<div class="card"><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></div>`).join('')}</div>
      <p class="note"><strong>Modelos abiertos y Hermes.</strong> ${esc(g.agentes.hermes)}</p>
      <h3 style="margin:28px 0 10px;font-size:1.3rem">Reglas de ingeniería para agentes</h3>
      <ul class="rules">${g.agentes.ingenieria.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
    </section>

    <section>
      <h2>Un proyecto real por ruta</h2>
      <p>Los retos entrenan piezas sueltas. Los proyectos las juntan y son lo que enseñas en una entrevista.</p>
      <div class="grid">${g.proyectos.map((p) => `<div class="card"><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><p class="tag">${esc(p.ruta)}</p></div>`).join('')}</div>
    </section>

    <section>
      <h2>Lo que Forja no cubre</h2>
      <p>${esc(g.huecos.intro)}</p>
      <div class="grid">${g.huecos.items.map((h) => `<div class="card"><h3>${esc(h.t)}</h3><p>${esc(h.d)}</p><p class="tag">${esc(h.r)}</p></div>`).join('')}</div>
    </section>

    <section>
      <h2>Para conseguir y mejorar tu empleo</h2>
      <ol class="rules">${g.empleo.pasos.map((p) => `<li>${esc(p)}</li>`).join('')}</ol>
      <h3 style="margin:28px 0 10px;font-size:1.3rem">Certificaciones que suelen pesar</h3>
      <div class="grid">${g.empleo.certs.map((c) => `<div class="card"><h3>${esc(c.n)}</h3><p>${esc(c.d)}</p></div>`).join('')}</div>
      <p class="note">${esc(g.empleo.nota)}</p>
    </section>

    <section>
      <h2>Cómo dejar de depender de otros</h2>
      <p>Ser independiente es saber resolver lo que no sabes. Estos seis hábitos lo construyen.</p>
      <div class="grid">${g.independencia.map((h) => `<div class="card"><h3>${esc(h.t)}</h3><p>${esc(h.d)}</p></div>`).join('')}</div>
    </section>

    <section>
      <h2>Camino a senior</h2>
      <p>${esc(g.senior.intro)}</p>
      <div class="grid">${g.senior.diferencias.map((d) => `<div class="card"><h3>${esc(d.t)}</h3><p>${esc(d.d)}</p></div>`).join('')}</div>
      <h3 style="margin:28px 0 10px;font-size:1.3rem">Los siguientes 12 meses después de la Parte 1</h3>
      <ol class="steps plan">${g.senior.plan.map((p) => `<li><b>${esc(p.t)}</b><span>${esc(p.d)}</span></li>`).join('')}</ol>
      <h3 style="margin:28px 0 10px;font-size:1.3rem">Hábitos de un senior</h3>
      <div class="grid">${g.senior.habitos.map((h) => `<div class="card"><h3>${esc(h.t)}</h3><p>${esc(h.d)}</p></div>`).join('')}</div>
      <h3 style="margin:28px 0 10px;font-size:1.3rem">Lecturas para el nivel senior</h3>
      <ul class="rules">${g.senior.lecturas.map(([t, d]) => `<li><strong>${esc(t)}.</strong> ${esc(d)}</li>`).join('')}</ul>
    </section>

    <section class="res">
      <h2>Dónde buscar</h2>
      <p>Documentación, librerías, práctica e ideas para tus proyectos, con un buscador.</p>
      <p><a class="btn primary" href="#/recursos">Abrir Recursos</a></p>
      <h3>Libros que se quedan</h3><ul>${g.libros.map(([n, d]) => `<li><b>${esc(n)}</b><p>${esc(d)}</p></li>`).join('')}</ul>
    </section>
  </div>`;
}

// ── Router ────────────────────────────────────────────────
let primeraCarga = true;
async function route() {
  // «Saltar al contenido» y los enlaces dentro de una página usan #algo, sin barra: no cambian de página.
  const ancla = /^#[^/]/.test(location.hash);
  if (ancla && !primeraCarga) return;
  try {
    // Con un progreso dañado no hay estado que enseñar, pero la página del iPhone tiene que abrirse: ahí se recupera.
    if (window.forjaMovil && location.hash === '#/iphone') await refresh().catch(() => {}); else await refresh();
    if (!state) { await iphonePage(); return; }
    const h = ancla ? '' : location.hash.replace(/^#\/?/, '');
    const existe = window.rutaExiste(h);
    const custom = await window.ForjaEspacio.enter(existe ? h : 'error',{main,state,esc,api,postJson,nav,toast,decir,todayHtml});
    if (custom) { /* Rendered by the personal workspace. */ }
    else if (!existe) window.paginaError(main);
    else if (h.startsWith('reto/')) await challengePage(h.slice(5));
    else if (h.startsWith('aprende/')) await aprendePage(h.slice(8));
    else if (h.startsWith('practica/')) await practicaPage(h.slice(9));
    else if (h === 'ninos' || h.startsWith('ninos/')) await ninosPage(h.split('/').slice(1));
    else if (h === 'aventura' || h.startsWith('aventura/')) await aventuraPage(h.split('/').slice(1));
    else if (h === 'guia') await guidePage();
    else if (h === 'iphone') await iphonePage();
    else if (h.startsWith('ingenieria/') || h.split('/').slice(0, 2).join('/') === 'ingles/comunicacion') {
      nav(h.split('/')[0]);
      window.mostrarTaller(window.ForjaEspacio.current());
    }
    else if (h === 'ingles' || h.startsWith('ingles/')) {
      nav('ingles');
      document.title = 'Inglés · Forja de código';
      window.mostrarIngles(main, h.split('/')[1], state.tracks);
    }
    else if (h === 'arquitectura' || h.startsWith('arquitectura/')) {
      nav('arquitectura');
      document.title = 'Arquitectura · Forja de código';
      window.mostrarArquitectura(main, h.split('/')[1]);
    }
    else if (h === 'ingenieria') {
      nav('ingenieria');
      document.title = 'Ingeniería de Software · Forja de código';
      const { lecciones } = await api('/api/lessons');
      if (location.hash === '#/ingenieria') window.mostrarIngenieria(main, lecciones, state.tracks, esc);
    }
    else if (h === 'habilidades') {
      nav('habilidades');
      document.title = 'Las 7 habilidades · Forja de código';
      window.mostrarHabilidades(main, state.tracks, esc);
    }
    else if (h === 'pagos') {
      nav('pagos');
      document.title = 'Pagos y Google · Forja de código';
      window.mostrarPagos(main, state.tracks, esc);
    }
    else if (h === 'trabajo' || h.startsWith('trabajo/')) {
      nav('trabajo');
      document.title = 'Trabajo · Forja de código';
      window.mostrarTrabajo(document.getElementById('main'), h.split('/')[1]);
    }
    else if (h === 'editor') {
      nav('editor');
      document.title = 'Editor · Forja de código';
      window.ForjaEditor(main);
    }
    else if (h === 'colombia' || h.startsWith('colombia/')) {
      nav('colombia');
      window.mostrarColombia(main, h.split('/')[1]);
    }
    else if (h.startsWith('repasar/')) await lessonPage(h.slice(8));
    else if (h === 'aprender') await lessonsPage();
    else if (h.startsWith('leccion/')) await lessonPage(h.slice(8));
    else window.paginaError(main);
    window.ForjaEspacio.after();
  } catch (e) {
    if (e instanceof SinSesion) authPage();
    else main.innerHTML = `<div class="panel"><h2>No se pudo cargar</h2><p>${esc(e.message)}${window.forjaMovil ? '</p><p><a class="btn" href="#/iphone">Recuperar mi progreso</a>' : '. Comprueba que Forja esté encendida: ábrela desde su acceso directo o con iniciar.bat.'}</p></div>`;
  }
  if (location.hash.startsWith('#/repasar/') && $('#memoria')) {
    $('#memoria').focus();
    $('#memoria').scrollIntoView();
    primeraCarga = false;
    return;
  }
  window.scrollTo(0, 0);
  // Tras navegar, el lector de pantalla y el teclado empiezan en el contenido nuevo.
  if (!primeraCarga && !document.body.classList.contains('sin-sesion')) main.focus({ preventScroll: true });
  primeraCarga = false;
}
addEventListener('hashchange', route);
route();
