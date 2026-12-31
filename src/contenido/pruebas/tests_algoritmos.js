// Pruebas ejecutables del módulo "Estructuras y algoritmos a mano" (Python). Sin red ni archivos.
// La velocidad se mide contando operaciones, no segundos: así da igual lo rápido que sea el computador.
const USA = require('./uso_python');
const py = (code) => ({ lang: 'python', code });

const CONTADOR = `
class _V:
    veces = 0
    def __init__(self, n): self.n = n
    def _c(self): _V.veces += 1
    def __eq__(self, o): self._c(); return self.n == o.n
    def __lt__(self, o): self._c(); return self.n < o.n
    def __le__(self, o): self._c(); return self.n <= o.n
    def __gt__(self, o): self._c(); return self.n > o.n
    def __ge__(self, o): self._c(); return self.n >= o.n
    def __hash__(self): return hash(self.n)
def _cuenta(f):
    _V.veces = 0
    f()
    return _V.veces
`;

module.exports = {
  'ea-1': py(`${CONTADOR}
check("vueltas con números pequeños", lambda: [vueltas(n) for n in range(7)] == [sum(range(n)) for n in range(7)])
check("vueltas con mil millones, exacto", lambda: vueltas(1_000_000_000) == 499_999_999_500_000_000 and vueltas(1_000_000_003) == 500_000_002_500_000_003)
check("mitades de 1, 2 y 16", lambda: [mitades(1), mitades(2), mitades(16)] == [0, 1, 4])
check("mitades cuando no es exacto", lambda: mitades(3) == 1 and mitades(1000) == 9 and mitades(1_000_000) == 19)
check("el primero que se repite", lambda: primer_repetido([3, 5, 2, 5, 3]) == 5)
check("sin repetidos es None", lambda: primer_repetido([1, 2, 3]) is None and primer_repetido([]) is None)
check("también encuentra un 0 repetido", lambda: primer_repetido([0, 1, 0]) == 0)
check("no compara todos con todos", lambda: _cuenta(lambda: primer_repetido([_V(i) for i in range(400)])) <= 4000)
`),
  'ea-2': py(`${USA}${CONTADOR}
check("lo ordenas tú: sin sorted, .sort(), heapq ni bisect", lambda: not _usa("sorted", "sort", "heapq", "bisect"))
import random as _r
check("mezclar dos listas", lambda: mezclar([1, 4], [2, 3, 9]) == [1, 2, 3, 4, 9])
check("mezclar con una vacía", lambda: mezclar([], [1, 2]) == [1, 2] and mezclar([1, 2], []) == [1, 2] and mezclar([], []) == [])
check("en un empate va primero el de a", lambda: [type(x) for x in mezclar([1, 2], [1.0, 2.0])] == [int, float, int, float])
check("ordenar", lambda: ordenar([5, 1, 4, 1]) == [1, 1, 4, 5])
check("ordenar vacía y de un elemento", lambda: ordenar([]) == [] and ordenar([7]) == [7])
def _azar():
    _r.seed(4)
    casos = [[_r.randint(-50, 50) for _ in range(n)] for n in (2, 3, 10, 101, 500)]
    return all(ordenar(c) == sorted(c) for c in casos)
check("listas al azar, con negativos y repetidos", _azar)
def _intacta():
    l, a, b = [3, 1, 2], [1, 5], [2]
    ordenar(l); mezclar(a, b)
    return l == [3, 1, 2] and a == [1, 5] and b == [2]
check("no cambia las listas que recibe", _intacta)
check("el orden es estable", lambda: [type(x) for x in ordenar([2, 1, 1.0, True, 0])] == [int, int, float, bool, int])
def _rapido():
    _r.seed(5)
    l = [_V(_r.randint(0, 9999)) for _ in range(512)]
    return _cuenta(lambda: ordenar(l)) <= 14000
check("no compara todos con todos", _rapido)
`),
  'ea-3': py(`
def _hecha(*v):
    l = Lista()
    for x in reversed(v): l.al_principio(x)
    return l
def _nodos(l):
    n, r = l.primero, []
    while n is not None and len(r) < 99:
        r.append(n); n = n.siguiente
    return r
check("una lista vacía", lambda: Lista().a_lista() == [])
check("añade al principio", lambda: _hecha("pan", "leche", "café").a_lista() == ["pan", "leche", "café"])
check("está hecha con nodos", lambda: [type(n).__name__ for n in _nodos(_hecha(1, 2, 3))] == ["Nodo"] * 3)
def _quita(datos, v):
    l = _hecha(*datos)
    return l.quitar(v), l.a_lista()
check("quita del medio", lambda: _quita([1, 2, 3], 2) == (True, [1, 3]))
check("quita el primero", lambda: _quita([1, 2, 3], 1) == (True, [2, 3]))
check("quita el último", lambda: _quita([1, 2, 3], 3) == (True, [1, 2]))
check("quita el único", lambda: _quita([1], 1) == (True, []))
check("si no está, no cambia nada", lambda: _quita([1, 2], 9) == (False, [1, 2]) and _quita([], 9) == (False, []))
check("si se repite, solo quita el primero", lambda: _quita([5, 1, 5], 5) == (True, [1, 5]))
def _invierte(*v):
    l = _hecha(*v)
    antes = [(id(n), n.valor) for n in _nodos(l)]
    guardados = _nodos(l)
    l.invertir()
    return l.a_lista() == list(reversed(v)) and [(id(n), n.valor) for n in _nodos(l)] == antes[::-1] and len(guardados) == len(v)
check("invierte girando las flechas, con los mismos nodos", lambda: _invierte(1, 2, 3, 4))
check("invierte listas de 0 y 1", lambda: _invierte() and _invierte(1))
def _sigue():
    l = _hecha(1, 2, 3)
    l.invertir(); l.al_principio(0); l.quitar(3)
    return l.a_lista() == [0, 2, 1]
check("después de invertir sigue funcionando", _sigue)
`),
  'ea-4': py(`
def _c(*v):
    c = Cola()
    for x in v: c.entrar(x)
    return c
check("sale primero quien llegó primero", lambda: (lambda c: [c.salir(), c.salir(), c.salir()])(_c("Ana", "Beto", "Caro")) == ["Ana", "Beto", "Caro"])
check("está hecha con nodos, sin listas ni deque por dentro", lambda: not any(isinstance(x, (list, tuple, dict, set)) or type(x).__name__ == "deque" for x in vars(_c(1, 2)).values()))
check("len cuenta bien", lambda: len(Cola()) == 0 and len(_c(1, 2, 3)) == 3 and (lambda c: (c.salir(), len(c))[1])(_c(1, 2)) == 1)
def _vacia():
    for c in (Cola(), _c(1)):
        if len(c): c.salir()
        try: c.salir()
        except IndexError: continue
        return False
    return True
check("salir de una cola vacía lanza IndexError", _vacia)
def _extremos():
    c = _c(1)
    uno = c.primero is c.ultimo and c.primero.valor == 1
    c.salir()
    return uno and c.primero is None and c.ultimo is None
check("los dos extremos quedan en None al vaciarse", _extremos)
def _reusa():
    c = _c(1); c.salir(); c.entrar(2); c.entrar(3)
    return [c.salir(), c.salir()] == [2, 3] and len(c) == 0
check("se puede volver a usar después de vaciarla", _reusa)
check("guarda None y 0 como cualquier valor", lambda: (lambda c: [c.salir(), c.salir()])(_c(None, 0)) == [None, 0])
def _sin_recorrer():
    global Nodo
    normal, pasos = Nodo, [0]
    class _N:
        def __init__(self, valor, siguiente=None): self.valor, self._s = valor, siguiente
        @property
        def siguiente(self): pasos[0] += 1; return self._s
        @siguiente.setter
        def siguiente(self, x): self._s = x
    Nodo = _N
    try:
        c = _c(*range(300))
        ok = [c.salir() for _ in range(300)] == list(range(300))
    finally: Nodo = normal
    return ok and pasos[0] <= 1500
check("entrar no recorre la cola", _sin_recorrer)
`),
  'ea-5': py(`
def _t(*p):
    t = Tabla()
    for c, v in p: t.poner(c, v)
    return t
check("guarda y encuentra", lambda: _t(("pan", 2), ("miel", 7)).obtener("miel") == 7)
check("no hay diccionarios por dentro", lambda: not any(isinstance(x, dict) for x in vars(_t(("pan", 2))).values()) and any(tuple(p) == ("pan", 2) for c in _t(("pan", 2)).cubos for p in c))
check("repetir la clave cambia el valor", lambda: (lambda t: (t.obtener("pan"), len(t)))(_t(("pan", 2), ("pan", 5))) == (5, 1))
check("si no está, devuelve si_no", lambda: _t(("pan", 2)).obtener("té") is None and _t().obtener("té", 0) == 0)
check("dos claves en el mismo cubo no se mezclan", lambda: (lambda t: [t.obtener(1), t.obtener(9), t.obtener(17)])(_t((1, "a"), (9, "b"), (17, "c"))) == ["a", "b", "c"])
check("cada clave está en su cubo", lambda: [len(c) for c in _t((1, "a"), (9, "b"), (3, "c")).cubos] == [0, 2, 0, 1, 0, 0, 0, 0])
check("un valor None o 0 también cuenta", lambda: _t(("x", 0)).obtener("x", 9) == 0 and _t(("x", None)).obtener("x", 9) is None)
def _quita():
    t = _t((1, "a"), (9, "b"), (17, "c"))
    return [t.quitar(9), t.quitar(9), len(t), t.obtener(9), t.obtener(1), t.obtener(17)] == [True, False, 2, None, "a", "c"]
check("quitar una no estropea las otras del cubo", _quita)
check("con 8 parejas aún tiene 8 cubos, y con 9 tiene 16", lambda: len(_t(*[(i, i) for i in range(8)]).cubos) == 8 and len(_t(*[(i, i) for i in range(9)]).cubos) == 16)
check("cambiar un valor no hace crecer la tabla", lambda: len(_t(*[(i % 8, i) for i in range(50)]).cubos) == 8)
def _crece():
    t = _t(*[(i, i * i) for i in range(1000)])
    return len(t) == 1000 and all(t.obtener(i) == i * i for i in range(1000)) and len(t.cubos) == 1024 and max(len(c) for c in t.cubos) <= 3
check("con 1.000 parejas crece y no pierde ninguna", _crece)
check("acepta textos, tuplas y negativos", lambda: (lambda t: [t.obtener("a"), t.obtener((1, 2)), t.obtener(-5)])(_t(("a", 1), ((1, 2), 2), (-5, 3))) == [1, 2, 3])
`),
  'ea-6': py(`${USA}${CONTADOR}
check("el orden sale del recorrido, sin sorted ni .sort()", lambda: not _usa("sorted", "sort"))
def _a(*v):
    r = None
    for x in v: r = insertar(r, x)
    return r
check("el árbol vacío", lambda: en_orden(None) == [] and altura(None) == 0 and contiene(None, 1) is False)
check("lo menor a la izquierda y lo mayor a la derecha", lambda: (lambda r: (r.valor, r.izq.valor, r.der.valor, r.izq.der.valor))(_a(50, 30, 70, 40)) == (50, 30, 70, 40))
check("en orden sale ordenado", lambda: en_orden(_a(50, 30, 70, 20, 40, 60)) == [20, 30, 40, 50, 60, 70])
check("no guarda repetidos", lambda: en_orden(_a(5, 3, 5, 3, 8)) == [3, 5, 8])
check("contiene", lambda: (lambda r: [contiene(r, x) for x in (50, 20, 60, 55, 10)])(_a(50, 30, 70, 20, 40, 60)) == [True, True, True, False, False])
check("altura repartida y torcida", lambda: altura(_a(50, 30, 70, 20)) == 3 and altura(_a(1, 2, 3, 4, 5)) == 5 and altura(_a(9)) == 1)
def _regla():
    r = _a(8, 3, 10, 1, 6, 9)
    def bien(n, a, b): return n is None or (a < n.valor < b and bien(n.izq, a, n.valor) and bien(n.der, n.valor, b))
    return bien(r, -99, 99)
check("la regla se cumple en toda la rama", _regla)
def _una_rama():
    def orden(l):
        if not l: return []
        m = len(l) // 2
        return [l[m]] + orden(l[:m]) + orden(l[m + 1:])
    r = _a(*[_V(i) for i in orden(list(range(255)))])
    return _cuenta(lambda: contiene(r, _V(254))) <= 40
check("buscar baja por una sola rama", _una_rama)
`),
  'ea-7': py(`
def _m(): return {"A": ["B", "C"], "B": ["A", "D"], "C": ["A", "D", "E"], "D": ["B", "C", "F"], "E": ["C"], "F": ["D"], "Z": []}
check("distancias desde A", lambda: distancias(_m(), "A") == {"A": 0, "B": 1, "C": 1, "D": 2, "E": 2, "F": 3})
check("una estación aislada solo se ve a sí misma", lambda: distancias(_m(), "Z") == {"Z": 0})
check("en un anillo coge el lado corto", lambda: distancias({i: [(i + 1) % 6, (i - 1) % 6] for i in range(6)}, 0) == {0: 0, 1: 1, 2: 2, 3: 3, 4: 2, 5: 1})
def _vale(g, a, b, n):
    c = camino(g, a, b)
    return isinstance(c, list) and len(c) == n and c[0] == a and c[-1] == b and all(y in g[x] for x, y in zip(c, c[1:]))
check("el camino más corto", lambda: _vale(_m(), "A", "F", 4) and _vale(_m(), "E", "B", 4))
check("un atajo gana al primer vecino", lambda: camino({"A": ["B", "D"], "B": ["C"], "C": ["D"], "D": []}, "A", "D") == ["A", "D"])
check("del inicio al inicio", lambda: camino(_m(), "A", "A") == ["A"])
check("si no se puede llegar, None", lambda: camino(_m(), "A", "Z") is None)
check("respeta el sentido de las flechas", lambda: camino({"A": ["B"], "B": []}, "B", "A") is None)
check("el orden de DFS", lambda: a_fondo(_m(), "A") == ["A", "B", "D", "C", "E", "F"])
check("DFS de una estación aislada", lambda: a_fondo(_m(), "Z") == ["Z"])
def _intacto():
    def g(): return {"A": ["B", "C"], "B": ["A"], "C": []}
    a, b, c = g(), g(), g()
    distancias(a, "A"); camino(b, "A", "C"); a_fondo(c, "A")
    return a == b == c == g()
check("no cambia el mapa", _intacto)
`),
  'ea-8': py(`
def _c(): return {"Cálculo 1": [], "Programación": [], "Cálculo 2": ["Cálculo 1"], "Algoritmos": ["Programación", "Cálculo 2"]}
check("una carrera normal no tiene ciclo", lambda: tiene_ciclo(_c()) is False)
check("dos que se piden entre sí", lambda: tiene_ciclo({"A": ["B"], "B": ["A"]}) is True)
check("una que se pide a sí misma", lambda: tiene_ciclo({"A": ["A"]}) is True)
check("el ciclo puede estar lejos de la primera", lambda: tiene_ciclo({"X": [], "A": ["B"], "B": ["C"], "C": ["D"], "D": ["B"]}) is True)
check("mira todos los requisitos, no solo el primero", lambda: tiene_ciclo({"A": ["C", "A"], "C": []}) is True)
check("volver a ver una materia ya terminada no es un ciclo", lambda: tiene_ciclo({"Algoritmos": ["Programación"], "Programación": [], "Tesis": ["Algoritmos"]}) is False)
check("compartir un requisito no es un ciclo", lambda: tiene_ciclo({"D": ["B", "C"], "B": ["A"], "C": ["A"], "A": []}) is False)
check("los semestres", lambda: semestres(_c()) == {"Cálculo 1": 1, "Programación": 1, "Cálculo 2": 2, "Algoritmos": 3})
check("cuenta el requisito más alto, no el primero", lambda: semestres({"Z": ["A", "C"], "A": [], "B": ["A"], "C": ["B"]}) == {"A": 1, "B": 2, "C": 3, "Z": 4})
check("con un ciclo devuelve None", lambda: semestres({"A": ["B"], "B": ["A"], "C": []}) is None)
class _Contado(dict):
    def __init__(self, d): super().__init__(d); self.veces = 0
    def __getitem__(self, k):
        self.veces += 1
        if self.veces > 50000: raise RuntimeError("Calculas las mismas materias una y otra vez")
        return super().__getitem__(k)
def _encadenadas():
    c = {0: [], 1: []}
    for i in range(2, 80, 2): c[i] = c[i + 1] = [i - 2, i - 1]
    return tiene_ciclo(_Contado(c)) is False and semestres(_Contado(c)) == {i: i // 2 + 1 for i in range(80)}
check("80 materias encadenadas, sin repetir cálculos", _encadenadas)
check("sin materias", lambda: tiene_ciclo({}) is False and semestres({}) == {})
def _intacta():
    def c(): return {"A": [], "B": ["A"], "C": ["B", "A"]}
    x, y = c(), c()
    tiene_ciclo(x); semestres(y)
    return x == y == c()
check("no cambia la carrera", _intacta)
`),
};
