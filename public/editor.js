'use strict';
// Editor (#/editor): un Visual Studio Code en pequeño para hacer pruebas. Archivos, pestañas, consola y vista previa.
// Python y SQL corren donde siempre (/api/run); JavaScript y HTML, en la página aislada caja.htm.
// Los archivos se guardan en este navegador, por usuario. Usa esc, postJson y pintaCodigo de app.js.
(() => {
  const TIPOS = {
    py: { nombre: 'Python', marca: 'PY', color: 'python', comenta: '# ' }, js: { nombre: 'JavaScript', marca: 'JS', color: 'javascript', comenta: '// ' },
    html: { nombre: 'HTML', marca: '<>', color: 'html' }, css: { nombre: 'CSS', marca: '#', color: 'css' },
    sql: { nombre: 'SQL', marca: 'DB', color: 'sql', comenta: '-- ' }, json: { nombre: 'JSON', marca: '{}', color: 'json' },
    md: { nombre: 'Markdown', marca: 'MD', color: 'markdown' }, txt: { nombre: 'Texto', marca: 'TX' },
  };
  const MAX_ARCHIVOS = 30, MAX_TEXTO = 60000, MAX_ENVIO = 20000;
  const INICIO = {
    abierto: 'main.py', pestanas: ['main.py', 'pagina.html', 'estilos.css', 'pagina.js', 'consulta.sql'],
    archivos: {
      'main.py': 'from saludos import saludar\n\nnombres = ["Ana", "Luis"]\n\nfor nombre in nombres:\n    print(saludar(nombre))\n',
      'saludos.py': 'def saludar(nombre):\n    return f"Hola, {nombre}"\n',
      'pagina.html': '<!doctype html>\n<html lang="es">\n<head>\n  <meta charset="utf-8">\n  <title>Mi prueba</title>\n  <link rel="stylesheet" href="estilos.css">\n</head>\n<body>\n  <h1>Mi prueba</h1>\n  <button id="sumar">Clics: 0</button>\n  <script src="pagina.js"></script>\n</body>\n</html>\n',
      'estilos.css': 'body {\n  font-family: system-ui, sans-serif;\n  padding: 24px;\n}\n\nbutton {\n  padding: 12px 20px;\n  border: 0;\n  border-radius: 12px;\n  background: #ffc91f;\n  font-size: 18px;\n}\n',
      'pagina.js': 'const boton = document.querySelector("#sumar");\nlet clics = 0;\n\nboton.addEventListener("click", () => {\n  clics += 1;\n  boton.textContent = `Clics: ${clics}`;\n  console.log("Van", clics);\n});\n',
      'consulta.sql': "CREATE TABLE productos (nombre TEXT, precio INTEGER);\nINSERT INTO productos VALUES ('Café', 4500), ('Arepa', 3000), ('Jugo', 6000);\n\nSELECT nombre, precio\nFROM productos\nWHERE precio > 3500\nORDER BY precio DESC;\n",
    },
  };

  const ext = (n) => n.split('.').pop().toLowerCase();
  const tipoDe = (n) => TIPOS[ext(n)] || TIPOS.txt;
  // Devuelve el motivo por el que un nombre no vale, o '' si vale.
  function fallaNombre(nombre, archivos, actual) {
    if (!/^[\p{L}\d_][\p{L}\d_-]{0,39}\.[a-z]{2,4}$/u.test(nombre) || !Object.hasOwn(TIPOS, ext(nombre))) return `Escribe un nombre con su extensión, como prueba.py. Valen: ${Object.keys(TIPOS).join(', ')}.`;
    if (Object.keys(archivos).some((n) => n !== actual && n.toLowerCase() === nombre.toLowerCase())) return 'Ya hay un archivo con ese nombre.';
    return !actual && Object.keys(archivos).length >= MAX_ARCHIVOS ? `El editor guarda hasta ${MAX_ARCHIVOS} archivos. Borra alguno.` : '';
  }

  // Lo guardado pudo dañarse: se queda con los archivos válidos. Devuelve null si no hay ninguno.
  function leerProyecto(p) {
    const archivos = {};
    for (const [n, t] of Object.entries(p?.archivos || {})) if (typeof t === 'string' && !fallaNombre(n, archivos)) archivos[n] = t;
    const nombres = Object.keys(archivos);
    if (!nombres.length) return null;
    const pestanas = Array.isArray(p.pestanas) ? [...new Set(p.pestanas)].filter((n) => nombres.includes(n)) : [];
    return { archivos, pestanas, abierto: nombres.includes(p.abierto) ? p.abierto : pestanas[0] || nombres[0] };
  }

  // Programa que deja los archivos en la carpeta de la prueba (ya dentro de la jaula) y ejecuta el elegido.
  const py = (x) => JSON.stringify(x); // un texto o una lista de textos de JSON también valen en Python
  function programaPython(archivos, principal, entradas = []) {
    const van = Object.entries(archivos).filter(([n]) => n === principal || !['html', 'css', 'js', 'sql', 'md'].includes(ext(n)) && (ext(n) !== 'py' || usa(archivos[principal], archivos).has(n)));
    return `import builtins as _b, sys as _s
_f = {${van.map(([n, t]) => `${py(n)}: ${py(t)}`).join(', ')}}
for _n, _t in _f.items():
    with open(_n, "w", encoding="utf-8") as _h:
        _h.write(_t)
_d = iter(${py(entradas)})
def _input(pregunta=""):
    try:
        dato = next(_d)
    except StopIteration:
        raise EOFError("faltan datos") from None
    print(str(pregunta) + dato)
    return dato
_b.input = _input
_s.argv = [${py(principal)}]
exec(compile(_f[${py(principal)}], ${py(principal)}, "exec"), {"__name__": "__main__", "__file__": ${py(principal)}, "__builtins__": _b})
`;
  }
  // Los módulos propios que importa un archivo, y los que importan ellos.
  function usa(texto, archivos, vistos = new Set()) {
    for (const [, a, b] of (texto || '').matchAll(/^[ \t]*(?:from[ \t]+([\p{L}\w]+)[ \t]+import|import[ \t]+([^\n#]+))/gmu)) {
      for (const m of a ? [a] : b.split(',').map((x) => x.trim().split(/\s/)[0])) {
        const n = `${m}.py`;
        if (Object.hasOwn(archivos, n) && !vistos.has(n)) { vistos.add(n); usa(archivos[n], archivos, vistos); }
      }
    }
    return vistos;
  }

  const programaSql = (texto) => `import sqlite3
_c = sqlite3.connect(":memory:")
def _corre(orden):
    cur = _c.execute(orden)
    if cur.description:
        filas = [[c[0] for c in cur.description]] + [["NULL" if v is None else str(v) for v in f] for f in cur.fetchmany(200)]
        anchos = [max(len(f[i]) for f in filas) for i in range(len(filas[0]))]
        filas.insert(1, ["-" * a for a in anchos])
        print("\\n".join(" | ".join(v.ljust(a) for v, a in zip(f, anchos)).rstrip() for f in filas))
        print("(" + str(len(filas) - 2) + (" fila)" if len(filas) == 3 else " filas)") + "\\n")
    elif cur.rowcount > 0:
        print("Filas cambiadas: " + str(cur.rowcount))
_o = ""
try:
    for _p in ${py(texto)}.split(";"):
        _o += _p + ";"
        if sqlite3.complete_statement(_o):
            if _o.strip(" ;\\n\\t\\r"):
                _corre(_o)
            _o = ""
    if _o.strip(" ;\\n\\t\\r"):
        _corre(_o)
except sqlite3.Error as _e:
    print("Error de SQL: " + str(_e))
`;

  // La página con sus hojas de estilo y sus scripts ya metidos dentro. `faltan`: archivos que pide y no existen.
  function montarPagina(archivos, principal) {
    const faltan = [], alFinal = [];
    const local = (etiqueta, atributo) => { const r = new RegExp(`\\s${atributo}\\s*=\\s*["']?(?:\\./)?([^"'\\s>]+)`, 'i').exec(etiqueta)?.[1]; return r && !/^(https?:)?\/\/|^data:/i.test(r) ? r : null; };
    const hay = (n) => { if (Object.hasOwn(archivos, n)) return true; faltan.push(n); return false; };
    const html = archivos[principal]
      .replace(/<link\b[^>]*>/gi, (e) => { const n = /stylesheet/i.test(e) && local(e, 'href'); return n && hay(n) ? `<style>${archivos[n].replace(/<\/style/gi, '<\\/style')}</style>` : e; })
      .replace(/<script\b([^>]*)>\s*<\/script>/gi, (e, atributos) => {
        const n = local(e, 'src');
        if (!n || !hay(n)) return e;
        const s = `<script>${archivos[n].replace(/<\/script/gi, '<\\/script')}</script>`;
        if (!/\bdefer\b|type\s*=\s*["']?module/i.test(atributos)) return s;
        alFinal.push(s); // espera a que la página esté entera, como haría el navegador
        return '';
      });
    return { html: html + alFinal.join(''), faltan };
  }

  // Lo que hace una tecla especial. Devuelve { ini, fin, pone, sel } (qué trozo cambia, por qué y dónde queda el cursor) o null.
  const PARES = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'", '`': '`' };
  function tecla(k, texto, a, b, { mayus = false, tipo = TIPOS.txt } = {}) {
    const lineaDe = (p) => texto.lastIndexOf('\n', p - 1) + 1;
    const paso = tipo === TIPOS.py ? '    ' : '  ';
    const porLineas = (cambia) => {
      const ini = lineaDe(a), corte = texto.indexOf('\n', b > a && texto[b - 1] === '\n' ? b - 1 : b), fin = corte < 0 ? texto.length : corte;
      const pone = cambia(texto.slice(ini, fin).split('\n')).join('\n'), quita = fin - ini - pone.length;
      return { ini, fin, pone, sel: a === b ? [Math.max(ini, a - quita), Math.max(ini, a - quita)] : [ini, ini + pone.length] };
    };
    if (k === 'Tab') {
      if (mayus) return porLineas((l) => l.map((x) => x.replace(new RegExp(`^ {1,${paso.length}}`), '')));
      if (texto.slice(a, b).includes('\n')) return porLineas((l) => l.map((x) => (x ? paso + x : x)));
      return { ini: a, fin: b, pone: paso, sel: [a + paso.length, a + paso.length] };
    }
    if (k === 'Enter') {
      const antes = texto.slice(lineaDe(a), a), sangria = /^[ \t]*/.exec(antes)[0];
      const abre = (tipo === TIPOS.py ? /[:([{]\s*$/ : /[([{]\s*$/).test(antes), cierra = abre && /^[)\]}]/.test(texto.slice(b));
      const pone = `\n${sangria}${abre ? paso : ''}`;
      return { ini: a, fin: b, pone: cierra ? `${pone}\n${sangria}` : pone, sel: [a + pone.length, a + pone.length] };
    }
    if (k === 'comentar') {
      if (!tipo.comenta) return null;
      const marca = tipo.comenta.trim();
      return porLineas((l) => { const todas = l.filter((x) => x.trim()).every((x) => x.trim().startsWith(marca)); return l.map((x) => (!x.trim() ? x : todas ? x.replace(new RegExp(`^(\\s*)${marca} ?`), '$1') : x.replace(/^\s*/, (s) => s + tipo.comenta))); });
    }
    if (tipo === TIPOS.txt || tipo === TIPOS.md) return null;
    if (a === b && Object.values(PARES).includes(k) && texto[a] === k) return { ini: a, fin: a, pone: '', sel: [a + 1, a + 1] }; // ya está cerrado: se salta
    if (PARES[k]) {
      const comilla = PARES[k] === k;
      if (a === b && ((comilla && /[\p{L}\d_]/u.test(texto[a - 1] || '')) || /[\p{L}\d_]/u.test(texto[a] || ''))) return null;
      return { ini: a, fin: b, pone: k + texto.slice(a, b) + PARES[k], sel: [a + 1, b + 1] };
    }
    if (k === 'Backspace' && a === b && a && PARES[texto[a - 1]] === texto[a] && texto[a]) return { ini: a - 1, fin: a + 1, pone: '', sel: [a - 1, a - 1] };
    return null;
  }

  if (typeof module !== 'undefined') { module.exports = { TIPOS, INICIO, fallaNombre, leerProyecto, programaPython, programaSql, montarPagina, tecla }; return; }

  const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICONO = { correr: svg('M7 4v16l13-8Z'), parar: svg('M6 6h12v12H6Z'), mas: svg('M12 5v14M5 12h14'), archivos: svg('M4 3h10l5 5v13H4ZM14 3v5h5'), cerrar: svg('M6 6l12 12M18 6 6 18'), nombre: svg('M4 20h4L20 8l-4-4L4 16Z'), borrar: svg('M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14'), bajar: svg('M12 4v11m-5-5 5 5 5-5M4 20h16') };
  const marca = (n) => `<i class="ed-marca ed-${ext(n)}" aria-hidden="true">${esc(tipoDe(n).marca)}</i>`;

  window.ForjaEditor = (main) => {
    const quien = document.querySelector('#user .who-name')?.textContent || 'local';
    const LLAVE = `forja:${quien}:editor`;
    let foto = null, proyecto, guardable = true;
    try {
      foto = localStorage.getItem(LLAVE);
      proyecto = leerProyecto(JSON.parse(foto));
      guardable = Boolean(foto === null || proyecto); // si no se entiende, no se pisa
    } catch { guardable = foto === null; }
    proyecto ??= structuredClone(INICIO);
    const A = () => proyecto.archivos;

    main.innerHTML = `<section class="mini">
      <header class="ed-cabeza"><div><h1>Editor</h1><p>Prueba lo que quieras. Aquí no hay nota.</p></div>
        <div class="ed-acciones"><button type="button" class="btn ed-ver" aria-expanded="false" aria-controls="ed-lista">${ICONO.archivos}Archivos</button>
          <button type="button" class="btn primary ed-correr">${ICONO.correr}<span>Ejecutar</span></button></div></header>
      <div class="ed-marco">
        <aside class="ed-lado" id="ed-lista" aria-label="Archivos">
          <div class="ed-titulo"><b>Archivos</b><button type="button" class="ed-nuevo" aria-label="Nuevo archivo" title="Nuevo archivo">${ICONO.mas}</button></div>
          <form class="ed-form" hidden><label>Nombre del archivo<input maxlength="45" placeholder="prueba.py" autocomplete="off" autocapitalize="off" spellcheck="false"></label><div><button class="btn small">Guardar</button><button type="button" class="btn small ed-dejar">Cancelar</button></div></form>
          <ul></ul>
          <div class="ed-pie"><button type="button" data-de="nombre">${ICONO.nombre}Cambiar nombre</button><button type="button" data-de="bajar">${ICONO.bajar}Descargar</button><button type="button" data-de="borrar">${ICONO.borrar}Borrar</button></div>
        </aside>
        <div class="ed-centro">
          <div class="ed-pestanas" role="group" aria-label="Archivos abiertos"></div>
          <div class="ed-codigo"><div class="ed-numeros" aria-hidden="true"><div></div></div>
            <div class="ed-area"><pre aria-hidden="true"><code></code></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-describedby="ed-ayuda"></textarea></div></div>
          <div class="ed-teclas" role="group" aria-label="Símbolos">${['Tab', '(', ')', '[', ']', '{', '}', '"', "'", ':', ';', '=', '<', '>', '/', '_', '#'].map((t) => `<button type="button">${esc(t)}</button>`).join('')}</div>
        </div>
        <section class="ed-vista" aria-label="Vista previa" hidden><div class="ed-titulo"><b>Vista previa</b><button type="button" class="ed-cerrar-vista" aria-label="Cerrar la vista previa">${ICONO.cerrar}</button></div><div class="ed-hueco"></div></section>
        <section class="ed-consola" aria-label="Consola"><div class="ed-titulo"><b>Consola</b><button type="button" class="ed-limpiar">Limpiar</button></div>
          <label class="ed-entrada" hidden>Entrada: una línea por cada dato que pide el programa<textarea rows="2" spellcheck="false"></textarea></label>
          <div class="ed-salida" role="log" tabindex="0" aria-label="Resultado"><p class="ed-nota">Pulsa Ejecutar o Ctrl + Enter.</p></div></section>
        <footer class="ed-estado"><span class="ed-lengua"></span><span class="ed-donde"></span><span class="ed-guardado" role="status"></span></footer>
      </div>
      <p id="ed-ayuda" class="ed-ayuda">Ctrl + Enter ejecuta. Ctrl + / comenta. Tab mete sangría; para salir del editor con el teclado, pulsa Esc y luego Tab. Tus archivos se guardan solo en este navegador.</p></section>`;
    const $ = (q) => main.querySelector(q);
    const ta = $('.ed-area textarea'), capa = $('.ed-area code'), numeros = $('.ed-numeros div'), salida = $('.ed-salida'), entrada = $('.ed-entrada textarea'), form = $('.ed-form');
    const tipo = () => tipoDe(proyecto.abierto);
    let corriendo = null, renombra = null, vuelta = 0, escapo = false;

    function guardar() {
      const estado = $('.ed-guardado');
      if (!guardable) { estado.textContent = 'No se pudieron abrir tus archivos. Lo de aquí no se guarda.'; return; }
      try {
        if (localStorage.getItem(LLAVE) !== foto) { estado.textContent = 'Cambió en otra pestaña. Copia tu código y recarga.'; return; }
        const t = JSON.stringify(proyecto);
        localStorage.setItem(LLAVE, t);
        foto = t;
        estado.textContent = 'Guardado';
      } catch { estado.textContent = 'No se guardó: el navegador no tiene sitio.'; }
    }

    function pintar() {
      const t = ta.value;
      capa.innerHTML = `${tipo().color && t.length < 30000 ? pintaCodigo(t, tipo().color) : esc(t)}\n`;
      const n = t.split('\n').length;
      if (numeros.childElementCount !== n) numeros.innerHTML = Array.from({ length: n }, (_, i) => `<span>${i + 1}</span>`).join('');
      mover();
      cursor();
    }
    function mover() {
      capa.parentElement.style.transform = `translate(${-ta.scrollLeft}px, ${-ta.scrollTop}px)`;
      numeros.style.transform = `translateY(${-ta.scrollTop}px)`;
    }
    function cursor() {
      const antes = ta.value.slice(0, ta.selectionStart).split('\n');
      $('.ed-donde').textContent = `Línea ${antes.length}, columna ${antes.at(-1).length + 1}`;
      numeros.querySelector('.ahora')?.classList.remove('ahora');
      numeros.children[antes.length - 1]?.classList.add('ahora');
    }

    function lista() {
      const nombres = Object.keys(A()).sort((a, b) => a.localeCompare(b, 'es'));
      $('.ed-lado ul').innerHTML = nombres.map((n) => `<li><button type="button" data-abre="${esc(n)}"${n === proyecto.abierto ? ' aria-current="true"' : ''}>${marca(n)}${esc(n)}</button></li>`).join('');
      $('.ed-pestanas').innerHTML = proyecto.pestanas.map((n) => `<span class="${n === proyecto.abierto ? 'viva' : ''}"><button type="button" data-abre="${esc(n)}"${n === proyecto.abierto ? ' aria-current="true"' : ''}>${marca(n)}${esc(n)}</button>${proyecto.pestanas.length > 1 ? `<button type="button" data-cierra="${esc(n)}" aria-label="Cerrar ${esc(n)}">${ICONO.cerrar}</button>` : ''}</span>`).join('');
      $('.ed-pestanas .viva')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    function abrir(n, enfoca = true) {
      proyecto.abierto = n;
      if (!proyecto.pestanas.includes(n)) proyecto.pestanas.push(n);
      ta.value = A()[n];
      ta.setAttribute('aria-label', `Código de ${n}`);
      ta.setSelectionRange(0, 0);
      ta.scrollTop = ta.scrollLeft = 0;
      $('.ed-lengua').textContent = tipo().nombre;
      lista();
      pintar();
      pideDatos();
      cerrarLado();
      guardar();
      if (enfoca && matchMedia('(pointer: fine)').matches) ta.focus();
    }
    const pideDatos = () => { $('.ed-entrada').hidden = !({ py: /\binput\s*\(/, js: /\bprompt\s*\(/ }[ext(proyecto.abierto)]?.test(ta.value)); };
    const verLado = (si) => { $('.ed-lado').classList.toggle('abierto', si); $('.ed-ver').setAttribute('aria-expanded', String(si)); };
    const cerrarLado = () => verLado(false);

    // ── Archivos ──
    function pedirNombre(actual = null) {
      renombra = actual;
      form.hidden = false;
      form.querySelector('input').value = actual || '';
      form.querySelector('input').setCustomValidity('');
      form.querySelector('input').focus();
    }
    form.oninput = () => form.querySelector('input').setCustomValidity('');
    form.onsubmit = (e) => {
      e.preventDefault();
      const campo = form.querySelector('input'), n = campo.value.trim(), mal = fallaNombre(n, A(), renombra);
      if (mal) { campo.setCustomValidity(mal); campo.reportValidity(); return; }
      form.hidden = true;
      if (renombra && renombra !== n) {
        proyecto.archivos = Object.fromEntries(Object.entries(A()).map(([k, t]) => [k === renombra ? n : k, t]));
        proyecto.pestanas = proyecto.pestanas.map((p) => (p === renombra ? n : p));
      } else if (!renombra) A()[n] = '';
      abrir(n);
    };
    $('.ed-dejar').onclick = () => { form.hidden = true; $('.ed-nuevo').focus(); };
    $('.ed-nuevo').onclick = () => pedirNombre();
    $('.ed-ver').onclick = () => verLado(!$('.ed-lado').classList.contains('abierto'));
    $('.ed-pie').onclick = (e) => {
      const que = e.target.closest('button')?.dataset.de, n = proyecto.abierto;
      if (que === 'nombre') pedirNombre(n);
      if (que === 'bajar') {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([A()[n]], { type: 'text/plain' }));
        a.download = n;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      }
      if (que === 'borrar' && confirm(`¿Borrar ${n}? No se puede recuperar.`)) {
        delete A()[n];
        proyecto.pestanas = proyecto.pestanas.filter((p) => p !== n);
        if (!Object.keys(A()).length) A()['main.py'] = '';
        abrir(proyecto.pestanas.at(-1) || Object.keys(A())[0]);
      }
    };
    $('.ed-marco').addEventListener('click', (e) => {
      const b = e.target.closest('[data-abre],[data-cierra]');
      if (!b) return;
      if (b.dataset.abre) return abrir(b.dataset.abre);
      const i = proyecto.pestanas.indexOf(b.dataset.cierra);
      proyecto.pestanas.splice(i, 1);
      abrir(b.dataset.cierra === proyecto.abierto ? proyecto.pestanas[Math.max(0, i - 1)] : proyecto.abierto);
    });

    // ── Escribir ──
    function cambiar(c) {
      ta.focus();
      ta.setSelectionRange(c.ini, c.fin);
      // execCommand conserva Ctrl + Z; si el navegador no lo admite, se cambia a mano.
      if ((c.pone || c.ini !== c.fin) && !document.execCommand(c.pone ? 'insertText' : 'delete', false, c.pone)) { ta.setRangeText(c.pone, c.ini, c.fin, 'end'); ta.dispatchEvent(new Event('input')); }
      ta.setSelectionRange(...c.sel);
      cursor();
    }
    ta.addEventListener('input', () => {
      if (ta.value.length > MAX_TEXTO) { ta.value = ta.value.slice(0, MAX_TEXTO); window.toast?.(`Cada archivo admite hasta ${MAX_TEXTO} caracteres.`); }
      A()[proyecto.abierto] = ta.value;
      pintar();
      pideDatos();
      guardar();
    });
    ta.addEventListener('scroll', mover);
    for (const ev of ['keyup', 'click', 'select']) ta.addEventListener(ev, cursor);
    ta.addEventListener('keydown', (e) => {
      if (e.isComposing) return;
      if (e.key === 'Escape') { escapo = true; return; }
      if (e.key === 'Tab' && escapo) return;
      if (!['Shift', 'Tab'].includes(e.key)) escapo = false;
      const orden = e.ctrlKey || e.metaKey;
      if (orden && e.key.toLowerCase() === 's') { e.preventDefault(); guardar(); return; }
      if (e.altKey || (orden && !['/', '7'].includes(e.key))) return;
      const c = tecla(orden ? 'comentar' : e.key, ta.value, ta.selectionStart, ta.selectionEnd, { mayus: e.shiftKey, tipo: tipo() });
      if (c) { e.preventDefault(); cambiar(c); }
    });
    $('.ed-teclas').onclick = (e) => {
      const t = e.target.closest('button')?.textContent;
      if (!t) return;
      const a = ta.selectionStart, b = ta.selectionEnd;
      cambiar(tecla(t, ta.value, a, b, { tipo: tipo() }) || { ini: a, fin: b, pone: t, sel: [a + 1, a + 1] });
    };

    // ── Ejecutar ──
    function linea(clase, texto) {
      salida.querySelector('.ed-nota')?.remove();
      const p = document.createElement('pre');
      p.className = `ed-${clase}`;
      p.textContent = texto;
      salida.append(p);
      salida.scrollTop = salida.scrollHeight;
    }
    function estado(si) {
      corriendo = si;
      const b = $('.ed-correr');
      b.innerHTML = si ? `${ICONO.parar}<span>Detener</span>` : `${ICONO.correr}<span>Ejecutar</span>`;
    }
    const acabar = (n) => { if (n === vuelta) { estado(false); if (!salida.childElementCount) linea('nota', 'El programa terminó sin escribir nada.'); } };

    async function enServidor(codigo, n) {
      if (codigo.length > MAX_ENVIO) { linea('error', `Esta prueba es demasiado larga para ejecutarla (el máximo son unos ${MAX_ENVIO} caracteres).`); return acabar(n); }
      try {
        const r = await postJson('/api/run', { libre: true, code: codigo, ejemplos: [] });
        if (n !== vuelta) return;
        if (r.salida) linea(r.salida.startsWith('Error de SQL') ? 'error' : 'log', r.salida);
        if (r.error) {
          const principal = r.error.indexOf(`File "${proyecto.abierto}"`);
          linea('error', /no se puede usar input/.test(r.error) ? 'Al programa le faltan datos. Escribe en «Entrada» una línea por cada input().'
            : (principal > 0 ? r.error.slice(principal) : r.error).replace(/File "([^"]+)", line (\d+)/g, '$1, línea $2'));
        }
      } catch (e) { if (n === vuelta) linea('error', e.message); }
      acabar(n);
    }
    function enCaja(mensaje, n, visible) {
      const marco = document.createElement('iframe');
      marco.title = 'Resultado de tu página';
      const oye = (e) => {
        if (!marco.isConnected) { removeEventListener('message', oye); return; }
        if (e.source !== marco.contentWindow || !e.data) return;
        if (e.data.tipo === 'lista') marco.contentWindow.postMessage(mensaje, '*');
        else if (e.data.tipo === 'fin') acabar(n);
        else if (['log', 'aviso', 'error'].includes(e.data.tipo) && salida.childElementCount < 600) linea(e.data.tipo, String(e.data.texto).slice(0, 5000));
      };
      addEventListener('message', oye);
      marco.src = '/caja.htm';
      marco.hidden = !visible;
      $('.ed-vista').hidden = !visible;
      $('.ed-marco').classList.toggle('con-vista', visible);
      $('.ed-hueco').replaceChildren(marco);
      setTimeout(() => { if (corriendo && n === vuelta && marco.isConnected && !visible) { parar(); linea('error', 'La prueba no respondió.'); } }, 8000);
    }
    function parar() {
      vuelta += 1;
      $('.ed-hueco').replaceChildren();
      estado(false);
    }
    function correr() {
      if (corriendo) { parar(); linea('aviso', 'Detenido.'); return; }
      vuelta += 1;
      const n = vuelta, archivo = proyecto.abierto;
      const entradas = entrada.value ? entrada.value.replace(/\n$/, '').split('\n') : [];
      salida.replaceChildren();
      // Desde una hoja de estilos se enseña la página que la usa; lo mismo con un script que toca el documento.
      const pagina = ext(archivo) === 'html' ? archivo : ext(archivo) === 'css' || (ext(archivo) === 'js' && /\b(document|window)\b/.test(ta.value)) ? Object.keys(A()).find((x) => ext(x) === 'html' && A()[x].includes(archivo)) : null;
      if (!pagina && !['py', 'sql', 'js'].includes(ext(archivo))) { linea('aviso', `Un archivo ${tipo().nombre} no se ejecuta solo. Abre uno de Python, JavaScript, HTML o SQL.`); return; }
      estado(true);
      if (pagina) {
        const { html, faltan } = montarPagina(A(), pagina);
        for (const f of faltan) linea('aviso', `${pagina} pide ${f}, pero no existe.`);
        return enCaja({ html }, n, true);
      }
      if (ext(archivo) === 'js') return enCaja({ js: ta.value, entradas }, n, false);
      return enServidor(ext(archivo) === 'py' ? programaPython(A(), archivo, entradas) : programaSql(ta.value), n);
    }
    $('.ed-correr').onclick = correr;
    $('.ed-limpiar').onclick = () => salida.replaceChildren();
    $('.ed-cerrar-vista').onclick = () => { parar(); $('.ed-vista').hidden = true; $('.ed-marco').classList.remove('con-vista'); ta.focus(); };
    $('.mini').addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); correr(); } });

    abrir(proyecto.abierto, false);
  };
})();
