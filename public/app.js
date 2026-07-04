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
  if (!r.ok) throw new Error(data.error || 'Error');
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
      if (code) { out.push(`<pre class="dibujo"><code>${esc(code.join('\n'))}</code></pre>`); code = null; }
      else { flush(); flushTable(); code = []; }
    } else if (code) code.push(line);
    else if (line.startsWith('|')) { flush(); table.push(line.trim()); }
    else if (line.startsWith('- ')) { flushTable(); list.push(inline(line.slice(2))); }
    else { flush(); flushTable(); if (line.trim()) out.push(`<p>${inline(line)}</p>`); }
  }
  if (code) out.push(`<pre class="dibujo"><code>${esc(code.join('\n'))}</code></pre>`);
  flush(); flushTable();
  return out.join('');
}

// Colores del código: highlight.js (carpeta /vendor). Si no cargara, el código se ve en un solo color y todo sigue funcionando.
const HL_LANG = { python: 'python', java: 'java', javascript: 'javascript', sql: 'sql', bash: 'bash', yaml: 'yaml', dockerfile: 'dockerfile', hcl: 'ini', json: 'json', markdown: 'markdown' };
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
  const fuera = lit ? '#12b5d0' : '#3b5560', dentro = lit ? '#c4fbff' : '#8aa7b0';
  const cara = lit
    ? '<circle cx="26" cy="57" r="3.2" fill="#141414"/><circle cx="38" cy="57" r="3.2" fill="#141414"/><path d="M27 64q5 4.5 10 0" stroke="#141414" stroke-width="3" fill="none" stroke-linecap="round"/>'
    : '<path d="M23 57h6M35 57h6" stroke="#141414" stroke-width="3" stroke-linecap="round"/><path d="M29 65h6" stroke="#141414" stroke-width="3" stroke-linecap="round"/>';
  return `<svg viewBox="0 0 64 80" aria-hidden="true"><path d="M32 4C40 18 56 28 56 50C56 66 45 76 32 76S8 66 8 50C8 38 16 30 20 22C22 32 26 36 30 36C28 24 28 14 32 4Z" fill="${fuera}" stroke="#141414" stroke-width="3.5" stroke-linejoin="round"/><path d="M32 34C38 44 46 50 46 58C46 68 40 72 32 72S18 68 18 58C18 52 24 46 32 34Z" fill="${dentro}"/>${cara}</svg>`;
}

const aprobado = () => state?.pass ?? 7; // la manda el servidor; 7 solo por si aún no ha llegado
const scoreClass = (n) => (n >= aprobado() ? 'ok' : n >= 4 ? 'mid' : 'low');
const track = (id) => state.tracks.find((t) => t.id === id);
const dias = (n) => `${n} día${n === 1 ? '' : 's'}`;

function testsBlock(r) {
  if (r.runError) return `<div class="runlog bad"><h3>Tu código no pudo ejecutarse</h3><pre>${esc(r.runError)}</pre></div>`;
  if (r.runNote) return `<div class="runlog"><h3>No se ejecutó</h3><p>${esc(r.runNote)}</p></div>`;
  if (!r.tests) return '';
  const ok = r.tests.filter((t) => t.ok).length;
  return `<div class="runlog"><h3>Pruebas: pasan ${ok} de ${r.tests.length}</h3><ul>${r.tests.map((t) => `<li class="${t.ok ? 'pass' : 'fail'}"><span aria-hidden="true">${t.ok ? '✓' : '✗'}</span><span class="sr">${t.ok ? 'Pasa: ' : 'Falla: '}</span>${esc(t.name)}</li>`).join('')}</ul></div>`;
}

function renderRank() {
  const { xp, maxXp, rank, hoy } = state;
  const target = rank.next ? rank.next.xp : maxXp;
  $('#brandChispa').innerHTML = chispa(true);
  $('#rank').innerHTML = `
    <span class="flamita ${hoy.racha ? 'on' : ''}" title="Días seguidos practicando">${chispa(hoy.racha > 0)}${hoy.racha}<span class="sr"> ${dias(hoy.racha)} de racha</span></span>
    <div class="who">
      <strong>${esc(rank.name)}</strong>
      <div class="xpbar" role="progressbar" aria-label="Puntos de experiencia" aria-valuemin="0" aria-valuemax="${maxXp}" aria-valuenow="${xp}"><i style="transform:scaleX(${Math.min(1, xp / maxXp)})"></i></div>
      <small>${xp} XP${rank.next ? `, te faltan ${target - xp} para ${esc(rank.next.name)}` : ''}</small>
    </div>`;
}

