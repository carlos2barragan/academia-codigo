---
id: l-fw-vue-angular
grupo: frameworks
min: 14
titulo: Vue y Angular: interfaces que se actualizan solas
resumen: Crear un proyecto de Vue y otro de Angular en Windows, entender ref y signal, repetir listas, responder a clics y saber en qué se diferencian de React.
practica: fw-9, fw-11
objetivos:
- Arrancar un proyecto de Vue y uno de Angular y saber qué archivo tocar primero.
- Guardar datos con ref o signal y pintar listas con v-for o @for.
- Comparar Vue, Angular y React sin repetir modas.
clave:
- Reactivo significa que cambias el dato y la pantalla se actualiza sola.
- Vue: ref se abre con .value en el script, y sin .value en el template.
- Angular: una signal se lee con paréntesis y se cambia con set o update.
- Toda lista repetida necesita un identificador: :key en Vue y track en Angular.
---
## La idea que comparten
Sin framework, para cambiar un número en la pantalla buscas el elemento y escribes en él. Con veinte datos y treinta sitios, acabas olvidando alguno.

Vue, Angular y React resuelven lo mismo: tú cambias **el dato** y ellos actualizan **la pantalla**. A eso se le llama **reactividad**. La interfaz se divide en **componentes**: piezas con su HTML, sus datos y su comportamiento.

Si aún no has hecho la parte de React en la ruta **Frontend y Node**, te ayudará: las ideas de props, estado y listas son las mismas.

## Vue: crear un proyecto en Windows
Necesitas **Node.js** en una versión reciente, mejor la LTS de nodejs.org.

~~~
npm create vue@latest
cd nombre-del-proyecto
npm install
npm run dev
~~~

La primera orden te pide un nombre y te hace varias preguntas. Si dudas, responde que no a todo: se puede añadir después. La última te da una dirección, normalmente `http://localhost:5173`.

~~~
mi-vue/
  index.html          la única página
  package.json        scripts y dependencias
  src/
    main.js           arranca la aplicación (main.ts con TypeScript)
    App.vue           el componente principal: empieza aquí
    components/       tus piezas
~~~

## Un componente de Vue
Un archivo `.vue` junta la lógica y el HTML. También puede llevar un bloque `<style scoped>` con el CSS de esa pieza.

~~~
<script setup>
import { ref, computed } from 'vue'

const lado = ref(3)
const area = computed(() => lado.value * lado.value)

function crecer() {
  lado.value++
}
</script>

<template>
  <p>Lado {{ lado }}, área {{ area }}</p>
  <button @click="crecer">Crecer</button>
</template>
~~~

- `ref(3)` crea un dato vigilado. Piensa en una **caja**: en el script la abres con `.value`. En el template, Vue la abre por ti.
- `computed` es un valor calculado. Como una celda con fórmula, se actualiza solo.
- `{{ }}` enseña un valor.

### Las directivas
Son órdenes que se escriben como atributos en el HTML:

| Directiva | Qué hace | Ejemplo |
| --- | --- | --- |
| `v-model` | Une un campo con un dato, en los dos sentidos. | `<input v-model="ciudad" />` |
| `v-if` / `v-else` | Pinta o no pinta. | `<p v-if="cargando">Espera...</p>` |
| `v-for` | Repite por cada elemento. | `<p v-for="d in dias" :key="d">{{ d }}</p>` |
| `@evento` | Escucha un evento. | `<form @submit.prevent="enviar">` |
| `:atributo` | Da a un atributo un valor de JavaScript. | `<img :src="foto" />` |

Con `v-for` va siempre `:key`: un valor único por elemento. Vue lo usa para saber cuál es cuál cuando la lista cambia. Usa el **id** del dato si lo tiene, mejor que la posición.

Para añadir a una lista guardada en una ref puedes usar `push` sobre `.value`. Vue vigila también lo de dentro.

### Pasar datos entre componentes
~~~
<!-- Saludo.vue -->
<script setup>
const props = defineProps({ nombre: String })
const emit = defineEmits(['cerrar'])
</script>

<template>
  <p>Hola, {{ nombre }} <button @click="emit('cerrar')">x</button></p>
