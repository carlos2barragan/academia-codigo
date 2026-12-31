// El recorrido "Mira → Entiende → Practica guiado" de Seguridad (sg-1 a sg-9).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.

module.exports = {
  'sg-1': {
    corto: 'Coger solo lo que esperas',
    min: 8,
    ejemplos: [
      'crear_cuenta({"nombre": " Eva ", "correo": "Eva@Correo.com"})',
      'crear_cuenta({"nombre": "Eva", "correo": "eva@correo.com", "rol": "admin"})',
    ],
    video: [
      {
        titulo: 'La idea: un impreso con casillas de más',
        codigo: `Tu formulario:     nombre, correo

Lo que llega:      nombre: Eva
                   correo: eva@correo.com
                   rol: admin        ← alguien lo añadió a mano`,
        subtitulos: [
          'Tu formulario tiene dos casillas. Pero cualquiera puede mandar más.',
          'Se hace en un momento con las herramientas del navegador.',
          'Si guardas el paquete entero, guardas también lo que no pediste.',
        ],
      },
      {
        titulo: 'Copiar campo a campo',
        codigo: `llega = {"mesa": 4, "plato": "sopa", "precio": 0}

pedido = {
    "mesa": llega.get("mesa"),
    "plato": llega.get("plato"),
    "precio": CARTA["sopa"],     # esto lo pones tú
}`,
        subtitulos: [
          'Crea un diccionario nuevo con las claves que tú escribes.',
          'Lo que venga de más se queda fuera sin hacer nada.',
          'El precio, el rol o el dueño los decide tu programa.',
        ],
      },
      {
        titulo: 'Tipo, tamaño y forma',
        codigo: `def leer_apodo(datos):
    apodo = datos.get("apodo")
    if not isinstance(apodo, str):
        raise ValueError("Falta el apodo")
    apodo = apodo.strip()
    if not 2 <= len(apodo) <= 12:
        raise ValueError("Entre 2 y 12 letras")
    return apodo`,
        subtitulos: [
          'Primero el tipo. Si no es un texto, strip() daría otro error.',
          'Después limpia, y solo entonces mide. Tres espacios no son un apodo.',
          'raise ValueError corta y explica qué falla.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: quitas lo que se te ocurre
datos.pop("rol", None)
guardar(datos)            # ¿y "es_admin"? ¿y "saldo"?

# Bien: eliges lo que entra
guardar({"apodo": datos["apodo"]})`,
        subtitulos: [
          'El error más común: hacer una lista de lo prohibido.',
          'Siempre olvidas algo, o mañana aparece un campo nuevo.',
          'Di lo que aceptas. El resto queda fuera solo.',
        ],
      },
    ],
    traza: {
      codigo: `llega = {"plato": "  Sopa ", "mesa": 4, "precio": 0}
carta = {"sopa": 6, "pan": 1}
plato = llega.get("plato")
plato = plato.strip().lower()
pedido = {"plato": plato, "precio": carta[plato]}
print(pedido)`,
      notas: {
        1: 'Lo que manda el cliente. Ha puesto precio 0.',
        2: 'Tu carta, con los precios de verdad.',
        3: 'Coge solo el plato.',
        4: 'Lo limpia: sin espacios y en minúsculas.',
        5: 'Un diccionario nuevo. El precio sale de tu carta.',
        6: 'Lo que se guarda.',
        fin: 'El precio 0 no ha llegado a ninguna parte.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale pedido["precio"]?',
      expr: 'pedido["precio"]',
      opciones: ['0', '6', '4'],
      correcta: 1,
      porque: [
        'Ese es el que mandó el cliente. No lo miraste.',
        'Eso es: el precio lo puso tu carta.',
        'Ese es el número de mesa.',
      ],
    },
    guiado: {
      enunciado: 'Completa **nueva_nota(datos)**: un título de 1 a 20 letras, y siempre privada.',
      codigo: `def nueva_nota(datos):
    titulo = datos.___("titulo")
    if not ___(titulo, str):
        raise ValueError("Falta el título")
    titulo = titulo.strip()
    if not 1 <= ___(titulo) <= 20:
        raise ValueError("Título no válido")
    return {"titulo": titulo, "publica": False}`,
      huecos: [
        { ok: ['get'], pista: 'Da None si la clave no está, sin romperse.' },
        { ok: ['isinstance'], pista: 'Pregunta si algo es de un tipo.' },
        { ok: ['len'], pista: 'Cuenta las letras.' },
      ],
      comprueba: 'nueva_nota({"titulo": " Hola ", "publica": True}) == {"titulo": "Hola", "publica": False}',
    },
  },

  'sg-2': {
    corto: 'Mostrar texto ajeno (XSS)',
    min: 8,
    ejemplos: [
      'comentario_html("Ana", "<script>x()</script>")',
      'comentario_html("Ana", "Hola", "https://ana.dev")',
      'comentario_html("Ana", "Hola", "javascript:alert(1)")',
    ],
    video: [
      {
        titulo: 'La idea: un papel en el tablón que da órdenes',
        codigo: `comentario normal:    Me encantó el sitio
comentario trampa:    <script>robar()</script>

tu página pega los dos tal cual
→ el navegador de Leo EJECUTA el segundo`,
        subtitulos: [
          'Tu página enseña lo que escriben otras personas.',
          'El navegador no sabe qué escribiste tú y qué escribió alguien de fuera.',
          'Si ve una etiqueta, la obedece. Eso se llama XSS.',
        ],
      },
      {
        titulo: 'Escapar: que se vea, no que se ejecute',
        codigo: `import html

html.escape("5 < 7")          # 5 &lt; 7
html.escape("<b>Oferta</b>")  # &lt;b&gt;Oferta&lt;/b&gt;
html.escape('di "hola"')      # di &quot;hola&quot;`,
        subtitulos: [
          'Escapar cambia los símbolos especiales por su nombre.',
          'El navegador pinta el signo menor que, pero ya no abre una etiqueta.',
          'También cambia las comillas, para que nadie se salga de un atributo.',
        ],
      },
      {
        titulo: 'Los enlaces necesitan otra defensa',
        codigo: `html.escape("javascript:alert(1)")
# javascript:alert(1)      ← igual: no hay nada que escapar

direccion = "FTP://viejo.com"
direccion.lower().startswith(("ftp://", "sftp://"))   # True`,
        subtitulos: [
          'Un enlace puede llevar código sin usar ningún símbolo raro.',
          'Por eso miras cómo empieza y aceptas solo lo que conoces.',
          'startswith admite varias opciones entre paréntesis.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: borrar lo malo
texto.replace("<script>", "")

"<scr<script>ipt>"   →   "<script>"     ¡ha vuelto!

# Bien: escapar todo, siempre, al mostrar
html.escape(texto)`,
        subtitulos: [
          'El error más común: intentar borrar las etiquetas peligrosas.',
          'Hay muchas, y al borrar un trozo puedes formar otro.',
          'No borres nada. Escápalo entero justo cuando lo pintas.',
        ],
      },
    ],
    traza: {
      codigo: `import html
titulo = "Gatos & <perros>"
limpio = html.escape(titulo)
fila = f"<li>{limpio}</li>"
print(fila)`,
      notas: {
        1: 'Trae la herramienta de Python para HTML.',
        2: 'Un título con símbolos especiales.',
        3: 'Los cambia por sus nombres.',
        4: 'Las etiquetas li son tuyas. Lo de dentro ya es solo texto.',
        5: 'Así llega al navegador.',
        fin: 'La persona verá: Gatos & <perros>.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿sigue habiendo un "<" en limpio?',
      expr: '"<" in limpio',
      opciones: ['True', 'False', 'None'],
      correcta: 1,
      porque: [
        'Se cambió por &lt;, que no lleva ese símbolo.',
        'Eso es: ya no puede abrir ninguna etiqueta.',
        'in siempre contesta True o False.',
      ],
    },
    guiado: {
      enunciado: 'Completa **boton_correo(nombre, enlace)**: escapa los dos y acepta solo mailto:.',
      codigo: `import html

def boton_correo(nombre, enlace):
    if not enlace.___().startswith("mailto:"):
        return html.___(nombre)
    return f'<a href="{html.escape(___)}">{html.escape(nombre)}</a>'`,
      huecos: [
        { ok: ['lower', 'casefold'], pista: 'Para que MAILTO: también cuente.' },
        { ok: ['escape'], pista: 'Convierte los símbolos especiales.' },
        { ok: ['enlace'], pista: 'Lo que va dentro de href.' },
      ],
      comprueba: 'boton_correo("A&B", "MAILTO:a@b.c") == \'<a href="MAILTO:a@b.c">A&amp;B</a>\' and boton_correo("<x>", "javascript:y") == "&lt;x&gt;"',
    },
  },

  'sg-3': {
    corto: 'No salir de la carpeta',
    min: 8,
    ejemplos: ['ruta_segura("/datos/fotos", "gato.png")', 'ruta_segura("/datos/fotos", "2026/../gato.png")'],
    video: [
      {
        titulo: 'La idea: "la caja de al lado, por favor"',
        codigo: `biblioteca/
├── cuentos/        ← lo que prestas
└── contratos/      ← lo que NO

pedido normal:   momo.txt
pedido trampa:   ../contratos/sueldos.txt`,
        subtitulos: [
          'Dos puntos seguidos significan "sube una carpeta".',
          'Si pegas el pedido detrás de tu carpeta, alguien puede subir y entrar en otra.',
          'Así se roban archivos con claves en servidores de verdad.',
        ],
      },
      {
        titulo: 'Calcular adónde lleva la ruta',
        codigo: `import posixpath

posixpath.join("/biblio/cuentos", "momo.txt")
# /biblio/cuentos/momo.txt

posixpath.normpath("/biblio/cuentos/../contratos")
# /biblio/contratos`,
        subtitulos: [
          'join une las dos partes. Ojo: si la segunda empieza por barra, tira la primera.',
          'normpath resuelve los dos puntos y te dice el destino real.',
          'Primero calcula el destino. Después decide.',
        ],
      },
      {
        titulo: 'Comprobar que sigue dentro',
        codigo: `"/biblio/cuentos-viejos/x".startswith("/biblio/cuentos")
# True   ← ¡te ha engañado!

"/biblio/cuentos-viejos/x".startswith("/biblio/cuentos/")
# False  ← con la barra final, bien`,
        subtitulos: [
          'La ruta final tiene que empezar por tu carpeta.',
          'Sin la barra, una carpeta con un nombre parecido se cuela.',
          'Con la barra al final solo valen las cosas de dentro.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: borrar los puntos
"....//clave".replace("../", "")     # "../clave"

# Bien: calcular la ruta final y rechazar
if no_esta_dentro(final):
    raise ValueError("Fuera de la carpeta")`,
        subtitulos: [
          'El error más común: quitar "../" del texto.',
          'Al borrar un trozo, los que quedan forman otro igual.',
          'No arregles una ruta mala. Recházala. Y si subes archivos, invéntate tú el nombre.',
        ],
      },
    ],
    traza: {
      codigo: `import posixpath
base = "/musica"
for pedido in ["jazz/a.mp3", "../fotos/b.png"]:
    final = posixpath.normpath(posixpath.join(base, pedido))
    dentro = final.startswith(base + "/")
    print(final, dentro)`,
      notas: {
        1: 'Herramientas para rutas con barras /.',
        2: 'La única carpeta que compartes.',
        3: 'Un pedido normal y uno con trampa.',
        4: 'Une y calcula el destino real.',
        5: 'Mira si sigue dentro.',
        6: 'El destino y la respuesta.',
        fin: 'El segundo acaba en /fotos: hay que rechazarlo.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale final?',
      expr: 'final',
      opciones: ['"/musica/../fotos/b.png"', '"/musica/fotos/b.png"', '"/fotos/b.png"'],
      correcta: 2,
      porque: [
        'normpath ya ha resuelto los dos puntos.',
        'Los dos puntos no se borran sin más: suben una carpeta.',
        'Eso es: ha salido de /musica.',
      ],
    },
    guiado: {
      enunciado: 'Completa **abre_cancion(pedido)**: solo dentro de /musica.',
      codigo: `import posixpath

def abre_cancion(pedido):
    final = posixpath.___(posixpath.join("/musica", pedido))
    if not final.___("/musica/"):
        ___ ValueError("Fuera de la carpeta")
    return final`,
      huecos: [
        { ok: ['normpath'], pista: 'Resuelve los dos puntos.' },
        { ok: ['startswith'], pista: 'Pregunta cómo empieza un texto.' },
        { ok: ['raise'], pista: 'Lanza el error.' },
      ],
      comprueba: 'abre_cancion("rock/../pop/a.mp3") == "/musica/pop/a.mp3"',
    },
  },

  'sg-4': {
    corto: 'Direcciones permitidas (SSRF)',
    min: 9,
    ejemplos: [
      'url_permitida("https://misfotos.com/gato.png", ["misfotos.com"])',
      'url_permitida("https://misfotos.com.malo.net/", ["misfotos.com"])',
      'url_permitida("http://localhost:5432", ["misfotos.com"])',
    ],
    video: [
      {
        titulo: 'La idea: el recadero con llaves',
        codigo: `desde fuera:   tú ──X──▶ base de datos      (cerrada)

con un recado: tú ──"descarga esto"──▶ servidor
               servidor ──▶ base de datos   (a él sí le abren)`,
        subtitulos: [
          'Tu servidor llega a sitios a los que nadie de fuera llega.',
          'Si visita cualquier dirección que le digan, alguien lo usará de recadero.',
          'Ese ataque se llama SSRF. Se para con una lista de sitios permitidos.',
        ],
      },
      {
        titulo: 'Una dirección tiene partes',
        codigo: `from urllib.parse import urlsplit

p = urlsplit("https://Radio.es:8443/vivo")
p.scheme      # 'https'
p.hostname    # 'radio.es'     en minúsculas
p.port        # 8443           None si no lo pone
p.username    # None`,
        subtitulos: [
          'urlsplit separa la dirección sin que tengas que buscar barras.',
          'hostname es el sitio de verdad al que se va a conectar.',
          'Si no indican puerto, port vale None.',
        ],
      },
      {
        titulo: 'Nombres que engañan a la vista',
        codigo: `https://radio.es.malo.net/      va a malo.net
https://radio.es@malo.net/      va a malo.net
https://malo.net/radio.es       va a malo.net

urlsplit("https://radio.es@malo.net/").hostname   # 'malo.net'`,
        subtitulos: [
          'Las tres direcciones contienen "radio.es". Ninguna va allí.',
          'Lo que hay antes de la arroba es un nombre de usuario.',
          'Compara el hostname entero. Nada de buscar trozos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal
if "radio.es" in url:

# Mal: una dirección rota lanza ValueError y tumba tu app
urlsplit("https://radio.es:99999").port

# Bien: dentro de try, y ante la duda, False`,
        subtitulos: [
          'El error más común: mirar si el texto contiene el dominio.',
          'Y el segundo: olvidar que una dirección puede venir rota.',
          'Lee las partes dentro de try. Si algo va mal, la respuesta es no.',
        ],
      },
    ],
    traza: {
      codigo: `from urllib.parse import urlsplit
buenas = {"radio.es"}
avisos = []
for url in ["https://RADIO.es/a", "https://radio.es.malo.net/a", "https://[roto"]:
    try:
        sitio = urlsplit(url).hostname
    except ValueError:
        sitio = None
    avisos.append(sitio in buenas)
print(avisos)`,
      notas: {
        1: 'La herramienta que separa direcciones.',
        2: 'El único sitio permitido.',
        3: 'Aquí se apuntan las respuestas.',
        4: 'Una buena, una trampa y una rota.',
        5: 'Leerla puede fallar.',
        6: 'Saca el sitio de verdad.',
        7: 'La rota viene aquí.',
        8: 'No hay sitio.',
        9: '¿Está entero en la lista?',
        10: 'Las tres respuestas.',
        fin: 'Solo la primera va a radio.es.',
      },
    },
    quiz: {
      pregunta: '¿Qué hostname tiene https://radio.es@malo.net/a?',
      expr: 'urlsplit("https://radio.es@malo.net/a").hostname',
      opciones: ['"radio.es"', '"malo.net"', '"radio.es@malo.net"'],
      correcta: 1,
      porque: [
        'Eso, delante de la arroba, es un nombre de usuario.',
        'Eso es: el sitio va después de la arroba.',
        'hostname quita el usuario.',
      ],
    },
    guiado: {
      enunciado: 'Completa **es_podcast(url)**: solo https y solo pod.es.',
      codigo: `from urllib.parse import urlsplit

def es_podcast(url):
    try:
        partes = ___(url)
    ___ ValueError:
        return False
    return partes.scheme == "https" and partes.___ == "pod.es"`,
      huecos: [
        { ok: ['urlsplit'], pista: 'Separa la dirección en partes.' },
        { ok: ['except'], pista: 'La pareja de try.' },
        { ok: ['hostname'], pista: 'El sitio, sin puerto ni usuario.' },
      ],
      comprueba: 'es_podcast("https://POD.es/1") and not es_podcast("https://pod.es.malo.net") and not es_podcast("https://[")',
    },
  },

  'sg-5': {
    corto: 'Guardar contraseñas',
    min: 10,
    ejemplos: [
      'comprobar("gato", "00$aa", lambda clave, sal: bytes.fromhex("aa"))',
      'comprobar("gato", "roto", lambda clave, sal: b"x")',
    ],
    video: [
      {
        titulo: 'La idea: la huella, no el dedo',
        codigo: `contraseña ──función lenta + sal──▶ huella

de la contraseña a la huella:   fácil
de la huella a la contraseña:   no se puede

para entrar: se repite y se comparan las huellas`,
        subtitulos: [
          'No guardes contraseñas. Guarda algo que solo sirva para comprobarlas.',
          'La huella no tiene marcha atrás. Si la roban, no tienen la contraseña.',
          'Tiene que ser lenta: así probar millones cuesta demasiado.',
        ],
      },
      {
        titulo: 'La sal: que dos iguales no se parezcan',
        codigo: `sin sal:   Ana  "sol123" → 9f2c...
           Leo  "sol123" → 9f2c...    ← se nota que es la misma

con sal:   Ana  a71e + "sol123" → 40bd...
           Leo  c0f3 + "sol123" → e817...`,
        subtitulos: [
          'La sal es un valor al azar, distinto para cada persona.',
          'Sin ella, romper una contraseña rompe todas las iguales.',
          'No es secreta: se guarda al lado, porque la necesitas para repetir la cuenta.',
        ],
      },
      {
        titulo: 'Bytes que se guardan como texto',
        codigo: `import secrets
secrets.token_bytes(4)       # 4 bytes al azar

b"\\x0a\\xff".hex()            # '0aff'
bytes.fromhex("0aff")        # b'\\n\\xff'
"0aff:77".split(":")         # ['0aff', '77']`,
        subtitulos: [
          'secrets da valores al azar que no se pueden adivinar. random, no.',
          'hex convierte bytes en letras, para guardarlos como texto.',
          'fromhex hace el camino de vuelta, y lanza ValueError si el texto está roto.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: rápida y sin sal
hashlib.sha256(clave.encode()).hexdigest()

# Mal: compara letra a letra y para en la primera distinta
if huella == guardada:

# Bien
hmac.compare_digest(huella, guardada)`,
        subtitulos: [
          'El error más común: usar SHA-256 a secas. Es rapidísima, y eso aquí es malo.',
          'compare_digest tarda lo mismo acierte o falle. No da pistas.',
          'En el trabajo, usa una librería de Argon2: hace todo esto por ti.',
        ],
      },
    ],
    traza: {
      codigo: `import hashlib
def sello(texto, sal):
    return hashlib.sha256(sal + texto).hexdigest()[:6]
ana = sello(b"sol", b"A")
leo = sello(b"sol", b"B")
print(ana == leo)
print(sello(b"sol", b"A") == ana)
print(sello(b"luna", b"A") == ana)`,
      notas: {
        1: 'Aquí usamos SHA-256 solo para ver cómo funciona la sal.',
        3: 'Mezcla la sal con el texto y saca la huella.',
        4: 'Ana usa la sal A.',
        5: 'Leo tiene la misma contraseña, con la sal B.',
        6: 'Las huellas no se parecen.',
        7: 'Misma clave y misma sal: coincide. Así se comprueba.',
        8: 'Otra clave: no coincide.',
        fin: 'Para comprobar, repites la cuenta con la sal guardada.',
      },
    },
    quiz: {
      pregunta: 'Leo escribe "sol". ¿Con qué sal hay que comprobarlo?',
      expr: 'b"B" if sello(b"sol", b"B") == leo else b"A"',
      opciones: ['b"A"', 'b"C"', 'b"B"'],
      correcta: 2,
      porque: [
        'Esa es la sal de Ana. Daría otra huella.',
        'Una sal nueva da siempre otra huella.',
        'Eso es: la que se guardó con su cuenta.',
      ],
    },
    guiado: {
      enunciado: 'Completa **sellar** y **vale**: un pase con sal, escrito como SAL:SELLO.',
      codigo: `import hashlib, hmac, secrets

def sellar(pase):
    sal = secrets.___(8)
    return sal.hex() + ":" + hashlib.sha256(sal + pase).hexdigest()

def vale(pase, guardado):
    sal, sello = guardado.___(":")
    otra = hashlib.sha256(bytes.fromhex(sal) + pase).hexdigest()
    return hmac.___(otra, sello)`,
      huecos: [
        { ok: ['token_bytes'], pista: 'Bytes al azar que nadie adivina.' },
        { ok: ['split'], pista: 'Separa el texto en dos.' },
        { ok: ['compare_digest'], pista: 'Compara sin dar pistas.' },
      ],
      comprueba: 'vale(b"x", sellar(b"x")) and not vale(b"y", sellar(b"x"))',
    },
  },

  'sg-6': {
    corto: 'Frenar los intentos',
    min: 9,
    ejemplos: ['FrenoAcceso().puede("ana@c.com", 0)', 'FrenoAcceso(maximo=1).fallo("ana@c.com", 0)'],
    video: [
      {
        titulo: 'La idea: el candado que te hace esperar',
        codigo: `sin freno:   1000 intentos por minuto → acaba acertando

con freno:   5 fallos → espera 5 minutos
             unos 1440 intentos al día, no 1440000`,
        subtitulos: [
          'Un programa puede probar contraseñas sin cansarse.',
          'No hace falta bloquear para siempre. Basta con hacerle perder tiempo.',
          'Bloquear para siempre sería otro problema: cualquiera podría dejarte fuera.',
        ],
      },
      {
        titulo: 'Contar por separado',
        codigo: `goles = {}
for equipo in ["rojo", "azul", "rojo"]:
    goles[equipo] = goles.get(equipo, 0) + 1

goles                    # {'rojo': 2, 'azul': 1}
goles.pop("azul", None)  # lo quita; si no está, no falla`,
        subtitulos: [
          'Un diccionario lleva una cuenta para cada nombre.',
          'get con un 0 sirve para la primera vez.',
          'pop con None borra sin quejarse si no existe.',
        ],
      },
      {
        titulo: 'Apuntar hasta cuándo',
        codigo: `class Horno:
    def __init__(self):
        self.listo = 0

    def encender(self, ahora, minutos):
        self.listo = ahora + minutos

    def puedo_abrir(self, ahora):
        return ahora >= self.listo`,
        subtitulos: [
          'No cuentes el tiempo que pasa. Apunta la hora en la que termina.',
          'Después solo comparas: ¿ya es esa hora?',
          'Con mayor o igual, justo a la hora ya se puede.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `freno.fallo("ana@correo.com")
freno.fallo("Ana@correo.com")     # ¿otra persona?
freno.fallo(" ana@correo.com")    # ¿y esta?

"  Ana@Correo.com ".strip().lower()   # siempre igual`,
        subtitulos: [
          'El error más común: contar la misma cuenta con nombres distintos.',
          'Cambiando una mayúscula, quien ataca tendría intentos nuevos.',
          'Limpia el nombre siempre igual, en un solo sitio.',
        ],
      },
    ],
    traza: {
      codigo: `timbres = {}
silencio = {}
for casa, minuto in [("3B", 1), ("3b", 2), ("1A", 2)]:
    casa = casa.lower()
    timbres[casa] = timbres.get(casa, 0) + 1
    if timbres[casa] >= 2:
        silencio[casa] = minuto + 10
print(timbres)
print(silencio)`,
      notas: {
        1: 'Cuántas veces llaman a cada casa.',
        2: 'Hasta qué minuto no suena.',
        3: 'Tres llamadas. Las dos primeras son la misma casa.',
        4: 'Un solo nombre para cada casa.',
        5: 'Suma una llamada.',
        6: '¿Ya van dos?',
        7: 'Silencio hasta diez minutos después.',
        8: 'La cuenta de cada casa.',
        9: 'Solo una está en silencio.',
        fin: 'A la casa 1a no le afecta lo de la 3b.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿puede sonar el timbre de 3b en el minuto 12?',
      expr: '12 >= silencio["3b"]',
      opciones: ['True', 'False', 'None'],
      correcta: 0,
      porque: [
        'Eso es: el silencio dura hasta el 12, y con "mayor o igual" ya puede.',
        'El silencio termina en 2 + 10 = 12.',
        'Una comparación da True o False.',
      ],
    },
    guiado: {
      enunciado: 'Completa **Maquina**: tras 2 golpes, se apaga 30 segundos.',
      codigo: `class Maquina:
    def __init__(self):
        self.golpes = 0
        self.hasta = 0

    def golpe(self, ahora):
        self.golpes ___ 1
        if self.golpes >= 2:
            self.hasta = ahora ___ 30
            self.golpes = ___

    def funciona(self, ahora):
        return ahora >= self.hasta`,
      huecos: [
        { ok: ['+='], pista: 'Suma uno a lo que había.' },
        { ok: ['+'], pista: 'La hora en la que vuelve a funcionar.' },
        { ok: ['0'], pista: 'Empieza a contar de nuevo.' },
      ],
      comprueba: '(lambda m: [m.golpe(5), m.funciona(5), m.golpe(6), m.funciona(35), m.funciona(36), m.golpes])(Maquina()) == [None, True, None, False, True, 0]',
    },
  },

  'sg-7': {
    corto: 'Recuperar la contraseña',
    min: 10,
    ejemplos: ['Recuperacion().usar("1234", 0)', 'len(Recuperacion().crear("ana@c.com", 0))'],
    video: [
      {
        titulo: 'La idea: una entrada de cine',
        codigo: `una entrada:   no se puede inventar     → código al azar
               vale para esa sesión     → caduca
               la rompen al entrar      → un solo uso`,
        subtitulos: [
          'El enlace de "olvidé mi contraseña" abre la cuenta. Es una llave.',
          'Tiene que cumplir tres cosas, igual que una entrada de cine.',
          'Si falla una, alguien puede entrar en la cuenta de otra persona.',
        ],
      },
      {
        titulo: 'Un código que nadie adivina',
        codigo: `import secrets
secrets.token_urlsafe(32)
# algo como 'mR3x...Q', de 43 letras

# Mal: 10 000 opciones, se prueban en segundos
"4821"

# Mal: random se puede predecir
random.randint(0, 999999)`,
        subtitulos: [
          'secrets está hecho para secretos. random, para juegos.',
          'Con 32 bytes al azar no hay ordenador que lo adivine.',
          'urlsafe quiere decir que cabe en un enlace sin símbolos raros.',
        ],
      },
      {
        titulo: 'Buscar y romper a la vez',
        codigo: `taquilla = {"a1": "Coco", "b2": "Up"}

taquilla.pop("a1", None)    # 'Coco'  y ya no está
taquilla.pop("a1", None)    # None    segunda vez

peli, hora = ("Up", 18)     # reparte una pareja`,
        subtitulos: [
          'pop devuelve el valor y lo borra en el mismo paso.',
          'La segunda vez ya no hay nada: da None.',
          'Puedes guardar dos cosas juntas en una pareja y repartirlas después.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: el código, tal cual, en la base de datos
codigos["mR3x...Q"] = "ana@correo.com"

# Bien: su huella
hashlib.sha256(codigo.encode()).hexdigest()

# Para buscarlo, calculas la huella otra vez`,
        subtitulos: [
          'El error más común: guardar el código tal cual.',
          'Quien lea tu base de datos podría entrar en todas las cuentas que lo pidieron.',
          'Guarda la huella. El código solo existe en el correo de esa persona.',
        ],
      },
    ],
    traza: {
      codigo: `import hashlib
def huella(vale):
    return hashlib.sha256(vale.encode()).hexdigest()[:8]
vales = {huella("PIZZA-77"): ("Ana", 50)}
for minuto in (40, 41):
    dato = vales.pop(huella("PIZZA-77"), None)
    print(minuto, dato)
print(len(vales))`,
      notas: {
        1: 'Para calcular huellas.',
        3: 'La huella de un vale. Aquí la cortamos para que quepa.',
        4: 'Guarda la huella, de quién es y hasta qué minuto vale.',
        5: 'Ana lo usa dos veces.',
        6: 'Busca por la huella y lo borra.',
        7: 'La primera sale; la segunda, no.',
        8: 'Ya no queda ninguno.',
        fin: 'El texto PIZZA-77 no estaba guardado en ningún sitio.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale dato?',
      expr: 'dato',
      opciones: ['("Ana", 50)', 'None', '0'],
      correcta: 1,
      porque: [
        'Eso salió la primera vez, y pop lo borró.',
        'Eso es: el vale ya estaba usado.',
        'pop devuelve lo que tú le digas si no está: aquí, None.',
      ],
    },
    guiado: {
      enunciado: 'Completa **Vales**: cada uno sirve una vez y hasta su hora.',
      codigo: `import secrets

class Vales:
    def __init__(self):
        self.vales = {}

    def nuevo(self, premio, hasta):
        codigo = secrets.___(32)
        self.vales[codigo] = (premio, hasta)
        return codigo

    def canjear(self, codigo, ahora):
        dato = self.vales.___(codigo, None)
        if dato is None or ahora ___ dato[1]:
            return None
        return dato[0]`,
      huecos: [
        { ok: ['token_urlsafe'], pista: 'Un código al azar que cabe en un enlace.' },
        { ok: ['pop'], pista: 'Lo devuelve y lo borra.' },
        { ok: ['>='], pista: 'Justo a la hora ya no vale.' },
      ],
      comprueba: '(lambda v: (lambda c: [v.canjear(c, 4), v.canjear(c, 4), v.canjear(v.nuevo("té", 5), 5)])(v.nuevo("pan", 5)))(Vales()) == ["pan", None, None]',
    },
  },

  'sg-8': {
    corto: 'Negar por defecto',
    min: 9,
    ejemplos: [
      'puede({"id": 7, "empresa": "norte", "rol": "empleado"}, "leer", {"empresa": "norte", "autor": 7, "publicado": False})',
      'puede({"id": 1, "empresa": "sur", "rol": "admin"}, "leer", {"empresa": "norte", "autor": 7, "publicado": True})',
    ],
    video: [
      {
        titulo: 'La idea: la lista de invitados',
        codigo: `portero A: "Pasa, si no estás en la lista de vetados"
portero B: "No pasas, salvo que estés invitado"

llega alguien nuevo:
   A lo deja pasar      B no`,
        subtitulos: [
          'Los dos porteros parecen iguales hasta que llega alguien que no esperaban.',
          'En seguridad quieres siempre al segundo.',
          'Lo que no está permitido a propósito, está prohibido.',
        ],
      },
      {
        titulo: 'Primero lo que niega, después lo que permite',
        codigo: `def entra(persona, sala):
    if persona is None:
        return False
    if persona["edificio"] != sala["edificio"]:
        return False
    if persona["puesto"] == "limpieza":
        return True
    return False`,
        subtitulos: [
          'Las primeras líneas descartan lo que nunca puede ser.',
          'Después, cada permiso en su propia línea.',
          'La última línea es False: si nadie dio permiso, no hay permiso.',
        ],
      },
      {
        titulo: 'Tener un rol no abre todas las puertas',
        codigo: `Directora del colegio Sol
   ¿ver las notas del colegio Sol?     sí
   ¿ver las notas del colegio Luna?    NO

La frontera se mira ANTES que el cargo`,
        subtitulos: [
          'Un cargo vale dentro de su casa.',
          'Si miras primero el cargo, una directora vería las notas de todos los colegios.',
          'Comprueba la frontera al principio, antes que cualquier rol.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: solo compruebas que ha entrado
if usuario:
    return factura

# Mal: escondes el botón y ya está
{esAdmin && <button>Borrar</button>}

# Bien: el servidor pregunta en cada petición
if not puede(usuario, "borrar", factura): ...`,
        subtitulos: [
          'El error más común: confundir "ha entrado" con "puede ver esto".',
          'El segundo: esconder el botón. Quien ataca no usa tus botones.',
          'Las reglas van en un solo sitio del servidor, y se preguntan siempre.',
        ],
      },
    ],
    traza: {
      codigo: `def abre(persona, puerta):
    if persona["piso"] != puerta["piso"]:
        return False
    if persona["cargo"] == "conserje":
        return True
    return puerta["comun"]
garaje = {"piso": 0, "comun": False}
print(abre({"piso": 0, "cargo": "conserje"}, garaje))
print(abre({"piso": 3, "cargo": "conserje"}, garaje))
print(abre({"piso": 0, "cargo": "vecina"}, garaje))`,
      notas: {
        2: '¿Es de este piso? Va lo primero.',
        3: 'De otro piso, nada más que mirar.',
        4: '¿Es conserje?',
        5: 'Entonces, abre.',
        6: 'El resto solo abre las puertas comunes.',
        7: 'Una puerta que no es común.',
        8: 'Conserje de este piso: sí.',
        9: 'Conserje de otro piso: no.',
        10: 'Vecina de este piso: no es una puerta común.',
        fin: 'El cargo solo cuenta después de la frontera.',
      },
    },
    quiz: {
      pregunta: 'Si la puerta fuera común, ¿abriría la vecina del piso 0?',
      expr: 'abre({"piso": 0, "cargo": "vecina"}, {"piso": 0, "comun": True})',
      opciones: ['False', 'True', 'None'],
      correcta: 1,
      porque: [
        'Es de su piso y es común: la última línea da True.',
        'Eso es: pasa la frontera y la puerta es de todo el mundo.',
        'La función siempre devuelve True o False.',
      ],
    },
    guiado: {
      enunciado: 'Completa **prestar(socio, libro)**: misma biblioteca; el personal, siempre; el resto, si está libre.',
      codigo: `def prestar(socio, libro):
    if socio["biblioteca"] ___ libro["biblioteca"]:
        return False
    if socio["tipo"] == "personal":
        return ___
    if libro["libre"]:
        return True
    return ___`,
      huecos: [
        { ok: ['!='], pista: 'Si son distintas, no hay nada que hacer.' },
        { ok: ['True'], pista: 'El personal sí puede.' },
        { ok: ['False'], pista: 'Nadie dio permiso.' },
      ],
      comprueba: '[prestar({"biblioteca": b, "tipo": t}, {"biblioteca": "A", "libre": l}) for b, t, l in (("B", "personal", True), ("A", "personal", False), ("A", "socio", True), ("A", "socio", False))] == [False, True, True, False]',
    },
  },

  'sg-9': {
    corto: 'Registros sin secretos',
    min: 9,
    ejemplos: [
      'tapar({"correo": "a@b.c", "Clave_Nueva": "gato"})',
      'tapar({"pagos": [{"tarjeta": "4111", "total": 5}]})',
    ],
    video: [
      {
        titulo: 'La idea: el diario que lee toda la oficina',
        codigo: `12:01  entrar  {"correo": "ana@c.com", "clave": "sol123"}
                                                  ▲
          lo lee soporte, se copia a otro servicio
          y se guarda un año`,
        subtitulos: [
          'Un registro, o log, es el diario de tu programa. Sirve para encontrar fallos.',
          'Lo lee mucha gente y acaba copiado en muchos sitios.',
          'Si escribes ahí una contraseña, es como pegarla en la pared.',
        ],
      },
      {
        titulo: '¿Contiene alguna de estas palabras?',
        codigo: `picantes = ("chile", "curry")

any(p in "Salsa de CHILE".lower() for p in picantes)   # True
any(p in "pan con tomate" for p in picantes)           # False`,
        subtitulos: [
          'any da True si al menos una comprobación es verdad.',
          'Pasa a minúsculas antes de comparar: Clave, CLAVE y clave son lo mismo.',
          'Buscas si contiene la palabra, así atrapas también clave_nueva.',
        ],
      },
      {
        titulo: 'Una función que se llama a sí misma',
        codigo: `def contar(cosa):
    if isinstance(cosa, list):
        return sum(contar(x) for x in cosa)
    return 1

contar(["a", ["b", "c"]])      # 3`,
        subtitulos: [
          'Los datos vienen como muñecas rusas: uno dentro de otro.',
          'Si es una lista, la función se llama a sí misma con cada cosa de dentro.',
          'Si no lo es, contesta sin seguir. Esa es la salida.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: tapas los datos DE VERDAD
peticion["clave"] = "***"
entrar(peticion)          # ahora la clave es "***"

# Bien: una copia para el registro
copia = {}
copia["clave"] = "***"`,
        subtitulos: [
          'El error más común: cambiar los datos originales.',
          'Después nadie puede entrar, y no entiendes por qué.',
          'Crea un diccionario nuevo para el registro y deja el otro en paz.',
        ],
      },
    ],
    traza: {
      codigo: `def gritar(cosa):
    if isinstance(cosa, list):
        return [gritar(x) for x in cosa]
    return cosa.upper()
original = ["sol", ["mar"]]
nueva = gritar(original)
print(nueva)
print(original)`,
      notas: {
        2: '¿Es una lista?',
        3: 'Entonces se llama a sí misma con cada cosa.',
        4: 'Si es un texto, lo pasa a mayúsculas.',
        5: 'Una lista con otra lista dentro.',
        6: 'Pide la versión nueva.',
        7: 'La nueva, en mayúsculas por dentro y por fuera.',
        8: 'La original no ha cambiado.',
        fin: 'Misma forma, contenido nuevo.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale original[1]?',
      expr: 'original[1]',
      opciones: ['["MAR"]', '["mar"]', '"mar"'],
      correcta: 1,
      porque: [
        'Ese es el de nueva. La original no se toca.',
        'Eso es: la función creó otra lista.',
        'Es una lista con un texto dentro.',
      ],
    },
    guiado: {
      enunciado: 'Completa **sin_precios(menu)**: copia el menú y cambia los precios por "?", también por dentro.',
      codigo: `def sin_precios(menu):
    if not isinstance(menu, ___):
        return menu
    copia = {}
    for nombre, valor in menu.items():
        if "precio" in nombre.___():
            copia[nombre] = "?"
        else:
            copia[nombre] = ___(valor)
    return copia`,
      huecos: [
        { ok: ['dict'], pista: 'El tipo de los diccionarios.' },
        { ok: ['lower', 'casefold'], pista: 'Para que Precio también cuente.' },
        { ok: ['sin_precios'], pista: 'La función se llama a sí misma.' },
      ],
      comprueba: 'sin_precios({"sopa": {"Precio": 5, "sal": 1}}) == {"sopa": {"Precio": "?", "sal": 1}}',
    },
  },
};
