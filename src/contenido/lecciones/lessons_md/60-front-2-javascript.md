---
id: l-front-js
grupo: front
min: 14
titulo: JavaScript moderno: lo que usarás en React y en Node
resumen: const y let, funciones flecha, plantillas, objetos, desestructuración, spread y los métodos de arrays (map, filter, find, reduce).
practica: fe-1, fe-2, fe-3
objetivos:
- Leer y escribir el JavaScript que aparece en cualquier proyecto de React o Node.
- Transformar arrays sin bucles con map, filter y find.
- Sacar datos de objetos con desestructuración y copiarlos con spread.
clave:
- const por defecto; let solo si el valor cambia; var nunca.
- Compara con === (igual en valor y tipo).
- map transforma, filter elige, find busca uno; ninguno cambia el array original.
- La desestructuración ({ a, b } = obj) es como React recibe las props.
---
## Si ya sabes Python, ya sabes mucho
JavaScript tiene las mismas ideas que ya practicaste: variables, if, bucles, funciones, listas (aquí se llaman **arrays**) y diccionarios (aquí, **objetos**). Cambia la forma de escribirlas:

| Python | JavaScript |
| --- | --- |
| `nombre = "Ana"` | `const nombre = "Ana";` |
| `def doble(n): return n * 2` | `const doble = (n) => n * 2;` |
| `f"Hola, {nombre}"` | Hola, ${nombre} entre comillas invertidas (plantilla) |
| `if x > 0:` (con sangría) | `if (x > 0) { ... }` (con llaves) |
| `for n in nums:` | `for (const n of nums) { ... }` |
| `{"edad": 30}` | `{ edad: 30 }` |
| `None` | `null` (y también `undefined`) |
| `True` / `False` | `true` / `false` |

Los bloques van entre **llaves** y las instrucciones terminan en **punto y coma** (es opcional, pero se recomienda).

## const y let
~~~
const pi = 3.14;      // no se puede reasignar
let intentos = 0;     // sí puede cambiar
intentos = intentos + 1;
~~~

Usa **const** siempre que puedas: así sabes que ese nombre no cambia. **let** solo cuando el valor tiene que cambiar. **var** es la forma antigua y tiene trampas: no la uses.

## Comparar: siempre ===
`==` convierte los tipos antes de comparar, y da sorpresas: `"5" == 5` es true y `0 == ""` también. **===** compara valor **y** tipo: `"5" === 5` es false. Usa siempre === y !==.

## Funciones
Hay dos formas que verás a diario:

~~~
function sumar(a, b) {
  return a + b;
}

const restar = (a, b) => a - b;          // flecha: devuelve sin return si es una línea
const cuadrado = (n) => {                 // flecha con llaves: necesita return
  const r = n * n;
  return r;
};
~~~

Las **funciones flecha** son las que más se usan en React y en Node, sobre todo cuando pasas una función a otra: `nums.map((n) => n * 2)`.

## Plantillas de texto
Con comillas invertidas puedes meter valores dentro del texto y escribir en varias líneas:

~~~
const edad = 30;
const texto = `Tengo ${edad} años y el año que viene tendré ${edad + 1}`;
~~~

## Objetos y desestructuración
~~~
const usuario = { nombre: "Ana", edad: 30, ciudad: "Lima" };
usuario.nombre;                            // "Ana"

const { nombre, edad } = usuario;          // desestructurar: dos variables de golpe
const copia = { ...usuario, edad: 31 };    // spread: copia y cambia una propiedad
~~~

El **spread** (`...`) copia todas las propiedades en un objeto nuevo. En React se usa muchísimo, porque el estado no se cambia: se crea uno nuevo. Con arrays funciona igual: `const mas = [...lista, nuevo];`.

## Los métodos de arrays que usarás siempre
~~~
const nums = [3, 8, 1, 10];

nums.map((n) => n * 2);           // [6, 16, 2, 20]   transforma cada uno
nums.filter((n) => n > 5);        // [8, 10]          se queda con los que cumplen
nums.find((n) => n > 5);          // 8                el primero que cumple
nums.some((n) => n > 9);          // true             ¿alguno cumple?
nums.reduce((total, n) => total + n, 0);   // 22      acumula en un valor
~~~

Ninguno cambia `nums`: todos devuelven algo nuevo. Se pueden **encadenar**: `productos.filter(...).map(...)`.

## Módulos: import y export
En proyectos reales el código se reparte en archivos:

~~~
// matematicas.js
export const sumar = (a, b) => a + b;
export default function restar(a, b) { return a - b; }

// app.js
import restar, { sumar } from "./matematicas.js";
~~~

Un archivo puede tener **un** export default (se importa sin llaves) y muchos exports con nombre (se importan con llaves). En Node antiguo verás `require(...)` y `module.exports`: es lo mismo con otra sintaxis.

## Dónde practicar sin instalar nada
Abre la consola del navegador (F12, pestaña Consola) y escribe cualquier línea de esta lección. Verás el resultado al momento.
