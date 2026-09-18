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
};
