---
id: l-front-web
grupo: front
min: 9
titulo: Cómo funciona una web: HTML, CSS, JavaScript y el servidor
resumen: Qué pasa desde que escribes una dirección hasta que ves la página, qué hace cada lenguaje y dónde encajan React y Node.
practica:
objetivos:
- Explicar qué hace el navegador y qué hace el servidor.
- Saber para qué sirve HTML, para qué CSS y para qué JavaScript.
- Situar React (frontend) y Node con Express (backend) en el dibujo.
clave:
- El navegador pide y pinta; el servidor responde. Hablan con HTTP.
- HTML es la estructura, CSS el aspecto y JavaScript el comportamiento.
- React construye la interfaz en el navegador; Node y Express responden datos en JSON desde el servidor.
---
## Lo que pasa al abrir una web
Cuando escribes una dirección en el navegador, pasa esto:

~~~
 TÚ                NAVEGADOR                         SERVIDOR
 escribes  ──▶  pide la página (HTTP GET)  ──────▶  busca o genera la respuesta
 la URL         recibe HTML, CSS y JS      ◀──────  la envía
                pinta la página
                ejecuta el JavaScript ──▶ pide más datos (fetch) ──▶ responde JSON
~~~

El **navegador** (Chrome, Edge, Firefox) es el **cliente**: pide cosas y las pinta. El **servidor** es un programa en otro ordenador que responde. Hablan con **HTTP**, el idioma de la web (lo verás a fondo en la ruta Backend y APIs).

## Los tres lenguajes del navegador
| Lenguaje | Para qué sirve | Ejemplo |
| --- | --- | --- |
| HTML | La **estructura**: qué hay en la página | `<button>Comprar</button>` |
| CSS | El **aspecto**: colores, tamaños, posición | `button { background: gold; }` |
| JavaScript | El **comportamiento**: qué pasa cuando haces algo | `boton.addEventListener("click", comprar)` |

Una página sin JavaScript se ve pero no reacciona. Una página sin CSS funciona pero se ve como un documento de 1995.

## Frontend y backend
- **Frontend** es todo lo que corre en el navegador: lo que el usuario ve y toca. Hoy casi siempre se construye con **React** (u otros como Vue, Angular o Svelte).
- **Backend** es lo que corre en el servidor: guarda datos, comprueba permisos y responde. Con JavaScript se hace con **Node.js** y **Express** (u otros como NestJS o Fastify).
- **Full stack** es quien sabe hacer las dos partes.

El frontend **nunca** debe guardar secretos ni decidir permisos: todo lo que llega al navegador lo puede ver y cambiar cualquiera. Eso se decide en el backend.

## ¿Por qué React?
Con JavaScript "a mano" tienes que buscar cada elemento y cambiarlo tú. En una app grande eso se vuelve un caos: ¿quién cambió este texto? React propone otra forma: describes **cómo debe verse la pantalla según los datos**, y cuando los datos cambian, React actualiza la pantalla por ti.

## ¿Por qué Node?
Node permite usar **el mismo lenguaje** en el navegador y en el servidor. Con **npm** tienes millones de librerías listas para instalar. Por eso JavaScript es el lenguaje con más ofertas de trabajo en desarrollo web.

## El camino de esta sección
1. JavaScript moderno (lo que usarás en React y Node).
2. Código asíncrono y el navegador (fetch y el DOM).
3. React: componentes, props, estado, efectos y formularios.
4. Node, npm y Express: tu propia API.
5. Lo que piden las ofertas: TypeScript, Next.js, pruebas, despliegue y portafolio.

Cada reto de la ruta **Frontend y Node** tiene su pestaña **Aprende cómo** con la idea y un ejemplo parecido resuelto: léela antes de escribir.
