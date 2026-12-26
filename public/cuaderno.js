(() => {
  const LIMITE = 4000;

  function descargar(nombre, contenido, tipo) {
    const enlace = document.createElement('a');
    enlace.download = nombre;
    enlace.href = URL.createObjectURL(new Blob([contenido], { type: tipo + ';charset=utf-8' }));
    enlace.click();
    setTimeout(() => URL.revokeObjectURL(enlace.href), 30000);
  }

  function ficha(l, esc, fuente, apunte) {
    const recordar = l.clave.map(idea => {
      const palabras = idea.split(' ');
      const comienzo = palabras.slice(0, Math.ceil(palabras.length / 2)).join(' ');
      return `<li><details><summary>${esc(comienzo)} …</summary><p>${esc(idea)}</p></details></li>`;
    }).join('');
    return `<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'">
<title>${esc(l.titulo)} · Forja</title>
<style>
body{margin:auto;max-width:68ch;padding:1.2rem;color:#121b2e;font:1.05rem/1.6 system-ui;overflow-wrap:anywhere}
h1,h2,h3{line-height:1.25}summary{cursor:pointer;color:#075572;padding:.6rem 0;font-weight:600}
li p{border-left:4px solid #22d3ee;padding-left:1rem}pre,.tablewrap{overflow:auto}
pre{padding:1rem;background:#121b2e;color:#e6edf7}table{border-collapse:collapse}
td,th{padding:.5rem;border:1px solid #9aa8bd;text-align:left}aside{white-space:pre-wrap}
</style></head><body>
<main><h1>${esc(l.titulo)}</h1><p>${esc(l.resumen)}</p>
<h2>Recuerda sin mirar</h2>
<p>Completa cada frase en voz alta. Ábrela para comprobar tu respuesta y explica un ejemplo con tus palabras.</p>
<ol>${recordar}</ol>
${apunte ? `<h2>Mis apuntes</h2><aside>${esc(apunte)}</aside>` : ''}
<hr><h2>Lección completa</h2>${lessonBody(l.cuerpo)}</main>
<footer><hr><p>Fuente · Forja de código · <a href="${esc(fuente)}" rel="noreferrer">${esc(l.titulo)}</a></p>
<p>La ficha funciona sin conexión. El enlace necesita acceso a la aplicación. Los repasos de esta copia no se registran.</p></footer>
</body></html>`;
  }

  window.montarCuaderno = function montarCuaderno(root, l, esc) {
    const autor = state.usuario;
    const clave = 'apunte:' + l.id;
    const fuente = location.origin + '/#/leccion/' + encodeURIComponent(l.id);
    const cita = `Forja de código · ${l.titulo} · ${fuente}`;
    root.innerHTML = `<section class="cuaderno" aria-label="Cuaderno de la lección">
      <h2>Mi cuaderno</h2>
      <p>¿Qué entendiste y qué te falta comprobar? Anota un ejemplo y cita la fuente que usaste.</p>
      <label>Apuntes de esta lección
        <textarea data-apunte rows="4" maxlength="${LIMITE}" spellcheck="false"
          placeholder="Hoy aprendí… Mi ejemplo… Quiero volver a probar…"></textarea>
      </label>
      <small role="status"></small>
      <div class="cuaderno-acciones">
        <button type="button" class="btn" data-citar>Añadir cita de Forja</button>
        <button type="button" class="btn" data-texto>Guardar apuntes en .txt</button>
      </div>
      <div data-sync></div>
      <details>
        <summary>Estudiar sin conexión</summary>
        <p>Descarga la ficha y abre el archivo HTML en un navegador. Incluye el texto, ejemplos y preguntas con respuestas desplegables. Los videos y el corrector quedan en la app. La ficha no registra tu progreso.</p>
        <label><input type="checkbox" data-incluir> Incluir mis apuntes en la ficha</label>
        <button type="button" class="btn primary" data-ficha>Descargar ficha HTML</button>
        <p>Para llevar tus apuntes a otro dispositivo, abre el archivo de texto allí y copia tus apuntes y pégalos en esta lección. Cualquier persona con el archivo puede leerlo. Las descargas incluyen el enlace a tu Forja.</p>
      </details>
    </section>`;
    const q = selector => root.querySelector(selector);
    const editor = q('[data-apunte]');
    const estado = q('[role="status"]');
    const local = autor && marcaLocal(clave);
    editor.value = local || '';
    estado.textContent = autor && local !== undefined
      ? 'Guardado automático en este navegador para tu perfil. Evita anotar contraseñas o datos sensibles.'
      : 'Sin almacenamiento. Descarga tus apuntes antes de salir.';
    editor.oninput = () => {
      const activo = autor && state?.usuario === autor;
      if (activo) marcaLocal(clave, editor.value);
      estado.textContent = activo && marcaLocal(clave) === editor.value
        ? 'Guardado en este navegador.'
        : 'No se guardó. Descarga tus apuntes antes de salir.';
    };
    q('[data-citar]').onclick = () => {
      const nuevo = editor.value ? editor.value + '\n\n' + cita : cita;
      if (nuevo.length > LIMITE) {
        estado.textContent = 'Falta espacio para la cita. Acorta el texto y vuelve a intentarlo.';
        return;
      }
      editor.value = nuevo;
      editor.oninput();
      editor.focus();
    };
    q('[data-texto]').onclick = () => descargar(l.id + '.txt', editor.value.includes(cita) ? editor.value : cita + '\n\n' + editor.value, 'text/plain');
    q('[data-ficha]').onclick = () => {
      const notas = q('[data-incluir]').checked ? editor.value : '';
      descargar(l.id + '.html', ficha(l, esc, fuente, notas), 'text/html');
    };
  };
})();