// Las rutas alternan los colores de la paleta (amarillo, azul, rojo y azul claro) en lugar de los suyos propios.
const PALETA = ['#22E5FF', '#7DF3FF', '#12B5CC', '#B9F8FF'];

async function refresh() {
  const rangoAntes = state?.rank.index;
  state = await api('/api/state');
  state.tracks.forEach((t, i) => { t.color = PALETA[i % PALETA.length]; });
  for (const m of state.hoy.misiones) if (m.tipo === 'reto') m.color = state.tracks.find((t) => t.id === m.track)?.color || m.color;
  // El lector de pantalla solo oye el rango cuando sube (no en cada página).
  if (rangoAntes !== undefined && state.rank.index > rangoAntes) toast(`¡Subes de rango! Ahora eres ${state.rank.name}.`);
  document.body.classList.remove('sin-sesion');
  renderRank();
  $('#user').innerHTML = `<span class="who-name" title="Has entrado como ${esc(state.usuario)}">${esc(state.usuario)}</span><button class="btn small" id="salir" type="button">Salir</button>`;
  $('#salir').addEventListener('click', salir);
}

// ── Cuenta: entrar, crear cuenta y salir ──────────────────
async function salir() {
  try { await postJson('/api/auth/salir', {}); } catch { /* aunque falle, se vuelve a la pantalla de entrar */ }
  state = null;
  location.hash = '#/';
  authPage();
}

