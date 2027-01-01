'use strict';
// Hablar con la IA local por turnos: ella habla, se abre el micrófono y, cuando callas, sigue. Lo usan la entrevista
// dura y el inglés hablado. Usa decir/decirMezclado/silenciar de voz.js.
(() => {
  const IDIOMAS = { es: ['es-CO', 'es-ES', 'es-US', 'es-MX'], en: ['en-US'] };
  const Reconoce = typeof window === 'undefined' ? null : window.SpeechRecognition || window.webkitSpeechRecognition;
  const hayMicro = () => Boolean(Reconoce) && window.isSecureContext;

  // Une lo dictado sin pasar del máximo que acepta el servidor.
  const junta = (max, ...trozos) => trozos.map((t) => t.trim()).filter(Boolean).join(' ').slice(0, max);

  // ¿Puede este navegador transcribir sin mandar el audio fuera? 'si', 'bajar' (falta descargar el idioma) o 'no'.
  async function vozLocal(idioma, R = Reconoce) {
    if (!R?.available) return { estado: 'no' };
    let bajar = null;
    for (const lang of IDIOMAS[idioma]) {
      try {
        const e = await R.available({ langs: [lang], processLocally: true });
        if (e === 'available') return { estado: 'si', lang };
        if (e !== 'unavailable') bajar ??= lang;
      } catch { /* este navegador no sabe decirlo */ }
    }
    return bajar ? { estado: 'bajar', lang: bajar } : { estado: 'no' };
  }

  // Cuenta en `p` a dónde va tu voz y ofrece descargar el idioma. Devuelve cómo escuchar.
  async function avisoVoz(p, idioma) {
    const voz = hayMicro() ? await vozLocal(idioma) : { estado: 'no' };
    if (!hayMicro()) p.textContent = 'Aquí no se puede usar el micrófono. Abre Forja en Chrome, en tu ordenador, o escribe las respuestas.';
    else if (voz.estado === 'si') p.textContent = 'Tu voz se convierte en texto dentro de tu ordenador: el audio no sale.';
    else if (voz.estado === 'bajar') {
      p.innerHTML = 'Chrome puede entender tu voz sin enviarla a internet. Solo tiene que descargar el idioma una vez. <button type="button" class="btn small">Descargar</button>';
      p.querySelector('button').onclick = async () => {
        p.textContent = 'Descargando el idioma. Puede tardar un par de minutos…';
        let bien = false;
        try { bien = await Reconoce.install({ langs: [voz.lang], processLocally: true }); } catch { /* se explica abajo */ }
        if (bien) { voz.estado = 'si'; p.textContent = 'Listo. Tu voz se convierte en texto dentro de tu ordenador: el audio no sale.'; } else p.textContent = 'No se pudo descargar. Puedes empezar igual: el navegador enviará el audio a su propio servicio.';
      };
    } else p.textContent = 'La IA es local, pero este navegador envía el audio a su propio servicio para convertirlo en texto. En Chrome puede hacerse sin salir del ordenador.';
    return voz;
  }

  const MICRO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5 11a7 7 0 0 0 14 0M12 18v3m-4 0h8"/></svg>';
  const botonMicro = `<button type="button" class="btn voz" aria-pressed="false">${MICRO}<span>Abrir micrófono</span></button>`;

  // Un turno de habla. `cuadro` recibe el texto; `alCallar` se llama tras `silencio` ms sin oír nada nuevo.
  function oido({ cuadro, boton, aviso, voz, idioma, silencio, max, alCallar }) {
    let turno = false, quiere = hayMicro(), rec = null, callado = 0;
    const pinta = () => { boton.setAttribute('aria-pressed', String(Boolean(rec))); boton.querySelector('span').textContent = rec ? 'Cerrar micrófono' : 'Abrir micrófono'; };
    const cerrar = () => {
      clearTimeout(callado);
      const r = rec;
      rec = null;
      if (r) { r.onresult = r.onend = r.onerror = null; r.abort(); }
      pinta();
    };
    function abrir() {
      if (!quiere || !turno || rec) return;
      silenciar();
      const r = new Reconoce();
      const local = voz.estado === 'si' && voz.lang.startsWith(idioma());
      r.lang = local ? voz.lang : IDIOMAS[idioma()][0];
      if (local) r.processLocally = true;
      r.continuous = true;
      r.interimResults = true;
      const antes = cuadro.value, nacio = Date.now();
      let fijo = '';
      r.onresult = (e) => {
        if (rec !== r) return;
        let provisional = '';
        for (let k = e.resultIndex; k < e.results.length; k++) {
          const t = e.results[k][0].transcript;
          if (e.results[k].isFinal) fijo = junta(max, fijo, t); else provisional += t;
        }
        cuadro.value = junta(max, antes, fijo, provisional);
        aviso.textContent = '';
        clearTimeout(callado);
        callado = setTimeout(alCallar, silencio);
      };
      r.onerror = (e) => {
        if (e.error === 'no-speech' || e.error === 'aborted') return;
        quiere = false;
        aviso.textContent = e.error === 'not-allowed' ? 'Permite el micrófono en el navegador y pulsa «Abrir micrófono», o escribe tu respuesta.' : 'No se pudo escuchar. Pulsa «Abrir micrófono» para probar otra vez, o escribe tu respuesta.';
      };
      // El navegador cierra el micrófono solo tras un silencio: mientras sea tu turno se vuelve a abrir.
      r.onend = () => {
        if (rec !== r) return;
        rec = null;
        pinta();
        if (quiere && turno) setTimeout(abrir, Date.now() - nacio < 1000 ? 1000 : 100);
      };
      rec = r;
      try { r.start(); } catch { rec = null; }
      pinta();
    }
    boton.onclick = () => {
      if (rec) { quiere = false; cerrar(); return; }
      if (!hayMicro()) { aviso.textContent = 'Este navegador no puede escucharte. Usa Chrome, o escribe tu respuesta.'; return; }
      quiere = true;
      aviso.textContent = '';
      abrir();
    };
    // Quien escribe decide cuándo enviar: se apaga el envío por silencio.
    cuadro.oninput = () => { quiere = false; cerrar(); };
    return {
      empezar() { turno = true; if (quiere) abrir(); else cuadro.focus(); },
      terminar() { turno = false; cerrar(); },
    };
  }

  // Dice un texto y avisa al acabar. Si el navegador no avisa (le falta una voz), un vigía sigue adelante.
  function altavoz() {
    let vigia = 0, vez = 0;
    return {
      decir(texto, idioma, ritmo, luego = () => {}) {
        const mia = ++vez;
        clearTimeout(vigia);
        const seguir = () => { if (mia !== vez) return; vez += 1; clearTimeout(vigia); luego(); };
        if (!window.speechSynthesis) { vigia = setTimeout(seguir, 1500); return; }
        vigia = setTimeout(() => { silenciar(); seguir(); }, 6000 + texto.length * 130 / ritmo);
        if (idioma === 'en') decir(texto, 'en', ritmo, false, seguir); else decirMezclado(texto, ritmo, seguir);
      },
      callar() { vez += 1; clearTimeout(vigia); if (window.speechSynthesis) silenciar(); },
    };
  }

  const escena = (clase = '') => `<div class="dura-escena ${clase}" data-estado="piensa">
    <div class="dura-cara" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    <div><strong class="dura-turno" role="status"></strong><p class="ent-contexto"></p></div>
    <time class="dura-reloj" aria-hidden="true"></time></div>`;

  if (typeof module !== 'undefined') module.exports = { junta, vozLocal };
  else window.ForjaCharla = { junta, avisoVoz, oido, altavoz, escena, botonMicro };
})();
