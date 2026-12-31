// Pruebas ejecutables del módulo "Bases de datos y redes". Sin red de verdad: servidores y páginas son diccionarios.
const USA = require('./uso_python');
const py = require('./comparaciones');
const sql = (code) => py(code, 'sql');

module.exports = {
  'br-1': py(`
check("un dueño con dos mascotas: 1:N", lambda: _forja_igual(cardinalidad([("Ana", "Luna"), ("Ana", "Max"), ("Beto", "Coco")]), "1:N"))
check("dos estudiantes en la misma materia: N:1", lambda: _forja_igual(cardinalidad([("Ana", "Redes"), ("Beto", "Redes")]), "N:1"))
check("los dos lados se repiten: N:M", lambda: _forja_igual(cardinalidad([("Ana", "Redes"), ("Ana", "Bases"), ("Beto", "Redes")]), "N:M"))
check("N:M aunque se repitan en sitios distintos", lambda: _forja_igual(cardinalidad([("a", 1), ("a", 2), ("b", 3), ("c", 3)]), "N:M"))
check("cada uno con uno: 1:1", lambda: _forja_igual(cardinalidad([("Ana", 1), ("Beto", 2)]), "1:1") and _forja_igual(cardinalidad([("Ana", 1)]), "1:1"))
check("una pareja repetida cuenta una vez", lambda: _forja_igual(cardinalidad([("Ana", 1), ("Ana", 1), ("Beto", 2)]), "1:1") and _forja_igual(cardinalidad([("Ana", 1), ("Ana", 1), ("Ana", 2)]), "1:N"))
check("el mismo nombre a los dos lados no se mezcla", lambda: _forja_igual(cardinalidad([("Ana", "Beto"), ("Beto", "Ana")]), "1:1"))
check("sin pareja, en el mismo orden", lambda: _forja_igual(sin_pareja(["Eva", "Ana", "Beto"], [("Ana", "Luna")]), ["Eva", "Beto"]))
check("aparecer solo a la derecha no cuenta", lambda: _forja_igual(sin_pareja(["Ana", "Luna"], [("Ana", "Luna")]), ["Luna"]) and _forja_igual(sin_pareja(["Ana"], []), ["Ana"]))
check("en 1:N cabe otra mascota de Ana", lambda: _forja_igual(cabe("1:N", [("Ana", "Luna")], ("Ana", "Max")), True, identidad=True))
check("en 1:N no cabe un segundo dueño de Luna", lambda: _forja_igual(cabe("1:N", [("Ana", "Luna")], ("Beto", "Luna")), False, identidad=True))
check("en N:1 es al revés", lambda: _forja_igual(cabe("N:1", [("Ana", "Redes")], ("Beto", "Redes")), True, identidad=True) and _forja_igual(cabe("N:1", [("Ana", "Redes")], ("Ana", "Bases")), False, identidad=True))
check("en 1:1 no cabe repetir ningún lado", lambda: _forja_igual(cabe("1:1", [("Ana", 1)], ("Ana", 2)), False, identidad=True) and _forja_igual(cabe("1:1", [("Ana", 1)], ("Beto", 1)), False, identidad=True) and _forja_igual(cabe("1:1", [("Ana", 1)], ("Beto", 2)), True, identidad=True))
check("si la pareja ya estaba, cabe", lambda: all(cabe(t, [("Ana", 1)], ("Ana", 1)) is True for t in ("1:1", "1:N", "N:1", "N:M")))
check("en N:M cabe todo", lambda: _forja_igual(cabe("N:M", [("Ana", 1), ("Ana", 2)], ("Beto", 1)), True, identidad=True) and _forja_igual(cabe("N:M", [], ("Ana", 1)), True, identidad=True))
check("con la lista vacía cabe la primera, en cualquier regla", lambda: all(cabe(t, [], ("Ana", 1)) is True for t in ("1:1", "1:N", "N:1")))
def _intacta():
    p = [("Ana", 1), ("Ana", 1), ("Beto", 2)]
    cardinalidad(p); sin_pareja(["Ana"], p); cabe("N:M", p, ("Eva", 3))
    return p == [("Ana", 1), ("Ana", 1), ("Beto", 2)]
check("no cambia la lista que recibe", _intacta)
`),
  'br-2': sql(`
script()
_db.commit()
_db.execute("PRAGMA foreign_keys = ON")
for _t in ("inscripciones", "alumnos", "cursos", "profesores"):
    try: _db.execute("DELETE FROM " + _t)
    except sqlite3.Error: pass
_db.commit()
_NOMBRES = {"profesores": ["id", "nombre"], "cursos": ["id", "titulo", "profesor_id"], "alumnos": ["id", "nombre", "correo"], "inscripciones": ["alumno_id", "curso_id", "fecha"]}
_BASE = ["INSERT INTO profesores (id, nombre) VALUES (1, 'Ruiz')",
         "INSERT INTO cursos (id, titulo, profesor_id) VALUES (10, 'Piano', 1)",
         "INSERT INTO cursos (id, titulo, profesor_id) VALUES (11, 'Coro', 1)",
         "INSERT INTO alumnos (id, nombre, correo) VALUES (5, 'Ana', 'ana@correo.com')",
         "INSERT INTO alumnos (id, nombre, correo) VALUES (6, 'Ana', 'otra@correo.com')",
         "INSERT INTO inscripciones (alumno_id, curso_id, fecha) VALUES (5, 10, '2026-02-01')"]
def _con(*mas):
    try:
        for q in [*_BASE, *mas]: _db.execute(q)
        return True
    finally:
        _db.rollback()
def _rechaza(q):
    _con()
    try:
        _con(q)
    except sqlite3.IntegrityError:
        return True
    return False
def _cols(t): return sorted(f[1] for f in _db.execute("PRAGMA table_info(%s)" % t)) == sorted(_NOMBRES[t])
check("tabla profesores con sus columnas: id, nombre", lambda: _cols("profesores"))
check("tabla cursos con sus columnas: id, titulo, profesor_id", lambda: _cols("cursos"))
check("tabla alumnos con sus columnas: id, nombre, correo", lambda: _cols("alumnos"))
check("tabla inscripciones con sus columnas: alumno_id, curso_id, fecha", lambda: _cols("inscripciones"))
check("un profesor puede dictar dos cursos, y dos alumnos llamarse igual", lambda: _con())
check("una alumna en dos cursos, y un curso con dos alumnas", lambda: _con("INSERT INTO inscripciones (alumno_id, curso_id, fecha) VALUES (5, 11, '2026-02-01')", "INSERT INTO inscripciones (alumno_id, curso_id, fecha) VALUES (6, 10, '2026-02-01')"))
check("no deja un curso de un profesor que no existe", lambda: _rechaza("INSERT INTO cursos (id, titulo, profesor_id) VALUES (12, 'Arpa', 99)"))
check("no deja un curso sin profesor", lambda: _rechaza("INSERT INTO cursos (id, titulo) VALUES (12, 'Arpa')"))
check("no deja dos alumnos con el mismo correo", lambda: _rechaza("INSERT INTO alumnos (id, nombre, correo) VALUES (7, 'Eva', 'ana@correo.com')"))
check("no deja inscribirse dos veces en el mismo curso, ni en otra fecha", lambda: _rechaza("INSERT INTO inscripciones (alumno_id, curso_id, fecha) VALUES (5, 10, '2026-03-01')"))
check("no deja inscribir a un alumno que no existe", lambda: _rechaza("INSERT INTO inscripciones (alumno_id, curso_id, fecha) VALUES (99, 10, '2026-02-01')"))
check("no deja inscribirse en un curso que no existe", lambda: _rechaza("INSERT INTO inscripciones (alumno_id, curso_id, fecha) VALUES (5, 99, '2026-02-01')"))
check("no deja borrar un profesor que tiene cursos", lambda: _rechaza("DELETE FROM profesores WHERE id = 1"))
check("ningún dato puede faltar en profesores, cursos y alumnos", lambda: all(_rechaza(q) for q in ("INSERT INTO profesores (id) VALUES (2)", "INSERT INTO cursos (id, profesor_id) VALUES (12, 1)", "INSERT INTO alumnos (id, correo) VALUES (7, 'x@correo.com')", "INSERT INTO alumnos (id, nombre) VALUES (7, 'Eva')")))
check("ningún dato puede faltar en inscripciones", lambda: all(_rechaza(q) for q in ("INSERT INTO inscripciones (alumno_id, curso_id) VALUES (6, 10)", "INSERT INTO inscripciones (curso_id, fecha) VALUES (10, 'x')", "INSERT INTO inscripciones (alumno_id, fecha) VALUES (6, 'x')")))
def _tipos(t): return {f[1]: f[2].upper() for f in _db.execute("PRAGMA table_info(%s)" % t)}
check("tipos: id es INTEGER, y los textos y la fecha, TEXT", lambda: all(_tipos(t)["id"] == "INTEGER" for t in ("profesores", "cursos", "alumnos")) and _forja_igual([_tipos(t)[c] for t, c in (("profesores", "nombre"), ("cursos", "titulo"), ("alumnos", "nombre"), ("alumnos", "correo"), ("inscripciones", "fecha"))], ["TEXT"] * 5))
check("id es la clave primaria en las tres primeras", lambda: all([f[1] for f in _db.execute("PRAGMA table_info(%s)" % t) if f[5]] == ["id"] for t in ("profesores", "cursos", "alumnos")))
`),
  'br-3': py(`
def _d(*reglas): return [(tuple(i.split(",")), d) for i, d in (r.split(">") for r in reglas)]
def _c(lista): return sorted(sorted(x) for x in lista)
_NOTAS = ["estudiante", "materia", "nombre", "profesor", "oficina", "nota"]
def _notas(): return _d("estudiante>nombre", "materia>profesor", "profesor>oficina", "estudiante,materia>nota")
check("cierre de guia: sigue dos flechas", lambda: _forja_igual(cierre(["guia"], _d("guia>cliente", "cliente>ciudad")), {"guia", "cliente", "ciudad"}))
check("cierre con las flechas en el orden contrario", lambda: _forja_igual(cierre(["a"], _d("c>d", "b>c", "a>b")), {"a", "b", "c", "d"}))
check("cierre de una cadena larga, al revés", lambda: _forja_igual(cierre(["a"], _d("g>h", "f>g", "e>f", "d>e", "c>d", "b>c", "a>b")), set("abcdefgh")))
check("con dos columnas a la izquierda hacen falta las dos", lambda: _forja_igual(cierre(["a"], _d("a,b>c")), {"a"}) and _forja_igual(cierre(["a", "b"], _d("a,b>c")), {"a", "b", "c"}))
check("cierre sin dependencias: lo que ya tienes", lambda: _forja_igual(cierre(("x", "y"), []), {"x", "y"}))
check("clave de una columna", lambda: _forja_igual(_c(claves(["guia", "cliente", "ciudad"], _d("guia>cliente", "cliente>ciudad"))), [["guia"]]))
check("clave de dos columnas: estudiante y materia", lambda: _forja_igual(_c(claves(_NOTAS, _notas())), [["estudiante", "materia"]]))
check("dos claves: a decide b y b decide a", lambda: _forja_igual(_c(claves(["a", "b"], _d("a>b", "b>a"))), [["a"], ["b"]]))
check("claves de distinto tamaño: {a} y {b, c}", lambda: _forja_igual(_c(claves(["a", "b", "c"], _d("a>b", "a>c", "b,c>a"))), [["a"], ["b", "c"]]))
check("sin dependencias, la clave son todas", lambda: _forja_igual(_c(claves(["a", "b", "c"], [])), [["a", "b", "c"]]))
check("rompen la 3FN en la tabla de notas", lambda: _forja_igual(rompen_3fn(_NOTAS, _notas()), _d("estudiante>nombre", "materia>profesor", "profesor>oficina")))
check("la que sale de la clave no la rompe", lambda: _forja_igual(rompen_3fn(["guia", "cliente", "ciudad"], _d("guia>cliente", "cliente>ciudad")), _d("cliente>ciudad")))
check("si la izquierda lo decide todo, no la rompe, aunque le sobre algo: a, b > c", lambda: _forja_igual(rompen_3fn(["a", "b", "c"], _d("a>b", "a,b>c")), []))
check("si la derecha es parte de una clave, no la rompe", lambda: _forja_igual(rompen_3fn(["calle", "ciudad", "codigo"], _d("calle,ciudad>codigo", "codigo>ciudad")), []))
check("si la derecha ya está en la izquierda, no la rompe", lambda: _forja_igual(rompen_3fn(["a", "b", "c"], _d("a>b", "a>c", "b,c>c")), []))
check("una tabla que ya está bien: []", lambda: _forja_igual(rompen_3fn(["id", "nombre"], _d("id>nombre")), []))
def _intactas():
    t, c, d = ["materia"], list(_NOTAS), _notas()
    cierre(t, d); claves(c, d); rompen_3fn(c, d)
    return t == ["materia"] and c == _NOTAS and d == _notas()
check("no cambia lo que recibe", _intactas)
`),
  'br-4': py(`${USA}
def _mal(ip):
    try: a_numero(ip)
    except ValueError: return True
    return False
check("192.168.1.130 es 3232235906", lambda: _forja_igual(a_numero("192.168.1.130"), 3232235906))
check("los extremos: 0.0.0.0, 0.0.1.0 y 255.255.255.255", lambda: _forja_igual(a_numero("0.0.0.0"), 0) and _forja_igual(a_numero("0.0.1.0"), 256) and _forja_igual(a_numero("255.255.255.255"), 4294967295))
check("300 y 256 pasan de 255: ValueError", lambda: _mal("192.168.1.300") and _mal("256.0.0.1"))
check("faltan o sobran números: ValueError", lambda: _mal("10.0.1") and _mal("10.0.0.1.5"))
check("texto, hueco o negativo: ValueError", lambda: _mal("10.0.0.x") and _mal("10..0.1") and _mal("10.0.0.-1"))
check("red de 192.168.1.130/26", lambda: _forja_igual(red("192.168.1.130", 26), "192.168.1.128"))
check("red con /24, /16 y /8", lambda: _forja_igual([red("172.16.20.5", p) for p in (24, 16, 8)], ["172.16.20.0", "172.16.0.0", "172.0.0.0"]))
check("un prefijo que corta en medio: 10.200.77.9/12 y /20", lambda: _forja_igual(red("10.200.77.9", 12), "10.192.0.0") and _forja_igual(red("10.200.77.9", 20), "10.200.64.0"))
check("/32 es ella misma y /0 es 0.0.0.0", lambda: _forja_igual(red("10.1.2.3", 32), "10.1.2.3") and _forja_igual(red("200.1.2.3", 0), "0.0.0.0"))
_T = [("0.0.0.0/0", "Internet"), ("10.1.0.0/16", "Bogotá"), ("10.0.0.0/8", "oficinas"), ("10.1.5.0/24", "sala")]
check("gana la más concreta, esté donde esté en la tabla", lambda: all(ruta("10.1.5.9", t) == "sala" and ruta("10.1.9.9", t) == "Bogotá" for t in (_T, _T[::-1])))
check("compara bits, no texto: /8 con /16", lambda: _forja_igual(ruta("10.1.9.9", [("10.0.0.0/8", "A"), ("10.1.0.0/16", "B")]), "B") and _forja_igual(ruta("10.1.9.9", [("10.1.0.0/16", "B"), ("10.0.0.0/8", "A")]), "B"))
check("la ruta por defecto sirve si no hay otra", lambda: _forja_igual(ruta("8.8.8.8", _T), "Internet"))
check("sin ninguna que sirva: None", lambda: _forja_igual(ruta("8.8.8.8", _T[1:]), None, identidad=True) and _forja_igual(ruta("8.8.8.8", []), None, identidad=True))
check("lo haces tú, sin ipaddress ni socket", lambda: not _usa("ipaddress", "socket"))
`),
  'br-5': py(`
def _s():
    return {
        "raiz": {"com": ("NS", "srv-com"), "co": ("NS", "srv-co")},
        "srv-com": {"tienda.com": ("NS", "srv-tienda"), "alias.com": ("NS", "srv-alias")},
        "srv-tienda": {"tienda.com": ("A", "203.0.113.7"), "www.tienda.com": ("CNAME", "tienda.com"), "fotos.tienda.com": ("NS", "srv-fotos"), "m.tienda.com": ("CNAME", "www.tienda.com")},
        "srv-fotos": {"a.b.fotos.tienda.com": ("A", "203.0.113.9"), "fotos.tienda.com": ("A", "203.0.113.8")},
        "srv-alias": {"www.alias.com": ("CNAME", "escuela.co")},
        "srv-co": {"escuela.co": ("A", "198.51.100.4")},
    }
_T = ["raiz", "srv-com", "srv-tienda"]
check("tienda.com: raíz, com y tienda", lambda: _forja_igual(tuple(resolver("tienda.com", _s())), ("203.0.113.7", _T)))
check("con CNAME empieza otra vez: raiz, srv-com, srv-tienda, raiz, srv-com, srv-tienda", lambda: _forja_igual(tuple(resolver("www.tienda.com", _s())), ("203.0.113.7", _T + _T)))
check("un CNAME que lleva a otro CNAME", lambda: _forja_igual(tuple(resolver("m.tienda.com", _s())), ("203.0.113.7", _T * 3)))
check("un CNAME hacia otra zona: www.alias.com es escuela.co", lambda: _forja_igual(tuple(resolver("www.alias.com", _s())), ("198.51.100.4", ["raiz", "srv-com", "srv-alias", "raiz", "srv-co"])))
check("si el nombre completo tiene un NS, pregunta a ese", lambda: _forja_igual(tuple(resolver("fotos.tienda.com", _s())), ("203.0.113.8", _T + ["srv-fotos"])))
check("un nombre largo: a.b.fotos.tienda.com", lambda: _forja_igual(tuple(resolver("a.b.fotos.tienda.com", _s())), ("203.0.113.9", _T + ["srv-fotos"])))
check("un nombre que no existe en su zona: None", lambda: _forja_igual(tuple(resolver("x.tienda.com", _s())), (None, _T)))
check("una terminación que nadie conoce: None", lambda: _forja_igual(tuple(resolver("hola.org", _s())), (None, ["raiz"])))
check("si hay dos NS, el del trozo más largo: b.com antes que com", lambda: _forja_igual(tuple(resolver("a.b.com", {"raiz": {"com": ("NS", "s1"), "b.com": ("NS", "s2")}, "s1": {"a.b.com": ("A", "1.1.1.1")}, "s2": {"a.b.com": ("A", "2.2.2.2")}})), ("2.2.2.2", ["raiz", "s2"])))
check("un trozo con A no vale: sigue hasta el NS", lambda: _forja_igual(tuple(resolver("a.b.com", {"raiz": {"com": ("NS", "s1")}, "s1": {"b.com": ("A", "1.1.1.1"), "com": ("NS", "s2")}, "s2": {"a.b.com": ("A", "2.2.2.2")}})), ("2.2.2.2", ["raiz", "s1", "s2"])))
check("mitienda.com no es de tienda.com", lambda: _forja_igual(tuple(resolver("mitienda.com", _s())), (None, ["raiz", "srv-com"])))
def _cache():
    c = Cache()
    c.guardar("a.com", "1.1.1.1", 60, 100)
    return c
check("la caché recuerda antes del TTL", lambda: _forja_igual(_cache().buscar("a.com", 100), "1.1.1.1") and _forja_igual(_cache().buscar("a.com", 159), "1.1.1.1"))
check("a los 60 segundos justos ya caducó", lambda: _forja_igual(_cache().buscar("a.com", 160), None, identidad=True) and _forja_igual(_cache().buscar("a.com", 500), None, identidad=True))
check("lo que nunca se guardó: None", lambda: _forja_igual(_cache().buscar("b.com", 100), None, identidad=True) and _forja_igual(Cache().buscar("a.com", 0), None, identidad=True))
def _otra_vez():
    c = _cache()
    c.guardar("a.com", "2.2.2.2", 10, 150)
    return c.buscar("a.com", 155) == "2.2.2.2" and c.buscar("a.com", 160) is None
check("guardar otra vez cambia la ip y el plazo", _otra_vez)
check("dos cachés no se mezclan", lambda: _cache() is not None and _forja_igual(Cache().buscar("a.com", 100), None, identidad=True))
`),
  'br-6': py(`
check("trocear HOLA MUNDO de 4 en 4", lambda: _forja_igual(trocear("HOLA MUNDO", 4), [(0, "HOLA"), (4, " MUN"), (8, "DO")]))
check("trocear justo, de una letra y con un trozo enorme", lambda: _forja_igual(trocear("abcd", 2), [(0, "ab"), (2, "cd")]) and _forja_igual(trocear("abc", 1), [(0, "a"), (1, "b"), (2, "c")]) and _forja_igual(trocear("abc", 50), [(0, "abc")]))
check("trocear un mensaje vacío: []", lambda: _forja_igual(trocear("", 4), []))
def _llegan(*trozos):
    r = Receptor()
    return [r.recibir(n, t) for n, t in trozos], r.listo()
check("en orden: 4, 8 y 10", lambda: _forja_igual(_llegan((0, "HOLA"), (4, " MUN"), (8, "DO")), ([4, 8, 10], "HOLA MUNDO")))
check("si falta uno, el ACK no avanza: 4 y 4", lambda: _forja_igual(_llegan((0, "HOLA"), (8, "DO")), ([4, 4], "HOLA")))
check("al llegar el que faltaba, salta hasta el final", lambda: _forja_igual(_llegan((0, "HOLA"), (8, "DO"), (4, " MUN")), ([4, 4, 10], "HOLA MUNDO")))
check("todo al revés: 0, 0 y 10", lambda: _forja_igual(_llegan((8, "DO"), (4, " MUN"), (0, "HOLA")), ([0, 0, 10], "HOLA MUNDO")))
check("los repetidos no se copian dos veces", lambda: _forja_igual(_llegan((0, "HOLA"), (0, "HOLA"), (8, "DO"), (8, "DO"), (4, " MUN"), (4, " MUN"), (8, "DO")), ([4, 4, 4, 4, 10, 10, 10], "HOLA MUNDO")))
check("sin recibir nada, listo() es un texto vacío", lambda: _forja_igual(Receptor().listo(), ""))
def _dos():
    a, b = Receptor(), Receptor()
    a.recibir(2, "HOLA")
    return b.listo() == "" and b.recibir(0, "si") == 2 and b.listo() == "si" and a.listo() == ""
check("dos receptores no se mezclan", _dos)
check("repetir desde el ACK 4", lambda: _forja_igual(repetir([(0, "HOLA"), (4, " MUN"), (8, "DO")], 4), [(4, " MUN"), (8, "DO")]))
check("con todo recibido no se repite nada, y con ACK 0, todo", lambda: _forja_igual(repetir([(0, "HOLA"), (4, "!")], 5), []) and _forja_igual(repetir([(0, "HOLA"), (4, "!")], 0), [(0, "HOLA"), (4, "!")]))
def _largo():
    m = "En un lugar de la red, de cuyo nombre no quiero acordarme"
    t = trocear(m, 5)
    r = Receptor()
    for n, x in t[::2] + t[1::2]: r.recibir(n, x)
    return r.listo() == m
check("un mensaje largo, primero los pares y después los impares", _largo)
`),
  'br-7': py(`${USA}
check("una url con todo: puerto, ? y #", lambda: _forja_igual(tuple(partir_url("https://tienda.com:8443/zapatos?talla=40#fotos")), ("https", "tienda.com", 8443, "/zapatos?talla=40")))
check("puertos habituales: 80 y 443", lambda: _forja_igual(tuple(partir_url("http://museo.org/salas")), ("http", "museo.org", 80, "/salas")) and _forja_igual(tuple(partir_url("https://museo.org/salas")), ("https", "museo.org", 443, "/salas")))
check("sin ruta es /", lambda: _forja_igual(partir_url("https://a.com")[3], "/") and _forja_igual(partir_url("https://a.com/")[3], "/") and _forja_igual(tuple(partir_url("http://a.com#x")), ("http", "a.com", 80, "/")))
check("con puerto y sin ruta", lambda: _forja_igual(tuple(partir_url("http://a.com:3000")), ("http", "a.com", 3000, "/")))
check("una ruta con varias barras y otra url dentro", lambda: _forja_igual(partir_url("https://a.com/x/y/?ir=http://b.com:9/z")[1:], ("a.com", 443, "/x/y/?ir=http://b.com:9/z")))
check("el texto exacto de la petición", lambda: _forja_igual(peticion("http://museo.org/salas"), "GET /salas HTTP/1.1\\r\\nHost: museo.org\\r\\n\\r\\n"))
check("Host lleva el puerto si no es el habitual", lambda: "\\r\\nHost: a.com:8443\\r\\n" in peticion("https://a.com:8443/") and "\\r\\nHost: a.com:80\\r\\n" in peticion("https://a.com:80/"))
check("y no lo lleva si lo es, aunque esté escrito", lambda: "\\r\\nHost: a.com\\r\\n" in peticion("https://a.com:443/") and "\\r\\nHost: a.com\\r\\n" in peticion("http://a.com:80/"))
check("sin saltos: 200, y 404 si no está", lambda: _forja_igual(tuple(seguir("http://a.com/", {"http://a.com/": (200, "Hola")})), (200, "http://a.com/")) and _forja_igual(tuple(seguir("http://a.com/x", {})), (404, "http://a.com/x")))
check("un salto de http a https", lambda: _forja_igual(tuple(seguir("http://a.com/", {"http://a.com/": (301, "https://a.com/"), "https://a.com/": (200, "Hola")})), (200, "https://a.com/")))
check("los cinco códigos de salto", lambda: all(tuple(seguir("http://a.com/1", {"http://a.com/1": (c, "http://b.com/2"), "http://b.com/2": (200, "")})) == (200, "http://b.com/2") for c in (301, 302, 303, 307, 308)))
check("304 no es un salto", lambda: _forja_igual(tuple(seguir("http://a.com/", {"http://a.com/": (304, "/otra")})), (304, "http://a.com/")))
check("un error no es un salto: 500", lambda: _forja_igual(tuple(seguir("http://a.com/", {"http://a.com/": (500, "/otra")})), (500, "http://a.com/")))
check("una dirección corta se queda en el mismo sitio, con su puerto", lambda: _forja_igual(tuple(seguir("https://a.com:8443/x/y", {"https://a.com:8443/x/y": (302, "/z"), "https://a.com:8443/z": (200, "")})), (200, "https://a.com:8443/z")) and _forja_igual(tuple(seguir("https://a.com/x/y", {"https://a.com/x/y": (302, "/z"), "https://a.com/z": (200, "")})), (200, "https://a.com/z")))
check("un salto a una página que no existe: 404", lambda: _forja_igual(tuple(seguir("http://a.com/", {"http://a.com/": (301, "/nada")})), (404, "http://a.com/nada")))
def _cadena(n): return {**{"http://a.com/%d" % i: (302, "/%d" % (i + 1)) for i in range(n)}, "http://a.com/%d" % n: (200, "fin")}
check("5 saltos todavía valen", lambda: _forja_igual(tuple(seguir("http://a.com/0", _cadena(5))), (200, "http://a.com/5")))
def _demasiados(url, paginas):
    try: seguir(url, paginas)
    except RuntimeError as e: return type(e) is RuntimeError
    return False
check("6 saltos, o dos páginas en círculo: RuntimeError", lambda: _demasiados("http://a.com/0", _cadena(6)) and _demasiados("http://a.com/a", {"http://a.com/a": (301, "/b"), "http://a.com/b": (301, "/a")}))
check("lo haces tú, sin urllib", lambda: not _usa("urllib", "urllib.parse", "urlsplit", "urlparse"))
`),
  'br-8': py(`
_TODO = ["DNS", "TCP", "TLS", "HTTP"]
def _viaje(*visitas, datos=(30, 50, 60)):
    n = Navegador(*datos)
    r = []
    for v in visitas:
        if v is None: n.cerrar()
        else: r.append(tuple(n.visitar(*v)))
    return r
check("primera visita por https: 180 ms", lambda: _forja_igual(_viaje(("https://tienda.com/", 0)), [(_TODO, 180)]))
check("primera visita por http: sin TLS, 130 ms", lambda: _forja_igual(_viaje(("http://tienda.com/", 0)), [(["DNS", "TCP", "HTTP"], 130)]))
check("la segunda, al mismo sitio, solo HTTP", lambda: _forja_igual(_viaje(("https://tienda.com/", 0), ("https://tienda.com/zapatos?x=1", 1))[1], (["HTTP"], 50)))
check("escribir el puerto habitual no cambia el sitio", lambda: _forja_igual(_viaje(("https://tienda.com/", 0), ("https://tienda.com:443/", 1))[1], (["HTTP"], 50)))
check("de https a http: otra conexión, mismo nombre", lambda: _forja_igual(_viaje(("https://tienda.com/", 0), ("http://tienda.com/", 1))[1], (["TCP", "HTTP"], 100)))
check("otro puerto: otra conexión, mismo nombre", lambda: _forja_igual(_viaje(("https://tienda.com/", 0), ("https://tienda.com:8443/", 1))[1], (["TCP", "TLS", "HTTP"], 150)))
check("otro host: todo otra vez", lambda: _forja_igual(_viaje(("https://tienda.com/", 0), ("https://fotos.tienda.com/", 1))[1], (_TODO, 180)))
check("volver a un sitio anterior: sigue abierto", lambda: _forja_igual(_viaje(("https://a.com/", 0), ("https://b.com/", 1), ("https://a.com/", 2))[2], (["HTTP"], 50)))
check("cerrar no olvida el DNS", lambda: _forja_igual(_viaje(("https://a.com/", 0), None, ("https://a.com/", 59))[1], (["TCP", "TLS", "HTTP"], 150)))
check("el DNS caduca justo a los 60 segundos", lambda: _forja_igual(_viaje(("https://a.com/", 5), None, ("https://a.com/", 64), None, ("https://a.com/", 65))[1:], [(["TCP", "TLS", "HTTP"], 150), (_TODO, 180)]))
check("con la conexión abierta no importa que caduque", lambda: _forja_igual(_viaje(("https://a.com/", 0), ("https://a.com/", 500))[1], (["HTTP"], 50)))
check("el plazo cuenta desde que se preguntó, no desde la última visita", lambda: _forja_igual(_viaje(("https://a.com/", 0), ("https://a.com/", 50), None, ("https://a.com/", 70))[2], (_TODO, 180)))
check("al caducar, la respuesta nueva vale otros 60 segundos", lambda: _forja_igual(_viaje(("https://a.com/", 0), None, ("https://a.com/", 100), None, ("https://a.com/", 159))[2], (["TCP", "TLS", "HTTP"], 150)))
check("usa los tiempos que recibe: 40 y 60", lambda: _forja_igual([ms for _, ms in _viaje(("https://cine.com/", 0), ("https://cine.com/salas", 1), ("https://fotos.cine.com/1.jpg", 2), datos=(40, 60, 300))], [220, 60, 220]))
def _dos():
    a, b = Navegador(30, 50, 60), Navegador(30, 50, 60)
    a.visitar("https://a.com/", 0)
    return tuple(b.visitar("https://a.com/", 1)) == (_TODO, 180)
check("dos navegadores no se mezclan", _dos)
`),
};
