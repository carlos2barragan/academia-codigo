---
id: l-pg-elegir
grupo: pagos
min: 11
titulo: Qué pasarela elegir y qué falta antes de cobrar de verdad
resumen: Comparar pasarelas según tu país, cambiar de una a otra sin rehacer la tienda, y la lista de comprobación para salir a producción.
practica:
objetivos:
- Elegir pasarela con preguntas concretas.
- Dejar el código preparado para cambiar de pasarela.
- Repasar lo que falta antes de cobrar dinero real.
clave:
- Lo primero que se mira es si la pasarela admite negocios de tu país y los métodos que usa tu clientela.
- Tu tienda habla con una interfaz tuya; solo un archivo conoce a la pasarela.
- Nunca guardes ni registres números de tarjeta.
- Los reembolsos también se confirman con un aviso.
---
## Las preguntas que deciden
1. **¿Admite negocios de mi país?** No todas las pasarelas trabajan en todos. Stripe, por ejemplo, no está disponible para empresas de varios países de Latinoamérica: mira su lista antes de programar nada.
2. **¿Cómo paga mi clientela?** En Colombia, muchas personas usan PSE o Nequi. En México, OXXO. En Brasil, Pix. Una pasarela que solo acepta tarjetas te deja sin esas ventas.
3. **¿Cuánto cobra?** Suele ser un porcentaje más una cantidad fija. En ventas pequeñas, la parte fija pesa mucho.
4. **¿Cuándo recibo el dinero?**
5. **¿Cómo es su documentación y su entorno de pruebas?**

Las tarifas y los países cambian. Consúltalos en la página oficial el día que decidas.

| Pasarela | Suele encajar cuando |
| --- | --- |
| Mercado Pago | Vendes en Latinoamérica y tu clientela ya la usa |
| Wompi | Vendes en Colombia y necesitas PSE o Nequi |
| PayU | Vendes en varios países de Latinoamérica |
| Stripe | Tu empresa está en un país admitido y vendes por internet a muchos países |
| PayPal | Tu clientela es internacional y ya tiene cuenta |

## La misma idea con otros nombres
| Paso | Stripe | Mercado Pago (Checkout Pro) | Wompi |
| --- | --- | --- | --- |
| Crear el pago | Sesión de Checkout | Preferencia | Widget o Web Checkout con una referencia |
| Tu número de pedido | `client_reference_id` | `external_reference` | `reference` |
| Confirmación | Webhook | Webhook | Evento |

Wompi pide además una **firma de integridad**: tu servidor calcula un SHA-256 con la referencia, el importe en centavos, la moneda y un secreto. Así nadie puede cambiar el importe por el camino.

## Que cambiar de pasarela no duela
No repartas llamadas a Stripe por toda la tienda. Define **qué necesitas** y deja que un solo archivo sepa **cómo** se hace:

~~~
// lo que usa la tienda
const { url } = await pasarela.crearPago({ pedido, centavos, moneda });

// pasarelas/stripe.js        → crearPago, leerAviso, reembolsar
// pasarelas/mercadopago.js   → crearPago, leerAviso, reembolsar
// pasarelas/falsa.js         → para las pruebas, sin cobrar a nadie
~~~

Es el patrón de **puertos y adaptadores**. Lo practicas en [Cobrar sin casarse con el banco](#/reto/arq-3).

## Reembolsos
- Se piden desde el servidor, y solo quien tenga permiso.
- La suma de lo devuelto nunca puede pasar de lo cobrado.
- El dinero tarda. Marca "reembolso en curso" y espera el aviso.
- Guarda quién lo pidió y por qué.

## Lista para salir a producción
- Las claves reales están en el servidor y son distintas de las de prueba.
- Todo va por HTTPS.
- La ruta de avisos comprueba la firma y está dada de alta con su dirección real.
- Los registros no contienen tarjetas ni claves.
- Se avisa al equipo si llegan avisos con firma mala o pedidos por revisar.
- Has hecho una compra real pequeña y la has devuelto.
- Hay una página con condiciones, devoluciones y contacto.

Impuestos y factura electrónica dependen de tu país: pregunta a una persona de contabilidad antes de abrir.
