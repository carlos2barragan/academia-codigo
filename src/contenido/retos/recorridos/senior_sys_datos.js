// El recorrido "Mira → Entiende → Practica guiado" de las rutas senior "Diseño de sistemas" (sys-1 a sys-5)
// y "Datos avanzados" (datos-1 a datos-5).
// Cada ejemplo es PARECIDO al reto, nunca su solución. El formato está en FORMATO.md.

// Un banco de juguete, escrito en una sola expresión, para que "Ejecutar" pueda probar datos-4.
const BANCO = `__import__("sqlite3").connect(":memory:").executescript("CREATE TABLE cuentas(id INTEGER PRIMARY KEY, saldo REAL CHECK(saldo >= 0)); INSERT INTO cuentas VALUES (1,100), (2,50);").connection`;

module.exports = {
  'sys-1': {
    corto: 'Hashing consistente',
    min: 14,
    ejemplos: [
      'AnilloHash(["A", "B", "C"]).obtener("usuario:1")',
      '[AnilloHash(["A", "B"]).obtener(k) for k in ["a", "b", "c", "d"]]',
      'AnilloHash(["A"], replicas=5).obtener("foto-7")',
    ],
    video: [
      {
        titulo: 'La idea: repartir sin mudarlo todo',
        codigo: `# 3 taquillas: a cada alumno le toca numero % 3
10 % 3 = 1      11 % 3 = 2      13 % 3 = 1

# compran una taquilla más: ahora % 4
10 % 4 = 2      11 % 4 = 3      13 % 4 = 1

# casi todos tienen que mudarse`,
        subtitulos: [
          'Con "número % cantidad de servidores", al añadir un servidor casi todo cambia de sitio.',
          'En producción eso vacía las cachés de golpe y la base de datos se satura.',
          'Hashing consistente: al añadir un servidor solo se muda una parte pequeña.',
        ],
      },
      {
        titulo: 'El anillo: avanza hasta la siguiente parada',
        codigo: `import bisect

paradas = [10, 40, 75]           # calle redonda, ordenadas
bisect.bisect(paradas, 50)       # 2: la siguiente es la 75
bisect.bisect(paradas, 90)       # 3: ya no hay ninguna
3 % len(paradas)                 # 0: da la vuelta, la 10
bisect.insort(paradas, 60)       # [10, 40, 60, 75]`,
        subtitulos: [
          'Imagina un autobús que da vueltas: subes y vas a la siguiente parada que haya.',
          'bisect.bisect busca muy rápido qué posición viene después de un número.',
          'Si te pasas de la última, % len te devuelve a la primera. Por eso es un anillo.',
          'Una parada nueva solo se queda con la gente que estaba justo antes de ella.',
        ],
      },
      {
        titulo: 'De texto a número, y varias copias',
        codigo: `import hashlib

def numero(texto):
    return int(hashlib.sha256(texto.encode()).hexdigest(), 16)

for i in range(3):
    n = numero(f"kiosco#{i}")     # kiosco#0, #1, #2
    duenos[n] = "kiosco"          # qué hay en esa posición
    bisect.insort(paradas, n)     # entra ya ordenada

# para quitarlo: las mismas cuentas, y
#   del duenos[n]   y   paradas.remove(n)`,
        subtitulos: [
          'hashlib convierte un texto en un número enorme, siempre el mismo.',
          'Cada servidor se apunta muchas veces ("réplicas virtuales"): así el reparto sale parejo.',
          'Un diccionario recuerda de quién es cada posición.',
          'Para buscar una clave: su número, bisect, % len y mirar de quién es esa posición.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `hash("ana")        # mal: cambia cada vez que arrancas Python
numero("ana")      # bien: hashlib da siempre lo mismo

if not paradas:                     # anillo vacío
    raise LookupError("no hay paradas")`,
        subtitulos: [
          'El error más común: usar hash() de Python. Tras reiniciar, las claves cambian de servidor.',
          'Otro: olvidar el % len y salirse de la lista con IndexError.',
          'Sin ningún servidor hay que avisar con un error claro, no fallar de forma rara.',
        ],
      },
    ],
    traza: {
      codigo: `import bisect
puertas = [20, 50, 80]
bisect.insort(puertas, 35)
print(puertas)
i = bisect.bisect(puertas, 60)
print(puertas[i])
j = bisect.bisect(puertas, 95)
print(puertas[j % len(puertas)])`,
      notas: {
        1: 'Trae bisect: herramientas para trabajar con listas ordenadas.',
        2: 'Tres posiciones del anillo, ya ordenadas.',
        3: 'insort mete el 35 en su sitio, sin desordenar la lista.',
        4: 'El 35 quedó entre el 20 y el 50.',
        5: 'Busca qué posición viene después del 60. Mira i en la memoria.',
        6: 'Es la puerta 80: la primera que hay más adelante.',
        7: 'Después del 95 no hay nada: j vale lo mismo que el largo de la lista.',
        8: 'Con % len, ese número vuelve a ser 0: se da la vuelta y sale la 20.',
        fin: 'Fin. Así se busca en un anillo: avanzar y, si se acaba, volver al principio.',
      },
    },
    quiz: {
      pregunta: 'Con esa lista final, ¿qué puerta le toca a alguien que está en el 40?',
      expr: 'puertas[bisect.bisect(puertas, 40) % len(puertas)]',
      opciones: ['35', '50', '80'],
      correcta: 1,
      porque: [
        'La 35 está detrás. En el anillo siempre se avanza, nunca se retrocede.',
        'Eso es: la primera posición después del 40 es la 50.',
        'Antes de la 80 está la 50, que queda más cerca hacia delante.',
      ],
    },
    guiado: {
      enunciado: 'Una **ruleta** reparte platos entre las personas de una mesa redonda. Completa la clase.',
      codigo: `import bisect
import hashlib

def numero(texto):
    return int(hashlib.___(texto.encode()).hexdigest(), 16)

class Ruleta:
    def __init__(self):
        self.copias = 3
        self.sitios = []      # números ordenados
        self.dueno = {}       # número -> persona

    def sentar(self, persona):
        for i in range(self.copias):
            n = numero(f"{persona}#{___}")
            self.dueno[n] = persona
            bisect.___(self.sitios, n)

    def levantar(self, persona):
        for i in range(self.copias):
            n = numero(f"{persona}#{i}")
            del self.dueno[n]
            self.sitios.___(n)

    def a_quien(self, plato):
        if not self.sitios:
            raise ___("no hay nadie")
        i = bisect.bisect(self.sitios, numero(plato)) % ___(self.sitios)
        return self.dueno[self.sitios[i]]`,
      huecos: [
        { ok: ['sha256', 'md5', 'sha1'], pista: 'El nombre de una función de hash de hashlib, como la del video.' },
        { ok: ['i'], pista: 'El número de copia, para que cada una caiga en un sitio distinto.' },
        { ok: ['insort'], pista: 'La función de bisect que mete un número dejando la lista ordenada.' },
        { ok: ['remove'], pista: 'El método de las listas que quita un valor concreto.' },
        { ok: ['LookupError'], pista: 'El error de Python para "no encontré lo que buscas".' },
        { ok: ['len'], pista: 'Cuántos sitios hay: con eso se da la vuelta.' },
      ],
      comprueba: '(lambda r: (r.sentar("Ana"), r.sentar("Beto"), len(r.sitios) == 6 and r.sitios == sorted(r.sitios), r.levantar("Beto"), len(r.sitios) == 3 and r.a_quien("sopa") == "Ana"))(Ruleta()) == (None, None, True, None, True)',
    },
  },
};
