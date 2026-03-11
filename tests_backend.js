// Pruebas ejecutables de la ruta de backend y APIs (Python).
const py = (code) => ({ lang: 'python', code });

module.exports = {
  'bk-1': py(`
def _lanza(v):
    try:
        clasificar_respuesta(v)
    except ValueError:
        return True
    except BaseException:
        return False
    return False
check("100 es informativa", lambda: clasificar_respuesta(100) == "informativa")
check("200 es exitosa", lambda: clasificar_respuesta(200) == "exitosa")
check("201 es exitosa", lambda: clasificar_respuesta(201) == "exitosa")
check("301 es redireccion", lambda: clasificar_respuesta(301) == "redireccion")
check("404 es error_cliente", lambda: clasificar_respuesta(404) == "error_cliente")
check("500 es error_servidor", lambda: clasificar_respuesta(500) == "error_servidor")
check("límites: 199, 299, 399, 499, 599", lambda: [clasificar_respuesta(c) for c in (199, 299, 399, 499, 599)] == ["informativa", "exitosa", "redireccion", "error_cliente", "error_servidor"])
check("99 lanza ValueError", lambda: _lanza(99))
check("600 lanza ValueError", lambda: _lanza(600))
check("un texto lanza ValueError", lambda: _lanza("404"))
check("True lanza ValueError", lambda: _lanza(True))
`),
  'bk-2': py(`
def _lanza(l):
    try:
        parsear_peticion(l)
    except ValueError:
        return True
    except BaseException:
        return False
    return False
check("petición con query", lambda: parsear_peticion("GET /usuarios/42?activo=true&pagina=2 HTTP/1.1") == {"metodo": "GET", "ruta": "/usuarios/42", "query": {"activo": "true", "pagina": "2"}})
check("sin query da {}", lambda: parsear_peticion("DELETE /tareas/7 HTTP/1.1") == {"metodo": "DELETE", "ruta": "/tareas/7", "query": {}})
check("método en minúsculas pasa a mayúsculas", lambda: parsear_peticion("post /login HTTP/1.1")["metodo"] == "POST")
check("un solo parámetro", lambda: parsear_peticion("GET /buscar?q=hola HTTP/1.1")["query"] == {"q": "hola"})
check("query vacía tras el ? da {}", lambda: parsear_peticion("GET /x? HTTP/1.1")["query"] == {})
check("parámetro sin valor", lambda: parsear_peticion("GET /x?flag HTTP/1.1")["query"] == {"flag": ""})
check("espacios sobrantes al borde", lambda: parsear_peticion("  GET / HTTP/1.1  ")["ruta"] == "/")
check("línea con dos partes lanza ValueError", lambda: _lanza("GET /usuarios"))
check("línea vacía lanza ValueError", lambda: _lanza(""))
`),
  'bk-3': py(`
OK = {"nombre": "Ana", "email": "ana@correo.com", "edad": 30}
def _con(**cambios):
    d = dict(OK); d.update(cambios); return validar_usuario(d)
check("datos válidos dan {}", lambda: validar_usuario(OK) == {})
check("nombre vacío es error", lambda: set(_con(nombre="")) == {"nombre"})
check("nombre de solo espacios es error", lambda: set(_con(nombre="   ")) == {"nombre"})
check("nombre que no es texto es error", lambda: set(_con(nombre=123)) == {"nombre"})
check("email sin arroba es error", lambda: set(_con(email="ana.correo.com")) == {"email"})
check("email con dos arrobas es error", lambda: set(_con(email="a@b@c.com")) == {"email"})
check("email sin punto tras la arroba es error", lambda: set(_con(email="ana@correo")) == {"email"})
check("edad negativa es error", lambda: set(_con(edad=-1)) == {"edad"})
check("edad 131 es error", lambda: set(_con(edad=131)) == {"edad"})
check("edad 0 y 130 son válidas", lambda: _con(edad=0) == {} and _con(edad=130) == {})
check("edad como texto es error", lambda: set(_con(edad="30")) == {"edad"})
check("True no es una edad", lambda: set(_con(edad=True)) == {"edad"})
check("campos ausentes son errores", lambda: set(validar_usuario({})) == {"nombre", "email", "edad"})
check("reporta todos los errores a la vez", lambda: set(validar_usuario({"nombre": "", "email": "x", "edad": -5})) == {"nombre", "email", "edad"})
check("los mensajes son texto", lambda: all(isinstance(m, str) and m for m in validar_usuario({}).values()))
`),
  'bk-4': py(`
def _lanza(*a, **k):
    try:
        paginar(*a, **k)
    except ValueError:
        return True
    except BaseException:
        return False
    return False
L = list(range(1, 26))
check("página 1 de 25 elementos, 10 por página", lambda: paginar(L, 1, 10) == {"datos": list(range(1, 11)), "pagina": 1, "por_pagina": 10, "total": 25, "total_paginas": 3, "hay_siguiente": True})
check("última página tiene el resto y no hay siguiente", lambda: (lambda r: r["datos"] == [21, 22, 23, 24, 25] and r["hay_siguiente"] is False)(paginar(L, 3, 10)))
check("página intermedia", lambda: paginar(L, 2, 10)["datos"] == list(range(11, 21)))
check("más allá del final da datos vacíos", lambda: paginar(L, 9, 10)["datos"] == [] and paginar(L, 9, 10)["hay_siguiente"] is False)
check("lista vacía: 0 páginas", lambda: (lambda r: r["total"] == 0 and r["total_paginas"] == 0 and r["datos"] == [] and r["hay_siguiente"] is False)(paginar([], 1, 10)))
check("múltiplo exacto: 20 en 10 son 2 páginas", lambda: paginar(list(range(20)), 1, 10)["total_paginas"] == 2)
check("valores por defecto: pagina=1, por_pagina=10", lambda: paginar(L)["pagina"] == 1 and len(paginar(L)["datos"]) == 10)
check("pagina 0 lanza ValueError", lambda: _lanza(L, 0, 10))
check("pagina negativa lanza ValueError", lambda: _lanza(L, -1, 10))
check("por_pagina 0 lanza ValueError", lambda: _lanza(L, 1, 0))
check("por_pagina 101 lanza ValueError", lambda: _lanza(L, 1, 101))
check("por_pagina 100 es válido", lambda: not _lanza(L, 1, 100))
`),
  'bk-5': py(`
def _escenario():
    lim = LimitadorTasa(3, 10)
    return [lim.permitir("a", 0), lim.permitir("a", 1), lim.permitir("a", 2), lim.permitir("a", 3)]
check("permite 3 y rechaza la cuarta", lambda: _escenario() == [True, True, True, False])
def _ventana():
    lim = LimitadorTasa(3, 10)
    for t in (0, 1, 2):
        lim.permitir("a", t)
    return lim.permitir("a", 10)
check("en t=10 la petición de t=0 ya salió de la ventana", _ventana)
def _aun_dentro():
    lim = LimitadorTasa(3, 10)
    for t in (0, 1, 2):
        lim.permitir("a", t)
    return lim.permitir("a", 9.9)
check("en t=9.9 aún está llena la ventana", lambda: _aun_dentro() is False)
def _clientes():
    lim = LimitadorTasa(1, 10)
    return [lim.permitir("a", 0), lim.permitir("b", 0), lim.permitir("a", 1), lim.permitir("b", 1)]
check("cada cliente tiene su contador", lambda: _clientes() == [True, True, False, False])
def _rechazadas():
    lim = LimitadorTasa(2, 10)
    lim.permitir("a", 0)
    lim.permitir("a", 1)
    for t in (2, 3, 4, 5):
        lim.permitir("a", t)
    return lim.permitir("a", 10)
check("las rechazadas no cuentan (en t=10 sale la de t=0)", _rechazadas)
def _deslizante():
    lim = LimitadorTasa(2, 10)
    r = [lim.permitir("a", 0), lim.permitir("a", 5), lim.permitir("a", 6), lim.permitir("a", 10), lim.permitir("a", 11)]
    return r
check("ventana deslizante (no fija)", lambda: _deslizante() == [True, True, False, True, False])
check("máximo 1", lambda: (lambda l: [l.permitir("x", 0), l.permitir("x", 0.5), l.permitir("x", 1)])(LimitadorTasa(1, 1)) == [True, False, True])
`),
  'bk-6': py(`
def _api():
    return Api()
def _con_tareas():
    a = Api()
    a.manejar("POST", "/tareas", {"titulo": "Comprar pan"})
    a.manejar("POST", "/tareas", {"titulo": "Estudiar SQL"})
    return a
check("POST crea y devuelve 201", lambda: _api().manejar("POST", "/tareas", {"titulo": "Comprar pan"}) == (201, {"id": 1, "titulo": "Comprar pan", "hecha": False}))
check("los id suben de uno en uno", lambda: _con_tareas().manejar("POST", "/tareas", {"titulo": "x"})[1]["id"] == 3)
check("POST sin título da 400", lambda: _api().manejar("POST", "/tareas", {})[0] == 400)
check("POST con título vacío da 400", lambda: _api().manejar("POST", "/tareas", {"titulo": "  "})[0] == 400)
check("POST con título que no es texto da 400", lambda: _api().manejar("POST", "/tareas", {"titulo": 5})[0] == 400)
check("POST sin cuerpo da 400", lambda: _api().manejar("POST", "/tareas")[0] == 400)
check("el error trae la clave 'error'", lambda: "error" in _api().manejar("POST", "/tareas", {})[1])
check("GET /tareas lista todas", lambda: (lambda r: r[0] == 200 and [t["titulo"] for t in r[1]] == ["Comprar pan", "Estudiar SQL"])(_con_tareas().manejar("GET", "/tareas")))
check("GET /tareas vacía da 200 y []", lambda: _api().manejar("GET", "/tareas") == (200, []))
check("GET /tareas/2 da la tarea", lambda: _con_tareas().manejar("GET", "/tareas/2") == (200, {"id": 2, "titulo": "Estudiar SQL", "hecha": False}))
check("GET /tareas/99 da 404", lambda: _con_tareas().manejar("GET", "/tareas/99")[0] == 404)
check("GET /tareas/abc da 400", lambda: _con_tareas().manejar("GET", "/tareas/abc")[0] == 400)
check("PUT marca como hecha", lambda: _con_tareas().manejar("PUT", "/tareas/1", {"hecha": True}) == (200, {"id": 1, "titulo": "Comprar pan", "hecha": True}))
check("PUT persiste el cambio", lambda: (lambda a: (a.manejar("PUT", "/tareas/1", {"hecha": True}), a.manejar("GET", "/tareas/1"))[1][1]["hecha"])(_con_tareas()) is True)
check("PUT con hecha no booleano da 400", lambda: _con_tareas().manejar("PUT", "/tareas/1", {"hecha": "si"})[0] == 400)
check("PUT a tarea inexistente da 404", lambda: _con_tareas().manejar("PUT", "/tareas/9", {"hecha": True})[0] == 404)
check("DELETE da 204 sin cuerpo", lambda: _con_tareas().manejar("DELETE", "/tareas/1") == (204, None))
check("DELETE elimina de verdad", lambda: (lambda a: (a.manejar("DELETE", "/tareas/1"), a.manejar("GET", "/tareas/1"))[1][0])(_con_tareas()) == 404)
check("DELETE dos veces da 404 la segunda", lambda: (lambda a: (a.manejar("DELETE", "/tareas/1"), a.manejar("DELETE", "/tareas/1"))[1][0])(_con_tareas()) == 404)
check("el id no se reutiliza tras borrar", lambda: (lambda a: (a.manejar("DELETE", "/tareas/2"), a.manejar("POST", "/tareas", {"titulo": "n"}))[1][1]["id"])(_con_tareas()) == 3)
check("ruta desconocida da 404", lambda: _api().manejar("GET", "/usuarios")[0] == 404)
check("raíz da 404", lambda: _api().manejar("GET", "/")[0] == 404)
check("ruta demasiado profunda da 404", lambda: _api().manejar("GET", "/tareas/1/extra")[0] == 404)
check("PATCH /tareas da 405", lambda: _api().manejar("PATCH", "/tareas")[0] == 405)
check("POST /tareas/1 da 405", lambda: _con_tareas().manejar("POST", "/tareas/1", {"titulo": "x"})[0] == 405)
check("dos instancias no comparten estado", lambda: (lambda a, b: (a.manejar("POST", "/tareas", {"titulo": "x"}), b.manejar("GET", "/tareas"))[1])(Api(), Api()) == (200, []))
`),
  'bk-7': py(`
import sqlite3
def _repo():
    return RepositorioUsuarios(sqlite3.connect(":memory:"))
def _lanza_dup():
    r = _repo()
    r.crear("Ana", "ana@x.com")
    try:
        r.crear("Otra Ana", "ana@x.com")
    except ValueError:
        return True
    except BaseException:
        return False
    return False
check("crear devuelve el id 1", lambda: _repo().crear("Ana", "ana@x.com") == 1)
check("los ids suben", lambda: (lambda r: (r.crear("A", "a@x.com"), r.crear("B", "b@x.com"))[1])(_repo()) == 2)
check("buscar_por_email encuentra al usuario", lambda: (lambda r: (r.crear("Ana", "ana@x.com"), r.buscar_por_email("ana@x.com"))[1])(_repo()) == {"id": 1, "nombre": "Ana", "email": "ana@x.com"})
check("buscar un email inexistente da None", lambda: _repo().buscar_por_email("nadie@x.com") is None)
check("listar de una base vacía da []", lambda: _repo().listar() == [])
check("listar ordena por id", lambda: (lambda r: (r.crear("Zoe", "z@x.com"), r.crear("Ana", "a@x.com"), [u["nombre"] for u in r.listar()])[2])(_repo()) == ["Zoe", "Ana"])
check("email duplicado lanza ValueError", _lanza_dup)
def _sigue_sirviendo():
    r = _repo()
    r.crear("Ana", "ana@x.com")
    try:
        r.crear("Otra", "ana@x.com")
    except ValueError:
        pass
    r.crear("Luis", "luis@x.com")
    return [u["nombre"] for u in r.listar()] == ["Ana", "Luis"]
check("tras un duplicado el repositorio sigue sirviendo", _sigue_sirviendo)
def _inyeccion_nombre():
    r = _repo()
    nombre = "x'); DROP TABLE usuarios; --"
    r.crear(nombre, "evil@x.com")
    r.crear("Luis", "luis@x.com")
    return [u["nombre"] for u in r.listar()] == [nombre, "Luis"]
check("un nombre con SQL malicioso se guarda como texto", _inyeccion_nombre)
def _inyeccion_busqueda():
    r = _repo()
    r.crear("Ana", "ana@x.com")
    return r.buscar_por_email("' OR '1'='1") is None
check("buscar con ' OR '1'='1 no devuelve nada", _inyeccion_busqueda)
def _tabla_dos_veces():
    con = sqlite3.connect(":memory:")
    RepositorioUsuarios(con).crear("Ana", "ana@x.com")
    return len(RepositorioUsuarios(con).listar()) == 1
check("crear el repositorio dos veces no borra los datos", _tabla_dos_veces)
def _esquema_unico():
    con = sqlite3.connect(":memory:")
    RepositorioUsuarios(con)
    try:
        con.execute("INSERT INTO usuarios (nombre, email) VALUES ('a', 'dup@x.com')")
        con.execute("INSERT INTO usuarios (nombre, email) VALUES ('b', 'dup@x.com')")
    except sqlite3.IntegrityError:
        return True
    return False
check("la base misma garantiza email UNIQUE", _esquema_unico)
`),
};
