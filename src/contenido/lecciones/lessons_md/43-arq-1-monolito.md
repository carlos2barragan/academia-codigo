---
id: l-arq-monolito
grupo: arqapi
min: 18
titulo: Monolito, monolito modular y microservicios
resumen: Cuántas piezas desplegar, cómo poner fronteras dentro de un monolito, qué cuesta de verdad separar en servicios y qué hace un API Gateway.
practica: arq-7
objetivos:
- Distinguir entre cómo se ordena el código y cuántas piezas se despliegan.
- Poner fronteras entre módulos dentro de un monolito.
- Explicar qué problemas nuevos traen los microservicios y cómo se mitigan.
- Saber qué hace un API Gateway.
clave:
- Cuántos programas despliegas y cómo ordenas el código son dos decisiones distintas.
- Un módulo ofrece unas pocas funciones públicas; nadie más toca sus datos ni sus tripas.
- Cada llamada por red puede tardar, fallar o quedarse a medias; una llamada a función no.
- Si para desplegar un servicio tienes que desplegar otros a la vez, tienes un monolito distribuido.
- Separa un servicio solo cuando haya un motivo concreto, de uno en uno.
---
## Dos preguntas distintas
En la lección de tipos de arquitectura viste los dibujos. Aquí vamos a lo que se discute en el trabajo. Hay dos preguntas que mucha gente mezcla:

- **¿Cuántos programas despliego?** Uno (monolito) o varios (microservicios).
- **¿Cómo ordeno el código por dentro?** Por capas, hexagonal... (la lección siguiente).

Puedes tener un monolito ordenadísimo y diez microservicios hechos un desastre.

## El mismo producto de tres formas
~~~
 MONOLITO "BOLA DE BARRO"      MONOLITO MODULAR              MICROSERVICIOS

 ┌─────────────────┐       ┌──────────────────────┐     ┌────────┐  ┌────────┐
 │  todo se llama  │       │┌────────┐ ┌────────┐ │     │Pedidos │─▶│ Pagos  │
 │   con todo      │       ││Pedidos │▶│ Pagos  │ │     │  + BD  │  │  + BD  │
 │                 │       │└────────┘ └────────┘ │     └────────┘  └────────┘
 │                 │       │┌────────┐            │     ┌────────┐
 │                 │       ││Catálogo│            │     │Catálogo│
 └────────┬────────┘       │└────────┘            │     │  + BD  │
          ▼                └──────────┬───────────┘     └────────┘
       1 base de datos         1 base de datos           una base cada uno
       1 despliegue            1 despliegue              un despliegue cada uno
~~~

## Monolito modular: fronteras sin red
Un **monolito modular** es un solo programa partido en **módulos de negocio** (pedidos, pagos, catálogo), cada uno con una puerta de entrada clara:

~~~
tienda/
├── pedidos/
│   ├── api.py          ← lo ÚNICO que otros módulos pueden importar
│   ├── reglas.py       ← privado
│   └── datos.py        ← privado: solo pedidos toca sus tablas
├── pagos/
│   ├── api.py
│   ├── reglas.py
│   └── datos.py
└── main.py             ← arranca y conecta los módulos
~~~

Las reglas que lo mantienen sano:

- Desde `pedidos` puedes usar `pagos.api`, nunca `pagos.datos`.
- Cada módulo es **dueño de sus tablas**. Si pedidos necesita saber si algo está pagado, se lo **pregunta** a pagos; no hace un SELECT en la tabla de pagos.
- No hay círculos: si pedidos usa pagos, pagos no usa pedidos.

En el trabajo estas reglas se comprueban solas, con una prueba o una herramienta que lee los import y falla si alguien cruza una frontera (ArchUnit en Java, import-linter en Python). Una regla que solo está escrita en la wiki se rompe en un mes.

## Microservicios: lo que cuesta de verdad
Al separar, una llamada a función pasa a ser una petición por red. Eso cambia todo:

