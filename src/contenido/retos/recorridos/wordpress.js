// El recorrido "Mira → Entiende → Practica guiado" de WordPress y Elementor (wp-1 a wp-10).
// Los ejemplos tratan de otros negocios que el reto, nunca su solución. Forma: ver FORMATO.md.
// Los pasos de la traza se escriben a mano. Ojo: dentro de las plantillas, la barra de PHP se escribe doble.

module.exports = {
  'wp-1': {
    corto: 'Las piezas de WordPress',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una tienda con sus partes',
        codigo: `WordPress ....... el local, con luz y agua
Tema ............ la pintura y los muebles
Plugins ......... los aparatos que añades
Contenido ....... lo que hay en los estantes`,
        subtitulos: [
          'WordPress es un programa para crear y administrar una web sin escribir cada página a mano.',
          'El tema es la decoración: cambia cómo se ve todo el sitio.',
          'Un plugin es un aparato nuevo: hace que el sitio pueda algo que antes no podía.',
          'Puedes cambiar de tema y el contenido sigue ahí.',
        ],
      },
      {
        titulo: 'Página o entrada',
        codigo: `Páginas                Entradas
-----------------      -------------------------
Carta de precios       12 mayo: nueva sucursal
Cómo llegar            3 junio: cerramos por obras
Aviso legal            20 junio: receta del mes`,
        subtitulos: [
          'Una página es fija: hoy y dentro de un año dice lo mismo.',
          'Una entrada es como una noticia: lleva fecha y categoría.',
          'Las entradas nuevas aparecen primero en el blog.',
          'Truco: si tiene sentido preguntar de qué día es, es una entrada.',
        ],
      },
      {
        titulo: 'Personas, enlaces y direcciones',
        codigo: `Apariencia > Menús ............. los enlaces de arriba
Ajustes > Enlaces permanentes .. cómo son las direcciones
Usuarios ....................... quién entra y con qué rol
Medios ......................... fotos, vídeos y PDF`,
        subtitulos: [
          'Un menú es una lista ordenada de enlaces, por ejemplo la de la cabecera.',
          'El enlace permanente es la dirección fija de cada contenido.',
          'El rol dice qué puede hacer cada persona: el Administrador todo, el Autor solo sus entradas.',
          'En el trabajo se da siempre el rol más pequeño que sirva.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Mal:   publicar "Cómo llegar" como entrada
       -> se hunde en el blog al publicar otras

Mal:   dar el rol Administrador a todo el equipo
       -> cualquiera puede borrar el sitio`,
        subtitulos: [
          'El error más común: usar entradas para contenidos fijos. Se pierden entre las noticias.',
          'Otro clásico: hacer administradores a todos. Un clic por error lo rompe todo.',
        ],
      },
    ],
    traza: {
      codigo: `"Quiero otra letra en toda la web"
"Quiero cobrar con tarjeta"
"Quiero contar que abrimos el domingo 4"
"Quiero que Leo suba fotos y nada más"`,
      titulo: 'De la frase del cliente a la pieza',
      ayuda: 'Avanza y mira cómo se decide cada pieza.',
      rotulo: 'La decisión',
      pasos: [
        { l: 1, m: [['habla de', 'el aspecto'], ['pieza', 'tema']], nota: 'La letra de toda la web es aspecto. Se cambia en el tema.' },
        { l: 2, m: [['habla de', 'una función nueva'], ['pieza', 'plugin']], nota: 'WordPress no trae cobros. Hay que añadir un plugin.' },
        { l: 3, m: [['habla de', 'algo con fecha'], ['pieza', 'entrada']], nota: 'Es una noticia de un día concreto.' },
        { l: 4, m: [['habla de', 'permisos de una persona'], ['pieza', 'rol']], nota: 'Lo que Leo puede o no puede hacer depende de su rol.' },
        { l: null, m: [['pregunta clave', '¿aspecto, función, contenido o persona?']], nota: 'Con esa pregunta sabes a qué menú ir.' },
      ],
    },
    quiz: {
      pregunta: 'Cambias de tema. ¿Qué pasa con tus entradas y páginas?',
      opciones: ['Se borran', 'Siguen ahí, con otro aspecto', 'Se convierten en plugins'],
      correcta: 1,
      porque: [
        'El contenido se guarda en la base de datos, no en el tema.',
        'Eso es. El tema es la decoración y el contenido es tuyo.',
        'Los plugins añaden funciones. El contenido no se convierte en ellos.',
      ],
    },
    guiado: {
      enunciado: 'Una librería te escribe. Completa con: tema, plugin o entrada.',
      codigo: `Vender libros con carrito: ___
"El viernes firma una autora": ___
Colores nuevos en todo el sitio: ___`,
      huecos: [
        { ok: ['plugin', 'Plugin'], pista: 'WordPress no trae carrito: hay que añadir esa función.' },
        { ok: ['entrada', 'Entrada'], pista: 'Es una noticia de un día concreto.' },
        { ok: ['tema', 'Tema'], pista: 'Habla del aspecto de toda la web.' },
      ],
    },
  },

  'wp-2': {
    corto: 'El plan de una landing',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: cajas dentro de una página',
        codigo: `+----------------------------+
| Contenedor: portada        |
|   Encabezado               |
|   Botón                    |
+----------------------------+
| Contenedor: precios        |
|   Caja de icono            |
+----------------------------+`,
        subtitulos: [
          'Una landing es una página con un solo objetivo: que la persona dé un paso.',
          'Un contenedor es una caja. Cada caja es una franja de la página.',
          'Un widget es lo que metes dentro: un título, un botón, una foto.',
        ],
      },
      {
        titulo: 'El mismo dibujo, en texto',
        codigo: `Contenedor: portada
  Encabezado H2: Arreglamos tu bici hoy
  Imagen: el taller
Contenedor: precios
  Caja de icono: Revisión completa`,
        subtitulos: [
          'Los contenedores empiezan al principio de la línea.',
          'Dos espacios delante significan: esto va dentro de la caja de arriba.',
          'Cada widget lleva su nombre, dos puntos y lo que se verá.',
          'En Elementor, este árbol aparece en el panel Estructura.',
        ],
      },
      {
        titulo: 'El orden convence',
        codigo: `1. Qué ofreces y qué hago     (hero)
2. Qué gano yo                (beneficios)
3. ¿Le funcionó a otros?      (testimonios)
4. Vale, me apunto            (formulario)
5. Quién eres y dónde estás   (pie)`,
        subtitulos: [
          'La página contesta las dudas en el orden en que aparecen.',
          'El hero es lo primero que se ve, sin bajar. Lleva el título principal y el botón.',
          'El título principal es el H1. Solo hay uno por página.',
          'En Elementor, el widget de los testimonios se llama Recomendación.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Mal:
Contenedor: portada
Botón: Pide tu cita       <- fuera de la caja

Bien:
Contenedor: portada
  Botón: Pide tu cita     <- dentro`,
        subtitulos: [
          'El error más común: olvidar la sangría. Entonces el widget no está dentro de nada.',
          'Otro clásico: abrir Elementor sin plan y acabar con cajas dentro de cajas dentro de cajas.',
        ],
      },
    ],
    traza: {
      codigo: `Contenedor: portada
  Encabezado H1: Tu bici lista en 24 horas
  Botón: Pide cita
Contenedor: opiniones
  Recomendación: "Rápidos y honestos", Iván`,
      titulo: 'Léelo como lo monta Elementor',
      rotulo: 'La página',
      pasos: [
        { l: 1, m: [['caja abierta', 'portada']], nota: 'Se crea la primera franja, vacía.' },
        { l: 2, m: [['caja abierta', 'portada'], ['dentro', 'Encabezado H1']], nota: 'La sangría lo mete dentro. Es el título principal.' },
        { l: 3, m: [['caja abierta', 'portada'], ['dentro', 'Encabezado H1 y Botón']], nota: 'El botón va en la misma caja, debajo del título.' },
        { l: 4, m: [['caja abierta', 'opiniones'], ['dentro', 'nada todavía']], nota: 'Sin sangría: se cierra la caja anterior y empieza otra.' },
        { l: 5, m: [['caja abierta', 'opiniones'], ['dentro', 'Recomendación']], nota: 'El testimonio, con la frase y quién la dice.' },
        { l: null, m: [['contenedores', '2'], ['widgets', '3']], nota: 'El plan está listo para copiarlo en Elementor.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuántos H1 debería tener una landing?',
      opciones: ['Uno, el título principal', 'Uno por contenedor', 'Ninguno, da igual'],
      correcta: 0,
      porque: [
        'Eso es. Dice de qué trata la página a personas, lectores de pantalla y buscadores.',
        'Los títulos de cada franja son H2.',
        'Sin H1, cuesta saber de qué trata la página.',
      ],
    },
    guiado: {
      enunciado: 'Completa el plan de una peluquería.',
      codigo: `___: contacto
  ___ H2: Ven a vernos
  ___: Llamar ahora`,
      huecos: [
        { ok: ['Contenedor', 'contenedor'], pista: 'La caja que ordena lo que lleva dentro.' },
        { ok: ['Encabezado', 'encabezado'], pista: 'Así se llama el widget de título en Elementor en español.' },
        { ok: ['Botón', 'botón', 'Boton', 'boton'], pista: 'El widget en el que la persona hace clic.' },
      ],
    },
  },

  'wp-3': {
    corto: 'CSS que se reutiliza',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un uniforme, no diez trajes',
        codigo: `Avanzado > Clases CSS:  foto-equipo

.foto-equipo {
  opacity: 0.9;
}`,
        subtitulos: [
          'Una clase es una etiqueta que pones en varios elementos.',
          'En Elementor se escribe sin punto. En el CSS se escribe con punto.',
          'Cambias la regla una vez y cambian todos los que llevan la etiqueta.',
        ],
      },
      {
        titulo: 'Variables: valores con nombre',
        codigo: `:root {
  --margen-foto: 20px;
}

.foto-equipo {
  margin-bottom: var(--margen-foto);
  outline: 2px dashed var(--e-global-color-text);
}`,
        subtitulos: [
          'Una variable de CSS empieza por dos guiones. Se crea en :root, que es la página entera.',
          'Se lee con var() y el nombre dentro.',
          'Elementor crea variables con tus colores globales: primary, secondary, text y accent.',
          'Si cambias el color en Ajustes del sitio, cambia en todas partes.',
        ],
      },
      {
        titulo: 'Que responda al ratón',
        codigo: `.foto-equipo {
  transition: opacity 0.3s;
}

.foto-equipo:hover {
  opacity: 1;
}

.foto-equipo .widget-image-caption {
  font-style: italic;
}`,
        subtitulos: [
          ':hover es "cuando el ratón está encima". Va pegado a la clase, sin espacio.',
          'transition dice qué propiedad cambia y cuánto tarda. Va en la regla normal.',
          'Para mover algo se usa transform. translateY con un número negativo lo sube.',
          'Dos partes con un espacio: lo que está dentro de. Aquí, el pie dentro de la foto.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `/* Mal: con espacio, busca algo DENTRO */
.foto-equipo :hover { opacity: 1; }

/* Mal: la variable sin var() */
.foto-equipo { margin-bottom: --margen-foto; }

/* Bien */
.foto-equipo:hover { opacity: 1; }`,
        subtitulos: [
          'El error más común: un espacio antes de :hover. Cambia el significado.',
          'Otro clásico: olvidar var(). El navegador no entiende el valor y lo ignora sin avisar.',
        ],
      },
    ],
    traza: {
      codigo: `:root { --grosor: 3px; }

.logo-socio {
  border-bottom: var(--grosor) solid var(--e-global-color-accent);
}

.logo-socio:hover {
  filter: grayscale(1);
}`,
      titulo: 'Léelo como el navegador',
      rotulo: 'Cómo se ve un logo',
      pasos: [
        { l: 1, m: [['--grosor', '3px']], nota: 'Guarda 3px con un nombre, para toda la página.' },
        { l: 3, m: [['--grosor', '3px'], ['se aplica a', 'todos los .logo-socio']], nota: 'Busca los elementos con esa clase.' },
        { l: 4, m: [['borde de abajo', '3px, línea continua'], ['color', 'el énfasis de tu web']], nota: 'Cambia cada var() por su valor. El color sale de los colores globales de Elementor.' },
        { l: 7, m: [['ratón encima', 'sí'], ['se aplica también', 'la regla :hover']], nota: 'Esta regla solo cuenta mientras el ratón está encima.' },
        { l: 8, m: [['ratón encima', 'sí'], ['aspecto', 'en blanco y negro']], nota: 'El borde sigue ahí: las dos reglas se suman.' },
        { l: null, m: [['ratón encima', 'no'], ['aspecto', 'normal']], nota: 'Al quitar el ratón, vuelve la primera regla.' },
      ],
    },
    quiz: {
      pregunta: 'Usas Elementor gratis. ¿Dónde pegas este CSS sin comprar nada?',
      opciones: ['En Avanzado > CSS personalizado del widget', 'En Apariencia > Personalizar > CSS adicional', 'En el widget Editor de texto'],
      correcta: 1,
      porque: [
        'Ese campo es de Elementor Pro. En la versión gratis solo enseña un aviso.',
        'Eso es. Lo trae WordPress. Con un tema hijo, también puedes usar su style.css.',
        'Ese widget es para texto: el CSS se vería como letras.',
      ],
    },
    guiado: {
      enunciado: 'Las fotos con la clase **plato** comparten el mismo borde y se aclaran con el ratón.',
      codigo: `:root { --linea: 2px; }
.plato { border-left: ___(--linea) solid gray; }
.plato___ { opacity: 0.8; }`,
      huecos: [
        { ok: ['var'], pista: 'La función que lee una variable.' },
        { ok: [':hover'], pista: 'Dos puntos y la palabra inglesa para "ratón encima". Sin espacio.' },
      ],
    },
  },

  'wp-4': {
    corto: 'Tableta y móvil',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: tres tamaños de ropa',
        codigo: `Móvil           hasta 767px
Tableta         hasta 1024px
Escritorio      más de 1024px`,
        subtitulos: [
          'Lo que queda bien en un ordenador no cabe en un teléfono.',
          'Elementor corta en dos anchos: 767px y 1024px. Son los puntos de ruptura.',
          'Primero prueba con los controles del editor: los que llevan un icono de pantalla cambian por dispositivo.',
        ],
      },
      {
        titulo: 'La caja @media',
        codigo: `.menu-dia .elementor-icon-list-text {
  line-height: 2;
}

@media (max-width: 1024px) {
  .menu-dia .elementor-icon-list-text {
    line-height: 1.6;
  }
}`,
        subtitulos: [
          '@media es una caja con una condición.',
          'max-width: 1024px se lee "si la pantalla mide 1024 o menos".',
          'Dentro se repite el selector completo, con sus llaves.',
          'Al final hay dos llaves de cierre: una de la regla y otra de la caja.',
        ],
      },
      {
        titulo: 'De grande a pequeño',
        codigo: `.cita { text-align: left; }

@media (max-width: 1024px) { .cita { text-align: center; } }

@media (max-width: 767px)  {
  .cita   { text-align: right; }
  .flecha { visibility: hidden; }
}`,
        subtitulos: [
          'Un teléfono de 390px cumple las dos condiciones.',
          'Cuando dos reglas iguales compiten, gana la última. Por eso el móvil va al final.',
          'Dentro de un @media caben varias reglas.',
          'Para quitar algo del todo, sin dejar su hueco, se usa display con el valor none.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `/* Mal: la tableta, al final, pisa al móvil */
@media (max-width: 767px)  { .cita { color: red; } }
@media (max-width: 1024px) { .cita { color: blue; } }

/* En un teléfono se ve azul */`,
        subtitulos: [
          'El error más común: poner el móvil primero. La tableta lo pisa.',
          'Otro clásico: ocultar contenido importante en el móvil. Muchas visitas llegan desde ahí.',
        ],
      },
    ],
    traza: {
      codigo: `.pie { padding: 60px; }
@media (max-width: 1024px) {
  .pie { padding: 30px; }
}
@media (max-width: 767px) {
  .pie { padding: 12px; }
}`,
      titulo: 'Un teléfono de 390px lee el CSS',
      rotulo: 'Lo que sabe el navegador',
      pasos: [
        { l: 1, m: [['pantalla', '390px'], ['padding', '60px']], nota: 'La primera regla no tiene condición: se aplica.' },
        { l: 2, m: [['pantalla', '390px'], ['¿1024 o menos?', 'sí']], nota: '390 es menor que 1024: entra en la caja.' },
        { l: 3, m: [['pantalla', '390px'], ['padding', '30px']], nota: 'Esta regla es posterior y gana a la primera.' },
        { l: 5, m: [['pantalla', '390px'], ['¿767 o menos?', 'sí']], nota: 'También cumple esta condición.' },
        { l: 6, m: [['pantalla', '390px'], ['padding', '12px']], nota: 'Es la última: gana.' },
        { l: null, m: [['móvil', '12px'], ['tableta', '30px'], ['escritorio', '60px']], nota: 'Cada pantalla acaba con su valor.' },
      ],
    },
    quiz: {
      pregunta: 'Una tableta mide 800px de ancho. ¿Qué @media se le aplica?',
      opciones: ['Solo el de max-width: 1024px', 'Solo el de max-width: 767px', 'Los dos'],
      correcta: 0,
      porque: [
        'Eso es. 800 es menor que 1024, pero mayor que 767.',
        '800 es mayor que 767, así que no cumple esa condición.',
        'Los dos se aplican a un teléfono. 800 no llega a cumplir la de 767.',
      ],
    },
    guiado: {
      enunciado: 'En el móvil, el texto de la clase **lema** se ve más junto.',
      codigo: `.lema { word-spacing: 6px; }

___ (___: ___px) {
  .lema { word-spacing: 1px; }
}`,
      huecos: [
        { ok: ['@media'], pista: 'La caja con condición. Empieza por arroba.' },
        { ok: ['max-width'], pista: '"Ancho máximo", en inglés y con guion.' },
        { ok: ['767'], pista: 'El límite del móvil en Elementor.' },
      ],
    },
  },

  'wp-5': {
    corto: 'La ficha de un tema hijo',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: anotar sin tocar el libro',
        codigo: `wp-content/themes/
  twentytwentyfive/     <- el padre: no lo toques
  libreria-norte/       <- el hijo: tus cambios
    style.css
    functions.php`,
        subtitulos: [
          'El tema padre es como un libro prestado: si escribes en él, lo pierdes al devolverlo.',
          'Al actualizar el tema, WordPress cambia todos sus archivos. Tus cambios desaparecen.',
          'El tema hijo es tu cuaderno: hereda todo y guarda solo lo tuyo.',
        ],
      },
      {
        titulo: 'La ficha del tema',
        codigo: `/*
Theme Name: Librería Norte
Template: twentytwentyfive
Description: Tema hijo de la librería
*/`,
        subtitulos: [
          'Entre /* y */ hay un comentario. El navegador no lo usa, pero WordPress sí lo lee.',
          'Theme Name es el nombre que verás en Apariencia > Temas.',
          'Template es la carpeta del padre. Esta línea lo convierte en hijo.',
          'Cada dato: nombre en inglés, dos puntos y valor. Sin comillas ni punto y coma.',
        ],
      },
      {
        titulo: 'Más datos y, después, el CSS',
        codigo: `/*
...
Version: 2.3.1
Text Domain: libreria-norte
*/

.libro-nuevo {
  font-weight: bold;
}`,
        subtitulos: [
          'La versión se sube con cada cambio. Ayuda a que los navegadores pidan el archivo nuevo.',
          'Text Domain es el nombre que usan las traducciones: minúsculas y guiones.',
          'Cuando cierras el comentario, empieza el CSS de siempre.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `Template: Twenty Twenty-Five    <- mal: es el nombre bonito
Template: twentytwentyfive      <- bien: es la carpeta`,
        subtitulos: [
          'El error más común: poner el nombre bonito del padre en vez del nombre de su carpeta.',
          'WordPress avisa entonces de que falta el tema padre y no te deja activarlo.',
        ],
      },
    ],
    traza: {
      codigo: `/*
Theme Name: Taller Ruta
Template: astra
Version: 0.9.0
*/
.boton-cita { letter-spacing: 1px; }`,
      titulo: 'WordPress abre style.css',
      rotulo: 'Lo que ha entendido',
      pasos: [
        { l: 1, m: [['zona', 'cabecera']], nota: 'El archivo empieza con un comentario: ahí busca los datos.' },
        { l: 2, m: [['nombre', 'Taller Ruta']], nota: 'Es lo que enseñará en la pantalla de temas.' },
        { l: 3, m: [['nombre', 'Taller Ruta'], ['padre', 'la carpeta astra']], nota: 'Tiene Template: es un tema hijo. Comprueba que esa carpeta existe.' },
        { l: 4, m: [['nombre', 'Taller Ruta'], ['padre', 'astra'], ['versión', '0.9.0']], nota: 'Apunta la versión.' },
        { l: 5, m: [['cabecera', 'completa']], nota: 'Fin del comentario.' },
        { l: 6, m: [['CSS', '.boton-cita']], nota: 'Esta parte es para el navegador.' },
      ],
    },
    quiz: {
      pregunta: 'Editas los archivos del tema padre y mañana llega una actualización. ¿Qué pasa?',
      opciones: ['Tus cambios se mezclan con los nuevos', 'Tus cambios se pierden', 'La actualización se cancela'],
      correcta: 1,
      porque: [
        'WordPress no mezcla: cambia los archivos por los nuevos.',
        'Eso es. Por eso los cambios van en un tema hijo.',
        'WordPress no sabe que lo has tocado: actualiza igual.',
      ],
    },
    guiado: {
      enunciado: 'Completa la ficha de un tema hijo de **Astra** (su carpeta es **astra**).',
      codigo: `/*
___: Floristería Vega
___: astra
___
.ramo { opacity: 1; }`,
      huecos: [
        { ok: ['Theme Name'], pista: '"Nombre del tema", en inglés: dos palabras con mayúscula.' },
        { ok: ['Template'], pista: 'La línea que dice quién es el padre.' },
        { ok: ['*/'], pista: 'Los dos símbolos que cierran un comentario.' },
      ],
    },
  },

  'wp-6': {
    corto: 'Ganchos y estilos',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: avísame cuando llegue el momento',
        codigo: `WordPress arranca
  ...
  "Es hora de cargar estilos"   <- gancho
  ...
  "He llegado al pie"           <- gancho
Fin`,
        subtitulos: [
          'WordPress sigue siempre los mismos pasos para montar una página.',
          'En ciertos puntos avisa. Cada aviso es un gancho, hook en inglés.',
          'Tú te apuntas a un aviso y WordPress llama a tu función en ese instante.',
        ],
      },
      {
        titulo: 'Una función y su enganche',
        codigo: `<?php
function vega_saludo() {
    echo '<p>Flores frescas cada lunes</p>';
}

add_action( 'wp_footer', 'vega_saludo' );`,
        subtitulos: [
          'Un archivo PHP empieza por <?php.',
          'function crea la función. Todavía no se ejecuta.',
          'add_action lleva dos textos: el momento y el nombre de tu función.',
          'vega_ es un prefijo: evita chocar con funciones de otros plugins.',
        ],
      },
      {
        titulo: 'Poner una hoja de estilos en la cola',
        codigo: `wp_enqueue_style(
    'vega-impresion',                 // nombre
    'https://ejemplo.com/papel.css',  // dirección
    array(),                          // depende de...
    '1.2'                             // versión
);`,
        subtitulos: [
          'wp_enqueue_style pone una hoja en la cola. WordPress la imprime sin repetirla.',
          'Los datos van en orden: nombre, dirección, dependencias y versión.',
          'No escribas a mano la dirección de tu tema: get_stylesheet_uri() te la da.',
          'wp_get_theme() trae la ficha del tema. Con ->get() lees uno de sus datos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// Mal: paréntesis en el nombre
add_action( 'wp_footer', vega_saludo() );

// Mal: la función no está enganchada a nada
function vega_saludo() { ... }

// Bien
add_action( 'wp_footer', 'vega_saludo' );`,
        subtitulos: [
          'El error más común: escribir la función con paréntesis. Así se ejecuta ya, antes de tiempo.',
          'Otro clásico: olvidar add_action. No hay ningún error, simplemente no pasa nada.',
          'El momento para los estilos es wp_enqueue_scripts, en plural y con scripts en el nombre.',
        ],
      },
    ],
    traza: {
      codigo: `<?php
function ruta_icono() {
    wp_enqueue_style( 'dashicons' );
}
add_action( 'wp_enqueue_scripts', 'ruta_icono' );`,
      titulo: 'Qué hace WordPress en una visita',
      rotulo: 'Estado',
      pasos: [
        { l: 2, m: [['ruta_icono', 'guardada']], nota: 'Aprende la función, pero no la ejecuta.' },
        { l: 5, m: [['apuntadas a wp_enqueue_scripts', 'ruta_icono']], nota: 'Se apunta en la lista de ese momento.' },
        { l: null, m: [['momento', 'wp_enqueue_scripts']], nota: 'WordPress sigue trabajando y llega el momento de los estilos.' },
        { l: 2, m: [['ejecutando', 'ruta_icono']], nota: 'Mira la lista y llama a tu función.' },
        { l: 3, m: [['cola de estilos', 'dashicons']], nota: 'Los iconos de WordPress entran en la cola. Esta hoja ya la conoce, por eso basta el nombre.' },
        { l: null, m: [['en la página', '<link> con dashicons']], nota: 'WordPress escribe la etiqueta en la cabecera de la página.' },
      ],
    },
    quiz: {
      pregunta: '¿Para qué sirve subir la versión de una hoja de estilos?',
      opciones: ['Para que cargue más rápido', 'Para que el navegador pida el archivo nuevo', 'Para que funcione en el móvil'],
      correcta: 1,
      porque: [
        'La velocidad no cambia con el número.',
        'Eso es. La versión va al final de la dirección: si cambia, el navegador no usa la copia guardada.',
        'El móvil depende del CSS que escribas.',
      ],
    },
    guiado: {
      enunciado: 'La función **norte_aviso** debe ejecutarse en el momento **wp_footer**.',
      codigo: `___ norte_aviso() {
    echo '<p>Abrimos el sábado</p>';
}
___( 'wp_footer', ___ );`,
      huecos: [
        { ok: ['function'], pista: 'La palabra de PHP para crear una función.' },
        { ok: ['add_action'], pista: 'Añadir acción, en inglés y con guion bajo.' },
        { ok: ["'norte_aviso'", '"norte_aviso"'], pista: 'El nombre de la función entre comillas, sin paréntesis.' },
      ],
    },
  },

  'wp-7': {
    corto: 'Shortcodes seguros',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una palabra mágica',
        codigo: `Escribes en la página:   [telefono]
La visita ve:            Llámanos al 555 010`,
        subtitulos: [
          'Un shortcode es una palabra entre corchetes.',
          'WordPress la cambia por lo que devuelva una función tuya.',
          'Si cambia el teléfono, lo cambias en un sitio y se actualiza en todas las páginas.',
        ],
      },
      {
        titulo: 'Devolver y registrar',
        codigo: `function norte_telefono() {
    return '<em>Llámanos al 555 010</em>';
}
add_shortcode( 'telefono', 'norte_telefono' );`,
        subtitulos: [
          'La función devuelve el HTML con return.',
          'add_shortcode une la palabra con la función.',
          'El primer texto es lo que va entre corchetes. El segundo, el nombre de la función.',
        ],
      },
      {
        titulo: 'Atributos con valor por defecto',
        codigo: `// [descuento cuanto="20"]
$opciones = shortcode_atts(
    array( 'cuanto' => '10' ),
    $atts,
    'descuento'
);
$n = $opciones['cuanto'];   // 20, o 10 si no lo ponen

'<b>' . esc_html( $n ) . '%</b>'`,
        subtitulos: [
          '$atts trae lo que la persona escribió en los corchetes.',
          'shortcode_atts lo mezcla con tu lista de valores por defecto.',
          'esc_html convierte los símbolos peligrosos en letras inofensivas. Eso es escapar.',
          'En PHP, el punto pega textos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// Mal: sale en un sitio que no es
echo '<em>Hola</em>';

// Mal: sin escapar
return '<b>' . $n . '</b>';

// Bien
return '<b>' . esc_html( $n ) . '</b>';`,
        subtitulos: [
          'El error más común: usar echo. El texto aparece antes que el resto del contenido.',
          'El más peligroso: no escapar. Alguien podría colar código en tu página. Ese ataque se llama XSS.',
          'En una revisión de código, una salida sin escapar no se aprueba.',
        ],
      },
    ],
    traza: {
      codigo: `function vega_flor( $atts ) {
    $f = shortcode_atts( array( 'color' => 'rojo' ), $atts, 'flor' );
    return '<i>Ramo ' . esc_html( $f['color'] ) . '</i>';
}
add_shortcode( 'flor', 'vega_flor' );`,
      titulo: 'Una página contiene [flor color="azul"]',
      rotulo: 'Los valores',
      pasos: [
        { l: 5, m: [['flor', 'vega_flor']], nota: 'WordPress apunta: cuando vea [flor], llamará a vega_flor.' },
        { l: 1, m: [['$atts', "color => 'azul'"]], nota: 'Encuentra el shortcode y llama a la función con los atributos.' },
        { l: 2, m: [['por defecto', 'rojo'], ['$f', "color => 'azul'"]], nota: 'Se mezclan. Como sí escribieron un color, gana azul.' },
        { l: 3, m: [['devuelve', '<i>Ramo azul</i>']], nota: 'Escapa el color, pega las partes y devuelve el texto.' },
        { l: null, m: [['la visita ve', 'Ramo azul']], s: 'Ramo azul', nota: 'WordPress pone ese HTML donde estaba el shortcode.' },
      ],
    },
    quiz: {
      pregunta: 'Alguien escribe [flor] sin atributos. ¿Qué color sale en el ejemplo?',
      opciones: ['azul', 'Ninguno: da error', 'rojo'],
      correcta: 2,
      porque: [
        'Azul solo salía porque estaba escrito en los corchetes.',
        'No hay error: para eso están los valores por defecto.',
        'Eso es. shortcode_atts pone el valor por defecto cuando falta.',
      ],
    },
    guiado: {
      enunciado: 'El shortcode **[ciudad]** devuelve el nombre de una ciudad, escapado.',
      codigo: `function ruta_ciudad( $atts ) {
    $c = ___( array( 'nombre' => 'Quito' ), $atts, 'ciudad' );
    ___ '<u>' . ___( $c['nombre'] ) . '</u>';
}
___( 'ciudad', 'ruta_ciudad' );`,
      huecos: [
        { ok: ['shortcode_atts'], pista: 'La función que mezcla los atributos con los valores por defecto.' },
        { ok: ['return'], pista: 'Un shortcode devuelve, no imprime.' },
        { ok: ['esc_html'], pista: 'La función que deja un texto inofensivo.' },
        { ok: ['add_shortcode'], pista: 'Añadir shortcode, en inglés.' },
      ],
    },
  },

  'wp-8': {
    corto: 'El Loop',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un montón de fichas',
        codigo: `¿Quedan fichas?      have_posts()
Coge la siguiente    the_post()
Léela en voz alta    the_title(), the_excerpt()...
¿Quedan fichas?      y vuelta a empezar`,
        subtitulos: [
          'WordPress te da un montón de entradas ya elegidas.',
          'El Loop las recorre de una en una, como quien lee fichas.',
          'El trabajo de la plantilla es decir cómo se pinta cada ficha.',
        ],
      },
      {
        titulo: 'HTML y PHP en el mismo archivo',
        codigo: `<p>
    Publicado por <?php the_author(); ?>
</p>

<img src="<?php the_post_thumbnail_url(); ?>" alt="">`,
        subtitulos: [
          '<?php abre el código y ?> vuelve al HTML.',
          'Se puede abrir PHP incluso dentro de un atributo, entre las comillas.',
          'Las funciones que empiezan por the_ imprimen solas: no llevan echo.',
          'the_permalink() imprime la dirección de la entrada y sirve para un href.',
        ],
      },
      {
        titulo: 'Preguntar, repetir y si no',
        codigo: `<?php if ( is_user_logged_in() ) : ?>
    <p>Hola de nuevo</p>
<?php else : ?>
    <p>Entra en tu cuenta</p>
<?php endif; ?>

<?php while ( have_posts() ) : the_post(); ?>
    <time><?php echo esc_html( get_the_date() ); ?></time>
<?php endwhile; ?>`,
        subtitulos: [
          'Con dos puntos se abre un bloque. Se cierra con endif o endwhile.',
          'else es el camino cuando la respuesta es no.',
          'El while va dentro del if: primero preguntas si hay algo y luego lo recorres.',
          'La plantilla empieza con get_header() y termina con get_footer(), que traen la cabecera y el pie.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `<?php while ( have_posts() ) : ?>
    <time>...</time>
<?php endwhile; ?>
// Falta the_post(): la página no termina de cargar`,
        subtitulos: [
          'El error más común: olvidar the_post(). Nunca se coge la ficha, siempre quedan y el bucle no acaba.',
          'Otro clásico: abrir con dos puntos y no cerrar. PHP avisa de un final inesperado.',
        ],
      },
    ],
    traza: {
      codigo: `<?php while ( have_posts() ) : the_post(); ?>
    <li><?php the_author(); ?></li>
<?php endwhile; ?>`,
      titulo: 'Hay dos entradas: una de Eva y otra de Leo',
      rotulo: 'Dentro del Loop',
      pasos: [
        { l: 1, m: [['quedan', '2'], ['entrada actual', 'la de Eva']], nota: 'Quedan entradas. the_post() coge la primera.' },
        { l: 2, m: [['entrada actual', 'la de Eva']], s: 'Eva', nota: 'Imprime quién la escribió.' },
        { l: 1, m: [['quedan', '1'], ['entrada actual', 'la de Leo']], s: 'Eva', nota: 'Vuelve arriba. Queda otra: la coge.' },
        { l: 2, m: [['entrada actual', 'la de Leo']], s: 'Eva\nLeo', nota: 'La misma línea ahora imprime otro nombre.' },
        { l: 1, m: [['quedan', '0']], s: 'Eva\nLeo', nota: 'have_posts() contesta que no: el bucle termina.' },
        { l: 3, m: [['quedan', '0']], s: 'Eva\nLeo', nota: 'La página sigue después de endwhile.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué hace the_post()?',
      opciones: ['Publica una entrada nueva', 'Prepara la siguiente entrada del bucle', 'Pregunta si quedan entradas'],
      correcta: 1,
      porque: [
        'No crea nada: solo avanza por las que ya hay.',
        'Eso es. Después de llamarla, the_title() y las demás hablan de esa entrada.',
        'Eso lo hace have_posts().',
      ],
    },
    guiado: {
      enunciado: 'Completa una lista que enseña la fecha de cada entrada.',
      codigo: `<?php while ( ___() ) : ___(); ?>
    <li><?php the_date(); ?></li>
<?php ___; ?>`,
      huecos: [
        { ok: ['have_posts'], pista: '¿Hay entradas? En inglés, con guion bajo.' },
        { ok: ['the_post'], pista: 'La que coge la siguiente ficha. En singular.' },
        { ok: ['endwhile'], pista: 'Fin del while, todo junto.' },
      ],
    },
  },

  'wp-9': {
    corto: 'Un plugin con su contenido',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un cajón nuevo',
        codigo: `Escritorio
  Entradas
  Páginas
  Proyectos    <- tu cajón nuevo`,
        subtitulos: [
          'WordPress trae cajones para entradas y páginas.',
          'Un estudio de arquitectura necesita un cajón para sus proyectos.',
          'Ese cajón se llama tipo de contenido personalizado, custom post type en inglés.',
        ],
      },
      {
        titulo: 'El archivo del plugin',
        codigo: `<?php
/*
Plugin Name: Frases del Taller
Version: 0.1.0
*/

defined( 'ABSPATH' ) || exit;`,
        subtitulos: [
          'Un plugin es un archivo PHP dentro de wp-content/plugins.',
          'La línea Plugin Name hace que aparezca en el menú Plugins.',
          'ABSPATH existe solo si WordPress está en marcha.',
          'Si alguien abre el archivo a solas, exit corta ahí. También se escribe con un if.',
        ],
      },
      {
        titulo: 'Registrar el tipo',
        codigo: `register_post_type( 'ruta_proyecto', array(
    'labels' => array(
        'name'          => 'Proyectos',
        'singular_name' => 'Proyecto',
    ),
    'public'       => true,
    'hierarchical' => false,
) );`,
        subtitulos: [
          'El primer dato es el identificador: con prefijo, en minúsculas y de 20 caracteres como máximo.',
          'El segundo es una lista de opciones: clave, flecha => y valor.',
          'labels es una lista dentro de la lista. Fíjate en sus paréntesis.',
          'has_archive crea la página con el listado. show_in_rest activa el editor de bloques.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// Abres un proyecto y sale "404, no encontrado"

Ajustes > Enlaces permanentes > Guardar cambios

// Y otro: llamar a register_post_type suelto,
// sin una función enganchada a 'init'`,
        subtitulos: [
          'El error más común: tras activar el plugin, las direcciones nuevas dan 404.',
          'Se arregla guardando los enlaces permanentes, sin cambiar nada. WordPress rehace sus reglas.',
          'El otro: registrar demasiado pronto. El momento correcto es init.',
        ],
      },
    ],
    traza: {
      codigo: `function vega_ramos() {
    register_post_type( 'vega_ramo', array(
        'label'       => 'Ramos',
        'public'      => true,
        'has_archive' => false,
    ) );
}
add_action( 'init', 'vega_ramos' );`,
      titulo: 'Qué pasa al activar el plugin',
      rotulo: 'El tipo de contenido',
      pasos: [
        { l: 8, m: [['apuntadas a init', 'vega_ramos']], nota: 'La función queda guardada y apuntada al momento init.' },
        { l: 1, m: [['momento', 'init']], nota: 'WordPress llega a init y llama a la función.' },
        { l: 2, m: [['identificador', 'vega_ramo']], nota: 'Registra un tipo nuevo con ese nombre interno.' },
        { l: 3, m: [['identificador', 'vega_ramo'], ['en el menú', 'Ramos']], nota: 'El texto que se verá en el Escritorio.' },
        { l: 4, m: [['en el menú', 'Ramos'], ['se puede visitar', 'sí']], nota: 'Público: tiene menú y cada ramo tiene su dirección.' },
        { l: 5, m: [['en el menú', 'Ramos'], ['página con todos', 'no']], nota: 'Con false no hay una página que los liste. Con true, sí.' },
        { l: null, m: [['Escritorio', 'Entradas, Páginas, Ramos']], nota: 'Aparece el cajón nuevo.' },
      ],
    },
    quiz: {
      pregunta: '¿Por qué registrar el tipo de contenido en un plugin y no en el tema?',
      opciones: ['Porque en el tema no funciona', 'Porque carga más rápido', 'Porque así sigue ahí si cambias de tema'],
      correcta: 2,
      porque: [
        'En el tema también funciona, pero no conviene.',
        'La velocidad es la misma.',
        'Eso es. El aspecto va en el tema y las funciones, en plugins.',
      ],
    },
    guiado: {
      enunciado: 'Completa el tipo de contenido **Autores** de una librería.',
      codigo: `function norte_autores() {
    ___( 'norte_autor', array(
        'label'  ___ 'Autores',
        'public' => ___,
    ) );
}
add_action( '___', 'norte_autores' );`,
      huecos: [
        { ok: ['register_post_type'], pista: 'Registrar tipo de entrada, en inglés y con guiones bajos.' },
        { ok: ['=>'], pista: 'La flecha que une clave y valor en una lista de PHP.' },
        { ok: ['true'], pista: 'Verdadero, para que se pueda visitar.' },
        { ok: ['init'], pista: 'El momento en que WordPress ya ha arrancado: cuatro letras.' },
      ],
    },
  },

  'wp-10': {
    corto: 'Un widget propio',
    min: 10,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un molde con cuatro respuestas',
        codigo: `¿Cómo me llamo por dentro?    get_name()
¿Qué título enseño?           get_title()
¿Qué se puede editar?         register_controls()
¿Qué se pinta en la página?   render()`,
        subtitulos: [
          'Un widget de Elementor es una clase: un molde escrito en PHP.',
          'Elementor ya sabe arrastrar, guardar y mostrar widgets.',
          'Tú solo contestas cuatro preguntas. Cada respuesta es un método, una función dentro de la clase.',
        ],
      },
      {
        titulo: 'La clase y sus nombres',
        codigo: `class Vega_Precio extends \\Elementor\\Widget_Base {

    public function get_name() {
        return 'vega_precio';
    }

    public function get_title() {
        return 'Precio del ramo';
    }
}`,
        subtitulos: [
          'extends significa "parte de". Hereda todo lo que ya sabe hacer Widget_Base.',
          'La barra \\Elementor\\ es como el apellido: dice de quién es esa clase.',
          'get_name es interno: minúsculas, con prefijo, y no se cambia después.',
          'get_title es lo que verá la persona en el panel.',
        ],
      },
      {
        titulo: 'Del panel a la página',
        codigo: `$this->start_controls_section( 'zona', array( 'label' => 'Precio' ) );
$this->add_control( 'euros', array(
    'label' => 'Euros',
    'type'  => \\Elementor\\Controls_Manager::NUMBER,
) );
$this->end_controls_section();

// y en render():
$datos = $this->get_settings_for_display();
echo '<p>' . esc_html( $datos['euros'] ) . ' €</p>';`,
        subtitulos: [
          'Un control es un campo del panel. Va dentro de una sección que se abre y se cierra.',
          "'euros' es su nombre: con ese mismo nombre se lee en render().",
          'NUMBER es un campo para números. TEXT es uno para una línea de texto.',
          '$this es "este widget". Lo que escribió la persona siempre se escapa al imprimir.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// Mal: cargar la clase al principio del plugin
require_once __DIR__ . '/precio.php';

// Bien: cargarla cuando Elementor avisa
function vega_widgets( $gestor ) {
    require_once __DIR__ . '/precio.php';
    $gestor->register( new Vega_Precio() );
}
add_action( 'elementor/widgets/register', 'vega_widgets' );`,
        subtitulos: [
          'El error más común: cargar la clase demasiado pronto. Si Elementor aún no está, el sitio falla.',
          'El gancho elementor/widgets/register avisa cuando está listo y te pasa su gestor de widgets.',
          'new crea el widget a partir del molde y register lo añade al panel.',
        ],
      },
    ],
    traza: {
      codigo: `protected function render() {
    $d = $this->get_settings_for_display();
    echo '<small>' . esc_html( $d['nota'] ) . '</small>';
}`,
      titulo: 'La persona escribió "Envío gratis" en el control nota',
      rotulo: 'Dentro de render()',
      pasos: [
        { l: 1, m: [['widget', 'en la página']], nota: 'Alguien visita la página. Elementor llama a render().' },
        { l: 2, m: [['$d', "nota => 'Envío gratis'"]], nota: 'Trae lo que se guardó desde el panel, en una lista.' },
        { l: 3, m: [['$d[\'nota\']', 'Envío gratis'], ['escapado', 'sí']], s: 'Envío gratis', nota: 'Saca la nota por su nombre, la escapa y la imprime.' },
        { l: null, m: [['HTML', '<small>Envío gratis</small>']], s: 'Envío gratis', nota: 'Si cambian el texto en el panel, cambia en la página. Tú no tocas el código.' },
      ],
    },
    quiz: {
      pregunta: "Tu control se llama 'euros', pero en render() lees $datos['precio']. ¿Qué pasa?",
      opciones: ['Elementor lo corrige', 'No sale el valor: los nombres no coinciden', 'Sale el valor por defecto'],
      correcta: 1,
      porque: [
        'Elementor no adivina nombres.',
        "Eso es. En la lista existe 'euros', no 'precio'. PHP avisa de una clave que no existe.",
        "El valor por defecto se guarda con el nombre del control, 'euros'.",
      ],
    },
    guiado: {
      enunciado: 'Completa un widget que enseña una dirección.',
      codigo: `class Ruta_Mapa ___ \\Elementor\\Widget_Base {
    protected function ___() {
        $d = $this->___();
        echo '<address>' . ___( $d['calle'] ) . '</address>';
    }
}`,
      huecos: [
        { ok: ['extends'], pista: 'La palabra que dice de qué clase parte la tuya.' },
        { ok: ['render'], pista: 'El método que pinta el widget en la página.' },
        { ok: ['get_settings_for_display'], pista: 'Trae los ajustes del panel, listos para mostrar.' },
        { ok: ['esc_html'], pista: 'Antes de imprimir, se escapa.' },
      ],
    },
  },
};
