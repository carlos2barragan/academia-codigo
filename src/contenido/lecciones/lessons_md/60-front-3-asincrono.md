---
id: l-front-async
grupo: front
min: 13
titulo: Código asíncrono y el navegador: promesas, fetch y el DOM
resumen: Por qué JavaScript no espera, cómo usar async/await y fetch para pedir datos, y cómo cambiar la página con el DOM y los eventos.
practica: fe-4, fe-5
objetivos:
- Pedir datos a una API con fetch y async/await, y manejar sus errores.
- Buscar elementos de la página y reaccionar a clics y teclas.
- Entender qué hace React por ti cuando lo uses.
clave:
- Una promesa es un valor que llegará más tarde; await lo espera dentro de una función async.
- fetch no falla con un 404: comprueba res.ok.
- Atrapa los errores con try/catch alrededor de los await.
- querySelector busca, addEventListener escucha, textContent cambia el texto.
---
## JavaScript no espera
Pedir datos a un servidor puede tardar medio segundo. Si JavaScript se quedara parado esperando, la página se congelaría. Por eso las operaciones lentas devuelven una **promesa**: un objeto que dice "el resultado llegará más tarde".

~~~
const promesa = fetch("/api/usuarios");   // vuelve al momento, sin los datos
console.log(promesa);                     // Promise { <pending> }
~~~

## async y await
Dentro de una función marcada como **async**, puedes escribir **await** delante de una promesa: la función se pausa ahí hasta que llega el resultado, pero el resto de la página sigue funcionando.

~~~
async function cargar() {
  const res = await fetch("/api/usuarios");   // espera la respuesta
  const datos = await res.json();             // espera a convertir el cuerpo a objeto
  return datos;
}
~~~

Una función async **siempre devuelve una promesa**. Quien la llama también tiene que usar await (o .then).

## fetch paso a paso
| Paso | Código | Qué pasa |
| --- | --- | --- |
| Pedir | `const res = await fetch(url)` | Llega la respuesta: código, cabeceras y cuerpo. |
| Comprobar | `if (!res.ok) throw new Error(...)` | ok es true solo con códigos 200 a 299. |
| Leer | `const datos = await res.json()` | Convierte el JSON del cuerpo en un objeto. |

Para **enviar** datos (POST), se añade un segundo argumento:

~~~
await fetch("/api/tareas", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ texto: "Estudiar React" }),
});
~~~

## Errores: try/catch
Si no hay internet, fetch **sí** lanza un error. Y si tú haces throw al ver un 404, también. Se atrapan así:

~~~
try {
  const usuarios = await cargar();
  mostrar(usuarios);
} catch (error) {
  mostrarMensaje("No se pudieron cargar los usuarios");
  console.error(error);
}
~~~

Nunca dejes un await sin pensar qué pasa si falla: es el error más común en entrevistas técnicas.

## El DOM: la página desde JavaScript
El navegador convierte el HTML en un árbol de objetos, el **DOM**. Desde JavaScript puedes buscarlos y cambiarlos:

~~~
const titulo = document.querySelector("h1");          // por etiqueta
const boton = document.querySelector("#enviar");      // por id
const tarjetas = document.querySelectorAll(".tarjeta");   // todos los de una clase

titulo.textContent = "Nuevo título";          // cambia el texto
boton.classList.add("activo");                // añade una clase de CSS
boton.disabled = true;                        // desactiva el botón
~~~

## Eventos
Un **evento** es algo que pasa: un clic, una tecla, enviar un formulario. Con **addEventListener** dices qué función ejecutar:

~~~
boton.addEventListener("click", () => {
  console.log("¡Clic!");
});

formulario.addEventListener("submit", (e) => {
  e.preventDefault();          // evita que la página se recargue
  const texto = campo.value;   // lo escrito en el input
});
~~~

## Por qué esto importa para React
React hace todo esto por ti: buscar elementos, cambiar textos y escuchar eventos. Pero cuando algo falla, entender el DOM y las promesas es lo que te permite saber por qué. Y fetch con async/await lo usarás igual dentro de React.
