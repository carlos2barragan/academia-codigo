// El recorrido "Mira → Entiende → Practica guiado" de HTML, CSS y landing pages (web-1 a web-10).
// Los ejemplos tratan de otros temas que el reto, nunca su solución. Forma: ver FORMATO.md.

module.exports = {
  'web-1': {
    corto: 'El esqueleto HTML',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: cajas con nombre',
        codigo: `<p>Hoy hay sopa.</p>

<h1>Menú del día</h1>`,
        subtitulos: [
          'Una página web es texto metido en cajas con nombre: las etiquetas.',
          'Una etiqueta se abre con <p> y se cierra con </p>, con una barra.',
          'El nombre dice qué es: p es un párrafo y h1 es el título principal.',
        ],
      },
      {
        titulo: 'Dos partes: head y body',
        codigo: `<html lang="es">
<head>
  <title>Casa Luna</title>
</head>
<body>
  <h1>Menú del día</h1>
</body>
</html>`,
        subtitulos: [
          'html envuelve toda la página, y lang dice en qué idioma está.',
          'head es como la ficha de un libro: datos sobre la página, no su contenido.',
          'title es el nombre que aparece en la pestaña del navegador.',
          'body es lo que ve la persona.',
        ],
      },
      {
        titulo: 'Las tres líneas que no se ven',
        codigo: `<!DOCTYPE html>

<meta charset="UTF-8">
<meta name="viewport"
      content="width=device-width, initial-scale=1">`,
        subtitulos: [
          'El doctype va en la primera línea: pide las reglas modernas de HTML.',
          'charset UTF-8 hace que las tildes y la ñ salgan bien.',
          'viewport pide al móvil que use su ancho real, no una página de ordenador en pequeño.',
          'Las dos meta van dentro de head. No se cierran, porque no envuelven nada.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `<!-- Mal: el título visible está en head -->
<head>
  <h1>Menú del día</h1>
</head>

<!-- Mal: falta la barra al cerrar -->
<h2>Postres<h2>

<!-- Bien -->
<h2>Postres</h2>`,
        subtitulos: [
          'El error más común: poner en head lo que se tiene que ver. Eso va en body.',
          'Otro muy típico: olvidar la barra. <h2> abre otra caja, no la cierra.',
          'El navegador no avisa: intenta arreglarlo y la página sale rara.',
        ],
      },
    ],
    traza: {
      codigo: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Casa Luna</title>
</head>
<body>
  <h1>Menú del día</h1>
  <p>Sopa y pescado.</p>
</body>
</html>`,
      titulo: 'Léelo como lo lee el navegador',
      ayuda: 'Avanza y mira qué sabe el navegador en cada línea.',
      rotulo: 'Lo que ya sabe',
      pasos: [
        { l: 1, m: [['reglas', 'HTML moderno']], nota: 'La primera línea dice qué reglas usar.' },
        { l: 2, m: [['reglas', 'HTML moderno'], ['idioma', 'español']], nota: 'El idioma ayuda al traductor y a los lectores de pantalla, que leen la página en voz alta.' },
        { l: 4, m: [['idioma', 'español'], ['letras', 'UTF-8']], nota: 'Ya puede leer bien las tildes.' },
        { l: 5, m: [['pestaña', 'Casa Luna']], nota: 'Escribe el título en la pestaña. En la página todavía no se ve nada.' },
        { l: 8, m: [['pestaña', 'Casa Luna'], ['título', 'Menú del día']], s: 'Menú del día', nota: 'Ya está en body: esto sí se dibuja, en grande.' },
        { l: 9, m: [['pestaña', 'Casa Luna'], ['título', 'Menú del día'], ['párrafo', 'Sopa y pescado.']], s: 'Menú del día\nSopa y pescado.', nota: 'El párrafo va debajo, en su propia línea.' },
      ],
    },
    quiz: {
      pregunta: '¿Dónde aparece el texto de la etiqueta title?',
      opciones: ['En grande, al principio de la página', 'En la pestaña del navegador', 'En ningún sitio'],
      correcta: 1,
      porque: [
        'Ese es el h1. Va en body y es otra etiqueta.',
        'Eso es. También suele ser el título que enseñan los buscadores.',
        'Sí aparece: en la pestaña, y al guardar la página en favoritos.',
      ],
    },
    guiado: {
      enunciado: 'Completa la página de un cine: el idioma, la parte que se ve y el cierre del título.',
      codigo: `<html lang="___">
<head>
  <title>Cine Delicias</title>
</head>
<___>
  <h1>Cine Delicias___
</body>
</html>`,
      huecos: [
        { ok: ['es'], pista: 'El código de dos letras del español.' },
        { ok: ['body'], pista: 'La parte de la página que ve la persona. Mira cómo se cierra más abajo.' },
        { ok: ['</h1>'], pista: 'Igual que la etiqueta que abre, pero con una barra después de <.' },
      ],
    },
  },

  'web-2': {
    corto: 'Listas, imágenes, enlaces',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una lista es una caja de cajas',
        codigo: `<ul>
  <li>Harina</li>
  <li>Huevos</li>
</ul>`,
        subtitulos: [
          'ul es la caja grande: una lista con viñetas.',
          'Cada elemento va en su propia caja li.',
          'Si el orden importa, como en los pasos de una receta, cambia ul por ol y saldrán números.',
        ],
      },
      {
        titulo: 'Imágenes: src y alt',
        codigo: `<img src="fotos/tarta.jpg"
     alt="Tarta de manzana recién sacada del horno">`,
        subtitulos: [
          'img no envuelve nada, así que no se cierra. Todo va en sus atributos.',
          'src dice dónde está el archivo: carpeta fotos, archivo tarta.jpg.',
          'alt describe la foto para quien no la ve. También sale si la imagen no carga.',
          'Piensa en alt como en contar la foto por teléfono.',
        ],
      },
      {
        titulo: 'Enlaces: a dónde y con qué texto',
        codigo: `<a href="tartas.html">Más tartas</a>

<a href="https://es.wikipedia.org">Leer en Wikipedia</a>`,
        subtitulos: [
          'La etiqueta a crea un enlace. El destino va en href.',
          'Entre <a> y </a> va el texto que se pulsa.',
          'tartas.html es otra página de tu web. Es una dirección relativa.',
          'Para ir a otra web hace falta la dirección completa, con https.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `<!-- Mal: el navegador busca un archivo tuyo -->
<a href="es.wikipedia.org">Leer en Wikipedia</a>

<!-- Mal: no dice nada -->
<img src="fotos/tarta.jpg" alt="foto">
<a href="tartas.html">aquí</a>`,
        subtitulos: [
          'El error más común: olvidar https. El navegador busca ese nombre dentro de tu web y no lo encuentra.',
          'Otro: un alt vacío de contenido, como "foto". Cuenta qué se ve.',
          'Y un enlace que dice "aquí" no se entiende si se lee solo. Di a dónde lleva.',
        ],
      },
    ],
    traza: {
      codigo: `<h2>Ingredientes</h2>
<ul>
  <li>Harina</li>
  <li>Huevos</li>
</ul>
<img src="fotos/tarta.jpg" alt="Tarta de manzana">
<a href="tartas.html">Más tartas</a>`,
      ayuda: 'La foto no existe en este ejemplo. Mira qué hace el navegador.',
      rotulo: 'Lo que hay en la página',
      pasos: [
        { l: 1, m: [['título', 'Ingredientes']], s: 'Ingredientes', nota: 'Un título de segundo nivel.' },
        { l: 2, m: [['lista', 'vacía']], s: 'Ingredientes', nota: 'Empieza una lista con viñetas. Todavía no tiene nada.' },
        { l: 3, m: [['lista', '1 elemento']], s: 'Ingredientes\n• Harina', nota: 'El primer li añade una línea con su viñeta.' },
        { l: 4, m: [['lista', '2 elementos']], s: 'Ingredientes\n• Harina\n• Huevos', nota: 'El segundo li, igual.' },
        { l: 6, m: [['imagen', 'no encontrada'], ['alt', 'Tarta de manzana']], s: 'Ingredientes\n• Harina\n• Huevos\n[Tarta de manzana]', nota: 'Busca el archivo, no lo encuentra y enseña el texto alternativo.' },
        { l: 7, m: [['enlace', 'tartas.html']], s: 'Ingredientes\n• Harina\n• Huevos\n[Tarta de manzana] Más tartas', nota: 'Se ve el texto del enlace. El destino solo se usa al pulsarlo.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál es el mejor alt para la foto de un perro que salta a una piscina?',
      opciones: ['perro.jpg', 'Imagen', 'Perro marrón saltando a una piscina'],
      correcta: 2,
      porque: [
        'Ese es el nombre del archivo. No cuenta lo que pasa en la foto.',
        'Ya se sabe que es una imagen. Falta decir qué se ve.',
        'Eso es: quien no ve la foto se la puede imaginar.',
      ],
    },
    guiado: {
      enunciado: 'Completa la ficha de un hotel: una lista, una foto con su descripción y un enlace.',
      codigo: `<ul>
  <li>Piscina</li>
  <___>Desayuno</li>
</ul>
<img ___="fotos/terraza.jpg" ___="Terraza con vistas al mar">
<a ___="precios.html">Ver los precios</a>`,
      huecos: [
        { ok: ['li'], pista: 'La etiqueta de cada elemento de la lista, como la línea de arriba.' },
        { ok: ['src'], pista: 'El atributo que dice dónde está el archivo de la imagen.' },
        { ok: ['alt'], pista: 'El atributo con el texto alternativo.' },
        { ok: ['href'], pista: 'El atributo con el destino del enlace.' },
      ],
    },
  },

  'web-3': {
    corto: 'Formularios accesibles',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un papel con casillas',
        codigo: `<form>
  <label for="ciudad">Ciudad</label>
  <input type="text" id="ciudad" name="ciudad">
</form>`,
        subtitulos: [
          'form es la hoja entera. Cada input es una casilla para rellenar.',
          'label es el texto impreso al lado de la casilla: dice qué va en ella.',
          'for e id llevan la misma palabra. Eso une el texto con su casilla.',
          'name es el nombre con el que viaja el dato cuando se envía.',
        ],
      },
      {
        titulo: 'El tipo de cada campo',
        codigo: `<input type="email">
<input type="tel">
<input type="number" min="0" max="10">
<input type="date">
<input type="checkbox">`,
        subtitulos: [
          'type dice qué clase de dato esperas.',
          'El móvil cambia el teclado: con email aparece la arroba.',
          'number acepta límites: min es el menor valor permitido y max el mayor.',
          'date abre un calendario y checkbox es una casilla para marcar.',
        ],
      },
      {
        titulo: 'Obligatorio y listo para enviar',
        codigo: `<input type="tel" id="movil" name="movil" required>

<button type="submit">Pedir llamada</button>`,
        subtitulos: [
          'required es un atributo sin valor: basta con escribirlo.',
          'Si el campo está vacío, el navegador avisa y no envía nada.',
          'El botón de tipo submit envía el formulario. Va dentro de form.',
          'En el trabajo, el servidor revisa los datos otra vez: lo del navegador se puede saltar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `<!-- Mal: el texto desaparece al escribir -->
<input type="text" placeholder="Ciudad">

<!-- Mal: for e id no coinciden -->
<label for="ciudad">Ciudad</label>
<input type="text" id="campo1" name="ciudad">`,
        subtitulos: [
          'El error más común: usar solo placeholder. Al escribir desaparece y ya no sabes qué pedía.',
          'Otro: que for e id sean distintos. Se ve bien, pero no están unidos.',
          'Pruébalo así: pulsa sobre el texto. Si se activa el campo, están bien unidos.',
        ],
      },
    ],
    traza: {
      codigo: `<form>
  <label for="movil">Móvil</label>
  <input type="tel" id="movil" name="movil" required>
  <label for="dia">Día</label>
  <input type="date" id="dia" name="dia">
  <button type="submit">Pedir llamada</button>
</form>`,
      titulo: 'Alguien pulsa el botón sin rellenar nada',
      rotulo: 'Estado del formulario',
      pasos: [
        { l: 2, m: [['texto', 'Móvil'], ['busca el id', 'movil']], nota: 'El label busca un campo con id="movil".' },
        { l: 3, m: [['movil', 'unido a su label'], ['obligatorio', 'sí']], nota: 'Lo encuentra. Además, este campo no puede quedar vacío.' },
        { l: 5, m: [['movil', 'obligatorio'], ['dia', 'opcional']], nota: 'El día no tiene required: puede quedar vacío.' },
        { l: 6, m: [['botón', 'pulsado']], nota: 'La persona pulsa Pedir llamada. Antes de enviar, el navegador revisa los campos.' },
        { l: 3, m: [['movil', 'vacío'], ['envío', 'parado']], s: 'Aviso: rellena este campo', nota: 'Falta el móvil. El navegador avisa y lleva a la persona hasta ese campo. El texto del aviso cambia según el navegador.' },
        { l: null, m: [['movil', '600000000'], ['dia', 'vacío'], ['envío', 'hecho']], s: 'Se envía: movil=600000000 y dia vacío', nota: 'Al rellenarlo, se envía. Cada dato viaja con su name.' },
      ],
    },
    quiz: {
      pregunta: 'Un campo tiene id="edad". ¿Qué label está unido a él?',
      opciones: ['<label name="edad">Edad</label>', '<label for="edad">Edad</label>', '<label id="edad">Edad</label>'],
      correcta: 1,
      porque: [
        'name es para los datos que se envían. No une el label con el campo.',
        'Eso es: el for del label es igual al id del campo.',
        'Un id no se puede repetir en la página, y además no une nada.',
      ],
    },
    guiado: {
      enunciado: 'Completa el campo para inscribir a un perro en un curso. El peso es un número, desde 2, y es obligatorio.',
      codigo: `<label ___="peso">Peso en kilos</label>
<input type="___" id="peso" name="peso" ___="2" ___>
<button type="___">Inscribir</button>`,
      huecos: [
        { ok: ['for'], pista: 'El atributo del label que apunta al id del campo.' },
        { ok: ['number'], pista: 'El tipo de campo para números, en inglés.' },
        { ok: ['min'], pista: 'El atributo con el menor valor permitido.' },
        { ok: ['required'], pista: 'La palabra que hace obligatorio un campo.' },
        { ok: ['submit'], pista: 'El tipo de botón que envía el formulario.' },
      ],
    },
  },

  'web-4': {
    corto: 'Selectores y cajas',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: a quién y qué',
        codigo: `h2 {
  color: navy;
}
.nota {
  color: gray;
}`,
        subtitulos: [
          'Una regla de CSS es una orden: a quién y qué.',
          'Antes de la llave va el selector. h2 elige todos los h2.',
          'Con un punto delante eliges por clase: .nota busca class="nota" en el HTML.',
          'Dentro van las propiedades con su valor. Cada una acaba en punto y coma.',
        ],
      },
      {
        titulo: 'Todo es una caja',
        codigo: `.cupon {
  padding: 20px;
  border: 1px dashed gray;
  margin: 30px;
}`,
        subtitulos: [
          'Piensa en un cuadro colgado en la pared.',
          'padding es el espacio entre la pintura y el marco.',
          'border es el marco.',
          'margin es la distancia hasta los otros cuadros.',
        ],
      },
      {
        titulo: 'Medir bien la caja',
        codigo: `* { box-sizing: border-box; }

.cupon {
  max-width: 400px;
  border-radius: 6px;
  background-color: #fef9c3;
}
.codigo { font-weight: bold; }`,
        subtitulos: [
          'El asterisco elige todos los elementos.',
          'Con border-box, el ancho que escribes ya incluye el relleno y el borde.',
          'max-width pone un tope: en una pantalla estrecha la caja encoge.',
          'border-radius redondea las esquinas, y font-weight da más grosor a la letra.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `/* Mal: falta el punto, busca una etiqueta <cupon> */
cupon { padding: 20px; }

/* Mal: falta el punto y coma */
.cupon {
  padding: 20px
  color: navy;
}`,
        subtitulos: [
          'El error más común: olvidar el punto de la clase. La regla no encuentra a nadie.',
          'Otro: olvidar el punto y coma. Aquí se pierden las dos líneas.',
          'CSS no da errores: ignora lo que no entiende. Si algo no cambia, mira el punto y el punto y coma.',
        ],
      },
    ],
    traza: {
      codigo: `* { box-sizing: border-box; }
.cupon {
  width: 200px;
  padding: 20px;
  border: 5px solid green;
}`,
      titulo: '¿Cuánto sitio queda para el texto?',
      ayuda: 'Sigue las cuentas que hace el navegador.',
      rotulo: 'Medidas',
      pasos: [
        { l: 1, m: [['cuenta', 'relleno y borde incluidos']], nota: 'Desde ahora, el ancho escrito es el ancho total de la caja.' },
        { l: 3, m: [['ancho total', '200px']], nota: 'El cupón ocupará 200px, sin sorpresas.' },
        { l: 4, m: [['ancho total', '200px'], ['relleno', '20px + 20px']], nota: 'El relleno va a los dos lados: se lleva 40px.' },
        { l: 5, m: [['ancho total', '200px'], ['relleno', '40px'], ['borde', '5px + 5px']], nota: 'El borde también va a los dos lados: otros 10px.' },
        { l: null, m: [['ancho total', '200px'], ['para el texto', '150px']], nota: '200 menos 40 menos 10 son 150px. Sin border-box, la caja habría ocupado 250px.' },
      ],
    },
    quiz: {
      pregunta: 'El HTML dice <p class="oferta">. ¿Qué selector lo elige por su clase?',
      opciones: ['oferta', '#oferta', '.oferta'],
      correcta: 2,
      porque: [
        'Sin punto, busca una etiqueta que se llame oferta.',
        'La almohadilla elige por id, no por clase.',
        'Eso es: un punto y el nombre de la clase.',
      ],
    },
    guiado: {
      enunciado: 'Da estilo a una entrada de concierto con class="entrada": relleno, esquinas redondeadas y un ancho máximo.',
      codigo: `___entrada {
  ___: 18px;
  ___: 10px;
  ___: 500px;
}`,
      huecos: [
        { ok: ['.'], pista: 'El signo que se pone delante del nombre de una clase.' },
        { ok: ['padding'], pista: 'El espacio entre el contenido y el borde.' },
        { ok: ['border-radius'], pista: 'La propiedad que redondea las esquinas.' },
        { ok: ['max-width'], pista: 'Un tope de ancho: máximo en inglés es max.' },
      ],
    },
  },

  'web-5': {
    corto: 'Flexbox en una barra',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una balda con libros',
        codigo: `<div class="balda">
  <span>Libro A</span>
  <span>Libro B</span>
</div>

.balda { display: flex; }`,
        subtitulos: [
          'Flexbox es una balda: tú decides cómo se colocan los libros en ella.',
          'Se activa en la balda, no en los libros: display: flex va en la caja que los contiene.',
          'Desde ese momento, sus hijos directos se ponen en fila.',
        ],
      },
      {
        titulo: 'Repartir y centrar',
        codigo: `.pie {
  display: flex;
  justify-content: space-between;
  align-items: center;
}`,
        subtitulos: [
          'justify-content reparte a lo largo de la fila.',
          'space-between manda el primero a un extremo y el último al otro.',
          'align-items decide la altura: center los alinea por el medio.',
        ],
      },
      {
        titulo: 'Espacio y salto de línea',
        codigo: `.redes {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  list-style: none;
}`,
        subtitulos: [
          'gap deja hueco entre los elementos, pero no en los extremos.',
          'flex-wrap: wrap permite que pasen a otra línea si no caben. En un móvil es imprescindible.',
          'Si la caja es una lista, list-style: none quita las viñetas.',
          'Una caja puede ser hija de una fila y, a la vez, tener su propia fila dentro.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `<footer class="pie">
  <p>Bar Sol</p>
  <ul class="redes">
    <li>Fotos</li>
    <li>Vídeos</li>
  </ul>
</footer>

.pie { display: flex; }
/* los li siguen uno debajo del otro */`,
        subtitulos: [
          'El error más común: creer que flex llega hasta los nietos.',
          'Los hijos del pie son dos: el párrafo y la lista. Los li son hijos de la lista.',
          'Para poner los li en fila, la lista necesita su propio display: flex.',
        ],
      },
    ],
    traza: {
      codigo: `.pie {
  display: flex;
  justify-content: space-between;
}
.redes {
  display: flex;
  gap: 12px;
  list-style: none;
}`,
      titulo: 'El pie de página de un bar, línea a línea',
      ayuda: 'El pie contiene el nombre del bar y una lista con dos enlaces.',
      rotulo: 'Cómo están colocados',
      pasos: [
        { l: 1, m: [['nombre y lista', 'uno debajo del otro']], s: 'Bar Sol\n• Fotos\n• Vídeos', nota: 'Así se ve sin CSS: todo en vertical.' },
        { l: 2, m: [['nombre y lista', 'en fila']], s: 'Bar Sol  • Fotos\n         • Vídeos', nota: 'Los dos hijos del pie se ponen en fila. Los li siguen en vertical.' },
        { l: 3, m: [['nombre', 'a la izquierda'], ['lista', 'a la derecha']], s: 'Bar Sol              • Fotos\n                     • Vídeos', nota: 'El espacio libre queda en medio.' },
        { l: 6, m: [['lista', 'a la derecha'], ['enlaces', 'en fila']], s: 'Bar Sol        • Fotos• Vídeos', nota: 'Ahora la lista también es flexible: sus li se ponen en fila, pegados.' },
        { l: 7, m: [['enlaces', 'en fila, con 12px entre ellos']], s: 'Bar Sol     • Fotos   • Vídeos', nota: 'gap los separa.' },
        { l: 8, m: [['enlaces', 'sin viñetas']], s: 'Bar Sol         Fotos   Vídeos', nota: 'Sin viñetas, ya parece un menú.' },
      ],
    },
    quiz: {
      pregunta: 'Quieres poner en fila tres fotos que están dentro de un div. ¿Dónde escribes display: flex?',
      opciones: ['En el div que las contiene', 'En cada foto', 'En body'],
      correcta: 0,
      porque: [
        'Eso es: flex se pone en la caja y afecta a sus hijos directos.',
        'Así cada foto sería una balda, pero nadie las pondría en fila a ellas.',
        'body es una caja más lejana. Las fotos no son sus hijas directas.',
      ],
    },
    guiado: {
      enunciado: 'Coloca los filtros de una tienda en fila, repartidos a los extremos, centrados en vertical y con 10px de separación.',
      codigo: `.filtros {
  display: ___;
  ___: space-between;
  align-items: ___;
  ___: 10px;
}`,
      huecos: [
        { ok: ['flex'], pista: 'El valor que activa flexbox.' },
        { ok: ['justify-content'], pista: 'La propiedad que reparte a lo largo de la fila.' },
        { ok: ['center'], pista: 'Centro, en inglés americano.' },
        { ok: ['gap'], pista: 'Hueco, en inglés. Tres letras.' },
      ],
    },
  },

  'web-6': {
    corto: 'Grid y móvil primero',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una caja de bombones',
        codigo: `.fotos {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 10px;
}`,
        subtitulos: [
          'Grid es una caja de bombones: huecos en filas y columnas.',
          'grid-template-columns dice cuántas columnas hay y cuánto miden.',
          '1fr es una parte del espacio libre. Tres veces 1fr son tres columnas iguales.',
          'Los elementos van llenando los huecos en orden. Las filas se crean solas.',
        ],
      },
      {
        titulo: 'repeat, minmax y auto-fit',
        codigo: `/* 4 columnas iguales */
repeat(4, 1fr)

/* una medida entre 100px y 1fr */
minmax(100px, 1fr)

/* tantas columnas como quepan */
repeat(auto-fit, 100px)`,
        subtitulos: [
          'repeat evita escribir lo mismo muchas veces: cuántas y de qué ancho.',
          'minmax da un mínimo y un máximo. La columna nunca baja del mínimo.',
          'auto-fit cambia el número fijo por "las que quepan".',
          'Se combinan: el ancho que repites puede ser un minmax.',
        ],
      },
      {
        titulo: 'Móvil primero',
        codigo: `.lema { font-size: 1.25rem; }

@media (min-width: 1000px) {
  .lema { font-size: 2rem; }
}`,
        subtitulos: [
          'Primero escribes el estilo del móvil, sin condiciones.',
          '@media pone una condición: esto vale si la pantalla mide 1000px o más.',
          'Dentro van reglas completas, con sus propias llaves.',
          'rem es una medida que depende del tamaño de letra de la persona. Normalmente 1rem son 16px.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `/* Mal: la regla general va después */
@media (min-width: 1000px) {
  .lema { font-size: 2rem; }
}
.lema { font-size: 1.25rem; }`,
        subtitulos: [
          'El error más común: poner la regla general debajo de @media.',
          'Las dos reglas valen lo mismo, así que gana la última. El lema nunca crece.',
          'Orden correcto: primero lo general y después los cambios para pantallas grandes.',
          'Y no olvides las dos llaves del final: una cierra la regla y otra cierra @media.',
        ],
      },
    ],
    traza: {
      codigo: `.fotos {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
}
@media (min-width: 1000px) {
  .fotos {
    grid-template-columns: repeat(4, 1fr);
  }
}`,
      titulo: 'Ocho fotos en dos pantallas distintas',
      ayuda: 'Primero un móvil de 390px. Después, un ordenador de 1200px.',
      rotulo: 'La cuadrícula',
      pasos: [
        { l: 2, m: [['pantalla', '390px'], ['modo', 'cuadrícula']], nota: 'La caja pasa a ser una cuadrícula.' },
        { l: 3, m: [['pantalla', '390px'], ['columnas', '2'], ['filas', '4']], s: '1 2\n3 4\n5 6\n7 8', nota: 'Dos columnas iguales. Con ocho fotos salen cuatro filas.' },
        { l: 5, m: [['pantalla', '390px'], ['¿1000px o más?', 'no']], s: '1 2\n3 4\n5 6\n7 8', nota: 'No se cumple la condición. El móvil se salta este bloque.' },
        { l: 5, m: [['pantalla', '1200px'], ['¿1000px o más?', 'sí']], nota: 'Ahora el ordenador. Aquí sí se cumple.' },
        { l: 7, m: [['pantalla', '1200px'], ['columnas', '4'], ['filas', '2']], s: '1 2 3 4\n5 6 7 8', nota: 'Esta regla va después y gana a la primera: cuatro columnas.' },
      ],
    },
    quiz: {
      pregunta: 'Una caja mide 500px y no tiene gap. Las columnas son repeat(auto-fit, minmax(200px, 1fr)) y hay muchas fotos. ¿Cuántas columnas salen?',
      opciones: ['1', '2', '3'],
      correcta: 1,
      porque: [
        'Caben más: dos columnas de 200px ocupan 400px.',
        'Eso es. Caben dos de 200px, y 1fr reparte lo que sobra: cada una mide 250px.',
        'Tres columnas de 200px necesitan 600px, y solo hay 500px.',
      ],
    },
    guiado: {
      enunciado: 'Haz una cuadrícula de recetas con 2 columnas en el móvil y 3 a partir de 600px.',
      codigo: `.recetas {
  display: ___;
  grid-template-columns: ___(2, 1fr);
}
___ (___: 600px) {
  .recetas {
    grid-template-columns: repeat(3, 1fr);
  }
}`,
      huecos: [
        { ok: ['grid'], pista: 'El valor de display para las cuadrículas.' },
        { ok: ['repeat'], pista: 'Repetir, en inglés.' },
        { ok: ['@media'], pista: 'La palabra que abre una condición de pantalla. Empieza por arroba.' },
        { ok: ['min-width'], pista: 'Ancho mínimo, en inglés y con guion.' },
      ],
    },
  },

  'web-7': {
    corto: 'La portada que convence',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un escaparate',
        codigo: `¿Qué es esto?      → titular
¿Qué gano yo?      → titular y texto de apoyo
¿Qué hago ahora?   → botón`,
        subtitulos: [
          'La portada de una landing es un escaparate: la gente mira unos segundos y decide si entra.',
          'En ese rato tiene que responder tres preguntas.',
          'Una landing tiene un solo objetivo. Todo lo demás ayuda a llegar a él.',
        ],
      },
      {
        titulo: 'El titular: beneficio, no característica',
        codigo: `Característica:  Colchón de látex de 20 cm
Beneficio:       Despierta sin dolor de espalda

Característica:  Curso de 12 vídeos
Beneficio:       Haz tu primer pan este domingo`,
        subtitulos: [
          'La característica habla del producto. El beneficio habla de la persona.',
          'Truco: pregunta "¿y eso de qué me sirve?" hasta llegar a algo que alguien quiere de verdad.',
          'No prometas lo que no puedes cumplir. Un titular exagerado vende una vez y pierde al cliente.',
          'Los detalles técnicos caben mejor en el párrafo de debajo.',
        ],
      },
      {
        titulo: 'La llamada a la acción',
        codigo: `<header class="portada">
  <h1>Haz tu primer pan este domingo</h1>
  <p>Doce vídeos cortos y una lista de la compra.</p>
  <a class="accion" href="#apuntarse">Ver la primera clase</a>
</header>

<section id="apuntarse">...</section>`,
        subtitulos: [
          'Un h1 con el beneficio, un párrafo con el cómo y un enlace que parece un botón.',
          'El texto del botón empieza con un verbo y dice qué pasa al pulsarlo.',
          'href con almohadilla salta a un lugar de la misma página: el que tiene ese id.',
          'Es un enlace y no un button porque lleva a un sitio. button es para hacer algo, como enviar.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `<h1>Bienvenidos a nuestra web</h1>
<p>Somos una empresa líder con soluciones integrales.</p>
<a href="#">Enviar</a>
<a href="#">Más información</a>
<a href="#">Síguenos</a>`,
        subtitulos: [
          'El error más común: hablar de la empresa. Esa portada vale para un banco o para una zapatería.',
          'Prueba del intercambio: si tu titular sirve para otro negocio, no dice nada.',
          'Tres botones iguales hacen dudar. Deja uno principal.',
          'Y un enlace con solo # no lleva a ninguna sección: apunta a un id que exista.',
        ],
      },
    ],
    traza: {
      codigo: `<header class="portada">
  <h1>Haz tu primer pan este domingo</h1>
  <p>Doce vídeos cortos y una lista de la compra.</p>
  <a class="accion" href="#apuntarse">Ver la primera clase</a>
</header>
<section id="apuntarse">
  <h2>Tu primera clase</h2>
</section>`,
      titulo: 'Lo que piensa una visita',
      ayuda: 'Alguien llega desde un anuncio. Mira qué sabe en cada momento.',
      rotulo: 'Lo que ya sabe',
      pasos: [
        { l: 2, m: [['qué gana', 'hacer pan este domingo']], nota: 'Lee el titular. Ya sabe si le interesa.' },
        { l: 3, m: [['qué gana', 'hacer pan este domingo'], ['cómo', '12 vídeos y una lista']], nota: 'El párrafo lo hace creíble, con datos concretos.' },
        { l: 4, m: [['cómo', '12 vídeos y una lista'], ['qué hacer', 'ver la primera clase']], nota: 'Hay un solo botón, y dice qué va a pasar.' },
        { l: 4, m: [['pulsa', '#apuntarse']], nota: 'Lo pulsa. El navegador busca un elemento con id="apuntarse".' },
        { l: 6, m: [['pulsa', '#apuntarse'], ['encuentra', 'la section']], s: 'Tu primera clase', nota: 'Lo encuentra y baja hasta él. Sin ese id, el botón no haría nada.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué titular explica mejor lo que gana el cliente de una gestoría?',
      opciones: ['Gestoría con 30 años de experiencia', 'Bienvenidos a Gestoría Ruiz', 'Presenta tus impuestos a tiempo y sin líos'],
      correcta: 2,
      porque: [
        'Es una característica de la empresa. Puede ir más abajo, como prueba.',
        'Un saludo no dice qué ofreces ni para qué sirve.',
        'Eso es: habla de lo que consigue la persona.',
      ],
    },
    guiado: {
      enunciado: 'Completa la portada de un taller de fotografía. El botón tiene que bajar hasta la sección de fechas.',
      codigo: `<header class="portada">
  <___>Haz fotos nítidas de noche con tu móvil</h1>
  <p>Un taller de tres horas, con práctica en la calle.</p>
  <a class="accion" href="___">Elegir mi fecha</a>
</header>
<section ___="fechas">
  <h2>Próximas fechas</h2>
</section>`,
      huecos: [
        { ok: ['h1'], pista: 'La etiqueta del titular principal. Mira cómo se cierra.' },
        { ok: ['#fechas'], pista: 'Una almohadilla y el nombre de la sección de abajo.' },
        { ok: ['id'], pista: 'El atributo que da un nombre único a un elemento.' },
      ],
    },
  },

  'web-8': {
    corto: 'Beneficios, prueba y dudas',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una conversación',
        codigo: `"¿Me sirve?"          → beneficios
"¿Puedo fiarme?"      → prueba social
"¿Y si cambio de idea?" → preguntas frecuentes`,
        subtitulos: [
          'Después de la portada, la persona tiene dudas. Cada sección responde una.',
          'Imagina una charla con un vendedor honesto: escucha la duda y la contesta.',
          'El orden importa: primero el interés, luego la confianza y al final las dudas sueltas.',
        ],
      },
      {
        titulo: 'Una section por pregunta',
        codigo: `<section id="razones">
  <h2>Dormirás del tirón</h2>
  <article>
    <h3>Sin ruido</h3>
    <p>El ventilador suena menos que un susurro.</p>
  </article>
</section>`,
        subtitulos: [
          'section agrupa un tema y empieza con su h2.',
          'article es una pieza que se entiende sola, como una tarjeta de beneficio.',
          'Dentro, un h3 con el beneficio y un p que lo explica.',
          'Los títulos bajan en orden: h1, h2, h3. Así la página tiene un índice lógico.',
        ],
      },
      {
        titulo: 'Prueba social de verdad',
        codigo: `<p>Hemos arreglado 84 persianas este año.</p>
<blockquote>
  <p>Llegaron a la hora y limpiaron al irse.</p>
</blockquote>
<p>Iván, cliente de mayo</p>`,
        subtitulos: [
          'La gente se fía de lo que dicen otras personas. Eso es la prueba social.',
          'blockquote marca una cita: las palabras de alguien, sin cambiarlas.',
          'Di quién habla, y pide permiso antes de publicar su nombre.',
          'Un número real y pequeño vale más que "miles de clientes" sin prueba.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `<!-- Mal: opinión inventada -->
<blockquote><p>¡El mejor del mundo!</p></blockquote>

<!-- Mal: la respuesta está fuera de details -->
<details><summary>¿Dan factura?</summary></details>
<p>Sí, siempre.</p>`,
        subtitulos: [
          'El error más grave y más común: inventar opiniones. Engaña a la gente y puede traer una multa.',
          'Si aún no tienes clientes, di la verdad: enseña tu trabajo, tu método o una garantía que cumplas.',
          'En las preguntas, la respuesta va dentro de details. Si queda fuera, se ve siempre y no se pliega.',
        ],
      },
    ],
    traza: {
      codigo: `<section id="ayuda">
  <h2>Antes de llamarnos</h2>
  <details>
    <summary>¿Dan factura?</summary>
    <p>Sí, siempre.</p>
  </details>
</section>`,
      titulo: 'Una pregunta que se abre y se cierra',
      rotulo: 'Estado',
      pasos: [
        { l: 1, m: [['sección', 'ayuda']], nota: 'Empieza la sección. Con su id se puede enlazar desde un menú.' },
        { l: 2, m: [['sección', 'ayuda'], ['título', 'Antes de llamarnos']], s: 'Antes de llamarnos', nota: 'El h2 la presenta.' },
        { l: 3, m: [['details', 'cerrado']], s: 'Antes de llamarnos', nota: 'details empieza cerrado.' },
        { l: 4, m: [['details', 'cerrado'], ['se ve', 'solo la pregunta']], s: 'Antes de llamarnos\n▸ ¿Dan factura?', nota: 'summary se ve siempre, con una flecha al lado.' },
        { l: 5, m: [['details', 'cerrado'], ['respuesta', 'escondida']], s: 'Antes de llamarnos\n▸ ¿Dan factura?', nota: 'La respuesta existe, pero no se ve todavía.' },
        { l: 4, m: [['details', 'abierto'], ['respuesta', 'visible']], s: 'Antes de llamarnos\n▾ ¿Dan factura?\nSí, siempre.', nota: 'La persona pulsa la pregunta y se abre. También funciona con el teclado, sin JavaScript.' },
      ],
    },
    quiz: {
      pregunta: 'Abres hoy tu negocio y no tienes clientes. ¿Qué pones en la sección de confianza?',
      opciones: ['Tres opiniones inventadas, solo al principio', 'Fotos de tu trabajo y una garantía que vas a cumplir', 'Un contador que diga "Más de 1000 clientes"'],
      correcta: 1,
      porque: [
        'Es engañar, aunque sea por poco tiempo. Y en muchos países es ilegal.',
        'Eso es: da motivos reales para confiar sin inventar nada.',
        'También es mentira. Usa el número cuando sea verdad.',
      ],
    },
    guiado: {
      enunciado: 'Completa la página de una cerrajería: una cita real y una pregunta que se despliega.',
      codigo: `<___>
  <p>Abrieron la puerta sin romperla.</p>
</blockquote>
<p>Olga, clienta de marzo</p>

<___>
  <___>¿Vienen de noche?</summary>
  <p>Sí, hasta las dos.</p>
</details>`,
      huecos: [
        { ok: ['blockquote'], pista: 'La etiqueta de una cita. Mira cómo se cierra.' },
        { ok: ['details'], pista: 'La caja que se abre y se cierra. Mira la última línea.' },
        { ok: ['summary'], pista: 'La parte que se ve siempre: la pregunta.' },
      ],
    },
  },

  'web-9': {
    corto: 'SEO, compartir y velocidad',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la ficha de la biblioteca',
        codigo: `<title>Rutas en kayak por el lago | Remo Azul</title>
<meta name="description"
      content="Rutas en kayak de dos horas para principiantes, con monitor y material.">`,
        subtitulos: [
          'Un buscador es como una biblioteca, y tu head es la ficha del libro.',
          'title dice de qué va la página. Pon qué ofreces y tu nombre.',
          'La descripción es el resumen que puede salir debajo, en los resultados.',
          'Cada página de tu web necesita un título y una descripción propios.',
        ],
      },
      {
        titulo: 'La tarjeta al compartir',
        codigo: `<meta property="og:title" content="Rema por el lago al atardecer">
<meta property="og:image" content="https://remoazul.example/lago.jpg">`,
        subtitulos: [
          'Al pegar un enlace en un chat sale una tarjeta con foto y título.',
          'Los datos salen de las etiquetas Open Graph, que empiezan por og:.',
          'Llevan property en lugar de name, y el valor va en content.',
          'También existen og:description, para el resumen, y og:url, para la dirección de la página.',
        ],
      },
      {
        titulo: 'Imágenes que no molestan',
        codigo: `<!-- Arriba del todo -->
<img src="lago.jpg" alt="Kayak rojo en un lago" width="900" height="450">

<!-- Al final de la página -->
<img src="muelle.jpg" alt="Muelle de madera" width="500" height="300"
     loading="lazy">`,
        subtitulos: [
          'width y height dicen la medida de la foto, solo con el número.',
          'Con ellos, el navegador reserva el hueco y el texto no salta cuando llega la foto.',
          'loading="lazy" espera a que la persona se acerque a la imagen. Así se descarga menos.',
          'La imagen de arriba no lo lleva: se necesita enseguida.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `<!-- Mal -->
<title>Inicio</title>
<meta property="og:image" content="lago.jpg">
<img src="lago.jpg" alt="Kayak rojo" loading="lazy">`,
        subtitulos: [
          'El error más común: dejar el título "Inicio". Hay millones de páginas que se llaman así.',
          'Otro: una dirección corta en og:image. La red social no sabe de qué web es. Pon https y el dominio.',
          'Y retrasar la imagen principal: es lo primero que quieres enseñar, y así llega más tarde.',
        ],
      },
    ],
    traza: {
      codigo: `<head>
  <title>Rutas en kayak | Remo Azul</title>
  <meta property="og:image" content="https://remoazul.example/lago.jpg">
</head>
<body>
  <img src="lago.jpg" alt="Kayak rojo" width="900" height="450">
  <p>Rutas de dos horas.</p>
  <img src="muelle.jpg" alt="Muelle" width="500" height="300" loading="lazy">
</body>`,
      titulo: 'Qué usa cada uno de tu página',
      ayuda: 'Primero pasan un buscador y un chat. Después, una persona.',
      rotulo: 'Qué ocurre',
      pasos: [
        { l: 2, m: [['buscador', 'título leído']], s: 'Rutas en kayak | Remo Azul', nota: 'El buscador usa el título para entender la página y, casi siempre, para enseñarla.' },
        { l: 3, m: [['chat', 'pide la foto']], s: '[foto del lago] Rutas en kayak', nota: 'Alguien pega el enlace en un chat. Con la dirección completa, el chat encuentra la foto.' },
        { l: 6, m: [['hueco', '900 x 450 reservado'], ['lago.jpg', 'descargando']], nota: 'Ahora entra una persona. Antes de que llegue la foto, su espacio ya está guardado.' },
        { l: 7, m: [['lago.jpg', 'descargando'], ['texto', 'en su sitio']], s: '[hueco]\nRutas de dos horas.', nota: 'El texto se puede leer y no se moverá.' },
        { l: 8, m: [['lago.jpg', 'lista'], ['muelle.jpg', 'en espera']], s: '[Kayak rojo]\nRutas de dos horas.', nota: 'Si la segunda foto queda lejos de la pantalla, el navegador no la pide todavía.' },
        { l: null, m: [['muelle.jpg', 'lista']], s: '[Kayak rojo]\nRutas de dos horas.\n[Muelle]', nota: 'La persona baja y entonces se descarga. Quien no baja ahorra esos datos.' },
      ],
    },
    quiz: {
      pregunta: '¿Para qué sirven width y height en una etiqueta img?',
      opciones: ['Para que la foto pese menos', 'Para que salga antes en el buscador', 'Para reservar su espacio y que el texto no salte'],
      correcta: 2,
      porque: [
        'El archivo pesa lo mismo. Para eso hay que hacer la imagen más pequeña o usar otro formato.',
        'No es su trabajo. Ayudan a que la página sea más cómoda.',
        'Eso es: el navegador conoce la proporción antes de tener la foto.',
      ],
    },
    guiado: {
      enunciado: 'Completa la página de un observatorio: la descripción, la tarjeta para compartir y una foto que está al final.',
      codigo: `<meta ___="description" content="Mira Saturno con un telescopio cada viernes.">
<meta ___="og:title" content="Esta noche se ve Saturno">
<img src="cupula.jpg" alt="Cúpula abierta de noche"
     ___="700" ___="400" loading="___">`,
      huecos: [
        { ok: ['name'], pista: 'La descripción usa el atributo que significa nombre.' },
        { ok: ['property'], pista: 'Las etiquetas og: usan otro atributo: propiedad, en inglés.' },
        { ok: ['width'], pista: 'Ancho, en inglés.' },
        { ok: ['height'], pista: 'Alto, en inglés.' },
        { ok: ['lazy'], pista: 'Perezoso, en inglés: se carga tarde.' },
      ],
    },
  },

  'web-10': {
    corto: 'Tu landing completa',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: primero el plano',
        codigo: `Para quién:  gente que quiere correr y no se anima
Qué gana:    correr 5 km en dos meses
Acción:      dejar el correo para recibir el plan`,
        subtitulos: [
          'Nadie construye una casa empezando por la pintura. Una landing tampoco.',
          'Antes del código, responde tres cosas: para quién es, qué gana y qué le pides.',
          'Con eso ya tienes el titular, los beneficios y el botón.',
        ],
      },
      {
        titulo: 'Las cajas grandes, en orden',
        codigo: `<header>...</header>      portada con el enlace
<main>
  <section>...</section>  beneficios
  <section>...</section>  preguntas
  <section>...</section>  formulario
</main>
<footer>...</footer>      quién eres`,
        subtitulos: [
          'Escribe primero las cajas vacías y mira que el orden tenga sentido.',
          'Rellena una caja cada vez y mira el resultado antes de seguir.',
          'El enlace de la portada baja hasta el formulario: su href y el id tienen que coincidir.',
        ],
      },
      {
        titulo: 'Pedir datos con respeto',
        codigo: `<input type="checkbox" id="avisos" name="avisos" required>
<label for="avisos">Quiero recibir el plan por correo.</label>`,
        subtitulos: [
          'Una casilla se hace con type="checkbox". Su label suele ir después.',
          'Di para qué usarás el dato, con palabras normales.',
          'La casilla empieza sin marcar. El atributo checked la marcaría sola, y eso no es un permiso.',
          'Pide lo mínimo. Cada campo de más hace que se vaya gente.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `<!-- Mal: el enlace no llega a ningún sitio -->
<a href="#formulario">Quiero el plan</a>
<section id="form">...</section>

/* Mal: ancho fijo, se sale en el móvil */
section { width: 1000px; }

/* Bien */
section { max-width: 1000px; }`,
        subtitulos: [
          'El error más común: dejar la revisión para nunca. Un enlace roto en el botón principal lo estropea todo.',
          'Pulsa todos los enlaces y envía el formulario vacío, a ver si avisa.',
          'Estrecha la ventana. Si aparece una barra horizontal, busca un ancho fijo.',
        ],
      },
    ],
    traza: {
      codigo: `<header>
  <h1>Corre 5 km en dos meses</h1>
  <a href="#plan">Quiero el plan</a>
</header>
<section id="plan">
  <form>
    <label for="email">Correo</label>
    <input type="email" id="email" name="email" required>
    <input type="checkbox" id="avisos" name="avisos" required>
    <label for="avisos">Quiero recibir el plan por correo.</label>
    <button type="submit">Recibir el plan</button>
  </form>
</section>`,
      titulo: 'El viaje de una visita, de la portada al envío',
      ayuda: 'Así se revisa una landing antes de publicarla.',
      rotulo: 'La visita',
      pasos: [
        { l: 2, m: [['entiende', 'qué gana']], nota: 'El titular le interesa.' },
        { l: 3, m: [['entiende', 'qué gana'], ['pulsa', '#plan']], nota: 'Hay un solo camino. Lo pulsa.' },
        { l: 5, m: [['llega a', 'id="plan"']], nota: 'El id coincide con el enlace: baja hasta el formulario.' },
        { l: 8, m: [['correo', 'ana@ejemplo.com']], nota: 'Escribe su correo. El navegador revisa que tenga forma de correo.' },
        { l: 11, m: [['correo', 'ana@ejemplo.com'], ['casilla', 'sin marcar'], ['envío', 'parado']], s: 'Aviso: marca la casilla', nota: 'Pulsa el botón sin dar permiso. El navegador lo para, porque la casilla es obligatoria.' },
        { l: 9, m: [['correo', 'ana@ejemplo.com'], ['casilla', 'marcada']], nota: 'Lee para qué es y la marca. Es su decisión.' },
        { l: null, m: [['correo', 'ana@ejemplo.com'], ['permiso', 'sí'], ['envío', 'hecho']], nota: 'Objetivo cumplido. A esto se le llama conversión.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué casilla pide permiso de forma honesta?',
      opciones: ['Una ya marcada, con el texto en letra pequeña', 'Una sin marcar, que dice para qué usarás el correo', 'Ninguna: si escribe su correo, ya acepta todo'],
      correcta: 1,
      porque: [
        'Quien no se fija acepta sin querer. Eso no es un permiso.',
        'Eso es: la persona sabe para qué es y lo elige.',
        'Dejar el correo para una cosa no autoriza a usarlo para otras.',
      ],
    },
    guiado: {
      enunciado: 'Completa el final de la landing de una biblioteca: un enlace que baja hasta el formulario y una casilla de permiso.',
      codigo: `<a href="___">Quiero el boletín</a>

<section id="boletin">
  <form>
    <input type="___" id="permiso" name="permiso" ___>
    <label for="___">Quiero recibir las novedades cada mes.</label>
    <button type="submit">Apuntarme</button>
  </form>
</section>

<style>
  section { ___: 700px; }
</style>`,
      huecos: [
        { ok: ['#boletin'], pista: 'Una almohadilla y el id de la sección.' },
        { ok: ['checkbox'], pista: 'El tipo de input para una casilla que se marca.' },
        { ok: ['required'], pista: 'Hace obligatorio marcarla. No la marca por ti.' },
        { ok: ['permiso'], pista: 'El id de la casilla.' },
        { ok: ['max-width'], pista: 'Un tope de ancho que deja encoger la sección en el móvil.' },
      ],
    },
  },
};
