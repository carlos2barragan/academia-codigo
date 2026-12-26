// Pruebas ejecutables de la ruta "El oficio del programador" (Python).
// Nada usa la red ni espera de verdad: las funciones que piden datos y las que hacen pausas son de mentira.
// En of-5 y of-6 el estudiante escribe las pruebas: aquí se ejecutan contra una versión correcta y varias rotas.
const py = (code) => ({ lang: 'python', code });

module.exports = {
  'of-1': py(`
check("respuesta completa", lambda: ficha_clima('{"ciudad": "Lima", "medidas": {"temperatura": 19}, "avisos": ["niebla"]}') == {"ciudad": "Lima", "temperatura": 19, "avisos": 1})
check("respuesta vacía {}: valores por defecto", lambda: ficha_clima("{}") == {"ciudad": "Desconocida", "temperatura": None, "avisos": 0})
check("todo llega como null", lambda: ficha_clima('{"ciudad": null, "medidas": null, "avisos": null}') == {"ciudad": "Desconocida", "temperatura": None, "avisos": 0})
check("medidas sin temperatura da None", lambda: ficha_clima('{"ciudad": "Quito", "medidas": {"viento": 9}, "avisos": []}') == {"ciudad": "Quito", "temperatura": None, "avisos": 0})
check("una temperatura de 0 se conserva", lambda: ficha_clima('{"ciudad": "Oslo", "medidas": {"temperatura": 0}}')["temperatura"] == 0)
check("cuenta varios avisos", lambda: ficha_clima('{"avisos": ["viento", "lluvia", "olas"]}')["avisos"] == 3)
check("una página HTML de error da None", lambda: ficha_clima("<html>502 Bad Gateway</html>") is None)
check("un texto vacío da None", lambda: ficha_clima("") is None)
`),
  'of-2': py(`
from urllib.parse import urlsplit as _partir, parse_qs as _leer
_BASE = "https://api.tienda.com/v1/productos"
def _url(filtros):
    return preparar_peticion(_BASE, filtros, {"API_TOKEN": "abc"})[0]
def _query(filtros):
    return _leer(_partir(_url(filtros)).query)
def _lanza(entorno):
    try:
        preparar_peticion(_BASE, {}, entorno)
    except ValueError:
        return True
    except BaseException:
        return False
    return False
def _no_cambia():
    filtros = {"q": "pan", "marca": None}
    preparar_peticion(_BASE, filtros, {"API_TOKEN": "abc"})
    return filtros == {"q": "pan", "marca": None}
check("añade un filtro después de ?", lambda: _url({"q": "pan"}) == _BASE + "?q=pan")
check("varios filtros", lambda: _query({"q": "pan", "pagina": 2}) == {"q": ["pan"], "pagina": ["2"]})
check("espacios, acentos y & van bien escritos", lambda: _query({"q": "té & café"}) == {"q": ["té & café"]} and " " not in _url({"q": "té & café"}))
check("los filtros None no se envían", lambda: _url({"q": "pan", "marca": None}) == _BASE + "?q=pan")
check("un filtro que vale 0 sí se envía", lambda: _url({"stock": 0}) == _BASE + "?stock=0")
check("sin filtros, la URL no lleva ?", lambda: _url({}) == _BASE)
check("si todos los filtros son None, tampoco lleva ?", lambda: _url({"marca": None}) == _BASE)
check("las dos cabeceras, con el token del entorno", lambda: preparar_peticion(_BASE, {}, {"API_TOKEN": "xyz-9"})[1] == {"Authorization": "Bearer xyz-9", "Accept": "application/json"})
check("sin API_TOKEN lanza ValueError", lambda: _lanza({}))
check("con API_TOKEN vacío lanza ValueError", lambda: _lanza({"API_TOKEN": ""}))
check("no modifica el diccionario de filtros", _no_cambia)
`),
  'of-3': py(`
def _api(paginas):
    pedidas = []
    def pedir(pagina):
        pedidas.append(pagina)
        if len(pedidas) > 300:
            raise RuntimeError("demasiadas peticiones")
        return paginas(pagina) if callable(paginas) else paginas[pagina]
    return pedir, pedidas
_TRES = {1: {"datos": ["a", "b"], "siguiente": 2}, 2: {"datos": ["c"], "siguiente": 3}, 3: {"datos": ["d"], "siguiente": None}}
_SALTOS = {1: {"datos": [10], "siguiente": 5}, 5: {"datos": [20], "siguiente": 3}, 3: {"datos": [30], "siguiente": None}}
def _pedidas(paginas, *args):
    pedir, pedidas = _api(paginas)
    traer_todos(pedir, *args)
    return pedidas
def _sin_fin(pagina):
    return {"datos": [pagina], "siguiente": pagina + 1}
check("junta los datos de tres páginas", lambda: traer_todos(_api(_TRES)[0]) == ["a", "b", "c", "d"])
check("pide cada página una sola vez, desde la 1", lambda: _pedidas(_TRES) == [1, 2, 3])
check("una sola página", lambda: traer_todos(_api({1: {"datos": ["x"], "siguiente": None}})[0]) == ["x"])
check("termina si la respuesta no trae siguiente", lambda: traer_todos(_api({1: {"datos": ["x"]}})[0]) == ["x"])
check("sigue el valor de siguiente, aunque salte (1, 5, 3)", lambda: traer_todos(_api(_SALTOS)[0]) == [10, 20, 30])
check("una página vacía en medio no corta el recorrido", lambda: traer_todos(_api({1: {"datos": [], "siguiente": 2}, 2: {"datos": [7], "siguiente": None}})[0]) == [7])
check("maximo=4: hace 4 peticiones y devuelve lo que tiene", lambda: traer_todos(_api(_sin_fin)[0], 4) == [1, 2, 3, 4] and len(_pedidas(_sin_fin, 4)) == 4)
check("sin decir el máximo, para en 50 peticiones", lambda: len(_pedidas(_sin_fin)) == 50)
`),
  'of-4': py(`
def _r(estado, **cabeceras):
    return {"estado": estado, "cabeceras": {k.replace("_", "-"): v for k, v in cabeceras.items()}, "datos": []}
def _prueba(respuestas, **opciones):
    cola = list(respuestas)
    urls, esperas = [], []
    def pedir(url):
        urls.append(url)
        return cola.pop(0)
    r = pedir_con_reintentos(pedir, "https://api.ejemplo.com/x", esperas.append, **opciones)
    return (r["estado"] if r else None), len(urls), esperas
_ok = _r(200)
def _misma():
    unica = {"estado": 200, "cabeceras": {}, "datos": [1, 2]}
    return pedir_con_reintentos(lambda url: unica if url == "https://a.b/c" else None, "https://a.b/c", lambda s: None) == unica
check("un 200 se devuelve sin esperar", lambda: _prueba([_ok, _ok]) == (200, 1, []))
check("devuelve la respuesta entera y pide la url que recibe", _misma)
check("un 404 no se reintenta", lambda: _prueba([_r(404), _ok]) == (404, 1, []))
check("un 401 no se reintenta", lambda: _prueba([_r(401), _ok]) == (401, 1, []))
check("un 503 y después 200: espera 1", lambda: _prueba([_r(503), _ok]) == (200, 2, [1]))
check("500 y 599 también se reintentan: espera 1 y 2", lambda: _prueba([_r(500), _r(599), _ok]) == (200, 3, [1, 2]))
check("un 429 se reintenta", lambda: _prueba([_r(429), _ok]) == (200, 2, [1]))
check("hace caso a Retry-After, como número entero", lambda: _prueba([_r(429, Retry_After="7"), _ok]) == (200, 2, [7]))
check("si se acaban los intentos, devuelve la última sin esperar más", lambda: _prueba([_r(500), _r(502), _r(503), _ok]) == (503, 3, [1, 2]))
check("intentos=5: espera 1, 2, 4 y 8", lambda: _prueba([_r(503)] * 6, intentos=5) == (503, 5, [1, 2, 4, 8]))
check("intentos=1: una sola llamada", lambda: _prueba([_r(503), _ok], intentos=1) == (503, 1, []))
`),
  'of-5': py(`
_pruebas = [v for k, v in list(globals().items()) if k.startswith("test_") and callable(v)]
def _pasan(version):
    global precio_entrada
    precio_entrada = version
    try:
        for p in _pruebas:
            p()
    except Exception:
        return False
    return True
def _hacer(nino=5, adulto=10, mayor=7, es_error=lambda e: e < 0, es_nino=lambda e: e < 12, es_adulto=lambda e: e < 65):
    def version(edad):
        if es_error(edad):
            raise ValueError("edad negativa")
        if es_nino(edad):
            return nino
        return adulto if es_adulto(edad) else mayor
    return version
def _detecta(rota):
    return len(_pruebas) > 0 and _pasan(_hacer()) and not _pasan(rota)
check("hay tres pruebas o más que empiezan por test_", lambda: len(_pruebas) >= 3)
check("pasan con la función correcta", lambda: len(_pruebas) > 0 and _pasan(_hacer()))
check("detectan la versión que cobra 5 a los 12 años", lambda: _detecta(_hacer(es_nino=lambda e: e <= 12)))
check("detectan la versión que cobra 10 a los 65 años", lambda: _detecta(_hacer(es_adulto=lambda e: e <= 65)))
check("detectan la versión que cobra mal a los niños", lambda: _detecta(_hacer(nino=6)))
check("detectan la versión sin descuento para mayores", lambda: _detecta(_hacer(mayor=10)))
check("detectan la versión que acepta edades negativas", lambda: _detecta(_hacer(es_error=lambda e: False)))
check("detectan la versión que rechaza la edad 0", lambda: _detecta(_hacer(es_error=lambda e: e <= 0)))
`),
  'of-6': py(`
_pruebas = [v for k, v in list(globals().items()) if k.startswith("test_") and callable(v)]
def _texto(lluvia, ciudad):
    return f"Lleva paraguas: {lluvia}% de lluvia en {ciudad}"
def _correcta(clima, correo, ciudad, destino):
    lluvia = clima.pronostico(ciudad)["lluvia"]
    if lluvia >= 60:
        correo.enviar(destino, _texto(lluvia, ciudad))
def _siempre(clima, correo, ciudad, destino):
    correo.enviar(destino, _texto(clima.pronostico(ciudad)["lluvia"], ciudad))
def _nunca(clima, correo, ciudad, destino):
    clima.pronostico(ciudad)
def _doble(clima, correo, ciudad, destino):
    _correcta(clima, correo, ciudad, destino)
    _correcta(clima, correo, ciudad, destino)
def _otra_persona(clima, correo, ciudad, destino):
    _correcta(clima, correo, ciudad, "otra.persona@correo.com")
def _borde(clima, correo, ciudad, destino):
    lluvia = clima.pronostico(ciudad)["lluvia"]
    if lluvia > 60:
        correo.enviar(destino, _texto(lluvia, ciudad))
def _pasan(version):
    global avisar_lluvia
    avisar_lluvia = version
    try:
        for p in _pruebas:
            p()
    except Exception:
        return False
    return True
def _detecta(rota):
    return len(_pruebas) > 0 and _pasan(_correcta) and not _pasan(rota)
def _apunta():
    c = CorreoFalso()
    vacio = c.enviados == []
    c.enviar("ana@x.com", "hola")
    c.enviar("luis@x.com", "adiós")
    return vacio and c.enviados == [("ana@x.com", "hola"), ("luis@x.com", "adiós")]
def _separados():
    a, b = CorreoFalso(), CorreoFalso()
    a.enviar("ana@x.com", "hola")
    return len(a.enviados) == 1 and b.enviados == []
check("ClimaFalso responde el número que le das", lambda: ClimaFalso(80).pronostico("Lima") == {"lluvia": 80} and ClimaFalso(0).pronostico("Quito") == {"lluvia": 0})
check("CorreoFalso apunta (destino, texto) en enviados", _apunta)
check("cada CorreoFalso tiene su propia lista", _separados)
check("hay tres pruebas o más que empiezan por test_", lambda: len(_pruebas) >= 3)
check("pasan con la función correcta", lambda: len(_pruebas) > 0 and _pasan(_correcta))
check("detectan la versión que avisa siempre", lambda: _detecta(_siempre))
check("detectan la versión que no avisa nunca", lambda: _detecta(_nunca))
check("detectan la versión que avisa dos veces", lambda: _detecta(_doble))
check("detectan la versión que escribe a otra persona", lambda: _detecta(_otra_persona))
check("detectan la versión que no avisa con 60 justos", lambda: _detecta(_borde))
`),
  'of-8': py(`
def _dos_veces():
    resumen_notas([9])
    return resumen_notas([6, 8])["aprobadas"] == [6, 8]
def _no_cambia():
    notas = [3, 7]
    resumen_notas(notas)
    return notas == [3, 7]
check("la media cuenta todas las notas", lambda: resumen_notas([10, 4])["media"] == 7)
check("la primera nota también puede aprobar", lambda: resumen_notas([10, 4])["aprobadas"] == [10])
check("el 5 aprueba y el 4 no", lambda: resumen_notas([4, 5, 6])["aprobadas"] == [5, 6])
check("la segunda llamada no arrastra los aprobados de la primera", _dos_veces)
check("lista vacía: media 0 y ningún aprobado", lambda: resumen_notas([]) == {"media": 0, "aprobadas": []})
check("una sola nota", lambda: resumen_notas([3]) == {"media": 3, "aprobadas": []})
check("no modifica la lista que recibe", _no_cambia)
`),
  'of-11': py(`
def _t():
    return {"Por hacer": ["login", "pago"], "En curso": ["buscador"], "Hecho": []}
def _lanza(tablero, tarea, destino, limites):
    try:
        mover(tablero, tarea, destino, limites)
    except ValueError:
        return True
    except BaseException:
        return False
    return False
def _intacto():
    t = _t()
    nuevo = mover(t, "login", "En curso", {})
    nuevo["Hecho"].append("intruso")
    return t == _t()
def _intacto_si_falla():
    t = _t()
    return _lanza(t, "login", "En curso", {"En curso": 1}) and t == _t()
check("mueve la tarea al final de la otra columna", lambda: mover(_t(), "login", "En curso", {"En curso": 2}) == {"Por hacer": ["pago"], "En curso": ["buscador", "login"], "Hecho": []})
check("una columna sin límite acepta siempre", lambda: mover(_t(), "buscador", "Hecho", {"En curso": 1}) == {"Por hacer": ["login", "pago"], "En curso": [], "Hecho": ["buscador"]})
check("columna llena lanza ValueError", lambda: _lanza(_t(), "login", "En curso", {"En curso": 1}))
check("con límite 0 no cabe nada", lambda: _lanza(_t(), "login", "Hecho", {"Hecho": 0}))
check("columna que no existe lanza ValueError", lambda: _lanza(_t(), "login", "Volando", {}))
check("tarea que no existe lanza ValueError", lambda: _lanza(_t(), "chat", "Hecho", {}))
check("si ya está en esa columna, el tablero queda igual aunque esté llena", lambda: mover(_t(), "buscador", "En curso", {"En curso": 1}) == _t())
check("no modifica el tablero original", _intacto)
check("si se rechaza, el tablero original sigue igual", _intacto_si_falla)
`),
};
