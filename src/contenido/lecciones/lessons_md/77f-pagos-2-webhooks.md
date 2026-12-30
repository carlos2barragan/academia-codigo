---
id: l-pg-webhooks
grupo: pagos
min: 15
titulo: Webhooks de pago - firma, repetidos y pedidos que cuadran
resumen: Cómo sabe tu servidor que alguien pagó de verdad, cómo comprobar que el aviso es auténtico y cómo aplicarlo una sola vez.
practica: pg-4, pg-5
objetivos:
- Recibir un webhook y comprobar su firma.
- Tratar avisos repetidos y desordenados sin duplicar pedidos.
- Montar la ruta completa en Express y probarla en tu equipo.
clave:
- Un pedido se marca como pagado cuando llega el aviso firmado, no cuando el cliente vuelve a tu web.
- La firma se calcula con los bytes exactos que llegaron, sin convertirlos antes a JSON.
- El mismo aviso puede llegar varias veces. Guarda su id con una clave única.
- Comprueba también el importe y la moneda.
- Responde rápido con un 200 y deja el trabajo lento para después.
---
## El problema de la página de gracias
Imagina que entregas el producto cuando alguien abre `/gracias`. Fallan dos cosas:
- Cualquiera puede escribir `/gracias` en el navegador sin pagar.
- Alguien paga, se le apaga el móvil y nunca llega a `/gracias`. Ha pagado y no recibe nada.

La solución es que la pasarela avise **directamente a tu servidor**. Eso es un **webhook**: un POST a una dirección tuya cada vez que pasa algo.

## Comprobar la firma
Tu dirección de avisos es pública. Sin comprobación, cualquiera podría mandar `{"pedido": "A7", "estado": "pagado"}`.

La mayoría usa un **HMAC**: un sello calculado con el mensaje y un secreto que solo conocéis los dos.

~~~
sello = HMAC-SHA256(secreto, hora + "." + cuerpo)
~~~

Tu servidor calcula el sello por su cuenta y lo compara. Si coincide, el aviso es auténtico y nadie lo ha tocado. La **hora** va dentro para que un aviso viejo copiado no valga.

Cada pasarela lo hace a su manera:

| Pasarela | Dónde viene | Qué se firma |
| --- | --- | --- |
| Stripe | Cabecera `Stripe-Signature` (`t=...,v1=...`) | hora, un punto y el cuerpo, con HMAC-SHA256 |
| Mercado Pago | Cabecera `x-signature` (`ts=...,v1=...`) | un texto con el id del dato, `x-request-id` y la hora, con HMAC-SHA256 |
| Wompi | Cabecera `X-Event-Checksum` y el campo `signature` | los valores que indica el propio evento, la hora y tu secreto de eventos, con SHA-256 |

Usa la biblioteca oficial cuando exista. En el reto lo haces a mano para entender qué pasa cuando sale "firma no válida".

## La ruta en Express
~~~
app.post('/webhooks/stripe',
  express.raw({ type: 'application/json' }),      // el cuerpo, en bytes
  async (req, res) => {
    let evento;
    try {
      evento = stripe.webhooks.constructEvent(
        req.body, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK);
    } catch {
      return res.sendStatus(400);                 // firma mala: fuera
    }
    try {
      await aplicarAviso(evento);                 // aplicado, repetido o ignorado
      res.sendStatus(200);
    } catch {
      res.sendStatus(500);                        // la pasarela lo mandará otra vez
    }
  });

app.use(express.json());                          // después, para el resto
~~~

El orden importa. Si `express.json()` va antes, convierte el cuerpo en un objeto y los bytes originales se pierden. Es la causa más habitual de "firma no válida".

Lo que respondes decide si lo repite:

| Qué ha pasado | Respuesta |
| --- | --- |
| La firma no es válida | 400 |
| Aplicado, repetido o de un tipo que no usas | 200: no hace falta que lo repita |
| La base de datos falla o el pedido aún no existe | 500: que lo repita más tarde |

Contesta rápido. Si aplicar el aviso lleva mucho trabajo, guárdalo en una cola, responde 200 y hazlo después.

## Qué avisos escuchar
En Stripe Checkout, `checkout.session.completed` dice que la persona ha terminado el formulario. Mira además `payment_status`:
- **paid**: ya puedes entregar.
- **unpaid**: eligió un método lento, como una transferencia. El dinero llegará después con `checkout.session.async_payment_succeeded`, o fallará con `checkout.session.async_payment_failed`.

Mientras tanto, enseña "estamos esperando tu pago".

## Una sola vez
Si respondes tarde o con un error, la pasarela **repite** el aviso. Para reconocerlo, guarda su id en una tabla con clave única, en la **misma transacción** en la que cambias el pedido:

~~~
BEGIN;
INSERT INTO avisos (id) VALUES ('ev_1')
  ON CONFLICT DO NOTHING;                         -- no añade ninguna fila: es repetido. ROLLBACK y 200
SELECT centavos, moneda FROM pedidos
 WHERE id = 'A7' FOR UPDATE;                      -- no hay pedido: ROLLBACK y 500
-- aquí comparas importe y moneda: si no cuadran, el estado nuevo es 'revisar'
UPDATE pedidos SET estado = 'pagado'
 WHERE id = 'A7' AND estado IN ('pendiente', 'rechazado', 'caducado');
COMMIT;
~~~

Si el pedido no existe, deshaz **todo**. Si guardas el id del aviso, el reintento parecerá repetido y ese pago se pierde.

El UPDATE dice **desde qué estados** se puede pagar. Con `estado <> 'pagado'`, un aviso atrasado volvería a marcar como pagado un pedido ya **reembolsado**.

No basta con preguntar antes "¿ya existe?": dos avisos iguales pueden llegar a la vez y recibir los dos un "no". La clave única sí lo impide.

## Que cuadre
Antes de marcar como pagado, compara con **tu** pedido:
- El importe es el mismo.
- La moneda es la misma.
- El pedido no estaba ya pagado.

Si algo no cuadra, no lo ignores: márcalo para **revisar**.

## Probarlo en tu equipo
La pasarela no puede llamar a `localhost`. Tienes dos opciones:
- La herramienta de la pasarela. Con Stripe CLI: `stripe listen --forward-to localhost:3000/webhooks/stripe`
- Un **túnel** que te da una dirección pública temporal, como ngrok o Cloudflare Tunnel.

Prueba siempre estos cinco casos: pago bueno, tarjeta rechazada, aviso repetido, aviso con la firma cambiada y ventana cerrada justo después de pagar.

## Por si el aviso no llega
Pon una tarea que cada cierto tiempo pregunte a la pasarela por los pedidos que llevan mucho en pendiente. Se llama **conciliación** y caza lo que se haya perdido.
