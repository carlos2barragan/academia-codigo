// Pagos, cuentas de Google y microservicios: del botón de pagar a varios servicios que se ponen de acuerdo.
// Los retos de Python se corrigen ejecutándolos (pruebas/tests_pagos.js); los demás, por rúbrica.
// Nada cobra ni usa la red. Idempotencia, gateway, disyuntor y colas ya se practican en arq y antojo.

const track = {
  id: 'pagos', part: 5, name: 'Pagos, Google y microservicios', lang: 'python', color: '#34D399',
  blurb: 'Cobrar con una pasarela, entrar con Google y repartir el trabajo entre servicios.',
  levels: { 1: 'Cobrar: front y back', 2: 'Confirmar el pago', 3: 'Entrar con Google', 4: 'Microservicios' },
};

// Lo que haría peligroso el código: sin ello no se aprueba, aunque el resto esté bien.
const GRAVE = { imprescindible: true };

// Busca `patron` dentro del bloque de un servicio de Compose: sus líneas llevan más sangría que su nombre.
// Cada línea encaja en una sola de las dos formas: si encajara en ambas, el tiempo se duplicaría con cada línea.
// Sin la opción `m`: con ella, `^` valdría en cualquier línea y se podría saltar lo escrito antes.
const enServicio = (servicio, patron) =>
  `(?=[\\s\\S]*\\n( +)${servicio}:[^\\n]*\\n(?:\\1 [^\\n]*\\n|(?!\\1 )[ \\t\\r]*\\n)*?\\1 [^\\n]*${patron})`;
// En depends_on: "- pagos", "[usuarios, pagos]" o "pagos:"
const necesita = (servicio) => `(?:(?:-\\s+|[\\[,]\\s*)["']?${servicio}["']?\\s*(?:[,\\]#]|(?![^\\n]))|(?<=\\n *)${servicio}:)`;
// Todas las condiciones a la vez, en cualquier orden. Cada servicio lleva un grupo, así que se renumera su \1;
// lo que no lleva ninguno no cuenta.
const todas = (...partes) => {
  let n = 0;
  return new RegExp(`^${partes.map((p) => (p.includes('\\1') ? p.replaceAll('\\1', `\\${++n}`) : p)).join('')}`);
};

