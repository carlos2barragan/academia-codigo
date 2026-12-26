// HTML, CSS y landing pages: de la primera etiqueta a una página completa que convence.
// Todas las respuestas son un solo archivo HTML con el CSS dentro de <style>, sin archivos externos ni scripts.
// Se corrigen por rúbrica. Cada reto trae su "Aprende cómo" (c.aprende): la idea y un ejemplo parecido resuelto.

const track = {
  id: 'web', part: 5, name: 'HTML, CSS y landing pages', lang: 'html', color: '#F97316',
  blurb: 'Crea páginas web con HTML y CSS, hasta una landing page completa.',
  levels: { 1: 'HTML', 2: 'CSS', 3: 'La landing', 4: 'Proyecto' },
};

// ── Piezas de las comprobaciones ──
// El orden de los atributos, las comillas y las mayúsculas dan igual.
// con('type', 'email'): la etiqueta que se está leyendo tiene ese atributo con ese valor.
const con = (atributo, valor) => `(?=[^>]*\\s${atributo}\\s*=\\s*["']?\\s*${valor}(?=["'\\s>/]))`;
// contenido(50, 160): el atributo content tiene entre 50 y 160 caracteres.
const contenido = (min, max) => `(?=[^>]*\\scontent\\s*=\\s*(?:"[^"]{${min},${max}}"|'[^']{${min},${max}}'))`;
// todos(a, b): están todas las piezas, en cualquier orden.
const todos = (...piezas) => new RegExp(`^${piezas.map((p) => `(?=[\\s\\S]*(?:${p}))`).join('')}`, 'i');
// regla('menu', 'gap\\s*:'): una regla CSS para la clase .menu contiene esa declaración.
const regla = (clase, declaracion) => new RegExp(`\\.${clase}\\s*(?:,[^{}]*)?\\{[^}]*(?<![\\w-])${declaracion}`, 'i');
// La etiqueta <label> de un campo: con for, o envolviendo al campo.
const etiqueta = (id) => `<label\\b${con('for', id)}[^>]*>\\s*[^<\\s]|<label\\b[^>]*>(?:(?!</label>)[\\s\\S])*<(?:input|select)\\b${con('id', id)}`;
// Dos o más <details> con su <summary> y una respuesta.
const DOS_PREGUNTAS = /(?:<details\b[^>]*>\s*<summary\b[^>]*>\s*(?:<[^>]+>\s*)*[^<\s](?:(?!<\/summary>)[\s\S])*<\/summary>\s*(?:<[^>]+>\s*)*[^<\s](?:(?!<\/details>)[\s\S])*<\/details>[\s\S]*?){2}/i;
const UN_H1 = /^(?!(?:[\s\S]*<h1\b){2})[\s\S]*<h1\b/i;
const BOTON_ENVIAR = '<button\\b(?![^>]*\\stype\\s*=\\s*["\']?(?:button|reset))[^>]*>';

