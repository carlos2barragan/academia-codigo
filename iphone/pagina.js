// Lo que cambia en la app del iPhone: su página (#/iphone) con la instalación, el uso sin internet y el progreso.
(() => {
  const instalada = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let sinInternet = 'espera'; // espera | listo | falta

  const enlace = document.querySelector('#panel-perfil a[href="#/iphone"]');
  if (enlace) enlace.lastChild.textContent = 'Mi app y mi progreso';
  document.body.classList.toggle('sin-instalar', !instalada); // el aviso de hoy no tapa los pasos para instalarla
  document.body.classList.add('app-iphone'); // oculta "Cerrar sesión" e "Instalar": aquí no hay cuentas

  const ESTADO = {
    espera: 'Guardando Forja en el teléfono… Deja la app abierta y con internet. Son unos 20 MB.',
    listo: 'Lista. Ya puedes usarla sin internet y con el ordenador apagado.',
    falta: 'Aún no se ha guardado entera. Conéctate a internet y vuelve a abrir la app.',
  };
  const pinta = () => { const p = document.querySelector('#estado-app'); if (p) p.textContent = ESTADO[sinInternet]; };

  async function guardarTodo() {
    if (!('serviceWorker' in navigator)) { sinInternet = 'falta'; return pinta(); }
    navigator.storage?.persist?.().catch(() => {}); // pide al sistema que no borre el progreso
    try {
      const reg = await navigator.serviceWorker.ready;
      const canal = new MessageChannel();
      const ok = new Promise((si) => { canal.port1.onmessage = (e) => si(e.data.ok); });
      reg.active.postMessage('python', [canal.port2]);
      sinInternet = (await ok) ? 'listo' : 'falta';
      if (sinInternet === 'listo') window.forjaMovil.prepararPython().catch(() => {});
    } catch { sinInternet = 'falta'; }
    pinta();
  }

  // Una versión nueva se aplica al abrir la app, nunca a mitad de un ejercicio.
  async function actualizar() {
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg?.waiting && navigator.serviceWorker.controller) {
      navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
      reg.waiting.postMessage('activar');
    }
  }

  async function guardarCopia() {
    const texto = await (await fetch('/api/progreso')).text();
    const archivo = new File([texto], `forja-progreso-${new Date().toLocaleDateString('sv')}.json`, { type: 'application/json' });
    if (navigator.canShare?.({ files: [archivo] })) {
      try { await navigator.share({ files: [archivo] }); } catch (e) { if (e.name !== 'AbortError') throw e; }
      return;
    }
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(archivo), download: archivo.name });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
  }

  async function traer(archivo) {
    if (archivo.size > 20_000_000) throw new Error('Ese archivo es demasiado grande para ser un progreso de Forja.');
    const texto = await archivo.text();
    if (!confirm('El progreso de este iPhone se cambiará por el del archivo. ¿Seguir?')) return;
    await window.forjaMovil.importar(texto);
    location.hash = '#/';
    location.reload();
  }

  window.iphonePage = async () => {
    nav('');
    document.title = 'Mi app';
    main.innerHTML = `<div class="iphone"><h1>Forja en tu iPhone</h1>
      ${instalada ? '' : `<div class="panel"><h2>Instálala primero</h2><ol class="steps">
        <li><b>Compartir</b><span>En Safari, toca <strong>Compartir</strong> (el cuadrado con la flecha hacia arriba).</span></li>
        <li><b>Añadir</b><span>Elige <strong>Añadir a pantalla de inicio</strong> y toca <strong>Añadir</strong>.</span></li>
        <li><b>Ábrela</b><span>Entra desde el icono nuevo. Tu progreso se guarda dentro de esa app, no en Safari.</span></li></ol></div>`}
      <div class="panel"><h2>Sin internet</h2><p id="estado-app" role="status"></p></div>
      <div class="panel"><h2>Traer mi progreso del ordenador</h2>
        <p>En Forja del ordenador, abre <strong>Usar en el iPhone</strong> y pulsa <strong>Descargar mi progreso</strong>. Pasa ese archivo al iPhone y elígelo aquí.</p>
        <p>Hazlo una sola vez: después, el ordenador y el iPhone llevan cada uno su progreso.</p>
        <input type="file" id="archivo-progreso" accept=".json,application/json" hidden>
        <button type="button" class="btn primary" id="traer">Elegir el archivo</button>
        <button type="button" class="btn" id="volver" hidden>Volver al progreso de antes</button></div>
      <div class="panel"><h2>Guardar una copia</h2><p>Si borras la app, se borra tu progreso. Guarda una copia de vez en cuando en Archivos.</p>
        <button type="button" class="btn" id="copia">Guardar una copia</button></div>
      <div class="panel"><h2>Qué cambia respecto al ordenador</h2><ul>
        <li>Python y SQL se ejecutan de verdad en el teléfono.</li>
        <li>Java y Git no se pueden ejecutar aquí: se corrigen con reglas.</li>
        <li>No hay corrección con IA ni recordatorio de Windows.</li></ul></div></div>`;
    pinta();
    const archivo = document.querySelector('#archivo-progreso');
    const conAviso = (f) => () => Promise.resolve(f()).catch((e) => toast(e.message || 'No se pudo. Vuelve a probar.'));
    document.querySelector('#traer').addEventListener('click', () => archivo.click());
    archivo.addEventListener('change', conAviso(async () => { const f = archivo.files[0]; archivo.value = ''; if (f) await traer(f); }));
    const volver = document.querySelector('#volver');
    window.forjaMovil.hayAnterior().then((hay) => { volver.hidden = !hay; }, () => {});
    volver.addEventListener('click', conAviso(async () => {
      if (!confirm('Se recupera el progreso que había antes del último cambio. ¿Seguir?')) return;
      await window.forjaMovil.volver();
      location.reload();
    }));
    document.querySelector('#copia').addEventListener('click', conAviso(guardarCopia));
  };

  // La primera vez se empieza por aquí: instalarla y traer el progreso.
  try { if (!localStorage.getItem('forja:movil-visto')) { localStorage.setItem('forja:movil-visto', '1'); if (!location.hash) location.hash = '#/iphone'; } } catch { /* sin almacenamiento */ }
  addEventListener('load', () => { actualizar().catch(() => {}); guardarTodo(); });
})();
