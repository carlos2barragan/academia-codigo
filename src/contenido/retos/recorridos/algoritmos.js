// El recorrido "Mira → Entiende → Practica guiado" de Estructuras y algoritmos a mano (ea-1 a ea-8).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.

module.exports = {
  'ea-1': {
    corto: 'Contar pasos',
    min: 8,
    ejemplos: ['vueltas(4)', 'mitades(16)', 'primer_repetido([3, 5, 2, 5, 3])'],
    video: [
      {
        titulo: 'La idea: contar, no cronometrar',
        codigo: `Buscar un nombre entre 1.000

leer uno por uno        hasta 1.000 pasos
abrir por la mitad      unos 10 pasos

Un computador más rápido no cambia quién gana.`,
        subtitulos: [
          'Los segundos dependen del computador. Los pasos, no.',
          'Al tamaño de los datos lo llamamos n. Aquí n es 1.000.',
          'Lo que importa es cómo crecen los pasos cuando n crece.',
        ],
      },
      {
        titulo: 'Sumar una escalera sin bucle',
        codigo: `1 + 2 + 3 + 4 + 5

1 + 5 = 6
2 + 4 = 6      →  5 números, media 3  →  5 · 3 = 15
3     = 3`,
        subtitulos: [
          'Junta el primero con el último: siempre dan lo mismo.',
          'La suma es la cantidad de números por su media.',
          'Con esa idea, sumar mil millones de números es una sola cuenta.',
        ],
      },
      {
        titulo: 'Un bucle escondido',
        codigo: `invitados = ["Ana", "Beto", "Caro"]

"Caro" in invitados       # mira uno por uno: hasta n pasos

invitados = set(invitados)
"Caro" in invitados       # va directo: 1 paso de media`,
        subtitulos: [
          'La palabra in sobre una lista la recorre entera.',
          'Sobre un set va directo, como un índice de libro.',
          'Dentro de otro bucle, la diferencia es enorme.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: guardo antes de preguntar
apuntados.add(x)
if x in apuntados:      # siempre es verdad
    ...

# Bien: primero pregunto, después guardo`,
        subtitulos: [
          'El error más común: guardar el elemento y después preguntar si estaba.',
          'Siempre va a estar, porque lo acabas de meter.',
          'Pregunta primero. Guarda después.',
        ],
      },
    ],
    traza: {
      codigo: `billete = 40
veces = 0
while billete >= 10:
    billete -= 10
    veces += 1
print(veces)`,
      notas: {
        1: 'Tienes 40.',
        2: 'El contador empieza en 0.',
        3: '¿Queda para otra vuelta?',
        4: 'Gasta 10.',
        5: 'Cuenta un paso.',
        6: 'Cuántas vueltas dio.',
        fin: 'Restar 10 cada vez da n / 10 pasos: es O(n). Partir por la mitad daría muchos menos.',
      },
    },
    quiz: {
      pregunta: 'Un bucle de 10 vueltas tiene dentro otro de 10. ¿Cuántas veces se ejecuta lo de dentro?',
      expr: 'sum(1 for i in range(10) for j in range(10))',
      opciones: ['20', '100', '10'],
      correcta: 1,
      porque: ['Se suman si van uno después de otro. Aquí uno está dentro.', 'Eso es: 10 vueltas de 10.', 'Eso es solo el de fuera.'],
    },
    guiado: {
      enunciado: 'Completa **distintos(lista)**: cuántos valores diferentes hay, con una sola pasada.',
      codigo: `def distintos(lista):
    conocidos = ___()
    total = 0
    for x in lista:
        if x ___ conocidos:
            total ___ 1
            conocidos.add(x)
    return total`,
      huecos: [
        { ok: ['set'], pista: 'La estructura que contesta "¿está?" sin recorrerse.' },
        { ok: ['not in'], pista: 'Dos palabras: solo cuentas los nuevos.' },
        { ok: ['+='], pista: 'Suma y guarda en la misma variable.' },
      ],
      comprueba: 'distintos([4, 4, 2, 4]) == 2 and distintos([]) == 0',
    },
  },

  'ea-2': {
    corto: 'Partir, ordenar y mezclar',
    min: 9,
    ejemplos: ['mezclar([1, 4], [2, 3, 9])', 'ordenar([5, 1, 4, 1])'],
    video: [
      {
        titulo: 'La idea: dos filas que se juntan',
        codigo: `Fila 1 (por estatura):  1,50  1,72
Fila 2 (por estatura):  1,60  1,65  1,80

Mira solo a los dos primeros. Pasa el más bajo.

1,50 → 1,60 → 1,65 → 1,72 → 1,80`,
        subtitulos: [
          'Las dos filas ya están ordenadas por separado.',
          'El más bajo de todos tiene que ser uno de los dos primeros.',
          'Pasa uno y vuelves a mirar. Nunca hace falta buscar más atrás.',
        ],
      },
      {
        titulo: 'Dos marcadores que avanzan',
        codigo: `lunes  = ["08:00", "09:30"]
martes = ["08:15", "10:00"]
          ↑
i dice por dónde vas en lunes
j dice por dónde vas en martes

Solo avanza el marcador de la lista que usaste.`,
        subtitulos: [
          'Un número por lista dice cuál es la siguiente que toca.',
          'Al usar un elemento, avanza su marcador y el otro se queda.',
          'Cuando una lista se acaba, el resto de la otra va detrás, tal cual.',
        ],
      },
      {
        titulo: 'Cortar una lista',
        codigo: `letras = ["a", "b", "c", "d", "e"]

letras[:2]     # ["a", "b"]           hasta la 2, sin incluirla
letras[2:]     # ["c", "d", "e"]      desde la 2
len(letras) // 2     # 2              la mitad entera`,
        subtitulos: [
          'Los dos puntos cortan la lista y crean una nueva.',
          'Lo que hay antes y después del corte no se repite ni se pierde.',
          'La doble barra da un entero, que es lo que pide el corte.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def cuenta_atras(n):
    print(n)
    cuenta_atras(n - 1)      # ¿cuándo para?

RecursionError: maximum recursion depth exceeded

# Falta el caso base: if n == 0: return`,
        subtitulos: [
          'El error más común: olvidar el caso que no se parte más.',
          'La función se llama a sí misma sin fin, hasta que Python la detiene.',
          'Con listas, ojo también con la vacía: no solo existe la de un elemento.',
        ],
      },
    ],
    traza: {
      codigo: `def maximo(l):
    if len(l) == 1:
        return l[0]
    m = len(l) // 2
    a, b = maximo(l[:m]), maximo(l[m:])
    return a if a > b else b
print(maximo([4, 9, 2]))`,
      notas: {
        1: 'Entra con un trozo de la lista.',
        2: '¿Es un solo número?',
        3: 'Uno solo: él es el mayor. Es el caso base.',
        4: 'Dónde se corta.',
        5: 'Pregunta por el mayor de cada mitad y espera las dos respuestas.',
        6: 'Se queda con el mayor de los dos.',
        7: 'Pide el mayor de toda la lista.',
        fin: 'Dividir, resolver cada parte y combinar: divide y vencerás.',
      },
    },
    quiz: {
      pregunta: 'Partes 8 elementos por la mitad hasta tener trozos de 1. ¿Cuántos niveles de cortes hay?',
      expr: '(8).bit_length() - 1',
      opciones: ['3', '4', '8'],
      correcta: 0,
      porque: ['Eso es: 8 → 4 → 2 → 1.', 'Cuenta los cortes, no los tamaños.', 'Ocho son los trozos finales.'],
    },
    guiado: {
      enunciado: 'Completa **suma_partida(l)**: suma los números partiendo la lista por la mitad.',
      codigo: `def suma_partida(l):
    if len(l) ___ 1:
        return sum(l)
    m = len(l) ___ 2
    return suma_partida(l[:m]) + ___(l[m:])`,
      huecos: [
        { ok: ['<='], pista: 'Tiene que valer también para la lista vacía.' },
        { ok: ['//'], pista: 'División que da un entero.' },
        { ok: ['suma_partida'], pista: 'La otra mitad se resuelve igual.' },
      ],
      comprueba: 'suma_partida([1, 2, 3, 4, 5]) == 15 and suma_partida([]) == 0',
    },
  },

  'ea-3': {
    corto: 'Nodos y flechas',
    min: 10,
    ejemplos: ['Nodo("pan").valor', 'Nodo("pan").siguiente'],
    video: [
      {
        titulo: 'La idea: una búsqueda del tesoro',
        codigo: `papel 1: "parque"   → mira el papel 2
papel 2: "fuente"   → mira el papel 3
papel 3: "banco"    → fin

Para llegar al 3 hay que pasar por el 1 y el 2.`,
        subtitulos: [
          'Cada papel tiene un dato y dice dónde está el siguiente.',
          'Eso es un nodo: un valor y una flecha.',
          'La última flecha es None: ahí se acaba.',
        ],
      },
      {
        titulo: 'Una variable es una flecha',
        codigo: `class Vagon:
    def __init__(self, carga, detras=None):
        self.carga = carga
        self.detras = detras

cola = Vagon("carbón")
maquina = Vagon("motor", cola)

maquina.detras.carga      # "carbón"`,
        subtitulos: [
          'class es un molde. Vagon("carbón") fabrica un vagón.',
          'self es el propio objeto: self.carga es lo que lleva dentro.',
          'maquina.detras no es una copia: es una flecha al otro vagón.',
        ],
      },
      {
        titulo: 'Saltarse un vagón',
        codigo: `[motor] → [carbón] → [arena] → None

para soltar "carbón":
  motor.detras  pasa a señalar a  arena

[motor] ─────────────→ [arena] → None`,
        subtitulos: [
          'No se borra nada: el de antes señala al de después.',
          'Por eso, mientras caminas, recuerda el vagón anterior.',
          '¿Y si es el primero? No tiene anterior: cambia dónde empieza el tren.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: cambio la flecha y pierdo el resto
a.detras = None
sigo = a.detras         # None: ¿dónde está el tren?

# Bien: primero lo guardo
sigo = a.detras
a.detras = None`,
        subtitulos: [
          'El error más común: cambiar una flecha sin guardar a dónde iba.',
          'El resto sigue en memoria, pero ya nadie sabe llegar.',
          'Guarda primero. Cambia después.',
        ],
      },
    ],
    traza: {
      codigo: `class Vagon:
    def __init__(self, kilos, detras=None):
        self.kilos = kilos
        self.detras = detras
tren = Vagon(10, Vagon(20, Vagon(5)))
total = 0
v = tren
while v is not None:
    total += v.kilos
    v = v.detras
print(total)`,
      notas: {
        1: 'El molde de los vagones.',
        2: 'Fabrica un vagón.',
        3: 'Guarda su peso.',
        4: 'Guarda la flecha al de detrás.',
        5: 'Tres vagones enganchados. Se fabrican de dentro hacia fuera.',
        6: 'Aún no hemos pesado nada.',
        7: 'v señala al primero. tren no se mueve.',
        8: '¿Queda vagón?',
        9: 'Suma su peso.',
        10: 'Salta al de detrás.',
        11: 'El peso de todos.',
        fin: 'Tres vagones, tres saltos: recorrer es O(n).',
      },
    },
    quiz: {
      pregunta: '¿Cuánto pesa el segundo vagón?',
      expr: 'tren.detras.kilos',
      opciones: ['10', '20', '5'],
      correcta: 1,
      porque: ['Ese es el primero: tren.kilos.', 'Eso es: un salto desde el primero.', 'Ese es el tercero: hay que saltar dos veces.'],
    },
    guiado: {
      enunciado: 'Completa **ultimo(v)**: devuelve el último vagón de un tren que tiene al menos uno.',
      codigo: `class Vagon:
    def __init__(self, carga, detras=None):
        self.carga = carga
        self.detras = detras

def ultimo(v):
    ___ v.detras is not ___:
        v = v.___
    return v`,
      huecos: [
        { ok: ['while'], pista: 'Repite mientras haya otro detrás.' },
        { ok: ['None'], pista: 'Lo que hay cuando no queda nadie.' },
        { ok: ['detras'], pista: 'La flecha al siguiente vagón.' },
      ],
      comprueba: 'ultimo(Vagon("a", Vagon("b"))).carga == "b" and ultimo(Vagon("x")).carga == "x"',
    },
  },

  'ea-4': {
    corto: 'Una cola con dos extremos',
    min: 8,
    ejemplos: ['len(Cola())'],
    video: [
      {
        titulo: 'La idea: la fila de la panadería',
        codigo: `sale por aquí                 entra por aquí
      ↓                              ↓
   [Ana]   [Beto]   [Caro]   [Dani]

Sale Ana: fue la primera en llegar.`,
        subtitulos: [
          'En una cola nadie se salta el turno.',
          'Se entra por un extremo y se sale por el otro.',
          'En una pila sería al revés: saldría Dani.',
        ],
      },
      {
        titulo: 'Por qué guardar los dos extremos',
        codigo: `Solo sé quién es el primero:
  para ponerme al final camino toda la fila    → n pasos

También sé quién es el último:
  me pongo detrás                              → 1 paso`,
        subtitulos: [
          'Con una sola flecha hay que recorrer la fila en cada llegada.',
          'Con dos flechas, da igual que haya 3 personas o un millón.',
          'A cambio, hay que mantener las dos al día.',
        ],
      },
      {
        titulo: 'Avisar con un error y decir cuánto mides',
        codigo: `class Alcancia:
    def __init__(self):
        self.monedas = 0
    def __len__(self):
        return self.monedas
    def sacar(self):
        if self.monedas == 0:
            raise ValueError("No hay monedas")
        self.monedas -= 1

len(Alcancia())     # 0`,
        subtitulos: [
          'raise lanza un error: es la forma de decir "esto no se puede".',
          'Python llama a __len__ cuando alguien escribe len.',
          'Llevar la cuenta en una variable evita contar cada vez.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Sale la única persona de la fila.

primero → nadie       ✓
ultimo  → Ana         ✗  ¡ya se fue!

Llega Beto y se pone detrás de Ana: nadie lo ve.`,
        subtitulos: [
          'El error más común: olvidar el otro extremo cuando la cola se vacía.',
          'El siguiente que entra se engancha a alguien que ya no está.',
          'Si no queda nadie, los dos extremos vuelven a None.',
        ],
      },
    ],
    traza: {
      codigo: `class Turnos:
    def __init__(self):
        self.dado = 0
        self.atendido = 0
    def pedir(self):
        self.dado += 1
        return self.dado
    def __len__(self):
        return self.dado - self.atendido
t = Turnos()
t.pedir()
t.pedir()
t.atendido += 1
print(len(t))`,
      notas: {
        1: 'El molde de una máquina de turnos.',
        2: 'Al fabricarla, prepara sus datos.',
        3: 'Aún no ha dado ningún número.',
        4: 'Ni se ha atendido a nadie.',
        5: 'Alguien pide turno.',
        6: 'Avanza un extremo: el de los que llegan.',
        7: 'Le da su número.',
        8: 'Preguntan cuántos esperan.',
        9: 'Los que llegaron menos los que ya pasaron.',
        10: 'Una máquina nueva.',
        11: 'Llega la primera persona.',
        12: 'Llega la segunda.',
        13: 'Avanza el otro extremo: se atiende a una.',
        14: 'Quedan esperando.',
        fin: 'Llegaron 2 y pasó 1: queda 1. Nadie tuvo que recorrer la fila.',
      },
    },
    quiz: {
      pregunta: '¿Qué número le darían al siguiente que pida turno?',
      expr: 't.dado + 1',
      opciones: ['2', '3', '1'],
      correcta: 1,
      porque: ['El 2 ya se dio.', 'Eso es: se dieron dos y sigue el 3.', 'El 1 fue el primero.'],
    },
    guiado: {
      enunciado: 'Completa **Alcancia**, que avisa si intentas sacar cuando está vacía.',
      codigo: `class Alcancia:
    def __init__(self):
        self.monedas = 0

    def meter(self):
        ___.monedas += 1

    def sacar(self):
        if self.monedas == 0:
            ___ ValueError("No hay monedas")
        self.monedas ___ 1`,
      huecos: [
        { ok: ['self'], pista: 'El propio objeto.' },
        { ok: ['raise'], pista: 'La palabra que lanza un error.' },
        { ok: ['-='], pista: 'Resta y guarda en la misma variable.' },
      ],
      comprueba: '(lambda a: (a.meter(), a.meter(), a.sacar(), a.monedas)[3])(Alcancia()) == 1',
    },
  },

  'ea-5': {
    corto: 'Cubos, hash y choques',
    min: 10,
    ejemplos: ['hash(17) % 8', 'len(Tabla())'],
    video: [
      {
        titulo: 'La idea: el guardarropa',
        codigo: `Un guardarropa tiene 10 perchas.
Tu percha es la última cifra de tu documento.

documento 4.527  → percha 7
documento 8.140  → percha 0

Al volver no buscas: vas directo.`,
        subtitulos: [
          'Una cuenta sencilla dice dónde va cada cosa.',
          'La misma cuenta, al volver, dice dónde está.',
          'Da igual que haya 10 abrigos o 10.000.',
        ],
      },
      {
        titulo: 'El resto de dividir',
        codigo: `23 % 5     # 3     23 = 4 · 5 + 3
20 % 5     # 0
 4 % 5     # 4

hash("sol") % 5    # un número de 0 a 4`,
        subtitulos: [
          'El símbolo % da lo que sobra al dividir.',
          'Al dividir entre 5 solo puede sobrar 0, 1, 2, 3 o 4.',
          'hash convierte un texto en un número. El resto lo mete en rango.',
        ],
      },
      {
        titulo: 'Dos abrigos en la misma percha',
        codigo: `percha 7:  4.527 abrigo azul
           1.317 abrigo rojo

Para devolver el del 1.317:
  voy a la percha 7
  leo las etiquetas hasta encontrar 1.317`,
        subtitulos: [
          'Dos documentos pueden acabar en la misma cifra. Es un choque.',
          'Se cuelgan los dos, cada uno con su etiqueta.',
          'La etiqueta es la clave. Sin ella no sabrías cuál es de quién.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Pasas de 10 perchas a 20.
Ahora la percha es el resto de dividir entre 20.

4.527 % 10 = 7
4.527 % 20 = 7
1.317 % 10 = 7
1.317 % 20 = 17     ← cambió de sitio`,
        subtitulos: [
          'El error más común: añadir cubos vacíos y dejar lo demás donde estaba.',
          'El resto cambia, y ya no encuentras lo que guardaste.',
          'Al crecer, se vuelve a calcular el sitio de cada cosa.',
        ],
      },
    ],
    traza: {
      codigo: `perchas = [[], [], []]
for doc in (7, 4, 9):
    sitio = doc % 3
    perchas[sitio].append(doc)
print(perchas)`,
      notas: {
        1: 'Tres perchas vacías.',
        2: 'Llega el siguiente documento.',
        3: 'Su percha: el resto de dividir entre 3.',
        4: 'Cuelga el abrigo ahí.',
        5: 'Cómo quedó.',
        fin: 'El 7 y el 4 chocan en la percha 1. La 2 quedó vacía.',
      },
    },
    quiz: {
      pregunta: '¿En qué percha iría el documento 11?',
      expr: '11 % 3',
      opciones: ['0', '1', '2'],
      correcta: 2,
      porque: ['Ahí van los múltiplos de 3, como el 9.', '11 = 3 · 3 + 2: sobra otra cosa.', 'Eso es: 11 = 3 · 3 + 2.'],
    },
    guiado: {
      enunciado: 'Completa **repartir(cartas, casilleros)**: pone cada número en su casillero.',
      codigo: `def repartir(cartas, casilleros):
    salida = [[] for _ in ___(casilleros)]
    for c in cartas:
        salida[c ___ casilleros].___(c)
    return salida`,
      huecos: [
        { ok: ['range'], pista: 'Repite tantas veces como casilleros.' },
        { ok: ['%'], pista: 'El resto de dividir.' },
        { ok: ['append'], pista: 'Añade al final de esa lista.' },
      ],
      comprueba: 'repartir([5, 2, 4], 2) == [[2, 4], [5]]',
    },
  },

  'ea-6': {
    corto: 'Árboles con recursión',
    min: 10,
    ejemplos: ['en_orden(None)', 'altura(None)', 'altura(insertar(None, 50))'],
    video: [
      {
        titulo: 'La idea: adivina el número',
        codigo: `Pienso un número del 1 al 100.

¿50?  más alto     → descartas 50 números
¿75?  más bajo     → descartas unos 25
¿62?  ...

Con 7 preguntas lo encuentras siempre.`,
        subtitulos: [
          'Cada respuesta tira la mitad de lo que queda.',
          'Un árbol de búsqueda guarda los datos para poder preguntar así.',
          'En cada nodo: lo menor a un lado y lo mayor al otro.',
        ],
      },
      {
        titulo: 'Un árbol está hecho de árboles',
        codigo: `           Marta
          /     \\
      Luis       Sara
      /  \\
   Ana    Luz

El trozo que cuelga de Luis también es un árbol.`,
        subtitulos: [
          'Tapa a Marta: quedan dos árboles más pequeños.',
          'Por eso se resuelve con recursión: lo mismo, en cada hijo.',
          'El caso base es el árbol vacío, que en Python es None.',
        ],
      },
      {
        titulo: 'Preguntar a los hijos y juntar',
        codigo: `def personas(p):
    if p is None:
        return 0
    return 1 + personas(p.izq) + personas(p.der)

Marta = 1 + 3 + 1 = 5`,
        subtitulos: [
          'Un árbol vacío tiene cero personas.',
          'Si no, soy yo, más las de un lado, más las del otro.',
          'Cambia cómo se juntan las respuestas y resuelves otro problema.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def colgar(p, nombre):
    if p is None:
        p = Persona(nombre)     # Mal: solo cambia la variable de aquí

# Bien: devuelve el nodo, y quien llama lo engancha
        return Persona(nombre)`,
        subtitulos: [
          'El error más común: crear el nodo y no engancharlo a nadie.',
          'Dentro de la función, p es solo una flecha tuya.',
          'Devuelve el nodo, y quien te llamó lo guarda en su sitio.',
        ],
      },
    ],
    traza: {
      codigo: `class P:
    def __init__(self, n, izq=None, der=None):
        self.n, self.izq, self.der = n, izq, der
def hojas(p):
    if p is None:
        return 0
    if p.izq is None and p.der is None:
        return 1
    return hojas(p.izq) + hojas(p.der)
print(hojas(P(8, P(3), P(10, None, P(14)))))`,
      notas: {
        1: 'El molde de un nodo con dos hijos.',
        2: 'Fabrica un nodo.',
        3: 'Guarda su número y sus dos flechas.',
        4: 'Cuenta los nodos sin hijos.',
        5: '¿Es un hueco vacío?',
        6: 'Un hueco no tiene hojas.',
        7: '¿No tiene ningún hijo?',
        8: 'Es una hoja: cuenta 1.',
        9: 'Pregunta a los dos hijos y suma.',
        10: 'Monta el árbol y pide cuántas hojas tiene.',
        fin: 'Las hojas son el 3 y el 14.',
      },
    },
    quiz: {
      pregunta: '¿Cuántas hojas tiene un árbol con un solo nodo?',
      expr: 'hojas(P(1))',
      opciones: ['0', '1', '2'],
      correcta: 1,
      porque: ['Cero es el árbol vacío.', 'Eso es: es raíz y hoja a la vez.', 'Dos son sus huecos vacíos, no hojas.'],
    },
    guiado: {
      enunciado: 'Completa **suma(p)**: la suma de todos los números de un árbol.',
      codigo: `class P:
    def __init__(self, n, izq=None, der=None):
        self.n, self.izq, self.der = n, izq, der

def suma(p):
    if p is ___:
        return ___
    return p.n + suma(p.izq) + suma(p.___)`,
      huecos: [
        { ok: ['None'], pista: 'El árbol vacío.' },
        { ok: ['0'], pista: 'El número que no cambia una suma.' },
        { ok: ['der'], pista: 'Falta el otro hijo.' },
      ],
      comprueba: 'suma(P(8, P(3), P(10, None, P(14)))) == 35 and suma(None) == 0',
    },
  },

  'ea-7': {
    corto: 'Por capas o a fondo',
    min: 10,
    ejemplos: ['distancias({"A": ["B"], "B": ["A"]}, "A")', 'camino({"A": ["B"], "B": ["A"]}, "A", "B")', 'a_fondo({"A": ["B"], "B": ["A"]}, "A")'],
    video: [
      {
        titulo: 'La idea: una piedra en el agua',
        codigo: `        2 2 2
      2 1 1 1 2
      2 1 0 1 2        BFS: onda tras onda
      2 1 1 1 2
        2 2 2

DFS: un explorador que sigue un túnel hasta el final
     y vuelve a la última bifurcación`,
        subtitulos: [
          'BFS avanza en ondas: primero lo que está a un paso, luego a dos.',
          'DFS va a fondo por un camino antes de probar el siguiente.',
          'Los dos visitan todo. Cambia el orden.',
        ],
      },
      {
        titulo: 'La cola guarda la onda siguiente',
        codigo: `from collections import deque

fila = deque(["Ana"])
fila.append("Beto")        # entra al final
fila.append("Caro")
fila.popleft()             # "Ana": sale la primera`,
        subtitulos: [
          'deque es una cola ya hecha en Python.',
          'append mete al final. popleft saca del principio.',
          'Quien está a un paso sale antes que quien está a dos.',
        ],
      },
      {
        titulo: 'Volver por donde viniste',
        codigo: `Apunto quién me contó el chisme:

Beto ← Ana
Caro ← Ana
Dani ← Caro

¿Cómo llegó a Dani?   Dani ← Caro ← Ana
Al revés:             Ana → Caro → Dani`,
        subtitulos: [
          'Cada persona solo apunta quién se lo contó.',
          'Desde el final, sigue las notas hasta el inicio.',
          'Sale al revés: dale la vuelta.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Ana conoce a Beto y a Caro. Los dos conocen a Dani.

Si marco al SACAR de la cola:
  Beto mete a Dani
  Caro mete a Dani otra vez      ← repetido

Si marco al METER: Dani entra una sola vez`,
        subtitulos: [
          'El error más común: marcar demasiado tarde.',
          'La misma persona entra varias veces y el trabajo crece.',
          'Marca en el momento en que la metes en la cola.',
        ],
      },
    ],
    traza: {
      codigo: `from collections import deque
sabe = {"Ana": ["Beto", "Caro"], "Beto": ["Dani"], "Caro": ["Dani"], "Dani": []}
enterados = {"Ana"}
fila = deque(["Ana"])
while fila:
    p = fila.popleft()
    for amigo in sabe[p]:
        if amigo not in enterados:
            enterados.add(amigo)
            fila.append(amigo)
print(len(enterados))`,
      notas: {
        1: 'Trae la cola de Python.',
        2: 'A quién se lo cuenta cada uno.',
        3: 'Al principio solo lo sabe Ana.',
        4: 'Y Ana espera su turno para contarlo.',
        5: '¿Queda alguien por contarlo?',
        6: 'Le toca al primero de la fila.',
        7: 'Mira a cada uno de sus amigos.',
        8: '¿Aún no lo sabe?',
        9: 'Lo marca enseguida.',
        10: 'Y lo pone al final de la fila.',
        11: 'Cuántos lo saben.',
        fin: 'Los cuatro. Dani entró una sola vez, aunque dos personas lo conocen.',
      },
    },
    quiz: {
      pregunta: 'De una deque con 1, 2 y 3, ¿qué saca popleft?',
      expr: 'deque([1, 2, 3]).popleft()',
      opciones: ['3', '1', '2'],
      correcta: 1,
      porque: ['Eso lo saca pop, por el final.', 'Eso es: el que entró primero.', 'El 2 sale después.'],
    },
    guiado: {
      enunciado: 'Completa **onda(grafo, capa, vistos)**: a partir de una capa, devuelve la siguiente.',
      codigo: `def onda(grafo, capa, vistos):
    siguiente = []
    for v in ___:
        for vecino in grafo[v]:
            if vecino ___ vistos:
                vistos.___(vecino)
                siguiente.append(vecino)
    return siguiente`,
      huecos: [
        { ok: ['capa'], pista: 'Los que están en la onda de ahora.' },
        { ok: ['not in'], pista: 'Dos palabras: solo los nuevos.' },
        { ok: ['add'], pista: 'Mete un elemento en un set.' },
      ],
      comprueba: 'onda({1: [2, 3], 2: [4], 3: [4], 4: []}, [2, 3], {1, 2, 3}) == [4]',
    },
  },

  'ea-8': {
    corto: 'Dependencias y ciclos',
    min: 9,
    ejemplos: ['tiene_ciclo({"A": ["B"], "B": ["A"]})', 'semestres({"Cálculo 1": [], "Cálculo 2": ["Cálculo 1"]})'],
    video: [
      {
        titulo: 'La idea: una receta con pasos previos',
        codigo: `hornear    necesita   masa, horno caliente
masa       necesita   harina
harina     no necesita nada

Primero harina, luego masa, luego hornear.`,
        subtitulos: [
          'Cada tarea dice qué tiene que estar hecho antes.',
          'Es un grafo con flechas: de la tarea a lo que necesita.',
          'Aparece en todas partes: recetas, obras, programas.',
        ],
      },
      {
        titulo: 'El círculo imposible',
        codigo: `Para tener experiencia necesitas trabajo.
Para tener trabajo necesitas experiencia.

experiencia → trabajo → experiencia → ...

¿Por dónde empiezas? Por ningún sitio.`,
        subtitulos: [
          'Si siguiendo las flechas vuelves a donde estabas, hay un ciclo.',
          'Ninguna de esas tareas se puede empezar.',
          'Antes de planear nada, conviene comprobarlo.',
        ],
      },
      {
        titulo: 'Tres colores para no confundirse',
        codigo: `blanco   sin mirar
gris     lo estoy mirando ahora: estoy dentro
negro    terminado: ya miré todo lo suyo

llego a un gris    → di la vuelta: hay ciclo
llego a un negro   → ya lo conocía: no pasa nada`,
        subtitulos: [
          'Un solo "visitado" no alcanza: hay dos formas de volver a ver algo.',
          'Al entrar lo pintas de gris. Al salir, de negro.',
          'Solo el gris quiere decir que estás dando vueltas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `hornear → masa   → harina
hornear → crema  → harina

"Ya vi la harina, ¡hay un ciclo!"      ✗

La harina se usa dos veces. Nadie da la vuelta.`,
        subtitulos: [
          'El error más común: llamar ciclo a compartir un requisito.',
          'Dos caminos llegan al mismo sitio, pero ninguno vuelve atrás.',
          'Por eso hace falta saber si lo estás mirando ahora o ya terminó.',
        ],
      },
    ],
    traza: {
      codigo: `formas = {0: 1, 1: 1}
def subir(n):
    if n not in formas:
        formas[n] = subir(n - 1) + subir(n - 2)
    return formas[n]
print(subir(4))`,
      notas: {
        1: 'De cuántas formas se sube una escalera. Con 0 o 1 escalones, de una.',
        2: 'Puedes subir de uno en uno o de dos en dos.',
        3: '¿Ya lo habíamos calculado?',
        4: 'No: el último paso fue de 1 o de 2. Suma los dos casos y apúntalo.',
        5: 'Devuelve lo apuntado.',
        6: 'Pide la escalera de 4 escalones.',
        fin: 'Cada escalera se calculó una vez. La segunda vez que se pide, ya está apuntada.',
      },
    },
    quiz: {
      pregunta: '¿De cuántas formas se sube una escalera de 3 escalones?',
      expr: 'subir(3)',
      opciones: ['2', '3', '5'],
      correcta: 1,
      porque: ['Esas son las de 2 escalones.', 'Eso es: 1+1+1, 1+2 y 2+1.', 'Esas son las de 4 escalones.'],
    },
    guiado: {
      enunciado: 'Completa **sin_previas(tareas)**: las tareas que se pueden empezar ya, en orden.',
      codigo: `def sin_previas(tareas):
    listas = []
    for tarea, previas in tareas.___():
        if ___ previas:
            listas.___(tarea)
    return listas`,
      huecos: [
        { ok: ['items'], pista: 'Da la clave y el valor de un diccionario.' },
        { ok: ['not'], pista: 'Una lista vacía cuenta como falsa.' },
        { ok: ['append'], pista: 'Añade al final de la lista.' },
      ],
      comprueba: 'sin_previas({"masa": ["harina"], "harina": [], "horno": []}) == ["harina", "horno"]',
    },
  },
};
