// Ingeniería de Software, módulo 5: bases de datos y redes. Una ruta de la Parte 6.
// Todo se corrige ejecutándolo (pruebas/tests_basesredes.js): siete retos en Python y uno en SQL.

const tracks = [{
  id: 'basesredes', part: 6, name: 'Bases de datos y redes', lang: 'python', color: '#38BDF8',
  blurb: 'Modelo entidad-relación, tablas, normalización, direcciones IP, DNS, TCP y el viaje de una petición. El quinto módulo de Ingeniería de Software.',
  levels: { 1: 'Del modelo a las tablas', 2: 'Por dentro de la red', 3: 'La petición', 4: 'Mini parcial' },
}];

const reto = (id, level, title, resto) => ({ id, track: 'basesredes', level, title, ...resto });

const challenges = [
  reto('br-1', 1, '¿Uno o muchos?', {
    brief: `Tienes una lista de parejas **(izquierda, derecha)**: qué dueño tiene qué mascota, qué estudiante cursa qué materia. Averigua qué relación muestran.

- **cardinalidad(parejas)**: devuelve **"1:1"**, **"1:N"**, **"N:1"** o **"N:M"**. En "1:N", alguien de la izquierda tiene varias parejas y nadie de la derecha tiene más de una. "N:1" es al revés. La lista tiene al menos una pareja. Una pareja **repetida** cuenta una sola vez.
- **sin_pareja(personas, parejas)**: los de la lista **personas** que no aparecen a la **izquierda** de ninguna pareja, en el mismo orden.
- **cabe(tipo, parejas, nueva)**: ¿se puede añadir la pareja **nueva** sin romper la regla **tipo**? True o False. La lista puede estar vacía. Las parejas que ya hay cumplen la regla. Si la pareja nueva **ya estaba**, cabe.

~~~
cardinalidad([("Ana", "Luna"), ("Ana", "Max"), ("Beto", "Coco")])  → "1:N"
sin_pareja(["Ana", "Beto", "Eva"], [("Ana", "Luna")])              → ["Beto", "Eva"]
cabe("1:N", [("Ana", "Luna")], ("Ana", "Max"))                     → True
cabe("1:N", [("Ana", "Luna")], ("Beto", "Luna"))                   → False
~~~

En **cabe**, la regla es un máximo: con "N:M" cabe todo y con "1:1", cada uno tiene una pareja como mucho.`,
    starter: `def cardinalidad(parejas):
    pass


def sin_pareja(personas, parejas):
    pass


def cabe(tipo, parejas, nueva):
    pass
`,
    solution: `def cardinalidad(parejas):
    distintas = set(parejas)
    izquierdas = {a for a, _ in distintas}
    derechas = {b for _, b in distintas}
    varias_a_la_derecha = len(distintas) > len(izquierdas)
    varias_a_la_izquierda = len(distintas) > len(derechas)
    if varias_a_la_derecha and varias_a_la_izquierda:
        return "N:M"
    if varias_a_la_derecha:
        return "1:N"
    if varias_a_la_izquierda:
        return "N:1"
    return "1:1"


def sin_pareja(personas, parejas):
    con_pareja = {a for a, _ in parejas}
    return [p for p in personas if p not in con_pareja]


def cabe(tipo, parejas, nueva):
    permite = {"1:1": ["1:1"], "1:N": ["1:1", "1:N"], "N:1": ["1:1", "N:1"], "N:M": ["1:1", "1:N", "N:1", "N:M"]}
    return cardinalidad(parejas + [nueva]) in permite[tipo]
`,
    checks: [
      [/def\s+cardinalidad(?:(?!\ndef\s)[\s\S])*?(?:\bset\s*\(|\{[^}:]*\bfor\b|\bnot\s+in\b|fromkeys|!=)/, 'Las parejas repetidas cuentan una vez', 'distintas = set(parejas)', 2],
      [/["']N:M["']/, 'Contemplas muchos con muchos', 'Si los dos lados se repiten, es "N:M".', 2],
      [/def\s+cabe[\s\S]*(?:cardinalidad\s*\(|\bnueva\b[\s\S]*\bnueva\b)/, 'Pruebas la pareja nueva contra la regla', 'cardinalidad(parejas + [nueva])', 2],
    ],
    hints: [
      'Quita primero las parejas repetidas con set(parejas).',
      'Si hay más parejas distintas que personas distintas a la izquierda, alguien de la izquierda tiene varias.',
      'Haz las dos preguntas por separado, guarda cada respuesta y combínalas al final.',
      'En cabe, calcula la cardinalidad con la pareja nueva puesta. La regla "1:N" también acepta lo que hoy parece "1:1".',
    ],
    learn: ['Cardinalidad', 'Participación opcional', 'Datos frente a reglas'],
    search: ['modelo entidad relación cardinalidad', 'python set comprensión'],
  }),
  reto('br-2', 1, 'Las tablas de una escuela de música', {
    lang: 'sql',
    brief: `Este reto es en **SQL**. Crea las tablas de una escuela de música, con reglas que la base de datos vigile.

- Cada **profesor** tiene un nombre.
- Cada **curso** tiene un título y lo dicta **un** profesor. Un profesor puede dictar varios.
- Cada **alumno** tiene un nombre y un correo. Dos alumnos no pueden tener el mismo correo.
- Un alumno se inscribe en varios cursos y un curso tiene varios alumnos. De cada inscripción se guarda la fecha. Nadie se inscribe **dos veces** en el mismo curso.

Usa exactamente estos nombres:

~~~
profesores:    id, nombre
cursos:        id, titulo, profesor_id
alumnos:       id, nombre, correo
inscripciones: alumno_id, curso_id, fecha
~~~

En las tres primeras, **id** es la clave primaria, de tipo INTEGER. Los textos y las fechas son TEXT. **Ningún dato puede faltar.** Un profesor que tiene cursos no se puede borrar. Escribe solo los CREATE TABLE, sin datos de ejemplo.`,
    starter: `CREATE TABLE profesores (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL
);

-- Sigue con cursos, alumnos e inscripciones
`,
    solution: `CREATE TABLE profesores (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL
);

CREATE TABLE cursos (
  id INTEGER PRIMARY KEY,
  titulo TEXT NOT NULL,
  profesor_id INTEGER NOT NULL REFERENCES profesores(id)
);

CREATE TABLE alumnos (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  correo TEXT NOT NULL UNIQUE
);

CREATE TABLE inscripciones (
  alumno_id INTEGER NOT NULL REFERENCES alumnos(id),
  curso_id INTEGER NOT NULL REFERENCES cursos(id),
  fecha TEXT NOT NULL,
  PRIMARY KEY (alumno_id, curso_id)
);
`,
    checks: [
      [/references\s+\W?profesores/i, 'El curso apunta a su profesor', 'La flecha va en el lado de muchos: una columna con REFERENCES y el nombre de la otra tabla.', 2],
      [/\bunique\b/i, 'El correo no se repite', 'La palabra UNIQUE, detrás del tipo de la columna, prohíbe repetir.', 2],
      [/(?:primary\s+key|unique)\s*\(\s*\W?\w+\W?\s*,\s*\W?\w+\W?\s*\)|unique\s+index[^;]*,/i, 'La pareja alumno y curso es única', 'Una clave primaria con las dos columnas entre paréntesis, en su propia línea al final.', 2],
    ],
    guia: {
      modelo: { titulo: 'Modelo: crear una tabla que apunta a otra', codigo: `CREATE TABLE salas (
  id INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL
);

CREATE TABLE sillas (
  id INTEGER PRIMARY KEY,
  color TEXT NOT NULL,
  sala_id INTEGER NOT NULL REFERENCES salas(id)   -- sin coma: es la última
);` },
      trucos: [
        'Dibuja primero las flechas en papel: cada una es un REFERENCES.',
        'Crea antes las tablas a las que apuntan las flechas.',
        'Una columna por línea: nombre, tipo y reglas.',
      ],
      trampas: [
        'La última línea antes del paréntesis de cierre no lleva coma.',
        'Cada CREATE TABLE termina en punto y coma.',
        'Dos columnas con UNIQUE por separado no es lo mismo que la pareja única.',
      ],
    },
    hints: [
      'La relación profesor y curso es 1:N. La clave foránea va en el lado de muchos: cursos.',
      'REFERENCES otra_tabla(id) crea la clave foránea. Pon también NOT NULL, porque ningún dato puede faltar.',
      'UNIQUE prohíbe repetir un valor en una columna.',
      'En inscripciones, la clave primaria son dos columnas juntas y va al final, en su propia línea: PRIMARY KEY (una, otra).',
    ],
    learn: ['Clave foránea', 'Tabla intermedia', 'Clave primaria compuesta'],
    search: ['sql clave primaria compuesta', 'sqlite foreign key references'],
  }),
  reto('br-3', 1, 'La máquina de normalizar', {
    brief: `Una dependencia es una pareja **(izquierda, derecha)**: una tupla de columnas que decide **una** columna. **(("materia",), "profesor")** se lee "materia decide profesor". La coma de ("materia",) hace falta: así Python sabe que es una tupla.

- **cierre(tengo, deps)**: el **conjunto** (set) de todas las columnas que puedes averiguar si sabes las de **tengo**. Incluye las de tengo.
- **claves(columnas, deps)**: la lista de **todas** las claves candidatas, cada una en un set. El orden de la lista da igual. Hay 7 columnas como mucho.
- **rompen_3fn(columnas, deps)**: la lista de las dependencias que rompen la tercera forma normal, en el mismo orden en que llegan.

Una dependencia **no** la rompe si pasa alguna de estas tres cosas: la derecha ya está en la izquierda, el cierre de la izquierda son todas las columnas, o la derecha forma parte de alguna clave candidata.

~~~
deps = [(("guia",), "cliente"), (("cliente",), "ciudad")]

cierre(["guia"], deps)                         → {"guia", "cliente", "ciudad"}
claves(["guia", "cliente", "ciudad"], deps)    → [{"guia"}]
rompen_3fn(["guia", "cliente", "ciudad"], deps) → [(("cliente",), "ciudad")]
~~~

**itertools.combinations(columnas, 2)** te da todos los grupos de 2 columnas. Ya está importado.`,
    starter: `from itertools import combinations


def cierre(tengo, deps):
    pass


def claves(columnas, deps):
    pass


def rompen_3fn(columnas, deps):
    pass
`,
    solution: `from itertools import combinations


def cierre(tengo, deps):
    sabidas = set(tengo)
    cambio = True
    while cambio:
        cambio = False
        for izquierda, derecha in deps:
            if derecha not in sabidas and set(izquierda) <= sabidas:
                sabidas.add(derecha)
                cambio = True
    return sabidas


def claves(columnas, deps):
    encontradas = []
    for cuantas in range(len(columnas) + 1):
        for grupo in combinations(columnas, cuantas):
            grupo = set(grupo)
            le_sobra_algo = any(clave <= grupo for clave in encontradas)
            if not le_sobra_algo and cierre(grupo, deps) == set(columnas):
                encontradas.append(grupo)
    return encontradas


def rompen_3fn(columnas, deps):
    en_alguna_clave = set().union(*claves(columnas, deps))
    malas = []
    for izquierda, derecha in deps:
        lo_decide_todo = cierre(izquierda, deps) == set(columnas)
        if derecha not in izquierda and not lo_decide_todo and derecha not in en_alguna_clave:
            malas.append((izquierda, derecha))
    return malas
`,
    checks: [
      [/def\s+cierre\s*\((?:(?!\ndef\s)[\s\S])*?(?:\bwhile\b|\bcierre\s*\(|\brange\s*\(|\bfor\s+_)/, 'Repites hasta que no sale nada nuevo', 'Mientras en una vuelta aprendas alguna columna, da otra.', 2],
      [/(?<!def\s)\bcierre\s*\(/, 'Usas el cierre para encontrar claves', 'cierre(grupo, deps) == set(columnas)', 2],
      [/def\s+rompen_3fn[\s\S]*\bclaves\s*\(/, 'Miras si la columna está en alguna clave', 'Llama a claves(columnas, deps) y junta sus columnas.', 2],
    ],
    hints: [
      'En cierre, una dependencia solo sirve si ya tienes TODAS las columnas de la izquierda: set(izquierda) <= sabidas.',
      'Una sola pasada no basta: lo que aprendes al final puede servir para una dependencia del principio. Usa while.',
      'En claves, prueba primero los grupos pequeños. Si un grupo contiene una clave que ya encontraste, le sobra algo.',
      'En rompen_3fn hay tres formas de salvarse. Si no pasa ninguna, guarda la dependencia tal como llegó.',
    ],
    learn: ['Dependencia funcional', 'Cierre', 'Tercera forma normal'],
    search: ['cierre de atributos dependencias funcionales', 'claves candidatas ejemplo'],
  }),
  reto('br-4', 2, 'El router elige el camino', {
    brief: `Programa lo que hace un router con las direcciones IPv4.

- **a_numero(ip)**: el texto "192.168.1.130" convertido en un solo número. Si no son **4** números de **0 a 255** separados por puntos, lanza **ValueError**.
- **red(ip, prefijo)**: la dirección de la red, en texto. El prefijo va de 0 a 32.
- **ruta(ip, tabla)**: la tabla es una lista de parejas **("10.0.0.0/8", "oficinas")**. Devuelve la salida de la red **más concreta** en la que está la ip, la de más bits. Si no está en ninguna, **None**. El orden de la tabla no importa.

Hazlo tú, sin los módulos **ipaddress** ni **socket**.

~~~
a_numero("192.168.1.130")     → 3232235906
a_numero("192.168.1.300")     → ValueError
red("192.168.1.130", 26)      → "192.168.1.128"
ruta("10.1.5.9", [("0.0.0.0/0", "Internet"), ("10.1.0.0/16", "Bogotá"), ("10.0.0.0/8", "oficinas")])
                              → "Bogotá"
~~~`,
    starter: `def a_numero(ip):
    pass


def red(ip, prefijo):
    pass


def ruta(ip, tabla):
    pass
`,
    solution: `def a_numero(ip):
    partes = ip.split(".")
    if len(partes) != 4:
        raise ValueError("Una dirección tiene 4 números")
    total = 0
    for parte in partes:
        if not parte.isdigit() or int(parte) > 255:
            raise ValueError("Cada número va de 0 a 255")
        total = total * 256 + int(parte)
    return total


def a_texto(numero):
    partes = []
    for _ in range(4):
        partes.append(str(numero % 256))
        numero //= 256
    return ".".join(reversed(partes))


def red(ip, prefijo):
    tam = 2 ** (32 - prefijo)
    numero = a_numero(ip)
    return a_texto(numero - numero % tam)


def ruta(ip, tabla):
    salida, mejor = None, -1
    for destino, por_donde in tabla:
        base, bits = destino.split("/")
        bits = int(bits)
        if bits > mejor and red(ip, bits) == red(base, bits):
            salida, mejor = por_donde, bits
    return salida
`,
    checks: [
      [/raise\s+ValueError|255/, 'Rechazas lo que no es una dirección', 'raise ValueError("Cada número va de 0 a 255")', 2],
      [/256|<<|>>|\{[^}]*:0?8b\}|zfill|from_bytes|,\s*2\s*\)/, 'Juntas los cuatro números en uno', 'total = total * 256 + numero', 2],
      [/(?<!def\s)\b(?:red|a_numero)\s*\(|startswith/, 'Reutilizas tus funciones', 'red(ip, bits) == red(base, bits)', 2],
    ],
    hints: [
      'ip.split(".") te da las partes. Comprueba que son 4 antes de seguir. int("hola") ya lanza ValueError.',
      'Para juntar los números: empieza en 0 y, por cada parte, multiplica por 256 y suma.',
      'Para la red: el bloque mide 2 ** (32 - prefijo). Réstale al número su resto con el tamaño del bloque.',
      'Para volver a texto, saca los cuatro números del final al principio: numero % 256 da el último, y numero // 256, lo que queda. Repítelo 4 veces y dales la vuelta.',
      'Una ip está en 10.0.0.0/8 si red(ip, 8) es igual a red("10.0.0.0", 8). Recuerda la de más bits que llevas.',
    ],
    learn: ['Dirección IPv4', 'Prefijo de red', 'Ruta más concreta'],
    search: ['cidr explicado', 'longest prefix match'],
  }),
  reto('br-5', 2, 'Pregúntale al DNS', {
    brief: `Haz de resolutor DNS. **servidores** es un diccionario: cada servidor tiene sus respuestas, con la forma **nombre: (tipo, valor)**.

~~~
servidores = {
    "raiz":   {"com": ("NS", "srv-com")},
    "srv-com":    {"tienda.com": ("NS", "srv-tienda")},
    "srv-tienda": {"tienda.com": ("A", "203.0.113.7"),
                   "www.tienda.com": ("CNAME", "tienda.com")},
}
~~~

**resolver(nombre, servidores)** devuelve la tupla **(ip, preguntados)**. Preguntados es la lista de los servidores a los que preguntaste, en orden. Si preguntas dos veces al mismo, sale dos veces. Empieza en **"raiz"** y en cada servidor:

1. Si tiene el nombre **completo**: con **A**, ya tienes la ip. Con **CNAME**, empieza otra vez desde "raiz" con el nombre que te da. Con **NS**, pregunta a ese servidor.
2. Si no, quítale trozos por la izquierda (www.tienda.com, tienda.com, com) y usa el primero que tenga un **NS**: pregunta a ese servidor.
3. Si tampoco hay, la ip es **None**.

Escribe también la clase **Cache**:

- **guardar(nombre, ip, ttl, ahora)**: guarda la respuesta. **ahora** es la hora en segundos.
- **buscar(nombre, ahora)**: la ip, si se guardó hace **menos** de ttl segundos. Si no, None.

~~~
resolver("tienda.com", servidores)  → ("203.0.113.7", ["raiz", "srv-com", "srv-tienda"])
resolver("hola.org", servidores)    → (None, ["raiz"])
resolver("www.tienda.com", servidores)
    → ("203.0.113.7", ["raiz", "srv-com", "srv-tienda", "raiz", "srv-com", "srv-tienda"])
~~~

No hay servidores que se manden en círculo.`,
    starter: `def resolver(nombre, servidores):
    pass


class Cache:
    def __init__(self):
        pass

    def guardar(self, nombre, ip, ttl, ahora):
        pass

    def buscar(self, nombre, ahora):
        pass
`,
    solution: `def resolver(nombre, servidores):
    preguntados = []
    servidor = "raiz"
    while servidor is not None:
        preguntados.append(servidor)
        respuestas = servidores[servidor]
        tipo, valor = respuestas.get(nombre, (None, None))
        if tipo == "A":
            return valor, preguntados
        if tipo == "CNAME":
            nombre, servidor = valor, "raiz"
            continue
        servidor = None
        trozos = nombre.split(".")
        for i in range(len(trozos)):
            tipo, valor = respuestas.get(".".join(trozos[i:]), (None, None))
            if tipo == "NS":
                servidor = valor
                break
    return None, preguntados


class Cache:
    def __init__(self):
        self.datos = {}

    def guardar(self, nombre, ip, ttl, ahora):
        self.datos[nombre] = (ip, ahora + ttl)

    def buscar(self, nombre, ahora):
        ip, caduca = self.datos.get(nombre, (None, 0))
        return ip if ahora < caduca else None
`,
    checks: [
      [/\.(?:r?split|r?partition|r?find|r?index|endswith)\s*\(/, 'Cortas el nombre por los puntos', 'trozos = nombre.split(".")', 2],
      [/["']CNAME["']/, 'Sigues los apodos', 'Con CNAME, vuelve a "raiz" con el nombre nuevo.', 2],
      [/self\.\w+/, 'La caché guarda en self', 'En __init__: self.datos = {}', 2],
    ],
    hints: [
      'Un while con dos variables: el nombre que buscas y el servidor al que toca preguntar.',
      'Para quitar trozos por la izquierda: trozos = nombre.split(".") y después ".".join(trozos[i:]).',
      'Un "A" solo vale si es del nombre completo. Al quitar trozos, busca solo "NS".',
      'En la caché guarda la ip junto con el segundo en que caduca: ahora + ttl.',
    ],
    learn: ['Delegación en DNS', 'CNAME', 'Caché con caducidad'],
    search: ['cómo funciona dns recursivo', 'dns ttl'],
  }),
  reto('br-6', 2, 'Que no falte ni se repita nada', {
    brief: `Programa las dos puntas de TCP. Cada trozo es una tupla **(numero, texto)**. El número es la posición de su primera letra en el mensaje, contando desde 0.

- **trocear(mensaje, tam)**: la lista de trozos, de **tam** letras cada uno. El último puede ser más corto. Un mensaje vacío da [].
- **Receptor** es una clase. Recibe trozos que pueden llegar desordenados o repetidos.
- **Receptor.recibir(numero, texto)** guarda el trozo y devuelve el **ACK**: el número de la primera letra que todavía falta.
- **Receptor.listo()** devuelve el texto que ya está seguido desde el principio, sin huecos.
- **repetir(trozos, ack)**: los trozos que hay que volver a mandar: los que empiezan en ese ACK o después.

Los trozos no se pisan entre sí: o es uno nuevo, o es una copia exacta de otro.

~~~
trocear("HOLA MUNDO", 4)   → [(0, "HOLA"), (4, " MUN"), (8, "DO")]

r = Receptor()
r.recibir(0, "HOLA")       → 4
r.recibir(8, "DO")         → 4
r.listo()                  → "HOLA"
r.recibir(4, " MUN")       → 10
r.listo()                  → "HOLA MUNDO"
~~~`,
    starter: `def trocear(mensaje, tam):
    pass


class Receptor:
    def __init__(self):
        pass

    def recibir(self, numero, texto):
        pass

    def listo(self):
        pass


def repetir(trozos, ack):
    pass
`,
    solution: `def trocear(mensaje, tam):
    return [(i, mensaje[i:i + tam]) for i in range(0, len(mensaje), tam)]


class Receptor:
    def __init__(self):
        self.guardados = {}
        self.texto = ""

    def recibir(self, numero, texto):
        if numero >= len(self.texto):
            self.guardados[numero] = texto
        while len(self.texto) in self.guardados:
            self.texto += self.guardados.pop(len(self.texto))
        return len(self.texto)

    def listo(self):
        return self.texto


def repetir(trozos, ack):
    return [(numero, texto) for numero, texto in trozos if numero >= ack]
`,
    checks: [
      [/range\s*\(.*,.*,|while|\+=?\s*tam|\*\s*tam|\[\s*tam\s*:/, 'Avanzas de trozo en trozo', 'for i in range(0, len(mensaje), tam):', 2],
      [/self\.\w+/, 'El receptor recuerda lo que llegó', 'En __init__: self.guardados = {}', 2],
      [/class\s+Receptor(?:(?!\n(?:def|class)\s)[\s\S])*?(?:\bwhile\b|\bfor\b|self\.\w+\s*\()/, 'Unes los trozos que estaban esperando', 'Mientras el siguiente número esté guardado, añádelo.', 2],
    ],
    hints: [
      'range(0, len(mensaje), tam) da el número de cada trozo, y mensaje[i:i + tam], su texto.',
      'En el receptor usa un diccionario con los trozos que esperan: numero → texto.',
      'La primera letra que falta es la posición len(texto_listo).',
      'Al llegar un trozo puede completar varios que esperaban: un while, no un if.',
    ],
    learn: ['Números de secuencia', 'Acuse acumulado', 'Retransmisión'],
    search: ['tcp número de secuencia y ack', 'python diccionario pop'],
  }),
  reto('br-7', 3, 'Del enlace a la petición', {
    brief: `Haz lo que hace un navegador con una dirección.

- **partir_url(url)**: la tupla **(esquema, host, puerto, ruta)**. El puerto es un número: si no viene, 80 en http y 443 en https. Si no hay ruta, "/". La ruta incluye lo que va tras **?**, pero lo que va tras **#** se quita.
- **peticion(url)**: el texto de la petición GET, con la cabecera **Host**. Cada línea termina en **"\\r\\n"** y al final va una línea vacía. En Host, el puerto solo se escribe si **no** es el habitual de su esquema.
- **seguir(url, paginas)**: sigue las redirecciones y devuelve la tupla **(codigo, url)** del final. paginas es un diccionario **url: (codigo, texto)**.

Reglas de **seguir**:

- Solo son saltos los códigos **301, 302, 303, 307 y 308**. Entonces el texto es la dirección a la que hay que ir.
- Esa dirección puede venir completa o empezar por **/**. Si empieza por /, es del mismo esquema, host y puerto. El puerto se escribe como en Host: solo si no es el habitual.
- Una dirección que no está en paginas da **404**.
- Con **más de 5** saltos, lanza **RuntimeError**.

Todas las url empiezan por http:// o https://, y tras el host viene una /, un # o nada. Hazlo sin **urllib**.

~~~
partir_url("https://tienda.com:8443/zapatos?talla=40#fotos")
    → ("https", "tienda.com", 8443, "/zapatos?talla=40")

peticion("http://museo.org/salas")
    → "GET /salas HTTP/1.1\\r\\nHost: museo.org\\r\\n\\r\\n"

seguir("http://a.com/", {"http://a.com/": (301, "https://a.com/"), "https://a.com/": (200, "Hola")})
    → (200, "https://a.com/")

seguir("https://a.com:8443/x", {"https://a.com:8443/x": (302, "/z"), "https://a.com:8443/z": (200, "Hola")})
    → (200, "https://a.com:8443/z")
~~~`,
    starter: `def partir_url(url):
    pass


def peticion(url):
    pass


def seguir(url, paginas):
    pass
`,
    solution: `HABITUAL = {"http": 80, "https": 443}


def partir_url(url):
    esquema, resto = url.split("#")[0].split("://", 1)
    sitio, _, ruta = resto.partition("/")
    host, _, puerto = sitio.partition(":")
    return esquema, host, int(puerto) if puerto else HABITUAL[esquema], "/" + ruta


def nombre_del_sitio(url):
    esquema, host, puerto, _ = partir_url(url)
    return host if puerto == HABITUAL[esquema] else f"{host}:{puerto}"


def peticion(url):
    ruta = partir_url(url)[3]
    return f"GET {ruta} HTTP/1.1\\r\\nHost: {nombre_del_sitio(url)}\\r\\n\\r\\n"


def seguir(url, paginas):
    for _ in range(6):
        codigo, texto = paginas.get(url, (404, ""))
        if codigo not in (301, 302, 303, 307, 308):
            return codigo, url
        if texto.startswith("/"):
            texto = f"{partir_url(url)[0]}://{nombre_del_sitio(url)}{texto}"
        url = texto
    raise RuntimeError("Demasiados saltos")
`,
    checks: [
      [/443/, 'Sabes el puerto de https', 'Si no viene puerto: 80 en http y 443 en https.', 2],
      [/\\r\\n|chr\s*\(\s*13|\\x0d/, 'Terminas las líneas como pide HTTP', 'Cada línea acaba en "\\r\\n" y al final va una vacía.', 2],
      [/raise\s+RuntimeError/, 'Pones un límite a los saltos', 'raise RuntimeError("Demasiados saltos")', 2],
    ],
    hints: [
      'Quita primero lo que va tras #. Después separa el esquema con split("://").',
      'texto.partition("/") lo parte por la primera barra y te da tres piezas: antes, la barra y después. Si no hay barra, las dos últimas están vacías.',
      'La línea vacía del final hace que el texto termine en "\\r\\n\\r\\n".',
      'Con una dirección corta, arma la nueva: esquema, ://, lo mismo que pusiste en Host y el texto. Ojo: https://a.com:443/z no es la misma clave que https://a.com/z.',
      'Con 5 saltos todavía vale; el sexto es el que lanza el error. Prueba con una cadena de 5 en papel.',
    ],
    learn: ['Partes de una URL', 'Formato de HTTP/1.1', 'Redirecciones'],
    search: ['partes de una url', 'http redirect location'],
  }),
  reto('br-8', 4, 'Reto final: el viaje completo', {
    brief: `Escribe un navegador que cuente los pasos y el tiempo de cada visita.

**Navegador(dns_ms, vuelta_ms, ttl)** recibe lo que tarda el DNS, lo que tarda una ida y vuelta y cuántos segundos vale una respuesta del DNS.

**visitar(url, ahora)** devuelve la tupla **(pasos, ms)**: la lista de pasos en orden y el tiempo total. **ahora** es la hora en segundos.

- Si ya hay una conexión abierta con el mismo **esquema, host y puerto**, el único paso es **"HTTP"**. No hace falta el DNS, aunque haya caducado.
- Si no la hay: **"DNS"** solo si no sabes la dirección de ese host o ya caducó; **"TCP"**; **"TLS"** solo si es https; y **"HTTP"**. La conexión queda abierta.
- "DNS" cuesta dns_ms. Los otros tres cuestan vuelta_ms cada uno.
- Una respuesta del DNS vale mientras hayan pasado **menos** de ttl segundos desde la visita en la que se preguntó.

**cerrar()** cierra todas las conexiones. Las direcciones del DNS **no** se olvidan.

~~~
n = Navegador(30, 50, 60)
n.visitar("https://tienda.com/", 0)         → (["DNS", "TCP", "TLS", "HTTP"], 180)
n.visitar("https://tienda.com/zapatos", 1)  → (["HTTP"], 50)
n.visitar("http://tienda.com/", 2)          → (["TCP", "HTTP"], 100)
n.cerrar()
n.visitar("https://tienda.com/", 3)         → (["TCP", "TLS", "HTTP"], 150)
~~~

**partir** ya está hecha: te da el esquema, el host y el puerto.`,
    starter: `from urllib.parse import urlsplit


def partir(url):
    u = urlsplit(url)
    return u.scheme, u.hostname, u.port or {"http": 80, "https": 443}[u.scheme]


class Navegador:
    def __init__(self, dns_ms, vuelta_ms, ttl):
        pass

    def visitar(self, url, ahora):
        pass

    def cerrar(self):
        pass
`,
    solution: `from urllib.parse import urlsplit


def partir(url):
    u = urlsplit(url)
    return u.scheme, u.hostname, u.port or {"http": 80, "https": 443}[u.scheme]


class Navegador:
    def __init__(self, dns_ms, vuelta_ms, ttl):
        self.dns_ms = dns_ms
        self.vuelta_ms = vuelta_ms
        self.ttl = ttl
        self.caduca = {}
        self.abiertas = set()

    def visitar(self, url, ahora):
        sitio = partir(url)
        esquema, host, _ = sitio
        pasos = []
        if sitio not in self.abiertas:
            if ahora >= self.caduca.get(host, ahora):
                pasos.append("DNS")
                self.caduca[host] = ahora + self.ttl
            pasos.append("TCP")
            if esquema == "https":
                pasos.append("TLS")
            self.abiertas.add(sitio)
        pasos.append("HTTP")
        return pasos, sum(self.dns_ms if p == "DNS" else self.vuelta_ms for p in pasos)

    def cerrar(self):
        self.abiertas.clear()
`,
    checks: [
      [/self\.\w+\s*(?::[^=\n]+)?=|@dataclass/, 'Cada navegador recuerda lo suyo', 'Crea los datos en __init__, con self.', 2],
      [/["']TLS["']/, 'TLS solo con https', 'if esquema == "https": pasos.append("TLS")', 2],
      [/def\s+cerrar[\s\S]*self\.\w+/, 'Cerrar vacía las conexiones', 'self.abiertas.clear()', 2],
    ],
    hints: [
      'Necesitas dos memorias: las conexiones abiertas y, para cada host, cuándo caduca su dirección.',
      'Una conexión es la tupla (esquema, host, puerto). Con un set preguntas si está con in.',
      'Mira primero si hay conexión. Solo si no la hay te importa el DNS.',
      'El tiempo sale de los pasos: suma dns_ms por "DNS" y vuelta_ms por cada uno de los demás.',
    ],
    learn: ['DNS, TCP, TLS y HTTP', 'Reutilizar conexiones', 'Latencia'],
    search: ['qué pasa cuando escribes una url', 'keep alive http'],
  }),
];

module.exports = { tracks, challenges };
