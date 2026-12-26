(() => {
  function instalacion(entorno, boton, avisar) {
    const escritorio = new URLSearchParams(entorno.location.search).get('origen') === 'escritorio';
    const modoApp = entorno.matchMedia('(display-mode: standalone), (display-mode: window-controls-overlay), (display-mode: minimal-ui)');
    let instalada = escritorio || modoApp.matches || entorno.navigator.standalone;
    let pendiente;
    function ocultar() {
      pendiente = null;
      boton.hidden = true;
    }
    modoApp.addEventListener?.('change', () => { if (modoApp.matches) ocultar(); });
    entorno.addEventListener('beforeinstallprompt', evento => {
      evento.preventDefault();
      if (instalada || modoApp.matches) return;
      pendiente = evento;
      boton.hidden = false;
    });
    entorno.addEventListener('appinstalled', () => {
      instalada = true;
      ocultar();
      avisar('Forja ya está instalada como app');
    });
    boton.onclick = async () => {
      if (!pendiente) return;
      const aviso = pendiente;
      ocultar();
      try {
        await aviso.prompt();
        if ((await aviso.userChoice).outcome === 'accepted') {
          instalada = true;
          ocultar();
        }
      } catch {
        avisar('No se pudo iniciar la instalación. Prueba desde el menú del navegador.');
      }
    };
  }

  function preferencias(nombre, almacen) {
    const clave = 'forja:' + nombre + ':preferencias';
    return {
      leer() {
        let datos;
        try { datos = JSON.parse(almacen.getItem(clave)); } catch { /* Almacenamiento restringido. */ }
        return {
          tamano: ['grande','extra'].includes(datos?.tamano) ? datos.tamano : 'normal',
          movimiento: datos?.movimiento === true
        };
      },
      guardar(datos) {
        try { almacen.setItem(clave, JSON.stringify(datos)); return true; }
        catch { return false; }
      }
    };
  }

  if (typeof module !== 'undefined') {
    module.exports = { instalacion, preferencias };
    return;
  }

  window.iniciarPerfil = (salir, avisar) => {
    const cuenta = document.querySelector('.cuenta-forja');
    const buscar = selector => cuenta.querySelector(selector);
    const boton = buscar('#user');
    const panel = buscar('#panel-perfil');
    const dialogo = buscar('#ajustes-perfil');
    const tamano = buscar('#tamano-perfil');
    const movimiento = buscar('#movimiento-perfil');
    const mensaje = buscar('[role=status]');
    let usuario, ajustes;
    instalacion(window, buscar('#instalar'), avisar);

    function abrir(abierto) {
      panel.hidden = !abierto;
      boton.setAttribute('aria-expanded', String(abierto));
    }
    buscar('#abrir-ajustes').onclick = () => {
      abrir(false);
      for (const etiqueta of dialogo.querySelectorAll('[data-en]')) {
        etiqueta.dataset.es ??= etiqueta.textContent;
        etiqueta.textContent = window.forjaEN ? etiqueta.dataset.en : etiqueta.dataset.es;
      }
      dialogo.querySelector('form button').setAttribute('aria-label', window.forjaEN ? 'Close settings' : 'Cerrar ajustes');
      buscar('#idioma-perfil').value = window.forjaEN ? 'en' : 'es';
      dialogo.showModal();
    };
    dialogo.onclose = () => { if (!cuenta.hidden) boton.focus(); };
    boton.onclick = () => abrir(panel.hidden);
    document.addEventListener('click', e => {
      if (!panel.hidden && !cuenta.contains(e.target)) abrir(false);
    });
    document.addEventListener('focusin', e => {
      if (!panel.hidden && !cuenta.contains(e.target)) abrir(false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !panel.hidden) {
        abrir(false);
        boton.focus();
      }
    });
    window.addEventListener('hashchange', () => {
      abrir(false);
      if (dialogo.open) dialogo.close();
    });
    for (const enlace of panel.querySelectorAll('a')) enlace.onclick = () => abrir(false);
    buscar('#salir').onclick = () => { abrir(false); salir(); };
    buscar('#notas-perfil').onclick = () => {
      abrir(false);
      const notas = document.querySelector('#abrir-notas');
      if (notas.getAttribute('aria-expanded') !== 'true') notas.click();
      else document.querySelector('#bloc-forja textarea')?.focus();
    };

    function aplicar() {
      document.documentElement.dataset.lectura = tamano.value;
      document.documentElement.classList.toggle('menos-movimiento', movimiento.checked);
    }
    tamano.onchange = movimiento.onchange = () => {
      aplicar();
      const guardado = ajustes.guardar({tamano:tamano.value, movimiento:movimiento.checked});
      mensaje.textContent = guardado ? 'Guardado en este navegador.' : 'El cambio solo durará esta sesión.';
      if (window.forjaEN) mensaje.textContent = guardado ? 'Saved in this browser.' : 'This change will only last for this session.';
    };
    return nombre => {
      if (nombre === usuario) return;
      usuario = nombre;
      abrir(false);
      if (dialogo.open) dialogo.close();
      cuenta.hidden = !nombre;
      buscar('.who-name').textContent = nombre;
      buscar('.avatar-forja').textContent = (Array.from(nombre.trim())[0] || '').toUpperCase();
      boton.setAttribute('aria-label', 'Mi cuenta, ' + nombre);
      mensaje.textContent = '';
      let almacen;
      try { almacen = window.localStorage; } catch { /* Se aplican en memoria. */ }
      ajustes = preferencias(nombre, almacen);
      const datos = nombre ? ajustes.leer() : {tamano:'normal', movimiento:false};
      tamano.value = datos.tamano;
      movimiento.checked = datos.movimiento;
      aplicar();
    };
  };
})();
