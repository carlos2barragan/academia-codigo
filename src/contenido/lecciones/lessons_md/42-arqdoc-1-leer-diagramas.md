---
id: l-arqdoc-diagramas
grupo: arqdoc
min: 14
titulo: Leer diagramas y documentación técnica sin perderte
resumen: Qué significan las cajas y las flechas, los tipos de diagrama que vas a encontrar (arquitectura, flujo, secuencia, entidad-relación, estados) y cómo leer la documentación de un proyecto que no conoces.
objetivos:
- Leer un diagrama de cajas y flechas y decir qué representa cada parte.
- Reconocer los cinco tipos de diagrama más comunes y para qué sirve cada uno.
- Saber en qué orden leer la documentación de un proyecto nuevo.
- Hacer las preguntas correctas cuando un diagrama no cuadra con el código.
clave:
- En casi todos los diagramas, una caja es "una cosa" y una flecha es "habla con" o "va hacia"; mira siempre la dirección de la flecha.
- No hay un único estándar: antes de leer, busca la leyenda o deduce qué significan las formas.
- Cada tipo de diagrama responde una pregunta distinta: qué piezas hay, en qué orden pasan las cosas, cómo se guardan los datos.
- La documentación se lee de fuera hacia dentro: primero qué es y para qué, luego cómo se usa, y solo al final los detalles.
---
## Por qué esto importa
Cuando entras en un proyecto nuevo (un trabajo, un repositorio de GitHub, una librería), casi nunca empiezas leyendo el código línea a línea. Empiezas por los **diagramas** y la **documentación**: te dan el mapa antes de meterte en la calle. Saber leerlos te ahorra semanas.

La buena noticia: casi todos los diagramas usan las mismas dos piezas.

## Cajas y flechas: el 90% de los diagramas
- Una **caja** (o círculo, o cilindro) es **una cosa**: un programa, un servicio, una base de datos, un usuario.
- Una **flecha** es una **relación**: "llama a", "envía datos a", "depende de". **La dirección importa**: `A → B` no es lo mismo que `B → A`.
- El **texto sobre la flecha** dice qué pasa por ahí: `HTTP`, `SQL`, `pide el tiempo`.

Un ejemplo, la propia Forja:

