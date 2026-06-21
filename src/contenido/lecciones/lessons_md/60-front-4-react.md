---
id: l-front-react
grupo: front
min: 14
titulo: React: componentes, JSX, props y listas
resumen: Crear un proyecto con Vite, pensar la pantalla como piezas, escribir JSX, pasar datos con props y pintar listas con map y key.
practica: fe-6, fe-8
objetivos:
- Crear un proyecto de React y saber qué hay en cada carpeta.
- Partir una pantalla en componentes y pasarles datos con props.
- Pintar listas y contenido condicional.
clave:
- Un componente es una función con nombre en Mayúscula que devuelve JSX.
- En JSX, { } mete JavaScript; se escribe className en vez de class.
- Las props van de padre a hijo y el hijo no las cambia.
- Cada elemento de una lista lleva una key única y estable.
---
## Crear un proyecto
Necesitas Node instalado (nodejs.org, versión LTS). En el terminal:

~~~
npm create vite@latest mi-app -- --template react
cd mi-app
npm install
npm run dev
~~~

Abre la dirección que te dice (normalmente http://localhost:5173). **Vite** es la herramienta que arranca el proyecto y recarga la página al guardar. Lo importante está en **src/**: **main.jsx** arranca la app y **App.jsx** es el primer componente.

Si quieres una app completa con rutas y servidor, el framework más usado sobre React es **Next.js** (`npx create-next-app@latest`). Empieza por Vite: es React sin nada más, y se aprende mejor.

## Pensar en componentes
Mira una tienda online y pártela en piezas:

~~~
 App
 ├── Cabecera            (logo, buscador, carrito)
 ├── ListaProductos
 │   ├── Tarjeta         (una por producto)
 │   ├── Tarjeta
 │   └── Tarjeta
 └── Pie
~~~

Cada pieza es un **componente**: una función que devuelve lo que se pinta. Se reutilizan: Tarjeta se escribe una vez y se usa cien.

## JSX
~~~
export default function Tarjeta({ titulo, precio, oferta }) {
  return (
    <div className="tarjeta">
      <h2>{titulo}</h2>
      <p>{precio} €</p>
      {oferta && <span className="badge">¡Oferta!</span>}
    </div>
  );
}
~~~

Reglas de JSX que dan error si las olvidas:
- Devuelve **un solo elemento padre** (si no quieres un div extra, usa `<>...</>`).
- **className** en vez de class, y **htmlFor** en vez de for.
- Toda etiqueta se cierra: `<img />`, `<input />`.
- Las llaves `{ }` meten **expresiones** de JavaScript (valores), no instrucciones como if o for.

## Props: datos de padre a hijo
~~~
<Tarjeta titulo="Café" precio={3} oferta={true} />
~~~

Los textos van entre comillas; números, booleanos, objetos o funciones, entre llaves. El componente las recibe en un objeto y lo normal es desestructurarlo: `function Tarjeta({ titulo, precio })`. Las props **no se cambian** dentro del hijo: si algo tiene que cambiar, es estado (siguiente lección).

## Mostrar algo solo a veces
~~~
{cargando && <p>Cargando...</p>}                      // solo si cargando es true
{usuario ? <p>Hola, {usuario}</p> : <a>Entrar</a>}     // una cosa u otra
~~~

## Listas con map y key
~~~
<ul>
  {productos.map((p) => (
    <li key={p.id}>{p.nombre}</li>
  ))}
</ul>
~~~

La **key** le dice a React qué elemento es cuál cuando la lista cambia. Tiene que ser única entre hermanos y no cambiar: usa el id de tus datos. La posición (index) solo vale si la lista nunca se reordena ni se borra nada.

## Estilos
Puedes usar un archivo CSS normal (`import "./Tarjeta.css"`). En las empresas verás también **Tailwind CSS** (clases ya hechas como `className="p-4 rounded bg-white"`) y **CSS Modules**. Elige uno y aprende bien CSS de base: Flexbox y Grid son imprescindibles.

## Herramienta imprescindible
Instala la extensión **React Developer Tools** en tu navegador: te deja ver cada componente con sus props y su estado mientras la app funciona.
