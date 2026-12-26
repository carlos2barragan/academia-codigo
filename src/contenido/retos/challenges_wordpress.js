// WordPress y Elementor: las piezas de un sitio, planear y ajustar una landing, y el salto a tu propio código (PHP y CSS).
// Se corrigen por rúbrica: no hace falta tener WordPress ni PHP instalados para practicar.
// Los nombres de los menús son los de WordPress y Elementor en español.

const track = {
  id: 'wp', part: 5, name: 'WordPress y Elementor', lang: 'php', color: '#38BDF8',
  blurb: 'Monta una web con WordPress, diseña landings con Elementor y programa tu tema, tu plugin y tu widget.',
  levels: { 1: 'Primeros pasos', 2: 'Diseñar con Elementor', 3: 'Tu propio código', 4: 'Plugin y widget' },
};

// wp-1: la respuesta va al final de la línea con ese número (se puede borrar la pregunta y dejar "1. respuesta").
const respuesta = (n, palabra) => new RegExp(`^\\s*${n}\\s*[.):-]\\s*(?:[^\\n]*:)?\\s*(?:(?:el|la|un|una)\\s+)?${palabra}\\s*\\.?\\s*$`, 'im');

// wp-2: un widget dentro (con sangría) del contenedor indicado y antes del siguiente contenedor.
const LINEAS = '(?:(?![ \\t]*Contenedor:).*\\r?\\n)*?';
const dentro = (contenedor, widget, veces = 1) => new RegExp(`^[ \\t]*Contenedor:[ \\t]*${contenedor}[ \\t]*\\r?\\n(?:${LINEAS}[ \\t]+(?:- )?${widget}.*(?:\\r?\\n|$)){${veces}}`, 'im');

// wp-4: una regla dentro de un @media con ese ancho máximo.
const enMedia = (ancho, regla) => new RegExp(`@media[^{]*\\(\\s*(?:max-width\\s*:\\s*${ancho}px|width\\s*<=\\s*${ancho}px)\\s*\\)\\s*\\{(?:[^{}]*\\{[^{}]*\\})*?[^{}]*${regla}`, 'i');

