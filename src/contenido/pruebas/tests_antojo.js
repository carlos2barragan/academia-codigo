// Pruebas ejecutables del gran proyecto Antojo (Python).
// Cada una entra por los nombres que pide el enunciado y comprueba lo que se ve desde fuera.
const py = (code) => ({ lang: 'python', code });

// _lanza(f, Error): True si llamar a f lanza esa excepción.
const LANZA = `
def _lanza(f, error):
    try:
        f()
    except error:
        return True
    except Exception:
        return False
    return False
`;

// _pedido: lo que mandaría una app. _linea("taco", 2) es una línea del pedido.
const DATOS = `
def _linea(plato, cantidad):
    return {"plato": plato, "cantidad": cantidad}

def _pedido(*lineas, cliente="Ana"):
    return {"cliente": cliente, "lineas": list(lineas) or [_linea("taco", 2)]}
`;

module.exports = {
  'antojo-1': py(`
def _ejemplo():
    p = Pedido("Ana")
    p.agregar("taco", 2)
    p.agregar("agua")
    p.agregar("taco")
    return p

def _propias():
    a, b = Pedido("Ana"), Pedido("Beto")
    a.agregar("taco")
    return a.lineas == {"taco": 1} and b.lineas == {}

def _otro_menu():
    p = Pedido("Eva")
    p.agregar("sopa", 3)
    return p.subtotal({"sopa": Plato("sopa", "Sopa", 1700)}) == 5100

check("un pedido nuevo empieza sin líneas", lambda: Pedido("Ana").lineas == {} and Pedido("Ana").cliente == "Ana")
check("cada pedido tiene sus propias líneas", _propias)
check("agregar suma a lo que ya había y la cantidad es 1 si no se dice", lambda: _ejemplo().lineas == {"taco": 3, "agua": 1})
check("subtotal multiplica precio por cantidad y lo suma todo", lambda: _ejemplo().subtotal(MENU) == 10500)
check("subtotal usa el menú que recibe", _otro_menu)
check("un pedido vacío suma 0", lambda: Pedido("Ana").subtotal(MENU) == 0)
`),

  'antojo-2': py(`
def _p(**lineas):
    p = Pedido("Ana")
    for plato, cantidad in lineas.items():
        p.agregar(plato, cantidad)
    return p

def _cobro(pedido, dia, menu=None):
    r = cobro(pedido, MENU if menu is None else menu, dia)
    return (r["subtotal"], r["descuento"], r["envio"], r["total"])

def _menu(precio):
    return {"taco": Plato("taco", "Taco", 2500), "caja": Plato("caja", "Caja", precio)}

def _regla_nueva():
    def _viernes(pedido, menu, dia):
        return 4000
    REGLAS.append(_viernes)
    try:
        return _cobro(_p(torta=1), "viernes") == (9000, 4000, 2500, 7500)
    finally:
        REGLAS.remove(_viernes)

check("el 2x1 solo vale los martes", lambda: descuento_martes(_p(taco=4), MENU, "martes") == 5000 and descuento_martes(_p(taco=4), MENU, "lunes") == 0)
check("1 taco gratis por cada 2, y solo tacos", lambda: [descuento_martes(_p(taco=n), MENU, "martes") for n in (1, 3, 5)] == [0, 2500, 5000] and descuento_martes(_p(torta=4), MENU, "martes") == 0)
check("descuento grande: 10% desde 15000, antes 0", lambda: descuento_grande(_p(taco=6), MENU, "lunes") == 1500 and descuento_grande(_p(torta=1, agua=1, taco=1), MENU, "lunes") == 0)
check("el 10% va sin decimales", lambda: repr(descuento_grande(_p(caja=1), _menu(15005), "lunes")) == "1500")
check("REGLAS es la lista con las dos funciones", lambda: len(REGLAS) == 2 and descuento_martes in REGLAS and descuento_grande in REGLAS)
check("ejemplo del martes: subtotal, descuento, envío y total", lambda: _cobro(_p(taco=4), "martes") == (10000, 5000, 2500, 7500))
check("ejemplo del lunes: pedido grande con envío gratis", lambda: _cobro(_p(torta=3), "lunes") == (27000, 2700, 0, 24300))
check("los descuentos no se suman: gana el mayor", lambda: _cobro(_p(taco=8), "martes") == (20000, 10000, 2500, 12500) and _cobro(_p(torta=3, taco=2), "martes") == (32000, 3200, 0, 28800))
check("envío gratis si tras el descuento quedan 20000 o más", lambda: _cobro(_p(caja=1), "lunes", _menu(22222)) == (22222, 2222, 0, 20000) and _cobro(_p(caja=1), "lunes", _menu(22221)) == (22221, 2222, 2500, 22499))
check("un pedido vacío no cuesta nada, tampoco envío", lambda: _cobro(_p(), "martes") == (0, 0, 0, 0))
check("cobro usa las reglas que haya en REGLAS", _regla_nueva)
`),

  'antojo-3': py(`${DATOS}
def _campo(datos, menu=None):
    try:
        validar_pedido(datos, MENU if menu is None else menu)
    except DatosInvalidos as e:
        return e.campo
    return "sin error"

def _bueno():
    p = validar_pedido(_pedido(_linea("taco", 2), _linea("agua", 1), cliente=" Ana "), MENU)
    return isinstance(p, Pedido) and p.cliente == "Ana" and p.lineas == {"taco": 2, "agua": 1}

check("un pedido correcto devuelve un Pedido, sin espacios en el nombre", _bueno)
check('si datos no es un diccionario: campo "datos"', lambda: [_campo(d) for d in ("hola", [], None)] == ["datos"] * 3)
check('cliente que falta, no es texto o está vacío: campo "cliente"', lambda: [_campo(_pedido(cliente=c)) for c in ("", "   ", 7, None)] == ["cliente"] * 4 and _campo({"lineas": [_linea("taco", 1)]}) == "cliente")
check('lineas que falta, no es lista o está vacía: campo "lineas"', lambda: [_campo({"cliente": "Ana", "lineas": v}) for v in ([], "taco", {}, None)] == ["lineas"] * 4 and _campo({"cliente": "Ana"}) == "lineas")
check('un plato que no está en el menú: campo "plato"', lambda: _campo(_pedido(_linea("unicornio", 1))) == "plato" and _campo(_pedido(_linea("taco", 1), _linea("pizza", 1))) == "plato")
check('cantidad fuera de 1 a 20 o que no es entera: campo "cantidad"', lambda: [_campo(_pedido(_linea("taco", c))) for c in (-3, 0, 21, 2.5, "2", None)] == ["cantidad"] * 6)
check("las cantidades 1 y 20 valen", lambda: validar_pedido(_pedido(_linea("taco", 1), _linea("agua", 20)), MENU).lineas == {"taco": 1, "agua": 20})
check("usa el menú que recibe", lambda: validar_pedido(_pedido(_linea("sopa", 1)), {"sopa": Plato("sopa", "Sopa", 100)}).lineas == {"sopa": 1})
`),

  'antojo-4': py(`${LANZA}${DATOS}
def _guardado(cliente="Ana", total=100):
    return {"cliente": cliente, "lineas": {"taco": 1}, "total": total, "estado": "nuevo"}

def _ids():
    r = RepositorioMemoria()
    return [r.guardar(_guardado()), r.guardar(_guardado()), r.guardar(_guardado())] == [1, 2, 3] and r.buscar(2) == dict(_guardado(), id=2) and r.buscar(99) is None

def _copia():
    r = RepositorioMemoria()
    pid = r.guardar(_guardado())
    r.buscar(pid)["total"] = 0
    return r.buscar(pid)["total"] == 100

def _de_cliente():
    r = RepositorioMemoria()
    r.guardar(_guardado("Ana", 1))
    r.guardar(_guardado("Beto", 2))
    r.guardar(_guardado("Ana", 3))
    return sorted((p["id"], p["total"]) for p in r.de_cliente("Ana")) == [(1, 1), (3, 3)] and r.de_cliente("Eva") == []

class _Espia:
    def __init__(self):
        self.guardados = {}
    def guardar(self, pedido):
        pid = 41 + len(self.guardados)
        self.guardados[pid] = dict(pedido, id=pid)
        return pid
    def buscar(self, pid):
        p = self.guardados.get(pid)
        return dict(p) if p else None

def _ejemplo():
    r = RepositorioMemoria()
    s = ServicioPedidos(r, MENU)
    creado = s.crear(_pedido(_linea("torta", 1)), "lunes")
    esperado = {"cliente": "Ana", "lineas": {"torta": 1}, "total": 11500, "estado": "nuevo", "id": 1}
    return creado == esperado and r.buscar(1) == esperado and s.obtener(1) == esperado

def _usa_el_repo():
    repo = _Espia()
    s = ServicioPedidos(repo, MENU)
    creado = s.crear(_pedido(), "lunes")
    return creado["id"] == 41 and repo.guardados[41]["total"] == 7500 and s.obtener(41) == repo.guardados[41]

def _no_guarda_malos():
    repo = _Espia()
    s = ServicioPedidos(repo, MENU)
    return _lanza(lambda: s.crear(_pedido(_linea("taco", -3)), "lunes"), DatosInvalidos) and repo.guardados == {}

check("guardar numera 1, 2, 3 y buscar devuelve el pedido, o None", _ids)
check("buscar devuelve una copia", _copia)
check("de_cliente devuelve solo los pedidos de ese cliente", _de_cliente)
check("crear devuelve el pedido guardado, con total y estado", _ejemplo)
check("el total depende del día", lambda: ServicioPedidos(RepositorioMemoria(), MENU).crear(_pedido(_linea("taco", 4)), "martes")["total"] == 7500)
check("el servicio guarda y busca con el repositorio que le pasan", _usa_el_repo)
check("el servicio valida con su menú", lambda: ServicioPedidos(RepositorioMemoria(), {"sopa": Plato("sopa", "Sopa", 100)}).crear(_pedido(_linea("sopa", 1)), "lunes")["total"] == 2600)
check("datos malos: DatosInvalidos y no se guarda nada", _no_guarda_malos)
check("obtener un pedido que no existe lanza NoEncontrado", lambda: _lanza(lambda: ServicioPedidos(RepositorioMemoria(), MENU).obtener(99), NoEncontrado))
`),

  'antojo-5': py(`${DATOS}
import sqlite3

def _nuevo():
    con = sqlite3.connect(":memory:")
    return con, RepositorioSQL(con)

def _guardado(cliente="Ana", total=7500, lineas=None):
    return {"cliente": cliente, "lineas": lineas or {"taco": 2}, "total": total, "estado": "nuevo"}

def _cuenta(con, tabla):
    return con.execute("SELECT COUNT(*) FROM " + tabla).fetchone()[0]

def _ida_y_vuelta():
    con, repo = _nuevo()
    a = repo.guardar(_guardado(lineas={"taco": 2, "agua": 1}))
    b = repo.guardar(_guardado("Beto", 9000, {"torta": 1}))
    return a != b and repo.buscar(a) == dict(_guardado(lineas={"taco": 2, "agua": 1}), id=a) and repo.buscar(b) == dict(_guardado("Beto", 9000, {"torta": 1}), id=b)

def _en_las_tablas():
    con, repo = _nuevo()
    repo.guardar(_guardado(lineas={"taco": 2, "agua": 1}))
    return _cuenta(con, "pedidos") == 1 and _cuenta(con, "lineas") == 2 and not con.in_transaction

def _todo_o_nada():
    con, repo = _nuevo()
    try:
        repo.guardar(_guardado(lineas={"taco": 2, "agua": None}))
    except Exception:
        pass
    con.commit()
    return _cuenta(con, "pedidos") == 0 and _cuenta(con, "lineas") == 0 and repo.guardar(_guardado()) is not None and _cuenta(con, "pedidos") == 1

def _de_cliente():
    con, repo = _nuevo()
    a = repo.guardar(_guardado("Ana", 1))
    repo.guardar(_guardado("Beto", 2))
    c = repo.guardar(_guardado("Ana", 3))
    return [p["id"] for p in repo.de_cliente("Ana")] == sorted([a, c]) and repo.de_cliente("Ana")[1]["total"] == 3 and repo.de_cliente("Eva") == []

def _raros():
    con, repo = _nuevo()
    pid = repo.guardar(_guardado("O'Brien"))
    return repo.buscar(pid)["cliente"] == "O'Brien" and repo.de_cliente("x' OR '1'='1") == []

def _con_el_servicio():
    con, repo = _nuevo()
    s = ServicioPedidos(repo, MENU)
    creado = s.crear(_pedido(), "lunes")
    return creado["lineas"] == {"taco": 2} and creado["total"] == 7500 and s.obtener(creado["id"]) == creado

check("lo guardado se recupera igual, con sus líneas", _ida_y_vuelta)
def _no_existe():
    con, repo = _nuevo()
    pid = repo.guardar(_guardado())
    return repo.buscar(pid) is not None and repo.buscar(pid + 99) is None

check("buscar un id que no existe devuelve None", _no_existe)
check("el pedido y sus líneas quedan confirmados en la base", _en_las_tablas)
check("una sola transacción: si falla una línea, no queda nada", _todo_o_nada)
check("de_cliente devuelve sus pedidos ordenados por id", _de_cliente)
check("las comillas son datos, no órdenes SQL", _raros)
check("el mismo servicio funciona con la base de datos", _con_el_servicio)
`),

  'antojo-6': py(`${DATOS}
def _api():
    return Api(ServicioPedidos(RepositorioMemoria(), MENU))

def _codigo(metodo, ruta, cuerpo=None):
    api = _api()
    api.manejar("POST", "/pedidos", _pedido())
    codigo, datos = api.manejar(metodo, ruta, cuerpo)
    return codigo if isinstance(datos, dict) else "no es un diccionario"

def _menu_ok():
    codigo, datos = _api().manejar("GET", "/menu")
    platos = sorted((p["id"], p["nombre"], p["precio"]) for p in datos["platos"])
    return codigo == 200 and platos == [("agua", "Agua de horchata", 3000), ("taco", "Taco al pastor", 2500), ("torta", "Torta cubana", 9000)]

def _crear():
    api = _api()
    codigo, creado = api.manejar("POST", "/pedidos", _pedido())
    codigo2, leido = api.manejar("GET", "/pedidos/" + str(creado["id"]))
    return codigo == 201 and creado["cliente"] == "Ana" and creado["lineas"] == {"taco": 2} and codigo2 == 200 and leido == creado

def _malo(cuerpo, campo):
    codigo, datos = _api().manejar("POST", "/pedidos", cuerpo)
    return codigo == 400 and datos["campo"] == campo and isinstance(datos["error"], str) and datos["error"] != ""

check("GET /menu da 200 con id, nombre y precio de cada plato", _menu_ok)
check("POST /pedidos da 201 y GET /pedidos/<id> lo devuelve", _crear)
check("datos malos: 400 con error y campo", lambda: _malo({"cliente": "Ana", "lineas": []}, "lineas") and _malo(_pedido(_linea("taco", -3)), "cantidad"))
check("un pedido que no existe: 404", lambda: _codigo("GET", "/pedidos/99") == 404)
check("ruta conocida con otro método: 405", lambda: [_codigo(m, r) for m, r in (("DELETE", "/menu"), ("POST", "/menu"), ("DELETE", "/pedidos/1"), ("GET", "/pedidos"))] == [405] * 4)
check("cualquier otra ruta: 404", lambda: [_codigo("GET", r) for r in ("/", "/facturas", "/menu/1", "/pedidos/abc", "/pedidos/1/otra")] == [404] * 5)
`),

  'antojo-7': py(`${LANZA}${DATOS}
def _h(token):
    return {"Authorization": "Bearer " + token}

def _api():
    return ApiSegura(ServicioPedidos(RepositorioMemoria(), MENU))

def _con_pedido_de_ana():
    api = _api()
    api.manejar("POST", "/pedidos", _pedido(), _h("tok-ana"))
    return api

def _ver(token, ruta="/pedidos/1", metodo="GET"):
    return _con_pedido_de_ana().manejar(metodo, ruta, cabeceras=_h(token))

def _crear(cuerpo):
    api = _api()
    codigo, creado = api.manejar("POST", "/pedidos", cuerpo, _h("tok-ana"))
    return codigo == 201 and creado["cliente"] == "Ana" and creado["lineas"] == {"taco": 2}

def _sin_usuario():
    api = _con_pedido_de_ana()
    pruebas = [None, {}, _h("falso"), {"Authorization": "tok-ana"}]
    return [api.manejar("GET", "/pedidos/1", cabeceras=c)[0] for c in pruebas] == [401] * 4 and api.manejar("GET", "/otra")[0] == 401 and api.manejar("POST", "/pedidos", _pedido())[0] == 401

def _no_es_tuyo():
    codigo, datos = _ver("tok-beto")
    return codigo == 403 and "lineas" not in datos

check("autenticar devuelve el usuario del token", lambda: autenticar(_h("tok-ana")) == {"nombre": "Ana", "rol": "cliente"})
check("autenticar sin token o con uno falso lanza NoAutenticado", lambda: all(_lanza(lambda: autenticar(c), NoAutenticado) for c in ({}, _h("falso"), {"Authorization": "tok-ana"})))
check("puede_ver: el dueño y el admin sí, otro cliente no", lambda: [puede_ver({"nombre": n, "rol": r}, {"cliente": "Ana"}) for n, r in (("Ana", "cliente"), ("Marta", "admin"), ("Beto", "cliente"))] == [True, True, False])
check("sin usuario válido: 401", _sin_usuario)
check("el cliente del pedido es el del token, diga lo que diga el cuerpo", lambda: _crear(_pedido(cliente="Beto")) and _crear({"lineas": [_linea("taco", 2)]}))
check("datos malos: 400", lambda: _api().manejar("POST", "/pedidos", {"lineas": []}, _h("tok-ana"))[0] == 400)
check("el dueño y el admin ven el pedido: 200", lambda: _ver("tok-ana")[0] == 200 and _ver("tok-ana")[1]["cliente"] == "Ana" and _ver("tok-marta")[0] == 200)
check("el pedido de otro: 403 y sin sus datos", _no_es_tuyo)
check("un pedido que no existe: 404", lambda: _ver("tok-ana", "/pedidos/99")[0] == 404)
check("cualquier otra cosa: 404", lambda: [_ver("tok-ana", r, m)[0] for m, r in (("GET", "/menu"), ("DELETE", "/pedidos/1"), ("GET", "/pedidos"), ("GET", "/pedidos/abc"))] == [404] * 4)
`),

  'antojo-8': py(`${LANZA}
def _error(error, codigo, nombre):
    c, datos = respuesta_error(error, [])
    return c == codigo and datos["error"]["codigo"] == nombre and isinstance(datos["error"]["mensaje"], str) and datos["error"]["mensaje"] != ""

def _interno():
    registro = []
    error = RuntimeError("clave secreta en /srv/antojo")
    codigo, datos = respuesta_error(error, registro)
    return codigo == 500 and datos["error"]["codigo"] == "interno" and datos["error"]["mensaje"] != "" and "secreta" not in str(datos) and registro == [repr(error)]

def _atiende_errores():
    def _falla():
        raise NoEncontrado("no está")
    registro = []
    codigo, datos = atender(_falla, [])
    codigo2, datos2 = atender(lambda: 1 / 0, registro)
    return codigo == 404 and datos["error"]["codigo"] == "no_encontrado" and codigo2 == 500 and datos2["error"]["codigo"] == "interno" and len(registro) == 1 and "ZeroDivisionError" in registro[0]

def _pagina(datos, numero, total, total_paginas, **pedido):
    return paginar(**pedido) == {"datos": datos, "pagina": numero, "total": total, "total_paginas": total_paginas}

_L = list(range(1, 121))

check("cada error conocido tiene su código HTTP y su codigo", lambda: _error(DatosInvalidos("x", "mal"), 400, "datos_invalidos") and _error(NoAutenticado("quién"), 401, "no_autenticado") and _error(SinPermiso("no"), 403, "sin_permiso") and _error(NoEncontrado("nada"), 404, "no_encontrado"))
check("lo inesperado: 500 genérico y el detalle solo en el registro", _interno)
check("atender devuelve lo que devuelva el manejador", lambda: atender(lambda: (200, {"ok": 1}), []) == (200, {"ok": 1}))
check("atender convierte las excepciones en respuestas", _atiende_errores)
check("paginar corta la página pedida y cuenta las páginas", lambda: _pagina([7], 3, 7, 3, items=list(range(1, 8)), pagina=3, tam=3) and _pagina([4, 5, 6], 2, 7, 3, items=list(range(1, 8)), pagina=2, tam=3))
check("sin decir nada: página 1 de 10 en 10", lambda: _pagina(_L[:10], 1, 120, 12, items=_L))
check("una página tiene 50 como mucho", lambda: _pagina(_L[:50], 1, 120, 3, items=_L, tam=500))
check("pagina o tam menores que 1: DatosInvalidos", lambda: all(_lanza(lambda: paginar(_L, p, t), DatosInvalidos) for p, t in ((0, 10), (-1, 10), (1, 0), (1, -5))))
check("listar_pedidos lee pagina y tam de la dirección", lambda: listar_pedidos(_L, "pagina=2&tam=5") == (200, {"datos": [6, 7, 8, 9, 10], "pagina": 2, "total": 120, "total_paginas": 24}))
check("listar_pedidos con algo que no es un número: DatosInvalidos", lambda: all(_lanza(lambda: listar_pedidos(_L, q), DatosInvalidos) for q in ("pagina=dos&tam=5", "pagina=1&tam=x")))
`),

  'antojo-9': py(`${LANZA}
def _rapido():
    sdk = PagoRapidoSDK()
    r = AdaptadorPagoRapido(sdk).cobrar("pedido-7", 12550)
    return r == {"ok": True, "id": "PR-1"} and sdk.cargos == [(125.5, "pedido-7")]

def _barrio():
    sdk = BancoBarrioSDK()
    r = AdaptadorBancoBarrio(sdk).cobrar("pedido-7", 12550)
    return r == {"ok": True, "id": "BB-1"} and sdk.operaciones == [(12550, "pedido-7")]

class _Falsa:
    def __init__(self, ok=True):
        self.ok = ok
        self.cargos = []
    def cobrar(self, referencia, centavos):
        self.cargos.append((referencia, centavos))
        return {"ok": self.ok, "id": "Z-9" if self.ok else None}

def _paga():
    pasarela = _Falsa()
    pedido = {"id": 7, "total": 12500, "estado": "nuevo"}
    r = ServicioCobro(pasarela).pagar(pedido)
    return r == {"id": 7, "total": 12500, "estado": "pagado", "pago": "Z-9"} and pasarela.cargos == [("pedido-7", 12500)] and pedido == {"id": 7, "total": 12500, "estado": "nuevo"}

check("el adaptador de PagoRapido cobra en pesos", _rapido)
check("PagoRapido rechaza: ok False e id None", lambda: AdaptadorPagoRapido(PagoRapidoSDK()).cobrar("x", 200000) == {"ok": False, "id": None})
check("el adaptador de BancoBarrio cobra en centavos", _barrio)
check("BancoBarrio rechaza: ok False e id None", lambda: AdaptadorBancoBarrio(BancoBarrioSDK()).cobrar("x", 200000) == {"ok": False, "id": None})
check("pagar usa cualquier pasarela y devuelve una copia pagada", _paga)
check("un pago rechazado lanza PagoRechazado", lambda: _lanza(lambda: ServicioCobro(_Falsa(False)).pagar({"id": 1, "total": 5, "estado": "nuevo"}), PagoRechazado))
check("el mismo servicio sirve con los dos bancos", lambda: [ServicioCobro(a).pagar({"id": 7, "total": 12500, "estado": "nuevo"})["pago"] for a in (AdaptadorPagoRapido(PagoRapidoSDK()), AdaptadorBancoBarrio(BancoBarrioSDK()))] == ["PR-1", "BB-1"])
`),

  'antojo-10': py(`${LANZA}
def _nuevo(pasarela=None):
    con = sqlite3.connect(":memory:")
    p = pasarela or PasarelaFalsa()
    return con, p, CobradorIdempotente(con, p)

def _repite():
    con, p, c = _nuevo()
    a = c.pagar("k-1", 7, 9000)
    b = c.pagar("k-1", 7, 9000)
    return a == b == {"ok": True, "id": "TX-1"} and p.cargos == [("k-1", 9000)]

def _claves_distintas():
    con, p, c = _nuevo()
    return c.pagar("k-1", 7, 9000)["id"] == "TX-1" and c.pagar("k-2", 7, 9000)["id"] == "TX-2" and len(p.cargos) == 2

def _reutilizada(pedido_id, centavos):
    con, p, c = _nuevo()
    c.pagar("k-1", 7, 9000)
    return _lanza(lambda: c.pagar("k-1", pedido_id, centavos), ClaveReutilizada) and len(p.cargos) == 1

def _en_proceso():
    visto = []
    class _Lenta(PasarelaFalsa):
        def cobrar(self, referencia, centavos):
            if not visto:
                visto.append("entrando")
                try:
                    c.pagar("k-1", 7, 9000)
                    visto.append("sin error")
                except PagoEnProceso:
                    visto.append("en proceso")
            return super().cobrar(referencia, centavos)
    con, p, c = _nuevo(_Lenta())
    c.pagar("k-1", 7, 9000)
    return visto == ["entrando", "en proceso"] and len(p.cargos) == 1

def _falla_y_reintenta():
    class _Rota(PasarelaFalsa):
        rota = True
        def cobrar(self, referencia, centavos):
            if self.rota:
                raise ConnectionError("sin señal")
            return super().cobrar(referencia, centavos)
    con, p, c = _nuevo(_Rota())
    if not _lanza(lambda: c.pagar("k-1", 7, 9000), ConnectionError):
        return False
    p.rota = False
    return c.pagar("k-1", 7, 9000) == {"ok": True, "id": "TX-1"} and len(p.cargos) == 1

def _guardada():
    con, p, c = _nuevo()
    r = c.pagar("k-1", 7, 9000)
    texto = con.execute("SELECT respuesta FROM claves WHERE clave = ?", ("k-1",)).fetchone()[0]
    otro = CobradorIdempotente(con, p)
    return json.loads(texto) == r and otro.pagar("k-1", 7, 9000) == r and len(p.cargos) == 1 and not con.in_transaction

check("repetir la misma petición no vuelve a cobrar", _repite)
check("cada clave nueva se cobra", _claves_distintas)
check("la misma clave con otro pedido u otro importe: ClaveReutilizada", lambda: _reutilizada(7, 12000) and _reutilizada(8, 9000))
check("mientras no hay respuesta: PagoEnProceso, sin cobrar dos veces", _en_proceso)
check("si cobrar falla, sale el error y se puede reintentar", _falla_y_reintenta)
check("la respuesta queda guardada en la base como JSON", _guardada)
`),

  'antojo-11': py(`
def _anota(lista, nombre):
    def _f(datos):
        lista.append((nombre, datos))
    return _f

def _siempre_falla(lista):
    def _f(datos):
        lista.append(("mal", datos))
        raise ConnectionError("sin conexión")
    return _f

def _publicar_no_llama():
    vistos = []
    c = Cola()
    c.suscribir("pagado", _anota(vistos, "a"))
    c.suscribir("pagado", _anota(vistos, "b"))
    c.publicar("pagado", 7)
    return vistos == [] and len(c.pendientes) == 2

def _en_orden():
    vistos = []
    c = Cola()
    c.suscribir("pagado", _anota(vistos, "a"))
    c.suscribir("pagado", _anota(vistos, "b"))
    c.suscribir("otro", _anota(vistos, "z"))
    c.publicar("pagado", 1)
    c.publicar("pagado", 2)
    return c.procesar() == 4 and vistos == [("a", 1), ("b", 1), ("a", 2), ("b", 2)] and len(c.pendientes) == 0 and c.muertos == []

def _al_final():
    vistos = []
    def _una_vez(datos):
        vistos.append("a")
        if vistos.count("a") == 1:
            raise ConnectionError("todavía no")
    c = Cola()
    c.suscribir("x", _una_vez)
    c.suscribir("x", lambda datos: vistos.append("b"))
    c.publicar("x", 1)
    return c.procesar() == 2 and vistos == ["a", "b", "a"] and c.muertos == []

def _muertos(maximo):
    vistos = []
    c = Cola() if maximo is None else Cola(max_intentos=maximo)
    c.suscribir("pagado", _anota(vistos, "cocina"))
    c.suscribir("pagado", _siempre_falla(vistos))
    c.publicar("pagado", {"id": 7})
    hechos = c.procesar()
    llamadas = len([v for v in vistos if v[0] == "mal"])
    return hechos == 1 and llamadas == (maximo or 3) and [tuple(m) for m in c.muertos] == [("pagado", {"id": 7}, "sin conexión")] and len(c.pendientes) == 0

check("publicar deja un trabajo por suscriptor y no llama a nadie", _publicar_no_llama)
check("procesar atiende en orden, solo a los suscritos, y cuenta los que salen bien", _en_orden)
check("lo que falla vuelve al final de la cola", _al_final)
check("al fallar max_intentos veces va a muertos con el texto del error", lambda: _muertos(None) and _muertos(1) and _muertos(5))
check("sin suscriptores no pasa nada", lambda: (lambda c: (c.publicar("nadie", 1), c.procesar())[1] == 0)(Cola()))
`),

  'antojo-12': py(`
def _cargas():
    n = []
    def _f():
        n.append(1)
        return "carta " + str(len(n))
    return n, _f

def _caduca():
    reloj = Reloj()
    c = CacheTTL(30, reloj)
    n, f = _cargas()
    a = c.obtener("m", f)
    reloj.ahora = 29
    b = c.obtener("m", f)
    reloj.ahora = 31
    d = c.obtener("m", f)
    reloj.ahora = 50
    e = c.obtener("m", f)
    return (a, b, d, e) == ("carta 1", "carta 1", "carta 2", "carta 2")

def _claves_e_invalidar():
    c = CacheTTL(30, Reloj())
    a = c.obtener("a", lambda: 1)
    b = c.obtener("b", lambda: 2)
    c.invalidar("a")
    c.invalidar("no-estaba")
    return (a, b) == (1, 2) and c.obtener("a", lambda: 3) == 3 and c.obtener("b", lambda: 4) == 2

def _limite():
    reloj = Reloj()
    l = Limitador(2, 60, reloj)
    primero = [l.permitir("ana") for _ in range(3)]
    beto = l.permitir("beto")
    reloj.ahora = 30
    medio = [l.permitir("ana") for _ in range(3)]
    reloj.ahora = 60
    despues = [l.permitir("ana") for _ in range(3)]
    return primero == [True, True, False] and beto is True and medio == [False] * 3 and despues == [True, True, False]

def _ventana_que_se_mueve():
    reloj = Reloj()
    l = Limitador(2, 60, reloj)
    l.permitir("ana")
    reloj.ahora = 30
    l.permitir("ana")
    reloj.ahora = 60
    return [l.permitir("ana"), l.permitir("ana")] == [True, False]

def _menu():
    cache = CacheTTL(30, Reloj())
    limitador = Limitador(2, 60, Reloj())
    n, f = _cargas()
    a = ver_menu("ana", limitador, cache, f)
    b = ver_menu("ana", limitador, cache, f)
    return a == b == (200, {"platos": "carta 1"}) and len(n) == 1 and cache.obtener("menu", lambda: "otra") == "carta 1"

def _frenado():
    n, f = _cargas()
    codigo, datos = ver_menu("ana", Limitador(0, 60, Reloj()), CacheTTL(30, Reloj()), f)
    return codigo == 429 and "error" in datos and n == []

check("la caché no vuelve a cargar hasta que caduca", _caduca)
check("cada clave va por separado e invalidar la olvida", _claves_e_invalidar)
check("el límite es por usuario y las rechazadas no cuentan", _limite)
check("las peticiones salen de la ventana una a una", _ventana_que_se_mueve)
check('ver_menu responde 200 y usa la caché con la clave "menu"', _menu)
check("ver_menu pasado el límite: 429 sin cargar nada", _frenado)
`),

  'antojo-13': py(`${LANZA}
def _accion(*guion):
    llamadas = []
    pasos = list(guion)
    def _f():
        llamadas.append(1)
        paso = pasos.pop(0) if pasos else "ok"
        if isinstance(paso, Exception):
            raise paso
        return paso
    return llamadas, _f

def _mal():
    return ErrorTemporal("no contesta")

def _reintenta(fallos, intentos, esperas, **extra):
    n, f = _accion(*[_mal() for _ in range(fallos)])
    dormido = []
    r = reintentar(f, intentos, dormido.append, **extra)
    return r == "ok" and len(n) == fallos + 1 and dormido == esperas

def _se_rinde():
    n, f = _accion(*[_mal() for _ in range(9)])
    dormido = []
    return _lanza(lambda: reintentar(f, 4, dormido.append), ErrorTemporal) and len(n) == 4 and dormido == [1, 2, 4]

def _otro_error():
    n, f = _accion(ValueError("tarjeta rechazada"))
    dormido = []
    return _lanza(lambda: reintentar(f, 3, dormido.append), ValueError) and len(n) == 1 and dormido == []

def _se_abre():
    c = Circuito(2, 30, Reloj())
    n, f = _accion(_mal(), _mal())
    return _lanza(lambda: c.llamar(f), ErrorTemporal) and _lanza(lambda: c.llamar(f), ErrorTemporal) and _lanza(lambda: c.llamar(f), CircuitoAbierto) and len(n) == 2

def _seguidos():
    c = Circuito(2, 30, Reloj())
    n, f = _accion(_mal(), "ok", _mal(), "ok")
    _lanza(lambda: c.llamar(f), ErrorTemporal)
    a = c.llamar(f)
    _lanza(lambda: c.llamar(f), ErrorTemporal)
    return a == "ok" and c.llamar(f) == "ok" and len(n) == 4

def _otros_no_cuentan():
    c = Circuito(2, 30, Reloj())
    n, f = _accion(ValueError("a"), ValueError("b"), ValueError("c"))
    return all(_lanza(lambda: c.llamar(f), ValueError) for _ in range(3)) and c.llamar(f) == "ok"

def _abierto_en(*guion):
    reloj = Reloj()
    c = Circuito(2, 30, reloj)
    n, f = _accion(_mal(), _mal(), *guion)
    _lanza(lambda: c.llamar(f), ErrorTemporal)
    _lanza(lambda: c.llamar(f), ErrorTemporal)
    return reloj, c, n, f

def _se_cierra():
    reloj, c, n, f = _abierto_en("ok", _mal(), "ok")
    reloj.ahora = 29
    pronto = _lanza(lambda: c.llamar(f), CircuitoAbierto) and len(n) == 2
    reloj.ahora = 31
    prueba = c.llamar(f) == "ok"
    return pronto and prueba and _lanza(lambda: c.llamar(f), ErrorTemporal) and c.llamar(f) == "ok"

def _vuelve_a_abrir():
    reloj, c, n, f = _abierto_en(_mal())
    reloj.ahora = 31
    prueba = _lanza(lambda: c.llamar(f), ErrorTemporal)
    reloj.ahora = 60
    cerrado = _lanza(lambda: c.llamar(f), CircuitoAbierto) and len(n) == 3
    reloj.ahora = 62
    return prueba and cerrado and c.llamar(f) == "ok"

check("si sale a la primera, no duerme", lambda: _reintenta(0, 3, []))
check("reintenta doblando la espera: 1, 2...", lambda: _reintenta(2, 3, [1, 2]) and _reintenta(2, 3, [5, 10], espera=5))
check("tras el último intento sale el error, sin dormir", _se_rinde)
check("otros errores salen a la primera", _otro_error)
check("con umbral fallos seguidos se abre y no llama a nadie", _se_abre)
check("un éxito pone los fallos a cero", _seguidos)
check("solo cuentan los ErrorTemporal", _otros_no_cuentan)
check("pasada la pausa deja probar y, si va bien, se cierra", _se_cierra)
check("si la prueba falla, otra pausa entera", _vuelve_a_abrir)
`),

  'antojo-14': py(`
def _h(token="tok-ana", **mas):
    cabeceras = {"Authorization": "Bearer " + token}
    cabeceras.update(mas)
    return cabeceras

class _Servicio:
    def __init__(self):
        self.recibido = []
    def manejar(self, metodo, ruta, cuerpo, cabeceras):
        self.recibido.append((metodo, ruta, cuerpo, cabeceras))
        return 201, {"visto": ruta}

class _Roto:
    def manejar(self, metodo, ruta, cuerpo, cabeceras):
        raise RuntimeError("se cayó")

class _No:
    def permitir(self, usuario):
        return False

def _puerta(limitador=None):
    g = Gateway(TOKENS, limitador or Limitador(100, 60, Reloj()))
    s = _Servicio()
    g.registrar("fotos", s)
    return g, s

def _reenvia():
    g, s = _puerta()
    r = g.manejar("PUT", "/fotos/7", {"a": 1}, _h(**{"x-usuario": "Beto", "otra": "1"}))
    g.manejar("GET", "/fotos", cabeceras=_h("tok-beto"))
    return r == (201, {"visto": "/fotos/7"}) and s.recibido == [("PUT", "/fotos/7", {"a": 1}, {"x-usuario": "Ana"}), ("GET", "/fotos", None, {"x-usuario": "Beto"})]

def _sin_token():
    g, s = _puerta(_No())
    malas = [None, {}, _h("falso"), {"Authorization": "tok-ana"}]
    return [g.manejar("GET", "/fotos", cabeceras=c)[0] for c in malas] == [401] * 4 and g.manejar("GET", "/nada")[0] == 401 and s.recibido == []

def _limitado():
    g, s = _puerta(_No())
    return g.manejar("GET", "/fotos", cabeceras=_h())[0] == 429 and g.manejar("GET", "/nada", cabeceras=_h())[0] == 429 and s.recibido == []

def _por_usuario():
    g, s = _puerta(Limitador(1, 60, Reloj()))
    return [g.manejar("GET", "/fotos", cabeceras=_h(t))[0] for t in ("tok-ana", "tok-ana", "tok-beto")] == [201, 429, 201]

def _aislado():
    g = montar()
    g.registrar("pedidos", _Roto())
    return g.manejar("GET", "/pedidos", cabeceras=_h())[0] == 503 and g.manejar("GET", "/menu", cabeceras=_h())[0] == 200

check("el ejemplo: GET /menu llega al servicio del menú", lambda: montar().manejar("GET", "/menu", cabeceras=_h()) == (200, {"platos": ["taco", "torta", "agua"]}))
check("reenvía a quien tiene el prefijo, solo con el x-usuario comprobado", _reenvia)
check("sin un token Bearer válido: 401", _sin_token)
check("pasado el límite: 429 antes de mirar la ruta", _limitado)
check("el límite va por usuario", _por_usuario)
check("prefijo que nadie atiende: 404", lambda: [_puerta()[0].manejar("GET", r, cabeceras=_h())[0] for r in ("/facturas", "/fotosx", "/")] == [404] * 3)
check("un servicio que revienta da 503 y los demás siguen", _aislado)
`),

  'antojo-15': py(`
def _app(dia="martes", pasarela=None):
    app = Antojo(pasarela or PasarelaFalsa(), dia)
    return app

def _pide(app, clave="k1", token="tok-ana", datos=None):
    return hacer_pedido(app, token, PEDIDO_DEMO if datos is None else datos, clave)

class _Inestable(PasarelaFalsa):
    def __init__(self, fallos):
        super().__init__()
        self.fallos = fallos
        self.intentos = 0
    def cobrar(self, referencia, centavos):
        self.intentos += 1
        if self.intentos <= self.fallos:
            raise ErrorTemporal("no contesta")
        return super().cobrar(referencia, centavos)

class _Rechaza(PasarelaFalsa):
    def cobrar(self, referencia, centavos):
        self.cargos.append((referencia, centavos))
        return {"ok": False, "id": None}

class _No:
    def permitir(self, usuario):
        return False

def _feliz():
    app = _app()
    avisos = []
    app.cola.suscribir("pedido_pagado", avisos.append)
    codigo, pedido = _pide(app, datos=dict(PEDIDO_DEMO, cliente="Beto"))
    app.cola.procesar()
    return codigo == 201 and (pedido["cliente"], pedido["total"], pedido["estado"], pedido["id"], pedido["lineas"]) == ("Ana", 7500, "pagado", 1, {"taco": 4}) and app.pasarela.cargos == [("Ana:k1", 7500)] and app.repo.buscar(1)["estado"] == "pagado" and len(avisos) == 1

def _nada_creado(app, codigo, token="tok-ana", datos=None):
    return _pide(app, token=token, datos=datos)[0] == codigo and app.pasarela.cargos == [] and app.repo.pedidos == {}

def _frenado():
    app = _app()
    app.limitador = _No()
    return _nada_creado(app, 429)

def _repetido():
    app = _app()
    avisos = []
    app.cola.suscribir("pedido_pagado", avisos.append)
    a = _pide(app)
    b = _pide(app)
    app.cola.procesar()
    return a == b and a[0] == 201 and len(app.pasarela.cargos) == 1 and len(app.repo.pedidos) == 1 and len(avisos) == 1

def _otros_datos():
    app = _app()
    _pide(app)
    r = _pide(app, datos={"lineas": [{"plato": "torta", "cantidad": 1}]})
    return r[0] == 409 and len(app.pasarela.cargos) == 1 and len(app.repo.pedidos) == 1

def _clave_por_usuario():
    app = _app()
    a = _pide(app)
    b = _pide(app, token="tok-beto")
    return a[1]["cliente"] == "Ana" and b[0] == 201 and b[1]["cliente"] == "Beto" and len(app.pasarela.cargos) == 2

def _rechazado():
    app = _app(pasarela=_Rechaza())
    avisos = []
    app.cola.suscribir("pedido_pagado", avisos.append)
    codigo, pedido = _pide(app)
    app.cola.procesar()
    return codigo == 402 and pedido["estado"] == "rechazado" and app.repo.buscar(pedido["id"])["estado"] == "rechazado" and avisos == []

def _reintenta():
    app = _app(pasarela=_Inestable(2))
    dormido = []
    app.dormir = dormido.append
    return _pide(app)[0] == 201 and app.pasarela.intentos == 3 and len(dormido) == 2

def _banco_caido():
    app = _app(pasarela=_Inestable(3))
    dormido = []
    app.dormir = dormido.append
    codigo, datos = _pide(app)
    caido = codigo == 503 and datos["pedido"] == 1 and app.pasarela.intentos == 3 and len(dormido) == 2 and app.repo.buscar(1)["estado"] == "pendiente"
    app.reloj.ahora = 31    # el banco vuelve: pasa de sobra la pausa del circuito
    codigo2, pedido = _pide(app)
    return caido and codigo2 == 201 and pedido["id"] == 1 and pedido["estado"] == "pagado" and len(app.repo.pedidos) == 1

def _circuito():
    app = _app(pasarela=_Inestable(999))
    codigos = [_pide(app, clave)[0] for clave in ("a", "b", "c")]
    antes = app.pasarela.intentos
    return codigos == [503] * 3 and _pide(app, "d")[0] == 503 and app.pasarela.intentos == antes

check("camino feliz: 201, cobra una vez, guarda pagado y avisa", _feliz)
check("el total se calcula con el día de la app", lambda: _pide(_app("lunes"))[1]["total"] == 12500)
check("token desconocido: 401 y no crea nada", lambda: _nada_creado(_app(), 401, token="robado"))
check("pasado el límite: 429 y no crea nada", _frenado)
check("datos malos: 400 y no crea nada", lambda: _nada_creado(_app(), 400, datos={"lineas": [{"plato": "taco", "cantidad": -3}]}))
check("misma clave y mismos datos: misma respuesta sin cobrar otra vez", _repetido)
check("misma clave con otros datos: 409", _otros_datos)
check("la clave es de cada usuario", _clave_por_usuario)
check("pago rechazado: 402, queda rechazado y no avisa", _rechazado)
check("un fallo temporal se reintenta con app.dormir", _reintenta)
check("banco caído: 503, y con la misma clave se cobra el mismo pedido", _banco_caido)
check("tras varios fallos el circuito deja de llamar al banco", _circuito)
`),
};
