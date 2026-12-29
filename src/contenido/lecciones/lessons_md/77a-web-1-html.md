---
id: l-web-html
grupo: web
min: 14
titulo: HTML desde cero: el esqueleto, los enlaces y los formularios
resumen: Cómo se escribe una página web, qué etiquetas usarás casi siempre y cómo hacer un formulario que todo el mundo pueda rellenar.
practica: web-1, web-2, web-3
objetivos:
- Escribir una página HTML completa, con su head y su body.
- Añadir títulos, listas, imágenes y enlaces.
- Crear un formulario con etiquetas, tipos de campo y campos obligatorios.
clave:
- head guarda datos sobre la página; body guarda lo que se ve.
- Elige la etiqueta por su significado, no por el tamaño con el que sale.
- El alt cuenta lo que se ve en la foto a quien no puede verla.
- El for del label tiene que ser igual al id de su campo.
---
## Qué es HTML
**HTML** es el lenguaje con el que se escribe el contenido de una página web. No da órdenes, como otros lenguajes: **marca** qué es cada cosa. Esto es un título, esto es un párrafo, esto es un enlace.

Se marca con **etiquetas**. Casi todas se abren y se cierran:

~~~
<p>Hoy abrimos a las diez.</p>
 ↑                          ↑
 abre                       cierra (lleva una barra)
~~~

Todo junto, de la apertura al cierre, se llama **elemento**. Algunas etiquetas llevan **atributos**: datos extra que se escriben al abrir, con la forma `nombre="valor"`.

Unas pocas no se cierran, porque no envuelven ningún texto. Por ejemplo, `img` (una imagen), `input` (un campo) y `meta` (un dato de la página).

## Cómo probarlo en tu PC
No hay que instalar nada. Crea un archivo que se llame `index.html` con un editor de texto, como VS Code. Después ábrelo con doble clic: se verá en tu navegador. Cuando cambies algo, guarda el archivo y recarga la página.

El nombre `index.html` es especial: es el archivo que los servidores enseñan cuando alguien entra en una carpeta de tu web.

## El esqueleto de una página
Todas las páginas tienen la misma forma. Esta es la de una floristería:

~~~
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Flores Amapola</title>
</head>
<body>
  <h1>Flores Amapola</h1>
  <p>Ramos hechos en el momento.</p>
</body>
</html>
~~~

| Pieza | Para qué sirve |
| --- | --- |
| `<!DOCTYPE html>` | Pide al navegador que use las reglas modernas. Siempre va en la primera línea. |
| `lang="es"` | Dice el idioma. Lo usan los traductores y los lectores de pantalla. |
| `charset="UTF-8"` | Hace que las tildes y la ñ se lean bien. |
| `viewport` | Adapta la página al ancho del móvil. Sin ella, se ve diminuta. |
| `title` | El nombre de la pestaña. También suele salir en los buscadores. |

Un **lector de pantalla** es un programa que lee la página en voz alta. Lo usan, por ejemplo, las personas ciegas. Muchas cosas de esta lección hacen que tu página funcione bien con él. A eso se le llama **accesibilidad**: que todo el mundo pueda usar tu web.

## Títulos y secciones
Hay seis niveles de título, de `h1` a `h6`. Piensa en el índice de un libro:

~~~
h1  Flores Amapola
  h2  Ramos
    h3  Ramos de boda
    h3  Ramos secos
  h2  Dónde estamos
~~~

- Pon un solo `h1`: dice de qué trata la página.
- No te saltes niveles. Después de un `h2` viene un `h3`, no un `h5`.
- No elijas el nivel por el tamaño de la letra. El tamaño se cambia con CSS.

Para agrupar el contenido hay etiquetas con significado:

| Etiqueta | Qué contiene |
| --- | --- |
| `header` | La cabecera de la página o de una sección. |
| `nav` | Los enlaces para moverse por la web. |
| `main` | El contenido principal. Solo hay uno. |
| `section` | Un tema, con su propio título. |
| `article` | Algo que se entiende solo, como una tarjeta o una noticia. |
| `footer` | El pie: datos de contacto, avisos. |
| `div` | Una caja sin significado. Sirve para ordenar con CSS. |

## Listas, imágenes y enlaces
Usa `ul` si el orden da igual y `ol` si importa. Cada elemento va en un `li`:

~~~
<ol>
  <li>Corta el tallo en diagonal</li>
  <li>Cambia el agua cada dos días</li>
</ol>
~~~

Una imagen necesita dos atributos: `src`, con la ruta del archivo, y `alt`, con el **texto alternativo**.

~~~
<img src="fotos/ramo.jpg" alt="Ramo de tulipanes amarillos en un jarrón de cristal">
~~~

Escribe el `alt` como si contaras la foto por teléfono. Si la imagen es solo un adorno, déjalo vacío (`alt=""`): el lector de pantalla se la saltará. Pero no quites el atributo.

Un enlace lleva el destino en `href`:

| Destino | Qué hace |
| --- | --- |
| `bodas.html` | Abre otra página de tu web. Es una ruta **relativa**. |
| `https://es.wikipedia.org` | Abre otra web. Es una dirección **absoluta**, con https. |
| `#horario` | Baja hasta el elemento con `id="horario"` de esta página. |
| `mailto:hola@ejemplo.com` | Abre el programa de correo. |

El texto del enlace tiene que entenderse solo. Quien usa un lector de pantalla puede pedir la lista de enlaces: "Ver ramos de boda" le sirve; "aquí", no.

## Formularios
Un formulario es una hoja con casillas. Este apunta a una persona a un taller:

~~~
<form>
  <label for="alumno">Nombre del alumno</label>
  <input type="text" id="alumno" name="alumno" required>

  <label for="edad">Edad</label>
  <input type="number" id="edad" name="edad" min="6" max="99">

  <button type="submit">Apuntarme</button>
</form>
~~~

Tres nombres que se confunden:

- `id`: identifica el campo dentro de la página. No se puede repetir.
- `for`: va en el `label` y repite el `id` de su campo. Así quedan unidos.
- `name`: es el nombre con el que viaja el dato al enviarse. Sin él, el dato no se envía.

Cuando están unidos, al pulsar el texto se activa el campo. En un móvil eso ayuda mucho, porque hay más sitio donde tocar.

El **placeholder** es el texto gris que aparece dentro del campo. Sirve para dar un ejemplo, pero no sustituye al `label`: desaparece en cuanto escribes.

Tipos que usarás a menudo: `text`, `email`, `tel`, `number`, `date`, `checkbox` y `password`. Con el tipo correcto, el móvil enseña el teclado adecuado y el navegador revisa el dato.

## Lo que el formulario no hace solo
HTML recoge los datos, pero alguien los tiene que recibir. Para eso se necesita un servidor o un servicio de formularios. Lo verás en la lección sobre publicar.

Además, las comprobaciones del navegador son una ayuda, no una protección. Cualquiera puede saltárselas. Por eso el servidor siempre revisa los datos otra vez.

## Errores que verás el primer día
- Cerrar sin la barra: `<p>hola<p>` abre dos párrafos.
- Olvidar una comilla en un atributo. Lo que viene detrás desaparece o sale raro.
- Escribir en `head` algo que se tiene que ver.
- Repetir un `id`.

HTML no enseña mensajes de error: el navegador intenta arreglar lo que está mal. Para encontrar fallos, pega tu página en el revisor de [Antes de publicar](#/publicar).
