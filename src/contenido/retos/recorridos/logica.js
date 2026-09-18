// El recorrido "Mira → Entiende → Practica guiado" de la ruta de pensamiento lógico (log-1 a log-9).
// Cada ejemplo es PARECIDO al reto, nunca su solución. Formato: ver FORMATO.md.

module.exports = {
  'log-1': {
    corto: 'Repartir en dos listas',
    min: 8,
    ejemplos: ['separar([1, 2, 3, 4, 5])', 'separar([])', 'separar([1, 3, 5])'],
    video: [
      {
        titulo: 'La idea: pensar antes de teclear',
        codigo: `# Recibo: una lista de edades
# Devuelvo: adultos por un lado, menores por otro
# Normal: [20, 8, 35] -> [20, 35] y [8]
# Vacío:  []          -> [] y []`,
        subtitulos: [
          'Antes de programar: ¿qué recibo y qué tengo que devolver?',
          'Escribe ejemplos a mano, incluido el vacío y el raro.',
          'Luego los pasos en español, y solo al final el código.',
          'Esos ejemplos son tus pruebas para saber si terminaste.',
        ],
      },
      {
        titulo: 'Dos cajas y un recorrido',
        codigo: `adultos = []
menores = []
for e in edades:
    if e >= 18:
        adultos.append(e)
    else:
        menores.append(e)`,
        subtitulos: [
          'Prepara dos listas vacías antes del for.',
          'Cada dato va a una sola caja: if o else.',
          'append lo pone al final, así se conserva el orden original.',
        ],
      },
      {
        titulo: 'El resto y las dos respuestas',
        codigo: `15 % 5     # 0  (es múltiplo de 5)
17 % 5     # 2  (sobran 2)

return adultos, menores    # devuelve las dos juntas`,
        subtitulos: [
          '% es el módulo: da lo que sobra al dividir.',
          'Si el resto es 0, la división es exacta. Entre 2 eso significa "es par".',
          'Con una coma, return entrega dos cosas a la vez: eso es una tupla.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `for e in edades:
    adultos = []           # mal: la caja se vacía en cada vuelta
    adultos.append(e)

adultos = []               # bien: una sola vez, antes
for e in edades:
    adultos.append(e)`,
        subtitulos: [
          'El error más común: crear las listas dentro del for.',
          'Al final solo quedaría el último dato.',
          'Otro clásico: meter el return dentro del bucle y salir en la primera vuelta.',
        ],
      },
    ],
    traza: {
      codigo: `edades = [20, 8, 35]
adultos = []
menores = []
for e in edades:
    if e >= 18:
        adultos.append(e)
    else:
        menores.append(e)
print((adultos, menores))`,
      notas: {
        1: 'La lista de partida.',
        2: 'Primera caja, vacía.',
        3: 'Segunda caja, vacía.',
        4: 'Toma la siguiente edad. Cuando no quedan, sale del bucle.',
        5: '¿Esta edad es 18 o más?',
        6: 'Sí: va a adultos.',
        8: 'No: va a menores.',
        9: 'Enseña las dos listas juntas.',
        fin: 'Fin. Cada edad quedó en una caja y en su orden.',
      },
    },
    quiz: {
      pregunta: 'Con ese reparto, ¿qué vale (adultos, menores)?',
      expr: '(adultos, menores)',
      opciones: ['([20, 35], [8])', '([35, 20], [8])', '([8], [20, 35])'],
      correcta: 0,
      porque: [
        'Eso es. 20 entró antes que 35, y primero van los adultos.',
        'append añade al final: se conserva el orden de la lista original, no se ordena.',
        'El orden de la tupla es el que escribes: primero adultos, después menores.',
      ],
    },
    guiado: {
      enunciado: 'Completa **separar_triples(nums)**: devuelve (los múltiplos de 3, todos los demás).',
      codigo: `def separar_triples(nums):
    triples = ___
    otros = []
    for n in nums:
        if n ___ 3 == 0:
            triples.___(n)
        ___:
            otros.append(n)
    return triples, ___`,
      huecos: [
        { ok: ['[]', 'list()'], pista: 'Una lista vacía.' },
        { ok: ['%'], pista: 'El símbolo que da el resto de una división.' },
        { ok: ['append'], pista: 'El método que añade al final de una lista.' },
        { ok: ['else'], pista: 'La rama para cuando la condición no se cumple.' },
        { ok: ['otros'], pista: 'La segunda caja: se devuelve junto a la primera.' },
      ],
      comprueba: 'separar_triples([3, 4, 6, 7]) == ([3, 6], [4, 7]) and separar_triples([]) == ([], [])',
    },
  },

  'log-2': {
    corto: 'El mayor sin max',
    min: 8,
    ejemplos: ['mayor([3, 9, 2])', 'mayor([-5, -2, -9])', 'mayor([7])'],
    video: [
      {
        titulo: 'La idea: el campeón hasta ahora',
        codigo: `larga = palabras[0]
for p in palabras[1:]:
    if len(p) > len(larga):
        larga = p`,
        subtitulos: [
          'Buscas la palabra más larga: te quedas con la primera como campeona.',
          'Las demás la retan una por una; si alguna la supera, ocupa su sitio.',
          'palabras[1:] es la lista sin el primer elemento.',
          'En cada vuelta es verdad que larga es la mejor de lo ya visto.',
        ],
      },
      {
        titulo: 'Cuando no hay respuesta',
        codigo: `def promedio(nums):
    if not nums:
        raise ValueError("no hay datos")
    return sum(nums) / len(nums)`,
        subtitulos: [
          'El promedio de nada no existe: la función no debe inventarlo.',
          'not nums es verdadero cuando la lista está vacía.',
          'raise lanza un error y la función se detiene ahí.',
          'ValueError significa "el valor que me diste no sirve".',
        ],
      },
      {
        titulo: 'Prueba los casos borde',
        codigo: `[]             # vacío
["sol"]        # un solo elemento
["a", "b"]     # empate
[-5, -2]       # negativos`,
        subtitulos: [
          'Un caso borde es una entrada extrema o rara.',
          'Antes de dar algo por bueno, prueba vacío, uno solo, repetidos y negativos.',
          'Decide qué debe pasar en cada uno antes de escribir el código.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `barato = 0                # mal: ningún precio baja de 0
barato = precios[0]       # bien: un dato de verdad`,
        subtitulos: [
          'El error más común: empezar el campeón en 0.',
          'Buscando el precio más barato, ninguno gana al 0 y sale un dato que no existe.',
          'Con el más alto pasa igual si todos los números son negativos.',
          'Empieza siempre con un elemento de la propia lista.',
        ],
      },
    ],
    traza: {
      codigo: `precios = [8, 3, 5]
barato = precios[0]
for p in precios[1:]:
    if p < barato:
        barato = p
print(barato)`,
      notas: {
        1: 'Tres precios.',
        2: 'El primer campeón es el primer precio: 8.',
        3: 'Toma el siguiente precio del resto de la lista. Si no quedan, sale.',
        4: '¿Este precio es menor que el campeón?',
        5: 'Sí: pasa a ser el nuevo campeón.',
        6: 'El campeón final es el más barato.',
        fin: 'Fin. Salió 3 sin usar ninguna función especial.',
      },
    },
    quiz: {
      pregunta: 'Buscas la temperatura más alta de [-7, -3] y empiezas el campeón en 0. ¿Qué sale?',
      opciones: ['-3', '0', '-7'],
      correcta: 1,
      porque: [
        '-3 es la respuesta correcta, pero este código no la encuentra: -3 no es mayor que 0.',
        'Eso es. Ningún negativo supera al 0, así que sale un valor que ni está en la lista.',
        '-7 es el primero, pero el campeón no empezó con él, sino con 0.',
      ],
    },
    guiado: {
      enunciado: 'Completa **mas_corta(palabras)**: devuelve la palabra más corta y, si no hay ninguna, lanza ValueError.',
      codigo: `def mas_corta(palabras):
    if ___ palabras:
        ___ ValueError("no hay palabras")
    corta = palabras[___]
    for p in palabras[1:]:
        if len(p) ___ len(corta):
            corta = ___
    return corta`,
      huecos: [
        { ok: ['not'], pista: 'La palabra que convierte la condición en "si está vacía".' },
        { ok: ['raise'], pista: 'La palabra que lanza un error.' },
        { ok: ['0'], pista: 'La posición del primer elemento.' },
        { ok: ['<'], pista: 'La nueva debe ser más corta: ¿menor o mayor?' },
        { ok: ['p'], pista: 'La palabra que acaba de ganar.' },
      ],
      comprueba: 'mas_corta(["casa", "sol", "ventana"]) == "sol" and mas_corta(["uno"]) == "uno"',
    },
  },

  'log-3': {
    corto: 'Reglas con excepciones',
    min: 8,
    ejemplos: ['es_bisiesto(2024)', 'es_bisiesto(1900)', 'es_bisiesto(2000)', 'es_bisiesto(2023)'],
    video: [
      {
        titulo: 'La idea: reglas con excepciones',
        codigo: `# Regla:      los pedidos de menos de 50 pagan envío
# Excepción:  los socios no lo pagan
# Excepción de la excepción: si es urgente, se paga siempre`,
        subtitulos: [
          'Muchas reglas del mundo real traen un "excepto" y un "salvo".',
          'La clave es el orden en que haces las preguntas.',
          'Pregunta primero por el caso más específico, el que manda sobre los demás.',
        ],
      },
      {
        titulo: '¿Se puede dividir?',
        codigo: `12 % 3 == 0    # True
14 % 3 == 0    # False`,
        subtitulos: [
          '% da lo que sobra al dividir.',
          'Si sobra 0, el primer número es divisible entre el segundo.',
          '== compara y responde True o False.',
        ],
      },
      {
        titulo: 'De lo específico a lo general',
        codigo: `def paga_envio(total, es_socio, es_urgente):
    if es_urgente:
        return True
    if es_socio:
        return False
    return total < 50`,
        subtitulos: [
          'La primera pregunta es la excepción que gana a todo.',
          'Si no se cumple, se mira la siguiente excepción.',
          'La regla general queda al final.',
          'total < 50 ya es True o False: se devuelve tal cual.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `if total < 50:        # mal: la regla general primero
    return True
if es_socio:          # un socio con 20 nunca llega aquí
    return False`,
        subtitulos: [
          'El error más común: preguntar primero por la regla general.',
          'Como return termina la función, la excepción no se mira nunca.',
          'Si juntas condiciones con and y or, pon paréntesis para que se lea claro.',
        ],
      },
    ],
    traza: {
      codigo: `def premio(numero):
    if numero % 10 == 0:
        return "grande"
    if numero % 2 == 0:
        return "pequeño"
    return "nada"

print(premio(20))
print(premio(6))
print(premio(7))`,
      notas: {
        8: 'Primera prueba, con el 20.',
        2: 'Primero la pregunta más específica: ¿es divisible entre 10?',
        3: 'Sí lo es: premio grande, y la función termina aquí.',
        4: 'No era divisible entre 10. Ahora la más general: ¿entre 2?',
        5: 'Sí lo es: premio pequeño.',
        6: 'No cumplió ninguna: no hay premio.',
        9: 'Segunda prueba, con el 6.',
        10: 'Tercera prueba, con el 7.',
        fin: 'Fin. El 20 también es par, pero la pregunta específica fue antes.',
      },
    },
    quiz: {
      pregunta: 'Si en premio preguntaras primero por % 2 y después por % 10, ¿qué daría premio(20)?',
      opciones: ['"grande"', '"pequeño"', '"nada"'],
      correcta: 1,
      porque: [
        'No llegaría a esa pregunta: el return de la primera ya habría terminado la función.',
        'Eso es. 20 es par, así que sale ahí y la excepción nunca se mira.',
        '"nada" es solo para los que no cumplen ninguna condición.',
      ],
    },
    guiado: {
      enunciado: 'Regla: hay clase salvo los domingos (días múltiplos de 7). Un festivo no hay clase, **salvo** que haya examen.',
      codigo: `def hay_clase(dia, es_festivo, hay_examen):
    if hay_examen:
        return ___
    if ___:
        return False
    return dia ___ 7 ___ 0`,
      huecos: [
        { ok: ['True'], pista: 'Con examen hay clase siempre. Va con mayúscula inicial.' },
        { ok: ['es_festivo'], pista: 'El parámetro que dice si es festivo.' },
        { ok: ['%'], pista: 'El símbolo que da el resto de una división.' },
        { ok: ['!='], pista: 'Hay clase cuando el resto es distinto de 0.' },
      ],
      comprueba: 'hay_clase(3, False, False) and not hay_clase(7, False, False) and not hay_clase(3, True, False) and hay_clase(7, True, True)',
    },
  },

  'log-4': {
    corto: 'Segundo mayor distinto',
    min: 8,
    ejemplos: ['segundo_mayor([4, 9, 1, 7])', 'segundo_mayor([5, 5, 3])', 'segundo_mayor([2, 2, 2])'],
    video: [
      {
        titulo: 'La idea: quitar los repetidos',
        codigo: `notas = [7, 9, 9, 7]
set(notas)         # {7, 9}
len(set(notas))    # 2`,
        subtitulos: [
          'Un set (conjunto) guarda cada valor una sola vez.',
          'set(lista) crea uno nuevo; la lista original no cambia.',
          'len dice cuántos valores distintos hay.',
        ],
      },
      {
        titulo: 'Trabajar con un conjunto',
        codigo: `equipo = {"Ana", "Luis", "Eva"}
equipo.remove("Luis")     # quedan Ana y Eva

temperaturas = {18, 25, 21}
max(temperaturas)         # 25
sorted(temperaturas)      # [18, 21, 25]`,
        subtitulos: [
          'remove saca un valor del conjunto.',
          'max y min funcionan igual que en una lista.',
          'Un conjunto no tiene posiciones: no puedes pedir el elemento 0.',
          'sorted lo convierte en una lista ordenada de menor a mayor.',
        ],
      },
      {
        titulo: 'Decide qué pasa si no hay',
        codigo: `distintos = set(notas)
if len(distintos) < 2:
    return None`,
        subtitulos: [
          'Para hablar de un "segundo" hacen falta al menos dos valores distintos.',
          'Lista vacía, un solo dato o todos iguales: no hay segundo.',
          'None significa "no hay respuesta", y se devuelve antes de seguir.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `precios = [3, 3, 8]
sorted(precios)[1]         # 3  mal: es el más barato otra vez
sorted(set(precios))[1]    # 8  bien: el segundo distinto`,
        subtitulos: [
          'El error más común: olvidar los repetidos.',
          'El segundo de la lista no siempre es el segundo valor.',
          'Quita los repetidos primero y después busca.',
          'En una lista ordenada, [1] es el segundo desde abajo y [-2] el segundo desde arriba.',
        ],
      },
    ],
    traza: {
      codigo: `horas = [9, 7, 7, 12]
distintas = set(horas)
orden = sorted(distintas)
if len(orden) < 2:
    print(None)
else:
    print(orden[1])`,
      notas: {
        1: 'Horas de llegada, con una repetida. Buscamos la segunda más temprana.',
        2: 'El conjunto deja cada hora una sola vez.',
        3: 'Ordena de menor a mayor y entrega una lista.',
        4: '¿Hay menos de dos horas distintas? Aquí hay tres.',
        7: 'La posición 1 es la segunda de la lista.',
        fin: 'Fin. Salió 9: el 7 repetido contó una sola vez.',
      },
    },
    quiz: {
      pregunta: '¿Cuánto vale len(set([8, 8, 2]))?',
      expr: 'len(set([8, 8, 2]))',
      opciones: ['3', '2', '1'],
      correcta: 1,
      porque: [
        '3 es el largo de la lista. El conjunto no guarda el 8 dos veces.',
        'Eso es. Los valores distintos son 8 y 2.',
        'Habría 1 solo si todos los datos fueran iguales.',
      ],
    },
    guiado: {
      enunciado: 'Completa **segundo_mas_barato(precios)**: el segundo precio distinto empezando por abajo, o None si no existe.',
      codigo: `def segundo_mas_barato(precios):
    unicos = ___(precios)
    if len(unicos) ___ 2:
        return ___
    orden = ___(unicos)
    return orden[___]`,
      huecos: [
        { ok: ['set'], pista: 'La función que quita los repetidos.' },
        { ok: ['<'], pista: 'Con menos de dos no hay segundo.' },
        { ok: ['None'], pista: 'El valor de Python que significa "nada".' },
        { ok: ['sorted'], pista: 'La función que entrega una lista ordenada.' },
        { ok: ['1'], pista: 'Las posiciones empiezan en 0: ¿cuál es la segunda?' },
      ],
      comprueba: 'segundo_mas_barato([5, 3, 3, 9]) == 5 and segundo_mas_barato([4, 4]) is None and segundo_mas_barato([]) is None',
    },
  },

  'log-5': {
    corto: 'Dos punteros',
    min: 10,
    ejemplos: ['fusionar([1, 4, 7], [2, 3, 9, 10])', 'fusionar([], [1, 2])', 'fusionar([1, 2, 2], [2, 3])'],
    video: [
      {
        titulo: 'La idea: dos dedos, dos filas',
        codigo: `a = [2, 9]
b = [5, 6]
i = 0    # dedo sobre a
j = 0    # dedo sobre b`,
        subtitulos: [
          'Tienes dos filas ya ordenadas y un dedo sobre el primero de cada una.',
          'Un puntero es solo un número: la posición que estás mirando.',
          'Como están ordenadas, lo más pequeño que queda está siempre bajo un dedo.',
        ],
      },
      {
        titulo: 'Comparar y avanzar',
        codigo: `while i < len(a) and j < len(b):
    # compara a[i] con b[j]
    # usa el que te toque
    # avanza SOLO el dedo del que usaste`,
        subtitulos: [
          'El bucle sigue mientras quede algo en las dos listas.',
          'Para ordenar de menor a mayor se toma el menor de los dos.',
          'Se avanza con i += 1 o j += 1: nunca los dos si solo usaste uno.',
          'Si empatan, toma uno cualquiera: el otro saldrá en la vuelta siguiente.',
        ],
      },
      {
        titulo: 'Lo que sobra',
        codigo: `a = [10, 20, 30, 40]
a[2:]                  # [30, 40]

salida = [1, 2]
salida.extend(a[2:])   # [1, 2, 30, 40]`,
        subtitulos: [
          'a[2:] es todo desde la posición 2 hasta el final.',
          'extend añade los elementos de otra lista, uno a uno.',
          'Cuando una fila se acaba, lo que queda de la otra se copia de golpe.',
          'Si no sobra nada, el trozo está vacío y no pasa nada.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `while i < len(a):
    salida.append(a[i])    # mal: falta i += 1, no termina nunca

while i < len(a):
    salida.append(a[i])
    i += 1                 # bien`,
        subtitulos: [
          'El error más común: olvidar avanzar el dedo.',
          'En un while, algo tiene que cambiar para que algún día pare.',
          'Otro clásico: olvidar copiar lo que sobra al final.',
        ],
      },
    ],
    traza: {
      codigo: `a = [1, 4, 6]
b = [4, 5, 6]
i = j = 0
iguales = []
while i < len(a) and j < len(b):
    if a[i] == b[j]:
        iguales.append(a[i])
        i += 1
        j += 1
    elif a[i] < b[j]:
        i += 1
    else:
        j += 1
print(iguales)`,
      notas: {
        1: 'Primera lista, ordenada.',
        2: 'Segunda lista, ordenada. Buscaremos lo que está en las dos.',
        3: 'Los dos dedos empiezan en la posición 0.',
        4: 'Aquí se irán guardando los comunes.',
        5: '¿Queda algo en las dos listas? Si una se acabó, sale.',
        6: '¿Los dos dedos señalan el mismo número?',
        7: 'Sí: es común, se guarda.',
        8: 'Avanza el dedo de a.',
        9: 'Y el de b, porque se usaron los dos.',
        10: 'No son iguales. ¿El de a es el menor?',
        11: 'Sí: avanza el dedo de a, ese ya no tendrá pareja.',
        13: 'El menor era el de b: avanza el dedo de b.',
        14: 'Enseña los comunes.',
        fin: 'Fin. Una sola pasada, sin volver atrás.',
      },
    },
    quiz: {
      pregunta: 'Con la lista a del ejemplo, ¿qué es a[1:]?',
      expr: 'a[1:]',
      opciones: ['[4, 6]', '[1]', '4'],
      correcta: 0,
      porque: [
        'Eso es. Desde la posición 1 hasta el final.',
        '[1] sería a[:1], lo de antes de la posición 1.',
        '4 sería a[1]: un solo elemento. Con los dos puntos sale una lista.',
      ],
    },
    guiado: {
      enunciado: 'La cremallera: completa **intercalar(a, b)** para que tome uno de cada lista por turnos y al final copie lo que sobre.',
      codigo: `def intercalar(a, b):
    i = 0
    salida = []
    while i < len(a) ___ i < len(b):
        salida.append(a[i])
        salida.append(b[i])
        i ___ 1
    salida.___(a[i___])
    salida.extend(b[___])
    return salida`,
      huecos: [
        { ok: ['and'], pista: 'Hace falta que queden elementos en las dos.' },
        { ok: ['+='], pista: 'El símbolo que avanza el puntero.' },
        { ok: ['extend'], pista: 'El método que añade todos los elementos de otra lista.' },
        { ok: [':'], pista: 'El signo que significa "desde aquí hasta el final".' },
        { ok: ['i:'], pista: 'Igual que en la línea de arriba: lo que queda desde i.' },
      ],
      comprueba: 'intercalar([1, 2, 3], [9]) == [1, 9, 2, 3] and intercalar([], [4]) == [4]',
    },
  },

  'log-6': {
    corto: 'Recordar lo ya visto',
    min: 10,
    ejemplos: ['dos_suman([2, 7, 11, 15], 9)', 'dos_suman([3, 2, 4], 6)', 'dos_suman([3], 6)'],
    video: [
      {
        titulo: 'La idea: ¿qué me falta?',
        codigo: `# Quiero juntar 100 con dos billetes
# Tengo uno de 80 -> me falta 100 - 80 = 20
# Pregunta: ¿ya pasó por mis manos un 20?`,
        subtitulos: [
          'En vez de probar todas las parejas, pregunta por la que te falta.',
          'Lo que falta es la meta menos el número que tienes delante.',
          'A eso se le llama el complemento.',
          'Solo hace falta recordar los números que ya pasaron.',
        ],
      },
      {
        titulo: 'Un diccionario como memoria',
        codigo: `posicion = {}
for i, color in enumerate(["rojo", "azul"]):
    posicion[color] = i
# {"rojo": 0, "azul": 1}`,
        subtitulos: [
          'enumerate da la posición y el valor a la vez.',
          'En el diccionario la clave es el valor visto y se guarda dónde estaba.',
          'Preguntar "azul" in posicion es instantáneo, aunque haya miles.',
        ],
      },
      {
        titulo: 'Primero miro, después apunto',
        codigo: `for i, color in enumerate(colores):
    if color in posicion:
        return posicion[color], i
    posicion[color] = i
return None`,
        subtitulos: [
          'Antes de apuntar el actual, mira si ya está lo que buscas.',
          'Si está, tienes las dos posiciones: la guardada y la de ahora.',
          'Si el bucle acaba sin encontrar nada, se devuelve None.',
          'Un solo recorrido en lugar de un bucle dentro de otro.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `posicion[color] = i       # mal: me apunto antes de mirar
if color in posicion:     # ...y me encuentro a mí mismo`,
        subtitulos: [
          'El error más común: apuntar antes de preguntar.',
          'El elemento se emparejaría consigo mismo.',
          'Otro clásico: devolver los valores cuando piden las posiciones.',
        ],
      },
    ],
    traza: {
      codigo: `nombres = ["Ana", "Leo", "Eva", "Leo"]
donde = {}
for pos, nombre in enumerate(nombres):
    if nombre in donde:
        print((donde[nombre], pos))
        break
    donde[nombre] = pos`,
      notas: {
        1: 'Buscamos el primer nombre repetido y en qué posiciones está.',
        2: 'La memoria empieza vacía.',
        3: 'Toma la siguiente posición y su nombre.',
        4: '¿Este nombre ya está en la memoria?',
        5: 'Sí: enseña dónde estaba antes y dónde está ahora.',
        6: 'break sale del bucle: ya no hace falta seguir.',
        7: 'Era nuevo: apunta en qué posición apareció.',
        fin: 'Fin. Encontró a Leo en las posiciones 1 y 3.',
      },
    },
    quiz: {
      pregunta: 'Dos números tienen que sumar 10 y tienes delante un 6. ¿Qué buscas en la memoria?',
      opciones: ['16', '4', '6'],
      correcta: 1,
      porque: [
        '16 sale de sumar. Se busca lo que falta, así que se resta.',
        'Eso es. 10 - 6 = 4: si ya viste un 4, hay pareja.',
        'Otro 6 daría 12, no 10.',
      ],
    },
    guiado: {
      enunciado: 'Completa **primer_repetido(cosas)**: las dos posiciones (i, j) del primer repetido, o None si no hay.',
      codigo: `def primer_repetido(cosas):
    vistas = ___
    for pos, cosa in ___(cosas):
        if cosa ___ vistas:
            return vistas[___], pos
        vistas[cosa] = ___
    return ___`,
      huecos: [
        { ok: ['{}', 'dict()'], pista: 'Un diccionario vacío.' },
        { ok: ['enumerate'], pista: 'La función que da posición y valor a la vez.' },
        { ok: ['in'], pista: 'La palabra que pregunta si una clave está.' },
        { ok: ['cosa'], pista: 'La clave que quieres consultar: lo que estás mirando.' },
        { ok: ['pos'], pista: 'Guarda dónde apareció.' },
        { ok: ['None'], pista: 'El valor de Python que significa "nada".' },
      ],
      comprueba: 'primer_repetido(["a", "b", "a"]) == (0, 2) and primer_repetido(["x"]) is None',
    },
  },
};
