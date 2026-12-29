---
id: l-web-publicar
grupo: web
min: 14
titulo: Tu landing de principio a fin: plan, revisión y publicación
resumen: En qué orden construirla, cómo pedir datos con permiso, qué revisar antes de enseñarla y cómo publicarla en GitHub Pages o Netlify.
practica: web-10
objetivos:
- Construir una landing por partes, sin perderte.
- Pedir un correo con un permiso claro.
- Revisar la página con una lista antes de publicarla.
- Publicarla gratis y con https.
clave:
- Primero el mensaje, después el HTML y al final el CSS.
- La casilla de permiso empieza sin marcar.
- En una web publicada, Foto.jpg y foto.jpg son archivos distintos.
- Publicar un HTML no basta para recibir formularios.
---
## El orden de trabajo
Una página entera asusta. Por partes, no. Este orden evita rehacer cosas:

1. **Mensaje.** Escribe para quién es, qué gana y qué acción pides.
2. **Textos.** Redacta el titular, los beneficios y las preguntas en un documento, sin código.
3. **HTML.** Pon las cajas grandes vacías y después rellénalas.
4. **CSS para el móvil.** Letra, espacios y colores.
5. **CSS para pantallas anchas.** Una o dos media queries.
6. **Revisión** con la lista de más abajo.
7. **Publicación.**

Mira la página después de cada paso. Si algo se rompe, sabrás que fue lo último que tocaste.

Un buen truco: mira el HTML sin nada de CSS. Si se entiende de arriba abajo, la base es sólida.

## Un estilo coherente con pocas decisiones
No hace falta ser diseñador. Decide pocas cosas y repítelas:

- **Un color** principal para los botones, y grises para el resto.
- **Una letra.** `system-ui` usa la del propio dispositivo: se lee bien y no se descarga nada.
- **Pocos tamaños** de letra y pocas medidas de espacio.
- **Líneas cortas.** Un texto de lado a lado en una pantalla ancha cansa. Pon un `max-width`.

Las **variables de CSS** ayudan a no repetir valores. Se definen una vez, con dos guiones delante, y se usan con `var()`:

~~~
:root {
  --marca: #6b21a8;
  --espacio: 1.5rem;
}
.sello {
  color: var(--marca);
  margin: var(--espacio);
}
~~~

Si el cliente cambia de color, cambias una línea.

## Pedir datos con permiso
Un correo es un **dato personal**: sirve para identificar o contactar a alguien. En muchos países hay leyes que lo protegen. En la Unión Europea es el RGPD.

Las ideas básicas son de sentido común:

- Pide **solo lo que necesitas**. Para mandar un boletín no hace falta el teléfono.
- Explica **para qué** lo quieres, con palabras claras.
- Si pides permiso con una casilla, que esté **sin marcar**. La persona la marca si quiere.
- No mezcles permisos: recibir la factura y recibir publicidad son cosas distintas.
- Di quién guarda los datos y cómo borrarse. Suele ir en una página de **política de privacidad**, enlazada junto al formulario.

Una casilla se escribe con `type="checkbox"`. Este ejemplo es de un gimnasio:

~~~
<input type="checkbox" id="ofertas" name="ofertas">
<label for="ofertas">Quiero recibir ofertas del gimnasio por correo.</label>
~~~

El atributo `checked` la marcaría de antemano: no lo uses para pedir permisos. Si sin ese permiso no se puede enviar el formulario, añade `required`.

Esto es una base para practicar, no un consejo legal.

