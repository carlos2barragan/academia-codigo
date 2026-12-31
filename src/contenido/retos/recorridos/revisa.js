// El recorrido "Mira → Entiende → Practica guiado" de "Revisa el código de la IA" (rv-1 a rv-8).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.

const TIENDA = "(con := __import__('sqlite3').connect(':memory:'))";

module.exports = {
  'rv-1': {
    corto: 'Probar en los bordes',
    min: 7,
    ejemplos: ['costo_envio(10)', 'costo_envio(20)', 'costo_envio(50)'],
    video: [
      {
        titulo: 'La idea: el escalón se prueba pisándolo',
        codigo: `Atracción del parque:  desde 120 cm se puede subir

"Probado con 90 y con 160. Todo correcto"

90 ───────── 119 │ 120 │ 121 ───────── 160
 ✓                 ?                      ✓`,
        subtitulos: [
          'Alguien probó con un niño muy bajo y con un adulto. Acertó en los dos.',
          'Pero la duda está en el escalón: ¿qué pasa con quien mide justo 120?',
          'Los fallos viven ahí, donde cambia la regla.',
        ],
      },
      {
        titulo: 'Tres números por cada borde',
        codigo: `def puede_subir(cm):
    return cm > 120

puede_subir(119)   # False  ✓
puede_subir(120)   # False  ✗ debería ser True
puede_subir(121)   # True   ✓`,
        subtitulos: [
          'Prueba justo antes, justo en el borde y justo después.',
          'Con 120 sale False, y el cartel decía "desde 120".',
          'Mayor que no incluye el número. Mayor o igual, sí.',
        ],
      },
      {
        titulo: 'El hueco entre dos tramos',
        codigo: `if nota < 5:
    texto = "suspenso"
elif nota > 5 and nota < 9:
    texto = "aprobado"
else:
    texto = "sobresaliente"

# nota = 5  →  ¡sobresaliente!`,
        subtitulos: [
          'El 5 no es menor que 5. Tampoco es mayor que 5.',
          'No entra en ningún tramo, así que cae en el else.',
          'Si ordenas los tramos de menor a mayor, basta un límite en cada if.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: tapar lo imposible
if edad < 0:
    return 0

# Bien: avisar
if edad < 0:
    raise ValueError("Una edad no puede ser negativa")`,
        subtitulos: [
          'El error más común: devolver un valor cualquiera cuando el dato es imposible.',
          'El programa sigue con un número falso y el fallo aparece lejos de aquí.',
          'raise ValueError lo para en el sitio y dice qué pasó.',
        ],
      },
    ],
    traza: {
      codigo: `nota = 5
if nota < 5:
    texto = "suspenso"
elif nota > 5 and nota < 9:
    texto = "aprobado"
else:
    texto = "sobresaliente"
print(texto)`,
      notas: {
        1: 'Elegimos el número del borde.',
        2: '¿5 es menor que 5? No.',
        4: '¿5 es mayor que 5? Tampoco. Aquí está el hueco.',
        7: 'Cae en el else sin que nadie lo quisiera.',
        8: 'Un 5 convertido en sobresaliente.',
        fin: 'Con 3, 7 y 10 este código acierta siempre. Con 5, no.',
      },
    },
    quiz: {
      pregunta: 'Un cine cobra menos a "menores de 12". ¿Con qué edades lo pruebas primero?',
      opciones: ['5, 30 y 70', '11, 12 y 13', '1, 2 y 3'],
      correcta: 1,
      porque: [
        'Están lejos del límite. Un fallo en el 12 no se vería.',
        'Eso es: justo antes, justo en el borde y justo después.',
        'Las tres caen en el mismo tramo.',
      ],
    },
    guiado: {
      enunciado: 'Completa **turno(hora)**: de 6 a menos de 14, "mañana"; de 14 a 23, "tarde". Una hora negativa lanza ValueError. Con menos de 6, "noche".',
      codigo: `def turno(hora):
    if hora < 0:
        ___ ValueError("Hora no válida")
    if hora < 6:
        return "noche"
    if hora ___ 14:
        return "mañana"
    return "tarde"`,
      huecos: [
        { ok: ['raise'], pista: 'La palabra que lanza un error.' },
        { ok: ['<'], pista: 'A las 14 ya es tarde: el 14 no entra.' },
      ],
      comprueba: '[turno(h) for h in (0, 5, 6, 13, 14, 23)] == ["noche", "noche", "mañana", "mañana", "tarde", "tarde"]',
    },
  },

  'rv-2': {
    corto: 'Funciones inventadas',
    min: 7,
    ejemplos: ['contactos(\'[{"correo": " Leo@a.com "}, {"correo": "ana@a.com"}]\')', 'contactos("[]")'],
    video: [
      {
        titulo: 'La idea: una calle que suena real',
        codigo: `Tú:   ¿Cómo llego a la plaza?
Guía: Por la calle del Olmo, la segunda a la derecha.

La segunda a la derecha existe.
La calle del Olmo, no.`,
        subtitulos: [
          'Imagina un guía que nunca dice "no lo sé". Si duda, improvisa.',
          'Lo que dice suena bien, porque se parece a otras calles.',
          'Una IA puede hacer lo mismo con el nombre de una función.',
        ],
      },
      {
        titulo: 'La última línea del error',
        codigo: `palabra = "sol"
palabra.toUpperCase()

AttributeError: 'str' object has no attribute 'toUpperCase'

palabra.upper()      # "SOL"`,
        subtitulos: [
          'Ejecuta el código y ve directo a la última línea.',
          'Dice que los textos no tienen toUpperCase. Ese nombre es de JavaScript.',
          'En la documentación de Python está el de verdad: upper.',
        ],
      },
      {
        titulo: 'Existe, pero no hace lo que crees',
        codigo: `edades = [40, 8, 25]

x = edades.reverse()
print(x)             # None
print(edades)        # [25, 8, 40]

list(reversed(edades))   # esto sí devuelve una lista`,
        subtitulos: [
          'Este fallo es peor: no da ningún error.',
          'reverse da la vuelta a la lista y no devuelve nada.',
          'Si guardas el resultado, guardas None.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Tú:  ¿Seguro que existe texto.capitalizeAll()?
IA:  ¡Claro! Está desde Python 3.

# Mejor:
help(str)            # la lista real, en tu terminal
docs.python.org      # la documentación oficial`,
        subtitulos: [
          'El error más común: preguntarle a la misma IA si está segura.',
          'Puede contestar que sí con la misma confianza de antes.',
          'Compruébalo fuera: ejecútalo o búscalo en la documentación oficial.',
        ],
      },
    ],
    traza: {
      codigo: `colores = ["rojo", "azul", "rojo"]
distintos = set(colores)
print(len(distintos))
resultado = colores.reverse()
print(resultado)
print(colores)`,
      notas: {
        1: 'Una lista con un color repetido.',
        2: 'Un set guarda cada valor una sola vez.',
        3: 'Quedan dos.',
        4: 'reverse da la vuelta a la lista. ¿Y qué devuelve?',
        5: 'None: no devuelve nada.',
        6: 'La que cambió fue la lista original.',
        fin: 'Cuando algo da None sin que lo esperes, mira si la función cambia el dato en vez de devolverlo.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿qué vale resultado?',
      expr: 'resultado',
      opciones: ['["rojo", "azul", "rojo"]', 'None', '[]'],
      correcta: 1,
      porque: [
        'Eso es lo que hay en colores, no en resultado.',
        'Eso es: reverse cambia la lista y no devuelve nada.',
        'No crea ninguna lista vacía.',
      ],
    },
    guiado: {
      enunciado: 'Completa **ciudades(texto)**: el texto es un JSON con una lista de nombres. Devuélvelos en mayúsculas, sin repetir y del último al primero por orden alfabético.',
      codigo: `import json

def ciudades(texto):
    datos = json.___(texto)
    limpias = {c.___() for c in datos}
    return ___(limpias, reverse=True)`,
      huecos: [
        { ok: ['loads'], pista: 'Lee un JSON desde un texto. Acaba en s, de string.' },
        { ok: ['upper'], pista: 'La versión de Python de toUpperCase.' },
        { ok: ['sorted'], pista: 'Devuelve una lista nueva ya ordenada.' },
      ],
      comprueba: 'ciudades(\'["lima", "Quito", "LIMA"]\') == ["QUITO", "LIMA"]',
    },
  },

  'rv-3': {
    corto: 'Cambios que no se ven',
    min: 7,
    ejemplos: ['nueva_tarea("Leer")', 'nueva_tarea("Correr")', 'nueva_tarea("Pan", ["casa"])'],
    video: [
      {
        titulo: 'La idea: la pizarra del pasillo',
        codigo: `def apuntar_pedido(plato, pizarra=[]):
    ...

Mesa 1 pide sopa   →  pizarra: sopa
Mesa 2 pide arroz  →  pizarra: sopa, arroz   ← ¿sopa?`,
        subtitulos: [
          'Parece que cada mesa estrena su pizarra.',
          'En realidad hay una sola, colgada en el pasillo, y todas escriben en ella.',
          'Python crea ese valor una vez, al leer la función.',
        ],
      },
      {
        titulo: 'Una pizarra por mesa',
        codigo: `def apuntar_pedido(plato, pizarra=None):
    if pizarra is None:
        pizarra = []          # nueva en cada llamada
    ...`,
        subtitulos: [
          'None significa: no me han dado ninguna.',
          'Entonces la creas dentro, y es nueva cada vez.',
          'Lo mismo pasa con los diccionarios como valor por defecto.',
        ],
      },
      {
        titulo: 'Copia antes de tocar',
        codigo: `invitados = ["Ana", "Leo"]

otra = invitados           # el mismo papel, con otro nombre
copia = list(invitados)    # un papel nuevo

copia.append("Eva")
# invitados sigue igual`,
        subtitulos: [
          'Ponerle otro nombre no la copia. Siguen siendo la misma lista.',
          'list hace una copia, y en ella puedes añadir sin miedo.',
          'Quien te pasó la lista espera encontrarla como estaba.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `print(apuntar_pedido("sopa"))    # ["sopa"]  ✓

# "Funciona". ¿Y si la llamas otra vez?
print(apuntar_pedido("arroz"))   # ["sopa", "arroz"]  ✗`,
        subtitulos: [
          'El error más común: probar la función una sola vez.',
          'La primera llamada siempre sale bien.',
          'Llámala dos veces seguidas y mira también si cambió lo que le pasaste.',
        ],
      },
    ],
    traza: {
      codigo: `compra = ["pan"]
otra = compra
otra.append("sal")
print(compra)
copia = list(compra)
copia.append("té")
print(compra)`,
      notas: {
        1: 'Una lista con una cosa.',
        2: 'No es una copia: son dos nombres para la misma lista.',
        3: 'Añade en otra...',
        4: '...y también aparece en compra.',
        5: 'Ahora sí: una lista nueva con lo mismo.',
        6: 'Añade en la copia.',
        7: 'compra no se ha enterado.',
        fin: 'Si vas a cambiar una lista que no es tuya, cópiala.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuántas cosas hay en compra?',
      expr: 'len(compra)',
      opciones: ['1', '2', '3'],
      correcta: 1,
      porque: [
        'La sal entró, porque otra y compra son la misma lista.',
        'Eso es: pan y sal. El té se quedó en la copia.',
        'El té se añadió a la copia, no a compra.',
      ],
    },
    guiado: {
      enunciado: 'Completa **con_propina(precios)**: devuelve una lista nueva con un 2 al final, sin tocar la original. Si no recibe nada, solo el 2.',
      codigo: `def con_propina(precios=___):
    cuenta = ___(precios or [])
    cuenta.append(2)
    return ___`,
      huecos: [
        { ok: ['None'], pista: 'El valor que significa "no me han dado nada".' },
        { ok: ['list'], pista: 'Crea una lista nueva con lo mismo.' },
        { ok: ['cuenta'], pista: 'Devuelve la copia, no la original.' },
      ],
      comprueba: '(lambda p: con_propina(p) == [5, 2] and p == [5] and con_propina() == [2] and con_propina() == [2])([5])',
    },
  },

  'rv-4': {
    corto: 'Lo que escribe el usuario',
    min: 9,
    ejemplos: [
      `${TIENDA}.execute("CREATE TABLE libros (id INTEGER PRIMARY KEY, titulo TEXT, precio INTEGER)") and None`,
      'con.execute("INSERT INTO libros (titulo, precio) VALUES (\'Dune\', 20), (\'Momo\', 12)") and None',
      'buscar_libros(con, "m", "precio")',
    ],
    video: [
      {
        titulo: 'La idea: el hueco del formulario',
        codigo: `Orden al almacén:   "Trae la caja de  ______ "

Ana escribe:   tornillos
Alguien:       tornillos. Y abre la caja fuerte

El almacén lee la frase entera y obedece.`,
        subtitulos: [
          'Dejas un hueco para que la gente escriba qué busca.',
          'Si pegas su texto en la orden, ya no se sabe dónde acaba la tuya.',
          'En una base de datos eso se llama inyección SQL.',
        ],
      },
      {
        titulo: 'La orden por un lado, el dato por otro',
        codigo: `# Pegado: el texto se ejecuta
con.execute(f"SELECT dni FROM socios WHERE nombre = '{nombre}'")

# Aparte: el texto solo se compara
con.execute("SELECT dni FROM socios WHERE nombre = ?", (nombre,))`,
        subtitulos: [
          'La interrogación marca el hueco. El valor viaja aparte, en una tupla.',
          'Escriba lo que escriba, la base de datos lo trata como un texto.',
          'Y un apellido como D\'Angelo deja de dar problemas.',
        ],
      },
      {
        titulo: 'Una columna no es un dato',
        codigo: `CAMPOS = ("edad", "ciudad")

def agrupar(con, campo):
    if campo not in CAMPOS:
        raise ValueError("Campo no permitido")
    return con.execute(f"SELECT {campo}, COUNT(*) FROM socios GROUP BY {campo}")`,
        subtitulos: [
          'La interrogación solo sirve para valores, no para nombres de columna.',
          'Para eso escribes tú la lista de lo permitido.',
          'Si no está en la lista, no pasa. Si está, ya sabes que es seguro.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: quitar lo que parece peligroso
nombre = nombre.replace("'", "")

# D'Angelo ya no se encuentra
# y hay ataques que no usan comillas

# Bien: ? para valores, lista para columnas`,
        subtitulos: [
          'El error más común: limpiar el texto a mano.',
          'Rompes nombres de verdad y siempre queda un truco que no conocías.',
          'No limpies. Separa la orden del dato.',
        ],
      },
    ],
    traza: {
      codigo: `import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE socios (nombre TEXT)")
con.execute("INSERT INTO socios VALUES ('Ana'), ('Leo')")
truco = "x' OR '1'='1"
pegado = con.execute(f"SELECT * FROM socios WHERE nombre = '{truco}'").fetchall()
aparte = con.execute("SELECT * FROM socios WHERE nombre = ?", (truco,)).fetchall()
print(len(pegado), len(aparte))`,
      notas: {
        1: 'Trae la base de datos que viene con Python.',
        2: 'Una base de datos de prueba, en memoria.',
        3: 'Una tabla de socios.',
        4: 'Dos personas.',
        5: 'Un texto preparado: cierra la comilla y añade una condición que siempre se cumple.',
        6: 'Pegado: la condición se ejecuta y salen todos.',
        7: 'Aparte: busca a alguien que se llame así. No hay nadie.',
        8: 'Dos filas robadas contra ninguna.',
        fin: 'El mismo texto. Lo que cambia es por dónde entra.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuántas filas hay en aparte?',
      expr: 'len(aparte)',
      opciones: ['2', '0', '1'],
      correcta: 1,
      porque: [
        'Esas son las de pegado, donde el texto se ejecutó.',
        'Eso es: nadie se llama así.',
        'Ningún socio tiene ese nombre.',
      ],
    },
    guiado: {
      enunciado: 'Completa **socios_de(con, ciudad, campo)**: devuelve el campo pedido de los socios de una ciudad. Solo se permite nombre o edad.',
      codigo: `import sqlite3

def socios_de(con, ciudad, campo):
    if campo ___ ("nombre", "edad"):
        raise ValueError("Campo no permitido")
    sql = f"SELECT {campo} FROM socios WHERE ciudad = ___"
    return con.execute(sql, (___,)).fetchall()`,
      huecos: [
        { ok: ['not in'], pista: 'Dos palabras: "no está en".' },
        { ok: ['?'], pista: 'El signo que marca el hueco de un valor.' },
        { ok: ['ciudad'], pista: 'El valor que va en ese hueco.' },
      ],
      comprueba: '(lambda c: (c.execute("CREATE TABLE socios (nombre, edad, ciudad)"), c.execute("INSERT INTO socios VALUES (\'Ana\', 30, \'Lima\')"), socios_de(c, "Lima", "edad"))[2] == [(30,)])(sqlite3.connect(":memory:"))',
    },
  },

  'rv-5': {
    corto: 'Una consulta, no mil',
    min: 9,
    ejemplos: [
      `${TIENDA}.executescript("CREATE TABLE clientes (id INTEGER PRIMARY KEY, nombre TEXT); CREATE TABLE pedidos (id INTEGER PRIMARY KEY, cliente_id INTEGER, total INTEGER); INSERT INTO clientes VALUES (1, 'Leo'), (2, 'Ana'); INSERT INTO pedidos (cliente_id, total) VALUES (1, 10), (1, 20)") and None`,
      'resumen_clientes(con)',
    ],
    video: [
      {
        titulo: 'La idea: un viaje por cada huevo',
        codigo: `Receta: 12 huevos

Plan A:  casa → tienda → casa   (× 12)
Plan B:  casa → tienda → casa   (× 1, con los 12)

La tortilla sale igual.`,
        subtitulos: [
          'Los dos planes terminan con doce huevos en casa.',
          'Lo que cansa es el viaje, no el huevo.',
          'Cada consulta a la base de datos es un viaje.',
        ],
      },
      {
        titulo: 'La señal: una consulta dentro del for',
        codigo: `cursos = con.execute("SELECT id, nombre FROM cursos")
for id, nombre in cursos.fetchall():
    con.execute("SELECT ... FROM alumnos WHERE curso_id = ?", (id,))

    3 cursos  →       4 consultas
5.000 cursos  →   5.001 consultas`,
        subtitulos: [
          'Una consulta para la lista y otra más por cada elemento.',
          'Se llama problema N más 1.',
          'Con tres cursos de prueba no lo notas. Por eso llega a producción.',
        ],
      },
      {
        titulo: 'Pedirlo todo en un viaje',
        codigo: `SELECT cu.nombre, COUNT(al.id)
FROM cursos cu
LEFT JOIN alumnos al ON al.curso_id = cu.id
GROUP BY cu.id, cu.nombre

LEFT JOIN  deja también los cursos vacíos
COUNT(al.id)  da 0 si no hay alumnos`,
        subtitulos: [
          'JOIN une las dos tablas y GROUP BY hace un grupo por curso.',
          'LEFT JOIN conserva los cursos sin ningún alumno.',
          'Agrupa por id: dos cursos pueden llamarse igual.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `COUNT(*)       curso vacío → 1     ✗ cuenta la fila
COUNT(al.id)   curso vacío → 0     ✓

SUM(al.cuota)               curso vacío → NULL   ✗
COALESCE(SUM(al.cuota), 0)  curso vacío → 0      ✓`,
        subtitulos: [
          'El error más común: juntarlo en una consulta y estropear los vacíos.',
          'Un curso sin alumnos sigue siendo una fila, y COUNT asterisco la cuenta.',
          'Sumar nada da NULL. COALESCE pone un 0 en su lugar.',
        ],
      },
    ],
    traza: {
      codigo: `import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE cursos (id, nombre)")
con.execute("CREATE TABLE alumnos (id, curso_id)")
con.execute("INSERT INTO cursos VALUES (1, 'Arte'), (2, 'Coro')")
con.execute("INSERT INTO alumnos VALUES (1, 1), (2, 1)")
sql = "SELECT cu.nombre, COUNT(al.id) FROM cursos cu LEFT JOIN alumnos al ON al.curso_id = cu.id GROUP BY cu.id"
filas = con.execute(sql).fetchall()
print(filas)`,
      notas: {
        1: 'La base de datos que viene con Python.',
        2: 'Una de prueba, en memoria.',
        3: 'La tabla de cursos.',
        4: 'La de alumnos: cada uno apunta a su curso.',
        5: 'Dos cursos.',
        6: 'Dos alumnos, los dos en Arte.',
        7: 'Una sola pregunta para todos los cursos.',
        8: 'Un viaje a la base de datos.',
        9: 'Arte tiene 2 y Coro, 0. Coro no ha desaparecido.',
        fin: 'Con 5.000 cursos seguiría siendo un viaje.',
      },
    },
    quiz: {
      pregunta: 'Un informe hace una consulta por la lista y otra por cada una de sus 200 filas. ¿Cuántas son?',
      opciones: ['2', '200', '201'],
      correcta: 2,
      porque: [
        'La segunda se repite por cada fila.',
        'Falta la primera, la que pide la lista.',
        'Eso es: 1 más 200. De ahí el nombre N+1.',
      ],
    },
    guiado: {
      enunciado: 'Completa **horas_por_sala(con)**: todas las salas con la suma de horas de sus reservas, y 0 si no tienen.',
      codigo: `import sqlite3

def horas_por_sala(con):
    return con.execute("""
        SELECT s.nombre, ___(SUM(r.horas), 0)
        FROM salas s
        ___ JOIN reservas r ON r.sala_id = s.id
        GROUP BY ___
        ORDER BY s.nombre
    """).fetchall()`,
      huecos: [
        { ok: ['COALESCE', 'IFNULL', 'coalesce', 'ifnull'], pista: 'Cambia un NULL por otro valor.' },
        { ok: ['LEFT', 'left', 'LEFT OUTER'], pista: 'Conserva las salas sin reservas.' },
        { ok: ['s.id', 's.id, s.nombre'], pista: 'Un grupo por sala, aunque dos se llamen igual.' },
      ],
      comprueba: '(lambda c: (c.executescript("CREATE TABLE salas (id, nombre); CREATE TABLE reservas (sala_id, horas); INSERT INTO salas VALUES (1, \'Azul\'), (2, \'Roja\'); INSERT INTO reservas VALUES (1, 2), (1, 3)"), horas_por_sala(c))[1] == [("Azul", 5), ("Roja", 0)])(sqlite3.connect(":memory:"))',
    },
  },

  'rv-6': {
    corto: 'Pruebas que pueden fallar',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el detector de humo sin pila',
        codigo: `Detector A:   silencio   → no hay fuego
Detector B:   silencio   → no tiene pila

¿Cómo sabes cuál es el tuyo?
Acercándole una cerilla.`,
        subtitulos: [
          'Los dos están en silencio. Solo uno te protege.',
          'Una prueba en verde es ese silencio.',
          'Para fiarte, tienes que haberla visto sonar.',
        ],
      },
      {
        titulo: 'Comprueba reglas',
        codigo: `# barajar(cartas) devuelve las mismas cartas en otro orden

salida = barajar(cartas)
assert len(salida) == len(cartas)          # no falta ninguna
assert sorted(salida) == sorted(cartas)    # son las mismas`,
        subtitulos: [
          'No sabes en qué orden saldrán, así que no puedes comparar con una lista.',
          'Pero sí sabes qué se tiene que cumplir siempre.',
          'Las reglas aceptan cualquier versión correcta y pillan las malas.',
        ],
      },
      {
        titulo: 'Probar que protesta',
        codigo: `try:
    abrir_caja(codigo="")
except PermissionError:
    pass                       # bien: era lo esperado
else:
    raise AssertionError("se abrió sin código")`,
        subtitulos: [
          'A veces lo correcto es que la función lance un error.',
          'Si lo lanza, seguimos.',
          'Si no lanza nada, entra en el else, y ahí la prueba falla.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `try:
    assert barajar([1, 2]) == "patata"
except Exception:
    print("Todo bien")

# imprime: Todo bien`,
        subtitulos: [
          'El error más común: envolver la prueba en un except Exception.',
          'Un assert que falla lanza AssertionError, y ahí se queda atrapado.',
          'Esta prueba no puede fallar nunca. Da igual lo que haga la función.',
        ],
      },
    ],
    traza: {
      codigo: `cartas = [3, 1, 2]
rota = [3, 1, 1]
misma_cantidad = len(rota) == len(cartas)
mismas_cartas = sorted(rota) == sorted(cartas)
print(misma_cantidad, mismas_cartas)`,
      notas: {
        1: 'Las cartas de verdad.',
        2: 'Lo que devuelve una versión rota: perdió el 2 y repitió el 1.',
        3: 'La primera regla se cumple: hay tres cartas.',
        4: 'La segunda la descubre: no son las mismas.',
        5: 'Una regla sola no bastaba.',
        fin: 'Cada regla atrapa un tipo de fallo distinto. Escribe varias.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿qué vale mismas_cartas?',
      expr: 'mismas_cartas',
      opciones: ['True', 'False', 'None'],
      correcta: 1,
      porque: [
        'Hay tres cartas, pero falta el 2.',
        'Eso es: [1, 1, 3] no es igual que [1, 2, 3].',
        'Comparar con == da True o False.',
      ],
    },
    guiado: {
      enunciado: 'Completa **probar_mayor(mayor)**: el resultado tiene que estar en la lista y ningún elemento puede superarlo. Con una lista vacía debe lanzar ValueError.',
      codigo: `def probar_mayor(mayor):
    for lista in ([4], [1, 9, 3], [-5, -2]):
        r = mayor(lista)
        ___ r in lista
        assert all(x ___ r for x in lista)
    try:
        mayor([])
    except ___:
        return
    raise AssertionError("aceptó una lista vacía")`,
      huecos: [
        { ok: ['assert'], pista: 'La palabra que comprueba y falla si no se cumple.' },
        { ok: ['<='], pista: 'Ninguno es mayor que r.' },
        { ok: ['ValueError'], pista: 'Solo el error que esperas, no todos.' },
      ],
      comprueba: 'probar_mayor(max) is None',
    },
  },

  'rv-7': {
    corto: 'Errores que se callan',
    min: 8,
    ejemplos: ['total_ventas(["pan;120;2", "sal;80;1"])', 'total_ventas(["pan;120;2", "sal;gratis;1"])'],
    video: [
      {
        titulo: 'La idea: el cartero que no dice nada',
        codigo: `100 cartas para repartir
  3 con la dirección borrosa

Cartero A:  "Todo entregado"            (tiró las 3)
Cartero B:  "Entregadas 97. Fallan la 12, la 40 y la 77"`,
        subtitulos: [
          'Los dos siguieron trabajando cuando algo salió mal. Eso está bien.',
          'La diferencia es que uno te lo cuenta.',
          'Un programa que sigue tiene que decir qué se saltó.',
        ],
      },
      {
        titulo: 'Apunta y continúa',
        codigo: `malas = []
for n, texto in enumerate(["18", "veinte", "31"], start=1):
    try:
        edad = int(texto)
    except ValueError:
        malas.append(n)
        continue
    guardar(edad)`,
        subtitulos: [
          'enumerate te da el número de cada elemento. Con start=1 empieza en 1.',
          'Si no es un número, apuntas cuál era y pasas al siguiente.',
          'continue salta el resto de esa vuelta.',
        ],
      },
      {
        titulo: 'Lo que no da error también puede estar mal',
        codigo: `edad = int("-7")        # funciona: -7

if edad < 0:
    raise ValueError("Edad negativa")

# dentro del try, cae en el mismo except`,
        subtitulos: [
          'int convierte menos siete sin protestar. Pero no es una edad.',
          'Esa comprobación la pones tú.',
          'Si lanzas ValueError dentro del try, lo recoge el mismo except.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `try:
    edad = int(texto)
    gaurdar(edad)          # mal escrito
except Exception:
    malas.append(n)

# TODAS salen como malas, y los datos estaban bien`,
        subtitulos: [
          'El error más común: atrapar Exception, o sea, todo.',
          'También atrapa tus propios despistes, como un nombre mal escrito.',
          'Pon solo el error que esperas. Los demás, que se vean.',
        ],
      },
    ],
    traza: {
      codigo: `malas = []
suma = 0
for n, texto in enumerate(["4", "cinco"], start=1):
    try:
        suma = suma + int(texto)
    except ValueError:
        malas.append(n)
print(suma, malas)`,
      notas: {
        1: 'Aquí apuntaremos lo que falle.',
        2: 'La suma empieza en cero.',
        3: 'Cada vuelta trae el número de línea y su texto.',
        4: 'Vamos a intentar algo que puede fallar.',
        5: 'Convierte y suma. Con "cinco" salta un error.',
        6: 'Es justo el error que esperábamos.',
        7: 'Apunta qué línea fue.',
        8: 'La suma y, al lado, lo que falta en ella.',
        fin: 'Quien lea esto sabe que el 4 no es el total completo.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿qué hay en malas?',
      expr: 'malas',
      opciones: ['["cinco"]', '[2]', '[1]'],
      correcta: 1,
      porque: [
        'Se apunta el número de línea, no el texto.',
        'Eso es: falló la segunda, y empezamos a contar en 1.',
        'La primera era "4", y se sumó bien.',
      ],
    },
    guiado: {
      enunciado: 'Completa **leer_temperaturas(textos)**: devuelve los números válidos y las posiciones, desde 1, de los que fallaron. Por debajo de -80 también es un fallo.',
      codigo: `def leer_temperaturas(textos):
    buenas, malas = [], []
    for n, t in ___(textos, start=1):
        try:
            grados = float(t)
            if grados < -80:
                raise ___("Imposible")
        except ValueError:
            malas.append(___)
            continue
        buenas.append(grados)
    return buenas, malas`,
      huecos: [
        { ok: ['enumerate'], pista: 'Da la posición y el elemento a la vez.' },
        { ok: ['ValueError'], pista: 'El mismo que recoge el except de abajo.' },
        { ok: ['n'], pista: 'La posición, no el texto.' },
      ],
      comprueba: 'leer_temperaturas(["21.5", "frío", "-200", "3"]) == ([21.5, 3.0], [2, 3])',
    },
  },

  'rv-8': {
    corto: 'Revisión completa',
    min: 10,
    ejemplos: [
      'aplicar_cupon([{"precio": 500, "cantidad": 3}], {"porcentaje": 10, "vence": "2026-12-31", "minimo": 1000}, "2026-12-31")',
      'aplicar_cupon([{"precio": 500, "cantidad": 1}], {"porcentaje": 10, "vence": "2026-12-31", "minimo": 1000}, "2026-06-01")',
    ],
    video: [
      {
        titulo: 'La idea: la lista del mecánico',
        codigo: `Revisión del coche
[x] Frenos
[x] Luces
[ ] Neumáticos      ← sin marcar: no sale del taller

No vale: "le he echado un vistazo y se ve bien"`,
        subtitulos: [
          'Un buen mecánico no se fía de la primera impresión. Sigue una lista.',
          'Tu lista es el encargo. Cada frase, una casilla.',
          'Lo que quede sin marcar es un fallo.',
        ],
      },
      {
        titulo: 'Frase a frase',
        codigo: `Encargo: multa por devolver tarde un libro
  "20 céntimos por día"          → multa = dias * 20      ✓
  "como mucho 500 céntimos"      → ???                    ✗
  "el día límite no se multa"    → if hoy >= limite:      ✗`,
        subtitulos: [
          'La primera frase tiene su línea.',
          'La segunda no aparece por ninguna parte.',
          'La tercera tiene línea, pero multa también el mismo día límite.',
        ],
      },
      {
        titulo: 'Después, los efectos y los números',
        codigo: `while libros:
    libro = libros.pop()      # al terminar, libros está vacía

for libro in libros:          # la recorre sin tocarla
    ...

1999 * 15 / 100     # 299.85   un número con decimales
1999 * 15 // 100    # 299      céntimos enteros`,
        subtitulos: [
          'pop saca cada elemento de la lista. Quien te la pasó se queda sin nada.',
          'Con for la recorres y la dejas igual.',
          'Doble barra divide y se queda con el entero de abajo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Fallo 1: falta el máximo          → arreglado
"Ya está, lo encontré"

Fallo 2: multa el día límite      → sigue ahí
Fallo 3: vacía la lista           → sigue ahí`,
        subtitulos: [
          'El error más común: parar al encontrar el primer fallo.',
          'Da la sensación de haber terminado, y suele haber más.',
          'Llega hasta el final de la lista siempre.',
        ],
      },
    ],
    traza: {
      codigo: `limite = "2026-03-10"
hoy = "2026-03-10"
print(hoy > limite)
libros = [{"titulo": "Momo", "copias": 2}, {"titulo": "Dune", "copias": 1}]
total = sum(libro["copias"] for libro in libros)
print(total, len(libros))
print(total * 25 // 100)`,
      notas: {
        1: 'El último día para devolver.',
        2: 'Hoy es justo ese día.',
        3: '¿Va tarde? No: es el mismo día. Las fechas año-mes-día se comparan bien como textos.',
        4: 'Dos libros distintos, uno con dos copias.',
        5: 'Suma las copias, no los renglones.',
        6: 'Son 3 copias, y la lista sigue teniendo sus 2 renglones.',
        7: 'El 25 % de 3 es 0,75. Hacia abajo, 0.',
        fin: 'Bordes, cantidades, efectos y redondeo: cuatro sitios donde mirar siempre.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale total?',
      expr: 'total',
      opciones: ['2', '3', '0'],
      correcta: 1,
      porque: [
        'Ese es el número de renglones. Momo tiene dos copias.',
        'Eso es: 2 de Momo y 1 de Dune.',
        'El 0 es el 25 % redondeado hacia abajo.',
      ],
    },
    guiado: {
      enunciado: 'Completa **multa(prestamo, hoy)**: 20 céntimos por libro si va tarde. El día límite todavía no se multa. No cambies el préstamo.',
      codigo: `def multa(prestamo, hoy):
    if not prestamo["libros"]:
        raise ValueError("Préstamo vacío")
    if hoy ___ prestamo["limite"]:
        return 0
    copias = ___(l["copias"] for l in prestamo["libros"])
    return copias * ___`,
      huecos: [
        { ok: ['<='], pista: 'El día límite también se libra.' },
        { ok: ['sum'], pista: 'Suma todos los valores.' },
        { ok: ['20'], pista: 'Céntimos por cada copia.' },
      ],
      comprueba: '(lambda p: [multa(p, d) for d in ("2026-03-09", "2026-03-10", "2026-03-11")] == [0, 0, 60])({"limite": "2026-03-10", "libros": [{"copias": 2}, {"copias": 1}]})',
    },
  },

  'cl-11': {
    corto: 'Leer los registros',
    min: 9,
    ejemplos: [
      'diagnostico(["10:00 v41 /pagar 200 210", "10:02 v42 /pagar 500 1900"])',
      'diagnostico(["10:00 v41 /inicio 200 90"])',
    ],
    video: [
      {
        titulo: 'La idea: el detective y el portero',
        codigo: `Cuaderno del portero
18:05  entra Ana    todo bien
18:20  entra Leo    alarma
18:21  entra Eva    alarma

Primera alarma: 18:20.  ¿Qué cambió a esa hora?`,
        subtitulos: [
          'El portero apunta todo lo que pasa, con su hora.',
          'El detective no lo lee entero: busca la primera alarma.',
          'Luego pregunta qué cambió justo entonces.',
        ],
      },
      {
        titulo: 'Partir la línea y contar',
        codigo: `linea = "18:20 sala2 alarma"
hora, sala, suceso = linea.split()

avisos = {}
avisos[sala] = avisos.get(sala, 0) + 1`,
        subtitulos: [
          'split corta por los espacios, y guardas cada trozo con su nombre.',
          'El diccionario lleva una cuenta por sala.',
          'get da 0 la primera vez, cuando la sala todavía no está.',
        ],
      },
      {
        titulo: 'Proporción, no cantidad',
        codigo: `          visitas   alarmas   proporción
sala1       200        6         3 %
sala2         4        2        50 %   ← aquí

mayor = max(alarmas, key=lambda s: alarmas[s] / visitas[s])`,
        subtitulos: [
          'La sala 1 tiene más alarmas, pero recibe muchísima más gente.',
          'En la sala 2 falla una de cada dos. Ese es el problema.',
          'max con key elige la clave que da el número más alto.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: se queda con la última
primera[sala] = hora

# Bien: guarda solo si no había nada
primera.setdefault(sala, hora)`,
        subtitulos: [
          'El error más común: guardar la hora en cada alarma.',
          'Cada una pisa a la anterior, y al final tienes la última.',
          'setdefault guarda la primera vez y después no toca nada.',
        ],
      },
    ],
    traza: {
      codigo: `primera = {}
primera.setdefault("sala2", "18:20")
primera.setdefault("sala2", "18:21")
print(primera)
visitas = {"sala1": 200, "sala2": 4}
alarmas = {"sala1": 6, "sala2": 2}
peor = max(alarmas, key=lambda s: alarmas[s] / visitas[s])
print(peor, alarmas[peor] * 100 // visitas[peor])`,
      notas: {
        1: 'Un diccionario vacío.',
        2: 'La sala 2 no estaba: guarda las 18:20.',
        3: 'Ya estaba: no cambia nada.',
        4: 'Se quedó con la primera.',
        5: 'Cuánta gente entró en cada sala.',
        6: 'Cuántas alarmas hubo.',
        7: 'Compara 6 de 200 con 2 de 4.',
        8: 'La sala 2, con un 50 %.',
        fin: 'Sala, hora y proporción: ya sabes por dónde empezar.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿qué hora guardó primera["sala2"]?',
      expr: 'primera["sala2"]',
      opciones: ['"18:20"', '"18:21"', 'None'],
      correcta: 0,
      porque: [
        'Eso es: setdefault no pisa lo que ya había.',
        'Esa llegó después, y setdefault la ignoró.',
        'Sí se guardó un valor, el primero.',
      ],
    },
    guiado: {
      enunciado: 'Completa **primer_retraso(lineas)**: cada línea es "tren minutos". Devuelve un diccionario con los minutos del **primer** retraso de más de 10 de cada tren.',
      codigo: `def primer_retraso(lineas):
    primero = {}
    for linea in lineas:
        tren, minutos = linea.___()
        if ___(minutos) > 10:
            primero.___(tren, int(minutos))
    return primero`,
      huecos: [
        { ok: ['split'], pista: 'Corta el texto por los espacios.' },
        { ok: ['int'], pista: 'Lo que sale de cortar es texto. Hazlo número.' },
        { ok: ['setdefault'], pista: 'Guarda solo si la clave no estaba.' },
      ],
      comprueba: 'primer_retraso(["A 5", "A 12", "B 30", "A 45"]) == {"A": 12, "B": 30}',
    },
  },

  'dk-10': {
    corto: 'Construir en dos etapas',
    min: 8,
    video: [
      {
        titulo: 'La idea: el taller y la mesa',
        codigo: `Taller:   sierra, banco, barniz, serrín, mesa
Entrega:  mesa

Una etapa:    entregas el taller entero
Dos etapas:   entregas la mesa`,
        subtitulos: [
          'Para construir hacen falta muchas herramientas.',
          'Para usar el resultado, casi ninguna.',
          'Una imagen de una sola etapa se las lleva todas puestas.',
        ],
      },
      {
        titulo: 'Un nombre para el taller',
        codigo: `FROM rust:1.91-alpine AS taller
WORKDIR /src
COPY . .
RUN cargo build --release`,
        subtitulos: [
          'La primera etapa se escribe como siempre.',
          'AS taller le pone nombre, para poder llamarla después.',
          'Al terminar, el programa está en una carpeta de esta etapa.',
        ],
      },
      {
        titulo: 'Empezar de cero y cruzar una cosa',
        codigo: `FROM alpine:3.22
COPY --from=taller /src/target/release/juego /usr/local/bin/juego
CMD ["juego"]`,
        subtitulos: [
          'Otro FROM empieza una etapa nueva y vacía.',
          'COPY con --from trae un archivo desde el taller.',
          'Todo lo demás se queda atrás: compilador, librerías y código fuente.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: copia desde tu ordenador
COPY target/release/juego /usr/local/bin/juego

# Bien: copia desde la otra etapa
COPY --from=taller /src/target/release/juego /usr/local/bin/juego`,
        subtitulos: [
          'El error más común: olvidar --from.',
          'Entonces Docker busca el archivo en tu carpeta, no en la primera etapa.',
          'Fíjate también en la ruta: es la de dentro del taller.',
        ],
      },
    ],
    traza: {
      codigo: `FROM golang:1.25 AS taller
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -o /salida/reloj .
FROM alpine:3.22
COPY --from=taller /salida/reloj /usr/local/bin/reloj
CMD ["reloj"]`,
      titulo: 'Qué hay dentro en cada momento',
      rotulo: 'La etapa actual',
      pasos: [
        { l: 1, m: [['etapa', 'taller'], ['dentro', 'Go y sus herramientas']], nota: 'Empieza la primera etapa. Pesa cientos de megas, y no importa.' },
        { l: 3, m: [['etapa', 'taller'], ['dentro', 'Go, lista de librerías']], nota: 'Primero solo la lista. Así la instalación se guarda en caché.' },
        { l: 4, m: [['etapa', 'taller'], ['dentro', 'Go, librerías']], nota: 'Se repite solo si cambia la lista.' },
        { l: 5, m: [['etapa', 'taller'], ['dentro', 'Go, librerías, tu código']], nota: 'Ahora sí, el resto.' },
        { l: 6, m: [['etapa', 'taller'], ['dentro', 'todo lo anterior y reloj']], nota: 'Construye el programa: un solo archivo.' },
        { l: 7, m: [['etapa', 'final'], ['dentro', 'un Linux mínimo']], nota: 'Otro FROM. Empieza de cero: aquí no está Go.' },
        { l: 8, m: [['etapa', 'final'], ['dentro', 'Linux mínimo y reloj']], nota: 'Cruza un archivo, y nada más.' },
        { l: null, m: [['tu imagen', 'solo la etapa final']], nota: 'La del taller se usó para construir y no se entrega.' },
      ],
    },
    quiz: {
      pregunta: 'Un Dockerfile tiene tres FROM. ¿Qué contiene la imagen que entregas?',
      opciones: ['Las tres etapas juntas', 'La primera etapa', 'La última, con lo que hayas copiado a ella'],
      correcta: 2,
      porque: [
        'Cada FROM empieza de cero. No se acumulan.',
        'La primera suele ser la de construir.',
        'Eso es. Las otras solo ayudan a prepararla.',
      ],
    },
    guiado: {
      enunciado: 'Completa este Dockerfile: construye una guía con Python en la etapa **libro** y entrégala con un servidor web Caddy.',
      codigo: `FROM python:3.13-slim ___ libro
WORKDIR /guia
COPY . .
RUN pip install mkdocs && mkdocs build

___ caddy:2-alpine
COPY ___=libro /guia/site /usr/share/caddy`,
      huecos: [
        { ok: ['AS', 'as'], pista: 'La palabra que le pone nombre a la etapa.' },
        { ok: ['FROM', 'from'], pista: 'Empieza una etapa nueva.' },
        { ok: ['--from'], pista: 'Dice de qué etapa se copia.' },
      ],
    },
  },
};
