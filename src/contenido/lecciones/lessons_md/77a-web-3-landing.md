---
id: l-web-landing
grupo: web
min: 14
titulo: Qué es una landing page y cómo se hace una que convence
resumen: En qué se diferencia de una web normal, qué secciones lleva y por qué, cómo escribir los textos y dónde está el límite entre convencer y engañar.
practica: web-7, web-8
objetivos:
- Explicar qué es una landing page y cuándo hace falta.
- Ordenar sus secciones según las dudas de la persona.
- Convertir características en beneficios.
- Usar prueba social sin inventar nada.
clave:
- Una landing tiene un solo objetivo y una sola acción principal.
- La característica habla del producto; el beneficio habla de la persona.
- El texto del botón dice qué pasa al pulsarlo.
- Las opiniones inventadas engañan y pueden ser ilegales.
---
## Qué es una landing page
**Landing page** significa "página de aterrizaje". Es la página a la que llega alguien después de pulsar un anuncio, un enlace de una red social o un correo. Tiene **un solo objetivo**: que esa persona haga una cosa concreta.

A esa cosa se le llama **conversión**: reservar una mesa, dejar el correo, comprar, descargar una guía.

| | Web normal | Landing page |
| --- | --- | --- |
| Objetivo | Varios: informar, vender, dar soporte | Uno solo |
| Páginas | Muchas | Normalmente una |
| Menú | Completo | Ninguno o muy corto |
| Visitas | Llegan de todas partes | Llegan de un anuncio o enlace concreto |
| Textos | Para públicos distintos | Para una persona concreta |

Una web es como una tienda con pasillos. Una landing es como un puesto en una feria: un producto, un mensaje y una persona que te atiende.

Hacer landings es un trabajo frecuente para quien empieza. Las piden negocios pequeños, cursos, eventos y productos nuevos.

## Antes de escribir código
Responde estas preguntas en una hoja. Si el proyecto es para un cliente, házselas:

1. ¿Para quién es? Una persona concreta, no "todo el mundo".
2. ¿Qué problema tiene?
3. ¿Qué gana con esto?
4. ¿Qué quiero que haga? Una sola acción.
5. ¿Qué dudas la frenan?
6. ¿Qué pruebas reales tengo?

## La estructura
Cada sección contesta una duda, en el orden en que suele aparecer:

| Sección | Duda que contesta |
| --- | --- |
| Portada (**hero**) | ¿Qué es esto y qué gano? |
| Beneficios | ¿Me sirve a mí? |
| Cómo funciona | ¿Es fácil? |
| Prueba social | ¿Puedo fiarme? |
| Precio u oferta | ¿Cuánto me cuesta? |
| Preguntas frecuentes | ¿Y si...? |
| Llamada final | Vale, ¿qué hago? |

No todas son obligatorias. Para apuntarse a una charla gratis bastan tres o cuatro. Cuanto más cuesta la decisión, más explicaciones hacen falta.

## La portada
Es lo primero que se ve, sin mover la página. Lleva cuatro piezas:

- **Titular**: el beneficio principal, en una frase. Es el `h1`.
- **Texto de apoyo**: cómo se consigue, con datos concretos.
- **Llamada a la acción** (**CTA**, del inglés call to action): el botón principal.
- **Imagen**: el producto o el resultado. Mejor una foto real que una de catálogo.

Este sería el guion de una escuela de natación:

~~~
Titular:   Pierde el miedo al agua antes del verano
Apoyo:     Clases para adultos en grupos de tres, en una piscina templada.
Botón:     Pedir una clase de prueba
~~~

## Escribir para convencer: beneficios
Escribir textos que llevan a una acción se llama **copywriting**. Su regla principal es hablar de lo que gana la persona.

| Característica | "¿Y eso de qué me sirve?" | Beneficio |
| --- | --- | --- |
| Mochila de 900 gramos | No pesa | Llega al final del día sin dolor de hombros |
| Copia de seguridad automática | No tengo que acordarme | Si pierdes el móvil, conservas tus fotos |
| Abierto hasta las 22 h | Puedo ir al salir de trabajar | Entrena sin cambiar tu horario |

No borres las características: ponlas después, para que el beneficio sea creíble.

Más reglas que funcionan:

- Usa las palabras del cliente. Si él dice "se me cae la conexión", no escribas "optimizamos la conectividad".
- Sé concreto. "En 48 horas" es mejor que "muy rápido".
- Escribe de tú a tú y con frases cortas.
- Haz la **prueba del intercambio**: si tu titular sirve para otro negocio, cámbialo. "Calidad y confianza" sirve para todos, así que no dice nada.

## El botón
- Empieza con un verbo y di qué pasa: "Pedir presupuesto", "Descargar la guía". Evita "Enviar" o "Haz clic aquí".
- Usa una sola acción principal. Puedes repetir el mismo botón más abajo, pero no pongas cinco acciones distintas.
- Que se vea: un color que contraste y relleno suficiente para pulsarlo con el dedo.
- Si lleva a otro lugar, es un enlace (`a`). Si envía un formulario, es un `button`.

Para saltar a otra parte de la misma página, el `href` lleva una almohadilla y el `id` del destino:

~~~
<a href="#tarifas">Ver las tarifas</a>
...
<section id="tarifas">...</section>
~~~

## Prueba social honesta
La **prueba social** son las señales de que otras personas ya confían: opiniones, números, casos, logotipos de clientes.

Funciona porque es verdad. Estas son las reglas:

- **No inventes** opiniones, clientes ni cifras. Engaña a la persona, y las leyes de consumo de muchos países lo prohíben.
- Pide **permiso** antes de publicar el nombre, la foto o las palabras de alguien.
- Copia la cita tal como la dijo.
- No uses trucos de presión falsos, como "¡quedan 2 plazas!" cuando quedan cuarenta.

¿Aún no tienes clientes? Enseña otra cosa que sea cierta: fotos de tu trabajo, cómo lo haces paso a paso, quién eres, o una garantía que vas a cumplir. En un proyecto de práctica, escribe claramente que el negocio es inventado.

En HTML, una cita va en `blockquote`, y el nombre de quien habla, al lado.

## Preguntas frecuentes sin JavaScript
HTML ya trae una caja que se abre y se cierra. Este ejemplo es de un camping:

~~~
<details>
  <summary>¿Se admiten perros?</summary>
  <p>Sí, con correa y hasta dos por parcela.</p>
</details>
~~~

El texto de `summary` se ve siempre. El resto aparece al pulsarlo, y funciona también con el teclado.

Escribe dudas de verdad: precio, plazos, devoluciones, qué pasa si cancelas. Si contestas a una objeción incómoda con claridad, ganas confianza. Y si un dato es decisivo, como un coste extra, no lo escondas aquí: ponlo a la vista.

## Cómo saber si va bien encaminada
Haz la **prueba de los cinco segundos**. Enseña la portada a alguien que no conozca el proyecto, durante cinco segundos. Después pregunta: ¿qué ofrecen?, ¿para quién es?, ¿qué tenías que pulsar? Si no lo sabe, cambia el titular antes de tocar los colores.
