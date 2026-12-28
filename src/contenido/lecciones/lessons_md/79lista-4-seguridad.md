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
- Reconocer qué pide la Ley 1581 cuando guardas datos personales.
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

## Ley 1581: los datos de tus usuarios en Colombia
El correo de `Usuarios` y el nombre de `Tiquetes` son datos personales. La Ley 1581 de 2012 regula cómo se tratan. Quien decide para qué se usan es el **responsable**; quien los procesa por encargo suyo, como un servicio de alojamiento, suele ser el **encargado**.

| La norma pide | En BusTicket |
|---|---|
| Autorización previa, expresa e informada (Ley, arts. 4 y 9). El silencio no vale (Decreto 1377, art. 7) | Una casilla sin marcar en el registro, con la finalidad y un enlace a la política |
| Conservar prueba de esa autorización (Ley, art. 17) | Guardar la fecha y la versión del texto aceptado |
| Recoger solo lo necesario para la finalidad (Decreto 1377, art. 4) | Pedir nombre y correo, no la fecha de nacimiento "por si acaso" |
| Medidas de seguridad y acceso restringido (Ley, art. 4) | HTTPS, bcrypt, roles y registros sin datos personales |
| Responder consultas en 10 días hábiles y reclamos en 15; la ley admite prórrogas cortas (arts. 14 y 15) | Un canal de contacto y una forma de exportar, corregir y borrar una cuenta |
| Avisar a la autoridad si se vulnera la seguridad y hay riesgo para los datos (Ley, art. 17) | Saber qué pasó, a quién afecta y quién debe avisar |

La autoridad es la Superintendencia de Industria y Comercio (SIC). Las multas pueden llegar a 2.000 salarios mínimos mensuales (art. 23).

bcrypt no resuelve esto por sí solo: protege la clave, pero no te da permiso para usar el correo. Y si el servidor está en otro país, revisa antes las reglas de envío internacional (Ley, art. 26, y Decreto 1377, arts. 24 y 25).

BusTicket todavía **no cumple** esta tabla: le faltan la autorización, la política y la forma de borrar una cuenta. Por eso la demostración se usa solo con correos inventados.

Fuentes: texto de la Ley 1581 de 2012 y del Decreto 1377 de 2013, hoy compilado en el Decreto 1074 de 2015, en `alcaldiabogota.gov.co/sisjur` y `normograma.mintic.gov.co`. Consultado el 28 de diciembre de 2026. Esto es una introducción para programadores, no asesoría legal: antes de abrir un servicio real, consulta la versión vigente en `sic.gov.co`.

## Pregunta de entrevista
**¿Por qué no guardarías contraseñas con SHA-256?**

Porque es muy rápido, y eso favorece a quien prueba claves en masa. Usaría bcrypt o Argon2id, que son lentos a propósito y llevan una sal distinta por usuario. Además, limitaría los intentos de entrada.

## Para repasar
- [OWASP Top 10](#/leccion/l-ruta-087)
- [Criptografía aplicada](#/leccion/l-ruta-088)
- [Sesiones y CORS](#/leccion/l-ruta-089)
- [Redes, TLS y proxies](#/leccion/l-ruta-083)
