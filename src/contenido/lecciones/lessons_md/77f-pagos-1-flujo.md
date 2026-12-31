---
id: l-pg-flujo
grupo: pagos
min: 16
titulo: Cómo funciona un pago con pasarela, del botón al banco
resumen: Quién hace qué en un pago, qué va en el front y qué en el back, y por qué el navegador nunca decide el precio.
practica: pg-1, pg-2, pg-3
objetivos:
- Explicar el camino de un pago desde el botón hasta la pasarela.
- Repartir el trabajo entre el front y el back sin dejar huecos de seguridad.
- Calcular importes en centavos sin errores de redondeo.
clave:
- El navegador dice qué compra la persona. El servidor decide cuánto cuesta.
- La tarjeta se escribe en la página de la pasarela, no en la tuya.
- La clave secreta vive solo en el servidor, en una variable de entorno.
- El dinero se guarda en centavos, como número entero.
- Volver a la página de gracias no demuestra que alguien haya pagado.
---
## Qué es una pasarela
Una **pasarela de pago** es la empresa que cobra por ti: habla con el banco, protege la tarjeta y te ingresa el dinero. Stripe, Mercado Pago, Wompi, PayU y PayPal son pasarelas.

Podrías pedir la tarjeta en tu propia página, pero entonces te tocaría cumplir normas de seguridad muy exigentes (**PCI DSS**). Por eso casi todo el mundo empieza con el **checkout alojado**: mandas a la persona a la página de la pasarela, paga allí y vuelve.

## El camino completo
~~~
 NAVEGADOR            TU SERVIDOR              PASARELA
     │  1. qué compra      │                       │
     ├────────────────────▶│                       │
     │                     │ 2. calcula el total   │
     │                     │ 3. guarda el pedido   │
     │                     │    como "pendiente"   │
     │                     │ 4. crea el pago       │
     │                     ├──────────────────────▶│
     │                     │ 5. dirección de pago  │
     │ 6. ve a pagar aquí  │◀──────────────────────┤
     │◀────────────────────┤                       │
     │ 7. escribe la tarjeta                       │
     ├────────────────────────────────────────────▶│
     │                     │ 8. aviso firmado      │
     │                     │◀──────────────────────┤
     │                     │ 9. pedido "pagado"    │
     │ 10. vuelve a tu web │                       │
     │◀────────────────────────────────────────────┤
~~~

El 8 y el 10 pueden llegar en cualquier orden. El que cuenta es el 8.

## Qué hace cada lado
| Front | Back |
| --- | --- |
| Enseña el carrito y el botón | Busca los precios en su base de datos |
| Envía ids y cantidades | Comprueba que todo sea válido |
| Desactiva el botón mientras espera | Guarda el pedido como pendiente |
| Abre la dirección de pago | Llama a la pasarela con la clave secreta |
| Enseña "estamos confirmando tu pago" | Recibe el aviso y marca el pedido como pagado |

## El precio lo pone el servidor
Todo lo que está en el navegador se puede cambiar con F12. Si tu página envía `"precio": 80`, alguien enviará `"precio": 0.01`. No es un ataque sofisticado: se hace en diez segundos.

Envía `{ id, cantidad }` y busca el precio en tu base de datos.

## El dinero no va con decimales sueltos
~~~
0.1 + 0.2            →  0.30000000000000004
int(19.99 * 100)     →  1998
~~~
Los números con coma se guardan de forma aproximada. Con dinero, usa:
- **Decimal** para calcular (en JavaScript, trabaja directamente con centavos enteros).
- **Enteros en centavos** para guardar y enviar.

Casi todas las pasarelas piden la unidad más pequeña: 12.30 dólares son `1230`. Algunas monedas son especiales. En Stripe, por ejemplo, el yen no lleva centavos: 500 yenes son `500`. Míralo en la documentación de la tuya.

## Dos claves, dos sitios
- **Clave pública**: identifica tu cuenta. Puede estar en la página.
- **Clave secreta**: crea cobros y devoluciones. Solo en el servidor, en una variable de entorno.

Cada una tiene su versión **de prueba**. Con ella pagas con tarjetas inventadas y no se mueve dinero. En Stripe, la más conocida es `4242 4242 4242 4242`, con cualquier fecha futura.

Si la clave secreta acaba en GitHub, borrar el commit no sirve: **anúlala y crea otra**.

## Guarda el pedido antes de llamar
Primero creas el pedido con estado **pendiente**. Después pides el pago y le pasas el **id del pedido** como referencia. Si todo se corta a mitad, tienes un pedido pendiente que puedes consultar. Al revés, tendrías un cobro sin dueño.

~~~
pendiente ──▶ pagado ──▶ reembolsado
    │
    ├──▶ rechazado ──▶ pagado   (lo intentó con otra tarjeta)
    └──▶ caducado
~~~

## Y si el cliente pulsa dos veces
Desactivar el botón ayuda, pero no basta: se puede recargar la página. En el servidor se usa una **clave de idempotencia**, un código que identifica la operación para que repetirla no cobre otra vez. Lo practicas en [El cobro doble](#/reto/arq-6).

## Lista antes de seguir
- La página no envía precios.
- La clave secreta no está en el código.
- Los importes son enteros en centavos.
- Cada pedido se guarda antes de cobrar.
- La página de gracias solo da las gracias.
