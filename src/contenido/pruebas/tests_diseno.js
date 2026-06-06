// Pruebas ejecutables de la ruta Diseño de código (estructura, paradigmas y objetos).
const py = (code) => ({ lang: 'python', code });

// lanza(f, Error): True si llamar a f lanza esa excepción.
const LANZA = `
def lanza(f, error):
    try:
        f()
    except error:
        return True
    except Exception:
        return False
    return False
`;

module.exports = {
  'dc-1': py(`
check('test_pedidos.py va en "tests"', lambda: carpeta_para("test_pedidos.py") == "tests")
check('pedidos_test.py va en "tests"', lambda: carpeta_para("pedidos_test.py") == "tests")
check('README.md va en "raiz" (no en docs)', lambda: carpeta_para("README.md") == "raiz")
check('.gitignore y requirements.txt van en "raiz"', lambda: carpeta_para(".gitignore") == "raiz" and carpeta_para("requirements.txt") == "raiz")
check('arquitectura.md va en "docs"', lambda: carpeta_para("arquitectura.md") == "docs")
check('config.yaml, ajustes.yml, pyproject.toml y app.ini van en "config"', lambda: all(carpeta_para(n) == "config" for n in ["config.yaml", "ajustes.yml", "pyproject.toml", "app.ini"]))
check('ventas.csv y datos.json van en "data"', lambda: carpeta_para("ventas.csv") == "data" and carpeta_para("datos.json") == "data")
check('pedidos.py va en "src"', lambda: carpeta_para("pedidos.py") == "src")
`),
  'dc-2': py(`
check('leer("Ana,7") es ("Ana", 7.0)', lambda: leer("Ana,7") == ("Ana", 7.0))
check('leer(" Luis , 4.5 ") quita los espacios', lambda: leer(" Luis , 4.5 ") == ("Luis", 4.5))
check('aprobados se queda con nota >= 5, en orden', lambda: aprobados([("Ana", 7.0), ("Luis", 4.0), ("Eva", 5.0)]) == ["Ana", "Eva"])
check('aprobados de una lista vacía es []', lambda: aprobados([]) == [])
check('informe(["Ana,7", "Luis,4", "Eva,5"]) es "Aprobados: Ana, Eva"', lambda: informe(["Ana,7", "Luis,4", "Eva,5"]) == "Aprobados: Ana, Eva")
check('sin aprobados: "Aprobados: ninguno"', lambda: informe(["Luis,4"]) == "Aprobados: ninguno")
`),
  'dc-3': py(`
check('encuentra las copias, ordenadas', lambda: archivos_sospechosos(["src/main.py", "src/main_final.py", "docs/Copia de notas.md", "tests/test_main.py"]) == ["docs/Copia de notas.md", "src/main_final.py"])
check('detecta viejo, backup y v2', lambda: archivos_sospechosos(["a/viejo.py", "b/datos_backup.csv", "c/api_v2.py"]) == ["a/viejo.py", "b/datos_backup.csv", "c/api_v2.py"])
check('ignora mayúsculas: FINAL.py', lambda: archivos_sospechosos(["FINAL.py"]) == ["FINAL.py"])
check('solo mira el nombre, no la carpeta: backup/datos.py no cuenta', lambda: archivos_sospechosos(["backup/datos.py"]) == [])
check('un proyecto limpio no tiene sospechosos', lambda: archivos_sospechosos(["src/app.py", "tests/test_app.py", "README.md"]) == [])
`),
  'dc-4': py(`
check("suma_cuadrados_pares([1, 2, 3, 4]) es 20", lambda: suma_cuadrados_pares([1, 2, 3, 4]) == 20)
check("lista vacía da 0", lambda: suma_cuadrados_pares([]) == 0)
check("solo impares da 0", lambda: suma_cuadrados_pares([1, 3, 5]) == 0)
check("con negativos: [-2, 3] da 4", lambda: suma_cuadrados_pares([-2, 3]) == 4)
`),
  'dc-5': py(`
check("con_iva([100, 50]) es [121.0, 60.5]", lambda: con_iva([100, 50]) == [121.0, 60.5])
def _no_cambia():
    originales = [100, 50]
    con_iva(originales)
    return originales == [100, 50]
check("no modifica la lista original", _no_cambia)
check("devuelve una lista nueva (no la misma)", lambda: (lambda l: con_iva(l) is not l)([1]))
check("con_iva([10], iva=0.1) es [11.0]", lambda: con_iva([10], iva=0.1) == [11.0])
check("redondea a 2 decimales: con_iva([9.99]) es [12.09]", lambda: con_iva([9.99]) == [12.09])
`),
  'dc-6': py(`
def _orden():
    bus, vistos = Eventos(), []
    bus.on("pedido", lambda d: vistos.append(("correo", d)))
    bus.on("pedido", lambda d: vistos.append(("stock", d)))
    n = bus.emitir("pedido", 42)
    return n == 2 and vistos == [("correo", 42), ("stock", 42)]
check("llama a todas las suscritas, en orden, con el dato, y devuelve 2", _orden)
check("un evento sin suscriptores devuelve 0", lambda: Eventos().emitir("nada", 1) == 0)
def _separados():
    a, b, vistos = Eventos(), Eventos(), []
    a.on("x", vistos.append)
    return b.emitir("x", 1) == 0 and vistos == []
check("cada objeto tiene sus propias suscripciones", _separados)
def _solo_su_evento():
    bus, vistos = Eventos(), []
    bus.on("a", vistos.append)
    bus.emitir("b", 1)
    return vistos == []
check("emitir un evento no llama a las de otro", _solo_su_evento)
`),
  'dc-7': py(LANZA + `
def _flujo():
    c = CuentaBancaria("Ana")
    c.depositar(100)
    c.retirar(30)
    return c.saldo == 70 and c.titular == "Ana"
check("empieza en 0", lambda: CuentaBancaria("Ana").saldo == 0)
check("depositar 100 y retirar 30 deja 70", _flujo)
check("depositar 0 o negativo lanza ValueError", lambda: lanza(lambda: CuentaBancaria("A").depositar(0), ValueError) and lanza(lambda: CuentaBancaria("A").depositar(-5), ValueError))
def _sin_saldo():
    c = CuentaBancaria("A")
    c.depositar(50)
    return lanza(lambda: c.retirar(500), ValueError) and c.saldo == 50
check("retirar más del saldo lanza ValueError y el saldo no cambia", _sin_saldo)
check("retirar 0 lanza ValueError", lambda: lanza(lambda: CuentaBancaria("A").retirar(0), ValueError))
def _solo_lectura():
    c = CuentaBancaria("A")
    try:
        c.saldo = 1000
    except AttributeError:
        return c.saldo == 0
    return False
check("saldo no se puede asignar desde fuera", _solo_lectura)
`),
  'dc-8': py(LANZA + `
check("Rectangulo(2, 3).area() es 6", lambda: Rectangulo(2, 3).area() == 6)
check("Circulo(1).area() es pi", lambda: abs(Circulo(1).area() - 3.141592653589793) < 1e-9)
check("Rectangulo y Circulo heredan de Figura", lambda: issubclass(Rectangulo, Figura) and issubclass(Circulo, Figura))
check('Rectangulo(2, 3).describir() es "Rectangulo de área 6"', lambda: Rectangulo(2, 3).describir() == "Rectangulo de área 6")
check('Circulo(1).describir() es "Circulo de área 3.14"', lambda: Circulo(1).describir() == "Circulo de área 3.14")
check("Figura().area() lanza NotImplementedError", lambda: lanza(lambda: Figura().area(), NotImplementedError))
check("area_total suma figuras de distinto tipo", lambda: abs(area_total([Rectangulo(2, 3), Circulo(1)]) - (6 + 3.141592653589793)) < 1e-9)
class _Triangulo(Figura):
    def area(self):
        return 5
check("area_total funciona con una figura nueva sin tocar tu código", lambda: area_total([_Triangulo(), Rectangulo(1, 1)]) == 6)
check("area_total de una lista vacía es 0", lambda: area_total([]) == 0)
`),
  'dc-9': py(LANZA + `
check("Linea('libro', 10, 2).subtotal() es 20", lambda: Linea("libro", 10, 2).subtotal() == 20)
check("cantidad 0 lanza ValueError", lambda: lanza(lambda: Linea("x", 1, 0), ValueError))
check("precio negativo lanza ValueError", lambda: lanza(lambda: Linea("x", -1, 1), ValueError))
check("un pedido nuevo tiene total 0 y 0 unidades", lambda: Pedido().total() == 0 and Pedido().cuantos() == 0)
check("agregar devuelve el pedido para encadenar", lambda: (lambda p: p.agregar(Linea("a", 1, 1)) is p)(Pedido()))
check("total y cuantos de un pedido con dos líneas", lambda: (lambda p: p.total() == 26.0 and p.cuantos() == 6)(Pedido().agregar(Linea("libro", 10, 2)).agregar(Linea("boli", 1.5, 4))))
check("Pedido no hereda de Linea ni de list", lambda: not issubclass(Pedido, (Linea, list)))
check("cada pedido tiene sus propias líneas", lambda: (lambda a, b: (a.agregar(Linea("x", 1, 1)), b.total() == 0)[1])(Pedido(), Pedido()))
`),
};
