// Qué usa de verdad el código del estudiante, para los retos que prohíben algo ("sin sorted", "sin math").
// Mira lo compilado, no el texto: nombrarlo en una cadena o en un comentario no cuenta, y guardarlo en otra
// variable no lo esconde. Una función del estudiante que se llame igual tampoco cuenta.
module.exports = `
import dis as _dis, types as _types
def _usa(*prohibidos):
    def de(c):
        yield from c.co_names
        if any(i.opname in ("BUILD_SET", "SET_ADD", "SET_UPDATE") for i in _dis.get_instructions(c)): yield "set"
        for k in c.co_consts:
            if isinstance(k, _types.CodeType): yield from de(k)
    vistos, suyas = set(), set()
    for nombre, x in list(globals().items()):
        if nombre.startswith("_") or nombre == "check": continue
        modulo = (getattr(x, "__module__", None) or "").strip("_")
        if isinstance(x, _types.FunctionType) and modulo in ("", "main", "builtins", __name__.strip("_")): suyas.add(nombre)
        else: vistos.update((modulo, getattr(x, "__name__", "")))
        for f in [x, *(vars(x).values() if isinstance(x, type) else [])]:
            if isinstance(f, _types.FunctionType) and modulo not in prohibidos: vistos.update(de(f.__code__))
    return any(p in vistos and p not in suyas for p in prohibidos)
`;
