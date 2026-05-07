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
