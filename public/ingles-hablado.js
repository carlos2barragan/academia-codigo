'use strict';
// Hablar en inglés con la IA local: Sam conversa, entiende lo que dices y corrige tus errores. El micrófono y la voz
// los lleva charla-voz.js. Usa api, postJson y esc de app.js.
(() => {
  const SILENCIO = 2800; // algo de margen: pensar en otro idioma lleva su tiempo
  const MAX_TEXTO = 800;
  const MAX_MENSAJES = 39; // la charla que acepta el servidor, acabando en Sam
  const RITMO = { A1: 0.75, A2: 0.82, B1: 0.9, B2: 1, C1: 1.05 };
  const apertura = (tema, nivel) => (nivel === 'A1' || nivel === 'A2' ? tema.facil : tema.normal);
  // Las correcciones de toda la charla, sin repetir, para el repaso final.
  const sinRepetir = (lista) => lista.filter((c, i) => lista.findIndex((x) => x.dijiste.toLowerCase() === c.dijiste.toLowerCase()) === i);

  if (typeof module !== 'undefined') { module.exports = { apertura, sinRepetir }; return; }

  let colgar = () => {};
  addEventListener('hashchange', () => colgar());
  const ver = (c) => `<li><del lang="en">${esc(c.dijiste)}</del> <ins lang="en">${esc(c.mejor)}</ins><br><small>${esc(c.porque)}</small></li>`;

  async function abrir(main, previo = {}) {
    colgar();
    document.title = 'Hablar con la IA · Inglés · Forja';
    main.innerHTML = '<section class="hablado"><a href="#/ingles">← Volver a Inglés</a><h1 tabindex="-1">Habla en inglés con Sam</h1><div class="panel"><p role="status">Buscando la IA en tu ordenador…</p></div></section>';
    const panel = main.querySelector('.panel');
    let e;
    try { e = await api('/api/ingles-hablado'); } catch (err) { e = { disponible: false, motivo: err.message }; }
    if (!panel.isConnected) return;
    if (!e.disponible) {
      panel.innerHTML = `<p role="alert">${esc(e.motivo)}</p><div class="actions"><button type="button" class="btn primary">Volver a comprobar</button><a class="btn" href="#/ingles/oral-a1">Practicar sin la IA</a></div>`;
      panel.querySelector('button').onclick = () => abrir(main, previo);
      return;
    }
    const nivel = previo.nivel || 'A2';
    panel.innerHTML = `<p>Sam te habla, te escucha y te contesta. Si te equivocas, verás cómo se dice bien y por qué. No hay nota ni prisa.</p>
      <form class="ent-form"><div class="filtros-prueba">
        <label>De qué hablamos<select name="tema">${e.temas.map((t) => `<option value="${t.id}" ${t.id === previo.tema ? 'selected' : ''}>${esc(t.nombre)}</option>`).join('')}</select></label>
        <label>Tu nivel<select name="nivel">${e.niveles.map((n) => `<option ${n === nivel ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
        <label class="hablado-oculto"><input type="checkbox" name="oculto" ${previo.oculto ? 'checked' : ''}> Ocultar lo que dice Sam, para entrenar el oído</label>
        <p class="dura-voz" role="status">Comprobando el micrófono…</p>
        <div class="actions"><button class="btn primary">Empezar a hablar</button></div>
        <small>Conversas con el modelo ${esc(e.modelo)}, dentro de tu ordenador. Forja no guarda la conversación.</small></form>`;
    const f = panel.querySelector('form');
    let voz = { estado: 'no' };
    ForjaCharla.avisoVoz(f.querySelector('.dura-voz'), 'en').then((v) => { voz = v; });
    f.onsubmit = (ev) => {
      ev.preventDefault();
      const d = f.elements;
      charla(panel, { tema: e.temas.find((t) => t.id === d.tema.value), nivel: d.nivel.value, oculto: d.oculto.checked, voz }, (x) => abrir(main, x));
    };
  }

  function charla(panel, { tema, nivel, oculto, voz }, repetir) {
    const mensajes = [], errores = [];
    let viva = true, turno = false, cola = Promise.resolve();
    const ritmo = RITMO[nivel];
    panel.innerHTML = `<div class="ent-cabeza"><p class="ent-estado">${esc(tema.nombre)} · Nivel ${nivel}</p><button type="button" class="btn small fin">Terminar y repasar</button></div>
      ${ForjaCharla.escena('hablado-escena')}
      <div class="hablado-hilo"></div>
      <form class="ent-ahora"><label for="hablado-texto">Lo que te oye decir</label>
        <textarea id="hablado-texto" rows="3" lang="en" maxlength="${MAX_TEXTO}" placeholder="Habla en inglés. También puedes escribir."></textarea>
        <div class="actions"><button class="btn primary">Enviar</button>${ForjaCharla.botonMicro}
          <button type="button" class="btn lento">Repetir despacio</button><button type="button" class="btn idea">Dame una idea</button></div>
        <p class="ent-aviso" role="alert"></p><div class="hablado-idea" aria-live="polite"></div></form>`;
    const $ = (s) => panel.querySelector(s);
    const cuadro = $('textarea'), aviso = $('.ent-aviso'), hilo = $('.hablado-hilo'), idea = $('.hablado-idea');
    const controles = [cuadro, $('.primary'), $('.voz'), $('.lento'), $('.idea')];
    const estado = (e, texto) => { $('.dura-escena').dataset.estado = e; $('.dura-turno').textContent = texto; };
    const altavoz = ForjaCharla.altavoz();
    const oido = ForjaCharla.oido({ cuadro, boton: $('.voz'), aviso, voz, idioma: () => 'en', silencio: SILENCIO, max: MAX_TEXTO, alCallar: () => responder() });
    const cuerpo = () => ({ tema: tema.id, nivel, charla: mensajes });
    // El modelo atiende de una en una: cada petición espera a la anterior.
    const pedir = (paso, datos) => { const p = cola.then(() => postJson(`/api/ingles-hablado/${paso}`, datos)); cola = p.catch(() => {}); return p; };
    colgar = () => { if (!viva) return; viva = false; turno = false; oido.terminar(); altavoz.callar(); colgar = () => {}; };

    const alFinal = () => { hilo.scrollTop = hilo.scrollHeight; };
    function globo(m) {
      const d = document.createElement('div');
      d.className = `ent-dice ${m.de === 'yo' ? 'yo' : ''}`;
      const tapado = m.de === 'sam' && oculto;
      d.innerHTML = `<small>${m.de === 'yo' ? 'Tú' : 'Sam'}</small><p lang="en" ${tapado ? 'hidden' : ''}>${esc(m.texto)}</p>${m.de === 'sam' ? `${tapado ? '<button type="button" class="ent-enlace leer">Leer lo que dijo</button> ' : ''}<button type="button" class="ent-enlace traducir">Traducir</button>` : ''}`;
      hilo.append(d);
      const leer = d.querySelector('.leer'), traducir = d.querySelector('.traducir');
      if (leer) leer.onclick = () => { d.querySelector('p').hidden = false; leer.remove(); };
      if (traducir) traducir.onclick = async () => {
        traducir.disabled = true;
        try { const r = await pedir('traducir', { texto: m.texto }); traducir.outerHTML = `<p class="hablado-es">${esc(r.espanol)}</p>`; } catch (e) { aviso.textContent = e.message; traducir.disabled = false; }
      };
      alFinal();
      return d;
    }
    async function corregir(texto, suyo) {
      let r;
      try { r = await pedir('corregir', { texto }); } catch { return; } // sin corrección la charla sigue
      if (!suyo.isConnected) return;
      errores.push(...r.correcciones);
      const nota = document.createElement('div');
      nota.className = 'hablado-nota';
      nota.innerHTML = r.enEspanol ? '<p>Lo dijiste en español. Pulsa «Dame una idea» si no sabes cómo decirlo en inglés.</p>'
        : r.correcciones.length ? `<ul>${r.correcciones.map(ver).join('')}</ul>` : '<p class="bien">Bien dicho.</p>';
      suyo.append(nota);
      alFinal();
    }
    const ocupar = (si) => controles.forEach((c) => { c.disabled = si; });

    function tuTurno() {
      if (!viva) return;
      turno = true;
      cuadro.value = '';
      ocupar(false);
      estado('escucha', 'Te toca: habla');
      oido.empezar();
    }
    function habla(texto, velocidad = ritmo) {
      turno = false;
      oido.terminar();
      ocupar(true);
      estado('habla', 'Sam está hablando');
      altavoz.decir(texto, 'en', velocidad, tuTurno);
    }
    function diceSam(texto) {
      const m = { de: 'sam', texto };
      mensajes.push(m);
      globo(m);
      habla(texto);
    }
    async function contestar() {
      estado('piensa', 'Sam está pensando');
      try {
        const { texto } = await pedir('contestar', cuerpo());
        if (!viva) return;
        diceSam(texto);
      } catch (e) {
        if (!viva) return;
        estado('piensa', 'Se cortó la conversación');
        aviso.innerHTML = `${esc(e.message)} <button type="button" class="btn small">Reintentar</button>`;
        aviso.querySelector('button').onclick = () => { aviso.textContent = ''; contestar(); };
      }
    }
    function responder() {
      if (!turno || !viva) return;
      const texto = ForjaCharla.junta(MAX_TEXTO, cuadro.value);
      if (!texto) { aviso.textContent = 'No te he oído. Habla, o escribe lo que quieres decir.'; return; }
      turno = false;
      oido.terminar();
      ocupar(true);
      cuadro.value = aviso.textContent = idea.textContent = '';
      const m = { de: 'yo', texto };
      mensajes.push(m);
      const suyo = globo(m);
      if (mensajes.length >= MAX_MENSAJES) { corregir(texto, suyo).then(terminar); return; }
      contestar();
      corregir(texto, suyo);
    }
    $('form').onsubmit = (e) => { e.preventDefault(); responder(); };
    cuadro.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); responder(); } };
    $('.lento').onclick = () => habla(mensajes.at(-1).texto, 0.65);
    $('.idea').onclick = async (ev) => {
      const b = ev.currentTarget, cuantos = mensajes.length;
      b.disabled = true;
      idea.textContent = 'Pensando una respuesta…';
      try {
        const r = await pedir('ayuda', cuerpo());
        if (viva && mensajes.length === cuantos) idea.innerHTML = `<p>Podrías decir: <strong lang="en">${esc(r.ingles)}</strong><br><small>${esc(r.espanol)}</small></p>`;
      } catch (e) { idea.textContent = ''; aviso.textContent = e.message; }
      if (viva && turno) b.disabled = false;
    };

    async function terminar() {
      if (!viva) return;
      colgar();
      const volver = () => repetir({ tema: tema.id, nivel, oculto });
      if (!mensajes.some((m) => m.de === 'yo')) { volver(); return; }
      panel.innerHTML = '<p role="status">Sam está preparando tu repaso…</p>';
      let r = null;
      try { r = await pedir('resumen', cuerpo()); } catch { /* las correcciones ya están aquí */ }
      if (!panel.isConnected) return;
      const unicos = sinRepetir(errores);
      panel.innerHTML = `<h2 tabindex="-1">Tu repaso</h2>
        <p>${((n) => (n === 1 ? 'Hablaste una vez' : `Hablaste ${n} veces`))(mensajes.filter((m) => m.de === 'yo').length)}${r ? ` y dijiste ${r.palabras} palabras en inglés` : ''}.</p>
        ${r ? `<h3>Lo que hiciste bien</h3><p>${esc(r.bien)}</p><h3>Qué practicar</h3><p>${esc(r.practicar)}</p>` : '<p>No se pudo preparar el resumen, pero aquí están tus correcciones.</p>'}
        <h3>Tus correcciones</h3>${unicos.length ? `<ul class="hablado-errores">${unicos.map((c, i) => `${ver(c).replace('</li>', '')}<br><button type="button" class="ent-enlace" data-oir="${i}">Oír la forma correcta</button></li>`).join('')}</ul>` : '<p>No encontré errores claros.</p>'}
        ${r?.frases.length ? `<h3>Frases para la próxima vez</h3><ul class="hablado-errores">${r.frases.map((x, i) => `<li><strong lang="en">${esc(x.ingles)}</strong><br><small>${esc(x.espanol)}</small><br><button type="button" class="ent-enlace" data-frase="${i}">Oírla</button></li>`).join('')}</ul>` : ''}
        <p><small>Corrige un modelo de IA local y puede equivocarse. Si algo no te cuadra, compruébalo en las lecciones.</small></p>
        <div class="actions"><button type="button" class="btn primary">Otra conversación</button><a class="btn" href="#/ingles">Volver a Inglés</a></div>`;
      panel.querySelectorAll('[data-oir]').forEach((b) => { b.onclick = () => altavoz.decir(unicos[b.dataset.oir].mejor, 'en', 0.85); });
      panel.querySelectorAll('[data-frase]').forEach((b) => { b.onclick = () => altavoz.decir(r.frases[b.dataset.frase].ingles, 'en', 0.85); });
      colgar = () => { altavoz.callar(); colgar = () => {}; };
      panel.querySelector('.actions .primary').onclick = volver;
      panel.querySelector('h2').focus();
    }
    $('.fin').onclick = terminar;
    diceSam(apertura(tema, nivel));
  }

  window.ForjaHablado = { abrir };
})();
