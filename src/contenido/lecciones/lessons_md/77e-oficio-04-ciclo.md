---
id: l-software-ciclo
grupo: oficio
min: 5
titulo: Del primer requisito al mantenimiento de una aplicación
resumen: Practica análisis, diseño, programación, pruebas, publicación y seguimiento de errores.
practica:
objetivos:
- Convertir una necesidad en un cambio que se pueda comprobar.
clave:
- Un criterio de aceptación describe un resultado observable.
- Una incidencia útil incluye los pasos, el resultado esperado y el real.
- Los pasos de reproducción ayudan a comprobar si una corrección resolvió el fallo.
---
Un comercio te pide «mejorar el carrito». Esa frase aún no te permite saber cuándo terminaste. Pregunta qué problema encuentra la persona al comprar.

## Define algo comprobable
El cliente quiere modificar cantidades. Escribe esta regla en una tarjeta de trabajo. «Si cambio de dos a tres cafés a $4000 cada uno, el total pasa de $8000 a $12 000 sin recargar la página».

## Construye en pasos pequeños
1. Dibuja los controles para sumar y restar. Decide con el comercio qué ocurrirá al llegar a cero.
2. Implementa el cálculo por separado de los botones. Registra el cambio con Git y enlázalo a la tarjeta.
3. Prueba con una unidad, tres unidades y el límite acordado. Comprueba también el manejo con teclado.
4. Revisa la versión de prueba antes de publicar. Anota la versión y cómo volver a la anterior si algo falla.
5. Después de publicar, comprueba si se completan los pedidos y registra los errores para reproducirlos.

## Tu primera incidencia
El total queda en $8000 al subir de dos a tres cafés. Escribe un informe de tres líneas antes de leer el ejemplo.

- **Pasos.** En la versión de prueba, agrega dos cafés de $4000 y pulsa + una vez.
- **Esperado.** Tres cafés y $12 000.
- **Real.** Aparecen tres cafés pero el total sigue en $8000.
