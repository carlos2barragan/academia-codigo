// Hoja de respuestas de los retos de inglés: cada frase entera con su casilla debajo.
// El cuadro de código sigue siendo el que se guarda y se corrige: la hoja solo lo rellena.
'use strict';

(() => {
  const FILA = /^\s*(\d+)\)\s*(.*)$/;
  const parte = (linea) => {
    const m = linea.match(FILA);
    const i = m ? m[2].lastIndexOf('=>') : -1;
    return i < 0 ? null : { n: Number(m[1]), q: m[2].slice(0, i).trim(), a: m[2].slice(i + 2).trim() };
  };
  const leerHoja = (texto) => texto.split(/\r?\n/).map(parte).filter(Boolean);
  function ponerRespuesta(texto, n, respuesta) {
    const limpia = respuesta.replace(/=>/g, ' ').replace(/\s+/g, ' ').trim();
    return texto.split(/\r?\n/).map((linea) => {
      const f = parte(linea);
      return f?.n === n ? `${n}) ${f.q}  =>${limpia ? ' ' + limpia : ''}` : linea;
    }).join('\n');
  }

  function montar(caja, ta, { esc, inicio, enviar, oir }) {
    const lista = document.createElement('ol');
    lista.className = 'hoja-en';
    caja.querySelector('.code').hidden = true;
    caja.append(lista);
    const casillas = () => [...lista.querySelectorAll('input')];
    function pinta() {
      if (!leerHoja(ta.value).length) ta.value = inicio; // un borrador roto no deja la hoja vacía
      lista.innerHTML = leerHoja(ta.value).map((f) => `<li data-n="${f.n}"><label for="hoja-${f.n}" lang="${/[áéíóúñ¿¡]|^(Reescribe|Traduce|Ordena|Une|Frase)\b/.test(f.q) ? 'es' : 'en'}">${esc(oir ? f.q.replace(/\s*\(pulsa[^)]*\)/i, '') : f.q)}</label>
        ${oir ? `<span class="hoja-oir"><button class="btn mini" type="button" data-oir="1">Oír</button><button class="btn mini" type="button" data-oir="0.6">Lento</button></span>` : ''}
        <input id="hoja-${f.n}" lang="en" value="${esc(f.a)}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-describedby="hoja-r${f.n}"><small id="hoja-r${f.n}"></small></li>`).join('');
    }
    pinta();
    lista.addEventListener('input', (e) => {
      const li = e.target.closest('li');
      li.classList.remove('bien', 'mal');
      li.querySelector('small').textContent = '';
      ta.value = ponerRespuesta(ta.value, Number(li.dataset.n), e.target.value);
      ta.dispatchEvent(new Event('input'));
    });
    lista.addEventListener('click', (e) => {
      const b = e.target.closest('[data-oir]');
      if (b) oir(Number(b.closest('li').dataset.n), b.dataset.oir === '1' ? 0.9 : 0.6);
    });
    lista.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || e.isComposing) return;
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) return enviar();
      casillas()[casillas().indexOf(e.target) + 1]?.focus();
    });
    return {
      pinta,
      marca(pruebas) {
        [...lista.children].forEach((li, i) => {
          const ok = pruebas?.[i]?.ok;
          li.classList.toggle('bien', ok === true);
          li.classList.toggle('mal', ok === false);
          li.querySelector('small').textContent = ok === undefined ? '' : ok ? 'Bien' : 'Revísala';
        });
      },
      primera() { casillas()[0]?.focus(); },
    };
  }

  if (typeof module !== 'undefined') module.exports = { leerHoja, ponerRespuesta };
  else window.ForjaHojaIngles = montar;
})();
