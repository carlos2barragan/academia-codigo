'use strict';

const ForjaTutor = (() => {
  function plan(pending, result, pass) {
    if (result?.runError) return 'Antes de ejecutar de nuevo, revisa la línea del primer error.';
    if (pending.length) return 'Trabaja en este paso: ' + pending[0];
    if (result?.tests?.some(test => !test.ok)) return 'Compara lo esperado y lo obtenido en la primera prueba que falló.';
    if (result?.score >= pass) return 'Prueba una variante del reto y predice el resultado antes de ejecutarla.';
    if (result) return 'Elige un punto de «Qué mejorar» y corrige solo eso.';
    return 'Prueba un caso sencillo a mano y luego corrige tu respuesta.';
  }

  function link({title, brief}, step, mode) {
    const summary = Array.from(brief).slice(0, 700).join('');
    const draft = ['/forja ' + mode, title, step, summary + (summary === brief ? '' : '…')].join('\n');
    return 'http://127.0.0.1:7860/#' + new URLSearchParams({forja: draft});
  }

  function mount(root, challenge) {
    const mode = root.querySelector('select');
    const output = root.querySelector('p');
    const action = root.querySelector('a');
    const preview = root.querySelector('pre');
    function refresh() {
      const url = link(challenge, output.textContent, mode.value);
      action.href = url;
      preview.textContent = new URLSearchParams(new URL(url).hash.slice(1)).get('forja');
    }
    mode.addEventListener('change', refresh);
    return (pending, result, pass) => {
      const next = plan(pending, result, pass);
      if (next === output.textContent) return;
      output.textContent = next;
      refresh();
    };
  }
  return { plan, link, mount };
})();
if (typeof module !== 'undefined') module.exports = ForjaTutor;