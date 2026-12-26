---
id: l-of-cicd
grupo: oficio
min: 13
titulo: CI y CD: del commit a producción sin sustos
resumen: La diferencia entre integración, entrega y despliegue continuo, y cómo se escribe un proceso de GitHub Actions que prueba siempre y despliega solo cuando toca.
practica: of-12
objetivos:
- Explicar la diferencia entre CI, entrega continua y despliegue continuo.
- Leer y escribir un workflow con varios trabajos que dependen unos de otros.
- Encontrar por qué falla un proceso que en tu PC funciona.
clave:
- CI prueba cada cambio en una máquina limpia. CD lleva a producción lo que ya ha pasado las pruebas.
- needs hace que un trabajo espere a otro y no arranque si falló. if decide en qué casos corre.
- Un pull request se prueba, pero no se despliega.
- Los secretos se guardan en los ajustes del repositorio, nunca en el archivo YAML.
---
## El problema que resuelve
Imagina un equipo donde cada persona prueba en su PC "cuando se acuerda" y alguien sube los archivos al servidor a mano los viernes. Pasan cosas conocidas: "en mi ordenador funciona", un archivo olvidado, una noche en vela.

La solución es que una máquina haga lo mismo, en el mismo orden, con **cada cambio**.

## CI, CD y la otra CD

| Nombre | Qué hace | Quién da el último paso |
| --- | --- | --- |
| **CI**, integración continua | Une los cambios a menudo y los prueba solos | |
| **CD**, entrega continua (continuous delivery) | Deja cada cambio aprobado listo para publicar | Una persona pulsa el botón |
| **CD**, despliegue continuo (continuous deployment) | Publica cada cambio aprobado | Nadie: es automático |

Las dos CD comparten letras y se confunden mucho. La diferencia es el botón. Un banco puede preferir la entrega continua. Una web pequeña con buenas pruebas puede desplegar sola veinte veces al día.

Y hay algo que se olvida: CI no es solo una herramienta. Si pasas tres semanas en una rama sin unirla, no integras de forma continua, aunque tengas un servidor muy moderno. **Cambios pequeños, unidos a menudo.**

## El camino de un cambio
Así viaja una corrección en un equipo normal:
- Creas una rama y haces el cambio con su prueba.
- Abres un **pull request**. Se ejecutan las pruebas solas.
- Si algo sale en rojo, lo arreglas en la misma rama y se ejecuta otra vez.
- Una persona revisa el cambio.
- Con todo en verde, se une a `main`.
- Al llegar a `main` se prueba de nuevo y, si pasa, se despliega.

¿Por qué probar otra vez en `main`? Porque mientras tú trabajabas entraron otros cambios. Cada uno funcionaba por separado, pero juntos quizá no.

## Las piezas de GitHub Actions
GitHub lee los archivos YAML de la carpeta `.github/workflows/`. Cada archivo es un **workflow**, un proceso.

| Pieza | Qué es |
| --- | --- |
| `on` | Los sucesos que lo ponen en marcha: push, pull_request, una hora... |
| `jobs` | Los trabajos. Corren a la vez si no dices lo contrario |
| `runs-on` | El tipo de máquina, normalmente `ubuntu-latest` |
| `steps` | Los pasos de un trabajo, en orden |
| `uses` | Usa una acción ya hecha |
| `run` | Ejecuta un comando de terminal |

Este ejemplo revisa una guía escrita en Markdown y la publica:

~~~
name: Guía

on:
  push:
    branches: [publicada]
  pull_request:

jobs:
  enlaces:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: "3.14"
      - run: python comprobar_enlaces.py

  publicar:
    needs: enlaces
    if: github.ref == 'refs/heads/publicada'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: ./publicar_guia.sh
~~~

Léelo así:
- Corre cuando llega algo a la rama `publicada` y en cada pull request.
- `enlaces` descarga el código, instala Python y comprueba los enlaces.
- `publicar` espera a `enlaces`. Si `enlaces` falla, ni empieza.
- La condición `if` mira en qué rama estamos. En un pull request, `github.ref` no es la rama `publicada`, así que `publicar` se salta.

