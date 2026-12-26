---
id: l-wp-piezas
grupo: wordpress
min: 14
titulo: WordPress desde cero: instalarlo en tu PC y conocer sus piezas
resumen: Qué es WordPress, cómo montarlo gratis en tu ordenador con Local o con Docker, y para qué sirven los temas, plugins, páginas, entradas, menús, roles y enlaces permanentes.
practica: wp-1
objetivos:
- Tener un WordPress funcionando en tu ordenador, sin pagar nada.
- Saber qué pieza necesitas y en qué menú está.
- Dejar bien los ajustes que se hacen una sola vez.
clave:
- El tema decide cómo se ve el sitio; los plugins, lo que sabe hacer.
- Una página es fija; una entrada es una noticia con fecha y categoría.
- Practica siempre en tu ordenador, no en la web de un cliente.
- Cada persona recibe el rol más pequeño que le permita trabajar.
---
## Qué es WordPress
Una web normal son archivos que alguien escribe a mano. **WordPress** es un programa que los crea por ti: escribes en un panel, pulsas un botón y la página aparece. A este tipo de programa se le llama **CMS**, un gestor de contenidos.

Está hecho en **PHP**, un lenguaje que se ejecuta en el servidor, y guarda los textos en una **base de datos** (MySQL o MariaDB). Es gratis y su código es abierto.

~~~
Visita pide /contacto
      |
      v
WordPress (PHP)  <---->  Base de datos: textos, usuarios, ajustes
      |
      v
Tema: le da forma  --->  HTML que ve la visita
~~~

Hay dos sitios con nombres parecidos. **wordpress.org** es donde se descarga el programa para instalarlo donde quieras. **WordPress.com** es una empresa que te lo da ya instalado, con sus planes. Aquí usamos el programa libre.

## Instalarlo en tu PC con Local
**Local** (también llamado LocalWP) es una aplicación gratis que monta todo lo necesario. Es el camino más fácil. Su pantalla está en inglés:

- Descárgala de **localwp.com** e instálala.
- Pulsa el botón de crear un sitio nuevo (**Create a new site**).
- Ponle nombre, por ejemplo `estudio`. La dirección será algo como `estudio.local`.
- Deja el entorno recomendado (**Preferred**).
- Escribe un usuario, una contraseña y un correo. Apúntalos: son los del panel.
- Al terminar, pulsa **WP Admin** para entrar en el panel, o **Open site** para ver la web.

Si el panel sale en inglés, ve a **Settings > General**, busca **Site Language**, elige **Español** y guarda.

## La otra forma: Docker
Si ya hiciste la ruta de Docker, puedes levantarlo con un archivo `compose.yaml`:

~~~
services:
  wordpress:
    image: wordpress
    ports:
      - "8080:80"
    environment:
      WORDPRESS_DB_HOST: db
      WORDPRESS_DB_USER: alumno
      WORDPRESS_DB_PASSWORD: solo-para-practicar
      WORDPRESS_DB_NAME: practica
    volumes:
      - wordpress:/var/www/html

  db:
    image: mysql:8.0
    environment:
      MYSQL_DATABASE: practica
      MYSQL_USER: alumno
      MYSQL_PASSWORD: solo-para-practicar
      MYSQL_RANDOM_ROOT_PASSWORD: "1"
    volumes:
      - db:/var/lib/mysql

volumes:
  wordpress:
  db:
~~~

Ejecuta `docker compose up -d` en esa carpeta y abre `http://localhost:8080`. La primera vez tarda un poco: si ves un error de base de datos, espera unos segundos y recarga. Los **volúmenes** guardan tus archivos y tus textos aunque pares los contenedores.

## Un paseo por el Escritorio
El panel se llama **Escritorio** y está en `tu-sitio/wp-admin`. El menú de la izquierda es tu mapa:

| Menú | Qué hay | Ejemplo |
| --- | --- | --- |
| **Entradas** | Noticias con fecha, categorías y etiquetas. | "Abrimos en agosto" |
| **Medios** | Fotos, vídeos y PDF que se reutilizan. | El logo |
| **Páginas** | Contenido fijo. | "Contacto" |
| **Apariencia** | Temas, y con temas clásicos, menús y Personalizar. | Cambiar de tema |
| **Plugins** | Funciones añadidas. | Un formulario |
| **Usuarios** | Personas y roles. | Dar acceso a Marta |
| **Herramientas** | Importar, exportar y Salud del sitio. | Revisar problemas |
| **Ajustes** | Configuración general. | Enlaces permanentes |

## Tema y plugin
El **tema** es la ropa del sitio. Se cambia en **Apariencia > Temas > Añadir tema**. Solo hay uno activo. Al cambiarlo, tus textos no se pierden.

Hay dos familias. Los **temas de bloques** se editan en **Apariencia > Editor**. Los **temas clásicos** usan **Apariencia > Personalizar** y **Apariencia > Menús**. El tema que usaremos con Elementor, **Hello Elementor**, es clásico. Si en tu panel no ves Personalizar, seguramente tienes activo un tema de bloques.

Un **plugin** añade una función: formularios, reservas, tienda. Se instala en **Plugins > Añadir plugin**: buscas, pulsas **Instalar ahora** y después **Activar**. Antes de instalar uno, mira tres cosas:

- Cuándo se actualizó por última vez.
- Si está probado con tu versión de WordPress.
- Sus instalaciones activas y sus valoraciones.

Cada plugin es código de otra persona dentro de tu web. Instala pocos y borra los que no uses.

## Página o entrada
Es la duda más común. Una **página** es fija: "Quiénes somos", "Precios". Una **entrada** es una noticia: tiene fecha, categoría y etiquetas, y las nuevas salen primero en el blog.

El truco: pregunta "¿de qué día es?". Si la pregunta tiene sentido, es una entrada.

## Menús
Un **menú** es la lista de enlaces que suele verse en la cabecera. Con Hello Elementor:

- Entra en **Apariencia > Menús** y crea uno.
- Añade las páginas y arrástralas para ordenarlas.
- Elige en qué lugar del tema se muestra y guarda.

## Roles: quién puede hacer qué
| Rol | Qué puede hacer |
| --- | --- |
| **Administrador** | Todo: temas, plugins, usuarios y ajustes. |
| **Editor** | Publicar y cambiar los contenidos de todos. |
| **Autor** | Publicar y cambiar solo sus entradas. |
| **Colaborador** | Escribir borradores. Otra persona los publica. |
| **Suscriptor** | Leer y tener un perfil. |

En el trabajo se aplica el **mínimo privilegio**: cada persona recibe solo lo que necesita. Si a alguien le roban la contraseña, el daño es menor.

## Ajustes que se hacen una vez
- **Ajustes > Enlaces permanentes**: elige **Nombre de la entrada**. Las direcciones serán `/contacto` y no `/?p=12`. El **enlace permanente** es la dirección fija de un contenido. Decídelo al principio: cambiarlo después rompe enlaces.
- **Ajustes > Lectura**: en **Tu página de inicio muestra**, elige **Una página estática** y selecciona tu portada.
- **Ajustes > Generales**: título del sitio, idioma y zona horaria.
- Borra la entrada y la página de ejemplo.

## Pruébalo ahora
Crea dos páginas, "Inicio" y "Contacto", y una entrada. Pon "Inicio" como portada y monta un menú con las dos páginas. Si lo consigues sin mirar esta lección, ya conoces las piezas. Practícalo con el reto.
