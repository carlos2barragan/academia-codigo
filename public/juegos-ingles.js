(() => {
  function coincide(a, b) {
    const normal = s => s.toLowerCase().replaceAll('’', "'")
      .replace(/[.,!?;:"]/g, '').trim().replace(/\s+/g, ' ');
    return normal(a) === normal(b);
  }

  function barajar(lista, azar = Math.random) {
    const copia = lista.slice();
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(azar() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    if (copia.length > 1 && copia.every((v,i) => v === lista[i])) copia.push(copia.shift());
    return copia;
  }

  function opciones(frases, frase) {
    const otras = frases.map(f => f.es).filter(es => es !== frase.es);
    return barajar([frase.es, ...barajar(otras).slice(0, 2)]);
  }

  function partida() {
    let intentado = false;
    return {
      aciertos: 0,
      comprobar(bien) {
        if (bien && !intentado) this.aciertos++;
        intentado = true;
      },
      siguiente() { intentado = false; },
    };
  }

  if (typeof module !== 'undefined') {
    module.exports = { coincide, barajar, opciones, partida };
    return;
  }

  function crear(padre, tipo, texto = '', clase = '') {
    const nodo = document.createElement(tipo);
    nodo.className = clase;
    nodo.textContent = texto;
    padre.append(nodo);
    return nodo;
  }

  function boton(padre, texto, pulsar) {
    const b = crear(padre, 'button', texto);
    b.type = 'button';
    b.onclick = pulsar;
    return b;
  }

  window.juegosIngles = (panel, frases) => {
    panel.replaceChildren();
    const zona = crear(panel, 'section', '', 'mini-en');
    crear(zona, 'h3', 'Minijuegos');
    const menu = crear(zona, 'div', '', 'me-fila');
    const campo = crear(zona, 'div');
    const modos = ['Traduce', 'Ordena', 'Dictado'];
    const instrucciones = ['Elige el significado', 'Forma la frase en inglés', 'Escucha y escribe en inglés'];
    let modo, juego, ronda, indice;

    function empezar(m) {
      modo = m;
      juego = partida();
      ronda = barajar(frases);
      indice = 0;
      [...menu.children].forEach((b,i) => b.setAttribute('aria-pressed', m === i));
      preguntar();
    }

    function preguntar() {
      campo.replaceChildren();
      const total = ronda.length;
      if (indice === total) {
        crear(campo, 'h4', juego.aciertos + ' de ' + total + ' al primer intento').role = 'status';
        boton(campo, 'Volver a jugar', () => {
          empezar(modo);
          menu.children[modo].focus();
        }).focus();
        return;
      }
      const f = ronda[indice];
      const marcador = crear(campo, 'p', '', 'me-puntos');
      function actualizar() {
        marcador.textContent = 'Frase ' + (indice+1) + ' de ' + total + ' · Aciertos al primer intento: ' + juego.aciertos;
      }
      actualizar();
      const titulo = crear(campo, 'h4', instrucciones[modo]);
      titulo.tabIndex = -1;
      if (indice) titulo.focus();
      if (modo === 0) crear(campo, 'p', f.en, 'me-frase').lang = 'en';
      if (modo === 1) crear(campo, 'p', f.es, 'me-frase');
      const audio = crear(campo, 'div', '', 'me-fila');
      const voz = window.speechSynthesis && window.SpeechSynthesisUtterance && typeof decir === 'function';
      if (voz) {
        boton(audio, '▶ Escuchar', () => decir(f.en, 'en', 0.9));
        boton(audio, '▶ Más lento', () => decir(f.en, 'en', 0.65));
      } else crear(audio, 'span', 'Sin voz disponible. Practica con el texto.');
      if (modo === 2) {
        const ayuda = crear(campo, 'details');
        crear(ayuda, 'summary', 'Ver frase para memorizar');
        crear(ayuda, 'p', f.en, 'me-frase').lang = 'en';
      }
      const controles = crear(campo, 'div', '', 'me-controles');
      const estado = crear(campo, 'div');
      estado.setAttribute('role', 'status');
      const avanzar = boton(campo, indice+1 === total ? 'Ver resultado' : 'Siguiente frase', () => {
        juego.siguiente();
        indice++;
        preguntar();
      });
      avanzar.hidden = true;
      function validar(bien, revelar = false) {
        juego.comprobar(bien);
        actualizar();
        if (!bien && !revelar) {
          estado.className = 'me-error';
          estado.textContent = ['Esa traducción no coincide. Prueba otra.', 'Revisa el orden. Toca una palabra para devolverla.', 'Escucha de nuevo y revisa las palabras.'][modo];
          return;
        }
        controles.replaceChildren();
        estado.className = bien ? 'me-bien' : '';
        estado.textContent = bien ? '¡Correcto! ' : 'Solución · ';
        crear(estado, 'span', f.en).lang = 'en';
        crear(estado, 'p', f.es);
        avanzar.hidden = false;
        avanzar.focus();
      }

      if (modo === 0) {
        for (const es of opciones(frases, f)) boton(controles, es, () => validar(es === f.es));
      } else if (modo === 1) {
        const destino = crear(controles, 'div', '', 'me-fila me-linea');
        destino.lang = 'en';
        const banco = crear(controles, 'div', '', 'me-fila');
        banco.lang = 'en';
        const comprobar = boton(controles, 'Comprobar', () => {
          const respuesta = [...destino.children].map(n => n.textContent).join(' ');
          validar(coincide(respuesta, f.en));
        });
        comprobar.disabled = true;
        for (const palabra of barajar(f.en.trim().split(/\s+/))) {
          const pieza = boton(banco, palabra, () => {
            const mover = pieza.parentNode === banco;
            (mover ? destino : banco).append(pieza);
            comprobar.disabled = banco.childElementCount !== 0;
            (mover ? banco.firstElementChild || comprobar : pieza).focus();
          });
        }
      } else {
        const entrada = crear(controles, 'input');
        entrada.lang = 'en';
        entrada.spellcheck = false;
        entrada.autocomplete = 'off';
        entrada.setAttribute('aria-label', 'Tu dictado en inglés');
        entrada.placeholder = 'Escribe lo que oyes…';
        const comprobar = boton(controles, 'Comprobar', () => validar(coincide(entrada.value, f.en)));
        comprobar.disabled = true;
        entrada.oninput = () => { comprobar.disabled = !entrada.value.trim(); };
        entrada.onkeydown = e => {
          if (e.key === 'Enter') { e.preventDefault(); comprobar.click(); }
        };
      }
      boton(controles, 'Mostrar solución', () => validar(false, true)).className = 'me-ayuda';
    }
    modos.forEach((m,i) => boton(menu, m, () => { if (modo !== i) empezar(i); }));
    empezar(0);
  };
})();
