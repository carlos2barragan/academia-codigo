// Revisa el código de la IA: cada reto enseña un código que parece correcto y tiene un fallo de verdad.
// Todo es Python y se corrige ejecutándolo (pruebas/tests_revisa.js).

const track = {
  id: 'revisa', part: 5, name: 'Revisa el código de la IA', lang: 'python', color: '#A78BFA',
  blurb: 'Pedir código es fácil. Aquí aprendes a notar cuándo está mal, antes de que lo note otra persona.',
  levels: { 1: 'Fallos a simple vista', 2: 'Fallos escondidos', 3: 'Revisión completa' },
};

const reto = (id, level, title, resto) => ({ id, track: 'revisa', level, title, ...resto });

const challenges = [
  reto('rv-1', 1, 'Funciona con 10, 30 y 80', {
    brief: `Le pediste a una IA el precio del envío de una tienda:

- de **0** a menos de **20** euros: el envío cuesta **5**
- de **20** a menos de **50**: cuesta **3**
- **50** o más: **gratis** (0)
- un total negativo no existe: lanza **ValueError**

Te contestó con el código del editor y este mensaje: *"Probado con 10, 30 y 80. Todo correcto"*. Es verdad: con esos tres números funciona.

Encuentra lo que no probó y arregla **costo_envio(total)**.`,
    starter: `def costo_envio(total):
    if total < 0:
        return 0
    if total < 20:
        return 5
    elif total > 20 and total < 50:
        return 3
    else:
        return 0
`,
    solution: `def costo_envio(total):
    if total < 0:
        raise ValueError("El total no puede ser negativo")
    if total < 20:
        return 5
    if total < 50:
        return 3
    return 0
`,
    checks: [
      [/raise\s+ValueError/, 'Un total negativo se rechaza', 'raise ValueError("El total no puede ser negativo")', 2],
      [/^(?![\s\S]*>\s*20\b)/, 'El 20 entra en su tramo', 'Con total > 20, el 20 justo no entra en ningún tramo y cae en el else.', 3],
      [/\b50\b/, 'Conservas el tramo de envío gratis', 'Desde 50, el envío es 0.'],
    ],
    hints: [
      'Prueba siempre los números donde cambia la regla: 0, 20 y 50, y los que están justo al lado.',
      'Sigue el código a mano con total = 20. ¿En qué if entra?',
      'Devolver 0 con un total negativo esconde un error: regala el envío en vez de avisar.',
    ],
    learn: ['Casos límite', 'Probar justo en el borde', 'Rechazar lo imposible'],
    search: ['boundary value analysis testing', 'docs.python.org raise ValueError'],
  }),

  reto('rv-2', 1, 'La función que no existe', {
    brief: `Tienes una lista de personas en JSON y quieres sus correos. La IA te dio un código corto y elegante. Hay un problema: **mezcla funciones de otro lenguaje** y usa mal una que sí existe.

Arregla **contactos(texto)**. Recibe un texto JSON con una lista de personas y devuelve una **lista** con sus correos:
- sin espacios alrededor y en minúsculas,
- **sin repetidos**,
- en **orden alfabético**,
- saltándose a quien no tenga la clave **correo**.`,
    starter: `import json


def contactos(texto):
    personas = json.parse(texto)
    correos = [p["correo"].trim().toLower() for p in personas]
    return correos.unique().sort()
`,
    solution: `import json


def contactos(texto):
    personas = json.loads(texto)
    correos = {p["correo"].strip().lower() for p in personas if "correo" in p}
    return sorted(correos)
`,
    checks: [
      [/json\s*\.\s*loads\s*\(|\bloads\s*\(/, 'Lees el JSON con una función real', 'En Python es json.loads(texto). JSON.parse es de JavaScript.', 2],
      [/\.strip\s*\(\s*\)/, 'Quitas los espacios', 'En Python es strip(), no trim().'],
      [/\.(?:lower|casefold)\s*\(\s*\)/, 'Pasas a minúsculas', 'En Python es lower(), no toLower().'],
      [/\bsorted\s*\(|\.sort\s*\(\s*\)\s*(?:\n|;)/, 'Ordenas sin perder la lista', 'sorted(...) devuelve la lista. .sort() ordena y devuelve None.', 2],
    ],
    hints: [
      'Ejecútalo y lee la última línea del error: dice qué nombre no existe.',
      'Un set guarda cada valor una sola vez: {x for x in lista}.',
      'lista.sort() cambia la lista y devuelve None. Por eso return lista.sort() devuelve None.',
      'if "correo" in p te deja saltarte a quien no lo tiene.',
    ],
    learn: ['Funciones inventadas', 'Comprobar en la documentación', 'sort() y sorted()'],
    search: ['docs.python.org json.loads', 'docs.python.org sorted'],
  }),

  reto('rv-3', 1, 'La lista que recuerda de más', {
    brief: `Una IA escribió la función que crea las tareas de tu app. La primera tarea sale bien. La segunda aparece con una etiqueta repetida que nadie le puso.

Arregla **nueva_tarea(titulo, etiquetas)**. El segundo dato es **opcional**. Devuelve un diccionario con:
- **titulo**: el título, tal cual,
- **etiquetas**: una lista **nueva** con las etiquetas recibidas y, al final, **"nueva"**.

Dos reglas que el código no cumple:
- cada tarea tiene **su propia** lista,
- la lista que te pasan **no cambia**.`,
    starter: `def nueva_tarea(titulo, etiquetas=[]):
    etiquetas.append("nueva")
    return {"titulo": titulo, "etiquetas": etiquetas}
`,
    solution: `def nueva_tarea(titulo, etiquetas=None):
    propias = list(etiquetas or [])
    propias.append("nueva")
    return {"titulo": titulo, "etiquetas": propias}
`,
    checks: [
      [/^(?![\s\S]*\betiquetas\s*\.\s*(?:append|extend|insert)\s*\()/, 'No tocas la lista que te pasan', 'Haz una copia y añade en la copia: propias = list(etiquetas)', 3],
      [/=\s*(?:None|\(\s*\))\s*\)|\*etiquetas|\bcopy\s*\(|\blist\s*\(|\[\s*\*|\[:\]|\+\s*\[/, 'Cada tarea estrena su lista', 'etiquetas=None en la definición, y crea la lista dentro.', 3],
    ],
    hints: [
      'El valor por defecto de un parámetro se crea una sola vez, al definir la función. Todas las llamadas comparten esa lista.',
      'Llama dos veces a la función del editor y mira la segunda respuesta.',
      'list(otra) crea una copia. otra + ["x"] también crea una lista nueva.',
    ],
    learn: ['Valores por defecto que se comparten', 'Efectos secundarios', 'Copiar antes de cambiar'],
    search: ['docs.python.org default argument values mutable', 'python copy a list'],
  }),

  reto('rv-4', 2, 'El buscador con la puerta abierta', {
    brief: `La IA escribió el buscador de tu librería. Funciona, y además permite elegir el orden. Pero **pega dentro del SQL lo que escribe el usuario**.

La tabla es **libros(id, titulo, precio)** y **con** es una conexión de sqlite3. Arregla **buscar_libros(con, texto, orden)**:
- devuelve una lista de tuplas **(titulo, precio)** de los libros cuyo título **contiene** ese texto,
- el **texto** llega a la consulta como **parámetro**, con **?**,
- **orden** solo puede ser **"titulo"** o **"precio"**. Con cualquier otra cosa, lanza **ValueError**,
- si dos libros empatan, va antes el de **id** menor.

Un nombre de columna **no** se puede pasar con **?**. Ahí la defensa es otra: una lista de lo permitido.`,
    starter: `def buscar_libros(con, texto, orden):
    sql = f"SELECT titulo, precio FROM libros WHERE titulo LIKE '%{texto}%' ORDER BY {orden}"
    return con.execute(sql).fetchall()
`,
    solution: `def buscar_libros(con, texto, orden):
    if orden not in ("titulo", "precio"):
        raise ValueError("Orden no válido")
    sql = f"SELECT titulo, precio FROM libros WHERE titulo LIKE ? ORDER BY {orden}, id"
    return con.execute(sql, (f"%{texto}%",)).fetchall()
`,
    checks: [
      [/LIKE\s+(?:\?|:\w+|['"]%['"]\s*\|\|\s*(?:\?|:\w+))|instr\s*\([^)]*(?:\?|:\w+)/i, 'El texto va como parámetro', 'WHERE titulo LIKE ? y, aparte, (f"%{texto}%",)', 4, { imprescindible: true }],
      [/raise\s+ValueError|raise\s+\w+/, 'Rechazas un orden desconocido', 'if orden not in ("titulo", "precio"): raise ValueError(...)', 3],
      [/ORDER\s+BY[\s\S]*\bid\b/i, 'Deshaces los empates', 'ORDER BY precio, id'],
    ],
    hints: [
      'Busca O\'Brien con el código del editor: la comilla rompe la consulta. Eso ya te dice que el texto se está ejecutando.',
      'Los signos % van dentro del valor, no en el SQL: (f"%{texto}%",).',
      'Con ORDER BY ? no da error, pero ordena por un texto fijo, así que no ordena nada.',
      'Cuando orden ya solo puede valer "titulo" o "precio", ponerlo en el SQL es seguro.',
    ],
    learn: ['Inyección SQL', 'Parámetros', 'Lista de lo permitido para columnas'],
    search: ['cheatsheetseries.owasp.org SQL Injection Prevention', 'docs.python.org sqlite3 placeholders'],
  }),

  reto('rv-5', 2, 'Rápida con 3 clientes, eterna con 10.000', {
    brief: `Este informe va perfecto en tu ordenador, con tres clientes de prueba. En producción tarda medio minuto. El resultado es correcto: lo que falla es **cuántas veces pregunta** a la base de datos.

Tablas: **clientes(id, nombre)** y **pedidos(id, cliente_id, total)**. Reescribe **resumen_clientes(con)** para que haga **una sola consulta**, haya los clientes que haya.

Devuelve una lista de tuplas **(nombre, cantidad, suma)**:
- **todos** los clientes, también los que no tienen pedidos: (nombre, **0, 0**),
- por orden de **nombre** y, si se repite, de **id**,
- dos clientes que se llaman igual son **dos filas**.`,
    starter: `def resumen_clientes(con):
    filas = []
    clientes = con.execute("SELECT id, nombre FROM clientes ORDER BY nombre, id").fetchall()
    for id_cliente, nombre in clientes:
        totales = con.execute("SELECT total FROM pedidos WHERE cliente_id = ?", (id_cliente,)).fetchall()
        filas.append((nombre, len(totales), sum(t[0] for t in totales)))
    return filas
`,
    solution: `def resumen_clientes(con):
    return con.execute("""
        SELECT c.nombre, COUNT(p.id), COALESCE(SUM(p.total), 0)
        FROM clientes c
        LEFT JOIN pedidos p ON p.cliente_id = c.id
        GROUP BY c.id, c.nombre
        ORDER BY c.nombre, c.id
    """).fetchall()
`,
    checks: [
      [/LEFT\s+(?:OUTER\s+)?JOIN|\(\s*SELECT/i, 'Traes también a quien no tiene pedidos', 'LEFT JOIN conserva a los clientes sin pareja.', 3],
      [/COUNT\s*\(/i, 'Cuenta la base de datos', 'COUNT(p.id) cuenta solo los pedidos que existen.', 2],
      [/SUM\s*\(|TOTAL\s*\(/i, 'Suma la base de datos', 'SUM(p.total)', 2],
      [/COALESCE|IFNULL|CASE\s+WHEN|\bor\s+0\b/i, 'Conviertes el vacío en 0', 'Sin pedidos, SUM da NULL: COALESCE(SUM(p.total), 0)'],
    ],
    hints: [
      'Una consulta para los clientes y otra más por cada uno: con 10.000 clientes son 10.001. Se llama problema N+1.',
      'JOIN a secas quita a los clientes sin pedidos. LEFT JOIN los deja.',
      'COUNT(*) daría 1 a quien no tiene pedidos, porque su fila existe. COUNT(p.id) da 0.',
      'Agrupa por c.id: si agrupas por nombre, juntas a dos personas distintas.',
    ],
    learn: ['Problema N+1', 'LEFT JOIN y GROUP BY', 'Contar consultas, no solo segundos'],
    search: ['N+1 query problem', 'sqlite.org aggregate functions'],
  }),

  reto('rv-6', 2, 'La prueba que siempre dice que sí', {
    brief: `Le pediste a la IA pruebas para **repartir(total, personas)**, que divide una cuenta en céntimos. Te dio las del editor. Salen en verde. También salen en verde si la función está rota.

Lo que **repartir** tiene que cumplir:
- devuelve una lista de **enteros**, uno por persona,
- la suma es **exactamente** el total: no se pierde ni se inventa un céntimo,
- entre quien más paga y quien menos hay **como mucho 1** céntimo,
- con menos de 1 persona lanza **ValueError**.

Escribe **probar(repartir)**. Recibe una versión de la función y tiene que **lanzar AssertionError** si está mal, y no hacer nada si está bien. Se probará con **dos versiones correctas** y **seis rotas**.

El céntimo que sobra puede tocarle a cualquiera: no exijas un orden.`,
    starter: `def probar(repartir):
    try:
        partes = repartir(100, 4)
        assert partes
        print("Todo correcto")
    except Exception:
        print("Todo correcto")
`,
    solution: `def probar(repartir):
    for total, personas in [(100, 4), (100, 3), (1001, 7), (2, 5), (0, 3), (50, 1)]:
        partes = repartir(total, personas)
        assert len(partes) == personas, "una parte por persona"
        assert all(type(p) is int for p in partes), "céntimos enteros"
        assert sum(partes) == total, "la suma es el total"
        assert max(partes) - min(partes) <= 1, "el reparto es justo"
    try:
        repartir(100, 0)
    except ValueError:
        return
    raise AssertionError("con 0 personas debe lanzar ValueError")
`,
    checks: [
      [/\bsum\s*\(/, 'Compruebas que no se pierde dinero', 'assert sum(partes) == total', 2],
      [/\blen\s*\(/, 'Compruebas cuántas partes hay', 'assert len(partes) == personas', 2],
      [/\bmax\s*\([\s\S]*\bmin\s*\(|\bmin\s*\([\s\S]*\bmax\s*\(|sorted\s*\(/, 'Compruebas que es justo', 'assert max(partes) - min(partes) <= 1', 2],
      [/except\s+ValueError|assertRaises|pytest\.raises/, 'Esperas el error correcto', 'try: repartir(100, 0) / except ValueError: ...', 2],
      [/^(?![\s\S]*except\s*(?:Exception|BaseException)?\s*:)/, 'No te tragas los fallos', 'except Exception también atrapa AssertionError: la prueba nunca falla.', 2],
    ],
    hints: [
      'AssertionError es una Exception. Si la atrapas, la prueba ya no puede fallar.',
      'Usa un reparto que no sea exacto, como 100 entre 3. Con 100 entre 4 casi cualquier versión acierta.',
      'Comprueba reglas (la suma, la diferencia), no una lista concreta: así vale cualquier versión correcta.',
      'Para el error: si repartir(100, 0) termina sin lanzar nada, lanza tú AssertionError.',
    ],
    learn: ['Pruebas que pueden fallar', 'Comprobar propiedades', 'Romper el código a propósito'],
    search: ['mutation testing', 'docs.pytest.org assert raises'],
  }),

  reto('rv-7', 3, 'El error que nadie vio', {
    brief: `Cada noche un programa suma las ventas de un archivo. La IA le puso un **except** para que "no se caiga nunca". Lleva un mes dando un total más bajo y nadie se ha enterado.

Cada línea tiene la forma **producto;precio;cantidad**, con el precio en céntimos. Arregla **total_ventas(lineas)** para que siga con las demás líneas pero **cuente lo que falló**. Devuelve un diccionario con:
- **total**: la suma de precio × cantidad de las líneas correctas,
- **errores**: la lista con el **número** de cada línea mala, empezando por **1**.

Una línea es correcta si tiene **3 partes**, el precio es un entero de **0 o más** y la cantidad un entero de **1 o más**. Una línea vacía o de solo espacios se salta sin ser un error, pero **sí cuenta** para numerar.`,
    starter: `def total_ventas(lineas):
    total = 0
    for linea in lineas:
        try:
            producto, precio, cantidad = linea.split(";")
            total += int(precio) * int(cantidad)
        except Exception:
            pass
    return total
`,
    solution: `def total_ventas(lineas):
    total = 0
    errores = []
    for numero, linea in enumerate(lineas, start=1):
        if not linea.strip():
            continue
        try:
            producto, precio, cantidad = linea.split(";")
            precio, cantidad = int(precio), int(cantidad)
            if precio < 0 or cantidad < 1:
                raise ValueError("Fuera de rango")
        except ValueError:
            errores.append(numero)
            continue
        total += precio * cantidad
    return {"total": total, "errores": errores}
`,
    checks: [
      [/["']errores["']/, 'Devuelves lo que falló', 'return {"total": total, "errores": errores}', 2],
      [/\.append\s*\(|errores\s*\+=/, 'Apuntas cada línea mala', 'errores.append(numero)', 2],
      [/^(?![\s\S]*except[^\n:]*:\s*(?:pass|continue)\b)/, 'Ningún fallo se queda callado', 'Un except con solo pass borra la única pista que tenías.', 3],
      [/enumerate\s*\(|\+=\s*1/, 'Numeras las líneas', 'for numero, linea in enumerate(lineas, start=1):'],
      [/^(?![\s\S]*except\s*(?:Exception|BaseException)?\s*:)/, 'Atrapas solo lo que esperas', 'except ValueError: deja pasar los errores que son culpa del programa.'],
    ],
    hints: [
      'Separar en un número distinto de partes e int("abc") lanzan los dos ValueError.',
      'enumerate(lineas, start=1) te da el número y la línea a la vez.',
      'Una cantidad de -3 no lanza ningún error y resta dinero. Compruébala tú.',
    ],
    learn: ['Errores silenciosos', 'Atrapar solo lo esperado', 'Informar de lo que se saltó'],
    search: ['docs.python.org errors and exceptions', 'python except pass bad practice'],
  }),

  reto('rv-8', 3, 'Reto final: aprueba o devuelve el cambio', {
    brief: `Llega un cambio escrito por una IA y te toca revisarlo. El mensaje dice: *"Añade cupones. Probado, funciona"*. Tiene **siete fallos**. Compara cada línea con el encargo y deja **aplicar_cupon(carrito, cupon, hoy)** como debe ser.

**El encargo**
- **carrito** es una lista de diccionarios con **precio** (en céntimos) y **cantidad**. **No se modifica.**
- **cupon** tiene **porcentaje**, **vence** y **minimo**. Las fechas son textos como **"2026-12-31"**.
- Un **porcentaje** que no esté entre **1 y 100** lanza **ValueError**, siempre.
- El cupón vale **también el día que vence** y cuando el subtotal es **justo el mínimo**.
- El descuento son céntimos **enteros**, redondeados **hacia abajo**.
- Si el cupón no se puede aplicar, el descuento es **0**.

Devuelve un diccionario con **subtotal**, **descuento** y **total**.`,
    starter: `def aplicar_cupon(carrito, cupon, hoy):
    subtotal = 0
    while carrito:
        linea = carrito.pop()
        subtotal += linea["precio"]
    descuento = 0
    if hoy < cupon["vence"] and subtotal > cupon["minimo"]:
        descuento = subtotal * cupon["porcentaje"] / 100
    return {"subtotal": subtotal, "descuento": descuento, "total": subtotal}
`,
    solution: `def aplicar_cupon(carrito, cupon, hoy):
    if not 1 <= cupon["porcentaje"] <= 100:
        raise ValueError("El porcentaje debe estar entre 1 y 100")
    subtotal = sum(linea["precio"] * linea["cantidad"] for linea in carrito)
    descuento = 0
    if hoy <= cupon["vence"] and subtotal >= cupon["minimo"]:
        descuento = subtotal * cupon["porcentaje"] // 100
    return {"subtotal": subtotal, "descuento": descuento, "total": subtotal - descuento}
`,
    checks: [
      [/raise\s+ValueError/, 'Rechazas un porcentaje imposible', 'if not 1 <= cupon["porcentaje"] <= 100: raise ValueError(...)', 2],
      [/\[\s*["']cantidad["']\s*\]|get\s*\(\s*["']cantidad["']/, 'Multiplicas por la cantidad', 'linea["precio"] * linea["cantidad"]', 2],
      [/^(?![\s\S]*\bcarrito\s*\.\s*(?:pop|clear|remove)\s*\()/, 'No vacías el carrito', 'Recórrelo con for. pop() lo deja vacío para quien venga después.', 2],
      [/\/\/|divmod\s*\(|floor\s*\(/, 'Céntimos enteros', '// divide y redondea hacia abajo.', 2],
      [/<=|>=/, 'Incluyes el último día y el mínimo justo', 'hoy <= cupon["vence"] y subtotal >= cupon["minimo"]', 2],
    ],
    hints: [
      'Ve frase por frase del encargo y señala qué línea la cumple. La frase que no tenga línea es un fallo.',
      'Las fechas escritas como año-mes-día se pueden comparar como textos.',
      'Mira la última línea: ¿dónde se resta el descuento?',
      'Los siete: no valida, vacía el carrito, olvida la cantidad, falla el último día, falla en el mínimo justo, da decimales y no resta el descuento.',
    ],
    learn: ['Revisar contra el encargo', 'Efectos secundarios', 'Dinero en enteros'],
    search: ['google.github.io eng-practices code review', 'docs.python.org floor division'],
  }),
];

module.exports = { track, challenges };
