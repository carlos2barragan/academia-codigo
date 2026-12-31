// Pruebas ejecutables del módulo "Matemáticas para la carrera" (Python). Sin red ni archivos.
// Los decimales se comparan con un margen; el nombre de cada prueba dice el caso.
const USA = require('./uso_python');
const py = require('./comparaciones');

const CERCA = `
def _cerca(x, y, margen=1e-6):
    if _coinciden(x, y, margen):
        return True
    _forja_fallo(x, y)

def _coinciden(x, y, margen):
    if isinstance(y, (list, tuple)):
        return isinstance(x, (list, tuple)) and len(x) == len(y) and all(_coinciden(a, b, margen) for a, b in zip(x, y))
    return x is not None and not isinstance(x, (list, tuple, str)) and abs(x - y) <= margen
`;

module.exports = {
  'mc-1': py(`${CERCA}
check("recta por (1, 2) y (3, 8): m = 3 y b = -1", lambda: _cerca(recta((1, 2), (3, 8)), (3, -1)) and _cerca(recta((3, 8), (1, 2)), (3, -1)))
check("recta que baja, por (0, 4) y (2, 0)", lambda: _cerca(recta((0, 4), (2, 0)), (-2, 4)))
check("recta horizontal, por (1, 5) y (4, 5): m = 0", lambda: _cerca(recta((1, 5), (4, 5)), (0, 5)))
check("recta vertical, por (2, 1) y (2, 9): None", lambda: _forja_igual(recta((2, 1), (2, 9)), None, identidad=True))
check("corte de 3x - 1 y x + 5: (3, 8)", lambda: _cerca(corte((3, -1), (1, 5)), (3, 8)))
check("corte de 2x + 1 y -x + 7: (2, 5)", lambda: _cerca(corte((2, 1), (-1, 7)), (2, 5)))
check("rectas con la misma pendiente: None", lambda: _forja_igual(corte((2, 1), (2, 5)), None, identidad=True))
check("dos soluciones: x² - 5x + 6", lambda: _cerca(raices(1, -5, 6), [2, 3]))
check("una sola solución: x² - 4x + 4", lambda: _cerca(raices(1, -4, 4), [2]))
check("ninguna solución real: x² + x + 1", lambda: _forja_igual(raices(1, 1, 1), []))
check("a distinto de 1: 2x² - 5x + 2 da 0,5 y 2", lambda: _cerca(raices(2, -5, 2), [0.5, 2]))
check("a negativo, de menor a mayor: -x² + 4 da -2 y 2", lambda: _cerca(raices(-1, 0, 4), [-2, 2]))
`),
  'mc-2': py(`${CERCA}
check("100 al 10 % en 3 periodos: 133,1", lambda: _cerca(crecer(100, 0.10, 3), 133.1))
check("0 periodos: no cambia", lambda: _cerca(crecer(250, 0.5, 0), 250))
check("una tasa negativa baja: 200 al -50 % en 2 da 50", lambda: _cerca(crecer(200, -0.5, 2), 50))
check("de 500 a 1.000 al 20 %: 4", lambda: _forja_igual(periodos_para(500, 1000, 0.20), 4))
check("de 1.000 a 1.400 al 10 %: 4", lambda: _forja_igual(periodos_para(1000, 1400, 0.10), 4))
check("doblar al 1 %: 70", lambda: _forja_igual(periodos_para(1, 2, 0.01), 70))
check("llegar justo cuenta: de 1 a 1.024 doblando son 10", lambda: _forja_igual(periodos_para(1, 1024, 1), 10))
check("llegar justo con decimales: de 500 a 720 al 20 % son 2, y de 1.000 a 1.728 son 3", lambda: _forja_igual(periodos_para(500, 720, 0.20), 2) and _forja_igual(periodos_para(1000, 1728, 0.20), 3))
check("si ya tienes la meta, 0", lambda: _forja_igual(periodos_para(100, 100, 0.1), 0) and _forja_igual(periodos_para(100, 50, 0.1), 0))
check("el resultado es un entero", lambda: isinstance(periodos_para(500, 1000, 0.20), int))
check("posición a los 0, 90, 180 y 270 grados", lambda: all(_cerca(posicion(10, g), p) for g, p in ((0, (10, 0)), (90, (0, 10)), (180, (-10, 0)), (270, (0, -10)))))
check("posición a los 30 grados, radio 2", lambda: _cerca(posicion(2, 30), (3 ** 0.5, 1)))
`),
  'mc-3': py(`${CERCA}
import math as _math
def _hueco(x): return (x * x - 1) / (x - 1)
def _salto(x): return x + 1 if x < 2 else 10
def _tapado(x): return 5 if x == 1 else x + 1
check("límite de (x² - 1) / (x - 1) en 1: 2", lambda: _cerca(limite(_hueco, 1), 2, 1e-3))
check("límite de una función normal: 5x - 2 en 3 da 13", lambda: _cerca(limite(lambda x: 5 * x - 2, 3), 13, 1e-3))
check("límite de sen(x) / x en 0: 1", lambda: _cerca(limite(lambda x: _math.sin(x) / x, 0), 1, 1e-3))
check("un límite que vale 0: x² en 0", lambda: _cerca(limite(lambda x: x * x, 0), 0, 1e-3))
check("con un salto en 2: None", lambda: _forja_igual(limite(_salto, 2), None, identidad=True))
check("un salto pequeño, de 0,01, también cuenta: None", lambda: _forja_igual(limite(lambda x: 0 if x < 2 else 0.01, 2), None, identidad=True) and _forja_igual(es_continua(lambda x: 0 if x < 2 else 0.01, 2), False, identidad=True))
check("1/x² en 0 se dispara: None", lambda: _forja_igual(limite(lambda x: 1 / (x * x), 0), None, identidad=True) and _forja_igual(limite(lambda x: -1 / (x * x), 0), None, identidad=True))
check("mira los lados y no el punto: x + 1 con un 5 puesto en x = 1", lambda: _cerca(limite(_tapado, 1), 2, 1e-3))
check("es continua: x² en 3 y x² en 0", lambda: _forja_igual(es_continua(lambda x: x * x, 3), True, identidad=True) and _forja_igual(es_continua(lambda x: x * x, 0), True, identidad=True))
check("un límite que vale 0 justo también cuenta: x en 0 es continua", lambda: _forja_igual(limite(lambda x: x, 0), 0) and _forja_igual(es_continua(lambda x: x, 0), True, identidad=True))
check("no es continua si no tiene valor en el punto", lambda: _forja_igual(es_continua(_hueco, 1), False, identidad=True))
check("no es continua si el valor no es el del límite", lambda: _forja_igual(es_continua(_tapado, 1), False, identidad=True))
check("no es continua si hay un salto", lambda: _forja_igual(es_continua(_salto, 2), False, identidad=True))
check("cero de x² - 2 entre 1 y 2", lambda: _forja_cerca(cero(lambda x: x * x - 2, 1, 2, 0.0001), 2 ** 0.5, 0.0001))
check("respeta el error que le pides: 0.00000001", lambda: _forja_cerca(cero(lambda x: x * x - 2, 1, 2, 0.00000001), 2 ** 0.5, 0.00000001))
check("cero si el trozo ya es más pequeño que el error", lambda: _forja_cerca(cero(lambda x: x - 0.00002, 0, 0.00005, 0.001), 0.00002, 0.001))
check("cero cuando la función baja: 3 - x entre 0 y 10", lambda: _forja_cerca(cero(lambda x: 3 - x, 0, 10, 0.0001), 3, 0.0001))
check("cero justo en el primer punto medio: x entre -1 y 1", lambda: abs(cero(lambda x: x, -1, 1, 0.001)) < 0.001)
def _pocas():
    veces = [0]
    def f(x):
        veces[0] += 1
        return x - 700.3
    return abs(cero(f, 0, 1000, 0.0001) - 700.3) < 0.0001 and veces[0] < 2000
check("parte por la mitad: pocas preguntas aunque el trozo mida 1.000", _pocas)
`),
  'mc-4': py(`${CERCA}
check("evaluar 9 + 2x - 6x² en 2: -11", lambda: _cerca(evaluar([9, 2, -6], 2), -11))
check("evaluar en 0 da el primer número", lambda: _cerca(evaluar([7, 5, 3], 0), 7) and _cerca(evaluar([4], 9), 4))
check("evaluar en un negativo: x³ en -2 da -8", lambda: _cerca(evaluar([0, 0, 0, 1], -2), -8))
check("derivar 9 + 2x - 6x² + 4x³", lambda: _cerca(derivar([9, 2, -6, 4]), [2, -12, 12]))
check("la derivada de un número solo es [0]", lambda: _cerca(derivar([7]), [0]))
check("derivar x⁵: los ceros guardan su sitio", lambda: _cerca(derivar([0, 0, 0, 0, 0, 1]), [0, 0, 0, 0, 5]))
check("tangente a x² en 3: y = 6x - 9", lambda: _cerca(tangente([0, 0, 1], 3), (6, -9)))
check("tangente a x³ - 3x² + 2 en 1: y = -3x + 3", lambda: _cerca(tangente([2, 0, -3, 1], 1), (-3, 3)))
check("tangente a un número solo: horizontal", lambda: _cerca(tangente([5], 2), (0, 5)))
def _intacta():
    p = [9, 2, -6]
    evaluar(p, 2); derivar(p); tangente(p, 1)
    return p == [9, 2, -6]
check("no cambia la lista que recibe", _intacta)
`),
  'mc-5': py(`${CERCA}
import math as _math
check("pendiente de x² en 3: 6", lambda: _cerca(pendiente(lambda x: x * x, 3), 6, 1e-3))
check("pendiente de seno en 0: 1", lambda: _cerca(pendiente(_math.sin, 0), 1, 1e-3))
check("pendiente cuando baja: -2x en 5 da -2", lambda: _cerca(pendiente(lambda x: -2 * x, 5), -2, 1e-3))
check("pendiente de x² en 0: 0, porque mira a los dos lados", lambda: _cerca(pendiente(lambda x: x * x, 0), 0, 1e-7))
check("un solo paso: x² desde 4 llega a 3,2", lambda: _cerca(bajar(lambda x: x * x, 4, vueltas=1), 3.2, 1e-3))
check("respeta el paso y las vueltas: x² desde 4, paso 0,25, 2 vueltas da 1", lambda: _cerca(bajar(lambda x: x * x, 4, 0.25, 2), 1, 1e-3))
check("0 vueltas: no se mueve", lambda: _cerca(bajar(lambda x: x * x, 4, vueltas=0), 4))
check("baja al fondo de (x - 3)² + 1 por los dos lados", lambda: _cerca(bajar(lambda x: (x - 3) ** 2 + 1, 0), 3, 1e-3) and _cerca(bajar(lambda x: (x - 3) ** 2 + 1, 8), 3, 1e-3))
check("con dos valles, llega al de su lado: (x² - 1)²", lambda: _cerca(bajar(lambda x: (x * x - 1) ** 2, 0.5), 1, 1e-3) and _cerca(bajar(lambda x: (x * x - 1) ** 2, -0.5), -1, 1e-3))
check("mejor corte de un cartón de 12: 2", lambda: _cerca(mejor_corte(12), 2, 1.1e-3))
check("mejor corte de un cartón de 30 y de uno de 1", lambda: _cerca(mejor_corte(30), 5, 1.1e-3) and _cerca(mejor_corte(1), 1 / 6, 1.1e-3))
`),
  'mc-6': py(`${CERCA}
check("punto (3, 4) por (2, 1): 10", lambda: _cerca(punto((3, 4), (2, 1)), 10))
check("punto en 3D, con negativos: (1, 2, 3) por (4, -5, 6) da 12", lambda: _cerca(punto((1, 2, 3), (4, -5, 6)), 12))
check("largo de (3, 4) y de (2, 3, 6)", lambda: _cerca(largo((3, 4)), 5) and _cerca(largo((2, 3, 6)), 7) and _cerca(largo((0, 0)), 0))
check("ángulo de 45 grados", lambda: _cerca(angulo((1, 0), (1, 1)), 45, 1e-4))
check("ángulo de 90 y de 180 grados", lambda: _cerca(angulo((3, 4), (4, -3)), 90, 1e-4) and _cerca(angulo((1, 2), (-2, -4)), 180, 1e-4))
check("ángulo de 90 grados en 3D y entre (-1, 1) y (-1, -1)", lambda: _cerca(angulo((1, 0, 0), (0, 0, 1)), 90, 1e-4) and _cerca(angulo((-1, 1), (-1, -1)), 90, 1e-4))
check("un vector consigo mismo forma 0 grados, aunque haya redondeo", lambda: all(_cerca(angulo(v, v), 0, 1e-4) for v in ((1, 1, 1), (0.1, 0.2, 0.3), (1, 3), (0.1, 0.7), (2, 3, 5))) and all(_cerca(angulo((i, j), (3 * i, 3 * j)), 0, 1e-4) for i in range(1, 12) for j in range(1, 12)))
check("avanzar 5 de (1, 1) hacia (7, 9): (4, 5)", lambda: _cerca(avanzar((1, 1), (7, 9), 5), (4, 5)))
check("avanzar hacia atrás y en 3D", lambda: _cerca(avanzar((5, 5), (5, 0), 2), (5, 3)) and _cerca(avanzar((0, 0, 0), (2, 3, 6), 3.5), (1, 1.5, 3)))
check("si el paso es más largo, se queda en el destino", lambda: _cerca(avanzar((1, 1), (2, 1), 5), (2, 1)))
check("si ya está en el destino, no se mueve", lambda: _cerca(avanzar((2, 3), (2, 3), 1), (2, 3)) and _cerca(avanzar((2, 3), (2, 3), 0), (2, 3)))
check("avanzar devuelve una tupla", lambda: isinstance(avanzar((1, 1), (7, 9), 5), tuple) and isinstance(avanzar((1, 1), (2, 1), 5), tuple))
`),
  'mc-7': py(`${USA}${CERCA}
def _m(f): return [list(x) for x in f]
check("transponer una de 2 × 3", lambda: _forja_igual(_m(transponer([[1, 2, 3], [4, 5, 6]])), [[1, 4], [2, 5], [3, 6]]))
check("transponer una sola fila", lambda: _forja_igual(_m(transponer([[1, 2, 3]])), [[1], [2], [3]]))
check("multiplicar dos de 2 × 2", lambda: _forja_igual(_m(multiplicar([[1, 2], [3, 4]], [[5, 6], [7, 8]])), [[19, 22], [43, 50]]))
check("el orden importa: al revés sale otra cosa", lambda: _forja_igual(_m(multiplicar([[5, 6], [7, 8]], [[1, 2], [3, 4]])), [[23, 34], [31, 46]]))
check("una de 2 × 3 por una de 3 × 1", lambda: _forja_igual(_m(multiplicar([[1, 2, 3], [4, 5, 6]], [[1], [0], [2]])), [[7], [16]]))
check("una de 3 × 1 por una de 1 × 2", lambda: _forja_igual(_m(multiplicar([[1], [2], [3]], [[4, 5]])), [[4, 5], [8, 10], [12, 15]]))
def _falla(a, b):
    try: multiplicar(a, b)
    except ValueError: return True
    return False
check("si los tamaños no encajan, ValueError", lambda: _falla([[1, 2, 3], [4, 5, 6]], [[1, 2, 3], [4, 5, 6]]) and _falla([[1, 2]], [[1, 2]]) and _falla([[1], [2]], [[1], [2]]))
check("girar 90 grados (2, 1) y (3, 0)", lambda: _cerca(girar([(2, 1), (3, 0)], 90), [(-1, 2), (0, 3)]))
check("girar 180 y -90 grados", lambda: _cerca(girar([(2, 1)], 180), [(-2, -1)]) and _cerca(girar([(2, 1)], -90), [(1, -2)]))
check("girar 45 grados (1, 0)", lambda: _cerca(girar([(1, 0)], 45), [(0.5 ** 0.5, 0.5 ** 0.5)]))
check("girar una lista vacía", lambda: _forja_igual(list(girar([], 30)), []))
def _intactas():
    a, b, p = [[1, 2], [3, 4]], [[5, 6], [7, 8]], [(2, 1)]
    transponer(a); multiplicar(a, b); girar(p, 90)
    return a == [[1, 2], [3, 4]] and b == [[5, 6], [7, 8]] and p == [(2, 1)]
check("no cambia las listas que recibe", _intactas)
check("lo haces tú, sin numpy", lambda: not _usa("numpy"))
`),
  'mc-8': py(`${USA}
from fractions import Fraction as _F
def _tres(): return [[1, 1, 1], [2, 1, -1], [1, -1, 1]]
check("dos ecuaciones: 2x + y = 11, x + y = 7", lambda: _forja_igual(resolver([[2, 1], [1, 1]], [11, 7]), [4, 3]))
check("tres ecuaciones, las de la lección", lambda: _forja_igual(resolver(_tres(), [6, 1, 2]), [1, 2, 3]))
check("un 0 en el sitio del pivote: y = 5, x + y = 7", lambda: _forja_igual(resolver([[0, 1], [1, 1]], [5, 7]), [2, 5]))
check("un 0 que aparece a mitad: x+y+z=6, x+y+2z=9, x+2y+z=8", lambda: _forja_igual(resolver([[1, 1, 1], [1, 1, 2], [1, 2, 1]], [6, 9, 8]), [1, 2, 3]))
check("solución exacta con fracciones: 3x = 1", lambda: _forja_igual(resolver([[3]], [1]), [_F(1, 3)]) and _forja_igual(resolver([[3, 1], [1, 3]], [1, 1]), [_F(1, 4), _F(1, 4)]))
check("clasificar: una", lambda: _forja_igual(clasificar([[2, 1], [1, 1]], [11, 7]), "una") and _forja_igual(clasificar(_tres(), [6, 1, 2]), "una"))
check("rectas paralelas: ninguna", lambda: _forja_igual(clasificar([[1, 2], [2, 4]], [3, 7]), "ninguna") and _forja_igual(resolver([[1, 2], [2, 4]], [3, 7]), None, identidad=True))
check("la misma recta: infinitas", lambda: _forja_igual(clasificar([[1, 1], [2, 2]], [2, 4]), "infinitas") and _forja_igual(resolver([[1, 1], [2, 2]], [2, 4]), None, identidad=True))
check("tres ecuaciones que dependen: la tercera es la suma", lambda: _forja_igual(clasificar([[1, 2, 3], [4, 5, 6], [5, 7, 9]], [1, 2, 3]), "infinitas") and _forja_igual(clasificar([[1, 2, 3], [4, 5, 6], [5, 7, 9]], [1, 2, 4]), "ninguna"))
check("falta el pivote de la primera columna: 0x + y = 1, 0x + 2y = 2 o 3", lambda: _forja_igual(clasificar([[0, 1], [0, 2]], [1, 2]), "infinitas") and _forja_igual(clasificar([[0, 1], [0, 2]], [1, 3]), "ninguna"))
check("tres veces x + y + z, con resultados 1, 2 y 1: ninguna", lambda: _forja_igual(clasificar([[1, 1, 1], [1, 1, 1], [1, 1, 1]], [1, 2, 1]), "ninguna"))
check("dos columnas sin pivote, z = 1 y z = 2: ninguna", lambda: _forja_igual(clasificar([[0, 0, 1], [0, 0, 1], [0, 0, 0]], [1, 2, 0]), "ninguna"))
check("todo ceros", lambda: _forja_igual(clasificar([[0, 0], [0, 0]], [0, 0]), "infinitas") and _forja_igual(clasificar([[0, 0], [0, 0]], [0, 1]), "ninguna"))
check("sin perder decimales: casi paralelas, con números enormes", lambda: _forja_igual(resolver([[10 ** 17, 1], [10 ** 17 + 1, 1]], [1, 2]), [1, 1 - 10 ** 17]))
check("parábola por (0, 1), (1, 2) y (2, 5): x² + 1", lambda: _forja_igual(tuple(parabola((0, 1), (1, 2), (2, 5))), (1, 0, 1)))
check("parábola por (-1, 6), (1, 0) y (3, 2): x² - 3x + 2", lambda: _forja_igual(tuple(parabola((-1, 6), (1, 0), (3, 2))), (1, -3, 2)))
def _intactas():
    a, b = _tres(), [6, 1, 2]
    resolver(a, b); clasificar(a, b)
    return a == _tres() and b == [6, 1, 2]
check("no cambia las listas que recibe", _intactas)
check("lo haces tú, sin numpy", lambda: not _usa("numpy"))
`),
};
