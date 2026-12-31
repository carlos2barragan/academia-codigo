// Pruebas ejecutables de "Revisa el código de la IA" (rv-1 a rv-8) y del reto de monitoreo (cl-11). Python sin red ni archivos.
const py = (code) => ({ lang: 'python', code });

const LANZA = `
def _lanza(f):
    try:
        f()
    except ValueError:
        return True
    except BaseException:
        return False
    return False
`;

module.exports = {
  'rv-1': py(`${LANZA}
check("los tres que probó la IA", lambda: [costo_envio(n) for n in (10, 30, 80)] == [5, 3, 0])
check("justo 20 cuesta 3", lambda: costo_envio(20) == 3)
check("justo 50 es gratis", lambda: costo_envio(50) == 0)
check("al lado de los bordes", lambda: [costo_envio(n) for n in (19.99, 20.01, 49.99, 50.01)] == [5, 3, 3, 0])
check("un total de 0 cuesta 5", lambda: costo_envio(0) == 5)
check("un total negativo: ValueError", lambda: _lanza(lambda: costo_envio(-1)) and _lanza(lambda: costo_envio(-0.01)))
`),
  'rv-2': py(`
import json as _j
_c = lambda *p: contactos(_j.dumps(list(p)))
check("lee el JSON y devuelve los correos", lambda: _c({"correo": "ana@a.com"}) == ["ana@a.com"])
check("devuelve una lista ordenada", lambda: _c({"correo": "leo@a.com"}, {"correo": "ana@a.com"}) == ["ana@a.com", "leo@a.com"])
check("limpia espacios y mayúsculas", lambda: _c({"correo": "  Ana@A.com "}) == ["ana@a.com"])
check("sin repetidos, aunque se escriban distinto", lambda: _c({"correo": "ana@a.com"}, {"correo": "ANA@a.com "}, {"correo": "eva@a.com"}) == ["ana@a.com", "eva@a.com"])
check("se salta a quien no tiene correo", lambda: _c({"nombre": "Leo"}, {"correo": "ana@a.com"}) == ["ana@a.com"])
check("una lista vacía da []", lambda: contactos("[]") == [])
`),
  'rv-3': py(`
check("una tarea sin etiquetas", lambda: nueva_tarea("Leer") == {"titulo": "Leer", "etiquetas": ["nueva"]})
def _dos():
    nueva_tarea("A")
    return nueva_tarea("B")["etiquetas"] == ["nueva"]
check("la segunda tarea no hereda nada", _dos)
check("añade al final de las que recibe", lambda: nueva_tarea("Leer", ["casa", "hoy"])["etiquetas"] == ["casa", "hoy", "nueva"])
def _intacta():
    mias = ["casa"]
    nueva_tarea("Leer", mias)
    return mias == ["casa"]
check("no cambia la lista que le pasas", _intacta)
def _separadas():
    a, b = nueva_tarea("A"), nueva_tarea("B")
    a["etiquetas"].append("x")
    return b["etiquetas"] == ["nueva"] and nueva_tarea("C")["etiquetas"] == ["nueva"]
check("cada tarea tiene su propia lista", _separadas)
check("una lista vacía también vale", lambda: nueva_tarea("Leer", [])["etiquetas"] == ["nueva"])
`),
  'rv-4': py(`${LANZA}
import sqlite3 as _s
def _con():
    c = _s.connect(":memory:")
    c.execute("CREATE TABLE libros (id INTEGER PRIMARY KEY, titulo TEXT, precio INTEGER)")
    c.executemany("INSERT INTO libros (titulo, precio) VALUES (?, ?)", [("Dune", 20), ("Momo", 12), ("O'Brien en el mar", 9), ("El mar", 12)])
    c.commit()
    return c
check("busca por una parte del título", lambda: buscar_libros(_con(), "mar", "precio") == [("O'Brien en el mar", 9), ("El mar", 12)])
check("ordena por título", lambda: [t for t, _ in buscar_libros(_con(), "", "titulo")] == ["Dune", "El mar", "Momo", "O'Brien en el mar"])
check("ordena por precio y, si empatan, por id", lambda: [t for t, _ in buscar_libros(_con(), "", "precio")] == ["O'Brien en el mar", "Momo", "El mar", "Dune"])
check("una comilla se busca como texto", lambda: buscar_libros(_con(), "O'B", "titulo") == [("O'Brien en el mar", 9)])
check("una inyección no devuelve nada", lambda: buscar_libros(_con(), "zzz' OR '1'='1", "titulo") == [] and buscar_libros(_con(), "zzz' OR 1=1 --", "precio") == [])
check("si no hay ninguno, lista vacía", lambda: buscar_libros(_con(), "zzz", "titulo") == [])
check("otro orden: ValueError", lambda: all(_lanza(lambda o=o: buscar_libros(_con(), "", o)) for o in ("id", "", "precio DESC", "precio; DROP TABLE libros", "(SELECT 1)")))
`),
  'rv-5': py(`
import sqlite3 as _s
def _con(clientes, pedidos):
    c = _s.connect(":memory:")
    c.execute("CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT)")
    c.execute("CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER, total INTEGER)")
    c.executemany("INSERT INTO clientes VALUES (?, ?)", clientes)
    c.executemany("INSERT INTO pedidos (cliente_id, total) VALUES (?, ?)", pedidos)
    c.commit()
    return c
_CL = [(1, "Leo"), (2, "Ana"), (3, "Eva"), (4, "Ana")]
_r = lambda ped: [tuple(f) for f in resumen_clientes(_con(_CL, ped))]
check("cuenta y suma los pedidos", lambda: ("Leo", 2, 30) in _r([(1, 10), (1, 20), (2, 5)]))
check("quien no tiene pedidos sale con 0 y 0", lambda: ("Eva", 0, 0) in _r([(1, 10)]))
check("ordena por nombre y no junta a las dos Anas", lambda: _r([(4, 7), (2, 5), (2, 1)]) == [("Ana", 2, 6), ("Ana", 1, 7), ("Eva", 0, 0), ("Leo", 0, 0)])
check("sin clientes, lista vacía", lambda: list(resumen_clientes(_con([], []))) == [])
def _consultas():
    c = _con([(i, f"c{i:03}") for i in range(200)], [(i % 200, 1) for i in range(600)])
    vistas = []
    c.set_trace_callback(vistas.append)
    filas = resumen_clientes(c)
    c.set_trace_callback(None)
    return len(vistas) == 1 and len(filas) == 200
check("una sola consulta con 200 clientes", _consultas)
`),
  'rv-6': py(`
def _ok1(total, personas):
    if personas < 1:
        raise ValueError("personas")
    base, sobra = divmod(total, personas)
    return [base + (1 if i < sobra else 0) for i in range(personas)]
def _ok2(total, personas):
    return _ok1(total, personas)[::-1]
def _pierde(total, personas):
    _ok1(total, personas)
    return [total // personas] * personas
def _todo_a_uno(total, personas):
    _ok1(total, personas)
    base, sobra = divmod(total, personas)
    return [base + sobra] + [base] * (personas - 1)
def _decimales(total, personas):
    _ok1(total, personas)
    return [total / personas] * personas
def _sin_error(total, personas):
    return [] if personas < 1 else _ok1(total, personas)
def _inventa(total, personas):
    _ok1(total, personas)
    return [-(-total // personas)] * personas
def _faltan_partes(total, personas):
    return [p for p in _ok1(total, personas) if p] or [0]
def _acepta(f):
    probar(f)
    return True
def _detecta(f):
    try:
        probar(f)
    except AssertionError:
        return True
    return False
check("acepta una versión correcta", lambda: _acepta(_ok1))
check("acepta otra que reparte el céntimo al final", lambda: _acepta(_ok2))
check("detecta la que pierde céntimos", lambda: _detecta(_pierde))
check("detecta la que carga todo lo que sobra a una persona", lambda: _detecta(_todo_a_uno))
check("detecta la que da decimales", lambda: _detecta(_decimales))
check("detecta la que no protesta con 0 personas", lambda: _detecta(_sin_error))
check("detecta la que inventa céntimos", lambda: _detecta(_inventa))
check("detecta la que se deja a quien paga 0", lambda: _detecta(_faltan_partes))
`),
  'rv-7': py(`
_t = lambda *l: total_ventas(list(l))
check("suma las líneas correctas", lambda: _t("pan;120;2", "sal;80;1") == {"total": 320, "errores": []})
check("apunta la línea mala y sigue", lambda: _t("pan;120;2", "sal;gratis;1", "té;300;1") == {"total": 540, "errores": [2]})
check("faltan o sobran partes", lambda: _t("pan;120", "a;1;2;3", "té;300;1") == {"total": 300, "errores": [1, 2]})
check("precio negativo o cantidad menor que 1", lambda: _t("a;-5;1", "b;5;0", "c;5;-3", "d;5;1") == {"total": 5, "errores": [1, 2, 3]})
check("un precio de 0 vale", lambda: _t("muestra;0;3") == {"total": 0, "errores": []})
check("la línea vacía no es un error, pero cuenta", lambda: _t("", "   ", "sal;x;1") == {"total": 0, "errores": [3]})
check("sin líneas", lambda: _t() == {"total": 0, "errores": []})
def _bug_propio():
    try:
        total_ventas([None])
    except (AttributeError, TypeError):
        return True
    return False
check("un dato que no es texto no se esconde", _bug_propio)
`),
  'rv-8': py(`${LANZA}
_CUP = {"porcentaje": 10, "vence": "2026-12-31", "minimo": 1000}
_a = lambda carrito, hoy="2026-06-01", **k: aplicar_cupon(carrito, {**_CUP, **k}, hoy)
_l = lambda p, c=1: {"precio": p, "cantidad": c}
check("un cupón normal", lambda: _a([_l(2000)]) == {"subtotal": 2000, "descuento": 200, "total": 1800})
check("cuenta la cantidad", lambda: _a([_l(500, 3), _l(250, 2)]) == {"subtotal": 2000, "descuento": 200, "total": 1800})
def _intacto():
    c = [_l(500, 3), _l(250, 2)]
    _a(c)
    return c == [_l(500, 3), _l(250, 2)]
check("no cambia el carrito", _intacto)
check("vale el día que vence, y al siguiente no", lambda: _a([_l(2000)], "2026-12-31")["descuento"] == 200 and _a([_l(2000)], "2027-01-01") == {"subtotal": 2000, "descuento": 0, "total": 2000})
check("vale con el mínimo justo, y con un céntimo menos no", lambda: _a([_l(1000)])["descuento"] == 100 and _a([_l(999)]) == {"subtotal": 999, "descuento": 0, "total": 999})
def _enteros():
    r = _a([_l(1999)], porcentaje=15)
    return r == {"subtotal": 1999, "descuento": 299, "total": 1700} and all(type(v) is int for v in r.values())
check("céntimos enteros, hacia abajo", _enteros)
check("porcentaje fuera de 1 a 100: ValueError", lambda: all(_lanza(lambda p=p: _a([_l(2000)], porcentaje=p)) for p in (0, -10, 101)))
check("se rechaza aunque el cupón haya vencido", lambda: _lanza(lambda: _a([_l(2000)], "2027-01-01", porcentaje=500)))
check("el 100 por cien vale, y un carrito vacío también", lambda: _a([_l(2000)], porcentaje=100)["total"] == 0 and _a([]) == {"subtotal": 0, "descuento": 0, "total": 0})
`),
  'cl-11': py(`
_d = lambda *l: diagnostico(list(l))
check("sin fallos del servidor: None", lambda: _d("10:00 v41 /inicio 200 90", "10:01 v41 /pagar 200 210") is None)
check("sin líneas: None", lambda: _d() is None)
_L = ["10:00 v41 /pagar 200 210", "10:01 v41 /inicio 200 90", "10:02 v42 /pagar 500 1900", "10:03 v42 /pagar 200 230", "10:04 v42 /pagar 503 2100"]
check("encuentra la ruta, la hora y la versión", lambda: _d(*_L) == {"ruta": "/pagar", "desde": "10:02", "version": "v42", "porcentaje": 50})
_M = [f"10:{i:02} v42 /inicio 200 90" for i in range(40)] + ["10:41 v42 /inicio 500 90"] * 4 + ["10:30 v42 /pagar 200 80", "10:42 v43 /pagar 500 2000", "10:43 v43 /pagar 500 2000"]
check("manda la proporción, no la cantidad", lambda: _d(*_M) == {"ruta": "/pagar", "desde": "10:42", "version": "v43", "porcentaje": 66})
check("los 4xx no son fallos del servidor", lambda: _d("10:00 v1 /entrar 401 20", "10:01 v1 /entrar 404 20") is None)
check("499 no cuenta y 599 sí", lambda: _d("10:00 v1 /a 499 9", "10:01 v1 /b 599 9")["ruta"] == "/b")
check("el primer fallo es el de esa ruta", lambda: _d("09:00 v1 /inicio 500 9", "09:01 v1 /inicio 200 9", "09:02 v2 /pagar 502 9") == {"ruta": "/pagar", "desde": "09:02", "version": "v2", "porcentaje": 100})
`),
};
