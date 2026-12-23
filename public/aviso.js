// El recuadro "hoy te toca" al abrir Forja y el ajuste del recordatorio de Windows.
(() => {
  // Qué enseñar hoy: null si no queda nada, si ya se cerró hoy o si ya estás en esa misión.
  function decidir({ misiones, cerrado, hoy, ruta, enlace }) {
    const faltan = misiones.filter((m) => !m.done);
    if (!faltan.length || cerrado === hoy || enlace(faltan[0]) === ruta) return null;
    return { siguiente: faltan[0], cuantas: faltan.length };
  }
  if (typeof module !== 'undefined') { module.exports = { decidir }; return; }

  const dia = () => new Date().toLocaleDateString('sv');
  const clave = (usuario) => `forja:${usuario}:aviso`;
  const leer = (usuario) => { try { return localStorage.getItem(clave(usuario)); } catch { return null; } };
  const cerrarHoy = (usuario) => { try { localStorage.setItem(clave(usuario), dia()); } catch { /* sin almacenamiento, solo dura esta visita */ } };
  let visto = '', recordatorio = null;

  const caja = document.createElement('aside');
  caja.className = 'aviso-hoy';
  caja.hidden = true;
  caja.setAttribute('aria-label', 'Actividad de hoy');
  document.body.append(caja);

  const guardar = async (activo, hora) => { recordatorio = await postJson('/api/recordatorio', { activo, hora }); pintaAjuste(); };

  function pintaCaja({ siguiente, cuantas }, usuario) {
    const tipo = siguiente.tipo === 'leccion' ? `Lección de ${siguiente.min} min` : siguiente.tipo === 'palabras' ? 'Un juego corto' : siguiente.repaso ? 'Reto de repaso' : 'Reto';
    const ofrecer = recordatorio?.disponible && !recordatorio.activo;
    caja.innerHTML = `<div class="aviso-chispa" aria-hidden="true">${chispa(true)}</div>
      <div role="status"><b>${cuantas === 1 ? 'Hoy tienes una actividad' : `Hoy tienes ${cuantas} actividades`}</b>
        <p>${esc(siguiente.titulo)}</p><small>${tipo}</small></div>
      <div class="aviso-botones"><a class="btn primary" href="${hrefMision(siguiente)}">Empezar</a><button class="btn" type="button" data-a="luego">Luego</button></div>
      ${ofrecer ? `<button class="aviso-windows" type="button" data-a="windows">Avisarme cada día en Windows a las ${recordatorio.hora}</button>` : ''}`;
    caja.hidden = false;
    const cerrar = () => { caja.hidden = true; cerrarHoy(usuario); };
    caja.querySelector('a').onclick = cerrar;
    caja.querySelector('[data-a=luego]').onclick = cerrar;
    const boton = caja.querySelector('[data-a=windows]');
    if (boton) boton.onclick = async () => {
      boton.disabled = true;
      try { await guardar(true, recordatorio.hora); boton.textContent = `Listo: te avisaré a las ${recordatorio.hora}. Se cambia en Ajustes.`; }
      catch (e) { boton.disabled = false; toast(e.message); }
    };
  }

  // La llama el router tras cargar cada página. Solo aparece una vez por visita y día.
  window.avisoDeHoy = async (estado) => {
    const marca = `${estado.usuario} ${dia()}`;
    if (visto === marca) return;
    visto = marca;
    caja.hidden = true;
    try { recordatorio = await api('/api/recordatorio'); } catch { recordatorio = null; }
    pintaAjuste();
    const que = decidir({ misiones: estado.hoy.misiones, cerrado: leer(estado.usuario), hoy: dia(), ruta: location.hash, enlace: hrefMision });
    if (que && visto === marca && !document.body.classList.contains('sin-sesion')) pintaCaja(que, estado.usuario);
  };
  window.ocultarAviso = () => { visto = ''; caja.hidden = true; };
  // Si la ventana se quedó abierta de un día para otro, las misiones son otras.
  document.addEventListener('visibilitychange', async () => {
    if (document.hidden || !visto || visto.endsWith(dia())) return;
    try { await refresh(); await window.avisoDeHoy(state); } catch { /* sin conexión: se verá al recargar */ }
  });

  // ── Ajustes ──────────────────────────────────────────────
  const zona = document.querySelector('#recordatorio-perfil');
  const casilla = zona.querySelector('[type=checkbox]'), hora = zona.querySelector('[type=time]');
  const probar = zona.querySelector('button'), mensaje = zona.querySelector('[role=status]');
  function pintaAjuste() {
    zona.hidden = !recordatorio?.disponible;
    if (zona.hidden) return;
    casilla.checked = recordatorio.activo;
    hora.value = recordatorio.hora;
    mensaje.textContent = '';
  }
  casilla.onchange = hora.onchange = async () => {
    if (!hora.value) return;
    try { await guardar(casilla.checked, hora.value); mensaje.textContent = recordatorio.activo ? `Te avisaré a las ${recordatorio.hora} si te queda algo.` : 'Recordatorio desactivado.'; }
    catch (e) { pintaAjuste(); mensaje.textContent = e.message; }
  };
  probar.onclick = async () => {
    probar.disabled = true;
    try { await postJson('/api/recordatorio/probar', {}); mensaje.textContent = 'Enviado. Si no lo ves, revisa las notificaciones y el modo No molestar de Windows.'; }
    catch (e) { mensaje.textContent = e.message; }
    probar.disabled = false;
  };
})();
