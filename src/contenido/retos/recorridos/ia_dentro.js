// El recorrido "Mira → Entiende → Practica guiado" de IA por dentro (ai-12 a ai-18).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.

module.exports = {
  'ai-12': {
    corto: 'Mezclar dos buscadores',
    min: 9,
    ejemplos: ['fusionar([["a", "b"], ["b", "c"]])', 'fusionar([["z", "a"], ["a", "z"]])'],
    video: [
      {
        titulo: 'La idea: dos personas buscando el mismo libro',
        codigo: `pregunta: "error E-40 al devolver un pedido"

busca por palabras     → encuentra "E-40"
busca por significado  → encuentra "reembolsos"

mezclar las dos        → encuentra ambas cosas`,
        subtitulos: [
          'RAG es buscar primero en tus documentos y contestar después.',
          'Buscar por palabras acierta con códigos. Buscar por significado acierta con sinónimos.',
          'Cada una falla donde la otra acierta. Por eso se usan juntas.',
        ],
      },
      {
        titulo: 'Se suman puestos, no notas',
        codigo: `# Dos jurados con escalas distintas
jurado_1 = {"Luz": 9.1, "Teo": 8.7}    # de 0 a 10
jurado_2 = {"Teo": 87, "Luz": 80}      # de 0 a 100

# Mejor mirar el puesto de cada uno
1 / (60 + 1)   # primero: 0.01639
1 / (60 + 2)   # segundo: 0.01613`,
        subtitulos: [
          'Las notas de dos buscadores no se pueden sumar: cada uno usa su escala.',
          'El puesto sí se puede comparar: primero es primero en las dos listas.',
          'El 60 hace que ser primero ayude un poco, sin decidirlo todo.',
        ],
      },
      {
        titulo: 'Contar puestos y ordenar',
        codigo: `for puesto, nombre in enumerate(["Luz", "Teo"], start=1):
    print(puesto, nombre)      # 1 Luz, 2 Teo

votos = {"Teo": 5, "Ana": 5, "Luz": 9}
sorted(votos, key=lambda n: (-votos[n], n))
# ['Luz', 'Ana', 'Teo']`,
        subtitulos: [
          'enumerate con start=1 te da el puesto empezando en 1.',
          'La clave puede ser una pareja: primero los puntos y después el nombre.',
          'El signo menos pone arriba a quien tiene más. El nombre rompe los empates.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: el primer puesto es el 0
for puesto, nombre in enumerate(lista):

# Mal: pisa los puntos de la otra lista
puntos[nombre] = 1 / (60 + puesto)

# Bien: suma a lo que ya tenía
puntos[nombre] = puntos.get(nombre, 0) + valor`,
        subtitulos: [
          'El error más común: guardar en vez de sumar.',
          'Entonces solo cuenta la última lista, y mezclar no sirve de nada.',
          'get(nombre, 0) da 0 la primera vez y lo que llevaba las demás.',
        ],
      },
    ],
    traza: {
      codigo: `carreras = [["Luz", "Teo"], ["Teo", "Ana"]]
puntos = {}
for carrera in carreras:
    for puesto, nombre in enumerate(carrera, start=1):
        puntos[nombre] = puntos.get(nombre, 0) + 10 / puesto
print(puntos)
print(sorted(puntos, key=lambda n: -puntos[n]))`,
      notas: {
        1: 'Dos carreras, cada una con su orden de llegada.',
        2: 'Nadie tiene puntos todavía.',
        3: 'Coge una carrera.',
        4: 'Saca el puesto, desde 1, y quién llegó.',
        5: 'Suma a lo que ya tenía. El primero gana 10 y el segundo 5.',
        6: 'Teo corrió dos veces y ha sumado las dos.',
        7: 'Ordena por puntos, de más a menos.',
        fin: 'Teo gana por aparecer en las dos.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuántos puntos tiene Teo?',
      expr: 'puntos["Teo"]',
      opciones: ['5.0', '10.0', '15.0'],
      correcta: 2,
      porque: [
        'Esos son solo los de la primera carrera.',
        'Esos son solo los de la segunda. Faltan los que ya tenía.',
        'Eso es: 5 de la primera más 10 de la segunda.',
      ],
    },
    guiado: {
      enunciado: 'Completa **clasificar(jornadas)**: cada jornada da 3 puntos entre el puesto.',
      codigo: `def clasificar(jornadas):
    puntos = {}
    for jornada in jornadas:
        for puesto, equipo in enumerate(jornada, start=___):
            puntos[equipo] = puntos.get(equipo, ___) + 3 / puesto
    return sorted(puntos, key=lambda e: (___puntos[e], e))`,
      huecos: [
        { ok: ['1'], pista: 'El primer puesto no es el cero.' },
        { ok: ['0', '0.0'], pista: 'Lo que tiene un equipo que aún no ha jugado.' },
        { ok: ['-'], pista: 'Un signo que pone arriba a quien tiene más.' },
      ],
      comprueba: 'clasificar([["rojo", "azul"], ["azul", "verde"]]) == ["azul", "rojo", "verde"]',
    },
  },

  'ai-13': {
    corto: 'Contestar con fuentes',
    min: 9,
    ejemplos: [
      'preparar_prompt("¿Cuánto tarda?", [{"fuente": "envios.md", "texto": "Tarda 2 días.", "nota": 0.8}])',
      'preparar_prompt("¿Cuánto tarda?", [{"fuente": "envios.md", "texto": "Tarda 2 días.", "nota": 0.1}])',
    ],
    video: [
      {
        titulo: 'La idea: un examen con el libro abierto',
        codigo: `sin fuentes:  "Creo que son 15 días"      ← lo inventa

con fuentes:  [1] normas.md: Tienes 30 días.
              "Tienes 30 días [1]"        ← lo puedes revisar`,
        subtitulos: [
          'Un modelo contesta de memoria, y a veces inventa.',
          'Si le das las páginas buenas, contesta leyendo.',
          'Con el número de la fuente, cualquiera puede comprobarlo.',
        ],
      },
      {
        titulo: 'Quedarse con lo mejor',
        codigo: `pelis = [{"titulo": "Coco", "nota": 9}, {"titulo": "Cats", "nota": 3}]

buenas = [p for p in pelis if p["nota"] >= 5]
buenas = sorted(buenas, key=lambda p: p["nota"], reverse=True)
buenas[:2]        # las dos primeras`,
        subtitulos: [
          'Primero filtra: fuera lo que no llega al mínimo.',
          'Después ordena. reverse=True pone primero la nota más alta.',
          'Al final recorta. Si recortas antes de ordenar, puedes tirar la mejor.',
        ],
      },
      {
        titulo: 'Escribir líneas y unirlas',
        codigo: `lineas = ["Compra:"]
for numero, cosa in enumerate(["pan", "té"], start=1):
    lineas.append(f"({numero}) {cosa}")
print("\\n".join(lineas))
# Compra:
# (1) pan
# (2) té`,
        subtitulos: [
          'Guarda cada línea en una lista. Es más claro que ir pegando textos.',
          'join las une con un salto de línea entre cada una.',
          'Los números los pones tú, para que la respuesta pueda citarlos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: no hay fuentes buenas y preguntas igual
Fuentes: (nada)
Pregunta: ¿Enviáis a Marte?
→ "Sí, en 5 días"       ← inventado

# Bien: sin fuentes, no llames al modelo
return None`,
        subtitulos: [
          'El error más común: llamar al modelo aunque no hayas encontrado nada.',
          'El modelo intenta ayudar y rellena el hueco.',
          'Un "no lo encuentro" honesto vale más, y no cuesta dinero.',
        ],
      },
    ],
    traza: {
      codigo: `hoteles = [("Sol", 6), ("Mar", 9), ("Ruina", 2)]
buenos = [h for h in hoteles if h[1] >= 5]
buenos = sorted(buenos, key=lambda h: h[1], reverse=True)
lineas = ["Te recomiendo:"]
for numero, (nombre, nota) in enumerate(buenos, start=1):
    lineas.append(f"{numero}. {nombre} ({nota})")
print("\\n".join(lineas))`,
      notas: {
        1: 'Tres hoteles con su nota.',
        2: 'Ruina no llega a 5 y se queda fuera.',
        3: 'Ordena de mejor a peor.',
        4: 'La primera línea del texto.',
        5: 'Coge cada hotel con su número.',
        6: 'Añade una línea.',
        7: 'Une todo con saltos de línea.',
        fin: 'Mar va primero porque tiene mejor nota.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuántas líneas hay en la lista lineas?',
      expr: 'len(lineas)',
      opciones: ['2', '3', '4'],
      correcta: 1,
      porque: [
        'Falta contar la primera línea, "Te recomiendo:".',
        'Eso es: el título y los dos hoteles que pasan.',
        'Ruina se quedó fuera al filtrar.',
      ],
    },
    guiado: {
      enunciado: 'Completa **menu(platos, minimo)**: los platos buenos, numerados, o None si no hay.',
      codigo: `def menu(platos, minimo):
    ricos = [p for p in platos if p["puntos"] ___ minimo]
    ricos = sorted(ricos, key=lambda p: p["puntos"], reverse=___)
    if not ricos:
        return ___
    return "\\n".join(f"{n}) {p['plato']}" for n, p in enumerate(ricos, start=1))`,
      huecos: [
        { ok: ['>='], pista: 'Igual al mínimo también vale.' },
        { ok: ['True'], pista: 'Queremos el mejor arriba.' },
        { ok: ['None'], pista: 'La forma de decir "nada" en Python.' },
      ],
      comprueba: 'menu([{"plato": "sopa", "puntos": 5}, {"plato": "arroz", "puntos": 8}], 5) == "1) arroz\\n2) sopa" and menu([], 5) is None',
    },
  },

  'ai-14': {
    corto: 'Cargar solo lo que se usa',
    min: 8,
    ejemplos: [
      'armar_contexto({"facturas": {"descripcion": "Revisa facturas.", "cuerpo": "1. Suma las líneas."}}, [])',
      'armar_contexto({"facturas": {"descripcion": "Revisa facturas.", "cuerpo": "1. Suma las líneas."}}, ["facturas"])',
    ],
    video: [
      {
        titulo: 'La idea: el índice y el capítulo',
        codigo: `mesa del modelo (sitio limitado)
┌──────────────────────────────┐
│ índice: 50 guías, 50 líneas  │  siempre
│ capítulo: "revisar facturas" │  solo hoy
└──────────────────────────────┘
estantería: las otras 49 guías, cerradas`,
        subtitulos: [
          'El modelo trabaja en una mesa con sitio limitado: su contexto.',
          'Si pones todas las guías abiertas, no queda sitio y se distrae.',
          'Enseña el índice siempre. Abre una guía solo cuando haga falta.',
        ],
      },
      {
        titulo: 'Recorrer un diccionario',
        codigo: `recetas = {
    "tortilla": {"resumen": "Con huevo.", "pasos": "1. Bate."},
    "gazpacho": {"resumen": "Frío.", "pasos": "1. Tritura."},
}
for nombre, receta in recetas.items():
    print(nombre, receta["resumen"])`,
        subtitulos: [
          'items() te da el nombre y sus datos en cada vuelta.',
          'Aquí solo se enseña el resumen. Los pasos no aparecen.',
          'Un diccionario respeta el orden en que metiste las cosas.',
        ],
      },
      {
        titulo: 'Saltar lo que no toca',
        codigo: `vistos = set()
for color in ["rojo", "azul", "rojo"]:
    if color in vistos:
        continue          # pasa al siguiente
    vistos.add(color)
    print(color)          # rojo, azul`,
        subtitulos: [
          'Un set guarda cosas sin repetir y responde rápido a "¿ya está?".',
          'continue salta al siguiente elemento sin hacer el resto.',
          'Sirve igual para saltar algo repetido o algo que no existe.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Mal:   "Ayuda con facturas"

Bien:  "Comprueba el total de una factura en PDF.
        Úsala cuando pidan revisar una factura."`,
        subtitulos: [
          'El error más común: una descripción que no dice cuándo usarla.',
          'El modelo decide solo con esa línea. Si es vaga, no abre la guía.',
          'Di qué hace y en qué momento sirve.',
        ],
      },
    ],
    traza: {
      codigo: `libros = {"Momo": "El tiempo.", "Dune": "La arena."}
pedidos = ["Dune", "Nada", "Dune"]
prestados = set()
for titulo in pedidos:
    if titulo not in libros or titulo in prestados:
        continue
    prestados.add(titulo)
    print(titulo, "-", libros[titulo])`,
      notas: {
        1: 'La biblioteca: título y contenido.',
        2: 'Lo que piden. Uno no existe y otro está repetido.',
        3: 'Aún no se ha prestado nada.',
        4: 'Coge un pedido.',
        5: '¿No existe, o ya salió?',
        6: 'Entonces, al siguiente.',
        7: 'Apunta que ya ha salido.',
        8: 'Enseña el libro.',
        fin: 'De tres pedidos, solo sale un libro.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuántos libros hay en prestados?',
      expr: 'len(prestados)',
      opciones: ['1', '2', '3'],
      correcta: 0,
      porque: [
        'Eso es: "Nada" no existe y el segundo "Dune" se salta.',
        'El segundo "Dune" no cuenta: ya estaba apuntado.',
        'Son tres pedidos, pero dos se saltan.',
      ],
    },
    guiado: {
      enunciado: 'Completa **cartel(obras, hoy)**: primero todas las obras y después el detalle de las de hoy.',
      codigo: `def cartel(obras, hoy):
    lineas = []
    for nombre, obra in obras.___():
        lineas.append(f"* {nombre}")
    for nombre in hoy:
        if nombre not in ___:
            ___
        lineas.append(obras[nombre]["detalle"])
    return "\\n".join(lineas)`,
      huecos: [
        { ok: ['items'], pista: 'Da el nombre y los datos a la vez.' },
        { ok: ['obras'], pista: '¿Dónde miras si la obra existe?' },
        { ok: ['continue'], pista: 'Salta a la siguiente vuelta.' },
      ],
      comprueba: 'cartel({"Hamlet": {"detalle": "A las 20:00"}, "Yerma": {"detalle": "A las 18:00"}}, ["Yerma", "Otra"]) == "* Hamlet\\n* Yerma\\nA las 18:00"',
    },
  },

  'ai-15': {
    corto: 'MCP por dentro',
    min: 12,
    ejemplos: [
      'atender({"jsonrpc": "2.0", "id": 1, "method": "tools/list"}, {"hola": {"descripcion": "Saluda.", "esquema": {"type": "object"}, "funcion": lambda: "¡Hola!"}})',
      'atender({"jsonrpc": "2.0", "id": 2, "method": "tools/call", "params": {"name": "hola"}}, {"hola": {"descripcion": "Saluda.", "esquema": {"type": "object"}, "funcion": lambda: "¡Hola!"}})',
    ],
    video: [
      {
        titulo: 'La idea: un enchufe para todos los agentes',
        codigo: `agente A ─┐                 ┌─ calendario
agente B ─┼── MCP ── servidor ─┼─ facturas
agente C ─┘                 └─ correo

1. "¿Qué herramientas tienes?"   tools/list
2. "Ejecuta esta con estos datos" tools/call`,
        subtitulos: [
          'MCP es un idioma común entre los agentes y las herramientas.',
          'Escribes el servidor una vez y lo usa cualquier agente compatible.',
          'Casi todo se resume en dos mensajes: qué tienes y ejecuta esto.',
        ],
      },
      {
        titulo: 'Pregunta y respuesta con el mismo número',
        codigo: `# llega
{"jsonrpc": "2.0", "id": 7, "method": "hora/ver"}

# sale, si va bien
{"jsonrpc": "2.0", "id": 7, "result": {"hora": "10:30"}}

# sale, si no se entiende
{"jsonrpc": "2.0", "id": 7, "error": {"code": -32601, "message": "..."}}`,
        subtitulos: [
          'El id es como el número de tu turno: la respuesta lo repite.',
          'La respuesta lleva result o error. Nunca los dos.',
          'El código -32601 significa "ese método no existe".',
        ],
      },
      {
        titulo: 'Ejecutar una función por su nombre',
        codigo: `def doblar(n):
    return n * 2

maquinas = {"doblar": doblar}
datos = {"n": 4}

maquinas["doblar"](**datos)    # igual que doblar(n=4) → 8`,
        subtitulos: [
          'En Python puedes guardar funciones en un diccionario.',
          'Los dos asteriscos reparten el diccionario en parámetros con nombre.',
          'Así, un texto que llega por la red acaba en una función tuya. Solo en las de tu lista.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: la herramienta falla y se cae el servidor
# Mal: el modelo solo ve "error"

# Bien: una respuesta normal que explica el fallo
"content": [{"type": "text", "text": "No existe el pedido 99"}],
"isError": True`,
        subtitulos: [
          'El error más común: dejar que una herramienta rota tumbe el servidor.',
          'Si falla, contesta con isError en True y un texto útil.',
          'El modelo lo lee, se corrige y prueba otra cosa.',
        ],
      },
    ],
    traza: {
      codigo: `def dividir(a, b):
    return a / b
botones = {"dividir": dividir}
for datos in [{"a": 6, "b": 2}, {"a": 1, "b": 0}]:
    try:
        texto, fallo = str(botones["dividir"](**datos)), False
    except Exception as e:
        texto, fallo = str(e), True
    print(texto, fallo)`,
      notas: {
        2: 'Divide. Con b igual a 0, Python lanza un error.',
        3: 'Guarda la función en un diccionario, con su nombre.',
        4: 'Dos pedidos: uno bueno y uno imposible.',
        5: 'Intenta ejecutarlo.',
        6: 'Busca la función, reparte los datos y guarda el resultado como texto.',
        7: 'Si falla, viene aquí en vez de romper el programa.',
        8: 'El texto del error y la marca de fallo.',
        9: 'En los dos casos hay algo que contestar.',
        fin: 'El segundo falló, pero el programa siguió.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale fallo?',
      expr: 'fallo',
      opciones: ['False', 'True', 'None'],
      correcta: 1,
      porque: [
        'Eso fue en el primer pedido. El último falló.',
        'Eso es: dividir entre cero falla y except pone True.',
        'fallo siempre recibe True o False.',
      ],
    },
    guiado: {
      enunciado: 'Completa **mostrador(turno, servicios)**: contesta con el mismo número y no se cae si un servicio falla.',
      codigo: `def mostrador(turno, servicios):
    salida = {"numero": turno["numero"]}
    if turno["pide"] not in servicios:
        salida["error"] = "No hacemos eso"
        return ___
    try:
        salida["resultado"] = servicios[turno["pide"]](___turno["datos"])
    ___ Exception as e:
        salida["resultado"] = "Falló: " + str(e)
    return salida`,
      huecos: [
        { ok: ['salida'], pista: 'La respuesta que estás preparando.' },
        { ok: ['**'], pista: 'Lo que reparte un diccionario en parámetros.' },
        { ok: ['except'], pista: 'La pareja de try.' },
      ],
      comprueba: 'mostrador({"numero": 4, "pide": "copia", "datos": {"hojas": 3}}, {"copia": lambda hojas: hojas * 2}) == {"numero": 4, "resultado": 6} and "error" in mostrador({"numero": 5, "pide": "x", "datos": {}}, {}) and mostrador({"numero": 6, "pide": "c", "datos": {}}, {"c": lambda: 1 / 0})["resultado"].startswith("Falló")',
    },
  },

  'ai-16': {
    corto: 'El enrutador',
    min: 8,
    ejemplos: [
      'enrutar("No llega mi pedido", lambda t: " Envio\\n", {"envio": lambda t: "Miro el envío", "humano": lambda t: "Te paso con Ana"})',
      'enrutar("Hola", lambda t: "ni idea", {"envio": lambda t: "Miro el envío", "humano": lambda t: "Te paso con Ana"})',
    ],
    video: [
      {
        titulo: 'La idea: la recepción de un hospital',
        codigo: `            ┌─ "hueso"  ─▶ traumatología
paciente ─▶ │─ "ojos"   ─▶ oftalmología
            └─ ¿dudas?  ─▶ medicina general`,
        subtitulos: [
          'En la recepción no te curan: te mandan a quien sabe.',
          'Un enrutador hace lo mismo con los mensajes: clasifica y reparte.',
          'Cuando hay dudas, existe un sitio al que ir. Nadie se queda en la puerta.',
        ],
      },
      {
        titulo: 'El modelo contesta con texto sucio',
        codigo: `" Hueso\\n".strip()            # 'Hueso'
" Hueso\\n".strip().lower()    # 'hueso'

especialidades = {"hueso", "ojos"}
"hueso" in especialidades            # True
"creo que hueso" in especialidades   # False`,
        subtitulos: [
          'Pides una etiqueta y a veces llega con espacios o mayúsculas.',
          'strip y lower la dejan limpia.',
          'Después comprueba que está en tu lista. El modelo propone; tu lista decide.',
        ],
      },
      {
        titulo: 'Un plan B para cuando falla',
        codigo: `try:
    sitio = preguntar_mapa()
except Exception:
    sitio = "información"

ir_a(sitio)      # fuera del try`,
        subtitulos: [
          'Una llamada a un modelo puede fallar: sin red, sin saldo, sin respuesta.',
          'Con except eliges un destino seguro y sigues.',
          'Dentro de try va solo lo que puede fallar así. Lo demás, fuera.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: todo dentro del try
try:
    sitio = preguntar_mapa()
    cobrar_entrada(sitio)      # si falla, nadie se entera
except Exception:
    sitio = "información"`,
        subtitulos: [
          'El error más común: meter demasiado dentro del try.',
          'Si falla el cobro, parece un problema del mapa y se esconde.',
          'Cuanto más pequeño el try, más fácil encontrar el fallo.',
        ],
      },
    ],
    traza: {
      codigo: `colas = {"pescado": "puesto 2", "fruta": "puesto 5", "info": "entrada"}
destinos = []
for dicho in [" Fruta ", "zapatos", None]:
    try:
        cosa = dicho.strip().lower()
    except Exception:
        cosa = "info"
    if cosa not in colas:
        cosa = "info"
    destinos.append(colas[cosa])
print(destinos)`,
      notas: {
        1: 'Los puestos del mercado. "info" es el destino por defecto.',
        2: 'Aquí se apunta a dónde va cada persona.',
        3: 'Tres respuestas: una sucia, una rara y una vacía.',
        4: 'Limpiar puede fallar.',
        5: 'Quita espacios y mayúsculas. Con None, da error.',
        6: 'Si falla, viene aquí.',
        7: 'Destino seguro.',
        8: '¿Está en la lista de puestos?',
        9: 'Si no está, destino seguro.',
        10: 'Apunta el puesto.',
        11: 'Enseña los tres destinos.',
        fin: 'Una fue a la fruta y las otras dos a información.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿a dónde fue "zapatos"?',
      expr: 'destinos[1]',
      opciones: ['"puesto 2"', '"puesto 5"', '"entrada"'],
      correcta: 2,
      porque: [
        'Ese es el pescado. Nadie lo pidió.',
        'Ahí fue " Fruta ", ya limpia.',
        'Eso es: no está en la lista, así que va al destino por defecto.',
      ],
    },
    guiado: {
      enunciado: 'Completa **sala(dicho, salas)**: devuelve la sala correcta o "vestibulo".',
      codigo: `def sala(dicho, salas):
    try:
        nombre = dicho.___().lower()
    except Exception:
        nombre = ___
    if nombre ___ salas:
        nombre = "vestibulo"
    return nombre`,
      huecos: [
        { ok: ['strip'], pista: 'Quita los espacios de alrededor.' },
        { ok: ['"vestibulo"'], pista: 'El destino seguro, entre comillas.' },
        { ok: ['not in'], pista: 'Dos palabras: "no está en".' },
      ],
      comprueba: 'sala(" Cine ", ["cine"]) == "cine" and sala("bar", ["cine"]) == "vestibulo" and sala(None, ["cine"]) == "vestibulo"',
    },
  },

  'ai-17': {
    corto: '¿Cabe el modelo?',
    min: 7,
    ejemplos: ['memoria_gb(8, 4)', 'memoria_gb(8, 16)', 'mejor_version(8, 12)', 'mejor_version(70, 8)'],
    video: [
      {
        titulo: 'La idea: una maleta y mucha ropa',
        codigo: `modelo "8B" = 8 mil millones de números

cada número con 16 bits  → maleta grande
cada número con  8 bits  → la mitad
cada número con  4 bits  → la cuarta parte`,
        subtitulos: [
          'Un modelo es una lista enorme de números, llamados parámetros.',
          'La B de 8B viene de billion, que en inglés son mil millones.',
          'Guardar cada número con menos bits se llama cuantizar. Ocupa menos y pierde algo de calidad.',
        ],
      },
      {
        titulo: 'De bits a gigas',
        codigo: `# Una canción: 200 segundos a 320 mil bits por segundo
bits = 200 * 320_000
bytes_ = bits / 8          # 8 bits son 1 byte
round(bytes_ / 1_000_000, 1)   # 8.0 megas`,
        subtitulos: [
          'La memoria se mide en bytes, y un byte son 8 bits. Por eso se divide entre 8.',
          'round con un 1 al final deja un solo decimal.',
          'Con un modelo se añade un margen, porque también necesita sitio para trabajar.',
        ],
      },
      {
        titulo: 'Probar de mejor a peor',
        codigo: `def talla(largo_pie):
    for numero in (36, 38, 40):
        if largo_pie <= numero * 0.63:
            return numero      # la primera que sirve
    return None                # ninguna`,
        subtitulos: [
          'Recorre las opciones en el orden que prefieres.',
          'return sale de la función en cuanto encuentra una que sirve.',
          'Si el bucle termina sin encontrar nada, devuelve None.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `for numero in (36, 38, 40):
    if cabe(numero):
        return numero
    return None      # Mal: sale en la primera vuelta`,
        subtitulos: [
          'El error más común: poner return None dentro del bucle.',
          'Entonces solo prueba la primera opción y se rinde.',
          'Ese return va fuera, alineado con el for.',
        ],
      },
    ],
    traza: {
      codigo: `fotos = 500
libre = 1.5
elegida = None
for megas in (8, 4, 2):
    gigas = round(fotos * megas / 1000, 1)
    print(megas, gigas)
    if gigas <= libre:
        elegida = megas
        break
print(elegida)`,
      notas: {
        1: 'Quieres guardar 500 fotos.',
        2: 'Te quedan 1.5 gigas.',
        3: 'Todavía no has elegido calidad.',
        4: 'Prueba de la mejor calidad a la peor.',
        5: 'Calcula cuánto ocuparían todas.',
        6: 'Enseña la calidad y lo que ocupa.',
        7: '¿Cabe en lo que queda libre?',
        8: 'Cabe: apunta esta calidad.',
        9: 'Deja de buscar.',
        10: 'Enseña la elegida.',
        fin: 'Con 8 y con 4 no caben. Con 2, sí.',
      },
    },
    quiz: {
      pregunta: 'Si tuvieras 2 gigas libres, ¿cabrían las fotos de 4 megas?',
      expr: 'round(fotos * 4 / 1000, 1) <= 2',
      opciones: ['True', 'False', 'None'],
      correcta: 0,
      porque: [
        'Eso es: ocupan 2.0 gigas justos, y "menor o igual" acepta el caso justo.',
        'Con <= el caso justo también vale.',
        'Una comparación siempre da True o False.',
      ],
    },
    guiado: {
      enunciado: 'Completa **mejor_video(minutos, gigas)**: la mejor calidad que cabe, o None.',
      codigo: `def mejor_video(minutos, gigas):
    for megas_minuto in (100, 50, 20):
        ocupa = round(minutos * megas_minuto / 1000, ___)
        if ocupa ___ gigas:
            return megas_minuto
    return ___`,
      huecos: [
        { ok: ['1'], pista: 'Cuántos decimales quieres dejar.' },
        { ok: ['<='], pista: 'Si cabe justo, también vale.' },
        { ok: ['None'], pista: 'Ninguna calidad cabe.' },
      ],
      comprueba: 'mejor_video(60, 6) == 100 and mejor_video(60, 3.5) == 50 and mejor_video(600, 1) is None',
    },
  },

  'ai-18': {
    corto: 'Medir un buscador',
    min: 8,
    ejemplos: [
      'medir([{"pregunta": "plazo", "esperado": "devoluciones.md"}], lambda p: ["envios.md", "devoluciones.md"])',
      'medir([{"pregunta": "plazo", "esperado": "devoluciones.md"}], lambda p: ["envios.md", "devoluciones.md"], k=1)',
    ],
    video: [
      {
        titulo: 'La idea: un examen que se repite',
        codigo: `lunes:   18 de 20 bien   → 0.9
cambias una frase del prompt
martes:  13 de 20 bien   → 0.65   ← lo has empeorado`,
        subtitulos: [
          'Probar tres preguntas a mano no te dice si algo ha empeorado.',
          'Una eval es un examen con casos fijos. Lo pasas después de cada cambio.',
          'Si la nota baja, lo sabes antes que tus clientes.',
        ],
      },
      {
        titulo: '¿Está entre los primeros?',
        codigo: `llegada = ["Ana", "Leo", "Sol", "Teo"]

llegada[:3]              # los 3 primeros: el podio
"Sol" in llegada[:3]     # True
"Teo" in llegada[:3]     # False
["Ana"][:3]              # ['Ana'], no da error`,
        subtitulos: [
          'Con dos puntos y un número coges los primeros de una lista.',
          'Al modelo solo le llegan esos pocos trozos. Lo demás no cuenta.',
          'Si hay menos, no pasa nada: coge los que haya.',
        ],
      },
      {
        titulo: 'Contar aciertos y apuntar fallos',
        codigo: `aciertos, repasar = 0, []
for palabra, dicho in [("gato", "cat"), ("perro", "dot")]:
    if ingles[palabra] == dicho:
        aciertos += 1
    else:
        repasar.append(palabra)

round(aciertos / 2, 2)      # 0.5`,
        subtitulos: [
          'Un número te dice cómo vas. La lista de fallos te dice qué arreglar.',
          'Aciertos entre total da un número de 0 a 1.',
          'Guarda siempre las dos cosas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: con una lista vacía, esto falla
nota = aciertos / len(preguntas)     # ZeroDivisionError

# Mal: un caso roto detiene el examen entero

# Bien: mira si hay casos, y cuenta el roto como fallo`,
        subtitulos: [
          'El error más común: olvidar los casos raros del propio examen.',
          'Sin preguntas no hay división posible. Compruébalo lo primero.',
          'Si una pregunta rompe el buscador, apúntala como fallo y sigue.',
        ],
      },
    ],
    traza: {
      codigo: `podios = {"100m": ["Ana", "Leo", "Sol"], "200m": ["Leo", "Teo", "Ana"]}
apuestas = [("100m", "Leo"), ("200m", "Ana")]
bien, mal = 0, []
for carrera, nombre in apuestas:
    if nombre in podios[carrera][:2]:
        bien += 1
    else:
        mal.append(carrera)
print(round(bien / len(apuestas), 2), mal)`,
      notas: {
        1: 'El orden de llegada de dos carreras.',
        2: 'Quién crees que queda entre los dos primeros.',
        3: 'Ningún acierto y ningún fallo todavía.',
        4: 'Coge una apuesta.',
        5: 'Mira solo los dos primeros.',
        6: 'Acierto: suma uno.',
        7: 'Si no está entre los dos primeros...',
        8: '...apunta en qué carrera fallaste.',
        9: 'La nota y la lista de fallos.',
        fin: 'Ana fue tercera en 200m, y solo cuentan los dos primeros.',
      },
    },
    quiz: {
      pregunta: 'Si contaran los tres primeros, ¿habría acertado Ana en 200m?',
      expr: '"Ana" in podios["200m"][:3]',
      opciones: ['False', 'None', 'True'],
      correcta: 2,
      porque: [
        'Quedó tercera, y con [:3] el tercero entra.',
        'in siempre responde True o False.',
        'Eso es: al mirar más resultados, aciertas más. Pero también llega más ruido.',
      ],
    },
    guiado: {
      enunciado: 'Completa **aprobados(notas, minimo)**: la parte que aprueba y los nombres que no.',
      codigo: `def aprobados(notas, minimo):
    if not notas:
        return ___, []
    bien, repiten = 0, []
    for nombre, nota in notas:
        if nota >= minimo:
            bien ___ 1
        else:
            repiten.append(nombre)
    return round(bien / ___(notas), 2), repiten`,
      huecos: [
        { ok: ['0.0', '0'], pista: 'Sin notas, no aprueba nadie.' },
        { ok: ['+='], pista: 'Suma uno a lo que ya había.' },
        { ok: ['len'], pista: 'Cuenta cuántos hay en total.' },
      ],
      comprueba: 'aprobados([("Ana", 8), ("Leo", 3), ("Sol", 6)], 5) == (0.67, ["Leo"]) and aprobados([], 5) == (0.0, [])',
    },
  },
};