const challenges = [
  // ───── HTML ─────
  {
    id: 'web-1', track: 'web', level: 1, title: 'El esqueleto de una página',
    brief: `Escribe desde cero la página de una panadería. Tiene que llevar:

- La línea **<!DOCTYPE html>** al principio y la etiqueta **html** con el idioma español (**lang="es"**).
- Dentro de **head**: la codificación **UTF-8**, la etiqueta **meta** de **viewport** con **width=device-width, initial-scale=1** y el título **Panadería La Espiga**.
- Dentro de **body**: un solo título principal (**h1**) con el texto **Panadería La Espiga**, un subtítulo (**h2**) con el texto **Horario** y un párrafo (**p**) con el texto **Abrimos de 8 a 20 horas**.`,
    starter: `<!-- Escribe aquí la página completa, desde la primera línea -->
`,
    solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Panadería La Espiga</title>
</head>
<body>
  <h1>Panadería La Espiga</h1>
  <h2>Horario</h2>
  <p>Abrimos de 8 a 20 horas</p>
</body>
</html>
`,
    checks: [
      [/^\s*<!doctype\s+html\s*>/i, 'Empiezas con el doctype', 'La primera línea es <!DOCTYPE html>.'],
      [/<html\b[^>]*\slang\s*=\s*["']?es\b/i, 'Dices que la página está en español', 'En la etiqueta html: lang="es".'],
      [/<meta\b[^>]*\scharset\s*=\s*["']?utf-?8\b/i, 'Pones la codificación UTF-8', 'Dentro de head, una etiqueta meta con charset="UTF-8". Sin ella, las tildes pueden salir mal.'],
      [new RegExp(`<meta\\b${con('name', 'viewport')}[^>]*width\\s*=\\s*device-width`, 'i'), 'La página se adapta al ancho del móvil', 'Una etiqueta meta con name="viewport" y content="width=device-width, initial-scale=1".'],
      [/<title>\s*Panader[ií]a La Espiga\s*<\/title>[\s\S]*<body\b/i, 'El título de la pestaña está en head', 'La etiqueta title va dentro de head, antes de body.'],
      [/<body\b[\s\S]*<h1\b[^>]*>\s*Panader[ií]a La Espiga\s*<\/h1>/i, 'El título principal es un h1 dentro de body', 'Abre con <h1>, escribe Panadería La Espiga y cierra con </h1>.', 2],
      [/<h2\b[^>]*>\s*Horario\s*<\/h2>\s*<p\b[^>]*>\s*Abrimos de 8 a 20 horas\s*\.?\s*<\/p>/i, 'Debajo van el subtítulo Horario y su párrafo', 'Un h2 con el texto Horario y, justo después, un p con el texto Abrimos de 8 a 20 horas.', 2],
    ],
    hints: [
      'Hay dos partes: head tiene datos sobre la página que no se ven en ella; body tiene lo que se ve.',
      'Casi todas las etiquetas se abren y se cierran: <p>texto</p>. La etiqueta meta es una excepción: no se cierra.',
      'El orden es: doctype, html, head (meta, meta, title), cierre de head, body (h1, h2, p), cierre de body y cierre de html.',
    ],
    learn: ['Etiquetas y atributos', 'head y body', 'Títulos h1 a h6'],
    search: ['developer.mozilla.org/es/docs/Learn_web_development/Core/Structuring_content'],
    aprende: {
      idea: `Una página web es un archivo de texto con **etiquetas**. Una etiqueta marca qué es cada cosa: <p> abre un párrafo y </p> lo cierra.

Algunas etiquetas llevan **atributos**, que son datos extra: en <html lang="es">, el atributo **lang** dice el idioma.

Toda página tiene dos partes:

- **head**: información sobre la página. El navegador la usa, pero no la dibuja en la página.
- **body**: lo que ve la persona.

Los títulos van de **h1** (el principal, uno por página) a **h6**. Elige el número por su importancia, no por el tamaño de la letra.`,
      ejemplo: {
        titulo: 'La página de un museo',
        codigo: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Museo del Tren</title>
</head>
<body>
  <h1>Museo del Tren</h1>
  <p>Diez locomotoras que todavía funcionan.</p>
</body>
</html>`,
        pasos: [
          'El doctype le dice al navegador que use las reglas modernas de HTML.',
          'En head van la codificación (para tildes y ñ), el ajuste para móviles y el título de la pestaña.',
          'En body van el título visible y el texto. Fíjate en que title y h1 son cosas distintas, aunque digan lo mismo.',
        ],
      },
    },
  },
  {
    id: 'web-2', track: 'web', level: 1, title: 'Enlaces, imágenes y listas',
    brief: `Completa la página del club de montaña **Sendero**. Dentro de **main**, añade:

- Una lista con viñetas (**ul**) con al menos **3** elementos: lo que hay que llevar a una excursión.
- Una imagen con **src="img/cumbre.jpg"** y un texto alternativo (**alt**) que describa la foto con **15 caracteres o más**.
- Un enlace a **rutas.html** con el texto **Ver las rutas**.
- Un enlace a **https://www.openstreetmap.org** con el texto **Abrir el mapa**.

El archivo de la foto no existe en esta práctica. Verás el texto alternativo en su lugar: para eso sirve.`,
    starter: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Club Sendero</title>
</head>
<body>
  <main>
    <h1>Club Sendero</h1>
    <h2>Qué llevar</h2>
    <!-- La lista, la imagen y los dos enlaces -->

  </main>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Club Sendero</title>
</head>
<body>
  <main>
    <h1>Club Sendero</h1>
    <h2>Qué llevar</h2>
    <ul>
      <li>Botas</li>
      <li>Agua</li>
      <li>Chaqueta</li>
    </ul>
    <img src="img/cumbre.jpg" alt="Cuatro personas con mochila en una cumbre nevada">
    <p><a href="rutas.html">Ver las rutas</a></p>
    <p><a href="https://www.openstreetmap.org">Abrir el mapa</a></p>
  </main>
</body>
</html>
`,
    checks: [
      [/<ul\b[^>]*>(?:\s*<li\b[^>]*>(?:(?!<\/?(?:li|ul)\b)[\s\S])*\S(?:(?!<\/?(?:li|ul)\b)[\s\S])*<\/li>){3,}\s*<\/ul>/i, 'La lista tiene 3 elementos o más', 'Dentro de ul, cada elemento va en su propia etiqueta li, abierta y cerrada.', 2],
      [new RegExp(`<img\\b${con('src', '(?:\\./)?img/cumbre\\.jpg')}`, 'i'), 'La imagen apunta a img/cumbre.jpg', 'La etiqueta es img y la ruta del archivo va en src.'],
      [/<img\b(?=[^>]*\salt\s*=\s*(?:"[^"]{15,}"|'[^']{15,}'))/i, 'La imagen tiene un alt que la describe', 'Escribe en alt lo que se ve en la foto, con 15 caracteres o más.', 2],
      [new RegExp(`<a\\b${con('href', '(?:\\./)?rutas\\.html')}[^>]*>\\s*Ver las rutas\\s*</a>`, 'i'), 'Enlazas a rutas.html', 'El destino va en href y el texto entre <a> y </a>: Ver las rutas.', 2],
      [new RegExp(`<a\\b${con('href', 'https://(?:www\\.)?openstreetmap\\.org/?')}[^>]*>\\s*Abrir el mapa\\s*</a>`, 'i'), 'Enlazas a OpenStreetMap', 'Para otra web, la dirección va completa, con https:// delante. El texto es Abrir el mapa.', 2],
    ],
    hints: [
      'La lista es una caja (ul) con cajas pequeñas dentro (li), una por elemento.',
      'img no se cierra: todo va en sus atributos src y alt. En cambio, a sí se cierra, y su texto va en medio.',
      'Un enlace tiene la forma <a href="destino">texto que se pulsa</a>.',
    ],
    learn: ['Listas ul y ol', 'Imágenes y texto alternativo', 'Rutas relativas y absolutas'],
    search: ['developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/a', 'developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/img'],
    aprende: {
      idea: `Tres piezas que aparecen en casi todas las páginas:

- **Lista**: **ul** si el orden da igual, **ol** si importa (como en una receta). Cada elemento va en un **li**.
- **Imagen**: **img** con **src** (dónde está el archivo) y **alt** (qué se ve). Quien no puede ver la imagen escucha el alt, y también aparece si la imagen no carga.
- **Enlace**: **a** con **href** (a dónde lleva).

Una dirección como fotos/gato.jpg es **relativa**: se busca a partir de tu página. Una como https://ejemplo.com es **absoluta**: sirve para ir a otra web.`,
      ejemplo: {
        titulo: 'Una receta',
        codigo: `<h2>Pasos</h2>
<ol>
  <li>Pela la fruta</li>
  <li>Ponla en la batidora</li>
</ol>
<img src="fotos/batido.jpg" alt="Vaso de batido de fresa con una pajita de papel">
<a href="recetas.html">Más recetas</a>`,
        pasos: [
          'ol numera los pasos, porque aquí el orden importa.',
          'El alt cuenta lo que se ve. No hace falta escribir "imagen de": eso ya se sabe.',
          'El texto del enlace dice a dónde lleva. "Más recetas" es mejor que "haz clic aquí".',
        ],
      },
    },
  },
  {
    id: 'web-3', track: 'web', level: 1, title: 'Un formulario accesible',
    brief: `Crea un formulario (**form**) para reservar una clase de yoga. Lleva tres campos **input**, cada uno con su **label**:

- Nombre: **id** y **name** iguales a **nombre**. Es obligatorio.
- Correo: **id** y **name** iguales a **correo**, de tipo **email**. Es obligatorio.
- Personas: **id** y **name** iguales a **personas**, de tipo **number**, con un mínimo (**min**) de **1**.

Al final, un botón que envía el formulario, con el texto **Reservar**.

Une cada **label** con su campo. Un **placeholder** (el texto gris de dentro) no sustituye al label.`,
    starter: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Clase de yoga</title>
</head>
<body>
  <main>
    <h1>Reserva tu clase de yoga</h1>
    <!-- El formulario -->

  </main>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Clase de yoga</title>
</head>
<body>
  <main>
    <h1>Reserva tu clase de yoga</h1>
    <form>
      <p>
        <label for="nombre">Nombre</label>
        <input type="text" id="nombre" name="nombre" autocomplete="name" required>
      </p>
      <p>
        <label for="correo">Correo</label>
        <input type="email" id="correo" name="correo" autocomplete="email" required>
      </p>
      <p>
        <label for="personas">Personas</label>
        <input type="number" id="personas" name="personas" min="1" value="1">
      </p>
      <button type="submit">Reservar</button>
    </form>
  </main>
</body>
</html>
`,
    checks: [
      [/<form\b[^>]*>[\s\S]*<input\b[\s\S]*<\/form>/i, 'Los campos están dentro de form', 'Abre form antes del primer campo y ciérralo después del botón.'],
      [todos(etiqueta('nombre'), etiqueta('correo'), etiqueta('personas')), 'Cada campo tiene su label', 'El for del label tiene que ser igual al id de su campo.', 3],
      [new RegExp(`<input\\b${con('id', 'correo')}${con('type', 'email')}`, 'i'), 'El correo es de tipo email', 'En el campo correo: type="email".'],
      [new RegExp(`<input\\b${con('id', 'personas')}${con('type', 'number')}${con('min', '1')}`, 'i'), 'Personas es un número, como mínimo 1', 'En el campo personas: type="number" y min="1".'],
      [todos(`<input\\b${con('id', 'nombre')}(?=[^>]*\\srequired\\b)`, `<input\\b${con('id', 'correo')}(?=[^>]*\\srequired\\b)`), 'Nombre y correo son obligatorios', 'Añade la palabra required a esos dos campos.', 2],
      [todos(...['nombre', 'correo', 'personas'].map((n) => `<input\\b${con('name', n)}`)), 'Los tres campos tienen name', 'Sin name, el dato de ese campo no se envía.'],
      [new RegExp(`${BOTON_ENVIAR}\\s*Reservar\\s*</button>|<input\\b${con('type', 'submit')}${con('value', 'Reservar')}`, 'i'), 'El botón Reservar envía el formulario', 'Dentro del formulario: un button de tipo submit con el texto Reservar.', 2],
    ],
    hints: [
      'El id sirve para unir el campo con su label. El name es la etiqueta con la que viaja el dato al enviarlo.',
      'required se escribe solo, sin valor: <input ... required>.',
      'Haz primero un campo completo (label más input), comprueba que al pulsar el texto se activa el campo, y repite.',
    ],
    learn: ['label, for e id', 'Tipos de input', 'Validación del navegador'],
    search: ['developer.mozilla.org/es/docs/Learn_web_development/Extensions/Forms/Your_first_form'],
    aprende: {
      idea: `Un **formulario** recoge datos. Cada campo (**input**) necesita un nombre visible: la etiqueta **label**.

Se unen así: el **for** del label es igual al **id** del campo. Gracias a eso, al pulsar el texto se activa el campo, y un lector de pantalla (un programa que lee la página en voz alta) dice cómo se llama.

El atributo **type** ayuda mucho: con **email**, el móvil enseña la arroba en el teclado y el navegador revisa que parezca un correo. Con **required**, no deja enviar el campo vacío.

El navegador ayuda, pero no protege. El servidor tiene que comprobar los datos otra vez.`,
      ejemplo: {
        titulo: 'Avísame cuando vuelva',
        codigo: `<form>
  <label for="telefono">Teléfono</label>
  <input type="tel" id="telefono" name="telefono" required>

  <label for="fecha">Día preferido</label>
  <input type="date" id="fecha" name="fecha">

  <button type="submit">Avisarme</button>
</form>`,
        pasos: [
          'for="telefono" e id="telefono" son iguales: por eso quedan unidos.',
          'type="tel" abre el teclado numérico en el móvil y type="date" enseña un calendario.',
          'Solo el teléfono lleva required: el día es opcional.',
        ],
      },
    },
  },

  // ───── CSS ─────
  {
    id: 'web-4', track: 'web', level: 2, title: 'Una tarjeta con CSS',
    brief: `El HTML ya está hecho. Escribe el CSS dentro de **style** para convertir el curso en una tarjeta:

- Con el selector ***** (todos los elementos), pon **box-sizing** en **border-box**.
- A la clase **tarjeta**: un color de fondo (**background-color**), espacio interior (**padding**), esquinas redondeadas (**border-radius**) y un ancho máximo (**max-width**) de **320px**.
- A la clase **precio**: un color de texto (**color**) y letra en negrita (**font-weight**).

Los colores y los espacios los eliges tú. Cuida que el texto se lea bien sobre el fondo.`,
    starter: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Curso de cerámica</title>
  <style>
    /* Escribe aquí tus reglas */

  </style>
</head>
<body>
  <article class="tarjeta">
    <h2>Curso de cerámica</h2>
    <p>Cuatro tardes para hacer tu primera taza.</p>
    <p class="precio">60 €</p>
  </article>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Curso de cerámica</title>
  <style>
    * {
      box-sizing: border-box;
    }
    .tarjeta {
      max-width: 320px;
      padding: 24px;
      background-color: #fdf1e7;
      border: 1px solid #e3c4a8;
      border-radius: 12px;
    }
    .precio {
      color: #9a3412;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <article class="tarjeta">
    <h2>Curso de cerámica</h2>
    <p>Cuatro tardes para hacer tu primera taza.</p>
    <p class="precio">60 €</p>
  </article>
</body>
</html>
`,
    checks: [
      [/\*[^{}]*\{[^}]*box-sizing\s*:\s*border-box/i, 'Todas las cajas miden con border-box', 'El selector es un asterisco, y la propiedad box-sizing vale border-box.'],
      [regla('tarjeta', 'background(?:-color)?\\s*:\\s*[^;}\\s]'), 'La tarjeta tiene color de fondo', 'En la regla de .tarjeta: background-color y un color.'],
      [regla('tarjeta', 'padding(?:-[a-z-]+)?\\s*:\\s*(?!0\\s*[;}])[^;}\\s]'), 'La tarjeta tiene espacio interior', 'padding separa el contenido del borde. Por ejemplo, 16px o más.'],
      [regla('tarjeta', 'border-radius\\s*:\\s*(?!0\\s*[;}])[^;}\\s]'), 'Las esquinas son redondeadas', 'La propiedad es border-radius, con una medida en px.'],
      [regla('tarjeta', 'max-width\\s*:\\s*(?:320px|20r?em)'), 'La tarjeta no pasa de 320px', 'Usa max-width, no width: así puede encoger en una pantalla estrecha.'],
      [regla('precio', 'color\\s*:\\s*[^;}\\s]'), 'El precio tiene su propio color', 'En la regla de .precio: color y el color que elijas.'],
      [regla('precio', 'font(?:-weight)?\\s*:\\s*[^;}]*(?:bold|[6-9]00)'), 'El precio va en negrita', 'La propiedad es font-weight, con el valor bold o 700.'],
    ],
    hints: [
      'Una regla tiene esta forma: selector { propiedad: valor; }. Cada declaración termina en punto y coma.',
      'Para elegir por clase, el selector lleva un punto delante: .tarjeta. En el HTML la clase va sin punto.',
      'Necesitas tres reglas: una para *, otra para .tarjeta y otra para .precio.',
    ],
    learn: ['Selectores', 'Modelo de caja', 'Contraste de color'],
    search: ['developer.mozilla.org/es/docs/Learn_web_development/Core/Styling_basics/Box_model'],
    aprende: {
      idea: `**CSS** decide el aspecto. Una **regla** dice a quién (el **selector**) y qué (propiedades con su valor).

Selectores básicos: **p** elige todos los párrafos, **.aviso** elige lo que lleve class="aviso" y ***** elige todo.

Para el navegador, cada elemento es una **caja** con capas, de dentro afuera: contenido, **padding** (relleno), **border** (borde) y **margin** (separación con los demás).

Normalmente el ancho que escribes no cuenta el relleno ni el borde, y la caja sale más grande de lo esperado. Con **box-sizing: border-box** sí los cuenta.`,
      ejemplo: {
        titulo: 'Un aviso',
        codigo: `<style>
  .aviso {
    margin: 16px;
    padding: 12px;
    border: 2px solid #1d4ed8;
    background-color: #eff6ff;
  }
  .aviso strong {
    color: #1e3a8a;
  }
</style>
<p class="aviso"><strong>Hoy</strong> cerramos a las 14 h.</p>`,
        pasos: [
          '.aviso elige el párrafo por su clase.',
          'margin separa el aviso de lo que tiene fuera; padding separa el texto de su borde.',
          '.aviso strong elige solo los strong que están dentro de un aviso.',
        ],
      },
    },
  },
  {
    id: 'web-5', track: 'web', level: 2, title: 'Una barra de navegación con flexbox',
    brief: `La librería **Faro** tiene el HTML de su barra. Ordénalo con flexbox, escribiendo el CSS dentro de **style**.

A la clase **barra**:

- Ponla en modo flexible (**display: flex**).
- Lleva el logo a un lado y el menú al otro (**justify-content: space-between**).
- Centra los dos en vertical (**align-items: center**).
- Deja que el menú baje de línea si no cabe (**flex-wrap: wrap**).

A la clase **menu**:

- Ponla también en modo flexible, con separación entre los enlaces (**gap**).
- Quita las viñetas (**list-style: none**).`,
    starter: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Librería Faro</title>
  <style>
    .barra {
      padding: 16px;
      background-color: #e0f2fe;
    }
    .menu {
      margin: 0;
      padding: 0;
    }
  </style>
</head>
<body>
  <nav class="barra" aria-label="Principal">
    <a href="#inicio">Librería Faro</a>
    <ul class="menu">
      <li><a href="#novedades">Novedades</a></li>
      <li><a href="#talleres">Talleres</a></li>
      <li><a href="#contacto">Contacto</a></li>
    </ul>
  </nav>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Librería Faro</title>
  <style>
    .barra {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      padding: 16px;
      background-color: #e0f2fe;
    }
    .menu {
      display: flex;
      gap: 24px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
  </style>
</head>
<body>
  <nav class="barra" aria-label="Principal">
    <a href="#inicio">Librería Faro</a>
    <ul class="menu">
      <li><a href="#novedades">Novedades</a></li>
      <li><a href="#talleres">Talleres</a></li>
      <li><a href="#contacto">Contacto</a></li>
    </ul>
  </nav>
</body>
</html>
`,
    checks: [
      [regla('barra', 'display\\s*:\\s*flex\\b'), 'La barra es flexible', 'En .barra: display: flex. Es lo que activa todo lo demás.', 2],
      [regla('barra', 'justify-content\\s*:\\s*space-between'), 'El logo y el menú van a los extremos', 'En .barra: justify-content: space-between.', 2],
      [regla('barra', 'align-items\\s*:\\s*center'), 'Están centrados en vertical', 'En .barra: align-items: center.'],
      [regla('barra', '(?:flex-wrap|flex-flow)\\s*:[^;}]*\\bwrap\\b'), 'El menú puede bajar de línea', 'En .barra: flex-wrap: wrap. Evita que se salga en un móvil estrecho.'],
      [regla('menu', 'display\\s*:\\s*flex\\b'), 'Los enlaces van en fila', 'El menú necesita su propio display: flex, porque los li son hijos suyos, no de la barra.', 2],
      [regla('menu', '(?:column-)?gap\\s*:\\s*(?!0\\s*[;}])[^;}\\s]'), 'Hay separación entre los enlaces', 'En .menu: gap con una medida, por ejemplo en px.'],
      [regla('menu', 'list-style(?:-type)?\\s*:[^;}]*\\bnone\\b'), 'El menú no tiene viñetas', 'En .menu: list-style: none.'],
    ],
    hints: [
      'display: flex coloca en fila a los hijos directos de la caja, no a los nietos.',
      'La barra tiene dos hijos: el enlace del logo y la lista. La lista tiene tres: los li.',
      'Añade las líneas dentro de las dos reglas que ya existen, sin borrar lo que hay.',
    ],
    learn: ['Contenedor y elementos flex', 'justify-content y align-items', 'gap'],
    search: ['developer.mozilla.org/es/docs/Learn_web_development/Core/CSS_layout/Flexbox'],
    aprende: {
      idea: `**Flexbox** coloca cosas en una línea: una fila o una columna. Se activa en la caja que las contiene (el **contenedor**) con **display: flex**, y afecta a sus **hijos directos**.

- **justify-content** reparte los hijos a lo largo de la fila: center, space-between, flex-end...
- **align-items** los coloca en vertical: center, flex-start...
- **gap** deja separación entre ellos.
- **flex-wrap: wrap** les permite pasar a otra línea si no caben.`,
      ejemplo: {
        titulo: 'Los botones de un reproductor',
        codigo: `<style>
  .controles {
    display: flex;
    justify-content: center;
    gap: 8px;
  }
</style>
<div class="controles">
  <button>Anterior</button>
  <button>Pausa</button>
  <button>Siguiente</button>
</div>`,
        pasos: [
          'display: flex va en la caja .controles y coloca en fila a los tres botones.',
          'justify-content: center los junta en el centro.',
          'gap: 8px los separa entre sí, sin añadir espacio en los extremos.',
        ],
      },
    },
  },
  {
    id: 'web-6', track: 'web', level: 2, title: 'Una cuadrícula que se adapta',
    brief: `El vivero **Raíz** enseña sus plantas. Escribe el CSS dentro de **style**, pensando primero en el móvil:

- A la clase **galeria**: modo cuadrícula (**display: grid**), separación (**gap**) y columnas que se ajustan solas. Para las columnas, usa en **grid-template-columns** un **repeat** con **auto-fit** y **minmax**: cada columna mide como mínimo **220px** y como máximo **1fr**.
- A la clase **titular**: un tamaño de letra (**font-size**) de **1.75rem** para el móvil.
- Después, una regla **@media (min-width: 768px)** donde **titular** pase a **3rem**.`,
    starter: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vivero Raíz</title>
  <style>
    .planta {
      padding: 16px;
      background-color: #ecfdf5;
    }
    /* Sigue tú: titular, galeria y la regla @media */

  </style>
</head>
<body>
  <h1 class="titular">Plantas fáciles de cuidar</h1>
  <div class="galeria">
    <article class="planta"><h2>Poto</h2><p>Aguanta con poca luz.</p></article>
    <article class="planta"><h2>Aloe</h2><p>Se riega muy poco.</p></article>
    <article class="planta"><h2>Cinta</h2><p>Crece muy rápido.</p></article>
    <article class="planta"><h2>Zamioculca</h2><p>Casi no pide nada.</p></article>
  </div>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Vivero Raíz</title>
  <style>
    .planta {
      padding: 16px;
      background-color: #ecfdf5;
    }
    .titular {
      font-size: 1.75rem;
    }
    .galeria {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px;
    }
    @media (min-width: 768px) {
      .titular {
        font-size: 3rem;
      }
    }
  </style>
</head>
<body>
  <h1 class="titular">Plantas fáciles de cuidar</h1>
  <div class="galeria">
    <article class="planta"><h2>Poto</h2><p>Aguanta con poca luz.</p></article>
    <article class="planta"><h2>Aloe</h2><p>Se riega muy poco.</p></article>
    <article class="planta"><h2>Cinta</h2><p>Crece muy rápido.</p></article>
    <article class="planta"><h2>Zamioculca</h2><p>Casi no pide nada.</p></article>
  </div>
</body>
</html>
`,
    checks: [
      [regla('galeria', 'display\\s*:\\s*grid\\b'), 'La galería es una cuadrícula', 'En .galeria: display: grid.', 2],
      [regla('galeria', 'grid-template(?:-columns)?\\s*:[^;}]*repeat\\(\\s*auto-fi(?:t|ll)\\s*,\\s*minmax\\(\\s*(?:min\\([^)]*220px[^)]*\\)|220px)\\s*,\\s*1fr\\s*\\)\\s*\\)'), 'Las columnas se ajustan solas al ancho', 'grid-template-columns lleva un repeat con dos datos: auto-fit y un minmax que va de 220px a 1fr.', 3],
      [regla('galeria', '(?:row-|column-)?gap\\s*:\\s*(?!0\\s*[;}])[^;}\\s]'), 'Hay separación entre las plantas', 'En .galeria: gap con una medida.'],
      [/^(?:(?!@media)[\s\S])*\.titular\s*(?:,[^{}]*)?\{[^}]*font-size\s*:\s*1\.75rem/i, 'Primero va el tamaño del móvil', 'La regla .titular con font-size: 1.75rem va fuera de @media y antes de ella.', 2],
      [/@media[^{]*\(\s*(?:min-width\s*:\s*768px|width\s*>=\s*768px)\s*\)[^{]*\{(?:[^{}]*\{[^{}]*\})*?[^{}]*\.titular\s*(?:,[^{}]*)?\{[^}]*font-size\s*:\s*3(?:\.0)?rem/i, 'En pantallas anchas, el titular crece', 'Dentro de @media (min-width: 768px) { ... } escribe otra regla .titular con font-size: 3rem.', 2],
    ],
    hints: [
      'grid-template-columns dice cuántas columnas hay y cuánto miden. Con auto-fit, el navegador calcula cuántas caben.',
      'minmax(mínimo, máximo) da el ancho de cada columna, y repeat(cuántas, ancho) lo repite. minmax va dentro de repeat.',
      'Una @media lleva reglas completas dentro, así que verás dos llaves de cierre seguidas: la de la regla y la de @media.',
    ],
    learn: ['CSS Grid', 'Unidades fr y rem', 'Media queries y móvil primero'],
    search: ['developer.mozilla.org/es/docs/Learn_web_development/Core/CSS_layout/Grids', 'developer.mozilla.org/es/docs/Learn_web_development/Core/CSS_layout/Responsive_Design'],
    aprende: {
      idea: `**Grid** coloca cosas en filas y columnas. **1fr** significa "una parte del espacio libre".

- **repeat(3, 1fr)** crea 3 columnas iguales.
- **minmax(150px, 1fr)** es una medida con mínimo y máximo.
- En lugar de un número, repeat acepta **auto-fit**: "tantas columnas como quepan".

Una **media query** aplica reglas solo si se cumple una condición, como un ancho mínimo de pantalla.

**Móvil primero** significa escribir el estilo base para la pantalla pequeña y añadir cambios para las grandes con min-width. El orden importa: si dos reglas empatan, gana la que está más abajo.`,
      ejemplo: {
        titulo: 'Las estadísticas de un equipo',
        codigo: `<style>
  .datos {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }
  @media (min-width: 900px) {
    .datos {
      grid-template-columns: repeat(4, 1fr);
    }
  }
</style>
<div class="datos">
  <p>12 victorias</p><p>3 empates</p><p>2 derrotas</p><p>40 goles</p>
</div>`,
        pasos: [
          'En el móvil hay 2 columnas iguales.',
          'A partir de 900px de ancho, la segunda regla gana y hay 4 columnas.',
          'Aquí tú decides el número en cada ancho. Con auto-fit y minmax lo decide el navegador, sin @media.',
        ],
      },
    },
  },

  // ───── La landing ─────
  {
    id: 'web-7', track: 'web', level: 3, title: 'La portada: un mensaje y una acción',
    brief: `**Pedal** repara bicicletas a domicilio. Haz la portada de su landing, lo primero que se ve (en inglés, **hero**):

- Una caja con la clase **hero** que contenga un solo **h1**: un titular de **20 a 90 caracteres** que diga qué gana el cliente. No empieces con "Bienvenidos".
- Debajo del h1, un párrafo **p** de **40 caracteres o más** que explique cómo funciona.
- Una sola llamada a la acción: un enlace con la clase **boton** y el texto **Reservar mi visita**, que lleve a **#contacto**.
- Más abajo, una sección con **id="contacto"**, para que el enlace llegue a algún sitio.
- En el CSS, la clase **boton** con color de fondo (**background-color**) y espacio interior (**padding**).

Datos que puedes usar: van a casa en 24 horas y dicen el precio antes de empezar.`,
    starter: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pedal: reparación de bicis a domicilio</title>
  <style>
    body {
      margin: 0;
      font-family: system-ui, sans-serif;
    }
    /* El estilo de hero y boton */

  </style>
</head>
<body>
  <!-- La portada y la sección de contacto -->

</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pedal: reparación de bicis a domicilio</title>
  <style>
    body {
      margin: 0;
      font-family: system-ui, sans-serif;
    }
    .hero {
      padding: 64px 24px;
      background-color: #f0fdf4;
      text-align: center;
    }
    .boton {
      display: inline-block;
      padding: 14px 24px;
      background-color: #166534;
      color: #ffffff;
      border-radius: 8px;
      text-decoration: none;
    }
    .boton:hover,
    .boton:focus-visible {
      background-color: #14532d;
    }
  </style>
</head>
<body>
  <main>
    <section class="hero">
      <h1>Tu bici lista en 24 horas, sin salir de casa</h1>
      <p>Vamos a tu puerta, te decimos el precio y la reparamos allí mismo.</p>
      <a class="boton" href="#contacto">Reservar mi visita</a>
    </section>
    <section id="contacto">
      <h2>Reserva tu visita</h2>
      <p>Llámanos de lunes a sábado, de 9 a 19 horas.</p>
    </section>
  </main>
</body>
</html>
`,
    checks: [
      [/\sclass\s*=\s*["']?[^"'>]*\bhero\b[^>]*>(?:(?!<\/(?:header|section|main)>)[\s\S])*<h1\b/i, 'El titular está dentro de la portada', 'Una caja (header o section) con class="hero" y el h1 dentro.'],
      [UN_H1, 'Hay un solo h1', 'La página tiene un único titular principal. Los demás títulos son h2.'],
      [/<h1\b[^>]*>\s*(?!\s*(?:<[^>]+>\s*)*(?:te\s+damos\s+la\s+)?bienvenid)(?=\S)(?:(?!<\/h1>)[\s\S]){20,90}<\/h1>/i, 'El titular dice algo concreto', 'De 20 a 90 caracteres, sin empezar por "Bienvenidos". Piensa: ¿qué gana el cliente?', 2],
      [/<\/h1>\s*(?:<\/(?:div|header)>\s*)?<p\b[^>]*>\s*(?=\S)(?:(?!<\/p>)[\s\S]){40,}<\/p>/i, 'Un párrafo explica cómo funciona', 'Justo después del h1, un p de 40 caracteres o más.'],
      [new RegExp(`<a\\b(?=[^>]*\\sclass\\s*=\\s*["']?[^"'>]*\\bboton\\b)${con('href', '#contacto')}[^>]*>\\s*Reservar mi visita\\s*</a>`, 'i'), 'La llamada a la acción lleva al contacto', 'Un enlace a con class="boton", href="#contacto" y el texto Reservar mi visita.', 2],
      [new RegExp(`<(?!a\\b)[a-z]\\w*\\b${con('id', 'contacto')}`, 'i'), 'Existe la sección de contacto', 'El enlace #contacto busca un elemento con id="contacto". En el id no va la almohadilla.'],
      [new RegExp(`^(?=[\\s\\S]*${regla('boton', 'background(?:-color)?\\s*:\\s*[^;}\\s]').source})[\\s\\S]*${regla('boton', 'padding(?:-[a-z-]+)?\\s*:\\s*(?!0\\s*[;}])[^;}\\s]').source}`, 'i'), 'El botón destaca: fondo y espacio interior', 'En .boton: background-color con un color que contraste, y padding para que sea fácil de pulsar.'],
    ],
    hints: [
      'Escribe el titular terminando esta frase: "Con Pedal, tú consigues...". Luego quita el principio.',
      'Un enlace a #algo salta al elemento de la misma página que tiene id="algo".',
      'El orden es: sección hero (h1, p, enlace) y después la sección de contacto con su h2 y un texto.',
    ],
    learn: ['Portada o hero', 'Beneficio y característica', 'Llamada a la acción'],
    search: ['developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/a', 'web.dev/learn/design'],
    aprende: {
      idea: `Una **landing page** es una página con un solo objetivo: que la persona haga una cosa concreta, como reservar o apuntarse.

La portada (**hero**) es lo primero que se ve. Tiene que responder tres preguntas en pocos segundos: ¿qué es esto?, ¿qué gano yo? y ¿qué hago ahora?

- **Titular**: el beneficio, en palabras del cliente.
- **Texto de apoyo**: cómo se consigue.
- **Llamada a la acción** (en inglés, **call to action** o **CTA**): un botón con un verbo que diga qué pasa al pulsarlo.

Pon una sola acción principal. Si hay cinco botones iguales, nadie sabe cuál pulsar.`,
      ejemplo: {
        titulo: 'La portada de una academia de idiomas',
        codigo: `<style>
  .portada { padding: 48px 24px; background-color: #eef2ff; }
  .accion { padding: 12px 20px; background-color: #3730a3; color: white; }
</style>
<header class="portada">
  <h1>Pide la cuenta en italiano en tu próximo viaje</h1>
  <p>Diez clases de conversación, en grupos de cuatro personas.</p>
  <a class="accion" href="#prueba">Probar una clase gratis</a>
</header>
<section id="prueba">
  <h2>Tu clase de prueba</h2>
</section>`,
        pasos: [
          'El h1 habla de lo que logra la persona, no de la academia.',
          'El párrafo da datos concretos: diez clases, cuatro personas.',
          'El botón empieza con un verbo y dice qué recibes. Lleva a la sección con id="prueba".',
        ],
      },
    },
  },
  {
    id: 'web-8', track: 'web', level: 3, title: 'Beneficios, prueba social y preguntas',
    brief: `**Huerta en Caja** lleva verduras a casa cada semana. Escribe tres secciones (**section**) dentro de **main**, cada una con su **h2**:

- **id="beneficios"**: tres **article**, cada uno con un título **h3** y un párrafo **p**. Cuenta qué gana el cliente.
- **id="opiniones"**: un párrafo con el dato **320 familias** y una cita (**blockquote**) con las palabras de Marta. Escribe también su nombre, **Marta**.
- **id="preguntas"**: al menos dos preguntas frecuentes, cada una con **details**, su **summary** (la pregunta) y un párrafo **p** (la respuesta).

La dueña te da estos datos, y son los únicos que puedes usar como prueba:

- 320 familias reciben la caja cada semana.
- Marta, clienta desde 2024, dijo **"Cocino más y tiro menos comida"** y dio permiso para publicarlo.

No añadas opiniones inventadas.`,
    starter: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Huerta en Caja</title>
</head>
<body>
  <main>
    <h1>Verduras de temporada en tu puerta cada semana</h1>
    <!-- Las tres secciones -->

  </main>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Huerta en Caja</title>
</head>
<body>
  <main>
    <h1>Verduras de temporada en tu puerta cada semana</h1>
    <section id="beneficios">
      <h2>Por qué te va a gustar</h2>
      <article>
        <h3>Ahorras tiempo</h3>
        <p>La compra de verduras llega sola: no haces cola ni cargas bolsas.</p>
      </article>
      <article>
        <h3>Comes mejor</h3>
        <p>Recibes verduras recogidas esa misma semana.</p>
      </article>
      <article>
        <h3>Decides tú</h3>
        <p>Puedes saltarte una semana cuando te vas de viaje.</p>
      </article>
    </section>
    <section id="opiniones">
      <h2>Quién la recibe</h2>
      <p>320 familias reciben la caja cada semana.</p>
      <blockquote>
        <p>Cocino más y tiro menos comida.</p>
      </blockquote>
      <p>Marta, clienta desde 2024</p>
    </section>
    <section id="preguntas">
      <h2>Preguntas frecuentes</h2>
      <details>
        <summary>¿Qué día llega la caja?</summary>
        <p>Los jueves por la tarde.</p>
      </details>
      <details>
        <summary>¿Puedo cancelar?</summary>
        <p>Sí, cuando quieras y sin coste.</p>
      </details>
    </section>
  </main>
</body>
</html>
`,
    checks: [
      [todos(...['beneficios', 'opiniones', 'preguntas'].map((id) => `<section\\b${con('id', id)}[^>]*>(?:(?!</section>)[\\s\\S])*<h2\\b[^>]*>\\s*[^\\s<]`)), 'Hay tres secciones, cada una con su h2', 'Tres section con los id beneficios, opiniones y preguntas, y un h2 dentro de cada una.', 2],
      [/(?:<article\b[^>]*>(?:(?!<\/article>)[\s\S])*<h3\b[^>]*>\s*(?:<[^>]+>\s*)*[^\s<](?:(?!<\/article>)[\s\S])*<p\b[^>]*>\s*(?:<[^>]+>\s*)*[^\s<](?:(?!<\/article>)[\s\S])*<\/article>[\s\S]*?){3}/i, 'Hay tres beneficios con título y texto', 'Tres article, cada uno con un h3 y un p que no estén vacíos.', 2],
      [/320\s+familias/i, 'Das el dato real: 320 familias', 'Escribe el dato tal como te lo dieron. Un número concreto convence más que "muchas".'],
      [/<blockquote\b[^>]*>(?:(?!<\/blockquote>)[\s\S])*Cocino m[áa]s y tiro menos comida(?:(?!<\/blockquote>)[\s\S])*<\/blockquote>/i, 'La cita va en blockquote, palabra por palabra', 'Dentro de blockquote: Cocino más y tiro menos comida. No la adornes.', 2],
      [/\bMarta\b/, 'Dices quién habla', 'Escribe el nombre, Marta, junto a la cita.'],
      [DOS_PREGUNTAS, 'Hay dos preguntas que se abren y se cierran', 'En cada details, primero summary con la pregunta y después la respuesta en un p.', 2],
    ],
    hints: [
      'Empieza por las tres section vacías con su id y su h2. Después rellena una cada vez.',
      'details se abre y se cierra solo, sin JavaScript. Lo que va en summary se ve siempre.',
      'Para los beneficios, coge una característica y pregunta "¿y eso de qué me sirve?". La respuesta es el beneficio.',
    ],
    learn: ['Prueba social honesta', 'details y summary', 'Etiquetas con significado'],
    search: ['developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/details', 'developer.mozilla.org/es/docs/Web/HTML/Reference/Elements/blockquote'],
    aprende: {
      idea: `Después de la portada, la persona se pregunta: "¿me sirve?", "¿puedo fiarme?" y "¿y si...?". Cada sección responde una.

- **Beneficios**: qué cambia en su vida. "Batería de 20 horas" es una característica. "Un viaje entero sin buscar un enchufe" es el beneficio.
- **Prueba social**: señales de que otras personas ya confían. Tiene que ser **verdadera**: inventar opiniones engaña al cliente, y en muchos países es ilegal.
- **Preguntas frecuentes**: resuelven las dudas que frenan la decisión.

La etiqueta **details** guarda un texto que se abre al pulsar su **summary**, sin JavaScript.`,
      ejemplo: {
        titulo: 'Una guardería de perros',
        codigo: `<section id="ventajas">
  <h2>Mientras trabajas, él juega</h2>
  <article>
    <h3>Vuelve cansado y tranquilo</h3>
    <p>Sale a correr dos veces al día.</p>
  </article>
</section>
<section id="dudas">
  <h2>Dudas habituales</h2>
  <details>
    <summary>¿Necesita vacunas?</summary>
    <p>Sí. Te pediremos su cartilla el primer día.</p>
  </details>
</section>`,
        pasos: [
          'El h3 dice el beneficio y el p explica de dónde sale.',
          'Cada section tiene un id, para poder enlazarla, y un h2 que la presenta.',
          'La pregunta va en summary. La respuesta va después, dentro de details.',
        ],
      },
    },
  },
  {
    id: 'web-9', track: 'web', level: 3, title: 'Que la encuentren, la compartan y cargue rápido',
    brief: `La página de la escuela de guitarra **Seis Cuerdas** se ve bien, pero nadie la encuentra. Mejora el **head** y las imágenes.

En **head**:

- Un título (**title**) de **20 a 65 caracteres** que incluya **Seis Cuerdas**.
- Una descripción (**meta** con **name="description"**) de **50 a 160 caracteres**.
- Cuatro etiquetas **meta** con **property** para cuando se comparta: **og:title**, **og:description**, **og:url** con **https://seiscuerdas.example/** y **og:image** con **https://seiscuerdas.example/img/aula.jpg**.

En las imágenes:

- **img/aula.jpg** mide **1200** de ancho y **600** de alto. Se ve al entrar, así que no la retrases.
- **img/profesora.jpg** mide **600** de ancho y **400** de alto. Está al final de la página: cárgala tarde con **loading="lazy"**.
- Escribe las medidas en los atributos **width** y **height**, sin "px".`,
    starter: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Inicio</title>
  <style>
    img {
      max-width: 100%;
      height: auto;
    }
  </style>
</head>
<body>
  <main>
    <h1>Toca tu primera canción en un mes</h1>
    <img src="img/aula.jpg" alt="Aula con seis guitarras colgadas en la pared">
    <p>Clases en grupos pequeños para personas que empiezan de cero.</p>
    <h2>Tu profesora</h2>
    <img src="img/profesora.jpg" alt="La profesora afinando una guitarra española">
  </main>
</body>
</html>
`,
    solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Clases de guitarra para empezar | Seis Cuerdas</title>
  <meta name="description" content="Aprende guitarra desde cero en grupos pequeños y toca tu primera canción en un mes.">
  <meta property="og:title" content="Toca tu primera canción en un mes">
  <meta property="og:description" content="Clases de guitarra en grupos pequeños para empezar de cero.">
  <meta property="og:url" content="https://seiscuerdas.example/">
  <meta property="og:image" content="https://seiscuerdas.example/img/aula.jpg">
  <style>
    img {
      max-width: 100%;
      height: auto;
    }
  </style>
</head>
<body>
  <main>
    <h1>Toca tu primera canción en un mes</h1>
    <img src="img/aula.jpg" alt="Aula con seis guitarras colgadas en la pared" width="1200" height="600">
    <p>Clases en grupos pequeños para personas que empiezan de cero.</p>
    <h2>Tu profesora</h2>
    <img src="img/profesora.jpg" alt="La profesora afinando una guitarra española" width="600" height="400" loading="lazy">
  </main>
</body>
</html>
`,
    checks: [
      [/<title>\s*(?=[^<]*Seis Cuerdas)(?=\S)[^<]{20,65}<\/title>/i, 'El título dice qué es y de quién', 'De 20 a 65 caracteres, con el nombre Seis Cuerdas. Por ejemplo: qué ofreces y el nombre.', 2],
      [new RegExp(`<meta\\b${con('name', 'description')}${contenido(50, 160)}`, 'i'), 'La descripción tiene de 50 a 160 caracteres', 'Una meta con name="description" y el resumen en content.', 2],
      [todos(`<meta\\b${con('property', 'og:title')}${contenido(5, 200)}`, `<meta\\b${con('property', 'og:description')}${contenido(10, 300)}`), 'Al compartirla tiene título y descripción', 'Dos meta con property="og:title" y property="og:description". El texto va en content.', 2],
      [todos(`<meta\\b${con('property', 'og:url')}${con('content', 'https://seiscuerdas\\.example/?')}`, `<meta\\b${con('property', 'og:image')}${con('content', 'https://seiscuerdas\\.example/img/aula\\.jpg')}`), 'La dirección y la imagen para compartir son completas', 'og:url y og:image llevan la dirección entera, con https:// delante.', 2],
      [todos(`<img\\b${con('src', '(?:\\./)?img/aula\\.jpg')}${con('width', '1200')}${con('height', '600')}`, `<img\\b${con('src', '(?:\\./)?img/profesora\\.jpg')}${con('width', '600')}${con('height', '400')}`), 'Las dos imágenes reservan su espacio', 'En cada img, los atributos width y height con sus medidas, solo el número.', 3],
      [todos(`<img\\b(?![^>]*\\sloading\\s*=\\s*["']?lazy)${con('src', '(?:\\./)?img/aula\\.jpg')}`, `<img\\b${con('src', '(?:\\./)?img/profesora\\.jpg')}${con('loading', 'lazy')}`), 'Solo se retrasa la imagen del final', 'loading="lazy" va en img/profesora.jpg, no en img/aula.jpg.', 3],
    ],
    hints: [
      'Las etiquetas meta no se cierran y no se ven en la página: son datos para buscadores y redes.',
      'La descripción usa name; las etiquetas que empiezan por og: usan property. En las dos, el valor va en content.',
      'La imagen que se comparte necesita la dirección completa, porque la red social la pide desde fuera de tu web.',
    ],
    learn: ['Título y descripción', 'Open Graph', 'Rendimiento de imágenes'],
    search: ['developers.google.com/search/docs/fundamentals/seo-starter-guide', 'ogp.me', 'web.dev/articles/browser-level-image-lazy-loading'],
    aprende: {
      idea: `**SEO** es ayudar a que los buscadores entiendan y enseñen tu página. Lo básico está en **head**: un **title** único y claro y una **description** que resuma la página. El buscador puede enseñarlos en sus resultados, aunque a veces elige otro texto.

**Open Graph** son etiquetas que leen las redes y los chats para crear la tarjeta con foto y título cuando pegas un enlace.

Con las imágenes, dos trucos:

- **width** y **height** reservan el hueco antes de que la imagen llegue. Así el texto no da saltos.
- **loading="lazy"** deja para después las imágenes que aún no se ven. No la uses en la imagen principal: la retrasarías.`,
      ejemplo: {
        titulo: 'La página de un faro que se visita',
        codigo: `<head>
  <title>Visitas al faro de Punta Gris con guía</title>
  <meta name="description" content="Sube los 180 escalones del faro con un guía local. Visitas cada sábado.">
  <meta property="og:title" content="Sube al faro de Punta Gris">
  <meta property="og:image" content="https://puntagris.example/faro.jpg">
</head>
<body>
  <img src="faro.jpg" alt="Faro blanco sobre un acantilado" width="800" height="500">
  <img src="mapa.png" alt="Mapa para llegar desde el puerto" width="400" height="300" loading="lazy">
</body>`,
        pasos: [
          'El título dice qué se hace y dónde. Se entiende sin ver la página.',
          'og:image lleva la dirección completa, con https.',
          'Las dos imágenes reservan su hueco. Solo el mapa, que está más abajo, se carga tarde.',
        ],
      },
    },
  },

  // ───── Proyecto ─────
  {
    id: 'web-10', track: 'web', level: 4, title: 'Proyecto: tu landing page completa',
    brief: `Inventa un negocio y crea su landing page completa en un solo archivo HTML, con el CSS dentro de **style**. Un objetivo: que la persona deje su correo.

Tiene que llevar:

- **Head completo**: doctype, **lang="es"**, codificación UTF-8, viewport, un **title** y una meta **description** de **50 a 160 caracteres**.
- **Portada**: un solo **h1** y un enlace de llamada a la acción hacia **#contacto**.
- **Beneficios**: una **section** con **id="beneficios"** y al menos tres títulos **h3**, cada uno seguido de un párrafo **p**.
- **Preguntas**: al menos dos **details** con su **summary** y su respuesta.
- **Contacto**: una **section** con **id="contacto"** y un **form** con un campo **id="correo"** de tipo **email**, obligatorio y con su **label**, y un botón para enviar.
- **Permiso**: dentro del formulario, una casilla (**type="checkbox"**) con **id="acepto"**, su **label**, obligatoria y sin marcar de antemano.
- **Diseño**: usa **flex** o **grid**, y una **@media** con **min-width** para pantallas anchas.

Como el negocio es inventado, no pongas opiniones de clientes: no existen.`,
    starter: `<!-- Tu landing page completa. Escribe primero todo el HTML y después el CSS. -->
`,
    solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Té Nube: tés de hoja para tardes tranquilas</title>
  <meta name="description" content="Recibe cada mes tres tés de hoja entera elegidos para ti, con una guía para prepararlos bien.">
  <style>
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      font-family: system-ui, sans-serif;
      line-height: 1.6;
      color: #1f2937;
    }
    section,
    .hero {
      max-width: 960px;
      margin: 0 auto;
      padding: 40px 20px;
    }
    .hero {
      text-align: center;
    }
    h1 {
      font-size: 2rem;
      line-height: 1.2;
    }
    .boton {
      display: inline-block;
      padding: 14px 24px;
      border: 0;
      border-radius: 8px;
      background-color: #115e59;
      color: #ffffff;
      font: inherit;
      text-decoration: none;
    }
    .boton:hover,
    .boton:focus-visible {
      background-color: #134e4a;
    }
    .lista {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
    }
    .lista article {
      padding: 20px;
      border-radius: 12px;
      background-color: #f0fdfa;
    }
    input[type="email"] {
      display: block;
      width: 100%;
      max-width: 360px;
      padding: 12px;
      font: inherit;
    }
    @media (min-width: 768px) {
      h1 {
        font-size: 3rem;
      }
      .hero {
        padding: 96px 20px;
      }
    }
  </style>
</head>
<body>
  <header class="hero">
    <h1>Una pausa de verdad, cada tarde</h1>
    <p>Tres tés de hoja entera en tu buzón cada mes, elegidos según tus gustos.</p>
    <a class="boton" href="#contacto">Quiero probarlo</a>
  </header>
  <main>
    <section id="beneficios">
      <h2>Qué ganas</h2>
      <div class="lista">
        <article>
          <h3>Descubres sin equivocarte</h3>
          <p>Nos dices qué te gusta y elegimos por ti.</p>
        </article>
        <article>
          <h3>Siempre te sale bien</h3>
          <p>Cada bolsa explica la temperatura y los minutos.</p>
        </article>
        <article>
          <h3>Sin ataduras</h3>
          <p>Puedes parar cuando quieras desde tu cuenta.</p>
        </article>
      </div>
    </section>
    <section id="preguntas">
      <h2>Preguntas frecuentes</h2>
      <details>
        <summary>¿Hay tés sin cafeína?</summary>
        <p>Sí. Puedes pedir solo infusiones.</p>
      </details>
      <details>
        <summary>¿Cuándo llega?</summary>
        <p>En la primera semana de cada mes.</p>
      </details>
    </section>
    <section id="contacto">
      <h2>Te avisamos cuando abramos</h2>
      <form>
        <p>
          <label for="correo">Tu correo</label>
          <input type="email" id="correo" name="correo" autocomplete="email" required>
        </p>
        <p>
          <input type="checkbox" id="acepto" name="acepto" required>
          <label for="acepto">Acepto que me escriban para avisarme de la apertura.</label>
        </p>
        <button class="boton" type="submit">Avisarme</button>
      </form>
    </section>
  </main>
  <footer>
    <p>Té Nube. Proyecto de práctica: este negocio no existe.</p>
  </footer>
</body>
</html>
`,
    checks: [
      [todos('^\\s*<!doctype\\s+html\\s*>', '<html\\b[^>]*\\slang\\s*=\\s*["\']?es\\b', '<meta\\b[^>]*\\scharset\\s*=\\s*["\']?utf-?8\\b', `<meta\\b${con('name', 'viewport')}[^>]*width\\s*=\\s*device-width`, '<title>\\s*[^<\\s]', `<meta\\b${con('name', 'description')}${contenido(50, 160)}`), 'El head está completo', 'Revisa la lista: doctype, lang="es", charset, viewport, title y una description de 50 a 160 caracteres.', 2],
      [new RegExp(`^(?!(?:[\\s\\S]*<h1\\b){2})(?=[\\s\\S]*<h1\\b)(?=[\\s\\S]*<a\\b${con('href', '#contacto')}[^>]*>\\s*(?:<[^>]+>\\s*)*[^\\s<])`, 'i'), 'Un titular y una llamada a la acción', 'Un solo h1 y un enlace con href="#contacto".', 2],
      [new RegExp(`<section\\b${con('id', 'beneficios')}[^>]*>(?:(?:(?!</section>)[\\s\\S])*?<h3\\b[^>]*>\\s*(?:<[^>]+>\\s*)*[^\\s<](?:(?!</h3>)[\\s\\S])*</h3>\\s*<p\\b[^>]*>\\s*(?:<[^>]+>\\s*)*[^\\s<]){3}`, 'i'), 'Tres beneficios con su explicación', 'Dentro de la section con id="beneficios": tres h3 y, después de cada uno, un p.', 2],
      [DOS_PREGUNTAS, 'Dos preguntas frecuentes', 'Dos details, cada uno con summary y una respuesta.'],
      [new RegExp(`^(?=[\\s\\S]*(?:${etiqueta('correo')}))[\\s\\S]*<section\\b${con('id', 'contacto')}[^>]*>(?:(?!</section>)[\\s\\S])*<form\\b(?=(?:(?!</form>)[\\s\\S])*<input\\b${con('id', 'correo')}${con('type', 'email')}(?=[^>]*\\srequired\\b))(?=(?:(?!</form>)[\\s\\S])*(?:${BOTON_ENVIAR}|<input\\b${con('type', 'submit')}))`, 'i'), 'El formulario pide el correo', 'En la section con id="contacto": un form con el campo correo (email, required y su label) y un botón de enviar.', 2],
      [todos(etiqueta('acepto'), `<input\\b(?![^>]*\\schecked\\b)${con('id', 'acepto')}${con('type', 'checkbox')}(?=[^>]*\\srequired\\b)`), 'Pides permiso de forma honesta', 'Una casilla con id="acepto", type="checkbox", required, su label y sin checked.'],
      [/<style\b[^>]*>(?=(?:(?!<\/style>)[\s\S])*display\s*:\s*(?:inline-)?(?:flex|grid)\b)(?=(?:(?!<\/style>)[\s\S])*@media[^{]*\(\s*(?:min-width\s*:|width\s*>=?)\s*[\d.]+(?:px|r?em)\s*\)[^{]*\{\s*[^{}\s])/i, 'El diseño se adapta a la pantalla', 'Dentro de style: display: flex o grid en alguna regla, y una @media (min-width: ...) con reglas dentro.', 2],
    ],
    hints: [
      'Antes de escribir código, responde en papel: ¿para quién es?, ¿qué gana?, ¿qué quiero que haga?',
      'Avanza por partes y mira el resultado cada vez: head, portada, beneficios, preguntas, formulario y, al final, el CSS.',
      'Reutiliza lo que hiciste en los retos anteriores: es lo que se hace en el trabajo. Cambia los textos y revisa los id.',
    ],
    learn: ['Planificar una landing', 'Formularios con permiso', 'Revisar antes de publicar'],
    search: ['web.dev/learn/html', 'web.dev/learn/css', 'docs.github.com/es/pages'],
    aprende: {
      idea: `Un proyecto grande se hace con piezas pequeñas que ya conoces. El orden que funciona:

- **Primero, el mensaje**: a quién le hablas, qué gana y qué acción le pides.
- **Después, el HTML** completo, sin estilos. Si se entiende así, la base es buena.
- **Luego, el CSS** para el móvil. Y al final, los cambios para pantallas anchas.
- **Por último, una revisión**: enlaces, formulario, textos y pantalla estrecha.

Si pides datos personales, explica para qué los quieres y pide permiso con una casilla **sin marcar**. Una casilla ya marcada no es un permiso de verdad.`,
      ejemplo: {
        titulo: 'El plano de otra landing, antes de los detalles',
        codigo: `<!-- Para: padres con poco tiempo. Acción: pedir cita. -->
<header>
  <h1>Corte de pelo infantil sin lágrimas</h1>
  <a href="#cita">Pedir cita</a>
</header>
<main>
  <section id="motivos"><h2>Por qué vuelven contentos</h2></section>
  <section id="dudas"><h2>Lo que más nos preguntan</h2></section>
  <section id="cita"><h2>Elige tu día</h2></section>
</main>
<footer><p>Calle Mayor 3</p></footer>`,
        pasos: [
          'El comentario del principio fija para quién es y qué acción se busca.',
          'Cada sección empieza como una caja con su id y su título. Los detalles vienen después.',
          'El enlace de la portada y el id de la última sección coinciden: la página ya funciona de principio a fin.',
        ],
      },
    },
  },
];

module.exports = { track, challenges };
