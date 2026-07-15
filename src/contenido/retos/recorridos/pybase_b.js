// El recorrido de los retos 11 a 20 de Python paso a paso. La forma está explicada en recorrido_pybase_a.js.
module.exports = {
  'pb-11': {
    corto: 'Recorrer una lista',
    min: 6,
    ejemplos: ['suma_lista([1, 2, 3])', 'suma_lista([-4, 4, 10])', 'suma_lista([])'],
    video: [
      {
        titulo: 'La idea: uno por uno',
        codigo: `frutas = ["pera", "uva", "kiwi"]

for fruta in frutas:
    print(fruta)`,
        subtitulos: [
          'Una lista guarda varias cosas en orden.',
          'for las visita una por una.',
          'En cada vuelta, fruta vale el siguiente elemento.',
        ],
      },
      {
        titulo: 'Acumular en una variable',
        codigo: `def producto(nums):
    total = 1
    for n in nums:
        total = total * n
    return total

producto([2, 3, 4])   # 24`,
        subtitulos: [
          'total guarda lo que llevas calculado.',
          'Se crea antes del for, para empezar una sola vez.',
          'En cada vuelta, total cambia usando el número n.',
          'Al multiplicar se empieza en 1: con 0 todo daría 0.',
        ],
      },
      {
        titulo: 'Una lista vacía',
        codigo: `producto([])      # 1
producto([5])     # 5
producto([5, 2])  # 10`,
        subtitulos: [
          'Con la lista vacía, el for no da ninguna vuelta.',
          'Entonces se devuelve el valor inicial, sin cambios.',
          'Por eso importa elegir bien con qué valor empiezas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `for n in nums:
    total = total * n
    return total      # mal: sale en la 1ª vuelta

for n in nums:
    total = total * n
return total          # bien: fuera del for`,
        subtitulos: [
          'El error más común: meter el return dentro del for.',
          'return termina la función en ese mismo momento.',
          'Alinea el return con la palabra for.',
        ],
      },
    ],
    traza: {
      codigo: `def producto(nums):
    total = 1
    for n in nums:
        total = total * n
    return total

r = producto([2, 3, 4])`,
      notas: {
        7: 'Python llama a producto con la lista [2, 3, 4].',
        2: 'total empieza en 1, antes de entrar en el bucle.',
        3: 'El for busca el siguiente número. Si ya no quedan, sale del bucle.',
        4: 'Multiplica lo que llevaba total por n y guarda el resultado.',
        5: 'El bucle terminó. Devuelve lo que quedó en total.',
        fin: 'Fin. En r quedó 24, que es 2 por 3 por 4.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve producto([5, 2])?',
      expr: 'producto([5, 2])',
      opciones: ['10', '7', '5'],
      correcta: 0,
      porque: [
        'Eso es. total pasa de 1 a 5 y luego de 5 a 10.',
        '7 sería sumar. Aquí cada vuelta multiplica.',
        '5 es lo que lleva tras la primera vuelta. Falta la segunda.',
      ],
    },
    guiado: {
      enunciado: 'Completa **letras_en_total(palabras)** para que devuelva cuántas letras hay entre todas las palabras.',
      codigo: `def letras_en_total(palabras):
    total = ___
    for p ___ palabras:
        total ___ len(p)
    return total`,
      huecos: [
        { ok: ['0'], pista: 'Antes de contar nada, ¿cuántas letras llevas?' },
        { ok: ['in'], pista: 'La palabra de dos letras que acompaña al for.' },
        { ok: ['+='], pista: 'El operador corto que suma a lo que ya hay.' },
      ],
      comprueba: 'letras_en_total(["sol", "luna"]) == 7 and letras_en_total([]) == 0',
    },
  },

  'pb-12': {
    corto: 'Contar con if',
    min: 6,
    ejemplos: ['contar_positivos([3, -1, 0, 8])', 'contar_positivos([-5, -2])', 'contar_positivos([])'],
    video: [
      {
        titulo: 'La idea: contar solo algunos',
        codigo: `temps = [35, 20, 31]

for t in temps:
    if t > 30:
        print("calor:", t)`,
        subtitulos: [
          'El for visita todos los números.',
          'El if decide con cuáles haces algo.',
          'Lo de dentro del if lleva 8 espacios.',
        ],
      },
      {
        titulo: 'Tu primer contador',
        codigo: `def dias_de_calor(temps):
    dias = 0
    for t in temps:
        if t > 30:
            dias += 1
    return dias

dias_de_calor([35, 20, 31])   # 2`,
        subtitulos: [
          'Un contador es una variable que empieza en 0.',
          'dias += 1 significa: súmale uno a dias.',
          'Solo suma cuando la condición se cumple.',
          'El return va fuera del for, cuando ya revisaste todo.',
        ],
      },
      {
        titulo: 'Contar no es sumar',
        codigo: `# lista: [35, 20, 31]

dias += 1    # contar: 0, 1, 2
total += t   # sumar:  0, 35, 66`,
        subtitulos: [
          'Contar responde: ¿cuántos son?',
          'Sumar responde: ¿cuánto dan juntos?',
          'Para contar, suma 1 cada vez, no el número.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `if t > 30:
    dias += t     # mal: suma temperaturas

if t > 30:
    dias += 1     # bien: cuenta un día más`,
        subtitulos: [
          'El error más común: sumar el número en vez de 1.',
          'Otro clásico: confundir > con >=.',
          '> deja fuera el límite. >= lo incluye.',
        ],
      },
    ],
    traza: {
      codigo: `def dias_de_calor(temps):
    dias = 0
    for t in temps:
        if t > 30:
            dias += 1
    return dias

r = dias_de_calor([35, 20, 31])`,
      notas: {
        8: 'Python llama a dias_de_calor con tres temperaturas.',
        2: 'El contador dias empieza en 0.',
        3: 'El for busca la siguiente temperatura. Si no quedan, sale del bucle.',
        4: 'Pregunta si t es mayor que 30. Solo si lo es, entra al if.',
        5: 'La temperatura pasó la prueba: dias sube 1.',
        6: 'El bucle terminó. Devuelve cuántos días contó.',
        fin: 'Fin. En r quedó 2: el 35 y el 31.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve dias_de_calor([30, 40])?',
      expr: 'dias_de_calor([30, 40])',
      opciones: ['2', '40', '1'],
      correcta: 2,
      porque: [
        '30 no es mayor que 30, así que ese día no cuenta.',
        '40 es la temperatura. La función cuenta días, no suma grados.',
        'Eso es. Solo 40 es mayor que 30: un día.',
      ],
    },
    guiado: {
      enunciado: 'Completa **contar_negativos(nums)** para que devuelva cuántos números son menores que 0.',
      codigo: `def contar_negativos(nums):
    cuantos = ___
    for n in nums:
        ___ n ___ 0:
            cuantos += ___
    return cuantos`,
      huecos: [
        { ok: ['0'], pista: 'Todavía no has contado ninguno.' },
        { ok: ['if'], pista: 'La palabra que pone una condición.' },
        { ok: ['<'], pista: 'El símbolo de "menor que".' },
        { ok: ['1'], pista: 'Estás contando: ¿cuánto sube cada vez?' },
      ],
      comprueba: 'contar_negativos([-3, 5, -1]) == 2 and contar_negativos([0]) == 0',
    },
  },

  'pb-13': {
    corto: 'Crear listas con append',
    min: 7,
    ejemplos: ['solo_pares([1, 2, 3, 4])', 'solo_pares([7, 9])', 'solo_pares([])'],
    video: [
      {
        titulo: 'La idea: una caja nueva',
        codigo: `cesta = []
cesta.append("pan")    # ["pan"]
cesta.append("leche")  # ["pan", "leche"]`,
        subtitulos: [
          '[] es una lista vacía.',
          'append añade un elemento al final.',
          'Por eso el orden de llegada se conserva.',
        ],
      },
      {
        titulo: 'Filtrar una lista',
        codigo: `def mayores(edades):
    resultado = []
    for e in edades:
        if e >= 18:
            resultado.append(e)
    return resultado

mayores([20, 12, 18])   # [20, 18]`,
        subtitulos: [
          'Primero crea una lista vacía.',
          'Luego recorre la lista original.',
          'Añade solo los que pasen la prueba del if.',
          'La lista original no cambia.',
        ],
      },
      {
        titulo: 'El resto de una división',
        codigo: `10 % 5    # 0: la división es exacta
12 % 5    # 2: sobran 2
7 % 2     # 1: sobra 1`,
        subtitulos: [
          'El símbolo % da lo que sobra al dividir.',
          'Si sobra 0, la división es exacta.',
          'Con esto puedes poner condiciones sobre números.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `resultado = resultado.append(e)  # mal

resultado.append(e)              # bien`,
        subtitulos: [
          'El error más común: guardar lo que da append.',
          'append cambia la lista y no devuelve nada.',
          'Si lo guardas, pierdes la lista y te queda None.',
        ],
      },
    ],
    traza: {
      codigo: `def mayores(edades):
    resultado = []
    for e in edades:
        if e >= 18:
            resultado.append(e)
    return resultado

r = mayores([20, 12, 18])`,
      notas: {
        8: 'Python llama a mayores con tres edades.',
        2: 'resultado empieza como una lista vacía.',
        3: 'El for busca la siguiente edad. Si no quedan, sale del bucle.',
        4: 'Pregunta si e es 18 o más.',
        5: 'La edad pasó la prueba: se añade al final de resultado.',
        6: 'El bucle terminó. Devuelve la lista nueva.',
        fin: 'Fin. En r quedó [20, 18], en el mismo orden.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve mayores([10, 30, 18])?',
      expr: 'mayores([10, 30, 18])',
      opciones: ['[30]', '[30, 18]', '[18, 30]'],
      correcta: 1,
      porque: [
        'Falta el 18: con >= el 18 también entra.',
        'Eso es. Entran 30 y 18, en el orden en que aparecen.',
        'append no ordena. Añade en el orden en que el for los visita.',
      ],
    },
    guiado: {
      enunciado: 'Completa **multiplos_de_5(nums)** para que devuelva una lista nueva con los números que se dividen exacto entre 5.',
      codigo: `def multiplos_de_5(nums):
    resultado = ___
    for n in nums:
        if n ___ 5 == 0:
            resultado.___(n)
    return resultado`,
      huecos: [
        { ok: ['[]', 'list()'], pista: 'Una lista vacía se escribe con dos corchetes.' },
        { ok: ['%'], pista: 'El símbolo que da el resto de una división.' },
        { ok: ['append'], pista: 'El método que añade al final de una lista.' },
      ],
      comprueba: 'multiplos_de_5([10, 3, 15]) == [10, 15] and multiplos_de_5([]) == []',
    },
  },

  'pb-14': {
    corto: 'range con inicio y fin',
    min: 6,
    ejemplos: ['tabla(3)', 'tabla(5)', 'tabla(0)'],
    video: [
      {
        titulo: 'La idea: contar vueltas',
        codigo: `for i in range(1, 4):
    print(i)      # 1, 2, 3`,
        subtitulos: [
          'range(inicio, fin) da números seguidos.',
          'Empieza en el primero que pones.',
          'Para justo antes del segundo: aquí, el 4 no sale.',
        ],
      },
      {
        titulo: 'Calcular con cada vuelta',
        codigo: `def cuadrados():
    resultado = []
    for i in range(1, 4):
        resultado.append(i * i)
    return resultado

cuadrados()   # [1, 4, 9]`,
        subtitulos: [
          'i cambia en cada vuelta: 1, 2 y 3.',
          'Puedes hacer una cuenta con i antes de guardarlo.',
          'append añade cada resultado al final de la lista.',
        ],
      },
      {
        titulo: 'Cuántas vueltas da',
        codigo: `range(1, 6)    # 1, 2, 3, 4, 5
range(5)       # 0, 1, 2, 3, 4
range(3, 6)    # 3, 4, 5`,
        subtitulos: [
          'Con un solo número, range empieza en 0.',
          'Con dos números, tú eliges dónde empieza.',
          'El número final nunca sale.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `range(1, 5)    # mal si quieres llegar al 5
range(1, 6)    # bien: 1, 2, 3, 4, 5`,
        subtitulos: [
          'El error más común: quedarse una vuelta corto.',
          'Para llegar a un número, pon ese número más 1.',
          'Cuenta los elementos de tu lista para comprobarlo.',
        ],
      },
    ],
    traza: {
      codigo: `def cuadrados():
    resultado = []
    for i in range(1, 4):
        resultado.append(i * i)
    return resultado

r = cuadrados()`,
      notas: {
        7: 'Python llama a cuadrados.',
        2: 'resultado empieza como una lista vacía.',
        3: 'range va dando 1, 2 y 3 a i. Cuando no quedan, sale del bucle.',
        4: 'Multiplica i por sí mismo y añade el resultado a la lista.',
        5: 'El bucle terminó. Devuelve la lista completa.',
        fin: 'Fin. En r quedó [1, 4, 9].',
      },
    },
    quiz: {
      pregunta: '¿Qué números da range(2, 5)?',
      expr: 'list(range(2, 5))',
      opciones: ['[2, 3, 4, 5]', '[3, 4, 5]', '[2, 3, 4]'],
      correcta: 2,
      porque: [
        'El 5 no sale: range para justo antes del final.',
        'range sí incluye el primer número, el 2.',
        'Eso es. Empieza en 2 y para antes del 5.',
      ],
    },
    guiado: {
      enunciado: 'Completa **sumas(n)** para que devuelva una lista con n+1, n+2, n+3, n+4 y n+5.',
      codigo: `def sumas(n):
    resultado = []
    for i in range(___, ___):
        resultado.append(n ___ i)
    return resultado`,
      huecos: [
        { ok: ['1'], pista: 'El primer número que se suma.' },
        { ok: ['6'], pista: 'El final no sale: pon uno más que el último que quieres.' },
        { ok: ['+'], pista: 'El símbolo de sumar.' },
      ],
      comprueba: 'sumas(10) == [11, 12, 13, 14, 15]',
    },
  },

  'pb-15': {
    corto: 'Recorrer un texto',
    min: 6,
    ejemplos: ['contar_letra("banana", "a")', 'contar_letra("hola", "z")', 'contar_letra("", "a")'],
    video: [
      {
        titulo: 'La idea: letra a letra',
        codigo: `for c in "sol":
    print(c)      # s, o, l`,
        subtitulos: [
          'Un texto es una fila de caracteres.',
          'for los recorre uno por uno, igual que una lista.',
          'En cada vuelta, c vale un carácter.',
        ],
      },
      {
        titulo: 'Contar mientras recorres',
        codigo: `def contar_espacios(frase):
    veces = 0
    for c in frase:
        if c == " ":
            veces += 1
    return veces

contar_espacios("a la una")   # 2`,
        subtitulos: [
          'veces es el contador y empieza en 0.',
          'El if compara cada carácter con == (dos iguales).',
          'Cuando coincide, el contador sube 1.',
          'El espacio también es un carácter.',
        ],
      },
      {
        titulo: 'Mayúsculas y minúsculas',
        codigo: `"a" == "a"    # True
"A" == "a"    # False
"" == "a"     # False`,
        subtitulos: [
          'Para Python, "A" y "a" son letras distintas.',
          '== responde True o False.',
          'Un texto vacío no da ninguna vuelta en el for.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def contar(texto, buscada):
    veces = 0
    for c in texto:
        if c == "buscada":    # mal
            veces += 1
    return veces`,
        subtitulos: [
          'El error más común: poner comillas a una variable.',
          '"buscada" es la palabra escrita, no la variable.',
          'Sin comillas, buscada es la letra que te dieron.',
        ],
      },
    ],
    traza: {
      codigo: `def contar_espacios(frase):
    veces = 0
    for c in frase:
        if c == " ":
            veces += 1
    return veces

r = contar_espacios("a b")`,
      notas: {
        8: 'Python llama a contar_espacios con el texto "a b".',
        2: 'El contador veces empieza en 0.',
        3: 'El for busca el siguiente carácter. Si no quedan, sale del bucle.',
        4: 'Pregunta si c es un espacio.',
        5: 'Era un espacio: veces sube 1.',
        6: 'El bucle terminó. Devuelve cuántos espacios contó.',
        fin: 'Fin. En r quedó 1: había un solo espacio.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve contar_espacios("yo y tú")?',
      expr: 'contar_espacios("yo y tú")',
      opciones: ['2', '3', '5'],
      correcta: 0,
      porque: [
        'Eso es. Hay un espacio antes de la "y" y otro después.',
        '3 son las palabras. La función cuenta espacios.',
        '5 son las letras. El if solo deja contar los espacios.',
      ],
    },
    guiado: {
      enunciado: 'Completa **contar_nombre(nombres, buscado)** para que devuelva cuántas veces aparece ese nombre en la lista.',
      codigo: `def contar_nombre(nombres, buscado):
    veces = 0
    for nombre in ___:
        if nombre ___ ___:
            veces += 1
    return veces`,
      huecos: [
        { ok: ['nombres'], pista: 'La lista que recorres (está en la primera línea).' },
        { ok: ['=='], pista: 'Para comparar se usan dos signos iguales.' },
        { ok: ['buscado'], pista: 'El parámetro con el nombre que buscas, sin comillas.' },
      ],
      comprueba: 'contar_nombre(["Ana", "Leo", "Ana"], "Ana") == 2 and contar_nombre([], "Ana") == 0',
    },
  },

  'pb-16': {
    corto: 'Construir textos al revés',
    min: 7,
    ejemplos: ['invertir("hola")', 'invertir("a")', 'invertir("")'],
    video: [
      {
        titulo: 'La idea: el orden importa',
        codigo: `"sol" + "dado"    # "soldado"
"dado" + "sol"    # "dadosol"`,
        subtitulos: [
          'El + pega dos textos.',
          'El de la izquierda queda delante.',
          'Si cambias el orden, cambia el resultado.',
        ],
      },
      {
        titulo: 'Pegar delante en un bucle',
        codigo: `def juntar(silabas):
    palabra = ""
    for s in silabas:
        palabra = s + palabra
    return palabra

juntar(["to", "pa", "za"])   # "zapato"`,
        subtitulos: [
          'palabra empieza como texto vacío "".',
          'Cada sílaba nueva se pega delante.',
          'Va así: "to", luego "pato", luego "zapato".',
          'La última en llegar queda la primera.',
        ],
      },
      {
        titulo: 'Delante o detrás',
        codigo: `palabra = palabra + s   # s queda detrás
palabra = s + palabra   # s queda delante`,
        subtitulos: [
          'Las dos líneas se parecen mucho.',
          'Mira qué está a la izquierda del +.',
          'Lo de la izquierda es lo que va delante.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `for s in silabas:
    palabra += s            # mal: pega detrás

for s in silabas:
    palabra = s + palabra   # bien: pega delante`,
        subtitulos: [
          'El error más común: usar += para dar la vuelta.',
          '+= siempre pega detrás.',
          'Para pegar delante, escribe la suma completa.',
        ],
      },
    ],
    traza: {
      codigo: `def juntar(silabas):
    palabra = ""
    for s in silabas:
        palabra = s + palabra
    return palabra

r = juntar(["to", "pa", "za"])`,
      notas: {
        7: 'Python llama a juntar con tres sílabas.',
        2: 'palabra empieza como un texto vacío.',
        3: 'El for busca la siguiente sílaba. Si no quedan, sale del bucle.',
        4: 'Pega la sílaba s delante de lo que ya había en palabra.',
        5: 'El bucle terminó. Devuelve el texto construido.',
        fin: 'Fin. En r quedó "zapato".',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve juntar(["sa", "me"])?',
      expr: 'juntar(["sa", "me"])',
      opciones: ['"same"', '"mesa"', '"asem"'],
      correcta: 1,
      porque: [
        '"same" saldría pegando detrás. Aquí cada sílaba va delante.',
        'Eso es. Primero "sa", y luego "me" se pone delante.',
        'Cada sílaba se pega entera: sus letras no cambian de orden.',
      ],
    },
    guiado: {
      enunciado: 'Completa **cuenta_atras(n)** para que devuelva un texto con los números desde n hasta 1, pegados. Con 3 da "321".',
      codigo: `def cuenta_atras(n):
    texto = ___
    for i in range(1, n + 1):
        texto = str(i) ___ ___
    return texto`,
      huecos: [
        { ok: ['""'], pista: 'Un texto vacío: dos comillas juntas.' },
        { ok: ['+'], pista: 'El símbolo que pega textos.' },
        { ok: ['texto'], pista: 'Lo que ya llevas va a la derecha, detrás del número.' },
      ],
      comprueba: 'cuenta_atras(3) == "321" and cuenta_atras(0) == ""',
    },
  },

  'pb-17': {
    corto: 'Limpiar un texto',
    min: 8,
    ejemplos: ['limpiar("Hola, Mundo!")', 'limpiar("A 1 b 2")', 'limpiar("¿¡?!")'],
    video: [
      {
        titulo: 'La idea: un colador',
        codigo: `texto = "a-b!"

# recorres cada carácter
# dejas pasar solo lo que sirve`,
        subtitulos: [
          'Limpiar un texto es como usar un colador.',
          'Miras cada carácter, uno por uno.',
          'Lo que sirve se pega en un texto nuevo.',
        ],
      },
      {
        titulo: 'Preguntas y cambios',
        codigo: `"a".isalpha()    # True: es una letra
"7".isalpha()    # False
"7".isalnum()    # True: letra o número
"!".isalnum()    # False
"a".upper()      # "A"
"A".lower()      # "a"`,
        subtitulos: [
          'isalpha() pregunta: ¿es una letra?',
          'isalnum() pregunta: ¿es letra o número?',
          'upper() da la mayúscula y lower() la minúscula.',
          'Se escriben con un punto y paréntesis.',
        ],
      },
      {
        titulo: 'Tu primer filtro',
        codigo: `def solo_letras(texto):
    limpio = ""
    for c in texto:
        if c.isalpha():
            limpio += c.upper()
    return limpio

solo_letras("a-b!")   # "AB"`,
        subtitulos: [
          'limpio empieza como texto vacío.',
          'El if deja pasar solo las letras.',
          'Cada letra se cambia a mayúscula y se pega.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `c.upper()              # mal: se pierde
limpio += c

limpio += c.upper()    # bien: se usa`,
        subtitulos: [
          'El error más común: llamar al método y no usarlo.',
          'upper() no cambia c: te da un texto nuevo.',
          'Usa ese texto nuevo en la misma línea.',
        ],
      },
    ],
    traza: {
      codigo: `def solo_letras(texto):
    limpio = ""
    for c in texto:
        if c.isalpha():
            limpio += c.upper()
    return limpio

r = solo_letras("a-b")`,
      notas: {
        8: 'Python llama a solo_letras con el texto "a-b".',
        2: 'limpio empieza como un texto vacío.',
        3: 'El for busca el siguiente carácter. Si no quedan, sale del bucle.',
        4: 'Pregunta si c es una letra.',
        5: 'Era una letra: la pasa a mayúscula y la pega en limpio.',
        6: 'El bucle terminó. Devuelve el texto limpio.',
        fin: 'Fin. En r quedó "AB": el guion no pasó.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve solo_letras("y 2!")?',
      expr: 'solo_letras("y 2!")',
      opciones: ['"Y2"', '"y"', '"Y"'],
      correcta: 2,
      porque: [
        'El 2 no es una letra: isalpha() lo deja fuera.',
        'La letra pasa por upper() antes de pegarse.',
        'Eso es. Solo la "y" es letra, y se pega en mayúscula.',
      ],
    },
    guiado: {
      enunciado: 'Completa **sin_espacios(texto)** para que devuelva el texto en minúsculas y sin espacios.',
      codigo: `def sin_espacios(texto):
    resultado = ""
    for c in texto:
        if c ___ " ":
            resultado ___ c.___()
    return resultado`,
      huecos: [
        { ok: ['!='], pista: 'El símbolo que significa "es distinto de".' },
        { ok: ['+='], pista: 'El operador corto que pega al final.' },
        { ok: ['lower'], pista: 'El método que pasa a minúscula.' },
      ],
      comprueba: 'sin_espacios("Ven Ya!") == "venya!"',
    },
  },

  'pb-18': {
    corto: 'Partir un texto con split',
    min: 7,
    ejemplos: ['iniciales("ana maría lópez")', 'iniciales("Luis")', 'iniciales("")'],
    video: [
      {
        titulo: 'La idea: cortar en palabras',
        codigo: `"sol de mar".split()   # ["sol", "de", "mar"]
"".split()             # []`,
        subtitulos: [
          'split() corta un texto por los espacios.',
          'Te da una lista de palabras.',
          'De un texto vacío sale una lista vacía.',
        ],
      },
      {
        titulo: 'Elegir una letra',
        codigo: `palabra = "luna"
palabra[0]     # "l"  (la primera)
palabra[1]     # "u"  (la segunda)
palabra[-1]    # "a"  (la última)`,
        subtitulos: [
          'Entre corchetes pides una posición.',
          'Las posiciones empiezan en 0, no en 1.',
          'Con -1 pides la última.',
        ],
      },
      {
        titulo: 'Mayúsculas con upper',
        codigo: `"l".upper()           # "L"
"luna".upper()        # "LUNA"
"luna"[-1].upper()    # "A"`,
        subtitulos: [
          'upper() devuelve el texto en mayúsculas.',
          'Sirve para una letra o para una palabra entera.',
          'Puedes sacar una letra y cambiarla en la misma línea.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `palabra[1]    # mal: es la segunda letra
palabra[0]    # bien: es la primera letra`,
        subtitulos: [
          'El error más común: pensar que se empieza en 1.',
          'La primera posición es la 0.',
          'Otro clásico: olvidar los paréntesis de split().',
        ],
      },
    ],
    traza: {
      codigo: `def abreviar(frase):
    corto = ""
    for palabra in frase.split():
        corto += palabra[0] + "."
    return corto

r = abreviar("sol de mar")`,
      notas: {
        7: 'Python llama a abreviar con el texto "sol de mar".',
        2: 'corto empieza como un texto vacío.',
        3: 'El for toma la siguiente palabra de split(). Si no quedan, sale.',
        4: 'Toma la primera letra de palabra y la pega con un punto.',
        5: 'El bucle terminó. Devuelve el texto construido.',
        fin: 'Fin. En r quedó "s.d.m.".',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve abreviar("Buenos Aires")?',
      expr: 'abreviar("Buenos Aires")',
      opciones: ['"B.A."', '"u.i."', '"BA"'],
      correcta: 0,
      porque: [
        'Eso es. Toma la primera letra de cada palabra y añade un punto.',
        '"u" e "i" son las segundas letras. La posición 0 es la primera.',
        'Falta el punto que se pega después de cada letra.',
      ],
    },
    guiado: {
      enunciado: 'Completa **finales(frase)** para que devuelva la última letra de cada palabra, en mayúscula y juntas.',
      codigo: `def finales(frase):
    resultado = ""
    for palabra in frase.___():
        resultado += palabra[___].___()
    return resultado`,
      huecos: [
        { ok: ['split'], pista: 'El método que parte un texto en palabras.' },
        { ok: ['-1'], pista: 'La posición de la última letra es un número negativo.' },
        { ok: ['upper'], pista: 'El método que pasa a mayúscula.' },
      ],
      comprueba: 'finales("sol de mar") == "LER" and finales("") == ""',
    },
  },

  'pb-19': {
    corto: 'Diccionarios para contar',
    min: 8,
    ejemplos: ['contar_palabras("el gato y el perro")', 'contar_palabras("Hola hola")', 'contar_palabras("")'],
    video: [
      {
        titulo: 'La idea: parejas',
        codigo: `edades = {}              # diccionario vacío
edades["Ana"] = 20       # {"Ana": 20}
edades["Ana"] = 21       # {"Ana": 21}
edades["Ana"]            # 21`,
        subtitulos: [
          'Un diccionario guarda parejas: clave y valor.',
          'La clave es el nombre con el que buscas.',
          'Si la clave ya existe, el valor se cambia.',
        ],
      },
      {
        titulo: 'get: buscar sin fallar',
        codigo: `frutas = {"pera": 2}

frutas.get("pera", 0)    # 2
frutas.get("uva", 0)     # 0`,
        subtitulos: [
          'get busca una clave en el diccionario.',
          'Si existe, te da su valor.',
          'Si no existe, te da lo que pongas después: aquí 0.',
        ],
      },
      {
        titulo: 'Contar con un diccionario',
        codigo: `def contar_letras(texto):
    conteo = {}
    for letra in texto:
        conteo[letra] = conteo.get(letra, 0) + 1
    return conteo

contar_letras("ana")   # {"a": 2, "n": 1}`,
        subtitulos: [
          'Cada letra es una clave y su valor son las veces.',
          'get te dice cuántas llevas. Si es nueva, 0.',
          'Le sumas 1 y lo guardas en la misma clave.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `conteo[letra] += 1                       # mal

conteo[letra] = conteo.get(letra, 0) + 1  # bien`,
        subtitulos: [
          'El error más común: sumar a una clave que no existe.',
          'Python se para con un error llamado KeyError.',
          'Con get, las claves nuevas empiezan en 0.',
        ],
      },
    ],
    traza: {
      codigo: `def contar_letras(texto):
    conteo = {}
    for letra in texto:
        conteo[letra] = conteo.get(letra, 0) + 1
    return conteo

r = contar_letras("ana")`,
      notas: {
        7: 'Python llama a contar_letras con el texto "ana".',
        2: 'conteo empieza como un diccionario vacío.',
        3: 'El for busca la siguiente letra. Si no quedan, sale del bucle.',
        4: 'Mira cuántas llevaba de esa letra (0 si es nueva) y suma 1.',
        5: 'El bucle terminó. Devuelve el diccionario.',
        fin: 'Fin. En r quedó: "a" dos veces y "n" una vez.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve contar_letras("oso")?',
      expr: 'contar_letras("oso")',
      opciones: ['{"o": 1, "s": 1}', '{"o": 2, "s": 1}', '3'],
      correcta: 1,
      porque: [
        'La "o" sale dos veces: la segunda vez get da 1 y se guarda 2.',
        'Eso es. Cada letra es una clave y su valor son las veces.',
        '3 es el total de letras. La función devuelve un diccionario.',
      ],
    },
    guiado: {
      enunciado: 'Completa **inventario(cosas)** para que devuelva un diccionario con cuántas hay de cada cosa en la lista.',
      codigo: `def inventario(cosas):
    cantidades = ___
    for cosa in cosas:
        cantidades[___] = cantidades.___(cosa, 0) + 1
    return cantidades`,
      huecos: [
        { ok: ['{}', 'dict()'], pista: 'Un diccionario vacío se escribe con dos llaves.' },
        { ok: ['cosa'], pista: 'La clave es la cosa de esta vuelta.' },
        { ok: ['get'], pista: 'El método que da 0 si la clave todavía no existe.' },
      ],
      comprueba: 'inventario(["pan", "té", "pan"]) == {"pan": 2, "té": 1} and inventario([]) == {}',
    },
  },

  'pb-20': {
    corto: 'Buscar el mejor',
    min: 9,
    ejemplos: ['mejor_alumno({"Ana": 7, "Luis": 9, "Zoe": 8})', 'mejor_alumno({"Ana": 5})', 'mejor_alumno({})'],
    video: [
      {
        titulo: 'La idea: el mejor hasta ahora',
        codigo: `# tiempos: 12, 10, 15 (gana el menor)

# veo 12  ->  récord: 12
# veo 10  ->  récord: 10
# veo 15  ->  récord: 10`,
        subtitulos: [
          'Miras los datos uno por uno.',
          'Recuerdas el mejor que has visto hasta ahora.',
          'Solo lo cambias si llega uno mejor.',
        ],
      },
      {
        titulo: 'items: nombre y valor a la vez',
        codigo: `tiempos = {"Eva": 12, "Leo": 10}

for nombre, t in tiempos.items():
    print(nombre, t)    # Eva 12, luego Leo 10`,
        subtitulos: [
          'items() recorre las parejas del diccionario.',
          'En cada vuelta recibes dos variables.',
          'La primera es la clave y la segunda, el valor.',
        ],
      },
      {
        titulo: 'None: todavía ninguno',
        codigo: `record = None

if record is None or t < record:
    ganador = nombre
    record = t`,
        subtitulos: [
          'None significa que todavía no hay nada.',
          'El primero que llega gana porque record es None.',
          'Después solo gana quien tenga menos tiempo.',
          'Si el diccionario está vacío, se queda en None.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `if record is None or t < record:
    ganador = nombre           # mal: falta algo

if record is None or t < record:
    ganador = nombre
    record = t                 # bien`,
        subtitulos: [
          'El error más común: no actualizar el récord.',
          'record seguiría en None y siempre ganaría el último.',
          'Cambia las dos variables a la vez.',
        ],
      },
    ],
    traza: {
      codigo: `def mas_rapido(tiempos):
    ganador = None
    record = None
    for nombre, t in tiempos.items():
        if record is None or t < record:
            ganador = nombre
            record = t
    return ganador

r = mas_rapido({"Eva": 12, "Leo": 10, "Sol": 15})`,
      notas: {
        10: 'Python llama a mas_rapido con los tiempos de tres personas.',
        2: 'Todavía no hay ganador.',
        3: 'Tampoco hay récord.',
        4: 'El for toma la siguiente pareja. Si no quedan, sale del bucle.',
        5: 'Pregunta: ¿no hay récord todavía, o t es menor que el récord?',
        6: 'Este es el mejor hasta ahora: guarda su nombre.',
        7: 'Guarda también su tiempo como nuevo récord.',
        8: 'El bucle terminó. Devuelve el nombre del ganador.',
        fin: 'Fin. En r quedó "Leo", con el tiempo más bajo.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve mas_rapido({})?',
      expr: 'mas_rapido({})',
      opciones: ['0', '""', 'None'],
      correcta: 2,
      porque: [
        'En ningún momento se guarda un 0.',
        'ganador nunca fue un texto vacío: empezó en None.',
        'Eso es. Sin parejas, el for no da vueltas y ganador sigue en None.',
      ],
    },
    guiado: {
      enunciado: 'Completa **mas_joven(edades)** para que devuelva el nombre de quien tiene menos años, o None si no hay nadie.',
      codigo: `def mas_joven(edades):
    elegido = ___
    menor = None
    for nombre, edad in edades.___():
        if menor is None or edad ___ menor:
            elegido = nombre
            menor = ___
    return elegido`,
      huecos: [
        { ok: ['None'], pista: 'La palabra que significa "todavía ninguno".' },
        { ok: ['items'], pista: 'El método que da clave y valor a la vez.' },
        { ok: ['<', '<='], pista: 'Más joven significa menos años.' },
        { ok: ['edad'], pista: 'Guarda la edad de la persona que acabas de elegir.' },
      ],
      comprueba: 'mas_joven({"Ana": 30, "Leo": 12, "Sol": 20}) == "Leo" and mas_joven({}) is None',
    },
  },
};
