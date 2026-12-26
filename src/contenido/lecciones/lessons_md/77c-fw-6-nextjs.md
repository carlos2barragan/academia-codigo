---
id: l-fw-nextjs
grupo: frameworks
min: 13
titulo: Next.js: React con servidor, rutas y API
resumen: Crear un proyecto de Next.js en Windows, entender las carpetas como direcciones, cargar datos en el servidor, esperar params y escribir rutas de API con route.js.
practica: fw-10
objetivos:
- Crear un proyecto con App Router y saber qué archivo da cada dirección.
- Cargar datos en un componente de servidor y enseñar algo mientras espera.
- Distinguir page.js de route.js y componente de servidor de componente de cliente.
clave:
- Las carpetas son las direcciones. page.js pinta una página y route.js responde datos.
- Los componentes son de servidor por defecto. 'use client' solo donde hay clics, estado o efectos.
- params es una promesa: siempre con await.
- Lo que espera datos va dentro de Suspense, con un texto provisional.
---
## Qué añade Next.js a React
**React** pinta interfaces. No dice cómo hacer rutas, dónde pedir los datos ni cómo generar el HTML en el servidor. **Next.js** es un framework que añade todo eso.

¿Por qué importa el servidor? Una aplicación de React normal envía al navegador un HTML casi vacío y un montón de JavaScript. Primero se descarga, luego se ejecuta, luego pide los datos y al final pinta. Con Next.js, el navegador recibe el HTML **ya relleno**: se ve antes y los buscadores lo leen mejor.

Aprende React primero, en la ruta **Frontend y Node**. Aquí damos por sabido qué es un componente, JSX y las props.

## Crear un proyecto en Windows
Necesitas Node.js 20.9 o superior.

~~~
npx create-next-app@latest mi-web
cd mi-web
npm run dev
~~~

Te preguntará si quieres la configuración recomendada. Incluye TypeScript, así que los archivos acaban en `.tsx`. Si prefieres JavaScript, elige personalizar y responde que no a TypeScript. Después abre `http://localhost:3000`.

| Orden | Para qué |
| --- | --- |
| `npm run dev` | Desarrollar: se actualiza al guardar. |
| `npm run build` | Preparar la versión final. Aquí salen muchos errores: pruébalo antes de publicar. |
| `npm start` | Servir esa versión final. |

## Las carpetas son las direcciones
Este sistema se llama **App Router**. Todo vive en la carpeta `app`:

~~~
app/
  layout.js            el marco común: html, body, menú
  page.js              /
  loading.js           lo que se ve mientras carga
  not-found.js         la página de "no existe"
  viajes/
    page.js            /viajes
    [destino]/
      page.js          /viajes/roma, /viajes/lima...
  api/
    reservas/
      route.js         /api/reservas (datos, no página)
public/                imágenes y archivos fijos
next.config.mjs        configuración
~~~

- Una carpeta sola no crea una dirección. Hace falta un `page.js` o un `route.js` dentro.
- Los **corchetes** marcan la parte que cambia. El nombre de dentro es el nombre del dato.
- `layout.js` envuelve a las páginas de su carpeta y no se vuelve a pintar al navegar entre ellas.

En tutoriales antiguos verás una carpeta `pages/`. Es el sistema anterior, el **Pages Router**. Sigue existiendo en proyectos reales, pero sus reglas son otras: comprueba siempre de cuál habla lo que lees.

## Servidor y cliente
En `app/`, los componentes son **de servidor** si no dices nada. Se ejecutan en el servidor y al navegador le llega su resultado.

| | De servidor (por defecto) | De cliente (`'use client'`) |
| --- | --- | --- |
| Puede ser `async` y usar `await` | Sí | No |
| Puede leer la base de datos o una clave secreta | Sí | No, el usuario vería la clave |
| Puede usar `useState`, `useEffect`, `onClick` | No | Sí |
| Envía su JavaScript al navegador | No | Sí |

La regla práctica: todo de servidor, y `'use client'` solo en la pieza pequeña que lo necesita.

~~~
// app/viajes/BotonGuardar.js
'use client';
import { useState } from 'react';

export default function BotonGuardar() {
  const [guardado, setGuardado] = useState(false);
  return <button onClick={() => setGuardado(true)}>{guardado ? 'Guardado' : 'Guardar'}</button>;
}
~~~

