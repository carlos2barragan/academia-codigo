---
id: l-wp-publicar
grupo: wordpress
min: 14
titulo: Publicar y entregar: hosting, dominio, HTTPS, copias, seguridad y SEO
resumen: Lleva tu WordPress del ordenador a internet, déjalo rápido y seguro, prepáralo para los buscadores y entrégalo a un cliente sin olvidarte de nada.
practica:
objetivos:
- Pasar un sitio local a un servidor real con su dominio y HTTPS.
- Mantenerlo con copias, actualizaciones y medidas básicas de seguridad.
- Entregar el proyecto a un cliente de forma profesional.
clave:
- Una copia que no has restaurado nunca es una esperanza, no una copia.
- Copia primero, actualiza después y revisa la web al terminar.
- Antes de lanzar, permite que los buscadores indexen el sitio.
- El dominio y el hosting van a nombre del cliente, no al tuyo.
---
## Las tres cosas que se contratan
Tu WordPress local solo lo ves tú. Para publicarlo necesitas:

| Pieza | Qué es | Comparación |
| --- | --- | --- |
| **Dominio** | El nombre: `estudio.com` | La dirección de la casa |
| **Hosting** | Un ordenador siempre encendido con tu web | El terreno |
| **Certificado** | Cifra la conexión: `https://` | Un sobre cerrado |

El dominio se paga cada año. Si no se renueva, se pierde: activa la renovación automática.

Al elegir hosting, pregunta: ¿tiene una versión de PHP con soporte?, ¿hace copias diarias?, ¿el certificado está incluido?, ¿hay un entorno de pruebas (**staging**)?, ¿contestan en tu idioma? Los requisitos actuales de WordPress están en `wordpress.org/about/requirements`, y los de Elementor, en su página de plugins.

## Conectar el dominio
Los **DNS** son la agenda de internet: dicen en qué servidor está cada nombre. Si el dominio y el hosting son de empresas distintas, apuntas uno al otro. Hay dos formas: cambiar los **servidores de nombres**, o crear un registro **A** con la dirección IP del servidor. El hosting te da los datos. El cambio puede tardar unas horas.

Ojo con el correo: si el cliente ya usa `info@estudio.com`, no borres los registros **MX**. Son los que reciben el correo.

## Del ordenador al servidor
Un WordPress son dos cosas: **archivos** (la carpeta `wp-content` tiene lo tuyo) y **base de datos**. Hay que llevar las dos. Lo más fácil es un plugin de migración:

- Instala WordPress vacío en el hosting. Casi todos tienen un botón.
- Instala el mismo plugin de migración en los dos sitios, por ejemplo **Duplicator** o **All-in-One WP Migration**. Mira en su ficha qué límites tiene la versión gratis.
- Exporta en tu PC e importa en el servidor. El plugin cambia la dirección local por la nueva.
- Entra y guarda **Ajustes > Enlaces permanentes**.
- En Elementor, busca **Herramientas** y usa **Vaciar archivos y datos** para que regenere sus estilos.

No cambies direcciones a mano en la base de datos con un buscar y reemplazar normal: algunos datos guardan la longitud del texto y se estropean.

## HTTPS
Muchos hostings ponen gratis un certificado de **Let's Encrypt**. Actívalo. Luego comprueba que las dos direcciones de **Ajustes > Generales** empiezan por `https://` y que `http://` lleva sola a la versión segura. Si el navegador avisa de **contenido mixto**, alguna imagen sigue llamándose con `http://`.

## Copias de seguridad
Lo único que te salva de casi todo. Aplica la regla **3-2-1**: tres copias, en dos sitios distintos y una fuera del servidor.

- Copia los archivos **y** la base de datos.
- Hazlo automático, cada día o cada semana según cuánto cambie el sitio. **UpdraftPlus** es un plugin conocido que las envía a la nube.
- **Restaura una** en tu sitio local, al menos una vez. Así sabes que funciona y cuánto se tarda.

## Actualizar sin miedo
Muchos sitios hackeados tenían un plugin antiguo con un fallo ya conocido. Actualizar es parte de la seguridad. El orden:

