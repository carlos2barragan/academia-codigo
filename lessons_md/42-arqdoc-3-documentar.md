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
