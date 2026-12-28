---
id: l-posicion-css
grupo: web
min: 5
titulo: Posicionamiento CSS sin tapar el contenido
resumen: Coloca etiquetas y menús con position, relative, absolute, fixed y sticky.
practica:
objetivos:
- Elegir la referencia de posición de una etiqueta.
clave:
- Para ordenar filas o columnas empieza con Flexbox o Grid.
- Un elemento absoluto sale del flujo y no reserva espacio.
- Un elemento fijo puede ocultar contenido al aumentar el zoom.
---
Una cafetería quiere poner «Nuevo» sobre la foto de una bebida. Si la etiqueta se mueve al cambiar el ancho de pantalla, revisa primero a qué caja está anclada.

## Prueba en un archivo HTML
~~~
<style>
  .producto { position: relative; padding: 3rem 1rem 1rem; background: #def; color: #123; }
  .sello { position: absolute; top: 8px; right: 8px; }
</style>
<article class="producto">
  <strong class="sello">Nuevo</strong>
  Café de origen
</article>
~~~
Duplica el artículo. Cada sello queda dentro de su tarjeta porque el artículo es su antepasado posicionado más cercano. Quita `position: relative` y observa cómo los dos sellos se superponen.

## Elige según el movimiento
- **static** sigue el orden normal. Es el valor inicial.
- **relative** conserva su espacio original aunque lo desplaces.
- **absolute** sirve para superponer el sello.
- **fixed** suele mantener un botón en la misma zona de la ventana al desplazarte.
- **sticky** acompaña el contenido hasta un límite como `top: 0` y queda sujeto a su contenedor.

## Comprueba
Aumenta el zoom al 200 %. Si el sello cubre el nombre, deja que ambos ocupen espacio en una fila flexible con salto de línea. Subir el z-index solo cambia cuál aparece encima.
