---
id: l-front-estado
grupo: front
min: 14
titulo: React: estado, eventos, efectos y formularios
resumen: useState para lo que cambia, eventos, no mutar el estado, useEffect para pedir datos y formularios controlados.
practica: fe-7, fe-9, fe-10
objetivos:
- Guardar y cambiar datos con useState sin mutarlos.
- Pedir datos a una API al cargar un componente con useEffect.
- Construir formularios controlados y pasar datos del hijo al padre.
clave:
- Cuando cambias el estado con su setter, React vuelve a pintar el componente.
- Nunca cambies el estado a mano: crea un valor nuevo ([...lista, nuevo], { ...obj, campo }).
- useEffect(funcion, []) se ejecuta una vez, después de pintar.
- Los datos bajan por props; los avisos suben llamando a funciones que llegan por props.
---
## El estado: la memoria del componente
Una variable normal se pierde cada vez que React vuelve a pintar. Para lo que tiene que **recordarse y verse** se usa el estado:

~~~
import { useState } from "react";

function Contador() {
  const [cuenta, setCuenta] = useState(0);
  return <button onClick={() => setCuenta(cuenta + 1)}>Has pulsado {cuenta} veces</button>;
}
~~~

`useState(0)` devuelve el valor actual y una función para cambiarlo. Al llamar a `setCuenta`, React vuelve a ejecutar la función del componente con el valor nuevo y actualiza la pantalla.

## La regla que más errores evita: no mutar
React compara el estado viejo con el nuevo. Si cambias el mismo array o el mismo objeto, para React "no ha cambiado" y no vuelve a pintar.

| Mal (mutar) | Bien (crear uno nuevo) |
| --- | --- |
| `tareas.push(nueva)` | `setTareas([...tareas, nueva])` |
| `tareas.splice(i, 1)` | `setTareas(tareas.filter((t) => t.id !== id))` |
| `usuario.edad = 31` | `setUsuario({ ...usuario, edad: 31 })` |
| `tareas[i].hecha = true` | `setTareas(tareas.map((t) => t.id === id ? { ...t, hecha: true } : t))` |

## Eventos
Se escriben en camelCase y reciben una **función** (no la llames: pásala):

~~~
<button onClick={borrar}>Borrar</button>             // bien: pasas la función
<button onClick={() => borrar(tarea.id)}>Borrar</button>   // bien: con argumento
<button onClick={borrar()}>Borrar</button>           // MAL: se ejecuta al pintar
~~~

## useEffect: hablar con el mundo de fuera
Pedir datos, poner un temporizador o escuchar el tamaño de la ventana no es "pintar": son **efectos**. Van dentro de useEffect, que se ejecuta **después** de pintar:

~~~
useEffect(() => {
  fetch("/api/productos")
    .then((res) => res.json())
    .then((datos) => setProductos(datos))
    .catch(() => setError("No se pudieron cargar"));
}, []);   // ← dependencias
~~~

| Dependencias | Cuándo se ejecuta |
| --- | --- |
| `[]` | Una vez, al aparecer el componente. |
| `[id]` | Al aparecer y cada vez que cambia id. |
| (sin array) | Después de cada pintado. Casi nunca es lo que quieres. |

Pinta siempre los tres casos: **cargando**, **error** y **datos**. En proyectos grandes, para pedir datos se usan librerías como **TanStack Query**, que se encargan de la caché y los reintentos; aprende primero a hacerlo a mano.

## Formularios controlados
~~~
const [email, setEmail] = useState("");

<form onSubmit={(e) => { e.preventDefault(); enviar(email); }}>
  <input value={email} onChange={(e) => setEmail(e.target.value)} />
  <button type="submit">Enviar</button>
</form>
~~~

El input muestra el estado (**value**) y cada tecla lo actualiza (**onChange**). Así siempre sabes qué hay escrito y puedes validar mientras se escribe.

## Comunicar componentes
- **Hacia abajo**: el padre pasa datos por props.
- **Hacia arriba**: el padre pasa una **función** por props y el hijo la llama: `<Buscador onBuscar={buscar} />`.
- Si dos hermanos necesitan el mismo dato, el estado se **sube** a su padre común.
- Para datos de toda la app (usuario conectado, tema), existe **Context** (useContext). No lo uses para todo: empieza con props.

## Los hooks, en resumen
| Hook | Para qué |
| --- | --- |
| `useState` | Datos que cambian y se ven. |
| `useEffect` | Efectos: pedir datos, temporizadores, suscripciones. |
| `useContext` | Leer datos compartidos sin pasarlos por props. |
| `useRef` | Guardar algo sin volver a pintar, o acceder a un elemento (dar foco a un input). |
| `useMemo` / `useCallback` | Optimizar cálculos caros. Solo cuando midas que hace falta. |

Regla de los hooks: se llaman siempre **arriba** del componente, nunca dentro de un if o un bucle.
