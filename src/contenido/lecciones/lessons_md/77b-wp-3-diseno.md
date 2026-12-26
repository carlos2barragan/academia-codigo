---
id: l-wp-diseno
grupo: wordpress
min: 15
titulo: Diseñar bien con Elementor: colores globales, plantillas, móvil y CSS
resumen: Define la marca una sola vez, reutiliza piezas con plantillas y clases, adapta la página a tableta y móvil, y añade CSS propio sin necesitar Elementor Pro.
practica: wp-3, wp-4
objetivos:
- Cambiar los colores y las letras de toda la web desde un solo sitio.
- Adaptar una página a tableta y móvil con los puntos de ruptura de Elementor.
- Escribir CSS para tus clases y saber dónde pegarlo.
clave:
- Nunca elijas un color a mano en cada widget: usa los globales.
- Tableta es hasta 1024px y móvil hasta 767px.
- La clase se escribe sin punto en Elementor y con punto en el CSS.
- El campo CSS personalizado y la palabra selector son de Elementor Pro.
---
## La marca, en un solo sitio
Imagina una web con 40 botones verdes. El cliente dice: "mejor azul". Si elegiste el color en cada botón, te esperan 40 cambios. Con un **color global**, es uno.

En el editor, abre **Ajustes del sitio** (el icono de los controles, en la barra superior). Lo que más usarás:

- **Colores globales**: vienen cuatro, **Principal**, **Secundario**, **Texto** y **Énfasis**. Cambia sus valores por los de la marca. Con **Añadir color** creas más.
- **Fuentes globales**: la letra, el tamaño y el grosor de los títulos y del texto.
- **Botones**, dentro de **Estilo del tema**: cómo se ven por defecto.
- **Identidad del sitio**: nombre, logo e icono de la pestaña.

Al dar color a un widget, pulsa el icono del **globo** y elige uno global. Así queda conectado.

Dos consejos: pocos colores (tres y un gris suelen bastar) y buen **contraste**. Un texto gris claro sobre blanco no se lee al sol. La norma de accesibilidad WCAG pide un contraste de al menos 4.5 a 1 en el texto normal. Hay comprobadores gratis en internet.

## Los elementos nuevos tienen su propio sistema
Los **elementos atómicos** de la versión 4 usan **Clases** y **Variables** que creas en el propio editor, con el **Gestor de clases**. No sirven para los widgets clásicos. Si heredas una web, mira primero con qué tipo de elementos está hecha.

## Reutilizar piezas
Copiar y pegar sirve una vez. Para no repetir trabajo tienes varias formas:

| Quiero | Uso |
| --- | --- |
| Otra igual al lado | Clic derecho > **Duplicar** |
| El mismo aspecto en otro widget | **Copiar** y luego **Pegar estilo** |
| La misma franja en otra página | Clic derecho > **Guardar como plantilla** |
| El mismo detalle de CSS en muchos sitios | Una **clase** |

Las plantillas guardadas aparecen en la biblioteca, en la pestaña **Plantillas**, y se pueden exportar a otro sitio. Ojo: al insertar una plantilla se crea una **copia**. Si después cambias la plantilla, las copias no cambian.

## La vista móvil
En muchos negocios, la mayoría de las visitas llega desde el teléfono. Un **punto de ruptura** es el ancho en el que cambia el diseño. Elementor trae estos:

| Dispositivo | Ancho de la pantalla |
| --- | --- |
| Escritorio | Más de 1024px |
| **Tableta** | Hasta **1024px** |
| **Móvil** | Hasta **767px** |

Se pueden cambiar en **Ajustes del sitio > Disposición > Puntos de ruptura**, pero rara vez hace falta.

Trabaja en este orden:

- Diseña en escritorio.
- Pulsa el icono de tableta en la barra superior y corrige lo que falle.
- Pulsa el icono de móvil y repite.

