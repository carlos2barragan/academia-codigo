// El recorrido "Mira → Entiende → Practica guiado" de los retos 1 a 10 de Python paso a paso.
// Todo usa un ejemplo PARECIDO al reto, nunca su solución. Las pruebas (pruebas/recorrido.test.js) ejecutan
// cada ejemplo con Python de verdad, y los pasos de "Míralo funcionar" salen de esa ejecución
// (npm run trazas), así que no pueden decir algo que Python no haga.
// Forma:
//   corto, min          nombre y minutos en "Tu camino"
//   ejemplos            llamadas del RETO que enseña "Ejecutar"
//   video               4 capítulos { titulo, codigo, subtitulos } (el último: el error más común)
//   traza               { codigo, notas: { numeroDeLinea: texto, fin: texto } }
//   quiz                { pregunta, expr, opciones, correcta, porque }  (expr se evalúa sobre traza.codigo)
//   guiado              { enunciado, codigo con ___, huecos: [{ ok, pista }], comprueba }

module.exports = {
  'pb-1': {
    corto: 'Funciones y return',
    min: 6,
    ejemplos: ['saludo("Ana")', 'saludo("Luis")'],
    video: [
      {
        titulo: 'La idea: una receta',
        codigo: `def cafe(taza):
    return "Café en " + taza`,
        subtitulos: [
          'Una función es una receta con nombre.',
          'Entre paréntesis va lo que la receta necesita: aquí, una taza.',
          'return es lo que la receta te entrega al terminar.',
        ],
      },
      {
        titulo: 'Tu primera función',
        codigo: `def despedida(nombre):
    return "Adiós, " + nombre

despedida("Luis")   # "Adiós, Luis"`,
        subtitulos: [
          'def crea la función. despedida es su nombre.',
          'nombre es una caja vacía: se llena cuando alguien llama a la función.',
          'Con +, "Adiós, " y "Luis" se pegan en un solo texto.',
          'Las líneas de dentro llevan 4 espacios delante.',
        ],
      },
      {
        titulo: 'return vs print',
        codigo: `def con_print():
    print("Hola")

def con_return():
    return "Hola"

a = con_print()     # se ve Hola, pero a vale None
b = con_return()    # no se ve nada, y b vale "Hola"`,
        subtitulos: [
          'print solo enseña algo en la pantalla.',
          'return entrega el valor a quien llamó a la función.',
          'Si no hay return, la función entrega None: nada.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def despedida(nombre):
    print("Adiós, " + nombre)   # mal: devuelve None

def despedida(nombre):
    return "Adiós, " + nombre   # bien`,
        subtitulos: [
          'El error más común: escribir print cuando piden devolver.',
          'En pantalla parece correcto, pero las pruebas reciben None.',
          'Otro clásico: olvidar el espacio después de la coma.',
        ],
      },
    ],
    traza: {
      codigo: `def despedida(nombre):
    return "Adiós, " + nombre

mensaje = despedida("Ana")
print(mensaje)`,
      notas: {
        4: 'Python llega a esta línea y llama a despedida con "Ana".',
        2: 'Dentro de la función, nombre vale "Ana". Junta los dos textos y los devuelve.',
        5: 'Lo que devolvió la función quedó guardado en mensaje. Ahora lo imprime.',
        fin: 'Fin. En la pantalla apareció el texto que estaba en mensaje.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve despedida("Luis")?',
      expr: 'despedida("Luis")',
      opciones: ['"Adiós,Luis"', '"Adiós, Luis"', 'None'],
      correcta: 1,
      porque: [
        'Casi: el texto "Adiós, " trae un espacio después de la coma, y + lo conserva.',
        'Eso es. + pega los textos tal cual, con su espacio, y return entrega el resultado.',
        'None sería si faltara el return. Aquí la función sí devuelve algo.',
      ],
    },
    guiado: {
      enunciado: 'Completa **gracias(nombre)** para que devuelva "Gracias, " seguido del nombre.',
      codigo: `___ gracias(nombre):
    ___ "Gracias, " ___ nombre`,
      huecos: [
        { ok: ['def'], pista: 'La palabra que crea una función tiene tres letras.' },
        { ok: ['return'], pista: 'La palabra que entrega el resultado (no es print).' },
        { ok: ['+'], pista: 'El símbolo que pega dos textos.' },
      ],
      comprueba: 'gracias("Ana") == "Gracias, Ana"',
    },
  },

  'pb-2': {
    corto: 'Cuentas con números',
    min: 6,
    ejemplos: ['doble(4)', 'doble(-3)', 'doble(0)'],
    video: [
      {
        titulo: 'La idea: una calculadora',
        codigo: `2 + 3    # 5
9 - 4    # 5
3 * 4    # 12
10 / 2   # 5.0`,
        subtitulos: [
          'Python calcula como una calculadora.',
          'Para multiplicar se usa el asterisco: *.',
          'Para dividir se usa /, y el resultado lleva decimales.',
        ],
      },
      {
        titulo: 'Calcular dentro de una función',
        codigo: `def triple(n):
    return n * 3

triple(5)    # 15
triple(-2)   # -6`,
        subtitulos: [
          'n es una caja para el número que te pasan.',
          'n * 3 hace la cuenta con ese número.',
          'return entrega el resultado.',
        ],
      },
      {
        titulo: 'Número o texto',
        codigo: `4 * 3      # 12
"4" * 3    # "444"`,
        subtitulos: [
          'Sin comillas, 4 es un número y se calcula con él.',
          'Con comillas, "4" es un texto: * lo repite.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def triple(n):
    return 3n       # mal: Python no lo entiende

def triple(n):
    return n * 3    # bien`,
        subtitulos: [
          'El error más común: escribir la cuenta como en el cole.',
          'En Python el signo de multiplicar no se puede omitir.',
          'La letra x tampoco sirve para multiplicar: usa *.',
        ],
      },
    ],
    traza: {
      codigo: `def triple(n):
    return n * 3

a = triple(5)
b = triple(-2)
print(a + b)`,
      notas: {
        4: 'Python llama a triple con el 5. Lo que devuelva se guardará en a.',
        2: 'Dentro de la función: multiplica n por 3 y devuelve el resultado.',
        5: 'Ahora llama a triple con -2. Lo que devuelva se guardará en b.',
        6: 'Suma lo que hay en a y en b, y lo imprime.',
        fin: 'Fin. En la pantalla salió 9, porque 15 + (-6) es 9.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve triple(4)?',
      expr: 'triple(4)',
      opciones: ['7', '12', '"444"'],
      correcta: 1,
      porque: [
        '7 sale de sumar 4 + 3. Aquí se multiplica, con *.',
        'Eso es. 4 * 3 son 12, y return entrega ese número.',
        '"444" saldría si n fuera el texto "4". Aquí es un número.',
      ],
    },
    guiado: {
      enunciado: 'Completa **cuadruple(n)** para que devuelva el número multiplicado por 4.',
      codigo: `def cuadruple(___):
    ___ n ___ 4`,
      huecos: [
        { ok: ['n'], pista: 'El nombre del dato que se usa en la línea de abajo.' },
        { ok: ['return'], pista: 'La palabra que entrega el resultado.' },
        { ok: ['*'], pista: 'El símbolo de multiplicar en Python.' },
      ],
      comprueba: 'cuadruple(5) == 20 and cuadruple(0) == 0',
    },
  },

  'pb-3': {
    corto: 'Dos parámetros',
    min: 7,
    ejemplos: ['area_rectangulo(3, 4)', 'area_rectangulo(10, 0)'],
    video: [
      {
        titulo: 'La idea: varios datos',
        codigo: `def resta(a, b):
    return a - b`,
        subtitulos: [
          'Una función puede pedir más de un dato.',
          'Los nombres van entre paréntesis, separados por comas.',
          'Dentro de la función puedes usar los dos.',
        ],
      },
      {
        titulo: 'El orden manda',
        codigo: `def resta(a, b):
    return a - b

resta(10, 3)   # 7
resta(3, 10)   # -7`,
        subtitulos: [
          'El primer número de la llamada va a a.',
          'El segundo va a b.',
          'Si los cambias de sitio, puede cambiar el resultado.',
        ],
      },
      {
        titulo: 'Guardar antes de devolver',
        codigo: `def precio_total(precio, cantidad):
    total = precio * cantidad
    return total

precio_total(2, 5)   # 10`,
        subtitulos: [
          'total es una variable: una caja con nombre.',
          'El signo = guarda en total el resultado de la cuenta.',
          'return total entrega lo que hay dentro de la caja.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def precio_total(precio, cantidad):
    total = precio * cantidad    # mal: falta return

def precio_total(precio, cantidad):
    total = precio * cantidad
    return total                 # bien`,
        subtitulos: [
          'El error más común: calcular y no devolver.',
          'La cuenta se guarda en total, pero nadie la recibe.',
          'Sin return, la función entrega None: nada.',
        ],
      },
    ],
    traza: {
      codigo: `def precio_total(precio, cantidad):
    total = precio * cantidad
    return total

pan = precio_total(2, 5)
leche = precio_total(1, 3)
print(pan + leche)`,
      notas: {
        5: 'Llama a precio_total: 2 va a precio y 5 va a cantidad.',
        2: 'Multiplica los dos datos y guarda el resultado en total.',
        3: 'Devuelve lo que hay en total y sale de la función.',
        6: 'Segunda llamada: ahora precio es 1 y cantidad es 3.',
        7: 'Suma lo guardado en pan y en leche, y lo imprime.',
        fin: 'Fin. En la pantalla salió 13, porque 10 + 3 es 13.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve precio_total(4, 3)?',
      expr: 'precio_total(4, 3)',
      opciones: ['7', '12', 'None'],
      correcta: 1,
      porque: [
        '7 sale de sumar 4 + 3. La función multiplica.',
        'Eso es. precio vale 4, cantidad vale 3 y 4 * 3 son 12.',
        'None saldría si faltara return total. Aquí no falta.',
      ],
    },
    guiado: {
      enunciado: 'Completa **minutos_totales(horas, minutos)** para que devuelva cuántos minutos son en total. Una hora tiene 60 minutos.',
      codigo: `def minutos_totales(horas, ___):
    total = horas ___ 60 + minutos
    return ___`,
      huecos: [
        { ok: ['minutos'], pista: 'El segundo dato: su nombre ya aparece en la línea de abajo.' },
        { ok: ['*'], pista: 'Cada hora son 60 minutos: hay que multiplicar.' },
        { ok: ['total'], pista: 'La variable donde se guardó la cuenta.' },
      ],
      comprueba: 'minutos_totales(2, 15) == 135 and minutos_totales(0, 5) == 5',
    },
  },

  'pb-4': {
    corto: 'Porcentajes por pasos',
    min: 7,
    ejemplos: ['precio_final(100, 20)', 'precio_final(50, 10)', 'precio_final(30, 0)'],
    video: [
      {
        titulo: 'La idea: un paso por línea',
        codigo: `precio = 200
iva = 10
impuesto = precio * iva / 100
total = precio + impuesto`,
        subtitulos: [
          'Una cuenta larga se parte en pasos pequeños.',
          'Cada resultado se guarda con un nombre claro.',
          'El paso siguiente usa ese nombre.',
        ],
      },
      {
        titulo: 'Qué es un porcentaje',
        codigo: `100 * 20 / 100   # 20.0
50 * 10 / 100    # 5.0
80 * 0 / 100     # 0.0`,
        subtitulos: [
          'El 20 % significa 20 de cada 100.',
          'Para calcularlo: número * porcentaje / 100.',
          'La división / da decimales: 20.0 vale lo mismo que 20.',
        ],
      },
      {
        titulo: 'Los pasos en una función',
        codigo: `def precio_con_iva(precio, iva):
    impuesto = precio * iva / 100
    return precio + impuesto

precio_con_iva(100, 21)   # 121.0`,
        subtitulos: [
          'Primero se calcula el impuesto y se guarda.',
          'Después se suma al precio y se devuelve.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def precio_con_iva(precio, iva):
    return precio + iva         # mal: 200 + 10

def precio_con_iva(precio, iva):
    impuesto = precio * iva / 100
    return precio + impuesto    # bien: 220.0`,
        subtitulos: [
          'El error más común: tratar el porcentaje como euros.',
          'Un 10 % de 200 no son 10 euros: son 20.',
          'Primero calcula cuánto es el porcentaje.',
        ],
      },
    ],
    traza: {
      codigo: `def precio_con_iva(precio, iva):
    impuesto = precio * iva / 100
    return precio + impuesto

total = precio_con_iva(200, 10)
print(total)`,
      notas: {
        5: 'Llama a la función: 200 va a precio y 10 va a iva.',
        2: 'Calcula el 10 % de 200 y lo guarda en impuesto.',
        3: 'Suma el impuesto al precio y devuelve el resultado.',
        6: 'Imprime lo que quedó guardado en total.',
        fin: 'Fin. En la pantalla salió 220.0: el precio con su impuesto.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve precio_con_iva(50, 10)?',
      expr: 'precio_con_iva(50, 10)',
      opciones: ['60', '5.0', '55.0'],
      correcta: 2,
      porque: [
        '60 sale de sumar 10 euros. El 10 es un porcentaje.',
        '5.0 es solo el impuesto. Falta sumarlo al precio.',
        'Eso es. El 10 % de 50 es 5.0, y 50 + 5.0 son 55.0.',
      ],
    },
    guiado: {
      enunciado: 'Completa **puntos_con_bonus(puntos, bonus)**. bonus es un porcentaje que se suma a los puntos.',
      codigo: `def puntos_con_bonus(puntos, bonus):
    extra = puntos * bonus / ___
    total = puntos ___ extra
    ___ total`,
      huecos: [
        { ok: ['100', '100.0'], pista: 'Un porcentaje es "de cada..." ¿cuántos?' },
        { ok: ['+'], pista: 'El bonus añade puntos.' },
        { ok: ['return'], pista: 'La palabra que entrega el resultado.' },
      ],
      comprueba: 'puntos_con_bonus(200, 50) == 300 and puntos_con_bonus(80, 0) == 80',
    },
  },

  'pb-5': {
    corto: 'True o False',
    min: 6,
    ejemplos: ['es_par(4)', 'es_par(7)', 'es_par(0)'],
    video: [
      {
        titulo: 'La idea: preguntas de sí o no',
        codigo: `5 > 3     # True
2 > 8     # False
4 == 4    # True`,
        subtitulos: [
          'Una comparación es una pregunta.',
          'Python responde True (sí) o False (no).',
          'Para preguntar si dos cosas son iguales se usa ==.',
        ],
      },
      {
        titulo: 'Lo que sobra: %',
        codigo: `9 % 3     # 0: no sobra nada
10 % 3    # 1: sobra uno
14 % 5    # 4: sobran cuatro`,
        subtitulos: [
          'El signo % da lo que sobra al dividir.',
          'Si sobra 0, la división es exacta.',
        ],
      },
      {
        titulo: 'Devolver la respuesta',
        codigo: `def es_multiplo_de_3(n):
    return n % 3 == 0

es_multiplo_de_3(9)    # True
es_multiplo_de_3(10)   # False`,
        subtitulos: [
          'Primero Python calcula lo que sobra.',
          'Luego pregunta si eso es 0.',
          'return entrega el True o False. No hace falta if.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def es_multiplo_de_3(n):
    return n % 3 = 0     # mal: da error

def es_multiplo_de_3(n):
    return n % 3 == 0    # bien: compara`,
        subtitulos: [
          'El error más común: usar un solo = para comparar.',
          'Un = guarda un valor en una variable.',
          'Dos == preguntan si son iguales.',
        ],
      },
    ],
    traza: {
      codigo: `def es_multiplo_de_3(n):
    resto = n % 3
    return resto == 0

a = es_multiplo_de_3(9)
b = es_multiplo_de_3(10)
print(a, b)`,
      notas: {
        5: 'Llama a la función con el 9. La respuesta irá a a.',
        2: 'Divide n entre 3 y guarda en resto lo que sobra.',
        3: 'Pregunta si resto es 0 y devuelve True o False.',
        6: 'Llama otra vez, ahora con el 10. La respuesta irá a b.',
        7: 'Imprime las dos respuestas.',
        fin: 'Fin. 9 es múltiplo de 3 (True) y 10 no (False).',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve es_multiplo_de_3(12)?',
      expr: 'es_multiplo_de_3(12)',
      opciones: ['True', '0', 'False'],
      correcta: 0,
      porque: [
        'Eso es. 12 % 3 es 0, y 0 == 0 es True.',
        '0 es lo que sobra, pero la función devuelve la respuesta a == 0.',
        'False saldría si sobrara algo. 12 entre 3 es exacto.',
      ],
    },
    guiado: {
      enunciado: 'Completa **termina_en_cero(n)** para que devuelva True si n acaba en 0 (como 30) y False si no.',
      codigo: `def termina_en_cero(n):
    ___ n ___ 10 ___ 0`,
      huecos: [
        { ok: ['return'], pista: 'La palabra que entrega el resultado.' },
        { ok: ['%'], pista: 'El signo que da lo que sobra al dividir.' },
        { ok: ['=='], pista: 'Para preguntar si son iguales: no es un solo =.' },
      ],
      comprueba: 'termina_en_cero(30) is True and termina_en_cero(37) is False',
    },
  },

  'pb-6': {
    corto: 'if, elif y else',
    min: 8,
    ejemplos: ['signo(5)', 'signo(-2)', 'signo(0)'],
    video: [
      {
        titulo: 'La idea: elegir un camino',
        codigo: `def ropa(grados):
    if grados < 10:
        return "abrigo"
    else:
        return "camiseta"`,
        subtitulos: [
          'if significa "si": hace una pregunta.',
          'Si es True, entra en las líneas de dentro.',
          'else significa "si no": es el otro camino.',
        ],
      },
      {
        titulo: 'Tres caminos con elif',
        codigo: `def temperatura(grados):
    if grados > 25:
        return "calor"
    elif grados < 10:
        return "frío"
    else:
        return "templado"`,
        subtitulos: [
          'elif añade otra pregunta: "si no, ¿y si...?".',
          'Python pregunta de arriba abajo.',
          'Entra solo en el primer camino que sea verdad.',
        ],
      },
      {
        titulo: 'La sangría manda',
        codigo: `grados = 30
if grados > 25:
    print("Calor")       # dentro del if
    print("Bebe agua")   # dentro del if
print("Adiós")           # fuera: sale siempre`,
        subtitulos: [
          'Los 4 espacios dicen qué está dentro del if.',
          'La línea sin espacios ya está fuera.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `if grados > 25         # mal: faltan los :
    return "calor"

if grados > 25:        # bien
    return "calor"`,
        subtitulos: [
          'El error más común: olvidar los dos puntos.',
          'if, elif y else terminan siempre en :',
          'Además, else no lleva ninguna pregunta.',
        ],
      },
    ],
    traza: {
      codigo: `def temperatura(grados):
    if grados > 25:
        return "calor"
    elif grados < 10:
        return "frío"
    else:
        return "templado"

print(temperatura(5))
print(temperatura(18))`,
      notas: {
        9: 'Llama a temperatura con 5. Luego imprimirá la respuesta.',
        2: 'Primera pregunta: ¿grados es mayor que 25?',
        4: 'La anterior fue False. Segunda pregunta: ¿es menor que 10?',
        5: 'Esa pregunta fue True: devuelve "frío" y la función acaba.',
        10: 'Ahora llama a temperatura con 18.',
        7: 'Ninguna pregunta fue True: Python entra en else.',
        fin: 'Fin. Cada llamada siguió un camino distinto.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve temperatura(30)?',
      expr: 'temperatura(30)',
      opciones: ['"calor"', '"templado"', '"frío"'],
      correcta: 0,
      porque: [
        'Eso es. 30 > 25 es True: devuelve "calor" y no mira más.',
        '"templado" es para cuando ninguna pregunta es True.',
        '"frío" pide menos de 10 grados, y hay 30.',
      ],
    },
    guiado: {
      enunciado: 'Completa **semaforo(color)**: con "rojo" devuelve "para", con "amarillo" devuelve "frena" y con cualquier otro devuelve "pasa".',
      codigo: `def semaforo(color):
    if color ___ "rojo":
        return "para"
    ___ color == "amarillo":
        return "frena"
    ___:
        return "pasa"`,
      huecos: [
        { ok: ['=='], pista: 'Para preguntar si son iguales se usan dos signos.' },
        { ok: ['elif'], pista: 'La palabra para "si no, ¿y si...?".' },
        { ok: ['else'], pista: 'La palabra para "en cualquier otro caso".' },
      ],
      comprueba: 'semaforo("rojo") == "para" and semaforo("amarillo") == "frena" and semaforo("verde") == "pasa"',
    },
  },

  'pb-7': {
    corto: 'El orden importa',
    min: 8,
    ejemplos: ['nota_texto(4)', 'nota_texto(8.5)', 'nota_texto(9)'],
    video: [
      {
        titulo: 'La idea: tramos',
        codigo: `# menos de 12 años   "niño"
# de 12 a 17         "joven"
# de 18 a 64         "adulto"
# 65 o más           "jubilado"`,
        subtitulos: [
          'A veces cada respuesta vale para un tramo de números.',
          'El signo >= significa "mayor o igual".',
          'Con if y varios elif se separan los tramos.',
        ],
      },
      {
        titulo: 'Del más alto al más bajo',
        codigo: `def tarifa(edad):
    if edad >= 65:
        return "jubilado"
    elif edad >= 18:
        return "adulto"
    elif edad >= 12:
        return "joven"
    else:
        return "niño"`,
        subtitulos: [
          'Se empieza preguntando por el tramo más alto.',
          'Si Python llega al primer elif, ya sabe que no son 65.',
          'Por eso no hace falta escribir edad < 65.',
        ],
      },
      {
        titulo: 'Probar los bordes',
        codigo: `tarifa(65)   # "jubilado": el 65 ya cuenta
tarifa(64)   # "adulto"
tarifa(18)   # "adulto": el 18 ya cuenta
tarifa(17)   # "joven"`,
        subtitulos: [
          'Los bordes son los números donde cambia la respuesta.',
          'Pruébalos siempre: ahí se esconden los fallos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def tarifa(edad):        # mal ordenado
    if edad >= 12:
        return "joven"
    elif edad >= 18:     # nunca llega aquí
        return "adulto"`,
        subtitulos: [
          'El error más común: preguntar primero lo más fácil.',
          'Con 40 años, 40 >= 12 es True y responde "joven".',
          'Python se queda con la primera que se cumple.',
        ],
      },
    ],
    traza: {
      codigo: `def tarifa(edad):
    if edad >= 65:
        return "jubilado"
    elif edad >= 18:
        return "adulto"
    elif edad >= 12:
        return "joven"
    return "niño"

print(tarifa(18))
print(tarifa(12))`,
      notas: {
        10: 'Llama a tarifa con 18, justo en un borde.',
        2: '¿edad es 65 o más?',
        4: 'No llegaba a 65. Ahora: ¿es 18 o más?',
        5: 'Sí: devuelve "adulto" y la función termina.',
        11: 'Ahora llama a tarifa con 12, otro borde.',
        6: 'No llegaba a 18. Ahora: ¿es 12 o más?',
        7: 'Sí: devuelve "joven" y la función termina.',
        fin: 'Fin. Con >= el número del borde entra en el tramo.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve tarifa(65)?',
      expr: 'tarifa(65)',
      opciones: ['"adulto"', '"jubilado"', '"niño"'],
      correcta: 1,
      porque: [
        '65 también es mayor que 18, pero antes se pregunta por 65.',
        'Eso es. 65 >= 65 es True y es la primera pregunta.',
        '"niño" solo sale si ninguna pregunta se cumple.',
      ],
    },
    guiado: {
      enunciado: 'Completa **velocidad(kmh)**: 100 o más es "rápido", de 50 a menos de 100 es "normal" y menos de 50 es "lento".',
      codigo: `def velocidad(kmh):
    if kmh >= ___:
        return "rápido"
    ___ kmh >= ___:
        return "normal"
    else:
        return "lento"`,
      huecos: [
        { ok: ['100'], pista: 'Empieza por el tramo más alto.' },
        { ok: ['elif'], pista: 'La palabra para otra pregunta si la anterior fue False.' },
        { ok: ['50'], pista: 'Desde qué número la velocidad es "normal".' },
      ],
      comprueba: 'velocidad(100) == "rápido" and velocidad(50) == "normal" and velocidad(49) == "lento"',
    },
  },

  'pb-8': {
    corto: 'Dos condiciones: and',
    min: 6,
    ejemplos: ['puede_entrar(18, True)', 'puede_entrar(20, False)', 'puede_entrar(16, True)'],
    video: [
      {
        titulo: 'La idea: las dos cosas',
        codigo: `True and True     # True
True and False    # False
False and True    # False
False and False   # False`,
        subtitulos: [
          'and significa "y".',
          'Solo da True cuando las dos partes son True.',
          'Si falla una, el resultado es False.',
        ],
      },
      {
        titulo: 'Dos comparaciones juntas',
        codigo: `def puede_subir(altura, edad):
    return altura >= 120 and edad >= 8

puede_subir(130, 10)   # True
puede_subir(130, 6)    # False`,
        subtitulos: [
          'En una atracción piden altura y edad.',
          'Cada comparación da True o False.',
          'and las junta en una sola respuesta.',
        ],
      },
      {
        titulo: 'Datos que ya son True o False',
        codigo: `def hay_cine(es_sabado, euros):
    return es_sabado and euros >= 8

hay_cine(True, 10)    # True
hay_cine(False, 10)   # False`,
        subtitulos: [
          'es_sabado ya vale True o False.',
          'Se usa tal cual: no hace falta compararlo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: con or basta una de las dos
altura >= 120 or edad >= 8

# bien: con and hacen falta las dos
altura >= 120 and edad >= 8`,
        subtitulos: [
          'El error más común: usar or cuando se piden las dos.',
          'or significa "o": le basta con una.',
          'Si el problema dice "y además", usa and.',
        ],
      },
    ],
    traza: {
      codigo: `def puede_subir(altura, edad):
    alto = altura >= 120
    mayor = edad >= 8
    return alto and mayor

a = puede_subir(130, 10)
b = puede_subir(130, 6)
print(a, b)`,
      notas: {
        6: 'Llama con altura 130 y edad 10. La respuesta irá a a.',
        2: '¿Mide 120 o más? Guarda True o False en alto.',
        3: '¿Tiene 8 años o más? Guarda True o False en mayor.',
        4: 'and devuelve True solo si alto y mayor son True.',
        7: 'Llama otra vez, ahora con edad 6. La respuesta irá a b.',
        8: 'Imprime las dos respuestas.',
        fin: 'Fin. Al segundo le faltaba edad, y and dio False.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve puede_subir(110, 12)?',
      expr: 'puede_subir(110, 12)',
      opciones: ['True', 'False', 'None'],
      correcta: 1,
      porque: [
        'La edad vale, pero 110 no llega a 120. and pide las dos.',
        'Eso es. La altura falla, así que todo es False.',
        'La función siempre devuelve True o False, no None.',
      ],
    },
    guiado: {
      enunciado: 'Completa **puede_jugar(hizo_deberes, hora)**: solo puede jugar si hizo los deberes y además la hora es menor que 21.',
      codigo: `def puede_jugar(hizo_deberes, hora):
    ___ hizo_deberes ___ hora ___ 21`,
      huecos: [
        { ok: ['return'], pista: 'La palabra que entrega el resultado.' },
        { ok: ['and'], pista: 'La palabra que pide las dos cosas.' },
        { ok: ['<'], pista: 'El signo de "menor que".' },
      ],
      comprueba: 'puede_jugar(True, 18) is True and puede_jugar(False, 18) is False and puede_jugar(True, 21) is False',
    },
  },

  'pb-9': {
    corto: 'return dentro de un if',
    min: 7,
    ejemplos: ['mayor_de_dos(3, 8)', 'mayor_de_dos(10, 2)', 'mayor_de_dos(5, 5)'],
    video: [
      {
        titulo: 'La idea: return termina',
        codigo: `def saluda():
    return "Hola"
    print("Esto nunca se ve")`,
        subtitulos: [
          'return entrega el resultado.',
          'Y además termina la función en ese momento.',
          'Lo que venga después ya no se ejecuta.',
        ],
      },
      {
        titulo: 'Un return dentro del if',
        codigo: `def absoluto(n):
    if n < 0:
        return -n
    return n

absoluto(-7)   # 7
absoluto(4)    # 4`,
        subtitulos: [
          'Esta función quita el signo menos a un número.',
          'Si n es negativo, sale por el primer return.',
          'Si no, salta el if y llega al último return.',
        ],
      },
      {
        titulo: '¿Y si hay empate?',
        codigo: `def quien_gana(goles_a, goles_b):
    if goles_a > goles_b:
        return "gana A"
    if goles_b > goles_a:
        return "gana B"
    return "empate"`,
        subtitulos: [
          'Con dos números hay tres casos: más, menos o iguales.',
          'Con 2 y 2, ninguna pregunta es True.',
          'Piensa siempre qué pasa cuando son iguales.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `def absoluto(n):
    if n < 0:
        return -n
        return n    # mal: nunca se ejecuta

def absoluto(n):
    if n < 0:
        return -n
    return n        # bien: fuera del if`,
        subtitulos: [
          'El error más común: el último return con espacios de más.',
          'Así queda dentro del if, detrás de otro return.',
          'Con 4 espacios está fuera del if y sí funciona.',
        ],
      },
    ],
    traza: {
      codigo: `def absoluto(n):
    if n < 0:
        return -n
    return n

a = absoluto(-7)
b = absoluto(4)
print(a + b)`,
      notas: {
        6: 'Llama a absoluto con -7. La respuesta irá a a.',
        2: '¿n es menor que 0?',
        3: 'Era negativo: devuelve -n y la función termina aquí.',
        7: 'Llama otra vez, ahora con 4. La respuesta irá a b.',
        4: 'No era negativo: saltó el if y devuelve n.',
        8: 'Suma lo que hay en a y en b, y lo imprime.',
        fin: 'Fin. En la pantalla salió 11, porque 7 + 4 es 11.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve absoluto(0)?',
      expr: 'absoluto(0)',
      opciones: ['0', 'None', '"cero"'],
      correcta: 0,
      porque: [
        'Eso es. 0 < 0 es False: salta el if y devuelve n, que es 0.',
        'None saldría sin ningún return. Aquí llega al último.',
        'La función devuelve el número, no un texto.',
      ],
    },
    guiado: {
      enunciado: 'Completa **precio_envio(total)**: si la compra es de 50 o más, el envío cuesta 0. Si no, cuesta 5.',
      codigo: `def precio_envio(total):
    ___ total ___ 50:
        return 0
    ___ 5`,
      huecos: [
        { ok: ['if'], pista: 'La palabra para "si".' },
        { ok: ['>='], pista: 'El signo de "mayor o igual".' },
        { ok: ['return'], pista: 'La palabra que entrega el resultado.' },
      ],
      comprueba: 'precio_envio(50) == 0 and precio_envio(80) == 0 and precio_envio(20) == 5',
    },
  },

  'pb-10': {
    corto: 'Tu primer bucle',
    min: 9,
    ejemplos: ['suma_hasta(3)', 'suma_hasta(5)', 'suma_hasta(0)'],
    video: [
      {
        titulo: 'La idea: repetir',
        codigo: `for i in range(1, 4):
    print(i)       # sale 1, luego 2, luego 3`,
        subtitulos: [
          'for repite las líneas de dentro.',
          'En cada vuelta, i toma el número siguiente.',
          'Cada repetición se llama vuelta.',
        ],
      },
      {
        titulo: 'range no incluye el final',
        codigo: `range(1, 4)        # 1, 2, 3
range(1, 6)        # 1, 2, 3, 4, 5
n = 3
range(1, n + 1)    # 1, 2, 3`,
        subtitulos: [
          'range(1, 4) empieza en 1 y para antes del 4.',
          'Para llegar hasta n se escribe n + 1.',
        ],
      },
      {
        titulo: 'El acumulador',
        codigo: `def suma_cuadrados(n):
    total = 0
    for i in range(1, n + 1):
        total += i * i
    return total`,
        subtitulos: [
          'total empieza en 0, antes del bucle.',
          'total += x significa: suma x a lo que ya había.',
          'Al terminar todas las vueltas, se devuelve total.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `for i in range(1, n + 1):
    total += i * i
    return total     # mal: sale en la 1ª vuelta

for i in range(1, n + 1):
    total += i * i
return total         # bien: al terminar`,
        subtitulos: [
          'El error más común: meter return dentro del bucle.',
          'return termina la función y corta las vueltas.',
          'Ponlo alineado con for, no más adentro.',
        ],
      },
    ],
    traza: {
      codigo: `def suma_cuadrados(n):
    total = 0
    for i in range(1, n + 1):
        total += i * i
    return total

x = suma_cuadrados(3)
print(x)`,
      notas: {
        7: 'Llama a suma_cuadrados con 3. La respuesta irá a x.',
        2: 'Antes del bucle, total empieza en 0.',
        3: 'El for busca el siguiente número. Si no quedan, sale.',
        4: 'Dentro del bucle: suma i * i a lo que había en total.',
        5: 'El bucle acabó: devuelve el total.',
        8: 'Imprime lo que quedó guardado en x.',
        fin: 'Fin. En la pantalla salió 14, que es 1 + 4 + 9.',
      },
    },
    quiz: {
      pregunta: '¿Qué devuelve suma_cuadrados(2)?',
      expr: 'suma_cuadrados(2)',
      opciones: ['3', '5', '14'],
      correcta: 1,
      porque: [
        '3 es 1 + 2. Aquí cada número se multiplica por sí mismo.',
        'Eso es. Dos vueltas: 1 * 1 + 2 * 2 son 5.',
        '14 sale con n igual a 3. Con 2 hay solo dos vueltas.',
      ],
    },
    guiado: {
      enunciado: 'Completa **suma_dobles(n)** para que devuelva 2 + 4 + 6 y así hasta el doble de n.',
      codigo: `def suma_dobles(n):
    total = ___
    for i ___ range(1, n + 1):
        total ___ i * 2
    ___ total`,
      huecos: [
        { ok: ['0'], pista: 'Antes de sumar nada, ¿cuánto llevas?' },
        { ok: ['in'], pista: 'Una palabra de dos letras: "para i en..."' },
        { ok: ['+='], pista: 'Dos signos que suman a lo que ya había.' },
        { ok: ['return'], pista: 'La palabra que entrega el resultado.' },
      ],
      comprueba: 'suma_dobles(3) == 12 and suma_dobles(0) == 0',
    },
  },
};
