---
id: l-web-css
grupo: web
min: 15
titulo: CSS: cajas, flexbox, grid y móvil primero
resumen: Cómo elegir elementos, darles color y espacio, colocarlos en filas o cuadrículas y hacer que la página se adapte a cualquier pantalla.
practica: web-4, web-5, web-6
objetivos:
- Escribir reglas con selectores de etiqueta y de clase.
- Entender cuánto mide una caja y por qué.
- Elegir entre flexbox y grid.
- Adaptar una página empezando por el móvil.
clave:
- Una regla dice a quién (selector) y qué (propiedades).
- padding es el espacio de dentro; margin es el de fuera.
- Flexbox ordena en una línea; grid ordena en filas y columnas.
- Escribe primero el estilo del móvil y añade cambios con min-width.
---
## Una regla: a quién y qué
**CSS** es el lenguaje que decide el aspecto: colores, tamaños y posiciones. Se escribe en **reglas**:

~~~
.anuncio {
  color: darkred;
  font-size: 1.2rem;
}
~~~

- `.anuncio` es el **selector**: dice a quién.
- `color` es una **propiedad** y `darkred` es su **valor**.
- Cada línea termina en punto y coma.

El CSS puede ir en un archivo aparte o dentro de la etiqueta `style`, en `head`. En estos retos usarás `style`, para tenerlo todo en un solo archivo.

## Selectores
| Selector | A quién elige |
| --- | --- |
| `p` | A todos los párrafos. |
| `.anuncio` | A lo que tenga `class="anuncio"`. |
| `#mapa` | Al elemento con `id="mapa"`. |
| `.anuncio a` | A los enlaces que están dentro de un anuncio. |
| `h2, h3` | A los h2 y a los h3. |
| `a:hover` | A un enlace mientras el ratón está encima. |
| `a:focus-visible` | A un enlace cuando llegas a él con el teclado. |

Para dar estilo, usa casi siempre **clases**. Una clase se puede repetir en muchos elementos, y un elemento puede tener varias: `class="anuncio grande"`.

Si dos reglas dicen cosas distintas sobre el mismo elemento, gana la más **específica**: una clase gana a una etiqueta. Si empatan, gana la que está escrita más abajo.

## Todo es una caja
Para el navegador, cada elemento es una caja con capas:

~~~
┌──────────── margin (separación con los demás) ────────────┐
│  ┌───────── border (el borde) ─────────────────────────┐  │
│  │  ┌────── padding (relleno, espacio de dentro) ───┐  │  │
│  │  │               contenido                       │  │  │
│  │  └───────────────────────────────────────────────┘  │  │
│  └─────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────┘
~~~

Hay una trampa. Si escribes `width: 300px` y `padding: 20px`, la caja mide 340px: el navegador suma el relleno. Con `box-sizing: border-box`, los 300px ya incluyen el relleno y el borde. Por eso casi todos los proyectos empiezan aplicándolo a todo con el selector `*`.

`padding` y `margin` aceptan varios valores: `padding: 10px 20px` son 10px arriba y abajo, y 20px a los lados.

## Medidas
| Unidad | Qué es | Úsala para |
| --- | --- | --- |
| `px` | Un punto de la pantalla | Bordes y detalles pequeños |
| `rem` | El tamaño de letra base (normalmente 16px) | Letra y espacios |
| `%` | Una parte de la caja que lo contiene | Anchos |
| `fr` | Una parte del espacio libre | Columnas de grid |

Con `rem`, si una persona agranda la letra en su navegador, tu página la respeta.

Evita los anchos fijos: `width: 900px` se sale de un móvil. `max-width: 900px` solo pone un tope, y la caja puede encoger.

## Colores que se leen
Un color se puede escribir con su nombre (`navy`) o con un código (`#1e3a8a`). Lo importante es el **contraste**: la diferencia entre la letra y el fondo.

Las normas de accesibilidad piden un contraste de **4,5 a 1** para el texto normal y de **3 a 1** para el texto grande. No hace falta calcularlo a mano: las herramientas del navegador lo dicen al elegir un color. El gris claro sobre blanco casi nunca llega.

Y no uses solo el color para dar información. "Los campos en rojo están mal" no le sirve a quien no distingue el rojo: añade un texto.

## Flexbox: ordenar en una línea
Se activa en la caja que contiene los elementos, y coloca a sus **hijos directos**. Así se hacen los botones de una calculadora de propinas:

~~~
.propinas {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
}
~~~

| Propiedad | Qué decide |
| --- | --- |
| `flex-direction` | Fila (`row`, lo normal) o columna (`column`). |
| `justify-content` | El reparto a lo largo de la línea: `center`, `space-between`, `flex-end`. |
| `align-items` | La posición en el otro sentido: `center`, `flex-start`. |
| `gap` | El hueco entre los elementos. |
| `flex-wrap` | Con `wrap`, pueden pasar a otra línea si no caben. |

¿Los elementos no se ponen en fila? Mira quién es su padre directo. Si están dentro de una lista, el `display: flex` va en la lista.

## Grid: ordenar en filas y columnas
~~~
.horario {
  display: grid;
  grid-template-columns: 100px 1fr;
  gap: 1rem;
}
~~~

Aquí hay dos columnas: una fija de 100px y otra que se queda con el resto.

Tres ayudas para escribir columnas:

- `repeat(3, 1fr)`: tres columnas iguales.
- `minmax(120px, 1fr)`: una medida que no baja de 120px y puede crecer.
- `auto-fit`: en lugar de un número, "las que quepan".

Al combinarlas consigues una cuadrícula que cambia de columnas sola según el ancho. Es lo que practicarás en el reto.

| Quieres | Usa |
| --- | --- |
| Una barra, un grupo de botones, un icono con su texto | Flexbox |
| Una galería, tarjetas alineadas, la estructura de una página | Grid |

Puedes mezclarlos: una cuadrícula de tarjetas, y dentro de cada tarjeta, flexbox.

## Móvil primero
Mucha gente entra desde el móvil. Por eso se escribe **primero** el estilo para la pantalla pequeña y después se añaden cambios para las grandes. Los cambios van en una **media query**:

~~~
.columna {
  padding: 1rem;
}

@media (min-width: 1100px) {
  .columna {
    padding: 3rem;
  }
}
~~~

Se lee así: "si la pantalla mide 1100px o más, usa este otro relleno".

El orden importa. Si pones la regla general debajo de la media query, la regla general gana siempre, porque está más abajo.

No busques la medida de cada modelo de móvil. Estrecha la ventana poco a poco: cuando el diseño se vea mal, ahí hace falta un cambio.

## Comprobar en tu navegador
Pulsa F12 en Chrome, Edge o Firefox para abrir las herramientas. Con ellas puedes:

- Señalar un elemento y ver qué reglas recibe. Las que han perdido salen tachadas.
- Ver el dibujo de su caja, con medidas.
- Simular un móvil.
- Cambiar valores para probar. No se guardan: copia en tu archivo lo que te guste.

## Si algo no funciona
- ¿La clase lleva punto en el CSS y va sin punto en el HTML?
- ¿Falta un punto y coma en la línea anterior?
- ¿Están cerradas todas las llaves? Una media query termina con dos.
- ¿Otra regla más abajo está ganando?
