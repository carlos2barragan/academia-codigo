---
id: l-wp-codigo
grupo: wordpress
min: 17
titulo: Tu propio código: tema hijo, functions.php, shortcodes y el Loop
resumen: El PHP justo para empezar, cómo crear un tema hijo que sobrevive a las actualizaciones, cargar estilos con ganchos, hacer shortcodes seguros y pintar entradas con el Loop.
practica: wp-5, wp-6, wp-7, wp-8
objetivos:
- Leer y escribir el PHP básico que usa WordPress.
- Crear un tema hijo y cargar sus estilos de la forma correcta.
- Hacer un shortcode que escape su salida y una plantilla con el Loop.
clave:
- Nunca edites el tema padre: la próxima actualización borra tus cambios.
- add_action le dice a WordPress cuándo ejecutar tu función.
- Todo lo que se imprime se escapa, justo al imprimirlo.
- Dentro del Loop, lo primero es the_post().
---
## Cuándo hace falta código
Con Elementor llegas lejos. El código aparece cuando quieres algo que ningún control hace, o cuando un plugin enorme es demasiado para una tarea pequeña. En las ofertas de trabajo marca la diferencia entre "monto páginas" y "desarrollo en WordPress".

Practica solo en tu sitio local. Un error de PHP puede dejar la web en blanco.

## El PHP justo para empezar
~~~
<?php
$ciudad = 'Quito';                       // una variable empieza por $
$frase  = 'Vivo en ' . $ciudad;          // el punto pega textos

$libro = array(                          // lista con nombres
    'titulo'  => 'Momo',
    'paginas' => 300,
);
echo $libro['titulo'];                   // echo imprime: Momo

function doble( $n ) {                   // una función
    return $n * 2;                       // return devuelve
}
~~~

- El código va después de `<?php`. Si el archivo es solo PHP, no se cierra.
- Cada orden acaba en **punto y coma**. Olvidarlo es el error número uno.
- `array( ... )` y `[ ... ]` son lo mismo.
- **echo** imprime en la página. **return** entrega el valor a quien llamó a la función.
- `$objeto->algo()` le pide algo a un objeto.

## Tema hijo
Si cambias los archivos de un tema, la próxima actualización los borra. Un **tema hijo** hereda todo del **padre** y añade lo tuyo. Está en `wp-content/themes/`:

~~~
wp-content/themes/
  astra/                 <- el padre: no se toca
  floristeria-vega/      <- el hijo
    style.css            <- obligatorio
    functions.php        <- opcional
~~~

El `style.css` empieza con una **cabecera**, un comentario que WordPress lee:

~~~
/*
Theme Name: Floristería Vega
Template: astra
Version: 0.3.0
Text Domain: floristeria-vega
*/
~~~

| Línea | Qué es |
| --- | --- |
| `Theme Name` | El nombre que se ve en Apariencia > Temas. |
| `Template` | La **carpeta** del padre, no su nombre bonito. Lo convierte en hijo. |
| `Version` | El número de tu versión. |
| `Text Domain` | El identificador para las traducciones. |

El CSS normal va **debajo**, fuera del comentario. Luego activa el hijo en **Apariencia > Temas**. El padre tiene que seguir instalado.

Para encontrar la carpeta en Local, usa el botón que abre la carpeta del sitio (**Go to site folder**) y entra en `app/public/wp-content/themes`.

## Ganchos: tu turno para hablar
WordPress hace siempre los mismos pasos para montar una página. En ciertos puntos avisa: "voy a cargar los estilos", "estoy en el pie". Cada aviso es un **gancho** (hook).

Con **add_action** te apuntas a un aviso:

~~~
function vega_nota_pie() {
    echo '<p>Envíos a toda la ciudad</p>';
}
add_action( 'wp_footer', 'vega_nota_pie' );
~~~

El primer texto es el momento. El segundo, el nombre de tu función, entre comillas y **sin paréntesis**. Escribir la función no la ejecuta: WordPress la llamará cuando llegue el momento.

Fíjate en `vega_`. Es un **prefijo**. Si otro plugin tuviera una función con el mismo nombre, el sitio fallaría.

Hay otro tipo de gancho, el **filtro** (`add_filter`): recibe un valor, lo cambia y lo devuelve.

