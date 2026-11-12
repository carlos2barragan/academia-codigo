// Pruebas ejecutables de la ruta Arquitectura y APIs (Python).
const py = (code) => ({ lang: 'python', code });

// _lanza(f): True si llamar a f lanza ValueError.
const LANZA = `
def _lanza(f):
    try:
        f()
    except ValueError:
        return True
    except Exception:
        return False
    return False
`;

// _Reloj: un reloj de mentira que solo avanza cuando la prueba lo dice.
const RELOJ = `
class _Reloj:
    def __init__(self):
        self.t = 100
    def __call__(self):
        return self.t
`;

module.exports = {
  'arq-1': py(`${LANZA}
class _Repo:
    def __init__(self, ocupadas=()):
        self.ocupadas = set(ocupadas)
        self.guardados = []
    def libre(self, bici):
        return bici not in self.ocupadas
    def guardar(self, bici, cliente):
        self.guardados.append((bici, cliente))
        return {"n": len(self.guardados), "bici": bici}

def _alquila():
    repo = _Repo()
    r = ServicioAlquiler(repo).alquilar("B1", "ana")
    return r == {"n": 1, "bici": "B1"} and repo.guardados == [("B1", "ana")]

def _mensaje(bici, cliente, ocupadas=()):
    repo = _Repo(ocupadas)
    try:
        ServicioAlquiler(repo).alquilar(bici, cliente)
    except ValueError as e:
        return str(e) if not repo.guardados else "guardó"
    return "sin error"

def _responde(cuerpo, ocupadas=()):
    return manejar_alquiler(ServicioAlquiler(_Repo(ocupadas)), cuerpo)

class _Servicio:
    def alquilar(self, bici, cliente):
        raise ValueError("Cerrado por lluvia")

check("alquilar usa el repositorio que le pasan y devuelve lo que guarda", _alquila)
check('sin bici: ValueError "Falta la bici" y no guarda', lambda: _mensaje("", "ana") == "Falta la bici")
check('sin cliente: ValueError "Falta el cliente" y no guarda', lambda: _mensaje("B1", "") == "Falta el cliente")
check('bici ocupada: ValueError "Bici ocupada" y no guarda', lambda: _mensaje("B1", "ana", ["B1"]) == "Bici ocupada")
check("manejar_alquiler responde 201 con el alquiler", lambda: _responde({"bici": "B2", "cliente": "luis"}) == (201, {"n": 1, "bici": "B2"}))
check("manejar_alquiler responde 400 con el mensaje del error", lambda: _responde({"bici": "B1", "cliente": "ana"}, ["B1"]) == (400, {"error": "Bici ocupada"}))
check("si faltan datos en el cuerpo responde 400, sin romperse", lambda: _responde({}) == (400, {"error": "Falta la bici"}) and _responde({"bici": "B1"}) == (400, {"error": "Falta el cliente"}))
check("manejar_alquiler deja las reglas al servicio que le pasan", lambda: manejar_alquiler(_Servicio(), {"bici": "B1", "cliente": "ana"}) == (400, {"error": "Cerrado por lluvia"}))
`),
  'arq-2': py(`${LANZA}
def _ida_y_vuelta(clase):
    r = clase()
    r.guardar({"id": 7, "estado": "libre"})
    return r.buscar(7) == {"id": 7, "estado": "libre"} and r.buscar(99) is None

def _copia(clase):
    r = clase()
    original = {"id": 1, "estado": "libre"}
    r.guardar(original)
    original["estado"] = "rota"
    leida = r.buscar(1)
    leida["estado"] = "robada"
    r.listar()[0]["estado"] = "perdida"
    return r.buscar(1) == {"id": 1, "estado": "libre"}

def _lista(clase):
    r = clase()
    for i in (3, 1, 2):
        r.guardar({"id": i, "estado": "libre"})
    r.guardar({"id": 1, "estado": "taller"})
    return [(b["id"], b["estado"]) for b in r.listar()] == [(1, "taller"), (2, "libre"), (3, "libre")]

def _taller(clase):
    r = clase()
    r.guardar({"id": 4, "estado": "libre"})
    return mandar_al_taller(r, 4) == {"id": 4, "estado": "taller"} and r.buscar(4)["estado"] == "taller"

def _texto():
    r = RepoTexto()
    r.guardar({"id": 5, "estado": "libre"})
    return isinstance(r.filas[5], str) and r.filas[5].startswith("{")

class _Repo:
    def __init__(self):
        self.guardado = None
    def buscar(self, id):
        return {"id": id, "estado": "libre"}
    def guardar(self, bici):
        self.guardado = dict(bici)

def _solo_repo():
    r = _Repo()
    mandar_al_taller(r, 9)
    return r.guardado == {"id": 9, "estado": "taller"}

check("RepoMemoria guarda y busca (None si no existe)", lambda: _ida_y_vuelta(RepoMemoria))
check("RepoTexto guarda y busca (None si no existe)", lambda: _ida_y_vuelta(RepoTexto))
check("RepoTexto guarda cada bici como texto JSON en filas", _texto)
check("RepoMemoria: cambiar lo que entregas o recibes no cambia lo guardado", lambda: _copia(RepoMemoria))
check("RepoTexto: cambiar lo que entregas o recibes no cambia lo guardado", lambda: _copia(RepoTexto))
check("listar ordena por id y guardar reemplaza (RepoMemoria)", lambda: _lista(RepoMemoria))
check("listar ordena por id y guardar reemplaza (RepoTexto)", lambda: _lista(RepoTexto))
check("mandar_al_taller funciona con RepoMemoria", lambda: _taller(RepoMemoria))
check("mandar_al_taller funciona con RepoTexto", lambda: _taller(RepoTexto))
check("mandar_al_taller solo usa buscar y guardar (sirve con cualquier repositorio)", _solo_repo)
check("mandar_al_taller de una bici que no existe lanza ValueError", lambda: _lanza(lambda: mandar_al_taller(RepoMemoria(), 50)))
`),
  'arq-3': py(`${LANZA}
class _Banco:
    def __init__(self, estado="approved"):
        self.estado = estado
        self.cargos = []
    def make_charge(self, payload):
        self.cargos.append(payload)
        return {"status": self.estado}

class _Cobrador:
    def __init__(self, ok=True):
        self.ok = ok
        self.cobros = []
    def cobrar(self, cliente, importe):
        self.cobros.append((cliente, importe))
        return self.ok

def _traduce():
    banco = _Banco()
    ok = AdaptadorPasarela(banco).cobrar("ana", 19.99)
    return ok is True and banco.cargos == [{"customer": "ana", "amount_cents": 1999, "currency": "EUR"}]

def _pagado():
    c = _Cobrador()
    r = cerrar_viaje(c, "ana", 10)
    return r == {"cliente": "ana", "importe": 2.5, "estado": "pagado"} and c.cobros == [("ana", 2.5)]

def _no_cobra():
    c = _Cobrador()
    return _lanza(lambda: cerrar_viaje(c, "ana", 0)) and _lanza(lambda: cerrar_viaje(c, "ana", -5)) and c.cobros == []

check('el adaptador llama a make_charge con céntimos enteros y "EUR"', _traduce)
check("el adaptador devuelve False si el banco dice declined", lambda: AdaptadorPasarela(_Banco("declined")).cobrar("ana", 2) is False)
check("cerrar_viaje de 10 minutos cobra 2.5 y queda pagado", _pagado)
check("el importe va redondeado a 2 decimales: 33 minutos son 5.95", lambda: cerrar_viaje(_Cobrador(), "luis", 33)["importe"] == 5.95)
check('si no se puede cobrar, el estado es "pendiente"', lambda: cerrar_viaje(_Cobrador(False), "ana", 10)["estado"] == "pendiente")
check("con 0 minutos o menos lanza ValueError y no cobra", _no_cobra)
check("funciona de punta a punta con el adaptador y la pasarela", lambda: cerrar_viaje(AdaptadorPasarela(PasarelaBanco()), "ana", 20) == {"cliente": "ana", "importe": 4.0, "estado": "pagado"})
`),
  'arq-4': py(`
_R = [("GET", "/motos", "listar"), ("POST", "/motos", "crear"), ("PUT", "/motos/{id}", "cambiar"),
      ("DELETE", "/motos/{id}", "borrar"), ("GET", "/motos/{id}/fotos/{foto}", "foto")]

check("encajar sin huecos da {}", lambda: encajar("/bicis", "/bicis") == {})
check("encajar captura el id como texto", lambda: encajar("/bicis/{id}", "/bicis/7") == {"id": "7"})
check("encajar da None si sobran o faltan trozos", lambda: encajar("/bicis/{id}", "/bicis") is None and encajar("/bicis", "/bicis/7") is None)
check("encajar da None si un trozo fijo es distinto", lambda: encajar("/bicis/{id}", "/motos/7") is None)
check("una barra al final no cuenta", lambda: encajar("/bicis/{id}", "/bicis/7/") == {"id": "7"})
check("GET da 200 con el nombre de la ruta", lambda: enrutar(_R, "GET", "/motos") == (200, "listar", {}))
check("POST da 201", lambda: enrutar(_R, "POST", "/motos") == (201, "crear", {}))
check("DELETE da 204", lambda: enrutar(_R, "DELETE", "/motos/3") == (204, "borrar", {"id": "3"}))
check("PUT da 200 y captura el id", lambda: enrutar(_R, "PUT", "/motos/3") == (200, "cambiar", {"id": "3"}))
check("captura varios huecos", lambda: enrutar(_R, "GET", "/motos/3/fotos/a1") == (200, "foto", {"id": "3", "foto": "a1"}))
check("la dirección existe con otro verbo: 405", lambda: enrutar(_R, "DELETE", "/motos") == (405, None, {}) and enrutar(_R, "GET", "/motos/3") == (405, None, {}))
check("la dirección no existe: 404", lambda: enrutar(_R, "GET", "/barcos") == (404, None, {}) and enrutar([], "GET", "/motos") == (404, None, {}))
`),
  'arq-5': py(`${LANZA}
_llamadas = []

def _res(nombre):
    def f(o):
        _llamadas.append(nombre)
        return o.get(nombre)
    return f

_E = {
    "Tienda": {"nombre": (_res("nombre"), None), "secreto": (_res("secreto"), None),
               "jefe": (_res("jefe"), "Persona"), "ventas": (_res("ventas"), "Venta")},
    "Persona": {"nombre": (_res("nombre"), None), "edad": (_res("edad"), None)},
    "Venta": {"total": (_res("total"), None), "quien": (_res("quien"), "Persona")},
}
_T = {"nombre": "Sol", "secreto": "x", "jefe": {"nombre": "Eva", "edad": 40},
      "ventas": [{"total": 5, "quien": {"nombre": "Leo", "edad": 9}}, {"total": 8, "quien": None}]}

def _solo_pedidos():
    _llamadas.clear()
    r = consultar(_E, "Tienda", _T, {"nombre": True})
    return r == {"nombre": "Sol"} and _llamadas == ["nombre"]

check("devuelve y ejecuta solo los campos pedidos", _solo_pedidos)
check("un objeto anidado trae solo sus campos pedidos", lambda: consultar(_E, "Tienda", _T, {"jefe": {"nombre": True}}) == {"jefe": {"nombre": "Eva"}})
check("una lista anidada se resuelve elemento a elemento", lambda: consultar(_E, "Tienda", _T, {"ventas": {"total": True}}) == {"ventas": [{"total": 5}, {"total": 8}]})
check("dos niveles, y un None se queda en None", lambda: consultar(_E, "Tienda", _T, {"ventas": {"quien": {"nombre": True}}}) == {"ventas": [{"quien": {"nombre": "Leo"}}, {"quien": None}]})
check("un campo que no está en el esquema lanza ValueError", lambda: _lanza(lambda: consultar(_E, "Tienda", _T, {"precio": True})))
check("también dentro de un objeto anidado", lambda: _lanza(lambda: consultar(_E, "Tienda", _T, {"jefe": {"sueldo": True}})))
check("funciona con el ESQUEMA de Pedalea", lambda: consultar(ESQUEMA, "Usuario", {"id": 1, "nombre": "Ana", "correo": "a@x"}, {"nombre": True, "viajes": {"minutos": True}}) == {"nombre": "Ana", "viajes": [{"minutos": 12}, {"minutos": 30}]})
`),
  'arq-6': py(`
def _api():
    cobros = []
    return ApiPagos(lambda c, i: cobros.append((c, i))), cobros

def _datos(importe=3.5, cliente="ana"):
    return {"cliente": cliente, "importe": importe}

def _primero():
    api, cobros = _api()
    return api.pagar("k1", _datos()) == (201, {"pago": 1, "importe": 3.5}) and cobros == [("ana", 3.5)]

def _repetido():
    api, cobros = _api()
    a = api.pagar("k1", _datos())
    api.pagar("k2", _datos(2, "luis"))
    b = api.pagar("k1", _datos())
    return a == b == (201, {"pago": 1, "importe": 3.5}) and len(cobros) == 2

def _numeros():
    api, _ = _api()
    return [api.pagar(k, _datos())[1]["pago"] for k in ("a", "b", "c")] == [1, 2, 3]

def _otros_datos():
    api, cobros = _api()
    api.pagar("k1", _datos())
    r = api.pagar("k1", _datos(9))
    return r == (422, {"error": "clave ya usada con otros datos"}) and len(cobros) == 1

def _datos_cambiados_fuera():
    api, cobros = _api()
    d = _datos()
    api.pagar("k1", d)
    d["importe"] = 99
    return api.pagar("k1", d)[0] == 422 and api.pagar("k1", _datos())[0] == 201 and len(cobros) == 1

def _sin_clave():
    api, cobros = _api()
    return api.pagar("", _datos()) == (400, {"error": "falta la clave"}) and api.pagar(None, _datos()) == (400, {"error": "falta la clave"}) and cobros == []

def _invalidos():
    api, cobros = _api()
    malos = [_datos(0), _datos(-1), _datos("3"), _datos(None), _datos(3, ""), {}]
    return all(api.pagar("k", m) == (400, {"error": "datos no válidos"}) for m in malos) and cobros == []

def _corregir():
    api, cobros = _api()
    api.pagar("k1", _datos(0))
    return api.pagar("k1", _datos(4)) == (201, {"pago": 1, "importe": 4}) and cobros == [("ana", 4)]

check("el primer pago cobra una vez y responde 201", _primero)
check("repetir clave y datos devuelve lo mismo sin volver a cobrar", _repetido)
check("los pagos se numeran 1, 2, 3", _numeros)
check("misma clave con otros datos: 422 y no cobra", _otros_datos)
check("recuerda los datos como llegaron, aunque luego cambien fuera", _datos_cambiados_fuera)
check("sin clave: 400 y no cobra", _sin_clave)
check("datos no válidos: 400 y no cobra", _invalidos)
check("un intento rechazado no gasta la clave", _corregir)
`),
  'arq-7': py(`
_vistas = []

def _bicis(resto, usuario):
    _vistas.append((resto, usuario))
    return {"resto": resto, "para": usuario}

def _roto(resto, usuario):
    raise RuntimeError("contraseña de la base: 1234")

def _gw(limite=100):
    return Gateway({"/bicis": _bicis, "/mapas": _roto}, {"t-ana": "ana", "t-leo": "leo"}, limite)

def _sin_token():
    _vistas.clear()
    r = _gw().manejar("nada", "/bicis")
    return r == (401, {"error": "no autorizado"}) and _vistas == [] and _gw().manejar(None, "/x")[0] == 401

def _limite():
    g = _gw(2)
    codigos = [g.manejar("t-ana", "/bicis")[0] for _ in range(3)]
    return codigos == [200, 200, 429] and g.manejar("t-ana", "/bicis") == (429, {"error": "demasiadas peticiones"}) and g.manejar("t-leo", "/bicis")[0] == 200

def _no_cuenta():
    g = _gw(1)
    g.manejar("malo", "/bicis")
    return g.manejar("t-ana", "/bicis")[0] == 200

def _frenado_no_llama():
    g = _gw(0)
    _vistas.clear()
    return g.manejar("t-ana", "/bicis")[0] == 429 and _vistas == []

check("token desconocido: 401 y no llama a ningún servicio", _sin_token)
check('"/bicis/7" llega al servicio como "/7"', lambda: _gw().manejar("t-ana", "/bicis/7") == (200, {"resto": "/7", "para": "ana"}))
check('"/bicis" llega al servicio como "/"', lambda: _gw().manejar("t-leo", "/bicis") == (200, {"resto": "/", "para": "leo"}))
check('"/bicisrotas" no es "/bicis": 404', lambda: _gw().manejar("t-ana", "/bicisrotas") == (404, {"error": "no existe"}))
check("pasado el límite responde 429, y cada usuario tiene su cuenta", _limite)
check("una petición sin permiso no gasta el límite de nadie", _no_cuenta)
check("una petición frenada no llega al servicio", _frenado_no_llama)
check("si el servicio revienta: 502 sin enseñar detalles", lambda: _gw().manejar("t-ana", "/mapas/1") == (502, {"error": "el servicio no responde"}))
`),
  'arq-8': py(`
def _ev(id, tipo="fin", **mas):
    return {"id": id, "tipo": tipo, **mas}

def _publicar_no_llama():
    bus, vistos = Bus(), []
    bus.suscribir("fin", vistos.append)
    bus.publicar(_ev("e1"))
    antes = list(vistos)
    n = bus.procesar()
    return antes == [] and n == 1 and vistos == [_ev("e1")]

def _orden():
    bus, vistos = Bus(), []
    bus.suscribir("fin", lambda e: vistos.append(("correo", e["id"])))
    bus.suscribir("fin", lambda e: vistos.append(("taller", e["id"])))
    bus.suscribir("otro", lambda e: vistos.append(("otro", e["id"])))
    bus.publicar(_ev("e1"))
    bus.publicar(_ev("e2"))
    bus.procesar()
    return vistos == [("correo", "e1"), ("taller", "e1"), ("correo", "e2"), ("taller", "e2")]

def _repetidos():
    bus, vistos = Bus(), []
    bus.suscribir("fin", lambda e: vistos.append(e["id"]))
    bus.publicar(_ev("e1"))
    bus.publicar(_ev("e1"))
    a = bus.procesar()
    bus.publicar(_ev("e1"))
    b = bus.procesar()
    return vistos == ["e1"] and a == 1 and b == 0

def _reintenta():
    bus, intentos = Bus(), []
    def flojo(e):
        intentos.append(1)
        if len(intentos) < 3:
            raise RuntimeError("red")
    bus.suscribir("fin", flojo)
    bus.publicar(_ev("e1"))
    bus.procesar()
    return len(intentos) == 3 and bus.muertos == []

def _muerto(maximo):
    bus, intentos, ok = Bus(max_intentos=maximo), [], []
    def roto(e):
        if e["id"] == "e1":
            intentos.append(1)
            raise RuntimeError("sin correo")
    bus.suscribir("fin", roto)
    bus.suscribir("fin", lambda e: ok.append(e["id"]))
    bus.publicar(_ev("e1"))
    bus.publicar(_ev("e2"))
    n = bus.procesar()
    return len(intentos) == maximo and bus.muertos == [("e1", "sin correo")] and ok == ["e1", "e2"] and n == 2

def _en_cadena():
    bus, vistos = Bus(), []
    bus.suscribir("fin", lambda e: bus.publicar(_ev("r1", "recibo")))
    bus.suscribir("recibo", lambda e: vistos.append(e["id"]))
    bus.publicar(_ev("e1"))
    return bus.procesar() == 2 and vistos == ["r1"]

def _sin_nadie():
    bus = Bus()
    bus.publicar(_ev("e1", "nadie"))
    return bus.procesar() == 1 and bus.procesar() == 0 and bus.muertos == []

check("publicar solo apunta; procesar entrega", _publicar_no_llama)
check("cada evento llega a todos los suscritos de su tipo, en orden", _orden)
check("un id ya atendido se ignora, también en otra llamada", _repetidos)
check("un fallo pasajero se reintenta hasta que sale", _reintenta)
check("si falla 3 veces va a muertos y lo demás sigue", lambda: _muerto(3))
check("respeta max_intentos", lambda: _muerto(5))
check("lo que se publica mientras procesas también se atiende", _en_cadena)
check("un evento sin suscriptores no rompe nada", _sin_nadie)
`),
  'arq-9': py(`${RELOJ}
def _montar(ttl=30):
    base, leidas, reloj = {"plaza": 4, "puerto": 0}, [], _Reloj()
    def leer(c):
        leidas.append(c)
        return base[c]
    return Cache(leer, base.__setitem__, ttl, reloj), base, leidas, reloj

def _acierto():
    c, base, leidas, reloj = _montar()
    a = c.obtener("plaza")
    reloj.t += 5
    b = c.obtener("plaza")
    return a == b == 4 and leidas == ["plaza"] and (c.aciertos, c.fallos) == (1, 1)

def _caduca():
    c, base, leidas, reloj = _montar()
    c.obtener("plaza")
    base["plaza"] = 9
    reloj.t += 29
    antes = c.obtener("plaza")
    reloj.t += 1
    despues = c.obtener("plaza")
    return antes == 4 and despues == 9 and (c.aciertos, c.fallos) == (1, 2)

def _renueva():
    c, base, leidas, reloj = _montar()
    c.obtener("plaza")
    reloj.t += 40
    c.obtener("plaza")
    reloj.t += 10
    c.obtener("plaza")
    return len(leidas) == 2

def _invalida():
    c, base, leidas, reloj = _montar()
    c.obtener("plaza")
    c.obtener("puerto")
    c.cambiar("plaza", 7)
    return base["plaza"] == 7 and c.obtener("plaza") == 7 and c.obtener("puerto") == 0 and leidas == ["plaza", "puerto", "plaza"]

def _cambiar_sin_leer():
    c, base, leidas, reloj = _montar()
    c.cambiar("nueva", 1)
    return base["nueva"] == 1 and c.obtener("nueva") == 1

def _cero():
    c, base, leidas, reloj = _montar()
    c.obtener("puerto")
    c.obtener("puerto")
    return leidas == ["puerto"]

check("la segunda lectura sale de la caché", _acierto)
check("pasados ttl segundos vuelve a la base", _caduca)
check("al recargar, el dato vale otros ttl segundos", _renueva)
check("cambiar guarda en la base y borra solo esa clave", _invalida)
check("cambiar una clave que no estaba en la caché funciona", _cambiar_sin_leer)
check("un valor 0 también se cachea", _cero)
`),
  'arq-10': py(`${RELOJ}
def _bien():
    return "mapa"

def _mal():
    raise RuntimeError("caído")

def _plan_b():
    return "sin mapa"

def _abierto(maximo=3, espera=10):
    reloj = _Reloj()
    d = Disyuntor(maximo, espera, reloj)
    for _ in range(maximo):
        d.llamar(_mal, _plan_b)
    return d, reloj

def _normal():
    d = Disyuntor(3, 10, _Reloj())
    return d.estado() == "cerrado" and d.llamar(_bien, _plan_b) == "mapa"

def _respaldo():
    d = Disyuntor(3, 10, _Reloj())
    r = [d.llamar(_mal, _plan_b), d.llamar(_mal, _plan_b)]
    return r == ["sin mapa", "sin mapa"] and d.estado() == "cerrado"

def _seguidos():
    d = Disyuntor(3, 10, _Reloj())
    for f in (_mal, _mal, _bien, _mal, _mal):
        d.llamar(f, _plan_b)
    return d.estado() == "cerrado"

def _no_llama():
    d, reloj = _abierto()
    llamadas = []
    reloj.t += 9
    r = d.llamar(lambda: llamadas.append(1), _plan_b)
    return d.estado() == "abierto" and r == "sin mapa" and llamadas == []

def _semi():
    d, reloj = _abierto()
    reloj.t += 10
    return d.estado() == "semiabierto"

def _cierra():
    d, reloj = _abierto()
    reloj.t += 11
    r = d.llamar(_bien, _plan_b)
    d.llamar(_mal, _plan_b)
    return r == "mapa" and d.estado() == "cerrado"

def _reabre():
    d, reloj = _abierto()
    reloj.t += 12
    r = d.llamar(_mal, _plan_b)
    justo = d.estado()
    reloj.t += 9
    a = d.estado()
    reloj.t += 1
    return r == "sin mapa" and justo == "abierto" and a == "abierto" and d.estado() == "semiabierto"

check("cerrado: llama y devuelve el resultado", _normal)
check("un fallo devuelve el respaldo y aún no abre", _respaldo)
check("solo cuentan los fallos seguidos", _seguidos)
check("abierto: no llama al servicio y da el respaldo", _no_llama)
check("pasada la espera queda semiabierto", _semi)
check("en semiabierto, si va bien se cierra y empieza de cero", _cierra)
check("en semiabierto, un fallo lo abre y la espera vuelve a empezar", _reabre)
check("respeta max_fallos = 1", lambda: _abierto(1)[0].estado() == "abierto")
`),
  'arq-11': py(`
check("4 equipos o más: microservicios", lambda: elegir_arquitectura(4, True, False) == "microservicios" and elegir_arquitectura(9, False, True) == "microservicios")
check("2 o 3 equipos: monolito modular", lambda: elegir_arquitectura(2, False, False) == "monolito modular" and elegir_arquitectura(3, False, True) == "monolito modular")
check("un equipo con un dominio de varias partes: monolito modular", lambda: elegir_arquitectura(1, True, True) == "monolito modular")
check("un equipo y trabajo a ratos: serverless", lambda: elegir_arquitectura(1, False, True) == "serverless")
check("el caso simple: monolito por capas", lambda: elegir_arquitectura(1, False, False) == "monolito por capas")
check('sin nada especial: "REST"', lambda: elegir_api(set()) == "REST" and elegir_api({"color_azul"}) == "REST")
check("cada necesidad tiene su respuesta", lambda: [elegir_api({n}) for n in ["ida_y_vuelta", "solo_avisa_servidor", "otra_empresa", "trabajo_lento", "entre_servicios", "datos_a_medida"]] == ["WebSocket", "SSE", "webhook", "cola", "gRPC", "GraphQL"])
check("con varias necesidades manda la primera de la tabla", lambda: elegir_api({"datos_a_medida", "ida_y_vuelta"}) == "WebSocket" and elegir_api({"entre_servicios", "trabajo_lento"}) == "cola")
check("la prioridad no depende del orden en que llegan", lambda: elegir_api(["datos_a_medida", "entre_servicios", "otra_empresa", "solo_avisa_servidor"]) == "SSE" and elegir_api(["entre_servicios", "datos_a_medida"]) == "gRPC")
`),
  'arq-12': py(`${LANZA}
def _adr(**cambios):
    datos = {"numero": 3, "titulo": "Usar Redis", "contexto": "Pasamos a 3 servidores.", "decision": "Usaremos Redis.",
             "alternativas": ["Sesiones pegajosas", "Tokens JWT"], "a_favor": ["Cualquier servidor atiende"], "en_contra": ["Una pieza más"]}
    datos.update(cambios)
    return escribir_adr(**datos)

_ESPERADO = "\\n".join(["# ADR 3: Usar Redis", "", "## Estado", "Propuesto", "", "## Contexto", "Pasamos a 3 servidores.", "",
    "## Decisión", "Usaremos Redis.", "", "## Alternativas", "- Sesiones pegajosas", "- Tokens JWT", "",
    "## Consecuencias", "- A favor: Cualquier servidor atiende", "- En contra: Una pieza más"])

check('nombre_adr(7, "Usar una cola") es "0007-usar-una-cola.md"', lambda: nombre_adr(7, "Usar una cola") == "0007-usar-una-cola.md")
check("nombre_adr ignora espacios de más y respeta números grandes", lambda: nombre_adr(1234, "  Pagos   Con Webhooks ") == "1234-pagos-con-webhooks.md")
check("escribe el ADR con todas sus secciones", lambda: _adr().strip() == _ESPERADO)
check("varias consecuencias: una línea cada una", lambda: "- A favor: A\\n- A favor: B\\n- En contra: C\\n- En contra: D" in _adr(a_favor=["A", "B"], en_contra=["C", "D"]))
check("se puede indicar el estado Aceptado o Rechazado", lambda: "## Estado\\nAceptado" in _adr(estado="Aceptado") and "## Estado\\nRechazado" in _adr(estado="Rechazado"))
check("un estado inventado lanza ValueError", lambda: _lanza(lambda: _adr(estado="Quizás")))
check("sin contexto o sin decisión lanza ValueError", lambda: _lanza(lambda: _adr(contexto="")) and _lanza(lambda: _adr(decision="   ")))
check("con menos de 2 alternativas lanza ValueError", lambda: _lanza(lambda: _adr(alternativas=["Solo una"])) and _lanza(lambda: _adr(alternativas=[])))
check("sin nada a favor o en contra lanza ValueError", lambda: _lanza(lambda: _adr(a_favor=[])) and _lanza(lambda: _adr(en_contra=[])))
`),
};