Cada trabajo empieza en una máquina **vacía**. Por eso los dos hacen `checkout`: el segundo no ve los archivos del primero.

## Las versiones de las acciones
El `@v7` es la versión de la acción. En diciembre de 2026, `actions/checkout`, `actions/setup-python` y `actions/setup-node` van por la 7. En proyectos y tutoriales más antiguos verás `@v4` o `@v5`: el resto se escribe igual. Antes de copiar un ejemplo, mira la página de la acción en GitHub.

Una acción es código de otra persona que se ejecuta con acceso a tu proyecto. Usa las oficiales o las muy conocidas. Los equipos más estrictos fijan el commit exacto en lugar de la versión.

Pon entre comillas las versiones con punto. Sin ellas, YAML lee `3.10` como el número 3.1 y te instala otra cosa.

## Proyectos de Node
En un proyecto de Node se usa `actions/setup-node`, con la opción `node-version`. Después van dos comandos:
- `npm ci` instala exactamente lo que dice `package-lock.json`. Si ese archivo no cuadra con `package.json`, falla. `npm install`, en cambio, puede cambiar versiones. En CI quieres lo mismo siempre, así que usa `npm ci`.
- `npm test` ejecuta el comando `test` escrito en los `scripts` de `package.json`.

Otros comandos del proyecto se llaman con `npm run nombre`.

## ¿Cómo sabe que algo ha fallado?
Todo programa termina con un número, el **código de salida**. El 0 significa "bien" y cualquier otro significa "mal". pytest y `npm test` terminan con un número distinto de 0 si falla una prueba. GitHub lo ve, para el trabajo y lo pinta de rojo.

El rojo por sí solo no impide unir el cambio. En los ajustes del repositorio puedes **proteger la rama** `main` y marcar esas pruebas como obligatorias. Entonces sí: sin verde, no se une.

## Secretos
Para desplegar hace falta una clave. No la pongas en el YAML: cualquiera con acceso al repositorio la vería. Guárdala en los ajustes del repositorio, en **Secrets and variables**, dentro de Actions. Después se usa así:

~~~
      - run: ./publicar_guia.sh
        env:
          CLAVE_SERVIDOR: ${{ secrets.CLAVE_SERVIDOR }}
~~~

GitHub la tapa con asteriscos en el registro. Aun así, no la imprimas nunca. Da a esa clave solo los permisos que necesita.

## En mi PC funciona y ahí no
Abre la pestaña **Actions**, entra en el proceso rojo y busca el primer paso que falló. Lee el registro de ese paso desde el final, como un traceback. Las causas más comunes:

| Síntoma | Causa probable |
| --- | --- |
| No encuentra un archivo que tú tienes | No lo añadiste a Git, o falta `checkout` |
| No encuentra un módulo | Lo instalaste a mano y no está en las dependencias |
| No encuentra un archivo, pero sí está | Mayúsculas: Linux distingue `Datos.csv` de `datos.csv` y Windows no |
| Falla solo a veces | Una prueba depende del orden, de la hora o de la red |
| El proceso ni aparece | El archivo no está en `.github/workflows/` o el YAML tiene mal la sangría |

Una prueba que falla "solo a veces" se llama **flaky**. No te acostumbres a pulsar "repetir". Cuando nadie se fía del rojo, el rojo deja de servir.

## Publicar sin miedo
Desplegar es más tranquilo si:
- Los cambios son **pequeños**. Si algo va mal, sabes cuál fue.
- Primero pasas por un **entorno de pruebas** parecido al real.
- Sabes **volver atrás** a la versión anterior y lo has ensayado.
- Miras los errores y los tiempos justo después de publicar.

Empieza sencillo: un trabajo que ejecute las pruebas en cada pull request. Solo eso ya cambia la forma de trabajar. Añade el despliegue cuando te fíes de tus pruebas.
