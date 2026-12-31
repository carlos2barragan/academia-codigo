---
id: l-pg-cuentas
grupo: pagos
min: 14
titulo: Google en tu web - botón, cuentas y sesión
resumen: Poner el botón de Google, comprobar el token en Express, unir cuentas sin regalar el acceso a nadie y abrir una sesión segura.
practica: pg-8, pg-9
objetivos:
- Conectar el botón de Google con tu servidor.
- Decidir si alguien entra, se registra o tiene que confirmar.
- Crear, proteger y cerrar la sesión.
clave:
- Reconoce a la persona por sub, nunca por el correo.
- Si el correo ya tiene cuenta, pide una prueba antes de unirlas.
- Después de comprobar el token, manda tu propia sesión con una cookie HttpOnly.
- Al entrar, crea una sesión nueva con regenerate.
---
## Dos formas de hacerlo
| | Botón de Google (Google Identity Services) | Enlace propio (flujo con código) |
| --- | --- | --- |
| Qué recibes | El ID token directamente | Un código que tu servidor cambia |
| Cuándo | Solo quieres saber quién es | También necesitas acceder a su calendario, Drive... |
| Trabajo | Poco | Más, aunque hay bibliotecas |

Para iniciar sesión, el botón es lo más sencillo. En la lección anterior viste el otro camino, que es el que usan por dentro bibliotecas como Passport o Auth.js.

## El front
~~~
<script src="https://accounts.google.com/gsi/client" async></script>

<div id="g_id_onload"
     data-client_id="TU_ID.apps.googleusercontent.com"
     data-callback="alEntrar"></div>
<div class="g_id_signin"></div>

<script>
  async function alEntrar({ credential }) {
    const r = await fetch('/auth/google', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ credential }),
    });
    if (r.ok) location.href = '/mi-cuenta';
    else document.querySelector('#aviso').textContent = 'No pudimos entrar. Prueba otra vez.';
  }
</script>
~~~

El client_id es público. El client_secret no aparece aquí, porque con el botón no hace falta.

Si en lugar de `data-callback` usas `data-login_uri`, Google envía el token directamente a tu servidor junto con un `g_csrf_token`. En ese caso, comprueba que el valor del cuerpo y el de la cookie son iguales.

## El back
La biblioteca `google-auth-library` comprueba la firma, el emisor, el destinatario y la caducidad:

~~~
const ticket = await cliente.verifyIdToken({ idToken, audience: MI_CLIENT_ID });
const { sub, email, email_verified, name } = ticket.getPayload();
~~~

Nunca aceptes un correo que venga suelto en el cuerpo de la petición. Solo vale lo que sale de un token comprobado.

## ¿Entra, se registra o confirma?
~~~
¿existe este google_id? ── sí ─▶ entra
        │ no
¿correo verificado? ────── no ─▶ rechaza
        │ sí
¿existe ese correo? ────── sí ─▶ pide una prueba y después une
        │ no
        ▼
   crea la cuenta
~~~

¿Por qué no unir directamente? Porque alguien pudo crear antes una cuenta con **tu** correo y **su** contraseña, sin confirmarlo. Si las unes solas, esa persona sigue pudiendo entrar. La prueba puede ser la contraseña o un enlace enviado al correo.

La tabla ayuda a que no haya duplicados:
~~~
CREATE TABLE usuarios (
  id         INTEGER PRIMARY KEY,
  correo     TEXT NOT NULL UNIQUE,
  nombre     TEXT,
  google_id  TEXT UNIQUE,      -- el sub de Google; vacío si entra con contraseña
  clave_hash TEXT              -- vacío si solo entra con Google
);
~~~

Guarda los correos siempre en minúsculas para que UNIQUE funcione como esperas.

## Tu sesión
El token de Google sirve para el momento de entrar. Después, usa **tu** cookie:

| Opción | Para qué |
| --- | --- |
| `httpOnly` | JavaScript no puede leerla: un script colado no se la lleva |
| `secure` | Solo viaja por HTTPS |
| `sameSite: 'lax'` | No se envía en peticiones POST que vengan de otra web |
| `maxAge` | Caduca |

Al entrar, `req.session.regenerate` cambia el número de sesión. Así evitas la **fijación de sesión**: que alguien te haya colado un número que ya conoce.

En las pruebas, express-session guarda las sesiones en memoria. En producción usa Redis o tu base de datos: la memoria se vacía al reiniciar y no se comparte entre servidores.

## Cerrar sesión y borrar la cuenta
- **Cerrar sesión**: `req.session.destroy` y borrar la cookie. No cierra la sesión de Google, y es lo normal.
- **Desconectar Google**: comprueba antes que la persona tenga otra forma de entrar.
- **Borrar la cuenta**: pide confirmación y elimina sus datos.

## Más de un proveedor
Si añades GitHub o Apple, saca el identificador a otra tabla: `identidades(usuario_id, proveedor, proveedor_id)`, con la pareja proveedor y proveedor_id única. Una persona puede tener varias.

## Para seguir
- [Autenticación: sesiones, JWT y OAuth 2.0](#/leccion/l-ruta-049)
- [OpenAPI, cookies y tokens](#/leccion/l-app-acceso)