| En un monolito | Con microservicios |
| --- | --- |
| Llamas a una función: siempre responde | La petición puede tardar, fallar o responder cuando ya te fuiste |
| Una transacción guarda todo o nada | Cada servicio guarda lo suyo: puede quedarse a medias |
| Un JOIN une dos tablas | Hay que pedir datos a otro servicio o guardar una copia |
| Un registro de errores | Hay que seguir una petición por varios servicios (trazas distribuidas) |
| Un despliegue | Muchos, con versiones antiguas y nuevas conviviendo |

Por eso hacen falta herramientas que antes no necesitabas: **timeouts**, **reintentos**, **circuit breaker**, **colas**, **identificadores de correlación** (un número que viaja con la petición para encontrarla en todos los registros) y despliegue automatizado.

### Datos repartidos: la saga
Crear un pedido toca pedidos, pagos y almacén. No hay una transacción que cubra los tres. La solución habitual es una **saga**: una cadena de pasos donde cada uno tiene su "deshacer".

~~~
reservar stock ──▶ cobrar ──▶ confirmar pedido
                     │
                     ✖ falla el cobro
                     ▼
              liberar stock   (acción compensatoria)
~~~

### El peor de los mundos: monolito distribuido
Si los servicios comparten la base de datos, o un cambio obliga a desplegar tres a la vez, o para responder una petición se llaman en cadena cinco servicios, tienes **todos los costes de los microservicios y ninguna ventaja**.

## API Gateway: la puerta de entrada
Con varios servicios, el cliente no debería conocer la dirección de cada uno. Delante se pone un **gateway**:

~~~
                       ┌──────────────────────────┐
 cliente ──petición──▶ │ GATEWAY                  │──▶ /usuarios  → servicio usuarios
                       │ 1. ¿quién eres? (401)    │──▶ /pedidos   → servicio pedidos
                       │ 2. ¿te pasaste? (429)    │──▶ /pagos     → servicio pagos
                       │ 3. ¿a quién va? (404)    │
                       │ 4. ¿contestó? (502)      │
                       └──────────────────────────┘
~~~

- **Autenticación**: comprueba el token una vez, en la entrada.
- **Límite de peticiones** (*rate limit*): frena a quien abusa, respondiendo `429 Too Many Requests`.
- **Enrutado**: según el principio de la ruta, elige servicio. También sirve para las versiones (`/v1/...`, `/v2/...`).
- **Errores limpios**: si un servicio revienta, responde `502` sin enseñar detalles internos.

~~~
servicios = {"/fotos": servicio_fotos, "/videos": servicio_videos}

for prefijo, servicio in servicios.items():
    if ruta == prefijo or ruta.startswith(prefijo + "/"):
        resto = ruta[len(prefijo):] or "/"     # "/fotos/7" → "/7"
~~~

En el trabajo casi nunca se programa a mano: se usa Nginx, Traefik, Kong o el gateway de la nube. Pero hacer uno pequeño te enseña qué estás configurando. Ojo: el gateway no sustituye a los permisos de cada servicio, que sigue teniendo que comprobar si **ese usuario** puede ver **ese dato**.

## Cuándo separar, y cómo
Motivos que sí justifican sacar un servicio:

- Varios equipos se pisan y necesitan desplegar a su ritmo.
- Una parte necesita mucha más capacidad que el resto (procesar vídeo, por ejemplo).
- Una parte necesita otro lenguaje o estar aislada por seguridad (pagos).

Se hace **de uno en uno**, con el patrón **higuera estranguladora** (*strangler fig*): el gateway manda una ruta concreta al servicio nuevo y todo lo demás sigue yendo al monolito. Si algo va mal, devuelves la ruta al monolito.

~~~
           ┌─ /informes ──▶ servicio nuevo de informes
gateway ───┤
           └─ todo lo demás ──▶ monolito de siempre
~~~

## Así sí y así no
- **Sí** empieza con un monolito modular: si un día separas, las fronteras ya están.
- **Sí** exige un motivo concreto y medible antes de crear un servicio.
- **No** compartas base de datos entre servicios.
- **No** hagas un microservicio por cada tabla.
