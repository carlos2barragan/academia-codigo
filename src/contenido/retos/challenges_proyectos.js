// Proyectos para tu GitHub: uno al final de cada etapa. Se entregan pegando el README del repositorio.
// Va al final de la Parte 1. Se corrige por rúbrica: comprueba que el README tiene enlace, cómo ejecutarlo y lo que pide cada proyecto.

const track = {
  id: 'proyectos', name: 'Proyectos para tu GitHub', lang: 'markdown', color: '#FF6B6B',
  blurb: 'Un proyecto pequeño al final de cada etapa, subido a GitHub con su README.',
  levels: { 1: 'Programar', 2: 'Empaquetar y desplegar', 3: 'Como en el trabajo' },
};

const plantilla = (repo, ejecutar) => `Repositorio: https://github.com/<tu-usuario>/${repo}

# <Nombre del proyecto>

<Qué hace, en una o dos frases.>

## Cómo ejecutarlo

${ejecutar}

## Ejemplo

<Lo que se ve al usarlo.>

## Qué aprendí

- <Una cosa que aprendiste.>
`;

// Comprobaciones que tienen todos los proyectos.
const comunes = [
  [/https:\/\/github\.com\/[A-Za-z0-9-]+\/[\w.-]+/, 'Enlace a tu repositorio', 'Pon en la primera línea la URL de tu repositorio: https://github.com/tu-usuario/proyecto', 2],
  [/^#\s+[^<\s]/m, 'Título', 'Empieza el README con "# Nombre del proyecto".'],
  [/##\s*Ejemplo[^\n]*\n+(?!\s*<)\s*\S/i, 'Un ejemplo', 'En "## Ejemplo" pega lo que se ve al usarlo.'],
  [/##\s*Qu[eé] aprend[ií][^\n]*\n+\s*[-*]\s*[^<\s]/i, 'Qué aprendiste', 'En "## Qué aprendí" escribe al menos una cosa con tus palabras.', 2],
];

const proyecto = (id, level, lesson, title, repo, ejecutar, brief, propias, solution, hints) => ({
  id, track: 'proyectos', level, lesson, title,
  brief: `${brief}

**Para entregarlo**, pega aquí el **README.md** de tu repositorio, con el enlace al repositorio en la primera línea. La lección del proyecto tiene los pasos, y la de cómo subir proyectos a GitHub explica el README.`,
  starter: plantilla(repo, ejecutar),
  solution,
  checks: [...comunes, ...propias],
  hints: hints.concat('Un README corto pero completo vale más que uno largo a medias.'),
  learn: ['Proyecto completo', 'README', 'Git y GitHub'],
  search: ['docs.github.com/es/get-started', '"how to write a good readme"'],
});

const challenges = [
  proyecto('pr-1', 1, 'l-proy-notas', 'Proyecto 1: calculadora de notas', 'notas', '<comando para ejecutarlo>',
    `Al terminar **Python paso a paso**. Escribe **notas.py**: pide las notas, calcula la **media**, la **más alta** y la **más baja**, y dice la media en palabras. Súbelo a GitHub con **varios commits**.`,
    [
      [/python3?\s+notas\.py/, 'Cómo ejecutarlo', 'En "## Cómo ejecutarlo": python notas.py', 2],
      [/media/i, 'Calcula la media', 'Explica que calcula la media.', 2],
      [/m[aá]s alta|m[aá]xim|mayor/i, 'La nota más alta', 'Tu programa también dice la nota más alta.'],
      [/m[aá]s baja|m[ií]nim|menor/i, 'La nota más baja', 'Y la más baja.'],
      [/(suspenso|aprobado|bien|notable|sobresaliente)/i, 'La nota en palabras', 'Muestra en el ejemplo la nota en palabras (Bien, Notable...).'],
    ],
    `Repositorio: https://github.com/carlos/notas

# Calculadora de notas

Pide las notas de un alumno y muestra la media, la nota más alta, la más baja y la media en palabras.

## Cómo ejecutarlo

    python notas.py

## Ejemplo

    ¿Cuántas notas? 3
    Nota 1: 7
    Nota 2: 4.5
    Nota 3: 8
    Media: 6.5 (Bien)
    Más alta: 8.0
    Más baja: 4.5

## Qué aprendí

- A dividir un programa en funciones: pedir, calcular y mostrar.
- Que input devuelve texto y hay que convertirlo con float.
- A subir un proyecto a GitHub con un commit por paso.
`,
    ['Sigue los pasos de la lección "Proyecto 1": un commit por paso.', 'max() y min() te dan la nota más alta y la más baja de una lista.']),

  proyecto('pr-2', 1, 'l-proy-texto', 'Proyecto 2: analizador de texto con pruebas', 'analizador', '<comando para ejecutarlo>\n\n<comando para pasar las pruebas>',
    `Al terminar **Lógica** y **Python**. Escribe **analizar.py**, que recibe un archivo de texto por la terminal y muestra las **líneas**, las **palabras**, las **10 palabras más repetidas** y la **más larga**. Con al menos **5 pruebas** en **test_analizar.py**.`,
    [
      [/python3?\s+analizar\.py\s+\S+\.txt/, 'Cómo ejecutarlo con un archivo', 'python analizar.py libro.txt', 2],
      [/\bpytest\b/, 'Cómo pasar las pruebas', 'Explica que las pruebas se pasan con pytest.', 2],
      [/m[aá]s repetidas|m[aá]s frecuentes|top/i, 'Las palabras más repetidas', 'Muestra en el ejemplo las palabras más repetidas.'],
      [/palabras/i, 'Cuenta palabras', 'Tu programa cuenta palabras.'],
    ],
    `Repositorio: https://github.com/carlos/analizador

# Analizador de texto

Lee un archivo de texto y muestra cuántas líneas y palabras tiene, las 10 palabras más repetidas y la más larga.

## Cómo ejecutarlo

    python analizar.py quijote.txt

Pruebas:

    pip install pytest
    pytest

## Ejemplo

    Líneas: 37862
    Palabras: 384260
    Más repetidas: que (20626), de (18217), y (18188) ...
    Más larga: bienintencionadamente

## Qué aprendí

- A leer archivos con with open y encoding utf-8.
- A contar con diccionarios y ordenar con sorted y key.
- A separar la lógica de los print para poder probarla con pytest.
`,
    ['Las funciones que solo devuelven (sin print) son las fáciles de probar.', 'sys.argv[1] es el primer argumento que escribes después del nombre del programa.']),

  proyecto('pr-3', 1, 'l-proy-tareas', 'Proyecto 3: tareas en la terminal', 'tareas', '<los comandos para usarlo>',
    `Al terminar **Git**. Escribe **tareas.py** con los subcomandos **añadir**, **listar**, **hecha** y **borrar**, guardando las tareas en **tareas.json**. Cada mejora en su **rama** y su **pull request**.`,
    [
      [/python3?\s+tareas\.py\s+a[ñn]adir/, 'Comando añadir', 'python tareas.py añadir "Estudiar Docker"', 2],
      [/python3?\s+tareas\.py\s+listar/, 'Comando listar', 'python tareas.py listar'],
      [/python3?\s+tareas\.py\s+hecha/, 'Comando hecha', 'python tareas.py hecha 1'],
      [/\.json\b|JSON/, 'Guarda en JSON', 'Explica que las tareas se guardan en tareas.json.'],
      [/pull request|\bPR\b|rama/i, 'Ramas y pull requests', 'Cuenta en el README que cada mejora se hizo en una rama con su pull request.', 2],
    ],
    `Repositorio: https://github.com/carlos/tareas

# Tareas en la terminal

Una lista de tareas que se usa desde la terminal y se guarda en tareas.json.

## Cómo ejecutarlo

    python tareas.py añadir "Estudiar Docker"
    python tareas.py listar
    python tareas.py hecha 1
    python tareas.py borrar 1

## Ejemplo

    1. [ ] Estudiar Docker
    2. [x] Hacer el proyecto 2

## Cómo se hizo

Cada mejora (hecha, borrar, prioridades) se hizo en su propia rama y entró en main con un pull request.

## Qué aprendí

- A guardar y leer datos con json.
- A trabajar con ramas y pull requests como en un equipo.
`,
    ['git switch -c nombre-rama crea una rama; en GitHub te ofrece abrir el pull request al hacer push.', 'Pon tareas.json en el .gitignore: son tus datos, no código.']),

  proyecto('pr-4', 2, 'l-proy-api-docker', 'Proyecto 4: API del tiempo en Docker', 'tiempo-api', '<cómo arrancarla con Docker>',
    `Al terminar **Docker**. Escribe una API con Flask con las rutas **/salud** y **/tiempo?ciudad=...** (usando Open-Meteo), con su **Dockerfile**, **.dockerignore** y **compose.yaml**. Es la base de los proyectos 5 a 8.`,
    [
      [/docker\s+build\s+-t\s+\S+\s+\./, 'docker build', 'docker build -t tiempo:1.0 .', 2],
      [/docker\s+run\s+[^\n]*-p\s+\d+:\d+/, 'docker run con puerto', 'docker run --rm -p 8080:8080 tiempo:1.0', 2],
      [/docker\s+compose\s+up/, 'docker compose up', 'Explica también cómo arrancarla con docker compose up.'],
      [/\/salud/, 'Ruta /salud', 'Documenta la ruta /salud.'],
      [/\/tiempo\?ciudad=/, 'Ruta /tiempo', 'Documenta /tiempo?ciudad=Madrid con un ejemplo.', 2],
    ],
    `Repositorio: https://github.com/carlos/tiempo-api

# API del tiempo

Una API que devuelve la temperatura actual de una ciudad usando Open-Meteo.

## Cómo ejecutarlo

    docker build -t tiempo:1.0 .
    docker run --rm -p 8080:8080 tiempo:1.0

O con Compose:

    docker compose up

## Ejemplo

    GET /salud                 -> {"estado": "ok"}
    GET /tiempo?ciudad=Madrid  -> {"ciudad": "Madrid", "temperatura": 21.3}

## Qué aprendí

- A escribir una API con Flask y pedir datos a otra API con requests.
- A ordenar el Dockerfile para aprovechar la caché.
- A escuchar en 0.0.0.0 y en el puerto de PORT para que funcione dentro de un contenedor.
`,
    ['Primero que funcione en tu PC con python app.py; después el Dockerfile.', 'requests.get(url, params={...}, timeout=5).json() te da un diccionario.']),

  proyecto('pr-5', 2, 'l-proy-nube', 'Proyecto 5: tu API en internet', 'tiempo-api', '<el comando con el que la desplegaste>',
    `Al terminar **La nube**. Despliega la API del proyecto 4 en **Cloud Run**, **Azure Container Apps** o **AWS App Runner**. Documenta la **URL**, la **arquitectura**, **cuánto cuesta** y **cómo borrarla**.`,
    [
      [/gcloud\s+run\s+deploy|az\s+containerapp\s+up|App Runner|apprunner|ECS|Fargate/i, 'El comando o servicio de despliegue', 'Pon el comando con el que desplegaste (gcloud run deploy, az containerapp up...).', 2],
      [/https:\/\/(?!github\.com)\S+\.(run\.app|azurecontainerapps\.io|awsapprunner\.com|[a-z]{2,})\S*/, 'La URL pública', 'Pon la URL que te dio la nube (aunque luego la borres).', 2],
      [/cuesta|coste|costo|precio|gratuit|euros|d[oó]lares|\$/i, 'Cuánto cuesta', 'Explica cuánto cuesta (o que está en la capa gratuita).', 2],
      [/borr|delete|elimin/i, 'Cómo borrarlo', 'Explica cómo borrar lo que creaste.', 2],
      [/presupuesto|budget|MFA/i, 'Seguridad y gasto', 'Cuenta que activaste MFA y una alerta de presupuesto.'],
    ],
    `Repositorio: https://github.com/carlos/tiempo-api

# API del tiempo, en la nube

La API del proyecto 4 desplegada en Google Cloud Run.

## Cómo ejecutarlo

    gcloud run deploy tiempo --source . --region europe-west1 --allow-unauthenticated

URL (ya borrada, ver captura): https://tiempo-abc123-ew.a.run.app/tiempo?ciudad=Madrid

## Arquitectura

Usuario -> Cloud Run (mi contenedor) -> Open-Meteo

## Ejemplo

    curl https://tiempo-abc123-ew.a.run.app/salud
    {"estado": "ok"}

## Coste

Con poco tráfico entra en la capa gratuita de Cloud Run. Activé MFA y una alerta de presupuesto de 5 euros antes de desplegar.

## Cómo borrarlo

    gcloud run services delete tiempo --region europe-west1

## Qué aprendí

- Que un servicio gestionado construye y arranca mi imagen con un comando.
- A proteger la cuenta y controlar el gasto antes de crear nada.
`,
    ['Antes de desplegar: MFA y alerta de presupuesto.', 'Haz capturas y después borra el servicio: el README se queda.']),

  proyecto('pr-6', 3, 'l-proy-k8s', 'Proyecto 6: tu API en Kubernetes', 'tiempo-api', '<cómo arrancarla en kind>',
    `Al terminar **Kubernetes**. Ejecuta la API en un clúster de **kind** con un **Deployment** de 3 réplicas (probes en **/salud**), un **Service** y un **ConfigMap**, con los manifiestos en la carpeta **k8s/**.`,
    [
      [/kind\s+create\s+cluster/, 'Crear el clúster', 'kind create cluster --name tiempo'],
      [/kind\s+load\s+docker-image/, 'Cargar tu imagen', 'kind load docker-image tiempo:1.0 --name tiempo', 2],
      [/kubectl\s+apply\s+-f\s+k8s/, 'kubectl apply -f k8s/', 'kubectl apply -f k8s/', 2],
      [/kubectl\s+port-forward/, 'Verla en el navegador', 'kubectl port-forward service/tiempo 8080:80'],
      [/rollout|r[eé]plica|probe/i, 'Réplicas, probes o actualizaciones', 'Cuenta qué pasó al borrar un pod o al hacer el rolling update.', 2],
    ],
    `Repositorio: https://github.com/carlos/tiempo-api

# API del tiempo, en Kubernetes

La API corriendo en un clúster de kind con 3 réplicas, probes en /salud y configuración en un ConfigMap.

## Cómo ejecutarlo

    kind create cluster --name tiempo
    docker build -t tiempo:1.0 .
    kind load docker-image tiempo:1.0 --name tiempo
    kubectl apply -f k8s/
    kubectl port-forward service/tiempo 8080:80

## Ejemplo

    kubectl get pods
    tiempo-7d9c6b8f5-2xkqp   1/1   Running
    tiempo-7d9c6b8f5-8hzvn   1/1   Running
    tiempo-7d9c6b8f5-tq4lm   1/1   Running

Al borrar un pod a mano, el Deployment creó otro en segundos. Con tiempo:1.1 el rolling update cambió las réplicas una a una sin cortar el servicio, y rollout undo volvió atrás.

## Qué aprendí

- Que Kubernetes mantiene las réplicas que pido aunque borre pods.
- A usar /salud en la readinessProbe y la livenessProbe.
`,
    ['kind no ve tus imágenes locales hasta que haces kind load docker-image.', 'kubectl apply -f k8s/ aplica todos los archivos de la carpeta.']),

  proyecto('pr-7', 3, 'l-proy-terraform', 'Proyecto 7: infraestructura con Terraform', 'tiempo-api', '<los comandos de Terraform>',
    `Al terminar **Terraform**. En la carpeta **infra/** del repositorio, describe con Terraform varias copias de tu API (provider de Docker), con **variables**, **outputs** y el **.gitignore** de Terraform.`,
    [
      [/terraform\s+init/, 'terraform init', 'terraform init'],
      [/terraform\s+plan/, 'terraform plan', 'terraform plan'],
      [/terraform\s+apply/, 'terraform apply', 'terraform apply', 2],
      [/terraform\s+destroy/, 'terraform destroy', 'Explica cómo borrarlo: terraform destroy', 2],
      [/terraform\s+output|outputs?/i, 'Outputs', 'Muestra la salida de terraform output (las URLs).'],
      [/tfstate|estado/i, 'El estado fuera de Git', 'Cuenta que el estado (.tfstate) no se sube a Git.', 2],
    ],
    `Repositorio: https://github.com/carlos/tiempo-api

# API del tiempo, con Terraform

La carpeta infra/ arranca varias copias de la API con el provider de Docker.

## Cómo ejecutarlo

    cd infra
    terraform init
    terraform plan
    terraform apply
    terraform destroy

## Ejemplo

    terraform output
    urls = {
      "azul"  = "http://localhost:8081"
      "verde" = "http://localhost:8082"
    }

## Notas

El estado (terraform.tfstate) y la carpeta .terraform están en el .gitignore. El .terraform.lock.hcl sí está en Git.

## Qué aprendí

- A crear varias copias con for_each en vez de copiar bloques.
- A leer el plan antes de hacer apply.
`,
    ['keep_locally = true en docker_image evita que destroy borre tu imagen.', 'Prueba en una carpeta limpia: si init, apply y destroy funcionan a la primera, está bien.']),

  proyecto('pr-8', 3, 'l-proy-cicd', 'Proyecto 8: CI/CD y tu portafolio', 'tiempo-api', '<cómo se ejecuta y qué comprueba el CI>',
    `Al terminar **Infraestructura**. Añade un **GitHub Actions** en **.github/workflows/ci.yml** que pase las **pruebas**, construya la imagen de **Docker** y valide **Terraform** en cada pull request. Protege main y añade la **insignia** de CI al README.`,
    [
      [/actions\/workflows\/[\w.-]+\.ya?ml\/badge\.svg/, 'Insignia de CI', '![CI](https://github.com/tu-usuario/tiempo-api/actions/workflows/ci.yml/badge.svg)', 2],
      [/GitHub Actions|\.github\/workflows/i, 'Explicas el CI', 'Cuenta qué hace el GitHub Actions.', 2],
      [/pytest|pruebas/i, 'Pasa las pruebas', 'El CI pasa las pruebas.'],
      [/docker\s+build|imagen/i, 'Construye la imagen', 'El CI construye la imagen de Docker.'],
      [/terraform\s+(fmt|validate)|Terraform/, 'Valida Terraform', 'El CI ejecuta terraform fmt -check y validate.'],
      [/Docker[\s\S]*Kubernetes|Kubernetes[\s\S]*Docker/, 'El proyecto completo', 'Resume todo lo que tiene: Docker, nube, Kubernetes y Terraform.'],
    ],
    `Repositorio: https://github.com/carlos/tiempo-api

![CI](https://github.com/carlos/tiempo-api/actions/workflows/ci.yml/badge.svg)

# API del tiempo

API en Python con Flask, empaquetada con Docker, desplegada en Cloud Run, con manifiestos de Kubernetes, infraestructura en Terraform y CI con GitHub Actions.

## Cómo ejecutarlo

- Python: python app.py
- Docker: docker build -t tiempo:1.0 . y docker run --rm -p 8080:8080 tiempo:1.0
- Kubernetes: kubectl apply -f k8s/
- Terraform: cd infra y terraform apply

## CI

En cada pull request, GitHub Actions (.github/workflows/ci.yml) pasa las pruebas con pytest, construye la imagen de Docker y ejecuta terraform fmt -check y terraform validate. main está protegida: solo entra lo que pasa el CI.

## Ejemplo

    GET /tiempo?ciudad=Madrid -> {"ciudad": "Madrid", "temperatura": 21.3}

## Qué aprendí

- A automatizar las comprobaciones para que nada roto llegue a main.
- A juntar en un proyecto todo lo aprendido: Python, Docker, nube, Kubernetes y Terraform.
`,
    ['El workflow va en .github/workflows/ci.yml.', 'Rompe una prueba a propósito para ver el pull request en rojo, y arréglala.']),

  proyecto('pr-9', 3, 'l-proy-agente', 'Proyecto 9: tu agente de automatizaciones', 'agente-tiempo', '<cómo se ejecuta y cómo se programa>',
    `Al terminar **IA y automatizaciones** y **Agentes**. Construye **agente.py**: un harness propio que usa tu API del tiempo como **herramienta**, con **límite de pasos**, **reintentos** y **log**, que cada mañana te manda el resumen por **Telegram** con **GitHub Actions**. Incluye **evals** y una comparación con **Hermes Agent**.`,
    [
      [/python3?\s+agente\.py/, 'Cómo ejecutarlo', 'python agente.py', 2],
      [/herramienta|tool/i, 'Las herramientas', 'Explica qué herramientas tiene el agente.', 2],
      [/schedule|cron|cada (d[ií]a|mañana)/i, 'Se ejecuta solo', 'Cuenta cómo se programa (GitHub Actions con schedule).', 2],
      [/telegram/i, 'Telegram', 'Explica cómo llega el resumen a Telegram.'],
      [/secret|variable(s)? de entorno|\.env/i, 'Claves seguras', 'Di dónde van las claves: Secrets de GitHub o variables de entorno.', 2],
      [/eval|acierta|casos de prueba/i, 'Evals', 'Pon cuántas de tus preguntas de prueba acierta.', 2],
      [/coste|costo|tokens|c[eé]ntimos|euros|\$/i, 'Coste', 'Apunta cuánto cuesta cada ejecución.'],
      [/hermes/i, 'Comparación con Hermes', 'Compara tu harness con Hermes Agent.'],
    ],
    `Repositorio: https://github.com/carlos/agente-tiempo

# Agente del tiempo

Un agente con harness propio que cada mañana consulta mi API del tiempo y me manda un resumen por Telegram.

## Cómo ejecutarlo

    pip install -r requirements.txt
    python agente.py

Se ejecuta solo cada día a las 6:00 UTC con GitHub Actions (schedule en .github/workflows/diario.yml). Las claves (ANTHROPIC_API_KEY, TELEGRAM_TOKEN, TELEGRAM_CHAT_ID) están en los Secrets del repositorio.

## Cómo funciona

- Herramienta consultar_tiempo(ciudad): llama a mi API del proyecto 4.
- Harness propio: bucle con límite de 6 pasos, reintentos con espera exponencial y log de cada paso con sus tokens.
- Si algo falla, manda un aviso a Telegram.

## Ejemplo

    Madrid: 24 °C, soleado.
    Barcelona: 19 °C, nublado.

## Evals y coste

Acierta 9 de 10 casos de prueba (falla al comparar tres ciudades a la vez). Cada ejecución gasta unos 1.800 tokens: menos de un céntimo al día.

## Comparación con Hermes Agent

Con Hermes hice lo mismo con una skill y una tarea programada en 20 minutos, y me da memoria y Telegram hechos. Con mi harness controlo exactamente los permisos, el log y el coste, y lo puedo probar con un modelo falso.

## Qué aprendí

- Que el agente es el modelo más el harness, y que el harness es código normal.
- A no dejar una automatización sin log, sin límites y sin aviso de fallos.
`,
    ['Parte de tus soluciones de los retos ai-5 y ai-6.', 'Lanza el workflow a mano con workflow_dispatch para probarlo sin esperar a mañana.']),
];

challenges.push(
  proyecto('pr-10', 3, 'l-proy-api-docker', 'Proyecto 10: catálogo de libros', 'libros', 'python libros.py',
    'Crea GET /libros/{id} con dos casos. Devuelve 200 y un título si existe o 404 si falta. Documenta ambas llamadas y prueba un identificador desconocido.',
    [
      [/GET \/libros\/\d+.*200/i, 'Consulta válida', 'Escribe la consulta y su estado 200 en una línea.'],
      [/GET \/libros\/\d+.*404/i, 'Libro ausente', 'Muestra una consulta que devuelva 404.'],
    ],
    `Repositorio: https://github.com/ana/libros
# Biblioteca
## Cómo ejecutarlo
python libros.py
## Ejemplo
GET /libros/1 → 200 {"titulo":"Emma"}
GET /libros/9 → 404 {"error":"Libro ausente"}
## Qué aprendí
- Un recurso ausente tiene un estado propio.`,
    ['Empieza con un diccionario de dos libros.', 'Usa curl -i para ver el estado HTTP.']),
  proyecto('pr-11', 3, 'l-proy-cicd', 'Proyecto 11: prueba de contrato', 'contrato', 'python -m unittest',
    'Escribe una prueba que exija un precio numérico en una respuesta JSON. Añade moneda y comprueba que pasa. Cambia precio a texto y comprueba que falla. Documenta ambos resultados.',
    [
      [/python -m unittest/i, 'Prueba reproducible', 'Incluye el comando python -m unittest.'],
      [/"precio"\s*:\s*\d+.*"moneda".*(OK|pasa)/i, 'Extensión compatible', 'Muestra el JSON ampliado y OK en la misma línea.'],
      [/"precio"\s*:\s*"\d+".*(FAIL|falla)/i, 'Cambio incompatible', 'Muestra el precio como texto y FAIL en la misma línea.'],
    ],
    `Repositorio: https://github.com/ana/contrato
# Contrato de precios
## Cómo ejecutarlo
python -m unittest
## Ejemplo
{"precio":12,"moneda":"EUR"} → OK
{"precio":"12"} → FAIL
## Qué aprendí
- El consumidor necesita un número para sumar.`,
    ['Usa assertIsInstance con int o float.', 'Verifica solo los campos que consume tu cliente.'])
);

module.exports = { track, challenges };
