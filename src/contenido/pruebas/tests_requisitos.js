// Pruebas ejecutables del módulo "Requisitos y diseño".
const py = require('./comparaciones');

const compra = `
def _compra():
    return {"antes": ["sesión"], "pasos": ["Elige viaje", "Elige puesto", "Paga", "Recibe tiquete"],
            "alternos": {"ocupado": (2, ["Avisa"], 2), "rechazado": (3, ["Libera el puesto"], None)}}
def _cajero():
    return {"antes": ["tarjeta", "billetes"], "pasos": ["Clave", "Cantidad", "Entrega"],
            "alternos": {"clave mala": (1, ["Avisa de la clave", "Cuenta un fallo"], 1), "tercera": (1, ["Se queda la tarjeta"], None),
                         "sin saldo": (2, [], 1), "recibo": (3, ["Imprime recibo"], 4)}}
`;

module.exports = {
  'rd-1': py(`
check("mayúsculas y comas no molestan", lambda: _forja_igual(vagas("Debe ser Rápido, y fácil.", ["fácil", "rápido", "moderno"]), ["fácil", "rápido"]))
check("solo palabras enteras: rapidez no es rapid", lambda: _forja_igual(vagas("La rapidez y la facilidad", ["rapid", "fácil", "la"]), ["la"]))
check("en el orden de la lista y una sola vez cada una", lambda: _forja_igual(vagas("fácil fácil moderno", ["moderno", "fácil"]), ["moderno", "fácil"]))
check("signos pegados por los dos lados", lambda: _forja_igual(vagas("(rápido)/¿fácil?", ["rápido", "fácil"]), ["rápido", "fácil"]))
check("sin palabras vagas, lista vacía", lambda: _forja_igual(vagas("Tarda 800 ms", ["rápido"]), []) and _forja_igual(vagas("", ["rápido"]), []))
check("3 de 4 es el 75 %: cumple", lambda: _forja_igual(cumple([200, 300, 900, 400], 800, 75), True, identidad=True))
check("3 de 4 no llega al 80 %", lambda: _forja_igual(cumple([200, 300, 900, 400], 800, 80), False, identidad=True))
check("un tiempo igual al límite cuenta", lambda: _forja_igual(cumple([800], 800, 100), True, identidad=True) and _forja_igual(cumple([801], 800, 100), False, identidad=True))
check("el promedio no engaña: 9 rápidas y una de 4100 no son el 95 %", lambda: _forja_igual(cumple([100] * 9 + [4100], 800, 95), False, identidad=True) and _forja_igual(cumple([100] * 9 + [4100], 800, 90), True, identidad=True))
check("no redondees: 2 de 3 no llega al 67 %, ni 18 de 19 al 95 %", lambda: _forja_igual(cumple([1, 1, 9], 5, 67), False, identidad=True) and _forja_igual(cumple([1] * 18 + [9], 1, 95), False, identidad=True))
check("los decimales no engañan: 57 de 100 es el 57 %, y 29 de 50, el 58 %", lambda: _forja_igual(cumple([1] * 57 + [9] * 43, 1, 57), True, identidad=True) and _forja_igual(cumple([1] * 29 + [9] * 21, 1, 58), True, identidad=True))
check("con 0 % cumple siempre", lambda: _forja_igual(cumple([900, 900], 800, 0), True, identidad=True))
check("99 % de 30 días son 432 minutos", lambda: _forja_cerca(caida_permitida(99, 30), 432, 0.001))
check("99.9 % de 30 días son 43.2 minutos", lambda: _forja_cerca(caida_permitida(99.9, 30), 43.2, 0.001))
check("99.5 % de 7 días son 50.4 minutos, y 100 % no deja ninguno", lambda: _forja_cerca(caida_permitida(99.5, 7), 50.4, 0.001) and abs(caida_permitida(100, 30)) < 0.001)
`),
  'rd-2': py(`${compra}
check("el día en que todo va bien", lambda: _forja_igual(list(recorrer(_compra(), ["sesión"], [])), ["Elige viaje", "Elige puesto", "Paga", "Recibe tiquete"]))
check("puesto ocupado: avisa y vuelve al paso 2", lambda: _forja_igual(list(recorrer(_compra(), ["sesión"], ["ocupado"])), ["Elige viaje", "Elige puesto", "Avisa", "Elige puesto", "Paga", "Recibe tiquete"]))
check("pago rechazado: termina ahí", lambda: _forja_igual(list(recorrer(_compra(), ["sesión"], ["rechazado"])), ["Elige viaje", "Elige puesto", "Paga", "Libera el puesto"]))
check("sin sesión no empieza", lambda: _forja_igual(list(recorrer(_compra(), [], [])), []) and _forja_igual(list(recorrer(_compra(), ["otra cosa"], ["ocupado"])), []))
check("hacen falta todas las condiciones de antes", lambda: _forja_igual(list(recorrer(_cajero(), ["tarjeta"], [])), []) and _forja_igual(list(recorrer(_cajero(), ["billetes", "tarjeta", "sol"], [])), ["Clave", "Cantidad", "Entrega"]))
check("ocupado dos veces pasa dos veces", lambda: _forja_igual(list(recorrer(_compra(), ["sesión"], ["ocupado", "ocupado"])), ["Elige viaje", "Elige puesto", "Avisa", "Elige puesto", "Avisa", "Elige puesto", "Paga", "Recibe tiquete"]))
check("un suceso espera a su paso aunque vaya antes en la lista", lambda: _forja_igual(list(recorrer(_compra(), ["sesión"], ["rechazado", "ocupado"])), ["Elige viaje", "Elige puesto", "Avisa", "Elige puesto", "Paga", "Libera el puesto"]))
check("si sirven dos en el mismo paso, el que va antes en sucesos", lambda: _forja_igual(list(recorrer(_cajero(), ["tarjeta", "billetes"], ["tercera", "clave mala"])), ["Clave", "Se queda la tarjeta"]) and _forja_igual(list(recorrer(_cajero(), ["tarjeta", "billetes"], ["clave mala", "tercera"])), ["Clave", "Avisa de la clave", "Cuenta un fallo", "Clave", "Se queda la tarjeta"]))
check("un alternativo puede no tener textos y volver más atrás", lambda: _forja_igual(list(recorrer(_cajero(), ["tarjeta", "billetes"], ["sin saldo"])), ["Clave", "Cantidad", "Clave", "Cantidad", "Entrega"]))
check("volver a un paso que no existe es acabar", lambda: _forja_igual(list(recorrer(_cajero(), ["tarjeta", "billetes"], ["recibo"])), ["Clave", "Cantidad", "Entrega", "Imprime recibo"]))
check("un alternativo puede saltar hacia delante", lambda: _forja_igual(list(recorrer({"antes": [], "pasos": ["A", "B", "C"], "alternos": {"atajo": (1, ["x"], 3)}}, [], ["atajo"])), ["A", "x", "C"]))
check("clave mala dos veces, con otro suceso en medio de la lista", lambda: _forja_igual(list(recorrer(_cajero(), ["tarjeta", "billetes"], ["clave mala", "recibo", "clave mala"])), ["Clave", "Avisa de la clave", "Cuenta un fallo", "Clave", "Avisa de la clave", "Cuenta un fallo", "Clave", "Cantidad", "Entrega", "Imprime recibo"]))
check("un suceso desconocido se ignora", lambda: _forja_igual(list(recorrer(_compra(), ["sesión"], ["terremoto", "rechazado"])), ["Elige viaje", "Elige puesto", "Paga", "Libera el puesto"]))
check("falta probar el pago rechazado", lambda: _forja_igual(list(sin_probar(_compra(), [(["sesión"], ["ocupado"])])), ["rechazado"]))
check("un alternativo sin textos también cuenta como probado", lambda: _forja_igual(list(sin_probar(_cajero(), [(["tarjeta", "billetes"], ["sin saldo"])])), ["clave mala", "tercera", "recibo"]))
check("sin pruebas faltan todos, en el orden del caso", lambda: _forja_igual(list(sin_probar(_cajero(), [])), ["clave mala", "tercera", "sin saldo", "recibo"]))
check("entre varias pruebas se cubren todos", lambda: _forja_igual(list(sin_probar(_compra(), [(["sesión"], ["ocupado"]), (["sesión"], ["rechazado"])])), []))
check("si no empezó, no probó nada", lambda: _forja_igual(list(sin_probar(_compra(), [([], ["ocupado", "rechazado"])])), ["ocupado", "rechazado"]))
check("si la historia acabó antes, tampoco lo probó", lambda: _forja_igual(list(sin_probar(_cajero(), [(["tarjeta", "billetes"], ["tercera", "sin saldo"])])), ["clave mala", "sin saldo", "recibo"]))
def _intacto():
    c, h, s = _compra(), ["sesión"], ["ocupado", "rechazado"]
    recorrer(c, h, s); sin_probar(c, [(h, s)])
    return c == _compra() and h == ["sesión"] and s == ["ocupado", "rechazado"]
check("no cambia lo que recibe", _intacto)
`),
  'rd-3': py(`
def _error(f):
    try: f()
    except ValueError: return True
    return False
check("las tres tarifas de 40000", lambda: _forja_igual((Tarifa().aplicar(40000), TarifaEstudiante().aplicar(40000), TarifaMayor().aplicar(40000)), (40000, 32000, 20000)))
check("salen números enteros: 999 da 799 y 499", lambda: _forja_igual((TarifaEstudiante().aplicar(999), TarifaMayor().aplicar(999)), (799, 499)) and _forja_igual(TarifaEstudiante().aplicar(997), 797) and _forja_igual(type(TarifaMayor().aplicar(1000)), int, identidad=True))
check("el triángulo es herencia: son hijas de Tarifa", lambda: issubclass(TarifaEstudiante, Tarifa) and issubclass(TarifaMayor, Tarifa) and not issubclass(TarifaMayor, TarifaEstudiante))
check("el tiquete guarda sus tres datos", lambda: _forja_igual(vars(Tiquete("Ana", 2, 100)), {"pasajero": "Ana", "puesto": 2, "valor": 100}))
def _vende():
    v = Viaje("Tunja", 40000, 3)
    t = v.vender("Ana", 2, TarifaEstudiante())
    return isinstance(t, Tiquete) and (t.pasajero, t.puesto, t.valor) == ("Ana", 2, 32000) and list(v.libres()) == [1, 3] and v.total() == 32000
check("vender devuelve el tiquete y ocupa el puesto", _vende)
check("un viaje nuevo: todos libres y total 0", lambda: _forja_igual(list(Viaje("Cali", 100, 4).libres()), [1, 2, 3, 4]) and _forja_igual(Viaje("Cali", 100, 4).total(), 0))
def _ocupado():
    v = Viaje("Tunja", 40000, 2)
    v.vender("Ana", 1, Tarifa())
    return _error(lambda: v.vender("Beto", 1, Tarifa())) and list(v.libres()) == [2] and v.total() == 40000
check("no vende dos veces el mismo puesto, y no guarda nada", _ocupado)
def _fuera():
    v = Viaje("Tunja", 40000, 2)
    return all(_error(lambda n=n: v.vender("Ana", n, Tarifa())) for n in (0, 3, -1)) and v.total() == 0 and list(v.libres()) == [1, 2]
check("rechaza los puestos 0, -1 y el que se pasa", _fuera)
def _ultimo():
    v = Viaje("Tunja", 10, 2)
    v.vender("Ana", 2, Tarifa()); v.vender("Beto", 1, TarifaMayor())
    return list(v.libres()) == [] and v.total() == 15
check("se puede vender el último puesto", _ultimo)
def _nueva():
    class _Promo(Tarifa):
        def aplicar(self, precio): return 7
    return Viaje("Tunja", 40000, 2).vender("Ana", 1, _Promo()).valor == 7
def _hija():
    class _Beca(TarifaEstudiante):
        def aplicar(self, precio): return 0
    return Viaje("Tunja", 40000, 2).vender("Ana", 1, _Beca()).valor == 0
check("una hija de TarifaEstudiante también hace su propia cuenta", _hija)
check("una tarifa inventada mañana funciona sin tocar Viaje", _nueva)
def _dos():
    a, b = Viaje("Tunja", 10, 2), Viaje("Cali", 10, 2)
    a.vender("Ana", 1, Tarifa())
    return list(b.libres()) == [1, 2] and b.total() == 0
check("dos viajes no comparten tiquetes", _dos)
def _precio():
    v = Viaje("Tunja", 100, 2)
    t = v.vender("Ana", 1, Tarifa()); v.precio = 500
    return t.valor == 100 and v.total() == 100 and v.vender("Beto", 2, Tarifa()).valor == 500
check("subir el precio no cambia lo ya vendido", _precio)
check("en Viaje solo son públicos destino y precio", lambda: _forja_igual({n for n in vars(Viaje("Tunja", 10, 2)) if not n.startswith("_")}, {"destino", "precio"}) and _forja_igual(Viaje("Tunja", 10, 2).destino, "Tunja"))
`),
  'rd-4': py(`
_bien = [("pide", "Web", "Servidor", "comprar"), ("pide", "Servidor", "Banco", "cobrar"),
         ("responde", "Banco", "Servidor", "aprobado"), ("responde", "Servidor", "Web", "tiquete")]
def _p(de, a): return ("pide", de, a, de + a)
def _r(de, a): return ("responde", de, a, "ok")
check("columnas en orden de aparición", lambda: _forja_igual(list(columnas(_bien)), ["Web", "Servidor", "Banco"]) and _forja_igual(list(columnas([])), []))
check("columnas: primero quien habla, después quien escucha", lambda: _forja_igual(list(columnas([_p("Z", "A"), _p("A", "M")])), ["Z", "A", "M"]))
check("un diagrama correcto da 0", lambda: _forja_igual(primer_error(_bien), 0))
check("vacío o sin terminar no es error", lambda: _forja_igual(primer_error([]), 0) and _forja_igual(primer_error(_bien[:2]), 0))
check("el Servidor responde mientras espera al Banco: error en el 3", lambda: _forja_igual(primer_error([_bien[0], _bien[1], _bien[3]]), 3))
check("quien espera no puede pedir otra cosa", lambda: _forja_igual(primer_error([_p("A", "B"), _p("A", "C")]), 2))
check("no puede hablar alguien sin turno", lambda: _forja_igual(primer_error([_p("A", "B"), _p("C", "D")]), 2))
check("la respuesta va a quien preguntó", lambda: _forja_igual(primer_error([_p("A", "B"), _p("B", "C"), _r("C", "A")]), 3))
check("nadie responde si no le han pedido nada", lambda: _forja_igual(primer_error([_r("A", "B")]), 1) and _forja_igual(primer_error([_p("A", "B"), _r("B", "A"), _r("A", "B")]), 3))
check("quien empezó puede volver a pedir", lambda: _forja_igual(primer_error([_p("A", "B"), _r("B", "A"), _p("A", "C"), _r("C", "A")]), 0))
check("cuando nadie debe nada, solo sigue quien empezó", lambda: _forja_igual(primer_error([_p("A", "B"), _r("B", "A"), _p("B", "A")]), 3))
check("pedirse algo a sí mismo", lambda: _forja_igual(primer_error([_p("A", "B"), _p("B", "B"), _r("B", "B"), _r("B", "A")]), 0) and _forja_igual(primer_error([_p("A", "B"), _p("B", "B"), _r("B", "A")]), 3))
check("dos peticiones seguidas del mismo a distintos", lambda: _forja_igual(primer_error([_p("A", "B"), _p("B", "C"), _r("C", "B"), _p("B", "D"), _r("D", "B"), _r("B", "A")]), 0))
check("da el primer error, no el último", lambda: _forja_igual(primer_error([_p("A", "B"), _p("A", "C"), _r("X", "Y")]), 2))
check("pendientes, de la más antigua a la más nueva", lambda: _forja_igual(list(pendientes(_bien[:2])), ["comprar", "cobrar"]) and _forja_igual(list(pendientes(_bien[:3])), ["comprar"]))
check("una respuesta cierra la última petición, no otra", lambda: _forja_igual(list(pendientes([_p("A", "B"), _r("B", "A"), _p("A", "C")])), ["AC"]) and _forja_igual(list(pendientes([("pide", "A", "B", "x"), _r("B", "A"), ("pide", "A", "B", "y")])), ["y"]))
check("la misma pareja puede tener dos abiertas: se cierra la más nueva", lambda: _forja_igual(list(pendientes([("pide", "A", "B", "x"), ("pide", "B", "A", "y"), ("pide", "A", "B", "z"), _r("B", "A")])), ["x", "y"]))
check("si todo se respondió, no hay pendientes", lambda: _forja_igual(list(pendientes(_bien)), []) and _forja_igual(list(pendientes([])), []))
def _intacta():
    m = list(_bien); columnas(m); primer_error(m); pendientes(m)
    return m == _bien
check("no cambia la lista", _intacta)
`),
  'rd-5': py(`
_compra = [("inicio", "elegir"), ("elegir", "pagar"), ("elegir", "elegir otro"), ("elegir otro", "elegir"), ("pagar", "tiquete"), ("pagar", "revisión"), ("tiquete", "fin")]
def _f(t): return [tuple(x.split(">")) for x in t.split()]
_dos = _f("i>a a>b a>c b>d c>d d>e d>g e>f g>f")
check("un rombo: complejidad 2", lambda: _forja_igual(complejidad(_f("i>a a>b a>f b>f")), 2))
check("todo seguido: complejidad 1", lambda: _forja_igual(complejidad(_f("i>a a>f")), 1))
check("dos rombos seguidos: complejidad 3", lambda: _forja_igual(complejidad(_dos), 3))
check("un camino, sin repetir pasos", lambda: _forja_igual([list(c) for c in caminos(_compra, "inicio", "fin")], [["inicio", "elegir", "pagar", "tiquete", "fin"]]))
check("dos rombos seguidos: 4 caminos, en el orden de las flechas", lambda: _forja_igual(["".join(c) for c in caminos(_dos, "i", "f")], ["iabdef", "iabdgf", "iacdef", "iacdgf"]))
check("una flecha directa también es un camino", lambda: _forja_igual(["".join(c) for c in caminos(_f("i>f i>a a>f"), "i", "f")], ["if", "iaf"]))
check("sigue cada flecha hasta el final: primero iabf y después if", lambda: _forja_igual(["".join(c) for c in caminos(_f("i>a a>b b>f i>f"), "i", "f")], ["iabf", "if"]))
check("si no se llega, no hay caminos", lambda: _forja_igual(list(caminos(_f("i>a b>f"), "i", "f")), []))
check("vueltas largas no lo cuelgan", lambda: _forja_igual(["".join(c) for c in caminos(_f("i>a a>b b>c c>a c>f"), "i", "f")], ["iabcf"]))
check("revisión no tiene salida", lambda: _forja_igual(list(atascados(_compra, "inicio", "fin")), ["revisión"]))
check("volver atrás para llegar no es estar atascado", lambda: _forja_igual(list(atascados(_f("i>a a>b b>a a>f"), "i", "f")), []))
check("dos pasos que solo se llaman entre ellos están atascados", lambda: _forja_igual(list(atascados(_f("i>a a>f a>x x>y y>x"), "i", "f")), ["x", "y"]))
check("en orden de aparición, no alfabético", lambda: _forja_igual(list(atascados(_f("i>z i>b i>f"), "i", "f")), ["z", "b"]))
check("aparición: primero de y después a, flecha por flecha", lambda: _forja_igual(list(atascados(_f("i>m i>x x>y y>x i>f"), "i", "f")), ["m", "x", "y"]))
check("mira todo lo que se alcanza, aunque el fin esté cerca", lambda: _forja_igual(list(atascados(_f("i>f i>x x>y"), "i", "f")), ["x", "y"]))
check("un paso al que nadie llega no cuenta", lambda: _forja_igual(list(atascados(_f("i>f q>w"), "i", "f")), []))
check("si nada llega al fin, el inicio también está atascado", lambda: _forja_igual(list(atascados(_f("i>a b>f"), "i", "f")), ["i", "a"]))
def _intacta():
    f = list(_compra); complejidad(f); caminos(f, "inicio", "fin"); atascados(f, "inicio", "fin")
    return f == _compra
check("no cambia la lista de flechas", _intacta)
`),
  'rd-6': py(`
def _c(a, b): return len(a) == len(b) and all(abs(x - y) < 0.001 for x, y in zip(a, b))
def _error(*t):
    try: pert(*t)
    except ValueError: return True
    return False
check("conectar el banco: 5 días, sigma 1.667", lambda: _c(pert(2, 4, 12), (5, 10 / 6)))
check("una tarea sin dudas tiene sigma 0", lambda: _c(pert(3, 3, 3), (3, 0)))
check("con decimales: 0.5, 1 y 3", lambda: _c(pert(0.5, 1, 3), (1.25, 2.5 / 6)))
check("rechaza un optimista mayor que el probable", lambda: _error(5, 4, 6))
check("rechaza un pesimista menor que el probable", lambda: _error(1, 4, 3) and _error(6, 4, 2))
check("rango de una tarea", lambda: _c(rango([(2, 4, 12)]), (5 - 20 / 6, 5 + 20 / 6)))
check("rango de tres tareas: de 6.349 a 13.651", lambda: _c(rango([(1, 2, 3), (2, 4, 12), (1, 3, 5)]), (6.34852, 13.65148)))
check("sigmas 3 y 4 dan 5, no 7", lambda: _c(rango([(0, 9, 18), (0, 12, 24)]), (11, 31)))
check("sin dudas, el rango es un punto", lambda: _c(rango([(3, 3, 3), (2, 2, 2)]), (5, 5)))
check("quedan 90 a 20 por sprint: 5", lambda: _forja_igual(sprints(90, [14, 22, 18, 20]), 5))
check("60 a 20 por sprint son 3 justos", lambda: _forja_igual(sprints(60, [14, 22, 18, 20]), 3))
check("un punto de más pide otro sprint: 61", lambda: _forja_igual(sprints(61, [14, 22, 18, 20]), 4))
check("con menos de tres velocidades usa las que hay", lambda: _forja_igual(sprints(30, [10]), 3) and _forja_igual(sprints(30, [10, 20]), 2))
check("un sprint de velocidad 0 también cuenta en la media", lambda: _forja_igual(sprints(30, [50, 10, 0, 20]), 3))
check("la media no se redondea ni es la del medio", lambda: _forja_igual(sprints(19, [6, 7, 7]), 3) and _forja_igual(sprints(14, [6, 7, 7]), 3) and _forja_igual(sprints(60, [10, 10, 40]), 3))
check("los decimales no regalan un sprint: 130 con 8, 8 y 10 son 15", lambda: _forja_igual(sprints(130, [8, 8, 10]), 15))
check("si no queda nada, 0 sprints", lambda: _forja_igual(sprints(0, [10, 10, 10]), 0))
check("devuelve un número entero", lambda: isinstance(sprints(90, [20, 20, 20]), int))
def _intacta():
    v = [14, 22, 18, 20]; sprints(50, v)
    return v == [14, 22, 18, 20]
check("no cambia la lista de velocidades", _intacta)
`),
  'rd-7': py(`
def _plan(): return {"diseño": (3, []), "pagos": (5, ["diseño"]), "correo": (2, ["diseño"]), "pruebas": (4, ["pagos", "correo"])}
def _reves(): return dict(reversed(list(_plan().items())))
def _f(t): return {k: tuple(v) for k, v in fechas(t).items()}
def _circulo(t):
    try: fechas(t)
    except ValueError: return True
    return False
check("fechas del plan", lambda: _forja_igual(_f(_plan()), {"diseño": (0, 3), "pagos": (3, 8), "correo": (3, 5), "pruebas": (8, 12)}))
check("da igual el orden del diccionario", lambda: _forja_igual(_f(_reves()), _f(_plan())) and _forja_igual(dict(holguras(_reves())), dict(holguras(_plan()))))
check("espera a la última, no a la primera ni a la que está al final de la lista", lambda: _forja_igual(_f({"a": (9, []), "b": (4, []), "c": (1, ["a", "b"])})["c"], (9, 10)))
check("las que no esperan a nadie empiezan el día 0", lambda: _forja_igual(_f({"a": (2, []), "b": (5, [])}), {"a": (0, 2), "b": (0, 5)}))
check("dos tareas que se esperan: ValueError", lambda: _circulo({"a": (1, ["b"]), "b": (1, ["a"])}))
check("un círculo escondido detrás de otras", lambda: _circulo({"x": (1, []), "a": (1, ["x", "c"]), "b": (1, ["a"]), "c": (1, ["b"])}))
check("holguras del plan: el correo tiene 3", lambda: _forja_igual(dict(holguras(_plan())), {"diseño": 0, "pagos": 0, "correo": 3, "pruebas": 0}))
check("una tarea suelta tiene holgura hasta el final", lambda: _forja_igual(dict(holguras({"a": (2, []), "b": (5, [])})), {"a": 3, "b": 0}))
check("la holgura mira a todas las que la esperan", lambda: _forja_igual(dict(holguras({"a": (1, []), "b": (2, ["a"]), "c": (6, ["a"]), "d": (1, ["b"])})), {"a": 0, "b": 3, "c": 0, "d": 3}))
check("holgura que se comparte en cadena", lambda: _forja_igual(dict(holguras({"comprar": (2, []), "cocinar": (3, ["comprar"]), "limpiar": (1, []), "mesa": (1, ["limpiar"]), "servir": (1, ["cocinar", "mesa"])})), {"comprar": 0, "cocinar": 0, "limpiar": 3, "mesa": 3, "servir": 0}))
check("ruta crítica del plan", lambda: _forja_igual(list(ruta_critica(_plan())), ["diseño", "pagos", "pruebas"]))
check("ordenada por el día en que empiezan", lambda: _forja_igual(list(ruta_critica(_reves())), ["diseño", "pagos", "pruebas"]))
check("ordena por cuándo empiezan, no por cuándo acaban", lambda: _forja_igual(list(ruta_critica({"a": (5, []), "b": (2, []), "c": (3, ["b"])})), ["a", "b", "c"]))
check("si el correo tarda 6, la ruta cambia", lambda: _forja_igual(list(ruta_critica({**_plan(), "correo": (6, ["diseño"])})), ["diseño", "correo", "pruebas"]))
check("dos rutas críticas a la vez, en el orden del diccionario", lambda: _forja_igual(list(ruta_critica({"z": (2, []), "y": (3, ["z"]), "b": (3, ["z"])})), ["z", "y", "b"]))
check("una sola tarea", lambda: _forja_igual(list(ruta_critica({"a": (4, [])})), ["a"]) and _forja_igual(dict(holguras({"a": (4, [])})), {"a": 0}))
def _intacto():
    t = _plan(); fechas(t); holguras(t); ruta_critica(t)
    return t == _plan()
check("no cambia el diccionario", _intacto)
`),
  'rd-8': py(`
_en = [("RF-1", "CU-1"), ("CU-1", "Viaje"), ("Viaje", "P-1"), ("RF-2", "CU-2")]
def _ped(): return [("buscar", 2, 3, []), ("pagar", 1, 5, ["elegir"]), ("elegir", 1, 3, []), ("cupones", 3, 2, [])]
def _error(*t):
    try: planear(*t)
    except ValueError: return True
    return False
def _pl(*t): return [list(s) for s in planear(*t)]
check("todo lo que cuelga de RF-1, no solo lo de al lado", lambda: _forja_igual(list(afectados(_en, "RF-1")), ["CU-1", "P-1", "Viaje"]))
check("desde la mitad, solo hacia delante", lambda: _forja_igual(list(afectados(_en, "Viaje")), ["P-1"]) and _forja_igual(list(afectados(_en, "P-1")), []))
check("si se llega por dos lados, sale una vez", lambda: _forja_igual(list(afectados([("a", "c"), ("a", "b"), ("b", "d"), ("c", "d")], "a")), ["b", "c", "d"]))
check("un círculo no lo cuelga ni incluye el propio código", lambda: _forja_igual(list(afectados([("a", "b"), ("b", "a")], "a")), ["b"]))
check("RF-2 no llega a ninguna prueba", lambda: _forja_igual(list(sin_prueba(_en, ["RF-1", "RF-2"])), ["RF-2"]))
check("un requisito sin enlaces tampoco, y en el orden de la lista", lambda: _forja_igual(list(sin_prueba(_en, ["RF-9", "RF-1", "RF-2"])), ["RF-9", "RF-2"]))
check("PAGO no es una prueba: las pruebas empiezan por P-", lambda: _forja_igual(list(sin_prueba([("RF-1", "PAGO"), ("RF-2", "TOP-1")], ["RF-1", "RF-2"])), ["RF-1", "RF-2"]))
check("el plan del ejemplo", lambda: _forja_igual(_pl(_ped(), 8), [["elegir", "pagar"], ["buscar", "cupones"]]))
check("con todo en un sprint, el orden respeta las esperas", lambda: _forja_igual(_pl(_ped(), 13), [["elegir", "pagar", "buscar", "cupones"]]))
check("si el más urgente no cabe, entra otro", lambda: _forja_igual(_pl([("a", 1, 5, []), ("b", 2, 5, []), ("c", 3, 3, [])], 8), [["a", "c"], ["b"]]))
check("lo que llena justo el sprint cabe", lambda: _forja_igual(_pl([("a", 1, 8, [])], 8), [["a"]]))
check("con empate, el que va antes en la lista", lambda: _forja_igual(_pl([("z", 1, 2, []), ("a", 1, 2, []), ("m", 1, 2, [])], 4), [["z", "a"], ["m"]]))
check("el empate no mira los puntos", lambda: _forja_igual(_pl([("z", 1, 3, []), ("a", 1, 2, [])], 3), [["z"], ["a"]]) and _forja_igual(_pl([("z", 1, 2, []), ("a", 1, 3, [])], 3), [["z"], ["a"]]))
check("si espera a dos, hacen falta las dos", lambda: _forja_igual(_pl([("c", 1, 1, ["a", "b"]), ("a", 2, 1, []), ("b", 3, 1, [])], 9), [["a", "b", "c"]]) and _forja_igual(_pl([("pagar", 1, 2, ["elegir", "sesión"]), ("elegir", 2, 2, []), ("sesión", 3, 2, [])], 4), [["elegir", "sesión"], ["pagar"]]))
check("al planear uno, otro más urgente empieza a servir", lambda: _forja_igual(_pl([("base", 2, 1, []), ("otro", 3, 1, []), ("urgente", 1, 1, ["base"])], 2), [["base", "urgente"], ["otro"]]))
check("un requisito más grande que el sprint: ValueError", lambda: _error([("a", 1, 9, [])], 8) and _error([("b", 1, 2, []), ("a", 1, 9, [])], 8))
check("dos que se esperan: ValueError", lambda: _error([("a", 1, 1, ["b"]), ("b", 1, 1, ["a"])], 8))
check("sin requisitos no hay sprints", lambda: _forja_igual(_pl([], 8), []))
def _intactas():
    p, e = _ped(), list(_en); planear(p, 8); afectados(e, "RF-1"); sin_prueba(e, ["RF-1"])
    return p == _ped() and e == _en
check("no cambia las listas", _intactas)
`),
};
