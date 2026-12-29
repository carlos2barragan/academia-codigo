---
id: l-app-acceso
grupo: lista
min: 50
titulo: OpenAPI, cookies y tokens
resumen: Documenta tu API, elige entre cookie y token con criterio y distingue un 401 de un 403.
practica:
objetivos:
- Generar y completar un documento OpenAPI.
- Elegir cómo autenticar una web, una app móvil y un servidor.
- Proteger una ruta con un rol.
clave:
- Para una web, una cookie HttpOnly; para una app móvil u otro servidor, un token.
- Un JWT va firmado, no cifrado. Cualquiera puede leerlo.
- 401 es no sé quién eres y 403 es no tienes permiso.
---
Autenticar es comprobar quién eres. Autorizar es decidir qué puedes hacer.

## Cuándo usar cada una
| Situación | Opción habitual | Por qué |
|---|---|---|
| Web con su propia API | Cookie de sesión HttpOnly | El navegador la gestiona y JavaScript no la ve |
| App móvil | Token de acceso corto y otro de renovación | Se guardan en el almacén seguro del teléfono |
| Un servidor con otro | OAuth 2.0 con credenciales de cliente | No hay ninguna persona delante |
| "Entrar con Google" | OpenID Connect | Añade la identidad a OAuth 2.0 |

## OAuth 2.0 en una frase
Una app recibe permiso limitado para actuar en tu nombre sin conocer tu contraseña. Hoy, para webs y móviles, se usa el flujo de código de autorización con PKCE.

## Pregunta de entrevista
**¿Dónde guardarías la sesión de una aplicación web?**

En una cookie `HttpOnly`, `Secure` y `SameSite`. En `localStorage`, un XSS podría leer el token. Como la cookie viaja sola, también pienso en CSRF: `SameSite` ayuda y, si hace falta, añado un token antifalsificación.

## Para repasar
- [Autenticación: sesiones, JWT y OAuth 2.0](#/leccion/l-ruta-049)
- [Autorización: RBAC y ABAC](#/leccion/l-ruta-050)
- [Versionado y documentación con OpenAPI](#/leccion/l-ruta-057)