Los controles con un **icono de pantalla** guardan un valor por dispositivo: tamaño de letra, relleno, dirección, alineación. Lo que cambias en móvil no toca el escritorio. En cambio, un control **sin** icono, como el texto de un botón, cambia en todos.

Repasa siempre esto en el móvil:

- Los títulos no ocupan media pantalla.
- Las filas pasan a **Columna**.
- Los botones se pueden pulsar con el pulgar.
- Nada se sale por la derecha.
- El orden tiene sentido. Se cambia con **Orden**, en la pestaña **Avanzado**.

En **Avanzado > Adaptabilidad** puedes ocultar un elemento en un dispositivo. Está escondido, pero se descarga igual. No lo uses para tener dos versiones de toda la página.

## Tu CSS: dónde se escribe
A veces los controles no llegan. Entonces escribes CSS. Hay tres sitios:

| Sitio | Precio | Cuándo |
| --- | --- | --- |
| **Apariencia > Personalizar > CSS adicional** | Gratis | Pocas reglas |
| El `style.css` de un tema hijo | Gratis | Proyectos serios: queda en archivos y se puede subir a Git |
| **Avanzado > CSS personalizado** de cada elemento | Elementor Pro | Un detalle de un solo elemento |

En el campo de Pro, la palabra `selector` significa "este elemento":

~~~
selector .elementor-heading-title {
  text-decoration: underline;
}
~~~

Fuera de ese campo, `selector` no significa nada. Allí necesitas una clase tuya.

## Clases, paso a paso
- Selecciona el widget o el contenedor.
- Abre **Avanzado** y busca **Clases CSS**.
- Escribe `foto-equipo`, **sin punto**.
- En CSS adicional, escribe la regla **con punto**:

~~~
.foto-equipo img {
  filter: grayscale(1);
  transition: filter 0.3s;
}
.foto-equipo:hover img {
  filter: grayscale(0);
}
~~~

`:hover` significa "con el ratón encima" y `transition` hace que el cambio sea suave. Va pegado a la clase: con un espacio delante significaría otra cosa.

¿Por qué `.foto-equipo img` y no solo `.foto-equipo`? Porque la clase está en la **caja** del widget y la imagen está **dentro**. Para saber qué hay dentro, clic derecho sobre la página publicada > **Inspeccionar**. Los nombres más útiles son `.elementor-heading-title` en los títulos y `.elementor-button` en los botones.

## Variables: valores con nombre
Una **variable CSS** guarda un valor para usarlo en varios sitios. Elementor crea las de tus colores globales:

~~~
:root {
  --hueco-foto: 18px;
}
.foto-equipo {
  margin-bottom: var(--hueco-foto);
  color: var(--e-global-color-text);
}
~~~

`:root` es la página entera. Los otros colores se llaman `--e-global-color-primary`, `--e-global-color-secondary` y `--e-global-color-accent`.

## CSS para un tamaño de pantalla
Se usa una caja `@media`. Lo de dentro solo se aplica si se cumple la condición:

~~~
.lema { letter-spacing: 4px; }

@media (max-width: 1024px) {
  .lema { letter-spacing: 2px; }
}
~~~

`max-width: 1024px` significa "1024 o menos". Un teléfono de 390px cumple la condición de la tableta **y** la del móvil. Cuando dos reglas iguales compiten, gana la última. Por eso se escribe de grande a pequeño, con el móvil al final.

## Mi CSS no hace nada
Revisa en este orden:

- ¿La clase está escrita igual en los dos sitios, sin punto en Elementor?
- ¿Falta una llave `}`? Una sola rompe lo que viene después.
- ¿El widget tiene ese valor puesto en la pestaña **Estilo**? El CSS que genera Elementor para ese elemento es más **específico** y gana. Vacía ese control y tu regla funcionará.
- ¿Hay una caché? Prueba en una ventana privada y vacía la caché.

Usa `!important` solo como último recurso: fuerza tu regla, pero la siguiente persona lo tendrá más difícil para cambiarla.