## Lista de revisión
| Qué | Cómo comprobarlo |
| --- | --- |
| Enlaces | Púlsalos todos. El botón principal, el primero. |
| Formulario | Envíalo vacío, con un correo mal escrito y bien. |
| Móvil | Estrecha la ventana hasta unos 360px. No debe aparecer una barra horizontal. |
| Teclado | Recorre la página con el tabulador. Se tiene que ver dónde estás. |
| Letra grande | Amplía al 200 %. Se tiene que poder leer y usar todo. |
| Textos | Léelos en voz alta. Busca faltas, y datos de ejemplo olvidados. |
| Código | Pégalo en el revisor de [Antes de publicar](#/publicar). |
| Seguridad | Sigue la lista de [Antes de publicar](#/publicar). |
| Notas | Pasa Lighthouse y mira primero los avisos de accesibilidad. |

Después, pide a otra persona que la use en su móvil. No la ayudes: donde dude, hay algo que mejorar.

## Qué significa publicar
Tu archivo está en tu PC y solo lo ves tú. **Publicar** es copiarlo a un servidor que está siempre encendido y que lo envía a quien lo pida.

Una landing hecha con HTML y CSS es un **sitio estático**: los archivos se envían tal cual, sin un programa detrás. Es lo más barato y fácil de publicar. Dos opciones conocidas son GitHub Pages y Netlify.

## Opción 1: GitHub Pages
Necesitas una cuenta de GitHub. En el plan gratuito, el repositorio tiene que ser público.

1. Crea un repositorio nuevo.
2. Sube tu archivo con el nombre `index.html`, en la raíz del repositorio (fuera de cualquier carpeta).
3. Entra en **Settings** y después en **Pages**.
4. En la parte de publicación, elige **Deploy from a branch**, la rama **main** y la carpeta **/ (root)**. Guarda.
5. Espera unos minutos. La dirección será parecida a esta:

~~~
https://tu-usuario.github.io/nombre-del-repositorio/
~~~

Desde ese momento, cada cambio que subas a `main` actualiza la web.

Es perfecto para tu portafolio y para practicar. GitHub avisa de que Pages no está pensado como alojamiento gratuito para una tienda o un negocio en línea. Para un cliente, lee antes sus condiciones o usa otro servicio.

## Opción 2: Netlify
Hay dos formas:

- **Arrastrar una carpeta.** En Netlify Drop (app.netlify.com/drop) sueltas la carpeta con tu `index.html` y recibes una dirección. Crea una cuenta para conservar la página.
- **Conectar un repositorio.** Eliges tu repositorio de GitHub y, con cada cambio, Netlify publica la versión nueva.

Tiene un plan gratuito con límites. Pueden cambiar, así que míralos antes de usarlo para un cliente.

| | GitHub Pages | Netlify |
| --- | --- | --- |
| Lo más rápido | Subir a un repositorio | Arrastrar una carpeta |
| Dirección gratis | Acaba en github.io | Acaba en netlify.app |
| Dominio propio | Sí | Sí |
| https | Sí | Sí |
| Recibir formularios | No | Sí, con su servicio de formularios |

Un **dominio propio** es una dirección como `minegocio.com`. Se alquila por años en un registrador y después se conecta con el servicio.

## El formulario no llega a nadie
Es la sorpresa más habitual. Publicas la página, alguien envía sus datos y no recibes nada. Es normal: un sitio estático no tiene un programa que los reciba.

Soluciones, de más fácil a más completa:

- El servicio de formularios de tu alojamiento, si lo tiene, como el de Netlify.
- Un servicio externo que te da una dirección para el atributo `action` del formulario.
- Un servidor propio que reciba, revise y guarde los datos.

Si usas un servicio externo, los datos pasan por él: menciónalo en la política de privacidad. Y haz siempre un envío de prueba en la web ya publicada.

## Problemas típicos al publicar
- **Sale un error 404.** El archivo no se llama `index.html` o está dentro de una subcarpeta.
- **No se ven las fotos, y en tu PC sí.** Windows no distingue mayúsculas en los nombres; el servidor, sí. `Foto.JPG` y `foto.jpg` son distintas. Usa siempre minúsculas, sin espacios ni tildes.
- **Las rutas que empiezan por barra fallan en GitHub Pages.** `/img/a.jpg` busca en la raíz del dominio, no en tu repositorio. Usa `img/a.jpg`.
- **No ves el último cambio.** Espera un par de minutos y recarga con Ctrl + F5.

## Para tu portafolio
Una landing publicada es un buen primer proyecto. Añade en el archivo README del repositorio qué objetivo tiene, para quién es, qué decisiones tomaste y el enlace a la página. Si el negocio es inventado, dilo: enseña tu trabajo sin engañar a nadie.
