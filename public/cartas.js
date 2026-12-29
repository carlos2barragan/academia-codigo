// La lección en cartas: una idea por pantalla y una pregunta rápida cada pocas cartas.
// Todo sale del texto de la lección, así que sirve para cualquiera sin escribir nada más.
(() => {
  'use strict';
  const MAX = 55; // palabras por carta, aproximadamente
  const cuenta = (s) => s.split(/\s+/).filter(Boolean).length;

  // ── Cortar el texto ─────────────────────────────────────
  // Un bloque es un párrafo, una lista, una tabla o un trozo de código entero.
  function bloques(texto) {
    const out = [];
    let actual = null, codigo = null;
    const cierra = () => { if (actual) out.push(actual); actual = null; };
    for (const linea of texto.split('\n')) {
      if (codigo) {
        codigo.lineas.push(linea);
        if (linea.startsWith('~~~')) { out.push(codigo); codigo = null; }
        continue;
      }
      if (linea.startsWith('~~~')) { cierra(); codigo = { tipo: 'codigo', lineas: [linea] }; continue; }
      if (!linea.trim()) { cierra(); continue; }
      if (linea.startsWith('## ')) { cierra(); out.push({ tipo: 'titulo', lineas: [linea] }); continue; }
      if (linea.startsWith('### ')) { cierra(); out.push({ tipo: 'subtitulo', lineas: [linea] }); continue; }
      const tipo = linea.startsWith('|') ? 'tabla' : /^(- |\d+\. )/.test(linea) ? 'lista' : 'parrafo';
      if (actual?.tipo !== tipo) { cierra(); actual = { tipo, lineas: [] }; }
      actual.lineas.push(linea);
    }
    if (codigo) out.push(codigo);
    cierra();
    return out;
  }

  // Una lista larga se reparte en varias para que quepa en cartas cortas.
  function parteLista(b) {
    if (b.tipo !== 'lista' || cuenta(b.lineas.join(' ')) <= MAX * 1.4) return [b];
    const partes = [];
    let parte = [];
    for (const linea of b.lineas) {
      if (parte.length && cuenta([...parte, linea].join(' ')) > MAX) { partes.push(parte); parte = []; }
      parte.push(linea);
    }
    if (parte.length) partes.push(parte);
    return partes.map((lineas) => ({ tipo: 'lista', lineas }));
  }

  function cortar(cuerpo) {
    const cartas = [];
    let titulo = '', dentro = [], palabras = 0;
    const cierra = () => {
      if (dentro.length) cartas.push({ tipo: 'idea', titulo, texto: dentro.map((b) => b.lineas.join('\n')).join('\n\n') });
      dentro = []; palabras = 0;
    };
    for (const b of bloques(cuerpo).flatMap(parteLista)) {
      if (b.tipo === 'titulo') { cierra(); titulo = b.lineas[0].slice(3).trim(); continue; }
      const n = b.tipo === 'codigo' ? Math.min(30, cuenta(b.lineas.join(' '))) : cuenta(b.lineas.join(' '));
      const previo = dentro.at(-1);
      // "Así se hace:" o un subtítulo no se separan de lo que presentan.
      const pegado = previo && (previo.tipo === 'subtitulo' || /:\s*$/.test(previo.lineas.at(-1)));
      if (dentro.length && !pegado && palabras + n > MAX) cierra();
      dentro.push(b); palabras += n;
    }
    cierra();
    return cartas;
  }

  // ── Preguntas ───────────────────────────────────────────
  // Azar con semilla: la misma lección da siempre la misma baraja, y así se puede continuar otro día.
  function azar(semilla) {
    let h = 2166136261;
    for (const c of semilla) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return () => { h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9 | 0; return ((h ^ (h >>> 13)) >>> 0) / 4294967296; };
  }
  function mezcla(items, dado) {
    const copia = [...items];
    for (let i = copia.length - 1; i > 0; i--) { const j = Math.floor(dado() * (i + 1)); [copia[i], copia[j]] = [copia[j], copia[i]]; }
    return copia;
  }
  const distintos = (xs) => xs.filter((x, i) => xs.findIndex((y) => y.toLowerCase() === x.toLowerCase()) === i);

  function crea(clase, enunciado, dato, respuesta, otras, dado) {
    const malas = distintos(otras).filter((x) => x.toLowerCase() !== respuesta.toLowerCase());
    if (malas.length < 2) return null;
    return { tipo: 'pregunta', clase, enunciado, dato, respuesta, opciones: mezcla([respuesta, ...mezcla(malas, dado).slice(0, 2)], dado) };
  }

  function deTabla(texto, dado) {
    const filas = texto.split('\n').filter((x) => x.startsWith('|') && !/^\|[\s|:-]+\|$/.test(x))
      .map((x) => x.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
    const [cabeza, ...datos] = filas;
    const validas = datos.filter((f) => f[0] && f[1]?.length >= 6 && !/^[\d.,%\s-]+$/.test(f[0]));
    // Con dos filas iguales, dos respuestas serían correctas.
    if (validas.length < 3 || distintos(validas.map((f) => f[0])).length < validas.length || distintos(validas.map((f) => f[1])).length < validas.length) return null;
    const fila = validas[Math.floor(dado() * validas.length)];
    return crea('tabla', cabeza[0] && cabeza[1] ? `${cabeza[0]} → ${cabeza[1]}` : '¿Qué va con esto?', fila[0], fila[1], validas.map((f) => f[1]), dado);
  }

  function deCodigo(texto, dado) {
    const dentro = texto.split(/^~~~.*$/m).filter((_, i) => i % 2).join('\n').split('\n');
    const lineas = dentro.map((x) => x.match(/^\s*(\S.*?)\s{2,}(?:#|\/\/|--)\s+(\S.*?)\s*$/)).filter((m) => m && cuenta(m[2]) >= 2 && !/^\d+[.)]/.test(m[2]))
      .map((m) => [m[1], m[2]]);
    if (lineas.length < 3 || distintos(lineas.map((x) => x[1])).length < lineas.length || new Set(lineas.map((x) => x[0])).size < lineas.length) return null;
    const [codigo, comentario] = lineas[Math.floor(dado() * lineas.length)];
    return crea('codigo', '¿Qué hace esta línea?', '`' + codigo.replace(/`/g, "'") + '`', comentario, lineas.map((x) => x[1]), dado);
  }

  // Los términos marcados en el texto: `código` por un lado y **negrita** por otro.
  const MARCAS = [/`([^`]+)`/g, /\*\*([^*]+)\*\*/g];
  const prosa = (texto) => texto.replace(/^~~~[\s\S]*?^~~~.*$/gm, '').split('\n').filter((x) => x.trim() && !/^[|#]/.test(x)).map((x) => x.replace(/^(- |\d+\. )/, ''));
  function terminos(texto) {
    return MARCAS.map((re) => distintos(prosa(texto).flatMap((x) => [...x.matchAll(re)].map((m) => m[1])).filter((t) => t.length >= 2 && cuenta(t) <= 4 && !/[.:]$/.test(t))));
  }
  function deHueco(texto, todos, dado) {
    const posibles = [];
    prosa(texto).flatMap((p) => p.split(/(?<=[.?!])\s+(?=[A-ZÁÉÍÓÚ¿¡])/)).forEach((frase) => {
      if (cuenta(frase) < 6 || cuenta(frase) > 30) return;
      MARCAS.forEach((re, i) => {
        for (const m of frase.matchAll(re)) {
          const resto = frase.slice(0, m.index) + ' ' + frase.slice(m.index + m[0].length);
          if (!todos[i]?.includes(m[1]) || resto.toLowerCase().includes(m[1].toLowerCase())) continue;
          const otras = todos[i].filter((t) => !frase.toLowerCase().includes(t.toLowerCase()) && !m[1].toLowerCase().includes(t.toLowerCase()));
          posibles.push([frase.slice(0, m.index) + '_____' + frase.slice(m.index + m[0].length), m[1], otras]);
        }
      });
    });
    const buenas = posibles.filter((p) => p[2].length >= 2);
    if (!buenas.length) return null;
    const [frase, respuesta, otras] = buenas[Math.floor(dado() * buenas.length)];
    return crea('hueco', 'Completa lo que acabas de leer', frase, respuesta, otras, dado);
  }

  function preguntasDe(carta, todos, dado = azar(carta.titulo + carta.texto)) {
    return [deTabla(carta.texto, dado), deCodigo(carta.texto, dado), deHueco(carta.texto, todos, dado)].filter(Boolean);
  }

  // Las ideas clave, partidas por la mitad: cierran la lección.
  function deClave(claves, dado) {
    const partes = claves.map((t) => { const p = t.split(' '), m = Math.ceil(p.length / 2); return [p.slice(0, m).join(' '), p.slice(m).join(' ')]; }).filter((p) => p[1]);
    return mezcla(partes, dado).slice(0, 2).map(([inicio, fin]) => crea('clave', '¿Cómo termina esta idea?', inicio + ' …', fin, partes.map((p) => p[1]), dado)).filter(Boolean);
  }

  function baraja(l) {
    const dado = azar(l.id), todos = terminos(l.cuerpo), out = [];
    let sinPregunta = [];
    for (const carta of cortar(l.cuerpo)) {
      out.push(carta);
      sinPregunta.push(carta);
      let hay = preguntasDe(carta, todos);
      // Si esta carta no da para preguntar, se pregunta por una de las anteriores.
      if (!hay.length && sinPregunta.length > 2) hay = sinPregunta.flatMap((c) => preguntasDe(c, todos)).slice(-1);
      // Una pregunta cada dos cartas como mucho; una tabla o un código comentado la merecen enseguida.
      if (hay.length && (sinPregunta.length >= 2 || hay[0].clase !== 'hueco')) { out.push(hay[0]); sinPregunta = []; }
    }
    return [...out, ...deClave(l.clave, dado)];
  }

  // Leer a 130 palabras por minuto y diez segundos por pregunta.
  const minutos = (cartas) => Math.max(1, Math.round(cartas.reduce((s, c) => s + (c.tipo === 'pregunta' ? 10 : cuenta(c.texto) / 130 * 60), 0) / 60));

  // ── Pantalla ────────────────────────────────────────────
  // ayuda: pinta (texto → HTML), inline, esc, mascota, lee, guarda, termina (marca leída), final (HTML con qué hacer después), alPintar.
  function montar(root, l, ayuda) {
    const { pinta, inline, esc } = ayuda;
    const base = baraja(l), total = base.length;
    const guardado = Number(ayuda.lee() ?? 0);
    const desde = Number.isInteger(guardado) && guardado > 0 && guardado < total ? guardado : 0;
    let mazo = base.map((c) => ({ ...c })), i = -1, elegida = null, aciertos = 0, error = '', mision = false, avanzado = 0;
    const preguntas = base.filter((c) => c.tipo === 'pregunta').length;
    const boton = (accion, texto, clase = '') => `<button type="button" class="btn ${clase}" data-carta="${accion}">${texto}</button>`;

    function marco(clase, dentro, pie, avance) {
      root.innerHTML = `<div class="ct ${clase}">
        <div class="ct-barra" role="progressbar" aria-label="Avance de la lección" aria-valuemin="0" aria-valuemax="${mazo.length}" aria-valuenow="${avance}" style="--av:${avanzado}"><i></i><span aria-hidden="true">${ayuda.mascota}</span></div>
        <div class="ct-carta">${dentro}</div>
        <div class="ct-pie">${pie}</div></div>`;
      // La barra sale de donde estaba para que se vea avanzar.
      avanzado = avance / mazo.length;
      const barra = root.querySelector('.ct-barra');
      barra.getBoundingClientRect();
      barra.style.setProperty('--av', avanzado);
    }
    function enfoca() {
      const h = root.querySelector('h2');
      h.focus({ preventScroll: true });
      const alto = root.querySelector('.ct').getBoundingClientRect().top;
      if (alto < 80) root.querySelector('.ct').scrollIntoView({ block: 'start' });
      ayuda.alPintar?.(root.querySelector('.ct-carta'));
    }
    function portada() {
      marco('ct-portada', `<h2 tabindex="-1">${inline(l.resumen)}</h2>
        <p>${total} cartas cortas · unos ${minutos(base)} min. Para cuando quieras: se guarda por dónde vas.</p>`,
      desde ? boton('retoma', `Seguir en la carta ${desde}`, 'primary') + boton('sigue', 'Desde el principio') : boton('sigue', 'Empezar', 'primary'), 0);
    }
    function dibuja() {
      const c = mazo[i];
      const atras = i > 0 ? boton('atras', '<span aria-hidden="true">←</span><span class="sr">Carta anterior</span>', 'ct-atras') : '';
      const paso = `<small class="ct-paso">${Math.min(i + 1, mazo.length)} de ${mazo.length}</small>`;
      if (c.tipo === 'idea') {
        marco('ct-idea', `<h2 tabindex="-1">${inline(c.titulo || l.titulo)}</h2><div class="lbody">${pinta(c.texto)}</div>`,
          atras + paso + boton('sigue', 'Siguiente', 'primary'), i + 1);
      } else {
        const lista = c.opciones.map((o, n) => {
          const nota = elegida === null ? '' : o === c.respuesta ? 'bien' : n === elegida ? 'mal' : 'fuera';
          return `<button type="button" class="ct-op ${nota}" data-carta="op${n}" ${elegida === null ? '' : 'disabled'}>${inline(c.clase === 'hueco' || c.clase === 'codigo' ? plano(o) : o)}</button>`;
        }).join('');
        const bien = elegida !== null && c.opciones[elegida] === c.respuesta;
        const nota = elegida === null ? '' : bien ? '<b>¡Eso es!</b>'
          : `${elegida < 0 ? 'Es' : '<b>Casi.</b> Es'} la marcada en verde.${c.repetida ? '' : ' Te la pregunto otra vez al final.'}`;
        marco(elegida === null ? 'ct-pregunta' : 'ct-pregunta ct-vista', `<small class="ct-tipo">${c.repetida ? 'Otra vez' : '¿Lo tienes?'}</small><h2 tabindex="-1">${esc(c.enunciado)}</h2>
          <p class="ct-dato">${inline(c.dato)}</p><div class="ct-ops">${lista}</div><p class="ct-nota" role="status">${nota}</p>`,
        atras + paso + (elegida === null ? boton('nose', 'No lo sé') : boton('sigue', 'Siguiente', 'primary')), i + 1);
      }
    }
    // Un hueco o un comentario se enseña tal cual: sus símbolos no son formato.
    const plano = (s) => s.replace(/[`*[\]]/g, (x) => ({ '`': '´', '*': '∗', '[': '［', ']': '］' }[x]));
    function cierre() {
      const nota = preguntas ? `<p>${aciertos} de ${preguntas} preguntas bien a la primera.</p>` : '';
      marco('ct-fin', `<h2 tabindex="-1">${mision ? '¡Misión cumplida!' : 'Lección terminada'}</h2>${nota}
        ${l.objetivos?.length ? `<p>Con esto ya puedes empezar a:</p><ul class="ct-sabes">${l.objetivos.map((o) => `<li>${inline(o)}</li>`).join('')}</ul>` : ''}
        ${error ? `<p class="ct-error" role="alert">No se guardó como leída: ${esc(error)} ${boton('termina', 'Reintentar')}</p>` : ''}`,
      ayuda.final() + boton('repite', 'Repasar las cartas'), mazo.length);
      enfoca();
    }
    async function termina() {
      error = '';
      try { mision = Boolean(await ayuda.termina()); ayuda.guarda('0'); } catch (e) { error = e.message; }
      cierre();
    }
    function ve(n) {
      i = n; elegida = null;
      if (i < total) ayuda.guarda(String(Math.max(i, 0)));
      dibuja(); enfoca();
    }
    function responde(n) {
      const c = mazo[i];
      elegida = n;
      const bien = c.opciones[n] === c.respuesta;
      if (bien && !c.repetida && !c.vista) aciertos++;
      if (!bien && !c.repetida && !mazo.some((x) => x.repetida === c)) mazo.push({ ...c, repetida: c });
      c.vista = true;
      dibuja();
      root.querySelector('[data-carta="sigue"]').focus({ preventScroll: true });
    }
    root.onclick = (e) => {
      const accion = e.target.closest('[data-carta]')?.dataset.carta;
      if (!accion) return undefined;
      if (accion.startsWith('op')) return elegida === null ? responde(Number(accion.slice(2))) : undefined;
      if (accion === 'nose') return responde(-1);
      if (accion === 'retoma') return ve(desde);
      if (accion === 'atras') return ve(i - 1);
      if (accion === 'termina') return termina();
      if (accion === 'repite') { mazo = base.map((c) => ({ ...c, vista: false })); aciertos = 0; return ve(0); }
      return i + 1 < mazo.length ? ve(i + 1) : termina();
    };
    // Con teclado: flechas para moverse y 1, 2, 3 para responder.
    root.onkeydown = (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey || e.target.closest('pre, .tablewrap')) return;
      const tecla = { ArrowRight: 'sigue', ArrowLeft: 'atras', 1: 'op0', 2: 'op1', 3: 'op2' }[e.key];
      const b = tecla && root.querySelector(`[data-carta="${tecla}"]:not(:disabled)`);
      if (b) { e.preventDefault(); b.click(); }
    };
    portada();
  }

  const cartas = { cortar, preguntasDe, baraja, minutos, montar };
  if (typeof module !== 'undefined') module.exports = cartas;
  else window.ForjaCartas = cartas;
})();
