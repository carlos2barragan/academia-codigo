(() => {
  function mezclar(items) {
    const copia = [...items];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function tarjetas(leccion) {
    return mezclar(leccion.clave).slice(0, 3).map(texto => {
      const palabras = texto.split(' ');
      const mitad = Math.ceil(palabras.length / 2);
      return { inicio: palabras.slice(0, mitad).join(' '), fin: palabras.slice(mitad).join(' ') };
    });
  }

  function fragmentos(t) {
    const palabras = (t.inicio + ' ' + t.fin).split(' ');
    const cantidad = Math.min(5, Math.max(3, Math.ceil(palabras.length / 4)));
    return Array.from({ length: cantidad }, (_, i) =>
      palabras.slice(Math.floor(i * palabras.length / cantidad), Math.floor((i + 1) * palabras.length / cantidad)).join(' '));
  }

  const casos = {
    'l-fund-variables': ['El marcador vale 0. ¿Qué devuelve puntos is None?', 'False', 'True', 'None', 'Cero es un entero válido. Solo la ausencia de resultado se representa aquí con None.'],
    'l-fund-bucles': ['¿Cuántas vueltas da for i in range(2, 5)?', '3', '4', '5', 'i toma los valores 2, 3 y 4. El límite superior queda fuera.'],
    'l-fund-funciones': ['Una función de Python imprime 8 y termina sin return. ¿Qué valor recibe quien la llama?', 'None', '8', '0', 'print muestra el 8 en pantalla. Sin un retorno explícito la función devuelve None.'],
    'l-git-basico': ['Editaste dos archivos. Solo quieres preparar notas.txt para el próximo commit. ¿Qué ejecutas?', 'git add notas.txt', 'git add .', 'git status', 'git add con una ruta prepara ese archivo. git status permite revisar la selección.'],
    'l-sql-agrupar': ['¿Cómo filtras grupos después de contar sus filas?', 'HAVING COUNT(*) > 2', 'WHERE COUNT(*) > 2', 'ORDER BY COUNT(*)', 'HAVING filtra los grupos. WHERE filtra las filas antes de agrupar.'],
    'l-arq-eventos': ['Cocina recibe dos veces el mismo pedido. ¿Qué evita preparar dos comandas?', 'Una referencia única por pedido', 'Un identificador nuevo por entrega', 'Esperar cinco segundos', 'La misma referencia permite reconocer un reintento aunque llegue más tarde.'],
    'l-en-palabras-3': ['Completa la frase «She ___ me the news».', 'told', 'said', 'spoke', 'Con tell puedes poner el destinatario directamente después del verbo. En pasado se usa told.'],
    'l-http': ['El servidor acaba de crear un recurso. ¿Qué código comunica específicamente ese resultado?', '201', '204', '404', '201 indica creación. 204 indica éxito sin cuerpo y 404 indica que el recurso no se encontró.']
  };

  function montar(root, leccion, escapar) {
    const boton = (accion, texto, clase = '') =>
      `<button type="button" class="btn ${clase}" data-jugada="${accion}">${escapar(texto)}</button>`;
    const menu = () => boton('quiz', 'Miniquiz', 'primary') + boton('orden', 'Ordena la idea') + boton('pares', 'Une las parejas');
    let modo, ronda, pendientes, fallos, opciones, seleccion, mensaje, primeraNota;
    function pintar(html) {
      root.innerHTML = `<h2 tabindex="-1">¿Qué recuerdas?</h2>${html}`;
      root.querySelector('h2').focus();
    }
    function empezar(tipo) {
      modo = tipo;
      ronda = tarjetas(leccion);
      pendientes = [...ronda];
      if (tipo === 'quiz' && casos[leccion.id]) {
        const [inicio, fin, b, c, razon] = casos[leccion.id];
        ronda[0] = { inicio, fin, razon, alternativas: [fin, b, c] };
      }
      primeraNota = null;
      fallos = [];
      preparar();
    }
    function preparar() {
      seleccion = [];
      mensaje = '';
      const actual = pendientes[0];
      opciones = mezclar(modo === 'orden' ? fragmentos(actual) : actual.alternativas ?? ronda.filter(t => !t.razon).map(t => t.fin));
      if (modo === 'orden' && opciones.join(' ') === actual.inicio + ' ' + actual.fin) opciones.reverse();
      dibujar();
    }
    function dibujar() {
      const t = pendientes[0];
      const titulo = { quiz: 'Miniquiz', orden: 'Ordena la idea', pares: 'Une las parejas' }[modo];
      const progreso = `<small>${titulo} · ${primeraNota === null ? 'Primera vuelta' : 'Repaso'} · Quedan ${pendientes.length}</small>`;
      let pregunta;
      if (modo === 'orden') {
        pregunta = '<p>Toca los fragmentos en orden para reconstruir una idea de la lección.</p>' +
          '<blockquote>' + escapar(seleccion.map(i => opciones[i]).join(' ') || 'Tu frase aparecerá aquí.') + '</blockquote>';
      } else if (modo === 'pares') {
        pregunta = '<p>Elige un comienzo y luego su final.</p><div class="rp-inicios">' +
          pendientes.map((p, i) => boton('inicio' + i, p.inicio + ' …', seleccion[0] === i ? 'primary' : '')).join('') + '</div>';
      } else {
        pregunta = t.razon ? '<blockquote>' + escapar(t.inicio) + '</blockquote>' : '<p>Completa la idea de memoria antes de mirar las opciones.</p><blockquote>' + escapar(t.inicio) + ' …</blockquote>';
      }
      const mostrar = modo !== 'pares' || seleccion.length;
      const botones = opciones.map((op, i) => {
        if (modo === 'orden' && seleccion.includes(i)) return '';
        if (modo === 'pares' && !pendientes.some(p => p.fin === op)) return '';
        return boton(String(i), op);
      }).join('');
      pintar(progreso + pregunta + (mostrar ? '<div class="rp-opciones">' + botones + '</div>' : '') +
        (modo === 'orden' && seleccion.length ? boton('borrar', 'Deshacer') : '') + boton('salir', 'Cambiar juego'));
    }
    function comprobar(t, acierto) {
      if (!acierto) fallos.push(t);
      pendientes.splice(pendientes.indexOf(t), 1);
      mensaje = acierto ? '¡Correcto!' : 'Vuelve a leer la idea completa';
      pintar(`<strong>${mensaje}</strong><blockquote>${escapar(t.inicio)} <b>${escapar(t.fin)}</b></blockquote>
        <p>${t.razon ? escapar(t.razon) : "Piensa en un ejemplo propio. ¿En qué situación te serviría?"}</p>` +
        boton('siguiente', pendientes.length ? 'Continuar' : 'Ver resultado', 'primary'));
    }
    function resultado() {
      primeraNota ??= ronda.length - fallos.length;
      pintar(`<strong>${primeraNota}/3 en el primer intento</strong>` +
        (fallos.length ? `<p>Quedan ${fallos.length} por reforzar. Explica cada idea en voz alta antes de repetir.</p>` +
          boton('repetir', 'Practicar solo los errores', 'primary') :
          '<p>Completaste la ronda. Mañana vuelve antes de leer y comprueba si puedes explicar las tres ideas sin pistas.</p>') +
        '<div class="rp-menu">' + menu() + '</div>');
    }
    function portada() {
      root.innerHTML = '<h2>¿Qué recuerdas?</h2><p>Prueba tres ideas sin mirar el resumen. Puedes repetir los errores sin cambiar tu nota inicial.</p><div class="rp-menu">' + menu() + '</div>';
    }
    root.onclick = event => {
      const accion = event.target.closest('[data-jugada]')?.dataset.jugada;
      if (!accion) return;
      if (['quiz', 'orden', 'pares'].includes(accion)) return empezar(accion);
      if (accion === 'salir') return portada();
      if (accion === 'siguiente') return pendientes.length ? preparar() : resultado();
      if (accion === 'repetir') {
        pendientes = [...fallos];
        fallos = [];
        return preparar();
      }
      if (accion === 'borrar') { seleccion.pop(); return dibujar(); }
      if (accion.startsWith('inicio')) { seleccion = [Number(accion.slice(6))]; return dibujar(); }
      const i = Number(accion);
      const t = pendientes[modo === 'pares' ? seleccion[0] : 0];
      if (modo === 'orden') {
        seleccion.push(i);
        if (seleccion.length < opciones.length) return dibujar();
        return comprobar(t, seleccion.map(j => opciones[j]).join(' ') === t.inicio + ' ' + t.fin);
      }
      comprobar(t, opciones[i] === t.fin);
    };
    portada();
  }

  if (typeof module !== 'undefined') module.exports = { tarjetas, fragmentos, montar };
  else window.montarRepaso = montar;
})();
