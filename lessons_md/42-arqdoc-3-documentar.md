---
id: l-arqdoc-documentar
grupo: arqdoc
min: 15
titulo: Cómo documentar: casos de uso, casos de fallo y decisiones
resumen: Qué documentar y qué no, cómo escribir un README útil, casos de uso, casos de fallo, decisiones de arquitectura (ADR) y un runbook para cuando algo se rompe.
objetivos:
- Escribir un README que alguien entienda en 30 segundos.
- Describir un caso de uso con su flujo normal y sus alternativas.
- Escribir casos de fallo: qué puede salir mal y qué debe pasar entonces.
- Dejar por escrito una decisión de arquitectura y un runbook de incidencias.
clave:
- Documenta el porqué, no el qué: el código ya dice qué hace; la documentación dice por qué y cómo se usa.
- Un caso de uso cuenta una historia: quién, qué quiere, los pasos y qué pasa si algo se tuerce.
- Un caso de fallo se escribe antes de que ocurra: qué puede ir mal y cuál es la respuesta correcta.
- La documentación envejece: ponla cerca del código y revísala cuando cambies lo que describe.
---
## Por qué documentar
El código dice **qué** hace el programa. La documentación dice **por qué** se hizo así, **cómo** se usa y **qué hacer** cuando se rompe. Sin ella, cada persona nueva (incluido tú dentro de seis meses) tiene que reconstruirlo todo leyendo el código.

Regla de oro: **documenta lo que no se puede deducir del código**. No escribas "esta función suma dos números" encima de una función que suma dos números. Escribe por qué sumáis así, qué casos raros hay y cómo encaja en el conjunto.

## El README: la portada
Es lo primero que lee cualquiera. Debe responder, en este orden:

1. **Qué es** y qué problema resuelve (una o dos frases).
2. **Cómo se arranca**: los comandos exactos.
3. **Un ejemplo** de uso.
4. **Dónde seguir**: enlaces a más documentación.

~~~
# Tiempo API

Devuelve la temperatura actual de una ciudad usando Open-Meteo.

## Cómo ejecutarlo

    docker compose up

## Ejemplo

    GET /tiempo?ciudad=Madrid  ->  {"ciudad": "Madrid", "temperatura": 21.3}

## Más
- Arquitectura: docs/arquitectura.md
- Decisiones: docs/adr/
~~~

Si alguien no entiende en 30 segundos qué es y cómo probarlo, el README falla.

## Casos de uso: contar una historia
Un **caso de uso** describe cómo alguien consigue algo con tu programa. No es código: es una historia con pasos. Tiene siempre las mismas partes:

- **Actor**: quién lo hace (un usuario, otro sistema).
- **Objetivo**: qué quiere conseguir.
- **Precondición**: qué tiene que ser verdad antes de empezar.
- **Flujo normal**: los pasos cuando todo va bien.
- **Flujos alternativos**: qué pasa si algo cambia.
- **Resultado**: en qué estado queda todo al terminar.

Ejemplo, entrar en Forja:

~~~
Caso de uso: Entrar en la cuenta
Actor:        Estudiante registrado
Objetivo:     Acceder a su progreso
Precondición: Tiene una cuenta creada

Flujo normal:
  1. Abre Forja y ve la pantalla de entrar.
  2. Escribe su usuario y su contraseña.
  3. Pulsa "Entrar".
  4. El sistema comprueba la contraseña y crea una sesión.
  5. Ve su pantalla de inicio con su racha.

Flujos alternativos:
  3a. Contraseña incorrecta -> mensaje de error, se queda en la pantalla.
  3b. 5 fallos seguidos      -> espera de 30 segundos antes de reintentar.

Resultado: El estudiante tiene una sesión abierta (30 días).
~~~

Escribir los casos de uso **antes** de programar te obliga a pensar en todo lo que puede pasar, no solo en el camino feliz.

## Casos de fallo: pensar en lo que se tuerce
Los principiantes documentan solo el camino feliz. Los profesionales documentan **lo que puede salir mal y qué debe pasar entonces**. Un **caso de fallo** se escribe antes de que ocurra.

Para cada paso importante, pregúntate: *¿y si esto falla?* Y escribe la respuesta correcta.

