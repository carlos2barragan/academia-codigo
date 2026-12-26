---
id: l-arqdoc-arquitecturas
grupo: arqdoc
min: 16
titulo: Tipos de arquitectura de software, con sus diagramas
resumen: Monolito, capas, cliente-servidor, microservicios, hexagonal, por eventos y serverless, cada uno con su dibujo, cuándo usarlo, sus ventajas y sus problemas, y qué arquitectura tiene Forja.
objetivos:
- Dibujar y explicar las arquitecturas más comunes.
- Elegir una arquitectura según el tamaño y las necesidades del proyecto.
- Reconocer qué arquitectura usa un proyecto al mirar su diagrama.
- Entender por qué "empieza por un monolito" suele ser el mejor consejo.
clave:
- La arquitectura es cómo repartes tu programa en piezas y cómo se hablan entre ellas.
- No hay una mejor: hay la que encaja con tu tamaño, tu equipo y tu problema.
- Un monolito bien ordenado por capas es la elección correcta para casi todo al empezar.
- Los microservicios resuelven problemas de equipos grandes a cambio de muchísima complejidad.
---
## Qué es la arquitectura
La **arquitectura** de un programa es la forma en que lo partes en piezas y decides cómo se comunican. Es como el plano de una casa: no es la decoración, es dónde van las paredes, las puertas y las tuberías. Una buena arquitectura hace que el programa sea fácil de cambiar; una mala lo convierte en un nudo donde tocar algo rompe otra cosa.

No existe "la mejor". Existe **la que encaja** con el tamaño del proyecto, el tamaño del equipo y lo que necesitas (velocidad, escala, fiabilidad). Vamos de la más sencilla a la más compleja.

## 1. Monolito
Todo el programa es **una sola pieza** que se ejecuta junta: la web, la lógica y el acceso a datos, en un mismo proceso.

~~~
┌───────────────────────────────┐
│          Aplicación            │
│  (web + lógica + datos juntos) │
└───────────────┬───────────────┘
                ▼
         ┌──────────────┐
         │ Base de datos │
         └──────────────┘
~~~

- **Cuándo**: casi siempre al empezar, y para la mayoría de los proyectos pequeños y medianos.
- **Ventajas**: sencillo de entender, de arrancar, de probar y de desplegar. Todo en un sitio.
- **Problemas**: si crece mucho y mucha gente lo toca a la vez, se vuelve difícil de mantener. Un fallo puede tirarlo entero.

**El monolito no es "lo malo que luego se arregla con microservicios".** Un monolito ordenado es la decisión correcta para empezar casi cualquier cosa.

## 2. Monolito por capas
El mismo monolito, pero **ordenado por dentro** en capas, cada una con un trabajo. Cada capa solo habla con la de debajo:

~~~
┌─────────────────────────────┐
│  Presentación (la interfaz) │   ¿qué ve el usuario?
├─────────────────────────────┤
│  Lógica de negocio          │   las reglas: precios, permisos...
├─────────────────────────────┤
│  Acceso a datos             │   leer y escribir en la base de datos
└──────────────┬──────────────┘
               ▼
        ┌──────────────┐
        │ Base de datos │
        └──────────────┘
~~~

- **Cuándo**: en cuanto el monolito crece un poco. Es el patrón más común del mundo.
- **Ventajas**: cada capa se entiende y se cambia por separado; puedes cambiar la base de datos tocando solo la capa de abajo.
- **Problemas**: hay que tener disciplina para no saltarse capas (que la interfaz no toque la base de datos directamente).

## 3. Cliente-servidor
El programa se parte en dos: un **cliente** que pide y un **servidor** que responde. Es como funciona casi toda la web.

~~~
┌──────────┐   petición HTTP   ┌──────────┐
│ Cliente  │ ─────────────────▶│ Servidor │
│(navegador│ ◀─────────────────│  (API)   │
│  o app)  │    respuesta       └────┬─────┘
└──────────┘                         ▼
                              ┌──────────────┐
                              │ Base de datos │
                              └──────────────┘
~~~

- **Cuándo**: cualquier app con web o móvil que habla con un servidor.
- **Ventajas**: el cliente y el servidor evolucionan por separado; muchos clientes (web, móvil) pueden usar el mismo servidor.
- **Problemas**: hay que diseñar bien el contrato entre los dos (la API) y pensar en la red (lentitud, fallos).

**Tres capas** es la versión clásica: navegador (cliente) → servidor de aplicación → base de datos. Es lo que montaste en el proyecto 5 con la nube.

## 4. Microservicios
El programa se parte en **muchos servicios pequeños**, cada uno con su trabajo y a veces su propia base de datos. Se hablan por la red.

~~~
                    ┌──────────────┐
          ┌────────▶│ Servicio de  │──▶ BD usuarios
          │         │  usuarios    │
┌─────────┴──┐      ├──────────────┤
│  Puerta    │─────▶│ Servicio de  │──▶ BD pedidos
│ de entrada │      │  pedidos     │
│ (gateway)  │      ├──────────────┤
└─────────┬──┘      │ Servicio de  │──▶ BD pagos
          └────────▶│  pagos       │
                    └──────────────┘
~~~

- **Cuándo**: empresas grandes, con muchos equipos que necesitan trabajar y desplegar sin pisarse.
- **Ventajas**: cada equipo lleva su servicio a su ritmo; se puede escalar solo la parte que lo necesita; un servicio puede caer sin tirar los demás.
- **Problemas**: **muchísima complejidad**. Ahora tienes una red entre piezas que falla, datos repartidos difíciles de mantener coherentes, y mil cosas que vigilar. Lo que en un monolito es una llamada a una función, aquí es una llamada por red que puede fallar.

