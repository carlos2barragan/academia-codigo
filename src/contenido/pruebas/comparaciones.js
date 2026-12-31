// Both Python runners keep the first 80 characters of a failed assertion.
const comparaciones = `
def _forja_resumen(texto, inicio):
    if len(texto) <= 28:
        return texto
    fragmento = ("..." if inicio else "") + texto[inicio:inicio + 28]
    return fragmento if len(fragmento) <= 28 and inicio + 28 >= len(texto) else fragmento[:25] + "..."

def _forja_fallo(actual, esperado):
    a, e = repr(actual), repr(esperado)
    diferencia = next((i for i, (x, y) in enumerate(zip(a, e)) if x != y), min(len(a), len(e)))
    inicio = max(0, diferencia - 10) if diferencia >= 25 else 0
    raise AssertionError(f"Esperado: {_forja_resumen(e, inicio)} · Obtenido: {_forja_resumen(a, inicio)}")

def _forja_igual(actual, esperado, identidad=False):
    coincide = (actual is esperado) if identidad else (actual == esperado)
    if coincide:
        return True
    _forja_fallo(actual, esperado)

def _forja_cerca(actual, esperado, margen):
    if abs(actual - esperado) < margen:
        return True
    _forja_fallo(actual, esperado)
`;

module.exports = (code, lang = 'python') => ({ lang, code: comparaciones + code });
