---
id: l-web-seo
grupo: web
min: 13
titulo: Que te encuentren, que cargue rápido y saber si funciona
resumen: Los datos que leen los buscadores y las redes, cómo tratar las imágenes para que la página vuele y cómo medir cuántas visitas hacen lo que esperas.
practica: web-9
objetivos:
- Escribir un título y una descripción útiles para buscadores.
- Preparar la tarjeta que sale al compartir el enlace.
- Evitar que las imágenes frenen la página.
- Calcular una tasa de conversión e interpretarla.
clave:
- Cada página lleva un title y una description propios.
- og:image necesita la dirección completa, con https.
- width y height evitan saltos; lazy no va en la imagen principal.
- Tasa de conversión = conversiones entre visitas, por cien.
---
## SEO: ayudar al buscador
**SEO** son las siglas en inglés de "optimización para buscadores". Suena complicado, pero la base es sencilla: que un buscador pueda leer tu página y entender de qué trata.

Lo que más ayuda:

- Un contenido que responda de verdad a lo que la gente busca.
- Un `title` claro y distinto en cada página.
- Títulos ordenados (`h1`, `h2`...) y textos escritos en HTML, no metidos dentro de una foto.
- Imágenes con `alt`.
- Que cargue rápido y se use bien en el móvil.

Nadie puede prometerte el primer puesto. Desconfía de quien lo haga. Además, una página nueva puede tardar días o semanas en aparecer.

## El título y la descripción
Este ejemplo es de un taller de relojes:

~~~
<title>Reparación de relojes antiguos en Cádiz | Tictac</title>
<meta name="description" content="Arreglamos relojes de pared y de bolsillo. Presupuesto gratis en dos días.">
~~~

| | Título | Descripción |
| --- | --- | --- |
| Dónde sale | En la pestaña y en el buscador | A veces, debajo del título en el buscador |
| Qué escribir | Qué ofreces y tu nombre | Un resumen con un motivo para entrar |
| Longitud práctica | Hasta unos 60 caracteres | Entre 50 y 160 caracteres |

No hay un límite oficial. Si el texto es muy largo, el buscador lo corta. Y puede enseñar otro texto de tu página si cree que responde mejor a la búsqueda.

No repitas la misma palabra veinte veces. Se lee mal, y los buscadores lo tratan como una trampa.

## La tarjeta al compartir: Open Graph
Cuando pegas un enlace en un chat o en una red social, aparece una tarjeta con foto, título y resumen. Esos datos salen de unas etiquetas `meta` que siguen un acuerdo llamado **Open Graph**. Sus nombres empiezan por `og:`.

| Propiedad | Qué contiene |
| --- | --- |
| `og:title` | El título de la tarjeta |
| `og:description` | Un resumen corto |
| `og:image` | La dirección completa de la imagen |
| `og:url` | La dirección oficial de la página |
| `og:type` | El tipo de contenido. Para una página normal, `website` |

Se escriben así:

~~~
<meta property="og:type" content="website">
<meta property="og:title" content="Tu reloj antiguo, en marcha otra vez">
~~~

Fíjate en dos detalles. Usan `property`, mientras que la descripción del buscador usa `name`. Y la imagen lleva la dirección entera, con `https://` y el dominio, porque quien la pide está fuera de tu web.

Para la imagen, una medida habitual es 1200 por 630. Las redes guardan una copia de la tarjeta: si la cambias, puede tardar en verse.

## Que cargue rápido
Si una página tarda, la gente se va. Google propone tres medidas, llamadas **Core Web Vitals**:

| Medida | Qué mira | Buen valor |
| --- | --- | --- |
| LCP | Cuánto tarda en verse lo más grande de la pantalla | 2,5 segundos o menos |
| INP | Cuánto tarda en responder cuando pulsas algo | 200 milisegundos o menos |
| CLS | Cuánto se mueven las cosas mientras carga | 0,1 o menos |

En una landing sencilla, casi todo depende de las **imágenes**:

- **Hazlas del tamaño que necesitas.** Una foto de 4000 puntos de ancho no sirve de nada en un hueco de 800.
- **Usa formatos ligeros**, como WebP o AVIF. Suelen pesar bastante menos que JPG o PNG.
- **Pon `width` y `height`.** El navegador reserva el hueco y el texto no salta.
- **Carga tarde lo que está lejos** con `loading="lazy"`.
- **No retrases la imagen principal.** Lo que se ve al entrar tiene que pedirse enseguida.

Por ejemplo, esta foto está al final de la página:

~~~
<img src="taller.webp" alt="Mesa con herramientas de relojero"
     width="640" height="420" loading="lazy">
~~~

Los atributos `width` y `height` llevan solo el número, sin `px`. Para que la foto encoja en el móvil sin deformarse, añade este CSS:

~~~
img { max-width: 100%; height: auto; }
~~~

Para medir tu página, abre las herramientas de Chrome (F12) y busca **Lighthouse**. Te da una nota de rendimiento, accesibilidad y SEO, con consejos. Es una ayuda, no un examen: una nota de 100 no garantiza que la página convenza.

## Medir la conversión
La **tasa de conversión** dice qué parte de las visitas hizo lo que querías:

~~~
tasa = conversiones / visitas * 100

12 reservas / 400 visitas * 100 = 3 %
~~~

El número solo no dice si va bien o mal. Depende del sector, del precio y de quién llega. Lo útil es compararte **contigo mismo**: este mes contra el anterior, o los que llegan del anuncio contra los que llegan del correo.

Para contar necesitas una herramienta de **analítica**. Algunas son Google Analytics, Matomo o Plausible. Decide antes qué vas a contar: envíos del formulario, pulsaciones del botón o llamadas.

Si la tasa es baja, busca el punto donde se van:

| Lo que ves | Qué revisar |
| --- | --- |
| Se van enseguida | Velocidad, titular, y si el anuncio promete lo mismo que la página |
| Leen, pero no pulsan | Beneficios, confianza, botón poco claro |
| Pulsan, pero no envían | Formulario largo, errores, falta de confianza |

## Cambiar una cosa cada vez
Un **test A/B** enseña dos versiones a visitas elegidas al azar y compara cuál convierte mejor. Tiene una condición importante: hacen falta muchas visitas. Con 30 visitas, una diferencia de una o dos reservas puede ser casualidad.

Si tienes pocas visitas, es más útil hablar con cinco personas, ver cómo usan la página y arreglar lo que no entienden.

## Medir con respeto
Muchas herramientas de analítica guardan **cookies**: pequeños datos en el navegador de la persona. En la Unión Europea, y en otros lugares, hay que pedir permiso **antes** de activar las que no son necesarias. Y rechazar tiene que ser tan fácil como aceptar.

Guarda lo mínimo, explica para qué y no compartas los datos sin avisar. Las normas cambian de un país a otro. En un proyecto real, pide al cliente que consulte con quien lleve sus temas legales.
