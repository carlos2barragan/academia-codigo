// Pruebas ejecutables de Ingeniería de Software (Python). Sin red ni archivos.
const USA = require('./uso_python');
const py = require('./comparaciones');

module.exports = {
  'md-1': py(`
check("si se cumplen las dos, es verdadera", lambda: _forja_igual(implica(True, True), True, identidad=True))
check("aprobar sin invitación rompe la promesa", lambda: _forja_igual(implica(True, False), False, identidad=True))
check("si p es falsa, es verdadera", lambda: _forja_igual(implica(False, True), True, identidad=True) and _forja_igual(implica(False, False), True, identidad=True))
check("la tabla tiene las 4 filas en orden", lambda: _forja_igual([tuple(f) for f in tabla()], [(True, True, True), (True, False, False), (False, True, True), (False, False, True)]))
check("dos tablas seguidas salen iguales", lambda: _forja_igual(list(tabla()), list(tabla())) and _forja_igual(len(tabla()), 4))
`),
  'md-2': py(`
check("De Morgan: negar un y da un o", lambda: _forja_igual(equivalentes(lambda p, q: not (p and q), lambda p, q: not p or not q, 2), True, identidad=True))
check("negar un y no da otro y", lambda: _forja_igual(equivalentes(lambda p, q: not (p and q), lambda p, q: not p and not q, 2), False, identidad=True))
check("una implicación y su contrarrecíproca", lambda: _forja_igual(equivalentes(lambda p, q: not p or q, lambda p, q: q or not p, 2), True, identidad=True))
check("una implicación no es su recíproca", lambda: _forja_igual(equivalentes(lambda p, q: not p or q, lambda p, q: not q or p, 2), False, identidad=True))
check("con una sola letra", lambda: _forja_igual(equivalentes(lambda p: not not p, lambda p: p, 1), True, identidad=True) and _forja_igual(equivalentes(lambda p: p, lambda p: not p, 1), False, identidad=True))
check("con tres letras: el y se reparte en el o", lambda: _forja_igual(equivalentes(lambda p, q, r: p and (q or r), lambda p, q, r: (p and q) or (p and r), 3), True, identidad=True))
check("encuentra una diferencia que solo sale con todo a F", lambda: _forja_igual(equivalentes(lambda *v: any(v), lambda *v: True, 5), False, identidad=True))
check("encuentra una diferencia que solo sale con todo a V", lambda: _forja_igual(equivalentes(lambda *v: all(v), lambda *v: False, 5), False, identidad=True))
`),
  'md-3': py(`${USA}
check("lo haces a mano, sin set", lambda: not _usa("set", "frozenset"))
check("unión sin repetidos y en orden", lambda: _forja_igual(union([3, 1, 3], [1, 2]), [3, 1, 2]))
check("unión con un conjunto vacío", lambda: _forja_igual(union([], [2, 2]), [2]) and _forja_igual(union([1], []), [1]) and _forja_igual(union([], []), []))
check("intersección", lambda: _forja_igual(interseccion([3, 1, 3], [1, 3]), [3, 1]) and _forja_igual(interseccion([1], [2]), []))
check("la intersección sigue el orden de a", lambda: _forja_igual(interseccion([5, 4, 3], [3, 4]), [4, 3]))
check("diferencia, que no es igual al revés", lambda: _forja_igual(diferencia([1, 2, 2, 3], [3]), [1, 2]) and _forja_igual(diferencia([3], [1, 2, 2, 3]), []))
check("producto cartesiano", lambda: _forja_igual([tuple(x) for x in producto([1, 2], ["a", "b"])], [(1, "a"), (1, "b"), (2, "a"), (2, "b")]))
check("el producto no repite parejas", lambda: _forja_igual(len(producto([1, 1, 2], ["a", "a"])), 2) and _forja_igual(producto([], [1]), []))
check("el tamaño de la unión cumple la fórmula", lambda: _forja_igual(len(union(list(range(10)), list(range(5, 20)))), 10 + 15 - 5))
def _intactas():
    a, b = [1, 1, 2], [2, 3]
    union(a, b), interseccion(a, b), diferencia(a, b), producto(a, b)
    return a == [1, 1, 2] and b == [2, 3]
check("no cambia las listas que recibe", _intactas)
`),
  'md-4': py(`
_todo = {(x, y) for x in range(3) for y in range(3)}
check("reflexiva", lambda: _forja_igual(es_reflexiva({1, 2}, {(1, 1), (2, 2), (1, 2)}), True, identidad=True))
check("no es reflexiva si falta uno", lambda: _forja_igual(es_reflexiva({1, 2, 3}, {(1, 1), (2, 2)}), False, identidad=True))
check("simétrica", lambda: _forja_igual(es_simetrica({(1, 2), (2, 1), (3, 3)}), True, identidad=True) and _forja_igual(es_simetrica({(1, 2)}), False, identidad=True))
check("transitiva", lambda: _forja_igual(es_transitiva({(1, 2), (2, 3), (1, 3)}), True, identidad=True) and _forja_igual(es_transitiva({(1, 2), (2, 3)}), False, identidad=True))
check("ida y vuelta sin ir consigo mismo no es transitiva", lambda: _forja_igual(es_transitiva({(1, 2), (2, 1)}), False, identidad=True))
check("sin parejas: simétrica y transitiva, pero no reflexiva", lambda: _forja_igual(es_simetrica(set()), True, identidad=True) and _forja_igual(es_transitiva(set()), True, identidad=True) and _forja_igual(es_reflexiva({1}, set()), False, identidad=True))
check("todas con todas es de equivalencia", lambda: _forja_igual(es_equivalencia({0, 1, 2}, _todo), True, identidad=True))
check("tener el mismo resto al dividir entre 3 es de equivalencia", lambda: _forja_igual(es_equivalencia(set(range(9)), {(x, y) for x in range(9) for y in range(9) if x % 3 == y % 3}), True, identidad=True))
check("menor o igual no lo es: falla la simétrica", lambda: _forja_igual(es_equivalencia({1, 2, 3}, {(x, y) for x in (1, 2, 3) for y in (1, 2, 3) if x <= y}), False, identidad=True))
check("estar a un paso no lo es: falla la transitiva", lambda: _forja_igual(es_equivalencia({1, 2, 3}, {(x, y) for x in (1, 2, 3) for y in (1, 2, 3) if abs(x - y) <= 1}), False, identidad=True))
check("si falta una consigo misma, no lo es", lambda: _forja_igual(es_equivalencia({1, 2, 3}, {(1, 1), (2, 2)}), False, identidad=True))
`),
  'md-5': py(`
check("biyectiva: una silla para cada uno", lambda: _forja_igual(tipo_de_funcion({"Ana", "Beto"}, {1, 2}, {"Ana": 2, "Beto": 1}), "biyectiva"))
check("inyectiva: sobra una silla", lambda: _forja_igual(tipo_de_funcion({"Ana", "Beto"}, {1, 2, 3}, {"Ana": 1, "Beto": 3}), "inyectiva"))
check("sobreyectiva: dos comparten", lambda: _forja_igual(tipo_de_funcion({"a", "b", "c"}, {1, 2}, {"a": 1, "b": 2, "c": 2}), "sobreyectiva"))
check("ninguna: comparten y además sobra", lambda: _forja_igual(tipo_de_funcion({"a", "b"}, {1, 2}, {"a": 1, "b": 1}), "ninguna"))
check("no es función si a alguien le falta salida", lambda: _forja_igual(tipo_de_funcion({"a", "b"}, {1, 2}, {"a": 1}), "no es función"))
check("no es función si la salida no está permitida", lambda: _forja_igual(tipo_de_funcion({"a"}, {1}, {"a": 7}), "no es función"))
check("no es función si aparece alguien de fuera", lambda: _forja_igual(tipo_de_funcion({"a"}, {1, 2}, {"a": 1, "z": 2}), "no es función"))
check("también con listas", lambda: _forja_igual(tipo_de_funcion([1, 2, 3], [2, 4, 6], {1: 2, 2: 4, 3: 6}), "biyectiva"))
`),
  'md-6': py(`${USA}
check("lo calculas tú, sin math ni itertools", lambda: not _usa("math", "itertools"))
from math import comb as _comb, factorial as _fact, perm as _perm
check("factorial", lambda: _forja_igual([factorial(n) for n in range(6)], [1, 1, 2, 6, 24, 120]))
check("factorial de 20, exacto", lambda: _forja_igual(factorial(20), _fact(20)))
check("podios de 8 personas", lambda: _forja_igual(permutaciones(8, 3), 336))
check("equipos de 3 entre 8", lambda: _forja_igual(combinaciones(8, 3), 56))
check("elegir todos o ninguno", lambda: _forja_igual(permutaciones(5, 5), 120) and _forja_igual(permutaciones(5, 0), 1) and _forja_igual(combinaciones(5, 5), 1) and _forja_igual(combinaciones(5, 0), 1))
check("no se puede elegir más de lo que hay", lambda: _forja_igual(permutaciones(3, 4), 0) and _forja_igual(combinaciones(3, 4), 0))
check("coincide con Python en todos los casos hasta 12", lambda: all(permutaciones(n, k) == _perm(n, k) and combinaciones(n, k) == _comb(n, k) for n in range(13) for k in range(15)))
check("números grandes, enteros y exactos", lambda: _forja_igual(combinaciones(60, 30), _comb(60, 30)) and _forja_igual(type(combinaciones(60, 30)), int, identidad=True) and _forja_igual(type(permutaciones(30, 12)), int, identidad=True) and _forja_igual(permutaciones(30, 12), _perm(30, 12)) and _forja_igual(combinaciones(70, 35), _comb(70, 35)) and _forja_igual(permutaciones(23, 19), _perm(23, 19)))
`),
  'md-7': py(`
check("la suma de 1 a n no falla", lambda: _forja_igual(primer_fallo(lambda i: i, lambda n: n * (n + 1) // 2, 100), None, identidad=True))
check("la suma de los impares es n al cuadrado", lambda: _forja_igual(primer_fallo(lambda i: 2 * i - 1, lambda n: n * n, 50), None, identidad=True))
check("una fórmula mala falla en el primero", lambda: _forja_igual(primer_fallo(lambda i: i, lambda n: n * (n + 1) // 2 + 5, 10), 1))
check("encuentra el primer fallo y no otro", lambda: _forja_igual(primer_fallo(lambda i: 1, lambda n: n if n < 7 else 0, 20), 7))
check("mira también el último", lambda: _forja_igual(primer_fallo(lambda i: 1, lambda n: n if n < 7 else 0, 7), 7) and _forja_igual(primer_fallo(lambda i: 1, lambda n: n if n < 7 else 0, 6), None, identidad=True))
check("el paso de una fórmula buena", lambda: all(paso_correcto(lambda i: i, lambda n: n * (n + 1) // 2, k) is True for k in range(1, 30)))
check("el paso puede funcionar con una fórmula falsa", lambda: _forja_igual(paso_correcto(lambda i: i, lambda n: n * (n + 1) // 2 + 5, 7), True, identidad=True))
check("el paso de una fórmula que no encaja", lambda: _forja_igual(paso_correcto(lambda i: i, lambda n: n * n, 3), False, identidad=True))
def _llamadas():
    veces = []
    primer_fallo(lambda i: veces.append(i) or i, lambda n: n * (n + 1) // 2, 200)
    return len(veces) <= 400
check("no vuelve a sumar desde el principio cada vez", _llamadas)
`),
  'md-8': py(`
check("grados", lambda: _forja_igual(grados(["A", "B", "C"], [("A", "B")]), {"A": 1, "B": 1, "C": 0}))
check("la suma de los grados es el doble de las aristas", lambda: _forja_igual(sum(grados([1, 2, 3, 4], [(1, 2), (2, 3), (3, 1), (3, 4)]).values()), 8))
check("uno solo está conectado", lambda: _forja_igual(esta_conectado(["A"], []), True, identidad=True))
check("si uno queda suelto, no", lambda: _forja_igual(esta_conectado(["A", "B", "C"], [("A", "B")]), False, identidad=True))
check("una fila de cinco", lambda: _forja_igual(esta_conectado([1, 2, 3, 4, 5], [(1, 2), (2, 3), (3, 4), (4, 5)]), True, identidad=True))
check("las vías van en los dos sentidos", lambda: _forja_igual(esta_conectado(["A", "B", "C"], [("B", "A"), ("C", "B")]), True, identidad=True) and _forja_igual(esta_conectado(["A", "B", "C"], [("C", "B"), ("B", "A")]), True, identidad=True))
check("un ciclo no lo atrapa", lambda: _forja_igual(esta_conectado([1, 2, 3], [(1, 2), (2, 3), (3, 1)]), True, identidad=True))
check("un ciclo y una pareja aparte: no", lambda: _forja_igual(esta_conectado([1, 2, 3, 4, 5], [(1, 2), (2, 3), (3, 1), (4, 5)]), False, identidad=True))
check("todos tienen vecinos y aun así no se llega", lambda: _forja_igual(esta_conectado([1, 2, 3, 4], [(1, 2), (3, 4)]), False, identidad=True))
check("una fila de 300", lambda: _forja_igual(esta_conectado(list(range(300)), [(i, i + 1) for i in range(299)]), True, identidad=True))
def _intactas():
    v, a = ["A", "B"], [("A", "B")]
    grados(v, a), esta_conectado(v, a)
    return v == ["A", "B"] and a == [("A", "B")]
check("no cambia lo que recibe", _intactas)
`),
  'md-9': py(`
from math import comb as _comb
_p = ["Ana", "Beto", "Caro", "Dani", "Eva"]
check("un grupo sin enemistades", lambda: _forja_igual(son_compatibles(("Ana", "Caro"), [("Ana", "Beto")]), True, identidad=True))
check("la enemistad vale en los dos sentidos", lambda: _forja_igual(son_compatibles(("Ana", "Beto"), [("Beto", "Ana")]), False, identidad=True) and _forja_igual(son_compatibles(("Ana", "Beto"), [("Ana", "Beto")]), False, identidad=True))
check("los enemigos no tienen que estar seguidos", lambda: _forja_igual(son_compatibles(("Ana", "Beto", "Caro"), [("Caro", "Ana")]), False, identidad=True))
check("el ejemplo del enunciado", lambda: _forja_igual([tuple(g) for g in grupos_posibles(_p[:3], 2, [("Beto", "Ana")])], [("Ana", "Caro"), ("Beto", "Caro")]))
check("sin enemistades salen todos", lambda: _forja_igual(len(grupos_posibles(_p, 3, [])), _comb(5, 3)))
check("respeta el orden de la lista", lambda: _forja_igual([tuple(g) for g in grupos_posibles(["Zoe", "Ana", "Luz"], 2, [])], [("Zoe", "Ana"), ("Zoe", "Luz"), ("Ana", "Luz")]))
check("dos enemistades a la vez", lambda: _forja_igual(sorted(tuple(g) for g in grupos_posibles(_p, 3, [("Ana", "Beto"), ("Dani", "Eva")])), [("Ana", "Caro", "Dani"), ("Ana", "Caro", "Eva"), ("Beto", "Caro", "Dani"), ("Beto", "Caro", "Eva")]))
check("cuántos se pierden", lambda: _forja_igual(cuantos_se_pierden(_p, 3, [("Ana", "Beto"), ("Dani", "Eva")]), 6) and _forja_igual(cuantos_se_pierden(_p[:3], 2, [("Beto", "Ana")]), 1))
check("sin enemistades no se pierde ninguno", lambda: _forja_igual(cuantos_se_pierden(_p, 2, []), 0))
check("no hay grupos de seis entre cinco", lambda: _forja_igual(list(grupos_posibles(_p, 6, [])), []) and _forja_igual(cuantos_se_pierden(_p, 6, []), 0))
`),
};