async function authPage(modo) {
  document.body.classList.add('sin-sesion');
  $('#rank').innerHTML = ''; $('#user').innerHTML = '';
  $('#brandChispa').innerHTML = chispa(true);
  document.title = 'Entrar · Forja de código';
  let me = { hayCuentas: true, progresoAnterior: false };
  try { me = await api('/api/auth/me'); } catch { /* se muestra el formulario igualmente */ }
  modo = modo || (me.hayCuentas ? 'entrar' : 'registro');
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
      <input id="clave" name="clave" type="password" autocomplete="${registro ? 'new-password' : 'current-password'}" required minlength="6" aria-describedby="claveAyuda">
      <small id="claveAyuda">${registro ? 'Al menos 6 caracteres. Apúntala: no se puede recuperar.' : 'La sesión dura 30 días en este ordenador.'}</small>
      ${registro && me.invitacion ? `<label for="invitacion">Código de invitación</label>
      <input id="invitacion" name="invitacion" autocomplete="off" spellcheck="false" required aria-describedby="invitacionAyuda">
      <small id="invitacionAyuda">Te lo da quien gestiona este Forja.</small>` : ''}
      <p class="auth-error" id="authError" role="alert"></p>
      <button class="btn primary" type="submit">${registro ? 'Crear cuenta y empezar' : 'Entrar'}</button>
    </form>
    <p class="auth-switch">${registro
      ? (me.hayCuentas ? '¿Ya tienes cuenta? <a href="#" id="cambiar">Entra</a>' : '')
      : '¿Eres nuevo? <a href="#" id="cambiar">Crea tu cuenta</a>'}</p>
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

// ── App: instalarla y avisar al servidor de que sigue abierta ──
let instalar = null;
addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  instalar = e;
  $('#instalar').hidden = false;
});
$('#instalar').addEventListener('click', async () => {
  if (!instalar) return;
  instalar.prompt();
  await instalar.userChoice;
  instalar = null;
  $('#instalar').hidden = true;
});
addEventListener('appinstalled', () => { $('#instalar').hidden = true; toast('Forja ya está instalada como app'); });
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
    ? `<a class="btn primary ya" href="${pendiente.tipo === 'leccion' ? '#/leccion/' : '#/reto/'}${pendiente.id}">${hechas ? 'Seguir con la siguiente misión' : racha ? 'Empezar la misión de hoy' : 'Empezar mi primera misión'} <span aria-hidden="true">→</span></a><small class="ya-nota">${pendiente.tipo === 'leccion' ? `Lección de ${pendiente.min} min.` : 'Te enseño cómo se hace antes de que escribas nada.'}</small>`
    : '';
  const mision = (m) => {
    const href = m.tipo === 'leccion' ? `#/leccion/${m.id}` : `#/reto/${m.id}`;
    const tipo = m.tipo === 'leccion' ? 'Lee la lección' : m.repaso ? `Repaso de ${m.ruta}` : `Reto de ${m.ruta}`;
    const go = m.done ? '¡Hecha!' : m.tipo === 'leccion' ? `${m.min} min` : m.repaso ? 'Repasar' : 'Jugar';
    const ico = m.done ? icons.check : m.tipo === 'leccion' ? icons.book : icons.code;
    const c = m.tipo === 'reto' ? `style="--c:${m.color}"` : '';
    return `<a class="mission ${m.done ? 'done' : ''}" href="${href}" ${c}>
      <span class="ico">${ico}</span>
      <span><b>${esc(m.titulo)}</b><small>${esc(tipo)}</small></span>
      <span class="go">${go}</span></a>`;
  };
  const all = state.tracks.filter((t) => (t.part || 1) < 3).flatMap((t) => t.challenges.map((c) => ({ ...c, track: t })));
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
    const badge = c.best ? `<span class="badge ${scoreClass(c.best)}">${c.best}/10</span>` : '';
    const why = c.lock === 'part' ? 'Se abre al terminar la Parte 1' : 'Supera el anterior para abrirlo';
    const intentos = c.attempts ? `${c.attempts} intento${c.attempts > 1 ? 's' : ''}` : '¡Te toca!';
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
    ${todayHtml()}
    <header class="part-head">
      <h2>Parte 1: Fundamentos</h2>
      <p>Cada camino va de fácil a difícil. Con ${state.pass} de 10 o más, superas el reto y se abre el siguiente. ${grader} ¿Primera vez? Sigue <a href="#/leccion/l-plan-4-semanas">el plan de 4 semanas</a> y empieza por el camino <strong>Python paso a paso</strong>.</p>
    </header>
    <div class="map">${p1.map(trailHtml).join('')}</div>
    <header class="part-head ${p2s.unlocked ? 'open' : 'closed'}">
      <h2>Parte 2: Senior</h2>
      <p>${p2text}</p>
      ${gate}
    </header>
    <div class="map">${p2.map(trailHtml).join('')}</div>
    <header class="part-head">
      <h2>Parte 3: Inglés</h2>
      <p>Va aparte: no cierra nada ni suma a tu rango. Llevas ${p3done} de ${p3all.length}. Empieza por <a href="#/leccion/l-en-metodo">el método</a> y pulsa los ejemplos de cada lección para oírlos.</p>
    </header>
    <div class="map">${p3.map(trailHtml).join('')}</div>`;
}

// Confeti: solo al superar un reto, y nunca con movimiento reducido.
function confetti() {
  if (reduceMotion()) return;
  const colores = ['#22E5FF', '#7DF3FF', '#12B5CC', '#B9F8FF', '#FFFFFF'];
  const box = document.createElement('div');
  box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
  box.innerHTML = Array.from({ length: 40 }, () => {
    const left = Math.random() * 100, x = (Math.random() - 0.5) * 240, r = (Math.random() - 0.5) * 1080;
    return `<i style="left:${left}%;background:${colores[Math.floor(Math.random() * colores.length)]};--x:${x}px;--r:${r}deg;--d:${1.3 + Math.random()}s;animation-delay:${Math.random() * 0.25}s"></i>`;
  }).join('');
  document.body.append(box);
  setTimeout(() => box.remove(), 2800);
}

// ── Pestaña "Aprende cómo" de cada reto ───────────────────
// Orden de aprendizaje: la idea → un ejemplo parecido resuelto → tu plan paso a paso. Lo de consulta va plegado.
function guiaHtml(g, leccion, lang) {
  if (!g) return '';
  const lista = (titulo, items, cls) => (items?.length ? `<div class="howto-box ${cls}"><h3>${titulo}</h3><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '');
  const plegado = (titulo, cuerpo) => `<details class="howto-mas"><summary>${titulo}</summary>${cuerpo}</details>`;
  const codigo = (texto, color) => `<pre><code>${color ? pintaCodigo(texto, lang) : esc(texto)}</code></pre>`;
  const a = g.aprende;
  return `<div class="howto">
    ${a ? `<div class="howto-box idea"><h3>La idea</h3>${prose(a.idea)}</div>
    <div class="howto-box parecido"><h3>Ejemplo parecido, resuelto: ${esc(a.ejemplo.titulo)}</h3>${codigo(a.ejemplo.codigo, true)}
      <ol>${a.ejemplo.pasos.map((p) => `<li>${esc(p)}</li>`).join('')}</ol></div>` : ''}
    ${!a && leccion?.clave?.length ? `<div class="howto-box idea"><h3>Lo esencial, antes de empezar</h3><ul>${leccion.clave.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p class="howto-mas-lec">¿Quieres verlo con calma y con ejemplos? Lee la lección <a href="#/leccion/${leccion.id}">${esc(leccion.titulo)}</a> (${leccion.min} min).</p></div>` : ''}
    ${g.ejemplo ? `<div class="howto-box ejemplo"><h3>Ejemplo resuelto (línea 1)</h3><p><code>${esc(g.ejemplo.q)}</code> → <code class="say" tabindex="0" role="button" title="Pulsa para oírlo">${esc(g.ejemplo.a)}</code></p>${g.ejemplo.nota ? `<p>${esc(g.ejemplo.nota)}</p>` : ''}</div>` : ''}
    <h3 class="howto-h">${a ? 'Ahora tú, paso a paso' : 'Cómo se hace, paso a paso'}</h3>
    <p class="howto-marca">Marca cada paso cuando lo termines: así ves cuánto te falta.</p>
    <ol class="howto-steps">${g.pasos.map((p, i) => `<li><label><input type="checkbox" data-paso="${i}"><span class="chk" aria-hidden="true"></span><span class="paso-txt"><b>${esc(p.t)}</b><span>${esc(p.d)}</span></span></label></li>`).join('')}</ol>
    ${g.dibujo ? plegado(`Ver el dibujo: ${esc(g.dibujo.titulo)}`, codigo(g.dibujo.arte, false)) : ''}
    ${g.modelo ? plegado(`Plantilla para empezar: ${esc(g.modelo.titulo)}`, codigo(g.modelo.codigo, true)) : ''}
    ${g.trucos?.length || g.trampas?.length ? plegado('Trucos y trampas típicas', `<div class="howto-cols">${lista('Trucos', g.trucos, 'trucos')}${lista('Trampas típicas', g.trampas, 'trampas')}</div>`) : ''}
    ${leccion && (a || !leccion.clave?.length) ? `<p class="howto-leccion">¿Te falta base? Repasa la lección <a href="#/leccion/${leccion.id}">${esc(leccion.titulo)}</a>.</p>` : ''}
  </div>`;
}