## Cargar estilos bien
No se escribe la etiqueta `<link>` a mano. Se pone la hoja en una **cola** y WordPress la imprime en orden y sin repetir. La función es `wp_enqueue_style` y recibe, por orden:

| Dato | Qué es | Ejemplo |
| --- | --- | --- |
| Nombre | Un identificador único | `'vega-fuentes'` |
| Dirección | Dónde está el archivo | Una URL o una función que la devuelve |
| Dependencias | Hojas que deben ir antes | `array()` si no hay |
| Versión | Se añade a la dirección | `'1.2'` |

Dos funciones ayudan. `get_stylesheet_uri()` devuelve la dirección del `style.css` del tema activo, que es tu hijo. Y `wp_get_theme()` devuelve la ficha del tema: con `->get( 'Name' )` lees su nombre y, de la misma forma, cualquier otra línea de la cabecera.

¿Para qué sirve la versión? El navegador guarda copias de los archivos. Si la versión cambia, la dirección cambia y pide el archivo nuevo. Por eso conviene leerla de la cabecera.

El momento correcto es el gancho `wp_enqueue_scripts`. El nombre dice scripts, pero es también el de los estilos. No lo confundas con la función, que va en singular.

## Un shortcode
Un **shortcode** es una palabra entre corchetes que se cambia por lo que devuelve una función. En Elementor se pone con el widget **Shortcode**:

~~~
// [telefono pais="Perú"]
function vega_telefono( $atts ) {
    $datos = shortcode_atts( array( 'pais' => 'Ecuador' ), $atts, 'telefono' );
    return '<em>Atendemos en ' . esc_html( $datos['pais'] ) . '</em>';
}
add_shortcode( 'telefono', 'vega_telefono' );
~~~

- `$atts` trae lo que escribieron en los corchetes.
- `shortcode_atts` lo mezcla con tus **valores por defecto**.
- La función **devuelve** el texto con return. Con echo, aparecería fuera de su sitio.

## Escapar: la regla que no se salta
Si imprimes un texto tal cual y alguien metió código en él, ese código se ejecuta en el navegador de tus visitas. Ese ataque se llama **XSS**. **Escapar** convierte los símbolos peligrosos en letras inofensivas.

| Dónde va el dato | Función |
| --- | --- |
| Entre etiquetas: `<p>AQUÍ</p>` | `esc_html()` |
| En un atributo: `title="AQUÍ"` | `esc_attr()` |
| En una dirección: `href="AQUÍ"` | `esc_url()` |

Se escapa **al final**, justo al mostrar. Aunque el dato venga de tu propia base de datos.

## El Loop
Una **plantilla** es un archivo del tema que pinta un tipo de pantalla. WordPress elige cuál usar por su nombre: `single.php` para una entrada, `page.php` para una página, `home.php` para la lista del blog. Si el tema hijo tiene ese archivo, se usa el suyo.

**El Loop** es el bucle que recorre las entradas:

~~~
<?php while ( have_posts() ) : the_post(); ?>
    <p>Escrito por <?php the_author(); ?></p>
<?php endwhile; ?>
~~~

- `have_posts()` pregunta si quedan entradas.
- `the_post()` coge la siguiente. Si la olvidas, el bucle no acaba nunca.
- `the_title()`, `the_excerpt()` (el resumen) y `the_permalink()` (la dirección) imprimen solas. Las que empiezan por `get_` devuelven el dato: necesitan echo, y tú escapas.

`<?php` abre el código y `?>` vuelve al HTML. Se puede abrir PHP incluso dentro de un atributo. Un bloque con dos puntos se cierra con `endwhile;` o `endif;`, y entre medias puede ir `else :`.

La cabecera y el pie del sitio se piden con `get_header()` y `get_footer()`, así no los repites en cada plantilla.

## Cuando sale la pantalla en blanco
- Abre `wp-config.php`, en la raíz del sitio, y pon `WP_DEBUG` en `true` para ver el error. En una web publicada, déjalo en `false`.
- Lee el mensaje: dice el archivo y la línea. Mira también la línea **anterior**, donde suele faltar el punto y coma.
- Si no puedes entrar al panel, cambia el nombre de la carpeta de tu tema hijo. WordPress dejará de cargarlo y podrás entrar.