const challenges = [
  // ───── Primeros pasos ─────
  {
    id: 'wp-1', track: 'wp', level: 1, lang: 'texto', title: 'Las piezas de WordPress',
    brief: `Una clienta te cuenta lo que quiere hacer en su web. Decide **qué pieza de WordPress** corresponde a cada frase y escríbela al final de la línea, después de los dos puntos.

Usa cada una de estas palabras **una sola vez**:

- tema
- plugin
- página
- entrada
- menú
- rol
- enlace permanente

No cambies los números. Ejemplo de cómo se escribe: 1. Lo que sea: palabra`,
    starter: `1. Cambiar el diseño de todo el sitio (cabecera, letras y pie):
2. Añadir una función que WordPress no trae, como un formulario de contacto:
3. Publicar "Quiénes somos", un contenido fijo que no depende de la fecha:
4. Publicar en el blog una noticia con fecha y categoría:
5. Elegir los enlaces que aparecen en la cabecera, como Inicio y Contacto:
6. Dejar que Marta escriba noticias, pero que no pueda instalar nada:
7. La dirección fija de un contenido, como misitio.com/quienes-somos:
`,
    solution: `1. Cambiar el diseño de todo el sitio (cabecera, letras y pie): tema
2. Añadir una función que WordPress no trae, como un formulario de contacto: plugin
3. Publicar "Quiénes somos", un contenido fijo que no depende de la fecha: página
4. Publicar en el blog una noticia con fecha y categoría: entrada
5. Elegir los enlaces que aparecen en la cabecera, como Inicio y Contacto: menú
6. Dejar que Marta escriba noticias, pero que no pueda instalar nada: rol
7. La dirección fija de un contenido, como misitio.com/quienes-somos: enlace permanente
`,
    checks: [
      [respuesta(1, 'tema'), 'El diseño de todo el sitio', 'Es la "ropa" del sitio. Se cambia en Apariencia.'],
      [respuesta(2, 'plugin'), 'Una función nueva', 'Es una pieza que se instala para que WordPress haga algo más.'],
      [respuesta(3, 'p[áa]gina'), 'Un contenido fijo', 'No lleva fecha ni categoría.'],
      [respuesta(4, 'entrada'), 'Una noticia del blog', 'Lleva fecha y categoría, y las nuevas salen primero.'],
      [respuesta(5, 'men[úu]'), 'Los enlaces de la cabecera', 'Es una lista ordenada de enlaces.'],
      [respuesta(6, 'rol'), 'Lo que cada persona puede hacer', 'Es el conjunto de permisos de un usuario.'],
      [respuesta(7, 'enlace\\s+permanente'), 'La dirección fija', 'Son dos palabras. Su formato se elige en Ajustes.'],
    ],
    hints: [
      'Pregúntate primero: ¿hablan de cómo se ve, de lo que hace, de un contenido o de una persona?',
      'Página y entrada se parecen. Si tiene sentido preguntar "¿de qué día es?", es una entrada.',
      'El tema cambia el aspecto y el plugin añade funciones. El rol dice qué puede hacer cada persona.',
    ],
    learn: ['Tema y plugin', 'Página y entrada', 'Menús y enlaces permanentes', 'Roles de usuario'],
    search: ['wordpress.org/documentation/article/roles-and-capabilities', 'wordpress.org/documentation/article/customize-permalinks'],
    aprende: {
      idea: `**WordPress** es un programa para crear y administrar sitios web sin escribir cada página a mano. A eso se le llama **CMS**, un gestor de contenidos.

Un sitio se arma con piezas y cada una tiene su trabajo: el **tema** se ocupa del aspecto, los **plugins** añaden funciones, las **páginas** y las **entradas** guardan el contenido y los **roles** reparten los permisos.

Antes de tocar nada, pregúntate qué pieza necesitas. Así sabes a qué menú ir.`,
      ejemplo: {
        titulo: 'La web de una panadería',
        codigo: `La carta de panes, siempre igual ......... página
"Hoy estrenamos el pan de nuez" ......... entrada
La foto del horno, para usarla varias veces ... medios
Reservar un roscón con calendario ....... plugin`,
        pasos: [
          'La carta no depende de la fecha: es una página.',
          'El estreno es una noticia de un día concreto: es una entrada.',
          'Las fotos, los vídeos y los PDF se guardan en Medios y se reutilizan.',
          'WordPress no trae reservas. Hay que instalar un plugin que las añada.',
        ],
      },
    },
  },
  {
    id: 'wp-2', track: 'wp', level: 1, lang: 'texto', title: 'Planea una landing como un árbol',
    brief: `Antes de abrir Elementor, escribe el **esquema** de la landing de un estudio de yoga. Cada **contenedor** va en su línea, sin espacios delante. Debajo, con **2 espacios** delante, van sus widgets.

Escribe estos cinco contenedores, **en este orden**:

- **Contenedor: hero** → un **Encabezado H1:** con el título que quieras y un **Botón:** con el texto **Reserva tu clase**
- **Contenedor: beneficios** → tres líneas **Caja de icono:** cada una con su beneficio
- **Contenedor: testimonios** → al menos una **Recomendación:** con la frase de un alumno
- **Contenedor: formulario** → un **Shortcode:** con el texto **[formulario-clase]**
- **Contenedor: pie** → un **Iconos sociales:** con el nombre de una red

Cada widget se escribe así: nombre, dos puntos y su contenido. No metas contenedores dentro de otros.`,
    starter: `Contenedor: hero
  Encabezado H1:
`,
    solution: `Contenedor: hero
  Encabezado H1: Empieza el día en calma
  Botón: Reserva tu clase
Contenedor: beneficios
  Caja de icono: Grupos de 8 personas
  Caja de icono: Horario de mañana y tarde
  Caja de icono: Profesores titulados
Contenedor: testimonios
  Recomendación: "Duermo mejor desde la primera semana", Ana
Contenedor: formulario
  Shortcode: [formulario-clase]
Contenedor: pie
  Iconos sociales: Instagram
`,
    checks: [
      [/^Contenedor:[ \t]*hero\b[\s\S]*^Contenedor:[ \t]*beneficios\b[\s\S]*^Contenedor:[ \t]*testimonios\b[\s\S]*^Contenedor:[ \t]*formulario\b[\s\S]*^Contenedor:[ \t]*pie\b/im, 'Los cinco contenedores, en orden', 'hero, beneficios, testimonios, formulario y pie. Cada uno al principio de su línea.', 2],
      [dentro('hero', 'Encabezado H1:[ \\t]*\\S'), 'El hero tiene su título', 'Dentro de hero, con 2 espacios delante: Encabezado H1: tu título', 2],
      [dentro('hero', 'Bot[óo]n:[ \\t]*["“]?Reserva tu clase'), 'El hero tiene el botón', 'Una línea Botón: con el texto Reserva tu clase.'],
      [dentro('beneficios', 'Caja de icono:[ \\t]*\\S', 3), 'Tres beneficios', 'Tres líneas Caja de icono: dentro de beneficios, cada una con su texto.', 2],
      [dentro('testimonios', 'Recomendaci[óo]n:[ \\t]*\\S'), 'Un testimonio', 'Una línea Recomendación: con la frase de un alumno.'],
      [dentro('formulario', 'Shortcode:[ \\t]*\\[formulario-clase\\]'), 'El formulario', 'Shortcode: [formulario-clase], con los corchetes.'],
      [dentro('pie', 'Iconos sociales:[ \\t]*\\S'), 'El pie', 'Una línea Iconos sociales: con el nombre de una red.'],
    ],
    hints: [
      'Piensa en cajas: cada contenedor es una franja de la página y los widgets van dentro. La sangría dice qué está dentro de qué.',
      'Escribe primero los cinco contenedores. Después vuelve arriba y rellena cada uno.',
      'La forma de cada pareja es: "Contenedor: nombre" y, debajo, dos espacios y "Widget: contenido".',
    ],
    learn: ['Contenedor y widget', 'Partes de una landing', 'Un solo H1', 'Llamada a la acción'],
    search: ['elementor.com/help/build-first-page-containers', 'elementor.com/help/container-layout-tab-settings'],
    aprende: {
      idea: `Una **landing** es una página con un solo objetivo: que la persona reserve, compre o escriba.

**Elementor** es un plugin para diseñar páginas arrastrando piezas. Un **contenedor** es una caja que ordena lo que lleva dentro. Un **widget** es una pieza con contenido: un título, un botón, una imagen.

Todo junto forma un **árbol**: contenedores y, dentro de ellos, widgets. Es lo mismo que verás en el panel **Estructura** de Elementor. Si lo escribes antes, montar la página es solo copiar el plan.`,
      ejemplo: {
        titulo: 'La landing de una clínica veterinaria',
        codigo: `Contenedor: urgencias
  Encabezado H2: Abrimos de noche
  Editor de texto: Llama y te esperamos en la puerta.
Contenedor: equipo
  Imagen: foto del equipo
  Imagen: foto de la sala`,
        pasos: [
          'Cada contenedor es una franja de la página, de arriba abajo.',
          'Los 2 espacios dicen que el widget está dentro del contenedor de encima.',
          'Detrás del nombre del widget va lo que se verá en la página.',
          'Los H2 son los títulos de cada franja. El H1 es el título principal y solo hay uno.',
        ],
      },
    },
  },

  // ───── Diseñar con Elementor ─────
  {
    id: 'wp-3', track: 'wp', level: 2, lang: 'css', title: 'Una tarjeta reutilizable',
    brief: `En la landing hay tres contenedores con la clase **tarjeta-plan** y tres botones con la clase **btn-plan** (se escriben en Avanzado, en el campo Clases CSS). Escribe el CSS **una vez** para que sirva en todos:

- En **:root**, crea la variable **--radio-marca** con el valor **16px**
- **.tarjeta-plan** usa esa variable en **border-radius** y tiene un **border-top** de **4px solid** con el color global principal de Elementor: **var(--e-global-color-primary)**
- **.tarjeta-plan** tiene una **transition** de **transform** que dura **0.2s**
- Al pasar el ratón (**:hover**), la tarjeta sube: **transform: translateY(-4px)**
- El enlace del botón, **.btn-plan .elementor-button**, usa la misma variable en **border-radius**`,
    starter: `/* Las piezas que se repiten: un solo sitio para cambiarlas */
.tarjeta-plan {

}
`,
    solution: `:root {
  --radio-marca: 16px;
}

.tarjeta-plan {
  border-radius: var(--radio-marca);
  border-top: 4px solid var(--e-global-color-primary);
  transition: transform 0.2s;
}

.tarjeta-plan:hover {
  transform: translateY(-4px);
}

.btn-plan .elementor-button {
  border-radius: var(--radio-marca);
}
`,
    checks: [
      [/:root\s*\{[^}]*--radio-marca\s*:\s*16px/, 'La variable de la marca', 'Dentro de :root { } escribe --radio-marca: 16px;', 2],
      [/\.tarjeta-plan\s*(?:,[^{}]*)?\{[^}]*border-radius\s*:\s*var\(\s*--radio-marca\s*(?:,[^)]*)?\)/, 'La tarjeta usa la variable', 'border-radius con var() y el nombre de la variable dentro.', 2],
      [/\.tarjeta-plan\s*\{[^}]*border-top\s*:(?=[^;}]*\b4px\b)(?=[^;}]*\bsolid\b)[^;}]*var\(\s*--e-global-color-primary\s*(?:,[^)]*)?\)/, 'El borde usa el color global', 'border-top: grosor, estilo y var(--e-global-color-primary).', 2],
      [/\.tarjeta-plan\s*\{[^}]*transition\s*:(?=[^;}]*(?:(?<!\d)0?\.2s|\b200ms))[^;}]*\btransform\b/, 'El cambio es suave', 'transition: qué cambia y cuánto tarda.'],
      [/\.tarjeta-plan:hover\s*(?:,[^{}]*)?\{[^}]*transform\s*:\s*translateY\(\s*-4px\s*\)/i, 'La tarjeta sube al pasar el ratón', 'Otra regla: .tarjeta-plan:hover, sin espacio antes de los dos puntos.', 2],
      [/\.btn-plan\s+(?:a)?\.elementor-button\s*\{[^}]*border-radius\s*:\s*var\(\s*--radio-marca\s*(?:,[^)]*)?\)|\.btn-plan\s+(?:a)?\.elementor-button\s*,[^{}]*\{[^}]*border-radius\s*:\s*var\(\s*--radio-marca\s*\)/, 'El botón comparte la variable', 'El selector lleva un espacio: .btn-plan .elementor-button', 2],
    ],
    hints: [
      'Una clase se escribe con punto. Lo que se repite, como el radio de las esquinas, se guarda en una variable y se lee con var(...).',
      'Son cuatro reglas: :root, la tarjeta, la tarjeta con :hover y el botón.',
      'La clase del widget está en la caja de fuera. El enlace que se ve como botón está dentro y se llama .elementor-button: por eso el selector tiene dos partes.',
    ],
    learn: ['Clases CSS en Elementor', 'Variables CSS', 'Colores globales', ':hover y transition'],
    search: ['elementor.com/help/custom-css-pro', 'elementor.com/help/css-selectors-in-elementor', 'developer.mozilla.org/es/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties'],
    aprende: {
      idea: `Si copias el mismo estilo en diez tarjetas, para cambiarlo tendrás que tocar las diez. La solución es una **clase**: un nombre que pones en cada tarjeta y un solo CSS para todas.

Una **variable CSS** guarda un valor con nombre: --sombra-suave: .... Se lee con **var(--sombra-suave)**. Elementor crea variables con tus colores globales. La del color principal es --e-global-color-primary.

Este CSS se pega en **Apariencia > Personalizar > CSS adicional**, que es gratis. El campo **CSS personalizado** de cada elemento es de Elementor Pro. Allí la palabra **selector** significa "este elemento".`,
      ejemplo: {
        titulo: 'Avisos con el mismo aspecto',
        codigo: `:root {
  --espacio-aviso: 24px;
}

.aviso {
  background-color: var(--e-global-color-accent);
  margin-top: var(--espacio-aviso);
}

.aviso .elementor-heading-title {
  margin-bottom: var(--espacio-aviso);
}`,
        pasos: [
          ':root es la página entera. Una variable creada ahí se puede usar en todas partes.',
          '.aviso vale para todos los elementos que lleven la clase aviso.',
          '.aviso .elementor-heading-title es el título que está dentro de un aviso.',
          'Si mañana cambias 24px por 32px, cambian los dos espacios a la vez.',
        ],
      },
    },
  },
  {
    id: 'wp-4', track: 'wp', level: 2, lang: 'css', title: 'Que se vea bien en el móvil',
    brief: `El título del hero es enorme en el teléfono. El widget tiene la clase **titular-hero** y el texto está dentro, en **.elementor-heading-title**. Escribe el CSS con los **puntos de ruptura** que trae Elementor:

- Siempre: **.titular-hero .elementor-heading-title** con **font-size: 56px**
- Tableta (**max-width: 1024px**): el mismo selector con **40px**
- Móvil (**max-width: 767px**): el mismo selector con **28px**
- En el móvil, además, la imagen con la clase **adorno** se oculta: **display: none**

Pon primero la tableta y después el móvil. El orden importa.`,
    starter: `.titular-hero .elementor-heading-title {

}
`,
    solution: `.titular-hero .elementor-heading-title {
  font-size: 56px;
}

@media (max-width: 1024px) {
  .titular-hero .elementor-heading-title {
    font-size: 40px;
  }
}

@media (max-width: 767px) {
  .titular-hero .elementor-heading-title {
    font-size: 28px;
  }

  .adorno {
    display: none;
  }
}
`,
    checks: [
      [/^(?:(?!@media)[\s\S])*?\.titular-hero\s+\.elementor-heading-title\s*\{[^}]*font-size\s*:\s*56px/i, 'El tamaño normal', 'Fuera de cualquier @media y antes de ellos: font-size: 56px;', 2],
      [enMedia(1024, '\\.titular-hero\\s+\\.elementor-heading-title\\s*\\{[^}]*font-size\\s*:\\s*40px'), 'El tamaño en tableta', 'Un @media con max-width: 1024px y, dentro, el selector entero con 40px.', 2],
      [enMedia(767, '\\.titular-hero\\s+\\.elementor-heading-title\\s*\\{[^}]*font-size\\s*:\\s*28px'), 'El tamaño en el móvil', 'Un @media con max-width: 767px y, dentro, el selector entero con 28px.', 2],
      [enMedia(767, '\\.adorno\\s*\\{[^}]*display\\s*:\\s*none'), 'El adorno se oculta en el móvil', 'Dentro del mismo @media del móvil, otra regla para .adorno.', 2],
      [/@media[^{]*1024px[\s\S]*@media[^{]*767px/i, 'Primero la tableta y luego el móvil', 'Un móvil cumple las dos condiciones y gana la última regla. Por eso el móvil va al final.'],
    ],
    hints: [
      'Un @media es una caja con una condición: lo de dentro solo se aplica si la pantalla la cumple.',
      'Dentro del @media se repite el selector completo, con sus propias llaves. Al final hay dos llaves de cierre: la de la regla y la del @media.',
      'Son tres bloques: la regla normal, el @media de 1024px con una regla y el @media de 767px con dos.',
    ],
    learn: ['Puntos de ruptura de Elementor', '@media y max-width', 'El orden de las reglas'],
    search: ['elementor.com/help/mobile-editing', 'developer.mozilla.org/es/docs/Web/CSS/CSS_media_queries/Using_media_queries'],
    aprende: {
      idea: `Un **punto de ruptura** es el ancho de pantalla en el que cambia el diseño. Elementor trae dos: **tableta**, hasta 1024px, y **móvil**, hasta 767px.

En el editor cambias de vista con los iconos de la barra superior. Los controles que tienen un icono de pantalla guardan un valor distinto por dispositivo. Eso basta casi siempre.

Con CSS se escribe **@media (max-width: ...)**, que significa "solo si la pantalla mide como mucho eso". Se va de grande a pequeño, porque entre dos reglas iguales gana la última.`,
      ejemplo: {
        titulo: 'Menos espacio en pantallas pequeñas',
        codigo: `.franja-precios .elementor-icon-box-title {
  letter-spacing: 3px;
}

@media (max-width: 1024px) {
  .franja-precios .elementor-icon-box-title {
    letter-spacing: 1px;
  }
}`,
        pasos: [
          'La primera regla vale para todas las pantallas.',
          'El @media solo se aplica si la pantalla mide 1024px o menos.',
          'Dentro se repite el selector entero, con sus llaves.',
          'En un ordenador ancho se ven 3px. En una tableta gana la segunda regla: 1px.',
        ],
      },
    },
  },

  // ───── Tu propio código ─────
  {
    id: 'wp-5', track: 'wp', level: 3, lang: 'css', title: 'Un tema hijo: style.css',
    brief: `Vas a crear un **tema hijo** de Hello Elementor, el tema ligero que se suele usar con Elementor. Su carpeta se llama **hello-elementor**. Escribe el archivo **style.css** del hijo.

Empieza con un **comentario** (/* ... */) que lleve estos datos, uno por línea:

- **Theme Name:** Estudio Lima
- **Template:** hello-elementor
- **Version:** 1.0.0
- **Text Domain:** estudio-lima

Debajo, **fuera del comentario**, escribe una regla para la clase **.tarjeta-lima** con **border-radius: 12px**.`,
    starter: `/*

*/
`,
    solution: `/*
Theme Name: Estudio Lima
Template: hello-elementor
Version: 1.0.0
Text Domain: estudio-lima
*/

.tarjeta-lima {
  border-radius: 12px;
}
`,
    checks: [
      [/^\s*\/\*(?:(?!\*\/)[\s\S])*?^[ \t/*]*Theme Name:[ \t]*Estudio Lima[ \t]*\r?$/im, 'El nombre del tema', 'Dentro del comentario: Theme Name: y el nombre.', 2, { enComentario: true }],
      [/^\s*\/\*(?:(?!\*\/)[\s\S])*?^[ \t/*]*Template:[ \t]*hello-elementor[ \t]*\r?$/im, 'El tema padre', 'Template: lleva el nombre exacto de la carpeta del padre.', 3, { enComentario: true }],
      [/^\s*\/\*(?:(?!\*\/)[\s\S])*?^[ \t/*]*Version:[ \t]*1\.0\.0[ \t]*\r?$/im, 'La versión', 'Version: y tres números separados por puntos. En inglés, sin tilde.', 1, { enComentario: true }],
      [/^\s*\/\*(?:(?!\*\/)[\s\S])*?^[ \t/*]*Text Domain:[ \t]*estudio-lima[ \t]*\r?$/im, 'El dominio de texto', 'Text Domain: en minúsculas y con guion.', 1, { enComentario: true }],
      [/\.tarjeta-lima\s*\{[^}]*border-radius\s*:\s*12px/, 'La regla está fuera del comentario', 'Cierra el comentario con */ y después escribe la regla.', 2],
    ],
    hints: [
      'WordPress lee el comentario del principio de style.css para saber cómo se llama el tema y de quién es hijo.',
      'Cada dato va en su línea, con el nombre en inglés, dos puntos y el valor. Sin comillas ni punto y coma.',
      'Theme Name es el nombre que ven las personas. Template es la carpeta del padre: en minúsculas y con guion.',
    ],
    learn: ['Tema padre y tema hijo', 'La cabecera de style.css', 'La línea Template'],
    search: ['developer.wordpress.org/themes/advanced-topics/child-themes', 'developer.wordpress.org/themes/basics/main-stylesheet-style-css'],
    aprende: {
      idea: `Si cambias los archivos de un tema, la próxima **actualización** borra tus cambios. Un **tema hijo** lo evita: es una carpeta tuya que hereda todo del **tema padre** y añade solo lo que tú escribes.

Solo necesita un archivo **style.css** que empiece con una **cabecera**: un comentario con datos que WordPress sabe leer. La línea **Template** es la que lo convierte en hijo: lleva el nombre de la carpeta del padre.

La carpeta se guarda en wp-content/themes/ y el tema se activa en Apariencia > Temas.`,
      ejemplo: {
        titulo: 'Un hijo de Twenty Twenty-Five',
        codigo: `/*
Theme Name: Panadería Sol
Template: twentytwentyfive
Author: Eva Ruiz
*/

.pan-del-dia {
  text-align: center;
}`,
        pasos: [
          'El comentario tiene que estar al principio del archivo.',
          'Theme Name es lo que se lee en la pantalla de temas.',
          'Template es la carpeta del padre, tal cual: twentytwentyfive.',
          'Después de */ termina la cabecera y empieza el CSS normal.',
        ],
      },
    },
  },
  {
    id: 'wp-6', track: 'wp', level: 3, title: 'functions.php: carga tus estilos',
    brief: `El style.css de tu tema hijo existe, pero nadie lo ha pedido todavía. En **functions.php**, haz que WordPress lo cargue:

- Crea la función **lima_cargar_estilos()**
- Dentro, llama a **wp_enqueue_style** con cuatro datos, en este orden:
  1. el nombre **'estudio-lima'**
  2. la dirección del archivo: **get_stylesheet_uri()**
  3. una lista vacía de dependencias: **array()** (también vale [])
  4. la versión del tema: **wp_get_theme()->get( 'Version' )**
- Fuera de la función, engánchala con **add_action** al momento **'wp_enqueue_scripts'**`,
    starter: `<?php
// Carga el style.css del tema hijo
`,
    solution: `<?php
function lima_cargar_estilos() {
    wp_enqueue_style(
        'estudio-lima',
        get_stylesheet_uri(),
        array(),
        wp_get_theme()->get( 'Version' )
    );
}
add_action( 'wp_enqueue_scripts', 'lima_cargar_estilos' );
`,
    checks: [
      [/function\s+lima_cargar_estilos\s*\(\s*\)\s*(?::\s*void\s*)?\{/, 'La función', 'function lima_cargar_estilos() { ... }'],
      [/wp_enqueue_style\s*\(\s*['"]estudio-lima['"]\s*,/, 'Pones la hoja en la cola', "wp_enqueue_style( 'nombre', ... ): el primer dato es el nombre.", 2],
      [/wp_enqueue_style\s*\(\s*['"][\w-]+['"]\s*,\s*(?:get_stylesheet_uri\s*\(\s*\)|get_stylesheet_directory_uri\s*\(\s*\)\s*\.\s*['"]\/style\.css['"]|get_theme_file_uri\s*\(\s*['"]\/?style\.css['"]\s*\))\s*,/, 'La dirección del archivo', 'El segundo dato es get_stylesheet_uri(), sin comillas y con paréntesis.', 2],
      [/,\s*(?:array\s*\(\s*\)|\[\s*\])\s*,\s*wp_get_theme\s*\(\s*\)\s*->\s*get\s*\(\s*['"]Version['"]\s*\)\s*(?:,\s*['"][^'"]*['"]\s*)?,?\s*\)|(\$\w+)\s*=\s*wp_get_theme\s*\(\s*\)\s*->\s*get\s*\(\s*['"]Version['"]\s*\)\s*;[\s\S]*,\s*(?:array\s*\(\s*\)|\[\s*\])\s*,\s*\1\s*(?:,\s*['"][^'"]*['"]\s*)?,?\s*\)/, 'Dependencias y versión', "Primero la lista vacía y luego wp_get_theme()->get( 'Version' ), con V mayúscula.", 2],
      [/add_action\s*\(\s*['"]wp_enqueue_scripts['"]\s*,\s*['"]lima_cargar_estilos['"]\s*(?:,\s*\d+\s*)?,?\s*\)/, 'La enganchas en su momento', "add_action( 'momento', 'nombre_de_tu_funcion' ); fuera de la función.", 3],
    ],
    hints: [
      'Son dos pasos: escribir la función y decirle a WordPress cuándo ejecutarla.',
      'Ojo con los nombres parecidos: wp_enqueue_style (singular) carga la hoja. wp_enqueue_scripts (plural) es el momento, y sirve también para los estilos.',
      'add_action recibe dos textos entre comillas: el momento y el nombre de tu función, sin paréntesis.',
    ],
    learn: ['functions.php', 'Ganchos: add_action', 'wp_enqueue_style'],
    search: ['developer.wordpress.org/reference/functions/wp_enqueue_style', 'developer.wordpress.org/reference/hooks/wp_enqueue_scripts', 'developer.wordpress.org/themes/advanced-topics/child-themes'],
    aprende: {
      idea: `**functions.php** es el archivo donde tu tema añade código. WordPress lo lee en cada visita.

WordPress avisa cuando llega a ciertos momentos: "voy a cargar los estilos", "he terminado de arrancar". Cada aviso es un **gancho** (hook). Con **add_action** dices: "cuando llegue este momento, ejecuta mi función".

Los estilos no se escriben a mano en el HTML. Se ponen en una **cola** con **wp_enqueue_style**, y WordPress los imprime en orden y sin repetir. Tus funciones llevan un **prefijo** propio para no chocar con las de otros.`,
      ejemplo: {
        titulo: 'Avisar al final de la página',
        codigo: `<?php
function sol_mensaje_pie() {
    echo '<p>Pan recién hecho desde 1998</p>';
}
add_action( 'wp_footer', 'sol_mensaje_pie' );`,
        pasos: [
          'La función empieza por sol_, el prefijo de la panadería.',
          'Escribir la función no la ejecuta: solo queda guardada.',
          'wp_footer es el gancho del final de la página.',
          "En add_action, el nombre va entre comillas y sin paréntesis: WordPress la llamará cuando toque.",
        ],
      },
    },
  },
  {
    id: 'wp-7', track: 'wp', level: 3, title: 'Un shortcode seguro',
    brief: `Quieres escribir **[oferta texto="2 clases gratis"]** en cualquier página y que salga:

~~~
<p class="oferta">2 clases gratis</p>
~~~

Escríbelo en functions.php:

- La función **lima_oferta( $atts )**
- Dentro, usa **shortcode_atts** para que, si nadie escribe el atributo **texto**, valga **'Primera clase gratis'**. Guarda el resultado en una variable
- **Devuelve** el párrafo con **return** (no lo imprimas con echo). El texto tiene que pasar por **esc_html()**
- Regístralo con **add_shortcode**, con el nombre **'oferta'**`,
    starter: `<?php
function lima_oferta( $atts ) {
    // valores por defecto

    // devuelve el párrafo
}
`,
    solution: `<?php
function lima_oferta( $atts ) {
    $datos = shortcode_atts(
        array( 'texto' => 'Primera clase gratis' ),
        $atts,
        'oferta'
    );

    return '<p class="oferta">' . esc_html( $datos['texto'] ) . '</p>';
}
add_shortcode( 'oferta', 'lima_oferta' );
`,
    checks: [
      [/\$\w+\s*=\s*shortcode_atts\s*\(\s*(?:array\s*\(|\[)\s*['"]texto['"]\s*=>\s*['"]Primera clase gratis['"]\s*,?\s*[)\]]\s*,\s*\$atts\b|(\$\w+)\s*=\s*(?:array\s*\(|\[)\s*['"]texto['"]\s*=>\s*['"]Primera clase gratis['"]\s*,?\s*[)\]]\s*;[\s\S]*=\s*shortcode_atts\s*\(\s*\1\s*,\s*\$atts\b/, 'El valor por defecto', "$variable = shortcode_atts( lista con 'texto' => 'Primera clase gratis', $atts, ... );", 3],
      [/esc_html\s*\(\s*\$\w+\s*\[\s*['"]texto['"]\s*\]\s*\)/, 'El texto sale escapado', "Mete el valor dentro de esc_html( ... ) antes de mostrarlo.", 3],
      [/<p class=\\?["']oferta\\?["']>/, 'El párrafo con su clase', 'Empieza por <p class="oferta"> entre comillas simples.'],
      [/^(?:(?![\s\S]*\becho\b)|(?=[\s\S]*ob_get_clean\s*\())[\s\S]*function\s+lima_oferta\s*\([^)]*\)[^{]*\{[\s\S]*\breturn\s+[^;\s]/, 'Lo devuelves, no lo imprimes', 'Usa return. Con echo, el texto aparece en un sitio equivocado de la página.', 2],
      [/add_shortcode\s*\(\s*['"]oferta['"]\s*,\s*['"]lima_oferta['"]\s*\)/, 'Registras el shortcode', "add_shortcode( 'nombre', 'funcion' ); fuera de la función.", 2],
    ],
    hints: [
      'Un shortcode es una función que devuelve un texto. WordPress cambia los corchetes por ese texto.',
      "shortcode_atts recibe tres cosas: tu lista con los valores por defecto, lo que llegó en $atts y el nombre del shortcode.",
      "Pega las partes con un punto: '<p ...>' . lo_escapado . '</p>'. Y no olvides registrar el shortcode al final.",
    ],
    learn: ['add_shortcode', 'shortcode_atts', 'Escapar la salida con esc_html'],
    search: ['developer.wordpress.org/plugins/shortcodes/shortcodes-with-parameters', 'developer.wordpress.org/apis/security/escaping'],
    aprende: {
      idea: `Un **shortcode** es una palabra entre corchetes que WordPress cambia por lo que devuelva una función tuya. En Elementor se usa con el widget **Shortcode**.

Puede llevar **atributos**, que llegan a tu función en una lista. **shortcode_atts** la mezcla con tus valores por defecto, así nunca falta ninguno.

**Escapar** es dejar un texto inofensivo antes de mostrarlo. Si alguien escribe código en un atributo, **esc_html()** hace que se vea como letras y no se ejecute. La regla de WordPress es: se escapa siempre, justo al mostrar.`,
      ejemplo: {
        titulo: '[horario dia="lunes"]',
        codigo: `<?php
function sol_horario( $atts ) {
    $valores = shortcode_atts( array( 'dia' => 'sábado' ), $atts, 'horario' );
    $dia     = esc_html( $valores['dia'] );

    return '<strong>Abrimos el ' . $dia . '</strong>';
}
add_shortcode( 'horario', 'sol_horario' );`,
        pasos: [
          "Si escriben [horario] a secas, dia vale 'sábado'.",
          'Si escriben [horario dia="lunes"], gana lunes.',
          'esc_html limpia el valor antes de meterlo en el HTML.',
          'return entrega el texto, y WordPress lo coloca donde estaba el shortcode.',
        ],
      },
    },
  },
  {
    id: 'wp-8', track: 'wp', level: 3, title: 'El Loop: una plantilla de blog',
    brief: `Escribe la plantilla **home.php** de tu tema hijo, que lista las entradas del blog. En este orden:

- Pide la cabecera con **get_header()**
- **Si** hay entradas (**have_posts()**), recórrelas con **while**. Lo primero dentro del while es **the_post()**
- Por cada entrada, un **<h2>** con un enlace **<a>**: el **href** es **the_permalink()** y el texto es **the_title()**. Debajo, el resumen con **the_excerpt()**
- **Si no** hay entradas, muestra el párrafo **<p>Todavía no hay entradas.</p>**
- Pide el pie con **get_footer()**

Puedes usar llaves { } o la forma con dos puntos (if : else : endif).`,
    starter: `<?php get_header(); ?>

<main>

</main>
`,
    solution: `<?php get_header(); ?>

<main>
<?php if ( have_posts() ) : ?>
    <?php while ( have_posts() ) : the_post(); ?>
        <article>
            <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
            <?php the_excerpt(); ?>
        </article>
    <?php endwhile; ?>
<?php else : ?>
    <p>Todavía no hay entradas.</p>
<?php endif; ?>
</main>

<?php get_footer(); ?>
`,
    checks: [
      [/get_header\s*\(\s*\)[\s\S]*have_posts[\s\S]*get_footer\s*\(\s*\)/, 'Cabecera, lista y pie', 'get_header() al principio y get_footer() al final.'],
      [/if\s*\(\s*have_posts\s*\(\s*\)\s*\)\s*(?::|\{)/, 'Preguntas si hay entradas', 'if ( have_posts() ) : antes del while.'],
      [/while\s*\(\s*have_posts\s*\(\s*\)\s*\)\s*(?::|\{)\s*(?:\?>\s*<\?php\s*)?the_post\s*\(\s*\)\s*(?:;|\?>)/, 'El Loop con the_post()', 'while ( have_posts() ) : y, lo primero dentro, the_post();', 3],
      [/<h2[^>]*>\s*<a[^>]*?href\s*=\s*["']\s*<\?(?:php\s+(?:the_permalink\s*\(\s*\)|echo\s+(?:esc_url\s*\(\s*)?get_(?:the_)?permalink\s*\(\s*\))|=\s*(?:esc_url\s*\(\s*)?get_(?:the_)?permalink\s*\(\s*\))/, 'El título enlaza a la entrada', 'Dentro del h2, un <a> cuyo href es <?php the_permalink(); ?>', 2],
      [/>\s*<\?php\s+the_title\s*\(\s*\)\s*;?\s*\?>\s*<\/a>/, 'El enlace muestra el título', 'Entre <a ...> y </a> va <?php the_title(); ?>', 2],
      [/the_permalink[\s\S]*the_excerpt\s*\(\s*\)|get_(?:the_)?permalink[\s\S]*the_excerpt\s*\(\s*\)/, 'El resumen', 'the_excerpt() debajo del título.'],
      [/\belse\s*(?::|\{)\s*(?:\?>\s*|echo\s+['"]\s*)<p[^>]*>\s*Todav[íi]a no hay entradas\.?\s*<\/p>/i, 'El aviso si no hay nada', 'Después de else: <p>Todavía no hay entradas.</p>', 2],
    ],
    hints: [
      'Escribe primero el esqueleto: si hay, mientras haya, si no, fin. Después rellena el interior.',
      'En un archivo así saltas entre HTML y PHP: <?php abre el código y ?> vuelve al HTML.',
      'Cada bloque con dos puntos se cierra: while con endwhile; e if con endif; Las funciones the_ ya imprimen solas, no necesitan echo.',
    ],
    learn: ['El Loop de WordPress', 'have_posts y the_post', 'Plantillas del tema'],
    search: ['developer.wordpress.org/themes/classic-themes/basics/the-loop', 'developer.wordpress.org/themes/classic-themes/basics/template-hierarchy'],
    aprende: {
      idea: `Una **plantilla** es un archivo PHP del tema que decide cómo se ve un tipo de pantalla. WordPress busca las entradas y la plantilla las pinta.

**El Loop** es el bucle que las recorre. **have_posts()** pregunta "¿queda alguna?". **the_post()** saca la siguiente y la prepara. Después, the_title() o the_date() imprimen datos de esa entrada.

Sin the_post(), nunca pasas a la siguiente y el bucle no termina. **get_header()** y **get_footer()** traen la cabecera y el pie para no repetirlos.`,
      ejemplo: {
        titulo: 'Una lista de fechas',
        codigo: `<?php while ( have_posts() ) : the_post(); ?>
    <li>
        <strong><?php the_author(); ?></strong>
        publicó el <?php echo esc_html( get_the_date() ); ?>
    </li>
<?php endwhile; ?>`,
        pasos: [
          'El while pregunta si queda alguna entrada.',
          'the_post() prepara la siguiente. Es lo primero que se hace en cada vuelta.',
          'the_author() imprime solo. get_the_date() devuelve el dato, así que lleva echo y se escapa.',
          'endwhile cierra el bucle que se abrió con dos puntos.',
        ],
      },
    },
  },

  // ───── Plugin y widget ─────
  {
    id: 'wp-9', track: 'wp', level: 4, title: 'Tu primer plugin: un tipo de contenido',
    brief: `El estudio quiere una sección "Clases" en el Escritorio, aparte de las páginas y las entradas. Escribe el plugin **clases-lima.php**:

- Un comentario de cabecera con la línea **Plugin Name: Clases Lima**
- La protección: si no está definida la constante **'ABSPATH'**, termina con **exit**
- La función **lima_registrar_clases()**, que llama a **register_post_type** con el identificador **'lima_clase'** y estas opciones:
  - **'labels'**: una lista con **'name' => 'Clases'** y **'singular_name' => 'Clase'**
  - **'public' => true**
  - **'has_archive' => true**
  - **'show_in_rest' => true** (para usar el editor de bloques)
- Engancha la función con **add_action** al momento **'init'**`,
    starter: `<?php
/*

*/

// Protección: nadie abre este archivo directamente

// El tipo de contenido
`,
    solution: `<?php
/*
Plugin Name: Clases Lima
Description: Añade la sección Clases al Escritorio.
Version: 1.0.0
*/

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

function lima_registrar_clases() {
    register_post_type(
        'lima_clase',
        array(
            'labels'       => array(
                'name'          => 'Clases',
                'singular_name' => 'Clase',
            ),
            'public'       => true,
            'has_archive'  => true,
            'show_in_rest' => true,
        )
    );
}
add_action( 'init', 'lima_registrar_clases' );
`,
    checks: [
      [/^[ \t/*#]*Plugin Name:[ \t]*Clases Lima[ \t]*(?:\*\/[ \t]*)?\r?$/im, 'La cabecera del plugin', 'En el comentario del principio: Plugin Name: Clases Lima', 1, { enComentario: true }],
      [/defined\s*\(\s*['"]ABSPATH['"]\s*\)\s*(?:\)\s*(?:\{\s*|:\s*)?|\|\|\s*|or\s+)(?:exit|die)\b/i, 'La protección', "if ( ! defined( 'ABSPATH' ) ) { exit; }"],
      [/function\s+lima_registrar_clases\s*\(\s*\)[^{]*\{\s*(?:\$\w+\s*=[\s\S]*?;\s*)*register_post_type\s*\(\s*['"]lima_clase['"]\s*,/, 'Registras el tipo de contenido', "Dentro de tu función: register_post_type( 'lima_clase', lista );", 3],
      [/['"]labels['"]\s*=>\s*(?:(?:array\s*\(|\[)|\$\w+)/, 'Las etiquetas', "'labels' => una lista con los nombres que se ven en el menú."],
      [/['"]name['"]\s*=>\s*(?:_\w+\s*\(\s*)?['"]Clases['"][\s\S]*['"]singular_name['"]\s*=>\s*(?:_\w+\s*\(\s*)?['"]Clase['"]|['"]singular_name['"]\s*=>\s*(?:_\w+\s*\(\s*)?['"]Clase['"][\s\S]*['"]name['"]\s*=>\s*(?:_\w+\s*\(\s*)?['"]Clases['"]/, 'El plural y el singular', "'name' es el plural y 'singular_name' el singular."],
      [/^(?=[\s\S]*['"]public['"]\s*=>\s*true\b)(?=[\s\S]*['"]has_archive['"]\s*=>\s*true\b)(?=[\s\S]*['"]show_in_rest['"]\s*=>\s*true\b)/i, 'Público, con archivo y con editor de bloques', "Tres opciones con => true: 'public', 'has_archive' y 'show_in_rest'.", 2],
      [/add_action\s*\(\s*['"]init['"]\s*,\s*['"]lima_registrar_clases['"]\s*(?:,\s*\d+\s*)?,?\s*\)/, 'La enganchas a init', "add_action( 'init', 'nombre_de_tu_funcion' );", 2],
    ],
    hints: [
      'Un plugin es un archivo PHP con una cabecera. Sin la línea Plugin Name, WordPress no lo reconoce.',
      'Escribe primero la cabecera y la protección. Luego la función vacía y su add_action. Al final, rellena register_post_type.',
      "Las opciones son una lista de parejas 'clave' => valor. 'labels' es una lista dentro de la lista, así que tiene sus propios paréntesis.",
    ],
    learn: ['La cabecera de un plugin', 'ABSPATH', 'register_post_type'],
    search: ['developer.wordpress.org/plugins/post-types/registering-custom-post-types', 'developer.wordpress.org/plugins/plugin-basics/header-requirements', 'developer.wordpress.org/reference/functions/register_post_type'],
    aprende: {
      idea: `Un **plugin** es un archivo PHP en wp-content/plugins/ con una **cabecera** que dice su nombre. Se activa en el menú Plugins.

WordPress trae dos tipos de contenido conocidos: entradas y páginas. Con **register_post_type** creas otro, como Recetas o Proyectos, con su propio menú en el Escritorio. El identificador tiene 20 caracteres como máximo y lleva tu prefijo.

¿Por qué en un plugin y no en el tema? Porque el contenido debe seguir ahí aunque mañana cambies de tema.`,
      ejemplo: {
        titulo: 'Una sección de recetas',
        codigo: `function sol_recetas() {
    register_post_type(
        'sol_receta',
        array(
            'label'     => 'Recetas',
            'public'    => true,
            'menu_icon' => 'dashicons-carrot',
        )
    );
}
add_action( 'init', 'sol_recetas' );`,
        pasos: [
          "'sol_receta' es el identificador: prefijo, minúsculas y en singular.",
          'La lista de opciones usa => para unir cada clave con su valor.',
          "label pone un solo nombre. Con labels puedes dar el plural y el singular por separado.",
          'init es el momento en que WordPress ya ha arrancado y acepta tipos nuevos.',
        ],
      },
    },
  },
  {
    id: 'wp-10', track: 'wp', level: 4, title: 'Tu propio widget de Elementor',
    brief: `Crea un widget que muestre un título. En tu sitio son dos archivos, pero aquí los escribes seguidos.

**Archivo 1**, la clase **Lima_Horario**, que hereda de **\\Elementor\\Widget_Base** y tiene:

- **get_name()**: devuelve **'lima_horario'**
- **get_title()**: devuelve **'Horario'**
- **register_controls()** (protected): abre una sección con **start_controls_section**, añade con **add_control** un campo llamado **'titulo'** de tipo **\\Elementor\\Controls_Manager::TEXT** y cierra con **end_controls_section()**
- **render()** (protected): guarda en una variable los ajustes de **$this->get_settings_for_display()** e imprime **'titulo'** dentro de un **<h3>**, pasado por **esc_html()**

**Archivo 2**, el plugin: la función **lima_registrar_widgets( $widgets_manager )** registra el widget con **$widgets_manager->register( new Lima_Horario() )**. Engánchala a **'elementor/widgets/register'**.`,
    starter: `<?php
// Archivo 1: widgets/horario.php
class Lima_Horario {

}

// Archivo 2: clases-lima.php
`,
    solution: `<?php
// Archivo 1: widgets/horario.php
class Lima_Horario extends \\Elementor\\Widget_Base {

    public function get_name() {
        return 'lima_horario';
    }

    public function get_title() {
        return 'Horario';
    }

    protected function register_controls() {
        $this->start_controls_section(
            'seccion_contenido',
            array( 'label' => 'Contenido' )
        );

        $this->add_control(
            'titulo',
            array(
                'label'   => 'Título',
                'type'    => \\Elementor\\Controls_Manager::TEXT,
                'default' => 'Horario de clases',
            )
        );

        $this->end_controls_section();
    }

    protected function render() {
        $ajustes = $this->get_settings_for_display();
        echo '<h3>' . esc_html( $ajustes['titulo'] ) . '</h3>';
    }
}

// Archivo 2: clases-lima.php
function lima_registrar_widgets( $widgets_manager ) {
    require_once __DIR__ . '/widgets/horario.php';
    $widgets_manager->register( new Lima_Horario() );
}
add_action( 'elementor/widgets/register', 'lima_registrar_widgets' );
`,
    checks: [
      [/class\s+Lima_Horario\s+extends\s+(?:\\?Elementor\\)?Widget_Base\b/, 'La clase hereda de Widget_Base', 'class Lima_Horario extends \\Elementor\\Widget_Base { ... }', 2],
      [/function\s+get_name\s*\(\s*\)[^{]*\{\s*return\s+['"]lima_horario['"]/, 'El nombre interno', "get_name() devuelve 'lima_horario'."],
      [/function\s+get_title\s*\(\s*\)[^{]*\{\s*return\s+(?:(?:esc_html)?_\w+\s*\(\s*)?['"]Horario['"]/, 'El nombre que se ve en el panel', "get_title() devuelve 'Horario'."],
      [/function\s+register_controls\s*\(\s*\)[^{]*\{[\s\S]*start_controls_section\s*\([\s\S]*add_control\s*\(\s*['"]titulo['"]\s*,[\s\S]*Controls_Manager::TEXT\b[\s\S]*end_controls_section\s*\(\s*\)/, 'El campo del panel', "Abre la sección, añade el control 'titulo' de tipo TEXT y cierra la sección.", 3],
      [/function\s+render\s*\(\s*\)[^{]*\{[\s\S]*\$\w+\s*=\s*\$this\s*->\s*get_settings_for_display\s*\(\s*(?:['"]titulo['"]\s*)?\)/, 'Lees los ajustes', '$variable = $this->get_settings_for_display(); dentro de render().', 2],
      [/<h3[^>]*>[\s\S]{0,40}esc_html\s*\(\s*\$\w+\s*(?:\[\s*['"]titulo['"]\s*\]\s*)?\)[\s\S]{0,40}<\/h3>/, 'Imprimes el título escapado', "Un <h3> con esc_html( $variable['titulo'] ) dentro.", 2],
      [/function\s+lima_registrar_widgets\s*\(\s*(?:[\\\w]+\s+)?\$(\w+)\s*\)[^{]*\{[\s\S]*\$\1\s*->\s*register\s*\(\s*new\s+\\?Lima_Horario\b[\s\S]*add_action\s*\(\s*['"]elementor\/widgets\/register['"]\s*,\s*['"]lima_registrar_widgets['"]|add_action\s*\(\s*['"]elementor\/widgets\/register['"]\s*,\s*['"]lima_registrar_widgets['"][\s\S]*function\s+lima_registrar_widgets\s*\(\s*(?:[\\\w]+\s+)?\$(\w+)\s*\)[^{]*\{[\s\S]*\$\2\s*->\s*register\s*\(\s*new\s+\\?Lima_Horario\b/, 'Registras el widget en Elementor', "La función llama a register( new Lima_Horario() ) y add_action la engancha a 'elementor/widgets/register'.", 2],
    ],
    hints: [
      'Un widget responde a cuatro preguntas: cómo me llamo (get_name), qué título enseño (get_title), qué se puede editar (register_controls) y qué se pinta (render).',
      "El nombre del control y el que lees en render() es el mismo: 'titulo'. Así viaja lo que escribe la persona desde el panel hasta la página.",
      'Escribe la clase con los cuatro métodos vacíos y rellénalos de uno en uno. Al final, la función que registra y su add_action.',
    ],
    learn: ['Clases y herencia en PHP', 'Controles de Elementor', 'render() y esc_html', 'elementor/widgets/register'],
    search: ['developers.elementor.com/docs/widgets', 'developers.elementor.com/docs/getting-started/first-addon', 'developers.elementor.com/docs/widgets/widget-controls'],
    aprende: {
      idea: `Los widgets de Elementor son **clases** de PHP. Una clase es un molde. Con **extends** dices que el tuyo parte de **\\Elementor\\Widget_Base**, que ya sabe arrastrarse, guardarse y editarse. Tú solo rellenas lo que cambia.

Un **control** es un campo del panel izquierdo: un texto, un color, una imagen. Elementor guarda lo que la persona escribe y tú lo lees en **render()** con **get_settings_for_display()**.

La clase va en su propio archivo y se carga dentro de la función de registro. Así, si Elementor está apagado, tu plugin no rompe el sitio.`,
      ejemplo: {
        titulo: 'Un widget con una frase del día',
        codigo: `protected function register_controls() {
    $this->start_controls_section( 'caja', array( 'label' => 'Frase' ) );
    $this->add_control( 'frase', array(
        'label' => 'Tu frase',
        'type'  => \\Elementor\\Controls_Manager::TEXTAREA,
    ) );
    $this->end_controls_section();
}

protected function render() {
    $s = $this->get_settings_for_display();
    echo '<blockquote>' . esc_html( $s['frase'] ) . '</blockquote>';
}`,
        pasos: [
          'Un control siempre va entre start_controls_section y end_controls_section.',
          "'frase' es el nombre del control. Ese mismo nombre se usa para leerlo.",
          'TEXTAREA es un campo de texto de varias líneas.',
          'render() se ejecuta cada vez que se pinta el widget. La salida se escapa con esc_html.',
        ],
      },
    },
  },
];

module.exports = { track, challenges };
