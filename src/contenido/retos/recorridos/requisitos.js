// El recorrido "Mira → Entiende → Practica guiado" de Requisitos y diseño (rd-1 a rd-8).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.

module.exports = {
  'rd-1': {
    corto: 'Requisitos con números',
    min: 8,
    ejemplos: ['vagas("Debe ser Rápido, y fácil.", ["fácil", "rápido", "moderno"])', 'cumple([200, 300, 900, 400], 800, 75)', 'caida_permitida(99, 30)'],
    video: [
      {
        titulo: 'La idea: una frase que se pueda medir',
        codigo: `"Tráeme un café caliente"

¿Caliente cuánto?

"Tráeme un café a 60 grados o más"
   → un termómetro dice sí o no`,
        subtitulos: [
          'Cada persona entiende "caliente" a su manera.',
          'Con un número, un termómetro decide y nadie discute.',
          'Un buen requisito se puede comprobar así.',
        ],
      },
      {
        titulo: 'Contar, no promediar',
        codigo: `grados:  70  70  70  70  20

promedio = 60       parece bien
pero un café llegó frío

cumplen 4 de 5  =  80 %`,
        subtitulos: [
          'El promedio mezcla los buenos con los malos.',
          'Mejor cuenta cuántos cumplen, uno por uno.',
          'Después compara ese porcentaje con el que se pidió.',
        ],
      },
      {
        titulo: 'Lo que falta para 100',
        codigo: `Una tienda abre el 90 % de los días.

cerrada = 100 - 90 = 10 %
en 30 días:  30 · 10 / 100 = 3 días`,
        subtitulos: [
          'Si algo funciona el 90 %, falla el 10 % que falta.',
          'Aplica ese trozo al tiempo total.',
          'Con minutos es igual: primero pasa los días a minutos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `texto = "salida del bus"

"sal" in texto            True    ← mal
"sal" in ["salida", "del", "bus"]   False

"bus," no es igual que "bus"`,
        subtitulos: [
          'El error más común: buscar un trozo dentro del texto.',
          'Separa el texto en palabras y busca la palabra entera.',
          'Antes, cambia las comas y los puntos por espacios.',
        ],
      },
    ],
    traza: {
      codigo: `aviso = "SOPA,arroz,pan"
bajo = aviso.lower()
limpio = bajo.replace(",", " ")
menu = limpio.split()
print(menu)
print("pan" in menu, "so" in menu)`,
      notas: {
        1: 'Un texto con mayúsculas y comas pegadas.',
        2: 'Todo a minúsculas: así SOPA y sopa son iguales.',
        3: 'Cambia cada coma por un espacio. Si hubiera más signos, habría que cambiarlos todos.',
        4: 'split() corta por los espacios, aunque haya varios seguidos.',
        5: 'Quedan las palabras limpias.',
        6: 'pan está entera. "so" es solo un trozo de sopa: no cuenta.',
        fin: 'Minúsculas, limpiar, cortar y preguntar.',
      },
    },
    quiz: {
      pregunta: 'Se pide "el 90 % tarda 2 segundos o menos". Los tiempos son 1, 1, 2, 2 y 5. ¿Cumple?',
      opciones: ['Sí, el promedio es 2,2', 'No, cumplen 4 de 5: el 80 %', 'Sí, porque solo falla uno'],
      correcta: 1,
      porque: ['El promedio no es lo que se pidió. Y además pasa de 2.', 'Eso es: los dos de 2 segundos cuentan, y aun así no llega al 90 %.', 'Uno de cinco es el 20 %, y solo se permite el 10 %.'],
    },
    guiado: {
      enunciado: 'Completa **porcentaje_de_lluvia(litros)**: de cada 100 días, en cuántos llovió algo. Multiplica antes de dividir, para no arrastrar decimales.',
      codigo: `def porcentaje_de_lluvia(litros):
    con_lluvia = 0
    for cantidad in litros:
        if cantidad ___ 0:
            con_lluvia += ___
    return con_lluvia * 100 / ___(litros)`,
      huecos: [
        { ok: ['>', '!='], pista: 'Llovió si hubo más de cero litros.' },
        { ok: ['1'], pista: 'Cuenta un día más.' },
        { ok: ['len'], pista: 'Cuántos días hay en total.' },
      ],
      comprueba: 'porcentaje_de_lluvia([0, 5, 12, 0]) == 50 and porcentaje_de_lluvia([3]) == 100',
    },
  },

  'rd-2': {
    corto: 'Recorrer un caso de uso',
    min: 10,
    ejemplos: ['recorrer({"antes": [], "pasos": ["Entra", "Paga"], "alternos": {"sin dinero": (2, ["Avisa"], 2)}}, [], ["sin dinero"])', 'sin_probar({"antes": [], "pasos": ["Entra", "Paga"], "alternos": {"sin dinero": (2, ["Avisa"], 2)}}, [([], [])])'],
    video: [
      {
        titulo: 'La idea: una historia con desvíos',
        codigo: `Preparar arepas
  1. Amasa
  2. Asa
  3. Sirve

  2a. Se quema: tírala. Vuelve al 1.`,
        subtitulos: [
          'El flujo principal cuenta el día en que todo sale bien.',
          'El 2a cuenta qué pasa si algo se tuerce en el paso 2.',
          'Y dice adónde se vuelve. Eso no puede faltar.',
        ],
      },
      {
        titulo: 'Síguelo con el dedo',
        codigo: `se quema una vez:

1 Amasa
2 Asa          ← se quema
    Tírala
1 Amasa        ← vuelve
2 Asa
3 Sirve`,
        subtitulos: [
          'El paso ocurre, y después el desvío.',
          'Tras volver, la historia sigue desde ahí.',
          'Amasar sale dos veces, porque se hizo dos veces.',
        ],
      },
      {
        titulo: 'Gastar lo que ocurre',
        codigo: `problemas = ["se quema"]

paso 2: ¿"se quema"?  sí  →  táchalo
problemas = []

paso 2 otra vez: no queda nada → sigue`,
        subtitulos: [
          'Cada problema de la lista pasa una sola vez.',
          'Táchalo al usarlo, en una copia de la lista.',
          'Si no lo tachas, darás vueltas para siempre.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Prueba: ["se va la luz", "se quema"]

1 Amasa   ← se va la luz: termina

"se quema" estaba en la lista,
pero nunca llegó a ocurrir`,
        subtitulos: [
          'El error más común: creer que probaste algo por escribirlo.',
          'La historia terminó antes de llegar al paso 2.',
          'Solo cuenta lo que ocurrió de verdad al recorrerla.',
        ],
      },
    ],
    traza: {
      codigo: `estaciones = ["Norte", "Centro", "Sur"]
desvios = [2]
n = 1
while n <= len(estaciones):
    print(estaciones[n - 1])
    if n in desvios:
        desvios.remove(n)
        n = 1
    else:
        n += 1`,
      notas: {
        1: 'Tres paradas de un bus.',
        2: 'En la parada 2 hay un desvío, una sola vez.',
        3: 'Empieza en la parada 1.',
        4: 'Sigue mientras queden paradas.',
        5: 'La parada 1 está en la posición 0 de la lista: por eso n - 1.',
        6: '¿Hay desvío aquí?',
        7: 'Lo gasta, para no repetirlo.',
        8: 'Vuelve a la parada 1. Un for no podría hacerlo.',
        10: 'Sin desvío, avanza a la siguiente.',
        fin: 'Norte y Centro salen dos veces. El desvío ya está gastado.',
      },
    },
    quiz: {
      pregunta: 'Un caso tiene los alternativos 2a y 3a. En la única prueba ocurre 2a, que termina la historia. ¿Qué falta probar?',
      opciones: ['Nada', '3a, y también el camino en que todo va bien', 'Solo el paso 1'],
      correcta: 1,
      porque: ['La historia acabó en el 2: el 3 ni se vio.', 'Eso es: nadie llegó al paso 3.', 'El paso 1 sí ocurrió.'],
    },
    guiado: {
      enunciado: 'Completa **subir(pisos, averias)**: un ascensor sube desde el piso 1. Si hay una avería en un piso, vuelve al 1 y la avería queda arreglada.',
      codigo: `def subir(pisos, averias):
    quedan = ___(averias)
    visto, piso = [], 1
    ___ piso <= pisos:
        visto.append(piso)
        if piso in quedan:
            quedan.___(piso)
            piso = 1
        else:
            piso += 1
    return visto`,
      huecos: [
        { ok: ['list', 'sorted'], pista: 'Una copia, para no cambiar la lista que te dan.' },
        { ok: ['while'], pista: 'El bucle que te deja volver atrás.' },
        { ok: ['remove'], pista: 'Quita un elemento por su valor.' },
      ],
      comprueba: 'subir(3, [2]) == [1, 2, 1, 2, 3] and subir(2, []) == [1, 2]',
    },
  },

  'rd-3': {
    corto: 'De UML a Python',
    min: 11,
    ejemplos: ['TarifaEstudiante().aplicar(40000)', 'Viaje("Tunja", 40000, 3).libres()', 'Viaje("Tunja", 40000, 3).vender("Ana", 2, TarifaEstudiante()).valor'],
    video: [
      {
        titulo: 'La idea: cada signo es una línea de código',
        codigo: `┌──────────────────┐
│ Hucha            │   class Hucha:
│ + dueño: str     │   self.dueño
│ - monedas: list  │   self._monedas
│ + total(): int   │   def total(self):
└──────────────────┘`,
        subtitulos: [
          'La caja es una clase, y cada renglón, algo que escribir.',
          'El + se ve desde fuera. El - es de uso interno.',
          'En Python, lo interno empieza por un guion bajo.',
        ],
      },
      {
        titulo: 'Rombo lleno: las partes viven dentro',
        codigo: `Album ◆──── * Pagina

class Album:
    def __init__(self):
        self._paginas = []`,
        subtitulos: [
          'El rombo está en el lado del todo.',
          'El asterisco son varias: en código, una lista.',
          'Se crea en __init__, para que cada álbum tenga la suya.',
        ],
      },
      {
        titulo: 'Triángulo: la hija cambia una parte',
        codigo: `Animal
  △
  ├── Perro     sonido() → "guau"
  └── Gato      sonido() → "miau"

def saludar(animal):
    return animal.sonido()`,
        subtitulos: [
          'Un perro es un animal, así que hereda.',
          'Cada hija responde a su manera a la misma llamada.',
          'saludar no pregunta quién es. Por eso acepta animales nuevos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: hay que tocarlo con cada animal nuevo
if tipo == "perro": ...
elif tipo == "gato": ...

# Bien
animal.sonido()`,
        subtitulos: [
          'El error más común: preguntar de qué tipo es.',
          'Con cada tipo nuevo hay que abrir y cambiar ese código.',
          'Deja que cada objeto haga su propia cuenta.',
        ],
      },
    ],
    traza: {
      codigo: `class Pan:
    def precio(self):
        return 1000
class PanDulce(Pan):
    def precio(self):
        return 1500
class Bolsa:
    def __init__(self):
        self._panes = []
    def meter(self, pan):
        self._panes.append(pan)
    def total(self):
        return sum(p.precio() for p in self._panes)
b = Bolsa()
b.meter(Pan())
b.meter(PanDulce())
print(b.total())`,
      notas: {
        3: 'Un pan normal cuesta 1000.',
        6: 'El dulce contesta otra cosa a la misma pregunta.',
        9: 'Cada bolsa empieza con su propia lista vacía.',
        11: 'Guarda el pan que le dan, sea cual sea.',
        13: 'Pide el precio a cada pan. No pregunta de qué tipo es.',
        14: 'Una bolsa nueva.',
        15: 'Mete un pan normal.',
        16: 'Mete uno dulce.',
        17: '1000 + 1500.',
        fin: 'Si mañana hay pan de queso, Bolsa no cambia.',
      },
    },
    quiz: {
      pregunta: 'En "Curso 1 ◆──── * Clase", ¿qué lleva la clase Curso en Python?',
      opciones: ['Hereda de Clase', 'Una lista de clases, creada en __init__', 'Un solo dato con la clase'],
      correcta: 1,
      porque: ['La herencia es un triángulo, y un curso no es una clase.', 'Eso es: el asterisco junto a Clase dice que hay varias.', 'Sería así si pusiera 1 junto a Clase.'],
    },
    guiado: {
      enunciado: 'Un **Combo** es un **Plato** que cuesta 2000 más. Completa el código.',
      codigo: `class Plato:
    def __init__(self, base):
        self._base = base
    def precio(self):
        return self._base

class Combo(___):
    def ___(self):
        return self.___ + 2000`,
      huecos: [
        { ok: ['Plato'], pista: 'La madre va entre paréntesis.' },
        { ok: ['precio'], pista: 'El mismo nombre que en la madre, para cambiar lo que hace.' },
        { ok: ['_base'], pista: 'El dato privado que guardó la madre.' },
      ],
      comprueba: 'Combo(8000).precio() == 10000 and Plato(8000).precio() == 8000',
    },
  },

  'rd-4': {
    corto: 'Revisar una secuencia',
    min: 10,
    ejemplos: ['columnas([("pide", "Web", "Banco", "cobrar")])', 'primer_error([("pide", "A", "B", "x"), ("pide", "A", "C", "y")])', 'pendientes([("pide", "Web", "Banco", "cobrar")])'],
    video: [
      {
        titulo: 'La idea: una cadena de favores',
        codigo: `Ana  ──▶ Beto    "¿me prestas la bici?"
Beto ──▶ Caro    "¿tienes tú la llave?"

Caro contesta a Beto
Beto contesta a Ana`,
        subtitulos: [
          'Beto no puede contestar a Ana hasta que Caro le conteste.',
          'Contesta primero la última persona a la que preguntaron.',
          'Así funciona un diagrama de secuencia con llamadas que esperan.',
        ],
      },
      {
        titulo: 'Una pila lo recuerda',
        codigo: `Ana → Beto      pila: [Ana→Beto]
Beto → Caro     pila: [Ana→Beto, Beto→Caro]
Caro contesta   pila: [Ana→Beto]
Beto contesta   pila: []`,
        subtitulos: [
          'Cada pregunta se pone encima.',
          'Cada respuesta quita la de encima.',
          'Lo que queda en la pila son preguntas sin contestar.',
        ],
      },
      {
        titulo: '¿A quién le toca?',
        codigo: `pila: [Ana→Beto, Beto→Caro]
                       ▲
             le toca a Caro

pila: []     le toca a Ana, que empezó`,
        subtitulos: [
          'Habla quien recibió la última pregunta.',
          'Puede contestar, o preguntar a otra persona.',
          'Si no hay preguntas abiertas, sigue quien empezó.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Ana → Beto,  Beto → Caro

Caro contesta a Ana     ← mal

Caro tiene el turno, pero
quien le preguntó fue Beto`,
        subtitulos: [
          'El error más común: mirar solo quién habla.',
          'Mira también a quién le contesta.',
          'Tiene que ser quien hizo la última pregunta.',
        ],
      },
    ],
    traza: {
      codigo: `cajas = []
cajas.append(("grande", "mediana"))
cajas.append(("mediana", "pequeña"))
fuera, dentro = cajas[-1]
print(dentro, "está dentro de", fuera)
cajas.pop()
print(cajas[-1][1])
cajas.pop()
print(cajas[-1] if cajas else "nada abierto")`,
      notas: {
        1: 'Una pila vacía.',
        2: 'Abres la caja grande y dentro hay una mediana.',
        3: 'Abres la mediana y dentro hay una pequeña.',
        4: '[-1] es la última: la de encima. Se reparte en dos nombres.',
        5: 'La pequeña está dentro de la mediana.',
        6: 'pop quita la de encima.',
        7: 'Ahora la de encima es la primera pareja. Su segundo dato es mediana.',
        8: 'Quita la última que quedaba.',
        9: 'Con la pila vacía, cajas[-1] daría error. Por eso se pregunta antes.',
        fin: 'append pone, pop quita y [-1] mira sin quitar.',
      },
    },
    quiz: {
      pregunta: 'A pide a B. B pide a C. C responde a B. ¿Quién puede hablar ahora?',
      opciones: ['A', 'B', 'C'],
      correcta: 1,
      porque: ['A sigue esperando a B.', 'Eso es: B todavía debe la respuesta a A.', 'C ya contestó y no debe nada.'],
    },
    guiado: {
      enunciado: 'Completa **profundidad(gestos)**: cuántas cajas llega a haber abiertas a la vez. "abre" pone una y "cierra" quita una.',
      codigo: `def profundidad(gestos):
    abiertas, mayor = [], 0
    for gesto in gestos:
        if gesto == "abre":
            abiertas.___(gesto)
        else:
            abiertas.___()
        mayor = ___(mayor, len(abiertas))
    return mayor`,
      huecos: [
        { ok: ['append'], pista: 'Pone algo encima de la pila.' },
        { ok: ['pop'], pista: 'Quita lo de encima.' },
        { ok: ['max'], pista: 'Quédate con el número más grande visto hasta ahora.' },
      ],
      comprueba: 'profundidad(["abre", "abre", "cierra", "abre", "abre"]) == 3 and profundidad([]) == 0',
    },
  },

  'rd-5': {
    corto: 'Caminos y callejones',
    min: 11,
    ejemplos: ['complejidad([("i", "a"), ("a", "b"), ("a", "f"), ("b", "f")])', 'caminos([("i", "a"), ("a", "b"), ("a", "f"), ("b", "f")], "i", "f")', 'atascados([("i", "a"), ("a", "x"), ("a", "f")], "i", "f")'],
    video: [
      {
        titulo: 'La idea: un laberinto con salida',
        codigo: `entrada → sala
sala → jardín → salida
sala → sótano

¿Cuántas rutas llegan a la salida?
¿Dónde te quedas encerrado?`,
        subtitulos: [
          'Un diagrama de actividades es un laberinto con flechas.',
          'Cada ruta hasta la salida es algo que conviene probar.',
          'Un sitio sin salida es un error del diseño.',
        ],
      },
      {
        titulo: 'Avanzar sin repetir',
        codigo: `entrada
entrada, sala
entrada, sala, jardín
entrada, sala, jardín, salida ✔
entrada, sala, sótano ✘`,
        subtitulos: [
          'Lleva la ruta hecha hasta ahora.',
          'En cada cruce, prueba una puerta y después la otra.',
          'No entres donde ya estuviste, o darás vueltas sin fin.',
        ],
      },
      {
        titulo: '¿Cuántas pruebas bastan?',
        codigo: `flechas - pasos + 2

4 flechas:
  entrada→sala, sala→jardín,
  sala→salida, jardín→salida
4 pasos:
  entrada, sala, jardín, salida

4 - 4 + 2 = 2`,
        subtitulos: [
          'Es la complejidad ciclomática.',
          'Con ese número de pruebas, bien elegidas, pasas por todas las flechas.',
          'Crece con cada decisión que añades.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `sala → baño → sala → salida

Ninguna ruta SIN REPETIR pasa por el baño.
¿Está encerrado? No: vuelve a la sala y sale.`,
        subtitulos: [
          'El error más común: confundir "no está en ninguna ruta" con "no tiene salida".',
          'Para saber si hay salida, empieza desde ese sitio.',
          'Mira hasta dónde se puede llegar desde él.',
        ],
      },
    ],
    traza: {
      codigo: `tuneles = [(1, 2), (2, 3), (3, 1), (2, 4)]
vistos = [1]
por_mirar = [1]
while por_mirar:
    actual = por_mirar.pop()
    for de, a in tuneles:
        if de == actual and a not in vistos:
            vistos.append(a)
            por_mirar.append(a)
print(vistos)`,
      notas: {
        1: 'Túneles de un solo sentido. Del 1 al 2, al 3 y de vuelta al 1.',
        2: 'Sitios a los que ya sabemos llegar.',
        3: 'Sitios que faltan por explorar.',
        4: 'Mientras quede alguno por explorar.',
        5: 'Toma uno.',
        6: 'Mira todos los túneles.',
        7: '¿Sale de aquí y lleva a un sitio nuevo?',
        8: 'Apúntalo como visto.',
        9: 'Y déjalo para explorar después.',
        10: 'Se llega a los cuatro. El círculo no nos atrapó.',
        fin: 'El "not in vistos" es lo que evita dar vueltas para siempre.',
      },
    },
    quiz: {
      pregunta: 'Un diagrama tiene 10 flechas y 9 pasos, con un inicio y un fin. ¿Qué complejidad tiene?',
      opciones: ['1', '3', '19'],
      correcta: 1,
      porque: ['Te faltó sumar 2.', 'Eso es: 10 - 9 + 2.', 'Las flechas y los pasos se restan, no se suman.'],
    },
    guiado: {
      enunciado: 'Completa **subidas(hechos, total)**: todas las formas de subir una escalera con pasos de 1 o de 2 escalones.',
      codigo: `def subidas(hechos, total):
    if sum(hechos) == total:
        ___ [hechos]
    formas = []
    for paso in (1, 2):
        if sum(hechos) + paso ___ total:
            formas += subidas(hechos + [___], total)
    return formas`,
      huecos: [
        { ok: ['return'], pista: 'Llegaste: devuelve esta forma y no sigas.' },
        { ok: ['<='], pista: 'No te pases del último escalón, pero puedes llegar justo.' },
        { ok: ['paso'], pista: 'Una lista nueva, con el paso que acabas de dar.' },
      ],
      comprueba: 'subidas([], 3) == [[1, 1, 1], [1, 2], [2, 1]]',
    },
  },

  'rd-6': {
    corto: 'Estimar con un rango',
    min: 9,
    ejemplos: ['pert(2, 4, 12)', 'rango([(1, 2, 3), (2, 4, 12), (1, 3, 5)])', 'sprints(90, [14, 22, 18, 20])'],
    video: [
      {
        titulo: 'La idea: tres números',
        codigo: `¿Cuánto tardas en llegar al trabajo?

sin tráfico     20 min    optimista
lo normal       30 min    probable
con lluvia      70 min    pesimista`,
        subtitulos: [
          'Un solo número esconde la duda.',
          'Tres números la enseñan.',
          'El pesimista es un mal día, no el fin del mundo.',
        ],
      },
      {
        titulo: 'Juntarlos en uno',
        codigo: `(20 + 4 · 30 + 70) / 6
= 210 / 6
= 35 minutos

sigma = (70 - 20) / 6 = 8,33`,
        subtitulos: [
          'Lo normal cuenta cuatro veces, y los extremos, una.',
          'Sale 35, más que lo normal: el mal día tira hacia arriba.',
          'Sigma dice cuánto se mueve el resultado.',
        ],
      },
      {
        titulo: 'Varias dudas a la vez',
        codigo: `sigma 6  y  sigma 8

sumadas:      14        demasiado
cuadrados:    36 + 64 = 100
raíz:         10        mejor`,
        subtitulos: [
          'Es raro que todo salga mal el mismo día.',
          'Por eso las sigmas no se suman tal cual.',
          'Eleva al cuadrado, suma y saca la raíz.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Caben 4 personas por taxi y sois 9.

9 / 4 = 2,25

round → 2 taxis    alguien se queda
ceil  → 3 taxis    bien`,
        subtitulos: [
          'El error más común: redondear al más cercano.',
          'Un taxi a medias también hay que pagarlo.',
          'Con los sprints es igual: siempre hacia arriba.',
        ],
      },
    ],
    traza: {
      codigo: `import math
dudas = [6, 8]
cuadrados = 0
for d in dudas:
    cuadrados += d ** 2
print(math.sqrt(cuadrados))
goles = [0, 3, 1, 2]
print(goles[-2:])
print(math.ceil(9 / 4))`,
      notas: {
        1: 'math trae la raíz y el redondeo hacia arriba.',
        2: 'Las sigmas de dos tareas.',
        3: 'Aquí se suman los cuadrados.',
        4: 'Una por una.',
        5: '** 2 es "al cuadrado": 36 y después 64.',
        6: 'La raíz de 100 es 10. No 14.',
        7: 'Goles de cuatro partidos.',
        8: '[-2:] son los dos últimos.',
        9: '2,25 sube a 3.',
        fin: 'Cuadrados, raíz y hacia arriba.',
      },
    },
    quiz: {
      pregunta: 'Una tarea tiene optimista 1, probable 3 y pesimista 11. ¿Cuál es su valor esperado?',
      opciones: ['3', '4', '5'],
      correcta: 1,
      porque: ['Ese es el probable. El pesimista también cuenta.', 'Eso es: (1 + 12 + 11) / 6 = 24 / 6.', 'Esa es la media de los tres: el probable cuenta cuatro veces.'],
    },
    guiado: {
      enunciado: 'Completa **cajas(huevos, por_caja)**: cuántas cajas hacen falta, y **diagonal(a, b)**: la raíz de la suma de los cuadrados.',
      codigo: `import math

def cajas(huevos, por_caja):
    return math.___(huevos / por_caja)

def diagonal(a, b):
    return math.___(a ** ___ + b ** 2)`,
      huecos: [
        { ok: ['ceil'], pista: 'Redondea hacia arriba.' },
        { ok: ['sqrt'], pista: 'La raíz cuadrada, en inglés "square root".' },
        { ok: ['2'], pista: 'Al cuadrado.' },
      ],
      comprueba: 'cajas(13, 6) == 3 and cajas(12, 6) == 2 and diagonal(6, 8) == 10',
    },
  },

  'rd-7': {
    corto: 'Qué tarea marca la fecha',
    min: 12,
    ejemplos: ['fechas({"diseño": (3, []), "pagos": (5, ["diseño"])})', 'holguras({"comprar": (2, []), "cocinar": (3, ["comprar"]), "limpiar": (1, []), "mesa": (1, ["limpiar"]), "servir": (1, ["cocinar", "mesa"])})', 'ruta_critica({"diseño": (3, []), "pagos": (5, ["diseño"])})'],
    video: [
      {
        titulo: 'La idea: el más lento marca la hora',
        codigo: `Salir de paseo
  hacer la maleta     40 min
  ducharse            15 min
  salir: cuando las dos estén

a la vez:  40 min, no 55`,
        subtitulos: [
          'Dos personas hacen dos cosas a la vez.',
          'Se sale cuando acaba la última.',
          'Por eso se toma el mayor, no la suma.',
        ],
      },
      {
        titulo: 'La holgura: cuánto puede esperar',
        codigo: `maleta  ████████  acaba en 40
ducha   ███.....  acaba en 15
        y puede acabar en 40

holgura de la ducha = 40 - 15 = 25`,
        subtitulos: [
          'La ducha se puede retrasar 25 minutos sin mover la salida.',
          'La maleta, ni uno. Es crítica.',
          'La ruta crítica son las tareas sin holgura.',
        ],
      },
      {
        titulo: 'Hacia atrás, el menor',
        codigo: `La masa la necesitan dos:
  el pan,   que debe empezar a las 10
  la pizza, que debe empezar a las 8

¿Cuándo tiene que estar la masa?   a las 8`,
        subtitulos: [
          'Para saber lo que puede esperar algo, mira a quién se lo entregas.',
          'Si son varios, manda el que lo necesita antes.',
          'Por eso hacia atrás se toma el menor.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `A → B → C

B tiene 2 días de holgura
A también, y son los mismos 2

Si A gasta los 2, a B no le queda nada.`,
        subtitulos: [
          'El error más común: mirar solo la tarea siguiente.',
          'La holgura se mide hasta el final del proyecto.',
          'Por eso se calcula desde la última hacia atrás.',
        ],
      },
    ],
    traza: {
      codigo: `dura = {"salir": 1, "vestirse": 2, "planchar": 3, "desayunar": 1}
limite = {"salir": 10, "vestirse": 10, "planchar": 10, "desayunar": 10}
enlaces = [("salir", "vestirse"), ("salir", "desayunar"), ("vestirse", "planchar")]
for despues, antes in enlaces:
    tope = limite[despues] - dura[despues]
    limite[antes] = min(limite[antes], tope)
print(limite)
print(sorted(dura, key=dura.get, reverse=True))`,
      notas: {
        1: 'Lo que tarda cada cosa, en horas.',
        2: 'Todo tiene que estar a las 10. De momento, ese es el límite de todas.',
        3: 'Salir necesita estar vestido y desayunado. Vestirse necesita la ropa planchada.',
        4: 'Se empieza por el final: primero lo que cuelga de salir.',
        5: 'Lo que va antes debe acabar cuando esto empiece: su límite menos lo que tarda.',
        6: 'Se baja el límite de lo de antes. min se queda con el más temprano.',
        7: 'Salir empieza a las 9, vestirse a las 7. Por eso la plancha acaba a las 7.',
        8: 'sorted con key ordena por lo que tú digas, y reverse=True, de mayor a menor.',
        fin: 'Si se mirara planchar antes de saber el límite de vestirse, saldría mal: el orden importa.',
      },
    },
    quiz: {
      pregunta: 'La ruta crítica dura 20 días. Pones más gente en una tarea con 5 días de holgura y tarda 3 menos. ¿Cuánto dura ahora el proyecto?',
      opciones: ['17 días', '20 días', '15 días'],
      correcta: 1,
      porque: ['Esa tarea no marcaba el final.', 'Eso es: acortar algo que ya sobraba no adelanta nada.', 'La holgura no se resta del total.'],
    },
    guiado: {
      enunciado: 'Completa **hora_limite(salida, recados)**: a qué hora hay que tener lista una llave que necesitan varios. Cada recado tarda unas horas y todos deben acabar a la hora de salida.',
      codigo: `def hora_limite(salida, recados):
    limite = salida
    for horas in recados:
        limite = ___(limite, salida ___ horas)
    return ___`,
      huecos: [
        { ok: ['min'], pista: 'Manda quien la necesita antes.' },
        { ok: ['-'], pista: 'Para acabar a la hora de salida, hay que empezar antes.' },
        { ok: ['limite'], pista: 'El resultado que fuiste ajustando.' },
      ],
      comprueba: 'hora_limite(18, [2, 5, 1]) == 13 and hora_limite(18, []) == 18',
    },
  },

  'rd-8': {
    corto: 'El plan completo',
    min: 12,
    ejemplos: ['afectados([("RF-1", "CU-1"), ("CU-1", "P-1")], "RF-1")', 'sin_prueba([("RF-1", "P-1")], ["RF-1", "RF-2"])', 'planear([("pagar", 1, 5, ["elegir"]), ("elegir", 1, 3, [])], 8)'],
    video: [
      {
        titulo: 'La idea: tirar del hilo',
        codigo: `Cambia la receta de la salsa

salsa ──▶ pizza ──▶ menú del lunes
      └─▶ pasta ──▶ menú del martes

Hay que revisar las cuatro cosas`,
        subtitulos: [
          'Un cambio no toca solo lo que está al lado.',
          'Sigue cada hilo hasta el final.',
          'Eso es la trazabilidad: saber a qué afecta un cambio.',
        ],
      },
      {
        titulo: 'Llenar una mochila con reglas',
        codigo: `caben 10 kilos

agua     urgente    4 kg   ✔   quedan 6
tienda   urgente    8 kg   no cabe
comida   normal     5 kg   ✔   quedan 1`,
        subtitulos: [
          'Un sprint es una mochila: cabe lo que cabe.',
          'Mete lo más urgente de lo que cabe.',
          'Si lo más urgente no cabe, mira lo siguiente.',
        ],
      },
      {
        titulo: 'Unas cosas esperan a otras',
        codigo: `pintar   urgencia 1   espera a: lijar
lijar    urgencia 2

vuelta 1:  sirve solo lijar
vuelta 2:  ahora sirve pintar`,
        subtitulos: [
          'Pintar es más urgente, pero no puede ir primero.',
          'Al planear lijar, pintar empieza a servir.',
          'Por eso hay que volver a mirar en cada vuelta.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: ordenar una vez y repartir
ordenados = sorted(tareas)

# Bien: en cada vuelta
¿cuáles sirven AHORA?  →  elige una  →  repite`,
        subtitulos: [
          'El error más común: decidir todo el orden al principio.',
          'Lo que se puede hacer cambia con cada elección.',
          'Calcula de nuevo la lista de los que sirven.',
        ],
      },
    ],
    traza: {
      codigo: `espera = {"pintar": ["lijar", "tapar"], "tapar": ["lijar"], "lijar": []}
hechas = []
for vuelta in range(3):
    sirven = [t for t in espera if t not in hechas and all(e in hechas for e in espera[t])]
    print(sirven)
    hechas.append(sirven[0])
turnos = [("Caro", 2), ("Ana", 1), ("Beto", 1)]
print(min(turnos, key=lambda t: t[1]))
print("P-7".startswith("P-"), "PAGO".startswith("P-"))`,
      notas: {
        1: 'Pintar espera a dos cosas. Lijar, a ninguna.',
        2: 'Lo que ya está hecho.',
        3: 'Tres vueltas, una por tarea.',
        4: 'Las que sirven ahora: no están hechas y todo lo que esperan sí. all pide que se cumpla en todas.',
        5: 'En cada vuelta sirve una distinta.',
        6: 'Se hace, y eso cambia las que sirven después.',
        7: 'Personas con su turno.',
        8: 'min con key compara el segundo dato. Ana y Beto empatan y gana quien va antes en la lista.',
        9: 'startswith mira cómo empieza un texto, con el guion incluido.',
        fin: 'La lista de lo que sirve se calcula de nuevo en cada vuelta.',
      },
    },
    quiz: {
      pregunta: 'Un sprint nuevo empieza vacío y no se le puede meter ningún requisito, aunque faltan dos. ¿Qué pasa?',
      opciones: ['Hay que abrir otro sprint', 'El plan es imposible: no caben o se esperan entre ellos', 'Se termina el plan sin ellos'],
      correcta: 1,
      porque: ['El siguiente estaría igual de vacío, y el otro también.', 'Eso es: nada va a cambiar en la próxima vuelta.', 'Quedarían olvidados sin que nadie se entere.'],
    },
    guiado: {
      enunciado: 'Completa **contagiados(contactos, primero)**: a cuántas personas llega un resfriado, contando a la primera.',
      codigo: `def contagiados(contactos, primero):
    vistos = {primero}
    por_mirar = [primero]
    while ___:
        persona = por_mirar.pop()
        for de, a in contactos:
            if de == persona and a ___ vistos:
                vistos.add(a)
                por_mirar.append(___)
    return len(vistos)`,
      huecos: [
        { ok: ['por_mirar', 'len(por_mirar)', 'len(por_mirar) > 0', 'por_mirar != []'], pista: 'Sigue mientras quede alguien por mirar.' },
        { ok: ['not in'], pista: 'Solo si no lo tenías ya.' },
        { ok: ['a'], pista: 'La persona nueva: también puede contagiar.' },
      ],
      comprueba: 'contagiados([("ana", "beto"), ("beto", "caro"), ("caro", "ana"), ("dan", "eva")], "ana") == 3',
    },
  },
};
