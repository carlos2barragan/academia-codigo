---
id: l-seg-lista
grupo: seguro
min: 10
titulo: La lista de seguridad para todo lo que hagas
resumen: Una revisión corta para cualquier proyecto, y lo que hay que añadir si es una web, una API, una app, un script, una IA o si cobra dinero.
objetivos:
- Revisar cualquier proyecto en diez minutos.
- Saber qué añadir según lo que construyes.
- Probar tu propio programa con mala intención.
clave:
- Pasa la lista antes de entregar, no después de un susto.
- Cada punto se comprueba haciendo algo, no recordándolo.
- Si la app está en internet, arregla el fallo antes o apágala. No publiques un fallo que se pueda usar hoy.
---
## Para todo
1. No hay claves en el código ni en el historial de Git. `.env` está en `.gitignore`.
2. Todo lo que entra se comprueba: tipo, tamaño y formato.
3. Los errores no enseñan rutas, consultas ni código.
4. Las librerías están al día y has pasado `npm audit` o `pip-audit`.
5. Sé qué datos guardo, para qué, y cómo se borran.
6. Hay una copia de lo importante y la he restaurado una vez.

## Si es una web
- Se escapa el texto que escriben otras personas.
- Hay HTTPS, y cookies con `HttpOnly`, `Secure` y `SameSite`.
- Hay cabecera Content-Security-Policy, aunque sea sencilla.
- Los formularios que cambian algo llevan protección **CSRF**: que otra web no pueda enviarlos usando tu sesión abierta.
- Las comprobaciones importantes están en el servidor.

## Si es una API
- Cada ruta comprueba quién eres **y** si ese dato es tuyo.
- Hay límite de peticiones y tamaño máximo.
- Solo se devuelven los campos necesarios.
- Las consultas usan parámetros.
- CORS permite solo tus dominios.

## Si es una app de móvil
- No lleva claves secretas dentro.
- La sesión se guarda en el almacén seguro del sistema.
- Pide solo los permisos que usa.
- El servidor no se fía de nada que diga la app.

## Si es un script o un programa de terminal
- Los nombres de archivo que recibe no salen de su carpeta.
- No construye comandos pegando textos.
- Pide confirmación antes de borrar.
- Funciona sin permisos de administrador.

## Si usa IA
- Lo que lee de fuera se trata como datos.
- Las herramientas tienen permisos mínimos y las peligrosas piden aprobación.
- Hay tope de pasos y de gasto.
- No se mandan datos personales sin necesidad.
- La respuesta se valida antes de usarla.

## Si cobra dinero
- El precio lo calcula el servidor.
- El pago se confirma con el aviso **firmado** de la pasarela, no con la página de "gracias".
- Un aviso repetido no se aplica dos veces.
- La tarjeta nunca pasa por tu servidor.

## Si está en la nube
- El segundo factor está activado y no usas la cuenta principal para el día a día.
- La base de datos y el almacenamiento son privados.
- Hay una alerta de gasto.
- Has borrado lo que ya no usas.

## Ataca tu propio proyecto
Diez minutos, solo en lo tuyo:

| Prueba | Tiene que pasar |
| --- | --- |
| Abre una dirección privada sin entrar | Te pide entrar |
| Cambia el número de la dirección por el de otra cuenta | No lo ves |
| Escribe `<b>hola</b>` en un campo | Se ve tal cual, sin negrita |
| Escribe `' OR '1'='1` en el buscador | Lo busca como texto |
| Pide el archivo `../../.env` | Error, sin contenido |
| Añade `"rol": "admin"` a la petición | Se ignora |
| Falla la contraseña diez veces | Te hace esperar |
| Provoca un error | Mensaje corto, sin detalles |

Lo que encuentres, conviértelo en una **prueba automática**. Así no vuelve.

## Escríbelo en tu README
Un apartado corto dice mucho de ti en una entrevista:

~~~
## Seguridad
- Claves en variables de entorno; .env.example sin valores reales.
- Entradas validadas en el servidor y consultas con parámetros.
- Límite: es un proyecto de práctica, sin segundo factor.
~~~

Cuenta los límites generales, no un fallo abierto: el README también lo lee quien ataca.
