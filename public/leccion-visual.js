// LecciónVisual: un solo componente para todas las lecciones visuales. Aquí no hay contenido: cada lección es un
// objeto de datos (mira visual-docker.js) que se registra en window.leccionesVisuales con el id de su lección.
//
// Lección: { titulo, gancho, intro, modulos[], quiz[], proyecto }
// Proyecto: con `reto` se corrige aquí; sin él es una entrega fuera de Forja: { rotulo, titulo, explicacion, comandos, archivos[], cambios: [{ archivo, busca, pon | cambia }], pasos[] }
// Módulo:  { id, titulo, explicacion, clave, marco, codigo: [{ archivo, lenguaje, texto }], pasos[], error, reto, hoja[] }
// Paso:    { bloque, linea, explicacion, salida, poner: { id: pieza }, quitar: [id], flechas: [{ de, a, texto, fluye }], foco: [id] }
// Pieza:   { clase, texto, sub, estado, fila, col, de, alto } o { cubre: [ids], texto } para un marco que rodea a otras.
// Reto:    los de Python se ejecutan de verdad (op.ejecuta) y sus pruebas son { texto, expr, espera, aviso }, { texto, salida, aviso }
//          o { texto, patron, aviso }. Los demás lenguajes se comparan con patrones, sin ejecutar nada.
// Cada paso solo dice qué cambia; el dibujo completo sale de sumar los pasos anteriores.
(() => {
  'use strict';

  // ── Datos → estado ──────────────────────────────────────
  function estadoEn(modulo, n) {
    const piezas = new Map();
    let flechas = [];
    for (const p of modulo.pasos.slice(0, n + 1)) {
      for (const id of p.quitar || []) piezas.delete(id);
      for (const [id, cambio] of Object.entries(p.poner || {})) piezas.set(id, { ...piezas.get(id), ...cambio });
      if (p.flechas) flechas = p.flechas;
    }
    return { piezas, flechas: flechas.filter((f) => piezas.has(f.de) && piezas.has(f.a)), foco: new Set(modulo.pasos[n].foco) };
  }

  const ANCHO = 400, MARGEN = 26, HUECO = 16;
  function caja(z) {
    const de = z.de || 1;
    const w = (ANCHO - 2 * MARGEN - (de - 1) * HUECO) / de;
    return { x: MARGEN + (z.col || 0) * (w + HUECO), y: 40 + z.fila * 100, w, h: z.alto || 62 };
  }
  // Un marco se ajusta a las piezas que rodea que ya estén en el dibujo.
  function rodea(z, cajas) {
    const c = z.cubre.map((id) => cajas.get(id)).filter(Boolean);
    if (!c.length) return null;
    const arriba = z.rotulo === 'abajo' ? 10 : 26, abajo = z.rotulo === 'abajo' ? 26 : 10;
    const x = Math.min(...c.map((k) => k.x)) - 9, y = Math.min(...c.map((k) => k.y)) - arriba;
    return { cubre: true, x, y, w: Math.max(...c.map((k) => k.x + k.w)) + 9 - x, h: Math.max(...c.map((k) => k.y + k.h)) + abajo - y };
  }
  function dibujo(modulo, n) {
    const estado = estadoEn(modulo, n);
    const cajas = new Map();
    for (const [id, z] of estado.piezas) if (!z.cubre) cajas.set(id, caja(z));
    for (const [id, z] of estado.piezas) if (z.cubre) { const r = rodea(z, cajas); if (r) cajas.set(id, r); }
    // El alto es el del paso más grande: así el dibujo no salta al avanzar.
    let fondo = 0;
    for (const p of modulo.pasos) for (const [id, z] of Object.entries(p.poner || {})) {
      const fila = z.fila ?? estado.piezas.get(id)?.fila;
      if (fila !== undefined) fondo = Math.max(fondo, 40 + fila * 100 + (z.alto || 62));
    }
    return { ...estado, cajas, ancho: ANCHO, alto: fondo + 40 };
  }

  // ── Corrección de los retos (sin ejecutar nada) ─────────
  // Convierte un YAML sencillo en rutas ("services.web.ports=8080:80"): así da igual cuántos espacios uses.
  function rutasYaml(texto) {
    const rutas = [], pila = [];
    const limpia = (v) => v.trim().replace(/^(["'])(.*)\1$/, '$2');
    const lineas = texto.replace(/\r/g, '').split('\n');
    let conValor = -1; // sangría de la última clave con valor: debajo de ella no puede colgar nada
    for (const [i, cruda] of lineas.entries()) {
      const linea = cruda.replace(/(^|\s)#.*$/, '').trimEnd();
      if (!linea.trim()) continue;
      const sangria = linea.match(/^\s*/)[0];
      if (sangria.includes('\t')) return { rutas, error: `En la línea ${i + 1} hay un tabulador. YAML solo admite espacios.` };
      const n = sangria.length, cuerpo = linea.trim();
      if (conValor >= 0 && n > conValor) return { rutas, error: `La línea ${i + 1} tiene espacios de más: no puede colgar de la anterior.` };
      if (cuerpo.startsWith('- ')) {
        while (pila.length && pila.at(-1).n > n) pila.pop();
        rutas.push(`${pila.map((p) => p.k).join('.')}=${limpia(cuerpo.slice(2))}`);
        conValor = n;
        continue;
      }
      const m = cuerpo.match(/^["']?([\w./-]+)["']?:(?:\s+(.*))?$/);
      if (!m) return { rutas, error: `No entiendo la línea ${i + 1}. Se escribe "clave: valor", con un espacio tras los dos puntos.` };
      let fuera = null;
      while (pila.length && pila.at(-1).n >= n) fuera = pila.pop();
      if (fuera && fuera.n !== n) return { rutas, error: `La sangría de la línea ${i + 1} no coincide con la de sus hermanas.` };
      const ruta = [...pila.map((p) => p.k), m[1]].join('.');
      const valor = (m[2] || '').trim();
      if (/^\[.*\]$/.test(valor)) for (const v of valor.slice(1, -1).split(',')) rutas.push(`${ruta}=${limpia(v)}`);
      else rutas.push(`${ruta}=${limpia(valor)}`);
      pila.push({ n, k: m[1] });
      conValor = valor ? n : -1;
    }
    return { rutas };
  }

  const COMENTARIO = { csharp: '//', java: '//', sql: '--' };
  // Cada prueba: { texto, patron, aviso, terminal, trampas: [{ patron, aviso, terminal }] }. Gana el primer fallo.
  function corregir(reto, escrito) {
    let texto = escrito.replace(/\r/g, '').trim(), error = '';
    if (reto.lenguaje === 'yaml') {
      const y = rutasYaml(texto);
      texto = y.rutas.join('\n');
      error = y.error || '';
    } else {
      texto = texto.replace(/\\\n/g, ' ').split('\n').map((l) => l.trim().replace(/^\$ /, '').replace(/[ \t]+/g, ' '))
        .filter((l) => l && !l.startsWith('#') && !(COMENTARIO[reto.lenguaje] && l.startsWith(COMENTARIO[reto.lenguaje]))).join('\n');
    }
    const pruebas = reto.pruebas.map((p) => !error && p.patron.test(texto));
    if (error) return { ok: false, pruebas, aviso: error, terminal: `yaml: ${error}` };
    const i = pruebas.indexOf(false);
    if (i < 0) return { ok: true, pruebas, aviso: '', terminal: reto.salida };
    const p = reto.pruebas[i];
    const f = p.trampas?.find((t) => t.patron.test(texto)) || p;
    return { ok: false, pruebas, aviso: f.aviso, terminal: f.terminal || p.terminal };
  }

  // Python: lo escrito ya se ejecutó en la jaula del servidor; aquí solo se comparan los resultados.
  const sinComentarios = (t) => t.replace(/\r/g, '').split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');
  const llamadasDe = (reto) => reto.pruebas.filter((p) => p.expr).map((p) => p.expr);
  function corregirPython(reto, escrito, r) {
    const llamadas = r.llamadas || [];
    const terminal = [r.salida, r.error, ...(r.error ? [] : llamadas.map((l) => `>>> ${l.expr}\n${l.error || l.valor}`))].filter(Boolean).join('\n')
      || 'El programa terminó sin mostrar nada. Usa print(...) para ver un resultado.';
    if (r.error) {
      const ultima = r.error.trim().split('\n').at(-1);
      return { ok: false, pruebas: reto.pruebas.map(() => false), aviso: `Tu código se detuvo: \`${ultima.replace(/`/g, "'")}\` Mira la línea que indica el error.`, terminal };
    }
    const codigo = sinComentarios(escrito);
    const obtenido = (p) => llamadas.find((l) => l.expr === p.expr);
    const pruebas = reto.pruebas.map((p) => {
      if (p.expr) return obtenido(p)?.valor === p.espera;
      return p.salida ? p.salida.test(r.salida || '') : p.patron.test(codigo);
    });
    const p = reto.pruebas[pruebas.indexOf(false)];
    if (!p) return { ok: true, pruebas, aviso: '', terminal };
    const l = p.expr && obtenido(p);
    const visto = l ? ` \`${p.expr}\` dio \`${l.error || l.valor}\` y se esperaba \`${p.espera}\`.` : '';
    return { ok: false, pruebas, aviso: p.aviso + visto, terminal };
  }

  // Atajos para describir las piezas que más se repiten en los datos.
  const piezas = {
    dato: (sub, texto, fila, col = 0, de = 1, estado = '') => ({ clase: 'dato', texto: String(texto), sub, fila, col, de, estado }),
    proceso: (texto, sub, fila, col = 0, de = 1, estado = '') => ({ clase: 'proceso', texto, sub, fila, col, de, estado }),
    casillas: (id, valores, fila, subs, de = valores.length) => Object.fromEntries(valores.map((v, i) => [
      id + i, { clase: 'casilla', texto: String(v), sub: subs ? String(subs[i]) : String(i), fila, col: i, de, estado: '' }])),
    pregunta: (pregunta, buena, opciones) => ({ pregunta, opciones: opciones.map(([texto, porque], i) => ({ texto, porque, ok: i === buena })) }),
  };

  function avance(l, hechos) {
    const ids = [...l.modulos.map((m) => m.id), l.quiz && 'quiz', l.proyecto && 'proyecto'].filter(Boolean);
    return { hechos: ids.filter((id) => hechos.includes(id)).length, total: ids.length };
  }

  const escapa = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rico = (s) => escapa(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  const tablaHoja = (filas, columna = 'Comando') => `<table><thead><tr><th>${escapa(columna)}</th><th>Para qué sirve</th><th>Ejemplo</th></tr></thead><tbody>${filas.map(([c, p, e]) => `<tr><td><code>${escapa(c)}</code></td><td>${escapa(p)}</td><td><code>${escapa(e)}</code></td></tr>`).join('')}</tbody></table>`;
  function hojaHtml(l) {
    return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapa(l.titulo)} · Hoja de referencia</title>
<style>body{max-width:900px;margin:auto;padding:24px 16px;font:16px/1.5 system-ui,sans-serif;color:#14253d}h2{margin:28px 0 4px;font-size:1.15rem}p{margin:0 0 8px}
table{width:100%;border-collapse:collapse}th,td{padding:8px;border:1px solid #b8c6d6;text-align:left;vertical-align:top}th{background:#e8eff9}code{font:14px/1.5 Consolas,monospace;overflow-wrap:anywhere}
section{break-inside:avoid}</style></head><body>
<h1>${escapa(l.titulo)}</h1>
${l.modulos.map((m, i) => `<section><h2>${i + 1}. ${escapa(m.titulo)}</h2><p>${rico(m.clave)}</p>${tablaHoja(m.hoja, l.columna)}</section>`).join('\n')}
</body></html>`;
  }

  if (typeof module !== 'undefined') { module.exports = { estadoEn, dibujo, corregir, corregirPython, llamadasDe, piezas, rutasYaml, hojaHtml, avance }; return; }

  // ── El dibujo ───────────────────────────────────────────
  const ICONOS = {
    archivo: 'M5 2h7l4 4v12H5zM12 2v4h4', imagen: 'M10 2l8 4-8 4-8-4zM2 10l8 4 8-4M2 14l8 4 8-4',
    contenedor: 'M2 5h16v11H2zM6 5v11M10 5v11M14 5v11', puerto: 'M7 2v5M13 2v5M4 7h12v3a6 6 0 0 1-12 0zM10 16v3',
    volumen: 'M3 5a7 3 0 0 0 14 0a7 3 0 0 0-14 0v10a7 3 0 0 0 14 0V5', cliente: 'M2 3h16v14H2zM5 8l3 2.500-3 2.500M10 13h4',
  };
  const NS = 'http://www.w3.org/2000/svg';
  const nuevo = (tag, clase) => { const e = document.createElementNS(NS, tag); e.setAttribute('class', clase); return e; };

  function contenido(z, c) {
    if (z.cubre) {
      const y = z.rotulo === 'abajo' ? c.h - 9 : 17;
      return `<rect width="${c.w}" height="${c.h}" rx="12"/><text x="12" y="${y}" class="lv-sub">${escapa(z.texto)}</text>`;
    }
    if (z.clase === 'casilla') return `<rect width="${c.w}" height="${c.h}" rx="6"/>
      <text x="${c.w / 2}" y="${z.sub ? c.h / 2 - 2 : c.h / 2 + 5}" text-anchor="middle" class="lv-nombre">${escapa(z.texto)}</text>
      ${z.sub ? `<text x="${c.w / 2}" y="${c.h / 2 + 18}" text-anchor="middle" class="lv-sub">${escapa(z.sub)}</text>` : ''}`;
    const icono = ICONOS[z.clase], x = icono ? 42 : 14, medio = c.h / 2;
    return `<rect width="${c.w}" height="${c.h}" rx="10"/>
      ${icono ? `<path class="lv-icono" transform="translate(12 ${medio - 10})" d="${icono}"/>` : ''}
      <text x="${x}" y="${z.sub ? medio - 4 : medio + 5}" class="lv-nombre">${escapa(z.texto)}</text>
      ${z.sub ? `<text x="${x}" y="${medio + 15}" class="lv-sub">${escapa(z.sub)}</text>` : ''}`;
  }

  function trazo(a, b) {
    const izq = Math.max(a.x, b.x), der = Math.min(a.x + a.w, b.x + b.w);
    if (der > izq) { // una encima de otra: flecha vertical
      const x = (izq + der) / 2;
      return a.y < b.y ? [x, a.y + a.h, x, b.y] : [x, a.y, x, b.y + b.h];
    }
    if (Math.abs(a.y - b.y) < 20) return a.x < b.x ? [a.x + a.w, a.y + a.h / 2, b.x, b.y + b.h / 2] : [a.x, a.y + a.h / 2, b.x + b.w, b.y + b.h / 2];
    const xa = a.x + a.w / 2, xb = b.x + b.w / 2;
    return a.y < b.y ? [xa, a.y + a.h, xb, b.y] : [xa, a.y, xb, b.y + b.h];
  }
  function flecha(f, cajas) {
    const [x1, y1, x2, y2] = trazo(cajas.get(f.de), cajas.get(f.a));
    const g = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI, mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + 4;
    const izquierda = mx > 230;
    return `<g class="lv-flecha ${f.fluye ? 'fluye' : ''}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>
      <path d="M0 0-9-5V5z" transform="translate(${x2} ${y2}) rotate(${g})"/>
      ${f.texto ? `<text x="${mx + (izquierda ? -10 : 10)}" y="${my}" text-anchor="${izquierda ? 'end' : 'start'}">${escapa(f.texto)}</text>` : ''}</g>`;
  }

  // Las piezas se conservan entre pasos: moverlas o cambiar su estado se anima con CSS.
  function lienzo(hueco, modulo) {
    const svg = nuevo('svg', 'lv-dibujo');
    svg.setAttribute('role', 'img');
    const marco = nuevo('g', 'lv-host'), capa = nuevo('g', ''), lineas = nuevo('g', '');
    svg.append(marco, capa, lineas);
    hueco.replaceChildren(svg);
    const vivas = new Map();
    return (n) => {
      const d = dibujo(modulo, n);
      svg.setAttribute('viewBox', `0 0 ${d.ancho} ${d.alto}`);
      marco.innerHTML = `<rect x="4" y="4" width="${d.ancho - 8}" height="${d.alto - 8}" rx="16"/><text x="16" y="25" class="lv-sub">${escapa(modulo.marco || 'Tu equipo')}</text>`;
      for (const [id, g] of vivas) if (!d.cajas.has(id)) { g.remove(); vivas.delete(id); }
      for (const [id, c] of d.cajas) {
        const z = d.piezas.get(id);
        let g = vivas.get(id);
        if (!g) {
          g = nuevo('g', '');
          if (z.cubre) capa.prepend(g); else capa.append(g);
          vivas.set(id, g);
        }
        g.setAttribute('class', `lv-pieza ${z.cubre ? 'marco' : z.clase} ${z.estado || ''} ${d.foco.has(id) ? 'foco' : ''}`);
        g.style.transform = `translate(${c.x}px, ${c.y}px)`;
        const html = contenido(z, c);
        if (g.dataset.html !== html) { g.dataset.html = html; g.innerHTML = `<g class="lv-dentro">${html}</g>`; }
      }
      lineas.innerHTML = d.flechas.map((f) => flecha(f, d.cajas)).join('');
      const nombres = [...d.piezas.values()].map((z) => `${z.texto}${z.sub ? ` (${z.sub})` : ''}`);
      const flechas = d.flechas.map((f) => `${d.piezas.get(f.de).texto} hacia ${d.piezas.get(f.a).texto}`);
      svg.setAttribute('aria-label', `Diagrama: ${nombres.join(', ')}.${flechas.length ? ` Flechas: ${flechas.join('; ')}.` : ''}`);
    };
  }

  // ── Las secciones ───────────────────────────────────────
  function descarga(nombre, texto, tipo) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([texto], { type: `${tipo};charset=utf-8` }));
    a.download = nombre;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  // Proyecto o entrega. op: { pinta(texto, lenguaje), hecha, alMarcar(si) }
  function pintaEntrega(c, p, op = {}) {
    const pinta = op.pinta || escapa;
    const cambio = (x) => `<li><p>En <code>${escapa(x.archivo)}</code>, ${x.cambia ? 'cambia esto' : 'busca esta línea'}:</p><pre>${escapa(x.busca.trim())}</pre>
      <p>${x.cambia ? 'por esto' : 'y añade debajo'}:</p><pre>${escapa((x.cambia || x.pon).trim())}</pre></li>`;
    c.innerHTML = `<h2>${escapa(p.rotulo || 'Proyecto final')}: ${escapa(p.titulo)}</h2><p class="lv-explica">${rico(p.explicacion)}</p>
      ${p.comandos ? `<h3>Prepara el proyecto</h3><pre class="lv-comandos">${escapa(p.comandos)}</pre>` : ''}
      ${p.reto || !p.archivos.length ? '' : '<h3>Archivos nuevos</h3>'}<div class="lv-archivos">${p.archivos.map((a, i) => `<details><summary>${escapa(a.nombre)}</summary><pre><code>${pinta(a.texto, a.lenguaje)}</code></pre>
        <button type="button" class="btn" data-baja="${i}">Descargar ${escapa(a.nombre)}</button></details>`).join('')}</div>
      ${p.cambios ? `<h3>Cambios en lo que ya tienes</h3><ol class="lv-cambios">${p.cambios.map(cambio).join('')}</ol>` : ''}
      ${p.reto ? '<section class="lv-reto"></section>' : ''}
      <section class="lv-pruebalo"><h3>Pruébalo en tu equipo</h3><ol>${p.pasos.map((x) => `<li>${rico(x)}</li>`).join('')}</ol></section>
      ${p.reto ? '' : `<label class="lv-entrega"><input type="checkbox" ${op.hecha ? 'checked' : ''}> Funciona en mi equipo y está en GitHub</label>`}`;
    c.querySelectorAll('[data-baja]').forEach((b) => {
      const a = p.archivos[b.dataset.baja];
      b.onclick = () => descarga(a.nombre.split('/').pop(), a.texto, 'text/plain');
    });
    if (!p.reto) c.querySelector('.lv-entrega input').onchange = (e) => op.alMarcar?.(e.target.checked);
  }

  // op: { pinta(texto, lenguaje), mascota, lee(), guarda(texto), ejecuta(codigo, expresiones) }
  function montar(raiz, l, op = {}) {
    const pinta = op.pinta || escapa;
    let guardado = {};
    try { guardado = JSON.parse(op.lee?.() || '{}') || {}; } catch { /* un guardado roto no impide estudiar */ }
    const hechos = new Set(Array.isArray(guardado.hechos) ? guardado.hechos : []);
    let actual = 0, reloj = null;

    const secciones = [
      { id: 'inicio', nombre: 'Inicio', pinta: inicio },
      ...l.modulos.map((m, i) => ({ id: m.id, nombre: `${i + 1}. ${m.corto || m.titulo}`, pinta: (c) => modulo(c, m, i) })),
      l.quiz && { id: 'quiz', nombre: 'Quiz', pinta: quiz },
      l.proyecto && { id: 'proyecto', nombre: 'Proyecto', pinta: proyecto },
      { id: 'hoja', nombre: 'Hoja', pinta: hoja },
    ].filter(Boolean);

    raiz.classList.add('lv');
    raiz.innerHTML = `<div class="lv-avance"><progress></progress><span></span></div>
      <nav class="lv-pestanas" aria-label="Partes de la lección">${secciones.map((s, i) => `<button type="button" data-i="${i}">${escapa(s.nombre)}<span class="lv-ok"></span></button>`).join('')}</nav>
      <div class="lv-seccion"></div>
      <div class="lv-pie"><button type="button" class="btn" data-ir="-1"></button><button type="button" class="btn" data-ir="1"></button></div>`;
    const zona = raiz.querySelector('.lv-seccion');
    const pestanas = [...raiz.querySelectorAll('.lv-pestanas button')];

    function marcador() {
      const a = avance(l, [...hechos]);
      const barra = raiz.querySelector('progress');
      barra.max = a.total; barra.value = a.hechos;
      barra.setAttribute('aria-label', 'Avance de la lección');
      raiz.querySelector('.lv-avance span').textContent = a.hechos === a.total ? '¡Lección completa!' : `${a.hechos} de ${a.total} retos superados`;
      pestanas.forEach((b, i) => {
        if (i === actual) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
        b.querySelector('.lv-ok').innerHTML = hechos.has(secciones[i].id) ? ' ✓<span class="sr"> superado</span>' : '';
      });
    }
    function hecho(id) {
      if (hechos.has(id)) return;
      hechos.add(id);
      op.guarda?.(JSON.stringify({ hechos: [...hechos] }));
      marcador();
    }
    function ir(i, mover = true) {
      clearInterval(reloj);
      actual = Math.max(0, Math.min(secciones.length - 1, i));
      zona.innerHTML = '';
      secciones[actual].pinta(zona);
      marcador();
      const [antes, luego] = raiz.querySelectorAll('.lv-pie button');
      antes.hidden = actual === 0;
      luego.hidden = actual === 0 || actual === secciones.length - 1;
      antes.textContent = `← ${secciones[actual - 1]?.nombre || ''}`;
      luego.textContent = `${secciones[actual + 1]?.nombre || ''} →`;
      if (!mover) return;
      const barra = pestanas[0].parentElement;
      barra.scrollLeft = pestanas[actual].offsetLeft - barra.offsetLeft - 16;
      const titulo = zona.querySelector('h2');
      titulo.tabIndex = -1;
      titulo.focus({ preventScroll: true });
      raiz.scrollIntoView({ block: 'start' });
    }
    pestanas.forEach((b, i) => { b.onclick = () => ir(i); });
    raiz.querySelectorAll('.lv-pie button').forEach((b) => { b.onclick = () => ir(actual + Number(b.dataset.ir)); });

    function inicio(c) {
      c.innerHTML = `<div class="lv-gancho">${op.mascota ? `<span class="lv-mascota" aria-hidden="true">${op.mascota}</span>` : ''}
        <div><h2>${escapa(l.gancho)}</h2><p>${rico(l.intro)}</p></div></div>
        <ol class="lv-conceptos">${l.modulos.map((m) => `<li><b>${escapa(m.titulo)}</b><span>${rico(m.clave)}</span></li>`).join('')}</ol>
        <button type="button" class="btn primary" data-empezar>Empezar</button>`;
      c.querySelector('[data-empezar]').onclick = () => ir(1);
    }

    function modulo(c, m, i) {
      c.innerHTML = `<p class="lv-rotulo">Concepto ${i + 1} de ${l.modulos.length}</p>
        <h2>${escapa(m.titulo)}</h2>
        <p class="lv-explica">${rico(m.explicacion)}</p>
        <div class="lv-visor" role="group" aria-label="Código y diagrama, paso a paso">
          <div class="lv-codigo">${m.codigo.map((b, k) => `<div class="lv-archivo">${escapa(b.archivo)}</div>
            <ol class="lv-lineas" data-bloque="${k}">${b.texto.split('\n').map((t) => `<li><code>${pinta(t, b.lenguaje) || ' '}</code></li>`).join('')}</ol>`).join('')}
            <div class="lv-archivo">Salida de ejemplo</div>
            <pre class="lv-terminal" tabindex="0" aria-label="Salida de la terminal"></pre></div>
          <div class="lv-lado"></div>
          <div class="lv-mandos">
            <button type="button" class="btn" data-a="antes">Anterior</button>
            <button type="button" class="btn" data-a="play">▶ Reproducir</button>
            <button type="button" class="btn" data-a="luego">Siguiente</button>
            <span class="lv-cuenta"></span>
          </div>
          <p class="lv-paso" aria-live="polite"></p>
        </div>
        <p class="lv-clave"><b>Idea clave</b> ${rico(m.clave)}</p>
        <section class="lv-error"><h3>Error común</h3>${m.error.malo ? `<pre>${escapa(m.error.malo)}</pre>` : ''}<pre class="lv-mensaje">${escapa(m.error.mensaje)}</pre>
          <p><b>Qué pasa:</b> ${rico(m.error.causa)}</p><p><b>Cómo se arregla:</b> ${rico(m.error.solucion)}</p>
          ${m.error.codigo ? `<pre class="lv-arreglo">${escapa(m.error.codigo)}</pre>` : ''}</section>
        <section class="lv-reto"></section>`;
      const visor = c.querySelector('.lv-visor'), terminal = c.querySelector('.lv-terminal');
      const boton = (a) => visor.querySelector(`[data-a="${a}"]`);
      const pintaDibujo = lienzo(c.querySelector('.lv-lado'), m);
      let n = 0;
      function para() { clearTimeout(reloj); reloj = null; boton('play').textContent = '▶ Reproducir'; }
      function paso(k) {
        n = Math.max(0, Math.min(m.pasos.length - 1, k));
        const p = m.pasos[n], activas = [p.linea].flat();
        visor.querySelectorAll('.lv-lineas').forEach((ol, b) => [...ol.children].forEach((li, j) => {
          const activa = b === (p.bloque || 0) && activas.includes(j + 1);
          li.classList.toggle('activa', activa);
          if (activa) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
        }));
        terminal.textContent = m.pasos.slice(0, n + 1).map((x) => x.salida).filter(Boolean).join('\n') || 'Todavía no hay salida.';
        terminal.scrollTop = terminal.scrollHeight;
        pintaDibujo(n);
        visor.querySelector('.lv-paso').innerHTML = rico(p.explicacion);
        visor.querySelector('.lv-cuenta').textContent = `Paso ${n + 1} de ${m.pasos.length}`;
        // aria-disabled y no disabled: al llegar al final, el foco del teclado no se pierde.
        boton('antes').setAttribute('aria-disabled', String(n === 0));
        boton('luego').setAttribute('aria-disabled', String(n === m.pasos.length - 1));
      }
      function sigue() {
        reloj = setTimeout(() => {
          if (!raiz.isConnected || n >= m.pasos.length - 1) { para(); return; }
          paso(n + 1);
          if (n >= m.pasos.length - 1) para(); else sigue();
        }, Math.max(3500, m.pasos[n].explicacion.length * 55));
      }
      boton('antes').onclick = () => { para(); paso(n - 1); };
      boton('luego').onclick = () => { para(); paso(n + 1); };
      boton('play').onclick = () => {
        if (reloj) { para(); return; }
        if (n >= m.pasos.length - 1) paso(0);
        boton('play').textContent = '❚❚ Pausar';
        sigue();
      };
      visor.onkeydown = (e) => {
        if (e.target === terminal || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        e.preventDefault(); para(); paso(n + (e.key === 'ArrowRight' ? 1 : -1));
      };
      paso(0);
      reto(c.querySelector('.lv-reto'), m.reto, m.id);
    }

    // Tab mete 4 espacios e Intro conserva la sangría. Tras Escape, Tab vuelve a mover el foco (teclado).
    function sangria(editor) {
      let libre = false;
      const mete = (t) => { editor.setRangeText(t, editor.selectionStart, editor.selectionEnd, 'end'); };
      editor.onblur = () => { libre = false; };
      editor.onkeydown = (e) => {
        if (e.key === 'Escape') { libre = true; return; }
        if (e.key === 'Tab' && !e.shiftKey && !libre) { e.preventDefault(); mete('    '); }
        if (e.key === 'Enter' && !e.ctrlKey && !e.isComposing) {
          e.preventDefault();
          const linea = editor.value.slice(0, editor.selectionStart).split('\n').at(-1);
          mete('\n' + linea.match(/^ */)[0] + (/:\s*$/.test(linea) ? '    ' : ''));
        }
      };
    }

    function reto(c, r, id) {
      let intentos = 0;
      const lineas = (r.inicial || r.solucion).split('\n').length;
      c.innerHTML = `<h3>${r.tipo === 'arregla' ? 'Reto: arregla lo que escribió la IA' : 'Reto: escríbelo tú'}</h3>
        <p>${rico(r.enunciado)}</p>
        <ul class="lv-lista">${r.pruebas.map((p) => `<li><span aria-hidden="true">○</span> <span class="sr"></span>${rico(p.texto)}</li>`).join('')}</ul>
        <label class="lv-editor"><span class="lv-archivo">${escapa(r.archivo || 'Terminal')}</span>
          <textarea rows="${Math.max(3, lineas + 1)}" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off">${escapa(r.inicial || '')}</textarea></label>
        <div class="lv-botones"><button type="button" class="btn" data-r="ejecutar">▶ Ejecutar</button>
          <button type="button" class="btn primary" data-r="corregir">Corregir</button>
          <button type="button" class="btn lv-pista-btn" data-r="pista">Pista</button>
          <span class="lv-intentos">${r.lenguaje === 'python' ? 'Ejecutar corre tu código y no cuenta como intento.' : 'Ejecutar es una simulación y no cuenta como intento.'}</span></div>
        <p class="lv-pista" hidden></p>
        <div class="lv-resultado" aria-live="polite"><pre class="lv-terminal" hidden></pre><p class="lv-veredicto" hidden></p></div>
        <details class="lv-solucion" hidden><summary>Ver la solución</summary><pre>${escapa(r.solucion)}</pre></details>`;
      const editor = c.querySelector('textarea'), consola = c.querySelector('.lv-resultado pre'), veredicto = c.querySelector('.lv-veredicto');
      const vacio = () => {
        if (editor.value.trim()) return false;
        consola.hidden = false; consola.textContent = 'No has escrito nada todavía.';
        veredicto.hidden = true;
        editor.focus();
        return true;
      };
      const botones = [...c.querySelectorAll('[data-r="ejecutar"], [data-r="corregir"]')];
      // Devuelve null si no se pudo comprobar (sin conexión, demasiadas peticiones): eso no es un intento.
      async function comprueba() {
        if (r.lenguaje !== 'python') return corregir(r, editor.value);
        if (botones[0].getAttribute('aria-disabled') === 'true') return null;
        const codigo = editor.value;
        botones.forEach((b) => b.setAttribute('aria-disabled', 'true'));
        consola.hidden = false; consola.textContent = 'Ejecutando…';
        try { return corregirPython(r, codigo, await op.ejecuta(codigo, llamadasDe(r))); }
        catch (e) { consola.textContent = `No se pudo ejecutar: ${e.message}`; return null; }
        finally { botones.forEach((b) => b.removeAttribute('aria-disabled')); }
      }
      if (r.lenguaje === 'python') sangria(editor);
      c.querySelector('[data-r="ejecutar"]').onclick = async () => {
        if (vacio()) return;
        veredicto.hidden = true;
        const x = await comprueba();
        if (!x) return;
        consola.hidden = false;
        consola.textContent = x.terminal;
      };
      c.querySelector('[data-r="corregir"]').onclick = async () => {
        if (vacio()) return;
        const x = await comprueba();
        if (!x) return;
        intentos += 1;
        c.querySelectorAll('.lv-lista li').forEach((li, i) => {
          li.className = x.pruebas[i] ? 'bien' : 'mal';
          li.children[0].textContent = x.pruebas[i] ? '✓' : '✗';
          li.children[1].textContent = x.pruebas[i] ? 'Cumplido: ' : 'Falta: ';
        });
        consola.hidden = false; consola.textContent = x.terminal;
        veredicto.hidden = false;
        veredicto.className = `lv-veredicto ${x.ok ? 'bien' : 'mal'}`;
        veredicto.innerHTML = x.ok ? `<b>¡Correcto!</b> ${rico(r.logro || 'Ya puedes pasar a la siguiente parte.')}` : `<b>Todavía no.</b> ${rico(x.aviso)}`;
        c.querySelector('.lv-intentos').textContent = `${intentos} ${intentos === 1 ? 'intento' : 'intentos'}`;
        c.querySelector('.lv-solucion').hidden = false;
        if (x.ok) hecho(id);
      };
      c.querySelector('[data-r="pista"]').onclick = () => {
        const p = c.querySelector('.lv-pista');
        p.hidden = false; p.innerHTML = `<b>Pista:</b> ${rico(r.pista)}`;
      };
    }

    function quiz(c) {
      let aciertos = 0, respondidas = 0;
      c.innerHTML = `<h2>Quiz: ${l.quiz.length} preguntas</h2><p class="lv-explica">Elige una respuesta y verás por qué es correcta o no.</p>
        <ol class="lv-quiz">${l.quiz.map((q, i) => `<li><fieldset data-q="${i}"><legend>${i + 1}. ${rico(q.pregunta)}</legend>
          ${q.opciones.map((o, k) => `<button type="button" data-o="${k}">${rico(o.texto)}</button>`).join('')}<p aria-live="polite"></p></fieldset></li>`).join('')}</ol>
        <p class="lv-nota" role="status"></p><button type="button" class="btn" data-otra hidden>Repetir el quiz</button>`;
      c.querySelectorAll('fieldset').forEach((f) => {
        const q = l.quiz[f.dataset.q], botones = [...f.querySelectorAll('button')];
        botones.forEach((b, k) => {
          b.onclick = () => {
            if (f.dataset.lista) return;
            f.dataset.lista = '1';
            const o = q.opciones[k], buena = q.opciones.findIndex((x) => x.ok);
            respondidas += 1; aciertos += o.ok ? 1 : 0;
            botones.forEach((x) => x.setAttribute('aria-disabled', 'true'));
            botones[buena].classList.add('bien');
            if (!o.ok) b.classList.add('mal');
            f.querySelector('p').innerHTML = o.ok ? `<b class="bien">✓ Correcto.</b> ${rico(o.porque)}`
              : `<b class="mal">✗ No es esa.</b> ${rico(o.porque)} La correcta es «${rico(q.opciones[buena].texto)}»: ${rico(q.opciones[buena].porque)}`;
            if (respondidas < l.quiz.length) return;
            hecho('quiz');
            c.querySelector('.lv-nota').textContent = `Acertaste ${aciertos} de ${l.quiz.length}.${aciertos === l.quiz.length ? ' ¡Pleno!' : ' Vuelve al concepto que fallaste y repite el quiz.'}`;
            c.querySelector('[data-otra]').hidden = false;
          };
        });
      });
      c.querySelector('[data-otra]').onclick = () => ir(actual);
    }

    function proyecto(c) {
      const p = l.proyecto;
      if (p.reto) {
        pintaEntrega(c, p, { pinta });
        return reto(c.querySelector('.lv-reto'), p.reto, 'proyecto');
      }
      // Una entrega se hace fuera de Forja: la marca quien la hizo.
      pintaEntrega(c, p, { pinta, hecha: hechos.has('proyecto'), alMarcar: (si) => {
        if (si) hechos.add('proyecto'); else hechos.delete('proyecto');
        op.guarda?.(JSON.stringify({ hechos: [...hechos] }));
        marcador();
      } });
    }

    function hoja(c) {
      const a = avance(l, [...hechos]);
      c.innerHTML = `<h2>Hoja de referencia</h2>
        ${a.hechos === a.total ? `<div class="lv-gancho lv-fin">${op.mascota ? `<span class="lv-mascota" aria-hidden="true">${op.mascota}</span>` : ''}<p><b>¡Lección completa!</b> Llévate la hoja y úsala en tu próximo proyecto.</p></div>` : ''}
        <p class="lv-explica">Se descarga como página web: ábrela en el navegador sin conexión o imprímela.</p>
        <button type="button" class="btn primary" data-hoja>Descargar la hoja</button>
        ${l.modulos.map((m, i) => `<h3>${i + 1}. ${escapa(m.titulo)}</h3><p>${rico(m.clave)}</p><div class="lv-tabla" tabindex="0" role="region" aria-label="Resumen de ${escapa(m.titulo)}">${tablaHoja(m.hoja, l.columna)}</div>`).join('')}`;
      c.querySelector('[data-hoja]').onclick = () => descarga(`${l.archivo || 'hoja-de-referencia'}.html`, hojaHtml(l), 'text/html');
    }

    ir(0, false);
  }

  window.leccionesVisuales ??= {};
  window.LeccionVisual = { montar, piezas, pintaEntrega };
})();
