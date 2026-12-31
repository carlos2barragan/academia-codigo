// Pruebas ejecutables del módulo "Cómo funciona el computador" (Python). Sin red ni archivos.
const USA = require('./uso_python');
const py = require('./comparaciones');

module.exports = {
  'co-1': py(`${USA}
import re as _re
def _formato_b(c):
    da_formato = any(i.opname.startswith("FORMAT") for i in _dis.get_instructions(c))
    return da_formato and any(isinstance(k, str) and _re.fullmatch(r"[^a-zA-Z]{0,8}[bB]", k) for k in c.co_consts) or any(_formato_b(k) for k in c.co_consts if isinstance(k, _types.CodeType))
class _Molde(type):
    def __instancecheck__(cls, x): return isinstance(x, type(0))
    def __call__(cls, *a, **k):
        if len(a) + len(k) > 1: raise RuntimeError("Hazlo a mano, sin int(texto, 2)")
        return type(0)(*a)
class _Entero(metaclass=_Molde): pass
def _sin_int():
    alias = [n for n in _suyos if globals().get(n) is type(0)]
    for n in ["int", *alias]: globals()[n] = _Entero
    try: return desde_bits("0101") == 5
    finally:
        del globals()["int"]
        for n in alias: globals()[n] = type(0)
check("un positivo con ceros delante", lambda: _forja_igual(a_bits(5, 8), "00000101") and _forja_igual(a_bits(0, 4), "0000"))
check("un negativo", lambda: _forja_igual(a_bits(-5, 8), "11111011") and _forja_igual(a_bits(-1, 4), "1111"))
check("los dos extremos", lambda: _forja_igual(a_bits(127, 8), "01111111") and _forja_igual(a_bits(-128, 8), "10000000") and _forja_igual(a_bits(-8, 4), "1000"))
def _no_cabe(n, b):
    try: a_bits(n, b)
    except ValueError: return True
    return False
check("si no cabe, ValueError", lambda: _no_cabe(128, 8) and _no_cabe(-129, 8) and _no_cabe(8, 4))
check("leer positivos y negativos", lambda: _forja_igual([desde_bits(t) for t in ("1011", "00101101", "11010011", "1000", "0")], [-5, 45, -45, -8, 0]))
check("ida y vuelta con 6 bits", lambda: _forja_igual([desde_bits(a_bits(n, 6)) for n in range(-32, 32)], list(range(-32, 32))))
check("sumar sin pasarse", lambda: _forja_igual(tuple(sumar(20, 30, 8)), (50, False)) and _forja_igual(tuple(sumar(-5, 5, 8)), (0, False)) and _forja_igual(tuple(sumar(100, 27, 8)), (127, False)))
check("sumar y pasarse por arriba", lambda: _forja_igual(tuple(sumar(100, 50, 8)), (-106, True)) and _forja_igual(tuple(sumar(127, 1, 8)), (-128, True)))
check("sumar y pasarse por abajo", lambda: _forja_igual(tuple(sumar(-100, -50, 8)), (106, True)))
check("sumar -128 + -128 con 8 bits da 0 y se desborda", lambda: _forja_igual(tuple(sumar(-128, -128, 8)), (0, True)))
check("lo haces a mano, sin bin, format ni int(texto, 2)", lambda: not _usa("bin", "format") and not any(_formato_b(globals()[n].__code__) for n in _suyos if isinstance(globals().get(n), _types.FunctionType)) and _sin_int())
`),
  'co-2': py(`
def _falla(error, *a, **k):
    try: ejecutar(*a, **k)
    except error: return True
    return False
def _cpu(p, m):
    m, a, pc = list(m), 0, 0
    for _ in range(20000):
        op, *d = p[pc]; pc += 1
        if op == "ALTO": return m
        d = d[0]
        if op == "PON": a = d
        elif op == "LEE": a = m[d]
        elif op == "GUARDA": m[d] = a
        elif op == "SUMA": a += m[d]
        elif op == "RESTA": a -= m[d]
        elif op == "SALTA": pc = d
        elif op == "SI_CERO": pc = d if a == 0 else pc
        else: raise ValueError(op)
    raise RuntimeError("MULTIPLICA no termina")
check("sumar dos casillas", lambda: _forja_igual(ejecutar([("LEE", 0), ("SUMA", 1), ("GUARDA", 2), ("ALTO",)], [2, 3, 0]), [2, 3, 5]))
check("PON y RESTA", lambda: _forja_igual(ejecutar([("PON", 9), ("RESTA", 0), ("GUARDA", 0), ("ALTO",)], [4]), [5]))
check("el acumulador empieza en 0", lambda: _forja_igual(ejecutar([("SUMA", 0), ("GUARDA", 1), ("ALTO",)], [7, 1]), [7, 7]))
check("SALTA se salta lo de en medio", lambda: _forja_igual(ejecutar([("PON", 1), ("SALTA", 3), ("PON", 2), ("GUARDA", 0), ("ALTO",)], [0]), [1]))
check("SI_CERO salta solo si A es 0", lambda: _forja_igual(ejecutar([("PON", 0), ("SI_CERO", 3), ("PON", 5), ("GUARDA", 0), ("ALTO",)], [9]), [0]) and _forja_igual(ejecutar([("PON", -1), ("SI_CERO", 3), ("PON", 5), ("GUARDA", 0), ("ALTO",)], [9]), [5]))
check("un bucle: 3 + 2 + 1", lambda: _forja_igual(ejecutar([("LEE", 0), ("SI_CERO", 8), ("SUMA", 1), ("GUARDA", 1), ("LEE", 0), ("RESTA", 2), ("GUARDA", 0), ("SALTA", 0), ("ALTO",)], [3, 0, 1]), [0, 6, 1]))
check("una instrucción que no existe da ValueError", lambda: _falla(ValueError, [("BAILA", 1), ("ALTO",)], [0]))
check("un programa que no termina da RuntimeError", lambda: _falla(RuntimeError, [("SALTA", 0), ("ALTO",)], [0]) and _falla(RuntimeError, [("PON", 1)] * 20 + [("ALTO",)], [0], maximo=10))
check("maximo=10: 9 PON y ALTO termina; 10 PON y ALTO, no", lambda: _forja_igual(ejecutar([("PON", 1)] * 9 + [("ALTO",)], [3], maximo=10), [3]) and _falla(RuntimeError, [("PON", 1)] * 10 + [("ALTO",)], [0], maximo=10))
def _intacta():
    m = [1, 2]
    ejecutar([("PON", 9), ("GUARDA", 0), ("ALTO",)], m)
    return m == [1, 2]
check("no cambia la memoria que recibe", _intacta)
check("MULTIPLICA", lambda: _forja_igual(_cpu(MULTIPLICA, [4, 3, 0, 1])[2], 12) and _forja_igual(_cpu(MULTIPLICA, [7, 1, 0, 1])[2], 7))
check("MULTIPLICA con ceros", lambda: _forja_igual(_cpu(MULTIPLICA, [5, 0, 0, 1])[2], 0) and _forja_igual(_cpu(MULTIPLICA, [0, 5, 0, 1])[2], 0))
check("MULTIPLICA con números más grandes", lambda: _forja_igual(_cpu(MULTIPLICA, [12, 34, 0, 1])[2], 408))
`),
  'co-3': py(`
check("lo de al lado viene en el mismo bloque", lambda: _forja_igual(simular([0, 1, 4, 0], 4, 2), [False, True, False, True]))
check("dos bloques que chocan en la misma línea", lambda: _forja_igual(simular([0, 8, 0], 4, 2), [False, False, False]))
check("el ejemplo de la lección", lambda: _forja_igual(simular([0, 1, 2, 3, 16, 0], 4, 4), [False, True, True, True, False, False]))
check("bloques distintos en líneas distintas se quedan", lambda: _forja_igual(simular([0, 2, 4, 6, 0, 2, 4, 6], 4, 2), [False] * 4 + [True] * 4))
check("sin direcciones", lambda: _forja_igual(simular([], 4, 2), []))
check("el tiempo medio", lambda: _forja_cerca(tiempo_medio([True, False], 1, 100), 51, 1e-9) and _forja_cerca(tiempo_medio([True] * 19 + [False], 1, 100), 6, 1e-9))
check("el tiempo medio, todo aciertos y todo fallos", lambda: _forja_cerca(tiempo_medio([True, True], 2, 80), 2, 1e-9) and _forja_cerca(tiempo_medio([False], 2, 80), 82, 1e-9))
check("recorrer por filas", lambda: _forja_igual(list(recorrido(2, 3, True)), [0, 1, 2, 3, 4, 5]))
check("recorrer por columnas", lambda: _forja_igual(list(recorrido(2, 3, False)), [0, 3, 1, 4, 2, 5]) and _forja_igual(list(recorrido(3, 2, False)), [0, 2, 4, 1, 3, 5]))
check("por filas falla mucho menos", lambda: _forja_igual([simular(recorrido(64, 64, f), 16, 8).count(False) for f in (True, False)], [512, 4096]))
`),
  'co-4': py(`
def _p(): return [{"x": "A"}, {"y": "A"}]
def _h(): return {"A": ["B"], "B": [], "C": ["D"], "D": ["C"]}
check("cuenta las flechas de la pila y del heap", lambda: _forja_igual(flechas(_p(), _h()), {"A": 2, "B": 1, "C": 1, "D": 1}))
check("un objeto sin flechas sale con 0", lambda: _forja_igual(flechas([{}], {"Z": []}), {"Z": 0}))
check("dos flechas del mismo objeto cuentan dos", lambda: _forja_igual(flechas([{"l": "L"}], {"L": ["Q", "Q"], "Q": []}), {"L": 1, "Q": 2}))
check("dos variables de la misma bandeja son dos flechas", lambda: _forja_igual(flechas([{"x": "A", "y": "A"}], {"A": []}), {"A": 2}))
check("un ciclo que nadie usa es basura", lambda: _forja_igual(basura(_p(), _h()), {"C", "D"}))
check("un ciclo que sí se usa no es basura", lambda: _forja_igual(basura([{"x": "A"}], {"A": ["B"], "B": ["A"]}), set()))
check("sigue la cadena entera", lambda: _forja_igual(basura([{"x": 1}], {1: [2], 2: [3], 3: [4], 4: [], 5: [1]}), {5}))
check("mira todas las bandejas y variables", lambda: _forja_igual(basura([{"a": 1, "b": 2}, {}, {"c": 3}], {1: [], 2: [], 3: [], 4: []}), {4}))
check("con la pila vacía, todo es basura", lambda: _forja_igual(basura([], {1: [2], 2: []}), {1, 2}) and _forja_igual(basura([], {}), set()))
check("una cadena de 5.000 objetos seguidos (la recursión no llega tan hondo)", lambda: _forja_igual(basura([{"x": 0}], {i: [i + 1] if i < 4999 else [] for i in range(5000)}), set()))
def _intactos():
    p, h = _p(), _h()
    flechas(p, h); basura(p, h)
    return p == _p() and h == _h()
check("no cambia la pila ni el heap", _intactos)
`),
  'co-5': py(`
def _ps(): return [("A", 0, 5), ("B", 1, 3), ("C", 2, 1)]
check("por orden de llegada", lambda: _forja_igual(por_llegada(_ps()), {"A": 5, "B": 8, "C": 9}))
check("por llegada: A llega en 2 y tarda 1; B llega en 10, y la CPU lo espera", lambda: _forja_igual(por_llegada([("A", 2, 1), ("B", 10, 4)]), {"A": 3, "B": 14}))
check("por turnos, con quantum 2", lambda: _forja_igual(por_turnos(_ps(), 2), {"A": 9, "B": 8, "C": 5}))
check("por turnos, con quantum 1", lambda: _forja_igual(por_turnos([("P", 0, 3), ("Q", 0, 3)], 1), {"P": 5, "Q": 6}))
check("quien llega justo al acabar un turno entra antes que el que sale", lambda: _forja_igual(por_turnos([("A", 0, 4), ("B", 2, 2)], 2), {"A": 6, "B": 4}))
check("por turnos: B llega en 10, cuando A ya terminó en 5", lambda: _forja_igual(por_turnos([("A", 0, 5), ("B", 10, 2)], 2), {"A": 5, "B": 12}))
check("por turnos, quantum 4: nadie entra en la cola antes de llegar", lambda: _forja_igual(por_turnos([("A", 0, 5), ("B", 2, 3), ("C", 7, 1)], 4), {"B": 7, "A": 8, "C": 9}))
check("por turnos: A llega en 1 y tarda 1; B llega en 5", lambda: _forja_igual(por_turnos([("A", 1, 1), ("B", 5, 3), ("C", 6, 1)], 2), {"A": 2, "B": 9, "C": 8}))
check("un quantum enorme es orden de llegada", lambda: _forja_igual(por_turnos(_ps(), 100), por_llegada(_ps())))
check("sin procesos", lambda: _forja_igual(por_llegada([]), {}) and _forja_igual(por_turnos([], 2), {}))
check("la espera media", lambda: _forja_igual(espera_media([("A", 0, 2), ("B", 0, 2)], {"A": 2, "B": 4}), 1) and _forja_cerca(espera_media(_ps(), {"A": 9, "B": 8, "C": 5}), 10 / 3, 1e-9))
def _intactos():
    p = _ps()
    por_llegada(p); por_turnos(p, 2)
    return p == _ps()
check("no cambia la lista de procesos", _intactos)
`),
  'co-6': py(`
def _t(): return {"A": [1, 1], "B": [1, 1], "C": [1, 1]}
def _n(): return {"A": [2, 1], "B": [1, 0], "C": [1, 2]}
def _vale(orden, libres, tiene, necesita):
    if not isinstance(orden, (list, tuple)) or sorted(orden) != sorted(tiene): return False
    l = list(libres)
    for p in orden:
        if any(n > x for n, x in zip(necesita[p], l)): return False
        l = [x + y for x, y in zip(l, tiene[p])]
    return True
def _seguro(l, t, n): return _vale(orden_seguro(list(l), {k: list(v) for k, v in t.items()}, {k: list(v) for k, v in n.items()}), l, t, n)
check("el ejemplo de la lección", lambda: _forja_igual(orden_seguro([1, 0], _t(), _n()), ["B", "A", "C"]))
check("si nadie puede empezar, None", lambda: _forja_igual(orden_seguro([0, 0], _t(), _n()), None, identidad=True))
check("si se atasca a mitad, None", lambda: _forja_igual(orden_seguro([1], {"A": [1], "B": [1]}, {"A": [1], "B": [9]}), None, identidad=True))
check("hay que volver a mirar a los que no podían", lambda: _seguro([1, 1], {"P1": [1, 0], "P2": [0, 1], "P3": [2, 0]}, {"P1": [2, 1], "P2": [1, 1], "P3": [0, 2]}))
check("tiene que haber de todos los recursos, no solo de uno", lambda: _forja_igual(orden_seguro([5, 0], {"A": [1, 1]}, {"A": [1, 1]}), None, identidad=True))
check("al terminar devuelve lo que tenía, y nada más", lambda: _forja_igual(orden_seguro([2], {"A": [0], "B": [1]}, {"A": [2], "B": [4]}), None, identidad=True))
check("sin procesos es seguro", lambda: _forja_igual(list(orden_seguro([1], {}, {})), []))
check("darle a B es seguro y a A no", lambda: _forja_igual(se_puede_dar([1, 0], _t(), _n(), "B", [1, 0]), True, identidad=True) and _forja_igual(se_puede_dar([1, 0], _t(), _n(), "A", [1, 0]), False, identidad=True))
check("no se da lo que no hay", lambda: _forja_igual(se_puede_dar([1, 0], _t(), _n(), "A", [2, 0]), False, identidad=True))
check("lo que se da cuenta como suyo", lambda: _forja_igual(se_puede_dar([2], {"A": [1], "B": [1]}, {"A": [3], "B": [2]}, "B", [2]), True, identidad=True) and _forja_igual(se_puede_dar([2], {"A": [1], "B": [1]}, {"A": [3], "B": [3]}, "A", [1]), False, identidad=True))
def _intactos():
    l, t, n = [1, 0], _t(), _n()
    orden_seguro(l, t, n); se_puede_dar(l, t, n, "B", [1, 0])
    return l == [1, 0] and t == _t() and n == _n()
check("no cambia lo que recibe", _intactos)
`),
  'co-7': py(`
def _tb(): return {0: 5, 1: 2, 2: 7}
check("traducir", lambda: _forja_igual([traducir(d, _tb(), 100) for d in (230, 145, 60)], [730, 245, 560]))
check("la primera y la última casilla de una página", lambda: _forja_igual(traducir(100, _tb(), 100), 200) and _forja_igual(traducir(199, _tb(), 100), 299))
check("si la página no está, None", lambda: _forja_igual(traducir(310, _tb(), 100), None, identidad=True) and _forja_igual(traducir(5, {}, 100), None, identidad=True))
check("el marco 0 también vale", lambda: _forja_igual(traducir(4100, {1: 0}, 4096), 4))
check("cuántas páginas y cuánto sobra", lambda: _forja_igual(tuple(paginas_para(10000, 4096)), (3, 2288)) and _forja_igual(tuple(paginas_para(1, 4096)), (1, 4095)))
check("si es exacto no sobra nada", lambda: _forja_igual(tuple(paginas_para(8192, 4096)), (2, 0)) and _forja_igual(tuple(paginas_para(0, 4096)), (0, 0)))
check("bajo demanda", lambda: _forja_igual(tuple(bajo_demanda([10, 250, 30, 260], [4, 9], 100)), ({0: 4, 2: 9}, 2)))
check("bajo demanda, con marcos de sobra y el 0", lambda: _forja_igual(tuple(bajo_demanda([900, 5, 901, 6], [0, 8, 3], 100)), ({9: 0, 0: 8}, 2)))
check("bajo demanda, sin direcciones", lambda: _forja_igual(tuple(bajo_demanda([], [1], 100)), ({}, 0)))
def _intactos():
    m, t = [4, 9], _tb()
    bajo_demanda([10, 250], m, 100); traducir(310, t, 100)
    return m == [4, 9] and t == _tb()
check("no cambia los marcos ni la tabla", _intactos)
`),
  'co-8': py(`
_b = (1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5)
check("FIFO y LRU en el ejemplo de la lección", lambda: _forja_igual(fallos_fifo([1, 2, 3, 1, 4, 1], 3), 5) and _forja_igual(fallos_lru([1, 2, 3, 1, 4, 1], 3), 4))
check("a veces gana FIFO", lambda: _forja_igual(fallos_fifo([1, 2, 3, 1, 4, 2], 3), 4) and _forja_igual(fallos_lru([1, 2, 3, 1, 4, 2], 3), 5))
check("la pregunta del parcial", lambda: _forja_igual(fallos_fifo([7, 0, 1, 2, 0, 3, 0], 3), 6) and _forja_igual(fallos_lru([7, 0, 1, 2, 0, 3, 0], 3), 5))
check("LRU mira cuándo se usó, no cuántas veces: 1, 1, 2, 3, 1 con 2 marcos da 4", lambda: _forja_igual(fallos_lru([1, 1, 2, 3, 1], 2), 4))
check("con un solo marco", lambda: _forja_igual(fallos_fifo([1, 1, 2, 1], 1), 3) and _forja_igual(fallos_lru([1, 1, 2, 1], 1), 3))
check("si caben todas, un fallo por página", lambda: _forja_igual(fallos_fifo([3, 1, 3, 2, 1], 9), 3) and _forja_igual(fallos_lru([3, 1, 3, 2, 1], 9), 3))
check("sin páginas no hay fallos", lambda: _forja_igual(fallos_fifo([], 2), 0) and _forja_igual(fallos_lru([], 2), 0))
check("el ejemplo conocido, con 3 y 4 marcos", lambda: _forja_igual([fallos_fifo(list(_b), 3), fallos_fifo(list(_b), 4)], [9, 10]) and _forja_igual([fallos_lru(list(_b), 3), fallos_lru(list(_b), 4)], [10, 8]))
check("la anomalía aparece con 4 marcos", lambda: _forja_igual(anomalia(list(_b), 6), 4))
check("el máximo también se prueba, y no más", lambda: _forja_igual(anomalia(list(_b), 4), 4) and _forja_igual(anomalia(list(_b), 3), None, identidad=True))
check("si hay dos anomalías, devuelve la primera", lambda: _forja_igual(anomalia([6, 8, 3, 1, 5, 4, 6, 3, 1, 2, 6, 3, 1, 7, 3, 1, 8, 5, 2, 6, 7], 7), 5))
check("anomalia compara FIFO con FIFO, con un marco menos", lambda: _forja_igual(anomalia([7, 1, 7, 4, 7], 7), None, identidad=True))
check("sin anomalía, None", lambda: _forja_igual(anomalia([1, 1, 2, 3], 3), None, identidad=True) and _forja_igual(anomalia([1, 2, 3], 1), None, identidad=True))
def _intacta():
    p = list(_b)
    fallos_fifo(p, 3); fallos_lru(p, 3); anomalia(p, 5)
    return p == list(_b)
check("no cambia la lista de páginas", _intacta)
`),
};