// ── Inglés: escuchar y hablar cada frase ──────────────────
function renderVoz(c) {
  const box = $('#voz');
  if (!box || !c.voz) return;
  const filas = c.voz.map((v) => `<li data-n="${v.n}">
      <span class="voz-n">${v.n}</span>
      <span class="voz-txt">${esDictado(c) && !c.solutionUnlocked ? `Frase ${v.n}` : esc(v.texto)}</span>
      <span class="voz-btns">
        <button class="btn mini" type="button" data-oir="1">Oír</button>
        <button class="btn mini" type="button" data-oir="0.6">Lento</button>
        ${esDictado(c) && !c.solutionUnlocked ? '' : '<button class="btn mini" type="button" data-decir>Decirlo</button>'}
      </span>
      <span class="voz-res" aria-live="polite"></span>
    </li>`).join('');
  box.innerHTML = `<div class="panel voz">
    <h2>Escucha y habla</h2>
    <p>${esDictado(c) && !c.solutionUnlocked ? 'Pulsa <b>Oír</b> y escribe la frase en el editor. Usa <b>Lento</b> si va rápido. Cuando envíes tu intento podrás repetirlas en voz alta.' : esDictado(c) ? 'Ya ves cada frase. Compárala con lo que escribiste, óyela otra vez y repítela con <b>Decirlo</b>.' :'Oye cada frase correcta y repítela con <b>Decirlo</b>: el navegador te escucha y marca las palabras que no entendió.'}</p>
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
async function challengePage(id) {
  nav('home');
  let c;
  try { c = await api(`/api/challenge/${id}`); } catch (e) { toast(e.message); location.hash = '#/'; return; }
  const t = track(c.track);
  document.title = `${c.title} · Forja de código`;
  let shownHints = 0;
  const esMision = state.hoy.misiones.some((m) => m.id === c.id && !m.done);
  // La primera vez se entra por "Aprende cómo": antes de escribir hay que saber qué se hace y cómo.
  const inicial = c.guia && !c.attempts && !c.last ? 'aprende' : 'reto';
  const oculto = (n) => (n === inicial ? '' : 'hidden');
  const sel = (n) => (n === inicial ? 'true' : 'false');
  const tabi = (n) => (n === inicial ? '' : 'tabindex="-1"');

  main.innerHTML = `
    <nav class="crumbs" aria-label="Ruta"><a href="#/">Inicio</a><span aria-hidden="true">/</span><span>${esc(t.name)}</span><span aria-hidden="true">/</span><span>${lvl(t, c.level)}</span></nav>
    <div class="challenge" style="--c:${t.color}">
      <div class="brief">
        <h1>${esc(c.title)}</h1>
        <div class="chips">
          <span class="chip track">${lvl(t, c.level)}</span>
          ${esMision ? '<span class="chip">Misión de hoy</span>' : ''}
          <span class="chip" title="${c.runnable ? 'Tu código se ejecuta con pruebas reales' : 'Se corrige con una rúbrica de lo que debe tener'}">${c.runnable ? 'Se prueba de verdad' : 'Por rúbrica'}</span>
          ${c.lesson ? `<a class="chip lesson-chip" href="#/leccion/${c.lesson.id}">Lección: ${esc(c.lesson.titulo)}${c.lesson.leida ? ' ✓' : ''}</a>` : ''}
          <span class="chip" id="best">${c.best ? `Mejor nota: ${c.best}/10` : 'Sin nota aún'}</span>
        </div>
        <div class="coach">
          <div class="coach-chispa">${chispa(true)}</div>
          <div class="coach-txt">
            <p class="coach-mision"><b>Tu misión:</b> ${esc(misionCorta(c.brief))}</p>
            ${c.learn?.length ? `<p class="coach-aprendes"><b>Con esto aprendes:</b> ${c.learn.map(esc).join(' · ')}</p>` : ''}
            ${c.guia ? '<div class="coach-plan"><div class="coach-bar" aria-hidden="true"><i></i></div><span id="planTxt"></span></div>' : ''}
          </div>
        </div>
        <div class="tabs" role="tablist" aria-label="Instrucciones del reto">
          ${c.guia ? `<button type="button" role="tab" id="tab-aprende" aria-controls="pan-aprende" aria-selected="${sel('aprende')}" ${tabi('aprende')}>Aprende cómo</button>` : ''}
          <button type="button" role="tab" id="tab-reto" aria-controls="pan-reto" aria-selected="${sel('reto')}" ${tabi('reto')}>Enunciado</button>
          <button type="button" role="tab" id="tab-pistas" aria-controls="pan-pistas" aria-selected="false" tabindex="-1">Pistas</button>
        </div>
        <div class="tabpanel" role="tabpanel" id="pan-reto" aria-labelledby="tab-reto" ${oculto('reto')}>
          <div class="prose">${prose(c.brief)}</div>
          <div id="voz"></div>
          ${c.guia ? '<button class="btn primary tab-next" type="button" data-ir="aprende">¿No sabes cómo? Mira cómo se hace →</button>' : ''}
        </div>
        ${c.guia ? `<div class="tabpanel" role="tabpanel" id="pan-aprende" aria-labelledby="tab-aprende" ${oculto('aprende')}>
          ${guiaHtml(c.guia, c.lesson, c.lang)}
          <p class="tab-cierre">¿Lo tienes? Escríbelo en el editor y pulsa <b>Corregir</b>. Si te atascas, mira las pistas.</p>
          <button class="btn tab-next" type="button" data-ir="pistas">Me atasqué: ver pistas →</button>
        </div>` : ''}
        <div class="tabpanel hints" role="tabpanel" id="pan-pistas" aria-labelledby="tab-pistas" hidden>
          <p>Cada pista te da un poco más. Pide una, inténtalo y, solo si sigues atascado, pide la siguiente.</p>
          <div id="hints"></div>
          <button class="btn" id="hintBtn" type="button">Ver una pista</button>
        </div>
      </div>
      <div class="work">
        <div class="siguiente" id="siguiente" data-tipo="inicio"><span class="sig-chispa">${chispa(true)}</span><p class="sig-txt"></p></div>
        <div class="editor">
          <div class="bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i><span>${esc(c.lang)}</span></span><span><kbd>Ctrl</kbd> + <kbd>Enter</kbd> para corregir</span></div>
          <div class="code">
            <div class="gutter" id="gutter" aria-hidden="true"></div>
            <div class="area"><pre class="hl" aria-hidden="true"><code id="hl"></code></pre><textarea id="code" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Tu solución" aria-describedby="tabhelp"></textarea></div>
          </div>
        </div>
        <p id="tabhelp" class="actions"><small>Tab mete sangría. Para salir del editor con el teclado, pulsa Esc y luego Tab.</small></p>
        <div class="actions">
          <button class="btn primary" id="grade" type="button">Corregir mi código</button>
          <button class="btn" id="reset" type="button">Empezar de nuevo</button>
          <a class="btn" id="nextBtn" href="#/reto/${c.next || ''}" hidden>Siguiente reto</a>
        </div>
        <div id="out" aria-live="polite"></div>
        <div id="sol"></div>
      </div>
    </div>`;

  const ta = $('#code'), gutter = $('#gutter');
  // Lo escrito sin enviar se guarda en este navegador: ir a la lección y volver no lo borra.
  const claveBorrador = `forja:${state.usuario}:${c.id}`;
  const borrador = {
    leer() { try { return localStorage.getItem(claveBorrador); } catch { return null; } },
    guardar(texto) { try { localStorage.setItem(claveBorrador, texto); } catch { /* sin almacenamiento */ } },
    borrar() { try { localStorage.removeItem(claveBorrador); } catch { /* sin almacenamiento */ } },
  };
  ta.value = borrador.leer() ?? c.code;
  ta.addEventListener('input', () => borrador.guardar(ta.value));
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

  // Pestañas de las instrucciones: cada una es corta y el editor sigue a la vista mientras lees.
  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
  let enviado = c.last ? c.code : null; // lo último que se corrigió; sirve para saber si has cambiado algo desde entonces
  const verPestana = (nombre, foco) => {
    for (const t of tabs) {
      const activa = t.id === `tab-${nombre}`;
      t.setAttribute('aria-selected', String(activa));
      t.tabIndex = activa ? 0 : -1;
      $(`#${t.getAttribute('aria-controls')}`).hidden = !activa;
      if (activa && foco) t.focus();
    }
    const brief = $('.brief');
    if (brief.scrollHeight > brief.clientHeight) brief.scrollTop = 0;
    else if (brief.getBoundingClientRect().top < 0) brief.scrollIntoView({ block: 'start' });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => verPestana(t.id.slice(4)));
    t.addEventListener('keydown', (e) => {
      const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (paso) { e.preventDefault(); verPestana(tabs[(i + paso + tabs.length) % tabs.length].id.slice(4), true); }
    });
  });
  for (const b of document.querySelectorAll('[data-ir]')) b.addEventListener('click', () => verPestana(b.dataset.ir, true));
  // Plan paso a paso: las casillas se guardan en este navegador y alimentan la barra de Chispa.
  const clavePlan = `forja:${state.usuario}:${c.id}:pasos`;
  const casillas = [...document.querySelectorAll('input[data-paso]')];
  let hechos = [];
  try { hechos = JSON.parse(localStorage.getItem(clavePlan) || '[]'); } catch { /* sin almacenamiento */ }
  if (!Array.isArray(hechos)) hechos = []; // un valor guardado a medias o ajeno no debe romper la página
  casillas.forEach((cb) => { cb.checked = hechos.includes(Number(cb.dataset.paso)); });
  const planCompleto = () => casillas.length > 0 && casillas.every((cb) => cb.checked);
  const pintaPlan = () => {
    if (!casillas.length) return;
    const n = casillas.filter((cb) => cb.checked).length;
    $('.coach-bar i').style.transform = `scaleX(${n / casillas.length})`;
    $('#planTxt').textContent = n === casillas.length ? '¡Plan completo! Ahora pruébalo en el editor.' : `Tu plan: ${n} de ${casillas.length} pasos`;
  };
  casillas.forEach((cb) => cb.addEventListener('change', () => {
    hechos = casillas.filter((x) => x.checked).map((x) => Number(x.dataset.paso));
    try { localStorage.setItem(clavePlan, JSON.stringify(hechos)); } catch { /* sin almacenamiento */ }
    pintaPlan(); sugerir();
  }));
  // Chispa dice siempre qué toca ahora, según en qué punto estés.
  function dime(tipo, texto) { const el = $('#siguiente'); el.dataset.tipo = tipo; $('.sig-txt', el).textContent = texto; }
  function sugerir() {
    const r = c.last;
    if (!r) {
      if (ta.value !== c.starter) return dime('vas', planCompleto() ? '¡Plan completo y código escrito! Pulsa Corregir (o Ctrl + Enter) para ver qué tal.' : 'Vas bien. Cuando creas que está, pulsa Corregir. No hace falta que salga perfecto: te digo qué arreglar.');
      if (planCompleto()) return dime('vas', 'Ya conoces el plan. Escríbelo aquí en el editor y pulsa Corregir.');
      return dime('inicio', c.guia ? 'Empieza por «Aprende cómo» (a la izquierda). Cuando entiendas la idea, escribe aquí tu primer intento. Si falla, no pasa nada: Corregir te dice qué arreglar.' : 'Lee el enunciado y escribe aquí tu primer intento. Si falla, no pasa nada: Corregir te dice qué arreglar.');
    }
    if (ta.value !== enviado) return dime('vas', 'Cambiaste algo. Pulsa Corregir para ver si ya mejora.');
    if (r.score >= aprobado()) return dime('ok', '¡Lo lograste! Compara con la solución de abajo y pasa al siguiente reto.');
    if (r.runError) return dime('error', 'Tu código ni llegó a ejecutarse. Lee el error de abajo: casi siempre es un paréntesis, una comilla o la sangría.');
    const fallan = r.tests ? r.tests.filter((t) => !t.ok).length : 0;
    return dime('casi', fallan ? `Pasan ${r.tests.length - fallan} de ${r.tests.length} pruebas. Mira la primera ✗ y arregla solo esa; después vuelve a corregir.` : 'Mira «Qué mejorar» abajo, arregla una cosa y vuelve a corregir.');
  }
  ta.addEventListener('input', sugerir);
  pintaPlan(); sugerir();
  document.documentElement.style.setProperty('--top-h', `${$('.top')?.offsetHeight || 84}px`);

  $('#hintBtn').addEventListener('click', () => {
    if (shownHints < c.hints.length) {
      $('#hints').insertAdjacentHTML('beforeend', `<div class="hint">${esc(c.hints[shownHints++])}</div>`);
    }
    if (shownHints >= c.hints.length) $('#hintBtn').hidden = true;
  });
  $('#reset').addEventListener('click', () => { ta.value = c.starter; borrador.borrar(); lines(); sugerir(); ta.focus(); });

  function renderSolution(ch, fresh) {
    $('#sol').innerHTML = ch.solutionUnlocked
      ? `<div class="panel solution"><h2>Una solución para comparar</h2><pre class="${fresh ? 'reveal' : ''}"><code>${esc(ch.solution)}</code></pre></div>`
      : `<div class="panel solution locked">${lockIcon}<p>Cuando envíes tu primer intento, aquí aparecerá una solución para comparar.</p></div>`;
  }
  function renderNext(ch) {
    const btn = $('#nextBtn');
    btn.hidden = !(ch.best >= state.pass && ch.next);
    if (ch.next) btn.href = `#/reto/${ch.next}`;
    $('#best').textContent = ch.best ? `Mejor nota: ${ch.best}/10` : 'Sin nota aún';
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
    const pass = aprobado();
    const col = r.score >= pass ? 'var(--azul)' : r.score >= 4 ? 'var(--amarillo)' : 'var(--rojo)';
    const verdict = r.score >= 9 ? '¡Como un profesional!' : r.score >= pass ? '¡Reto superado!' : r.score >= 4 ? 'Casi, sigue puliendo' : 'Todavía no';
    const sub = r.score >= pass ? 'Se abrió el siguiente reto. Mira la solución de abajo y busca qué harías distinto.' : `Con ${pass} o más superas el reto. Arregla lo que falta y vuelve a corregir.`;
    const list = (arr, empty) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p class="none">${empty}</p>`);
    $('#out').innerHTML = `
      <div class="panel">
        <div class="result">
          <div class="ring" style="--rc:${col}">
            <svg width="120" height="120" viewBox="0 0 112 112" aria-hidden="true"><circle class="edge" cx="56" cy="56" r="51"/><circle class="bg" cx="56" cy="56" r="44"/><circle class="fg" cx="56" cy="56" r="44" style="stroke-dashoffset:${animate ? 276.46 : 276.46 * (1 - r.score / 10)}"/></svg>
            <b>${r.score}<small>de 10</small></b>
          </div>
          <div class="verdict"><h2>${verdict}</h2><p>${sub}</p><p>${(r.source === 'claude' ? 'Te corrigió Claude (tu código se envió a Anthropic para corregirlo)' : 'Corrección local') + (r.executed ? ', ejecutando tu código.' : ' por rúbrica.')}</p></div>
        </div>
        ${testsBlock(r)}
        <div class="feedback">
          <div><h3>Lo que hiciste bien</h3>${list(r.bien, 'Todavía nada. Empieza por lo básico del enunciado.')}</div>
          <div><h3>Qué mejorar</h3>${list(r.mejorar, 'Nada pendiente en esta rúbrica.')}</div>
          <div><h3>Qué aprender</h3>${list(r.aprender, 'Sigue con el siguiente reto.')}</div>
          <div><h3>Dónde buscar</h3>${list(r.buscar, 'Prueba la documentación oficial.')}</div>
        </div>
      </div>`;
    if (animate) requestAnimationFrame(() => requestAnimationFrame(() => {
      const fg = $('.ring .fg'); if (fg) fg.style.strokeDashoffset = 276.46 * (1 - r.score / 10);
    }));
  }

  async function submit() {
    const btn = $('#grade');
    if (btn.disabled) return; // ya está corrigiendo (p. ej. Ctrl+Enter dos veces)
    btn.disabled = true; btn.textContent = 'Corrigiendo…';
    try {
      const rachaAntes = state.hoy.racha;
      const { result, challenge, state: st } = await postJson('/api/submit', { id: c.id, code: ta.value });
      borrador.borrar();
      // Corregir tarda: si mientras tanto te fuiste a otra página, el resultado no se pinta en ella.
      if (!ta.isConnected) {
        refresh().catch(() => {});
        toast(`${c.title}: ${result.score}/10`);
        return;
      }
      const wasUnlocked = c.solutionUnlocked;
      c = { ...c, ...challenge };
      renderResult(result, true);
      enviado = ta.value;
      sugerir();
      renderSolution(challenge, !wasUnlocked && challenge.solutionUnlocked);
      renderNext(challenge);
      if (!wasUnlocked && challenge.solutionUnlocked) renderVoz(c);
      refresh().catch(() => {}); // la nota ya está guardada y a la vista: si esto falla, no se pierde nada
      if (result.score >= st.pass) {
        confetti();
        toast(esMision ? `¡Misión cumplida con ${result.score}/10!` : `¡Superado con ${result.score}/10!`);
      } else if (st.hoy.racha > rachaAntes) toast(`Tu fuego sigue vivo: ${dias(st.hoy.racha)} de racha`);
      $('#out').scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'nearest' });
    } catch (e) {
      if (e instanceof SinSesion) { authPage(); return; }
      toast(e.message);
    }
    btn.disabled = false; btn.textContent = 'Corregir mi código';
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
    <h1>Cómo llegar a ser experto con Forja</h1>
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
      <p>Comprueba los enlaces al usarlos: los sitios cambian de dirección con el tiempo.</p>
      ${g.buscar.map((gr) => `<h3>${esc(gr.grupo)}</h3><ul>${gr.items.map(([n, u, d]) => `<li><b>${esc(n)}</b>${u ? `<code>${esc(u)}</code>` : '<span></span>'}<p>${esc(d)}</p></li>`).join('')}</ul>`).join('')}
    </section>
  </div>`;
}

// ── Router ────────────────────────────────────────────────
let primeraCarga = true;
async function route() {
  try {
    await refresh();
    const h = location.hash.replace(/^#\/?/, '');
    if (h.startsWith('reto/')) await challengePage(h.slice(5));
    else if (h === 'guia') await guidePage();
    else if (h === 'aprender') await lessonsPage();
    else if (h.startsWith('leccion/')) await lessonPage(h.slice(8));
    else home();
  } catch (e) {
    if (e instanceof SinSesion) authPage();
    else main.innerHTML = `<div class="panel"><h2>No se pudo cargar</h2><p>${esc(e.message)}. Comprueba que Forja esté encendida: ábrela desde su acceso directo o con iniciar.bat.</p></div>`;
  }
  window.scrollTo(0, 0);
  // Tras navegar, el lector de pantalla y el teclado empiezan en el contenido nuevo.
  if (!primeraCarga && !document.body.classList.contains('sin-sesion')) main.focus({ preventScroll: true });
  primeraCarga = false;
}
addEventListener('hashchange', route);
route();