const challenges = [
  // ───── Cobrar: front y back ─────
  {
    id: 'pg-1', track: 'pagos', level: 1, lang: 'javascript', title: 'Front: el botón de pagar',
    brief: `Completa la función **pagar(carrito, boton)** de una tienda. Se ejecuta al pulsar "Pagar".

El carrito es una lista así: { id: 'cafe', nombre: 'Café', cantidad: 2, precio: 4.5 }

1. **Desactiva** el botón, para que un doble clic no envíe dos pedidos.
2. Con **fetch**, envía un **POST** a **/api/pagos** con la cabecera **Content-Type: application/json**.
3. El cuerpo es { productos: [...] }. De cada producto manda **solo id y cantidad**. El precio lo pone el servidor.
4. Si la respuesta no es buena (**ok** es false), lanza un **Error**.
5. La respuesta trae { url }: la página de la pasarela. Lleva allí al cliente con **window.location.href**.
6. Si algo falla, escribe un mensaje en **aviso.textContent** y **vuelve a activar** el botón.`,
    starter: `const aviso = document.querySelector('#aviso');

async function pagar(carrito, boton) {
  // 1. desactiva el botón
  try {
    // 2 a 5. pide el pago y lleva al cliente a la pasarela
  } catch (error) {
    // 6. avisa y deja reintentar
  }
}
`,
    solution: `const aviso = document.querySelector('#aviso');

async function pagar(carrito, boton) {
  boton.disabled = true;
  try {
    const productos = carrito.map((p) => ({ id: p.id, cantidad: p.cantidad }));
    const respuesta = await fetch('/api/pagos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productos }),
    });
    if (!respuesta.ok) throw new Error('No se pudo crear el pago');
    const datos = await respuesta.json();
    window.location.href = datos.url;
  } catch (error) {
    aviso.textContent = 'No pudimos abrir el pago. Inténtalo otra vez.';
    boton.disabled = false;
  }
}
`,
    checks: [
      [/\.disabled\s*=\s*true[\s\S]*fetch\s*\(/, 'Desactivas el botón antes de pedir', 'boton.disabled = true va lo primero, antes del fetch.', 2],
      [/await\s+fetch\s*\(\s*["'`]\/api\/pagos["'`][\s\S]*method\s*:\s*["'`]POST["'`]/, 'Envías un POST a tu servidor', "await fetch('/api/pagos', { method: 'POST', ... })", 2],
      [/["'`]Content-Type["'`]\s*:\s*["'`]application\/json["'`]/i, 'Dices que mandas JSON', "headers: { 'Content-Type': 'application/json' }"],
      [/JSON\.stringify\s*\(\s*\{\s*productos\b/, 'El cuerpo es { productos }', 'body: JSON.stringify({ productos })', 2],
      [/^(?![\s\S]*(?:\.precio\b|[{,]\s*precio\s*[,:}]|\{\s*\.\.\.|productos\s*[:=]\s*carrito\s*[;,}\n]|Object\.assign\s*\(|JSON\.stringify\s*\(\s*\{[^()]*\bcarrito\s*[,}]))(?=[\s\S]*\bcantidad\b)[\s\S]*\bid\b/, 'Mandas id y cantidad, nunca el precio', 'Crea la lista con map y escribe solo id y cantidad. Con ...p se cuela el precio, y cualquiera puede cambiarlo en su navegador.', 3, GRAVE],
      [/(?:!\s*\w+\.ok\b|\.ok\s*===?\s*false|\.ok\b[\s\S]*?\belse\b)[\s\S]*?throw\s+new\s+Error/, 'Compruebas si la respuesta es buena', 'fetch no falla con un 400 o un 500: mira respuesta.ok y lanza un Error.', 2],
      [/await\s+\w+\.json\s*\(|\(\s*await\s[\s\S]*?\)\s*\.json\s*\(|\.then\s*\([\s\S]*?\.json\s*\(/, 'Esperas los datos de la respuesta', 'const datos = await respuesta.json(). Sin await, datos.url no existe todavía.', 2, GRAVE],
      [/^(?![\s\S]*\b(\w+)\s*=\s*await\s+fetch\b[\s\S]*\b\1\.url\b)(?=[\s\S]*\burl\b)(?:[\s\S]*location(?:\.href)?\s*(?:=|\.(?:assign|replace)\s*\()[^\n;]*\burl\b|[\s\S]*\b(\w+)\s*=[^\n;]*\.url\b[\s\S]*location(?:\.href)?\s*(?:=|\.(?:assign|replace)\s*\()\s*\2\b)/, 'Llevas al cliente a la pasarela', 'window.location.href = datos.url. La url va en los datos, no en la respuesta: respuesta.url es la dirección de tu propio servidor.', 2, GRAVE],
      [/catch(?:(?!\bfinally\b)[\s\S])*\.disabled\s*=\s*false/, 'Dejas reintentar si falla', 'Dentro de catch: boton.disabled = false. En finally se activaría también cuando todo va bien, mientras se abre la pasarela.', 2],
      [/catch[\s\S]*aviso\.textContent\s*=/, 'Avisas al cliente', 'aviso.textContent = "..." dentro de catch.'],
    ],
    hints: [
      'carrito.map((p) => ({ ... })) crea la lista nueva. El objeto va entre paréntesis para que la flecha lo devuelva.',
      'fetch solo lanza un error si no hay conexión. Con un 500 sigue como si nada: por eso miras respuesta.ok.',
      'Orden dentro de try: productos, fetch, ok, json, ir a la url.',
    ],
    learn: ['fetch con POST', 'No confiar en el navegador', 'Pasarela con página propia (checkout)', 'Evitar el doble clic'],
    search: ['developer.mozilla.org/es/docs/Web/API/Fetch_API/Using_Fetch', 'docs.stripe.com/payments/checkout/how-checkout-works'],
    aprende: {
      idea: `Una **pasarela de pago** (Stripe, Mercado Pago, Wompi, PayU) cobra por ti. Lo más seguro para empezar es mandar al cliente a **su** página: la tarjeta se escribe allí y nunca pasa por tu código.

Tu página solo hace una cosa: pedir a **tu servidor** que prepare el pago y abrir la dirección que responde.

Todo lo que sale del navegador se puede cambiar. Si mandas el precio, alguien lo pondrá en 0.01. Manda **qué** quiere comprar y **cuánto**, y que el servidor busque el precio.`,
      ejemplo: {
        titulo: 'Reservar una clase de yoga',
        codigo: `async function reservar(clase, enlace) {
  enlace.hidden = true;               // que no pulse dos veces
  try {
    const r = await fetch('/api/reservas', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ clase: clase.id }),
    });
    if (r.status !== 200) throw new Error('Sin plazas');
    const { codigo } = await r.json();
    document.title = 'Reserva ' + codigo;
  } catch {
    enlace.hidden = false;            // puede volver a probar
  }
}`,
        pasos: [
          'Se oculta el enlace antes de pedir nada: un segundo clic ya no es posible.',
          'Solo viaja el id de la clase. El servidor sabe cuánto cuesta y si hay plazas.',
          'Si algo falla, el enlace vuelve. Sin eso, la persona se queda atascada.',
        ],
      },
    },
  },
  {
    id: 'pg-2', track: 'pagos', level: 1, title: 'Back: calcular cuánto se cobra',
    brief: `Tu servidor recibe el carrito del navegador y decide cuánto se cobra. Escribe **calcular_cobro(carrito, catalogo)**.

~~~
catalogo = {"cafe": "4.50", "pan": "1.10"}          # precios de TU base de datos, como texto
carrito  = [{"id": "cafe", "cantidad": 2}, {"id": "pan", "cantidad": 3}]
calcular_cobro(carrito, catalogo)   → 1230          # centavos: 12.30
~~~

- Devuelve el total en **centavos**, como número entero. Usa **Decimal**, no float.
- El precio sale **siempre del catálogo**. Si el carrito trae un "precio", no lo mires.
- Lanza **ValueError** si:
  - el carrito está vacío,
  - un producto no está en el catálogo,
  - la cantidad de una línea no es un número entero (**int**) de **1 a 20**.`,
    starter: `from decimal import Decimal


def calcular_cobro(carrito, catalogo):
    # el navegador dice qué y cuánto; el precio lo dices tú
    pass
`,
    solution: `from decimal import Decimal


def calcular_cobro(carrito, catalogo):
    if not carrito:
        raise ValueError("El carrito está vacío")
    total = 0
    for linea in carrito:
        producto = linea.get("id")
        cantidad = linea.get("cantidad")
        if producto not in catalogo:
            raise ValueError(f"No vendemos {producto}")
        if type(cantidad) is not int or not 1 <= cantidad <= 20:
            raise ValueError("Cantidad no válida")
        centavos = int(Decimal(catalogo[producto]) * 100)
        total += centavos * cantidad
    return total
`,
    checks: [
      [/Decimal\s*\(\s*(?:str\s*\(\s*)?catalogo/, 'El precio sale del catálogo y con Decimal', 'Decimal(catalogo[producto]) lee "4.50" sin errores de redondeo.', 3],
      [/\*\s*100|100\s*\*/, 'Pasas a centavos', 'Multiplica por 100 y conviértelo con int(...).', 2],
      [/\bnot\s+carrito\b|len\s*\(\s*carrito\s*\)|carrito\s*==\s*\[\]/, 'Rechazas el carrito vacío', 'if not carrito: raise ValueError(...)'],
      [/raise\s+ValueError/, 'Lanzas ValueError con lo que no vale', 'raise ValueError("mensaje claro")', 2],
      [/isinstance\s*\(|type\s*\(/, 'Compruebas que la cantidad es un entero', 'type(cantidad) is int deja fuera textos y decimales.'],
      [/\b20\b/, 'Pones un máximo', '1 <= cantidad <= 20 comprueba los dos límites a la vez.'],
    ],
    hints: [
      'Empieza por el carrito vacío. Luego recorre las líneas y, en cada una, comprueba antes de calcular.',
      'Comprueba el tipo antes que el rango: "2" <= 20 da TypeError, no ValueError.',
      'int(Decimal("4.50") * 100) da 450 exacto. Con float, int(19.99 * 100) da 1998: pierdes un centavo.',
    ],
    learn: ['Dinero en centavos', 'Decimal y no float', 'Validar lo que llega', 'El servidor pone el precio'],
    search: ['docs.python.org/es/3/library/decimal.html', 'docs.stripe.com/currencies'],
    aprende: {
      idea: `El servidor es el único sitio en el que puedes confiar. El navegador dice **qué** quiere la persona. **Cuánto cuesta** lo dices tú.

El dinero no se guarda en **float**: 0.1 + 0.2 da 0.30000000000000004. Usa **Decimal** para calcular y **centavos enteros** para hablar con la pasarela. Casi todas piden el importe así: 12.30 se envía como 1230.

Ojo: algunas monedas no usan centavos en ciertas pasarelas, como el yen en Stripe. Míralo siempre en su documentación.`,
      ejemplo: {
        titulo: 'Cobrar horas de aparcamiento',
        codigo: `from decimal import Decimal

TARIFAS = {"moto": "0.75", "coche": "1.35"}

def cobro_parking(vehiculo, horas):
    if vehiculo not in TARIFAS:
        raise ValueError("Vehículo desconocido")
    if type(horas) is not int or horas < 1:
        raise ValueError("Horas no válidas")
    return int(Decimal(TARIFAS[vehiculo]) * horas * 100)

cobro_parking("coche", 3)   # → 405`,
        pasos: [
          'La tarifa está en el servidor. Quien llama solo dice el vehículo y las horas.',
          'Primero se rechaza lo que no vale. El cálculo ya trabaja con datos buenos.',
          'Decimal("1.35") * 3 * 100 da 405.00 exacto, e int lo deja en 405.',
        ],
      },
    },
  },
  {
    id: 'pg-3', track: 'pagos', level: 1, lang: 'javascript', title: 'Back: pedir el pago a la pasarela',
    brief: `Completa la ruta de **Express** que atiende al botón de pagar. Usa **Stripe**; con otras pasarelas la idea es la misma.

1. Lee la clave secreta de **process.env.STRIPE_CLAVE**, nunca escrita en el código.
2. Calcula el **total** con **calcularCobro(req.body.productos)**, que ya existe y devuelve centavos.
3. Guarda el pedido **antes** de cobrar: await **pedidos.crear({ total, estado: 'pendiente' })**. Te devuelve el pedido con su **id**.
4. Crea la página de pago con await **stripe.checkout.sessions.create({...})** y estos datos:
  - **mode**: 'payment'
  - **line_items**: una lista con un elemento { quantity: 1, price_data: {...} }. Dentro de price_data: **currency** 'usd', **unit_amount** con el total y **product_data** { name: 'Tu pedido' }
  - **client_reference_id**: el id del pedido
  - **success_url** y **cancel_url**: usa las constantes GRACIAS y CARRITO
5. Responde con **res.json({ url: sesion.url })**.`,
    starter: `import express from 'express';
import Stripe from 'stripe';
import { calcularCobro, pedidos } from './tienda.js';

const GRACIAS = 'https://mitienda.example/gracias';
const CARRITO = 'https://mitienda.example/carrito';

const app = express();
app.use(express.json());
const stripe = new Stripe('...'); // 1. la clave

app.post('/api/pagos', async (req, res) => {
  // 2 a 5
});
`,
    solution: `import express from 'express';
import Stripe from 'stripe';
import { calcularCobro, pedidos } from './tienda.js';

const GRACIAS = 'https://mitienda.example/gracias';
const CARRITO = 'https://mitienda.example/carrito';

const app = express();
app.use(express.json());
const stripe = new Stripe(process.env.STRIPE_CLAVE);

app.post('/api/pagos', async (req, res) => {
  const total = calcularCobro(req.body.productos);
  const pedido = await pedidos.crear({ total, estado: 'pendiente' });
  const sesion = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{
      quantity: 1,
      price_data: { currency: 'usd', unit_amount: total, product_data: { name: 'Tu pedido' } },
    }],
    client_reference_id: pedido.id,
    success_url: GRACIAS,
    cancel_url: CARRITO,
  });
  res.json({ url: sesion.url });
});
`,
    checks: [
      [/^(?![\s\S]*(?:new\s+Stripe\s*\(\s*|=\s*)["'`]sk_)(?![\s\S]*new\s+Stripe\s*\(\s*["'`])(?![\s\S]*STRIPE_CLAVE\s*(?:\|\||\?\?))(?=[\s\S]*process\.env\.STRIPE_CLAVE)[\s\S]*new\s+Stripe\s*\(/, 'La clave secreta sale del entorno', 'new Stripe(process.env.STRIPE_CLAVE), sin ninguna clave escrita en el código.', 2, GRAVE],
      [/calcularCobro\s*\(\s*(?:req\.body\??\.)?productos\s*\)|\b(\w+)\s*=\s*req\.body\??\.productos\b[\s\S]*calcularCobro\s*\(\s*\1\s*\)/, 'El total lo calcula el servidor', 'const total = calcularCobro(req.body.productos);', 2],
      [/await\s+pedidos\.crear\s*\([\s\S]*?["'`]pendiente["'`][\s\S]*sessions\.create/, 'Guardas el pedido antes de cobrar', "await pedidos.crear({ total, estado: 'pendiente' }) va antes de crear la sesión.", 2],
      [/await\s+stripe\.checkout\.sessions\.create\s*\(/, 'Creas la página de pago', 'await stripe.checkout.sessions.create({ ... })', 2],
      [/mode\s*:\s*["'`]payment["'`]/, 'Es un pago único', "mode: 'payment'"],
      [/^(?![\s\S]*(?:req\.body\??\.(?:total|precio|importe|centavos)|\{[^{}]*\b(?:total|precio|importe|centavos)\b[^{}]*\}\s*=\s*req\.body\b))(?![\s\S]*=\s*req\.body\s*[;\n][\s\S]*unit_amount\s*:\s*\w+\.)[\s\S]*\b(\w+)\s*[:=]\s*(?:await\s+)?calcularCobro\s*\([\s\S]*unit_amount\s*:\s*(?:\w+\.)?\1\s*[,}\n]/, 'El importe es tu total', 'unit_amount: total, tal cual. Ya son centavos, y nunca un importe que venga en req.body.', 3, GRAVE],
      [/currency\s*:\s*["'`]usd["'`]/i, 'Dices la moneda', "currency: 'usd'"],
      [/quantity\s*:\s*1\b/, 'Una sola línea con el total', 'quantity: 1. El total ya cuenta todas las unidades.'],
      [/line_items\s*:\s*\[[\s\S]*price_data[\s\S]*product_data/, 'Describes lo que se cobra', 'line_items es una lista. Cada elemento lleva quantity y price_data.'],
      [/client_reference_id\s*:\s*(?:String\s*\(\s*)?\w+\.id\b/, 'Unes el pago con tu pedido', 'client_reference_id: pedido.id. Así, cuando llegue el aviso, sabrás qué pedido es.', 2],
      [/success_url\s*:\s*GRACIAS[\s\S]*cancel_url\s*:\s*CARRITO|cancel_url\s*:\s*CARRITO[\s\S]*success_url\s*:\s*GRACIAS/, 'Dices adónde vuelve el cliente', 'success_url: GRACIAS y cancel_url: CARRITO'],
      [/\.json\s*\(\s*\{(?:[^{}]*,)?\s*url\s*(?::\s*(?:\w+\.)?url\b|[,}])/, 'Respondes la dirección', 'res.json({ url: sesion.url }). Con otra dirección, el cliente nunca llega a pagar.', 2, GRAVE],
    ],
    hints: [
      'Hay dos esperas con await: guardar el pedido y crear la sesión.',
      'El objeto es largo. Escribe primero los paréntesis y llaves vacíos, y rellena de fuera hacia dentro.',
      'line_items: [{ quantity: 1, price_data: { currency: ..., unit_amount: ..., product_data: { name: ... } } }]',
    ],
    learn: ['Clave pública y clave secreta', 'Pedido pendiente antes de cobrar', 'Stripe Checkout', 'client_reference_id'],
    search: ['docs.stripe.com/api/checkout/sessions/create', 'docs.stripe.com/keys'],
    aprende: {
      idea: `La pasarela te da dos claves. La **pública** puede estar en la página. La **secreta** crea cobros y devoluciones: vive solo en el servidor, en una variable de entorno.

El orden importa. Primero guardas el pedido como **pendiente** y después pides el pago con el **id** de ese pedido. Si algo se corta a mitad, tienes un pedido pendiente que puedes revisar, y no un cobro que no sabes de quién es.

El cliente vuelve a **success_url** al terminar, pero eso **no prueba que haya pagado**: cualquiera puede escribir esa dirección. La prueba es el aviso firmado de la pasarela, que harás en el reto siguiente.`,
      ejemplo: {
        titulo: 'Mandar un paquete con una empresa de envíos',
        codigo: `const envios = new Envios(process.env.ENVIOS_CLAVE);

app.post('/api/envios', async (req, res) => {
  const peso = await pesoDelPaquete(req.body.paquete);
  const envio = await base.guardar({ peso, estado: 'preparando' });
  const etiqueta = await envios.etiquetas.create({
    weight: peso,
    reference: envio.id,
  });
  res.status(201).json({ pdf: etiqueta.pdf });
});`,
        pasos: [
          'La clave de la empresa de envíos sale del entorno.',
          'El peso lo busca el servidor. No se fía del que diga el navegador.',
          'Guarda su propio registro antes de llamar fuera.',
          'reference lleva su id: cuando la empresa avise, sabrá de qué envío habla.',
        ],
      },
    },
  },

  // ───── Confirmar el pago ─────
  {
    id: 'pg-4', track: 'pagos', level: 2, title: '¿De verdad lo manda la pasarela? (firma)',
    brief: `La pasarela avisa a tu servidor cuando alguien paga: eso es un **webhook**. Pero esa dirección es pública y cualquiera puede mandar un aviso falso. Por eso va **firmado**.

Escribe **aviso_valido(cuerpo, cabecera, secreto, ahora, tolerancia=300)**. Devuelve True o False.

- **cuerpo**: los **bytes** exactos que llegaron.
- **cabecera**: un texto como **"t=1700000000,v1=5257a8..."**. La **t** es la hora del envío en segundos y **v1** es la firma. Puede traer **varias v1**: vale con que una sea buena.
- **secreto**: el texto que solo conocéis la pasarela y tú.

La firma se calcula así: **HMAC-SHA256**, con el secreto como clave, de la hora, un punto y el cuerpo: b"1700000000" + b"." + cuerpo. Se escribe en hexadecimal.

Devuelve False si:
- falta la t, no es un número o tiene más de **12** cifras, o no hay ninguna v1,
- entre **t** y **ahora** hay **más** de tolerancia segundos (en cualquier sentido),
- ninguna firma coincide. Compáralas con **hmac.compare_digest**.`,
    starter: `import hashlib
import hmac


def aviso_valido(cuerpo, cabecera, secreto, ahora, tolerancia=300):
    # 1. separa la hora y las firmas   2. mira la hora   3. calcula y compara
    pass
`,
    solution: `import hashlib
import hmac


def aviso_valido(cuerpo, cabecera, secreto, ahora, tolerancia=300):
    hora = ""
    firmas = []
    for parte in cabecera.split(","):
        nombre, _, valor = parte.strip().partition("=")
        if nombre == "t":
            hora = valor
        elif nombre == "v1":
            firmas.append(valor)
    if not hora.isdecimal() or len(hora) > 12 or not firmas:
        return False
    if abs(ahora - int(hora)) > tolerancia:
        return False
    mensaje = hora.encode() + b"." + cuerpo
    esperada = hmac.new(secreto.encode(), mensaje, hashlib.sha256).hexdigest()
    return any(hmac.compare_digest(esperada.encode(), firma.encode()) for firma in firmas)
`,
    checks: [
      [/hmac\.new\s*\([\s\S]*sha256/, 'Calculas el HMAC con SHA-256', 'hmac.new(secreto.encode(), mensaje, hashlib.sha256)', 3],
      [/\.hexdigest\s*\(/, 'Lo escribes en hexadecimal', '.hexdigest() devuelve el texto que se compara.'],
      [/compare_digest\s*\(/, 'Comparas con compare_digest', 'Tarda lo mismo aunque falle la primera letra, y no da pistas a quien ataca.', 2],
      [/b["']\.["']/, 'Unes la hora, el punto y el cuerpo', 'hora.encode() + b"." + cuerpo', 2],
      [/abs\s*\(|tolerancia[\s\S]*tolerancia[\s\S]*tolerancia/, 'Miras si el aviso es reciente', 'abs(ahora - int(hora)) > tolerancia', 2],
      [/\.(?:split|partition)\s*\(/, 'Separas la cabecera', 'cabecera.split(",") da las partes y partition("=") separa nombre y valor.'],
    ],
    hints: [
      'Recorre cabecera.split(","). Con parte.partition("=") tienes nombre, "=" y valor. Guarda las v1 en una lista.',
      'Antes de usar int(hora), comprueba hora.isdecimal(). Así un texto raro da False y no un error.',
      'hmac.new necesita bytes: secreto.encode() y hora.encode(). El cuerpo ya son bytes. compare_digest falla con textos con acentos: pásale bytes.',
    ],
    learn: ['Webhooks', 'HMAC-SHA256', 'compare_digest', 'Ataques de repetición'],
    search: ['docs.stripe.com/webhooks#verify-manually', 'docs.python.org/es/3/library/hmac.html'],
    aprende: {
      idea: `Un **HMAC** es un sello: se calcula con el mensaje y un **secreto**. Si cambias una coma del mensaje, el sello ya no cuadra. Y sin el secreto nadie puede hacer uno nuevo.

Se firma también la **hora**. Si no, alguien que copie un aviso bueno podría reenviarlo la semana que viene.

Usa los **bytes tal como llegaron**. Si conviertes a JSON y vuelves a texto, puede cambiar un espacio y la firma ya no coincide. En Express, esa ruta usa **express.raw({ type: 'application/json' })** en lugar de express.json().

En el trabajo usarás la biblioteca de la pasarela, que hace esto por ti. Hacerlo una vez te enseña qué falla cuando dice "firma no válida".`,
      ejemplo: {
        titulo: 'El sello de una carta',
        codigo: `import hashlib, hmac

def sellar(texto, secreto):
    return hmac.new(secreto.encode(), texto.encode(), hashlib.sha256).hexdigest()

def carta_autentica(texto, sello, secreto):
    return hmac.compare_digest(sellar(texto, secreto), sello)

sello = sellar("Nos vemos el lunes", "llave-de-ana")
carta_autentica("Nos vemos el lunes", sello, "llave-de-ana")   # True
carta_autentica("Nos vemos el martes", sello, "llave-de-ana")  # False`,
        pasos: [
          'sellar mezcla el texto con el secreto y da 64 letras y números.',
          'Para comprobarlo no se "abre" el sello: se calcula otra vez y se comparan.',
          'Con una palabra distinta sale otro sello, así que se nota el cambio.',
        ],
      },
    },
  },
  {
    id: 'pg-5', track: 'pagos', level: 2, title: 'Aplicar el aviso una sola vez',
    brief: `El aviso ya es auténtico. Ahora hay que cambiar el pedido, sabiendo que los avisos pueden llegar **repetidos** y **desordenados**.

Escribe **aplicar_aviso(evento, pedidos, vistos)**. Cambia el pedido y devuelve qué hizo.

~~~
evento  = {"id": "ev_1", "tipo": "pago.aprobado", "pedido": "A7", "centavos": 1230, "moneda": "USD"}
pedidos = {"A7": {"estado": "pendiente", "centavos": 1230, "moneda": "USD"}}
vistos  = set()      # ids de los avisos ya tratados
~~~

Mira en este orden:
1. Si el id del evento está en vistos → **"repetido"**.
2. Si el pedido no existe → **"desconocido"**. No lo apuntes en vistos: quizá el pedido aún se está guardando y el reintento sí lo encuentre.
3. En los demás casos, apunta el id en vistos y sigue:
  - Si el pedido ya está **pagado** o **reembolsado** → **"ignorado"**, sin cambiarlo.
  - **pago.aprobado**: si los centavos y la moneda son los del pedido, su estado pasa a **"pagado"**. Si no, a **"revisar"**. Devuelve el estado nuevo.
  - **pago.rechazado**: si está **pendiente**, pasa a **"rechazado"** y lo devuelves. Si no, **"ignorado"**.
  - Cualquier otro tipo → **"ignorado"**.`,
    starter: `def aplicar_aviso(evento, pedidos, vistos):
    # repetido → desconocido → apuntar → decidir
    pass
`,
    solution: `def aplicar_aviso(evento, pedidos, vistos):
    if evento["id"] in vistos:
        return "repetido"
    pedido = pedidos.get(evento["pedido"])
    if pedido is None:
        return "desconocido"
    vistos.add(evento["id"])
    if pedido["estado"] in ("pagado", "reembolsado"):
        return "ignorado"
    if evento["tipo"] == "pago.aprobado":
        coincide = (evento["centavos"], evento["moneda"]) == (pedido["centavos"], pedido["moneda"])
        pedido["estado"] = "pagado" if coincide else "revisar"
        return pedido["estado"]
    if evento["tipo"] == "pago.rechazado" and pedido["estado"] == "pendiente":
        pedido["estado"] = "rechazado"
        return "rechazado"
    return "ignorado"
`,
    checks: [
      [/\bin\s+vistos\b/, 'Miras si ya lo trataste', 'if evento["id"] in vistos: return "repetido"', 2],
      [/vistos\.add\s*\(|vistos\s*\|=/, 'Apuntas el aviso', 'vistos.add(evento["id"])', 2],
      [/["']moneda["'][\s\S]*["']moneda["']/, 'Comparas el importe y la moneda', '1230 pesos no son 1230 dólares: compara las dos cosas.', 2],
      [/["']revisar["']/, 'Apartas lo que no cuadra', 'Si el importe no coincide, el estado es "revisar".'],
      [/\[\s*["']estado["']\s*\]\s*=(?!=)/, 'Cambias el estado del pedido', 'pedido["estado"] = "pagado"', 2],
      [/["']pendiente["']/, 'Un rechazo solo cambia lo pendiente', 'Comprueba pedido["estado"] == "pendiente".'],
    ],
    hints: [
      'Sigue el orden del enunciado con un return en cada caso. No hace falta anidar los if.',
      'pedidos.get(evento["pedido"]) da None si no existe. Ese caso vuelve antes de tocar vistos.',
      'La regla "ya está pagado → ignorado" va antes de mirar el tipo. Así un rechazo que llega tarde no estropea un pedido pagado.',
    ],
    learn: ['Procesar un webhook una sola vez', 'Estados de un pedido', 'Avisos fuera de orden', 'Comprobar importe y moneda'],
    search: ['docs.stripe.com/webhooks#handle-duplicate-events', 'docs.stripe.com/checkout/fulfillment'],
    aprende: {
      idea: `Si tu servidor tarda o falla, la pasarela **repite** el aviso. Es bueno: así no se pierde. Pero tienes que reconocer el repetido, o mandarás dos veces el mismo pedido. Se hace guardando el **id del aviso**.

Tampoco llegan siempre en orden. Una tarjeta rechazada y otra aprobada un minuto después pueden llegar al revés. Por eso decides según el **estado actual**: de "pagado" no se vuelve atrás por un rechazo viejo.

En un servidor real, vistos es una **tabla** con el id como clave única. Apuntar el aviso y cambiar el pedido van en la **misma transacción**: o se guardan los dos o ninguno.`,
      ejemplo: {
        titulo: 'El sensor de una puerta',
        codigo: `def aplicar_lectura(lectura, puerta, leidas):
    if lectura["num"] in leidas:
        return "ya leída"
    leidas.add(lectura["num"])
    if puerta["modo"] == "averiada":
        return "nada"
    puerta["modo"] = lectura["modo"]
    return puerta["modo"]

puerta, leidas = {"modo": "cerrada"}, set()
aplicar_lectura({"num": 1, "modo": "abierta"}, puerta, leidas)  # "abierta"
aplicar_lectura({"num": 1, "modo": "abierta"}, puerta, leidas)  # "ya leída"`,
        pasos: [
          'Cada lectura trae un número único. Si ya está en leidas, no se hace nada.',
          'Se apunta antes de decidir, para que la segunda vez se reconozca.',
          'El modo actual manda: una puerta averiada no cambia por una lectura cualquiera.',
        ],
      },
    },
  },

  // ───── Entrar con Google ─────
  {
    id: 'pg-6', track: 'pagos', level: 3, title: 'El enlace "Entrar con Google"',
    brief: `Al pulsar "Entrar con Google", tu servidor manda a la persona a una dirección de Google con varios datos. Escribe **enlace_google(cliente_id, vuelta, estado, nonce, verificador)**, que devuelve esa dirección.

Empieza por **https://accounts.google.com/o/oauth2/v2/auth** y, después de **?**, lleva estos parámetros (usa **urlencode**):

| Parámetro | Valor |
| --- | --- |
| client_id | cliente_id |
| redirect_uri | vuelta |
| response_type | "code" |
| scope | "openid email profile" |
| state | estado |
| nonce | nonce |
| code_challenge | la huella del verificador |
| code_challenge_method | "S256" |

La **huella** se calcula así:
1. **SHA-256** del verificador, en bytes: .digest()
2. Se escribe en **base64** apta para direcciones: base64.urlsafe_b64encode
3. Se quitan los **=** del final y se pasa a texto.`,
    starter: `import base64
import hashlib
from urllib.parse import urlencode

ENTRADA = "https://accounts.google.com/o/oauth2/v2/auth"


def huella(verificador):
    pass


def enlace_google(cliente_id, vuelta, estado, nonce, verificador):
    pass
`,
    solution: `import base64
import hashlib
from urllib.parse import urlencode

ENTRADA = "https://accounts.google.com/o/oauth2/v2/auth"


def huella(verificador):
    resumen = hashlib.sha256(verificador.encode()).digest()
    return base64.urlsafe_b64encode(resumen).rstrip(b"=").decode()


def enlace_google(cliente_id, vuelta, estado, nonce, verificador):
    datos = {
        "client_id": cliente_id,
        "redirect_uri": vuelta,
        "response_type": "code",
        "scope": "openid email profile",
        "state": estado,
        "nonce": nonce,
        "code_challenge": huella(verificador),
        "code_challenge_method": "S256",
    }
    return f"{ENTRADA}?{urlencode(datos)}"
`,
    checks: [
      [/urlencode\s*\(\s*[^)\s]/, 'Usas urlencode', 'urlencode(datos) protege los espacios, : y / de los valores.', 2],
      [/sha256\s*\([\s\S]*?\)\s*\.digest\s*\(/, 'SHA-256 en bytes', 'hashlib.sha256(verificador.encode()).digest(). Con hexdigest sale otra huella.', 2],
      [/urlsafe_b64encode\s*\(/, 'Base64 para direcciones', 'base64.urlsafe_b64encode usa - y _ en lugar de + y /.', 2],
      [/(?:rstrip|strip|replace)\s*\(\s*b?["']=["']/, 'Quitas los = del final', '.rstrip(b"=").decode()'],
      [/["']state["']/, 'Mandas el state', 'state te permite saber que la vuelta la empezaste tú.', 2],
      [/["']response_type["']\s*:\s*["']code["']|response_type\s*=\s*["']code["']/, 'Pides un código', 'response_type es "code": un vale que tu servidor cambia por los datos.'],
      [/openid email profile/, 'Pides solo lo necesario', 'scope: "openid email profile"'],
    ],
    hints: [
      'Haz primero huella. Pruébala sola: el resultado tiene 43 letras y no lleva =.',
      'urlsafe_b64encode devuelve bytes. Por eso se quita b"=" (con la b) y luego .decode().',
      'Pon los ocho parámetros en un diccionario y pásalo entero a urlencode.',
    ],
    learn: ['OAuth 2.0 con código', 'state contra CSRF', 'PKCE', 'OpenID Connect y scopes'],
    search: ['developers.google.com/identity/openid-connect/openid-connect', 'datatracker.ietf.org/doc/html/rfc7636'],
    aprende: {
      idea: `"Entrar con Google" funciona como un **vale**. Mandas a la persona a Google, ella acepta y Google la devuelve a tu web con un **código**. Tu servidor cambia ese código por sus datos. **Tú nunca ves su contraseña.**

Tres valores al azar protegen el viaje. Los creas nuevos cada vez y los guardas en la sesión:
- **state**: vuelve igual que salió. Si no coincide, la vuelta no la empezaste tú y se rechaza.
- **nonce**: viene dentro del token. Demuestra que es de este intento.
- **verificador (PKCE)**: a Google le mandas su **huella**. Al cambiar el código enseñas el original. Quien robe el código no lo tiene.

La dirección de vuelta tiene que estar apuntada **exactamente igual** en la consola de Google Cloud.`,
      ejemplo: {
        titulo: 'Un enlace para descargar una foto',
        codigo: `import base64, hashlib
from urllib.parse import urlencode

def enlace_foto(foto, clave):
    resumen = hashlib.sha256(clave.encode()).digest()
    codigo = base64.urlsafe_b64encode(resumen[:6]).decode()
    return "https://fotos.example/ver?" + urlencode({"foto": foto, "c": codigo})

enlace_foto("playa 1.jpg", "sol")
# → "https://fotos.example/ver?foto=playa+1.jpg&c=..."`,
        pasos: [
          'digest da los bytes del resumen. hexdigest daría un texto, y saldría otro código.',
          'urlsafe evita los signos + y /, que en una dirección significan otra cosa.',
          'urlencode cambia el espacio por + y une los datos con &.',
        ],
      },
    },
  },
  {
    id: 'pg-7', track: 'pagos', level: 3, title: 'Comprobar el token de Google',
    brief: `Google responde con un **ID token**. Una biblioteca ya ha comprobado su **firma** y te da su contenido como diccionario. Falta comprobar que sea **para ti** y **de ahora**.

Escribe **leer_token(token, cliente_id, nonce, ahora)**.

Lanza **ValueError** si:
- **iss** (quién lo emite) no es "https://accounts.google.com" ni "accounts.google.com",
- **aud** (para qué app es) no es tu cliente_id,
- **exp** (cuándo caduca, en segundos) falta, o ya ha llegado: vale solo si exp es **mayor** que ahora,
- **nonce** no es el que tú mandaste,
- falta **sub**, el número fijo de esa cuenta de Google.

Si todo está bien, devuelve:
~~~
{"google_id": sub, "correo": email en minúsculas, "verificado": True o False, "nombre": name}
~~~
Si falta email, el correo es "". Si falta name, el nombre es "". **verificado** es True solo si **email_verified** es True.`,
    starter: `EMISORES = {"https://accounts.google.com", "accounts.google.com"}


def leer_token(token, cliente_id, nonce, ahora):
    # comprueba y, solo si todo cuadra, devuelve los datos
    pass
`,
    solution: `EMISORES = {"https://accounts.google.com", "accounts.google.com"}


def leer_token(token, cliente_id, nonce, ahora):
    if token.get("iss") not in EMISORES:
        raise ValueError("No lo emite Google")
    if token.get("aud") != cliente_id:
        raise ValueError("Es para otra aplicación")
    if token.get("exp", 0) <= ahora:
        raise ValueError("Ha caducado")
    if token.get("nonce") != nonce:
        raise ValueError("No es de este intento")
    if not token.get("sub"):
        raise ValueError("Falta la cuenta")
    return {
        "google_id": token["sub"],
        "correo": token.get("email", "").lower(),
        "verificado": token.get("email_verified") is True,
        "nombre": token.get("name", ""),
    }
`,
    checks: [
      [/["']iss["'][\s\S]*EMISORES|EMISORES[\s\S]*["']iss["'][\s\S]*accounts/, 'Compruebas quién lo emite', 'token.get("iss") not in EMISORES', 2],
      [/["']aud["']/, 'Compruebas que es para tu app', 'token.get("aud") != cliente_id', 3],
      [/["']exp["']/, 'Compruebas que no ha caducado', 'token.get("exp", 0) <= ahora', 2],
      [/["']nonce["']/, 'Compruebas el nonce', 'token.get("nonce") != nonce', 2],
      [/raise\s+ValueError/, 'Rechazas con ValueError', 'raise ValueError("motivo")', 2],
      [/["']sub["']/, 'La cuenta se reconoce por sub', 'El correo puede cambiar. sub, no.', 2],
      [/["']email_verified["']/, 'Miras si el correo está verificado', 'token.get("email_verified") is True'],
    ],
    hints: [
      'Una comprobación por if, con su raise. Si llega al final, todo está bien.',
      'token.get("exp", 0) da 0 si falta, y 0 siempre es menor que ahora: queda rechazado sin otro if.',
      'Para verificado usa "is True": así un None o un texto no cuentan como verificado.',
    ],
    learn: ['ID token y sus campos', 'Por qué importa aud', 'sub y no el correo', 'Caducidad y nonce'],
    search: ['developers.google.com/identity/gsi/web/guides/verify-google-id-token', 'openid.net/specs/openid-connect-core-1_0.html'],
    aprende: {
      idea: `Un **ID token** es como un carné: dice quién eres, quién lo hizo, para quién es y hasta cuándo vale. La **firma** demuestra que lo hizo Google. Pero un carné auténtico puede ser de otro sitio.

El campo más olvidado es **aud**. Si no lo miras, alguien puede montar otra web con "Entrar con Google", quedarse con los tokens de sus visitantes y usarlos para entrar en la tuya como si fuera ellos.

Reconoce a la persona por **sub**, que no cambia nunca. El correo puede cambiar.`,
      ejemplo: {
        titulo: 'La entrada de un concierto',
        codigo: `def revisar_entrada(entrada, sala, ahora):
    if entrada.get("sala") != sala:
        raise ValueError("Es para otra sala")
    if entrada.get("hasta", 0) <= ahora:
        raise ValueError("Ya no vale")
    return {"asiento": entrada["asiento"], "vip": entrada.get("vip") is True}

revisar_entrada({"sala": "Norte", "hasta": 900, "asiento": "B4"}, "Norte", 500)
# → {"asiento": "B4", "vip": False}`,
        pasos: [
          'La entrada puede ser auténtica y aun así ser para otra sala.',
          'Si falta "hasta", vale 0 y se rechaza. Ante la duda, no entra.',
          'vip solo es True si lo dice claramente. Si falta, es False.',
        ],
      },
    },
  },
  {
    id: 'pg-8', track: 'pagos', level: 3, title: '¿Entra, se registra o ya tenía cuenta?',
    brief: `Ya sabes quién es según Google. Ahora hay que buscar su cuenta en tu web. Escribe **entrar_con_google(usuarios, datos)**.

~~~
usuarios = [{"id": 1, "correo": "ana@mail.com", "nombre": "Ana", "google_id": None}]
datos    = {"google_id": "g-77", "correo": "leo@mail.com", "verificado": True, "nombre": "Leo"}
~~~

Devuelve una tupla **(resultado, id)**. Mira en este orden:
1. Hay un usuario con ese **google_id** → **("entra", su id)**, aunque ahora tenga otro correo.
2. El correo **no está verificado** → **("rechazado", None)**.
3. Ya hay una cuenta con ese **correo** → **("confirmar", su id)**. **No cambies nada**: primero tiene que demostrar que es suya, por ejemplo con su contraseña.
4. Si no, crea el usuario con esas cuatro claves, añádelo a la lista y devuelve **("nueva", su id)**. El id es el **mayor más 1**, o 1 si la lista está vacía.

Al comparar correos, no distingas mayúsculas de minúsculas.`,
    starter: `def entrar_con_google(usuarios, datos):
    # primero por google_id; el correo, después y con cuidado
    pass
`,
    solution: `def entrar_con_google(usuarios, datos):
    for usuario in usuarios:
        if usuario["google_id"] == datos["google_id"]:
            return "entra", usuario["id"]
    if not datos["verificado"]:
        return "rechazado", None
    for usuario in usuarios:
        if usuario["correo"].lower() == datos["correo"].lower():
            return "confirmar", usuario["id"]
    nuevo = {
        "id": max((u["id"] for u in usuarios), default=0) + 1,
        "correo": datos["correo"],
        "nombre": datos["nombre"],
        "google_id": datos["google_id"],
    }
    usuarios.append(nuevo)
    return "nueva", nuevo["id"]
`,
    checks: [
      [/["']google_id["']\s*\]?\)?\s*==|==\s*\w+(?:\[|\.get\()\s*["']google_id["']/, 'Buscas primero por google_id', 'usuario["google_id"] == datos["google_id"]', 3],
      [/["']verificado["']/, 'Rechazas correos sin verificar', 'if not datos["verificado"]: return "rechazado", None', 2],
      [/["']confirmar["']/, 'Pides confirmar si el correo ya existe', 'return "confirmar", usuario["id"] y no toques la cuenta.', 2],
      [/\.(?:lower|casefold)\s*\(/, 'Comparas correos sin mayúsculas', 'usuario["correo"].lower() == datos["correo"].lower()'],
      [/\.append\s*\(/, 'Añades la cuenta nueva', 'usuarios.append(nuevo)', 2],
      [/\bmax\s*\(/, 'Calculas el id siguiente', 'max((u["id"] for u in usuarios), default=0) + 1'],
    ],
    hints: [
      'Hacen falta dos búsquedas separadas: recorre toda la lista por google_id y solo después por correo.',
      'Si juntas las dos en un mismo for, un usuario con el mismo correo puede ganar a otro que sí tiene el google_id.',
      'max de una lista vacía falla. Con default=0 devuelve 0, y el primer id es 1.',
    ],
    learn: ['Vincular cuentas sin riesgo', 'Correo verificado', 'Orden de las comprobaciones'],
    search: ['developers.google.com/identity/gsi/web/guides/verify-google-id-token', '"account linking" "pre-hijacking"'],
    aprende: {
      idea: `La persona puede ser nueva, haber entrado antes con Google, o tener ya una cuenta con contraseña y el mismo correo.

El tercer caso es el delicado. Imagina que alguien crea en tu web una cuenta con **tu** correo y su contraseña, sin confirmarlo. Si un día entras con Google y las unes solas, compartís cuenta. Por eso se pide una prueba antes de unir: la contraseña o un enlace al correo.

En la base de datos, **google_id** y **correo** son columnas **únicas**. Así, dos clics a la vez no crean dos cuentas.`,
      ejemplo: {
        titulo: 'El carné de la biblioteca',
        codigo: `def prestar(socios, carne):
    for socio in socios:
        if socio["chip"] == carne["chip"]:
            return "adelante", socio["num"]
    for socio in socios:
        if socio["nombre"].casefold() == carne["nombre"].casefold():
            return "enseña el DNI", socio["num"]
    return "hazte socio", None

socios = [{"num": 4, "nombre": "Eva", "chip": "x1"}]
prestar(socios, {"chip": "x9", "nombre": "EVA"})   # ("enseña el DNI", 4)`,
        pasos: [
          'El chip es único: si coincide, no hay dudas.',
          'El nombre solo es una pista. Coincide, así que se pide otra prueba.',
          'Son dos bucles: primero toda la lista por chip, después por nombre.',
        ],
      },
    },
  },
  {
    id: 'pg-9', track: 'pagos', level: 3, lang: 'javascript', title: 'Google de punta a punta en Express',
    brief: `Google ofrece un botón ya hecho. Al usarlo, tu página recibe una **credential** (el ID token) y la envía a tu servidor. Completa la ruta que la recibe.

1. Crea el cliente con **new OAuth2Client(process.env.GOOGLE_CLIENT_ID)**.
2. Dentro de **try**, comprueba el token: await **google.verifyIdToken({ idToken, audience })**. idToken es **req.body.credential** y audience es tu **GOOGLE_CLIENT_ID**. Guarda en datos lo que da **.getPayload()**.
3. Si falla, responde **401** y para con return.
4. Busca o crea la cuenta: await **buscarOCrear({ googleId, correo, verificado })**, con **datos.sub**, **datos.email** y **datos.email_verified**.
5. Crea una sesión **nueva** con **req.session.regenerate**, guarda **usuarioId** en ella y responde en JSON el **nombre** del usuario.`,
    starter: `import { OAuth2Client } from 'google-auth-library';
import { app } from './servidor.js';        // Express con express.json() y express-session
import { buscarOCrear } from './cuentas.js';

// 1. el cliente de Google

app.post('/auth/google', async (req, res) => {
  let datos;
  // 2 y 3. comprueba el token

  // 4. la cuenta

  // 5. la sesión
});
`,
    solution: `import { OAuth2Client } from 'google-auth-library';
import { app } from './servidor.js';        // Express con express.json() y express-session
import { buscarOCrear } from './cuentas.js';

const google = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

app.post('/auth/google', async (req, res) => {
  let datos;
  try {
    const ticket = await google.verifyIdToken({ idToken: req.body.credential, audience: process.env.GOOGLE_CLIENT_ID });
    datos = ticket.getPayload();
  } catch {
    return res.status(401).json({ error: 'No pudimos comprobar tu cuenta de Google' });
  }

  const usuario = await buscarOCrear({ googleId: datos.sub, correo: datos.email, verificado: datos.email_verified });

  req.session.regenerate((error) => {
    if (error) return res.status(500).json({ error: 'No se pudo iniciar la sesión' });
    req.session.usuarioId = usuario.id;
    res.json({ nombre: usuario.nombre });
  });
});
`,
    checks: [
      [/^(?=[\s\S]*process\.env\.GOOGLE_CLIENT_ID)[\s\S]*new\s+OAuth2Client\s*\(/, 'Creas el cliente de Google', 'const google = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);'],
      [/^(?=[\s\S]*\bcredential\b)[\s\S]*await\s+\w+\.verifyIdToken\s*\(/, 'Compruebas el token en el servidor', 'await google.verifyIdToken({ idToken: req.body.credential, audience: ... })', 3, GRAVE],
      [/verifyIdToken\s*\(\s*\{[\s\S]*?\baudience\s*(?::\s*\[?\s*(?!req\b|undefined\b|null\b)["'`]?\w|[,}])/, 'Compruebas que es para tu app', 'audience: process.env.GOOGLE_CLIENT_ID. Sin eso valdría un token de otra web.', 3, GRAVE],
      [/\.getPayload\s*\(\s*\)/, 'Lees los datos comprobados', 'ticket.getPayload() da sub, email, name...'],
      [/catch(?=(?:(?!buscarOCrear)[\s\S])*\breturn\b)(?:(?!buscarOCrear)[\s\S])*\b401\b/, 'Un token malo recibe un 401', 'En catch: return res.status(401).json({ error: ... })', 2],
      [/googleId\s*[:=]\s*(?:\w+\.)?sub\b|\bsub\s*:\s*googleId\b/, 'Reconoces la cuenta por sub', 'googleId: datos.sub. El correo puede cambiar.', 2, GRAVE],
      [/^(?![\s\S]*req\.body\??\.(?!credential\b)\w)(?![\s\S]*verificado\s*:\s*true\b)(?![\s\S]*\{(?!\s*credential\s*(?::\s*\w+\s*)?,?\s*\})[^{}]*\}\s*=\s*req\.body\b)[\s\S]*buscarOCrear\s*\(/, 'Solo te fías de lo que firma Google', 'De req.body usa únicamente credential. El correo y el id salen de datos, que ya está comprobado.', 2, GRAVE],
      [/verificado\s*:\s*(?:\w+\.)?email_verified\b/, 'Dices si el correo está verificado', 'verificado: datos.email_verified. Así buscarOCrear no une la cuenta de otra persona.', 2],
      [/\n([ \t]*)(?=\S)[^\n]*regenerate\s*\((?!(?:(?!usuarioId)[^\n])*\}\s*\)\s*;?[ \t]*\n)(?:(?!\n\1\}\s*\))[\s\S])*?req\.session\.usuarioId\s*=\s*\w+\.id/, 'Creas una sesión nueva y guardas quién ha entrado', 'req.session.usuarioId = usuario.id va dentro de req.session.regenerate((error) => { ... }). Fuera, se guarda en la sesión vieja.', 4, GRAVE],
      [/res\.json\s*\(\s*\{\s*nombre\b/, 'Respondes con el nombre', 'res.json({ nombre: usuario.nombre })'],
    ],
    hints: [
      'datos se declara fuera del try con let, porque lo usas después.',
      'El return del catch es importante: sin él, el código seguiría con datos vacío.',
      'regenerate borra la sesión anterior. Por eso usuarioId se guarda dentro de su función, no antes.',
    ],
    learn: ['Botón de Google (GIS)', 'verifyIdToken y audience', 'Sesión propia tras entrar', 'Fijación de sesión'],
    search: ['developers.google.com/identity/gsi/web/guides/overview', 'github.com/expressjs/session'],
    aprende: {
      idea: `La página lleva el botón de Google. Cuando la persona elige su cuenta, Google da a tu JavaScript una **credential**. Tu página la manda a tu servidor con fetch.

El servidor **la comprueba**. Leerla en el navegador no sirve como prueba: cualquiera puede mandarte un correo inventado.

Una vez comprobada, el token de Google ya no hace falta. Creas **tu propia sesión** con una cookie HttpOnly. **regenerate** le da un número nuevo: si alguien había colado un número de sesión antes de entrar, ya no le sirve.`,
      ejemplo: {
        titulo: 'Entrar con un código enviado al correo',
        codigo: `app.post('/auth/codigo', async (req, res) => {
  let correo;
  try {
    correo = await codigos.comprobar(req.body.codigo);
  } catch {
    return res.status(401).json({ error: 'Ese código no vale' });
  }
  const socio = await socios.porCorreo(correo);
  req.session.regenerate((fallo) => {
    if (fallo) return res.sendStatus(500);
    req.session.socio = socio.num;
    res.sendStatus(204);
  });
});`,
        pasos: [
          'La comprobación se hace en el servidor. Si falla, 401 y no sigue.',
          'Solo con el dato ya comprobado se busca a la persona.',
          'La sesión nueva se crea al final, y dentro se guarda quién es.',
        ],
      },
    },
  },

  // ───── Microservicios ─────
  {
    id: 'pg-10', track: 'pagos', level: 4, title: 'El aviso que nunca salió (outbox)',
    brief: `El servicio de **pagos** marca un pedido como pagado y avisa al de **envíos** por una cola. Si el programa se cae entre una cosa y la otra, el pedido queda pagado y nadie lo envía.

La solución es una **bandeja de salida** (outbox): el aviso se guarda en **tu base de datos**, en la misma transacción. Otro proceso lo manda después.

Las tablas ya existen (SQLite):
~~~
pedidos(id, estado)                       estado: 'pendiente' o 'pagado'
salida(id, tipo, pedido_id, enviado)      id se pone solo; enviado: 0 o 1
~~~

**pagar_pedido(con, pedido_id)**, todo en **una transacción** (with con:):
- Pasa el pedido de pendiente a pagado y añade a salida una fila con tipo **'pedido.pagado'** y enviado 0. Devuelve **True**.
- Si no existe o no estaba pendiente, no añade nada y devuelve **False**.

**enviar_pendientes(con, publicar)**:
- Por orden de id, llama a **publicar({"id": ..., "tipo": ..., "pedido": ...})** con cada fila no enviada, y luego la marca con enviado 1.
- Si publicar lanza un error, **para**: esa fila y las siguientes quedan para la próxima vez.
- Devuelve cuántas envió.`,
    starter: `def pagar_pedido(con, pedido_id):
    # las dos escrituras juntas, o ninguna
    pass


def enviar_pendientes(con, publicar):
    # publica primero y marca después
    pass
`,
    solution: `def pagar_pedido(con, pedido_id):
    with con:
        cambio = con.execute(
            "UPDATE pedidos SET estado = 'pagado' WHERE id = ? AND estado = 'pendiente'",
            (pedido_id,),
        )
        if cambio.rowcount == 0:
            return False
        con.execute(
            "INSERT INTO salida (tipo, pedido_id, enviado) VALUES ('pedido.pagado', ?, 0)",
            (pedido_id,),
        )
    return True


def enviar_pendientes(con, publicar):
    filas = con.execute(
        "SELECT id, tipo, pedido_id FROM salida WHERE enviado = 0 ORDER BY id"
    ).fetchall()
    enviados = 0
    for numero, tipo, pedido in filas:
        try:
            publicar({"id": numero, "tipo": tipo, "pedido": pedido})
        except Exception:
            break
        with con:
            con.execute("UPDATE salida SET enviado = 1 WHERE id = ?", (numero,))
        enviados += 1
    return enviados
`,
    checks: [
      [/with\s+con\s*:/, 'Usas una transacción', 'with con: guarda todo al salir, o lo deshace si hay un error.', 3],
      [/UPDATE\s+pedidos[\s\S]*estado\s*=\s*'?pendiente|UPDATE\s+pedidos[\s\S]*pendiente/i, 'Solo cambias lo pendiente', "UPDATE pedidos SET estado = 'pagado' WHERE id = ? AND estado = 'pendiente'", 2],
      [/INSERT\s+INTO\s+salida/i, 'Guardas el aviso en la bandeja', 'INSERT INTO salida (tipo, pedido_id, enviado) VALUES (...)', 2],
      [/ORDER\s+BY\s+id/i, 'Los mandas en orden', 'SELECT ... WHERE enviado = 0 ORDER BY id'],
      [/publicar\s*\([\s\S]*UPDATE\s+salida/i, 'Publicas antes de marcar', 'Si marcas primero y publicar falla, el aviso se pierde.', 2],
      [/\bexcept\b/, 'Paras si publicar falla', 'try: publicar(...) except Exception: break', 2],
    ],
    hints: [
      'execute devuelve un cursor. Su .rowcount dice cuántas filas cambió el UPDATE: 0 significa que no estaba pendiente.',
      'Las dos escrituras de pagar_pedido van dentro del mismo with con:',
      'En enviar_pendientes, haz fetchall() antes del bucle. Dentro: try publicar, except break, y después el UPDATE.',
    ],
    learn: ['Patrón outbox', 'Transacciones', 'Entrega al menos una vez', 'rowcount'],
    search: ['microservices.io/patterns/data/transactional-outbox.html', 'docs.python.org/es/3/library/sqlite3.html#how-to-use-the-connection-context-manager'],
    aprende: {
      idea: `En un solo programa, una transacción guarda todo o nada. Con **microservicios**, tu base y la cola son dos sistemas distintos y no comparten transacción. Si cambias uno y se corta la luz, el otro no se entera.

El truco: convierte "avisar" en "escribir una fila". Eso sí cabe en tu transacción. Un proceso aparte lee las filas y las manda.

Si publica y se cae justo antes de marcar, mandará el aviso **otra vez**. Es lo correcto: mejor dos que ninguno. Por eso el aviso lleva **id** y quien lo recibe descarta los repetidos, como hiciste con los de la pasarela.`,
      ejemplo: {
        titulo: 'Una carta por cada socio nuevo',
        codigo: `import sqlite3

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE socios (nombre TEXT)")
con.execute("CREATE TABLE cartas (para TEXT, echada INTEGER)")

def alta(nombre):
    with con:                       # las dos filas, o ninguna
        con.execute("INSERT INTO socios VALUES (?)", (nombre,))
        con.execute("INSERT INTO cartas VALUES (?, 0)", (nombre,))

alta("Noa")
con.execute("SELECT * FROM cartas").fetchall()   # [("Noa", 0)]`,
        pasos: [
          'El socio y su carta se guardan juntos. No puede haber socio sin carta.',
          'echada vale 0: la carta está escrita, pero aún no ha salido.',
          'Más tarde alguien recoge las que tienen 0, las echa y pone 1.',
        ],
      },
    },
  },
  {
    id: 'pg-11', track: 'pagos', level: 4, title: 'Deshacer a medias (saga)',
    brief: `Comprar toca tres servicios: **almacén** reserva, **pagos** cobra y **envíos** pide el reparto. Si envíos falla, hay que devolver el dinero y soltar la reserva. Eso es una **saga**.

Escribe **ejecutar_saga(pasos)**. Cada paso es una tupla **(nombre, hacer, deshacer)** y las dos últimas son funciones sin parámetros.

- Llama a **hacer** de cada paso, en orden.
- Si uno lanza un error, no sigas. **Deshaz los que sí se hicieron, del último al primero.** El que falló no se deshace.
- Si un **deshacer** también falla, apúntalo en por_revisar y **continúa** con los demás.

Devuelve:
~~~
{"ok": True o False,
 "hechos": [nombres que se hicieron, en orden],
 "deshechos": [nombres deshechos, en el orden en que se deshicieron],
 "por_revisar": [nombres cuyo deshacer falló]}
~~~`,
    starter: `def ejecutar_saga(pasos):
    # avanza paso a paso; si uno falla, vuelve sobre tus pasos
    pass
`,
    solution: `def ejecutar_saga(pasos):
    hechos = []
    resultado = {"ok": True, "hechos": [], "deshechos": [], "por_revisar": []}
    for nombre, hacer, deshacer in pasos:
        try:
            hacer()
        except Exception:
            resultado["ok"] = False
            break
        hechos.append((nombre, deshacer))
        resultado["hechos"].append(nombre)
    if resultado["ok"]:
        return resultado
    for nombre, deshacer in reversed(hechos):
        try:
            deshacer()
            resultado["deshechos"].append(nombre)
        except Exception:
            resultado["por_revisar"].append(nombre)
    return resultado
`,
    checks: [
      [/try\s*:[\s\S]*except[\s\S]*try\s*:[\s\S]*except/, 'Atrapas los fallos al hacer y al deshacer', 'Hacen falta dos try: uno para hacer() y otro para deshacer().', 3],
      [/reversed\s*\(|\[\s*::\s*-1\s*\]|\.pop\s*\(\s*\)|\.reverse\s*\(|\.insert\s*\(\s*0/, 'Deshaces del último al primero', 'for ... in reversed(hechos)', 3],
      [/\bbreak\b|\breturn\b[\s\S]*\breturn\b/, 'Paras al primer fallo', 'break sale del bucle: los pasos siguientes no se llaman.', 2],
      [/["']por_revisar["']/, 'Apuntas lo que no se pudo deshacer', 'En el segundo except: resultado["por_revisar"].append(nombre)', 2],
      [/["']deshechos["']/, 'Dices qué se deshizo', 'resultado["deshechos"].append(nombre)'],
    ],
    hints: [
      'Guarda en una lista los pasos que salieron bien, con su función deshacer.',
      'Apunta el paso después de hacer(), nunca antes: si falla, no se ha hecho.',
      'El try del segundo bucle va dentro del for. Si lo pones fuera, el primer fallo corta todo.',
    ],
    learn: ['Saga y compensación', 'Deshacer en orden inverso', 'Fallos que necesitan a una persona'],
    search: ['microservices.io/patterns/data/saga.html', '"compensating transaction" pattern'],
    aprende: {
      idea: `En una sola base de datos, un ROLLBACK deshace todo. Entre servicios no existe: cada uno ya guardó lo suyo. Así que cada paso trae su **contrario**: reservar y soltar, cobrar y devolver. Se llama **compensación**.

No es borrar: es otra acción. Un cobro devuelto deja dos movimientos en la cuenta, y está bien que se vean.

Hay un caso traicionero: si un cobro **no contesta a tiempo**, no sabes si se hizo. No lo des por fallado. Pregunta a la pasarela por ese pedido, o repite con la misma clave de idempotencia, y decide después.

Se deshace **al revés**, como quitarse primero los zapatos y después los calcetines. Y si deshacer también falla, no se esconde: se apunta para reintentarlo o para que lo mire una persona.`,
      ejemplo: {
        titulo: 'Montar una tienda de campaña',
        codigo: `def montar(piezas):
    puestas = []
    for pieza in piezas:
        if pieza == "rota":
            while puestas:
                print("quito", puestas.pop())
            return False
        puestas.append(pieza)
    return True

montar(["suelo", "varilla", "rota"])
# quito varilla
# quito suelo
# → False`,
        pasos: [
          'Cada pieza puesta se apunta. La rota no llega a apuntarse.',
          'pop() saca siempre la última: se quita al revés de como se puso.',
          'Al final no queda nada a medias.',
        ],
      },
    },
  },
  {
    id: 'pg-12', track: 'pagos', level: 4, lang: 'yaml', title: 'Levantar los servicios con Compose',
    brief: `Escribe el **compose.yaml** de una tienda con dos microservicios. Son **cinco** servicios:

| Servicio | Qué lleva |
| --- | --- |
| **gateway** | build: ./gateway · publica el puerto **"8080:8080"** · depende de usuarios y de pagos |
| **usuarios** | build: ./usuarios · env_file: usuarios.env · depende de db-usuarios |
| **pagos** | build: ./pagos · env_file: pagos.env · depende de db-pagos |
| **db-usuarios** | image: postgres:16 · env_file: db-usuarios.env |
| **db-pagos** | image: postgres:16 · env_file: db-pagos.env |

Tres reglas:
- **Solo gateway** publica un puerto. Los demás se hablan por la red interna.
- El gateway recibe en **environment** las direcciones **URL_USUARIOS: http://usuarios:3000** y **URL_PAGOS: http://pagos:3000**.
- Cada base guarda sus datos en **su propio volumen**, montado en **/var/lib/postgresql/data**: **datos-usuarios** y **datos-pagos**. Decláralos también al final, en **volumes**.`,
    starter: `services:
  gateway:
    build: ./gateway

volumes:
`,
    solution: `services:
  gateway:
    build: ./gateway
    ports:
      - "8080:8080"
    environment:
      URL_USUARIOS: http://usuarios:3000
      URL_PAGOS: http://pagos:3000
    depends_on:
      - usuarios
      - pagos

  usuarios:
    build: ./usuarios
    env_file: usuarios.env
    depends_on:
      - db-usuarios

  pagos:
    build: ./pagos
    env_file: pagos.env
    depends_on:
      - db-pagos

  db-usuarios:
    image: postgres:16
    env_file: db-usuarios.env
    volumes:
      - datos-usuarios:/var/lib/postgresql/data

  db-pagos:
    image: postgres:16
    env_file: db-pagos.env
    volumes:
      - datos-pagos:/var/lib/postgresql/data

volumes:
  datos-usuarios:
  datos-pagos:
`,
    checks: [
      [todas(enServicio('gateway', 'build:'), enServicio('usuarios', 'build:'), enServicio('pagos', 'build:'), enServicio('db-usuarios', 'image:'), enServicio('db-pagos', 'image:')), 'Los cinco servicios', 'Dentro de services:, con la misma sangría: gateway, usuarios y pagos con build; db-usuarios y db-pagos con image.', 3],
      [new RegExp(`^(?![\\s\\S]*\\bports:[\\s\\S]*\\bports:)(?![\\s\\S]*\\d:\\d+["']?\\s*(?:\\n\\s*-|,)\\s*["']?\\d+:\\d)${enServicio('gateway', 'ports:')}[\\s\\S]*8080:8080`), 'Solo el gateway publica un puerto', 'ports aparece una sola vez, dentro de gateway. Una base con el puerto abierto es una puerta para cualquiera.', 3, GRAVE],
      [todas(enServicio('gateway', `URL_USUARIOS\\s*[:=]\\s*["']?http://usuarios:3000`), enServicio('gateway', `URL_PAGOS\\s*[:=]\\s*["']?http://pagos:3000`)), 'El gateway sabe dónde está cada servicio', 'En Compose, el nombre del servicio es su dirección: http://pagos:3000', 2],
      [/image:\s*["']?postgres:16[\s\S]*image:\s*["']?postgres:16/, 'Una base por servicio', 'db-usuarios y db-pagos llevan cada una su image: postgres:16', 2],
      [todas('(?![\\s\\S]*(?:(?<![\\w-])pagos\\.env\\b[\\s\\S]*(?<![\\w-])pagos\\.env\\b|PASSWORD\\s*[:=]\\s*(?!\\$)\\S))', ...['usuarios', 'pagos', 'db-usuarios', 'db-pagos'].map((s) => enServicio(s, `(?<![\\w-])${s}\\.env\\b`))), 'Cada servicio tiene su archivo de secretos', 'env_file: pagos.env en pagos, db-pagos.env en db-pagos... Así usuarios no ve la clave de la pasarela. Ninguno se sube a Git.', 2],
      [todas(enServicio('db-usuarios', 'datos-usuarios:/var/lib/postgresql/data'), enServicio('db-pagos', 'datos-pagos:/var/lib/postgresql/data')), 'Cada base tiene su volumen', '- datos-pagos:/var/lib/postgresql/data', 2],
      [/^volumes:[^\n]*\n(?=[\s\S]*^ +datos-usuarios:\s*(?:\{\s*\}\s*)?$)(?=[\s\S]*^ +datos-pagos:\s*(?:\{\s*\}\s*)?$)/m, 'Declaras los volúmenes', 'Al final, sin sangría: volumes: y dentro datos-usuarios: y datos-pagos:'],
      [todas(enServicio('gateway', necesita('usuarios')), enServicio('gateway', necesita('pagos')), enServicio('usuarios', necesita('db-usuarios')), enServicio('pagos', necesita('db-pagos'))), 'Dices quién necesita a quién', 'gateway depende de usuarios y pagos; cada uno de ellos, de su base.', 2],
    ],
    hints: [
      'Escribe primero los cinco nombres con la misma sangría y después rellena cada uno.',
      'usuarios y pagos son casi iguales. Haz uno, cópialo y cambia los nombres. Lo mismo con las bases.',
      'Los dos puntos finales de datos-usuarios: son necesarios: es una clave sin opciones.',
    ],
    learn: ['Un servicio, una base', 'Red interna de Compose', 'Un solo puerto publicado', 'env_file para secretos'],
    search: ['docs.docker.com/reference/compose-file/services/', 'microservices.io/patterns/data/database-per-service.html'],
    aprende: {
      idea: `Un **microservicio** es un programa pequeño con **su propia base de datos**. Si dos comparten base, cambiar una tabla en uno rompe el otro, y ya no son independientes.

**Compose** los levanta todos en tu equipo con **docker compose up --build**. Crea una red interna donde el **nombre del servicio es su dirección**: desde gateway, pagos está en http://pagos:3000.

**ports** abre una puerta hacia fuera. Solo la necesita el gateway. Lo demás queda dentro, donde nadie llega desde tu red.

**depends_on** ordena el arranque, pero no espera a que la base esté lista. Tu servicio tiene que reintentar la conexión, o puedes añadir un healthcheck.`,
      ejemplo: {
        titulo: 'Una web con su contador de visitas',
        codigo: `services:
  web:
    build: ./web
    ports:
      - "3000:3000"
    environment:
      CONTADOR: redis://contador:6379
    depends_on:
      - contador

  contador:
    image: redis:8
    volumes:
      - visitas:/data

volumes:
  visitas:`,
        pasos: [
          'web se construye con el Dockerfile de su carpeta y es la única con ports.',
          'contador es el nombre del servicio y también su dirección en la red interna.',
          'El volumen visitas guarda los datos aunque borres el contenedor. Se declara al final.',
        ],
      },
    },
  },
];

module.exports = { track, challenges };
