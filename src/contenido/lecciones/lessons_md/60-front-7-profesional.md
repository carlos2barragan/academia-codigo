---
id: l-front-pro
grupo: front
min: 12
titulo: Del curso al trabajo: TypeScript, Next.js, pruebas, despliegue y portafolio
resumen: Qué más piden las ofertas de frontend y full stack con JavaScript, en qué orden aprenderlo y qué proyectos enseñar para conseguir tu primer trabajo.
practica:
objetivos:
- Saber qué tecnologías piden las ofertas y en qué orden aprenderlas.
- Conocer TypeScript, Next.js, las pruebas y el despliegue a nivel de "lo he usado".
- Planear 3 proyectos de portafolio que demuestren lo que sabes.
clave:
- Base sólida antes que muchas herramientas: HTML, CSS, JavaScript, React y una API.
- TypeScript es casi obligatorio en las ofertas actuales.
- Un proyecto desplegado con README y pruebas vale más que diez tutoriales copiados.
- Git y saber explicar tus decisiones pesan tanto como el código.
---
## El mapa: qué aprender y en qué orden
| Orden | Qué | Por qué |
| --- | --- | --- |
| 1 | HTML semántico y CSS (Flexbox, Grid, responsive) | Toda la interfaz se apoya en esto. Se nota enseguida si falla. |
| 2 | JavaScript moderno y asíncrono | Lo usas en todo lo demás. |
| 3 | Git y GitHub | Sin esto no puedes trabajar en equipo. Tienes la ruta de Git. |
| 4 | React (componentes, estado, efectos, formularios) | El framework más pedido. |
| 5 | Node + Express + SQL | Para ser full stack o entender a tu equipo de backend. |
| 6 | TypeScript | Lo piden la mayoría de ofertas de React y Node. |
| 7 | Next.js | El framework de React más usado en empresas. |
| 8 | Pruebas (Vitest, Testing Library, Playwright) | Separa a un junior que suma de uno que rompe cosas. |
| 9 | Despliegue y Docker | Que tu proyecto funcione en internet, no solo en tu PC. |

No intentes aprenderlo todo a la vez. Cada paso, con un proyecto pequeño terminado.

## TypeScript en cinco minutos
TypeScript es JavaScript con **tipos**: el editor te avisa del error antes de ejecutar.

~~~
type Producto = { id: number; nombre: string; precio: number };

function total(productos: Producto[]): number {
  return productos.reduce((suma, p) => suma + p.precio, 0);
}

total([{ id: 1, nombre: "Café", precio: "3" }]);   // ✗ error: precio debe ser number
~~~

En React, las props se tipan igual: `function Tarjeta({ titulo }: { titulo: string })`. Los proyectos se crean con la plantilla `react-ts` de Vite. Empieza cuando React ya no te asuste.

## Next.js
Es React con lo que una web real necesita: **rutas** por carpetas, páginas que se generan en el servidor (más rápidas y mejores para Google) y rutas de API en el mismo proyecto. Lo verás en muchas ofertas como "React/Next.js". Aprende React primero: Next.js usa todo lo que sabes y añade reglas propias.

## Pruebas
| Herramienta | Qué prueba |
| --- | --- |
| Vitest (o Jest) | Funciones sueltas: la lógica. |
| React Testing Library | Componentes, como los usaría una persona: "pulso el botón y aparece el texto". |
| Playwright | La app entera en un navegador de verdad, de punta a punta. |
| Supertest | Las rutas de tu API de Express. |

En una entrevista, decir "lo probé así" y enseñarlo vale mucho.

## Desplegar
- **Frontend** (React con Vite o Next.js): Vercel o Netlify, conectando tu repositorio de GitHub. Gratis para proyectos personales.
- **API de Node**: Render, Railway o Fly.io; o un contenedor de Docker en la nube (tienes las rutas de Docker y Cloud).
- **Base de datos**: PostgreSQL gestionado (Neon o Supabase tienen plan gratis).

Un enlace que funciona en tu CV es mucho más fuerte que "está en mi PC".

## Tres proyectos de portafolio
1. **App de tareas o gastos con React**: estado, formularios, filtros y guardado en localStorage. Demuestra que dominas React.
2. **API con Express y PostgreSQL**: CRUD completo, validación, códigos de estado y pruebas con Supertest. Demuestra backend.
3. **Full stack desplegado**: React (mejor en TypeScript) que consume tu API, con inicio de sesión. Es el que enseñarás en las entrevistas.

Cada uno con un **README**: qué hace, captura, cómo ejecutarlo, qué decisiones tomaste y qué mejorarías. Tienes la lección de cómo subir proyectos en "Proyectos para tu GitHub".

## Lo que preguntan en las entrevistas de junior
- Diferencia entre let, const y var; entre == y ===.
- Qué es una promesa y cómo manejas un error con async/await.
- Qué es el estado en React, por qué no se muta y para qué sirve useEffect.
- Para qué sirve la key en una lista.
- Qué pasa cuando escribes una URL en el navegador.
- Qué es una API REST y qué códigos de estado conoces.
- Un ejercicio en vivo: normalmente una función con arrays o un componente pequeño. Practica en voz alta, explicando lo que haces.

## Fuentes de calidad (gratis)
- **MDN** (developer.mozilla.org/es): la referencia de HTML, CSS y JavaScript.
- **react.dev** (también en español en es.react.dev): la documentación oficial, con ejercicios.
- **nodejs.org/learn** y **expressjs.com/es**.
- **javascript.info**: JavaScript explicado a fondo.
- **roadmap.sh/frontend**: el mapa completo, para cuando quieras ir más allá.
