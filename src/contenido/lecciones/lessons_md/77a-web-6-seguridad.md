---
id: l-web-seguridad
grupo: web
min: 12
titulo: Antes de publicar: la seguridad de tu página
resumen: Qué mira primero alguien que quiere entrar, y cómo cerrar cada puerta antes de enseñar tu página al mundo.
practica: bk-5, bk-7
objetivos:
- Encontrar claves olvidadas en el código y en el historial de Git.
- Mostrar lo que escribe la gente sin que se ejecute.
- Explicar qué hace cada cabecera de seguridad.
- Decidir qué revisar según el tipo de página.
clave:
- Todo lo que envías al navegador lo puede leer cualquiera, incluido tu JavaScript.
- Una clave que se subió a Git se cambia; borrarla no basta.
- El navegador ayuda a quien usa tu página; el servidor es el que comprueba.
- Iniciar sesión no da permiso para verlo todo: cada dato se comprueba.
---
Al publicar, tu página recibe visitas de personas y también de programas que buscan fallos en internet sin parar. No te buscan a ti: prueban con todas. Lo bueno es que casi siempre intentan lo mismo.

## Lo que ve cualquiera
Pulsa F12 en tu página. Tu HTML, tu CSS y tu JavaScript están ahí, completos.

~~~
// esto lo lee todo el mundo
const API_KEY = "clave-de-pago-123";
fetch("https://api.ejemplo.com/enviar?key=" + API_KEY);
~~~

Una clave privada va en **tu servidor**. La página le pide algo al servidor, y el servidor usa la clave.

Algunas claves están hechas para ser públicas, como las de ciertos mapas. En ese caso, limítalas a tu dominio en el panel del servicio.

## Si subiste una clave a Git
Git guarda todas las versiones. Aunque borres el archivo, la clave sigue en el historial.

1. **Cámbiala ya** en el servicio que la dio. Es lo único que la deja inútil.
2. Añade `.env` a tu `.gitignore`.
3. Mira en el panel del servicio si alguien la usó.

~~~
git log --all -- .env
~~~

Si este comando no muestra nada, ese archivo nunca se guardó en Git.

## Texto que se convierte en código
Tu página muestra comentarios. Alguien escribe esto como nombre:

~~~
<img src=x onerror="alert('hola')">
~~~

Con `innerHTML`, el navegador lo ejecuta, y en vez de un saludo podría robar una sesión. Se llama **XSS**.

~~~
caja.innerHTML = nombre;     // peligro
caja.textContent = nombre;   // lo muestra como texto
~~~

React, Vue y Angular ya lo hacen así por defecto. El riesgo vuelve si usas `dangerouslySetInnerHTML` o `v-html`.

## El navegador no protege tu servidor
`required` y `type="email"` ayudan a quien se equivoca. No detienen a quien quiere hacer daño: puede quitarlos con F12 o enviar la petición sin abrir tu página.

Por eso el servidor comprueba **otra vez**: tipo, tamaño y valores permitidos. Y pone un límite de envíos.

## Cada dato tiene dueño
Con tu cuenta abres `/pedidos/5`. ¿Qué pasa si escribes `/pedidos/6`?

Si ves el pedido de otra persona, tienes uno de los fallos más frecuentes en la web. El servidor comprobó **quién eres**, pero no si ese pedido **es tuyo**.

~~~
SELECT * FROM pedidos WHERE id = ? AND usuario_id = ?
~~~

## Cabeceras: instrucciones para el navegador
Son líneas que tu servidor envía junto a la página. En Netlify y en Cloudflare Pages se escriben en un archivo llamado `_headers`:

~~~
/*
  Content-Security-Policy: default-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
~~~

| Cabecera | Qué consigue |
| --- | --- |
| `Content-Security-Policy` | Solo se carga lo de los sitios que permites |
| `X-Content-Type-Options` | El navegador no adivina el tipo de un archivo |
| `Referrer-Policy` | Otras webs no ven la dirección completa de la que vienes |
| `Permissions-Policy` | Apaga la cámara, el micrófono o la ubicación si no los usas |

`default-src 'self'` bloquea también tus letras de Google, tus videos y el JavaScript escrito dentro del HTML. Pruébalo antes de publicar y añade solo lo que uses.

GitHub Pages no te deja elegir cabeceras. Ahí puedes poner parte de la CSP en una etiqueta `<meta http-equiv="Content-Security-Policy">`.

## Código de otras personas
Cada librería y cada script externo se ejecuta con los mismos permisos que el tuyo. Usa pocos, mantenlos al día y pasa `npm audit` o `pip-audit` antes de publicar.

## Le pasa a cualquiera
En diciembre de 2026, el W3C, la organización que cuida los estándares de la web, sufrió una intrusión. Contaron que la entrada fue un fallo en su propio validador de HTML. Cortaron el acceso el mismo día que lo detectaron, lo apagaron, cambiaron las contraseñas y lo explicaron en público.

Quédate con eso: no se trata de ser invulnerable, sino de **enterarte pronto**, tener copias y saber qué hacer.

## Si algo sale mal
1. Corta: apaga la parte afectada o vuelve a la versión anterior.
2. Cambia las claves y cierra las sesiones.
3. Mira los registros: qué pasó y qué datos se vieron.
4. Avisa a las personas afectadas. Según tu país, la ley puede obligarte.
5. Arregla la causa antes de volver a abrir.

## Ahora, tu página
Abre [Antes de publicar](#/publicar), elige qué tipo de página tienes y comprueba cada punto. Prueba solo en páginas **tuyas**: hacerlo en las de otros sin permiso puede ser delito.
