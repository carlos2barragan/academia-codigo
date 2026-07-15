# Ejecuta ejemplos de las lecciones (código nuestro, no de estudiantes) y anota cada paso: qué línea va a correr,
# qué hay en memoria y qué se ha impreso. Entrada: {id: codigo} en JSON. Salida: {id: [pasos]}.
import io, json, re, sys, types, contextlib


def valor(v):
    # El mismo texto en cualquier equipo y ejecución: conjuntos ordenados y sin direcciones de memoria.
    if isinstance(v, (set, frozenset)) and v:
        dentro = '{' + ', '.join(sorted(valor(x) for x in v)) + '}'
        return dentro if isinstance(v, set) else f'frozenset({dentro})'
    return re.sub(r' at 0x[0-9A-Fa-f]+', '', repr(v))


def visible(nombre, v):
    return not nombre.startswith('__') and nombre != '.0' and not callable(v) and not isinstance(v, types.ModuleType)


def trazar(codigo):
    pasos, salida = [], io.StringIO()
    lineas = codigo.split('\n')

    def memoria(marco):
        return [[k, valor(v)[:60]] for k, v in marco.f_locals.items() if visible(k, v)]

    def rastro(marco, evento, arg):
        if marco.f_code.co_filename != 'ejemplo.py':
            return None
        if evento == 'line' and not lineas[marco.f_lineno - 1].lstrip().startswith(('def ', 'class ')):
            pasos.append({'l': marco.f_lineno, 'm': memoria(marco), 's': salida.getvalue()})
            if len(pasos) > 80:
                raise RuntimeError('ejemplo demasiado largo')
        return rastro

    espacio = {'__name__': '__main__'}
    with contextlib.redirect_stdout(salida):
        sys.settrace(rastro)
        try:
            exec(compile(codigo, 'ejemplo.py', 'exec'), espacio)
        finally:
            sys.settrace(None)
    pasos.append({'l': None, 'm': [[k, valor(v)[:60]] for k, v in espacio.items() if visible(k, v)], 's': salida.getvalue()})
    return pasos


if __name__ == '__main__':
    entrada = json.loads(sys.stdin.buffer.read().decode('utf-8'))
    sys.stdout.buffer.write(json.dumps({k: trazar(v) for k, v in entrada.items()}, ensure_ascii=False).encode('utf-8'))
