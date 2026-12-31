// El recorrido "Mira → Entiende → Practica guiado" de Cómo funciona el computador (co-1 a co-8).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.

module.exports = {
  'co-1': {
    corto: 'Complemento a dos',
    min: 10,
    ejemplos: ['a_bits(5, 8)', 'a_bits(-5, 8)', 'desde_bits("1011")', 'sumar(100, 50, 8)'],
    video: [
      {
        titulo: 'La idea: una fila de interruptores',
        codigo: `peso    8   4   2   1
bits    1   0   1   1
        ↓       ↓   ↓
        8   +   2 + 1  = 11`,
        subtitulos: [
          'Cada interruptor vale el doble que el de su derecha.',
          'Suma solo los que están encendidos.',
          'Con 4 interruptores hay 16 combinaciones: del 0 al 15.',
        ],
      },
      {
        titulo: 'Un reloj que da la vuelta',
        codigo: `Un reloj de 12 horas

3 horas antes de las 0   →   las 9
-3 y 9 son el mismo sitio

En Python:  -3 % 12  →  9`,
        subtitulos: [
          'En un círculo, retroceder 3 es lo mismo que avanzar 9.',
          'El resto de Python da ese sitio, también con negativos.',
          'Con 4 bits el círculo tiene 16 sitios: -3 cae en el 13, que es 1101.',
        ],
      },
      {
        titulo: 'La mitad del círculo es negativa',
        codigo: `4 bits: 16 sitios

0000 ... 0111      0 ...  7     empiezan por 0
1000 ... 1111     -8 ... -1     empiezan por 1

7 + 1  →  cae en -8`,
        subtitulos: [
          'Los que empiezan por 1 se leen como negativos: al sitio le restas 16.',
          'El sitio 13 es 13 - 16 = -3.',
          'Si sumas y cruzas la frontera, el signo cambia. Eso es desbordarse.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: poner un 1 delante y ya
 3  =  0011
-3  =  1011     # esto es -8 + 2 + 1 = -5

# Bien: invertir y sumar 1
0011 → 1100 → 1101`,
        subtitulos: [
          'El error más común: pensar que el primer bit es solo un signo.',
          'También pesa: con 4 bits vale -8.',
          'Invierte todos los bits y suma 1.',
        ],
      },
    ],
    traza: {
      codigo: `segundos = 200
partes = ""
while segundos > 0:
    partes = str(segundos % 60) + " " + partes
    segundos //= 60
print(partes)`,
      notas: {
        1: 'Vamos a escribir 200 segundos en base 60: minutos y segundos.',
        2: 'Empieza sin nada escrito.',
        3: '¿Queda algo por repartir?',
        4: 'El resto es la cifra de la derecha. Las nuevas van delante.',
        5: 'La división entera quita esa cifra.',
        6: 'Las cifras, en su orden.',
        fin: '200 segundos son 3 minutos y 20 segundos. En binario es igual, pero con 2 en vez de 60.',
      },
    },
    quiz: {
      pregunta: 'Son las 2 en un reloj de 12 horas. ¿Qué hora era hace 5 horas?',
      expr: '(2 - 5) % 12',
      opciones: ['-3', '9', '7'],
      correcta: 1,
      porque: ['En el círculo no hay números negativos: el resto de Python lo arregla.', 'Eso es: -3 y 9 son el mismo sitio.', 'Ese es 2 + 5: hacia delante.'],
    },
    guiado: {
      enunciado: 'Completa **cifras(n)**: las cifras decimales de n, en una lista y en orden.',
      codigo: `def cifras(n):
    salida = []
    while n > 0:
        salida = [n ___ 10] + salida
        n ___ 10
    return ___`,
      huecos: [
        { ok: ['%'], pista: 'El símbolo del resto: 47 y 10 dan 7.' },
        { ok: ['//='], pista: 'División entera, y guarda en la misma variable.' },
        { ok: ['salida'], pista: 'La lista que fuiste llenando.' },
      ],
      comprueba: 'cifras(407) == [4, 0, 7]',
    },
  },

  'co-2': {
    corto: 'Traer, entender, ejecutar',
    min: 12,
    ejemplos: ['ejecutar([("PON", 7), ("GUARDA", 0), ("ALTO",)], [0])', 'ejecutar(MULTIPLICA, [2, 2, 0, 1])[2]'],
    video: [
      {
        titulo: 'La idea: un robot con una lista',
        codigo: `→ 0  avanza 2
  1  gira
  2  avanza 1
  3  para

La flecha dice cuál toca. Es el contador de programa.`,
        subtitulos: [
          'El robot no entiende el plan: solo hace la línea que señala la flecha.',
          'Después de leer una línea, la flecha baja sola.',
          'Así trabaja una CPU: traer, entender y ejecutar.',
        ],
      },
      {
        titulo: 'Saltar es mover la flecha',
        codigo: `  0  avanza 1
  1  si hay pared, ve a la 3
  2  ve a la 0
  3  para`,
        subtitulos: [
          'La línea 2 devuelve la flecha arriba: eso es un bucle.',
          'La línea 1 es la salida: eso es un if.',
          'No hace falta nada más para construir cualquier bucle.',
        ],
      },
      {
        titulo: 'Dos sitios con números',
        codigo: `mano (acumulador):  5

cajones (memoria):  [0] 8   [1] 3   [2] 0

"suma el cajón 1"   →   mano = 5 + 3 = 8
"guarda en el 2"    →   cajón 2 = 8`,
        subtitulos: [
          'La CPU tiene muy poco sitio propio: aquí, una sola mano.',
          'El 1 de la orden es el número del cajón, no lo que se suma.',
          'Para no perder un resultado, guárdalo en un cajón.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: ejecutar el salto y después avanzar
flecha = destino
flecha += 1          # cae una línea más abajo

# Bien: avanzar al traer, y después ejecutar
flecha += 1
flecha = destino     # se queda donde debe`,
        subtitulos: [
          'El error más común: avanzar la flecha después de un salto.',
          'Avánzala justo al traer la instrucción.',
          'Así el salto manda y las demás órdenes no tienen que hacer nada.',
        ],
      },
    ],
    traza: {
      codigo: `pasos = [("avanza", 2), ("gira",), ("avanza", 3), ("para",)]
x = 0
flecha = 0
while True:
    orden, *datos = pasos[flecha]
    flecha += 1
    if orden == "para":
        break
    if orden == "avanza":
        x += datos[0]
print(x, flecha)`,
      notas: {
        1: 'El plan del robot. Algunas órdenes llevan un número y otras no.',
        2: 'Dónde está.',
        3: 'La flecha empieza arriba.',
        4: 'Se repite hasta que una orden diga que pare.',
        5: 'Trae la orden. Con *datos recoges lo que venga detrás, aunque no haya nada.',
        6: 'La flecha baja antes de ejecutar.',
        7: '¿Es la orden de parar?',
        8: 'Sale del bucle.',
        9: '¿Es avanzar?',
        10: 'Se mueve lo que diga su dato.',
        11: 'Dónde quedó y qué línea tocaba.',
        fin: 'Avanzó 2 + 3 = 5. La flecha quedó en 4, una más que la última orden.',
      },
    },
    quiz: {
      pregunta: 'La flecha está en la orden 6, que dice "ve a la 2". ¿Qué orden se ejecuta después?',
      opciones: ['La 7', 'La 2', 'La 3'],
      correcta: 1,
      porque: ['Esa sería la siguiente si no hubiera salto.', 'Eso es: el salto cambia la flecha.', 'Caes ahí si avanzas la flecha después del salto.'],
    },
    guiado: {
      enunciado: 'Completa **caja(ordenes)**: una caja que entiende "mete" y "saca", y falla con otra orden.',
      codigo: `def caja(ordenes):
    dinero = 0
    for orden, cantidad in ordenes:
        if orden == "mete":
            dinero += cantidad
        ___ orden == "saca":
            dinero ___ cantidad
        else:
            ___ ValueError("No entiendo: " + orden)
    return dinero`,
      huecos: [
        { ok: ['elif'], pista: 'Si no era la primera, prueba con esta.' },
        { ok: ['-='], pista: 'Resta y guarda en la misma variable.' },
        { ok: ['raise'], pista: 'La palabra que lanza un error.' },
      ],
      comprueba: 'caja([("mete", 50), ("saca", 20)]) == 30',
    },
  },

  'co-3': {
    corto: 'Aciertos y fallos de caché',
    min: 10,
    ejemplos: ['simular([0, 1, 4, 0], 4, 2)', 'tiempo_medio([True, False], 1, 100)', 'recorrido(2, 3, False)'],
    video: [
      {
        titulo: 'La idea: traer la caja, no el huevo',
        codigo: `Necesitas un huevo. Vas a la tienda: 20 minutos.

Traes 1 huevo    → mañana, otros 20 minutos
Traes 12 huevos  → 11 días sin salir`,
        subtitulos: [
          'La tienda es la RAM: lejos. La nevera es la caché: al lado.',
          'Cuando vas, traes el paquete entero, porque pronto querrás otro.',
          'La caché hace eso: trae un bloque de casillas seguidas.',
        ],
      },
      {
        titulo: 'Cada paquete, en su estante',
        codigo: `Archivador con 5 cajones. Expediente 37:

cajón = 37 % 5 = 2

El 12, el 37 y el 42 van al mismo cajón: 2`,
        subtitulos: [
          'Con el resto sabes el cajón sin buscar.',
          'Si el cajón solo tiene un sitio, el que llega echa al que estaba.',
          'Dos que chocan se echan uno a otro, aunque los demás cajones estén vacíos.',
        ],
      },
      {
        titulo: 'Leer el cine butaca a butaca',
        codigo: `Butacas numeradas fila tras fila, 10 por fila

fila 0:   0  1  2 ...  9
fila 1:  10 11 12 ... 19
fila 2:  20 21 22 ... 29

fila 2, butaca 4  →  2 · 10 + 4 = 24`,
        subtitulos: [
          'En la memoria, una tabla es una fila larga de números.',
          'Ir por filas es avanzar de 1 en 1. Ir por columnas, saltar de 10 en 10.',
          'Los saltos grandes cambian de bloque cada vez, y eso son fallos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: elegir el cajón con la dirección
cajon = direccion % cajones

# Bien: primero el bloque, después el cajón
bloque = direccion // tamaño
cajon  = bloque % cajones`,
        subtitulos: [
          'El error más común: olvidar que se guardan bloques, no casillas.',
          'Si te saltas el bloque, las casillas vecinas caen en sitios distintos.',
          'Son dos cuentas, y en ese orden.',
        ],
      },
    ],
    traza: {
      codigo: `cajones = ["", "", ""]
viajes = 0
for libro in [4, 7, 7, 4]:
    sitio = libro % 3
    if cajones[sitio] != libro:
        viajes += 1
        cajones[sitio] = libro
print(viajes, cajones)`,
      notas: {
        1: 'Tres cajones vacíos, con sitio para un libro cada uno.',
        2: 'Viajes a la bodega.',
        3: 'Los libros que te piden, en orden.',
        4: 'El resto dice en qué cajón va.',
        5: '¿Está ya en su cajón?',
        6: 'No: hay que ir a la bodega.',
        7: 'Se queda en el cajón y echa al que estaba.',
        8: 'Los viajes y cómo quedaron los cajones.',
        fin: 'El 4 y el 7 chocan en el cajón 1. Solo el segundo 7 estaba en su sitio.',
      },
    },
    quiz: {
      pregunta: 'Butacas numeradas fila tras fila, 10 por fila, desde la 0. ¿Qué número es la fila 3, butaca 5?',
      expr: '3 * 10 + 5',
      opciones: ['35', '53', '15'],
      correcta: 0,
      porque: ['Eso es: tres filas enteras antes, y 5 más.', 'Ese es el de la fila 5, butaca 3.', 'Multiplicaste fila por butaca.'],
    },
    guiado: {
      enunciado: 'Completa **porcentaje(respuestas)**: qué parte de 100 son aciertos, en una lista de True y False.',
      codigo: `def porcentaje(respuestas):
    buenas = 0
    for r in respuestas:
        if ___:
            buenas += 1
    return buenas ___ len(respuestas) * ___`,
      huecos: [
        { ok: ['r', 'r == True', 'r is True'], pista: 'La variable del bucle ya vale True o False.' },
        { ok: ['/'], pista: 'La división que da decimales.' },
        { ok: ['100'], pista: 'Para que sea un porcentaje.' },
      ],
      comprueba: 'porcentaje([True, True, True, False]) == 75',
    },
  },

  'co-4': {
    corto: 'Stack, heap y basura',
    min: 11,
    ejemplos: ['flechas([{"x": "A"}], {"A": ["B"], "B": []})', 'basura([{"x": "A"}], {"A": [], "B": []})'],
    video: [
      {
        titulo: 'La idea: globos y cuerdas',
        codigo: `Ana ────○ rojo ────○ azul

        ○ verde      (nadie sujeta su cuerda)`,
        subtitulos: [
          'Cada globo sigue ahí mientras alguien sujete su cuerda.',
          'El azul no lo sujeta Ana, sino el rojo. También está a salvo.',
          'El verde se va. En el computador, eso es basura.',
        ],
      },
      {
        titulo: 'Las bandejas y el montón',
        codigo: `STACK (bandejas)          HEAP (montón)

total()    lista ──────→  [pan, café]
principal  menu  ──────→  [pan, café, té]

Al terminar total(), se quita su bandeja.`,
        subtitulos: [
          'Cada función en marcha tiene su bandeja con sus variables.',
          'Las listas viven en el montón. La variable es solo una flecha.',
          'Sin su bandeja, a la primera lista ya no llega nadie.',
        ],
      },
      {
        titulo: 'Dos que se sujetan entre sí',
        codigo: `   ○ gris ────○ negro
      ↑─────────┘

Cuerdas que recibe cada uno: 1 y 1
¿Alguien de fuera los sujeta? No.`,
        subtitulos: [
          'Si solo cuentas cuerdas, los dos parecen en uso.',
          'Pero nadie puede llegar hasta ellos: son basura.',
          'Por eso hay que salir de las bandejas y seguir las flechas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: seguir flechas sin recordar por dónde pasaste
def seguir(x):
    for y in señala[x]:
        seguir(y)        # con un ciclo, no acaba nunca

# Bien: marca x, y no vuelvas a entrar si ya tiene marca`,
        subtitulos: [
          'El error más común: seguir un ciclo para siempre.',
          'Marca cada objeto la primera vez que llegas.',
          'Si ya tiene marca, no lo mires otra vez.',
        ],
      },
    ],
    traza: {
      codigo: `def preparar():
    lista = ["pan"]
    return lista
a = preparar()
b = a
b.append("té")
a = ["agua"]
print(a, b)`,
      notas: {
        1: 'Una función que crea una lista.',
        2: 'La lista nace en el heap. En la bandeja de preparar hay una flecha hacia ella.',
        3: 'Devuelve la flecha. La bandeja de preparar se quita; la lista, no.',
        4: 'Ahora la señala a: 1 flecha.',
        5: 'No copia la lista: es otra flecha a la misma. Ya son 2.',
        6: 'Cambia la lista. Se ve desde a y desde b, porque es la misma.',
        7: 'a señala a otra lista. A la primera solo le queda la flecha de b.',
        8: 'Cada una con su lista.',
        fin: 'Si ahora hicieras b = None, a la primera lista no llegaría nadie: sería basura.',
      },
    },
    quiz: {
      pregunta: 'Al final, ¿cuántas cosas tiene la lista que señala b?',
      expr: 'len(b)',
      opciones: ['1', '2', '3'],
      correcta: 1,
      porque: ['Falta el té: se añadió a esa misma lista.', 'Eso es: pan y té.', 'El agua está en otra lista.'],
    },
    guiado: {
      enunciado: 'Completa **votos(papeletas, candidatos)**: cuántos votos tiene cada candidato. Quien no tiene ninguno sale con 0.',
      codigo: `def votos(papeletas, candidatos):
    cuenta = {c: ___ for c in candidatos}
    for papeleta in papeletas:
        for nombre in papeleta.___():
            cuenta[nombre] ___ 1
    return cuenta`,
      huecos: [
        { ok: ['0'], pista: 'Todos empiezan sin votos.' },
        { ok: ['values'], pista: 'Cada papeleta es un diccionario. Quieres sus valores, no sus claves.' },
        { ok: ['+='], pista: 'Suma y guarda en el mismo sitio.' },
      ],
      comprueba: 'votos([{"alcalde": "Ana", "juez": "Beto"}, {"alcalde": "Ana"}], ["Ana", "Beto", "Caro"]) == {"Ana": 2, "Beto": 1, "Caro": 0}',
    },
  },

  'co-5': {
    corto: 'Turnos de CPU',
    min: 12,
    ejemplos: ['por_llegada([("A", 0, 5), ("B", 1, 3)])', 'por_turnos([("A", 0, 5), ("B", 1, 3)], 2)', 'espera_media([("A", 0, 2)], {"A": 3})'],
    video: [
      {
        titulo: 'La idea: un solo columpio',
        codigo: `Por llegada:   Ana (20 min)  →  Beto (1 min)
               Beto espera 20 minutos

Por turnos:    Ana 5 · Beto 1 · Ana 5 · Ana 5 · Ana 5
               Beto espera 5 minutos`,
        subtitulos: [
          'La CPU es un columpio: solo cabe uno.',
          'Si pasa entero el primero, uno rápido puede esperar muchísimo.',
          'Con turnos, todos se montan pronto.',
        ],
      },
      {
        titulo: 'La cola de los que esperan',
        codigo: `cola:  Ana  Beto  Caro

se monta Ana          cola:  Beto  Caro
baja, quiere más      cola:  Beto  Caro  Ana
se monta Beto         cola:  Caro  Ana`,
        subtitulos: [
          'Sale el primero de la cola y usa su turno.',
          'Si no terminó, vuelve al final.',
          'Si terminó, se va y apuntas la hora.',
        ],
      },
      {
        titulo: 'Un reloj que tú mueves',
        codigo: `reloj = 0
Ana usa 5     →  reloj = 5
¿Quién llegó mientras tanto?  Caro, en el 3
Caro entra en la cola
Ana vuelve a la cola, detrás de Caro`,
        subtitulos: [
          'En una simulación no se espera de verdad: sumas al reloj.',
          'Al acabar un turno, mira quién llegó mientras.',
          'Primero entran ellos. Después vuelve el que salía.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: si no hay nadie, empezar en el pasado
reloj = 3, y el siguiente llega en el 10
empieza en el 3        # todavía no ha llegado

# Bien: esperar a que llegue
empieza en el 10`,
        subtitulos: [
          'El error más común: atender a alguien que no ha llegado.',
          'Si la cola está vacía, el reloj salta a la próxima llegada.',
          'Ese rato la CPU no hace nada, y es normal.',
        ],
      },
    ],
    traza: {
      codigo: `from collections import deque
fila = deque([["Ana", 7], ["Beto", 2]])
reloj = 0
while fila:
    nombre, falta = fila.popleft()
    rato = min(5, falta)
    reloj += rato
    if falta > rato:
        fila.append([nombre, falta - rato])
    else:
        print(nombre, reloj)`,
      notas: {
        1: 'Una cola que saca rápido por delante.',
        2: 'Ana quiere 7 minutos de columpio y Beto, 2. Los dos están desde el principio.',
        3: 'El reloj lo movemos nosotros.',
        4: '¿Queda alguien?',
        5: 'Sale el primero.',
        6: 'Un turno son 5 minutos, o menos si le falta menos.',
        7: 'Avanza el reloj.',
        8: '¿Quiere más?',
        9: 'Vuelve al final con lo que le falta.',
        11: 'Terminó: enseña a qué hora.',
        fin: 'Beto terminó en el 7 y Ana en el 9. En el reto hay gente que llega más tarde: solo entra en la cola cuando el reloj ya alcanzó su llegada.',
      },
    },
    quiz: {
      pregunta: 'Beto llegó en el 0, necesitaba 2 minutos y terminó en el 7. ¿Cuánto esperó?',
      expr: '7 - 0 - 2',
      opciones: ['7', '5', '2'],
      correcta: 1,
      porque: ['Ese es el tiempo total. Quita lo que estuvo montado.', 'Eso es: fin, menos llegada, menos lo que necesitaba.', 'Eso es lo que usó, no lo que esperó.'],
    },
    guiado: {
      enunciado: 'Completa **salida(llegadas, tarda)**: a qué hora sale cada cliente de una caja, si cada uno tarda lo mismo.',
      codigo: `def salida(llegadas, tarda):
    libre = 0
    horas = []
    for llega in llegadas:
        empieza = ___(libre, llega)
        libre = empieza ___ tarda
        horas.___(libre)
    return horas`,
      huecos: [
        { ok: ['max'], pista: 'Empieza cuando pase lo último: que la caja quede libre o que él llegue.' },
        { ok: ['+'], pista: 'La caja queda libre un rato después.' },
        { ok: ['append'], pista: 'Añade al final de una lista.' },
      ],
      comprueba: 'salida([0, 1, 20], 5) == [5, 10, 25]',
    },
  },

  'co-6': {
    corto: 'Prestar sin bloquearse',
    min: 12,
    ejemplos: ['orden_seguro([1], {"A": [1]}, {"A": [1]})', 'se_puede_dar([1], {"A": [1]}, {"A": [1]}, "A", [1])'],
    video: [
      {
        titulo: 'La idea: un puente de un carril',
        codigo: `coche 1 ─→            ←─ coche 2

Los dos entran. Ninguno puede pasar.
Ninguno quiere dar marcha atrás.`,
        subtitulos: [
          'Cada uno tiene medio puente y necesita la otra mitad.',
          'Nadie suelta lo suyo: es un interbloqueo.',
          'La solución es pensar antes de dejar entrar.',
        ],
      },
      {
        titulo: '¿Hay un orden en el que todos acaban?',
        codigo: `Huevos libres: 2

tortilla   tiene 1   le faltan 4
bizcocho   tiene 2   le faltan 2     ← este puede`,
        subtitulos: [
          'Busca a alguien que pueda terminar con lo que hay libre.',
          'Imagina que termina y devuelve lo que tenía.',
          'Con más cosas libres, vuelve a mirar a los que faltan.',
        ],
      },
      {
        titulo: 'Varios recursos a la vez',
        codigo: `libres:     2 sartenes   1 horno

A necesita  1 sartén     1 horno      puede
B necesita  0 sartenes   2 hornos     no puede

Tiene que alcanzar en TODOS`,
        subtitulos: [
          'Tener sartenes de sobra no arregla que falte un horno.',
          'Compara recurso por recurso.',
          'Si falla uno solo, tiene que esperar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: sumar también lo que le faltaba
libres = libres + tenía + le_faltaba

# Bien: lo que faltaba lo cogió de libres y lo devuelve
libres = libres + tenía`,
        subtitulos: [
          'El error más común: devolver cosas que nunca existieron.',
          'Lo que le faltaba sale de los libres y vuelve a los libres.',
          'Lo único nuevo es lo que ya tenía en la mano.',
        ],
      },
    ],
    traza: {
      codigo: `dinero = 5
proyectos = [["tienda", 9, 4], ["huerto", 3, 5]]
hechos = []
while proyectos:
    posibles = [p for p in proyectos if p[1] <= dinero]
    if not posibles:
        break
    nombre, cuesta, gana = posibles[0]
    dinero += gana
    hechos.append(nombre)
    proyectos.remove(posibles[0])
print(hechos, dinero)`,
      notas: {
        1: 'El dinero que tienes.',
        2: 'Cada proyecto: nombre, cuánto dinero hay que tener para empezar y cuánto deja de ganancia.',
        3: 'Los terminados.',
        4: '¿Quedan proyectos?',
        5: 'Los que puedes empezar con lo que hay ahora.',
        6: '¿Ninguno?',
        7: 'Atascado: sale del bucle.',
        8: 'Coge el primero que se puede.',
        9: 'Al terminar tienes más que antes.',
        10: 'Apunta el orden.',
        11: 'Ya no está pendiente.',
        12: 'El orden y el dinero final.',
        fin: 'La tienda no se podía al principio. Después del huerto, sí.',
      },
    },
    quiz: {
      pregunta: 'Hay 2 sartenes y 1 horno. ¿Puede empezar quien necesita 1 sartén y 2 hornos?',
      expr: '1 <= 2 and 2 <= 1',
      opciones: ['True', 'False', 'None'],
      correcta: 1,
      porque: ['Las sartenes alcanzan, pero falta un horno.', 'Eso es: tiene que alcanzar en todos.', 'La comparación siempre da True o False.'],
    },
    guiado: {
      enunciado: 'Completa **se_puede_cocinar(receta, nevera)**: True si hay suficiente de cada ingrediente. Las dos listas llevan los ingredientes en el mismo orden.',
      codigo: `def se_puede_cocinar(receta, nevera):
    for pide, hay in ___(receta, nevera):
        if pide ___ hay:
            return ___
    return True`,
      huecos: [
        { ok: ['zip'], pista: 'Recorre dos listas a la vez, por parejas.' },
        { ok: ['>'], pista: 'Falla cuando pide más de lo que hay.' },
        { ok: ['False'], pista: 'Si falta uno solo, ya no se puede.' },
      ],
      comprueba: 'se_puede_cocinar([2, 1], [2, 5]) is True and se_puede_cocinar([1, 3], [9, 2]) is False',
    },
  },

  'co-7': {
    corto: 'Traducir direcciones',
    min: 10,
    ejemplos: ['traducir(230, {0: 5, 1: 2, 2: 7}, 100)', 'paginas_para(10000, 4096)', 'bajo_demanda([10, 250, 30], [4, 9], 100)'],
    video: [
      {
        titulo: 'La idea: el guardarropa',
        codigo: `Tu ficha     Gancho de verdad
   0      →       14
   1      →        3
   2      →       27`,
        subtitulos: [
          'Tú solo conoces tu número de ficha.',
          'El guardarropa sabe en qué gancho está cada cosa.',
          'Puede cambiar un abrigo de gancho sin que tú te enteres.',
        ],
      },
      {
        titulo: 'Partir un número en dos',
        codigo: `Un libro de 30 líneas por hoja. Línea 100:

100 // 30 = 3     hoja 3
100 %  30 = 10    línea 10 de esa hoja

(hojas y líneas se cuentan desde 0)`,
        subtitulos: [
          'La división entera dice en qué trozo está.',
          'El resto dice en qué sitio del trozo.',
          'Una dirección se parte igual: página y desplazamiento.',
        ],
      },
      {
        titulo: 'La hoja cambia de sitio; la línea, no',
        codigo: `Fotocopias la hoja 3 y la guardas como hoja 8.

antes:   3 · 30 + 10 = 100
ahora:   8 · 30 + 10 = 250`,
        subtitulos: [
          'La línea sigue siendo la 10 de su hoja.',
          'Solo cambia el número de hoja.',
          'Si la hoja no está en ningún sitio, hay que traerla primero.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `ganchos = {1: 0}

# Mal: el gancho 0 existe, pero 0 cuenta como falso
if ganchos.get(1):

# Bien: pregunta si la ficha está
if 1 in ganchos:`,
        subtitulos: [
          'El error más común: confundir el número 0 con "no hay".',
          'En Python, 0 dentro de un if es falso.',
          'Pregunta con in si la clave está en el diccionario.',
        ],
      },
    ],
    traza: {
      codigo: `nueva_hoja = {0: 6, 3: 8}
for linea in [100, 45]:
    hoja = linea // 30
    dentro = linea % 30
    if hoja in nueva_hoja:
        print(linea, "está en la hoja", nueva_hoja[hoja], "línea", dentro)
    else:
        print(linea, "no está fotocopiada")`,
      notas: {
        1: 'La hoja 0 es ahora la 6, y la 3 es la 8.',
        2: 'Dos líneas que quieres encontrar.',
        3: 'En qué hoja estaba.',
        4: 'En qué sitio de la hoja.',
        5: '¿Hay copia de esa hoja?',
        6: 'La hoja es otra y la línea es la misma.',
        8: 'La hoja 1 no tiene copia.',
        fin: 'Con la tabla y dos cuentas encuentras cualquier línea.',
      },
    },
    quiz: {
      pregunta: 'Hojas de 30 líneas. ¿En qué hoja está la línea 60, si se cuenta desde 0?',
      expr: '60 // 30',
      opciones: ['1', '2', '3'],
      correcta: 1,
      porque: ['La hoja 1 va de la 30 a la 59.', 'Eso es: la 60 es la primera de la hoja 2.', 'La hoja 3 empieza en la 90.'],
    },
    guiado: {
      enunciado: 'Completa **buses(personas, asientos)**: cuántos buses hacen falta para que quepan todos.',
      codigo: `def buses(personas, asientos):
    cuantos = personas // asientos
    if personas ___ asientos != 0:
        cuantos ___ 1
    return ___`,
      huecos: [
        { ok: ['%'], pista: 'El resto: ¿se queda alguien fuera?' },
        { ok: ['+='], pista: 'Hace falta un bus más.' },
        { ok: ['cuantos'], pista: 'La variable que acabas de calcular.' },
      ],
      comprueba: 'buses(90, 40) == 3 and buses(80, 40) == 2',
    },
  },

  'co-8': {
    corto: 'FIFO, LRU y una sorpresa',
    min: 12,
    ejemplos: ['fallos_fifo([1, 2, 3, 1, 4, 1], 3)', 'fallos_lru([1, 2, 3, 1, 4, 1], 3)', 'anomalia([1, 1, 2, 3], 3)'],
    video: [
      {
        titulo: 'La idea: un perchero pequeño',
        codigo: `Perchero con 3 ganchos:  abrigo  bufanda  gorro

Llega el paraguas. ¿Qué bajas al sótano?`,
        subtitulos: [
          'Si algo está en el perchero, lo coges al momento.',
          'Si está en el sótano, hay que bajar: eso es un fallo.',
          'La pregunta es a quién quitar cuando no cabe nada más.',
        ],
      },
      {
        titulo: 'Dos reglas',
        codigo: `Colgaste: abrigo, bufanda, gorro
Hoy te pusiste el abrigo

FIFO   baja el abrigo    fue el primero en llegar
LRU    baja la bufanda   es lo que hace más que no usas`,
        subtitulos: [
          'FIFO solo mira cuándo llegó cada cosa.',
          'LRU mira cuándo la usaste por última vez.',
          'Aquí FIFO quita justo lo que acabas de usar.',
        ],
      },
      {
        titulo: 'Más sitio no siempre ayuda',
        codigo: `Más ganchos  →  menos viajes al sótano ... ¿siempre?

LRU    sí, nunca empeora
FIFO   a veces empeora`,
        subtitulos: [
          'Lo normal es que con más sitio haya menos fallos.',
          'Con FIFO hay listas en las que pasa lo contrario.',
          'Se llama anomalía de Belady. La vas a encontrar con código.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: quitar algo siempre que hay un fallo
perchero.pop(0)
perchero.append(cosa)

# Bien: quitar solo si está lleno
if len(perchero) == ganchos:
    perchero.pop(0)
perchero.append(cosa)`,
        subtitulos: [
          'El error más común: echar a alguien cuando todavía hay sitio.',
          'Al principio todo son fallos, pero el perchero se está llenando.',
          'Quita solo cuando esté lleno.',
        ],
      },
    ],
    traza: {
      codigo: `recientes = ["pan", "sopa", "arroz"]
for plato in ["pan", "té"]:
    if plato in recientes:
        recientes.remove(plato)
    recientes.append(plato)
    print(recientes)`,
      notas: {
        1: 'Lo que comiste, de lo más antiguo a lo más nuevo.',
        2: 'Hoy comes pan y después té.',
        3: '¿Ya estaba en la lista?',
        4: 'Lo saca de su sitio viejo.',
        5: 'Y lo pone al final: es lo más reciente.',
        6: 'Cómo queda.',
        fin: 'El primero es siempre lo que hace más que no usas. El pan pasó del principio al final.',
      },
    },
    quiz: {
      pregunta: 'Después de comer pan y té, ¿qué hace más tiempo que no comes?',
      expr: 'recientes[0]',
      opciones: ['"pan"', '"sopa"', '"té"'],
      correcta: 1,
      porque: ['El pan lo acabas de comer: se movió al final.', 'Eso es: quedó la primera.', 'El té es lo último.'],
    },
    guiado: {
      enunciado: 'Completa **primera_bajada(temperaturas)**: la posición del primer día más frío que el anterior, o None.',
      codigo: `def primera_bajada(temperaturas):
    for dia in range(___, len(temperaturas)):
        if temperaturas[dia] ___ temperaturas[dia - 1]:
            return ___
    return None`,
      huecos: [
        { ok: ['1'], pista: 'El primer día no tiene anterior. ¿Por cuál empiezas?' },
        { ok: ['<'], pista: 'Más frío quiere decir menor.' },
        { ok: ['dia'], pista: 'Piden la posición, no la temperatura.' },
      ],
      comprueba: 'primera_bajada([20, 21, 19, 18]) == 2 and primera_bajada([1, 2]) is None',
    },
  },
};
