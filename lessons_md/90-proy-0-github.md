---
id: l-proy-github
grupo: proyectos
min: 12
titulo: Cómo subir tus proyectos a GitHub y que luzcan
resumen: Crear un repositorio, subirlo con git push, escribir un buen README y convertir tus proyectos en un portafolio que enseñar en una entrevista.
practica: pr-1
objetivos:
- Crear un repositorio en GitHub y subir tu código con git push.
- Hacer commits pequeños con buenos mensajes.
- Escribir un README que se entienda en 30 segundos.
- Saber qué proyectos hacer en cada etapa de Forja y cómo entregarlos.
clave:
- Un proyecto en GitHub con README vale más en una entrevista que diez retos superados.
- Un commit por cada paso que funciona, con un mensaje que diga qué cambió.
- Todo README tiene: qué hace, cómo ejecutarlo, un ejemplo y qué aprendiste.
- Nunca subas contraseñas ni claves: .gitignore y .env desde el primer commit.
---
## Por qué hacer proyectos
Los retos te enseñan piezas sueltas. Un **proyecto** te obliga a juntarlas, a decidir cómo organizar los archivos y a terminar algo. Además, es lo que vas a **enseñar** cuando busques trabajo: quien te entreviste mirará tu GitHub.

En Forja hay **un proyecto pequeño al final de cada etapa**. Cada uno usa lo que acabas de aprender y algunos continúan el anterior, así que al final tendrás una app que crece contigo:

| Proyecto | Cuándo hacerlo | Qué practicas |
| --- | --- | --- |
| 1. Calculadora de notas | Al terminar Python paso a paso | Funciones, if, bucles, tu primer push |
| 2. Analizador de texto | Al terminar Lógica y Python | Archivos, diccionarios, pruebas |
| 3. Tareas en la terminal | Al terminar Git | JSON, ramas, pull requests |
| 4. API del tiempo en Docker | Al terminar Docker | Una API web, peticiones HTTP, Dockerfile |
| 5. Tu API en internet | Al terminar La nube | Desplegar en la nube y controlar el gasto |
| 6. Tu API en Kubernetes | Al terminar Kubernetes | Deployment, Service, probes |
| 7. Infraestructura con Terraform | Al terminar Terraform | Variables, outputs, estado |
| 8. Todo automático con CI/CD | Al terminar Infraestructura | GitHub Actions, tu portafolio final |
| 9. Tu agente de automatizaciones | Al terminar IA y automatizaciones | Harness propio, herramientas, Telegram, Hermes Agent |

En el mapa, la ruta **Proyectos para tu GitHub** tiene un reto por proyecto. Se entrega pegando el README de tu repositorio con su enlace.

## Preparar Git y GitHub (una sola vez)
1. Crea una cuenta en **github.com**. Elige un nombre de usuario serio: saldrá en tu CV.
2. Dile a Git quién eres:

~~~
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"
~~~

3. En Windows, Git para Windows trae un gestor de credenciales: la primera vez que hagas `git push` se abre el navegador para entrar en GitHub. También puedes usar la terminal de GitHub: `winget install GitHub.cli` y luego `gh auth login`.

## Subir un proyecto nuevo
1. En GitHub, pulsa **New repository**, ponle nombre (por ejemplo `notas`), márcalo como **Public** y **no** añadas README (lo haremos nosotros).
2. En la carpeta de tu proyecto:

~~~
git init
git add .
git commit -m "Primera versión de la calculadora de notas"
git branch -M main
git remote add origin https://github.com/tu-usuario/notas.git
git push -u origin main
~~~

3. Desde entonces, cada vez que avances:

~~~
git add .
git commit -m "Añade la media de las notas"
git push
~~~

## Commits que cuentan una historia
- **Un commit por paso que funciona**: "Añade la función media", "Pide las notas por teclado", "Muestra la nota en palabras".
- El mensaje dice **qué cambia**, en presente: "Añade", "Corrige", "Quita". No "cambios" ni "asdf".
- Haz `git status` antes de `git add .` para ver qué vas a subir.

Quien mire tu repositorio verá cómo piensas paso a paso. Un solo commit con todo hecho parece copiado.

## El .gitignore desde el principio
Antes del primer commit, crea un `.gitignore`:

~~~
__pycache__/
.venv/
venv/
.env
*.log
~~~

Y si tu proyecto necesita claves (una API, una contraseña), van en un archivo `.env` que **nunca** se sube. Si se te escapa una clave a GitHub, cámbiala en ese momento: borrar el commit no basta.

## Un README que se entiende en 30 segundos
El README es la portada. Esta plantilla vale para todos los proyectos:

~~~
# Calculadora de notas

Pide las notas de un alumno y te dice su media y si ha aprobado.

## Cómo ejecutarlo

    python notas.py

## Ejemplo

    Nota 1: 7
    Nota 2: 4.5
    Nota 3: 8
    Media: 6.5 (Bien)

## Qué aprendí

- A dividir un programa en funciones pequeñas.
- A usar if, elif y else para decidir.
~~~

Con eso basta. Más adelante añadirás un dibujo de la arquitectura, cómo ejecutar las pruebas y cuánto cuesta en la nube.

## Tu perfil de GitHub
- **Fija** (pin) tus 4 o 6 mejores proyectos en tu perfil.
- Crea un repositorio con tu mismo nombre de usuario: su README sale en la portada de tu perfil. Escribe quién eres, qué estás aprendiendo y enlaza tus proyectos.
- Un proyecto terminado y explicado vale más que cinco empezados. Si uno se queda a medias, dilo en su README.

## Así sí y así no
- **Sí** haz el proyecto tú, aunque te salga más sencillo que el ejemplo. Es tuyo.
- **Sí** añade una mejora propia en cada proyecto (los "extras" de cada lección).
- **No** subas proyectos copiados de un tutorial sin cambiar nada: en la entrevista se nota.
- **No** subas carpetas como `venv`, `__pycache__` o `node_modules`.