</template>
~~~

Los datos **bajan** con props y los avisos **suben** con eventos: `<Saludo nombre="Eva" @cerrar="ocultar" />`.

## Angular: crear un proyecto en Windows
~~~
npm install -g @angular/cli
ng new mi-angular
cd mi-angular
ng serve --open
~~~

El **CLI** (la orden `ng`) crea proyectos y piezas. Angular exige versiones concretas de Node: si `ng` te dice que la tuya es antigua, instala la última LTS. Si PowerShell bloquea la orden, ejecuta una vez `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

~~~
mi-angular/
  angular.json          configuración del proyecto
  src/
    main.ts             arranca la aplicación
    app/
      app.ts            el componente principal: empieza aquí
      app.html          su HTML
      app.routes.ts     las direcciones
      app.config.ts     los servicios globales
~~~

En proyectos de hace unos años verás `app.component.ts` y `app.module.ts`. Hoy los componentes son **standalone**: cada uno se basta solo y no hace falta un módulo.

## Un componente de Angular
~~~
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-cuadrado',
  template: `
    <p>Lado {{ lado() }}, área {{ area() }}</p>
    <button (click)="crecer()">Crecer</button>
  `,
})
export class Cuadrado {
  lado = signal(3);
  area = computed(() => this.lado() ** 2);

  crecer() {
    this.lado.update((n) => n + 1);
  }
}
~~~

- El **decorador** `@Component` dice que la clase es un componente.
- `selector` es el nombre de su etiqueta: `<app-cuadrado />`. Para usarla en otro componente, se añade la clase a su lista `imports`.
- Una **signal** es un dato vigilado. Se **lee** con paréntesis: `lado()`.
- Se cambia con `set(valor)` o con `update(actual => nuevo)`.
- En la clase necesitas `this.`. En el template, no.

Con listas, crea siempre **una nueva**: `update((antes) => [...antes, otro])`. Si usas `push`, la lista sigue siendo la misma y Angular no se entera del cambio.

### Los bloques del template
~~~
@if (temperatura() > 30) {
  <p>Qué calor</p>
} @else {
  <p>Se está bien</p>
}

@for (dia of semana(); track dia) {
  <p>{{ dia }}</p>
} @empty {
  <p>No hay días apuntados</p>
}
~~~

`track` es **obligatorio**: sin él, el proyecto no compila. Hace el papel de la key. Si los elementos son objetos, sigue su id. En código antiguo verás `*ngIf` y `*ngFor`, que hacían lo mismo.

Para leer lo que alguien escribe, la forma más simple es ponerle nombre al campo con `#`: en `<input #ciudad />`, el texto está en `ciudad.value`. Para formularios grandes, Angular trae sus propias herramientas.

## La misma idea, tres formas
| | React | Vue | Angular |
| --- | --- | --- | --- |
| Lenguaje habitual | JSX, con o sin TypeScript | HTML con directivas | TypeScript |
| Dato que cambia | `useState` | `ref` | `signal` |
| Leerlo en el HTML | `{dato}` | `{{ dato }}` | `{{ dato() }}` |
| Clic | `onClick={f}` | `@click="f"` | `(click)="f()"` |
| Repetir | `lista.map(...)` | `v-for` | `@for` |
| Identificar | `key` | `:key` | `track` |
| Rutas y formularios | Los eliges tú | Router oficial aparte | Oficiales, del mismo equipo |

## Qué piden las ofertas y cuándo no usarlos
- **Angular** aparece sobre todo en empresas grandes, banca y consultoras. Casi siempre con TypeScript y RxJS, una librería para manejar datos que llegan con el tiempo.
- **Vue** es frecuente en empresas medianas, agencias y proyectos con Laravel. Su framework con páginas del servidor es **Nuxt**.
- **React** suele tener más ofertas en general. Mira las de tu ciudad antes de decidir.

No los uses para una página que casi no cambia. Un menú que se abre se resuelve con unas líneas de JavaScript, o solo con CSS. Y elige **uno**: cuando domines sus ideas, leer los otros dos será cuestión de sintaxis.