| Qué puede fallar | Qué debe pasar |
| --- | --- |
| La base de datos no responde | Reintentar; si sigue, error claro al usuario y aviso al equipo, nunca una pantalla en blanco |
| El usuario envía datos inválidos | Rechazar con un mensaje que diga qué corregir, sin guardar nada |
| Un servicio externo (la API del tiempo) tarda o falla | Timeout, mensaje "no disponible ahora", y no bloquear el resto |
| Dos personas editan lo mismo a la vez | Decidir quién gana o avisar del conflicto, nunca perder datos en silencio |
| Se acaba el espacio en disco | Fallar de forma controlada y avisar, no corromper los datos |

Una tabla así, al lado del caso de uso, vale oro: es lo que separa un programa de juguete de uno que aguanta el mundo real.

## ADR: dejar escrita una decisión
Un **ADR** (registro de decisión de arquitectura, por sus siglas en inglés) es una nota corta que explica **por qué** elegiste algo. Dentro de un año, cuando alguien pregunte "¿por qué no usamos microservicios?", la respuesta está escrita. Suelen ir en `docs/adr/`, numerados.

~~~
# ADR 001: Forja es un monolito local sin base de datos externa

Fecha: 2026-01-15
Estado: aceptada

## Contexto
Forja es una app para aprender a programar que corre en el PC del estudiante.
No hay muchos usuarios a la vez ni necesidad de escalar.

## Decisión
Un único proceso Node, sin dependencias de npm, que guarda el progreso en
archivos JSON dentro de data/.

## Consecuencias
+ Sencillo de instalar y entender; sin servidor que mantener.
+ Cada estudiante es dueño de sus datos (están en su carpeta).
- No se sincroniza entre dispositivos. Si hiciera falta, habría que añadir
  un servidor en la nube (otra decisión para otro ADR).
~~~

Una decisión escrita evita repetir la misma discusión una y otra vez, y te deja volver atrás sabiendo qué pensabas.

## Runbook: qué hacer cuando algo se rompe
Un **runbook** son las instrucciones para una emergencia concreta. Se escribe en calma para usarlo en pánico. No explica teoría: da pasos.

~~~
# Runbook: la app no arranca

Síntoma: al abrir Forja no carga nada.

1. ¿Está el servidor encendido?
   - Abre iniciar.bat y mira si hay errores en la consola.
2. ¿Puerto ocupado? (EADDRINUSE)
   - Seguramente Forja ya está abierta en otra ventana. Ciérrala.
3. ¿Falta Node?
   - "node no se reconoce" -> instala Node.js y abre una terminal nueva.
4. Si nada funciona:
   - Copia el error de la consola y pídelo en el repositorio del proyecto.
~~~

## Comentarios en el código: el porqué, no el qué
La documentación más cercana al código son los comentarios. La misma regla:

~~~
# Mal: repite lo que ya dice el código
i = i + 1  # suma uno a i

# Bien: explica el porqué, que no se ve
# La racha sigue viva hasta que acaba el día, así que si hoy aún no hay
# actividad, empezamos a contar desde ayer.
~~~

## Qué documentar y qué no
| Documenta | No documentes |
| --- | --- |
| Por qué se tomó una decisión | Lo que el código ya dice claramente |
| Cómo arrancar y usar el proyecto | Cada línea, una por una |
| Casos de uso y casos de fallo | Detalles que cambian cada semana |
| Cómo reaccionar ante una incidencia | Documentación que no vas a mantener |
| La forma de la API (el contrato) | Secretos o contraseñas (¡nunca!) |

## Dónde vive la documentación
- **Cerca del código**, en el repositorio (`README.md`, carpeta `docs/`), para que se actualice con él.
- **Versionada con Git**: así ves cómo y por qué cambió.
- **Revisada cuando cambias lo que describe**: documentación vieja engaña más que la falta de documentación. Si cambias un comando, cambia el README en el mismo commit.

## Así sí y así no
- **Sí** escribe los casos de uso y de fallo **antes** de programar: te ahorran rehacer.
- **Sí** mantén el README al día en el mismo commit que cambia el comportamiento.
- **Sí** guarda las decisiones importantes como ADR; tu yo futuro te lo agradecerá.
- **No** documentes lo obvio ni copies el código en palabras.
- **No** dejes documentación vieja: bórrala o arréglala, pero no la dejes mintiendo.
