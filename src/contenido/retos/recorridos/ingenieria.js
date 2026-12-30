// El recorrido "Mira → Entiende → Practica guiado" de Ingeniería de Software (md-1 a md-9).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.

module.exports = {
  'md-1': {
    corto: 'La implicación, fila a fila',
    min: 7,
    ejemplos: ['implica(True, False)', 'implica(False, False)', 'tabla()'],
    video: [
      {
        titulo: 'La idea: una promesa',
        codigo: `"Si llueve, llevo paraguas"

llueve y lo llevo          → cumplí
llueve y no lo llevo       → NO cumplí
no llueve y lo llevo       → cumplí
no llueve y no lo llevo    → cumplí`,
        subtitulos: [
          'Una implicación es una promesa con un "si".',
          'Solo hablaba de los días de lluvia. Los demás, haga lo que haga, no he mentido.',
          'De cuatro casos, solo uno la rompe.',
        ],
      },
      {
        titulo: 'Lo mismo, sin la palabra "si"',
        codigo: `Si llueve, llevo paraguas

o bien NO llueve
o bien llevo paraguas

p → q   dice lo mismo que   (no p) o q`,
        subtitulos: [
          'Mira la promesa de otra forma: o no llueve, o llevo paraguas.',
          'Si pasa cualquiera de las dos cosas, la cumplí.',
          'Python no tiene la flecha, pero sí tiene not y or.',
        ],
      },
      {
        titulo: 'Todas las filas con dos bucles',
        codigo: `for luz in ("encendida", "apagada"):
    for puerta in ("abierta", "cerrada"):
        print(luz, puerta)

encendida abierta
encendida cerrada
apagada   abierta
apagada   cerrada`,
        subtitulos: [
          'Un bucle dentro de otro da todas las parejas.',
          'El de fuera cambia despacio y el de dentro cambia rápido.',
          'Dos opciones por dos opciones: cuatro filas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: esto es "p y q"
llueve and paraguas
# un día de sol sin paraguas daría False

# La promesa solo se rompe aquí:
# llueve = True,  paraguas = False`,
        subtitulos: [
          'El error más común: pensar que si no llueve, la promesa es falsa.',
          'Con "and" exiges que llueva siempre. Eso no lo prometiste.',
          'Si la primera parte es falsa, la implicación es verdadera.',
        ],
      },
    ],
    traza: {
      codigo: `filas = []
for luz in (True, False):
    for puerta in (True, False):
        filas.append((luz, puerta, luz or puerta))
print(filas)`,
      notas: {
        1: 'Aquí se guardarán las filas.',
        2: 'El bucle de fuera: primero True, después False.',
        3: 'El de dentro da una vuelta completa por cada valor de fuera.',
        4: 'Guarda los dos valores y el resultado, juntos en una tupla.',
        5: 'Las cuatro filas, en orden.',
        fin: 'Es la tabla de "o": solo es falsa en la última fila.',
      },
    },
    quiz: {
      pregunta: 'En esa tabla de "o", ¿en cuántas filas sale True?',
      expr: 'sum(1 for f in filas if f[2])',
      opciones: ['1', '2', '3'],
      correcta: 2,
      porque: ['Eso pasaría con "y": las dos a la vez.', 'Cuenta otra vez: basta con que una sea verdadera.', 'Eso es: solo falla cuando las dos son falsas.'],
    },
    guiado: {
      enunciado: 'Completa **o_exclusivo(p, q)**, que es True si se cumple una de las dos pero no ambas, y su tabla.',
      codigo: `def o_exclusivo(p, q):
    return p ___ q

filas = []
for p in (True, False):
    ___ q in (True, False):
        filas.___((p, q, o_exclusivo(p, q)))`,
      huecos: [
        { ok: ['!=', '^'], pista: 'Es True cuando los dos valores son distintos.' },
        { ok: ['for'], pista: 'Hace falta un segundo bucle, dentro del primero.' },
        { ok: ['append'], pista: 'Añade un elemento al final de la lista.' },
      ],
      comprueba: '[f[2] for f in filas] == [False, True, True, False]',
    },
  },

  'md-2': {
    corto: 'Comparar dos fórmulas',
    min: 8,
    ejemplos: ['equivalentes(lambda p, q: not (p or q), lambda p, q: not p and not q, 2)', 'equivalentes(lambda p: p, lambda p: not p, 1)'],
    video: [
      {
        titulo: 'La idea: dos recetas, el mismo plato',
        codigo: `"No vino ni Ana ni Beto"
"No vino Ana y no vino Beto"

"No vinieron los dos"
"Faltó Ana, o faltó Beto, o los dos"`,
        subtitulos: [
          'Dos frases con palabras distintas pueden decir lo mismo.',
          'En código pasa igual: dos condiciones distintas, el mismo resultado.',
          'Para estar seguro hay que mirar todos los casos.',
        ],
      },
      {
        titulo: 'Todas las combinaciones con product',
        codigo: `from itertools import product

for caso in product(["cara", "sello"], repeat=2):
    print(caso)

('cara', 'cara')
('cara', 'sello')
('sello', 'cara')
('sello', 'sello')`,
        subtitulos: [
          'product hace el trabajo de los bucles anidados.',
          'repeat dice cuántas monedas lanzas. Con 3 salen 8 casos.',
          'Cada moneda nueva duplica los casos.',
        ],
      },
      {
        titulo: 'El asterisco reparte',
        codigo: `suma = lambda a, b: a + b     # una función en una línea

pareja = (3, 4)
suma(*pareja)     # como escribir suma(3, 4)`,
        subtitulos: [
          'lambda crea una función corta. Aquí recibe a y b, y devuelve la suma.',
          'Una función se puede guardar en una variable o pasar a otra función.',
          'El asterisco abre la tupla y reparte sus valores.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `for caso in casos:
    if a(caso) == b(caso):
        return True      # Mal: solo miró el primero

# Bien: para decir "sí" hay que llegar al final
for caso in casos:
    if a(caso) != b(caso):
        return False
return True`,
        subtitulos: [
          'El error más común: decir que sí en el primer caso que coincide.',
          'Un caso que falla basta para decir que no.',
          'Para decir que sí, tienen que coincidir todos.',
        ],
      },
    ],
    traza: {
      codigo: `from itertools import product
iguales = True
for a, b in product([1, 2], repeat=2):
    if a + b != a * b:
        iguales = False
print(iguales)`,
      notas: {
        1: 'Trae la herramienta que da todas las combinaciones.',
        2: 'De momento no ha fallado ninguna.',
        3: 'Coge la siguiente pareja: (1,1), (1,2), (2,1) y (2,2).',
        4: 'Compara los dos cálculos.',
        5: 'Un caso distinto basta: ya no son iguales.',
        6: 'La respuesta final.',
        fin: 'Con 2 y 2 coinciden (4 y 4), pero con 1 y 1 no.',
      },
    },
    quiz: {
      pregunta: '¿Cuántas combinaciones da product([True, False], repeat=4)?',
      expr: 'len(list(product([True, False], repeat=4)))',
      opciones: ['8', '16', '4'],
      correcta: 1,
      porque: ['Eso es con 3 valores.', 'Eso es: 2 · 2 · 2 · 2.', 'Cuatro es el número de valores, no de filas.'],
    },
    guiado: {
      enunciado: 'Completa **siempre_cierta(f, n)**: dice si una fórmula de n letras es una tautología.',
      codigo: `from itertools import product

def siempre_cierta(f, n):
    for valores in product([True, False], ___=n):
        if not f(___valores):
            return ___
    return True`,
      huecos: [
        { ok: ['repeat'], pista: 'Cuántas letras se combinan.' },
        { ok: ['*'], pista: 'Reparte la tupla en argumentos.' },
        { ok: ['False'], pista: 'Una fila que falla ya basta.' },
      ],
      comprueba: 'siempre_cierta(lambda p: p or not p, 1) and not siempre_cierta(lambda p, q: p or q, 2)',
    },
  },

  'md-3': {
    corto: 'Conjuntos por dentro',
    min: 9,
    ejemplos: ['union([3, 1, 3], [1, 2])', 'diferencia([1, 2, 2, 3], [3])', 'producto([1, 2], ["a", "b"])'],
    video: [
      {
        titulo: 'La idea: dos listas de invitados',
        codigo: `Tu lista:       Ana, Beto, Ana
La de tu hermana:  Beto, Caro

Juntas (unión):         Ana, Beto, Caro
En las dos (intersección):  Beto
Solo en la tuya (diferencia): Ana`,
        subtitulos: [
          'En un conjunto nadie se invita dos veces.',
          'La unión junta, la intersección deja lo común.',
          'La diferencia quita de la tuya lo que está en la otra.',
        ],
      },
      {
        titulo: 'Quitar repetidos',
        codigo: `sellos = ["sol", "luna", "sol"]
album = []

"sol"   → no está en el álbum: se pega
"luna"  → no está: se pega
"sol"   → ya está: se deja

album = ["sol", "luna"]`,
        subtitulos: [
          'Piensa en un álbum: solo pegas el sello que te falta.',
          'Antes de guardar, pregunta si ya está.',
          'El orden queda como fueron apareciendo.',
        ],
      },
      {
        titulo: 'Filtrar en una línea',
        codigo: `mercado = ["pan", "queso", "miel"]
nevera = ["queso"]

[x for x in mercado if x in nevera]
# ['queso']

[x for x in mercado if x not in nevera]
# ['pan', 'miel']`,
        subtitulos: [
          'Se lee: cada x del mercado, si está en la nevera.',
          'Con not in te quedas con lo que falta.',
          'La lista original no cambia: se crea otra.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: cambia la lista de quien te llamó
def juntar(a, b):
    for x in b:
        a.append(x)
    return a

# Bien: empieza con una copia
def juntar(a, b):
    nueva = list(a)
    ...`,
        subtitulos: [
          'El error más común: añadir cosas a la lista que te pasaron.',
          'Quien te llamó se la encuentra cambiada, sin saber por qué.',
          'Crea siempre una lista nueva.',
        ],
      },
    ],
    traza: {
      codigo: `sellos = ["sol", "luna", "sol"]
regalados = ["luna", "mar"]
quedan = []
for s in sellos:
    if s not in regalados:
        quedan.append(s)
print(quedan)`,
      notas: {
        1: 'Tres sellos, uno repetido.',
        2: 'Los que vas a regalar.',
        3: 'Aquí irán los que te quedas.',
        4: 'Coge el siguiente sello.',
        5: '¿No está entre los regalados?',
        6: 'No está, así que te lo quedas.',
        7: 'Los que quedan.',
        fin: 'Salió "sol" dos veces: filtrar no quita los repetidos.',
      },
    },
    quiz: {
      pregunta: '¿Cuántos sellos hay en quedan?',
      expr: 'len(quedan)',
      opciones: ['3', '2', '1'],
      correcta: 1,
      porque: ['La luna se fue con los regalados.', 'Eso es: el sol dos veces. Quitar repetidos es otro paso.', 'Sería 1 si también quitaras los repetidos.'],
    },
    guiado: {
      enunciado: 'Completa **solo_en_uno(a, b)**: lo que está en una de las listas, pero no en las dos.',
      codigo: `def solo_en_uno(a, b):
    de_a = [x for x in a if x ___ b]
    de_b = [x ___ x in b if x not in a]
    return de_a ___ de_b`,
      huecos: [
        { ok: ['not in'], pista: 'Dos palabras: pregunta si algo falta.' },
        { ok: ['for'], pista: 'Recorre los elementos de b.' },
        { ok: ['+'], pista: 'Junta dos listas en una nueva.' },
      ],
      comprueba: 'solo_en_uno([1, 2, 3], [3, 4]) == [1, 2, 4]',
    },
  },

  'md-4': {
    corto: 'Propiedades de una relación',
    min: 9,
    ejemplos: ['es_simetrica({(1, 2), (2, 1)})', 'es_transitiva({(1, 2), (2, 1)})', 'es_equivalencia({1, 2}, {(1, 1), (2, 2)})'],
    video: [
      {
        titulo: 'La idea: flechas entre personas',
        codigo: `sigue_a = {
    ("Ana", "Beto"),
    ("Beto", "Ana"),
    ("Ana", "Caro"),
}

("Caro", "Ana") in sigue_a    # False`,
        subtitulos: [
          'Cada pareja es una flecha: la primera persona sigue a la segunda.',
          'Que Ana siga a Caro no hace que Caro siga a Ana.',
          'Preguntar si una flecha existe es usar in.',
        ],
      },
      {
        titulo: 'Las tres preguntas',
        codigo: `Reflexiva:   ¿cada uno tiene flecha a sí mismo?
             x → x

Simétrica:   si hay ida, ¿hay vuelta?
             x → y   y también   y → x

Transitiva:  si hay dos pasos, ¿hay atajo?
             x → y → z   y también   x → z`,
        subtitulos: [
          'Reflexiva: todos se incluyen a sí mismos.',
          'Simétrica: ninguna flecha es de un solo sentido.',
          'Transitiva: si llegas en dos pasos, también llegas en uno.',
        ],
      },
      {
        titulo: 'all: que cumplan todos',
        codigo: `notas = [4, 5, 3]
all(n >= 3 for n in notas)     # True

all(n >= 4 for n in notas)     # False: falla el 3

all(n >= 4 for n in [])        # True: no falla nadie`,
        subtitulos: [
          'all da True si todos cumplen la condición.',
          'En cuanto uno falla, da False y deja de mirar.',
          'Con una lista vacía da True. Nadie rompió la regla.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `r = {(1, 2), (2, 1)}

1 → 2 → 1    dos pasos que vuelven al inicio
¿está (1, 1)?  No

r NO es transitiva`,
        subtitulos: [
          'El error más común: olvidar los pasos que van y vuelven.',
          'De 1 a 2 y de 2 a 1 son dos pasos. El atajo es de 1 a 1.',
          'No supongas que x y z son distintos: compruébalo todo.',
        ],
      },
    ],
    traza: {
      codigo: `vuelos = [("Cali", "Bogotá"), ("Bogotá", "Lima")]
for sale, escala in vuelos:
    for desde, llega in vuelos:
        if escala == desde:
            print(sale, "→", llega)
print(("Cali", "Lima") in vuelos)`,
      notas: {
        1: 'Dos vuelos directos.',
        2: 'Coge un primer vuelo.',
        3: 'Y lo prueba con todos los vuelos como segundo.',
        4: '¿El segundo sale de donde llegó el primero?',
        5: 'Encajan: es un viaje con escala.',
        6: '¿Hay vuelo directo?',
        fin: 'Se llega de Cali a Lima con escala, pero no hay vuelo directo.',
      },
    },
    quiz: {
      pregunta: '¿Qué da all(x > 100 for x in [])?',
      expr: 'all(x > 100 for x in [])',
      opciones: ['False', 'True', 'None'],
      correcta: 1,
      porque: ['Para dar False alguien tendría que fallar, y no hay nadie.', 'Eso es: ningún elemento rompe la regla.', 'all siempre da True o False.'],
    },
    guiado: {
      enunciado: 'Completa **sin_ida_y_vuelta(r)**: True si ninguna pareja de personas distintas va en los dos sentidos.',
      codigo: `def sin_ida_y_vuelta(r):
    for x, ___ in r:
        if x != y and (y, ___) in r:
            return ___
    return True`,
      huecos: [
        { ok: ['y'], pista: 'El segundo elemento de la pareja.' },
        { ok: ['x'], pista: 'La flecha de vuelta termina donde empezó la otra.' },
        { ok: ['False'], pista: 'Has encontrado un caso que rompe la regla.' },
      ],
      comprueba: 'sin_ida_y_vuelta({(1, 2), (1, 1)}) and not sin_ida_y_vuelta({(1, 2), (2, 1)})',
    },
  },

  'md-5': {
    corto: 'Tipos de función',
    min: 8,
    ejemplos: ['tipo_de_funcion({"Ana", "Beto"}, {1, 2, 3}, {"Ana": 1, "Beto": 3})', 'tipo_de_funcion({"a", "b"}, {1, 2}, {"a": 1})'],
    video: [
      {
        titulo: 'La idea: repartir llaves',
        codigo: `Huéspedes:  Ana, Beto, Caro
Habitaciones:  101, 102, 103, 104

Ana  → 101
Beto → 103
Caro → 104`,
        subtitulos: [
          'Cada huésped recibe exactamente una habitación. Eso es una función.',
          'Si alguien se queda sin llave, ya no es una función.',
          'Si le das una habitación que no existe, tampoco.',
        ],
      },
      {
        titulo: 'Inyectiva y sobreyectiva',
        codigo: `Inyectiva:      nadie comparte habitación
Sobreyectiva:   no queda ninguna vacía
Biyectiva:      las dos cosas a la vez

Aquí nadie comparte, pero la 102 está vacía:
inyectiva, y no sobreyectiva.`,
        subtitulos: [
          'Inyectiva mira a los huéspedes: ¿alguien comparte?',
          'Sobreyectiva mira las habitaciones: ¿sobra alguna?',
          'Son preguntas distintas. Contesta las dos.',
        ],
      },
      {
        titulo: 'Encontrar repetidos con set',
        codigo: `colores = ["rojo", "azul", "rojo"]

len(colores)         # 3
len(set(colores))    # 2   ← hay repetidos

{1, 2} <= {1, 2, 3}  # True: todo lo de la izquierda está a la derecha`,
        subtitulos: [
          'set quita los repetidos.',
          'Si después hay menos, algo se repetía.',
          'Con <= preguntas si un conjunto está dentro de otro.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `if no_comparten:
    return "inyectiva"     # Mal: sale de aquí
if no_comparten and se_usan_todas:
    return "biyectiva"     # nunca llega

# Bien: el caso más exigente va primero`,
        subtitulos: [
          'El error más común: preguntar en mal orden.',
          'Una biyectiva también es inyectiva, así que se queda en el primer if.',
          'Pregunta primero por el caso que pide más.',
        ],
      },
    ],
    traza: {
      codigo: `llaves = {"Ana": 101, "Beto": 103, "Caro": 101}
usadas = list(llaves.values())
distintas = set(usadas)
comparten = len(distintas) < len(usadas)
print(comparten, 102 in distintas)`,
      notas: {
        1: 'Quién tiene cada habitación.',
        2: 'Solo las habitaciones: 101, 103 y 101.',
        3: 'Sin repetidos: 101 y 103.',
        4: 'Hay 2 distintas y 3 huéspedes: alguien comparte.',
        5: 'Y la 102 está libre.',
        fin: 'Comparten y sobra una: no es inyectiva ni sobreyectiva.',
      },
    },
    quiz: {
      pregunta: 'En ese hotel, ¿cuántas habitaciones distintas se usan?',
      expr: 'len(distintas)',
      opciones: ['3', '2', '1'],
      correcta: 1,
      porque: ['Tres son los huéspedes.', 'Eso es: la 101 y la 103.', 'La 103 también se usa.'],
    },
    guiado: {
      enunciado: 'Completa **asientos_ok(reservas, asientos)**: True si nadie comparte asiento y todos los asientos existen.',
      codigo: `def asientos_ok(reservas, asientos):
    usados = list(reservas.___())
    nadie_comparte = len(___(usados)) == len(usados)
    existen = set(usados) ___ set(asientos)
    return nadie_comparte and existen`,
      huecos: [
        { ok: ['values'], pista: 'Lo que hay a la derecha en el diccionario.' },
        { ok: ['set'], pista: 'Quita los repetidos.' },
        { ok: ['<='], pista: 'Está dentro de.' },
      ],
      comprueba: 'asientos_ok({"Ana": 1, "Beto": 2}, [1, 2, 3]) and not asientos_ok({"Ana": 1, "Beto": 1}, [1, 2]) and not asientos_ok({"Ana": 9}, [1])',
    },
  },

  'md-6': {
    corto: 'Contar con y sin orden',
    min: 9,
    ejemplos: ['factorial(5)', 'permutaciones(8, 3)', 'combinaciones(8, 3)'],
    video: [
      {
        titulo: 'La idea: ¿importa el orden?',
        codigo: `Podio de Ana, Beto y Caro:
  Ana oro, Beto plata     ≠   Beto oro, Ana plata

Pareja para lavar los platos:
  Ana y Beto              =   Beto y Ana`,
        subtitulos: [
          'En un podio, cambiar el orden cambia el resultado.',
          'En una pareja para lavar platos, da igual quién se nombre primero.',
          'Esa pregunta decide qué fórmula usas.',
        ],
      },
      {
        titulo: 'Con orden: cada vez queda uno menos',
        codigo: `5 libros, 2 huecos en la mesa

primer hueco:   5 opciones
segundo hueco:  4 opciones

5 · 4 = 20 formas`,
        subtitulos: [
          'En el primer hueco cabe cualquiera de los cinco.',
          'Ya usaste uno. Para el segundo quedan cuatro.',
          'Es 5! dividido entre 3!: borras los huecos que no usas.',
        ],
      },
      {
        titulo: 'Sin orden: divide las repeticiones',
        codigo: `Elegir 2 libros de 5 para llevar:

20 formas con orden
cada pareja sale 2 veces  (A,B)  (B,A)

20 / 2 = 10 parejas`,
        subtitulos: [
          'Con orden, cada pareja se cuenta dos veces.',
          'Un grupo de k elementos se cuenta k! veces.',
          'Divide, y queda cada grupo una sola vez.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `10 ** 17 / 1        # 1e+17          decimal
10 ** 17 // 1       # 100000000000000000   entero

(10 ** 17 + 1) / 1  # 1e+17   ← perdió el 1`,
        subtitulos: [
          'El error más común: dividir con la barra simple.',
          'Da un decimal, y con números grandes pierde las últimas cifras.',
          'Si sabes que la división es exacta, usa la doble barra.',
        ],
      },
    ],
    traza: {
      codigo: `formas = 1
for opciones in (5, 4):
    formas *= opciones
parejas = formas // 2
print(formas, parejas)`,
      notas: {
        1: 'Para multiplicar se empieza en 1, no en 0.',
        2: 'Cinco libros para el primer hueco, cuatro para el segundo.',
        3: 'Multiplica lo que llevabas por las opciones nuevas.',
        4: 'Cada pareja salió dos veces: divide entre 2.',
        5: 'Con orden y sin orden.',
        fin: '20 formas de colocarlos, 10 parejas para llevar.',
      },
    },
    quiz: {
      pregunta: 'Si empiezas con formas = 0, ¿qué da 0 * 5 * 4?',
      expr: '0 * 5 * 4',
      opciones: ['20', '0', '9'],
      correcta: 1,
      porque: ['Eso sale empezando en 1.', 'Eso es: por cero, todo es cero. Por eso se empieza en 1.', 'Eso sería sumar.'],
    },
    guiado: {
      enunciado: 'Completa **claves(simbolos, largo)**: cuántas claves hay si los símbolos **se pueden repetir**.',
      codigo: `def claves(simbolos, largo):
    total = ___
    for _ in ___(largo):
        total ___ simbolos
    return total`,
      huecos: [
        { ok: ['1'], pista: 'El número que no cambia nada al multiplicar.' },
        { ok: ['range'], pista: 'Repite tantas veces como posiciones tiene la clave.' },
        { ok: ['*='], pista: 'Multiplica y guarda en la misma variable.' },
      ],
      comprueba: 'claves(10, 4) == 10000 and claves(26, 0) == 1',
    },
  },

  'md-7': {
    corto: 'Caso base y paso',
    min: 9,
    ejemplos: ['primer_fallo(lambda i: i, lambda n: n * (n + 1) // 2, 100)', 'primer_fallo(lambda i: i, lambda n: n * n, 100)', 'paso_correcto(lambda i: i, lambda n: n * (n + 1) // 2, 7)'],
    video: [
      {
        titulo: 'La idea: fichas de dominó',
        codigo: `▮ ▮ ▮ ▮ ▮ ▮ ...

1. Cae la primera.
2. Cada ficha que cae tira a la siguiente.

Entonces caen todas.`,
        subtitulos: [
          'Son infinitas: no puedes mirarlas una por una.',
          'Basta con saber que cae la primera y que cada una tira a la siguiente.',
          'Lo primero es el caso base. Lo segundo, el paso.',
        ],
      },
      {
        titulo: 'Probar encuentra fallos',
        codigo: `"Todos los impares mayores que 1 son primos"

3 sí
5 sí
7 sí
9 = 3 · 3   no

Un solo caso basta para decir: es falso.`,
        subtitulos: [
          'Tres aciertos seguidos parecen convincentes.',
          'El cuarto rompe la frase. Es un contraejemplo.',
          'Si pruebas mil y ninguno falla, solo sabes eso: que esos mil no fallan.',
        ],
      },
      {
        titulo: 'Una función dentro de otra',
        codigo: `def aplicar(cambio, precio):
    return cambio(precio)

doble = lambda x: x * 2
aplicar(doble, 50)       # 100

aplicar(lambda x: x - 5, 50)   # 45`,
        subtitulos: [
          'Una función puede recibir otra función como dato.',
          'lambda crea una función corta en una línea.',
          'Dentro la llamas por el nombre que le pusiste: cambio(precio).',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Frase falsa: "todos los números son mayores que 10"

Paso: si k > 10, entonces k + 1 > 10     ✓ funciona
Base: ¿1 > 10?                            ✗ falla

Sin el caso base, el paso no vale nada.`,
        subtitulos: [
          'El error más común: hacer solo el paso y olvidar el caso base.',
          'Las fichas están bien colocadas, pero nadie tiró la primera.',
          'Las dos piezas, siempre.',
        ],
      },
    ],
    traza: {
      codigo: `ahorro = 0
meta = lambda semana: semana * 10
for semana in range(1, 4):
    ahorro += 10 if semana < 3 else 5
    if ahorro != meta(semana):
        print("Falla en la semana", semana)`,
      notas: {
        1: 'La alcancía está vacía.',
        2: 'La fórmula: 10 por cada semana.',
        3: 'Va por las semanas 1, 2 y 3.',
        4: 'Suma lo de esta semana a lo que ya había. En la tercera solo mete 5.',
        5: 'Compara lo que hay con lo que dice la fórmula.',
        6: 'No coincide: avisa de qué semana es.',
        fin: 'Había 25 y la fórmula decía 30.',
      },
    },
    quiz: {
      pregunta: 'Al terminar, ¿cuánto hay en la alcancía?',
      expr: 'ahorro',
      opciones: ['30', '25', '15'],
      correcta: 1,
      porque: ['Eso dice la fórmula, pero la última semana metió menos.', 'Eso es: 10 + 10 + 5.', 'Falta contar una semana.'],
    },
    guiado: {
      enunciado: 'Completa **primer_dia_sobre(ventas, meta)**: el primer día en que lo vendido en total pasa de la meta, o None.',
      codigo: `def primer_dia_sobre(ventas, meta):
    total = 0
    for dia, venta in enumerate(ventas, start=1):
        total ___ venta
        if total > meta:
            return ___
    return ___`,
      huecos: [
        { ok: ['+='], pista: 'Suma y guarda en la misma variable.' },
        { ok: ['dia'], pista: 'Lo que te piden es el día, no el total.' },
        { ok: ['None'], pista: 'Llegaste al final sin pasar la meta.' },
      ],
      comprueba: 'primer_dia_sobre([5, 5, 5], 9) == 2 and primer_dia_sobre([1], 9) is None',
    },
  },

  'md-8': {
    corto: 'Recorrer un grafo',
    min: 10,
    ejemplos: ['grados(["A", "B", "C"], [("A", "B")])', 'esta_conectado(["A", "B", "C"], [("A", "B")])', 'esta_conectado([1, 2, 3], [(1, 2), (2, 3)])'],
    video: [
      {
        titulo: 'La idea: un chisme en el barrio',
        codigo: `Ana --- Beto --- Caro        Dani --- Eva

Ana se entera.
Se lo cuenta a Beto.
Beto se lo cuenta a Caro.

Dani y Eva nunca se enteran.`,
        subtitulos: [
          'Las personas son vértices y las amistades son aristas.',
          'El chisme pasa de vecino en vecino.',
          'Si alguien no se entera, el grafo no está conectado.',
        ],
      },
      {
        titulo: 'De las parejas a la lista de vecinos',
        codigo: `Parejas: (Ana, Beto)  (Beto, Caro)

1. Una lista vacía para cada persona, también para Dani
2. (Ana, Beto): Beto va a la lista de Ana, y Ana a la de Beto
3. (Beto, Caro): lo mismo

Ana:  Beto
Beto: Ana, Caro
Caro: Beto
Dani: nadie`,
        subtitulos: [
          'Empieza con una lista vacía para cada uno. Si no, los que no conocen a nadie se pierden.',
          'Cada pareja se apunta en dos sitios: en la lista de uno y en la del otro.',
          'El grado es cuántos nombres hay en su lista: Beto tiene 2.',
        ],
      },
      {
        titulo: 'Visitados y pendientes',
        codigo: `ya lo saben:   Ana
por avisar:    Ana

saco a Ana   → aviso a Beto
saco a Beto  → aviso a Caro (Ana ya lo sabe)
saco a Caro  → nadie nuevo

por avisar está vacío: se acabó`,
        subtitulos: [
          'Llevas dos listas: quién lo sabe y a quién le falta contarlo.',
          'Sacas a uno, miras a sus vecinos y apuntas a los nuevos.',
          'Cuando no queda nadie por avisar, terminaste.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Ana --- Beto
  \\     /
   Caro

Ana avisa a Beto, Beto a Caro, Caro a Ana, Ana a Beto...

Pregunta siempre: ¿ya lo sabe?`,
        subtitulos: [
          'El error más común: no apuntar a quién ya visitaste.',
          'En un ciclo, el programa da vueltas para siempre.',
          'Antes de añadir a alguien, mira si ya estaba.',
        ],
      },
    ],
    traza: {
      codigo: `llama_a = {"Ana": ["Beto"], "Beto": ["Ana", "Caro"], "Caro": []}
saben = {"Ana"}
por_avisar = ["Ana"]
while por_avisar:
    quien = por_avisar.pop()
    for otro in llama_a[quien]:
        if otro not in saben:
            saben.add(otro)
            por_avisar.append(otro)
print(len(saben))`,
      notas: {
        1: 'A quién llama cada persona.',
        2: 'Al principio solo lo sabe Ana.',
        3: 'Y Ana todavía no ha avisado a nadie.',
        4: 'Mientras quede alguien por avisar, sigue.',
        5: 'Saca a una persona de la lista.',
        6: 'Mira a cada uno de los que llama.',
        7: '¿Es alguien nuevo?',
        8: 'Lo apunta como enterado.',
        9: 'Y tendrá que avisar a los suyos.',
        10: 'Cuántos se enteraron.',
        fin: 'Los tres. Beto llama a Ana, pero ella ya lo sabía.',
      },
    },
    quiz: {
      pregunta: '¿Cuántas personas se enteraron?',
      expr: 'len(saben)',
      opciones: ['2', '3', '4'],
      correcta: 1,
      porque: ['Caro también: se lo contó Beto.', 'Eso es: Ana, Beto y Caro.', 'Ana no se cuenta dos veces.'],
    },
    guiado: {
      enunciado: 'Completa **alcanzables(enlaces, inicio)**: las páginas a las que se llega desde una, siguiendo enlaces.',
      codigo: `def alcanzables(enlaces, inicio):
    vistas = {inicio}
    pendientes = [inicio]
    ___ pendientes:
        pagina = pendientes.___()
        for destino in enlaces[pagina]:
            if destino ___ vistas:
                vistas.add(destino)
                pendientes.append(destino)
    return vistas`,
      huecos: [
        { ok: ['while'], pista: 'Repite mientras quede algo en la lista.' },
        { ok: ['pop'], pista: 'Saca un elemento de la lista.' },
        { ok: ['not in'], pista: 'Dos palabras: solo las nuevas.' },
      ],
      comprueba: 'alcanzables({"a": ["b"], "b": ["a"], "c": ["a"]}, "a") == {"a", "b"}',
    },
  },

  'md-9': {
    corto: 'Combinar con condiciones',
    min: 8,
    ejemplos: ['son_compatibles(("Ana", "Beto"), [("Beto", "Ana")])', 'grupos_posibles(["Ana", "Beto", "Caro"], 2, [("Beto", "Ana")])'],
    video: [
      {
        titulo: 'La idea: genera todo y descarta',
        codigo: `Frutas para un jugo de 2:  mango, piña, leche

mango + piña
mango + leche
piña + leche     ✗ se corta

Quedan 2.`,
        subtitulos: [
          'Primero escribe todas las parejas posibles.',
          'Después quita las que no cumplen la condición.',
          'Generar y filtrar son dos pasos separados.',
        ],
      },
      {
        titulo: 'combinations: sin orden y sin repetir',
        codigo: `from itertools import combinations

list(combinations(["mango", "piña", "mora"], 2))

[('mango', 'piña'), ('mango', 'mora'), ('piña', 'mora')]`,
        subtitulos: [
          'combinations da cada grupo una sola vez.',
          'Dentro del grupo respeta el orden de tu lista.',
          'Si pides más de los que hay, da una lista vacía.',
        ],
      },
      {
        titulo: 'Contar lo que falta',
        codigo: `Total de jugos de 2 con 5 frutas:  C(5, 2) = 10
Los que sirven:                                  7

Los que se pierden:  10 − 7 = 3`,
        subtitulos: [
          'A veces es más fácil contar al revés.',
          'Todos, menos los que sirven, son los que se pierden.',
          'En Python, math.comb(5, 2) da los 10.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `mezcla = ("leche", "mango", "piña")
prohibida = ("piña", "leche")

prohibida in [mezcla]        # Mal: compara el grupo entero

"piña" in mezcla and "leche" in mezcla   # Bien`,
        subtitulos: [
          'El error más común: buscar la pareja tal cual, seguida y en ese orden.',
          'En el grupo pueden estar separadas o al revés.',
          'Pregunta por cada una: ¿está la primera? ¿Está la segunda?',
        ],
      },
    ],
    traza: {
      codigo: `from itertools import combinations
frutas = ["mango", "piña", "leche"]
buenos = []
for jugo in combinations(frutas, 2):
    if not ("piña" in jugo and "leche" in jugo):
        buenos.append(jugo)
print(buenos)`,
      notas: {
        1: 'Trae la herramienta que forma grupos.',
        2: 'Los tres ingredientes.',
        3: 'Aquí irán los que sirven.',
        4: 'Coge la siguiente pareja.',
        5: '¿Lleva las dos cosas que no se pueden juntar?',
        6: 'No las lleva: se queda.',
        7: 'Los jugos que sí se pueden hacer.',
        fin: 'De 3 parejas quedan 2.',
      },
    },
    quiz: {
      pregunta: '¿Cuántas parejas se descartaron?',
      expr: 'len(list(combinations(frutas, 2))) - len(buenos)',
      opciones: ['1', '2', '3'],
      correcta: 0,
      porque: ['Eso es: solo piña con leche.', 'Dos son las que quedan.', 'Tres son todas.'],
    },
    guiado: {
      enunciado: 'Completa **parejas_baratas(precios, tope)**: las parejas de productos que juntas no pasan del tope.',
      codigo: `from itertools import combinations

def parejas_baratas(precios, tope):
    buenas = []
    for a, b in ___(precios, ___):
        if precios[a] + precios[b] ___ tope:
            buenas.append((a, b))
    return buenas`,
      huecos: [
        { ok: ['combinations'], pista: 'Grupos sin orden y sin repetir.' },
        { ok: ['2'], pista: 'Cuántos productos lleva cada grupo.' },
        { ok: ['<='], pista: 'El tope también vale.' },
      ],
      comprueba: 'parejas_baratas({"pan": 2, "té": 3, "torta": 9}, 5) == [("pan", "té")]',
    },
  },
};
