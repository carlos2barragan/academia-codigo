---
id: l-wp-landing
grupo: wordpress
min: 16
titulo: Tu primera landing con Elementor, de cero a publicada
resumen: Instala Elementor, planea la página como un árbol de contenedores y widgets, y monta paso a paso el hero, los beneficios, los testimonios, el formulario y el pie.
practica: wp-2
objetivos:
- Instalar Elementor y saber qué trae gratis y qué es de Pro.
- Planear una landing antes de abrir el editor.
- Montar una landing completa con contenedores.
clave:
- Primero el plan en texto y después el editor.
- Un contenedor ordena; un widget muestra algo.
- Una landing tiene un solo objetivo y un solo H1.
- En la versión gratis, el formulario se pone con un plugin y un shortcode.
---
## Qué es Elementor
**Elementor** es un plugin para diseñar páginas viendo el resultado mientras trabajas. Arrastras piezas, cambias colores y publicas, sin escribir código. A esto se le llama **constructor visual**.

Para instalarlo:

- **Apariencia > Temas > Añadir tema**: busca **Hello Elementor**, instálalo y actívalo. Es un tema casi vacío, pensado para que el diseño lo ponga Elementor.
- **Plugins > Añadir plugin**: busca **Elementor**, pulsa **Instalar ahora** y **Activar**.
- Si aparece un asistente de bienvenida, puedes saltarlo.

## Qué es gratis y qué es Pro
| | Gratis | Pro |
| --- | --- | --- |
| Editor visual, contenedores y vista móvil | Sí | Sí |
| Widgets básicos: encabezado, texto, imagen, botón, iconos | Sí | Sí |
| Colores y fuentes globales | Sí | Sí |
| Guardar tus plantillas | Sí | Sí |
| Widget de formulario | No | Sí |
| Diseñar cabecera, pie y blog (Theme Builder) | No | Sí |
| Ventanas emergentes (popups) | No | Sí |
| CSS personalizado en cada elemento | No | Sí |

Todo lo de esta ruta se puede hacer con la versión gratis.

## Dos generaciones de elementos
Si instalas Elementor hoy, verás arriba del panel un grupo llamado **Elementos atómicos**: Flexbox, Bloque div, Encabezado, Párrafo. Son la generación nueva, que llegó con la versión 4. Más abajo están **Disposición**, con el **Contenedor**, y **Básico**, con los widgets de siempre.

Las dos conviven en la misma página. Aquí usamos el Contenedor y los widgets clásicos: son los que encontrarás en la mayoría de webs ya hechas y en casi todos los tutoriales. Las ideas son las mismas en los dos.

## Contenedor y widget
Un **contenedor** es una caja que ordena lo que lleva dentro. Un **widget** es una pieza con contenido. Un contenedor puede llevar otros contenedores.

En la pestaña **Disposición** de un contenedor decides:

- **Ancho del contenido**: **Caja** (centrado, con un máximo) o **Ancho completo**.
- **Dirección**: en **Fila**, uno al lado de otro. En **Columna**, uno debajo de otro.
- **Contenido justificado**: cómo se reparten en esa dirección.
- **Alinear elementos**: cómo se colocan en la otra dirección.
- **Huecos**: el espacio entre ellos.

Si sabes CSS, es **Flexbox** con botones.

## Primero, el plan
Escribe la página como un árbol antes de abrir el editor. La **sangría** (los espacios del principio) dice qué va dentro de qué. Así sería el plan de un taller de bicis:

~~~
Contenedor: portada
  Encabezado H1: Tu bici lista en 24 horas
  Editor de texto: Recogemos y entregamos en tu casa
  Botón: Pide cita
Contenedor: opiniones
  Recomendación: "Rápidos y honestos", Iván
~~~

Una landing contesta dudas en orden:

| Franja | Duda que resuelve |
| --- | --- |
| **Hero** (lo primero que se ve) | ¿Qué es esto y qué hago? |
| **Beneficios** | ¿Qué gano yo? |
| **Testimonios** | ¿Le funcionó a otras personas? |
| **Formulario** | Vale, ¿cómo empiezo? |
| **Pie** | ¿Quién está detrás? |

## Crear la página
- **Páginas > Añadir página**. Ponle título y guarda el borrador.
- Pulsa **Editar con Elementor**.
- Abre **Ajustes de página** (el engranaje). En **Estructura de página** elige **Elementor ancho completo**, que conserva la cabecera y el pie del tema. **Lienzo de Elementor** los quita: es útil si no quieres distracciones.
- Abre el panel **Estructura**. Ahí verás tu árbol crecer.

## Hero
- Arrastra un **Contenedor**. Dirección: **Columna**. Altura mínima: 70vh, que es el 70 % del alto de la pantalla.
- En **Contenido justificado** y **Alinear elementos**, elige centrar.
- Añade un **Encabezado**. En **Etiqueta HTML**, elige **H1**. Solo debe haber uno en la página.
- Añade un **Editor de texto** con una frase y un **Botón**.
- En **Enlace** del botón escribe `#apuntarse`. Lo conectaremos después.
- En la pestaña **Estilo** del contenedor, pon un fondo. Si es una foto, añade una capa oscura para que el texto se lea.

Escribe el título pensando en la persona, no en tu negocio. "Duerme mejor en un mes" dice más que "Bienvenidos a nuestra web".

## Beneficios
- Otro contenedor, con un **Encabezado** en **H2** para el título de la franja.
- Dentro, un contenedor más con dirección **Fila**.
- Añade una **Caja de icono**: lleva icono, título y descripción.
- Cambia sus colores hasta que te guste. Luego clic derecho > **Duplicar**, dos veces. Así las tres son iguales.
- Activa la **Envoltura** en la fila: si no caben, saltan a la línea siguiente.

## Testimonios
El widget se llama **Recomendación**. Lleva frase, foto, nombre y cargo. Usa testimonios **reales** y pide permiso. Inventarlos engaña a la gente y, en muchos países, es ilegal.

## Formulario
El widget de formulario es de Pro. Gratis se hace así:

- Instala un plugin de formularios, por ejemplo **Contact Form 7** o **WPForms Lite**.
- Crea el formulario con los campos justos: nombre y correo suelen bastar. Cada campo de más quita envíos.
- El plugin te da un **shortcode**, un texto entre corchetes.
- En Elementor, arrastra el widget **Shortcode** y pégalo.
- En el contenedor, abre **Avanzado** y escribe `apuntarse` en **ID de CSS**, sin almohadilla. Ahora el botón del hero baja hasta aquí.

Pide el consentimiento para guardar datos y enlaza tu política de privacidad. Después **envía una prueba**. En muchos servidores, los correos de WordPress no llegan o caen en spam. Se arregla con un plugin de **SMTP**, que los envía desde una cuenta de correo real.

## Pie
Un contenedor con la dirección, el aviso legal y el widget **Iconos sociales**. No llenes el pie de enlaces: cada uno es una salida.

## Revisar y publicar
- Pulsa el icono de móvil en la barra superior y repasa la página entera. En la próxima lección lo harás a fondo.
- Prueba todos los botones con **Previsualizar cambios**.
- Pulsa **Publicar**.

Si algo se rompe, abre **Historial**: puedes deshacer pasos o volver a una revisión anterior.

## Errores de principiante
- Cajas dentro de cajas sin necesidad. La página pesa más y cuesta ordenarla.
- Usar el widget Espaciador para todo. Mejor el **Relleno** y los **Huecos** del contenedor.
- Fotos de 5 MB. Redúcelas antes de subirlas.
- Tres botones con tres objetivos distintos. Una landing, un objetivo.