**Consejo casi universal**: no empieces con microservicios. Empieza con un monolito ordenado y pártelo solo cuando el dolor de tenerlo junto sea mayor que el dolor de separarlo.

## 5. Hexagonal (puertos y adaptadores)
La lógica de tu negocio va en el **centro**, sin saber nada del mundo exterior. Alrededor, **adaptadores** la conectan con la web, la base de datos o servicios de fuera. El centro define **puertos** (interfaces) y cada adaptador los implementa.

~~~
        ┌───────── Web ─────────┐   ┌──── Pruebas ────┐
        │   (adaptador HTTP)     │   │  (adaptador)    │
        └───────────┬───────────┘   └────────┬────────┘
                    ▼                         ▼
              ┌───────────────────────────────────┐
              │        Lógica de negocio           │
              │   (el centro, no sabe de web ni     │
              │    de bases de datos concretas)     │
              └───────────────┬───────────────────┘
                    ▼                         ▼
        ┌───────────────────────┐   ┌─────────────────┐
        │ Adaptador PostgreSQL  │   │ Adaptador email │
        └───────────────────────┘   └─────────────────┘
~~~

- **Cuándo**: cuando quieres poder cambiar piezas de fuera (la base de datos, un proveedor) sin tocar la lógica, y probar la lógica sin arrancar nada.
- **Ventajas**: la lógica queda limpia y muy fácil de probar; cambiar PostgreSQL por otra base de datos es cambiar un adaptador.
- **Problemas**: más archivos y más indirección; para un proyecto pequeño puede ser demasiado.

## 6. Dirigida por eventos (event-driven)
Las piezas no se llaman directamente: **publican eventos** ("se ha creado un pedido") en una **cola**, y otras piezas reaccionan cuando les interesa.

~~~
┌──────────────┐  publica   ┌──────────────┐  escuchan  ┌──────────────┐
│ Servicio de  │ ──evento──▶│    Cola de    │──────────▶│ Enviar email  │
│  pedidos     │            │   mensajes    │──────────▶│ Actualizar    │
└──────────────┘            │  (Kafka, SQS) │           │  almacén      │
                            └──────────────┘            └──────────────┘
~~~

- **Cuándo**: cuando muchas cosas deben pasar tras un suceso, o para desacoplar piezas que no deben esperarse.
- **Ventajas**: quien publica no necesita saber quién escucha; se añaden reacciones nuevas sin tocar al que las dispara; aguanta picos (la cola amortigua).
- **Problemas**: cuesta seguir "qué pasó y por qué" porque nada llama a nada directamente; hay que pensar en eventos repetidos o fuera de orden.

## 7. Serverless (funciones)
No hay un servidor siempre encendido: escribes **funciones** que la nube ejecuta cuando llega un evento (una petición, un archivo subido). Lo viste en La nube.

~~~
┌──────────┐   evento    ┌──────────────┐   ┌──────────────┐
│ Petición │ ──────────▶ │  Función 1    │──▶│ Base de datos │
│ o suceso │             │ (se crea,     │   └──────────────┘
└──────────┘             │  corre y muere)│
                         └──────────────┘
~~~

- **Cuándo**: tareas cortas y espaciadas, o cuando no quieres gestionar servidores.
- **Ventajas**: pagas solo por lo que se ejecuta; escala solo.
- **Problemas**: arranque en frío (la primera llamada tarda), límites de tiempo, y es más difícil de probar en tu PC.

## Decide en un minuto
La cafetería recibe pedidos por web y por móvil. El precio debe coincidir en ambas pantallas. ¿Qué pondrías en el servidor?

El servidor consulta el menú y calcula el total. Los dos clientes comparten una sola regla y puedes cambiarla sin actualizar cada teléfono.

Ahora hay que generar un informe al cierre. Una función programada puede hacerlo si termina dentro del límite de ejecución. Si el proceso tarda horas, considera un trabajo por lotes.

## Tabla para elegir
| Necesitas... | Mira hacia... |
| --- | --- |
| Empezar algo nuevo, aprender, un proyecto personal | Monolito por capas |
| Una web o app con backend | Cliente-servidor (tres capas) |
| Poder cambiar la base de datos o probar la lógica aislada | Hexagonal |
| Que muchas cosas reaccionen a un suceso | Dirigida por eventos |
| Tareas cortas, sin gestionar servidores | Serverless |
| Muchos equipos grandes que se pisan en un monolito | Microservicios (con cuidado) |

## Qué arquitectura tiene Forja
Forja es un **monolito cliente-servidor**: un servidor Node (`server.js`) sirve la API y los archivos; el navegador (`public/`) es el cliente; los retos se ejecutan en los `runner*.js`; y el progreso se guarda en archivos de `data/`. No usa microservicios ni una base de datos externa **a propósito**: para una app local de aprendizaje, un monolito sencillo es la decisión correcta. Es justo el consejo de esta lección aplicado a sí misma.

## Así sí y así no
- **Sí** empieza simple y añade complejidad solo cuando el proyecto te la pida.
- **Sí** ordena tu monolito por capas desde el principio: es casi gratis y te salva después.
- **No** elijas microservicios porque suenan modernos: resuelven un problema que quizá no tienes.
- **No** mezcles arquitecturas sin darte cuenta: decide cuál sigues y sé coherente.
