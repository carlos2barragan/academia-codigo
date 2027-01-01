'use strict';
// Entrevista dura: una llamada hablada con un modelo que corre en este equipo. El micrófono y la voz los
// lleva charla-voz.js. Usa api, postJson y esc de app.js.
(() => {
  const SEGUNDOS = 90;        // tiempo por respuesta: al agotarse, te corta
  const SILENCIO = 3500;      // callar este rato después de hablar es terminar la respuesta
  const MAX_TEXTO = 1500;
  // El siguiente paso de la llamada: otro ataque, otra pregunta o el veredicto.
  function siguientePaso({ rondas, i, replicas, preguntas }) {
    const atacado = rondas[i].dialogo.filter((m) => m.de === 'jefe').length;
    if (atacado < replicas) return 'apretar';
    return i + 1 < preguntas ? 'pregunta' : 'veredicto';
  }
  const reloj = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  let colgar = () => {};
  if (typeof window !== 'undefined') addEventListener('hashchange', () => colgar());

  // ── Preparación ──
  async function abrir(panel, v, volver) {
    colgar();
    panel.innerHTML = '<p role="status">Buscando el modelo en tu ordenador…</p>';
    let e;
    try { e = await api('/api/entrevista-dura'); } catch (err) { e = { disponible: false, motivo: err.message }; }
    if (!panel.isConnected) return;
    panel.innerHTML = `<h2 tabindex="-1">Entrevista dura con tu voz</h2>
      <p>Te entrevista Vargas, un líder técnico que no regala nada. Habla, te escucha y ataca lo más débil de lo que digas. Destroza tus respuestas, no a ti.</p>
      <ol class="dura-reglas">
        <li>Contesta en voz alta. Cuando callas unos segundos, da tu respuesta por terminada.</li>
        <li>Tienes ${SEGUNDOS} segundos por respuesta. Si te pasas, te corta.</li>
        <li>Cada pregunta trae dos ataques. Al final te dice si pasas y qué falló.</li>
      </ol>
      ${e.disponible ? `<form class="ent-form"><div class="filtros-prueba">
          <label>Tema<select name="tema"><option value="">Todos los temas</option>${v.temas.map((t) => `<option value="${t.id}">${esc(t.nombre)}</option>`).join('')}</select></label>
          <label>Nivel<select name="nivel">${v.niveles.map((n, i) => `<option value="${i}" ${i === 1 ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select></label>
          <label>Duración<select name="cantidad">${e.cantidades.map((n) => `<option value="${n}">${n} preguntas</option>`).join('')}</select></label>
        </div>
        <p class="dura-voz" role="status">Comprobando el micrófono…</p>
        <div class="actions"><button class="btn primary">Empezar la llamada</button><button type="button" class="btn volver">Volver</button></div>
        <p class="ent-aviso" role="alert"></p>
        <small>Entrevista el modelo ${esc(e.modelo)}, dentro de tu ordenador. Forja no guarda esta conversación.</small></form>`
    : `<p role="alert">${esc(e.motivo)}</p><div class="actions"><button type="button" class="btn primary otra">Volver a comprobar</button><button type="button" class="btn volver">Volver</button></div>`}`;
    panel.querySelector('.volver').onclick = volver;
    panel.querySelector('h2').focus();
    if (!e.disponible) { panel.querySelector('.otra').onclick = () => abrir(panel, v, volver); return; }

    const f = panel.querySelector('form');
    const aviso = f.querySelector('.ent-aviso');
    const idiomaDe = () => (f.elements.tema.value === 'ingles' ? 'en' : 'es');
    let voz = { estado: 'no' };
    const revisarVoz = async () => {
      const idioma = idiomaDe();
      const hay = await ForjaCharla.avisoVoz(f.querySelector('.dura-voz'), idioma);
      if (idioma === idiomaDe()) voz = hay;
    };
    f.elements.tema.onchange = revisarVoz;
    revisarVoz();
    f.onsubmit = async (ev) => {
      ev.preventDefault();
      const b = f.querySelector('.primary');
      if (b.disabled) return;
      b.disabled = true;
      aviso.textContent = '';
      const d = f.elements;
      const pedido = { tema: d.tema.value, nivel: Number(d.nivel.value), cantidad: Number(d.cantidad.value) };
      try {
        const r = await postJson('/api/entrevista-dura/preparar', pedido);
        if (panel.isConnected) llamada(panel, { ...r, nivel: pedido.nivel, voz }, () => abrir(panel, v, volver));
      } catch (err) { aviso.textContent = err.message; b.disabled = false; }
    };
  }

  // ── La llamada ──
  function llamada(panel, { preguntas, replicas, nivel, voz }, repetir) {
    const rondas = preguntas.map((p) => ({ caso: p.caso, turno: p.turno, dialogo: [] }));
    let i = 0, viva = true, escucha = null;
    const idioma = () => preguntas[i].idioma;

    panel.innerHTML = `<div class="ent-cabeza"><h2 tabindex="-1">Llamada con Vargas</h2><button type="button" class="btn small colgar">Colgar</button></div>
      <p class="ent-estado"></p>
      ${ForjaCharla.escena()}
      <div class="ent-dice actual"><small>Vargas</small><p class="ent-pregunta dura-dice" aria-live="polite"></p></div>
      <form class="ent-ahora"><label for="dura-texto">Lo que te oye decir</label>
        <textarea id="dura-texto" rows="4" maxlength="${MAX_TEXTO}" placeholder="Habla. También puedes escribir."></textarea>
        <div class="actions"><button class="btn primary">Ya terminé</button>
          ${ForjaCharla.botonMicro}</div>
        <p class="ent-aviso" role="alert"></p></form>`;
    const $ = (s) => panel.querySelector(s);
    const escena = $('.dura-escena'), cuadro = $('textarea'), enviar = $('.primary'), micro = $('.voz'), aviso = $('.ent-aviso');
    const estado = (e, texto) => { escena.dataset.estado = e; $('.dura-turno').textContent = texto; };
    const altavoz = ForjaCharla.altavoz();
    const oido = ForjaCharla.oido({ cuadro, boton: micro, aviso, voz, idioma, silencio: SILENCIO, max: MAX_TEXTO, alCallar: () => responder() });
    const parar = () => { clearInterval(escucha?.reloj); escucha = null; oido.terminar(); };
    colgar = () => { if (!viva) return; viva = false; parar(); altavoz.callar(); colgar = () => {}; };
    $('.colgar').onclick = () => {
      if (!confirm('¿Colgar? Esta conversación se pierde.')) return;
      colgar();
      repetir();
    };

    function hablar(texto, luego) {
      $('.dura-dice').textContent = texto;
      $('.dura-dice').lang = idioma();
      estado('habla', 'Vargas está hablando');
      altavoz.decir(texto, idioma(), 1.05, () => { if (viva) luego(); });
    }
    cuadro.onkeydown = (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); responder(); } };
    $('form').onsubmit = (e) => { e.preventDefault(); responder(); };

    function tuTurno() {
      cuadro.value = '';
      aviso.textContent = '';
      enviar.disabled = micro.disabled = cuadro.disabled = false;
      estado('escucha', 'Te toca: habla');
      escucha = { queda: SEGUNDOS };
      const pinta = () => { $('.dura-reloj').textContent = reloj(escucha.queda); escena.classList.toggle('apura', escucha.queda <= 15); };
      pinta();
      escucha.reloj = setInterval(() => { escucha.queda -= 1; pinta(); if (escucha.queda <= 0) responder(true); }, 1000);
      oido.empezar();
    }

    function responder(cortado = false) {
      if (!escucha || !viva) return;
      let texto = ForjaCharla.junta(MAX_TEXTO, cuadro.value);
      if (!texto && !cortado) { aviso.textContent = 'No he oído nada. Habla, o escribe tu respuesta. Si no lo sabes, dilo.'; return; }
      if (!texto) texto = '(Se quedó callado hasta que se acabó el tiempo.)';
      parar();
      escena.classList.remove('apura');
      $('.dura-reloj').textContent = '';
      enviar.disabled = micro.disabled = cuadro.disabled = true;
      rondas[i].dialogo.push({ de: 'yo', texto });
      avanzar(cortado ? (idioma() === 'en' ? 'Time is up. ' : 'Te corto, se acabó el tiempo. ') : '');
    }

    // Un fallo del modelo no pierde la entrevista: se queda en el mismo punto con un botón para seguir.
    async function avanzar(antes = '') {
      const paso = siguientePaso({ rondas, i, replicas, preguntas: preguntas.length });
      if (paso === 'pregunta') { i += 1; preguntar(`${antes}${idioma() === 'en' ? 'Next one.' : 'Siguiente.'} `); return; }
      estado('piensa', paso === 'apretar' ? 'Vargas está pensando' : 'Vargas está decidiendo');
      if (paso === 'veredicto') $('.dura-dice').textContent = 'Dame un momento. Voy a repasar todo lo que dijiste.';
      try {
        if (paso === 'apretar') {
          const { texto } = await postJson('/api/entrevista-dura/apretar', { nivel, ronda: rondas[i] });
          if (!viva) return;
          rondas[i].dialogo.push({ de: 'jefe', texto: texto.slice(0, MAX_TEXTO) });
          hablar(antes + texto, tuTurno);
        } else {
          const r = await postJson('/api/entrevista-dura/veredicto', { nivel, rondas });
          if (!viva) return;
          colgar();
          informe(panel, r, rondas, repetir);
        }
      } catch (e) {
        if (!viva) return;
        estado('piensa', 'Se cortó la línea');
        aviso.innerHTML = `${esc(e.message)} <button type="button" class="btn small">Reintentar</button>`;
        aviso.querySelector('button').onclick = () => { aviso.textContent = ''; avanzar(antes); };
      }
    }

    function preguntar(antes = '') {
      const p = preguntas[i];
      $('.ent-estado').textContent = `Pregunta ${i + 1} de ${preguntas.length} · ${p.titulo}`;
      const c = $('.ent-contexto');
      c.textContent = p.contexto;
      c.lang = p.idioma;
      enviar.disabled = micro.disabled = cuadro.disabled = true;
      cuadro.value = '';
      cuadro.lang = p.idioma;
      hablar(`${antes}${p.contexto} ${p.pregunta}`, tuTurno);
    }
    panel.querySelector('h2').focus();
    preguntar(idioma() === 'en' ? 'Vargas here. Let us not waste time. ' : 'Soy Vargas. No perdamos tiempo. ');
  }

  // ── Veredicto ──
  function informe(panel, r, rondas, repetir) {
    const parte = (titulo, texto) => (texto ? `<h3>${titulo}</h3><p class="ent-comentario">${esc(texto)}</p>` : '');
    const lista = (titulo, clase, items) => (items.length ? `<section class="ent-lista ${clase}"><h4>${titulo}</h4><ul>${items.map((x) => `<li>${x}</li>`).join('')}</ul></section>` : '');
    panel.innerHTML = `<h2 tabindex="-1">${esc(r.decision)}</h2>
      <div class="ent-nota"><strong>${esc(r.puntaje)}</strong><span>de 100<br><small>Exigencia ${esc(r.nivel)} · ${rondas.length} preguntas</small></span></div>
      ${parte('Lo que piensa Vargas', r.veredicto)}${r.peor ? `<h3>Tu peor momento</h3><blockquote class="dura-cita">${esc(r.peor.cita)}</blockquote><p>${esc(r.peor.motivo)}</p>` : ''}${parte('Tu tarea', r.tarea)}
      <h3>Pregunta por pregunta</h3>
      ${r.rondas.map((n, k) => `<details class="dura-ronda" ${k === 0 ? 'open' : ''}><summary>${esc(n.titulo)}: ${esc(n.puntaje)} de 100</summary>
        <div class="ent-dice"><small>Vargas</small><p>${esc(n.pregunta)}</p></div>
        ${rondas[k].dialogo.map((m) => `<div class="ent-dice ${m.de === 'yo' ? 'yo' : ''}"><small>${m.de === 'yo' ? 'Tú' : 'Vargas'}</small><p>${esc(m.texto)}</p></div>`).join('')}
        ${lista('Lo que sí dijiste', 'bien', n.bien.map(esc))}
        ${lista('En qué te equivocaste', 'mal', n.errores.map(esc))}
        ${lista('Qué te faltó', 'falta', n.falta.map((f) => `<b>${esc(f.nombre)}</b><br>${esc(f.porque)}`))}
        ${lista('Cómo comunicarlo mejor', '', n.consejos.map(esc))}
        <section class="ent-modelo"><h4>Una respuesta que aguanta</h4><p>${esc(n.modelo)}</p>${n.decir ? `<h4>Cómo decirlo en voz alta</h4><blockquote>${esc(n.decir)}</blockquote>` : ''}</section></details>`).join('')}
      <p><small>La nota la calcula Forja con las ideas de cada caso. El modelo local leyó tus respuestas y escribió la crítica; puede equivocarse.</small></p>
      <div class="actions"><button type="button" class="btn primary">Otra entrevista</button></div>`;
    panel.querySelector('.actions .primary').onclick = repetir;
    panel.querySelector('h2').focus();
    if (window.speechSynthesis) { colgar = () => { silenciar(); colgar = () => {}; }; decirMezclado(`${r.decision}. ${r.veredicto}`, 1.05); }
  }

  if (typeof module !== 'undefined') module.exports = { siguientePaso, reloj };
  else window.ForjaDura = { abrir };
})();