~~~
┌──────────────┐   HTTP (JSON)   ┌──────────────┐   ejecuta    ┌─────────────┐
│  Navegador   │ ───────────────▶│  server.js   │ ────────────▶│  runner.js  │
│ (public/*)   │ ◀───────────────│  (API, Node) │ ◀────────────│ Python/Java │
└──────────────┘    respuesta    └──────┬───────┘   resultado   └─────────────┘
                                        │ lee y escribe
                                        ▼
                                 ┌──────────────┐
                                 │   data/      │  (cuentas y progreso)
                                 └──────────────┘
~~~

Léelo así: el navegador habla con `server.js` por HTTP; `server.js` manda el código del estudiante a `runner.js`, que lo ejecuta; y `server.js` guarda el progreso en `data/`. Con eso ya entiendes Forja sin abrir un solo archivo.

Algunas formas que se repiten:

| Forma | Suele significar |
| --- | --- |
| Rectángulo | Un programa, servicio o componente |
| Cilindro | Una base de datos o un almacén de datos |
| Rombo | Una decisión (¿sí o no?) |
| Persona o muñeco | Un usuario o actor |
| Nube | Internet o un servicio externo |
| Línea discontinua | Una relación más débil (opcional, "sabe de") |

**No es un estándar sagrado**: cada equipo dibuja un poco distinto. Si hay una **leyenda**, léela primero. Si no, deduce las formas por el contexto.

## Los cinco diagramas que más vas a ver
Cada uno responde **una pregunta distinta**. Saber cuál estás mirando es media batalla.

### 1. Diagrama de arquitectura — "¿qué piezas hay?"
La foto general: qué componentes existen y quién habla con quién. Es el de las cajas y flechas de arriba. Lo usas para orientarte al llegar a un proyecto.

### 2. Diagrama de flujo (flowchart) — "¿qué pasos se siguen?"
El camino de una tarea, con decisiones. Se lee de arriba abajo:

~~~
        ┌─────────────┐
        │  Llega un    │
        │  pedido      │
        └──────┬───────┘
               ▼
        ╔═════════════╗   no   ┌──────────────┐
        ║ ¿Hay stock? ║ ──────▶│ Avisar: sin   │
        ╚══════╦══════╝        │ existencias   │
               │ sí            └──────────────┘
               ▼
        ┌─────────────┐
        │  Cobrar y    │
        │  enviar      │
        └─────────────┘
~~~

El rombo es la decisión; de él salen dos caminos según la respuesta.

### 3. Diagrama de secuencia — "¿en qué orden y quién habla con quién?"
El tiempo baja por la página. Cada columna es un participante; cada flecha, un mensaje, de arriba (primero) a abajo (después):

~~~
Usuario        Navegador        Servidor        Base de datos
  │   entra        │               │                │
  │ ─────────────▶ │  POST /entrar │                │
  │               │ ─────────────▶ │  busca usuario │
  │               │               │ ─────────────▶ │
  │               │               │ ◀───────────── │
  │               │ ◀───────────── │  cookie        │
  │ ◀──────────── │  "¡Hola!"      │                │
~~~

Es ideal para entender una conversación entre partes: un login, una compra, una llamada a una API.

### 4. Diagrama entidad-relación (ER) — "¿cómo se guardan los datos?"
Las tablas de una base de datos y cómo se enlazan. Lo viste en la ruta de SQL:

~~~
┌─────────────┐          ┌──────────────┐
│  USUARIO     │ 1      N │   PEDIDO      │
│──────────────│──────────│──────────────│
│ id (PK)      │          │ id (PK)       │
│ nombre       │          │ usuario_id(FK)│
│ email        │          │ fecha         │
└─────────────┘          │ total         │
                         └──────────────┘
~~~

`1 ─── N` significa "un usuario tiene muchos pedidos". `PK` es la clave primaria (identifica la fila); `FK` es la clave ajena (apunta a otra tabla).

### 5. Diagrama de estados — "¿en qué situaciones puede estar algo?"
Los estados por los que pasa una cosa y qué los cambia. Por ejemplo, un pedido:

~~~
  (nuevo) ──paga──▶ (pagado) ──envía──▶ (enviado) ──llega──▶ (entregado)
     │                                                           
   cancela                                                       
     ▼                                                           
 (cancelado)                                                     
~~~

Cada caja es un estado; cada flecha, lo que hace pasar de uno a otro.

## Dos notaciones que oirás nombrar
- **UML**: un conjunto de diagramas estándar muy usado en empresas y universidades. Los de clases, secuencia y estados vienen de ahí. No hace falta sabérselo entero: reconocer los tres o cuatro más comunes basta.
- **C4**: una forma moderna y sencilla de dibujar arquitectura en **cuatro niveles de zoom**: Contexto (el sistema y quién lo usa), Contenedores (las grandes piezas: web, API, base de datos), Componentes (dentro de una pieza) y Código. La idea potente: **empieza con poco zoom y acércate solo donde haga falta**.

## Cómo leer la documentación de un proyecto nuevo
De fuera hacia dentro, sin intentar entenderlo todo de golpe:

1. **El README**: ¿qué es, qué problema resuelve y cómo se arranca? Si solo lees una cosa, es esta.
2. **El diagrama de arquitectura**, si lo hay: las piezas y cómo encajan.
3. **Cómo se usa**: un ejemplo, la guía de inicio rápido, la referencia de la API.
4. **Las decisiones** (a veces en una carpeta `docs/` o `adr/`): por qué se hizo así y no de otra forma.
5. **El código**, al final, y solo la parte que necesites, usando el diagrama como mapa.

Mientras lees, apunta tus dudas. La mejor documentación tiene huecos; encontrarlos es normal.

## Cuando el diagrama no cuadra con el código
Pasa a menudo: los diagramas se quedan viejos. No asumas que el dibujo tiene razón. Haz estas preguntas:

- ¿De cuándo es este diagrama? ¿Sigue vivo el código que muestra?
- ¿Esta flecha existe de verdad? Búscala en el código (un `require`, una llamada HTTP, una consulta).
- Si no coincide, **el código manda**: el diagrama es el plano; el código, el edificio construido.

## Así sí y así no
- **Sí** busca la leyenda y la dirección de las flechas antes de interpretar nada.
- **Sí** identifica qué **tipo** de diagrama es: te dice qué pregunta responde.
- **No** intentes entender todo el código antes de mirar el diagrama: es ir sin mapa.
- **No** te fíes de un diagrama viejo: compruébalo contra el código.
