// Lo que comparten el ejecutor del ordenador (runner.js) y el del iPhone (iphone/adaptadores/runner.js): los textos
// de error, los ejemplos de "Ejecutar" y la base de datos de los retos de SQL. Aquí no se ejecuta nada.
const { tidyFinal, sinRuta } = require('./runner_util');

// Quita de la traza la jaula y las rutas temporales, y dice en qué línea de tu código (o de las pruebas) falló.
function limpiarTraza(stderr, dir) {
  const fuera = [];
  let saltando = false;
  for (const linea of stderr.split(/\r?\n/)) {
    if (/^\s*File ".*(_forja_jaula|solucion)\.py"/.test(linea)) { saltando = true; continue; }
    if (saltando && /^\s{4,}/.test(linea)) continue;
    saltando = false;
    fuera.push(linea.replace(/File ".*?alumno\.py", line (\d+)/, 'Línea $1').replace(/File ".*?pruebas\.py", line (\d+)/, 'Línea $1 de las pruebas'));
  }
  return sinRuta(fuera.join('\n'), dir);
}

function errorPython(r, dir) {
  if (r.timedOut) return 'Tu código tardó más de 15 segundos. ¿Hay un bucle infinito o una espera sin fin?';
  if (r.demasiado) return 'Tu código escribe demasiado en pantalla (más de 2 MB). ¿Hay un print dentro de un bucle muy largo?';
  if (/EOFError/.test(r.stderr)) return 'Aquí no se puede usar input(): el código se ejecuta sin teclado. Recibe los datos como parámetros de la función.';
  if (/MemoryError/.test(r.stderr)) return 'Tu código usó demasiada memoria (el límite es 512 MB).';
  return tidyFinal(limpiarTraza(r.stderr, dir)) || 'Tu código no terminó correctamente.';
}

// ── Ejecutar ──
// Corre el código del estudiante en la misma jaula y enseña lo que imprime y lo que devuelven las llamadas de
// ejemplo del reto. Estas líneas no puntúan nada: si el estudiante las altera, solo cambia su propia consola.
const CORTE = '@@forja-ejemplo@@';
const PY_EJEMPLOS = (ejemplos) => `
import builtins as _b
_b.print()
for _t in ${JSON.stringify(ejemplos)}:
    _b.print("${CORTE}")
    try:
        _b.print("${CORTE}=" + _b.repr(_b.eval(_t))[:300])
    except BaseException as _e:
        _b.print("${CORTE}!" + (_b.type(_e).__name__ + ": " + _b.str(_e))[:300].replace("\\n", " "))
`;

function leerEjecucion(stdout, ejemplos) {
  // La última línea con marca aleatoria es la de resultados de la jaula: no es salida del estudiante.
  const limpio = stdout.replace(/\r\n/g, '\n').replace(/\n@@[0-9a-f]{24}@@.*\n?$/, '');
  const [salida, ...partes] = limpio.split(CORTE + '\n');
  const llamadas = partes.map((parte, i) => {
    const lineas = parte.split('\n');
    const k = lineas.findIndex((l) => l.startsWith(CORTE));
    const res = k === -1 ? '!No terminó: ¿hay un bucle infinito o se paró el programa?' : lineas[k].slice(CORTE.length);
    const impreso = lineas.slice(0, k === -1 ? lineas.length : k).join('\n').trim();
    return { expr: ejemplos[i], salida: impreso, ...(res.startsWith('!') ? { error: res.slice(1) } : { valor: res.slice(1) }) };
  });
  return { salida: salida.trim().slice(0, 4000), llamadas: llamadas.slice(0, ejemplos.length) };
}

// ── SQL ──
// El autorizador impide ATTACH: la consulta no puede abrir otras bases de datos del equipo.
const SQL_SETUP = `
import sqlite3
_db = sqlite3.connect(":memory:")
_db.set_authorizer(lambda accion, *_: sqlite3.SQLITE_DENY if accion in (sqlite3.SQLITE_ATTACH, sqlite3.SQLITE_DETACH) else sqlite3.SQLITE_OK)
_db.executescript("""
CREATE TABLE deptos(id INTEGER PRIMARY KEY, nombre TEXT);
CREATE TABLE empleados(id INTEGER PRIMARY KEY, nombre TEXT, depto_id INTEGER, sueldo REAL, jefe_id INTEGER);
INSERT INTO deptos VALUES (1,'Ventas'),(2,'Ingeniería'),(3,'RRHH'),(4,'Legal');
INSERT INTO empleados VALUES (1,'Ana',2,5000,NULL),(2,'Luis',2,4000,1),(3,'Eva',1,3000,1),(4,'Pedro',1,3500,3),(5,'Sara',3,2800,1),(6,'Tomás',2,4500,1);
""")
_sql = open("consulta.sql", encoding="utf-8").read()
def _falla_sql(e):
    print("@@SQLERR@@" + str(e).replace("not authorized", "no permitido en el ejercicio"), flush=True)
    raise SystemExit(0)
def consulta():
    try:
        cur = _db.cursor()
        cur.execute(_sql)
        return [tuple(round(v, 2) if isinstance(v, float) else v for v in f) for f in cur.fetchall()]
    except Exception as e:
        _falla_sql(e)
def script():
    try:
        _db.executescript(_sql)
    except Exception as e:
        _falla_sql(e)
`;

module.exports = { errorPython, PY_EJEMPLOS, leerEjecucion, SQL_SETUP };
