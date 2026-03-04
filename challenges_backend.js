// Ruta de backend y APIs, sin frameworks: construyes a mano lo que Spring, FastAPI o Express hacen por ti.
// Así, cuando uses un framework, sabes qué hay debajo. Se ejecuta de verdad con Python (ver tests_backend.js).

const track = { id: 'backend', name: 'Backend y APIs', lang: 'python', color: '#60A5FA', blurb: 'HTTP, validación, paginación, límites y SQL seguro.' };

const challenges = [
  {
    id: 'bk-1', track: 'backend', level: 1, lesson: 'l-http', title: 'Códigos de estado HTTP',
    brief: `Cada respuesta HTTP trae un código. Escribe **clasificar_respuesta(codigo)** que devuelva la familia como texto:\n- 100 a 199 → "informativa"\n- 200 a 299 → "exitosa"\n- 300 a 399 → "redireccion"\n- 400 a 499 → "error_cliente"\n- 500 a 599 → "error_servidor"\n\nCualquier otro valor (por ejemplo 99, 600 o un texto) lanza **ValueError**.\n\nEntender estas familias te dice de quién es la culpa: 4xx es de quien llama, 5xx es tuya.`,
    starter: `def clasificar_respuesta(codigo):\n    # tu código aquí\n    pass\n`,
    solution: `def clasificar_respuesta(codigo):\n    if not isinstance(codigo, int) or isinstance(codigo, bool):\n        raise ValueError("el código debe ser un entero")\n    if 100 <= codigo < 200:\n        return "informativa"\n    if 200 <= codigo < 300:\n        return "exitosa"\n    if 300 <= codigo < 400:\n        return "redireccion"\n    if 400 <= codigo < 500:\n        return "error_cliente"\n    if 500 <= codigo < 600:\n        return "error_servidor"\n    raise ValueError(f"código HTTP inválido: {codigo}")\n`,
    checks: [
      [/def\s+clasificar_respuesta\s*\(\s*\w+\s*\)/, 'Función clasificar_respuesta', 'Define def clasificar_respuesta(codigo):'],
      [/"informativa"[\s\S]*"exitosa"[\s\S]*"redireccion"[\s\S]*"error_cliente"[\s\S]*"error_servidor"/, 'Las cinco familias', 'Devuelve exactamente: informativa, exitosa, redireccion, error_cliente, error_servidor.', 2],
      [/raise\s+ValueError/, 'Lanzas ValueError con códigos inválidos', 'Fuera de 100-599 (o si no es entero) lanza ValueError.', 2],
      [/<=?\s*\w+\s*<|\w+\s*\/\/\s*100|range\s*\(/, 'Usas rangos', 'Usa rangos (400 <= codigo < 500) o codigo // 100.'],
    ],
    hints: ['codigo // 100 da la centena: 404 // 100 es 4.', 'Valida el tipo primero: "404" (texto) no es un código.', 'En Python, True es un entero; ¿debería aceptarse como código?'],
    learn: ['Qué significan 2xx, 3xx, 4xx y 5xx', 'Los códigos más comunes: 200, 201, 204, 400, 401, 403, 404, 409, 500', 'Quién tiene la culpa: cliente (4xx) o servidor (5xx)'],
    search: ['developer.mozilla.org: HTTP response status codes', '"http status codes cheat sheet"'],
  },
  {
    id: 'bk-2', track: 'backend', level: 1, lesson: 'l-http', title: 'Leer una petición HTTP',
    brief: `Una petición HTTP empieza con una línea como:\n\n**GET /usuarios/42?activo=true&pagina=2 HTTP/1.1**\n\nEscribe **parsear_peticion(linea)** que devuelva un diccionario:\n{"metodo": "GET", "ruta": "/usuarios/42", "query": {"activo": "true", "pagina": "2"}}\n\nSi no hay query, "query" es {}. El método se devuelve en mayúsculas. Si la línea no tiene exactamente tres partes (método, destino, versión) lanza **ValueError**.\n\nMira qué es cada pieza: así sabrás dónde se pone cada dato cuando diseñes una API.`,
    starter: `def parsear_peticion(linea):\n    # tu código aquí\n    pass\n`,
    solution: `def parsear_peticion(linea):\n    partes = linea.strip().split()\n    if len(partes) != 3:\n        raise ValueError("línea de petición inválida")\n    metodo, destino, _version = partes\n    ruta, _, texto_query = destino.partition("?")\n    query = {}\n    for par in texto_query.split("&"):\n        if not par:\n            continue\n        clave, _, valor = par.partition("=")\n        query[clave] = valor\n    return {"metodo": metodo.upper(), "ruta": ruta, "query": query}\n`,
    checks: [
      [/def\s+parsear_peticion\s*\(\s*\w+\s*\)/, 'Función parsear_peticion', 'Define def parsear_peticion(linea):'],
      [/\.split\s*\(|\.partition\s*\(/, 'Divides la línea en partes', 'Usa split() para separar método, destino y versión.', 2],
      [/"\?"|'\?'/, 'Separas la ruta de la query por "?"', 'La query empieza después del "?".', 2],
      [/"&"|'&'/, 'Separas los parámetros por "&"', 'Cada parámetro de la query se separa con "&".'],
      [/raise\s+ValueError/, 'Lanzas ValueError si es inválida', 'Si no hay tres partes, lanza ValueError.'],
      [/\.upper\s*\(/, 'Método en mayúsculas', 'Normaliza el método con .upper().'],
    ],
    hints: ['split() sin argumentos separa por espacios en blanco.', 'destino.partition("?") devuelve (ruta, "?", query).', 'Para cada "clave=valor" usa partition("=") y cuida los pares vacíos.'],
    learn: ['Anatomía de una petición: método, ruta, query, versión, headers, body', 'Diferencia entre path param (/usuarios/42) y query param (?pagina=2)', 'Por qué hay que validar todo lo que llega de fuera'],
    search: ['developer.mozilla.org: HTTP messages', '"http request line format"'],
  },
  {
    id: 'bk-3', track: 'backend', level: 2, lesson: 'l-capas', title: 'Validar datos de entrada',
    brief: `Nunca confíes en lo que manda el cliente. Escribe **validar_usuario(datos)** que reciba un diccionario y devuelva un diccionario de **errores** {campo: mensaje}. Si todo es válido devuelve {}.\n\nReglas:\n- **nombre**: texto no vacío (los espacios solos no cuentan).\n- **email**: texto con exactamente una "@" y al menos un "." después de la "@".\n- **edad**: entero entre 0 y 130 (un True/False no es una edad).\n\nUn campo ausente es un error de ese campo. Reporta **todos** los errores a la vez, no solo el primero: a quien consume tu API le ahorras idas y vueltas.`,
    starter: `def validar_usuario(datos):\n    # tu código aquí\n    pass\n`,
    solution: `def validar_usuario(datos):\n    errores = {}\n    nombre = datos.get("nombre")\n    if not isinstance(nombre, str) or not nombre.strip():\n        errores["nombre"] = "obligatorio, texto no vacío"\n    email = datos.get("email")\n    if not isinstance(email, str) or email.count("@") != 1 or "." not in email.split("@")[1]:\n        errores["email"] = "email inválido"\n    edad = datos.get("edad")\n    if not isinstance(edad, int) or isinstance(edad, bool) or not 0 <= edad <= 130:\n        errores["edad"] = "debe ser un entero entre 0 y 130"\n    return errores\n`,
    checks: [
      [/def\s+validar_usuario\s*\(\s*\w+\s*\)/, 'Función validar_usuario', 'Define def validar_usuario(datos):'],
      [/errores\s*=\s*\{\s*\}|errores\s*=\s*dict\s*\(\s*\)/, 'Acumulas errores en un dict', 'Crea errores = {} y añade un campo por cada problema.', 2],
      [/isinstance\s*\(/, 'Compruebas tipos', 'Valida el tipo con isinstance antes de usar el valor.', 2],
      [/\.strip\s*\(/, 'Ignoras espacios en el nombre', 'Un nombre de solo espacios no es válido: usa .strip().'],
      [/bool/, 'Excluyes los booleanos de la edad', 'En Python True es int: excluye bool para la edad.', 2],
      [/@/, 'Revisas la arroba del email', 'Comprueba la "@" del email.'],
    ],
    hints: ['Primero comprueba el tipo, luego el valor; si no, "a" < 5 revienta.', 'datos.get("campo") devuelve None si falta.', 'No hagas return en el primer error: acumula todos.'],
    learn: ['Validación en el borde del sistema', 'Diferencia entre 400 (petición mal formada) y 422 (datos inválidos)', 'Mensajes de error útiles para el consumidor de la API'],
    search: ['OWASP Input Validation Cheat Sheet', '"api validation best practices"'],
  },
  {
    id: 'bk-4', track: 'backend', level: 2, lesson: 'l-rest', title: 'Paginación',
    brief: `Una API nunca devuelve un millón de filas de golpe. Escribe **paginar(items, pagina=1, por_pagina=10)** que devuelva un diccionario:\n{"datos": [...], "pagina": 2, "por_pagina": 10, "total": 25, "total_paginas": 3, "hay_siguiente": True}\n\n- Las páginas empiezan en **1**.\n- total_paginas es el redondeo hacia arriba (25 elementos y 10 por página son 3 páginas; 0 elementos son 0 páginas).\n- Una página más allá del final devuelve "datos": [] (no es un error).\n- Si pagina < 1, o por_pagina < 1 o > 100, lanza **ValueError**.`,
    starter: `def paginar(items, pagina=1, por_pagina=10):\n    # tu código aquí\n    pass\n`,
    solution: `def paginar(items, pagina=1, por_pagina=10):\n    if pagina < 1:\n        raise ValueError("pagina debe ser >= 1")\n    if not 1 <= por_pagina <= 100:\n        raise ValueError("por_pagina debe estar entre 1 y 100")\n    total = len(items)\n    total_paginas = -(-total // por_pagina)\n    inicio = (pagina - 1) * por_pagina\n    return {\n        "datos": items[inicio:inicio + por_pagina],\n        "pagina": pagina,\n        "por_pagina": por_pagina,\n        "total": total,\n        "total_paginas": total_paginas,\n        "hay_siguiente": pagina < total_paginas,\n    }\n`,
    checks: [
      [/def\s+paginar\s*\(/, 'Función paginar', 'Define def paginar(items, pagina=1, por_pagina=10):'],
      [/\(\s*\w+\s*-\s*1\s*\)\s*\*\s*\w+/, 'Calculas el inicio: (pagina - 1) * por_pagina', 'El índice inicial es (pagina - 1) * por_pagina.', 3],
      [/\[\s*\w+\s*:\s*\w+\s*\+\s*\w+\s*\]|\[\s*\w+\s*:\s*\w+\s*\]/, 'Cortas con slicing', 'Usa items[inicio:inicio + por_pagina].', 2],
      [/ceil|-\s*\(\s*-|\+\s*\w+\s*-\s*1\s*\)\s*\/\//, 'Redondeas hacia arriba', 'total_paginas: math.ceil(total / por_pagina) o -(-total // por_pagina).', 2],
      [/raise\s+ValueError/, 'Validas los parámetros', 'Lanza ValueError con pagina o por_pagina inválidos.'],
      [/hay_siguiente/, 'Incluyes hay_siguiente', 'Añade "hay_siguiente": pagina < total_paginas.'],
    ],
    hints: ['Página 1 empieza en el índice 0, página 2 en por_pagina, etc.', 'El slicing de Python no falla si te pasas del final: devuelve [].', 'math.ceil(25 / 10) es 3.'],
    learn: ['Paginación por offset y sus límites con tablas grandes', 'Paginación por cursor (keyset) para grandes volúmenes', 'Poner un máximo al tamaño de página para proteger tu servidor'],
    search: ['"offset vs cursor pagination"', '"api pagination best practices"'],
  },
];

module.exports = { track, challenges };
