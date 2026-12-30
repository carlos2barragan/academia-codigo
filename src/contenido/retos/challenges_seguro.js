// Seguridad: proteger lo que construyes. Todo es Python y se corrige ejecutándolo (pruebas/tests_seguro.js).
// Límite de peticiones (bk-5), SQL (bk-7, ops-1), IDOR (antojo-7) y prompt injection (ia-3) ya tienen su reto.

const track = {
  id: 'seguro', part: 5, name: 'Seguridad: proteger lo que construyes', lang: 'python', color: '#F59E0B',
  blurb: 'Datos que entran, contraseñas, permisos y registros: lo que evita los sustos más comunes.',
  levels: { 1: 'Lo que entra', 2: 'Cuentas', 3: 'Permisos y datos' },
};

// Las pruebas no distinguen un azar malo de uno bueno: sin esto no se aprueba.
const GRAVE = { imprescindible: true };

const reto = (id, level, title, resto) => ({ id, track: 'seguro', level, title, ...resto });

const challenges = [
  reto('sg-1', 1, 'El formulario que te hace admin', {
    brief: `Alguien se registra y, además del nombre, manda **"rol": "admin"**. Si guardas todo lo que llega, acabas de regalarle tu aplicación.

Escribe **crear_cuenta(datos)**. Recibe el diccionario que mandó el navegador y devuelve uno **nuevo** con solo tres claves:
- **nombre**: un texto. Quita los espacios de alrededor. Tiene que quedar entre **1 y 40** caracteres.
- **correo**: un texto. Quita los espacios y pásalo a minúsculas. Tiene que llevar **una sola @**, con algo a cada lado, y ningún espacio ni salto de línea por dentro.
- **rol**: siempre **"cliente"**. Lo decides tú, no quien se registra.

Si falta un campo, no es un texto o no cumple, lanza **ValueError**. Lo que venga de más se ignora.`,
    starter: `def crear_cuenta(datos):
    # Así no: guarda todo lo que mandan
    return datos
`,
    solution: `def crear_cuenta(datos):
    nombre = datos.get("nombre")
    correo = datos.get("correo")
    if not isinstance(nombre, str) or not isinstance(correo, str):
        raise ValueError("Falta el nombre o el correo")
    nombre = nombre.strip()
    if not 1 <= len(nombre) <= 40:
        raise ValueError("El nombre debe tener entre 1 y 40 caracteres")
    correo = correo.strip().lower()
    partes = correo.split("@")
    if len(partes) != 2 or not all(partes) or any(c.isspace() for c in correo):
        raise ValueError("El correo no es válido")
    return {"nombre": nombre, "correo": correo, "rol": "cliente"}
`,
    checks: [
      [/isinstance\s*\(|type\s*\(/, 'Compruebas que son textos', 'if not isinstance(nombre, str): raise ValueError(...)', 2],
      [/raise\s+ValueError/, 'Rechazas lo que no vale', 'raise ValueError("mensaje claro")', 2],
      [/["']rol["']\s*(?::|\]\s*=)\s*["']cliente["']/, 'El rol lo pones tú', '"rol": "cliente", sin mirar lo que mandan.', 3],
      [/\.strip\s*\(\s*\)/, 'Quitas los espacios', 'nombre.strip()'],
      [/\b40\b/, 'Pones un máximo', '1 <= len(nombre) <= 40'],
    ],
    hints: [
      'datos.get("nombre") da None si no viene, sin romperse.',
      'Primero comprueba que es un texto. Después ya puedes usar strip().',
      'correo.split("@") da dos trozos si hay una sola @. Mira que ninguno esté vacío.',
      'Un salto de línea dentro del correo sirve para colar datos al enviar mensajes: any(c.isspace() for c in correo) lo encuentra.',
    ],
    learn: ['Asignación masiva', 'Lista de lo permitido', 'Validar en el servidor'],
    search: ['cheatsheetseries.owasp.org Mass Assignment', 'cheatsheetseries.owasp.org Input Validation'],
  }),
  reto('sg-2', 1, 'El comentario que ejecuta código (XSS)', {
    brief: `Tu página enseña comentarios. Alguien escribe **<script>...</script>** y se ejecuta en el navegador de quien lo lee.

Escribe **comentario_html(autor, texto, web=None)**. Devuelve:

~~~
<p><b>AUTOR</b>: TEXTO</p>
~~~

y, si la web es válida:

~~~
<p><b>AUTOR</b>: TEXTO <a href="WEB">web</a></p>
~~~

- **Escapa** el autor, el texto y la web con **html.escape**.
- La web solo vale si empieza por **http://** o **https://**, sin importar las mayúsculas. Si no, no pongas enlace.`,
    starter: `import html


def comentario_html(autor, texto, web=None):
    return f"<p><b>{autor}</b>: {texto}</p>"
`,
    solution: `import html


def comentario_html(autor, texto, web=None):
    enlace = ""
    if web and web.lower().startswith(("http://", "https://")):
        enlace = f' <a href="{html.escape(web)}">web</a>'
    return f"<p><b>{html.escape(autor)}</b>: {html.escape(texto)}{enlace}</p>"
`,
    checks: [
      [/html\.escape\s*\([\s\S]*html\.escape\s*\([\s\S]*html\.escape\s*\(|\bescape\s*\([\s\S]*\bescape\s*\([\s\S]*\bescape\s*\(/, 'Escapas los tres datos', 'html.escape(autor), html.escape(texto) y html.escape(web)', 3],
      [/https:\/\/|["']https["']/, 'Solo aceptas http y https', 'web.lower().startswith(("http://", "https://"))', 3],
      [/\.lower\s*\(|\.casefold\s*\(|urlsplit|urlparse/, 'No te engañan con mayúsculas', 'web.lower() antes de comparar.'],
    ],
    hints: [
      'html.escape cambia < por &lt; y las comillas por &quot;.',
      'startswith acepta varias opciones si le das una tupla.',
      'javascript:alert(1) no lleva ni un <. Escapar no lo para: por eso compruebas cómo empieza.',
    ],
    learn: ['XSS', 'Escapar al mostrar', 'Enlaces peligrosos'],
    search: ['cheatsheetseries.owasp.org Cross Site Scripting Prevention', 'docs.python.org html.escape'],
  }),
  reto('sg-3', 1, 'El archivo que se sale de su carpeta', {
    brief: `Tu web sirve las fotos de una carpeta. Alguien pide **../../.env** y se lleva tus claves.

Escribe **ruta_segura(carpeta, pedido)**. Las rutas son de Linux, con barras **/**, y carpeta no acaba en barra.

1. Si pedido lleva una **barra invertida** o un **carácter nulo** ("\\0"), lanza **ValueError**.
2. Une las dos partes y calcula la ruta final con **posixpath.join** y **posixpath.normpath**.
3. Si la ruta final no está **dentro** de carpeta, lanza **ValueError**. La propia carpeta tampoco vale.
4. Devuelve la ruta final.

Cuidado: **/datos/fotos-privadas** empieza por **/datos/fotos**, pero no está dentro.`,
    starter: `import posixpath


def ruta_segura(carpeta, pedido):
    return carpeta + "/" + pedido
`,
    solution: `import posixpath


def ruta_segura(carpeta, pedido):
    if "\\\\" in pedido or "\\0" in pedido:
        raise ValueError("Nombre no válido")
    final = posixpath.normpath(posixpath.join(carpeta, pedido))
    if not final.startswith(carpeta + "/"):
        raise ValueError("Fuera de la carpeta")
    return final
`,
    checks: [
      [/normpath\s*\(/, 'Calculas la ruta final', 'posixpath.normpath resuelve los ".."', 3],
      [/startswith\s*\([\s\S]*?["']\/["']|commonpath/, 'Compruebas que sigue dentro', 'final.startswith(carpeta + "/"), con la barra.', 3],
      [/raise\s+ValueError/, 'Rechazas en vez de arreglar', 'raise ValueError("Fuera de la carpeta")', 2],
    ],
    hints: [
      'normpath("/a/b/../c") da "/a/c". Primero une y resuelve; después comprueba.',
      'Quitar los ".." del texto no sirve: "....//" se convierte en "../".',
      'La barra final en carpeta + "/" es lo que distingue fotos de fotos-privadas.',
    ],
    learn: ['Path traversal', 'Comprobar la ruta final', 'Rechazar mejor que limpiar'],
    search: ['owasp.org Path Traversal', 'docs.python.org os.path.normpath'],
  }),
  reto('sg-4', 1, 'Tu servidor no hace recados (SSRF)', {
    brief: `Tu app deja pegar el enlace de una foto y **tu servidor** la descarga. Alguien pega **http://localhost:5432** y tu servidor llama a tu propia base de datos.

Escribe **url_permitida(url, dominios)**. Devuelve **True** solo si se cumple todo:
- usa **https**,
- su dominio está en **dominios**, comparado **entero** y sin importar mayúsculas,
- no lleva usuario ni contraseña (como en https://ana@sitio.com),
- no indica puerto, o es el **443**.

En cualquier otro caso devuelve **False**, también si la dirección está mal escrita. No debe lanzar errores.`,
    starter: `from urllib.parse import urlsplit


def url_permitida(url, dominios):
    # Así no: "https://misfotos.com.malo.net" también lo contiene
    return any(d in url for d in dominios)
`,
    solution: `from urllib.parse import urlsplit


def url_permitida(url, dominios):
    try:
        partes = urlsplit(url)
        puerto = partes.port
    except ValueError:
        return False
    if partes.scheme != "https":
        return False
    if partes.username is not None or partes.password is not None:
        return False
    if puerto not in (None, 443):
        return False
    return partes.hostname in {d.lower() for d in dominios}
`,
    checks: [
      [/urlsplit\s*\(|urlparse\s*\(/, 'Separas la dirección en partes', 'partes = urlsplit(url)', 2],
      [/\.hostname\b/, 'Miras el dominio de verdad', 'partes.hostname ya viene en minúsculas y sin puerto.', 3],
      [/["']https["']/, 'Exiges https', 'partes.scheme != "https"', 2],
      [/\.username\b|["']@["']/, 'Rechazas usuario y contraseña', 'partes.username is not None', 1],
      [/\.port\b/, 'Miras el puerto', 'partes.port vale None si no se indica.', 1],
      [/except/, 'Una dirección rota no te tumba', 'urlsplit y .port lanzan ValueError con direcciones mal escritas.', 2],
    ],
    hints: [
      'urlsplit(url) te da scheme, hostname, port y username.',
      'No busques el dominio dentro del texto. Compara hostname entero con la lista.',
      'partes.port también puede lanzar ValueError, por ejemplo con el puerto 99999: léelo dentro del try.',
    ],
    learn: ['SSRF', 'Lista de destinos', 'Leer una URL por partes'],
    search: ['cheatsheetseries.owasp.org Server Side Request Forgery', 'docs.python.org urllib.parse'],
  }),

  reto('sg-5', 2, 'Guardar una contraseña sin guardarla', {
    brief: `Si te roban la base de datos, que no se lleven las contraseñas. Se guarda una **huella** hecha con una función lenta y una **sal** distinta por persona.

La función lenta ya te la dan: **derivar(clave, sal)** recibe dos **bytes** y devuelve bytes. En un proyecto real sería scrypt o Argon2id.

1. **guardar(clave, derivar)**: crea una sal nueva de **16 bytes** con **secrets.token_bytes** y devuelve el texto **"SAL$HUELLA"**, las dos en hexadecimal (**.hex()**).
2. **comprobar(clave, guardada, derivar)**: saca la sal del texto, repite la huella y devuelve True si coincide. Compara con **hmac.compare_digest**. Si el texto guardado está roto, devuelve **False**.

La clave llega como texto: pásala a bytes con **.encode()**.`,
    starter: `import hmac
import secrets


def guardar(clave, derivar):
    return clave


def comprobar(clave, guardada, derivar):
    return clave == guardada
`,
    solution: `import hmac
import secrets


def guardar(clave, derivar):
    sal = secrets.token_bytes(16)
    huella = derivar(clave.encode(), sal)
    return f"{sal.hex()}\${huella.hex()}"


def comprobar(clave, guardada, derivar):
    try:
        sal, huella = [bytes.fromhex(parte) for parte in guardada.split("$")]
    except ValueError:
        return False
    return hmac.compare_digest(derivar(clave.encode(), sal), huella)
`,
    checks: [
      [/\b(?:token_bytes|urandom)\s*\(/, 'La sal es al azar de verdad', 'secrets.token_bytes(16). El módulo random se puede adivinar.', 3, GRAVE],
      [/derivar\s*\([\s\S]*derivar\s*\(/, 'Usas la función lenta las dos veces', 'Al guardar y al comprobar, con la misma sal.', 2],
      [/compare_digest\s*\(/, 'Comparas sin dar pistas', 'hmac.compare_digest(a, b) tarda lo mismo acierte o falle.', 2, GRAVE],
      [/except/, 'Un registro roto da False', 'bytes.fromhex lanza ValueError si el texto no es hexadecimal.'],
    ],
    hints: [
      'La sal no es secreta: se guarda al lado de la huella. Sirve para que dos claves iguales no se parezcan.',
      'No se puede deshacer la huella. Para comprobar, la repites con la sal guardada.',
      'guardada.split("$") te da las dos partes, y bytes.fromhex las convierte.',
    ],
    learn: ['Huella con sal', 'Función lenta', 'Comparación en tiempo constante'],
    search: ['cheatsheetseries.owasp.org Password Storage', 'docs.python.org hashlib.scrypt'],
  }),
  reto('sg-6', 2, 'Frenar a quien prueba contraseñas', {
    brief: `Un programa prueba mil contraseñas por minuto contra la cuenta de Ana. Hay que hacerle esperar, sin dejar fuera a Ana para siempre.

Escribe la clase **FrenoAcceso(maximo=5, espera=300)**. El tiempo, **ahora**, llega en segundos.

- **puede(cuenta, ahora)**: True si se puede intentar entrar.
- **fallo(cuenta, ahora)**: apunta un intento fallido. Al llegar a **maximo** fallos seguidos, la cuenta espera **espera** segundos.
- **acierto(cuenta)**: borra los fallos de esa cuenta.

Al terminar la espera (ahora igual o mayor), puede intentarlo otra vez y vuelve a tener **maximo** intentos.
Las cuentas no se afectan entre sí. **" Ana@Correo.com"** y **"ana@correo.com"** son la **misma** cuenta: quita espacios y mayúsculas.`,
    starter: `class FrenoAcceso:
    def __init__(self, maximo=5, espera=300):
        self.maximo = maximo
        self.espera = espera

    def puede(self, cuenta, ahora):
        return True

    def fallo(self, cuenta, ahora):
        pass

    def acierto(self, cuenta):
        pass
`,
    solution: `class FrenoAcceso:
    def __init__(self, maximo=5, espera=300):
        self.maximo = maximo
        self.espera = espera
        self.fallos = {}
        self.hasta = {}

    def _nombre(self, cuenta):
        return cuenta.strip().lower()

    def puede(self, cuenta, ahora):
        cuenta = self._nombre(cuenta)
        return cuenta not in self.hasta or ahora >= self.hasta[cuenta]

    def fallo(self, cuenta, ahora):
        cuenta = self._nombre(cuenta)
        self.fallos[cuenta] = self.fallos.get(cuenta, 0) + 1
        if self.fallos[cuenta] >= self.maximo:
            self.hasta[cuenta] = ahora + self.espera
            self.fallos[cuenta] = 0

    def acierto(self, cuenta):
        cuenta = self._nombre(cuenta)
        self.fallos.pop(cuenta, None)
        self.hasta.pop(cuenta, None)
`,
    checks: [
      [/\.lower\s*\(|\.casefold\s*\(/, 'Una cuenta, un contador', 'Sin esto, ANA@correo.com tendría intentos nuevos.', 2],
      [/self\.maximo[\s\S]*self\.maximo/, 'Frenas al llegar al máximo', 'if self.fallos[cuenta] >= self.maximo:', 2],
      [/\+\s*self\.espera|self\.espera\s*\+/, 'La espera tiene final', 'ahora + self.espera', 2],
      [/\.pop\s*\(|\bdel\s|=\s*0\b/, 'Un acierto borra los fallos', 'self.fallos.pop(cuenta, None)'],
    ],
    hints: [
      'Necesitas dos diccionarios: cuántos fallos lleva cada cuenta y hasta cuándo espera.',
      'Limpia el nombre en un solo método y úsalo en los tres.',
      'Al empezar la espera, pon los fallos a 0: así, cuando termine, vuelve a tener todos los intentos.',
    ],
    learn: ['Fuerza bruta', 'Espera temporal', 'Normalizar antes de contar'],
    search: ['cheatsheetseries.owasp.org Authentication', 'owasp.org Blocking Brute Force Attacks'],
  }),
  reto('sg-7', 2, '"Olvidé mi contraseña", sin puerta trasera', {
    brief: `El enlace de recuperación vale tanto como la contraseña. Tiene que ser imposible de adivinar, caducar y servir **una sola vez**.

Escribe la clase **Recuperacion(duracion=1800)**, con el tiempo en segundos:

- **crear(correo, ahora)**: crea un código con **secrets.token_urlsafe(32)** y lo devuelve. Guarda solo su **huella SHA-256**, nunca el código. Si esa persona ya tenía otro código, el anterior deja de valer.
- **usar(codigo, ahora)**: devuelve el **correo** si el código existe y no ha caducado. Si no, **None**. Una vez usado, ya no vale.

Un código caduca cuando han pasado **duracion** segundos o más.`,
    starter: `import hashlib
import secrets


class Recuperacion:
    def __init__(self, duracion=1800):
        self.duracion = duracion
        self.codigos = {}

    def crear(self, correo, ahora):
        codigo = "1234"
        self.codigos[codigo] = correo
        return codigo

    def usar(self, codigo, ahora):
        return self.codigos.get(codigo)
`,
    solution: `import hashlib
import secrets


class Recuperacion:
    def __init__(self, duracion=1800):
        self.duracion = duracion
        self.codigos = {}

    def _huella(self, codigo):
        return hashlib.sha256(codigo.encode()).hexdigest()

    def crear(self, correo, ahora):
        self.codigos = {h: dato for h, dato in self.codigos.items() if dato[0] != correo}
        codigo = secrets.token_urlsafe(32)
        self.codigos[self._huella(codigo)] = (correo, ahora + self.duracion)
        return codigo

    def usar(self, codigo, ahora):
        dato = self.codigos.pop(self._huella(codigo), None)
        if dato is None:
            return None
        correo, caduca = dato
        return correo if ahora < caduca else None
`,
    checks: [
      [/\btoken_urlsafe\s*\(/, 'El código no se puede adivinar', 'secrets.token_urlsafe(32). El módulo random se puede adivinar.', 3, GRAVE],
      [/sha256\s*\(/, 'Guardas la huella, no el código', 'hashlib.sha256(codigo.encode()).hexdigest()', 3, GRAVE],
      [/\.pop\s*\(|\bdel\s/, 'Sirve una sola vez', 'self.codigos.pop(huella, None) lo busca y lo borra a la vez.', 2],
      [/self\.duracion[\s\S]*self\.duracion/, 'Caduca', 'Guarda ahora + self.duracion junto al correo.', 2],
    ],
    hints: [
      'Haz un método que calcule la huella y úsalo al crear y al usar.',
      'pop(huella, None) devuelve el dato y lo borra. Si no está, da None.',
      'Antes de crear uno nuevo, quita los códigos de ese correo.',
    ],
    learn: ['Códigos de un solo uso', 'Huella de un secreto', 'Caducidad'],
    search: ['cheatsheetseries.owasp.org Forgot Password', 'docs.python.org secrets'],
  }),

  reto('sg-8', 3, 'Lo que no está permitido, está prohibido', {
    brief: `Varias empresas usan tu aplicación de documentos. Escribe **puede(usuario, accion, documento)**, el **único** sitio donde se deciden los permisos.

~~~
usuario   = {"id": 7, "empresa": "norte", "rol": "empleado"}     # o "admin"
documento = {"empresa": "norte", "autor": 7, "publicado": False}
~~~

Las reglas:
1. Sin usuario (**None**), nada.
2. **Otra empresa**, nada. Ni siquiera con rol admin.
3. Solo existen las acciones **"leer"**, **"editar"** y **"borrar"**. Cualquier otra, nada.
4. Un **admin** puede hacer las tres.
5. Quien es **autor** puede leer y editar.
6. El resto puede leer si está **publicado**.
7. Todo lo demás, **False**.`,
    starter: `def puede(usuario, accion, documento):
    if usuario["rol"] == "admin":
        return True
    return True
`,
    solution: `def puede(usuario, accion, documento):
    if usuario is None:
        return False
    if usuario["empresa"] != documento["empresa"]:
        return False
    if accion not in ("leer", "editar", "borrar"):
        return False
    if usuario["rol"] == "admin":
        return True
    if usuario["id"] == documento["autor"] and accion in ("leer", "editar"):
        return True
    if accion == "leer" and documento["publicado"]:
        return True
    return False
`,
    checks: [
      [/\[\s*["']empresa["']\s*\][\s\S]*["']admin["']/, 'La empresa se mira antes que el rol', 'La frontera entre empresas va primero.', 3],
      [/not\s+in\s*[\(\[{]|ACCIONES|not\s+in\s+\w+/, 'Las acciones desconocidas se niegan', 'if accion not in ("leer", "editar", "borrar"): return False', 2],
      [/\[\s*["']autor["']\s*\]/, 'Compruebas de quién es', 'usuario["id"] == documento["autor"]', 2],
      [/return\s+(?:False|bool\s*\(|accion|\()[^\n]*\s*$/, 'Al final, se niega', 'La última línea es return False.', 2],
    ],
    hints: [
      'Empieza por lo que niega: sin usuario, otra empresa, acción desconocida.',
      'Después, cada permiso en su propio if, con return True.',
      'Si la función llega al final, nadie dio permiso: return False.',
    ],
    learn: ['Negar por defecto', 'Aislar empresas', 'Permisos en un solo sitio'],
    search: ['cheatsheetseries.owasp.org Authorization', 'owasp.org Broken Access Control 2025'],
  }),
  reto('sg-9', 3, 'Registros que no cuentan secretos', {
    brief: `Guardas en el log cada petición para encontrar fallos. Sin querer, estás guardando también contraseñas y tarjetas.

Escribe **tapar(datos)**. Devuelve una **copia** en la que se tapa con **"***"** el valor de toda clave que **contenga** alguna de estas palabras, sin importar mayúsculas:

**clave · contraseña · password · token · secreto · tarjeta · cookie · authorization · api_key**

- Funciona por dentro: diccionarios dentro de diccionarios y dentro de **listas**.
- Lo que no es diccionario ni lista se devuelve igual.
- **No cambies** los datos originales: el resto del programa los necesita.

La lista siempre se quedará corta. En tus proyectos, mejor escribe solo los campos que eliges.

Ejemplo: tapar({"correo": "a@b.c", "Clave_Nueva": "gato"}) devuelve {"correo": "a@b.c", "Clave_Nueva": "***"}.`,
    starter: `PALABRAS = ("clave", "contraseña", "password", "token", "secreto", "tarjeta",
            "cookie", "authorization", "api_key")


def tapar(datos):
    return datos
`,
    solution: `PALABRAS = ("clave", "contraseña", "password", "token", "secreto", "tarjeta",
            "cookie", "authorization", "api_key")


def tapar(datos):
    if isinstance(datos, list):
        return [tapar(x) for x in datos]
    if not isinstance(datos, dict):
        return datos
    copia = {}
    for nombre, valor in datos.items():
        if any(p in str(nombre).lower() for p in PALABRAS):
            copia[nombre] = "***"
        else:
            copia[nombre] = tapar(valor)
    return copia
`,
    checks: [
      [/tapar\s*\([\s\S]*tapar\s*\(/, 'Miras también por dentro', 'La función se llama a sí misma: tapar(valor)', 3],
      [/\.lower\s*\(|\.casefold\s*\(/, 'No importan las mayúsculas', 'nombre.lower()', 2],
      [/isinstance\s*\([^)]*list/, 'Recorres las listas', 'if isinstance(datos, list): return [tapar(x) for x in datos]', 2],
      [/["']\*\*\*["']/, 'Tapas el valor', 'copia[nombre] = "***"', 2],
    ],
    hints: [
      'Hay tres casos: una lista, un diccionario y todo lo demás.',
      'Una función puede llamarse a sí misma para mirar lo que hay dentro.',
      'Crea un diccionario nuevo y ve llenándolo. Así el original no cambia.',
    ],
    learn: ['Datos sensibles en logs', 'Recursión', 'No cambiar el original'],
    search: ['cheatsheetseries.owasp.org Logging', 'docs.python.org logging'],
  }),
];

module.exports = { track, challenges };
