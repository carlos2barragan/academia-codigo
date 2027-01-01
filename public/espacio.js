(() => {
  'use strict';

  const memory = new Map();
  function storeFor(user, storage, warn = () => {}) {
    const prefix = 'forja:personal:' + encodeURIComponent(user) + ':';
    function read(key, fallback) {
      const full = prefix + key;
      if (memory.has(full)) return memory.get(full);
      try { return JSON.parse(storage.getItem(full) ?? 'null') ?? fallback; }
      catch { return fallback; }
    }
    function write(key, value) {
      const full = prefix + key;
      try {
        storage.setItem(full, JSON.stringify(value));
        memory.delete(full);
      } catch {
        memory.set(full, value);
        warn('Sin espacio local. Los últimos cambios solo durarán esta sesión.');
      }
    }
    function record(event) {
      const {kind,id,concept,title,ok,help,seconds,error,score,method,topic} = event;
      const entry = {at: Date.now(),kind,id,concept,title,ok:!!ok,help:!!help,
        seconds:Math.max(0, Math.round(seconds || 0)),error:String(error || '').slice(0,100),score,method,topic};
      write('events', [...read('events',[]), entry].slice(-3000));
    }
    return {read,write,record};
  }

  function summarize(events) {
    const solved = new Set();
    const assisted = new Set(); // repeating a challenge solved with help does not make it independent
    for (const e of events) {
      if (e.kind !== 'challenge' || !e.ok) continue;
      if (e.help) assisted.add(e.id);
      else if (!assisted.has(e.id)) solved.add(e.id);
    }
    return { solo: solved.size, projects: new Set(events.filter(e => e.kind === 'project' && e.ok).map(e => e.id)).size };
  }

  // Shared on this browser only. Neither account names nor evidence are copied.
  function leaderboard(storage) {
    const prefix = 'forja:ranking:';
    return {
      list() {
        const scores = [];
        for (let i=0; i<storage.length; i++) {
          const key = storage.key(i);
          if (!key?.startsWith(prefix)) continue;
          try {
            const {alias,solo} = JSON.parse(storage.getItem(key));
            if (typeof alias === 'string' && Number.isInteger(solo) && solo>=0) scores.push({alias,solo});
          } catch { /* Ignore an incomplete local entry. */ }
        }
        return scores.sort((a,b)=>b.solo-a.solo);
      },
      share(scope,alias,solo,id) {
        const key = scope.read('rankId',null) || id;
        scope.write('rankId',key);
        storage.setItem(prefix+key, JSON.stringify({alias,solo}));
      },
      remove(scope) {
        const id = scope.read('rankId',null);
        if (id) storage.removeItem(prefix+id);
        scope.write('rankId',null);
      }
    };
  }

  const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  function search(rows, query) {
    const words = normalize(query.trim()).split(/\s+/);
    return rows.filter(row => {
      const haystack = normalize(row.title + ' ' + (row.text || ''));
      return words.every(w => haystack.includes(w));
    });
  }
  function diagnosis(message) {
    if (!message) return '';
    const matches = String(message).match(/\b[A-Za-z]+Error\b/g);
    return matches?.at(-1) || 'Resultado incorrecto';
  }

  const examRoutes = new Set(['practicar','reto','nivel','dia','ruta','jefe','examen','error']);
  const canVisit = (route, mode) => mode !== 'examen' || examRoutes.has(route);
  if (typeof module !== 'undefined') {
    module.exports = {storeFor,search,diagnosis,canVisit,summarize,leaderboard};
    return;
  }

  const destinations = [
    ['dia','Mi día','M3 10 12 3l9 7v11h-6v-7H9v7H3Z'],
    ['ruta','Mi ruta','M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16'],
    ['aprender','Aprender','M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14'],
    ['practicar','Practicar','m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16'],
    ['proyectos','Proyectos','M2 6h8l2 2h10v12H2ZM2 6V4h7l2 2'],
    ['repasos','Repasar','M3 12a9 9 0 1 0 3-7L3 8m0-5v5h5m4 0v5l3 2'],
    ['profesor','Profesor','M2 9l10-5 10 5-10 5Zm4 2v6q6 4 12 0v-6m4-2v7'],
    ['aventura','Aventura','M8 6h8q4 0 5 7t-4 5l-3-3h-4l-3 3q-5 4-4-5t5-7ZM6 11h4m-2-2v4m8-2h1'],
    ['studio','Empresa virtual','M3 7h18v14H3ZM8 7V3h8v4M3 12h18m-10 0v2h2v-2'],
    ['arquitectura','Arquitectura','M9 2h6v6H9ZM2 16h6v6H2Zm14 0h6v6h-6ZM12 8v4m-7 4v-4h14v4'],
    ['ingenieria','Ingeniería de Software','M18 7V4H6l7 8-7 8h12v-3'],
    ['habilidades','Las 7 habilidades','M12 3l2.6 5.6 6 .7-4.4 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.4 9.3l6-.7Z'],
    ['pagos','Pagos y Google','M2 5h20v14H2ZM2 10h20M6 15h5'],
    ['ingles','Inglés','M3 5h18v13H10l-5 4v-4H3ZM7 10h10m-10 4h6'],
    ['ninos','Inglés para niños','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM8 14q4 4 8 0M9 9v1m6-1v1'],
    ['trabajo','Entrevistas','M5 21v-3q0-4 7-4t7 4v3M8 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0'],
    ['colombia','Colombia','M2 20 8 9l4 6 4-8 6 13ZM15 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0'],
    ['mundos','Mundos','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3q-8 9 0 18 8-9 0-18'],
    ['apuntes','Apuntes','M4 3h16v12l-6 6H4ZM14 21v-6h6M8 8h8M8 12h5'],
    ['estadisticas','Estadísticas','M4 3v18h17M9 16v-5m5 5V5m5 11V8'],
    ['recursos','Recursos','M10 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm5 12 6 6M7 10h6m-3-3v6'],
    ['ajustes','Ajustes','M3 6h6m4 0h8M3 18h10m4 0h4M9 4h4v4H9Zm4 12h4v4h-4Z']
  ];
  // El menú enseña solo estas; las demás se abren desde Mundos, Aprender (Recursos) o la cuenta (Ajustes).
  const railIds = ['dia','ruta','aprender','practicar','proyectos','repasos','profesor','mundos','apuntes','estadisticas'];
  const extra = [
    ['lista','Listo para aplicar'],['publicar','Antes de publicar una página'],['editor','Editor de código'],['simulador','Simulador de código'],['laboratorio','Laboratorio de errores'],['nivel','Prueba de nivel'],
    ['portafolio','Portafolio'],['sistemas','Simulador de sistemas'],['tecnico','Inglés técnico'],
    ['guia','Guía de estudio'],['iphone','Usar en el iPhone'],['logros','Árbol de habilidades']
  ];
  const names = Object.fromEntries([...destinations,...extra,['clasificacion','Clasificación local']]);
  const goals = {juego:'Videojuegos',ia:'Inteligencia artificial',web:'Aplicaciones web',movil:'Aplicaciones móviles',
    escritorio:'Escritorio',datos:'Análisis de datos',auto:'Automatizaciones',empleo:'Mi primer empleo'};
  // Cada meta usa el dibujo de una sección, por su nombre: así añadir una al menú no los cambia.
  const iconoDe = {juego:'aventura',ia:'profesor',web:'practicar',movil:'trabajo',
    escritorio:'proyectos',datos:'estadisticas',auto:'repasos',empleo:'studio'};
  const icon = d => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + d + '"/></svg>';
  const byId = id => document.getElementById(id);
  const rail = document.createElement('aside');
  rail.id = 'forja-menu';
  rail.hidden = true;
  rail.innerHTML = `<nav aria-label="Secciones">${destinations.filter(([id]) => railIds.includes(id)).map(([id,title,path]) =>
    (['mundos','apuntes'].includes(id) ? '<hr>' : '') +
    (id === 'apuntes'
      ? `<button data-section="${id}">${icon(path)}<span>${title}</span></button>`
      : `<a data-section="${id}" href="#/${id}">${icon(path)}<span>${title}</span></a>`)).join('')}</nav>
    <div class="kids-links"><a href="#/ninos">Mi mapa</a><a href="#/aventura">Jugar con código</a><a href="#/dia" data-exit>Volver a Forja</a></div>`;
  document.body.append(rail);
  // En el móvil, lo de cada día queda al alcance del pulgar.
  const barraIds = ['dia','aprender','practicar','mundos'];
  const barra = document.createElement('nav');
  barra.id = 'fp-barra';
  barra.hidden = true;
  barra.setAttribute('aria-label','Accesos rápidos');
  barra.innerHTML = destinations.filter(([id]) => barraIds.includes(id))
    .map(([id,title,path]) => `<a data-section="${id}" href="#/${id}">${icon(path)}${title}</a>`).join('')
    + `<button type="button" id="fp-menu" aria-expanded="false" aria-controls="forja-menu">${icon('M3 6h18M3 12h18M3 18h18')}Menú</button>`;
  document.body.append(barra);
  const tools = document.createElement('div');
  tools.id = 'fp-tools';
  tools.hidden = true;
  tools.innerHTML = `<button aria-label="Menú" aria-expanded="false" aria-controls="forja-menu" id="fp-open">${icon('M3 6h18M3 12h18M3 18h18')}</button>
    <button id="fp-search" title="Buscar (Ctrl + K)">${icon('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6')}<span>Buscar</span><kbd>Ctrl K</kbd></button>
    <select aria-label="Modo de práctica" id="fp-mode"><option value="libre">Libre</option><option value="entrenamiento">Entrenamiento</option><option value="examen">Examen</option></select>
    <button id="fp-focus" aria-label="Concentración" aria-pressed="false" title="Concentración (Alt + F)">${icon('M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6')}</button>`;
  document.querySelector('header.top').append(tools);
  const finder = document.createElement('dialog');
  finder.id = 'fp-finder';
  finder.innerHTML = `<form method="dialog"><label for="fp-query">Buscar en Forja</label><button aria-label="Cerrar">×</button></form>
    <input id="fp-query" autofocus type="search" placeholder="Clases, retos y herramientas"><div id="fp-results"></div>`;
  document.body.append(finder);
  const settings = document.createElement('fieldset');
  settings.id = 'fp-options';
  settings.innerHTML = `<legend>Mi espacio</legend>
    <label><input type="checkbox" id="fp-calm"> Ocultar experiencia, racha y juegos</label>
    <label>Modo de práctica<select id="fp-modo-ajustes"><option value="libre">Libre</option><option value="entrenamiento">Entrenamiento</option><option value="examen">Examen</option></select></label>
    <label>Avatar<select id="fp-avatar"><option value="">Inicial</option><option>🔥</option><option>🦉</option><option>🐢</option><option>🚀</option></select></label>
    <p>Ctrl + K para buscar · Alt + F para concentrarte · Alt + M para el menú</p>
    <a href="#/ninos" data-kids>Entrar a Forja Kids</a> · <a href="#/guia">Guía</a> · <a href="#/iphone">iPhone</a>`;
  byId('ajustes-perfil').querySelector('.opciones-perfil').append(settings);
  let ctx, cleanup, searchRows = [], generation = 0;
  const collapsed = () => matchMedia('(max-width: 980px)').matches;
  function menu(open) {
    document.body.classList.toggle('fp-open',open);
    for (const id of ['fp-open','fp-menu']) byId(id).setAttribute('aria-expanded',String(open));
    rail.inert = collapsed() && !open;
  }
  function toggleMenu() {
    menu(!document.body.classList.contains('fp-open'));
    if (!rail.inert) rail.querySelector('a:not([hidden])')?.focus();
  }
  function focusMode(on) {
    document.body.classList.toggle('fp-focus',on);
    byId('fp-focus').setAttribute('aria-pressed',String(on));
    if (on) document.documentElement.requestFullscreen?.().catch(() => {});
    else if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }
  function identity() {
    document.body.classList.toggle('fp-calm',ctx.read('calm',false));
    byId('fp-calm').checked = ctx.read('calm',false);
    byId('fp-avatar').value = ctx.read('avatar','');
    document.querySelector('.avatar-forja').textContent = byId('fp-avatar').value || Array.from(ctx.state.usuario)[0].toUpperCase();
  }
  byId('fp-avatar').onchange = () => { ctx.write('avatar',byId('fp-avatar').value); identity(); };
  byId('fp-calm').onchange = () => { ctx.write('calm',byId('fp-calm').checked); identity(); };
  byId('fp-open').onclick = byId('fp-menu').onclick = toggleMenu;
  barra.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  byId('fp-focus').onclick = () => focusMode(!document.body.classList.contains('fp-focus'));
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && document.body.classList.contains('fp-focus')) focusMode(false);
  });
  window.addEventListener('resize', () => menu(false));
  function command(id) {
    menu(false);
    finder.close();
    if (id === 'apuntes' && ctx.mode !== 'examen') byId('abrir-notas').click();
  }
  rail.onclick = e => {
    const target = e.target.closest('[data-section],[data-exit]');
    if (target?.matches('button')) command(target.dataset.section);
    menu(false);
  };
  byId('fp-mode').onchange = byId('fp-modo-ajustes').onchange = e => {
    ctx.write('mode', e.target.value);
    if (e.target.value === 'examen' && byId('abrir-notas').getAttribute('aria-expanded') === 'true') byId('abrir-notas').click();
    location.reload();
  };
  function renderSearch() {
    const hits = search(searchRows,byId('fp-query').value).slice(0,35);
    byId('fp-results').innerHTML = hits.map(r => `<a href="#/${ctx.esc(r.path)}"><small>${ctx.esc(r.group)}</small>${ctx.esc(r.title)}</a>`).join('') || '<p>No hay coincidencias.</p>';
  }
  async function find() {
    if (!ctx || finder.open || document.querySelector('dialog[open]')) return;
    const current = ctx;
    byId('fp-query').value = '';
    searchRows = Object.entries(names).filter(([id]) => !['apuntes','ajustes'].includes(id) && canVisit(id,ctx.mode))
      .map(([path,title]) => ({path,title,group:'Sección'}));
    for (const t of ctx.state.tracks) for (const c of t.challenges) {
      searchRows.push({path:'reto/'+c.id,title:c.title,text:t.name,group:'Reto · '+t.name});
    }
    renderSearch();
    finder.showModal();
    if (ctx.mode === 'examen') return;
    try {
      const data = await ctx.api('/api/lessons');
      if (ctx !== current || !finder.open) return;
      for (const l of data.lecciones) searchRows.push({path:'leccion/'+l.id,title:l.titulo,text:l.resumen,group:'Clase'});
      renderSearch();
    } catch { current.toast('No se pudieron cargar las clases.'); }
  }
  byId('fp-search').onclick = find;
  byId('fp-query').oninput = renderSearch;
  byId('fp-query').onkeydown = e => { if (e.key === 'Enter') byId('fp-results').querySelector('a')?.click(); };
  byId('fp-results').onclick = e => { if (e.target.closest('a')) finder.close(); };
  document.addEventListener('keydown', e => {
    if (!ctx || document.body.classList.contains('sin-sesion')) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); find(); }
    if (e.altKey && e.key.toLowerCase() === 'f') { e.preventDefault(); byId('fp-focus').click(); }
    if (e.altKey && e.key.toLowerCase() === 'm') { e.preventDefault(); toggleMenu(); }
    if (e.key === 'Escape') { menu(false); if (document.body.classList.contains('fp-focus')) focusMode(false); }
  });

  function onboarding(c) {
    c.main.innerHTML = `<section class="fp-welcome"><div class="fp-kicker">Mi primer proyecto</div>
      <h1>¿Qué quieres construir, ${c.esc(c.state.usuario)}?</h1>
      <p>Elige una meta para orientar las prácticas. Puedes cambiarla después en Proyectos.</p>
      <div class="fp-goals">${Object.entries(goals).map(([id,title]) =>
        `<button data-goal="${id}">${icon(destinations.find(([d]) => d === iconoDe[id])[2])}${title}</button>`).join('')}</div>
      <a href="#/nivel">Prefiero empezar con una prueba de nivel</a></section>`;
    c.main.querySelectorAll('[data-goal]').forEach(button => button.onclick = () => {
      c.write('goal',button.dataset.goal);
      location.hash = '#/proyectos';
    });
  }
  function ranking(c, storage) {
    const {main,esc,read} = c;
    const board = leaderboard(storage);
    const {solo} = summarize(read('events',[]));
    main.innerHTML = `<section class="fp-practice"><h1>Clasificación local</h1>
      <p>Has resuelto ${solo} retos distintos sin ayudas registradas. Comparte solo tu apodo y ese total con otras cuentas de este navegador. La tabla se actualiza cuando tú lo decides.</p>
      <form class="fp-actions"><label>Apodo <input required maxlength="24" name="alias" autocomplete="off"></label>
      <button class="btn primary">Compartir mi puntuación</button>
      ${read('rankId',null)?'<button type="button" class="btn" id="fp-remove">Retirarme</button>':''}</form>
      <ol>${board.list().map(p=>`<li>${esc(p.alias)} · ${p.solo} retos</li>`).join('')}</ol>
      <a href="#/logros">Mis logros</a></section>`;
    main.querySelector('form').onsubmit = e => {
      e.preventDefault();
      const alias = e.target.elements.alias.value.trim();
      if (!alias) return;
      try {
        const id = crypto.getRandomValues(new Uint32Array(4)).join('-');
        board.share(c,alias,solo,id);
        ranking(c,storage);
      } catch { c.toast('No se pudo guardar la puntuación en este navegador.'); }
    };
    if (byId('fp-remove')) byId('fp-remove').onclick = () => { board.remove(c); ranking(c,storage); };
  }

  function practice(c) {
    const {main,state,esc} = c;
    main.innerHTML = `<section class="fp-practice"><h1>Practicar</h1>
      <p>Elige un ejercicio por su tema. Para avanzar, demuestra lo que sabes con una entrega.</p>
      ${c.mode !== 'examen' ? '<div class="fp-actions"><a class="btn primary" href="#/editor">Abrir el editor</a><a class="btn" href="#/simulador">Simular código</a><a class="btn" href="#/laboratorio">Laboratorio de errores</a><a class="btn" href="#/tecnico">Inglés técnico</a></div>' : ''}
      <p>Los temas avanzados son prácticas de diseño y operación. La experiencia profesional se adquiere también en proyectos reales.</p>
      ${state.tracks.map(t=>`<details class="fp-track"><summary>${esc(t.name)} <small>${t.challenges.filter(x=>x.status==='done').length} / ${t.challenges.length}</small></summary>
        <p>${esc(t.blurb)}</p>${t.challenges.map((x,i)=>`<a href="#/reto/${esc(x.id)}">${esc(x.title)}
          <small>${x.status==='done'? x.best+'/10':x.status==='locked'?'Antes se recomienda '+esc(t.challenges[i-1]?.title || 'Fundamentos'):'Practicar'}</small></a>`).join('')}</details>`).join('')}</section>`;
    for (const [i,d] of [...main.querySelectorAll('details')].entries()) {
      d.open = c.read('track',0) === i;
      d.ontoggle = () => { if (d.open) c.write('track',i); };
    }
  }
  function resume(c) {
    if (c.route !== 'dia') return;
    const saved = c.read('resume',null);
    if (saved && /^[\w/-]+$/.test(saved.hash) && canVisit(saved.hash.split('/')[0],c.mode)) {
      const link = document.createElement('a');
      link.className = 'fp-resume';
      link.href = '#/' + saved.hash;
      link.textContent = 'Continuar · ' + saved.title;
      (c.main.querySelector('[data-mas]') || c.main).append(link);
    }
  }
  function archive(c) {
    if (!c || ['dia','mundos','ninos','error'].includes(c.route) || c.main.querySelector('.no-existe')) return;
    c.write('resume',{hash:c.hash,title:c.main.querySelector('h1')?.textContent || names[c.route] || 'Actividad',
      top:Math.round(scrollY), cursor:byId('code')?.selectionStart});
  }
  window.addEventListener('pagehide',()=>archive(ctx));
  function close() {
    if (typeof cleanup === 'function') cleanup();
    cleanup = undefined;
    if (finder.open) finder.close();
    menu(false);
  }
  function leave() {
    close();
    ctx = null;
    generation++;
    tools.hidden = rail.hidden = barra.hidden = true;
    document.body.classList.remove('fp-active','fp-calm','fp-kids','fp-focus','fp-exam');
    byId('fp-results').replaceChildren();
  }
  const modules = {
    ForjaLab:['simulador','laboratorio'],
    ForjaProyectos:['proyectos','studio','portafolio'],
    ForjaProfesor:['profesor','estadisticas','repasos'],
    ForjaSistemas:['sistemas'],
    ForjaRuta:['dia','ruta','nivel','logros','jefe','examen'],
    ForjaTecnico:['tecnico'],
    ForjaLista:['lista'],
    ForjaRecursos:['recursos'],
    ForjaPublicar:['publicar'],
    ForjaMundos:['mundos']
  };
  async function enter(hash,base) {
    archive(ctx);
    close();
    const current = ++generation;
    let storage;
    try { storage = localStorage; } catch {}
    const scope = storeFor(base.state.usuario,storage,base.toast);
    let [route,...parts] = hash.split('/');
    route ||= 'dia';
    const mode = scope.read('mode','entrenamiento');
    if (!canVisit(route,mode)) {route='practicar';parts=[];}
    ctx = {...base,...scope,route,parts,hash: [route,...parts].join('/'),mode};
    const c = ctx;
    tools.hidden = rail.hidden = barra.hidden = false;
    document.body.classList.add('fp-active');
    const kids = route === 'ninos' || (route === 'aventura' && c.read('kids',false));
    c.write('kids',kids);
    document.body.classList.toggle('fp-kids',kids);
    document.body.classList.toggle('fp-exam',mode==='examen');
    byId('fp-mode').value = byId('fp-modo-ajustes').value = mode;
    identity();
    const selected = {leccion:'aprender',reto:'practicar',aprende:'practicar',practica:'practicar',
      laboratorio:'practicar',simulador:'practicar',editor:'practicar',colombia:'mundos',repasar:'repasos',recursos:'aprender',aventura:'mundos',studio:'mundos',
      arquitectura:'mundos',sistemas:'mundos',ingenieria:'mundos',habilidades:'mundos',pagos:'mundos',ingles:'mundos',tecnico:'mundos',trabajo:'mundos',
      portafolio:'proyectos',logros:'ruta',nivel:'ruta',jefe:'ruta',lista:'ruta',publicar:'aprender'}[route] || route;
    for(const item of document.querySelectorAll('#forja-menu [data-section], #fp-barra [data-section]')) {
      if (item.dataset.section === selected) item.setAttribute('aria-current','page');
      else item.removeAttribute('aria-current');
      item.hidden = !canVisit(item.dataset.section,mode);
    }
    // Mientras lees o resuelves algo, nada te invita a irte a otra parte.
    if (mode === 'examen' || kids || ['dia','leccion','repasar','reto','aprende','practica','recursos','publicar'].includes(route)) window.ocultarAviso();
    else window.avisoDeHoy(c.state);
    const key = Object.keys(modules).find(k=>modules[k].includes(route));
    if (!['practicar','clasificacion'].includes(route) && !key) return false;
    c.nav('none');
    document.title = (names[route] || 'Prueba') + ' · Forja';
    if (route==='dia' && !c.read('goal','') && mode!=='examen') onboarding(c);
    else if (route==='practicar') practice(c);
    else if (route==='clasificacion') {
      if (storage) ranking(c,storage);
      else c.main.textContent = 'Activa el almacenamiento local para participar.';
    }
    else {
      const result = await window[key](c);
      if (current !== generation) {
        if (typeof result === 'function') result();
        return true;
      }
      cleanup = result;
    }
    resume(c);
    return true;
  }
  function after() {
    if (!ctx) return;
    const c = ctx;
    if (c.route === 'leccion' && c.main.querySelector('.lesson')) {
      window.ForjaGlosario(c,c.main.querySelector('.lesson'));
    }
    const links = {arquitectura:['sistemas','Comprar un café · Simulador de sistemas'],ingles:['tecnico','Practicar inglés técnico'],
      leccion:['tecnico','Vocabulario técnico y pronunciación']};
    const pair = links[c.route];
    if (pair && !c.main.querySelector('.fp-link')) {
      const a = document.createElement('a');
      a.href = '#/'+pair[0]; a.className = 'btn fp-link'; a.textContent = pair[1];
      const extras = c.main.querySelector('.lesson > .extras, .en-extras');
      if (extras) extras.append(a); else c.main.querySelector('h1')?.after(a);
    }
    const saved = c.read('resume',null);
    if (saved?.hash === c.hash) requestAnimationFrame(() => {
      if (ctx !== c) return;
      if (saved.cursor != null) byId('code')?.setSelectionRange(saved.cursor,saved.cursor);
      window.scrollTo(0,saved.top);
    });
  }
  window.ForjaEspacio = {secciones:destinations,enter,after,leave,diagnosis,current:()=>ctx};
})();

