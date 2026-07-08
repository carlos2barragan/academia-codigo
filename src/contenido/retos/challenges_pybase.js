// Python paso a paso: la primera ruta para quien nunca ha programado.
// Cada reto enseña UNA sola cosa y se ejecuta con pruebas reales (ver tests_pybase.js).
// Las pistas van de menos a más: la última casi da la línea que falta.

const track = {
  id: 'pybase', name: 'Python paso a paso', lang: 'python', color: '#FFD23F',
  blurb: 'Veinte retos diminutos y cuatro proyectos: de tu primer return a listas, texto y diccionarios.',
  levels: { 1: 'Primeros pasos', 2: 'Decisiones', 3: 'Bucles y listas', 4: 'Texto y diccionarios' },
};

const challenges = [
  // ───── Primeros pasos: variables, operaciones y return ─────
  {
    id: 'pb-1', track: 'pybase', level: 1, lesson: 'l-fund-variables', title: 'Tu primer return: saludar',
    brief: `Completa **saludo(nombre)** para que devuelva el texto **"Hola, "** seguido del nombre.

Ejemplo: saludo("Ana") → "Hola, Ana"

Recuerda: usa **return**, no print. Las pruebas miran lo que devuelves.`,
    starter: `def saludo(nombre):
    # Devuelve "Hola, " + el nombre.
    # Puedes unir textos con +  o usar una f-string: f"Hola, {nombre}"
    pass
`,
    solution: `def saludo(nombre):
    return f"Hola, {nombre}"
`,
    checks: [
      [/def\s+saludo\s*\(\s*\w+\s*\)/, 'Función saludo', 'No cambies la primera línea: def saludo(nombre):'],
      [/return\s+/, 'Usas return', 'Escribe return delante del resultado.', 2],
      [/f["']Hola|["']Hola,?\s*["']\s*\+/, 'Construyes el saludo', 'Une "Hola, " con el nombre usando + o una f-string.'],
    ],
    hints: [
      'Dentro de la función, la variable nombre ya tiene el valor que te pasan (por ejemplo, "Ana").',
      'Para unir dos textos se usa +: "Hola, " + nombre',
      'La línea que falta es: return "Hola, " + nombre (sustituye a pass).',
    ],
    learn: ['Qué hace return', 'Unir textos con + y f-strings'],
    search: ['"python f-string"', 'docs.python.org/es/3/tutorial/introduction.html'],
  },
  {
    id: 'pb-2', track: 'pybase', level: 1, lesson: 'l-fund-variables', title: 'Operar con números: el doble',
    brief: `Completa **doble(n)** para que devuelva el número multiplicado por 2.

Ejemplos: doble(4) → 8, doble(-3) → -6, doble(0) → 0`,
    starter: `def doble(n):
    # Multiplica con *  y devuelve el resultado con return.
    pass
`,
    solution: `def doble(n):
    return n * 2
`,
    checks: [
      [/def\s+doble\s*\(\s*\w+\s*\)/, 'Función doble', 'No cambies la primera línea: def doble(n):'],
      [/return\s+/, 'Usas return', 'Devuelve el resultado con return.', 2],
      [/\*\s*2|2\s*\*|\+\s*\w+/, 'Multiplicas por 2', 'El doble de n es n * 2.'],
    ],
    hints: ['En Python se multiplica con *.', 'return n * 2'],
    learn: ['Operadores aritméticos'],
    search: ['"python operadores aritméticos"'],
  },
  {
    id: 'pb-3', track: 'pybase', level: 1, lesson: 'l-fund-funciones', title: 'Dos parámetros: área de un rectángulo',
    brief: `Completa **area_rectangulo(base, altura)** para que devuelva base por altura.

Ejemplos: area_rectangulo(3, 4) → 12, area_rectangulo(10, 0) → 0

Esta función recibe **dos** datos. Dentro de ella puedes usar los dos nombres.`,
    starter: `def area_rectangulo(base, altura):
    # Guarda el resultado en una variable y devuélvela:
    # area = ...
    # return area
    pass
`,
    solution: `def area_rectangulo(base, altura):
    area = base * altura
    return area
`,
    checks: [
      [/def\s+area_rectangulo\s*\(\s*\w+\s*,\s*\w+\s*\)/, 'Función con dos parámetros', 'No cambies la primera línea: def area_rectangulo(base, altura):'],
      [/return\s+/, 'Usas return', 'Devuelve el área con return.', 2],
      [/\w+\s*\*\s*\w+/, 'Multiplicas base por altura', 'El área es base * altura.'],
    ],
    hints: ['Crea una variable: area = base * altura', 'Después: return area'],
    learn: ['Funciones con varios parámetros', 'Variables locales'],
    search: ['"python funciones parámetros"'],
  },
  {
    id: 'pb-4', track: 'pybase', level: 1, lesson: 'l-fund-variables', title: 'Calcular un descuento',
    brief: `Completa **precio_final(precio, descuento)**. El descuento viene en porcentaje.

Ejemplos:
- precio_final(100, 20) → 80 (el 20 % de 100 es 20)
- precio_final(50, 10) → 45
- precio_final(30, 0) → 30

Fórmula: lo que descuentas es precio * descuento / 100. El precio final es el precio menos eso.`,
    starter: `def precio_final(precio, descuento):
    # 1. Calcula cuánto se descuenta:  rebaja = precio * descuento / 100
    # 2. Devuelve el precio menos la rebaja
    pass
`,
    solution: `def precio_final(precio, descuento):
    rebaja = precio * descuento / 100
    return precio - rebaja
`,
    checks: [
      [/def\s+precio_final\s*\(\s*\w+\s*,\s*\w+\s*\)/, 'Función precio_final', 'No cambies la primera línea.'],
      [/\/\s*100/, 'Divides entre 100', 'Un porcentaje se divide entre 100.', 2],
      [/return\s+/, 'Usas return', 'Devuelve el precio final con return.'],
    ],
    hints: ['Haz el cálculo en dos variables: primero la rebaja y después el resultado.', 'rebaja = precio * descuento / 100', 'return precio - rebaja'],
    learn: ['Orden de las operaciones', 'División con / (da decimales)'],
    search: ['"python división float"'],
  },
  {
    id: 'pb-5', track: 'pybase', level: 1, lesson: 'l-fund-bloques', title: 'Devolver True o False: ¿es par?',
    brief: `Completa **es_par(n)** para que devuelva **True** si el número es par y **False** si no.

Ejemplos: es_par(4) → True, es_par(7) → False, es_par(0) → True

Truco: n % 2 es lo que sobra al dividir entre 2. En los pares sobra 0.`,
    starter: `def es_par(n):
    # Una comparación ya es True o False:
    # n % 2 == 0  vale True cuando n es par.
    pass
`,
    solution: `def es_par(n):
    return n % 2 == 0
`,
    checks: [
      [/def\s+es_par\s*\(\s*\w+\s*\)/, 'Función es_par', 'No cambies la primera línea.'],
      [/%\s*2/, 'Usas el resto (%)', 'Un número es par si n % 2 == 0.', 2],
      [/return\s+/, 'Usas return', 'Devuelve el resultado de la comparación.'],
    ],
    hints: ['7 % 2 da 1; 8 % 2 da 0.', 'Recuerda: == compara y = guarda.', 'return n % 2 == 0'],
    learn: ['El operador % (módulo)', 'Booleanos: True y False'],
    search: ['"python operador módulo"'],
  },

  {
    id: 'pb-m1', track: 'pybase', level: 1, lesson: 'l-fund-funciones', title: 'Proyecto: calculadora de propinas',
    brief: `Tu primer programa de verdad. Completa **pago_por_persona(cuenta, porcentaje, personas)**: suma la propina a la cuenta y reparte el total entre las personas.

Ejemplos:
- pago_por_persona(100, 10, 2) → 55.0
- pago_por_persona(60, 0, 3) → 20.0

El porcentaje llega como número entero: 10 significa 10 %.`,
    starter: `def pago_por_persona(cuenta, porcentaje, personas):
    # 1) calcula la propina
    # 2) súmala a la cuenta
    # 3) reparte el total y devuélvelo
    pass
`,
    solution: `def pago_por_persona(cuenta, porcentaje, personas):
    propina = cuenta * porcentaje / 100
    total = cuenta + propina
    return total / personas
`,
    checks: [
      [/def\s+pago_por_persona\s*\(/, 'Función pago_por_persona', 'No cambies la primera línea.'],
      [/\/\s*100|\*\s*0?\.01/, 'Calculas el porcentaje', 'La propina es cuenta * porcentaje / 100.', 2],
      [/\/\s*personas/, 'Repartes entre las personas', 'Divide el total entre personas.', 2],
      [/return\s+/, 'Usas return', 'Devuelve el resultado con return.'],
    ],
    hints: ['Hazlo en tres líneas, cada una con su variable: propina, total y el reparto.', 'La propina es cuenta * porcentaje / 100.', 'Al final: return total / personas'],
    learn: ['Encadenar cálculos con variables', 'Porcentajes'],
    search: ['docs.python.org/es/3/tutorial'],
  },
  // ───── Decisiones: if, elif, else ─────
  {
    id: 'pb-6', track: 'pybase', level: 2, lesson: 'l-fund-bloques', title: 'Tres caminos: el signo de un número',
    brief: `Completa **signo(n)** para que devuelva el texto:
- **"positivo"** si n es mayor que 0,
- **"negativo"** si n es menor que 0,
- **"cero"** si n es 0.

Ejemplos: signo(5) → "positivo", signo(-2) → "negativo", signo(0) → "cero"`,
    starter: `def signo(n):
    if n > 0:
        return "positivo"
    # añade un elif para los negativos
    # y un else para el cero
`,
    solution: `def signo(n):
    if n > 0:
        return "positivo"
    elif n < 0:
        return "negativo"
    else:
        return "cero"
`,
    checks: [
      [/def\s+signo\s*\(\s*\w+\s*\)/, 'Función signo', 'No cambies la primera línea.'],
      [/\belif\b/, 'Usas elif', 'Añade elif n < 0: para el segundo caso.', 2],
      [/\belse\s*:/, 'Usas else', 'El último caso va en else: (sin condición).'],
    ],
    hints: ['Cada rama necesita dos puntos al final y su return sangrado 4 espacios.', 'elif n < 0:\n        return "negativo"', 'else:\n        return "cero"'],
    learn: ['if, elif y else', 'Sangría de los bloques'],
    search: ['"python if elif else"'],
  },
  {
    id: 'pb-7', track: 'pybase', level: 2, lesson: 'l-fund-bloques', title: 'El orden importa: nota en palabras',
    brief: `Completa **nota_texto(nota)** que recibe un número del 0 al 10 y devuelve:
- menos de 5 → **"suspenso"**
- de 5 a menos de 7 → **"aprobado"**
- de 7 a menos de 9 → **"notable"**
- 9 o más → **"sobresaliente"**

Ejemplos: nota_texto(4) → "suspenso", nota_texto(5) → "aprobado", nota_texto(8.5) → "notable", nota_texto(10) → "sobresaliente"

Pista de pensamiento: si empiezas comprobando lo más alto (nota >= 9), las demás condiciones salen solas.`,
    starter: `def nota_texto(nota):
    if nota >= 9:
        return "sobresaliente"
    # sigue con elif, de mayor a menor
`,
    solution: `def nota_texto(nota):
    if nota >= 9:
        return "sobresaliente"
    elif nota >= 7:
        return "notable"
    elif nota >= 5:
        return "aprobado"
    else:
        return "suspenso"
`,
    checks: [
      [/def\s+nota_texto\s*\(\s*\w+\s*\)/, 'Función nota_texto', 'No cambies la primera línea.'],
      [/elif[\s\S]*elif/, 'Encadenas varios elif', 'Necesitas un elif para notable y otro para aprobado.', 2],
      [/>=\s*7|<\s*9/, 'Separas notable', 'Notable es nota >= 7 (tras descartar el sobresaliente).'],
    ],
    hints: ['Python mira las condiciones de arriba abajo y se queda con la primera que se cumple.', 'Después de nota >= 9, pon elif nota >= 7: → "notable".', 'Luego elif nota >= 5: → "aprobado", y else: → "suspenso".'],
    learn: ['Encadenar condiciones', 'Por qué el orden de los elif importa'],
    search: ['"python elif orden"'],
  },
  {
    id: 'pb-8', track: 'pybase', level: 2, lesson: 'l-fund-bloques', title: 'Dos condiciones a la vez: and',
    brief: `En un concierto solo puede entrar quien tiene **18 años o más** y además **tiene entrada**.

Completa **puede_entrar(edad, tiene_entrada)**. tiene_entrada vale True o False. Devuelve True o False.

Ejemplos: puede_entrar(20, True) → True, puede_entrar(20, False) → False, puede_entrar(16, True) → False`,
    starter: `def puede_entrar(edad, tiene_entrada):
    # and da True solo si las dos condiciones son True
    pass
`,
    solution: `def puede_entrar(edad, tiene_entrada):
    return edad >= 18 and tiene_entrada
`,
    checks: [
      [/def\s+puede_entrar\s*\(\s*\w+\s*,\s*\w+\s*\)/, 'Función puede_entrar', 'No cambies la primera línea.'],
      [/\band\b/, 'Combinas con and', 'Las dos condiciones se unen con and.', 2],
      [/>=\s*18|>\s*17/, 'Compruebas la edad', 'La edad mínima es 18: edad >= 18.'],
    ],
    hints: ['Primero escribe la condición de la edad: edad >= 18', 'tiene_entrada ya es True o False, no hace falta compararlo.', 'return edad >= 18 and tiene_entrada'],
    learn: ['Operadores and, or y not'],
    search: ['"python operadores lógicos"'],
  },
  {
    id: 'pb-9', track: 'pybase', level: 2, lesson: 'l-fund-bloques', title: 'Comparar dos números sin max',
    brief: `Completa **mayor_de_dos(a, b)** para que devuelva el más grande de los dos, **sin usar max()**.

Ejemplos: mayor_de_dos(3, 8) → 8, mayor_de_dos(10, 2) → 10, mayor_de_dos(5, 5) → 5`,
    starter: `def mayor_de_dos(a, b):
    # si a es mayor que b, devuelve a; si no, devuelve b
    pass
`,
    solution: `def mayor_de_dos(a, b):
    if a > b:
        return a
    return b
`,
    checks: [
      [/def\s+mayor_de_dos\s*\(\s*\w+\s*,\s*\w+\s*\)/, 'Función mayor_de_dos', 'No cambies la primera línea.'],
      [/\bif\b/, 'Usas un if', 'Compara a y b con un if.', 2],
      [/^(?![\s\S]*\bmax\s*\()/, 'Sin usar max()', 'Hazlo con un if, sin max().'],
    ],
    hints: ['if a > b:', 'Dentro del if: return a. Fuera (sin sangría extra): return b.'],
    learn: ['Comparaciones', 'Un return dentro de un if termina la función'],
    search: ['"python if return"'],
  },

  {
    id: 'pb-m2', track: 'pybase', level: 2, lesson: 'l-fund-bloques', title: 'Proyecto: la taquilla del cine',
    brief: `Completa **precio_entrada(edad, es_miercoles)**:

- menores de 12 años pagan 5
- de 65 años o más pagan 6
- el resto paga 9
- los miércoles se descuentan 2 a cualquiera

Ejemplos: precio_entrada(30, False) → 9, precio_entrada(8, True) → 3`,
    starter: `def precio_entrada(edad, es_miercoles):
    # 1) elige el precio según la edad
    # 2) si es miércoles, réstale 2
    pass
`,
    solution: `def precio_entrada(edad, es_miercoles):
    if edad < 12:
        precio = 5
    elif edad >= 65:
        precio = 6
    else:
        precio = 9
    if es_miercoles:
        precio = precio - 2
    return precio
`,
    checks: [
      [/def\s+precio_entrada\s*\(/, 'Función precio_entrada', 'No cambies la primera línea.'],
      [/\bif\b/, 'Decides con if', 'Usa if, elif y else para el precio.', 2],
      [/<\s*12|<=\s*11/, 'Reconoces a los menores', 'if edad < 12:'],
      [/>=\s*65|>\s*64/, 'Reconoces a los mayores', 'elif edad >= 65:'],
      [/return\s+/, 'Usas return', 'Devuelve el precio con return.'],
    ],
    hints: ['Primero guarda el precio en una variable; todavía no hagas return.', 'if edad < 12: precio = 5, elif edad >= 65: precio = 6, else: precio = 9.', 'Después, en otro if: if es_miercoles: precio = precio - 2. Y al final return precio.'],
    learn: ['Combinar dos decisiones', 'Cuidar los bordes: 12 y 65'],
    search: ['docs.python.org/es/3/tutorial'],
  },
  // ───── Bucles y listas ─────
  {
    id: 'pb-10', track: 'pybase', level: 3, lesson: 'l-fund-bucles', title: 'Tu primer bucle: sumar del 1 al n',
    brief: `Completa **suma_hasta(n)** para que devuelva 1 + 2 + 3 + … + n, usando un **for**.

Ejemplos: suma_hasta(3) → 6, suma_hasta(5) → 15, suma_hasta(0) → 0

range(1, n + 1) da los números del 1 al n (el último no se incluye, por eso el + 1).`,
    starter: `def suma_hasta(n):
    total = 0                      # 1. antes del bucle
    for i in range(1, n + 1):
        # 2. dentro del bucle: suma i al total
        pass
    # 3. después del bucle: devuelve el total
`,
    solution: `def suma_hasta(n):
    total = 0
    for i in range(1, n + 1):
        total += i
    return total
`,
    checks: [
      [/def\s+suma_hasta\s*\(\s*\w+\s*\)/, 'Función suma_hasta', 'No cambies la primera línea.'],
      [/for\s+\w+\s+in\s+range/, 'Usas for con range', 'Recorre los números con for i in range(1, n + 1):', 2],
      [/\+=|=\s*\w+\s*\+/, 'Acumulas', 'Dentro del bucle: total += i'],
      [/^ {4}return|^\treturn/m, 'return fuera del bucle', 'El return va al nivel del for, no dentro.'],
    ],
    hints: ['Cambia pass por total += i (o total = total + i).', 'El return va con 4 espacios, alineado con for, no con 8.', 'return total'],
    learn: ['El bucle for', 'range()', 'Patrón acumulador'],
    search: ['"python for range"'],
  },
  {
    id: 'pb-11', track: 'pybase', level: 3, lesson: 'l-fund-bucles', title: 'Recorrer una lista: sumar sin sum',
    brief: `Completa **suma_lista(nums)** para que devuelva la suma de todos los números de la lista, **sin usar sum()**.

Ejemplos: suma_lista([1, 2, 3]) → 6, suma_lista([]) → 0, suma_lista([-4, 4, 10]) → 10

Es igual que el reto anterior, pero recorriendo una lista en lugar de un range.`,
    starter: `def suma_lista(nums):
    total = 0
    # for n in nums:
    #     ...
    return total
`,
    solution: `def suma_lista(nums):
    total = 0
    for n in nums:
        total += n
    return total
`,
    checks: [
      [/def\s+suma_lista\s*\(\s*\w+\s*\)/, 'Función suma_lista', 'No cambies la primera línea.'],
      [/for\s+\w+\s+in\s+\w+/, 'Recorres la lista', 'for n in nums:', 2],
      [/^(?![\s\S]*\bsum\s*\()/, 'Sin usar sum()', 'Súmalo tú con un bucle.'],
    ],
    hints: ['En cada vuelta, n vale el siguiente número de la lista.', 'for n in nums:\n        total += n'],
    learn: ['Recorrer una lista con for'],
    search: ['"python recorrer lista"'],
  },
  {
    id: 'pb-12', track: 'pybase', level: 3, lesson: 'l-fund-bucles', title: 'Contar con condición',
    brief: `Completa **contar_positivos(nums)** para que devuelva **cuántos** números de la lista son mayores que 0.

Ejemplos: contar_positivos([3, -1, 0, 8]) → 2, contar_positivos([]) → 0, contar_positivos([-5, -2]) → 0

El 0 no es positivo.`,
    starter: `def contar_positivos(nums):
    contador = 0
    for n in nums:
        # si n es mayor que 0, suma 1 al contador
        pass
    return contador
`,
    solution: `def contar_positivos(nums):
    contador = 0
    for n in nums:
        if n > 0:
            contador += 1
    return contador
`,
    checks: [
      [/def\s+contar_positivos\s*\(\s*\w+\s*\)/, 'Función contar_positivos', 'No cambies la primera línea.'],
      [/if\s+\w+\s*>\s*0/, 'Filtras los positivos', 'Dentro del for: if n > 0:', 2],
      [/\+=\s*1|=\s*\w+\s*\+\s*1/, 'Cuentas de uno en uno', 'contador += 1 (no sumes n: aquí cuentas, no sumas).'],
    ],
    hints: ['Un if dentro de un for se sangra 8 espacios, y su contenido 12.', 'if n > 0:\n            contador += 1'],
    learn: ['Contar frente a sumar', 'if dentro de un for'],
    search: ['"python contar elementos lista condición"'],
  },
  {
    id: 'pb-13', track: 'pybase', level: 3, lesson: 'l-fund-bucles', title: 'Crear una lista nueva: solo los pares',
    brief: `Completa **solo_pares(nums)** para que devuelva una **lista nueva** con los números pares, en el mismo orden.

Ejemplos: solo_pares([1, 2, 3, 4]) → [2, 4], solo_pares([7, 9]) → [], solo_pares([]) → []

Para añadir algo al final de una lista: lista.append(valor)`,
    starter: `def solo_pares(nums):
    resultado = []          # lista vacía antes del bucle
    # recorre nums y añade a resultado los que sean pares
    return resultado
`,
    solution: `def solo_pares(nums):
    resultado = []
    for n in nums:
        if n % 2 == 0:
            resultado.append(n)
    return resultado
`,
    checks: [
      [/def\s+solo_pares\s*\(\s*\w+\s*\)/, 'Función solo_pares', 'No cambies la primera línea.'],
      [/\.append\s*\(|\[[^\]]*for\s+\w+\s+in/, 'Construyes la lista', 'Añade cada par con resultado.append(n).', 2],
      [/%\s*2/, 'Compruebas la paridad', 'Un número es par si n % 2 == 0.'],
    ],
    hints: ['Es el patrón del reto anterior, pero en vez de contar, guardas el número.', 'for n in nums:\n        if n % 2 == 0:\n            resultado.append(n)'],
    learn: ['append', 'Construir una lista en un bucle'],
    search: ['"python append lista"'],
  },
  {
    id: 'pb-14', track: 'pybase', level: 3, lesson: 'l-fund-bucles', title: 'La tabla de multiplicar',
    brief: `Completa **tabla(n)** para que devuelva una lista con n×1, n×2, …, n×10.

Ejemplos:
- tabla(3) → [3, 6, 9, 12, 15, 18, 21, 24, 27, 30]
- tabla(0) → diez ceros`,
    starter: `def tabla(n):
    resultado = []
    # usa for i in range(1, 11): y añade n * i
    return resultado
`,
    solution: `def tabla(n):
    resultado = []
    for i in range(1, 11):
        resultado.append(n * i)
    return resultado
`,
    checks: [
      [/def\s+tabla\s*\(\s*\w+\s*\)/, 'Función tabla', 'No cambies la primera línea.'],
      [/range\s*\(\s*1\s*,\s*11\s*\)|range\s*\(\s*10\s*\)/, 'Diez vueltas', 'range(1, 11) da del 1 al 10.', 2],
      [/\.append\s*\(|\[[^\]]*for/, 'Llenas la lista', 'resultado.append(n * i)'],
    ],
    hints: ['range(1, 11) da 1, 2, …, 10.', 'resultado.append(n * i) dentro del for.'],
    learn: ['range con inicio y fin'],
    search: ['"python range inicio fin"'],
  },

  {
    id: 'pb-m3', track: 'pybase', level: 3, lesson: 'l-fund-bucles', title: 'Proyecto: resumen de notas',
    brief: `Completa **resumen(notas)**: recibe una lista de notas y devuelve una lista con tres datos: **[media, cuántos aprobaron, nota más alta]**. Se aprueba con 5 o más.

Ejemplos:
- resumen([4, 6, 8]) → [6.0, 2, 8]
- resumen([]) → [0, 0, 0]`,
    starter: `def resumen(notas):
    # Si no hay notas, devuelve [0, 0, 0]
    # Recorre la lista una vez, sumando, contando aprobados y guardando la mayor
    pass
`,
    solution: `def resumen(notas):
    if not notas:
        return [0, 0, 0]
    suma = 0
    aprobados = 0
    mayor = notas[0]
    for n in notas:
        suma += n
        if n >= 5:
            aprobados += 1
        if n > mayor:
            mayor = n
    return [suma / len(notas), aprobados, mayor]
`,
    checks: [
      [/def\s+resumen\s*\(/, 'Función resumen', 'No cambies la primera línea.'],
      [/\bfor\b|sum\s*\(/, 'Recorres las notas', 'for n in notas:', 2],
      [/>=\s*5|>\s*4/, 'Cuentas los aprobados', 'if n >= 5:'],
      [/not\s+notas|len\s*\(\s*notas\s*\)\s*==\s*0|notas\s*==\s*\[\s*\]/, 'Tienes en cuenta la lista vacía', 'Empieza con: if not notas: return [0, 0, 0]'],
      [/return\s*\[/, 'Devuelves los tres datos', 'return [media, aprobados, mayor]'],
    ],
    hints: ['Empieza por el caso vacío: si no hay notas, no puedes dividir.', 'Necesitas tres variables antes del bucle: suma, aprobados y mayor.', 'La media es suma / len(notas).'],
    learn: ['Varios acumuladores en un mismo bucle', 'El caso de la lista vacía'],
    search: ['docs.python.org/es/3/tutorial'],
  },
  // ───── Texto y diccionarios ─────
  {
    id: 'pb-15', track: 'pybase', level: 4, lesson: 'l-fund-recetas', title: 'Recorrer un texto: contar una letra',
    brief: `Completa **contar_letra(texto, letra)** para que devuelva cuántas veces aparece la letra en el texto, **sin usar .count()**.

Ejemplos: contar_letra("banana", "a") → 3, contar_letra("hola", "z") → 0, contar_letra("", "a") → 0

Un texto se recorre con for igual que una lista: letra a letra.`,
    starter: `def contar_letra(texto, letra):
    veces = 0
    for c in texto:
        # si c es igual a letra, suma 1
        pass
    return veces
`,
    solution: `def contar_letra(texto, letra):
    veces = 0
    for c in texto:
        if c == letra:
            veces += 1
    return veces
`,
    checks: [
      [/def\s+contar_letra\s*\(\s*\w+\s*,\s*\w+\s*\)/, 'Función contar_letra', 'No cambies la primera línea.'],
      [/for\s+\w+\s+in\s+\w+/, 'Recorres el texto', 'for c in texto:', 2],
      [/==/, 'Comparas cada letra', 'if c == letra:'],
      [/veces\s*\+=\s*1|veces\s*=\s*veces\s*\+\s*1/, 'Sumas 1 a veces cuando coincide', 'Dentro del if: veces += 1', 3],
      [/^(?![\s\S]*\.count\s*\()/, 'Sin usar .count()', 'Hazlo con el bucle.'],
    ],
    hints: ['En cada vuelta, c es una letra del texto.', 'if c == letra:\n            veces += 1'],
    learn: ['Recorrer un texto con for'],
    search: ['"python recorrer string"'],
  },
  {
    id: 'pb-16', track: 'pybase', level: 4, lesson: 'l-fund-recetas', title: 'Dar la vuelta a un texto',
    brief: `Completa **invertir(texto)** para que devuelva el texto al revés.

Ejemplos: invertir("hola") → "aloh", invertir("a") → "a", invertir("") → ""

Hay dos formas: con un bucle que va pegando cada letra **delante**, o con el corte texto[::-1]. Prueba las dos.`,
    starter: `def invertir(texto):
    resultado = ""
    for c in texto:
        # pega c DELANTE de lo que llevas: resultado = c + resultado
        pass
    return resultado
`,
    solution: `def invertir(texto):
    return texto[::-1]
`,
    checks: [
      [/def\s+invertir\s*\(\s*\w+\s*\)/, 'Función invertir', 'No cambies la primera línea.'],
      [/\[\s*::\s*-1\s*\]|=\s*\w+\s*\+\s*\w+|reversed\s*\(/, 'Inviertes el texto', 'resultado = c + resultado dentro del bucle, o texto[::-1].', 2],
      [/return\s+/, 'Usas return', 'Devuelve el texto invertido.'],
    ],
    hints: ['Con "hola": "" → "h" → "oh" → "loh" → "aloh". Cada letra nueva va delante.', 'resultado = c + resultado', 'Versión corta: return texto[::-1]'],
    learn: ['Construir un texto en un bucle', 'Slicing con paso -1'],
    search: ['"python invertir string"'],
  },
  {
    id: 'pb-17', track: 'pybase', level: 4, lesson: 'l-fund-recetas', title: 'Limpiar un texto',
    brief: `Completa **limpiar(texto)** para que devuelva el texto en **minúsculas** y **solo con letras y números** (sin espacios ni signos).

Ejemplos:
- limpiar("Hola, Mundo!") → "holamundo"
- limpiar("A 1 b 2") → "a1b2"
- limpiar("¿¡?!") → ""

Es justo lo que necesitas para el reto de palíndromos (py-1).`,
    starter: `def limpiar(texto):
    resultado = ""
    for c in texto:
        # si c es letra o número (c.isalnum()), añade c.lower() al resultado
        pass
    return resultado
`,
    solution: `def limpiar(texto):
    resultado = ""
    for c in texto:
        if c.isalnum():
            resultado += c.lower()
    return resultado
`,
    checks: [
      [/def\s+limpiar\s*\(\s*\w+\s*\)/, 'Función limpiar', 'No cambies la primera línea.'],
      [/isalnum|isalpha/, 'Filtras letras y números', 'Usa c.isalnum() para quedarte con letras y números.', 2],
      [/\.lower\s*\(/, 'Pasas a minúsculas', 'Usa .lower().', 2],
    ],
    hints: ['"a".isalnum() es True; " ".isalnum() y ",".isalnum() son False.', 'if c.isalnum():\n            resultado += c.lower()'],
    learn: ['isalnum() y lower()', 'Normalizar texto antes de comparar'],
    search: ['"python isalnum"'],
  },
  {
    id: 'pb-18', track: 'pybase', level: 4, lesson: 'l-fund-recetas', title: 'Partir un texto: las iniciales',
    brief: `Completa **iniciales(nombre)** para que devuelva la primera letra de cada palabra, en mayúscula y juntas.

Ejemplos:
- iniciales("ana maría lópez") → "AML"
- iniciales("Luis") → "L"
- iniciales("") → ""

texto.split() parte un texto en una lista de palabras: "ana maría".split() → ["ana", "maría"]`,
    starter: `def iniciales(nombre):
    resultado = ""
    for palabra in nombre.split():
        # palabra[0] es su primera letra; pásala a mayúscula con .upper()
        pass
    return resultado
`,
    solution: `def iniciales(nombre):
    resultado = ""
    for palabra in nombre.split():
        resultado += palabra[0].upper()
    return resultado
`,
    checks: [
      [/def\s+iniciales\s*\(\s*\w+\s*\)/, 'Función iniciales', 'No cambies la primera línea.'],
      [/\.split\s*\(/, 'Partes en palabras', 'Usa nombre.split().', 2],
      [/\[\s*0\s*\]/, 'Tomas la primera letra', 'palabra[0] es la primera letra.'],
      [/\.upper\s*\(/, 'Pasas a mayúscula', 'Usa .upper().'],
    ],
    hints: ['Recorre la lista que devuelve split().', 'resultado += palabra[0].upper()'],
    learn: ['split()', 'Índices: texto[0]'],
    search: ['"python split"'],
  },
  {
    id: 'pb-19', track: 'pybase', level: 4, lesson: 'l-fund-datos-errores', title: 'Tu primer diccionario: contar palabras',
    brief: `Completa **contar_palabras(texto)** para que devuelva un **diccionario** con cuántas veces aparece cada palabra. Pasa el texto a minúsculas primero.

Ejemplos:
- contar_palabras("el gato y el perro") → {"el": 2, "gato": 1, "y": 1, "perro": 1}
- contar_palabras("Hola hola") → {"hola": 2}
- contar_palabras("") → {}`,
    starter: `def contar_palabras(texto):
    conteo = {}
    for palabra in texto.lower().split():
        # conteo.get(palabra, 0) da lo que lleva esa palabra (o 0 si es nueva)
        # súmale 1 y guárdalo en conteo[palabra]
        pass
    return conteo
`,
    solution: `def contar_palabras(texto):
    conteo = {}
    for palabra in texto.lower().split():
        conteo[palabra] = conteo.get(palabra, 0) + 1
    return conteo
`,
    checks: [
      [/def\s+contar_palabras\s*\(\s*\w+\s*\)/, 'Función contar_palabras', 'No cambies la primera línea.'],
      [/\{\s*\}|dict\s*\(|Counter|defaultdict/, 'Creas un diccionario', 'Empieza con conteo = {}.'],
      [/\.get\s*\(|\bin\s+conteo|Counter|defaultdict/, 'Manejas las palabras nuevas', 'conteo.get(palabra, 0) evita el KeyError.', 2],
      [/\.lower\s*\(/, 'Ignoras mayúsculas', 'Usa texto.lower().'],
    ],
    hints: ['conteo["el"] = 1 crea o cambia la clave "el".', 'conteo[palabra] = conteo.get(palabra, 0) + 1'],
    learn: ['Diccionarios', 'get con valor por defecto'],
    search: ['"python diccionario get"'],
  },
  {
    id: 'pb-20', track: 'pybase', level: 4, lesson: 'l-fund-datos-errores', title: 'Recorrer un diccionario: el mejor alumno',
    brief: `Completa **mejor_alumno(notas)**. Recibe un diccionario nombre → nota y devuelve el **nombre** de quien tiene la nota más alta. Si el diccionario está vacío, devuelve **None**.

Ejemplos:
- mejor_alumno({"Ana": 7, "Luis": 9, "Zoe": 8}) → "Luis"
- mejor_alumno({"Ana": 5}) → "Ana"
- mejor_alumno({}) → None

Con notas.items() recorres nombre y nota a la vez.`,
    starter: `def mejor_alumno(notas):
    mejor_nombre = None
    mejor_nota = None
    for nombre, nota in notas.items():
        # si es el primero (mejor_nota is None) o tiene más nota, guárdalo
        pass
    return mejor_nombre
`,
    solution: `def mejor_alumno(notas):
    mejor_nombre = None
    mejor_nota = None
    for nombre, nota in notas.items():
        if mejor_nota is None or nota > mejor_nota:
            mejor_nombre = nombre
            mejor_nota = nota
    return mejor_nombre
`,
    checks: [
      [/def\s+mejor_alumno\s*\(\s*\w+\s*\)/, 'Función mejor_alumno', 'No cambies la primera línea.'],
      [/\.items\s*\(|max\s*\(/, 'Recorres el diccionario', 'for nombre, nota in notas.items():', 2],
      [/is\s+None|not\s+notas|len\s*\(/, 'Tienes en cuenta el caso vacío', 'Empieza con mejor_nombre = None para el diccionario vacío.'],
      [/mejor_nota\s*=\s*nota\b/, 'Guardas la nueva mejor nota', 'Cuando encuentres una nota mejor: mejor_nombre = nombre y mejor_nota = nota', 2],
    ],
    hints: ['Es el mismo patrón que "el mayor de una lista", pero guardando también el nombre.', 'if mejor_nota is None or nota > mejor_nota:', 'Dentro del if, actualiza las dos variables: mejor_nombre = nombre y mejor_nota = nota.'],
    learn: ['items() de un diccionario', 'None como "todavía no hay ninguno"'],
    search: ['"python dict items"'],
  },
  {
    id: 'pb-m4', track: 'pybase', level: 4, lesson: 'l-fund-datos-errores', title: 'Proyecto: la palabra más repetida',
    brief: `Completa **mas_repetida(texto)**: devuelve la palabra que más aparece, en minúsculas. Si empatan, la que aparece primero. Si el texto está vacío, devuelve None.

Ejemplos:
- mas_repetida("sol mar sol") → "sol"
- mas_repetida("Pan pan vino") → "pan"
- mas_repetida("") → None`,
    starter: `def mas_repetida(texto):
    # 1) pasa a minúsculas y parte en palabras
    # 2) cuenta cada palabra en un diccionario
    # 3) busca la de mayor cuenta
    pass
`,
    solution: `def mas_repetida(texto):
    veces = {}
    for palabra in texto.lower().split():
        veces[palabra] = veces.get(palabra, 0) + 1
    mejor = None
    for palabra, n in veces.items():
        if mejor is None or n > veces[mejor]:
            mejor = palabra
    return mejor
`,
    checks: [
      [/def\s+mas_repetida\s*\(/, 'Función mas_repetida', 'No cambies la primera línea.'],
      [/\.lower\s*\(|casefold/, 'Ignoras mayúsculas', 'texto.lower()'],
      [/\.split\s*\(/, 'Partes el texto en palabras', 'texto.lower().split()'],
      [/\{\s*\}|dict\s*\(|Counter/, 'Cuentas con un diccionario', 'veces = {} y veces.get(palabra, 0) + 1', 2],
      [/return\s+/, 'Usas return', 'Devuelve la palabra con return.'],
    ],
    hints: ['Son dos recorridos: uno para contar y otro para elegir.', 'veces[palabra] = veces.get(palabra, 0) + 1', 'Empieza con mejor = None y cámbiala solo si n es mayor (no mayor o igual): así gana la primera.'],
    learn: ['Contar con un diccionario', 'Desempatar quedándose con el primero'],
    search: ['docs.python.org/es/3/tutorial'],
  },
];

// La pestaña "Aprende cómo" de cada reto: la idea y un ejemplo parecido resuelto.
const APRENDE = require('./aprende_pybase');
for (const c of challenges) c.aprende = APRENDE[c.id];

module.exports = { track, challenges };
