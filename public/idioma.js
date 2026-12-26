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
    'Explora diagramas':'Explore diagrams', 'Trabajo':'Careers', 'Haz entrevistas':'Practice interviews',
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
