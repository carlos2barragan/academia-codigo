// El recorrido "Mira → Entiende → Practica guiado" de Pagos, Google y microservicios (pg-1 a pg-12).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.
// En Python, los pasos salen de ejecutar el código (npm run trazas). En JavaScript y YAML van a mano.

module.exports = {
  'pg-1': {
    corto: 'El botón de pagar',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la caja no está en tu tienda',
        codigo: `cliente ── "quiero pagar" ──▶ tu página
tu página ── qué compra ────▶ tu servidor
tu servidor ── cuánto es ───▶ pasarela
tu página ◀── dirección ───── tu servidor
cliente ── escribe la tarjeta en la pasarela`,
        subtitulos: [
          'Una pasarela de pago cobra por ti: Stripe, Mercado Pago, Wompi, PayU.',
          'La tarjeta se escribe en su página. Por la tuya no pasa nunca.',
          'Tu página solo pide a tu servidor que lo prepare y abre la dirección que recibe.',
        ],
      },
      {
        titulo: 'Mandar datos con fetch',
        codigo: `const r = await fetch('/api/votos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ pelicula: 'coco' }),
});
if (!r.ok) throw new Error('No se guardó el voto');
const datos = await r.json();`,
        subtitulos: [
          'method POST significa "te mando algo nuevo".',
          'La cabecera avisa de que el cuerpo es JSON. JSON.stringify convierte el objeto en texto.',
          'fetch no se queja con un error 500. Tienes que mirar r.ok tú.',
          'Al final, r.json() abre la respuesta. También se espera con await.',
        ],
      },
      {
        titulo: 'Un clic, un pedido',
        codigo: `async function votar(boton) {
  boton.disabled = true;      // ya no se puede pulsar
  try {
    await enviarVoto();
  } catch (error) {
    boton.disabled = false;   // falló: puede repetir
  }
}`,
        subtitulos: [
          'La gente pulsa dos veces cuando algo tarda. Con un pago, eso da miedo.',
          'Desactiva el botón antes de pedir nada.',
          'Si falla, actívalo otra vez y explica qué ha pasado.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// Mal: la nota del examen la decide el navegador
body: JSON.stringify({ alumno: 7, nota: 10 })

// Bien: mandas las respuestas y corrige el servidor
body: JSON.stringify({ alumno: 7, respuestas })`,
        subtitulos: [
          'El error más común: fiarse de lo que calcula el navegador.',
          'Con F12, cualquiera cambia ese número antes de enviarlo.',
          'Manda solo lo que la persona elige. Lo que vale dinero lo decide el servidor.',
        ],
      },
    ],
    traza: {
      codigo: `boton.disabled = true;
const r = await fetch('/api/votos', { method: 'POST', body });
if (!r.ok) throw new Error('No se guardó');
const datos = await r.json();
mensaje.textContent = datos.total + ' votos';`,
      titulo: 'Alguien vota y todo va bien',
      rotulo: 'En la página',
      pasos: [
        { l: 1, m: [['botón', 'desactivado']], nota: 'Lo primero. Un segundo clic ya no hace nada.' },
        { l: 2, m: [['botón', 'desactivado'], ['r', 'respuesta 201']], nota: 'La petición sale y await espera la respuesta.' },
        { l: 3, m: [['r.ok', 'true']], nota: 'ok es true con los estados del 200 al 299. No se lanza el error.' },
        { l: 4, m: [['datos', '{ total: 58 }']], nota: 'La respuesta pasa de texto a objeto.' },
        { l: 5, m: [['datos', '{ total: 58 }']], s: '58 votos', nota: 'Ya se puede enseñar.' },
      ],
    },
    quiz: {
      pregunta: 'El servidor responde con un error 500. ¿Qué hace fetch por su cuenta?',
      opciones: ['Lanza un error y salta a catch', 'Nada: devuelve la respuesta con ok en false', 'Lo intenta otra vez'],
      correcta: 1,
      porque: [
        'Solo lanza un error si no hay conexión. Un 500 es una respuesta que sí llegó.',
        'Eso es. Por eso escribes tú el if (!r.ok).',
        'fetch no reintenta nunca solo.',
      ],
    },
    guiado: {
      enunciado: 'Completa el envío de una **encuesta**: solo viajan el número de la pregunta y la opción.',
      codigo: `async function enviar(respuestas, boton) {
  boton.___ = true;
  try {
    const lista = respuestas.map((x) => ({ pregunta: x.pregunta, opcion: x.opcion }));
    const r = await fetch('/api/encuesta', {
      method: '___',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.___({ lista }),
    });
    if (!r.___) throw new Error('No se envió');
  } catch (error) {
    boton.disabled = ___;
  }
}`,
      huecos: [
        { ok: ['disabled'], pista: '"Desactivado" en inglés.' },
        { ok: ['POST'], pista: 'El método para mandar algo nuevo, en mayúsculas.' },
        { ok: ['stringify'], pista: 'Convierte un objeto en texto JSON.' },
        { ok: ['ok'], pista: 'Dos letras: dice si el estado es bueno.' },
        { ok: ['false'], pista: 'Si falló, el botón tiene que volver a funcionar.' },
      ],
    },
  },

  'pg-2': {
    corto: 'Calcular el importe',
    min: 9,
    ejemplos: [
      'calcular_cobro([{"id": "cafe", "cantidad": 2}, {"id": "pan", "cantidad": 3}], {"cafe": "4.50", "pan": "1.10"})',
      'calcular_cobro([{"id": "cafe", "cantidad": 1, "precio": "0.01"}], {"cafe": "4.50"})',
    ],
    video: [
      {
        titulo: 'La idea: el precio está en la caja',
        codigo: `cliente:  "Me llevo 2 entradas, y valen 0.01"
taquilla: "2 entradas. Mi lista dice 7.25 cada una"

→ cobra 14.50`,
        subtitulos: [
          'En una taquilla, el cliente dice cuántas quiere. El precio lo mira quien cobra.',
          'Tu servidor es la taquilla. El navegador es el cliente.',
          'Si el pedido trae un precio, no lo discutas: simplemente no lo mires.',
        ],
      },
      {
        titulo: 'Dinero sin decimales rotos',
        codigo: `0.1 + 0.2              # 0.30000000000000004
int(19.99 * 100)       # 1998  ← falta un centavo

from decimal import Decimal
int(Decimal("19.99") * 100)   # 1999`,
        subtitulos: [
          'float guarda los decimales de forma aproximada. Con dinero, eso pierde centavos.',
          'Decimal calcula como lo harías a mano.',
          'Dale el número como texto, entre comillas. Si le das un float, hereda el error.',
        ],
      },
      {
        titulo: 'Rechazar antes de calcular',
        codigo: `def entradas(cuantas):
    if type(cuantas) is not int:
        raise ValueError("Tiene que ser un número entero")
    if not 1 <= cuantas <= 8:
        raise ValueError("De 1 a 8")
    return cuantas`,
        subtitulos: [
          'raise ValueError para la función y explica qué estaba mal.',
          'Primero el tipo y después el rango. Comparar un texto con un número da otro error.',
          'Sin mínimo, alguien pide -3 y le debes dinero.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: la pasarela espera centavos
importe = 14.50      # cobra 14 centavos, o da error

# Bien
importe = 1450`,
        subtitulos: [
          'El error más común: mandar 14.50 cuando la pasarela espera 1450.',
          'Casi todas trabajan en la unidad más pequeña de la moneda.',
          'Guarda el dinero siempre como entero en centavos y no tendrás dudas.',
        ],
      },
    ],
    traza: {
      codigo: `from decimal import Decimal
tarifas = {"adulto": "7.25", "infantil": "3.99"}
entradas = [("adulto", 2), ("infantil", 1)]
total = 0
for tipo, cuantas in entradas:
    centavos = int(Decimal(tarifas[tipo]) * 100)
    total += centavos * cuantas
print(total)`,
      notas: {
        1: 'Trae Decimal, que no pierde centavos.',
        2: 'Los precios son tuyos y van como texto.',
        3: 'Lo que pide el cliente: tipo y cuántas. Sin precios.',
        4: 'El total empieza en 0 centavos.',
        5: 'Coge una línea del pedido.',
        6: 'Busca el precio en tu lista y lo pasa a centavos.',
        7: 'Suma los centavos por la cantidad.',
        8: 'Enseña el total en centavos.',
        fin: 'Son 1849 centavos, es decir, 18.49.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale int(Decimal(tarifas["infantil"]) * 100)?',
      expr: 'int(Decimal(tarifas["infantil"]) * 100)',
      opciones: ['398', '399', '3.99'],
      correcta: 1,
      porque: [
        'Eso podría pasar con float. Decimal no pierde el centavo.',
        'Eso es: 3.99 son 399 centavos exactos.',
        'Al multiplicar por 100 y usar int, queda un entero en centavos.',
      ],
    },
    guiado: {
      enunciado: 'Completa **cobrar_fotos(tamano, copias)**: devuelve centavos y rechaza lo que no vale.',
      codigo: `from decimal import Decimal

PRECIOS = {"pequena": "0.35", "grande": "1.15"}

def cobrar_fotos(tamano, copias):
    if tamano not in ___:
        raise ValueError("Tamaño desconocido")
    if type(copias) is not ___ or copias < 1:
        ___ ValueError("Copias no válidas")
    return int(___(PRECIOS[tamano]) * 100) * copias`,
      huecos: [
        { ok: ['PRECIOS'], pista: 'El diccionario con lo que vendes.' },
        { ok: ['int'], pista: 'El tipo de los números enteros.' },
        { ok: ['raise'], pista: 'La palabra que lanza un error.' },
        { ok: ['Decimal'], pista: 'El que calcula sin perder centavos.' },
      ],
      comprueba: 'cobrar_fotos("grande", 3) == 345 and cobrar_fotos("pequena", 1) == 35',
    },
  },

  'pg-3': {
    corto: 'Pedir el pago a la pasarela',
    min: 11,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: dos llaves distintas',
        codigo: `pk_...   clave pública   → puede verse en la página
sk_...   clave secreta   → solo en el servidor

const correo = new Correo(process.env.CORREO_CLAVE);`,
        subtitulos: [
          'La pasarela te da una clave pública y otra secreta.',
          'Con la secreta se cobra y se devuelve dinero. Es la llave de la caja.',
          'Vive en una variable de entorno: process.env la lee al arrancar.',
          'Las dos vienen también en versión de prueba, que no mueve dinero de verdad.',
        ],
      },
      {
        titulo: 'Primero apunta, después llama',
        codigo: `const cita = await citas.crear({ estado: 'por confirmar' });
const sala = await salas.reservar({ referencia: cita.id });`,
        subtitulos: [
          'Guarda tu registro antes de llamar a otra empresa.',
          'Así tienes un id propio, y se lo das como referencia.',
          'Si la llamada falla, te queda algo que puedes revisar.',
          'Cuando la otra empresa te escriba, repetirá tu referencia y sabrás de qué habla.',
        ],
      },
      {
        titulo: 'Una página de pago hecha por ellos',
        codigo: `const sesion = await stripe.checkout.sessions.create({
  mode: 'subscription',
  line_items: [{ price: 'price_revista_mensual', quantity: 1 }],
  success_url: 'https://revista.example/bienvenida',
});
sesion.url   // aquí se paga`,
        subtitulos: [
          'Creas una sesión de pago y te dan una dirección: sesion.url.',
          'mode dice de qué tipo es: un pago único o, como aquí, una suscripción.',
          'line_items es una lista con lo que se cobra.',
          'Si el precio no está dado de alta en Stripe, se describe allí mismo con price_data.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// Mal: dar el libro porque alguien abrió /bienvenida
app.get('/bienvenida', (req, res) => entregarRevista(req));

// Bien: /bienvenida solo da las gracias
// la entrega la hace el aviso firmado (webhook)`,
        subtitulos: [
          'El error más común: creer que volver a success_url significa haber pagado.',
          'Es una dirección normal. Cualquiera puede escribirla en el navegador.',
          'Y al revés: alguien paga, cierra la ventana y nunca llega a esa página.',
          'La confirmación buena llega por otro lado: el webhook.',
        ],
      },
    ],
    traza: {
      codigo: `app.post('/api/citas', async (req, res) => {
  const minutos = duracion(req.body.tratamiento);
  const cita = await citas.crear({ minutos });
  const sala = await salas.reservar({ minutos, referencia: cita.id });
  res.json({ puerta: sala.puerta });
});`,
      titulo: 'Alguien pide cita para un masaje',
      rotulo: 'En el servidor',
      pasos: [
        { l: 1, m: [['llega', '{ tratamiento: "espalda" }']], nota: 'Del navegador solo viene qué quiere la persona.' },
        { l: 2, m: [['minutos', '45']], nota: 'La duración la busca el servidor en su lista.' },
        { l: 3, m: [['minutos', '45'], ['cita.id', '"c81"']], nota: 'La cita se guarda y ya tiene id.' },
        { l: 4, m: [['cita.id', '"c81"'], ['sala.puerta', '3']], nota: 'Se llama al otro sistema con ese id como referencia.' },
        { l: 5, m: [['responde', '{ puerta: 3 }']], s: '{"puerta":3}', nota: 'El navegador recibe solo lo que necesita.' },
      ],
    },
    quiz: {
      pregunta: '¿Dónde pones la clave secreta de la pasarela?',
      opciones: ['En el JavaScript de la página, con un nombre raro', 'En una variable de entorno del servidor', 'En un comentario del código, para no perderla'],
      correcta: 1,
      porque: [
        'Todo lo que llega al navegador se puede leer, se llame como se llame.',
        'Eso es. No está en el código, así que tampoco acaba en Git.',
        'Un comentario se sube a Git igual que el resto.',
      ],
    },
    guiado: {
      enunciado: 'Completa la ruta que crea un **curso** y pide su diploma a otra empresa.',
      codigo: `const diplomas = new Diplomas(process.___.DIPLOMAS_CLAVE);

app.post('/api/diplomas', async (req, res) => {
  const horas = horasDelCurso(req.___.curso);
  const alta = await registro.crear({ horas, estado: 'en camino' });
  const diploma = ___ diplomas.create({ hours: horas, reference: alta.___ });
  res.___({ url: diploma.url });
});`,
      huecos: [
        { ok: ['env'], pista: 'Tres letras: el entorno, donde viven los secretos.' },
        { ok: ['body'], pista: 'La parte de la petición con los datos enviados.' },
        { ok: ['await'], pista: 'Hay que esperar a la otra empresa.' },
        { ok: ['id'], pista: 'Lo que identifica tu registro.' },
        { ok: ['json'], pista: 'El método que responde datos.' },
      ],
    },
  },

  'pg-4': {
    corto: 'Comprobar la firma',
    min: 11,
    ejemplos: [
      'aviso_valido(b"{}", "t=1000,v1=abc", "secreto", 1010)',
      'aviso_valido(b"{}", "sin firma", "secreto", 1010)',
    ],
    video: [
      {
        titulo: 'La idea: un sello de lacre',
        codigo: `mensaje + secreto ──▶ HMAC ──▶ sello

"Ven a las 5" + "llave" ──▶ 9f2c...
"Ven a las 6" + "llave" ──▶ 41ab...   (otro sello)`,
        subtitulos: [
          'La pasarela te avisa llamando a una dirección tuya. Esa dirección es pública.',
          'Para saber que es ella, cada aviso trae un sello.',
          'El sello mezcla el mensaje con un secreto que solo tenéis los dos.',
          'Si alguien cambia una letra, el sello deja de cuadrar.',
        ],
      },
      {
        titulo: 'Hacer el sello en Python',
        codigo: `import hashlib, hmac

clave = "llave".encode()        # texto → bytes
nota = "Ven a las 5".encode()
sello = hmac.new(clave, nota, hashlib.sha256).hexdigest()
len(sello)   # 64`,
        subtitulos: [
          'hmac trabaja con bytes. encode convierte un texto en bytes.',
          'hashlib.sha256 es la receta con la que se mezcla.',
          'hexdigest lo escribe con 64 letras y números.',
        ],
      },
      {
        titulo: 'Separar la etiqueta',
        codigo: `etiqueta = "peso=20,color=azul,color=rojo"
for trozo in etiqueta.split(","):
    nombre, _, valor = trozo.partition("=")

# peso 20 · color azul · color rojo`,
        subtitulos: [
          'La cabecera trae varias cosas unidas por comas.',
          'split la corta en trozos. partition separa nombre y valor por el primer =.',
          'Un nombre puede salir dos veces. Guarda esos valores en una lista.',
          'Pasa cuando la pasarela cambia de secreto: firma con el viejo y con el nuevo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `cuerpo = b'{"a": 1,  "b": 2}'      # así llegó

otra_vez = json.dumps(json.loads(cuerpo)).encode()
otra_vez == cuerpo                 # False: cambió un espacio`,
        subtitulos: [
          'El error más común: firmar un JSON que has abierto y vuelto a escribir.',
          'Dice lo mismo, pero no son los mismos bytes. El sello no cuadra.',
          'Usa siempre el cuerpo tal como llegó.',
          'Y no te saltes la hora: sin ella, un aviso viejo copiado seguiría valiendo.',
        ],
      },
    ],
    traza: {
      codigo: `import hashlib
import hmac
clave = "llave".encode()
bueno = hmac.new(clave, b"Ven a las 5", hashlib.sha256).hexdigest()
falso = hmac.new(clave, b"Ven a las 6", hashlib.sha256).hexdigest()
igual = hmac.compare_digest(bueno, falso)
minutos = abs(100 - 104)
print(igual, minutos <= 5)`,
      notas: {
        1: 'Trae las recetas de resumen, como SHA-256.',
        2: 'Trae el que hace los sellos.',
        3: 'El secreto, en bytes.',
        4: 'El sello del mensaje original.',
        5: 'El sello de un mensaje con una sola cifra cambiada.',
        6: 'Los compara sin dar pistas por el tiempo que tarda.',
        7: 'abs quita el signo: da igual cuál de las dos horas es mayor.',
        8: 'No es el mismo sello, aunque la hora sí es reciente.',
        fin: 'Hacen falta las dos cosas: buen sello y buena hora.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale hmac.compare_digest(bueno, bueno)?',
      expr: 'hmac.compare_digest(bueno, bueno)',
      opciones: ['True', 'False', 'None'],
      correcta: 0,
      porque: [
        'Eso es. El mismo mensaje con el mismo secreto da siempre el mismo sello.',
        'Sería False si cambiara el mensaje o el secreto.',
        'compare_digest siempre responde True o False.',
      ],
    },
    guiado: {
      enunciado: 'Completa **pase_valido(pase, secreto)**. El pase es un texto como "ana:sello".',
      codigo: `import hashlib
import hmac

def sello_de(nombre, secreto):
    return hmac.___(secreto.encode(), nombre.encode(), hashlib.sha256).___()

def pase_valido(pase, secreto):
    nombre, _, sello = pase.___(":")
    if not sello:
        return ___
    return hmac.___(sello_de(nombre, secreto), sello)`,
      huecos: [
        { ok: ['new'], pista: '"Nuevo" en inglés: crea el HMAC.' },
        { ok: ['hexdigest'], pista: 'Lo escribe como texto en hexadecimal.' },
        { ok: ['partition'], pista: 'Parte el texto en tres: antes, el signo y después.' },
        { ok: ['False'], pista: 'Sin sello, no vale.' },
        { ok: ['compare_digest'], pista: 'Compara sin dar pistas por el tiempo.' },
      ],
      comprueba: 'pase_valido("ana:" + sello_de("ana", "s"), "s") and not pase_valido("eva:" + sello_de("ana", "s"), "s") and pase_valido("ana", "s") is False',
    },
  },

  'pg-5': {
    corto: 'Aplicar el aviso una vez',
    min: 9,
    ejemplos: [
      'aplicar_aviso({"id": "ev_1", "tipo": "pago.aprobado", "pedido": "A7", "centavos": 1230, "moneda": "USD"}, {"A7": {"estado": "pendiente", "centavos": 1230, "moneda": "USD"}}, set())',
      'aplicar_aviso({"id": "ev_1", "tipo": "pago.aprobado", "pedido": "A7", "centavos": 1, "moneda": "USD"}, {"A7": {"estado": "pendiente", "centavos": 1230, "moneda": "USD"}}, {"ev_1"})',
    ],
    video: [
      {
        titulo: 'La idea: un cartero insistente',
        codigo: `cartero: carta 15 → nadie firma
cartero: carta 15 → firmada
cartero: carta 15 → "esa ya la tengo"`,
        subtitulos: [
          'Si no contestas rápido con un 200, la pasarela manda el aviso otra vez.',
          'Está bien: así no se pierde ninguno.',
          'Tu trabajo es reconocer el que ya tienes. Cada aviso trae su propio número.',
        ],
      },
      {
        titulo: 'Un set recuerda sin repetir',
        codigo: `leidas = set()

15 in leidas      # False
leidas.add(15)
15 in leidas      # True`,
        subtitulos: [
          'Un set es una bolsa sin repetidos.',
          'in pregunta si algo está dentro. add lo mete.',
          'En un servidor real es una tabla, porque la memoria se borra al reiniciar.',
        ],
      },
      {
        titulo: 'El estado decide',
        codigo: `paquete = {"estado": "entregado"}

# llega tarde un aviso de "en reparto"
if paquete["estado"] == "entregado":
    print("no hago nada")`,
        subtitulos: [
          'Los avisos no siempre llegan en orden.',
          'Antes de cambiar algo, mira cómo está ahora.',
          'Hay estados finales: de "entregado" no se vuelve a "en reparto".',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: solo mira el número
if aviso["cantidad"] == paquete["cantidad"]: ...
#   20 kilos  y  20 gramos  parecen iguales

# Bien: número y unidad
(20, "kg") == (20, "g")   # False`,
        subtitulos: [
          'El error más común: comparar el número y olvidar la unidad.',
          'Con dinero, la unidad es la moneda. 5000 pesos no son 5000 dólares.',
          'Dos tuplas son iguales solo si coinciden todas sus partes.',
        ],
      },
    ],
    traza: {
      codigo: `leidas = set()
paquete = {"estado": "en camino"}
for numero, estado in [(1, "entregado"), (1, "entregado"), (2, "en camino")]:
    if numero in leidas:
        print(numero, "repetido")
        continue
    leidas.add(numero)
    if paquete["estado"] != "entregado":
        paquete["estado"] = estado
print(paquete["estado"], len(leidas))`,
      notas: {
        1: 'Aún no se ha leído ningún aviso.',
        2: 'El paquete va en camino.',
        3: 'Llega un aviso. Son tres: el segundo es repetido y el tercero llega tarde.',
        4: '¿Ya lo tenemos?',
        5: 'Sí: lo dice y no cambia nada.',
        6: 'continue pasa al siguiente aviso.',
        7: 'Es nuevo: se apunta.',
        8: '¿Se puede cambiar todavía? Si ya está entregado, no.',
        9: 'Cambia el estado.',
        10: 'Enseña cómo ha quedado.',
        fin: 'Sigue entregado, aunque hubo un repetido y uno atrasado.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuántos números hay en leidas?',
      expr: 'len(leidas)',
      opciones: ['3', '2', '1'],
      correcta: 1,
      porque: [
        'Llegaron tres avisos, pero uno era repetido.',
        'Eso es: el 1 y el 2. El atrasado también se apunta, aunque no cambie nada.',
        'El aviso 2 no cambió el paquete, pero sí quedó apuntado.',
      ],
    },
    guiado: {
      enunciado: 'Completa **anotar_gol(aviso, partido, vistos)**: suma cada gol una vez y solo si el partido no ha terminado.',
      codigo: `def anotar_gol(aviso, partido, vistos):
    if aviso["num"] ___ vistos:
        return "repetido"
    vistos.___(aviso["num"])
    if partido["estado"] ___ "terminado":
        return "ignorado"
    partido["goles"] ___ 1
    return "gol"`,
      huecos: [
        { ok: ['in'], pista: 'Dos letras: "está dentro de".' },
        { ok: ['add'], pista: 'Mete algo en un set.' },
        { ok: ['=='], pista: 'Compara si son iguales.' },
        { ok: ['+='], pista: 'Suma y guarda a la vez.' },
      ],
      comprueba: '(lambda p, v: [anotar_gol({"num": 1}, p, v), anotar_gol({"num": 1}, p, v), p["goles"]])({"estado": "en juego", "goles": 0}, set()) == ["gol", "repetido", 1]',
    },
  },

  'pg-6': {
    corto: 'El enlace a Google',
    min: 11,
    ejemplos: [
      'huella("mi-verificador")',
      'enlace_google("mi-app", "https://web.example/vuelta", "e1", "n1", "mi-verificador")',
    ],
    video: [
      {
        titulo: 'La idea: un vale para recoger',
        codigo: `1. tu web ── "ve a identificarte" ──▶ Google
2. la persona acepta
3. Google ── código (vale) ─────────▶ tu web
4. tu servidor ── código ───────────▶ Google
5. Google ── quién es ──────────────▶ tu servidor`,
        subtitulos: [
          'La contraseña se escribe en Google. Tú no la ves nunca.',
          'Google devuelve a la persona a tu web con un código que dura muy poco.',
          'Tu servidor cambia ese código por los datos. Es una conversación privada entre servidores.',
          'Este sistema se llama OAuth 2.0, y con la parte de identidad, OpenID Connect.',
        ],
      },
      {
        titulo: 'Tres valores al azar',
        codigo: `import secrets

state = secrets.token_urlsafe(32)
nonce = secrets.token_urlsafe(32)
verificador = secrets.token_urlsafe(48)
# se guardan en la sesión, uno por intento`,
        subtitulos: [
          'state vuelve igual que se fue. Si no coincide, ese viaje no lo empezaste tú.',
          'nonce vuelve dentro del token y lo ata a este intento.',
          'verificador es el secreto de PKCE: a Google solo le mandas su huella.',
          'secrets da valores imposibles de adivinar. random no sirve para esto.',
        ],
      },
      {
        titulo: 'Una huella que cabe en una dirección',
        codigo: `import base64, hashlib

datos = hashlib.sha256(b"hola").digest()    # 32 bytes
texto = base64.urlsafe_b64encode(datos)     # b"...="
texto.rstrip(b"=")                          # sin el = final`,
        subtitulos: [
          'sha256 da 32 bytes que no se pueden escribir en una dirección.',
          'base64 los convierte en letras. La versión urlsafe evita + y /.',
          'Al final puede quedar un =, que se quita.',
          'De la huella no se puede volver al original.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# apuntada en Google Cloud
https://club.example/vuelta

# la que envías
https://club.example/vuelta/
#                          ↑ redirect_uri_mismatch`,
        subtitulos: [
          'El error más común: que la dirección de vuelta no sea idéntica a la apuntada.',
          'Una barra final, http en lugar de https o un puerto distinto ya la cambian.',
          'Copia y pega la misma en los dos sitios.',
        ],
      },
    ],
    traza: {
      codigo: `import base64
import hashlib
from urllib.parse import urlencode
resumen = hashlib.sha256(b"hola").digest()
texto = base64.urlsafe_b64encode(resumen[:4]).decode()
corto = texto.rstrip("=")
enlace = "https://club.example/?" + urlencode({"socio": "Ana Ruiz", "h": corto})
print(enlace)`,
      notas: {
        1: 'Trae base64, para escribir bytes con letras.',
        2: 'Trae los resúmenes.',
        3: 'Trae el que escribe bien los parámetros.',
        4: 'El resumen de "hola", en bytes.',
        5: 'Pasa 4 de esos bytes a letras. decode da un texto normal.',
        6: 'Quita los signos = que sobran al final.',
        7: 'Une la dirección y los parámetros.',
        8: 'Enseña el enlace.',
        fin: 'El espacio de "Ana Ruiz" se ha escrito como +.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale texto.endswith("=") and corto.endswith("=")?',
      expr: 'texto.endswith("=") and corto.endswith("=")',
      opciones: ['True', 'False', 'None'],
      correcta: 1,
      porque: [
        'texto sí acaba en =, pero corto ya no.',
        'Eso es. rstrip los quitó de corto.',
        'endswith responde True o False.',
      ],
    },
    guiado: {
      enunciado: 'Completa **enlace_mapa(lugar, clave)**: añade el lugar y una huella de la clave.',
      codigo: `import base64
import hashlib
from urllib.parse import urlencode

def enlace_mapa(lugar, clave):
    resumen = hashlib.sha256(clave.___()).___()
    h = base64.___(resumen).rstrip(b"=").decode()
    return "https://mapa.example/?" + ___({"lugar": lugar, "h": h})`,
      huecos: [
        { ok: ['encode'], pista: 'Convierte un texto en bytes.' },
        { ok: ['digest'], pista: 'Da el resumen en bytes. No es hexdigest.' },
        { ok: ['urlsafe_b64encode'], pista: 'La versión de b64encode apta para direcciones.' },
        { ok: ['urlencode'], pista: 'Convierte un diccionario en clave=valor&clave=valor.' },
      ],
      comprueba: 'enlace_mapa("La Paz", "k").startswith("https://mapa.example/?lugar=La+Paz&h=") and len(enlace_mapa("a", "k").split("h=")[1]) == 43',
    },
  },

  'pg-7': {
    corto: 'Comprobar el token',
    min: 9,
    ejemplos: [
      'leer_token({"iss": "accounts.google.com", "aud": "mi-app", "exp": 2000, "nonce": "n1", "sub": "g-7", "email": "Leo@mail.com", "email_verified": True}, "mi-app", "n1", 1000)',
    ],
    video: [
      {
        titulo: 'La idea: un carné con varios datos',
        codigo: `{
  "iss": quién lo hizo,
  "aud": para quién es,
  "exp": hasta cuándo vale,
  "sub": número de la persona
}`,
        subtitulos: [
          'El ID token es un carné con datos y una firma.',
          'La firma demuestra que nadie lo ha cambiado. De eso se encarga la biblioteca.',
          'Pero cualquiera puede leer lo que pone: va firmado, no escondido.',
        ],
      },
      {
        titulo: 'Auténtico no es lo mismo que tuyo',
        codigo: `entrada = {"cine": "Sol", "pelicula": "Coco"}

# estás en la puerta del cine Luna
entrada["cine"] == "Luna"    # False: auténtica, pero de otro cine`,
        subtitulos: [
          'Una entrada buena para otro cine no sirve en el tuyo.',
          'aud es ese dato: la aplicación para la que Google hizo el token.',
          'Si no lo miras, los tokens de otra web servirían para entrar en la tuya.',
        ],
      },
      {
        titulo: 'Si falta, no pasa',
        codigo: `entrada = {}

entrada.get("hasta", 0)            # 0
entrada.get("hasta", 0) <= 1800    # True → caducada

entrada.get("vip") is True         # False`,
        subtitulos: [
          'get con un valor de repuesto evita que el programa se rompa.',
          'Elige un repuesto que lleve a rechazar. 0 es una fecha ya pasada.',
          'is True solo acepta el True de verdad, no un texto ni un hueco.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: el correo puede cambiar, y hasta pasar a otra persona
socio = buscar(correo=carnet["email"])

# Bien: este número es de una sola cuenta, siempre
socio = buscar(numero=carnet["sub"])`,
        subtitulos: [
          'El error más común: usar el correo para reconocer a la persona.',
          'Las empresas reutilizan correos cuando alguien se va.',
          'sub no cambia ni se repite. Guarda ese.',
        ],
      },
    ],
    traza: {
      codigo: `entrada = {"cine": "Sol", "hasta": 2100, "butaca": "C7"}
mi_cine = "Sol"
ahora = 2030
es_mia = entrada.get("cine") == mi_cine
vigente = entrada.get("hasta", 0) > ahora
con_menu = entrada.get("menu") is True
print(es_mia and vigente, con_menu)`,
      notas: {
        1: 'Una entrada de cine. La hora va como número: 2100 son las 21:00.',
        2: 'El cine en el que estás.',
        3: 'La hora de ahora: las 20:30.',
        4: '¿Es para este cine?',
        5: '¿Sigue valiendo? Tiene que ser mayor que ahora.',
        6: 'No dice nada del menú: get da None, y None no es True.',
        7: 'Puede pasar, pero sin menú.',
        fin: 'Lo que falta se trata siempre como un no.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale {}.get("hasta", 0) > ahora?',
      expr: '{}.get("hasta", 0) > ahora',
      opciones: ['True', 'None', 'False'],
      correcta: 2,
      porque: [
        'Falta la hora, así que vale 0, y 0 no es mayor que 2030.',
        'Una comparación da True o False.',
        'Eso es. Una entrada sin hora no vale.',
      ],
    },
    guiado: {
      enunciado: 'Completa **abrir_taquilla(llave, gimnasio, ahora)**: rechaza las llaves de otro gimnasio o caducadas.',
      codigo: `def abrir_taquilla(llave, gimnasio, ahora):
    if llave.get("gimnasio") ___ gimnasio:
        raise ValueError("Es de otro gimnasio")
    if llave.___("hasta", 0) <= ahora:
        ___ ValueError("Ha caducado")
    return {"taquilla": llave["num"], "ducha": llave.get("ducha") is ___}`,
      huecos: [
        { ok: ['!='], pista: '"Distinto de".' },
        { ok: ['get'], pista: 'Pregunta por una clave sin romperse.' },
        { ok: ['raise'], pista: 'Lanza el error.' },
        { ok: ['True'], pista: 'Solo vale el sí de verdad.' },
      ],
      comprueba: 'abrir_taquilla({"gimnasio": "G", "hasta": 9, "num": 4}, "G", 5) == {"taquilla": 4, "ducha": False}',
    },
  },

  'pg-8': {
    corto: 'Unir cuentas sin riesgo',
    min: 9,
    ejemplos: [
      'entrar_con_google([], {"google_id": "g-7", "correo": "leo@mail.com", "verificado": True, "nombre": "Leo"})',
      'entrar_con_google([{"id": 1, "correo": "leo@mail.com", "nombre": "Leo", "google_id": None}], {"google_id": "g-7", "correo": "Leo@mail.com", "verificado": True, "nombre": "Leo"})',
    ],
    video: [
      {
        titulo: 'La idea: tres personas en la puerta',
        codigo: `trae tu tarjeta de socio     → pasa
dice un nombre que tienes    → "enséñame algo más"
no te suena de nada          → hazle una ficha`,
        subtitulos: [
          'Alguien llega de Google. Puede ser conocido, nuevo o una duda.',
          'Conocido: ya guardaste su número de Google.',
          'Duda: el correo coincide con una cuenta que se creó con contraseña.',
          'Nuevo: no hay nada. Se crea la cuenta.',
        ],
      },
      {
        titulo: 'Buscar en una lista',
        codigo: `perros = [{"chip": 7, "nombre": "Toby"}, {"chip": 9, "nombre": "Luna"}]

for perro in perros:
    if perro["chip"] == 9:
        print(perro["nombre"])   # Luna`,
        subtitulos: [
          'Recorres la lista y comparas uno por uno.',
          'Dentro de una función, return acaba la búsqueda en cuanto lo encuentras.',
          'Si el bucle termina sin return, es que no estaba.',
        ],
      },
      {
        titulo: 'El siguiente número',
        codigo: `max([4, 9, 2])                          # 9
max(p["chip"] for p in perros) + 1      # 10
max((p["chip"] for p in []), default=0) + 1   # 1`,
        subtitulos: [
          'max da el mayor. Uno más es un número libre.',
          'Con una lista vacía, max se rompe. default le dice qué responder.',
          'En un servidor real, este número lo pone la base de datos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `1. alguien crea una cuenta con TU correo y SU clave
2. tú entras con Google
3. la web une las dos sin preguntar
4. esa persona sigue pudiendo entrar con su clave`,
        subtitulos: [
          'El error más común: unir cuentas solo porque el correo coincide.',
          'Si la cuenta antigua nunca confirmó el correo, puede ser de otra persona.',
          'Pide una prueba antes de unir: la contraseña o un enlace enviado al correo.',
        ],
      },
    ],
    traza: {
      codigo: `perros = [{"chip": 7, "nombre": "Toby"}, {"chip": 9, "nombre": "Luna"}]
llega = {"chip": 3, "nombre": "LUNA"}
mismo_chip = [p for p in perros if p["chip"] == llega["chip"]]
mismo_nombre = [p for p in perros if p["nombre"].lower() == llega["nombre"].lower()]
libre = max((p["chip"] for p in perros), default=0) + 1
print(len(mismo_chip), len(mismo_nombre), libre)`,
      notas: {
        1: 'Los perros que ya conoce el veterinario.',
        2: 'El que llega ahora.',
        3: 'Busca por chip, que es único: no aparece.',
        4: 'Busca por nombre, sin mirar mayúsculas: hay una Luna.',
        5: 'El número que tocaría si hubiera que darlo de alta.',
        6: 'Ningún chip igual, un nombre igual.',
        fin: 'Se llama igual, pero puede ser otra Luna. Hay que comprobarlo.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale max((p["chip"] for p in []), default=0) + 1?',
      expr: 'max((p["chip"] for p in []), default=0) + 1',
      opciones: ['10', '0', '1'],
      correcta: 2,
      porque: [
        'Aquí la lista está vacía: no mira los perros de antes.',
        'default da 0, pero después se suma 1.',
        'Eso es: 0 + 1. Así el primero de todos tiene el número 1.',
      ],
    },
    guiado: {
      enunciado: 'Completa **recibir_paquete(vecinos, paquete)**: primero por puerta, después por apellido.',
      codigo: `def recibir_paquete(vecinos, paquete):
    ___ v in vecinos:
        if v["puerta"] == paquete["puerta"]:
            ___ "entregar", v["puerta"]
    for v in vecinos:
        if v["apellido"].___() == paquete["apellido"].lower():
            return "preguntar", v["puerta"]
    return "devolver", ___`,
      huecos: [
        { ok: ['for'], pista: 'Recorre la lista entera.' },
        { ok: ['return'], pista: 'Responde y termina la función.' },
        { ok: ['lower'], pista: 'Pasa a minúsculas.' },
        { ok: ['None'], pista: 'La nada de Python.' },
      ],
      comprueba: 'recibir_paquete([{"puerta": 2, "apellido": "Ruiz"}], {"puerta": 5, "apellido": "RUIZ"}) == ("preguntar", 2) and recibir_paquete([], {"puerta": 1, "apellido": "x"}) == ("devolver", None)',
    },
  },

  'pg-9': {
    corto: 'Google en Express',
    min: 11,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el botón da un sobre cerrado',
        codigo: `<script src="https://accounts.google.com/gsi/client" async></script>
<div id="g_id_onload" data-client_id="TU_CLIENTE"
     data-callback="alEntrar"></div>
<div class="g_id_signin"></div>`,
        subtitulos: [
          'Google tiene un botón ya hecho. Lo pones con estas líneas.',
          'Cuando la persona elige su cuenta, Google llama a tu función alEntrar.',
          'Le da un objeto con credential: el ID token, como un sobre sellado.',
          'Tu página no lo abre. Se lo pasa a tu servidor.',
        ],
      },
      {
        titulo: 'De la página al servidor',
        codigo: `async function alEntrar({ credential }) {
  const r = await fetch('/auth/google', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ credential }),
  });
  if (r.ok) location.reload();
}`,
        subtitulos: [
          'Es un POST normal, como el del botón de pagar.',
          'Solo viaja el sobre. No mandes el correo ni el nombre: no probarían nada.',
          'Si el servidor lo acepta, la página se recarga con la sesión ya puesta.',
        ],
      },
      {
        titulo: 'Comprobar y abrir tu propia sesión',
        codigo: `let invitado;
try {
  invitado = await lista.comprobar(req.body.pase);
} catch {
  return res.status(401).json({ error: 'Pase no válido' });
}
req.session.regenerate((fallo) => {
  if (fallo) return res.sendStatus(500);
  req.session.mesa = invitado.mesa;
  res.json({ mesa: invitado.mesa });
});`,
        subtitulos: [
          'La comprobación va en un try. Si falla, 401 y return para no seguir.',
          'regenerate crea una sesión con un número nuevo.',
          'Dentro de su función guardas quién es y respondes.',
          'Desde aquí manda tu cookie de sesión. El sobre de Google ya no hace falta.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// Mal: el correo llega escrito por el navegador
const invitado = await buscar(req.body.email);

// Bien: el correo sale de un pase comprobado
const pase = await lista.comprobar(req.body.pase);
const invitado = await buscar(pase.email);`,
        subtitulos: [
          'El error más común: creer un correo que manda la página.',
          'Cualquiera puede escribir el tuyo y entrar en tu cuenta.',
          'Usa solo los datos que salen del token ya comprobado en el servidor.',
        ],
      },
    ],
    traza: {
      codigo: `app.post('/entrar', async (req, res) => {
  let invitado;
  try {
    invitado = await lista.comprobar(req.body.pase);
  } catch {
    return res.status(401).json({ error: 'Pase no válido' });
  }
  res.json({ mesa: invitado.mesa });
});`,
      titulo: 'Llega un pase falso',
      rotulo: 'En el servidor',
      pasos: [
        { l: 1, m: [['req.body.pase', '"inventado"']], nota: 'Llega una petición con un pase.' },
        { l: 2, m: [['invitado', 'undefined']], nota: 'La variable se crea fuera del try para poder usarla después.' },
        { l: 4, m: [['comprobar', 'lanza un error']], nota: 'El pase no está bien firmado. Salta al catch.' },
        { l: 6, m: [['estado', '401']], s: '{"error":"Pase no válido"}', nota: 'Responde y, con return, termina.' },
        { l: null, m: [['línea 8', 'no se ejecuta']], nota: 'Sin ese return, la línea 8 leería invitado.mesa de undefined y daría un error.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué pasa si no indicas audience al comprobar el token?',
      opciones: ['El token deja de estar firmado', 'Podría valer un token hecho para otra web', 'La persona tiene que escribir su contraseña'],
      correcta: 1,
      porque: [
        'La firma sigue ahí. Lo que no se mira es para quién es.',
        'Eso es. Sería auténtico, pero de otra aplicación.',
        'La contraseña se escribe solo en Google.',
      ],
    },
    guiado: {
      enunciado: 'Completa la entrada a un **museo** con un pase firmado.',
      codigo: `app.post('/museo', async (req, res) => {
  let visita;
  ___ {
    visita = ___ pases.comprobar(req.body.pase);
  } catch {
    ___ res.status(___).json({ error: 'Pase no válido' });
  }
  req.session.___((fallo) => {
    if (fallo) return res.sendStatus(500);
    req.session.sala = visita.sala;
    res.json({ sala: visita.sala });
  });
});`,
      huecos: [
        { ok: ['try'], pista: '"Intenta esto, que puede fallar".' },
        { ok: ['await'], pista: 'Comprobar tarda: hay que esperar.' },
        { ok: ['return'], pista: 'Responde y no sigas.' },
        { ok: ['401'], pista: 'El número de "no sé quién eres".' },
        { ok: ['regenerate'], pista: 'Crea la sesión de nuevo, con otro número.' },
      ],
    },
  },

  'pg-10': {
    corto: 'La bandeja de salida',
    min: 11,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: escribir la carta junto con la nota',
        codigo: `sin bandeja:  apunto la boda ── ✂ se va la luz ── no aviso a nadie

con bandeja:  apunto la boda + dejo la carta escrita   (juntos)
              más tarde: echo las cartas pendientes`,
        subtitulos: [
          'Un servicio guarda algo y avisa a otro. Son dos cosas, y puede fallar entre medias.',
          'El truco es convertir el aviso en una fila de tu propia base.',
          'La fila y el cambio se guardan juntos. O están los dos o ninguno.',
          'Otro proceso recoge las filas pendientes y las manda.',
        ],
      },
      {
        titulo: 'Todo o nada con with con',
        codigo: `with con:
    con.execute("INSERT INTO bodas VALUES ('Eva y Leo')")
    con.execute("INSERT INTO cartas VALUES ('Eva y Leo', 0)")
# sin errores → se guardan las dos
# con un error → no se guarda ninguna`,
        subtitulos: [
          'En sqlite3, with con: abre el paquete y lo cierra al salir.',
          'Si algo falla dentro, deshace lo que hubiera hecho.',
          'Eso es una transacción.',
        ],
      },
      {
        titulo: '¿Cambió algo?',
        codigo: `r = con.execute("UPDATE bodas SET sala = 2 WHERE novios = 'Ana y Luis'")
r.rowcount    # 0: no había ninguna así`,
        subtitulos: [
          'Un UPDATE que no encuentra filas no da error. Simplemente no hace nada.',
          'rowcount dice cuántas filas cambió.',
          'Con la condición en el WHERE, la base comprueba y cambia en un solo paso.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: marca y después manda
marcar_como_echada(carta)
echar(carta)        # ✖ falla: nadie la volverá a mandar

# Bien: manda y después marca
echar(carta)
marcar_como_echada(carta)`,
        subtitulos: [
          'El error más común: marcar el aviso como enviado antes de enviarlo.',
          'Si el envío falla, se pierde para siempre.',
          'Al revés, lo peor que puede pasar es que llegue dos veces. Quien lo recibe descarta el repetido por su id.',
        ],
      },
    ],
    traza: {
      codigo: `import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE cartas (para TEXT, echada INTEGER)")
con.execute("INSERT INTO cartas VALUES ('Eva', 0), ('Leo', 0)")
filas = con.execute("SELECT para FROM cartas WHERE echada = 0").fetchall()
for (para,) in filas:
    r = con.execute("UPDATE cartas SET echada = 1 WHERE para = ?", (para,))
quedan = con.execute("SELECT COUNT(*) FROM cartas WHERE echada = 0").fetchone()[0]
print(len(filas), r.rowcount, quedan)`,
      notas: {
        1: 'Trae la base de datos que viene con Python.',
        2: 'Una base en memoria, solo para probar.',
        3: 'Crea la tabla de cartas.',
        4: 'Dos cartas escritas y sin echar.',
        5: 'Lee todas las pendientes antes de empezar a cambiarlas.',
        6: 'Coge una. Cada fila es una tupla, aunque tenga un solo dato.',
        7: 'La marca como echada. El ? evita pegar textos dentro del SQL.',
        8: 'Cuenta las que siguen pendientes.',
        9: 'Había 2, el último cambio tocó 1 fila y no queda ninguna.',
        fin: 'La próxima vez no habrá nada que mandar.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale con.execute("UPDATE cartas SET echada = 1 WHERE para = \'Noa\'").rowcount?',
      expr: 'con.execute("UPDATE cartas SET echada = 1 WHERE para = \'Noa\'").rowcount',
      opciones: ['0', '1', '2'],
      correcta: 0,
      porque: [
        'Eso es. No hay carta para Noa: no cambia nada, y tampoco da error.',
        'Sería 1 si hubiera una fila para Noa.',
        'Cambiaría las dos si no tuviera WHERE.',
      ],
    },
    guiado: {
      enunciado: 'Completa **alta(con, nombre)**: guarda al socio y su carta de bienvenida, juntos.',
      codigo: `import sqlite3

def alta(con, nombre):
    ___ con:
        con.execute("INSERT INTO socios VALUES (?)", (nombre,))
        con.execute("INSERT INTO cartas VALUES (?, ___)", (nombre,))

def pendientes(con):
    return con.execute("SELECT para FROM cartas WHERE echada = 0").___()

con = sqlite3.connect(":memory:")
con.___("CREATE TABLE socios (nombre TEXT)")
con.execute("CREATE TABLE cartas (para TEXT, echada INTEGER)")
alta(con, "Noa")`,
      huecos: [
        { ok: ['with'], pista: 'Abre la transacción y la cierra al salir.' },
        { ok: ['0'], pista: 'La carta aún no se ha echado.' },
        { ok: ['fetchall'], pista: 'Trae todas las filas.' },
        { ok: ['execute'], pista: 'Ejecuta una orden SQL.' },
      ],
      comprueba: 'pendientes(con) == [("Noa",)]',
    },
  },

  'pg-11': {
    corto: 'Deshacer paso a paso',
    min: 9,
    ejemplos: ['ejecutar_saga([("a", lambda: None, lambda: None), ("b", lambda: 1 / 0, lambda: None)])', 'ejecutar_saga([])'],
    video: [
      {
        titulo: 'La idea: cancelar un viaje',
        codigo: `reservar hotel   ✔        cancelar hotel   ←
reservar coche   ✔        cancelar coche   ←
reservar vuelo   ✖ lleno ──────────────────┘`,
        subtitulos: [
          'Cada reserva la hace una empresa distinta. No hay un botón que las deshaga todas.',
          'Si el vuelo falla, llamas al coche y al hotel para cancelar.',
          'Cada paso tiene su contrario. A eso se le llama saga.',
        ],
      },
      {
        titulo: 'Funciones guardadas en una lista',
        codigo: `def saludar():
    print("hola")

tareas = [("saludo", saludar)]    # sin paréntesis: no se ejecuta
for nombre, hacer in tareas:
    hacer()                       # con paréntesis: ahora sí`,
        subtitulos: [
          'En Python, una función se puede guardar como cualquier otro dato.',
          'Sin paréntesis la guardas. Con paréntesis la ejecutas.',
          'El for separa cada tupla en sus partes.',
        ],
      },
      {
        titulo: 'Volver atrás en orden',
        codigo: `hechas = ["hotel", "coche"]

for reserva in reversed(hechas):
    print("cancelo", reserva)
# cancelo coche
# cancelo hotel`,
        subtitulos: [
          'reversed recorre la lista del último al primero.',
          'Se deshace al revés porque lo último puede depender de lo anterior.',
          'En la lista solo están las que salieron bien.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: un fallo al cancelar corta todo
try:
    for r in reversed(hechas):
        cancelar(r)
except Exception:
    pass

# Bien: cada una con su try
for r in reversed(hechas):
    try:
        cancelar(r)
    except Exception:
        llamar_por_telefono.append(r)`,
        subtitulos: [
          'El error más común: poner el try fuera del bucle.',
          'Si el coche no se puede cancelar, el hotel se queda sin cancelar también.',
          'Con el try dentro, se sigue con las demás.',
          'Y lo que falló se apunta. Un error callado es dinero perdido.',
        ],
      },
    ],
    traza: {
      codigo: `hechas = []
fallo = False
for reserva in ["hotel", "coche", "vuelo"]:
    if reserva == "vuelo":
        fallo = True
        break
    hechas.append(reserva)
canceladas = list(reversed(hechas))
print(fallo, canceladas)`,
      notas: {
        1: 'Aún no hay nada reservado.',
        2: 'De momento, ningún fallo.',
        3: 'Va a por la siguiente reserva.',
        4: '¿Es la que está llena?',
        5: 'Sí: apunta el fallo.',
        6: 'break sale del bucle. No se intenta nada más.',
        7: 'Salió bien, así que se apunta.',
        8: 'Da la vuelta a la lista para cancelar.',
        9: 'Se cancelan el coche y luego el hotel.',
        fin: 'El vuelo no se cancela, porque nunca se reservó.',
      },
    },
    quiz: {
      pregunta: 'Después de ese código, ¿cuánto vale "vuelo" in hechas?',
      expr: '"vuelo" in hechas',
      opciones: ['True', 'False', 'None'],
      correcta: 1,
      porque: [
        'break salió antes de llegar al append.',
        'Eso es. Lo que falló no se apunta, y por eso no se deshace.',
        'in responde True o False.',
      ],
    },
    guiado: {
      enunciado: 'Completa **recoger(luces)**: apaga todas, de la última a la primera, y dice cuáles no se dejaron.',
      codigo: `def recoger(luces):
    atascadas = []
    for nombre, apagar in ___(luces):
        ___:
            apagar()
        ___ Exception:
            atascadas.___(nombre)
    return atascadas`,
      huecos: [
        { ok: ['reversed'], pista: 'Recorre del último al primero.' },
        { ok: ['try'], pista: 'Va dentro del bucle, uno por luz.' },
        { ok: ['except'], pista: 'Atrapa el fallo.' },
        { ok: ['append'], pista: 'Añade al final de la lista.' },
      ],
      comprueba: 'recoger([("a", lambda: 1 / 0), ("b", lambda: None), ("c", lambda: 1 / 0)]) == ["c", "a"]',
    },
  },

  'pg-12': {
    corto: 'Servicios con Compose',
    min: 11,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un edificio con una sola puerta',
        codigo: `calle ──▶ portería ──▶ oficina A ──▶ archivo A
                  └──▶ oficina B ──▶ archivo B`,
        subtitulos: [
          'Cada oficina es un microservicio: hace una cosa y tiene su propio archivo.',
          'Desde la calle solo se ve la portería. En software se llama gateway.',
          'Nadie entra directamente en un archivo, y una oficina no abre el de la otra.',
        ],
      },
      {
        titulo: 'Un servicio en Compose',
        codigo: `services:
  blog:
    build: ./blog
    ports:
      - "4000:4000"
  buscador:
    image: getmeili/meilisearch:v1.15`,
        subtitulos: [
          'services lleva un nombre por programa.',
          'build construye el tuyo con su Dockerfile. image descarga uno ya hecho.',
          'ports es la puerta a la calle: puerto de tu PC, dos puntos, puerto del contenedor.',
          'buscador no tiene ports, así que desde fuera no se llega a él.',
        ],
      },
      {
        titulo: 'Hablarse, arrancar y guardar',
        codigo: `  blog:
    environment:
      URL_BUSCADOR: http://buscador:7700
    env_file: blog.env
    depends_on:
      - buscador
  buscador:
    volumes:
      - indice:/meili_data

volumes:
  indice:`,
        subtitulos: [
          'El nombre del servicio es su dirección: http://buscador:7700.',
          'env_file carga un archivo con secretos, que no se sube a Git.',
          'depends_on arranca antes lo que necesitas.',
          'Un volumen guarda los datos fuera del contenedor. Se declara al final.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# Mal: localhost es el propio contenedor
URL_BUSCADOR: http://localhost:7700

# Bien: el nombre del servicio
URL_BUSCADOR: http://buscador:7700`,
        subtitulos: [
          'El error más común: usar localhost entre contenedores.',
          'Dentro de un contenedor, localhost es él mismo. Ahí no está el buscador.',
          'Usa el nombre del servicio, y el puerto de dentro, no el publicado.',
        ],
      },
    ],
    traza: {
      codigo: `services:
  blog:
    build: ./blog
    ports:
      - "4000:4000"
    environment:
      URL_BUSCADOR: http://buscador:7700
    depends_on:
      - buscador
  buscador:
    image: getmeili/meilisearch:v1.15
    volumes:
      - indice:/meili_data
volumes:
  indice:`,
      titulo: 'Ejecutas docker compose up',
      ayuda: 'Avanza y mira qué crea Docker.',
      rotulo: 'En marcha',
      pasos: [
        { l: 15, m: [['volumen', 'indice']], nota: 'Crea la red interna y el volumen donde vivirán los datos.' },
        { l: 9, m: [['volumen', 'indice'], ['orden', 'buscador, blog']], nota: 'blog necesita a buscador, así que buscador arranca primero.' },
        { l: 11, m: [['buscador', 'en marcha']], nota: 'Descarga la imagen y arranca. Sin ports, solo se ve desde dentro.' },
        { l: 3, m: [['buscador', 'en marcha'], ['blog', 'construido y en marcha']], nota: 'Construye tu programa con el Dockerfile de su carpeta.' },
        { l: 5, m: [['desde tu PC', 'localhost:4000']], nota: 'La única puerta a la calle.' },
        { l: 7, m: [['blog → buscador', 'http://buscador:7700']], s: 'blog listo en el puerto 4000', nota: 'Por la red interna se llaman por su nombre.' },
      ],
    },
    quiz: {
      pregunta: 'Dos microservicios leen y escriben en la misma tabla. ¿Qué problema trae?',
      opciones: ['Ninguno: así ahorras una base', 'Un cambio en la tabla obliga a cambiar los dos a la vez', 'Docker no lo permite'],
      correcta: 1,
      porque: [
        'Ahorras una base y pierdes la independencia, que era el motivo de separarlos.',
        'Eso es. Siguen atados, y encima se hablan por la red.',
        'Docker lo permite. El problema es de diseño.',
      ],
    },
    guiado: {
      enunciado: 'Completa el compose de una **radio** con su biblioteca de canciones.',
      codigo: `___:
  radio:
    build: ./radio
    ___:
      - "7000:7000"
    environment:
      URL_CANCIONES: http://___:9000
    depends_on:
      - canciones
  canciones:
    build: ./canciones
    ___:
      - discos:/musica

volumes:
  ___:`,
      huecos: [
        { ok: ['services'], pista: 'La palabra que agrupa todos los programas.' },
        { ok: ['ports'], pista: 'La puerta a la calle, en plural.' },
        { ok: ['canciones'], pista: 'El nombre del otro servicio es su dirección.' },
        { ok: ['volumes'], pista: 'Donde se guardan los datos.' },
        { ok: ['discos'], pista: 'El mismo nombre que has usado arriba.' },
      ],
    },
  },
};
