---
id: l-inf-automatizar
grupo: infra
min: 10
titulo: Automatizar con Bash y CI con GitHub Actions
resumen: Scripts que fallan bien, empaquetar con tar y un pipeline que prueba tu código en cada push.
practica: inf-2, inf-4
clave:
- Un script serio empieza con set -euo pipefail para que no ignore errores.
- Valida los argumentos y sal con un código distinto de 0 cuando algo falle.
- CI ejecuta tus pruebas automáticamente en cada push y pull request.
- Los secretos van en los ajustes del repositorio, nunca en el archivo del workflow.
---
Todo lo que haces dos veces a mano, automatízalo. Aquí, dos herramientas imprescindibles.

## Bash: scripts que no fallan en silencio
Un script normal **sigue ejecutando** aunque un comando falle, lo que puede hacer daño. La primera línea que debes poner:

~~~
#!/usr/bin/env bash
set -euo pipefail
~~~

| Opción | Efecto |
| --- | --- |
| `-e` | Termina al primer comando que falle |
| `-u` | Error si usas una variable no definida |
| `-o pipefail` | Un fallo en cualquier punto de una tubería cuenta como fallo |

### Argumentos y validación
~~~
if [ $# -lt 1 ]; then
    echo "Uso: $0 <directorio>" >&2
    exit 1
fi
origen="$1"
~~~

- `$1`, `$2` son los argumentos; `$#` cuántos hay; `$0` el nombre del script.
- Los mensajes de error van a **stderr** (`>&2`) y se sale con un código **distinto de 0**: así quien llame sabe que falló.
- **Comillas siempre** alrededor de las variables: `"$origen"`. Sin ellas, un nombre con espacios rompe el script.

### Fecha y tar
~~~
fecha=$(date +%Y-%m-%d)
tar -czf "/backups/copia-$fecha.tar.gz" "$origen"
~~~

- `$(...)` captura la salida de un comando.
- `tar -czf archivo.tar.gz carpeta`: **c**rear, comprimir con g**z**ip, **f**ichero de salida. Para extraer: `tar -xzf`.
- Para programarlo: `cron`. Una línea `0 3 * * *  /ruta/backup.sh /datos` lo corre cada día a las 3:00.
- Herramienta imprescindible: **shellcheck**, que detecta errores comunes en tus scripts.

## Integración continua (CI)
**CI** significa que cada cambio se **construye y prueba automáticamente**. Detecta el bug minutos después del commit, no semanas después en producción. **CD** (entrega/despliegue continuo) añade publicar si todo está verde.

En GitHub, un *workflow* es un archivo YAML en `.github/workflows/`:

~~~
name: CI
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
          cache: pip
      - run: pip install -r requirements.txt
      - run: pytest
~~~

Cómo leerlo:
- `on` define **cuándo** corre: en cada push a `main` y en cada pull request hacia `main`.
- `jobs` contiene trabajos; cada uno corre en una máquina limpia (`runs-on`).
- `steps` son los pasos en orden. `uses` reutiliza una acción hecha por otros; `run` ejecuta un comando de shell.
- `cache: pip` guarda las dependencias entre ejecuciones y acelera el pipeline.
- Si un paso falla, el job se marca en rojo y se bloquea el merge si lo configuras como obligatorio.

### Más adelante
- **Matrices**: probar en varias versiones de Python a la vez (`strategy.matrix`).
- **Secretos**: se guardan en *Settings → Secrets* y se usan como `${{ secrets.MI_CLAVE }}`. Nunca los escribas en el YAML.
- **Artefactos**: guardar el resultado de una build para usarlo en otro job.
- **Despliegue**: un job final que solo corre en `main` y publica la imagen o la app.
