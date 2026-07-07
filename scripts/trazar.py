# Ejecuta ejemplos de las lecciones (código nuestro, no de estudiantes) y anota cada paso: qué línea va a correr,
# qué hay en memoria y qué se ha impreso. Entrada: {id: codigo} en JSON. Salida: {id: [pasos]}.
import io, json, sys, contextlib


def trazar(codigo):
    pasos, salida = [], io.StringIO()
    lineas = codigo.split('\n')

    def memoria(marco):
        return [[k, repr(v)[:60]] for k, v in marco.f_locals.items() if not k.startswith('__') and not callable(v) and k != '.0']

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
    pasos.append({'l': None, 'm': [[k, repr(v)[:60]] for k, v in espacio.items() if not k.startswith('__') and not callable(v)], 's': salida.getvalue()})
    return pasos


if __name__ == '__main__':
    entrada = json.loads(sys.stdin.buffer.read().decode('utf-8'))
    sys.stdout.buffer.write(json.dumps({k: trazar(v) for k, v in entrada.items()}, ensure_ascii=False).encode('utf-8'))
