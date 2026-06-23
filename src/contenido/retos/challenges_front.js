// Frontend y Node: JavaScript moderno, el navegador, React y servidores con Node y Express.
// Es lo que más piden las ofertas de desarrollo web. Se corrigen por rúbrica: no hace falta instalar nada para practicar.
// Cada reto trae su "Aprende cómo" (c.aprende): la idea y un ejemplo parecido resuelto.

const track = {
  id: 'front', name: 'Frontend y Node', lang: 'javascript', color: '#61DAFB',
  blurb: 'JavaScript moderno, el navegador, React y APIs con Node y Express.',
  levels: { 1: 'JavaScript esencial', 2: 'Asíncrono y navegador', 3: 'React', 4: 'Node y Express' },
};

const challenges = [
  // ───── JavaScript esencial ─────
  {
    id: 'fe-1', track: 'front', level: 1, title: 'const, funciones flecha y plantillas',
    brief: `Escribe una función flecha **saludar** que reciba un **nombre** y devuelva el texto **"Hola, "** seguido del nombre.

Ejemplo: saludar("Ana") → "Hola, Ana"

Guárdala en una constante (**const**) y construye el texto con una **plantilla** (comillas invertidas).`,
    starter: `// Escribe aquí la función saludar
`,
    solution: `const saludar = (nombre) => \`Hola, \${nombre}\`;
`,
    checks: [
      [/const\s+saludar\s*=/, 'Guardas la función en una const', 'Empieza con: const saludar = ...', 2],
      [/=\s*\(?\s*nombre\s*\)?\s*=>/, 'Es una función flecha', 'La forma es (nombre) => resultado.', 2],
      [/`Hola, \$\{\s*nombre\s*\}`/, 'Usas una plantilla', 'Con comillas invertidas: `Hola, ${nombre}`', 2],
    ],
    hints: [
      'Una función flecha se escribe (parámetro) => lo_que_devuelve. Si cabe en una línea, no hace falta return.',
      'Las comillas invertidas están en la tecla a la derecha de la P (o con AltGr). Dentro, ${nombre} mete el valor.',
      'const saludar = (nombre) => `Hola, ${nombre}`;',
    ],
    learn: ['const y let', 'Funciones flecha', 'Plantillas de texto'],
    search: ['developer.mozilla.org/es/docs/Web/JavaScript/Reference/Functions/Arrow_functions'],
    aprende: {
      idea: `En JavaScript moderno guardas los valores con **const** (no cambia) o **let** (sí cambia). Olvida var.

Una **función flecha** es una forma corta de escribir funciones: (a, b) => a + b recibe a y b y devuelve su suma. Si el cuerpo es una sola expresión, se devuelve solo, sin return.

Las **plantillas** se escriben con comillas invertidas y meten valores con \${...}: \`Tengo \${edad} años\`.`,
      ejemplo: {
        titulo: 'despedir(nombre)',
        codigo: `const despedir = (nombre) => \`Adiós, \${nombre}\`;

despedir("Luis");   // → "Adiós, Luis"`,
        pasos: [
          'const despedir = guarda la función con un nombre que no se puede reasignar.',
          '(nombre) => ... recibe el nombre y devuelve lo que va después de la flecha.',
          'La plantilla `Adiós, ${nombre}` pega el texto y el valor sin usar +.',
        ],
      },
    },
  },
  {
    id: 'fe-2', track: 'front', level: 1, title: 'Arrays: filter y map',
    brief: `Completa **nombresBaratos(productos)**. Recibe un array de objetos como { nombre: "pan", precio: 2 } y devuelve un array con los **nombres** de los productos que cuestan **menos de 10**.

Ejemplo: nombresBaratos([{ nombre: "pan", precio: 2 }, { nombre: "queso", precio: 12 }]) → ["pan"]

Hazlo sin for: con **filter** y **map**.`,
    starter: `function nombresBaratos(productos) {
  // filtra los baratos y quédate con su nombre
}
`,
    solution: `function nombresBaratos(productos) {
  return productos
    .filter((p) => p.precio < 10)
    .map((p) => p.nombre);
}
`,
    checks: [
      [/function\s+nombresBaratos\s*\(\s*productos\s*\)|const\s+nombresBaratos\s*=/, 'Función nombresBaratos', 'No cambies el nombre de la función.'],
      [/\.filter\s*\(/, 'Filtras con filter', 'productos.filter((p) => condición) se queda con los que cumplen.', 2],
      [/precio\s*<\s*10/, 'Comparas el precio con 10', 'La condición es p.precio < 10.', 2],
      [/\.map\s*\(/, 'Transformas con map', '.map((p) => p.nombre) cambia cada producto por su nombre.', 2],
      [/return\b/, 'Devuelves el resultado', 'Pon return delante de la cadena filter(...).map(...).'],
    ],
    hints: [
      'filter recibe una función que devuelve true (se queda) o false (fuera).',
      'Puedes encadenar: productos.filter(...).map(...)',
      'return productos.filter((p) => p.precio < 10).map((p) => p.nombre);',
    ],
    learn: ['filter, map y reduce', 'Encadenar métodos'],
    search: ['developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/map'],
    aprende: {
      idea: `Los arrays traen métodos que reciben una función y la aplican a cada elemento:

- **filter** se queda con los elementos para los que la función devuelve true.
- **map** cambia cada elemento por lo que devuelve la función. El array nuevo tiene el mismo tamaño.

Ninguno cambia el array original: devuelven uno nuevo. Y se pueden **encadenar**: primero filtras, luego transformas.`,
      ejemplo: {
        titulo: 'emailsActivos(usuarios)',
        codigo: `function emailsActivos(usuarios) {
  return usuarios
    .filter((u) => u.activo)
    .map((u) => u.email);
}

emailsActivos([
  { email: "ana@x.com", activo: true },
  { email: "luis@x.com", activo: false },
]);   // → ["ana@x.com"]`,
        pasos: [
          'filter((u) => u.activo) deja solo a Ana, porque Luis tiene activo: false.',
          'map((u) => u.email) cambia el objeto de Ana por su email.',
          'return devuelve el array nuevo. usuarios sigue igual que antes.',
        ],
      },
    },
  },
  {
    id: 'fe-3', track: 'front', level: 1, title: 'Objetos y desestructuración',
    brief: `Completa **describir(usuario)**. Recibe un objeto como { nombre: "Ana", edad: 30, ciudad: "Lima" } y devuelve el texto **"Ana tiene 30 años"**.

Saca nombre y edad con **desestructuración** (const { ... } = usuario) y arma el texto con una plantilla.`,
    starter: `function describir(usuario) {
  // saca nombre y edad del objeto
}
`,
    solution: `function describir(usuario) {
  const { nombre, edad } = usuario;
  return \`\${nombre} tiene \${edad} años\`;
}
`,
    checks: [
      [/function\s+describir\s*\(|const\s+describir\s*=/, 'Función describir', 'No cambies el nombre de la función.'],
      [/\{\s*(nombre\s*,\s*edad|edad\s*,\s*nombre)\b[^}]*\}\s*(=\s*usuario|\))/, 'Desestructuras el objeto', 'const { nombre, edad } = usuario;', 3],
      [/`\$\{\s*nombre\s*\} tiene \$\{\s*edad\s*\} años`/, 'Armas el texto con una plantilla', '`${nombre} tiene ${edad} años`', 2],
      [/return\b/, 'Devuelves el texto', 'Pon return delante de la plantilla.'],
    ],
    hints: [
      'const { a, b } = objeto crea dos variables a y b con los valores de objeto.a y objeto.b.',
      'Los nombres entre llaves deben ser iguales a las claves del objeto.',
      'const { nombre, edad } = usuario;  y luego  return `${nombre} tiene ${edad} años`;',
    ],
    learn: ['Objetos', 'Desestructuración', 'Spread (...)'],
    search: ['developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment'],
    aprende: {
      idea: `Un **objeto** agrupa datos con nombre: { titulo: "Dune", paginas: 600 }. Se leen con un punto: libro.titulo.

La **desestructuración** saca varias propiedades de golpe: const { titulo, paginas } = libro crea las variables titulo y paginas. Es la forma en que React recibe las props, así que la verás todo el rato.`,
      ejemplo: {
        titulo: 'ficha(libro)',
        codigo: `function ficha(libro) {
  const { titulo, paginas } = libro;
  return \`\${titulo} (\${paginas} págs.)\`;
}

ficha({ titulo: "Dune", paginas: 600, autor: "Herbert" });
// → "Dune (600 págs.)"`,
        pasos: [
          'const { titulo, paginas } = libro crea dos variables. autor no se usa y no pasa nada.',
          'La plantilla mete cada valor en su sitio.',
          'También puedes desestructurar en los paréntesis: function ficha({ titulo, paginas }).',
        ],
      },
    },
  },

  // ───── Asíncrono y navegador ─────
  {
    id: 'fe-4', track: 'front', level: 2, title: 'async/await y fetch',
    brief: `Completa **cargarUsuarios(url)** para que:
1. pida los datos con **fetch(url)** usando **await**,
2. si la respuesta no es correcta (**res.ok** es false), lance un **Error** con el texto "Error al cargar",
3. si todo va bien, devuelva los datos convertidos con **res.json()**.

La función tiene que ser **async**.`,
    starter: `function cargarUsuarios(url) {
  // pide los datos, comprueba la respuesta y devuelve el JSON
}
`,
    solution: `async function cargarUsuarios(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Error al cargar");
  }
  return await res.json();
}
`,
    checks: [
      [/async\s+function\s+cargarUsuarios|const\s+cargarUsuarios\s*=\s*async/, 'La función es async', 'Escribe async delante: async function cargarUsuarios(url)', 2],
      [/await\s+fetch\s*\(\s*url\s*\)/, 'Esperas a fetch', 'const res = await fetch(url);', 2],
      [/!\s*res\.ok|res\.ok\s*===?\s*false/, 'Compruebas res.ok', 'if (!res.ok) { ... }', 2],
      [/throw\s+new\s+Error\s*\(\s*["'`]Error al cargar["'`]\s*\)/, 'Lanzas el error', 'throw new Error("Error al cargar");'],
      [/return\s+(await\s+)?res\.json\s*\(\s*\)/, 'Devuelves el JSON', 'return await res.json();', 2],
    ],
    hints: [
      'fetch no devuelve los datos al momento: devuelve una promesa. await espera a que llegue la respuesta.',
      'Una respuesta 404 o 500 NO hace fallar a fetch: por eso hay que mirar res.ok.',
      'async function cargarUsuarios(url) { const res = await fetch(url); if (!res.ok) throw new Error("Error al cargar"); return await res.json(); }',
    ],
    learn: ['Promesas', 'async/await', 'fetch y JSON', 'Manejo de errores con try/catch'],
    search: ['developer.mozilla.org/es/docs/Web/API/Fetch_API/Using_Fetch'],
    aprende: {
      idea: `Pedir datos a un servidor tarda: JavaScript no se queda parado, sino que te da una **promesa** ("ya te lo daré").

Dentro de una función **async** puedes escribir **await** delante de una promesa para esperar su resultado como si fuera inmediato.

**fetch(url)** pide una URL y devuelve una respuesta. Ojo: un 404 no es un fallo para fetch; tienes que mirar **res.ok** tú. Y **res.json()** también es una promesa.`,
      ejemplo: {
        titulo: 'cargarProducto(id)',
        codigo: `async function cargarProducto(id) {
  const res = await fetch(\`/api/productos/\${id}\`);
  if (!res.ok) {
    throw new Error("Producto no encontrado");
  }
  return await res.json();
}

// Quien la usa también espera, y atrapa el error:
try {
  const p = await cargarProducto(7);
  console.log(p.nombre);
} catch (e) {
  console.log(e.message);
}`,
        pasos: [
          'async delante de function permite usar await dentro.',
          'await fetch(...) espera la respuesta del servidor.',
          'Si res.ok es false (404, 500...), throw corta la función y avisa del error.',
          'Si todo va bien, await res.json() convierte el cuerpo en un objeto de JavaScript.',
        ],
      },
    },
  },
  {
    id: 'fe-5', track: 'front', level: 2, title: 'El DOM: un contador con un clic',
    brief: `La página tiene este HTML:

~~~
<button id="sumar">Sumar</button>
<span id="valor">0</span>
~~~

Escribe el JavaScript para que cada clic en el botón sume 1 y lo muestre en el span:
- busca los dos elementos con **document.querySelector**,
- escucha el clic con **addEventListener("click", ...)**,
- guarda la cuenta en una variable con **let** y muéstrala con **textContent**.`,
    starter: `// 1. busca el botón y el span
// 2. crea la cuenta
// 3. al hacer clic, suma y muestra
`,
    solution: `const boton = document.querySelector("#sumar");
const valor = document.querySelector("#valor");
let cuenta = 0;

boton.addEventListener("click", () => {
  cuenta = cuenta + 1;
  valor.textContent = cuenta;
});
`,
    checks: [
      [/querySelector\s*\(\s*["'`]#sumar["'`]\s*\)|getElementById\s*\(\s*["'`]sumar["'`]\s*\)/, 'Buscas el botón', 'document.querySelector("#sumar")'],
      [/querySelector\s*\(\s*["'`]#valor["'`]\s*\)|getElementById\s*\(\s*["'`]valor["'`]\s*\)/, 'Buscas el span', 'document.querySelector("#valor")'],
      [/let\s+\w+\s*=\s*0/, 'Guardas la cuenta con let', 'let cuenta = 0; (let, porque va a cambiar)'],
      [/addEventListener\s*\(\s*["'`]click["'`]/, 'Escuchas el clic', 'boton.addEventListener("click", () => { ... })', 2],
      [/\+\+|\+=\s*1|=\s*\w+\s*\+\s*1/, 'Sumas 1', 'cuenta = cuenta + 1;'],
      [/textContent\s*=/, 'Muestras la cuenta', 'valor.textContent = cuenta;', 2],
    ],
    hints: [
      'En querySelector, # busca por id: "#sumar" es el elemento con id="sumar".',
      'addEventListener recibe el nombre del evento y una función que se ejecuta en cada clic.',
      'Dentro de la función: cuenta = cuenta + 1; valor.textContent = cuenta;',
    ],
    learn: ['El DOM', 'Eventos', 'querySelector y textContent'],
    search: ['developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener'],
    aprende: {
      idea: `El **DOM** es la página vista desde JavaScript: cada etiqueta HTML es un objeto que puedes buscar y cambiar.

- **document.querySelector("#id")** busca un elemento (con # por id, con . por clase).
- **elemento.addEventListener("click", funcion)** ejecuta tu función cada vez que pasa el evento.
- **elemento.textContent = ...** cambia el texto que se ve.

Esto es lo que React hace por ti por debajo; entenderlo a mano te hará entender React.`,
      ejemplo: {
        titulo: 'un botón que cambia un saludo',
        codigo: `// HTML: <button id="saludar">Saludar</button> <p id="mensaje"></p>
const boton = document.querySelector("#saludar");
const mensaje = document.querySelector("#mensaje");
let veces = 0;

boton.addEventListener("click", () => {
  veces += 1;
  mensaje.textContent = \`Hola por \${veces}ª vez\`;
});`,
        pasos: [
          'Se buscan los dos elementos una sola vez, al principio.',
          'veces es let porque va a cambiar; boton y mensaje son const porque siempre son el mismo elemento.',
          'Cada clic ejecuta la función: suma 1 y escribe el texto nuevo en el párrafo.',
        ],
      },
    },
  },

  // ───── React ─────
  {
    id: 'fe-6', track: 'front', level: 3, title: 'Tu primer componente con props',
    brief: `Crea el componente **Tarjeta** que recibe las props **titulo** y **precio** y pinta:

~~~
<div className="tarjeta">
  <h2>(el título)</h2>
  <p>(el precio) €</p>
</div>
~~~

Ejemplo de uso: <Tarjeta titulo="Café" precio={3} />

Exporta el componente con **export default**.`,
    starter: `// Crea aquí el componente Tarjeta
`,
    solution: `export default function Tarjeta({ titulo, precio }) {
  return (
    <div className="tarjeta">
      <h2>{titulo}</h2>
      <p>{precio} €</p>
    </div>
  );
}
`,
    checks: [
      [/function\s+Tarjeta\s*\(|const\s+Tarjeta\s*=/, 'Componente Tarjeta', 'Un componente es una función con nombre en Mayúscula: function Tarjeta(...)'],
      [/\{\s*(titulo\s*,\s*precio|precio\s*,\s*titulo)\s*\}|props\.titulo/, 'Recibes las props', 'function Tarjeta({ titulo, precio })', 2],
      [/className\s*=\s*["']tarjeta["']/, 'Usas className', 'En JSX es className="tarjeta", no class.', 2],
      [/<h2>\s*\{\s*(props\.)?titulo\s*\}\s*<\/h2>/, 'Pintas el título', '<h2>{titulo}</h2>', 2],
      [/<p>\s*\{\s*(props\.)?precio\s*\}\s*€\s*<\/p>/, 'Pintas el precio', '<p>{precio} €</p>'],
      [/export\s+default/, 'Lo exportas', 'export default function Tarjeta(...)'],
    ],
    hints: [
      'Un componente es una función que devuelve JSX (algo que parece HTML).',
      'Las llaves { } en JSX meten un valor de JavaScript: <h2>{titulo}</h2>.',
      'export default function Tarjeta({ titulo, precio }) { return ( <div className="tarjeta"> ... </div> ); }',
    ],
    learn: ['Componentes', 'JSX', 'Props'],
    search: ['es.react.dev/learn/your-first-component', 'es.react.dev/learn/passing-props-to-a-component'],
    aprende: {
      idea: `En React una pantalla se construye con **componentes**: funciones con nombre en Mayúscula que devuelven **JSX**, una mezcla de HTML y JavaScript.

Los datos llegan como **props**, un objeto que se suele desestructurar: function Saludo({ nombre }).

En JSX, **{ }** mete un valor de JavaScript, y se escribe **className** en lugar de class (class es palabra reservada de JavaScript). Si devuelves varias líneas, envuélvelas en paréntesis y en **un solo elemento padre**.`,
      ejemplo: {
        titulo: 'Perfil({ nombre, ciudad })',
        codigo: `export default function Perfil({ nombre, ciudad }) {
  return (
    <article className="perfil">
      <h3>{nombre}</h3>
      <p>Vive en {ciudad}</p>
    </article>
  );
}

// Uso: <Perfil nombre="Ana" ciudad="Lima" />`,
        pasos: [
          'Perfil empieza en Mayúscula: así React sabe que es un componente y no una etiqueta HTML.',
          '{ nombre, ciudad } saca las props que le pasan al usarlo.',
          '{nombre} y {ciudad} pintan esos valores dentro del HTML.',
          'export default permite usarlo desde otro archivo con import Perfil from "./Perfil".',
        ],
      },
    },
  },
  {
    id: 'fe-7', track: 'front', level: 3, title: 'Estado con useState: un contador',
    brief: `Crea el componente **Contador** que:
- guarde la cuenta en un estado con **useState**, empezando en **0**,
- muestre el número en un **<p>**,
- tenga un **<button>** que, al pulsarlo (**onClick**), sume 1.

No olvides importar useState de "react".`,
    starter: `export default function Contador() {
  // crea el estado y pinta el número y el botón
}
`,
    solution: `import { useState } from "react";

export default function Contador() {
  const [cuenta, setCuenta] = useState(0);
  return (
    <div>
      <p>{cuenta}</p>
      <button onClick={() => setCuenta(cuenta + 1)}>Sumar</button>
    </div>
  );
}
`,
    checks: [
      [/import\s*\{[^}]*useState[^}]*\}\s*from\s*["']react["']/, 'Importas useState', 'import { useState } from "react";'],
      [/const\s*\[\s*\w+\s*,\s*set\w+\s*\]\s*=\s*(React\.)?useState\s*\(\s*0\s*\)/, 'Creas el estado', 'const [cuenta, setCuenta] = useState(0);', 3],
      [/<p>\s*\{\s*\w+\s*\}\s*<\/p>/, 'Muestras la cuenta', '<p>{cuenta}</p>'],
      [/onClick\s*=\s*\{/, 'Escuchas el clic', '<button onClick={() => ...}>', 2],
      [/set\w+\s*\(\s*(\w+\s*\+\s*1|\w+\s*=>\s*\w+\s*\+\s*1)\s*\)/, 'Cambias el estado con su setter', 'setCuenta(cuenta + 1)', 2],
    ],
    hints: [
      'useState(0) devuelve dos cosas: el valor actual y la función para cambiarlo.',
      'Nunca escribas cuenta = cuenta + 1: React no se entera. Usa setCuenta(cuenta + 1).',
      'const [cuenta, setCuenta] = useState(0);  y  <button onClick={() => setCuenta(cuenta + 1)}>Sumar</button>',
    ],
    learn: ['useState', 'Eventos en React', 'Por qué React vuelve a pintar'],
    search: ['es.react.dev/learn/state-a-components-memory'],
    aprende: {
      idea: `El **estado** es la memoria de un componente: lo que cambia mientras lo usas.

**const [valor, setValor] = useState(inicial)** te da el valor actual y una función para cambiarlo. Cuando llamas a setValor, React **vuelve a pintar** el componente con el valor nuevo.

Por eso nunca se cambia a mano (valor = 5 no hace nada visible). Los eventos se escriben en camelCase y reciben una función: onClick={() => ...}.`,
      ejemplo: {
        titulo: 'Interruptor: encender y apagar',
        codigo: `import { useState } from "react";

export default function Interruptor() {
  const [encendido, setEncendido] = useState(false);
  return (
    <div>
      <p>{encendido ? "Encendido" : "Apagado"}</p>
      <button onClick={() => setEncendido(!encendido)}>Cambiar</button>
    </div>
  );
}`,
        pasos: [
          'useState(false): al principio está apagado.',
          'El <p> elige el texto según el estado con condición ? sí : no.',
          'Al pulsar, setEncendido(!encendido) guarda lo contrario y React vuelve a pintar el texto.',
        ],
      },
    },
  },
  {
    id: 'fe-8', track: 'front', level: 3, title: 'Pintar listas con map y key',
    brief: `Crea el componente **ListaTareas** que recibe la prop **tareas**, un array como [{ id: 1, texto: "Estudiar" }, { id: 2, texto: "Correr" }], y pinta:

~~~
<ul>
  <li>Estudiar</li>
  <li>Correr</li>
</ul>
~~~

Usa **map** para crear un **<li>** por tarea, y dale a cada uno su **key** con el id.`,
    starter: `export default function ListaTareas({ tareas }) {
  // pinta un <li> por tarea
}
`,
    solution: `export default function ListaTareas({ tareas }) {
  return (
    <ul>
      {tareas.map((t) => (
        <li key={t.id}>{t.texto}</li>
      ))}
    </ul>
  );
}
`,
    checks: [
      [/<ul>/, 'Pintas una lista <ul>', 'Envuelve los elementos en <ul> ... </ul>.'],
      [/tareas\.map\s*\(/, 'Recorres con map', '{tareas.map((t) => ( ... ))}', 3],
      [/<li\s+key\s*=\s*\{\s*\w+\.id\s*\}/, 'Cada <li> tiene su key', '<li key={t.id}>', 2],
      [/\{\s*\w+\.texto\s*\}/, 'Pintas el texto', '{t.texto}'],
      [/return\b/, 'Devuelves el JSX', 'return ( <ul> ... </ul> );'],
    ],
    hints: [
      'En JSX, un array de elementos se pinta tal cual: map devuelve un <li> por tarea.',
      'key ayuda a React a saber qué elemento es cuál cuando la lista cambia. Usa algo único y estable: el id.',
      '<ul>{tareas.map((t) => <li key={t.id}>{t.texto}</li>)}</ul>',
    ],
    learn: ['Renderizar listas', 'La prop key', 'Renderizado condicional'],
    search: ['es.react.dev/learn/rendering-lists'],
    aprende: {
      idea: `Para pintar una lista en React, transformas el array de datos en un array de elementos con **map**: cada dato se convierte en un <li>, una tarjeta, una fila...

Cada elemento necesita una **key** única y estable (normalmente el id). Con ella React sabe qué elemento añadir, mover o borrar cuando la lista cambia. No uses la posición (index) si la lista puede reordenarse.`,
      ejemplo: {
        titulo: 'Menu({ platos })',
        codigo: `export default function Menu({ platos }) {
  return (
    <ol>
      {platos.map((p) => (
        <li key={p.id}>
          {p.nombre}: {p.precio} €
        </li>
      ))}
    </ol>
  );
}

// <Menu platos={[{ id: "a1", nombre: "Sopa", precio: 5 }]} />`,
        pasos: [
          'Las llaves { } dentro de <ol> abren JavaScript para escribir el map.',
          'Cada plato se convierte en un <li> con su key={p.id}.',
          'Dentro del <li>, otra vez { } para pintar los valores.',
        ],
      },
    },
  },
  {
    id: 'fe-9', track: 'front', level: 3, title: 'useEffect: cargar datos al empezar',
    brief: `Crea el componente **Productos** que, al aparecer en pantalla, pide **/api/productos** y pinta sus nombres.

- Guarda los productos en un estado que empieza como array vacío.
- Pide los datos dentro de **useEffect**, con el array de dependencias vacío (**[]**) para que se pida **una sola vez**.
- Mientras no haya productos, pinta **"Cargando..."**.
- Después, pinta un <li> por producto (con su key).`,
    starter: `import { useState, useEffect } from "react";

export default function Productos() {
  // estado, efecto que pide los datos y lo que se pinta
}
`,
    solution: `import { useState, useEffect } from "react";

export default function Productos() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch("/api/productos")
      .then((res) => res.json())
      .then((datos) => setProductos(datos));
  }, []);

  if (productos.length === 0) {
    return <p>Cargando...</p>;
  }
  return (
    <ul>
      {productos.map((p) => (
        <li key={p.id}>{p.nombre}</li>
      ))}
    </ul>
  );
}
`,
    checks: [
      [/useState\s*\(\s*\[\s*\]\s*\)/, 'El estado empieza vacío', 'const [productos, setProductos] = useState([]);'],
      [/useEffect\s*\(\s*(async\s*)?\(\s*\)\s*=>/, 'Usas useEffect', 'useEffect(() => { ... }, []);', 2],
      [/fetch\s*\(\s*["'`]\/api\/productos["'`]\s*\)/, 'Pides /api/productos', 'fetch("/api/productos")', 2],
      [/set\w+\s*\(\s*\w+\s*\)/, 'Guardas los datos en el estado', 'setProductos(datos)'],
      [/\}\s*,\s*\[\s*\]\s*\)/, 'Se ejecuta una sola vez', 'El segundo argumento de useEffect es [] (array vacío).', 2],
      [/Cargando/, 'Muestras "Cargando..."', 'if (productos.length === 0) return <p>Cargando...</p>;'],
      [/\.map\s*\([\s\S]*key\s*=\s*\{/, 'Pintas la lista con key', '{productos.map((p) => <li key={p.id}>{p.nombre}</li>)}'],
    ],
    hints: [
      'useEffect ejecuta código DESPUÉS de pintar. El [] del final significa "solo la primera vez".',
      'No puedes poner async directamente en la función de useEffect; usa fetch(...).then(...) o crea una función async dentro.',
      'useEffect(() => { fetch("/api/productos").then((r) => r.json()).then((d) => setProductos(d)); }, []);',
    ],
    learn: ['useEffect y sus dependencias', 'Estados de carga y error', 'React Query / SWR (para más adelante)'],
    search: ['es.react.dev/learn/synchronizing-with-effects'],
    aprende: {
      idea: `**useEffect(funcion, dependencias)** ejecuta código **después** de pintar el componente: es el sitio para pedir datos, poner temporizadores o hablar con algo de fuera.

Las **dependencias** dicen cuándo repetirlo: [] significa "solo al aparecer"; [id] significa "cada vez que cambie id". Sin el array, se repite tras cada pintado (y puedes acabar en un bucle infinito).

Mientras llegan los datos, pinta un estado de carga.`,
      ejemplo: {
        titulo: 'Clima: pedir datos al aparecer',
        codigo: `import { useState, useEffect } from "react";

export default function Clima() {
  const [clima, setClima] = useState(null);

  useEffect(() => {
    fetch("/api/clima")
      .then((res) => res.json())
      .then((datos) => setClima(datos));
  }, []);

  if (clima === null) return <p>Cargando...</p>;
  return <p>Hoy hace {clima.grados} grados</p>;
}`,
        pasos: [
          'Primer pintado: clima es null, así que se ve "Cargando...".',
          'Después de pintar, useEffect pide /api/clima. El [] hace que solo pase una vez.',
          'Cuando llegan los datos, setClima los guarda y React vuelve a pintar, ahora con los grados.',
        ],
      },
    },
  },
  {
    id: 'fe-10', track: 'front', level: 3, title: 'Formulario controlado',
    brief: `Crea el componente **Buscador** con un formulario que tiene un **<input>** y un botón **Buscar**.

- El texto del input vive en un estado (**value** y **onChange**).
- Al enviar el formulario (**onSubmit**), evita que la página se recargue con **e.preventDefault()** y llama a la prop **onBuscar(texto)**.

Ejemplo de uso: <Buscador onBuscar={(t) => console.log(t)} />`,
    starter: `import { useState } from "react";

export default function Buscador({ onBuscar }) {
  // estado del texto, input controlado y envío
}
`,
    solution: `import { useState } from "react";

export default function Buscador({ onBuscar }) {
  const [texto, setTexto] = useState("");

  function enviar(e) {
    e.preventDefault();
    onBuscar(texto);
  }

  return (
    <form onSubmit={enviar}>
      <input value={texto} onChange={(e) => setTexto(e.target.value)} />
      <button type="submit">Buscar</button>
    </form>
  );
}
`,
    checks: [
      [/useState\s*\(\s*["'`]{2}\s*\)/, 'El texto empieza vacío', 'const [texto, setTexto] = useState("");'],
      [/value\s*=\s*\{\s*\w+\s*\}/, 'El input usa value', '<input value={texto} ... />', 2],
      [/onChange\s*=\s*\{[\s\S]*?e(vent)?\.target\.value/, 'Actualizas con onChange', 'onChange={(e) => setTexto(e.target.value)}', 2],
      [/onSubmit\s*=\s*\{/, 'Escuchas el envío', '<form onSubmit={enviar}>', 2],
      [/preventDefault\s*\(\s*\)/, 'Evitas que la página se recargue', 'e.preventDefault();', 2],
      [/onBuscar\s*\(\s*\w+\s*\)/, 'Avisas al padre', 'onBuscar(texto);'],
    ],
    hints: [
      'Controlado = el input muestra lo que hay en el estado (value) y cada tecla actualiza el estado (onChange).',
      'e.target.value es lo que hay escrito en el input en ese momento.',
      'function enviar(e) { e.preventDefault(); onBuscar(texto); }  y  <form onSubmit={enviar}>',
    ],
    learn: ['Inputs controlados', 'Eventos de formulario', 'Pasar funciones como props'],
    search: ['es.react.dev/reference/react-dom/components/input'],
    aprende: {
      idea: `Un **input controlado** es un input cuyo valor vive en el estado de React:
- **value={texto}**: el input muestra lo que hay en el estado.
- **onChange={(e) => setTexto(e.target.value)}**: cada tecla guarda lo escrito.

Al enviar un formulario, el navegador recarga la página por defecto; **e.preventDefault()** lo evita. Y para avisar al componente padre, recibes una **función como prop** y la llamas.`,
      ejemplo: {
        titulo: 'NuevaNota({ onGuardar })',
        codigo: `import { useState } from "react";

export default function NuevaNota({ onGuardar }) {
  const [nota, setNota] = useState("");

  function guardar(e) {
    e.preventDefault();
    onGuardar(nota);
    setNota("");                  // vacía el input
  }

  return (
    <form onSubmit={guardar}>
      <textarea value={nota} onChange={(e) => setNota(e.target.value)} />
      <button type="submit">Guardar</button>
    </form>
  );
}`,
        pasos: [
          'nota empieza vacía y el textarea la muestra con value.',
          'Cada tecla dispara onChange, que guarda el texto nuevo en el estado.',
          'Al enviar: preventDefault evita la recarga, onGuardar avisa al padre y setNota("") limpia el campo.',
        ],
      },
    },
  },
];

module.exports = { track, challenges };
