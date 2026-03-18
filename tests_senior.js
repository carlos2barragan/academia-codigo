// Pruebas ejecutables de la Parte 2 (Senior).
const py = (code) => ({ lang: 'python', code });
const sql = (code) => ({ lang: 'sql', code });

const RELOJ = `
class _Reloj:
    def __init__(self):
        self.t = 0.0
    def __call__(self):
        return self.t
`;

module.exports = {
  // ───── Código de producción ─────
  'prod-1': py(`
esperas = []
estado = {"n": 0}

@reintentar(max_intentos=4, base=1, dormir=esperas.append)
def inestable():
    """doc"""
    estado["n"] += 1
    if estado["n"] < 3:
        raise ConnectionError("fallo")
    return "ok"

check("devuelve el resultado tras reintentar", lambda: inestable() == "ok")
check("esperó 1s y luego 2s (backoff exponencial)", lambda: esperas == [1, 2])
check("conserva __name__ y docstring", lambda: inestable.__name__ == "inestable" and inestable.__doc__ == "doc")

def _agota():
    esp = []
    n = {"c": 0}
    @reintentar(max_intentos=3, base=1, dormir=esp.append)
    def siempre():
        n["c"] += 1
        raise ValueError("x")
    try:
        siempre()
    except ValueError:
        return n["c"] == 3 and esp == [1, 2]
    return False
check("agota intentos, relanza la excepción y no duerme tras el último", _agota)

def _selectivo():
    n = {"c": 0}
    @reintentar(max_intentos=5, base=0, excepciones=(KeyError,), dormir=lambda s: None)
    def f():
        n["c"] += 1
        raise TypeError("no reintentable")
    try:
        f()
    except TypeError:
        return n["c"] == 1
    return False
check("no reintenta excepciones fuera de la lista", _selectivo)
check("pasa argumentos posicionales y con nombre", lambda: reintentar(dormir=lambda s: None)(lambda a, b=2: a + b)(1, b=5) == 6)
`),
  'prod-2': py(`${RELOJ}
r = _Reloj()
b = TokenBucket(3, 1, reloj=r)
check("permite hasta la capacidad (3 seguidas)", lambda: [b.permitir() for _ in range(3)] == [True, True, True])
check("la cuarta se rechaza", lambda: b.permitir() is False)
r.t = 1.0
check("tras 1s con tasa 1 hay exactamente un token", lambda: b.permitir() is True and b.permitir() is False)

def _tope():
    r2 = _Reloj()
    b2 = TokenBucket(2, 10, reloj=r2)
    b2.permitir(); b2.permitir()
    r2.t = 100
    return [b2.permitir() for _ in range(3)] == [True, True, False]
check("nunca acumula más que la capacidad", _tope)

def _fraccion():
    r3 = _Reloj()
    b3 = TokenBucket(1, 2, reloj=r3)
    b3.permitir()
    r3.t = 0.25
    primero = b3.permitir()
    r3.t = 0.5
    return primero is False and b3.permitir() is True
check("recarga fraccionaria (0.5s con tasa 2 = 1 token)", _fraccion)
check("un costo mayor que los tokens se rechaza", lambda: TokenBucket(2, 1, reloj=_Reloj()).permitir(costo=3) is False)
check("un costo 2 consume dos tokens", lambda: (lambda x: (x.permitir(costo=2), x.permitir())[1])(TokenBucket(3, 0, reloj=_Reloj())) is True)
`),
};
