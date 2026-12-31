---
id: l-pg-google
grupo: pagos
min: 16
titulo: Entrar con Google - cómo funciona por dentro
resumen: OAuth 2.0 y OpenID Connect explicados con un vale, qué protege cada dato y cómo crear tus credenciales en Google Cloud.
practica: pg-6, pg-7
objetivos:
- Explicar qué pasa entre pulsar el botón y tener la sesión abierta.
- Crear un cliente de OAuth en Google Cloud.
- Saber para qué sirven state, nonce, PKCE y aud.
clave:
- Tu web nunca ve la contraseña de Google.
- OAuth da permiso para hacer algo; OpenID Connect dice quién es la persona.
- El ID token se comprueba en el servidor - firma, emisor, destinatario y caducidad.
- La dirección de vuelta tiene que ser idéntica a la que apuntaste en Google Cloud.
---
## Qué ganas
- La persona no crea otra contraseña.
- Tú no guardas esa contraseña, así que no te la pueden robar.
- Google ya se ocupa de la verificación en dos pasos.

A cambio, dependes de Google. Ofrece también otra forma de entrar.

## Dos nombres que se confunden
| | Para qué | Qué te da |
| --- | --- | --- |
| **OAuth 2.0** | Permiso: "esta app puede leer mi calendario" | Un access token |
| **OpenID Connect** | Identidad: "esta persona es Ana" | Un **ID token** |

"Entrar con Google" es OpenID Connect, que está construido encima de OAuth 2.0.

## El camino
~~~
 PERSONA          TU SERVIDOR                    GOOGLE
    │ pulsa el botón   │                            │
    ├─────────────────▶│ crea state, nonce          │
    │                  │ y verificador              │
    │ ve a Google      │ (los guarda en la sesión)  │
    │◀─────────────────┤                            │
    │ elige su cuenta y acepta                      │
    ├──────────────────────────────────────────────▶│
    │ vuelve con code y state                       │
    │◀──────────────────────────────────────────────┤
    ├─────────────────▶│ ¿state es el mío?          │
    │                  │ code + verificador         │
    │                  ├───────────────────────────▶│
    │                  │ ID token                   │
    │                  │◀───────────────────────────┤
    │ sesión abierta   │ lo comprueba               │
    │◀─────────────────┤                            │
~~~

## Qué protege cada dato
| Dato | Qué evita |
| --- | --- |
| **state** | Que alguien te haga terminar un inicio de sesión que no empezaste (CSRF) |
| **nonce** | Que se reutilice un token de otro intento |
| **PKCE** (verificador y huella) | Que quien robe el código pueda usarlo |
| **client_secret** | Que otro servidor se haga pasar por el tuyo |

Créalos al azar con `secrets.token_urlsafe(32)` en Python o `crypto.randomBytes(32)` en Node. Son nuevos en cada intento y se borran al usarlos.

## Crear tus credenciales
1. Entra en la consola de Google Cloud y crea un **proyecto**.
2. Configura la **pantalla de consentimiento**: nombre de la app, correo de contacto y permisos. Con `openid`, `email` y `profile` es suficiente.
3. En credenciales, crea un **ID de cliente de OAuth** de tipo **aplicación web**.
4. Apunta los **orígenes autorizados**: tu dominio con https y, para probar, `http://localhost` y `http://localhost:3000`. El botón de Google pide los dos.
5. Apunta las **direcciones de vuelta** (`http://localhost:3000/auth/google/vuelta`).
6. Guarda el ID y el secreto en variables de entorno.

Si el botón no aparece en `localhost`, tu página tiene que enviar la cabecera `Referrer-Policy: no-referrer-when-downgrade`.

En modo de prueba, los permisos delicados (como leer el correo) solo funcionan para las personas de tu lista. Con `openid`, `email` y `profile` esa lista **no cierra la puerta**: puede entrar cualquiera con cuenta de Google. Quién usa tu app lo decides tú, en tu servidor. Los nombres de los menús cambian de vez en cuando: si no encuentras uno, busca "OAuth" en la consola.

## Cambiar el código por el token
Lo hace **tu servidor**, sin pasar por el navegador:

~~~
POST https://oauth2.googleapis.com/token

code=...            el código que acaba de llegar
client_id=...
client_secret=...
redirect_uri=...    la misma de antes
grant_type=authorization_code
code_verifier=...   el original del que mandaste la huella
~~~

## Comprobar el ID token
Es un **JWT**: tres partes separadas por puntos. Cualquiera puede leerlo, así que lo importante es comprobarlo:
1. La **firma** es de Google. Lo hace la biblioteca, con las claves públicas de Google.
2. **iss** es `https://accounts.google.com` o `accounts.google.com`.
3. **aud** es **tu** client_id.
4. **exp** no ha pasado.
5. **nonce** es el que guardaste.

Si te saltas **aud**, un token que alguien dio a otra web serviría para entrar en la tuya.

## Errores que vas a ver
| Mensaje | Causa habitual |
| --- | --- |
| `redirect_uri_mismatch` | La dirección no es idéntica: http o https, el puerto o una barra final |
| `invalid_grant` | El código ya se usó, ha caducado o el verificador no es el suyo |
| `access_denied` | La persona canceló, o pides un permiso delicado y no está en la lista de prueba |
| `invalid_client` | El ID o el secreto están mal copiados |
