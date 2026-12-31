// El recorrido "Mira → Entiende → Practica guiado" de Matemáticas para la carrera (mc-1 a mc-8).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.

module.exports = {
  'mc-1': {
    corto: 'Rectas y parábolas',
    min: 10,
    ejemplos: ['recta((1, 2), (3, 8))', 'corte((3, -1), (1, 5))', 'raices(1, -5, 6)'],
    video: [
      {
        titulo: 'La idea: la rampa',
        codigo: `            /|
          /  |  sube 2
        /    |
      /______|
      avanza 4

pendiente = 2 / 4 = 0,5`,
        subtitulos: [
          'La pendiente dice cuánto subes por cada paso hacia delante.',
          'Si es negativa, la rampa baja. Si es 0, es plana.',
          'Una pared no avanza nada: habría que dividir entre 0, y no se puede.',
        ],
      },
      {
        titulo: 'Dos ofertas que se cruzan',
        codigo: `Gimnasio A:  10 al mes + 60 de entrada
Gimnasio B:  25 al mes

¿Cuándo cuestan lo mismo?
10x + 60 = 25x
60 = 15x
x = 4 meses`,
        subtitulos: [
          'Cada oferta es una recta.',
          'En el cruce valen lo mismo: iguala y despeja.',
          'Si las dos cobraran igual al mes, nunca se alcanzarían.',
        ],
      },
      {
        titulo: 'Un balón y el suelo',
        codigo: `      .  o  .
    .         .
   .           .
--o-------------o--    toca el suelo en 2 sitios

        .  o  .
--------------------    vuela por encima: en ninguno`,
        subtitulos: [
          'Una ecuación con x al cuadrado pregunta dónde toca el suelo.',
          'Puede tocarlo en dos sitios, en uno o en ninguno.',
          'El discriminante te lo dice antes de calcular nada más.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: esto divide entre 2 y después MULTIPLICA por a
(-b + raiz) / 2 * a

# Bien: todo el 2a está debajo
(-b + raiz) / (2 * a)`,
        subtitulos: [
          'El error más común: olvidar los paréntesis de abajo.',
          'Con a = 1 no se nota. Con a = 2 sale otra cosa.',
          'Prueba siempre con un caso en el que a no sea 1.',
        ],
      },
    ],
    traza: {
      codigo: `def velocidad(km, horas):
    if horas == 0:
        return None
    return km / horas
print(velocidad(120, 2))
print(velocidad(50, 0))`,
      notas: {
        1: 'Una cuenta que divide.',
        2: 'Antes de dividir, mira el caso peligroso.',
        3: 'No hay respuesta: lo dices con None.',
        4: 'Aquí ya es seguro dividir.',
        5: '120 km en 2 horas.',
        6: 'Con 0 horas no hay velocidad.',
        fin: 'Primero el caso especial, después la fórmula. Así se programan casi todas.',
      },
    },
    quiz: {
      pregunta: '¿Cuánto da 12 / 2 * 3 en Python?',
      expr: '12 / 2 * 3',
      opciones: ['2.0', '18.0', '6.0'],
      correcta: 1,
      porque: ['Eso es 12 / (2 * 3), con paréntesis.', 'Eso es: va de izquierda a derecha, 6 por 3.', 'Eso es solo 12 / 2.'],
    },
    guiado: {
      enunciado: 'Completa **lado(area)**: cuánto mide el lado de un cuadrado. Con un área negativa no hay cuadrado.',
      codigo: `import math

def lado(area):
    if area ___ 0:
        return ___
    return math.___(area)`,
      huecos: [
        { ok: ['<'], pista: 'Negativo quiere decir menor que 0.' },
        { ok: ['None'], pista: 'La palabra de Python para "no hay respuesta".' },
        { ok: ['sqrt'], pista: 'La raíz cuadrada, en inglés: square root.' },
      ],
      comprueba: 'lado(49) == 7 and lado(-1) is None and lado(0) == 0',
    },
  },

  'mc-2': {
    corto: 'Crecer y girar',
    min: 10,
    ejemplos: ['crecer(100, 0.10, 3)', 'periodos_para(500, 1000, 0.20)', 'posicion(10, 0)'],
    video: [
      {
        titulo: 'La idea: doblar un papel',
        codigo: `Un papel de 0,1 mm

doblado 1 vez     0,2 mm
doblado 2 veces   0,4 mm
doblado 10 veces  102,4 mm
doblado 20 veces  más de 100 metros`,
        subtitulos: [
          'Cada doblez multiplica por 2. No suma: multiplica.',
          'Al principio parece poco. Después se dispara.',
          'Eso es crecer de forma exponencial.',
        ],
      },
      {
        titulo: '¿Cuántas veces hace falta?',
        codigo: `Quiero 8 veces más grueso:

1 → 2 → 4 → 8      3 dobleces      log₂ 8 = 3

Quiero 10 veces más:

1 → 2 → 4 → 8 → 16     con 3 no llego: 4 dobleces`,
        subtitulos: [
          'El logaritmo cuenta cuántas veces hay que multiplicar.',
          'Muchas veces no sale exacto. No existe medio doblez.',
          'Si con 3 no llegas, hacen falta 4: se redondea hacia arriba.',
        ],
      },
      {
        titulo: 'La noria',
        codigo: `            90°
             o
   180° o    +    o 0°
             o
           270°

x = cuánto a la derecha    (coseno)
y = cuánto hacia arriba    (seno)`,
        subtitulos: [
          'El ángulo empieza a la derecha y sube.',
          'El coseno dice lo lejos que estás hacia la derecha. El seno, la altura.',
          'Para una noria más grande, multiplica por su radio.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: Python cree que son 90 radianes
math.sin(90)                  # 0.8939...

# Bien
math.sin(math.radians(90))    # 1.0`,
        subtitulos: [
          'El error más común: darle grados a math.sin o a math.cos.',
          'No avisa: da un número que parece normal.',
          'Pasa primero a radianes. Y comprueba con 90 grados, que es fácil.',
        ],
      },
    ],
    traza: {
      codigo: `cafe = 80
minutos = 0
while cafe > 45:
    cafe = cafe * 0.8
    minutos += 5
print(minutos, cafe)`,
      notas: {
        1: 'Un café a 80 grados, en una noche muy fría.',
        2: 'Empieza el reloj.',
        3: '¿Sigue demasiado caliente?',
        4: 'Cada 5 minutos se queda con el 80 % de su temperatura. Es un ejemplo inventado.',
        5: 'Pasaron 5 minutos.',
        6: 'Cuándo se puede beber.',
        fin: 'Bajar un 20 % es multiplicar por 0,8. El while cuenta los pasos sin usar logaritmos.',
      },
    },
    quiz: {
      pregunta: 'Algo que vale 200 sube un 50 % y después otro 50 %. ¿Cuánto vale?',
      expr: '200 * 1.5 * 1.5',
      opciones: ['400.0', '450.0', '300.0'],
      correcta: 1,
      porque: ['El segundo 50 % se calcula sobre 300, no sobre 200.', 'Eso es: 200, 300, 450.', 'Eso es después de la primera subida.'],
    },
    guiado: {
      enunciado: 'Completa **sombra(altura, grados)**: cuánto mide la sombra de un poste. Es la altura dividida entre la tangente del ángulo del sol. (La tangente es seno entre coseno.)',
      codigo: `import math

def sombra(altura, grados):
    angulo = math.___(grados)
    tangente = math.sin(angulo) ___ math.cos(angulo)
    return ___ / tangente`,
      huecos: [
        { ok: ['radians'], pista: 'La función que pasa de grados a lo que entiende Python.' },
        { ok: ['/'], pista: 'Seno entre coseno.' },
        { ok: ['altura'], pista: 'Lo que mide el poste.' },
      ],
      comprueba: 'abs(sombra(5, 45) - 5) < 0.000001',
    },
  },

  'mc-3': {
    corto: 'Límites y bisección',
    min: 12,
    ejemplos: ['limite(lambda x: x + 1, 2)', 'es_continua(lambda x: x * x, 3)', 'cero(lambda x: x - 3, 0, 10, 0.01)'],
    video: [
      {
        titulo: 'La idea: un puente al que le falta una tabla',
        codigo: `======= _ =======
        ↑
   falta una tabla

Desde los dos lados se ve a qué altura iría.`,
        subtitulos: [
          'No puedes pisar ese punto, pero sabes su altura.',
          'La sabes mirando un poco a la izquierda y un poco a la derecha.',
          'Eso es un límite: a dónde vas, no dónde estás.',
        ],
      },
      {
        titulo: 'Cuando los lados no se ponen de acuerdo',
        codigo: `            =======  altura 10
=======              altura 3
       ↑
   ¿qué altura tiene aquí?`,
        subtitulos: [
          'Por la izquierda vas hacia 3. Por la derecha, hacia 10.',
          'No hay una sola respuesta: no hay límite.',
          'Una función así no se dibuja sin levantar el lápiz.',
        ],
      },
      {
        titulo: '¿En qué página empieza el capítulo?',
        codigo: `Buscas dónde cambia algo entre 0 y 100

0 ............ 50 ............ 100     mira el 50
0 ............ 50                      está a la izquierda
        25 ... 50                      mira el 25: a la derecha`,
        subtitulos: [
          'Mira en el medio y quédate con la mitad donde está el cambio.',
          'Cada mirada tira la mitad.',
          'Con unas 20 miradas, un trozo de 100 queda en menos de una milésima.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `resultado = 0          # un resultado perfectamente válido

# Mal: 0 cuenta como falso
if not resultado:
    print("no hay")

# Bien
if resultado is None:
    print("no hay")`,
        subtitulos: [
          'El error más común: confundir "vale 0" con "no hay".',
          'Un límite puede ser 0.',
          'Para saber si falta algo, pregunta con is None.',
        ],
      },
    ],
    traza: {
      codigo: `def pan(kilos):
    return 12 / kilos
def seguro(f, x):
    try:
        return f(x)
    except ZeroDivisionError:
        return "sin valor"
print(seguro(pan, 3))
print(seguro(pan, 0))`,
      notas: {
        1: 'Una función cualquiera.',
        2: 'Con 0 kilos, falla.',
        3: 'Otra función que recibe una función. Dentro se llama f.',
        4: 'Inténtalo.',
        5: 'Llama a la que le dieron.',
        6: 'Si se dividió entre 0, no se rompe: viene aquí.',
        7: 'Contesta que ahí no hay valor.',
        8: 'Pasas pan sin paréntesis: das la función, no su resultado.',
        9: 'Con 0 no hay valor.',
        fin: 'Una función se puede pasar a otra como un número cualquiera.',
      },
    },
    quiz: {
      pregunta: 'Dos números tienen signos distintos. ¿Cómo es su producto?',
      opciones: ['Positivo', 'Negativo', 'Siempre 0'],
      correcta: 1,
      porque: ['Es positivo si los dos signos son iguales.', 'Eso es: así se sabe si hay un cambio de signo entre los dos.', 'Solo es 0 si uno de los dos vale 0.'],
    },
    guiado: {
      enunciado: 'Completa **adivina(alcanza, bajo, alto)**: el primer número entero con el que la función **alcanza** da True. Con bajo da False y con alto, True.',
      codigo: `def adivina(alcanza, bajo, alto):
    while alto - bajo > ___:
        medio = (bajo + alto) ___ 2
        if alcanza(medio):
            ___ = medio
        else:
            bajo = medio
    return alto`,
      huecos: [
        { ok: ['1'], pista: 'Con números enteros, para cuando son vecinos.' },
        { ok: ['//'], pista: 'La división que da un entero.' },
        { ok: ['alto'], pista: 'Si ya alcanza, el primero está ahí o antes.' },
      ],
      comprueba: 'adivina(lambda n: n * n >= 50, 0, 100) == 8',
    },
  },

  'mc-4': {
    corto: 'Derivar con listas',
    min: 11,
    ejemplos: ['evaluar([9, 2, -6], 2)', 'derivar([9, 2, -6, 4])', 'tangente([0, 0, 1], 3)'],
    video: [
      {
        titulo: 'La idea: el velocímetro',
        codigo: `Viaje:  120 km en 2 horas   →   media: 60 km/h

Velocímetro:   0 ... 80 ... 95 ... 30 ... 0

La media es del viaje. El velocímetro, de este instante.`,
        subtitulos: [
          'La derivada es el velocímetro de una función.',
          'Dice cuánto cambia justo en ese punto.',
          'En un dibujo, es lo inclinada que está la curva ahí.',
        ],
      },
      {
        titulo: 'La regla del exponente',
        codigo: `x³    →   3x²       el 3 baja y multiplica
x²    →   2x        el exponente pierde 1
x     →   1
8     →   0         un número solo no cambia

5x³   →   15x²`,
        subtitulos: [
          'El exponente baja a multiplicar y después pierde 1.',
          'Un número sin x no cambia nunca: su derivada es 0.',
          'En una suma, deriva cada trozo por separado.',
        ],
      },
      {
        titulo: 'Cada número en su casillero',
        codigo: `posición     0    1    2
billetes  [  3,   0,   4 ]
vale         1   10  100

3 · 1 + 0 · 10 + 4 · 100 = 403`,
        subtitulos: [
          'La posición dice por cuánto multiplicar cada número.',
          'El 0 hay que ponerlo: guarda el sitio.',
          'Un polinomio en una lista es lo mismo, con x en vez de 10.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# 3x² + 5  es la lista [5, 0, 3]

# Mal: leerla al revés, o quitar el 0
[3, 5]

# Compruébalo con x = 0: tiene que dar 5`,
        subtitulos: [
          'El error más común: perder la cuenta de las posiciones.',
          'El primero es el número sin x, y va en la posición 0.',
          'Prueba con x = 0: solo debe quedar el primero.',
        ],
      },
    ],
    traza: {
      codigo: `goles = [4, 7, 2]
puntos = 0
for posicion, cuantos in enumerate(goles):
    puntos += posicion * cuantos
print(puntos)
print(list(enumerate(goles)))`,
      notas: {
        1: 'Goles que valen 0, 1 y 2 puntos, según su posición.',
        2: 'Empieza en 0.',
        3: 'enumerate da la posición y el valor a la vez.',
        4: 'Los de la posición 0 no suman nada.',
        5: '0 · 4 + 1 · 7 + 2 · 2.',
        6: 'Así se ven las parejas que da enumerate.',
        fin: 'Con enumerate sabes a la vez qué valor es y en qué sitio está.',
      },
    },
    quiz: {
      pregunta: '¿Cuál es la derivada de x⁴?',
      opciones: ['4x³', 'x³', '4x⁴'],
      correcta: 0,
      porque: ['Eso es: el 4 baja y el exponente pierde 1.', 'Falta el 4 que baja a multiplicar.', 'El exponente tiene que perder 1.'],
    },
    guiado: {
      enunciado: 'Completa **sitios(lista, buscado)**: devuelve en qué posiciones está un valor.',
      codigo: `def sitios(lista, buscado):
    encontrados = []
    for i, valor in ___(lista):
        if valor ___ buscado:
            encontrados.append(___)
    return encontrados`,
      huecos: [
        { ok: ['enumerate'], pista: 'Da la posición y el valor a la vez.' },
        { ok: ['=='], pista: 'Para comparar se usan dos.' },
        { ok: ['i'], pista: 'Guardas la posición, no el valor.' },
      ],
      comprueba: 'sitios([4, 0, 7, 0], 0) == [1, 3]',
    },
  },

  'mc-5': {
    corto: 'Bajar con la derivada',
    min: 11,
    ejemplos: ['pendiente(lambda x: x * x, 3)', 'bajar(lambda x: x * x, 4, vueltas=1)', 'mejor_corte(12)'],
    video: [
      {
        titulo: 'La idea: niebla en la montaña',
        codigo: `\\            /
 \\          /
  \\        /
   o→     /        notas el suelo: baja hacia la derecha
    \\____/         das un paso hacia allí`,
        subtitulos: [
          'No ves el valle, pero sientes hacia dónde baja el suelo.',
          'Das un paso hacia abajo y vuelves a tocar el suelo.',
          'Cuando está plano, llegaste.',
        ],
      },
      {
        titulo: 'Tocar el suelo con dos pies',
        codigo: `pie izquierdo a 9,8 m      pie derecho a 10,4 m
separados 0,5 m

pendiente = (10,4 - 9,8) / 0,5 = 1,2`,
        subtitulos: [
          'La diferencia de altura entre los pies, dividida entre su separación.',
          'Cuanto más juntos, mejor mides ese punto exacto.',
          'La separación va de un pie al otro, no del centro a un pie.',
        ],
      },
      {
        titulo: 'El tamaño del paso',
        codigo: `paso diminuto     tardas muchísimo
paso normal       llegas
paso enorme       saltas de un lado al otro del valle`,
        subtitulos: [
          'Donde está muy inclinado, avanzas más. Cerca del fondo, casi nada.',
          'Si el paso es demasiado grande, no llegas nunca.',
          'Al entrenar una IA, elegir ese tamaño es parte del trabajo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: ir hacia donde apunta la pendiente es SUBIR
x = x + paso * pendiente

# Bien: en contra
x = x - paso * pendiente`,
        subtitulos: [
          'El error más común: sumar en vez de restar.',
          'Si la pendiente es positiva, subir es ir a la derecha. Tú quieres bajar.',
          'Señal de que pasa esto: x se hace enorme en pocas vueltas.',
        ],
      },
    ],
    traza: {
      codigo: `objetivo = 20
grifo = 0
for vuelta in range(4):
    error = grifo - objetivo
    grifo = grifo - 0.5 * error
    print(grifo)`,
      notas: {
        1: 'Quieres la ducha a 20 marcas del grifo.',
        2: 'Empiezas en 0.',
        3: 'Corriges 4 veces.',
        4: 'Cuánto te falta o te sobra. Negativo: te falta.',
        5: 'Corriges la mitad, en contra del error.',
        6: 'Cada vez más cerca.',
        fin: '10, 15, 17,5 y 18,75. Los pasos se hacen pequeños solos, porque el error se hace pequeño.',
      },
    },
    quiz: {
      pregunta: 'En un punto la derivada vale −3. ¿Hacia dónde vas para bajar?',
      opciones: ['A la izquierda', 'A la derecha', 'Ya estás en el fondo'],
      correcta: 1,
      porque: ['Hacia la izquierda, esa función sube.', 'Eso es: es negativa, así que baja hacia la derecha.', 'En el fondo vale 0.'],
    },
    guiado: {
      enunciado: 'Completa **mejor_entero(f, desde, hasta)**: prueba todos los enteros y devuelve el que da el resultado más grande.',
      codigo: `def mejor_entero(f, desde, hasta):
    mejor = desde
    for x in range(desde, hasta ___ 1):
        if f(x) ___ f(mejor):
            mejor = ___
    return mejor`,
      huecos: [
        { ok: ['+'], pista: 'range no incluye el último número.' },
        { ok: ['>'], pista: 'Buscas el más grande.' },
        { ok: ['x'], pista: 'Guarda el que acaba de ganar.' },
      ],
      comprueba: 'mejor_entero(lambda x: x * (10 - x), 0, 10) == 5 and mejor_entero(lambda x: x, 0, 4) == 4',
    },
  },

  'mc-6': {
    corto: 'Vectores en un juego',
    min: 11,
    ejemplos: ['punto((3, 4), (2, 1))', 'largo((3, 4))', 'avanzar((1, 1), (7, 9), 5)'],
    video: [
      {
        titulo: 'La idea: instrucciones para un pirata',
        codigo: `Estás en        (2, 1)
El tesoro en    (6, 4)

tesoro - tú  =  (4, 3)

"4 pasos al este y 3 al norte"`,
        subtitulos: [
          'Un vector es una instrucción para moverse.',
          'Destino menos origen: así sale la flecha.',
          'Si restas al revés, te alejas del tesoro.',
        ],
      },
      {
        titulo: 'En línea recta',
        codigo: `        /|
   5  /  | 3
    /    |
  /______|
     4

√(4² + 3²) = 5`,
        subtitulos: [
          'El largo de la flecha es el camino directo.',
          'Suma los cuadrados y saca la raíz.',
          'En 3D es igual, con un número más.',
        ],
      },
      {
        titulo: 'Solo la dirección',
        codigo: `flecha   (4, 3)       largo 5
           ÷ 5
        (0.8, 0.6)    largo 1

Para caminar 2:  (1.6, 1.2)`,
        subtitulos: [
          'Divide entre el largo y queda una flecha de largo 1.',
          'Multiplícala por lo que quieras caminar.',
          'Así todos van a la misma velocidad, vayan hacia donde vayan.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: restar 1 a cada lado
(6, 4) → camina (1, 1)      # en diagonal va más rápido

# Mal: olvidar que ya puede estar ahí
flecha / 0                  # ZeroDivisionError

# Bien: mira primero la distancia`,
        subtitulos: [
          'El error más común: no pensar en la llegada.',
          'En el destino, la distancia es 0 y no se puede dividir.',
          'Si te queda menos que un paso, ve justo al destino.',
        ],
      },
    ],
    traza: {
      codigo: `precios = (3, 5, 2)
compra = (2, 1, 4)
total = 0
for precio, cuantos in zip(precios, compra):
    total += precio * cuantos
print(total)
print(tuple(p + 1 for p in precios))`,
      notas: {
        1: 'Precios de tres cosas.',
        2: 'Cuántas compras de cada una.',
        3: 'Empieza en 0.',
        4: 'zip las junta por parejas: primero con primero.',
        5: 'Precio por cantidad.',
        6: '6 + 5 + 8.',
        7: 'Una tupla nueva, número a número.',
        fin: 'zip funciona igual con dos números que con cien.',
      },
    },
    quiz: {
      pregunta: 'Estás en (5, 5) y el destino es (2, 9). ¿Qué flecha te lleva?',
      expr: '(2 - 5, 9 - 5)',
      opciones: ['(3, -4)', '(-3, 4)', '(7, 14)'],
      correcta: 1,
      porque: ['Esa va del destino hacia ti.', 'Eso es: destino menos origen.', 'Los sumaste en vez de restar.'],
    },
    guiado: {
      enunciado: 'Completa **entre_limites(v, tope)**: recorta cada número de un vector para que quede entre −tope y tope.',
      codigo: `def entre_limites(v, tope):
    return ___(max(-tope, ___(tope, n)) for n ___ v)`,
      huecos: [
        { ok: ['tuple'], pista: 'Convierte el resultado en una tupla.' },
        { ok: ['min'], pista: 'Para no pasar de tope, quédate con el menor.' },
        { ok: ['in'], pista: 'La palabra que recorre: for n ... v.' },
      ],
      comprueba: 'entre_limites((9, -9, 2), 5) == (5, -5, 2)',
    },
  },

  'mc-7': {
    corto: 'Multiplicar matrices',
    min: 12,
    ejemplos: ['transponer([[1, 2, 3], [4, 5, 6]])', 'multiplicar([[1, 2], [3, 4]], [[5, 6], [7, 8]])', 'girar([(1, 0)], 0)'],
    video: [
      {
        titulo: 'La idea: dos listas de la compra',
        codigo: `compra   pan  jugo
Ana       2    3
Beto      1    0

precio   A   B      (dos tiendas)
pan      5   4
jugo     4   6

Ana en A: 2·5 + 3·4 = 22`,
        subtitulos: [
          'Una tabla dice qué compra cada uno. La otra, los precios.',
          'Fila de Ana por columna de la tienda A: lo que paga allí.',
          'Hazlo con todas las filas y columnas y tienes el producto.',
        ],
      },
      {
        titulo: '¿Encajan?',
        codigo: `personas × PRODUCTOS
           PRODUCTOS × tiendas

lo de en medio tiene que coincidir

resultado: personas × tiendas`,
        subtitulos: [
          'Lo de en medio tiene que ser lo mismo: los productos.',
          'Lo de fuera es el tamaño del resultado.',
          'Si no coincide, la cuenta no tiene sentido: hay que avisar.',
        ],
      },
      {
        titulo: 'Una matriz que mueve puntos',
        codigo: `espejo    punto   resultado

-1  0       3        -3
 0  1   ·   2    =    2`,
        subtitulos: [
          'Un punto se escribe de pie, como una columna.',
          'Esta matriz lo refleja, como un espejo.',
          'Con otros números, la misma cuenta lo gira o lo agranda.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: multiplicar casilla con casilla
[[1*5, 2*6],
 [3*7, 4*8]]

# Bien: fila entera por columna entera
1*5 + 2*7`,
        subtitulos: [
          'El error más común: multiplicar cada casilla con la de su mismo sitio.',
          'Cada casilla del resultado necesita una fila y una columna enteras.',
          'Comprueba la primera a mano.',
        ],
      },
    ],
    traza: {
      codigo: `notas = [[4, 5], [3, 2], [5, 5]]
print(len(notas), len(notas[0]))
print(notas[1][0])
segundo = [fila[1] for fila in notas]
print(segundo)
dobles = [[n * 2 for n in fila] for fila in notas]
print(dobles)`,
      notas: {
        1: 'Tres estudiantes con dos notas cada uno.',
        2: '3 filas y 2 columnas.',
        3: 'Fila 1, columna 0. Se cuenta desde 0.',
        4: 'Una columna: el mismo sitio de cada fila.',
        5: 'Todas las segundas notas.',
        6: 'Una lista dentro de otra crea una matriz nueva.',
        7: 'La original no cambió.',
        fin: 'Sacar una fila es fácil: notas[1]. Para sacar una columna hay que recorrer las filas.',
      },
    },
    quiz: {
      pregunta: 'En ese ejemplo, ¿cuánto vale notas[2][0]?',
      expr: 'notas[2][0]',
      opciones: ['2', '5', '3'],
      correcta: 1,
      porque: ['Esa es notas[1][1].', 'Eso es: la tercera fila, primera nota.', 'Esa es notas[1][0].'],
    },
    guiado: {
      enunciado: 'Completa **sumar(a, b)**: suma dos matrices del mismo tamaño, casilla a casilla. Si no tienen las mismas filas, falla.',
      codigo: `def sumar(a, b):
    if len(a) ___ len(b):
        raise ___("No tienen las mismas filas")
    return [[x + y for x, y in ___(f, g)] for f, g in zip(a, b)]`,
      huecos: [
        { ok: ['!='], pista: 'Distinto de.' },
        { ok: ['ValueError'], pista: 'El error de Python para un valor que no sirve.' },
        { ok: ['zip'], pista: 'Junta dos listas por parejas. Ya se usa al final de la línea.' },
      ],
      comprueba: 'sumar([[1, 2]], [[3, 4]]) == [[4, 6]]',
    },
  },

  'mc-8': {
    corto: 'El método de Gauss',
    min: 14,
    ejemplos: ['resolver([[2, 1], [1, 1]], [11, 7])', 'clasificar([[1, 2], [2, 4]], [3, 7])', 'parabola((0, 1), (1, 2), (2, 5))'],
    video: [
      {
        titulo: 'La idea: dos recibos',
        codigo: `Recibo 1:   3 empanadas + 1 jugo  =  14
Recibo 2:   1 empanada  + 1 jugo  =   6

resto:      2 empanadas           =   8

1 empanada = 4      1 jugo = 2`,
        subtitulos: [
          'Al restar los recibos desaparece el jugo.',
          'Con una sola cosa por saber, es fácil.',
          'El método de Gauss es hacer eso en orden, hasta el final.',
        ],
      },
      {
        titulo: 'Una columna cada vez',
        codigo: `2  4 | 10      divide la fila entre 2
3  7 | 17

1  2 |  5      fila 2 menos 3 veces la fila 1
3  7 | 17

1  2 |  5
0  1 |  2      en la primera columna solo queda un 1`,
        subtitulos: [
          'Primero deja un 1 en el pivote.',
          'Después resta esa fila a las demás para que quede un 0.',
          'Pasa a la columna siguiente y repite.',
        ],
      },
      {
        titulo: 'Tres finales posibles',
        codigo: `1  0 | 4
0  1 | 2      una solución

1  2 | 3
0  0 | 1      0 = 1: ninguna

1  2 | 3
0  0 | 0      0 = 0: sobraba una ecuación, infinitas`,
        subtitulos: [
          'Un pivote en cada columna: hay una solución.',
          'Una fila de ceros con otro número al final es imposible.',
          'Una fila entera de ceros no dice nada nuevo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `0  1 | 5
1  1 | 7

# Mal: dividir la primera fila entre 0
# Bien: cambiar las dos filas de sitio

1  1 | 7
0  1 | 5`,
        subtitulos: [
          'El error más común: creer que el pivote ya está en su sitio.',
          'Si hay un 0, busca más abajo una fila que sirva y súbela.',
          'Puede pasar en cualquier columna, no solo en la primera.',
        ],
      },
    ],
    traza: {
      codigo: `from fractions import Fraction
print(0.1 + 0.2 == 0.3)
decimo = Fraction(1, 10)
print(decimo + decimo * 2 == Fraction(3, 10))
fila = [Fraction(4), Fraction(6), Fraction(10)]
primero = fila[0]
fila = [n / primero for n in fila]
print(fila[1], fila[2])`,
      notas: {
        1: 'Fracciones exactas. Vienen con Python.',
        2: 'Con decimales, el computador redondea: sale False.',
        3: 'Un décimo exacto.',
        4: 'Con fracciones sale True.',
        5: 'Una fila con tres números.',
        6: 'Guarda el primero antes de cambiar la fila.',
        7: 'Divide toda la fila entre él.',
        8: '6/4 es 3/2, y 10/4 es 5/2. Se simplifican solas.',
        fin: 'Con Fraction, un 0 es un 0 de verdad. Así sabes si hay pivote.',
      },
    },
    quiz: {
      pregunta: 'Al terminar te queda la fila 0 0 0 con un 0 al final, y no falta nada más por mirar. ¿Qué significa?',
      opciones: ['No hay solución', 'Esa ecuación sobraba', 'x, y, z valen 0'],
      correcta: 1,
      porque: ['Eso sería con un número distinto de 0 al final.', 'Eso es: 0 = 0 siempre es verdad. Faltan datos y hay infinitas soluciones.', 'La fila no dice nada de cuánto valen.'],
    },
    guiado: {
      enunciado: 'Completa **quitar(fila, otra, veces)**: resta a una fila otra multiplicada por un número. Devuelve una lista nueva.',
      codigo: `def quitar(fila, otra, veces):
    return [x ___ veces ___ y for x, y in ___(fila, otra)]`,
      huecos: [
        { ok: ['-'], pista: 'Se resta.' },
        { ok: ['*'], pista: 'La otra fila va multiplicada.' },
        { ok: ['zip'], pista: 'Recorre las dos filas a la vez.' },
      ],
      comprueba: 'quitar([3, 7, 17], [1, 2, 5], 3) == [0, 1, 2]',
    },
  },
};
