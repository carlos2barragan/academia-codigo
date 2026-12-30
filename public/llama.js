// "Mueve la llama": la pantalla del juego. Los niveles llegan del servidor como datos; las reglas están en llama-motor.js.
// Usa las ayudas de app.js y ninos.js ($, esc, api, postJson, chispa, volver, pintaEstrellas, pintaCodigo, marcaLocal, confetti).
(() => {
  'use strict';
  const LIMITE_MS = 2000, CASILLA = 64, ESTRELLAS = 3;
  const NOMBRE_LENGUAJE = { python: 'Python', csharp: 'C#' };
  const DIRECCIONES = ['norte', 'este', 'sur', 'oeste'];
  let conSonido = false; // siempre empieza apagado

  // ── Ejecución aislada: un Worker por partida, que se corta si tarda ──
  function simulaAparte(nivel, codigo, lenguaje) {
    return new Promise((listo) => {
      const fallo = (texto) => ({ ok: false, lineas: 0, mapas: [], error: { linea: null, texto, tipo: 'codigo' } });
      let obrero;
      try { obrero = new Worker('/llama-motor.js'); } catch { listo(fallo('Este navegador no puede ejecutar el juego.')); return; }
      const acaba = (r) => { clearTimeout(reloj); obrero.terminate(); listo(r); };
      const reloj = setTimeout(() => acaba(fallo('El programa tardó demasiado y lo detuvimos. Revisa cuándo se detiene el bucle.')), LIMITE_MS);
      obrero.onmessage = (e) => acaba(e.data);
      obrero.onerror = () => acaba(fallo('No se pudo ejecutar el programa. Recarga la página y vuelve a probar.'));
      obrero.postMessage({ nivel: { ordenes: nivel.ordenes, mapas: nivel.mapas, exige: nivel.exige }, codigo, lenguaje });
    });
  }

  // ── Sonidos hechos con osciladores: [frecuencia, inicio, duración] ──
  let audio = null;
  const NOTAS = {
    avanza: [[330, 0, 0.07]], izquierda: [[440, 0, 0.05]], derecha: [[494, 0, 0.05]], recoge: [[660, 0, 0.09], [880, 0.08, 0.14]],
    error: [[196, 0, 0.16], [147, 0.14, 0.24]], gana: [[523, 0, 0.12], [659, 0.11, 0.12], [784, 0.22, 0.12], [1047, 0.33, 0.3]],
  };
  function suena(cual) {
    if (!conSonido || !NOTAS[cual]) return;
    try {
      audio = audio || new AudioContext();
      audio.resume();
      for (const [hz, inicio, dura] of NOTAS[cual]) {
        const onda = audio.createOscillator(), volumen = audio.createGain(), t = audio.currentTime + inicio;
        onda.type = 'triangle';
        onda.frequency.value = hz;
        volumen.gain.setValueAtTime(0.12, t);
        volumen.gain.exponentialRampToValueAtTime(0.001, t + dura);
        onda.connect(volumen).connect(audio.destination);
        onda.start(t);
        onda.stop(t + dura);
      }
    } catch { /* sin audio, el juego sigue */ }
  }

  // ── El mapa ─────────────────────────────────────────────
  const BRASA = '<path d="M-13 9-9-7 3-12 13-3 10 10-3 13Z" fill="#7C2D12" stroke="#FDBA74" stroke-width="2.5" stroke-linejoin="round"/><path d="M-5 5-3-3 4-5 6 3Z" fill="#FBBF24"/>';
  const FRAGUA = `<path d="M8 58V28Q8 8 32 8T56 28V58Z" fill="#57534E" stroke="#A8A29E" stroke-width="3" stroke-linejoin="round"/>
    <path d="M18 58V36Q18 22 32 22T46 36V58Z" fill="#1C1917"/><path class="ll-fuego" d="M32 28C40 37 43 43 41 49Q39 57 32 57T23 49C22 43 27 40 32 28Z" fill="#F97316"/>`;
  function pintaMapa(mapa) {
    const alto = mapa.filas.length, ancho = mapa.filas[0].length;
    const casillas = mapa.filas.flatMap((fila, y) => [...fila].map((c, x) => {
      const en = `x="${x * CASILLA}" y="${y * CASILLA}"`;
      if (c === '#') {
        const grieta = (x * 7 + y * 5) % 4;
        return `<rect class="ll-pared" ${en} width="64" height="64"/><path class="ll-junta" d="M${x * CASILLA} ${y * CASILLA + 32}h64M${x * CASILLA + (grieta % 2 ? 20 : 42)} ${y * CASILLA}v32M${x * CASILLA + (grieta < 2 ? 14 : 48)} ${y * CASILLA + 32}v32"/>`;
      }
      return `<rect class="ll-suelo" x="${x * CASILLA + 1.5}" y="${y * CASILLA + 1.5}" width="61" height="61" rx="8"/>`
        + (c === 'M' ? `<g transform="translate(${x * CASILLA} ${y * CASILLA})">${FRAGUA}</g>` : '')
        + (c === 'o' ? `<g class="ll-brasa" data-brasa="${x},${y}" transform="translate(${x * CASILLA + 32} ${y * CASILLA + 32})">${BRASA}</g>` : '');
    })).join('');
    return `<svg viewBox="0 0 ${ancho * CASILLA} ${alto * CASILLA}" aria-hidden="true">${casillas}
      <g class="ll-llama"><g class="ll-tiembla"><g class="ll-flecha"><path d="M32-3 42 9H22Z"/></g>
      <g transform="translate(13 9) scale(.6)">${chispa(true).replace('<svg', '<svg width="64" height="80"')}</g></g></g></svg>`;
  }

  const enCodigo = (texto) => esc(texto).replace(/`([^`]+)`/g, '<code>$1</code>');
  const valorPython = (v) => (v === true ? 'True' : v === false ? 'False' : v === null ? 'None' : String(v));

  // ── Lista de niveles ────────────────────────────────────
  function listaNiveles(datos) {
    const niveles = datos.mundos.flatMap((m) => m.niveles);
    const total = niveles.reduce((s, n) => s + n.estrellas, 0);
    const sigue = niveles.find((n) => !n.estrellas)?.id;
    const repaso = niveles.filter((n) => datos.repaso.includes(n.id));
    main.innerHTML = `<div class="ninos aventura llama">
      ${volver('#/aventura', 'Aventura')}
      <header class="ncab"><div class="nchispa">${chispa(true)}</div><div><h1>Mueve la llama</h1><p>Escribe el programa y mira cómo la llama lo sigue, orden por orden.</p></div>
        <p class="ntotal" aria-label="${total} estrellas ganadas de ${niveles.length * ESTRELLAS}">★ ${total}<small>de ${niveles.length * ESTRELLAS}</small></p></header>
      ${repaso.length ? `<a class="nrepaso" href="#/aventura/llama/${repaso[0].id}"><span><b>Toca repasar ${repaso.length} nivel${repaso.length === 1 ? '' : 'es'}</b><small>Empieza por «${esc(repaso[0].nombre)}»</small></span></a>` : ''}
      ${datos.mundos.map((m) => `<h2>${esc(m.nombre)}</h2><p>${esc(m.texto)}</p>
        <ol class="ll-niveles">${m.niveles.map((n, i) => `<li><a href="#/aventura/llama/${n.id}" class="${n.id === sigue ? 'sigue' : ''}">
          <span class="ll-num" aria-hidden="true">${i + 1}</span><span><b>${esc(n.nombre)}</b><small>${esc(n.concepto)}${n.id === sigue ? ' · Sigue aquí' : ''}</small></span>${pintaEstrellas(n.estrellas)}</a></li>`).join('')}</ol>`).join('')}
    </div>`;
  }

  // ── Un nivel ────────────────────────────────────────────
  function paginaNivel(mundo, nivel) {
    const numero = mundo.niveles.indexOf(nivel) + 1, siguiente = mundo.niveles[numero];
    const lenguaje = 'python', inicial = nivel.inicial[lenguaje].join('\n');
    const clave = `llama:${nivel.id}`;
    const empezo = Date.now();
    let pistas = 0, partida = null, puesto = -1, corre = null, turno = 0, vistoMapa = 0, giro = 0, guardando = false;
    let quieto = (marcaLocal('llama:quieto') ?? (reduceMotion() ? '1' : '0')) === '1';

    main.innerHTML = `<div class="aventura llama ll-nivel">
      ${volver('#/aventura/llama', 'Niveles')}
      <header class="ll-cab"><p class="ll-concepto">Nivel ${numero} de ${mundo.niveles.length} · ${esc(nivel.concepto)}</p><h1>${esc(nivel.nombre)}</h1><p>${enCodigo(nivel.objetivo)}</p></header>
      <div class="ll-mesa">
        <section class="ll-editor" aria-label="Tu programa">
          <div class="ll-barra"><span class="ll-lenguajes"><b>${NOMBRE_LENGUAJE[lenguaje]}</b><span>C# (próximamente)</span></span><button class="ll-enlace" type="button" data-a="inicial">Volver al código inicial</button></div>
          <div class="ll-codigo"><pre class="ll-numeros" aria-hidden="true"></pre><div class="ll-hoja"><div class="ll-linea" hidden></div><pre class="ll-color" aria-hidden="true"><code></code></pre>
            <textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" maxlength="4000" aria-label="Escribe el programa en ${NOMBRE_LENGUAJE[lenguaje]}" aria-describedby="ll-ayuda"></textarea></div></div>
          <p class="ll-ordenes"><span>Órdenes:</span> ${nivel.ordenes.map((o) => `<button type="button" data-orden="${esc(o)}" aria-label="Insertar ${esc(o)}">${esc(o)}</button>`).join('')}</p>
          <div class="ll-botones">
            <button class="btn primary" type="button" data-a="ejecutar">Ejecutar</button>
            <button class="btn" type="button" data-a="paso">Paso a paso</button>
            <button class="btn" type="button" data-a="reiniciar">Reiniciar</button>
            <button class="btn" type="button" data-a="pista">Pista</button>
          </div>
          <ol class="ll-pistas" aria-live="polite" hidden></ol>
          <details class="ll-ayuda"><summary>Teclado y opciones</summary>
            <p id="ll-ayuda"><kbd>Ctrl</kbd> + <kbd>Enter</kbd> ejecuta. <kbd>Ctrl</kbd> + <kbd>Mayús</kbd> + <kbd>Enter</kbd> avanza un paso. Para salir del editor, pulsa <kbd>Esc</kbd> y después <kbd>Tab</kbd>. Con el mapa seleccionado, <kbd>→</kbd> avanza un paso, <kbd>Espacio</kbd> ejecuta o pausa e <kbd>Inicio</kbd> reinicia.</p>
            <label><input type="checkbox" data-o="sonido" ${conSonido ? 'checked' : ''}> Sonido</label>
            <label><input type="checkbox" data-o="quieto" ${quieto ? 'checked' : ''}> Reducir animaciones</label></details>
        </section>
        <section class="ll-lado" aria-label="Mapa">
          ${nivel.mapas.length > 1 ? `<div class="ll-mapas" role="group" aria-label="Mapas del nivel">${nivel.mapas.map((_, i) => `<button type="button" data-mapa="${i}" aria-pressed="${!i}">Mapa ${i + 1}</button>`).join('')}</div>` : ''}
          <div class="ll-mapa" tabindex="0" role="group"></div>
          <div class="ll-cajas" aria-label="Variables" hidden></div>
          <p class="ll-ahora" aria-hidden="true"></p>
          <p class="ll-dice" role="status" aria-live="polite"></p>
        </section>
      </div>
      <section class="ll-premio" tabindex="-1" aria-label="Resultado" hidden></section>
    </div>`;

    const raiz = $('.ll-nivel'), ta = $('textarea', raiz), numeros = $('.ll-numeros', raiz), color = $('.ll-color', raiz), marca = $('.ll-linea', raiz);
    const mapa = $('.ll-mapa', raiz), dice = $('.ll-dice', raiz), ahora = $('.ll-ahora', raiz), cajas = $('.ll-cajas', raiz), premio = $('.ll-premio', raiz);
    const boton = (a) => $(`[data-a="${a}"]`, raiz);

    // Editor: el color va en una capa detrás del texto; todo crece con el programa.
    const pinta = () => {
      const n = ta.value.split('\n').length;
      numeros.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n');
      $('code', color).innerHTML = `${pintaCodigo(ta.value, lenguaje)}\n`;
      ta.style.height = `${Math.max(n, 8) * 26 + 24}px`;
      color.scrollLeft = ta.scrollLeft;
    };
    const escribe = (texto) => { ta.value = texto; ta.dispatchEvent(new Event('input')); };
    const di = (texto, tipo = '') => { dice.className = `ll-dice ${tipo}`; dice.innerHTML = enCodigo(texto); };
    const senala = (linea, mal) => {
      marca.hidden = !linea;
      ahora.textContent = linea ? `${linea}  ${ta.value.split('\n')[linea - 1].trim()}` : ''; // en el celular, el editor puede quedar fuera de la vista
      marca.classList.toggle('mal', Boolean(mal));
      if (linea) marca.style.transform = `translateY(${12 + (linea - 1) * 26}px)`;
    };

    function describe(m, x, y, dir) {
      mapa.setAttribute('aria-label', `Mapa. La llama está en la columna ${x}, fila ${y}, y mira al ${DIRECCIONES[dir]}. La fragua está en la columna ${m.meta[0]}, fila ${m.meta[1]}.`);
    }
    function ponMapa(i) {
      vistoMapa = i;
      const m = mapaDe(i);
      mapa.innerHTML = pintaMapa(nivel.mapas[i]);
      giro = m.dir;
      mueve({ x: m.x, y: m.y, dir: m.dir, brasas: m.brasas });
      raiz.querySelectorAll('[data-mapa]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.mapa) === i)));
    }
    function mapaDe(i) {
      const { filas, direccion } = nivel.mapas[i], brasas = [];
      const r = { dir: DIRECCIONES.indexOf(direccion), brasas };
      filas.forEach((f, y) => [...f].forEach((c, x) => {
        if (c === 'A') { r.x = x; r.y = y; }
        if (c === 'M') r.meta = [x, y];
        if (c === 'o') brasas.push(`${x},${y}`);
      }));
      return r;
    }
    function mueve(p) {
      // El giro se acumula para que la flecha tome siempre el camino corto.
      giro += ((p.dir - giro) % 4 + 6) % 4 - 2;
      $('.ll-llama', mapa).style.transform = `translate(${p.x * CASILLA}px, ${p.y * CASILLA}px)`;
      $('.ll-flecha', mapa).style.transform = `rotate(${giro * 90}deg)`;
      mapa.querySelectorAll('[data-brasa]').forEach((b) => b.classList.toggle('ida', !p.brasas.includes(b.dataset.brasa)));
      describe(mapaDe(vistoMapa), p.x, p.y, p.dir);
      const lista = Object.entries(p.cajas || {});
      cajas.hidden = !lista.length;
      cajas.innerHTML = lista.map(([k, v]) => `<code>${esc(k)} = ${esc(valorPython(v))}</code>`).join('');
    }

    // ── Reproducción ──
    // Una partida es la lista plana de fotos de todos los mapas; `puesto` es la foto que se ve.
    const ritmo = () => {
      const n = partida.fotos.length;
      return Math.max(70, Math.min(420, 12000 / n));
    };
    const botonEjecutar = () => { boton('ejecutar').textContent = corre ? 'Pausar' : partida && puesto >= 0 && puesto < partida.fotos.length ? 'Continuar' : 'Ejecutar'; };
    function para() { clearTimeout(corre); corre = null; botonEjecutar(); }
    function limpia() {
      turno += 1;
      clearTimeout(corre); corre = null; partida = null; puesto = -1;
      senala(null);
      premio.hidden = true;
      raiz.classList.remove('ll-choca');
      ponMapa(0);
      botonEjecutar();
    }

    async function prepara() {
      limpia();
      const mio = turno, codigo = ta.value;
      const r = await simulaAparte(nivel, codigo, lenguaje);
      if (!raiz.isConnected || mio !== turno) return false; // reinició o cambió de página mientras tanto
      const fotos = r.mapas.flatMap((m, i) => m.pasos.map((p) => ({ ...p, mapa: i })));
      // Un bucle infinito deja miles de fotos: basta con ver el principio y dónde se detuvo.
      if (r.error?.tipo === 'infinito' && fotos.length > 14) fotos.splice(12, fotos.length - 13);
      partida = { r, fotos, codigo };
      puesto = 0;
      if (!fotos.length) { acaba(); return false; }
      return true;
    }

    function muestra() {
      const p = partida.fotos[puesto];
      if (p.mapa !== vistoMapa) ponMapa(p.mapa);
      raiz.style.setProperty('--ll-ritmo', `${Math.round(ritmo() * 0.8)}ms`);
      mueve(p);
      senala(p.accion === 'inicio' ? null : p.linea);
      const varios = nivel.mapas.length > 1 ? `Mapa ${p.mapa + 1}. ` : '';
      if (!corre) di(p.accion === 'inicio' ? `${varios}La llama está lista.` : `${varios}Línea ${p.linea}: ${ta.value.split('\n')[p.linea - 1].trim().replaceAll('`', '')}`);
      suena(p.accion);
    }

    // Avanza una foto. Devuelve false cuando ya no quedan.
    function avanza() {
      puesto += 1;
      if (puesto >= partida.fotos.length) { acaba(); return false; }
      muestra();
      if (puesto === partida.fotos.length - 1) { if (partida.r.error || !corre) { acaba(); return false; } }
      return true;
    }
    function sigue() {
      corre = setTimeout(() => { if (raiz.isConnected && avanza()) sigue(); }, ritmo());
      botonEjecutar();
    }

    async function ejecutar() {
      if (corre) { para(); di('En pausa. Pulsa «Continuar» o avanza paso a paso.'); return; }
      const pendiente = partida && puesto >= 0 && puesto < partida.fotos.length;
      if (!pendiente && !(await prepara())) return;
      if (matchMedia('(max-width: 820px)').matches) $('.ll-lado', raiz).scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'start' });
      di(nivel.mapas.length > 1 ? 'La llama sigue tu programa en cada mapa…' : 'La llama sigue tu programa…');
      sigue();
      if (!pendiente) muestra();
    }
    async function paso() {
      if (corre) para();
      else if (!(partida && puesto >= 0 && puesto < partida.fotos.length) && !(await prepara())) return;
      if (partida) avanza();
      if (partida) botonEjecutar();
    }

    function acaba() {
      clearTimeout(corre); corre = null;
      const { r, codigo } = partida;
      puesto = partida.fotos.length;
      botonEjecutar();
      if (r.ok) { gana(codigo); return; }
      const { linea, texto, tipo } = r.error, conLinea = linea && tipo !== 'final';
      senala(conLinea ? linea : null, true);
      if (tipo === 'choque') { raiz.classList.remove('ll-choca'); void raiz.offsetWidth; raiz.classList.add('ll-choca'); }
      suena('error');
      const varios = nivel.mapas.length > 1 && r.mapas.length ? `En el mapa ${r.mapas.length}: ` : '';
      di(conLinea ? `Línea ${linea}. ${texto}` : `${varios}${varios ? texto[0].toLowerCase() + texto.slice(1) : texto}`, 'mal');
    }

    async function gana(codigo) {
      if (guardando) return;
      guardando = true;
      const mio = turno;
      senala(null);
      suena('gana');
      di('¡La llama encendió la fragua!', 'bien');
      let r = null, error = '';
      try { r = await postJson('/api/aventura/llama', { nivel: nivel.id, codigo, lenguaje, pistas }); } catch (e) {
        if (e instanceof SinSesion) { authPage(); return; }
        error = e.message;
      } finally { guardando = false; }
      if (!raiz.isConnected) return;
      if (r) window.ForjaEspacio?.current()?.record({ kind: 'practice', id: nivel.id, concept: nivel.concepto, title: `Mueve la llama: ${nivel.nombre}`, ok: true, help: pistas > 0, seconds: (Date.now() - empezo) / 1000 });
      if (mio !== turno) return;
      const logro = (si, texto) => `<li class="${si ? 'si' : ''}"><span role="img" aria-label="${si ? 'Conseguida' : 'Pendiente'}">${si ? '★' : '☆'}</span> ${texto}</li>`;
      premio.innerHTML = `<h2>¡Nivel superado!</h2>
        ${r ? `<ul class="ll-logros">${logro(true, 'Llegar a la fragua')}${logro(r.sinPistas, 'Sin usar pistas')}${logro(r.pocasLineas, `Con ${nivel.lineas} líneas o menos (usaste ${r.lineas})`)}</ul>` : `<p class="ll-dice mal">No se pudo guardar: ${esc(error)}</p>`}
        <p>${nivel.explica.map(enCodigo).join(' ')}</p>
        <div class="ll-botones">${siguiente ? `<a class="btn primary" href="#/aventura/llama/${siguiente.id}">Siguiente nivel</a>` : '<a class="btn primary" href="#/aventura/llama">Ver todos los niveles</a>'}
          <a class="btn" href="#/leccion/${nivel.leccion}">Leer la lección</a><button class="btn" type="button" data-a="otra">Intentar otra vez</button></div>`;
      premio.hidden = false;
      $('[data-a="otra"]', premio).addEventListener('click', () => { quitaPistas(); limpia(); saluda(); ta.focus(); });
      premio.focus({ preventScroll: true });
      premio.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'nearest' });
      if (r && !quieto) confetti();
    }

    const listaPistas = $('.ll-pistas', raiz);
    function quitaPistas() { pistas = 0; listaPistas.innerHTML = ''; listaPistas.hidden = true; pintaBotonPista(); }
    function pintaBotonPista() {
      const quedan = nivel.pistas.length - pistas;
      boton('pista').textContent = quedan ? `Pista (${quedan})` : 'Sin más pistas';
      boton('pista').setAttribute('aria-disabled', String(!quedan));
    }
    function pista() {
      if (pistas >= nivel.pistas.length) return;
      listaPistas.hidden = false;
      listaPistas.insertAdjacentHTML('beforeend', `<li>${enCodigo(nivel.pistas[pistas])}</li>`);
      pistas += 1;
      pintaBotonPista();
    }
    const saluda = () => di('Escribe tu programa y pulsa «Ejecutar».');
    const reinicia = () => { limpia(); di('La llama volvió al inicio. Tu programa sigue aquí.'); };

    const ACCIONES = {
      ejecutar, paso, reiniciar: reinicia, pista,
      inicial: () => { if (ta.value === inicial || confirm('¿Cambiar tu programa por el código inicial?')) { escribe(inicial); saluda(); } },
    };
    raiz.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (ACCIONES[b.dataset.a]) ACCIONES[b.dataset.a]();
      else if (b.dataset.mapa) { limpia(); ponMapa(Number(b.dataset.mapa)); saluda(); }
      else if (b.dataset.orden) {
        const antes = ta.value.slice(0, ta.selectionStart), linea = antes.slice(antes.lastIndexOf('\n') + 1);
        // En una línea con código, la orden va debajo con la misma sangría.
        const texto = !linea.trim() || b.dataset.orden === 'hay_pared()' ? b.dataset.orden : `\n${linea.match(/^\s*/)[0]}${linea.trimEnd().endsWith(':') ? '    ' : ''}${b.dataset.orden}`;
        ta.setRangeText(texto, ta.selectionStart, ta.selectionEnd, 'end');
        ta.dispatchEvent(new Event('input'));
        ta.focus({ preventScroll: true });
      }
    });

    let escapo = false;
    ta.addEventListener('input', () => {
      pinta();
      marcaLocal(clave, ta.value);
      if (partida || corre) { limpia(); saluda(); }
    });
    ta.addEventListener('scroll', () => { color.scrollLeft = ta.scrollLeft; });
    ta.addEventListener('blur', () => { escapo = false; });
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { escapo = true; return; }
      if (e.key === 'Tab' && !e.shiftKey && !escapo) {
        e.preventDefault();
        ta.setRangeText('    ', ta.selectionStart, ta.selectionEnd, 'end');
        ta.dispatchEvent(new Event('input'));
      } else if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey && !e.shiftKey && !matchMedia('(pointer: coarse)').matches) {
        // La línea nueva conserva la sangría, y añade una después de los dos puntos.
        e.preventDefault();
        const antes = ta.value.slice(0, ta.selectionStart), linea = antes.slice(antes.lastIndexOf('\n') + 1);
        ta.setRangeText(`\n${linea.match(/^ */)[0]}${linea.trimEnd().endsWith(':') ? '    ' : ''}`, ta.selectionStart, ta.selectionEnd, 'end');
        ta.dispatchEvent(new Event('input'));
      }
      if (!['Tab', 'Shift'].includes(e.key)) escapo = false;
    });
    raiz.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); if (e.shiftKey) paso(); else ejecutar(); }
    });
    mapa.addEventListener('keydown', (e) => {
      const hace = { ArrowRight: paso, ' ': ejecutar, Home: reinicia }[e.key];
      if (hace && !e.ctrlKey && !e.altKey && !e.metaKey) { e.preventDefault(); hace(); }
    });
    raiz.addEventListener('change', (e) => {
      if (e.target.dataset.o === 'sonido') { conSonido = e.target.checked; suena('recoge'); }
      if (e.target.dataset.o === 'quieto') { quieto = e.target.checked; marcaLocal('llama:quieto', quieto ? '1' : '0'); raiz.classList.toggle('ll-quieto', quieto); }
    });
    addEventListener('hashchange', () => { clearTimeout(corre); turno += 1; }, { once: true });

    raiz.classList.toggle('ll-quieto', quieto);
    ta.value = marcaLocal(clave) ?? inicial;
    window.tecladoMovil?.(ta, lenguaje);
    pinta();
    pintaBotonPista();
    ponMapa(0);
    saluda();
  }

  async function llamaPage(id) {
    const datos = await api('/api/aventura/llama');
    const mundo = datos.mundos.find((m) => m.niveles.some((n) => n.id === id));
    document.title = 'Mueve la llama · Forja';
    if (id && !mundo) return window.paginaError(main);
    if (!mundo) return listaNiveles(datos);
    return paginaNivel(mundo, mundo.niveles.find((n) => n.id === id));
  }
  window.llamaPage = llamaPage;
})();
