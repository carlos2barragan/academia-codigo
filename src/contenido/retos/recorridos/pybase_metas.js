// El recorrido "Mira → Entiende → Practica guiado" de los proyectos de cada módulo de Python paso a paso
// (pb-m1 a pb-m4). Cada ejemplo es PARECIDO al proyecto, nunca su solución. Formato: ver FORMATO.md.

module.exports = {
  'pb-m1': {
    corto: 'Calculadora de propinas',
    min: 8,
    ejemplos: ['pago_por_persona(100, 10, 2)', 'pago_por_persona(60, 0, 3)', 'pago_por_persona(80, 25, 1)'],
    video: [
      {
        titulo: 'La idea: un paso por línea',
        codigo: `def ahorro_total(sueldo, porcentaje, meses):
    cada_mes = sueldo * porcentaje / 100
    total = cada_mes * meses
    return total`,
        subtitulos: [
          'Un programa es una lista de cuentas pequeñas, una detrás de otra.',
          'Cada resultado se guarda en una variable con un nombre claro.',
          'La línea siguiente usa lo que guardó la anterior.',
          'Al final, return entrega el resultado.',
        ],
      },
      {
        titulo: 'Sacar un porcentaje',
        codigo: `precio = 80
descuento = 25                       # significa 25 %
rebaja = precio * descuento / 100    # 20.0
a_pagar = precio - rebaja            # 60.0`,
        subtitulos: [
          '"Por ciento" quiere decir "de cada 100".',
          'Por eso se multiplica por el porcentaje y se divide entre 100.',
          'Con la parte calculada, la restas (un descuento) o la sumas (un extra).',
        ],
      },
      {
        titulo: 'Repartir con /',
        codigo: `90 / 3     # 30.0
10 / 4     # 2.5`,
        subtitulos: [
          'La barra / divide: sirve para repartir en partes iguales.',
          'El resultado siempre lleva decimales, aunque sea exacto: 30.0.',
          'Primero junta todo lo que hay que pagar y después reparte.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `30 + 6 / 3      # 32.0  mal: solo divide el 6
(30 + 6) / 3    # 12.0  bien: divide la suma`,
        subtitulos: [
          'El error más común: dividir antes de tiempo.',
          'Python hace la división antes que la suma, como en el cole.',
          'Usa paréntesis, o guarda la suma en una variable y divide en otra línea.',
          'Otro clásico: sumar 25 en vez del 25 % del precio.',
        ],
      },
    ],
    traza: {
      codigo: `def ahorro_total(sueldo, porcentaje, meses):
    cada_mes = sueldo * porcentaje / 100
    total = cada_mes * meses
    return total

dinero = ahorro_total(1000, 20, 3)
print(dinero)`,
      notas: {
        6: 'Python llama a ahorro_total: sueldo vale 1000, porcentaje 20 y meses 3.',
        2: 'Saca el 20 % de 1000 y lo guarda en cada_mes: 200.0.',
        3: 'Usa lo que acaba de guardar: 200.0 por 3 meses.',
        4: 'Entrega el total a quien llamó a la función.',
        7: 'El resultado quedó en dinero. Ahora lo imprime.',
        fin: 'Fin. Una cuenta grande resuelta en tres líneas pequeñas.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve ahorro_total(500, 10, 4)?',
      expr: 'ahorro_total(500, 10, 4)',
      opciones: ['50.0', '200.0', '540'],
      correcta: 1,
      porque: [
        '50.0 es lo que ahorra en un solo mes. Falta multiplicar por los 4 meses.',
        'Eso es. El 10 % de 500 es 50.0, y 4 meses de 50.0 son 200.0.',
        '540 sale de sumar 500 + 10 * 4. El 10 es un porcentaje, no una cantidad de dinero.',
      ],
    },
    guiado: {
      enunciado: 'Una compra a plazos: completa **cuota_mensual(precio, descuento, meses)** para que quite el descuento (en %) y reparta lo que queda entre los meses.',
      codigo: `def cuota_mensual(precio, descuento, meses):
    rebaja = precio * descuento ___ 100
    queda = precio ___ rebaja
    ___ queda / ___`,
      huecos: [
        { ok: ['/'], pista: 'Un porcentaje es "de cada 100": hay que dividir.' },
        { ok: ['-'], pista: 'Es un descuento: se quita del precio.' },
        { ok: ['return'], pista: 'La palabra que entrega el resultado.' },
        { ok: ['meses'], pista: 'El parámetro que dice entre cuántas partes se reparte.' },
      ],
      comprueba: 'cuota_mensual(200, 10, 3) == 60 and cuota_mensual(90, 0, 3) == 30',
    },
  },

  'pb-m2': {
    corto: 'Taquilla del cine',
    min: 9,
    ejemplos: ['precio_entrada(30, False)', 'precio_entrada(8, True)', 'precio_entrada(70, True)'],
    video: [
      {
        titulo: 'La idea: dos decisiones',
        codigo: `# 1) ¿cuánto cuesta según la distancia?
# 2) ¿es de noche? entonces se ajusta ese precio`,
        subtitulos: [
          'Un taxi decide dos cosas: la tarifa y si hay recargo nocturno.',
          'Son preguntas independientes: una no cambia la otra.',
          'Resuelve la primera, guarda el precio y después ajústalo.',
        ],
      },
      {
        titulo: 'Elegir una entre tres',
        codigo: `if km < 5:
    precio = 8
elif km >= 20:
    precio = 30
else:
    precio = 15`,
        subtitulos: [
          'if, elif y else forman una sola pregunta: solo entra una rama.',
          'km < 5 es "menos de 5": con 5 justos ya no entra.',
          'km >= 20 es "20 o más": con 20 justos sí entra.',
          'else se queda con todo lo demás.',
        ],
      },
      {
        titulo: 'El segundo if, aparte',
        codigo: `if es_noche:
    precio = precio + 3
return precio`,
        subtitulos: [
          'es_noche ya vale True o False: se puede preguntar tal cual.',
          'Este if va aparte, a la misma altura que el primero.',
          'Cambia el precio que ya habías guardado.',
          'return va al final, cuando todo está decidido.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def precio_taxi(km, es_noche):
    if km < 5:
        return 8            # mal: se va ya, sin mirar es_noche

def precio_taxi(km, es_noche):
    if km < 5:
        precio = 8          # bien: guarda y sigue`,
        subtitulos: [
          'El error más común: devolver dentro del primer if.',
          'return termina la función: lo de abajo no llega a ejecutarse.',
          'Guarda el precio en una variable y deja el return para el final.',
          'Otro clásico: confundir < con <= justo en el límite.',
        ],
      },
    ],
    traza: {
      codigo: `def precio_taxi(km, es_noche):
    if km < 5:
        precio = 8
    elif km >= 20:
        precio = 30
    else:
        precio = 15
    if es_noche:
        precio = precio + 3
    return precio

a = precio_taxi(25, True)
print(a)`,
      notas: {
        12: 'Llama a precio_taxi con 25 kilómetros y es_noche en True.',
        2: '¿25 es menor que 5? No. Pasa a la siguiente pregunta.',
        4: '¿25 es 20 o más? Sí: entra en esta rama y se salta el else.',
        5: 'Guarda 30 en precio. Todavía no devuelve nada.',
        8: 'Segunda decisión, aparte: ¿es de noche? Sí.',
        9: 'Suma el recargo al precio guardado: 30 + 3.',
        10: 'Ya está todo decidido: devuelve el precio.',
        13: 'Imprime lo que devolvió la función.',
        fin: 'Fin. Dos decisiones, una detrás de otra, y un solo return.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve precio_taxi(5, False)?',
      expr: 'precio_taxi(5, False)',
      opciones: ['8', '15', '18'],
      correcta: 1,
      porque: [
        '8 es para menos de 5. Con 5 justos, km < 5 es falso.',
        'Eso es. No es menos de 5 ni 20 o más: cae en else, y de día no hay recargo.',
        '18 llevaría el recargo de noche, pero es_noche es False.',
      ],
    },
    guiado: {
      enunciado: 'Alquiler de bicis: menos de 2 horas, 4; 8 horas o más, 15; el resto, 10. Con cupón se quita 1.',
      codigo: `def alquiler(horas, tiene_cupon):
    if horas ___ 2:
        precio = 4
    ___ horas ___ 8:
        precio = 15
    ___:
        precio = 10
    if tiene_cupon:
        precio = precio - 1
    ___ precio`,
      huecos: [
        { ok: ['<'], pista: '"Menos de 2": el 2 no entra.' },
        { ok: ['elif'], pista: 'La palabra para "si no, y además pasa esto otro".' },
        { ok: ['>='], pista: '"8 o más": el 8 sí entra.' },
        { ok: ['else'], pista: 'La rama para todo lo demás, sin condición.' },
        { ok: ['return'], pista: 'La palabra que entrega el resultado.' },
      ],
      comprueba: 'alquiler(1, False) == 4 and alquiler(2, False) == 10 and alquiler(8, True) == 14',
    },
  },

  'pb-m3': {
    corto: 'Resumen de notas',
    min: 9,
    ejemplos: ['resumen([4, 6, 8])', 'resumen([])', 'resumen([5])'],
    video: [
      {
        titulo: 'La idea: una vuelta, varias cuentas',
        codigo: `total = 0
calurosos = 0
for t in temperaturas:
    total += t
    if t >= 30:
        calurosos += 1`,
        subtitulos: [
          'Recorres la lista una sola vez y llevas varias cuentas a la vez.',
          'Cada cuenta es una variable que nace antes del for.',
          'total suma los valores; calurosos solo cuenta los que cumplen la condición.',
          'total += t es lo mismo que total = total + t.',
        ],
      },
      {
        titulo: 'El campeón: empieza por el primero',
        codigo: `minima = temperaturas[0]
for t in temperaturas:
    if t < minima:
        minima = t`,
        subtitulos: [
          'Para el más bajo o el más alto, guarda un "campeón hasta ahora".',
          'El primer campeón es el primer dato de la lista.',
          'Cada dato lo reta: si lo supera, ocupa su sitio.',
          'Para el más alto se compara al revés, con >.',
        ],
      },
      {
        titulo: 'Media, lista vacía y respuesta',
        codigo: `if not temperaturas:
    return [0, 0, 0]
# ... aquí van las cuentas ...
media = total / len(temperaturas)
return [media, calurosos, minima]`,
        subtitulos: [
          'La lista vacía se resuelve lo primero: no hay primer dato ni se puede dividir entre 0.',
          'La media es la suma dividida entre cuántos hay: len los cuenta.',
          'Puedes devolver varios resultados juntos, dentro de una lista.',
          'El orden de esa lista importa: ponlo como lo pide el enunciado.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `for t in temperaturas:
    total = 0          # mal: se borra en cada vuelta
    total += t
    return total       # mal: sale en la primera vuelta

total = 0              # bien: antes del for
for t in temperaturas:
    total += t
return total           # bien: fuera del for`,
        subtitulos: [
          'El error más común: poner dentro del for lo que va fuera.',
          'Lo que empieza una cuenta va antes del bucle.',
          'El return va después del bucle, sin la sangría del for.',
        ],
      },
    ],
    traza: {
      codigo: `puntos = [12, 30, 6]
total = 0
grandes = 0
menor = puntos[0]
for p in puntos:
    total += p
    if p >= 10:
        grandes += 1
    if p < menor:
        menor = p
print([total, grandes, menor])`,
      notas: {
        1: 'La lista de puntos que vamos a resumir.',
        2: 'La suma empieza en 0.',
        3: 'El contador de puntos grandes también empieza en 0.',
        4: 'El primer campeón de "el menor" es el primer dato: 12.',
        5: 'Toma el siguiente dato en p. Cuando no quedan más, sale del bucle.',
        6: 'Suma el dato al total.',
        7: '¿El dato es 10 o más?',
        8: 'Sí lo es: un grande más.',
        9: '¿El dato es más pequeño que el campeón?',
        10: 'Sí: este dato pasa a ser el menor.',
        11: 'Con el bucle terminado, junta las tres cuentas en una lista.',
        fin: 'Fin. Un solo recorrido y tres respuestas.',
      },
    },
    quiz: {
      pregunta: 'Con esos datos, ¿cuánto vale total / len(puntos)?',
      expr: 'total / len(puntos)',
      opciones: ['16.0', '48', '3'],
      correcta: 0,
      porque: [
        'Eso es. 48 entre 3 datos son 16.0: esa es la media.',
        '48 es la suma. La media divide la suma entre cuántos datos hay.',
        '3 es len(puntos), cuántos datos hay. Falta dividir la suma entre él.',
      ],
    },
    guiado: {
      enunciado: 'Completa **ventas(importes)**: devuelve [media, cuántas son de 100 o más, la venta más pequeña]. Sin ventas, [0, 0, 0].',
      codigo: `def ventas(importes):
    if ___ importes:
        return [0, 0, 0]
    total = 0
    grandes = 0
    menor = importes[0]
    for x in importes:
        total ___ x
        if x >= 100:
            grandes += ___
        if x < menor:
            menor = ___
    return [total / ___(importes), grandes, menor]`,
      huecos: [
        { ok: ['not'], pista: 'La palabra que convierte la condición en "si está vacía".' },
        { ok: ['+='], pista: 'El símbolo que suma y guarda en la misma variable.' },
        { ok: ['1'], pista: 'Cada venta grande cuenta como una.' },
        { ok: ['x'], pista: 'El nuevo campeón es el dato que se está mirando.' },
        { ok: ['len'], pista: 'La función que dice cuántos elementos hay.' },
      ],
      comprueba: 'ventas([50, 150]) == [100.0, 1, 50] and ventas([]) == [0, 0, 0]',
    },
  },

  'pb-m4': {
    corto: 'La palabra más repetida',
    min: 10,
    ejemplos: ['mas_repetida("sol mar sol")', 'mas_repetida("Pan pan vino")', 'mas_repetida("")'],
    video: [
      {
        titulo: 'La idea: preparar el texto',
        codigo: `frase = "Rojo azul ROJO"
frase.lower()            # "rojo azul rojo"
frase.lower().split()    # ["rojo", "azul", "rojo"]`,
        subtitulos: [
          'Primero se prepara el texto, luego se cuenta y al final se elige.',
          'lower() lo pasa todo a minúsculas: así Rojo y ROJO son iguales.',
          'split() corta por los espacios y entrega una lista de palabras.',
          'Si el texto está vacío, split() da una lista vacía.',
        ],
      },
      {
        titulo: 'Contar con un diccionario',
        codigo: `conteo = {}
for color in ["rojo", "azul", "rojo"]:
    conteo[color] = conteo.get(color, 0) + 1
# conteo -> {"rojo": 2, "azul": 1}`,
        subtitulos: [
          'El diccionario es una libreta: cada palabra con su número de veces.',
          'get(color, 0) lee lo apuntado, o 0 si aún no está.',
          'A eso se le suma 1 y se vuelve a apuntar.',
        ],
      },
      {
        titulo: 'Elegir al ganador',
        codigo: `ganador = None
record = 0
for color, n in conteo.items():
    if n > record:
        ganador = color
        record = n`,
        subtitulos: [
          'items() da cada palabra junto con su cuenta.',
          'Se guarda quién va ganando y cuál es su récord.',
          'Con > solo cambia si alguien lo supera: en empate gana el primero.',
          'Si no hay nada que mirar, ganador se queda en None.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `if n >= record:    # mal: en empate gana el último
if n > record:     # bien: en empate se queda el primero

frase.split()            # mal: "Rojo" y "rojo" cuentan aparte
frase.lower().split()    # bien`,
        subtitulos: [
          'El error más común: desempatar al revés con >=.',
          'El diccionario respeta el orden en que apareció cada palabra.',
          'Y no olvides las minúsculas antes de contar.',
        ],
      },
    ],
    traza: {
      codigo: `frase = "Rojo azul rojo"
palabras = frase.lower().split()
conteo = {}
for color in palabras:
    conteo[color] = conteo.get(color, 0) + 1
ganador = None
record = 0
for color, n in conteo.items():
    if n > record:
        ganador, record = color, n
print(ganador)`,
      notas: {
        1: 'El texto tal como llega, con una mayúscula.',
        2: 'Todo a minúsculas y cortado en palabras.',
        3: 'La libreta para contar empieza vacía.',
        4: 'Toma la siguiente palabra. Cuando no quedan, sale del bucle.',
        5: 'Lee cuántas llevaba (0 si es nueva), suma 1 y lo apunta.',
        6: 'Todavía no hay ganador.',
        7: 'El récord empieza en 0: cualquier cuenta lo supera.',
        8: 'Recorre la libreta: cada color con su cuenta.',
        9: '¿Esta cuenta supera el récord?',
        10: 'Sí: guarda el nuevo ganador y su récord a la vez.',
        11: 'Imprime quién quedó ganando.',
        fin: 'Fin. Preparar, contar y elegir.',
      },
    },
    quiz: {
      pregunta: 'En {"mate": 3, "té": 3}, comparando con > como en el ejemplo, ¿quién gana?',
      opciones: ['"mate"', '"té"', 'Ninguno'],
      correcta: 0,
      porque: [
        'Eso es. "mate" pone el récord en 3, y 3 no es mayor que 3: nadie se lo quita.',
        '"té" ganaría con >=, porque empatar bastaría para cambiar.',
        'Siempre queda alguien: el primero supera el récord inicial de 0.',
      ],
    },
    guiado: {
      enunciado: 'Completa **fruta_favorita(texto)**: la fruta más nombrada, en minúsculas. Si empatan, la primera; sin texto, None.',
      codigo: `def fruta_favorita(texto):
    conteo = {}
    for fruta in texto.___().___():
        conteo[fruta] = conteo.___(fruta, 0) + 1
    ganadora = None
    record = 0
    for fruta, n in conteo.___():
        if n ___ record:
            ganadora = fruta
            record = n
    return ganadora`,
      huecos: [
        { ok: ['lower'], pista: 'El método que pasa a minúsculas.' },
        { ok: ['split'], pista: 'El método que corta el texto en palabras.' },
        { ok: ['get'], pista: 'El método que lee una clave y da 0 si no está.' },
        { ok: ['items'], pista: 'El método que da cada clave con su valor.' },
        { ok: ['>'], pista: 'Solo cambia si supera el récord; empatar no vale.' },
      ],
      comprueba: 'fruta_favorita("Kiwi uva KIWI") == "kiwi" and fruta_favorita("uva pera") == "uva" and fruta_favorita("") is None',
    },
  },
};
