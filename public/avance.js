// Cuánto falta para cada meta (arriba de Estadísticas). Cuenta retos aprobados, los mismos que guarda el servidor.
'use strict';

(() => {
  // Cada ruta de retos pertenece a una sola meta. El inglés se reparte por niveles, no por rutas.
  const METAS = [
    { id: 'junior', titulo: 'Programador junior', areas: [
      ['Programar', ['pybase', 'logica', 'python']],
      ['Diseño y estructuras', ['estructuras', 'diseno']],
      ['Terminal y Git', ['terminal', 'git']],
      ['Bases de datos', ['sql']],
      ['Web y APIs', ['web', 'front', 'backend']],
      ['Proyectos propios', ['proyectos']],
    ] },
    { id: 'c1', titulo: 'Inglés C1' },
    { id: 'nube', titulo: 'Nube y Docker', areas: [['Nube', ['docker', 'cloud', 'k8s', 'terraform', 'infra']]] },
    { id: 'ia', titulo: 'IA y agentes', areas: [['IA', ['iabase', 'agentes']]] },
    { id: 'oficio', titulo: 'Frameworks y oficio', areas: [['Oficio', ['java', 'wp', 'fw', 'net', 'oficio', 'pagos', 'seguro', 'revisa']]] },
    { id: 'arquitectura', titulo: 'Arquitectura', areas: [['Arquitectura', ['arq', 'antojo']]] },
    { id: 'base', titulo: 'Base de ingeniería', areas: [['Base', ['discretas', 'algoritmos', 'computador', 'matematicas', 'basesredes', 'requisitos']]] },
    { id: 'senior', titulo: 'Senior', areas: [['Senior', ['prod', 'sys', 'datos', 'ops', 'ia', 'lider']]] },
  ];
  const RITMOS = [3, 5, 10];

  const hecho = (r) => r.status === 'done';
  const contar = (nombre, retos) => ({ nombre, hechos: retos.filter(hecho).length, total: retos.length });

  // `niveles` es el camino de inglés (camino-ingles.js).
  function metas(tracks, niveles) {
    return METAS.map(({ id, titulo, areas }) => {
      const partes = id === 'c1'
        ? niveles.map((n) => ({ nombre: n.nivel, retos: n.retos }))
        : areas.map(([nombre, ids]) => ({ nombre, retos: ids.flatMap((t) => tracks.find((x) => x.id === t)?.challenges || []) }));
      const retos = partes.flatMap((p) => p.retos);
      const { hechos, total } = contar('', retos);
      return {
        id, titulo, hechos, total, faltan: total - hechos,
        // Hacia abajo: 100 solo cuando no queda ninguno.
        porcentaje: total ? Math.floor((hechos / total) * 100) : 0,
        partes: partes.map((p) => contar(p.nombre, p.retos)),
        sigue: retos.find((r) => !hecho(r) && r.status !== 'locked') || null,
      };
    });
  }

  const semanas = (faltan, ritmo) => Math.ceil(faltan / ritmo);
  const plazo = (faltan, ritmo) => {
    const s = semanas(faltan, ritmo);
    return !s ? 'Meta completa' : s === 1 ? 'Cerca de 1 semana' : `Cerca de ${s} semanas`;
  };
  const quedan = (n) => (n === 0 ? 'Completado' : n === 1 ? 'Falta 1 reto' : `Faltan ${n} retos`);
  const barra = (p, nombre) => `<progress max="${p.total}" value="${p.hechos}" aria-label="${nombre}"></progress>`;
  const ritmoValido = (r) => (RITMOS.includes(r) ? r : 5);

  function pintar(lista, ritmo, esc, llama = '') {
    const grandes = lista.filter((m) => ['junior', 'c1'].includes(m.id));
    const resto = lista.filter((m) => !grandes.includes(m));
    const destino = (m) => `#/${m.id === 'c1' ? 'aprende' : 'reto'}/${m.sigue.id}`;
    return `<section class="av" aria-labelledby="av-titulo"><h2 id="av-titulo">Cuánto me falta</h2>
      <div class="av-ritmo" role="group" aria-label="Retos por semana"><span>Retos por semana</span>${RITMOS.map((r) => `<button type="button" data-ritmo="${r}" aria-pressed="${r === ritmo}">${r}</button>`).join('')}</div>
      <div class="av-grandes">${grandes.map((m) => `<article class="av-meta av-${m.id}">
        <div class="av-cab"><h3>${m.titulo}</h3><span class="av-llama" style="--t:${(0.45 + m.porcentaje * 0.0055).toFixed(2)}">${llama}</span></div>
        <p class="av-num">${m.porcentaje}<small> %</small></p>
        <p><strong>${quedan(m.faltan)}</strong><br>${plazo(m.faltan, ritmo)}</p>
        <ul>${m.partes.map((p) => `<li><span>${p.nombre}</span><small>${p.hechos} de ${p.total}</small>${barra(p, p.nombre)}</li>`).join('')}</ul>
        ${m.sigue ? `<a class="btn" href="${destino(m)}">Seguir: ${esc(m.sigue.title)}</a>` : ''}</article>`).join('')}</div>
      <h3>Otras metas</h3>
      <ul class="av-resto">${resto.map((m) => `<li><b>${m.sigue ? `<a href="${destino(m)}">${m.titulo}</a>` : m.titulo}</b><small>${m.hechos} de ${m.total}</small>${barra(m, m.titulo)}
        <span>${!m.sigue && m.faltan ? 'Se abre al terminar la Parte 1' : plazo(m.faltan, ritmo)}</span></li>`).join('')}</ul>
      <p class="av-nota">Mide los retos de Forja. Un C1 se confirma con un examen oficial, y un empleo, con proyectos y entrevistas.</p></section>`;
  }

  // Dibuja en `caja` y vuelve a dibujar al cambiar el ritmo, que se recuerda en este navegador.
  function montar(caja, ctx) {
    const lista = metas(ctx.state.tracks, window.ForjaNivelesIngles(ctx.state.tracks));
    const dibujar = () => {
      caja.innerHTML = pintar(lista, ritmoValido(ctx.read('ritmo', 5)), ctx.esc, window.chispa?.(true));
      for (const b of caja.querySelectorAll('[data-ritmo]')) b.onclick = () => {
        ctx.write('ritmo', Number(b.dataset.ritmo));
        dibujar();
        caja.querySelector('[aria-pressed="true"]').focus();
      };
    };
    dibujar();
  }

  if (typeof module !== 'undefined') module.exports = { METAS, metas, semanas, plazo, ritmoValido, pintar };
  else window.ForjaAvance = montar;
})();
