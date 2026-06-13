// "Aprende cómo" de cada reto de Python paso a paso: la idea que necesitas y un ejemplo PARECIDO resuelto
// (otro problema con la misma técnica), explicado línea a línea. Enseña a resolverlo sin dar la solución del reto.
// Forma: { idea: texto (admite **negrita**), ejemplo: { titulo, codigo, pasos: [...] } }.

module.exports = {
  'pb-1': {
    idea: `Una **función** es una receta con nombre: recibe datos entre paréntesis (los **parámetros**) y con **return** entrega un resultado a quien la llamó.

Dos textos se unen con **+**: "Hola, " + "Ana" da "Hola, Ana". El espacio después de la coma va dentro de las comillas.`,
    ejemplo: {
      titulo: 'despedida(nombre)',
      codigo: `def despedida(nombre):
    return "Adiós, " + nombre

despedida("Luis")   # → "Adiós, Luis"`,
      pasos: [
        'def despedida(nombre): crea la función. Cuando alguien escribe despedida("Luis"), nombre vale "Luis".',
        '"Adiós, " + nombre pega los dos textos: "Adiós, Luis".',
        'return entrega ese texto. Sin return, la función devuelve None y las pruebas fallan.',
        'En tu reto la estructura es la misma: borra pass y escribe tu return en su lugar, con 4 espacios delante.',
      ],
    },
  },
  'pb-2': {
    idea: `Python calcula como una calculadora: **+** suma, **-** resta, **/** divide y el asterisco multiplica (3 por 4 se escribe 3 * 4).

Un parámetro se usa igual que un número: si n vale 4, n + 1 vale 5. Los negativos y el 0 funcionan solos, sin hacer nada especial.`,
    ejemplo: {
      titulo: 'triple(n)',
      codigo: `def triple(n):
    return n * 3

triple(5)    # → 15
triple(-2)   # → -6`,
      pasos: [
        'n es el número que te pasan.',
        'n * 3 lo multiplica por 3.',
        'return devuelve el resultado de esa cuenta.',
      ],
    },
  },
  'pb-3': {
    idea: `Una función puede recibir **varios parámetros**, separados por comas. Se rellenan en orden: en area(3, 4) el primero vale 3 y el segundo 4.

Puedes guardar un cálculo en una **variable** (nombre = valor) y devolverla después: el código se lee mejor.`,
    ejemplo: {
      titulo: 'precio_total(precio, cantidad)',
      codigo: `def precio_total(precio, cantidad):
    total = precio * cantidad
    return total

precio_total(2, 5)   # → 10`,
      pasos: [
        'Con precio_total(2, 5), precio vale 2 y cantidad vale 5: manda el orden de la llamada.',
        'total = precio * cantidad guarda 10 en la variable total.',
        'return total devuelve ese valor.',
      ],
    },
  },
  'pb-4': {
    idea: `Si una fórmula tiene varios pasos, escribe **uno por línea** con variables de nombre claro.

Un porcentaje es "de cada 100": el 20 % de 100 es 100 * 20 / 100 = 20. La división / siempre da decimales (80.0), y para Python 80.0 es igual que 80.`,
    ejemplo: {
      titulo: 'precio_con_iva(precio, iva)',
      codigo: `def precio_con_iva(precio, iva):
    impuesto = precio * iva / 100
    return precio + impuesto

precio_con_iva(100, 21)   # → 121.0`,
      pasos: [
        'Primero calcula la parte del porcentaje: 100 * 21 / 100 = 21.0, y la guarda en impuesto.',
        'Después la suma al precio. En un descuento, en vez de sumarla, la restarías.',
        'Antes de corregir, haz a mano uno de los ejemplos del enunciado y comprueba que tu cuenta da lo mismo.',
      ],
    },
  },
  'pb-5': {
    idea: `Una **comparación** da True o False: 5 > 3 es True y 2 == 7 es False. Para comparar se usa **==** (un solo = guarda un valor, no compara).

El operador **%** da lo que sobra al dividir: 7 % 2 es 1 y 8 % 2 es 0. Puedes devolver directamente el resultado de una comparación, sin if.`,
    ejemplo: {
      titulo: 'es_multiplo_de_3(n)',
      codigo: `def es_multiplo_de_3(n):
    return n % 3 == 0

es_multiplo_de_3(9)    # 9 % 3 es 0  → True
es_multiplo_de_3(10)   # 10 % 3 es 1 → False`,
      pasos: [
        'n % 3 calcula lo que sobra al dividir entre 3.',
        '== 0 pregunta si sobra 0, y eso ya es True o False.',
        'return devuelve ese True o False tal cual.',
      ],
    },
  },
  'pb-6': {
    idea: `Con **if** el programa decide. **elif** ("si no, si...") añade otro caso y **else** recoge todo lo que no cumplió nada.

Python prueba las condiciones de arriba abajo y entra **solo en la primera** que sea verdad. Lo que va dentro de cada caso lleva 4 espacios más.`,
    ejemplo: {
      titulo: 'temperatura(grados)',
      codigo: `def temperatura(grados):
    if grados > 25:
        return "calor"
    elif grados < 10:
        return "frío"
    else:
        return "templado"`,
      pasos: [
        'temperatura(30): 30 > 25 es True → devuelve "calor" y termina.',
        'temperatura(5): la primera es False; 5 < 10 es True → "frío".',
        'temperatura(18): ninguna se cumple → entra en else → "templado".',
      ],
    },
  },
  'pb-7': {
    idea: `Cuando los casos son **tramos** (de 5 a 7, de 7 a 9...), el orden de las condiciones importa.

Como Python entra solo en la primera condición verdadera, si empiezas por el tramo **más alto**, cada elif ya sabe que el número es menor que el anterior y no hace falta escribir los dos límites.`,
    ejemplo: {
      titulo: 'tarifa(edad)',
      codigo: `def tarifa(edad):
    if edad >= 65:
        return "jubilado"
    elif edad >= 18:
        return "adulto"
    elif edad >= 12:
        return "joven"
    else:
        return "niño"`,
      pasos: [
        'tarifa(70): la primera ya es True → "jubilado".',
        'tarifa(30): no es >= 65, pero sí >= 18 → "adulto". No hizo falta escribir edad < 65.',
        'tarifa(8): ninguna se cumple → else → "niño".',
        'Prueba siempre los bordes: con 18 exacto, ¿qué sale? En tu reto, mira qué pasa con 5, 7 y 9.',
      ],
    },
  },
  'pb-8': {
    idea: `**and** une dos condiciones y da True solo si **las dos** son True. **or** da True si al menos una lo es. **not** le da la vuelta: not True es False.

Un valor que ya es True o False se usa tal cual: no hace falta escribir == True.`,
    ejemplo: {
      titulo: 'dia_de_playa(grados, llueve)',
      codigo: `def dia_de_playa(grados, llueve):
    return grados >= 25 and not llueve

dia_de_playa(30, False)   # True and True   → True
dia_de_playa(30, True)    # True and False  → False
dia_de_playa(18, False)   # False and True  → False`,
      pasos: [
        'grados >= 25 da True o False.',
        'not llueve da la vuelta: si no llueve (False), not lo convierte en True.',
        'and solo da True cuando las dos partes son True.',
      ],
    },
  },
  'pb-9': {
    idea: `Un **return** termina la función en ese mismo momento.

Por eso, después de un if que devuelve algo, no siempre hace falta else: si la función sigue, es que la condición no se cumplió.`,
    ejemplo: {
      titulo: 'absoluto(n), sin usar abs()',
      codigo: `def absoluto(n):
    if n < 0:
        return -n
    return n

absoluto(-7)   # → 7
absoluto(4)    # → 4`,
      pasos: [
        'Si n es negativo, return -n devuelve su versión positiva y la función se acaba ahí.',
        'Si no lo es, Python salta el if y llega al último return.',
        'Piensa también en el empate: en tu reto, si a y b son iguales, devolver cualquiera de los dos vale.',
      ],
    },
  },
  'pb-10': {
    idea: `Un **for** repite un bloque una vez por cada valor. range(1, n + 1) da 1, 2, ..., n.

El patrón **acumulador**: crea una variable **antes** del bucle (empieza en 0), cámbiala en cada vuelta y devuélvela **después** del bucle, alineada con el for y no dentro de él.`,
    ejemplo: {
      titulo: 'suma_cuadrados(n): 1×1 + 2×2 + ... + n×n',
      codigo: `def suma_cuadrados(n):
    total = 0
    for i in range(1, n + 1):
        total += i * i
    return total

suma_cuadrados(3)   # 1 + 4 + 9 → 14`,
      pasos: [
        'total empieza en 0.',
        'Vuelta i = 1: total = 0 + 1 = 1. Vuelta i = 2: 1 + 4 = 5. Vuelta i = 3: 5 + 9 = 14.',
        'total += x es lo mismo que total = total + x.',
        'El return va fuera del for: si lo metes dentro, la función termina en la primera vuelta.',
      ],
    },
  },
  'pb-11': {
    idea: `El for también recorre una **lista**: en cada vuelta la variable toma el siguiente elemento. No necesitas range ni posiciones.

Si la lista está vacía, el bucle no da ninguna vuelta y el acumulador se queda en su valor inicial.`,
    ejemplo: {
      titulo: 'cuantos(lista), sin usar len()',
      codigo: `def cuantos(lista):
    contador = 0
    for elemento in lista:
        contador += 1
    return contador

cuantos(["a", "b", "c"])   # → 3
cuantos([])                # → 0: el for no da vueltas`,
      pasos: [
        'elemento vale "a", luego "b", luego "c".',
        'En cada vuelta contador sube 1.',
        'En tu reto no cuentas elementos: piensa qué tienes que sumar en cada vuelta.',
      ],
    },
  },
  'pb-12': {
    idea: `Puedes poner un **if dentro de un for**: el bucle visita todos los elementos y el if decide con cuáles hacer algo.

Fíjate en la sangría: el if lleva 4 espacios más que el for, y lo que hace el if, 4 más todavía.`,
    ejemplo: {
      titulo: 'contar_aprobados(notas)',
      codigo: `def contar_aprobados(notas):
    aprobados = 0
    for nota in notas:
        if nota >= 5:
            aprobados += 1
    return aprobados

contar_aprobados([7, 3, 5, 9])   # 7 sí, 3 no, 5 sí, 9 sí → 3`,
      pasos: [
        'aprobados empieza en 0.',
        'El for pasa por cada nota; el if solo deja pasar las que cumplen la condición.',
        'Solo esas suman 1. El return va fuera del for.',
      ],
    },
  },
};
