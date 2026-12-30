// Pruebas ejecutables de la ruta "Pagos, Google y microservicios" (Python). Nada cobra ni usa la red.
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
  'pg-2': py(`${LANZA}
_CAT = {"cafe": "4.50", "pan": "1.10", "te": "0.29", "miel": "19.99"}
def _c(*lineas):
    return calcular_cobro([{"id": i, "cantidad": n} for i, n in lineas], _CAT)
check("el ejemplo: 1230 centavos", lambda: _c(("cafe", 2), ("pan", 3)) == 1230)
check("devuelve un entero", lambda: type(_c(("cafe", 1))) is int)
check("sin errores de redondeo: 0.29 y 19.99", lambda: _c(("te", 1)) == 29 and _c(("miel", 3)) == 5997)
check("no usa el precio que manda el navegador", lambda: calcular_cobro([{"id": "miel", "cantidad": 1, "precio": "0.01"}], _CAT) == 1999)
check("acepta 1 y 20", lambda: _c(("pan", 1)) == 110 and _c(("pan", 20)) == 2200)
check("carrito vacío: ValueError", lambda: _lanza(lambda: calcular_cobro([], _CAT)))
check("producto que no vendes: ValueError", lambda: _lanza(lambda: _c(("oro", 1))))
check("cantidad 0, negativa o 21: ValueError", lambda: all(_lanza(lambda n=n: _c(("pan", n))) for n in (0, -3, 21)))
check("cantidad en texto, decimal o None: ValueError", lambda: all(_lanza(lambda n=n: _c(("pan", n))) for n in ("2", 1.5, None)))
check("una línea mala entre buenas también se rechaza", lambda: _lanza(lambda: _c(("pan", 1), ("cafe", -1))))
`),
  'pg-4': py(`
import hashlib as _hl, hmac as _hm
_SEC, _T = "whsec_prueba", 1700000000
_CUERPO = '{"id": "ev_1", "nota": "café"}'.encode("utf-8")
def _f(cuerpo=_CUERPO, t=_T, sec=_SEC):
    return _hm.new(sec.encode(), str(t).encode() + b"." + cuerpo, _hl.sha256).hexdigest()
def _v(cabecera, cuerpo=_CUERPO, ahora=_T + 10, **mas):
    return aviso_valido(cuerpo, cabecera, _SEC, ahora, **mas)
check("un aviso bueno da True", lambda: _v(f"t={_T},v1={_f()}") is True)
check("si cambia el cuerpo da False", lambda: _v(f"t={_T},v1={_f()}", cuerpo=_CUERPO + b" ") is False)
check("firmado con otro secreto da False", lambda: _v(f"t={_T},v1={_f(sec='otro')}") is False)
check("si cambian la hora sin volver a firmar da False", lambda: _v(f"t={_T + 5},v1={_f()}") is False)
check("a los 300 segundos justos aún vale, a los 301 no", lambda: _v(f"t={_T},v1={_f()}", ahora=_T + 300) is True and _v(f"t={_T},v1={_f()}", ahora=_T + 301) is False)
check("un aviso del futuro lejano da False", lambda: _v(f"t={_T},v1={_f()}", ahora=_T - 301) is False)
check("respeta otra tolerancia", lambda: _v(f"t={_T},v1={_f()}", ahora=_T + 11, tolerancia=10) is False)
check("con varias v1 vale que una sea buena", lambda: _v(f"t={_T},v1={'0' * 64},v1={_f()}") is True and _v(f"t={_T},v1={_f()},v1={'0' * 64}") is True)
check("no se fía de otras versiones de firma (v0)", lambda: _v(f"t={_T},v0={_f()}") is False)
check("cabecera vacía, sin t o sin v1 da False", lambda: [_v(""), _v(f"v1={_f()}"), _v(f"t={_T}")] == [False] * 3)
check("una hora que no es un número da False", lambda: _v(f"t=ayer,v1={_f()}") is False)
check("una hora de miles de cifras da False, sin romperse", lambda: _v("t=" + "9" * 5000 + ",v1=" + "0" * 64) is False)
check("una firma con letras raras da False, sin romperse", lambda: _v(f"t={_T},v1=ñandú") is False)
`),
  'pg-5': py(`
def _ev(id="ev_1", tipo="pago.aprobado", pedido="A7", centavos=1230, moneda="USD"):
    return {"id": id, "tipo": tipo, "pedido": pedido, "centavos": centavos, "moneda": moneda}
def _caso(*eventos, estado="pendiente"):
    pedidos = {"A7": {"estado": estado, "centavos": 1230, "moneda": "USD"}}
    vistos = set()
    return [aplicar_aviso(e, pedidos, vistos) for e in eventos], pedidos["A7"]["estado"], vistos
check("un pago aprobado deja el pedido pagado", lambda: _caso(_ev()) == (["pagado"], "pagado", {"ev_1"}))
check("el mismo aviso dos veces: repetido", lambda: _caso(_ev(), _ev())[0] == ["pagado", "repetido"])
check("pedido que no existe: desconocido y sin apuntar", lambda: _caso(_ev(pedido="Z9")) == (["desconocido"], "pendiente", set()))
check("si paga menos, a revisar", lambda: _caso(_ev(centavos=1)) == (["revisar"], "revisar", {"ev_1"}))
check("mismo número en otra moneda, a revisar", lambda: _caso(_ev(moneda="COP"))[:2] == (["revisar"], "revisar"))
check("un rechazo deja el pedido rechazado", lambda: _caso(_ev(tipo="pago.rechazado"))[:2] == (["rechazado"], "rechazado"))
check("rechazado y luego aprobado: pagado", lambda: _caso(_ev(tipo="pago.rechazado"), _ev(id="ev_2"))[:2] == (["rechazado", "pagado"], "pagado"))
check("un rechazo que llega tarde no estropea lo pagado", lambda: _caso(_ev(), _ev(id="ev_2", tipo="pago.rechazado")) == (["pagado", "ignorado"], "pagado", {"ev_1", "ev_2"}))
check("otro aprobado de un pedido ya pagado: ignorado", lambda: _caso(_ev(), _ev(id="ev_2", centavos=5))[:2] == (["pagado", "ignorado"], "pagado"))
check("un aviso atrasado no vuelve a pagar algo reembolsado", lambda: _caso(_ev(), estado="reembolsado")[:2] == (["ignorado"], "reembolsado"))
check("un rechazo no quita el estado revisar", lambda: _caso(_ev(tipo="pago.rechazado"), estado="revisar")[:2] == (["ignorado"], "revisar"))
check("un tipo que no conoces: ignorado, pero apuntado", lambda: _caso(_ev(tipo="cliente.creado")) == (["ignorado"], "pendiente", {"ev_1"}))
`),
  'pg-6': py(`
from urllib.parse import urlsplit as _us, parse_qs as _pq
_VER = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"
_URL = lambda: enlace_google("mi-app.apps.example", "https://web.example/vuelta?x=1&y=2", "est-1", "non-2", _VER)
_Q = lambda: _pq(_us(_URL()).query)
check("la huella del ejemplo oficial (RFC 7636)", lambda: huella(_VER) == "E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM")
check("empieza por la dirección de Google", lambda: _URL().startswith("https://accounts.google.com/o/oauth2/v2/auth?"))
check("client_id y redirect_uri llegan enteros", lambda: _Q()["client_id"] == ["mi-app.apps.example"] and _Q()["redirect_uri"] == ["https://web.example/vuelta?x=1&y=2"])
check("pide un código", lambda: _Q()["response_type"] == ["code"])
check("pide openid, email y profile", lambda: _Q()["scope"] == ["openid email profile"])
check("lleva state y nonce", lambda: _Q()["state"] == ["est-1"] and _Q()["nonce"] == ["non-2"])
check("manda la huella y dice que es S256", lambda: _Q()["code_challenge"] == [huella(_VER)] and _Q()["code_challenge_method"] == ["S256"])
check("el verificador no viaja en la dirección", lambda: _VER not in _URL())
check("son ocho parámetros, sin espacios", lambda: len(_Q()) == 8 and " " not in _URL())
`),
  'pg-7': py(`${LANZA}
_BUENO = {"iss": "https://accounts.google.com", "aud": "mi-app", "exp": 2000, "nonce": "n1", "sub": "g-77", "email": "Leo@Mail.com", "email_verified": True, "name": "Leo"}
def _t(quita=(), **cambia):
    token = {**_BUENO, **cambia}
    for clave in quita:
        del token[clave]
    return leer_token(token, "mi-app", "n1", 1000)
check("un token bueno devuelve los datos", lambda: _t() == {"google_id": "g-77", "correo": "leo@mail.com", "verificado": True, "nombre": "Leo"})
check("acepta el otro nombre de Google", lambda: _t(iss="accounts.google.com")["google_id"] == "g-77")
check("otro emisor: ValueError", lambda: _lanza(lambda: _t(iss="https://accounts.google.com.malo.example")))
check("un token de otra app: ValueError", lambda: _lanza(lambda: _t(aud="otra-app")))
check("caducado o justo en el límite: ValueError", lambda: _lanza(lambda: _t(exp=999)) and _lanza(lambda: _t(exp=1000)))
check("un segundo antes de caducar aún vale", lambda: _t(exp=1001)["google_id"] == "g-77")
check("nonce de otro intento: ValueError", lambda: _lanza(lambda: _t(nonce="n2")))
check("si falta iss, aud, exp, nonce o sub: ValueError", lambda: all(_lanza(lambda k=k: _t(quita=[k])) for k in ("iss", "aud", "exp", "nonce", "sub")))
check("verificado solo si email_verified es True", lambda: [_t(email_verified=False)["verificado"], _t(quita=["email_verified"])["verificado"], _t(email_verified="false")["verificado"]] == [False] * 3)
check("sin email ni name, textos vacíos", lambda: (lambda d: (d["correo"], d["nombre"]) == ("", ""))(_t(quita=["email", "name"])))
`),
  'pg-8': py(`
def _u():
    return [{"id": 1, "correo": "Ana@mail.com", "nombre": "Ana", "google_id": None}, {"id": 5, "correo": "eva@mail.com", "nombre": "Eva", "google_id": "g-5"}]
def _d(**cambia):
    return {"google_id": "g-77", "correo": "leo@mail.com", "verificado": True, "nombre": "Leo", **cambia}
def _corre(datos, usuarios=None):
    usuarios = _u() if usuarios is None else usuarios
    return entrar_con_google(usuarios, datos), usuarios
check("quien ya entró con Google, entra", lambda: _corre(_d(google_id="g-5", correo="eva@mail.com")) == (("entra", 5), _u()))
check("entra aunque haya cambiado de correo", lambda: _corre(_d(google_id="g-5", correo="nuevo@mail.com"))[0] == ("entra", 5))
check("google_id gana aunque el correo sea de otra cuenta anterior", lambda: _corre(_d(google_id="g-5", correo="ana@mail.com"))[0] == ("entra", 5))
check("correo sin verificar: rechazado y sin crear nada", lambda: _corre(_d(verificado=False)) == (("rechazado", None), _u()))
check("sin verificar tampoco revela ni une una cuenta", lambda: _corre(_d(correo="ana@mail.com", verificado=False)) == (("rechazado", None), _u()))
check("correo que ya existe: confirmar, sin tocar la cuenta", lambda: _corre(_d(correo="ana@mail.com")) == (("confirmar", 1), _u()))
check("cuenta nueva: se añade con el id siguiente", lambda: _corre(_d()) == (("nueva", 6), _u() + [{"id": 6, "correo": "leo@mail.com", "nombre": "Leo", "google_id": "g-77"}]))
check("el primer usuario tiene el id 1", lambda: _corre(_d(), [])[0] == ("nueva", 1))
def _dos():
    usuarios = _u()
    return [entrar_con_google(usuarios, _d())[0] for _ in range(2)] == ["nueva", "entra"] and len(usuarios) == 3
check("la segunda vez ya entra, sin duplicarse", _dos)
`),
  'pg-10': py(`
import sqlite3 as _sq
def _base():
    con = _sq.connect(":memory:")
    con.executescript("CREATE TABLE pedidos (id INTEGER PRIMARY KEY, estado TEXT); CREATE TABLE salida (id INTEGER PRIMARY KEY AUTOINCREMENT, tipo TEXT, pedido_id INTEGER, enviado INTEGER); INSERT INTO pedidos VALUES (1, 'pendiente'), (2, 'pendiente'), (3, 'pagado');")
    return con
def _estado(con, n):
    return con.execute("SELECT estado FROM pedidos WHERE id = ?", (n,)).fetchone()[0]
def _salida(con):
    return con.execute("SELECT tipo, pedido_id, enviado FROM salida ORDER BY id").fetchall()
def _paga():
    con = _base()
    return pagar_pedido(con, 1) is True and _estado(con, 1) == "pagado" and _estado(con, 2) == "pendiente" and _salida(con) == [("pedido.pagado", 1, 0)] and not con.in_transaction
def _dos_veces():
    con = _base()
    return [pagar_pedido(con, 1), pagar_pedido(con, 1)] == [True, False] and len(_salida(con)) == 1
def _no_pendientes():
    con = _base()
    return pagar_pedido(con, 3) is False and pagar_pedido(con, 99) is False and _salida(con) == []
def _todo_o_nada():
    con = _base()
    con.execute("DROP TABLE salida")
    con.commit()
    try:
        pagar_pedido(con, 1)
    except _sq.Error:
        pass
    con.rollback()
    return _estado(con, 1) == "pendiente"
def _manda():
    con, visto = _base(), []
    pagar_pedido(con, 2)
    pagar_pedido(con, 1)
    n = enviar_pendientes(con, visto.append)
    return n == 2 and visto == [{"id": 1, "tipo": "pedido.pagado", "pedido": 2}, {"id": 2, "tipo": "pedido.pagado", "pedido": 1}] and [f[2] for f in _salida(con)] == [1, 1]
def _no_repite():
    con, visto = _base(), []
    pagar_pedido(con, 1)
    return [enviar_pendientes(con, visto.append), enviar_pendientes(con, visto.append)] == [1, 0] and len(visto) == 1
def _falla():
    con, visto = _base(), []
    pagar_pedido(con, 1)
    pagar_pedido(con, 2)
    def cola(aviso):
        visto.append(aviso["pedido"])
        if len(visto) == 1:
            raise ConnectionError("cola caída")
    primera = enviar_pendientes(con, cola)
    quedan = [f[2] for f in _salida(con)]
    segunda = enviar_pendientes(con, cola)
    return primera == 0 and quedan == [0, 0] and segunda == 2 and visto == [1, 1, 2]
check("paga y deja el aviso en la bandeja, ya guardado", _paga)
check("pagar dos veces no duplica el aviso", _dos_veces)
check("si no está pendiente o no existe, False y sin aviso", _no_pendientes)
check("si no se puede guardar el aviso, el pedido sigue pendiente", _todo_o_nada)
check("manda los avisos en orden y los marca", _manda)
check("lo ya enviado no se repite", _no_repite)
check("si la cola falla, para y lo manda la próxima vez", _falla)
check("sin nada pendiente devuelve 0", lambda: enviar_pendientes(_base(), lambda a: None) == 0)
`),
  'pg-11': py(`
def _saga(nombres, falla_hacer=(), falla_deshacer=()):
    orden = []
    def accion(que, nombre, mal):
        def f():
            orden.append(que + nombre)
            if mal:
                raise RuntimeError(nombre)
        return f
    r = ejecutar_saga([(n, accion("+", n, n in falla_hacer), accion("-", n, n in falla_deshacer)) for n in nombres])
    return r, orden
_TRES = ["almacen", "pagos", "envios"]
check("todo bien: se hace en orden y no se deshace nada", lambda: _saga(_TRES) == ({"ok": True, "hechos": _TRES, "deshechos": [], "por_revisar": []}, ["+almacen", "+pagos", "+envios"]))
check("falla el último: se deshace al revés", lambda: _saga(_TRES, ["envios"]) == ({"ok": False, "hechos": ["almacen", "pagos"], "deshechos": ["pagos", "almacen"], "por_revisar": []}, ["+almacen", "+pagos", "+envios", "-pagos", "-almacen"]))
check("falla el del medio: el siguiente ni se intenta", lambda: _saga(_TRES, ["pagos"])[1] == ["+almacen", "+pagos", "-almacen"])
check("falla el primero: no hay nada que deshacer", lambda: _saga(_TRES, ["almacen"]) == ({"ok": False, "hechos": [], "deshechos": [], "por_revisar": []}, ["+almacen"]))
check("si un deshacer falla, sigue con los demás", lambda: _saga(_TRES, ["envios"], ["pagos"]) == ({"ok": False, "hechos": ["almacen", "pagos"], "deshechos": ["almacen"], "por_revisar": ["pagos"]}, ["+almacen", "+pagos", "+envios", "-pagos", "-almacen"]))
check("sin pasos, todo bien", lambda: _saga([])[0] == {"ok": True, "hechos": [], "deshechos": [], "por_revisar": []})
`),
};
