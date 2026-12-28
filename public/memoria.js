(() => {
  const dia = 86400000;
  const intervalos = [600000, dia, 3 * dia, 7 * dia, 14 * dia, 30 * dia, 60 * dia];

  function programar(previo, resultado, ahora = Date.now()) {
    const nivel = previo?.nivel ?? 0;
    if (resultado === 'solo' && previo?.fecha > ahora) return previo;
    const nuevo = resultado === 'fallo' ? 0 :
      resultado === 'pista' ? Math.max(1, nivel - 1) : Math.min(6, nivel + 1);
    return { nivel: nuevo, fecha: ahora + intervalos[nuevo] };
  }

  function ronda(claves, datos, ahora = Date.now()) {
    const orden = i => datos[i]?.fecha ?? Infinity;
    return claves.map((_, i) => i)
      .filter(i => !datos[i] || datos[i].fecha <= ahora)
      .sort((a, b) => orden(a) - orden(b)).slice(0, 3);
  }

  // A single missing term for guided practice, a short phrase for unaided recall.
  function hueco(frase, dificil) {
    const palabras = [...frase.matchAll(/[\p{L}\p{N}_]+/gu)];
    const cantidad = dificil ? Math.min(4, Math.ceil(palabras.length / 3)) : 1;
    let foco = 0;
    palabras.forEach((p, i) => {
      if (p[0].length > palabras[foco][0].length) foco = i;
    });
    const primero = Math.max(0, Math.min(foco - Math.floor(cantidad / 2), palabras.length - cantidad));
    const ultima = palabras[primero + cantidad - 1];
    const inicio = palabras[primero].index;
    const fin = ultima.index + ultima[0].length;
    return { antes: frase.slice(0, inicio), respuesta: frase.slice(inicio, fin), despues: frase.slice(fin) };
  }

  function diferencia(escrito, respuesta) {
    const intento = escrito.normalize().split(/\s+/);
    const modelo = respuesta.normalize().split(/\s+/);
    const i = modelo.findIndex((p, j) => p !== intento[j]);
    if (i === -1 && intento.length === modelo.length) return 'Coincide con el texto. ¿Puedes dar un ejemplo propio?';
    if (i === -1) return 'La respuesta de la lección termina antes de «' + intento[modelo.length] + '».';
    if (!intento[i]) return 'Te falta el final. La siguiente palabra es «' + modelo[i] + '».';
    if (modelo[i].toLowerCase() === intento[i].toLowerCase()) {
      return 'Revisa las mayúsculas de «' + modelo[i] + '». Pueden cambiar el significado en el código.';
    }
    return 'La primera diferencia está en «' + intento[i] + '». El texto usa «' + modelo[i] + '». Si elegiste un sinónimo, comprueba que conserve el sentido.';
  }

  function montarMemoria(root, l, esc, registro, guardar) {
    const datos = registro[l.id] ?? {};
    const fecha = ms => new Date(ms).toLocaleString('es', { dateStyle: 'medium', timeStyle: 'short' });
    const boton = (id, texto, clase = '') =>
      `<button class="btn ${clase}" type="button" data-mem="${id}">${texto}</button>`;
    let cola, posicion, modo, tarjeta, guardando = false, aciertos;
    const mostrar = (contenido, foco) => {
      root.innerHTML = `<div class="memoria"><h2 tabindex="-1">Repaso espaciado</h2>${contenido}</div>`;
      if (foco) root.querySelector(foco).focus();
    };

    function portada() {
      cola = ronda(l.clave, datos);
      const proxima = Math.min(...l.clave.map((_, i) => datos[i]?.fecha ?? Infinity));
      mostrar(`<p>${cola.length
        ? 'Recupera hasta tres ideas en dos minutos. Primero van las que toca repasar.'
        : 'Ya estás al día. Próximo repaso el ' + fecha(proxima) + '. Puedes practicar sin adelantar tu nivel.'}</p>
        <div class="mem-acciones"><label>Dificultad
        <select><option value="auto">Adaptativa</option><option value="facil">Una palabra</option><option value="dificil">Una frase corta</option></select></label>
        ${boton('empezar', cola.length ? 'Empezar repaso' : 'Practicar antes', 'primary')}</div>
        <small>Tu respuesta se descarta. Se guarda el nivel y la fecha de cada tarjeta.</small>`);
    }

    function preguntar() {
      const i = cola[posicion];
      const dificil = modo === 'dificil' || (modo === 'auto' && datos[i]?.nivel >= 2);
      tarjeta = hueco(l.clave[i], dificil);
      mostrar(`<small>Tarjeta ${posicion + 1} de ${cola.length}</small>
        <p class="mem-frase">${esc(tarjeta.antes)}<span aria-label="espacio en blanco">_____</span>${esc(tarjeta.despues)}</p>
        <label>Completa ${dificil ? 'la frase' : 'la palabra'} sin mirar el resumen
        <input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="180"></label>
        <div class="mem-acciones">${boton('comparar', 'Comparar', 'primary')}${boton('revelar', 'Necesito ayuda')}</div>`, 'input');
      root.querySelector('input').onkeydown = event => {
        if (event.key === 'Enter' && !event.isComposing) comparar(false);
      };
    }

    function comparar(ayuda) {
      const {antes, respuesta, despues} = tarjeta;
      const escrito = root.querySelector('input').value.trim();
      const guia = escrito ? diferencia(escrito, respuesta) : 'Lee lo resaltado y vuelve a decir la idea sin mirar.';
      mostrar(`<p>${esc(guia)}</p>${escrito ? '<p>Escribiste «' + esc(escrito) + '».</p>' : ''}
        <p class="mem-frase">${esc(antes)}<mark>${esc(respuesta)}</mark>${esc(despues)}</p>
        <p>¿Cuánto recordaste?</p>
        <div class="mem-acciones">${boton('fallo', 'Me costó · 10 min')}${boton('pista', 'Con ayuda')}
        ${!ayuda && escrito ? boton('solo', 'Sin ayuda', 'primary') : ''}</div>
        <small role="status"></small>`, 'h2');
    }

    root.onclick = async event => {
      const accion = event.target.closest('[data-mem]')?.dataset.mem;
      if (!accion || guardando) return;
      if (accion === 'volver') { portada(); root.querySelector('h2').focus(); return; }
      if (accion === 'empezar') {
        cola = ronda(l.clave, datos);
        if (!cola.length) cola = l.clave.map((_, i) => i).sort((a,b) => datos[a].fecha - datos[b].fecha).slice(0,3);
        posicion = aciertos = 0;
        modo = root.querySelector('select').value;
        return preguntar();
      }
      if (accion === 'comparar' || accion === 'revelar') return comparar(accion === 'revelar');
      if (accion === 'siguiente') return preguntar();
      if (!['fallo', 'pista', 'solo'].includes(accion)) return;
      const i = cola[posicion];
      const estado = programar(datos[i], accion);
      guardando = true;
      const aviso = root.querySelector('[role="status"]');
      aviso.textContent = 'Guardando…';
      try {
        await guardar(i, estado);
      } catch {
        aviso.textContent = 'No se pudo guardar. Comprueba la conexión y vuelve a elegir cuánto recordaste.';
        return;
      } finally {
        guardando = false;
      }
      datos[i] = estado;
      registro[l.id] = datos;
      posicion++;
      if (accion === 'solo') aciertos++;
      mostrar(`<p>Próximo repaso de esta idea${accion === 'fallo' ? ' en 10 min' : ''} · ${fecha(estado.fecha)}</p>
        ${posicion < cola.length ? boton('siguiente', 'Siguiente tarjeta', 'primary') :
          `<p>Recordaste ${aciertos} de ${cola.length} sin ayuda. Puedes descansar o seguir a tu ritmo.</p>${boton('volver', 'Ver plan de repaso')}`}`, 'h2');
    };
    portada();
  }

  if (typeof module !== 'undefined') module.exports = { programar, ronda, hueco, montarMemoria };
  else {
    window.montarMemoria = montarMemoria;
    window.programarMemoria = programar;
  }
})();
