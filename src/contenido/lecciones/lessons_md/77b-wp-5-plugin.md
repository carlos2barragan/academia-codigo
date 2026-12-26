---
id: l-wp-plugin
grupo: wordpress
min: 15
titulo: Tu primer plugin y tu propio widget de Elementor
resumen: Crea un plugin con su cabecera, añade un tipo de contenido nuevo al Escritorio y programa un widget de Elementor con sus controles, bien registrado y con la salida escapada.
practica: wp-9, wp-10
objetivos:
- Crear y activar un plugin tuyo.
- Añadir un tipo de contenido con register_post_type.
- Programar un widget de Elementor que se pueda editar desde el panel.
clave:
- El aspecto va en el tema; las funciones y los contenidos, en un plugin.
- Los tipos de contenido se registran en el gancho init.
- Si las direcciones nuevas dan 404, guarda los enlaces permanentes.
- Un widget es una clase que hereda de \Elementor\Widget_Base y se registra en elementor/widgets/register.
---
## Tema o plugin: dónde va cada cosa
Hazte una pregunta: si mañana cambio de tema, ¿quiero conservar esto? Si la respuesta es sí, va en un **plugin**. Los proyectos de un arquitecto deben seguir ahí aunque la web cambie de aspecto. El color de un botón, no.

## Un plugin mínimo
Es una carpeta dentro de `wp-content/plugins/` con un archivo PHP:

~~~
wp-content/plugins/
  taller-ruta/
    taller-ruta.php
    widgets/
      nota.php
~~~

El archivo principal empieza con una **cabecera**:

~~~
<?php
/*
Plugin Name: Taller Ruta
Description: Funciones propias del taller.
Version: 0.1.0
*/

defined( 'ABSPATH' ) || exit;
~~~

- `Plugin Name` es la única línea obligatoria. Sin ella, WordPress no ve el plugin.
- `ABSPATH` es una **constante**, un valor fijo que WordPress crea al arrancar. Si no existe, alguien está abriendo el archivo directamente, y `exit` lo corta.
- `||` significa "o si no". También se puede escribir con un `if`, usando `!`, que significa "no".

Guarda el archivo, entra en **Plugins** y pulsa **Activar**. Todavía no hace nada, pero ya es un plugin.

## Un tipo de contenido propio
WordPress trae entradas y páginas. Un **tipo de contenido personalizado** (custom post type) es otro cajón, con su menú en el Escritorio. Ejemplos: recetas, proyectos, eventos.

~~~
function ruta_proyectos() {
    register_post_type(
        'ruta_proyecto',
        array(
            'label'         => 'Proyectos',
            'public'        => true,
            'menu_position' => 20,
            'supports'      => array( 'title', 'editor', 'thumbnail' ),
        )
    );
}
add_action( 'init', 'ruta_proyectos' );
~~~

El primer dato es el **identificador**: con tu prefijo, en minúsculas y con 20 caracteres como máximo. No uses el prefijo `wp_`, que es de WordPress. El segundo es una lista de opciones:

| Opción | Qué hace |
| --- | --- |
| `labels` | Una lista con los nombres: `name` es el plural y `singular_name`, el singular. |
| `public` | Se ve en el Escritorio y se puede visitar. |
| `has_archive` | Crea una página que los lista todos. |
| `show_in_rest` | Lo abre a la API de WordPress. El editor de bloques la necesita. |
| `supports` | Qué partes tiene: título, contenido, imagen destacada. |

El ejemplo usa `label`, con un solo nombre. Con `labels` das el plural y el singular, y es una lista dentro de otra lista. Cuida los paréntesis: cada lista cierra el suyo.

El momento es **init**. Antes es demasiado pronto y WordPress aún no está preparado.

## El 404 que asusta a todo el mundo
Creas un proyecto, pulsas "Ver" y sale "404, no encontrado". No has roto nada: WordPress guarda sus reglas de direcciones y no conoce la nueva. Entra en **Ajustes > Enlaces permanentes** y pulsa **Guardar cambios**, sin tocar nada. Con eso las rehace.

