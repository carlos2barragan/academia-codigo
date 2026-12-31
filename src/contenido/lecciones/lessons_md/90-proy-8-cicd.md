---
id: l-proy-cicd
grupo: proyectos
min: 9
titulo: Proyecto 8: todo automático con CI/CD y tu portafolio
resumen: Un GitHub Actions que pasa las pruebas, construye la imagen y revisa Terraform en cada pull request, y un perfil de GitHub listo para buscar trabajo. Para hacerlo al terminar Infraestructura.
practica: pr-8
objetivos:
- Escribir un workflow de GitHub Actions que se ejecuta en cada push y pull request.
- Pasar pruebas, construir la imagen de Docker y validar Terraform automáticamente.
- Proteger main para que solo entre código que pasa las comprobaciones.
- Dejar tu perfil de GitHub listo para una entrevista.
clave:
- CI significa que cada cambio se comprueba solo; si algo falla, se ve en el pull request.
- Un workflow es un YAML en .github/workflows/ con on, jobs y steps.
- La insignia (badge) de CI en el README dice "este proyecto funciona" de un vistazo.
- Tu portafolio: perfil con README, 4 a 6 proyectos fijados, cada uno con su README.
---
## Qué vas a hacer
Que GitHub compruebe tu proyecto **solo**, en cada push y en cada pull request:

1. instala las dependencias y pasa las **pruebas** con pytest,
2. **construye** la imagen de Docker,
3. revisa **Terraform** con `fmt -check` y `validate`.

## El workflow
Crea `.github/workflows/ci.yml` en el repositorio de la API:

~~~
name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  pruebas:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt pytest
      - run: pytest

  docker:
    runs-on: ubuntu-latest
    needs: pruebas
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t tiempo:${{ github.sha }} .

  terraform:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: hashicorp/setup-terraform@v3
      - run: terraform fmt -check
        working-directory: infra
      - run: terraform init -backend=false
        working-directory: infra
      - run: terraform validate
        working-directory: infra
~~~

- `on`: cuándo se ejecuta.
- `jobs`: trabajos; `needs: pruebas` hace que Docker espere a que pasen las pruebas.
- `steps`: los pasos; `uses` usa una acción hecha por otros y `run` ejecuta un comando.
- `-backend=false`: valida sin conectarse al estado remoto.

## Paso a paso
1. Crea una rama `ci`, añade el workflow y abre un pull request. Mira la pestaña **Actions**: verás cada paso en verde o en rojo.
2. Rompe una prueba a propósito en otro commit y mira cómo el pull request se pone en rojo. Arréglala.
3. En **Settings → Branches**, protege `main`: que exija pull request y que pase el CI.
4. Añade la insignia al principio del README:

~~~
![CI](https://github.com/tu-usuario/tiempo-api/actions/workflows/ci.yml/badge.svg)
~~~

5. README final de la API: qué hace, arquitectura, cómo ejecutarlo (Python, Docker, Kubernetes y Terraform), cómo pasar las pruebas y qué hace el CI.

## Tu portafolio
- README de perfil (el repositorio con tu mismo nombre de usuario): quién eres, qué sabes, qué estás aprendiendo.
- **Fija** los proyectos: la API del tiempo (el más completo), el analizador de texto y el de tareas.
- Revisa que ningún repositorio tenga claves, `venv` o archivos de estado subidos.
- En tu CV: "API en Python con Flask, empaquetada con Docker, desplegada en Cloud Run, con manifiestos de Kubernetes, infraestructura en Terraform y CI con GitHub Actions". Cada palabra la puedes explicar porque la has hecho.

## Extras (elige uno)
- Publicar la imagen en GitHub Container Registry (ghcr.io) al fusionar a main.
- Que el CI comente el `terraform plan` en el pull request.
- Despliegue continuo: al fusionar a main, desplegar en la nube (necesitas guardar credenciales en los **Secrets** del repositorio, nunca en el YAML).

## Antes de entregar: seguridad
Da al flujo los permisos mínimos. Va al mismo nivel que `on:` y `jobs:`

~~~
permissions:
  contents: read
~~~

Si haces un extra, añade el permiso que falte **solo en ese trabajo**: `packages: write` para publicar la imagen o `pull-requests: write` para comentar.

- Usa los Secrets del repositorio y no los imprimas en los registros.
- Fija las acciones de terceros a un commit concreto.
- Protege `main` y activa Dependabot y el escaneo de secretos.

Después pasa [la lista de seguridad](#/leccion/l-seg-lista) y cuenta en tu README qué has comprobado.

## Cómo entregarlo
Pega el README en el reto **pr-8**, con el enlace al repositorio en la primera línea.
