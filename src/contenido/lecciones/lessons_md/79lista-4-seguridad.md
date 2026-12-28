---
id: l-app-seguridad
grupo: lista
min: 60
titulo: HTTPS, CORS, CSP y bcrypt
resumen: Cuatro defensas que se confunden a menudo. Qué protege cada una, qué no, y cómo guardar contraseñas bien.
practica:
objetivos:
- Explicar qué protege HTTPS.
- Configurar CORS y CSP sin abrir de más.
- Guardar y comprobar contraseñas con bcrypt.
clave:
- CORS solo lo aplican los navegadores y no sustituye a la autorización.
- CSP es la segunda capa contra un XSS. La primera es escapar los datos.
- Las contraseñas se guardan con un hash lento y con sal. MD5 y SHA solos no sirven para eso.
---
Practica solo con tu propio código y en tu equipo.

## Qué protege cada una
| Defensa | Protege de | No protege de |
|---|---|---|
| HTTPS | Quien escucha o altera la red | Fallos dentro de tu aplicación |
| CORS | Otra web que quiera leer tus respuestas | Programas como `curl` |
| CSP | Código ajeno ejecutándose en tu página | Datos mal validados en el servidor |
| bcrypt | Que se lean las claves si roban la base | Claves fáciles de adivinar |

## Cifrar no es hacer un hash
Lo cifrado se recupera con una llave. Un hash no tiene vuelta atrás: para comprobar una clave, se repite el cálculo y se compara. Por eso una web seria no puede enviarte tu contraseña antigua, solo dejarte crear otra.

## Dos detalles de bcrypt
- Solo tiene en cuenta los primeros 72 bytes. BusTicket rechaza claves más largas en lugar de cortarlas sin avisar.
- El coste 12 significa 2¹² repeticiones. Súbelo cuando los equipos sean más rápidos.

## Pregunta de entrevista
**¿Por qué no guardarías contraseñas con SHA-256?**

Porque es muy rápido, y eso favorece a quien prueba claves en masa. Usaría bcrypt o Argon2id, que son lentos a propósito y llevan una sal distinta por usuario. Además, limitaría los intentos de entrada.

## Para repasar
- [OWASP Top 10](#/leccion/l-ruta-087)
- [Criptografía aplicada](#/leccion/l-ruta-088)
- [Sesiones y CORS](#/leccion/l-ruta-089)
- [Redes, TLS y proxies](#/leccion/l-ruta-083)
