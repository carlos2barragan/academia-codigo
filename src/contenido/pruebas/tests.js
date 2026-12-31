// Pruebas ejecutables. Python: usa check(nombre, lambda: condicion). Java: check("nombre", () -> condicion).
// Cada prueba se ejecuta DESPUÉS del código del estudiante, en un archivo temporal.

const py = (code) => ({ lang: 'python', code });
const java = (code) => ({ lang: 'java', code });

module.exports = Object.assign({
  // ───── Java ─────
  'java-1': java(`
    check("suma(2, 3) devuelve 5", () -> Calculadora.suma(2, 3) == 5);
    check("suma(-4, 4) devuelve 0", () -> Calculadora.suma(-4, 4) == 0);
    check("suma(0, 0) devuelve 0", () -> Calculadora.suma(0, 0) == 0);
    check("main se ejecuta sin fallar", () -> { Calculadora.main(new String[0]); return true; });
  `),
  'java-2': java(`
    check("fizzBuzz(15) tiene 15 elementos", () -> FizzBuzz.fizzBuzz(15).size() == 15);
    check("el 3 es Fizz", () -> FizzBuzz.fizzBuzz(15).get(2).equals("Fizz"));
    check("el 5 es Buzz", () -> FizzBuzz.fizzBuzz(15).get(4).equals("Buzz"));
    check("el 15 es FizzBuzz", () -> FizzBuzz.fizzBuzz(15).get(14).equals("FizzBuzz"));
    check("el 7 es el texto 7", () -> FizzBuzz.fizzBuzz(7).get(6).equals("7"));
    check("fizzBuzz(0) es lista vacía", () -> FizzBuzz.fizzBuzz(0).isEmpty());
  `),
  'java-3': java(`
    check("saldo inicial es 0", () -> new Cuenta().getSaldo() == 0.0);
    check("depositar suma al saldo", () -> { Cuenta c = new Cuenta(); c.depositar(100); return c.getSaldo() == 100.0; });
    check("retirar resta del saldo", () -> { Cuenta c = new Cuenta(); c.depositar(100); c.retirar(30); return c.getSaldo() == 70.0; });
    check("retirar más que el saldo lanza IllegalArgumentException", () -> lanza(() -> { Cuenta c = new Cuenta(); c.depositar(10); c.retirar(500); }));
    check("depositar negativo lanza IllegalArgumentException", () -> lanza(() -> new Cuenta().depositar(-5)));
    check("depositar cero lanza IllegalArgumentException", () -> lanza(() -> new Cuenta().depositar(0)));
    check("el saldo no cambia tras un retiro inválido", () -> { Cuenta c = new Cuenta(); c.depositar(10); try { c.retirar(99); } catch (IllegalArgumentException e) {} return c.getSaldo() == 10.0; });
  `),
  'java-4': java(`
    check("cuenta 'Hola hola, mundo'", () -> Frecuencias.frecuencias("Hola hola, mundo").equals(Map.of("hola", 2, "mundo", 1)));
    check("texto vacío da mapa vacío", () -> Frecuencias.frecuencias("").isEmpty());
    check("ignora signos y espacios dobles", () -> Frecuencias.frecuencias("a  a!! b?").equals(Map.of("a", 2, "b", 1)));
    check("distingue palabras distintas", () -> Frecuencias.frecuencias("uno dos tres").size() == 3);
  `),
  'java-5': java(`
    check("área del círculo de radio 1", () -> Math.abs(new Circulo(1).area() - Math.PI) < 1e-9);
    check("área del rectángulo 2x3", () -> new Rectangulo(2, 3).area() == 6.0);
    check("Circulo es una Figura", () -> new Circulo(1) instanceof Figura);
    check("areaTotal suma polimórficamente", () -> Math.abs(Figuras.areaTotal(List.of(new Circulo(1), new Rectangulo(2, 3))) - (Math.PI + 6)) < 1e-9);
    check("areaTotal de lista vacía es 0", () -> Figuras.areaTotal(new ArrayList<Figura>()) == 0.0);
  `),
  'java-6': java(`
    check("el resultado es 4000", () -> ContadorSeguro.ejecutar() == 4000);
    check("es 4000 en 5 ejecuciones seguidas (sin carreras)", () -> { for (int i = 0; i < 5; i++) if (ContadorSeguro.ejecutar() != 4000) return false; return true; });
  `),

  // ───── Python ─────
  'py-1': py(`
check("'Anita lava la tina' es palíndromo", lambda: es_palindromo("Anita lava la tina") is True)
check("'hola' no es palíndromo", lambda: es_palindromo("hola") is False)
check("ignora signos: 'A man, a plan, a canal: Panama'", lambda: es_palindromo("A man, a plan, a canal: Panama") is True)
check("cadena vacía es palíndromo", lambda: es_palindromo("") is True)
`),
  'py-2': py(`
check("'Murciélago' tiene 5 vocales", lambda: contar_vocales("Murciélago") == 5)
check("'xyz' tiene 0", lambda: contar_vocales("xyz") == 0)
check("mayúsculas cuentan: 'AEIOU' = 5", lambda: contar_vocales("AEIOU") == 5)
check("cadena vacía = 0", lambda: contar_vocales("") == 0)
`),
  'py-3': py(`
emps = [
    {"nombre": "Ana", "depto": "A", "sueldo": 100},
    {"nombre": "Luis", "depto": "B", "sueldo": 300},
    {"nombre": "Eva", "depto": "A", "sueldo": 150},
]
check("suma por departamento", lambda: dict(sueldo_por_depto(emps)) == {"A": 250, "B": 300})
check("ordenado de mayor a menor", lambda: [d for d, _ in sueldo_por_depto(emps)] == ["B", "A"])
check("devuelve pares (depto, total)", lambda: all(len(p) == 2 for p in sueldo_por_depto(emps)))
check("lista vacía da lista vacía", lambda: list(sueldo_por_depto([])) == [])
`),
  'py-4': py(`
import io, contextlib
@cronometro
def doble(x):
    """duplica"""
    return x * 2
def _salida():
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        doble(1)
    return buf.getvalue()
check("conserva el valor de retorno", lambda: doble(3) == 6)
check("conserva __name__", lambda: doble.__name__ == "doble")
check("conserva la docstring", lambda: doble.__doc__ == "duplica")
check("imprime la duración", lambda: len(_salida().strip()) > 0)
check("acepta kwargs", lambda: doble(x=4) == 8)
`),
  'py-5': py(`
import inspect
check("fibonacci es generador", lambda: inspect.isgeneratorfunction(fibonacci))
check("primeros(10) correcto", lambda: primeros(10) == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34])
check("primeros(0) es lista vacía", lambda: primeros(0) == [])
check("primeros(1) == [0]", lambda: primeros(1) == [0])
check("es perezoso: next() funciona sin agotarse", lambda: next(fibonacci()) == 0)
check("primeros(2000) es rápido y exacto", lambda: len(primeros(2000)) == 2000)
`),
  'py-6': py(`
import asyncio, time
_activos = 0
_pico = 0
async def _descargar(url):
    global _activos, _pico
    _activos += 1
    _pico = max(_pico, _activos)
    await asyncio.sleep(0.05)
    _activos -= 1
    return len(url)
check("descargar devuelve len(url)", lambda: asyncio.run(descargar("abc")) == 3)
descargar = _descargar
_urls = ["u" * i for i in range(1, 10)]
_t0 = time.perf_counter()
_res = asyncio.run(descargar_todas(_urls, limite=3))
_dt = time.perf_counter() - _t0
check("devuelve los resultados en orden", lambda: list(_res) == [len(u) for u in _urls])
check("nunca más de 3 a la vez", lambda: _pico <= 3)
check("sí hay concurrencia (más de 1 a la vez)", lambda: _pico >= 2)
check("es más rápido que secuencial (9 x 0.05s)", lambda: _dt < 0.40)
`),

  // ───── Estructuras ─────
  'est-1': py(`
def _vacia_lanza(f):
    try:
        f()
    except IndexError:
        return True
    return False
check("pila nueva está vacía", lambda: Pila().esta_vacia() is True)
check("push y peek", lambda: (lambda p: (p.push(1), p.push(2), p.peek())[-1] == 2)(Pila()))
check("pop es LIFO", lambda: (lambda p: (p.push(1), p.push(2), p.pop(), p.pop())[-2:] == (2, 1))(Pila()))
check("len cuenta elementos", lambda: (lambda p: (p.push(1), p.push(2), len(p))[-1] == 2)(Pila()))
check("pop en vacía lanza IndexError", lambda: _vacia_lanza(Pila().pop))
check("peek en vacía lanza IndexError", lambda: _vacia_lanza(Pila().peek))
`),
  'est-2': py(`
import time
_l = [1, 3, 5, 7, 9]
check("encuentra el 7 en el índice 3", lambda: busqueda_binaria(_l, 7) == 3)
check("encuentra el primero", lambda: busqueda_binaria(_l, 1) == 0)
check("encuentra el último", lambda: busqueda_binaria(_l, 9) == 4)
check("devuelve -1 si no existe", lambda: busqueda_binaria(_l, 4) == -1)
check("lista vacía devuelve -1", lambda: busqueda_binaria([], 1) == -1)
def _rapido():
    grande = list(range(0, 4_000_000, 2))
    t = time.perf_counter()
    ok = all(busqueda_binaria(grande, x) == x // 2 for x in range(0, 40000, 2))
    return ok and time.perf_counter() - t < 1.5
check("es O(log n): 20000 búsquedas en 2M elementos", _rapido)
`),
  'est-3': py(`
check("'{[()]}' está balanceado", lambda: balanceado("{[()]}") is True)
check("'([)]' no está balanceado", lambda: balanceado("([)]") is False)
check("'((' no está balanceado", lambda: balanceado("((") is False)
check("'))' no está balanceado", lambda: balanceado("))") is False)
check("ignora otros caracteres", lambda: balanceado("f(a[0]) { return 1; }") is True)
check("texto vacío está balanceado", lambda: balanceado("") is True)
`),
  'est-4': py(`
def _escenario():
    c = LRUCache(2)
    c.put(1, 1); c.put(2, 2)
    r = [c.get(1)]
    c.put(3, 3)
    r.append(c.get(2))
    c.put(4, 4)
    r += [c.get(1), c.get(3), c.get(4)]
    return r
check("escenario clásico de LRU", lambda: _escenario() == [1, -1, -1, 3, 4])
check("get de clave inexistente devuelve -1", lambda: LRUCache(1).get(99) == -1)
check("put actualiza un valor existente", lambda: (lambda c: (c.put(1, 1), c.put(1, 5), c.get(1))[-1] == 5)(LRUCache(2)))
check("capacidad 1 expulsa al insertar", lambda: (lambda c: (c.put(1, 1), c.put(2, 2), c.get(1))[-1] == -1)(LRUCache(1)))
`),
  'est-5': py(`
_g = {"A": [("B", 1), ("C", 4)], "B": [("C", 2), ("D", 5)], "C": [("D", 1)], "D": [], "Z": []}
check("distancias mínimas desde A", lambda: dijkstra(_g, "A") == {"A": 0, "B": 1, "C": 3, "D": 4})
check("el origen está a distancia 0", lambda: dijkstra(_g, "A")["A"] == 0)
check("no incluye nodos inalcanzables", lambda: "Z" not in dijkstra(_g, "A"))
check("grafo de un solo nodo", lambda: dijkstra({"X": []}, "X") == {"X": 0})
check("elige el camino más barato, no el de menos saltos", lambda: dijkstra({"A": [("C", 10), ("B", 1)], "B": [("C", 1)], "C": []}, "A")["C"] == 2)
`),

  // ───── Agentes (partes que se pueden probar sin API) ─────
  'ag-4': py(`
REGISTRO["doble"] = lambda x: x * 2
REGISTRO["falla"] = lambda: 1 / 0
REGISTRO["grande"] = lambda: "x" * 100000
check("ejecuta una herramienta registrada", lambda: str(ejecutar_herramienta("doble", {"x": 4})) == "8")
check("herramienta inexistente devuelve texto, no excepción", lambda: isinstance(ejecutar_herramienta("nada", {}), str))
check("herramienta inexistente da un error legible", lambda: "error" in str(ejecutar_herramienta("nada", {})).lower() or "no existe" in str(ejecutar_herramienta("nada", {})).lower())
check("herramienta que falla devuelve error en texto", lambda: "error" in str(ejecutar_herramienta("falla", {})).lower())
check("argumentos incorrectos no revientan", lambda: isinstance(ejecutar_herramienta("doble", {"y": 1}), str))
check("recorta salidas enormes", lambda: len(str(ejecutar_herramienta("grande", {}))) < 100000)
`),
  'ag-5': py(`
import os, tempfile
if "resumir" not in globals():
    resumir = lambda mensajes: "resumen"
_largo = [{"role": "user" if i % 2 == 0 else "assistant", "content": "x" * 1000} for i in range(20)]
_corto = [{"role": "user", "content": "hola"}]
check("historial corto queda igual", lambda: recortar_historial(_corto, 1000) == _corto)
check("historial largo se reduce", lambda: len(recortar_historial(_largo, 500)) < len(_largo))
check("conserva el último mensaje intacto", lambda: recortar_historial(_largo, 500)[-1] == _largo[-1])
check("el resultado cabe mejor en el presupuesto", lambda: sum(len(str(m["content"])) for m in recortar_historial(_largo, 500)) < sum(len(str(m["content"])) for m in _largo))
_ruta = os.path.abspath("mem_prueba.json")  # en la carpeta del ejercicio: mkdtemp() crea una carpeta que el contenedor no puede usar
check("cargar archivo inexistente no falla", lambda: not cargar_memoria(_ruta))
guardar_memoria({"nombre": "Ana", "temas": ["java", "python"]}, _ruta)
check("guardar y cargar conserva los datos", lambda: cargar_memoria(_ruta) == {"nombre": "Ana", "temas": ["java", "python"]})
`),
}, require('./tests_sql'), require('./tests_senior'), require('./tests_logica'), require('./tests_backend'), require('./tests_git'), require('./tests_terminal'), require('./tests_ingles'), require('./tests_pybase'), require('./tests_ia'), require('./tests_ia_dentro'), require('./tests_diseno'), require('./tests_arquitectura'), require('./tests_antojo'), require('./tests_oficio'), require('./tests_pagos'), require('./tests_seguro'), require('./tests_revisa'), require('./tests_ingenieria'), require('./tests_algoritmos'), require('./tests_computador'), require('./tests_matematicas'), require('./tests_basesredes'), require('./tests_requisitos'), require('./tests_dotnet'));
