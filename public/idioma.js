(() => {
  const key = 'forja.idioma';
  let english = false;
  try { english = localStorage.getItem(key) === 'en'; } catch {}
  window.forjaEN = english;
  document.documentElement.lang = english ? 'en' : 'es';
  const pair = { sourceLanguage: 'es', targetLanguage: 'en' };
  const warning = 'Local translation unavailable. Some lessons and controls will remain in Spanish.';
  window.forjaIdioma = async lang => {
    if (!['es', 'en'].includes(lang) || lang === document.documentElement.lang) return;
    if (lang === 'en') {
      try {
        // Start the language pack from the user gesture.
        const translator = await window.Translator.create(pair);
        translator.destroy?.();
      } catch {
        if (!window.confirm(warning + ' Continue?')) {
          const selector = document.querySelector('#idioma-perfil');
          if (selector) selector.value = 'es';
          return;
        }
      }
    }
    try { localStorage.setItem(key, lang); }
    catch { window.alert('No se pudo guardar el idioma. / Could not save language.'); return; }
    window.location.reload();
  };
  if (!english) return;

  const labels = new Map(Object.entries({
    'Inicio':'Home', 'Plan de hoy':"Today's plan", 'Aprender':'Learn', 'Clases':'Lessons',
    'Clases y repaso':'Lessons and review', 'Aventura':'Adventure', 'Jugar':'Play',
    'Juega y programa':'Play and code', 'Inglés':'English', 'Escucha y habla':'Listen and speak',
    'Más':'More', 'Guía':'Guide', 'Cómo estudiar':'How to study', 'Arquitectura':'Architecture',
    'Explora diagramas':'Explore diagrams', 'Trabajo':'Careers', 'Haz entrevistas':'Practice interviews', 'Cultura y orgullo':'Culture and pride', 'Prueba tu código':'Try your code', 'Abrir el editor':'Open the editor', 'Mis notas':'My notes',
    'Niños':'Kids', 'Cuentos y juegos':'Stories and games', 'Notas':'Notes',
    'Mi cuenta':'My account', 'Ajustes':'Settings', 'Mis notas':'My notes',
    'Guía de Forja':'Forja guide', 'Usar en el iPhone':'Use on iPhone', 'Cerrar sesión':'Sign out',
    'Saltar al contenido':'Skip to content', 'Principal':'Main', 'Forja de código, inicio':'Forja home',
    'Entra en Forja':'Sign in to Forja', 'Usuario':'Username', 'Contraseña':'Password',
    'Crea tu cuenta':'Create your account', 'Entrar':'Sign in', 'Crear cuenta':'Create account',
    'Siguiente':'Next', 'Anterior':'Previous', 'Continuar':'Continue', 'Guardar':'Save',
    'Cerrar':'Close', 'Cancelar':'Cancel', 'Volver':'Back', 'Repaso':'Review',
    'Proyectos para tu GitHub':'Projects for your GitHub', 'Ejecutar':'Run', 'Pista':'Hint',
    'Ver solución':'Show solution', 'Comprobar':'Check', 'Idioma':'Language',
    'Mundos':'Worlds', 'Mi día':'My day', 'Mi ruta':'My path', 'Practicar':'Practice', 'Proyectos':'Projects', 'Repasar':'Review',
    'Profesor':'Tutor', 'Apuntes':'Notes', 'Estadísticas':'Stats', 'Menú':'Menu', 'Recursos':'Resources', 'Empresa virtual':'Virtual company',
    'Ingeniería de Software':'Software Engineering', 'Las 7 habilidades':'The 7 skills', 'Pagos y Google':'Payments and Google',
    'Inglés para niños':'English for kids', 'Entrevistas':'Interviews', 'Mapas, llaves y código. Empieza a jugar.':'Maps, keys and code. Start playing.',
    'De A1 a C1, a tu ritmo.':'From A1 to C1, at your pace.', 'Encargos como en una empresa.':'Jobs like in a real company.',
    'Mira cómo viaja un pedido.':'Watch an order travel.', 'Matemáticas y materias.':'Maths and subjects.',
    'Lo que no se aprende con código.':'What code alone does not teach.', 'Cobrar y entrar con Google.':'Get paid and sign in with Google.',
    'Gente, historia, música y rarezas.':'People, history, music and oddities.', 'Cuentos y juegos.':'Stories and games.', 'Ensaya antes de la de verdad.':'Rehearse before the real one.',
    'Enciende tu racha':'Light up your streak', 'Lo de hoy':"Today's steps", 'Empezar':'Start', 'Terminaste lo de hoy':'Done for today',
    'Otras cosas':'Other things',
    'Cuánto me falta':'How far to go', 'Retos por semana':'Challenges per week', 'Programador junior':'Junior developer', 'Inglés C1':'C1 English',
    'Otras metas':'Other goals', 'Nube y Docker':'Cloud and Docker', 'IA y agentes':'AI and agents', 'Frameworks y oficio':'Frameworks and craft', 'Base de ingeniería':'Engineering basics',
    'Programar':'Coding', 'Diseño y estructuras':'Design and structures', 'Terminal y Git':'Terminal and Git', 'Web y APIs':'Web and APIs', 'Proyectos propios':'Your own projects',
    'Meta completa':'Goal complete', 'Se abre al terminar la Parte 1':'Opens when you finish Part 1',
    'Mide los retos de Forja. Un C1 se confirma con un examen oficial, y un empleo, con proyectos y entrevistas.':'It measures Forja challenges. An official exam confirms C1, and projects and interviews confirm a job.',
    'Tu escalera':'Your ladder', 'Videos y juegos':'Videos and games', 'Hecho':'Done',
    '✓ ¡Eso es! Con she, he e it se usa «is».':'✓ That\'s it! Use "is" with she, he and it.',
    '✗ Casi. «am» va con I. Prueba otra.':'✗ Almost. "am" goes with I. Try another.',
    '✗ Casi. «are» va con you, we y they. Prueba otra.':'✗ Almost. "are" goes with you, we and they. Try another.',
    'Español':'Español', 'English':'English', 'Forja':'Forja'
  }));
  const ignore = 'script,style,pre,code,textarea,svg,[contenteditable],#user,[translate=no],[lang=en]:not(html),[data-en]';
  const translated = new WeakMap();
  const cache = new Map();
  let engine;
  async function render(node, attr = '') {
    const read = () => attr ? node.getAttribute(attr) : node.data;
    const raw = read();
    const text = raw?.trim();
    if (!text || !/[a-záéíóúñ]/i.test(text) || translated.get(node)?.[attr] === raw) return;
    let result = labels.get(text);
    if (!result && engine) {
      if (!cache.has(text)) {
        if (cache.size >= 1000) cache.delete(cache.keys().next().value);
        cache.set(text, engine.translate(text).catch(() => null));
      }
      result = await cache.get(text);
    }
    if (!result || !node.isConnected || read() !== raw) return;
    const value = raw.replace(text, () => result);
    if (value === raw) return;
    translated.set(node, {...translated.get(node), [attr]: value});
    if (attr) node.setAttribute(attr, value);
    else node.data = value;
  }
  function visit(node) {
    if (node.nodeType === 3) {
      if (node.parentElement && !node.parentElement.closest(ignore)) render(node);
    } else if (node.nodeType === 1 && !node.closest?.(ignore)) {
      for (const attr of ['placeholder','aria-label','title','alt']) render(node, attr);
      for (const child of node.childNodes) visit(child);
    }
  }
  async function start() {
    if (typeof fetch === 'function') {
      try {
        const data = await (await fetch('/arquitectura-en.json')).json();
        for (const [es, en] of Object.entries(data)) labels.set(es, en);
      } catch { /* Use the local translator when offline. */ }
    }
    try {
      if (await window.Translator?.availability(pair) === 'available') {
        engine = await window.Translator.create(pair);
      }
    } catch { /* Keep the built-in labels available. */ }
    visit(document.body);
    new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'childList') record.addedNodes.forEach(visit);
        else if (record.type === 'attributes') {
          if (!record.target.closest(ignore)) render(record.target, record.attributeName);
        } else visit(record.target);
      }
    }).observe(document.body, {subtree:true, childList:true, characterData:true,
      attributeFilter:['placeholder','aria-label','title','alt']});
  }
  start();
})();
