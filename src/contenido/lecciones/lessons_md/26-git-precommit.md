---
id: l-git-precommit
grupo: git
min: 12
titulo: Pre-commit: revisar el código antes de cada commit
resumen: Qué son los hooks de Git, cómo hacer que se revise tu código solo antes de cada commit (con un script propio, con la herramienta pre-commit o con Husky) y por qué no bastan sin CI.
objetivos:
- Explicar qué es un hook de Git y qué hace el hook pre-commit.
- Escribir un hook propio y compartirlo con el equipo usando core.hooksPath.
- Configurar la herramienta pre-commit con comprobaciones de formato, secretos y Python.
- Saber cuándo usar --no-verify y por qué la CI es la red de seguridad final.
clave:
- Un hook es un script que Git ejecuta solo en un momento concreto; si pre-commit termina con error, el commit no se hace.
- La carpeta .git/hooks no se sube a GitHub: para compartir hooks se versiona una carpeta propia y se activa con core.hooksPath.
- La herramienta pre-commit (Python) y Husky (JavaScript) son las formas más usadas en equipos.
- Los hooks se pueden saltar con --no-verify: por eso lo importante se vuelve a comprobar en la CI.
---
## El problema que resuelve
Haces un commit y, diez minutos después, te das cuenta de que subiste tu `.env` con la contraseña, o un archivo que ni siquiera compila, o una prueba rota. Ya está en GitHub.

Un **pre-commit** revisa tu código **justo antes** de que se cree el commit. Si encuentra un problema, **para el commit** y te dice qué arreglar. Es como el cinturón de seguridad: no te enteras de que está hasta el día que lo necesitas.

## Qué es un hook
Git puede ejecutar **scripts** automáticamente en ciertos momentos. Se llaman **hooks** (ganchos):

| Hook | Cuándo se ejecuta | Para qué se usa |
| --- | --- | --- |
| `pre-commit` | Al hacer `git commit`, antes de crear el commit | Formato, errores de sintaxis, secretos, pruebas rápidas |
| `commit-msg` | Después de escribir el mensaje | Comprobar que el mensaje sigue unas normas |
| `pre-push` | Al hacer `git push`, antes de enviar nada | Pruebas más lentas |

La regla es sencilla: si el script termina **con error** (código de salida distinto de 0), Git **cancela** la operación. Si termina bien, sigue.

## Tu primer hook, a mano
Los hooks viven en `.git/hooks/`. Crea el archivo `.git/hooks/pre-commit` (sin extensión):

~~~
#!/bin/sh
# Impide subir el .env
if git diff --cached --name-only | grep -q "^\.env$"; then
  echo "No subas el .env: tiene tus contraseñas."
  exit 1
fi
~~~

- `git diff --cached --name-only` lista los archivos que vas a commitear (los que hiciste `git add`).
- `exit 1` cancela el commit.
- En Linux y Mac hay que darle permiso de ejecución: `chmod +x .git/hooks/pre-commit`. En Windows, Git para Windows lo ejecuta con su propio `sh`.

Prueba: `git add -f .env` y `git commit -m "prueba"`. El commit no se hace.

## Compartirlo con tu equipo: core.hooksPath
Hay un problema: **la carpeta `.git/` no se sube a GitHub**, así que tus hooks solo existen en tu ordenador. La solución es guardarlos en una carpeta normal del proyecto y decirle a Git que los busque ahí:

~~~
mkdir .githooks
# mueve tu script a .githooks/pre-commit
git config core.hooksPath .githooks
~~~

Así la carpeta `.githooks/` va en el repositorio y cada persona solo tiene que ejecutar ese `git config` una vez. Es lo que hace **Forja**: su pre-commit ejecuta `node scripts/revisar.js --staged`, que comprueba la sintaxis, los retos, los enlaces entre lecciones y retos, los archivos prohibidos y los secretos, en menos de un segundo. Se activa con `npm run hooks`.

## La herramienta pre-commit (la más usada)
Escribir todos los hooks a mano cansa. La herramienta **pre-commit** (de Python, pero sirve para cualquier lenguaje) trae cientos de comprobaciones ya hechas. Se configura con un archivo `.pre-commit-config.yaml`:

~~~
repos:
  - repo: https://github.com/pre-commit/pre-commit-hooks
    rev: v5.0.0
    hooks:
      - id: trailing-whitespace        # quita espacios al final de las líneas
      - id: end-of-file-fixer          # una línea vacía al final de cada archivo
      - id: check-yaml                 # el YAML no está roto
      - id: check-added-large-files    # nada de archivos enormes
      - id: detect-private-key         # ninguna clave privada

  - repo: https://github.com/astral-sh/ruff-pre-commit
    rev: v0.8.0
    hooks:
      - id: ruff                       # errores y malas prácticas en Python
      - id: ruff-format                # formato de Python

  - repo: https://github.com/gitleaks/gitleaks
    rev: v8.21.2
    hooks:
      - id: gitleaks                   # claves y contraseñas en el código
~~~

Y se instala así:

~~~
pip install pre-commit
pre-commit install            # crea el hook en .git/hooks
pre-commit run --all-files    # revisa todo el proyecto ahora
pre-commit autoupdate         # actualiza las versiones (rev) a las últimas
~~~

Las versiones (`rev`) de este ejemplo envejecen: ejecuta `pre-commit autoupdate` al configurarlo para tener las actuales.

Algunas comprobaciones **arreglan** el archivo solas (quitan espacios, ponen formato). Cuando pasa, el commit se cancela igualmente: revisa los cambios, haz `git add` otra vez y repite el commit.

## En proyectos de JavaScript: Husky
En proyectos con npm se suele usar **Husky**, a menudo junto a **lint-staged**, que revisa solo los archivos que vas a commitear:

~~~
npm install --save-dev husky lint-staged
npx husky init                # crea .husky/pre-commit
~~~

Y en `.husky/pre-commit` pones `npx lint-staged`. Forja no lo usa porque no tiene dependencias de npm: por eso tiene su propio script.

## Saltarse el hook
~~~
git commit --no-verify -m "arreglo urgente"
~~~

Existe para emergencias. Pero si te lo saltas a menudo, el hook es demasiado lento o demasiado pesado: arréglalo.

## Los hooks no bastan: la CI
Los hooks se ejecutan **en el ordenador de cada persona**: alguien puede no tenerlos activados o saltárselos. Por eso las mismas comprobaciones se repiten en la **CI** (por ejemplo, GitHub Actions en cada pull request; lo ves en la ruta de Infraestructura). El pre-commit te avisa **pronto**; la CI es la **red de seguridad** que no se puede saltar.

## Revisores con IA
Además de los hooks automáticos, puedes tener **revisores con IA**. En Claude Code, por ejemplo, se definen como subagentes en `.claude/agents/`: Forja tiene `revisor-seguridad`, `revisor-codigo` y `revisor-contenido`. No sustituyen al pre-commit ni a las pruebas, porque pueden equivocarse, pero encuentran cosas que una regla fija no ve. Lo habitual es: el pre-commit para lo mecánico, la IA y las personas para el criterio.

## Así sí y así no
- **Sí** mantén el pre-commit **rápido** (segundos). Lo lento, como todas las pruebas, va en `pre-push` o en la CI.
- **Sí** incluye siempre la detección de secretos: es lo que más disgustos evita.
- **Sí** versiona los hooks (`core.hooksPath` o la herramienta pre-commit) para que todo el equipo use los mismos.
- **No** uses `--no-verify` por costumbre.
- **No** confíes solo en los hooks: repite lo importante en la CI.