## Un widget de Elementor
Un shortcode funciona, pero la persona que edita tiene que recordar cómo se escribe. Un **widget** se arrastra y tiene campos. Es mucho más cómodo para tu cliente.

Un widget es una **clase** de PHP, un molde con datos y funciones. Sus funciones se llaman **métodos**. El tuyo **hereda** de `\Elementor\Widget_Base` con la palabra `extends`: recibe todo lo que ya sabe hacer un widget. Tú contestas cuatro preguntas:

| Método | Pregunta | Visibilidad |
| --- | --- | --- |
| `get_name()` | ¿Cómo me llamo por dentro? | `public` |
| `get_title()` | ¿Qué título enseño en el panel? | `public` |
| `register_controls()` | ¿Qué se puede editar? | `protected` |
| `render()` | ¿Qué se pinta en la página? | `protected` |

`public` significa que cualquiera puede llamar al método. `protected`, solo la clase y las que heredan de ella. También puedes añadir `get_icon()` y `get_categories()` para elegir el icono y el grupo del panel.

El nombre interno no se cambia nunca. Las páginas guardadas lo usan para encontrar tu widget.

## Controles: los campos del panel
Un **control** es un campo. Va siempre dentro de una **sección**, que se abre y se cierra:

~~~
protected function register_controls() {
    $this->start_controls_section( 'zona_nota', array(
        'label' => 'Nota',
    ) );

    $this->add_control( 'mensaje', array(
        'label'   => 'Mensaje',
        'type'    => \Elementor\Controls_Manager::TEXTAREA,
        'default' => 'Escribe aquí',
    ) );

    $this->end_controls_section();
}
~~~

`$this` significa "este widget". Hay muchos tipos de control. Los más usados son `TEXT` (una línea), `TEXTAREA` (varias), `NUMBER`, `COLOR`, `MEDIA` (una imagen) y `URL`.

## render: pintar en la página
~~~
protected function render() {
    $ajustes = $this->get_settings_for_display();
    echo '<aside>' . esc_html( $ajustes['mensaje'] ) . '</aside>';
}
~~~

`get_settings_for_display()` devuelve una lista con lo que la persona escribió. Cada valor se lee con el **mismo nombre** que diste al control. Aquí sí se usa echo: Elementor espera que el widget imprima. Y siempre, `esc_html()`.

## Registrarlo sin romper el sitio
La clase necesita que Elementor esté cargado. Si la cargas demasiado pronto, PHP no encuentra `Widget_Base` y el sitio cae. Por eso va en **otro archivo**, y se carga cuando Elementor avisa:

~~~
function ruta_widgets( $gestor ) {
    require_once __DIR__ . '/widgets/nota.php';
    $gestor->register( new Ruta_Nota() );
}
add_action( 'elementor/widgets/register', 'ruta_widgets' );
~~~

- `require_once` carga un archivo una sola vez. `__DIR__` es la carpeta actual.
- Elementor te pasa su **gestor de widgets** como dato.
- `new` crea el widget a partir del molde y `register` lo añade al panel.
- Si Elementor está desactivado, el aviso no llega nunca. Tu plugin no hace nada y la web sigue en pie.

Actívalo, abre el editor y busca tu widget por su título. Si no le diste categoría, sale en **General**.

En tutoriales viejos verás `elementor/widgets/widgets_registered` y `register_widget_type`. Son las formas antiguas: usa las de esta lección.

## Antes de darlo por bueno
- Actívalo y desactívalo. El sitio no debe fallar en ningún caso.
- Escribe `<b>hola</b>` en un campo. Si lo ves en negrita, te falta escapar.
- Deja el campo vacío. ¿Se ve raro?
- Míralo en el móvil.
- Sube el plugin a Git. Es tu código y enseñarlo en tu GitHub cuenta mucho en una entrevista.
