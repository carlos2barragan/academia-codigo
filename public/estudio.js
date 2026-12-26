(() => {
  const guia = `<section class="guia-estudio">
    <h2>Una sesión en 10 minutos</h2>
    <p>En el celular, toca <strong>Clases</strong> para abrir Aprender y <strong>Más → Guía</strong> para volver aquí. El temporizador de la lección se cierra al cambiar de página.</p>
    <ol class="ruta-corta">
      <li><b>2 min · Recuerda</b>Sin abrir el resumen, intenta explicar la idea de ayer. Si te bloqueas, pide una pista.</li>
      <li><b>5 min · Hazlo</b>Cambia un dato del ejemplo, predice qué pasará y comprueba tu respuesta.</li>
      <li><b>3 min · Corrige</b>Apunta qué esperabas, qué ocurrió y qué regla explica la diferencia. Marca la tarjeta según la ayuda que necesitaste.</li>
    </ol>
    <p>¿Solo tienes dos minutos? Haz una tarjeta. Si ayer descansaste, continúa hoy con una sola idea.</p>
    <details open><summary>Elige una ruta práctica</summary>
      <p><strong>Python desde cero</strong> · <a href="#/leccion/l-fund-variables">Variables</a> → <a href="#/leccion/l-cafe-total">Cobra un pedido</a> → <a href="#/leccion/l-cafe-conteo">Agrupa bebidas</a> → <a href="#/leccion/l-cafe-pruebas">Encuentra un fallo</a>. Los tres videos de la cafetería incluyen voz y transcripción.</p>
      <p><strong>Diseño y seguridad</strong> · <a href="#/leccion/l-arqdoc-diagramas">Lee un diagrama</a> → <a href="#/arquitectura/eventos">Sigue el pedido</a>. Explica por qué recibir dos mensajes no debe producir dos comandas.</p>
      <p><strong>Inglés</strong> · <a href="#/ingles/l-en-conversa-2">Pide un café</a>. Escucha sin traducción, cambia la bebida y repite la frase en voz alta. Después compara con la transcripción bilingüe.</p>
      <p><strong>Más práctica</strong> · <a href="#/aventura">Juega con código</a>, <a href="#/trabajo">ensaya una entrevista</a> o <a href="#/ninos">aprende jugando en familia</a>.</p>
    </details>
    <details><summary>Cómo decidir qué repasar</summary>
      <p>El miniquiz comprueba si reconoces la respuesta. Para comprobar si puedes producirla, vuelve más tarde a las tarjetas y responde antes de mirar. Compara tu explicación con la referencia y marca si usaste ayuda.</p>
      <p>Ejemplo de apunte · «Creí que cero era un dato ausente. Al probarlo, vi que cero es un resultado válido. Para detectar ausencia uso is None». Añade la clase y la fuente para poder volver al ejemplo.</p>
      <p>Si te costó, la tarjeta vuelve en 10 minutos. Al recordarla sin ayuda cuando corresponde, los intervalos suben a 1, 3, 7, 14, 30 y 60 días. Con ayuda, el intervalo se acorta hasta un mínimo de un día. Son plazos orientativos de Forja.</p>
      <p>Para profundizar, consulta la <a href="https://ies.ed.gov/ncee/wwc/PracticeGuide/1" target="_blank" rel="noopener noreferrer">guía del Instituto de Ciencias de la Educación sobre cómo organizar el estudio</a> (en inglés).</p>
    </details>
    <details><summary>Celular, transporte y privacidad</summary>
      <p>Para cambiar de pantalla, abre la misma cuenta en el mismo servidor de Forja y vuelve a entrar en la lección. Las tarjetas guardan nivel y próxima fecha. El texto de tus respuestas de práctica queda fuera del registro.</p>
      <p>El cuaderno de cada clase es local hasta que eliges guardar en tu cuenta. En otro dispositivo abre Mi cuaderno, consulta el apunte de tu cuenta y añádelo al borrador. Las copias del progreso del servidor incluyen esos apuntes. La edición independiente para iPhone usa almacenamiento propio. El bloc general sigue en este navegador.</p>
      <p>Antes de viajar descarga una clase desde su cuaderno. La copia queda en tus archivos y cualquiera que la abra podrá leer su contenido. No incluyas claves ni información privada. Los cambios en una copia no se envían al servidor.</p>
      <p>Las voces en línea pueden enviar texto al proveedor del navegador. Para evitarlo, usa la lectura en pantalla. La corrección con IA, si está configurada, puede enviar tu solución al proveedor. Usa ejemplos ficticios.</p>
    </details>
  </section>`;

  function porRepasar(lecciones, registro, ahora) {
    const primera = l => Math.min(...Object.values(registro[l.id] || {}).map(t => t.fecha));
    return lecciones.filter(l => primera(l) <= ahora).sort((a,b) => primera(a) - primera(b));
  }

  function reloj(segundos) {
    let quedan = segundos * 1000, inicio = null;
    const ms = ahora => Math.max(0, quedan - (inicio === null ? 0 : ahora - inicio));
    return {
      restante: ahora => Math.ceil(ms(ahora) / 1000),
      alternar(ahora) {
        quedan = ms(ahora);
        inicio = inicio === null ? ahora : null;
        return inicio !== null;
      }
    };
  }

  function enfoque(root) {
    root.innerHTML = `<label>Enfoque <select><option value="5">5 min</option><option value="10" selected>10 min</option><option value="25">25 min</option></select></label>
      <span role="timer"></span><button type="button" class="btn">Iniciar</button>
      <button type="button" class="btn">Reiniciar</button><small role="status"></small>`;
    const duracion = root.querySelector('select'), salida = root.querySelector('[role=timer]');
    const [accion, reset] = root.querySelectorAll('button');
    const aviso = root.querySelector('small');
    let timer, intervalo;
    function pintar() {
      if (!root.isConnected) return clearInterval(intervalo);
      const s = timer.restante(Date.now());
      salida.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
      if (!s) {
        clearInterval(intervalo);
        accion.disabled = true;
        aviso.textContent = 'Bloque completo. Descansa o anota una idea antes de seguir.';
      }
    }
    function reiniciar() {
      clearInterval(intervalo);
      timer = reloj(Number(duracion.value) * 60);
      accion.textContent = 'Iniciar';
      accion.disabled = false;
      aviso.textContent = '';
      pintar();
    }
    accion.onclick = () => {
      clearInterval(intervalo);
      const activo = timer.alternar(Date.now());
      accion.textContent = activo ? 'Pausar' : 'Continuar';
      if (activo) intervalo = setInterval(pintar, 1000);
      pintar();
    };
    reset.onclick = duracion.onchange = reiniciar;
    reiniciar();
  }

  const local = () => Boolean(window.forjaMovil);
  const ruta = (cuenta, id = '') => '/api/estudio' + (id ? '/' + id : '') + '?cuenta=' + encodeURIComponent(cuenta);
  function registroLocal() {
    return JSON.parse(marcaLocal('memoria') || '{}');
  }
  async function plan(root, lecciones) {
    try {
      const registro = local() ? registroLocal() : await api(ruta(state.usuario));
      const revisar = porRepasar(lecciones, registro, Date.now());
      const pasos = revisar.length ? revisar.slice(0, 3) : [lecciones.find(l => !l.leida) || lecciones[0]];
      root.innerHTML = `<h2>${revisar.length ? 'Repasa hoy' : 'Tu siguiente paso'}</h2>
        <p>${revisar.length ? 'Empieza por una sola clase. Estas son las primeras que toca recordar.' : 'No hay tarjetas pendientes. Elige una clase y prueba a explicarla con tus palabras.'}</p>
        ${pasos.map(l => `<a class="btn" href="#/${revisar.length ? 'repasar' : 'leccion'}/${l.id}">${esc(l.titulo)}</a>`).join('')}`;
    } catch {
      root.textContent = 'No pudimos leer tu calendario. Puedes seguir con cualquier clase.';
    }
  }

  function sincronizar(root, id, anterior, cuenta) {
    const editor = root.querySelector('[data-apunte]');
    const panel = root.querySelector('[data-sync]');
    panel.innerHTML = `<p>Solo en este navegador hasta que guardes una copia en tu cuenta. Usa la misma cuenta y servidor en tus otros dispositivos.</p>
      <button type="button" class="btn">Guardar en mi cuenta</button>
      <details><summary>Consultar apunte de mi cuenta</summary><pre></pre>
      <button type="button" class="btn">Añadir al borrador</button></details>
      <small role="status"></small>`;
    const [guardar, copiar] = panel.querySelectorAll('button');
    const estado = panel.querySelector('small');
    function mostrar(texto) {
      anterior = texto;
      panel.querySelector('pre').textContent = texto || 'Sin apunte en la cuenta.';
      copiar.disabled = !texto;
    }
    mostrar(anterior);
    copiar.onclick = () => {
      const suma = [editor.value, anterior].filter(Boolean).join('\n');
      if (suma.length > 4000) { estado.textContent = 'No cabe en el borrador. Copia solo el fragmento que necesitas.'; return; }
      editor.value = suma;
      editor.dispatchEvent(new Event('input'));
      editor.focus();
    };
    guardar.onclick = async () => {
      const apunte = editor.value;
      if (anterior && anterior !== apunte && !confirm('¿Reemplazar el apunte guardado en tu cuenta por el borrador actual?')) return;
      guardar.disabled = true;
      try {
        await postJson(ruta(cuenta), { id, anterior, apunte });
        mostrar(apunte);
        estado.textContent = 'Versión guardada en tu cuenta.';
      } catch (error) {
        estado.textContent = error.message;
        try {
          mostrar((await api(ruta(cuenta, id))).apunte);
          panel.querySelector('details').open = true;
        } catch { estado.textContent += ' Vuelve a abrir la clase cuando tengas conexión.'; }
      } finally { guardar.disabled = false; }
    };
  }

  async function clase(root, l, cuenta) {
    const notas = root.querySelector('#cuaderno');
    const memoria = root.querySelector('#memoria');
    enfoque(root.querySelector('.enfoque'));
    window.montarCuaderno(notas, l, esc);
    let registro = {};
    let disponible = false;
    try {
      if (local()) registro = registroLocal();
      else {
        const datos = await api(ruta(cuenta, l.id));
        registro[l.id] = datos.tarjetas;
        sincronizar(notas, l.id, datos.apunte, cuenta);
      }
      disponible = true;
    } catch {
      notas.querySelector('[data-sync]').textContent = 'No se pudo cargar la cuenta. Puedes estudiar y descargar tu ficha local.';
    }
    window.montarMemoria(memoria, l, esc, registro, async (indice, tarjeta) => {
      if (!disponible) throw new Error('Vuelve a abrir la clase para guardar.');
      if (!local()) return postJson(ruta(cuenta), { id: l.id, indice, ...tarjeta });
      const actual = registroLocal();
      actual[l.id] ??= {};
      actual[l.id][indice] = tarjeta;
      const texto = JSON.stringify(actual);
      marcaLocal('memoria', texto);
      if (marcaLocal('memoria') !== texto) throw new Error('No se pudo guardar.');
    });
  }

  const estudio = { guia, plan, clase, porRepasar, reloj };
  if (typeof module !== 'undefined') module.exports = estudio;
  else window.estudio = estudio;
})();
