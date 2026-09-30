// El recorrido "Mira → Entiende → Practica guiado" de la ruta senior "IA aplicada avanzada" (ia-1 a ia-5).
// Cada ejemplo es PARECIDO al reto, nunca su solución. Los pasos de "Míralo funcionar" salen de ejecutar
// el código con Python (npm run trazas). El formato está en FORMATO.md.

module.exports = {
  'ia-1': {
    corto: 'Similitud y top-k',
    min: 10,
    ejemplos: [
      'coseno([1, 0], [0, 1])',
      'coseno([0, 0], [1, 1])',
      'buscar([1, 0], [("gato", [1, 0]), ("coche", [0, 1]), ("tigre", [0.8, 0.2])], k=2)',
    ],
    video: [
      {
        titulo: 'La idea: significado en números',
        codigo: `#            [animales, motores]
gato   =     [0.9,      0.1]
perro  =     [0.8,      0.2]
camión =     [0.1,      0.9]`,
        subtitulos: [
          'Un modelo de embeddings convierte cada texto en una lista de números: un vector.',
          'Textos con significado parecido dan vectores que apuntan hacia el mismo lado.',
          'RAG busca los trozos más parecidos a la pregunta y se los pasa al modelo.',
        ],
      },
      {
        titulo: 'La similitud coseno',
        codigo: `a = [3, 4]
b = [4, 3]
punto   = 3*4 + 4*3                      # 24
largo_a = math.sqrt(3*3 + 4*4)           # 5.0
largo_b = math.sqrt(4*4 + 3*3)           # 5.0
parecido = punto / (largo_a * largo_b)   # 0.96`,
        subtitulos: [
          'Producto punto: multiplica posición con posición y suma. zip(a, b) las empareja.',
          'Largo (norma): la raíz cuadrada de la suma de los cuadrados.',
          'Coseno = producto punto dividido entre los dos largos multiplicados.',
          'Da 1 si apuntan igual, 0 si no tienen que ver y -1 si apuntan al revés.',
        ],
      },
      {
        titulo: 'Quedarse con los k mejores',
        codigo: `ventas = [("pan", 40), ("miel", 12), ("café", 75)]
orden = sorted(ventas, key=lambda v: v[1], reverse=True)
mejores = orden[:2]                    # café y pan
nombres = [nombre for nombre, _ in mejores]`,
        subtitulos: [
          'sorted ordena y key dice por qué número ordenar cada elemento.',
          'lambda es una función cortita; dentro puede llamar a otra función tuya.',
          'reverse=True pone primero el más alto, y [:2] se queda con los dos primeros.',
          'La última línea saca solo los nombres, sin los números.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `largo_vacio = math.sqrt(0 * 0 + 0 * 0)     # 0.0
punto / (largo_vacio * largo_b)            # ZeroDivisionError

if largo_vacio == 0 or largo_b == 0:
    ...    # no se divide: se responde 0.0`,
        subtitulos: [
          'El error más común: no pensar en el vector cero, que tiene largo 0.',
          'Dividir entre cero rompe el programa. Se comprueba antes de dividir.',
          'Otro clásico: olvidar reverse=True y devolver los menos parecidos.',
          'En producción hay millones de vectores y se usa una base de datos vectorial.',
        ],
      },
    ],
    traza: {
      codigo: `import math
a = [3, 4]
b = [4, 3]
punto = 0
for x, y in zip(a, b):
    punto = punto + x * y
largo_a = math.sqrt(a[0] ** 2 + a[1] ** 2)
largo_b = math.sqrt(b[0] ** 2 + b[1] ** 2)
print(punto / (largo_a * largo_b))`,
      notas: {
        1: 'math trae sqrt, la raíz cuadrada.',
        2: 'Primer vector.',
        3: 'Segundo vector.',
        4: 'Aquí se irá sumando el producto punto.',
        5: 'zip toma un número de cada lista, en la misma posición. Si no quedan, el bucle acaba.',
        6: 'Multiplica la pareja y la suma a punto.',
        7: 'Largo de a: raíz de 9 + 16, que es 5.',
        8: 'Largo de b: también 5.',
        9: 'Divide 24 entre 25: los dos vectores apuntan casi igual.',
        fin: 'Fin. El parecido es 0.96, muy cerca de 1.',
      },
    },
    quiz: {
      pregunta: '¿Cuánto vale punto / (largo_a * largo_b) con a = [3, 4] y b = [4, 3]?',
      expr: 'punto / (largo_a * largo_b)',
      opciones: ['24', '0.96', '25'],
      correcta: 1,
      porque: [
        '24 es solo el producto punto. Falta dividir entre los largos.',
        'Eso es. 24 entre 5 * 5 da 0.96.',
        '25 es el producto de los largos: es el número de abajo.',
      ],
    },
    guiado: {
      enunciado: 'Practica las cuatro piezas por separado, en otros ejemplos.',
      codigo: `import math

def total_compra(precios, cantidades):
    return sum(p * c for p, c in ___(precios, cantidades))

def diagonal(lados):
    return math.___(sum(x * x for x in lados))

def porcentaje(aciertos, intentos):
    if intentos == ___:
        return 0.0
    return 100 * aciertos / intentos

def podio(jugadores, cuantos):
    orden = sorted(jugadores, key=lambda j: j[1], reverse=___)
    return [nombre for nombre, _ in orden[:___]]`,
      huecos: [
        { ok: ['zip'], pista: 'La función que empareja dos listas posición a posición.' },
        { ok: ['sqrt'], pista: 'La raíz cuadrada del módulo math.' },
        { ok: ['0'], pista: 'El número por el que no se puede dividir.' },
        { ok: ['True'], pista: 'Queremos primero el puntaje más alto.' },
        { ok: ['cuantos'], pista: 'El parámetro que dice cuántos nombres devolver.' },
      ],
      comprueba: 'total_compra([2, 3], [4, 5]) == 23 and diagonal([6, 8]) == 10 and porcentaje(1, 0) == 0.0 and podio([("Ana", 5), ("Leo", 9), ("Mar", 7)], 2) == ["Leo", "Mar"]',
    },
  },

  'ia-2': {
    corto: 'Trocear con solape',
    min: 9,
    ejemplos: ['trocear("abcdefghij", 4, 1)', 'trocear("abcdefghij", 5)', 'trocear("", 3, 1)'],
    video: [
      {
        titulo: 'La idea: fichas que se pisan un poco',
        codigo: `texto  = "El pago vence el día 5 de cada mes"
ficha1 = "El pago vence el"
ficha2 =               "el día 5 de cada mes"`,
        subtitulos: [
          'Un manual entero no cabe bien en una búsqueda: se parte en trozos (chunking).',
          'Si cortas justo en medio de una idea, ningún trozo la tiene completa.',
          'Por eso cada trozo repite un poco del anterior. Eso es el solape.',
        ],
      },
      {
        titulo: 'Cortar un texto',
        codigo: `palabra = "montaña"
palabra[0:4]     # "mont"
palabra[3:7]     # "taña"
palabra[5:9]     # "ña"   (pasarse del final no da error)`,
        subtitulos: [
          'texto[desde:hasta] corta un trozo. El número hasta no se incluye.',
          'Para sacar 4 letras desde la posición p: texto[p:p + 4].',
          'Si te pasas del final, Python devuelve lo que quede.',
        ],
      },
      {
        titulo: 'Avanzar de tantas en tantas',
        codigo: `for desde in range(0, 10, 3):
    print(desde)        # 0, 3, 6, 9

# trozos de 4 repitiendo 1  ->  avanzo 4 - 1 = 3`,
        subtitulos: [
          'range(inicio, fin, paso) cuenta saltando. El fin no se incluye.',
          'El paso es el tamaño del trozo menos lo que se repite.',
          'Como fin se usa el largo del texto. Si el texto está vacío, no hay vueltas.',
          'En producción el tamaño se mide a menudo en tokens, no en letras.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# "LMXJVSD" en trozos de 3, repitiendo 1:
["LMX", "XJV", "VSD", "D"]   # mal: "D" ya estaba en "VSD"
["LMX", "XJV", "VSD"]        # bien

# repetir 3 en trozos de 3  ->  paso 0: no avanza nunca
raise ValueError("el solape debe ser menor que el tamaño")`,
        subtitulos: [
          'El error más común: añadir un último trozo que no aporta nada nuevo.',
          'En cuanto un trozo llegue al final del texto, sal del bucle con break.',
          'Revisa los datos antes de empezar: tamaño positivo, solape ni negativo ni mayor o igual.',
          'Si algo no cuadra, lanza raise ValueError en vez de seguir.',
        ],
      },
    ],
    traza: {
      codigo: `semana = "LMXJVSD"
salto = 3 - 1
inicio = 0
while inicio < len(semana):
    print(semana[inicio:inicio + 3])
    inicio = inicio + salto`,
      notas: {
        1: 'Un texto de 7 letras: los días de la semana.',
        2: 'Trozos de 3 repitiendo 1: se avanza de 2 en 2.',
        3: 'Se empieza en la posición 0.',
        4: 'Mientras queden letras por delante, se repite.',
        5: 'Corta hasta 3 letras desde inicio. Fíjate en el solape con el trozo anterior.',
        6: 'Avanza el inicio.',
        fin: 'Fin. El último trozo, "D", sobra: ya iba dentro de "VSD". Había que parar antes.',
      },
    },
    quiz: {
      pregunta: 'semana tiene 7 letras. ¿Qué da semana[6:9]?',
      expr: 'semana[6:9]',
      opciones: ['"D"', '"VSD"', 'None'],
      correcta: 0,
      porque: [
        'Eso es. Solo queda la posición 6, y pasarse del final no da error.',
        '"VSD" empieza en la posición 4, no en la 6.',
        'Cortar fuera de rango nunca da None: da el texto que haya.',
      ],
    },
    guiado: {
      enunciado: 'Reparte fotos en páginas, calcula un salto y carga cajas hasta llenar el camión.',
      codigo: `def repartir(fotos, por_pagina):
    if por_pagina <= 0:
        ___ ValueError("tiene que caber al menos una")
    paginas = []
    for desde in range(0, len(fotos), ___):
        paginas.append(fotos[desde:desde + ___])
    return paginas

def salto(tamano_ficha, repetidas):
    return tamano_ficha ___ repetidas

def cargar(cajas, capacidad):
    peso = 0
    dentro = []
    for caja in cajas:
        dentro.append(caja)
        peso += caja
        if peso >= capacidad:
            ___
    return dentro`,
      huecos: [
        { ok: ['raise'], pista: 'La palabra que lanza un error a propósito.' },
        { ok: ['por_pagina'], pista: 'Cada página empieza donde acabó la anterior: avanzas lo que cabe en una.' },
        { ok: ['por_pagina'], pista: 'Cuántas fotos entran en cada página.' },
        { ok: ['-'], pista: 'Lo que se repite se resta del avance.' },
        { ok: ['break'], pista: 'Ya se llenó: la palabra que sale del bucle.' },
      ],
      comprueba: 'repartir("abcde", 2) == ["ab", "cd", "e"] and salto(5, 2) == 3 and cargar([4, 5, 6, 7], 9) == [4, 5]',
    },
  },
};
