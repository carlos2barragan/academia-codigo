// Pruebas ejecutables de la ruta de pensamiento lógico (Python).
const py = (code) => ({ lang: 'python', code });

module.exports = {
  'log-1': py(`
check("separar([1,2,3,4,5])", lambda: separar([1, 2, 3, 4, 5]) == ([2, 4], [1, 3, 5]))
check("lista vacía da dos listas vacías", lambda: separar([]) == ([], []))
check("solo impares", lambda: separar([1, 3, 5]) == ([], [1, 3, 5]))
check("conserva el orden original", lambda: separar([8, 2, 6, 4]) == ([8, 2, 6, 4], []))
check("negativos: -3 es impar, -4 es par", lambda: separar([-3, -4]) == ([-4], [-3]))
check("no modifica la lista original", lambda: (lambda l: (separar(l), l)[1])([2, 1]) == [2, 1])
`),
  'log-2': py(`
check("mayor([3, 9, 2]) es 9", lambda: mayor([3, 9, 2]) == 9)
check("un solo elemento", lambda: mayor([7]) == 7)
check("negativos: mayor([-5, -2, -9]) es -2", lambda: mayor([-5, -2, -9]) == -2)
check("el mayor al principio", lambda: mayor([10, 1, 2]) == 10)
check("repetidos", lambda: mayor([4, 4, 4]) == 4)
def _vacia():
    try:
        mayor([])
    except ValueError:
        return True
    return False
check("lista vacía lanza ValueError", _vacia)
`),
  'log-3': py(`
check("2024 es bisiesto", lambda: es_bisiesto(2024) is True)
check("2023 no es bisiesto", lambda: es_bisiesto(2023) is False)
check("1900 no es bisiesto (múltiplo de 100)", lambda: es_bisiesto(1900) is False)
check("2000 es bisiesto (múltiplo de 400)", lambda: es_bisiesto(2000) is True)
check("2100 no es bisiesto", lambda: es_bisiesto(2100) is False)
check("1996 es bisiesto", lambda: es_bisiesto(1996) is True)
check("2400 es bisiesto", lambda: es_bisiesto(2400) is True)
`),
  'log-4': py(`
check("[4, 9, 1, 7] da 7", lambda: segundo_mayor([4, 9, 1, 7]) == 7)
check("[5, 5, 3] da 3 (duplicados cuentan una vez)", lambda: segundo_mayor([5, 5, 3]) == 3)
check("[2, 2, 2] da None", lambda: segundo_mayor([2, 2, 2]) is None)
check("lista vacía da None", lambda: segundo_mayor([]) is None)
check("un elemento da None", lambda: segundo_mayor([8]) is None)
check("dos elementos [1, 2] da 1", lambda: segundo_mayor([1, 2]) == 1)
check("negativos [-1, -5, -3] da -3", lambda: segundo_mayor([-1, -5, -3]) == -3)
check("mayor repetido al final [1, 9, 9] da 1", lambda: segundo_mayor([1, 9, 9]) == 1)
check("no modifica la lista original", lambda: (lambda l: (segundo_mayor(l), l)[1])([3, 1, 2]) == [3, 1, 2])
`),
  'log-5': py(`
check("fusiona [1,4,7] y [2,3,9,10]", lambda: fusionar([1, 4, 7], [2, 3, 9, 10]) == [1, 2, 3, 4, 7, 9, 10])
check("primera vacía", lambda: fusionar([], [1, 2]) == [1, 2])
check("segunda vacía", lambda: fusionar([1, 2], []) == [1, 2])
check("ambas vacías", lambda: fusionar([], []) == [])
check("conserva repetidos", lambda: fusionar([1, 2, 2], [2, 3]) == [1, 2, 2, 2, 3])
check("todo de a antes que b", lambda: fusionar([1, 2], [3, 4]) == [1, 2, 3, 4])
check("todo de b antes que a", lambda: fusionar([5, 6], [1, 2]) == [1, 2, 5, 6])
check("no modifica las entradas", lambda: (lambda a, b: (fusionar(a, b), a, b)[1:])([1, 3], [2]) == ([1, 3], [2]))
check("rápida con 200000 elementos", lambda: len(fusionar(list(range(0, 200000, 2)), list(range(1, 200000, 2)))) == 200000)
`),
  'log-6': py(`
check("[2,7,11,15] objetivo 9 da (0, 1)", lambda: dos_suman([2, 7, 11, 15], 9) == (0, 1))
check("[3,2,4] objetivo 6 da (1, 2)", lambda: dos_suman([3, 2, 4], 6) == (1, 2))
check("no usa el mismo elemento dos veces ([3] objetivo 6)", lambda: dos_suman([3], 6) is None)
check("[3,3] objetivo 6 da (0, 1)", lambda: dos_suman([3, 3], 6) == (0, 1))
check("sin solución devuelve None", lambda: dos_suman([1, 2, 3], 100) is None)
check("lista vacía devuelve None", lambda: dos_suman([], 5) is None)
check("negativos [-3, 4, 3, 90] objetivo 0", lambda: dos_suman([-3, 4, 3, 90], 0) == (0, 2))
check("rápida con 50000 elementos", lambda: dos_suman(list(range(50000)), 99997) == (49998, 49999))
`),
  'log-7': py(`
check("aplana [1, [2, [3, 4]], 5, []]", lambda: aplanar([1, [2, [3, 4]], 5, []]) == [1, 2, 3, 4, 5])
check("lista vacía", lambda: aplanar([]) == [])
check("ya plana", lambda: aplanar([1, 2, 3]) == [1, 2, 3])
check("solo anidados vacíos", lambda: aplanar([[], [[]]]) == [])
check("muy profunda", lambda: aplanar([[[[[[7]]]]]]) == [7])
check("conserva el orden", lambda: aplanar([[3, 2], [1, [0]]]) == [3, 2, 1, 0])
check("textos no se separan en letras", lambda: aplanar(["ab", ["cd"]]) == ["ab", "cd"])
check("no modifica la entrada", lambda: (lambda l: (aplanar(l), l)[1])([1, [2]]) == [1, [2]])
`),
  'log-8': py(`
def _simular(n):
    varillas = {"A": list(range(n, 0, -1)), "B": [], "C": []}
    for o, d in hanoi(n):
        if not varillas[o]:
            return False
        disco = varillas[o].pop()
        if varillas[d] and varillas[d][-1] < disco:
            return False
        varillas[d].append(disco)
    return varillas["C"] == list(range(n, 0, -1))
check("hanoi(1) es [('A', 'C')]", lambda: hanoi(1) == [("A", "C")])
check("hanoi(2) es [('A','B'),('A','C'),('B','C')]", lambda: hanoi(2) == [("A", "B"), ("A", "C"), ("B", "C")])
check("hanoi(3) usa 7 movimientos", lambda: len(hanoi(3)) == 7)
check("hanoi(6) usa 63 movimientos", lambda: len(hanoi(6)) == 63)
check("hanoi(0) no mueve nada", lambda: hanoi(0) == [])
check("simulación válida con 3 discos", lambda: _simular(3))
check("simulación válida con 5 discos", lambda: _simular(5))
`),
  'log-9': py(`
check("comprimir('aaabccdd') es a3b1c2d2", lambda: comprimir("aaabccdd") == "a3b1c2d2")
check("comprimir vacío es ''", lambda: comprimir("") == "")
check("un solo carácter", lambda: comprimir("z") == "z1")
check("repetición larga (12 aes)", lambda: comprimir("a" * 12) == "a12")
check("sin repetidos consecutivos", lambda: comprimir("abc") == "a1b1c1")
check("descomprimir('a3b1c2d2')", lambda: descomprimir("a3b1c2d2") == "aaabccdd")
check("descomprimir vacío", lambda: descomprimir("") == "")
check("descomprimir 'a12' da doce aes", lambda: descomprimir("a12") == "a" * 12)
check("ida y vuelta con texto mixto", lambda: descomprimir(comprimir("aabbbcaaaa")) == "aabbbcaaaa")
check("el último grupo no se pierde", lambda: comprimir("xyyy") == "x1y3")
`),
};
