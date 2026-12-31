// Pruebas ejecutables del nivel 4 de IA y automatizaciones (ai-12 a ai-18). Sin red ni modelos.
const py = (code) => ({ lang: 'python', code });

module.exports = {
  'ai-12': py(`
check("el ejemplo", lambda: fusionar([["a", "b"], ["b", "c"]]) == ["b", "a", "c"])
check("con una sola lista respeta el orden", lambda: fusionar([["z", "m", "a"]]) == ["z", "m", "a"])
check("los empates van por orden alfabético", lambda: fusionar([["z", "a"], ["a", "z"]]) == ["a", "z"])
check("no repite documentos", lambda: sorted(fusionar([["a", "b"], ["a", "b"], ["b", "a"]])) == ["a", "b"])
check("salir en las dos listas gana a ser primero en una", lambda: fusionar([["x", "p", "q"], ["y", "r", "q"]])[0] == "q")
check("k cambia el resultado: con k=0 ser primero pesa más", lambda: fusionar([["x", "p", "q"], ["y", "r", "q"]], k=0)[:2] == ["x", "y"])
check("sin resultados, lista vacía", lambda: fusionar([]) == [] and fusionar([[], []]) == [])
`),
  'ai-13': py(`
_T = [
    {"fuente": "a.md", "texto": "Uno.", "nota": 0.6},
    {"fuente": "b.md", "texto": "Dos.", "nota": 0.9},
    {"fuente": "c.md", "texto": "Tres.", "nota": 0.2},
    {"fuente": "d.md", "texto": "Cuatro.", "nota": 0.5},
    {"fuente": "e.md", "texto": "Cinco.", "nota": 0.7},
]
_R = 'Responde solo con las fuentes y cita su número. Si no está, di "No lo sé".'
def _l(*a, **k):
    return preparar_prompt(*a, **k).strip().split("\\n")
check("empieza por la regla y acaba en la pregunta", lambda: _l("¿Qué?", _T)[0] == _R and _l("¿Qué?", _T)[-1] == "Pregunta: ¿Qué?")
check("las tres mejores, numeradas y en orden", lambda: _l("¿Qué?", _T)[1:-1] == ["[1] b.md: Dos.", "[2] e.md: Cinco.", "[3] a.md: Uno."])
check("una nota igual al mínimo entra", lambda: len(_l("x", _T, maximo=10)) == 6)
check("respeta minimo y maximo", lambda: _l("x", _T, minimo=0.65, maximo=1)[1:-1] == ["[1] b.md: Dos."])
check("si nada llega al mínimo, None", lambda: preparar_prompt("x", _T, minimo=0.95) is None)
check("sin trozos, None", lambda: preparar_prompt("x", []) is None)
def _intacta():
    copia = [dict(t) for t in _T]
    preparar_prompt("x", _T)
    return _T == copia
check("no cambia la lista que recibe", _intacta)
`),
  'ai-14': py(`
_S = {
    "facturas": {"descripcion": "Revisa facturas.", "cuerpo": "1. Suma las líneas."},
    "correo": {"descripcion": "Redacta correos.", "cuerpo": "1. Saluda.\\n2. Ve al grano."},
    "actas": {"descripcion": "Resume reuniones.", "cuerpo": "1. Apunta decisiones."},
}
_INDICE = "- facturas: Revisa facturas.\\n- correo: Redacta correos.\\n- actas: Resume reuniones."
check("sin activas, solo el índice", lambda: armar_contexto(_S, []).strip() == _INDICE)
check("carga el cuerpo de la activa", lambda: armar_contexto(_S, ["correo"]).strip() == _INDICE + "\\n## correo\\n1. Saluda.\\n2. Ve al grano.")
check("no mete el cuerpo de las demás", lambda: "Suma las líneas" not in armar_contexto(_S, ["correo"]))
check("varias activas, en el orden pedido", lambda: 0 < armar_contexto(_S, ["actas", "facturas"]).index("## actas") < armar_contexto(_S, ["actas", "facturas"]).index("## facturas"))
check("salta la que no existe", lambda: armar_contexto(_S, ["magia"]).strip() == _INDICE)
check("una repetida se carga una vez", lambda: armar_contexto(_S, ["actas", "actas"]).count("## actas") == 1)
check("sin skills, texto vacío", lambda: armar_contexto({}, ["actas"]).strip() == "")
`),
  'ai-15': py(`
_llamadas = []
def _sumar(a, b):
    _llamadas.append((a, b))
    return a + b
def _romper():
    raise ValueError("No hay conexión")
_ESQ = {"type": "object", "properties": {"a": {"type": "integer"}, "b": {"type": "integer"}}, "required": ["a", "b"]}
_H = {
    "sumar": {"descripcion": "Suma dos números.", "esquema": _ESQ, "funcion": _sumar},
    "romper": {"descripcion": "Siempre falla.", "esquema": {"type": "object"}, "funcion": _romper},
}
def _m(metodo, id=1, **params):
    return atender({"jsonrpc": "2.0", "id": id, "method": metodo, "params": params}, _H)
check("tools/list enseña nombre, descripción y esquema", lambda: {c: _m("tools/list")["result"][c] for c in ("resultType", "tools")} == {"resultType": "complete", "tools": [
    {"name": "sumar", "description": "Suma dos números.", "inputSchema": _ESQ},
    {"name": "romper", "description": "Siempre falla.", "inputSchema": {"type": "object"}}]})
check("tools/list funciona sin params y no ejecuta nada", lambda: "result" in atender({"jsonrpc": "2.0", "id": 1, "method": "tools/list"}, _H) and _llamadas == [])
check("toda respuesta lleva jsonrpc y el mismo id", lambda: all(r["jsonrpc"] == "2.0" and r["id"] == "p-7" for r in (_m("tools/list", id="p-7"), _m("otro", id="p-7"), _m("tools/call", id="p-7", name="nada"))))
check("tools/call ejecuta y devuelve texto", lambda: _m("tools/call", name="sumar", arguments={"a": 2, "b": 3})["result"] == {"resultType": "complete", "content": [{"type": "text", "text": "5"}], "isError": False})
check("si la herramienta falla, isError es True y el texto lo explica", lambda: _m("tools/call", name="romper")["result"] == {"resultType": "complete", "content": [{"type": "text", "text": "No hay conexión"}], "isError": True})
check("si faltan argumentos, también es isError", lambda: _m("tools/call", name="sumar", arguments={"a": 2})["result"]["isError"] is True)
check("herramienta que no existe: error -32602, sin result", lambda: _m("tools/call", name="nada")["error"]["code"] == -32602 and "result" not in _m("tools/call", name="nada"))
check("método desconocido: error -32601, sin result", lambda: _m("tools/borrar")["error"]["code"] == -32601 and "result" not in _m("tools/borrar"))
check("el mensaje del error es un texto", lambda: isinstance(_m("tools/borrar")["error"]["message"], str) and _m("tools/borrar")["error"]["message"] != "")
`),
  'ai-16': py(`
_F = {
    "factura": lambda t: "factura:" + t,
    "envio": lambda t: "envio:" + t,
    "humano": lambda t: "humano:" + t,
}
def _cae(t):
    raise TimeoutError("sin respuesta")
check("manda al flujo de la etiqueta", lambda: enrutar("Hola", lambda t: "envio", _F) == ("envio", "envio:Hola"))
check("limpia espacios, saltos y mayúsculas", lambda: enrutar("Hola", lambda t: "  Factura\\n", _F) == ("factura", "factura:Hola"))
check("etiqueta inventada: humano", lambda: enrutar("Hola", lambda t: "creo que es una factura", _F) == ("humano", "humano:Hola"))
check("si el modelo falla: humano", lambda: enrutar("Hola", _cae, _F) == ("humano", "humano:Hola"))
check("si el modelo devuelve None: humano", lambda: enrutar("Hola", lambda t: None, _F)[0] == "humano")
def _una_vez():
    veces = []
    enrutar("Hola", lambda t: veces.append(t) or "envio", _F)
    return veces == ["Hola"]
check("llama al modelo una sola vez, con el texto original", _una_vez)
def _flujo_roto():
    def roto(t):
        raise KeyError("base de datos")
    try:
        enrutar("Hola", lambda t: "envio", {**_F, "envio": roto})
    except KeyError:
        return True
    return False
check("un error del flujo no se esconde", _flujo_roto)
`),
  'ai-17': py(`
check("8 mil millones a 4 bits: 4.8", lambda: memoria_gb(8, 4) == 4.8)
check("8 mil millones a 16 bits: 19.2", lambda: memoria_gb(8, 16) == 19.2)
check("redondea a un decimal", lambda: memoria_gb(3.8, 4) == 2.3)
check("elige la de más bits que cabe", lambda: mejor_version(8, 24) == 16 and mejor_version(8, 12) == 8 and mejor_version(8, 6) == 4)
check("si cabe justo, vale", lambda: mejor_version(8, 4.8) == 4)
check("si no cabe ninguna, None", lambda: mejor_version(70, 8) is None)
`),
  'ai-18': py(`
_B = {"p1": ["a", "b", "c", "d"], "p2": ["x", "y", "z", "b"], "p3": []}
_C = [{"pregunta": "p1", "esperado": "c"}, {"pregunta": "p2", "esperado": "b"}, {"pregunta": "p3", "esperado": "a"}]
_b = lambda p: _B[p]
check("cuenta los que llegan entre los 3 primeros", lambda: medir(_C, _b) == (0.33, ["p2", "p3"]))
check("respeta k", lambda: medir(_C, _b, k=4) == (0.67, ["p3"]) and medir(_C, _b, k=1)[0] == 0)
check("todo bien: 1.0 y sin fallos", lambda: medir(_C[:1], _b) == (1.0, []))
check("sin casos: 0.0 y lista vacía", lambda: medir([], _b) == (0.0, []))
check("si buscar falla, cuenta como fallo y sigue", lambda: medir([{"pregunta": "no existe", "esperado": "a"}, _C[0]], _b) == (0.5, ["no existe"]))
`),
};
