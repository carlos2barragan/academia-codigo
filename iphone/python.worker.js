// Python dentro del iPhone (Pyodide), en un hilo aparte. Hace lo mismo que jaula_python.py en el ordenador: ejecuta el
// código del estudiante y después cada check("nombre", lambda: ...) de las pruebas. Cada ejecución usa un hilo nuevo:
// si hay un bucle infinito, la app cierra el hilo; y nada de lo que cambie un ejercicio llega al siguiente.
import { loadPyodide } from './pyodide.mjs';

const MAX_SALIDA = 2_000_000;

const GUION = `
import ast, asyncio, asyncio.base_events, builtins, json, os, time, traceback

# El navegador no tiene sockets: este bucle de asyncio solo ejecuta tareas y espera con sleep, que es lo que piden los retos.
class _SinRed:
    def select(self, espera=None):
        if espera:
            time.sleep(espera)
        return []
    def close(self): pass
class _Bucle(asyncio.base_events.BaseEventLoop):
    def __init__(self):
        super().__init__()
        self._selector = _SinRed()
    def _process_events(self, eventos): pass
    def _write_to_self(self): pass
def _run(principal, *, debug=None, loop_factory=None):
    if isinstance(asyncio._get_running_loop(), _Bucle):
        raise RuntimeError('asyncio.run() cannot be called from a running event loop')
    del_navegador = asyncio._get_running_loop()  # Pyodide deja el suyo puesto: se aparta mientras tanto
    asyncio._set_running_loop(None)
    try:
        with asyncio.Runner(debug=debug, loop_factory=_Bucle) as r:
            return r.run(principal)
    finally:
        asyncio._set_running_loop(del_navegador)
asyncio.run = _run

def _ejecutar(alumno, pruebas, archivos):
    os.makedirs('/ejercicio', exist_ok=True)
    os.chdir('/ejercicio')
    for nombre, texto in json.loads(archivos).items():
        with open(nombre, 'w', encoding='utf-8') as f:
            f.write(texto)
    pasos = []
    for st in ast.parse(pruebas, 'pruebas.py').body:
        v = st.value if isinstance(st, ast.Expr) else None
        if (isinstance(v, ast.Call) and isinstance(v.func, ast.Name) and v.func.id == 'check' and len(v.args) == 2
                and not v.keywords and isinstance(v.args[0], ast.Constant) and isinstance(v.args[0].value, str)):
            pasos.append((v.args[0].value, compile(ast.Expression(v.args[1]), 'pruebas.py', 'eval')))
        else:
            pasos.append((None, compile(ast.Module([st], []), 'pruebas.py', 'exec')))
    ns = {'__name__': '__main__', '__builtins__': builtins}
    resultados = []
    try:
        exec(compile(alumno, 'alumno.py', 'exec'), ns)
        for nombre, codigo in pasos:
            if nombre is None:
                exec(codigo, ns)
                continue
            try:
                ok = bool(eval(codigo, ns)())
            except BaseException as e:
                ok = False
                nombre = f'{nombre} ({type(e).__name__}: {str(e)[:80]})'
            resultados.append({'name': nombre, 'ok': ok})
        return json.dumps({'tests': resultados})
    except BaseException as e:
        # Sin el primer marco, que es esta función y no el código del estudiante.
        return json.dumps({'traza': ''.join(traceback.format_exception(type(e), e, e.__traceback__.tb_next))})
_ejecutar
`;

// Junta lo que se imprime. Si es demasiado, avisa para que la app corte el hilo.
function salida() {
  const lector = new TextDecoder();
  let texto = '', bytes = 0;
  return {
    write(trozo) {
      bytes += trozo.length;
      if (bytes > MAX_SALIDA) self.postMessage({ tipo: 'demasiado' }); else texto += lector.decode(trozo, { stream: true });
      return trozo.length;
    },
    texto: () => texto,
  };
}

// El código de un ejercicio no puede llegar al progreso guardado ni a la red. jsglobals vacío no basta (pyodide_js
// llega a la base de datos por otro lado): cuando Python ya está cargado, se quitan del hilo esas funciones.
const FUERA = ['indexedDB', 'caches', 'fetch', 'XMLHttpRequest', 'WebSocket', 'WebSocketStream', 'WebTransport', 'EventSource', 'BroadcastChannel', 'Worker', 'importScripts'];
function encerrar() {
  for (const nombre of FUERA) {
    for (let o = Object.getPrototypeOf(self); o; o = Object.getPrototypeOf(o)) delete o[nombre];
    Object.defineProperty(self, nombre, { value: undefined, writable: false, configurable: false });
  }
}
const preparado = loadPyodide({ indexURL: new URL('./', import.meta.url).href, jsglobals: {} }).then((py) => { const ejecutar = py.runPython(GUION); encerrar(); return { py, ejecutar }; });
preparado.then(() => self.postMessage({ tipo: 'listo' }), (e) => self.postMessage({ tipo: 'roto', error: String(e?.message || e) }));

self.onmessage = async ({ data: { alumno, pruebas, archivos } }) => {
  const { py, ejecutar } = await preparado;
  const fuera = salida(), errores = salida();
  py.setStdin({ stdin: () => null });
  py.setStdout(fuera);
  py.setStderr(errores);
  let r;
  try { r = JSON.parse(ejecutar(alumno, pruebas, JSON.stringify(archivos || {}))); } catch (e) { r = { traza: String(e?.message || e) }; }
  try { py.runPython('import sys; sys.stdout.flush(); sys.stderr.flush()'); } catch { /* el ejercicio cambió la salida: se contesta igual */ }
  self.postMessage({ tipo: 'fin', tests: r.tests || null, stdout: fuera.texto(), stderr: errores.texto() + (r.traza || '') });
};