## Cargar datos en el servidor
Olvida `useEffect` para la primera carga. Un componente de servidor pide los datos y espera:

~~~
async function Ofertas() {
  const r = await fetch('https://viajes.example/ofertas');
  if (!r.ok) throw new Error('No se pudieron cargar las ofertas');
  const ofertas = await r.json();
  return <ul>{ofertas.map((o) => <li key={o.id}>{o.ciudad}</li>)}</ul>;
}
~~~

Hay dos esperas: una para la respuesta y otra para convertirla en datos.

### Enseñar algo mientras tanto
Si un componente espera, ¿qué ve la persona? Se lo dices con **Suspense**, que viene de React:

~~~
import { Suspense } from 'react';

export default function Pagina() {
  return (
    <main>
      <h1>Viajes</h1>
      <Suspense fallback={<p>Buscando ofertas...</p>}>
        <Ofertas />
      </Suspense>
    </main>
  );
}
~~~

El título llega al instante. El texto provisional se cambia por la lista cuando está lista.

En los proyectos nuevos esto no es solo un adorno. La configuración recomendada activa **Cache Components**, y con ella Next.js **se queja y no termina el build** si esperas datos sin guardar en caché fuera de un Suspense. La alternativa es guardarlos con la directiva `'use cache'`. Si un tutorial hace `await` directamente en la página y a ti te falla, casi siempre es por esto.

## params es una promesa
En `/viajes/roma`, la palabra `roma` llega en `params`. Desde la versión 15 es una **promesa**, así que hay que esperarla:

~~~
// app/viajes/[destino]/page.js
async function Titulo({ params }) {
  const { destino } = await params;
  return <h1>Viaje a {destino}</h1>;
}
~~~

Lo mismo pasa con `searchParams`, que trae lo que va detrás de `?`. Si olvidas el `await`, el valor sale `undefined`. Es el fallo más típico al copiar código de antes de la versión 15.

Si el dato no existe, llama a `notFound()`, que se importa de `next/navigation`: enseña la página 404.

## Rutas de API con route.js
Un `route.js` no pinta nada: responde datos. Exportas una función por cada método HTTP, **con su nombre en mayúsculas** y sin `default`:

~~~
// app/api/reservas/route.js
export async function POST(request) {
  const { ciudad } = await request.json();
  if (!ciudad) {
    return Response.json({ aviso: 'Falta la ciudad' }, { status: 400 });
  }
  return Response.json({ ciudad }, { status: 201 });
}
~~~

`Response.json(objeto)` crea la respuesta. El segundo dato, opcional, lleva el código de estado. En código existente verás `NextResponse.json`: es la versión de Next.js con algunos extras.

¿Cuándo hace falta? Cuando **otro programa** necesita los datos: una app móvil, un aviso de una pasarela de pago o un componente de cliente. Si los datos son para tu propia página de servidor, pídelos directamente en el componente y te ahorras un viaje. En la misma carpeta no pueden convivir `page.js` y `route.js`.

## El viaje de una petición
~~~
GET /viajes/roma
  → Next.js busca la carpeta: app/viajes/[destino]
  → envía el marco y el texto provisional
  → el servidor ejecuta los componentes y pide los datos
  → envía el HTML que faltaba
  → el navegador activa solo los componentes de cliente
~~~

A ese último paso, dar vida a los botones, se le llama **hidratación**.

## Next.js o React con Vite
| Necesitas... | Mejor |
| --- | --- |
| Que las páginas salgan en buscadores: tienda, blog, web pública | Next.js |
| Un panel interno detrás de un usuario y contraseña | React con Vite basta |
| Interfaz y API pequeña en el mismo proyecto | Next.js |
| Ya hay una API en Django o FastAPI | Cualquiera de los dos |
| Una página fija | HTML y CSS |

## Qué piden las ofertas
Muchas ofertas dicen "React / Next.js". Suelen esperar que sepas: App Router, diferencia entre servidor y cliente, cargar datos, TypeScript y publicar el proyecto, por ejemplo en Vercel. Una pregunta habitual es "¿cuándo pondrías `'use client'`?". Ya tienes la respuesta: solo donde haya estado, efectos o eventos.

Next.js cambia rápido. Antes de seguir un tutorial, mira su fecha y contrasta con la documentación oficial de tu versión.