- Haz una copia.
- Prueba en el staging, si lo tienes.
- Actualiza los plugins, el tema y WordPress.
- Revisa la portada, el formulario y la compra, si la hay.

Las actualizaciones menores de WordPress se instalan solas: no las desactives.

## Seguridad básica
- Contraseñas largas y únicas, con un gestor de contraseñas.
- **Verificación en dos pasos** para los administradores, con un plugin.
- No uses `admin` como nombre de usuario.
- Borra los plugins y temas que no uses. Desactivados, su código sigue en el servidor.
- Nunca instales plugins de pago "gratis" de webs raras. Suelen traer virus.
- Limita los intentos de acceso.
- Añade esta línea a `wp-config.php` para quitar el editor de archivos del panel:

~~~
define( 'DISALLOW_FILE_EDIT', true );
~~~

El archivo `wp-config.php` guarda la contraseña de la base de datos. No lo subas nunca a un repositorio.

## Que cargue rápido
Una web lenta pierde visitas. Mide con **PageSpeed Insights**, que es gratis, y empieza por lo que más pesa:

- **Imágenes**: del tamaño al que se ven y en formato **WebP** o AVIF. Es casi siempre el mayor problema.
- **Caché**: guarda la página ya hecha para no montarla en cada visita. La pone el hosting o un plugin. Con una basta: dos plugins de caché chocan.
- **Menos plugins** y menos tipos de letra.

Si haces un cambio y no lo ves, vacía la caché antes de volverte loco.

## SEO: que te encuentren
**SEO** es ayudar a los buscadores a entender tu página. Lo básico:

- En **Ajustes > Lectura**, la casilla **Pedir a los motores de búsqueda que no indexen este sitio** tiene que estar **desmarcada** al lanzar. Olvidarla es un error clásico: la web no aparece en Google.
- Un solo **H1** y después H2 en orden.
- Un título y una descripción por página, con un plugin como **Yoast SEO** o **Rank Math**.
- **Texto alternativo** en las imágenes. También lo leen los lectores de pantalla.
- Direcciones cortas y claras.
- Da de alta el sitio en **Google Search Console** y envía el mapa del sitio. WordPress crea uno en `/wp-sitemap.xml`; si usas un plugin de SEO, mira cuál es el suyo.

Nadie puede prometer el primer puesto. Desconfía de quien lo haga, y no lo prometas tú.

## Lo legal
Si recoges datos, necesitas una **política de privacidad**. Si usas cookies de análisis o publicidad, en muchos países hay que pedir permiso **antes** de cargarlas. Las normas cambian según el país: que el cliente lo revise con un profesional.

## Lista antes de lanzar
| Reviso | Cómo |
| --- | --- |
| Formulario | Envío una prueba y compruebo que llega el correo |
| Enlaces y botones | Los pulso todos, también en el móvil |
| Página 404 | Escribo una dirección inventada |
| Textos | Sin "Lorem ipsum" ni páginas de ejemplo |
| Icono y logo | Se ven en la pestaña del navegador |
| Buscadores | La casilla de no indexar está desmarcada |
| Copias | La primera está hecha y fuera del servidor |

## Entregar a un cliente
- **A su nombre**: el dominio, el hosting y las licencias los contrata él, con su correo. Si el contrato acaba, su web sigue siendo suya.
- **Su usuario**: dale el rol **Editor** para el día a día y una cuenta de administrador aparte. No compartas la tuya.
- **Las contraseñas**, por un gestor de contraseñas. Nunca por correo o por chat.
- **Una guía corta**: un vídeo de cinco minutos con lo que hará cada semana, como publicar una noticia o cambiar una foto.
- **Un acuerdo por escrito**: qué incluye el precio, cuántas rondas de cambios y quién hace las copias y las actualizaciones después.

El **mantenimiento** mensual (copias, actualizaciones y revisión) es un servicio normal en este oficio. Ofrécelo aparte y explica qué incluye.

## Tu proyecto
Monta la landing de un negocio real de tu barrio, aunque sea de práctica, y publícala. Escribe qué problema resolvía y qué decidiste. Con eso ya tienes algo que enseñar.
