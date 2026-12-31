// Pruebas ejecutables de la ruta "Seguridad: proteger lo que construyes" (Python). Sin red ni archivos.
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
  'sg-1': py(`${LANZA}
_c = lambda **k: crear_cuenta({"nombre": "Eva", "correo": "eva@correo.com", **k})
check("una cuenta normal", lambda: _c() == {"nombre": "Eva", "correo": "eva@correo.com", "rol": "cliente"})
check("no puede hacerse admin ni colar otros campos", lambda: _c(rol="admin", saldo=9999, id=1) == {"nombre": "Eva", "correo": "eva@correo.com", "rol": "cliente"})
check("limpia espacios y mayúsculas del correo", lambda: _c(nombre="  Eva Luz ", correo=" Eva@Correo.COM ") == {"nombre": "Eva Luz", "correo": "eva@correo.com", "rol": "cliente"})
check("nombre de 40 sí, de 41 no", lambda: len(_c(nombre="a" * 40)["nombre"]) == 40 and _lanza(lambda: _c(nombre="a" * 41)))
check("nombre vacío o de espacios: ValueError", lambda: _lanza(lambda: _c(nombre="")) and _lanza(lambda: _c(nombre="   ")))
check("correo sin @, con dos o con un lado vacío: ValueError", lambda: all(_lanza(lambda x=x: _c(correo=x)) for x in ("eva", "a@b@c", "@correo.com", "eva@")))
check("un espacio o un salto de línea dentro del correo: ValueError", lambda: _lanza(lambda: _c(correo="eva@b.c\\nBcc: x")) and _lanza(lambda: _c(correo="e va@b.c")))
check("si falta un campo: ValueError", lambda: _lanza(lambda: crear_cuenta({})) and _lanza(lambda: crear_cuenta({"nombre": "Eva"})))
check("si no es un texto: ValueError", lambda: all(_lanza(lambda x=x: _c(nombre=x)) for x in (7, None, ["Eva"], {"a": 1})) and _lanza(lambda: _c(correo=5)))
def _intacto():
    d = {"nombre": " Eva ", "correo": "eva@correo.com", "rol": "admin"}
    crear_cuenta(d)
    return d == {"nombre": " Eva ", "correo": "eva@correo.com", "rol": "admin"}
check("no cambia el diccionario que recibe", _intacto)
`),
  'sg-2': py(`
check("un comentario normal", lambda: comentario_html("Ana", "Hola") == "<p><b>Ana</b>: Hola</p>")
check("un script se ve como texto", lambda: comentario_html("Ana", "<script>x()</script>") == "<p><b>Ana</b>: &lt;script&gt;x()&lt;/script&gt;</p>")
check("el autor también se escapa", lambda: comentario_html("<i>A</i>", "a & b") == "<p><b>&lt;i&gt;A&lt;/i&gt;</b>: a &amp; b</p>")
check("con una web https pone el enlace", lambda: comentario_html("Ana", "Hola", "https://ana.dev") == '<p><b>Ana</b>: Hola <a href="https://ana.dev">web</a></p>')
check("acepta http y mayúsculas", lambda: '<a href="http://a.b">' in comentario_html("A", "x", "http://a.b") and "<a " in comentario_html("A", "x", "HTTPS://a.b"))
check("javascript: y data: no son una web", lambda: all("<a" not in comentario_html("A", "x", w) for w in ("javascript:alert(1)", "JavaScript:alert(1)", "data:text/html,x", "//malo.net", " javascript:alert(1)")))
check("no se escapa del atributo con comillas", lambda: '" onclick' not in comentario_html("A", "x", 'https://a.b" onclick="x()') and "&quot;" in comentario_html("A", "x", 'https://a.b" onclick="x()'))
check("sin web o con web vacía, sin enlace", lambda: comentario_html("A", "x", None) == comentario_html("A", "x", "") == "<p><b>A</b>: x</p>")
`),
  'sg-3': py(`${LANZA}
_C = "/datos/fotos"
_mal = lambda p: _lanza(lambda: ruta_segura(_C, p))
check("un archivo normal", lambda: ruta_segura(_C, "gato.png") == "/datos/fotos/gato.png")
check("una subcarpeta", lambda: ruta_segura(_C, "2026/gato.png") == "/datos/fotos/2026/gato.png")
check("un .. que se queda dentro vale", lambda: ruta_segura(_C, "2026/../gato.png") == "/datos/fotos/gato.png")
check("salir con ..: ValueError", lambda: _mal("../../.env") and _mal("a/../../clave"))
check("una ruta absoluta: ValueError", lambda: _mal("/etc/passwd"))
check("una carpeta que empieza igual: ValueError", lambda: _mal("../fotos-privadas/a.png"))
check("la propia carpeta: ValueError", lambda: _mal("") and _mal(".") and _mal("a/.."))
check("barra invertida o carácter nulo: ValueError", lambda: _mal("..\\\\clave") and _mal("gato.png\\0.txt"))
check("un nombre con dos puntos seguidos vale", lambda: ruta_segura(_C, "gato..png") == "/datos/fotos/gato..png")
`),
  'sg-4': py(`
_D = ["misfotos.com", "CDN.misfotos.com"]
_u = lambda url: url_permitida(url, _D)
check("un dominio de la lista", lambda: _u("https://misfotos.com/gato.png") is True)
check("no importan las mayúsculas", lambda: _u("https://MisFotos.com/a") is True and _u("https://cdn.misfotos.com/a") is True)
check("el puerto 443 vale, otro no", lambda: _u("https://misfotos.com:443/a") is True and _u("https://misfotos.com:5432/a") is False and _u("https://misfotos.com:0/a") is False)
check("sin https, no", lambda: _u("http://misfotos.com/a") is False and _u("file:///etc/passwd") is False and _u("ftp://misfotos.com/a") is False)
check("direcciones internas, no", lambda: _u("https://localhost/a") is False and _u("https://127.0.0.1/a") is False and _u("https://169.254.169.254/") is False)
check("dominios que se le parecen, no", lambda: _u("https://misfotos.com.malo.net/a") is False and _u("https://nomisfotos.com/a") is False and _u("https://otro.misfotos.com/a") is False)
check("el dominio escrito en la ruta no cuenta", lambda: _u("https://malo.net/misfotos.com") is False and _u("https://malo.net/?a=https://misfotos.com") is False)
check("con usuario delante, no", lambda: _u("https://misfotos.com@malo.net/a") is False and _u("https://ana@misfotos.com/a") is False and _u("https://@misfotos.com/a") is False and _u("https://:x@misfotos.com/a") is False)
check("mal escritas: False, sin error", lambda: _u("") is False and _u("hola") is False and _u("https://[") is False and _u("https://misfotos.com:99999/") is False and _u("https://misfotos.com:abc/") is False)
`),
  'sg-5': py(`
import hashlib as _h
_veces = []
def _d(clave, sal):
    assert isinstance(clave, bytes) and isinstance(sal, bytes)
    _veces.append(sal)
    return _h.sha256(sal + b"|" + clave).digest()
check("lo que guardas y la clave buena: True", lambda: comprobar("mi frase larga", guardar("mi frase larga", _d), _d) is True)
check("con otra clave: False", lambda: comprobar("mi frase corta", guardar("mi frase larga", _d), _d) is False)
check("funciona con tildes y espacios", lambda: comprobar("canción del niño", guardar("canción del niño", _d), _d) is True)
check("la clave no aparece en lo guardado", lambda: "gato" not in guardar("gato", _d) and b"gato".hex() not in guardar("gato", _d))
check("la forma es SAL$HUELLA, con 16 bytes de sal", lambda: [len(p) for p in guardar("x", _d).split("$")] == [32, 64])
check("la huella sale de derivar con esa sal", lambda: (lambda s, h: _d(b"x", bytes.fromhex(s)).hex() == h)(*guardar("x", _d).split("$")))
check("la misma clave da textos distintos", lambda: len({guardar("x", _d) for _ in range(5)}) == 5)
check("un registro roto da False", lambda: all(comprobar("x", r, _d) is False for r in ("", "hola", "zz$zz", "00", "00$11$22")))
`),
  'sg-6': py(`
def _con(n, maximo=3, espera=60, cuenta="ana@c.com", t=100):
    f = FrenoAcceso(maximo, espera)
    for _ in range(n):
        f.fallo(cuenta, t)
    return f
check("al principio se puede", lambda: FrenoAcceso().puede("ana@c.com", 0) is True)
check("antes del máximo se puede; al llegar, no", lambda: _con(2).puede("ana@c.com", 100) is True and _con(3).puede("ana@c.com", 100) is False)
check("la espera termina justo a tiempo", lambda: _con(3).puede("ana@c.com", 159) is False and _con(3).puede("ana@c.com", 160) is True)
def _otra_vez():
    f = _con(3)
    f.puede("ana@c.com", 160)
    f.fallo("ana@c.com", 160); f.fallo("ana@c.com", 160)
    antes = f.puede("ana@c.com", 160)
    f.fallo("ana@c.com", 160)
    return antes is True and f.puede("ana@c.com", 161) is False
check("tras la espera vuelve a tener todos los intentos", _otra_vez)
def _acierto():
    f = _con(2)
    f.acierto("ana@c.com")
    f.fallo("ana@c.com", 100); f.fallo("ana@c.com", 100)
    return f.puede("ana@c.com", 100) is True
check("un acierto borra los fallos", _acierto)
check("una cuenta no afecta a otra", lambda: _con(3).puede("leo@c.com", 100) is True)
check("espacios y mayúsculas son la misma cuenta", lambda: _con(3, cuenta=" Ana@C.com ").puede("ana@c.com", 100) is False)
check("acierto con una cuenta nueva no da error", lambda: FrenoAcceso().acierto("nadie@c.com") is None)
check("dos frenos no comparten datos", lambda: (_con(3), FrenoAcceso(3, 60).puede("ana@c.com", 100))[1] is True)
`),
  'sg-7': py(`
def _nuevo(ahora=1000, **k):
    r = Recuperacion(**k)
    return r, r.crear("ana@c.com", ahora)
def _usa(t, **k):
    r, c = _nuevo(**k)
    return r.usar(c, t)
check("un código bueno devuelve el correo", lambda: _usa(1010) == "ana@c.com")
check("sirve una sola vez", lambda: (lambda r, c: [r.usar(c, 1001), r.usar(c, 1002)])(*_nuevo()) == ["ana@c.com", None])
check("caduca justo al cumplirse el tiempo", lambda: _usa(2799) == "ana@c.com" and _usa(2800) is None)
check("respeta otra duración", lambda: _usa(1059, duracion=60) == "ana@c.com" and _usa(1060, duracion=60) is None)
check("un código inventado da None", lambda: _nuevo()[0].usar("1234", 1001) is None)
check("el código es largo y siempre distinto", lambda: len(_nuevo()[1]) >= 40 and len({_nuevo()[1] for _ in range(20)}) == 20)
check("no guarda el código, solo su huella", lambda: (lambda r, c: c not in repr(vars(r)))(*_nuevo()))
def _huella():
    import hashlib as _h
    r, c = _nuevo()
    h, visto = _h.sha256(c.encode()), repr(vars(r))
    return h.hexdigest() in visto or repr(h.digest()) in visto
check("lo guardado es la huella SHA-256", _huella)
def _anula():
    r, viejo = _nuevo()
    nuevo = r.crear("ana@c.com", 1001)
    return r.usar(viejo, 1002) is None and r.usar(nuevo, 1002) == "ana@c.com"
check("pedir otro anula el anterior", _anula)
def _dos():
    r, a = _nuevo()
    b = r.crear("leo@c.com", 1000)
    return (r.usar(a, 1001), r.usar(b, 1001)) == ("ana@c.com", "leo@c.com")
check("cada persona tiene el suyo", _dos)
`),
  'sg-8': py(`
_u = lambda id=1, empresa="norte", rol="empleado": {"id": id, "empresa": empresa, "rol": rol}
_doc = lambda publicado=False: {"empresa": "norte", "autor": 7, "publicado": publicado}
_T = ("leer", "editar", "borrar")
_r = lambda u, d: [puede(u, a, d) for a in _T]
check("sin usuario, nada", lambda: _r(None, _doc(True)) == [False] * 3)
check("un admin de la empresa puede todo", lambda: _r(_u(rol="admin"), _doc()) == [True] * 3)
check("un admin de otra empresa, nada", lambda: _r(_u(empresa="sur", rol="admin"), _doc(True)) == [False] * 3)
check("el mismo número en otra empresa no es el autor", lambda: _r(_u(id=7, empresa="sur"), _doc(True)) == [False] * 3)
check("quien es autor lee y edita, pero no borra", lambda: _r(_u(id=7), _doc()) == [True, True, False])
check("el resto no ve un borrador", lambda: _r(_u(), _doc()) == [False] * 3)
check("el resto solo lee lo publicado", lambda: _r(_u(), _doc(True)) == [True, False, False])
check("una acción desconocida se niega a todo el mundo", lambda: puede(_u(rol="admin"), "exportar", _doc(True)) is False and puede(_u(id=7), "", _doc(True)) is False)
check("un rol inventado no da permisos", lambda: _r(_u(rol="superjefe"), _doc()) == [False] * 3)
`),
  'sg-9': py(`
check("el ejemplo", lambda: tapar({"correo": "a@b.c", "Clave_Nueva": "gato"}) == {"correo": "a@b.c", "Clave_Nueva": "***"})
check("tapa también contraseñas, cookies y cabeceras", lambda: tapar({"Contraseña": 1, "Cookie": 2, "Authorization": 3, "x_api_key": 4}) == {"Contraseña": "***", "Cookie": "***", "Authorization": "***", "x_api_key": "***"})
check("una lista suelta y una lista dentro de otra", lambda: tapar([{"token": "x"}]) == [{"token": "***"}] and tapar({"a": [[{"clave": 1}]]}) == {"a": [[{"clave": "***"}]]})
check("tapa claves, tokens, secretos y tarjetas", lambda: tapar({"clave": 1, "PASSWORD": 2, "api_token": 3, "miSecreto": 4, "numTarjeta": 5}) == {"clave": "***", "PASSWORD": "***", "api_token": "***", "miSecreto": "***", "numTarjeta": "***"})
check("mira dentro de otros diccionarios", lambda: tapar({"usuario": {"id": 1, "datos": {"token": "x"}}}) == {"usuario": {"id": 1, "datos": {"token": "***"}}})
check("mira dentro de las listas", lambda: tapar({"pagos": [{"tarjeta": "4111", "total": 5}, 7]}) == {"pagos": [{"tarjeta": "***", "total": 5}, 7]})
check("si la clave es sensible, tapa todo lo de dentro", lambda: tapar({"tarjeta": {"numero": "4111"}}) == {"tarjeta": "***"})
check("lo demás se devuelve igual", lambda: tapar("hola") == "hola" and tapar(5) == 5 and tapar(None) is None and tapar([]) == [])
check("el valor no cuenta, solo el nombre", lambda: tapar({"nota": "cambié mi clave"}) == {"nota": "cambié mi clave"})
def _intacto():
    d = {"clave": "gato", "x": [{"token": "t"}]}
    tapar(d)
    return d == {"clave": "gato", "x": [{"token": "t"}]}
check("no cambia los datos originales", _intacto)
`),
};
